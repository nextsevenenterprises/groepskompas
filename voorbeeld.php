<?php
// Volledige voorbeelden aanvragen (e-mailadres achterlaten) en downloaden met een persoonlijke link.
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
require __DIR__ . '/inc/schema.php';
start_session();
db()->exec(leads_sql(db_driver())); // tabel bestaat ook bij installaties van vóór deze functie
require __DIR__ . '/inc/aanbod.php';
$camp = campaign_scan();

const VOORBEELDEN = [
    'groepsanalyses' => ['voorbeeld-groepsanalyses.pdf', 'Groepsanalyses (PDF)', 'application/pdf', 'Per groep de cijfers en een invulblad voor de groepsbespreking.'],
    'teambespreking' => ['voorbeeld-teambespreking.pptx', 'Teambespreking (PowerPoint)', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'Alle vakken: per vak de trend van de school en de groepen naast elkaar, met de vragen voor de schoolbespreking.'],
    'rapport' => ['voorbeeld-rapport.pdf', 'Volledig rapport (PDF)', 'application/pdf', 'Alle analyses voor één vak op A4.'],
];
const LEAD_DAYS = 30; // zo lang werkt de persoonlijke downloadlink
const ROLLEN = ['directie' => 'Directie', 'ib' => 'Intern begeleider', 'leerkracht' => 'Leerkracht', 'bestuur' => 'Bestuur', 'anders' => 'Anders'];

$lead = null;
$t = (string)($_GET['t'] ?? '');
if (preg_match('/^[a-f0-9]{64}$/', $t)) {
    $lead = one('SELECT * FROM leads WHERE token_hash = ? AND created_at > ?', [hash('sha256', $t), date('Y-m-d H:i:s', time() - LEAD_DAYS * 86400)]);
}

// bestand downloaden
if ($lead && isset($_GET['f'], VOORBEELDEN[$_GET['f']])) {
    [$file, , $mime] = VOORBEELDEN[$_GET['f']];
    $path = __DIR__ . '/inc/voorbeelden/' . $file;
    if (!is_file($path)) { http_response_code(404); exit('Niet gevonden.'); }
    q('UPDATE leads SET downloads = downloads + 1, last_download_at = ? WHERE id = ?', [now(), $lead['id']]);
    header('Content-Type: ' . $mime);
    header('Content-Disposition: attachment; filename="Groepskompas ' . $file . '"');
    header('Content-Length: ' . filesize($path));
    header('X-Content-Type-Options: nosniff');
    readfile($path);
    exit;
}

$err = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    $email = norm_email((string)($_POST['email'] ?? ''));
    $name = mb_substr(trim((string)($_POST['name'] ?? '')), 0, 120);
    $school = mb_substr(trim((string)($_POST['school'] ?? '')), 0, 160);
    $role = (string)($_POST['role'] ?? '');
    $ipk = ip_hash();
    if (($_POST['website'] ?? '') !== '') { redirect(''); } // onzichtbaar veld: alleen robots vullen dit in
    if (!valid_email($email)) $err = 'Vul een geldig e-mailadres in.';
    elseif (!isset(ROLLEN[$role])) $err = 'Kies je rol.';
    elseif (empty($_POST['ok'])) $err = 'Geef toestemming om de voorbeelden te ontvangen.';
    elseif (too_many('lead-ip', $ipk, 10, 60)) $err = 'Te veel aanvragen. Probeer het over een uur opnieuw.';
    else {
        attempt('lead-ip', $ipk);
        [$tok, $hash] = token();
        q('INSERT INTO leads (email, name, school, role, marketing, token_hash, created_at) VALUES (?,?,?,?,?,?,?)',
            [$email, $name, $school, $role, empty($_POST['marketing']) ? 0 : 1, $hash, now()]);
        if ($camp && !$camp['lead_id']) q('UPDATE campaign_codes SET lead_id = ?, lead_at = ? WHERE id = ?', [(int)db()->lastInsertId(), now(), $camp['id']]);
        $link = url('voorbeeld.php?t=' . $tok);
        send_mail($email, 'Je voorbeelden van Groepskompas',
            "Hallo" . ($name !== '' ? " $name" : '') . ",\n\nBedankt voor je interesse in Groepskompas. Via deze link download je de volledige voorbeelden (groepsanalyses, teambespreking en rapport) van een fictieve school:\n\n$link\n\nDe link werkt " . LEAD_DAYS . " dagen.\n\nDe eerste meting met Groepskompas is gratis. Wil je het met je eigen school gebruiken? Meld je school aan via " . url('aanmelden.php') . "\n\nMet vriendelijke groet,\nGroepskompas · " . (defined('COMPANY_NAME') ? COMPANY_NAME : 'NextSeven Enterprises B.V.') . "\n");
        header('Location: ' . $link . '&nieuw=1');
        exit;
    }
}

header("Content-Security-Policy: default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
?><!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Voorbeelden · Groepskompas</title><link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="assets/site.css?v=<?= h(asset_version('site.css')) ?>"></head>
<body><header class="top small-top"><div class="wrap nav"><a class="brand" href="./"><img src="assets/logo-op-teal.svg" alt="" width="40" height="40"><span><b>Groepskompas</b>Groepsresultaten in één oogopslag</span></a><a class="btn light" href="login.php">Inloggen</a></div></header>
<main><section class="wrap narrow">
<?php if ($lead): ?>
<h1>Je voorbeelden</h1>
<?php if (isset($_GET['nieuw'])): ?><p class="intro">Bedankt! Je kunt de voorbeelden hieronder meteen downloaden. We hebben de link ook naar <b><?= h($lead['email']) ?></b> gemaild; hij werkt <?= LEAD_DAYS ?> dagen.</p><?php else: ?><p class="intro">Hieronder staan de volledige voorbeelden van een fictieve school.</p><?php endif; ?>
<div class="grid one"><?php foreach (VOORBEELDEN as $k => [$f, $l, , $d]): ?><a class="dl" href="voorbeeld.php?t=<?= h($t) ?>&amp;f=<?= h($k) ?>"><b><?= h($l) ?></b><span><?= h($d) ?></span><em>Downloaden</em></a><?php endforeach; ?></div>
<p>Wil je Groepskompas met je eigen school gebruiken? De eerste meting is gratis. <a href="aanmelden.php">Meld je school aan</a>.</p>
<?php else: ?>
<h1>Ontvang de volledige voorbeelden</h1>
<?php if ($t !== ''): ?><p class="err">Deze link is verlopen of klopt niet. Vraag de voorbeelden hieronder opnieuw aan.</p><?php endif; ?>
<p class="intro">Laat je gegevens achter, dan zie je de groepsanalyses, de teambespreking en het rapport van een fictieve school meteen, en sturen we de link ook naar je toe.</p>
<?php if ($err): ?><p class="err" role="alert"><?= h($err) ?></p><?php endif; ?>
<?php include __DIR__ . '/inc/leadform.php'; ?>
<?php endif; ?>
</section></main>
<footer class="wrap foot"><a href="./">Terug naar Groepskompas</a> · <a href="privacy.php">Privacyverklaring</a></footer>
</body></html>
