<?php
declare(strict_types=1);

$projectRoot = dirname(__DIR__, 2);
$manifestContents = file_get_contents($projectRoot . '/front/package.json');
if ($manifestContents === false) {
    throw new RuntimeException('Le manifeste de version frontend est introuvable.');
}

$manifest = json_decode($manifestContents, true, 512, JSON_THROW_ON_ERROR);
$releaseVersion = $manifest['version'] ?? null;
if (!is_string($releaseVersion) || preg_match('/\A\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?\z/', $releaseVersion) !== 1) {
    throw new UnexpectedValueException('La version frontend doit respecter le format semver.');
}

$buildDate = getenv('APP_BUILD_DATE');
if (!is_string($buildDate) || trim($buildDate) === '') {
    $sourceDateEpoch = getenv('SOURCE_DATE_EPOCH');
    if (is_string($sourceDateEpoch) && $sourceDateEpoch !== '') {
        if (preg_match('/\A\d{1,10}\z/', $sourceDateEpoch) !== 1) {
            throw new UnexpectedValueException('SOURCE_DATE_EPOCH doit être un timestamp Unix positif.');
        }
        $buildDate = gmdate('Y-m-d', (int) $sourceDateEpoch);
    }
}
if (!is_string($buildDate) || trim($buildDate) === '') {
    $buildVersionPath = $projectRoot . '/front/build-version.txt';
    if (is_file($buildVersionPath)) {
        $buildDate = trim((string) file_get_contents($buildVersionPath));
    }
}
if (!is_string($buildDate) || trim($buildDate) === '') {
    $buildDate = gmdate('Y-m-d');
}

$buildDate = trim($buildDate);
$date = DateTimeImmutable::createFromFormat('!Y-m-d', $buildDate, new DateTimeZone('UTC'));
$dateErrors = DateTimeImmutable::getLastErrors();
if (
    $date === false
    || ($dateErrors !== false && ($dateErrors['warning_count'] > 0 || $dateErrors['error_count'] > 0))
    || $date->format('Y-m-d') !== $buildDate
) {
    throw new UnexpectedValueException('La date du build doit respecter le format AAAA-MM-JJ.');
}

header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
echo 'v' . $releaseVersion . ' · ' . $date->format('d/m/Y');
