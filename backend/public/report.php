<?php
declare(strict_types=1);

require_once __DIR__ . '/../Core/Database.php';
require_once __DIR__ . '/../Services/ReportService.php';
require_once __DIR__ . '/../Core/Session.php';
require_once __DIR__ . '/../Core/Authorization.php';
require_once __DIR__ . '/../Core/AuthGuard.php';

use AlbaStock\Core\Database;
use AlbaStock\Services\ReportService;
use AlbaStock\Core\Authorization;
use AlbaStock\Core\AuthGuard;

try {
    $user = AuthGuard::requireAuthenticated();
    Authorization::requirePermission($user, 'voir_rapports');
} catch (\RuntimeException $exception) {
    $message = $exception->getMessage();
    http_response_code(str_contains($message, 'Authentification requise') ? 401 : 403);
    header('Content-Type: text/plain; charset=utf-8');
    echo htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    exit;
}

$enterpriseId = AuthGuard::enterpriseId($user);
$branchId = isset($_GET['succursale_id']) ? (int) $_GET['succursale_id'] : null;
$branchId = Authorization::branchId($user, $branchId);
$db = Database::connection();
$printPreference = 'a4';
$userId = (int) ($user['id'] ?? 0);
if (($user['type'] ?? '') === 'user' && $userId > 0) {
    $printPreferenceQuery = $db->prepare('SELECT preferred_print_paper FROM users WHERE user_id = ? AND entreprise_id = ? LIMIT 1');
    $printPreferenceQuery->bind_param('ii', $userId, $enterpriseId);
    $printPreferenceQuery->execute();
    $storedPreference = $printPreferenceQuery->get_result()->fetch_assoc();
    if (in_array($storedPreference['preferred_print_paper'] ?? '', ['a4', '58mm', '80mm'], true)) {
        $printPreference = (string) $storedPreference['preferred_print_paper'];
    }
}
$companyQuery = $db->prepare('SELECT name, logo FROM entreprises WHERE entreprise_id = ? LIMIT 1');
$companyQuery->bind_param('i', $enterpriseId);
$companyQuery->execute();
$company = $companyQuery->get_result()->fetch_assoc() ?: ['name' => 'ALBA-GEST', 'logo' => null];
$companyName = htmlspecialchars((string) $company['name'], ENT_QUOTES, 'UTF-8');
$logoUrl = !empty($company['logo']) ? '../../' . ltrim((string) $company['logo'], '/') : '';
$rows = (new ReportService($db))->sales($enterpriseId, $branchId);
$showBranchColumn = $branchId === null;
$currencies = [];
$reportTotals = [];
foreach ($rows as $row) {
    foreach (array_merge($row['currency_totals'], $row['paid_currency_totals']) as $balance) {
        $currency = strtoupper(trim((string) ($balance['monais'] ?? '')));
        if ($currency === '') {
            continue;
        }
        $currencies[$currency] = true;
        $reportTotals[$currency] ??= ['total' => 0.0, 'paid' => 0.0];
    }
    foreach ($row['currency_totals'] as $balance) {
        $currency = strtoupper(trim((string) $balance['monais']));
        if ($currency !== '') {
            $reportTotals[$currency]['total'] += (float) $balance['total_amount'];
        }
    }
    foreach ($row['paid_currency_totals'] as $balance) {
        $currency = strtoupper(trim((string) $balance['monais']));
        if ($currency !== '') {
            $reportTotals[$currency]['paid'] += (float) $balance['amount_paid'];
        }
    }
}
$currencies = array_keys($currencies);
sort($currencies);
$statusLabels = [
    'PENDING' => 'En attente',
    'PAID' => 'Payée',
    'PARTIAL' => 'Partiellement payée',
    'CANCELLED' => 'Annulée',
];
header('Content-Type: text/html; charset=utf-8');
?>
<!doctype html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Rapport des ventes - <?= $companyName ?></title>
    <style>
        @page{size:A4;margin:12mm}
        body{font-family:Arial,sans-serif;margin:32px;color:#1d2926}
        .report-heading{display:flex;align-items:center;gap:18px;border-bottom:2px solid #147c70;padding-bottom:12px}
        h1{color:#147c70}
        .company-logo{max-width:100px;max-height:80px;object-fit:contain}
        table{width:100%;border-collapse:collapse;margin-top:24px}
        th,td{border:1px solid #dfe7e2;padding:9px;text-align:left}
        th{background:#e5f2ed}
        .print-controls{position:sticky;top:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px;background:#fff;padding:10px;border-bottom:1px solid #ddd}
        .print-controls label{font-weight:600}
        .print-hint{margin-right:auto;color:#53635d;font-size:11px}
        .print-controls select,.print-controls button,.print-controls input{border:1px solid #cbd5e1;border-radius:5px;padding:9px 12px;font:inherit}
        .print-controls button{border:0;background:#147c70;color:#fff;font-weight:bold;cursor:pointer}
        .print-controls button:disabled{opacity:.55;cursor:not-allowed}
        .print-custom-size{display:flex;gap:8px}
        .print-custom-size label{display:grid;gap:3px;font-size:11px}
        .print-custom-size input{width:110px}
        .print-controls [hidden]{display:none!important}
        @media print{.print-controls{display:none!important}}
    </style>
</head>
<body>
    <div class="print-controls">
        <span class="print-hint">Choisissez la taille ici, puis sélectionnez l’imprimante dans la fenêtre d’impression.</span>
        <label for="print-paper-select">Type d’imprimante / format :</label>
        <select id="print-paper-select" aria-label="Type d’imprimante et format du papier">
            <option value="" selected disabled>Choisissez un format de papier…</option>
            <option value="a4">A4 — imprimante classique<?= $printPreference === 'a4' ? ' (format préféré)' : '' ?></option>
            <option value="57mm">Rouleau thermique 57 mm</option>
            <option value="58mm">Imprimante thermique 58 mm<?= $printPreference === '58mm' ? ' (format préféré)' : '' ?></option>
            <option value="80mm">Imprimante thermique 80 mm<?= $printPreference === '80mm' ? ' (format préféré)' : '' ?></option>
            <option value="110mm">Rouleau thermique 110 mm</option>
            <option value="label-40x30">Étiquette 40 × 30 mm</option>
            <option value="label-50x30">Étiquette 50 × 30 mm</option>
            <option value="label-100x150">Étiquette 100 × 150 mm</option>
            <option value="custom">Format personnalisé (largeur × hauteur)</option>
        </select>
        <div class="print-custom-size" data-print-custom-size hidden>
            <label>Largeur (mm)<input type="number" min="10" max="2000" step="0.1" data-print-custom-width></label>
            <label>Hauteur (mm)<input type="number" min="10" max="2000" step="0.1" data-print-custom-height></label>
        </div>
        <button id="start-print" type="button" disabled>Imprimer</button>
    </div>
    <header class="report-heading">
        <?php if ($logoUrl !== ''): ?><img class="company-logo" src="<?= htmlspecialchars($logoUrl, ENT_QUOTES, 'UTF-8') ?>" alt="Logo <?= $companyName ?>"><?php endif; ?>
        <div><h1>Rapport des ventes</h1><p><?= $companyName ?> · <?= date('d/m/Y H:i') ?></p></div>
    </header>
    <table>
        <thead><tr><th>Facture</th><th>Date</th><?php if ($showBranchColumn): ?><th>Succursale</th><?php endif; ?><th>Client</th><th>Vendeur</th><th>Produits</th><?php foreach ($currencies as $currency): ?><th>Total · <?= htmlspecialchars($currency, ENT_QUOTES, 'UTF-8') ?></th><th>Payé · <?= htmlspecialchars($currency, ENT_QUOTES, 'UTF-8') ?></th><?php endforeach; ?><th>Statut</th></tr></thead>
        <tbody>
            <?php foreach ($rows as $row): ?>
                <tr>
                    <td><?= htmlspecialchars((string) $row['invoice_no'], ENT_QUOTES, 'UTF-8') ?></td>
                    <td><?= htmlspecialchars((string) $row['sale_date'], ENT_QUOTES, 'UTF-8') ?></td>
                    <?php if ($showBranchColumn): ?><td><?= htmlspecialchars((string) $row['succursale'], ENT_QUOTES, 'UTF-8') ?></td><?php endif; ?>
                    <td><?= htmlspecialchars((string) ($row['client'] ?? '-'), ENT_QUOTES, 'UTF-8') ?></td>
                    <td><?= htmlspecialchars((string) ($row['seller_name'] ?? '-'), ENT_QUOTES, 'UTF-8') ?></td>
                    <td><?= htmlspecialchars((string) ($row['product_names'] ?: '—'), ENT_QUOTES, 'UTF-8') ?></td>
                    <?php
                    $saleTotals = [];
                    foreach ($row['currency_totals'] as $balance) {
                        $saleTotals[strtoupper(trim((string) $balance['monais']))] = (float) $balance['total_amount'];
                    }
                    $salePayments = [];
                    foreach ($row['paid_currency_totals'] as $balance) {
                        $salePayments[strtoupper(trim((string) $balance['monais']))] = (float) $balance['amount_paid'];
                    }
                    ?>
                    <?php foreach ($currencies as $currency): ?>
                        <td><?= isset($saleTotals[$currency]) ? htmlspecialchars(number_format($saleTotals[$currency], 2, ',', ' ') . ' ' . $currency, ENT_QUOTES, 'UTF-8') : '—' ?></td>
                        <td><?= isset($salePayments[$currency]) ? htmlspecialchars(number_format($salePayments[$currency], 2, ',', ' ') . ' ' . $currency, ENT_QUOTES, 'UTF-8') : '—' ?></td>
                    <?php endforeach; ?>
                    <td><?= htmlspecialchars($statusLabels[(string) $row['status']] ?? (string) $row['status'], ENT_QUOTES, 'UTF-8') ?></td>
                </tr>
            <?php endforeach; ?>
            <?php if ($rows !== []): ?>
                <tr><th colspan="<?= 5 + ($showBranchColumn ? 1 : 0) ?>">TOTAL</th>
                    <?php foreach ($currencies as $currency): ?>
                        <th><?= htmlspecialchars(number_format($reportTotals[$currency]['total'], 2, ',', ' ') . ' ' . $currency, ENT_QUOTES, 'UTF-8') ?></th>
                        <th><?= htmlspecialchars(number_format($reportTotals[$currency]['paid'], 2, ',', ' ') . ' ' . $currency, ENT_QUOTES, 'UTF-8') ?></th>
                    <?php endforeach; ?>
                    <th></th>
                </tr>
            <?php endif; ?>
        </tbody>
    </table>
    <script>
        const paperSelect = document.getElementById('print-paper-select');
        const printButton = document.getElementById('start-print');
        const customSize = document.querySelector('[data-print-custom-size]');
        const customWidth = document.querySelector('[data-print-custom-width]');
        const customHeight = document.querySelector('[data-print-custom-height]');
        const printFormats = new Map([
            ['a4', {width:null, height:null}],
            ['57mm', {width:57, height:null}],
            ['58mm', {width:58, height:null}],
            ['80mm', {width:80, height:null}],
            ['110mm', {width:110, height:null}],
            ['label-40x30', {width:40, height:30}],
            ['label-50x30', {width:50, height:30}],
            ['label-100x150', {width:100, height:150}],
            ['custom', {custom:true}]
        ]);
        const syncPrintChoice = () => {
            const isCustom = paperSelect.value === 'custom';
            customSize.hidden = !isCustom;
            customWidth.required = isCustom;
            customHeight.required = isCustom;
            const dimensionsValid = !isCustom || [customWidth, customHeight].every(input =>
                Number.isFinite(input.valueAsNumber) && input.valueAsNumber >= 10 && input.valueAsNumber <= 2000);
            printButton.disabled = !printFormats.has(paperSelect.value) || !dimensionsValid;
        };
        paperSelect.addEventListener('change', syncPrintChoice);
        customWidth.addEventListener('input', syncPrintChoice);
        customHeight.addEventListener('input', syncPrintChoice);
        syncPrintChoice();
        printButton.addEventListener('click', () => {
            const paper = paperSelect.value;
            const format = printFormats.get(paper);
            if (!format) {
                window.alert('Choisissez un format de papier pris en charge.');
                return;
            }
            const width = format.custom ? customWidth.valueAsNumber : format.width;
            const height = format.custom ? customHeight.valueAsNumber : format.height;
            if (format.custom && ![width, height].every(value => Number.isFinite(value) && value >= 10 && value <= 2000)) {
                window.alert('Saisissez une largeur et une hauteur entre 10 et 2000 mm.');
                return;
            }
            document.getElementById('selected-paper-rules')?.remove();
            document.body.removeAttribute('data-print-paper');
            if (paper !== 'a4') {
                document.body.dataset.printPaper = paper;
                const style = document.createElement('style');
                style.id = 'selected-paper-rules';
                const tableFontSize = width <= 58 ? '7px' : width <= 80 ? '8px' : '9px';
                style.textContent = `@page{size:${width}mm ${height === null ? 'auto' : `${height}mm`};margin:${height === null ? '2mm' : '1mm'}}@media print{
                    body{margin:0;font-size:8px}
                    .report-heading{gap:5px;padding-bottom:5px}
                    .company-logo{max-width:42px;max-height:38px}
                    h1{font-size:14px}
                    table{width:100%;table-layout:fixed;margin-top:6px}
                    th,td{padding:2px 1px;font-size:${tableFontSize};overflow-wrap:anywhere;white-space:normal}
                }`;
                document.head.append(style);
            }
            window.print();
        });
    </script>
</body>
</html>
