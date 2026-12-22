-- Rend facultative l'ancienne colonne après copie vers symbole par la migration 012.
SET @assouplir_ancienne_abbreviation_sql = IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = DATABASE()
          AND table_name = 'unites_mesure'
          AND column_name = 'abbreviation'
    ),
    'ALTER TABLE unites_mesure MODIFY COLUMN abbreviation VARCHAR(15) NULL DEFAULT NULL',
    'SELECT 1'
);
PREPARE assouplir_ancienne_abbreviation FROM @assouplir_ancienne_abbreviation_sql;
EXECUTE assouplir_ancienne_abbreviation;
DEALLOCATE PREPARE assouplir_ancienne_abbreviation;
