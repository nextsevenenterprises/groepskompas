<?php
// Demo met een fictieve school, pas te openen nadat iemand een e-mailadres achterlaat en toestemming geeft voor mails over Groepskompas.
// De demo zelf (demo/index.html) is via .htaccess niet rechtstreeks te openen.
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
require __DIR__ . '/inc/schema.php';
start_session();
db()->exec(leads_sql(db_driver())); // tabel bestaat ook bij installaties van vóór deze functie
require __DIR__ . '/inc/aanbod.php';
$camp = campaign_scan(); // persoonlijke code uit een brief (demo.php?c=GK-XXXX)
const LEAD_DAYS = 30; // zo lang werkt de persoonlijke link

// persoonlijke link uit de mail (een aanvraag van de voorbeelden telt mee als daar ook toestemming is gegeven): toegang onthouden en de code uit de adresbalk halen
$t = (string)($_GET['t'] ?? '');
if (preg_match('/^[a-f0-9]{64}$/', $t)) {
    $lead = one('SELECT id FROM leads WHERE token_hash = ? AND marketing = 1 AND created_at > ?', [hash('sha256', $t), date('Y-m-d H:i:s', time() - LEAD_DAYS * 86400)]);
    if ($lead) { $_SESSION['demo_lead'] = (int)$lead['id']; redirect('demo.php'); }
}

// de aanvraag moet nog bestaan: wie verwijderd is, kan er niet meer in
if (!empty($_SESSION['demo_lead']) && one('SELECT id FROM leads WHERE id = ? AND marketing = 1', [$_SESSION['demo_lead']])) {
    security_headers();
    // de demo is één bestand met alles erin, dus hier mogen ingesloten scripts en lettertypen
    header("Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");
    readfile(__DIR__ . '/demo/index.html');
    exit;
}

$err = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    if (($_POST['website'] ?? '') !== '') redirect(''); // onzichtbaar veld: alleen robots vullen dit in
    $email = norm_email((string)($_POST['email'] ?? ''));
    $school = mb_substr(trim((string)($_POST['school'] ?? '')), 0, 160);
    $ipk = ip_hash();
    if (!valid_email($email)) $err = 'Vul een geldig e-mailadres in.';
    elseif (empty($_POST['marketing'])) $err = 'Zet het vinkje om de demo te openen.';
    elseif (too_many('lead-ip', $ipk, 10, 60)) $err = 'Te veel aanvragen. Probeer het over een uur opnieuw.';
    else {
        attempt('lead-ip', $ipk);
        [$tok, $hash] = token();
        q('INSERT INTO leads (email, school, role, marketing, token_hash, created_at) VALUES (?,?,?,?,?,?)',
            [$email, $school, 'demo', 1, $hash, now()]);
        $_SESSION['demo_lead'] = (int)db()->lastInsertId();
        if ($camp && !$camp['lead_id']) q('UPDATE campaign_codes SET lead_id = ?, lead_at = ? WHERE id = ?', [$_SESSION['demo_lead'], now(), $camp['id']]);
        send_mail($email, 'Je link naar de demo van Groepskompas',
            "Hallo,\n\nVia deze link open je de demo van Groepskompas, met een fictieve school:\n\n" . url('demo.php?t=' . $tok) . "\n\nDe link werkt " . LEAD_DAYS . " dagen.\n\nDe eerste meting met Groepskompas is gratis. Wil je het met je eigen school gebruiken? Meld je school aan via " . url('aanmelden.php') . "\n\nMet vriendelijke groet,\nGroepskompas · " . (defined('COMPANY_NAME') ? COMPANY_NAME : 'NextSeven Enterprises B.V.') . "\n");
        redirect('demo.php');
    }
}

header("Content-Security-Policy: default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
?><!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Demo · Groepskompas</title><link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="assets/site.css?v=<?= h(asset_version('site.css')) ?>"></head>
<body><header class="top small-top"><div class="wrap nav"><a class="brand" href="./"><img src="assets/logo-op-teal.svg" alt="" width="40" height="40"><span><b>Groepskompas</b>Groepsresultaten in één oogopslag</span></a><a class="btn light" href="login.php">Inloggen</a></div></header>
<main><section class="wrap narrow">
<h1>Bekijk de demo</h1>
<?php if ($t !== ''): ?><p class="err">Deze link is verlopen of klopt niet. Vul je e-mailadres opnieuw in.</p><?php endif; ?>
<p class="intro">Vul je e-mailadres in, zet het vinkje en klik meteen zelf rond in Groepskompas, met de cijfers van een fictieve school. Je krijgt de link ook per e-mail.</p>
<?php if ($err): ?><p class="err" role="alert"><?= h($err) ?></p><?php endif; ?>
<form class="lead" method="post" action="demo.php"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>">
<div class="row"><label>E-mailadres *<input name="email" type="email" required autocomplete="email" value="<?= h($_POST['email'] ?? '') ?>"></label>
<label>School<input name="school" autocomplete="organization" maxlength="160" value="<?= h($_POST['school'] ?? $camp['school_label'] ?? '') ?>"></label></div>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="check"><input type="checkbox" name="marketing" value="1" required<?= !empty($_POST['marketing']) ? ' checked' : '' ?>> Groepskompas mag mij af en toe mailen over het product. Afmelden kan altijd. *</label>
<button class="btn or">Demo openen</button>
<p class="small dark">We gebruiken je gegevens alleen voor Groepskompas en delen ze met niemand. Zie de <a href="privacy.php#voorbeelden">privacyverklaring</a>.</p>
</form>
</section></main>
<footer class="wrap foot"><a href="./">Terug naar Groepskompas</a> · <a href="privacy.php">Privacyverklaring</a></footer>
</body></html>
