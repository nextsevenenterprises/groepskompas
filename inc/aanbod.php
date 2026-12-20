<?php
// Aanbod en aanmeldvoorwaarden voor nieuwe scholen, op één plek.
// LET OP: dit is de korte aanmeldtekst. De volledige algemene voorwaarden (abonnement, verlenging,
// opzegging, aansprakelijkheid) moeten nog juridisch worden opgesteld en hier worden gekoppeld.
declare(strict_types=1);

const AANBOD_DEADLINE = '2027-03-01';   // aanmelden vóór deze datum
const AANBOD_FREE_UNTIL = '2027-04-30'; // de middenmeting van 2027 is gratis tot en met deze datum
const CANCEL_BEFORE = '2027-05-01';     // kosteloos opzeggen kan tot deze datum
const PRICE_PER_PUPIL = 1.00; // euro per leerling in groep 3 t/m 8 per schooljaar, excl. btw
const VAT_PCT = 21;
const CODE_CHARS = 'ACDEFGHJKMNPQRTUVWXY34679'; // zonder verwarrende tekens (0/O, 1/I/L, 2/Z, 5/S, 8/B)
const FOLLOWUP = ['nieuw' => 'Nieuw', 'nabellen' => 'Nabellen', 'gebeld' => 'Gebeld', 'tweede brief' => 'Tweede brief', 'geen interesse' => 'Geen interesse'];

function aanbod_tekst(): string
{
    return 'Meld je school aan vóór 1 maart 2027. De middenmeting van 2027 is gratis. Daarna € 1 per leerling in groep 3 t/m 8 per schooljaar, excl. btw (€ 1,21 incl. btw), gefactureerd vóór de eindmeting. Opzeggen kan kosteloos tot 1 mei 2027 met één mail.';
}

function campaign_tables(): void
{
    require_once __DIR__ . '/schema.php';
    foreach (campaign_sql(db_driver()) as $sql) db()->exec($sql);
}

function norm_code(string $c): string
{
    $c = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', $c) ?? '');
    if (str_starts_with($c, 'GK')) $c = substr($c, 2);
    return preg_match('/^[' . CODE_CHARS . ']{4,6}$/', $c) ? 'GK-' . $c : '';
}

function new_code(): string
{
    for ($i = 0; $i < 50; $i++) {
        $c = 'GK-';
        for ($j = 0; $j < 4; $j++) $c .= CODE_CHARS[random_int(0, strlen(CODE_CHARS) - 1)];
        if (!one('SELECT id FROM campaign_codes WHERE code = ?', [$c])) return $c;
    }
    throw new RuntimeException('Geen vrije code gevonden.');
}

// ?c=CODE: scan vastleggen en de code in de sessie bewaren (één keer per sessie geteld)
function campaign_scan(): ?array
{
    $raw = (string)($_GET['c'] ?? '');
    if ($raw !== '') {
        campaign_tables();
        $code = norm_code($raw);
        $row = $code !== '' ? one('SELECT * FROM campaign_codes WHERE code = ?', [$code]) : null;
        if ($row) {
            if (($_SESSION['campaign'] ?? '') !== $code) {
                q('UPDATE campaign_codes SET scans = scans + 1, scanned_at = COALESCE(scanned_at, ?) WHERE id = ?', [now(), $row['id']]);
            }
            $_SESSION['campaign'] = $code;
        }
    }
    $code = (string)($_SESSION['campaign'] ?? '');
    if ($code === '') return null;
    campaign_tables();
    return one('SELECT * FROM campaign_codes WHERE code = ?', [$code]);
}
