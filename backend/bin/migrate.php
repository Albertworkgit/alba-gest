<?php
declare(strict_types=1);

use AlbaStock\Core\Database;

require_once __DIR__ . '/../Core/Database.php';

$database = null;
$lockAcquired = false;
$exitCode = 0;

try {
    $database = Database::connection();
    $lockResult = $database->query("SELECT GET_LOCK('alba_stock_schema_migrations', 120) AS acquired");
    $lockAcquired = (int) ($lockResult->fetch_assoc()['acquired'] ?? 0) === 1;
    if (!$lockAcquired) {
        throw new RuntimeException('Impossible d’obtenir le verrou des migrations de base de données.');
    }

    $database->query(
        'CREATE TABLE IF NOT EXISTS alba_schema_migrations (
            migration_name VARCHAR(255) NOT NULL PRIMARY KEY,
            applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4'
    );

    $migrationFiles = glob(__DIR__ . '/../database/[0-9][0-9][0-9]_*.sql') ?: [];
    sort($migrationFiles, SORT_STRING);
    if ($migrationFiles === []) {
        throw new RuntimeException('Aucun fichier de migration SQL n’a été trouvé.');
    }

    $appliedResult = $database->query('SELECT migration_name FROM alba_schema_migrations');
    $applied = array_fill_keys(
        array_column($appliedResult->fetch_all(MYSQLI_ASSOC), 'migration_name'),
        true
    );

    if ($applied === []) {
        $baselineValue = getenv('DB_MIGRATION_BASELINE');
        if ($baselineValue === false || trim($baselineValue) === '') {
            if (!hasLatestSchema($database)) {
                throw new RuntimeException(
                    'La base existante n’a pas d’historique de migrations reconnu. '
                    . 'Vérifiez son état puis définissez DB_MIGRATION_BASELINE avec sa dernière migration déjà appliquée.'
                );
            }
            $baselineValue = '053';
        }

        $baselineValue = trim($baselineValue);
        if (!preg_match('/^\d{3}$/', $baselineValue)) {
            throw new RuntimeException('DB_MIGRATION_BASELINE doit être un numéro de migration sur trois chiffres.');
        }

        $baselineVersion = (int) $baselineValue;
        $availableVersions = array_map('migrationVersion', $migrationFiles);
        if (!in_array($baselineVersion, $availableVersions, true)) {
            throw new RuntimeException(
                sprintf('La migration de référence %03d ne figure pas dans les fichiers disponibles.', $baselineVersion)
            );
        }

        $recordBaseline = $database->prepare(
            'INSERT INTO alba_schema_migrations (migration_name) VALUES (?)'
        );
        foreach ($migrationFiles as $migrationFile) {
            $version = migrationVersion($migrationFile);
            if ($version > $baselineVersion) {
                continue;
            }
            $migrationName = basename($migrationFile);
            $recordBaseline->bind_param('s', $migrationName);
            $recordBaseline->execute();
            $applied[$migrationName] = true;
        }
        fwrite(STDOUT, sprintf("Historique initialisé jusqu’à la migration %03d.%s", $baselineVersion, PHP_EOL));
    }

    foreach ($migrationFiles as $migrationFile) {
        $migrationName = basename($migrationFile);
        if (isset($applied[$migrationName])) {
            continue;
        }

        $sql = file_get_contents($migrationFile);
        if ($sql === false || trim($sql) === '') {
            throw new RuntimeException(sprintf('La migration %s est vide ou illisible.', $migrationName));
        }

        if (!$database->multi_query($sql)) {
            throw new RuntimeException(sprintf('Échec de %s : %s', $migrationName, $database->error));
        }
        do {
            $result = $database->store_result();
            if ($result instanceof mysqli_result) {
                $result->free();
            }
            if (!$database->more_results()) {
                break;
            }
            if (!$database->next_result()) {
                throw new RuntimeException(sprintf('Échec de %s : %s', $migrationName, $database->error));
            }
        } while (true);

        $record = $database->prepare(
            'INSERT INTO alba_schema_migrations (migration_name) VALUES (?)'
        );
        $record->bind_param('s', $migrationName);
        $record->execute();
        fwrite(STDOUT, sprintf("Migration appliquée : %s%s", $migrationName, PHP_EOL));
    }
} catch (Throwable $exception) {
    fwrite(STDERR, sprintf("Échec des migrations de la base : %s%s", $exception->getMessage(), PHP_EOL));
    $exitCode = 1;
} finally {
    if ($lockAcquired && $database instanceof mysqli) {
        $database->query("SELECT RELEASE_LOCK('alba_stock_schema_migrations')");
    }
}

exit($exitCode);

function hasLatestSchema(mysqli $database): bool
{
    $tables = $database->query(
        "SELECT COUNT(*) AS total
         FROM information_schema.tables
         WHERE table_schema = DATABASE()
           AND table_name IN (
               'jeux_donnees',
               'jeux_donnees_versions',
               'jeux_donnees_importations',
               'jeux_donnees_references'
           )"
    );
    if ((int) ($tables->fetch_assoc()['total'] ?? 0) !== 4) {
        return false;
    }

    $columns = $database->query(
        "SELECT COUNT(*) AS total
         FROM information_schema.columns
         WHERE table_schema = DATABASE()
           AND (
               (table_name = 'unites_mesure' AND column_name = 'symbole')
               OR (table_name = 'produits' AND column_name = 'code_barre')
               OR (table_name = 'entreprises' AND column_name = 'qr_codes_enabled')
               OR (table_name = 'succursales' AND column_name = 'qr_codes_enabled')
           )"
    );

    return (int) ($columns->fetch_assoc()['total'] ?? 0) === 4;
}

function migrationVersion(string $migrationFile): int
{
    if (!preg_match('/^(\d{3})_.*\.sql$/', basename($migrationFile), $matches)) {
        throw new RuntimeException(sprintf('Nom de migration invalide : %s', basename($migrationFile)));
    }

    return (int) $matches[1];
}
