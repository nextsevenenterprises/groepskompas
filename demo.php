<?php
// Demo met een fictieve school, pas te openen via de link die we mailen nadat iemand een e-mailadres
// achterlaat en toestemming geeft voor mails over Groepskompas. De toestemming telt pas als de link is geopend.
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
    $lead = one("SELECT id, role, downloads FROM leads WHERE token_hash = ? AND (marketing = 1 OR role = 'demo') AND created_at > ?", [hash('sha256', $t), date('Y-m-d H:i:s', time() - LEAD_DAYS * 86400)]);
    if ($lead) {
        // eerste keer geopend: het adres klopt, dus nu geldt de toestemming. Later niet opnieuw, zodat een afmelding blijft staan.
        if ($lead['role'] === 'demo') q('UPDATE leads SET downloads = downloads + 1, last_download_at = ?' . ((int)$lead['downloads'] === 0 ? ', marketing = 1' : '') . ' WHERE id = ?', [now(), $lead['id']]);
        $_SESSION['demo_lead'] = (int)$lead['id'];
        redirect('demo.php');
    }
}

// de aanvraag moet nog bestaan: wie verwijderd is, kan er niet meer in
if (!empty($_SESSION['demo_lead']) && one('SELECT id FROM leads WHERE id = ?', [$_SESSION['demo_lead']])) {
    security_headers();
    // de demo is één bestand met alles erin, dus hier mogen ingesloten scripts en lettertypen
    header("Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");
    readfile(__DIR__ . '/demo/index.html');
    exit;
}

$err = ''; $done = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    if (($_POST['website'] ?? '') !== '') redirect(''); // onzichtbaar veld: alleen robots vullen dit in
    $email = norm_email((string)($_POST['email'] ?? ''));
    $school = mb_substr(trim((string)($_POST['school'] ?? '')), 0, 160);
    $ipk = ip_hash();
    $mk = hash_hmac('sha256', $email, APP_SECRET);
    if (!valid_email($email)) $err = 'Vul een geldig e-mailadres in.';
    elseif (empty($_POST['marketing'])) $err = 'Zet het vinkje om de demo te openen.';
    elseif (too_many('lead-ip', $ipk, 10, 60) || too_many('lead-mail', $mk, 3, 60)) $err = 'Te veel aanvragen. Probeer het over een uur opnieuw.';
    else {
        attempt('lead-ip', $ipk);
        attempt('lead-mail', $mk);
        [$tok, $hash] = token();
        q('INSERT INTO leads (email, school, role, marketing, token_hash, created_at) VALUES (?,?,?,?,?,?)',
            [$email, $school, 'demo', 0, $hash, now()]);
        $id = (int)db()->lastInsertId();
        $sent = send_mail($email, 'Je link naar de demo van Groepskompas',
            "Hallo,\n\nOpen de demo van Groepskompas, met een fictieve school, via deze link:\n\n" . url('demo.php?t=' . $tok) . "\n\nDe link werkt " . LEAD_DAYS . " dagen. Met het openen bevestig je dat we je af en toe mogen mailen over Groepskompas; afmelden kan altijd door op een mail te antwoorden.\n\nHeb je dit niet aangevraagd? Dan kun je deze mail negeren.\n\nDe eerste meting met Groepskompas is gratis. Wil je het met je eigen school gebruiken? Meld je school aan via " . url('aanmelden.php') . "\n\nMet vriendelijke groet,\nGroepskompas · " . (defined('COMPANY_NAME') ? COMPANY_NAME : 'NextSeven Enterprises B.V.') . "\n");
        if ($sent) {
            if ($camp && !$camp['lead_id']) q('UPDATE campaign_codes SET lead_id = ?, lead_at = ? WHERE id = ?', [$id, now(), $camp['id']]);
            $done = $email;
        } else {
            q('DELETE FROM leads WHERE id = ?', [$id]);
            $err = 'De mail kon niet worden verstuurd. Probeer het later opnieuw.';
        }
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
<?php if ($done): ?>
<h1>Check je mail</h1>
<p class="intro">We hebben een mail gestuurd naar <b><?= h($done) ?></b>. Klik op de link daarin en je zit meteen in de demo.</p>
<p class="small dark">Geen mail ontvangen? Kijk ook in je spam. Klopt het adres niet? <a href="demo.php">Vul het opnieuw in</a>. De link is <?= LEAD_DAYS ?> dagen geldig.</p>
<?php else: ?>
<h1>Bekijk de demo</h1>
<?php if ($t !== ''): ?><p class="err">Deze link is verlopen of klopt niet. Vul je e-mailadres opnieuw in.</p><?php endif; ?>
<p class="intro">Vul je e-mailadres in en zet het vinkje. We mailen je een link waarmee je zelf rondklikt in Groepskompas, met de cijfers van een fictieve school.</p>
<?php if ($err): ?><p class="err" role="alert"><?= h($err) ?></p><?php endif; ?>
<form class="lead" method="post" action="demo.php"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>">
<div class="row"><label>E-mailadres *<input name="email" type="email" required autocomplete="email" value="<?= h($_POST['email'] ?? '') ?>"></label>
<label>School<input name="school" autocomplete="organization" maxlength="160" value="<?= h($_POST['school'] ?? $camp['school_label'] ?? '') ?>"></label></div>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="check"><input type="checkbox" name="marketing" value="1" required<?= !empty($_POST['marketing']) ? ' checked' : '' ?>> Groepskompas mag mij af en toe mailen over het product. Afmelden kan altijd. *</label>
<button class="btn or">Stuur mij de link</button>
<p class="small dark">We gebruiken je gegevens alleen voor Groepskompas en delen ze met niemand. Zie de <a href="privacy.php#voorbeelden">privacyverklaring</a>.</p>
</form>
<?php endif; ?>
</section></main>
<footer class="wrap foot"><a href="./">Terug naar Groepskompas</a> · <a href="privacy.php">Privacyverklaring</a></footer>
</body></html>
