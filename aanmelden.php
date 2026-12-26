<?php
// Een school meldt zichzelf aan. De uitnodigingsmail aan de directeur dient als controle van het e-mailadres:
// pas na het aanmaken van het account (en het accepteren van de verwerkersovereenkomst) is de school actief.
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
require __DIR__ . '/inc/aanbod.php';
start_session();
campaign_tables();
$camp = campaign_scan();

const AANMELD_ROLLEN = ['directie' => 'Directeur of schoolleider', 'ib' => 'Intern begeleider (met akkoord van de directie)', 'bestuur' => 'Bestuur'];

$err = ''; $done = '';
$v = fn(string $k, string $d = '') => (string)($_POST[$k] ?? $d);
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    if (($_POST['website'] ?? '') !== '') redirect(''); // onzichtbaar veld: alleen robots vullen dit in
    $school = mb_substr(trim($v('school')), 0, 120);
    $name = mb_substr(trim($v('name')), 0, 120);
    $email = norm_email($v('email'));
    $role = $v('role');
    $pupils = trim($v('pupils'));
    $codeIn = trim($v('code'));
    $code = $codeIn !== '' ? norm_code($codeIn) : '';
    $crow = $code !== '' ? one('SELECT * FROM campaign_codes WHERE code = ?', [$code]) : null;
    $ipk = ip_hash();
    if ($school === '') $err = 'Vul de naam van de school in.';
    elseif ($name === '') $err = 'Vul je naam in.';
    elseif (!valid_email($email)) $err = 'Vul een geldig e-mailadres in.';
    elseif (!isset(AANMELD_ROLLEN[$role])) $err = 'Kies je rol.';
    elseif ($pupils !== '' && (!ctype_digit($pupils) || (int)$pupils < 1 || (int)$pupils > 3000)) $err = 'Vul bij het aantal leerlingen een getal in, of laat het leeg.';
    elseif ($codeIn !== '' && !$crow) $err = 'Deze code kennen we niet. Controleer de code uit de brief, of laat het veld leeg.';
    elseif ($crow && $crow['school_id']) $err = 'Met deze code is al een school aangemeld. Neem contact met ons op als dit niet klopt.';
    elseif (empty($_POST['bevoegd'])) $err = 'Bevestig dat je namens de school mag aanmelden.';
    elseif (empty($_POST['akkoord'])) $err = 'Ga akkoord met de aanmeldvoorwaarden.';
    elseif (one('SELECT id FROM users WHERE email = ?', [$email])) $err = 'Dit e-mailadres heeft al een account. Log in, of gebruik "wachtwoord vergeten".';
    elseif (too_many('aanmeld-ip', $ipk, 5, 60)) $err = 'Te veel aanmeldingen vanaf dit adres. Probeer het over een uur opnieuw.';
    else {
        attempt('aanmeld-ip', $ipk);
        db()->beginTransaction();
        q('INSERT INTO schools (name, created_at) VALUES (?, ?)', [$school, now()]);
        $sid = (int)db()->lastInsertId();
        [$t, $th] = token();
        q('INSERT INTO invites (school_id, email, role, token_hash, created_by, created_at, expires_at) VALUES (?,?,?,?,?,?,?)',
            [$sid, $email, 'beheerder', $th, null, now(), date('Y-m-d H:i:s', time() + INVITE_DAYS * 86400)]);
        q('INSERT INTO subscriptions (school_id, plan, source_code, started_at, free_until, cancel_before, signed_by, pupils) VALUES (?,?,?,?,?,?,?,?)',
            [$sid, 'proef', $crow ? $code : null, now(), AANBOD_FREE_UNTIL, CANCEL_BEFORE, $name . ' (' . AANMELD_ROLLEN[$role] . ', ' . $email . ')', $pupils === '' ? null : (int)$pupils]);
        if ($crow) q('UPDATE campaign_codes SET school_id = ?, registered_at = ? WHERE id = ?', [$sid, now(), $crow['id']]);
        db()->commit();
        if (preg_match('/^[a-f0-9]{8}$/', (string)($_SESSION['via'] ?? ''))) { referral_table(); q('INSERT INTO referrals (via, kind, school_id, created_at) VALUES (?,?,?,?)', [$_SESSION['via'], 'aanmelding', $sid, now()]); }
        audit($sid, null, 'school aangemeld', ($crow ? $code . ' · ' : '') . AANMELD_ROLLEN[$role]);
        $link = url('uitnodiging.php?token=' . $t);
        send_mail($email, 'Bevestig de aanmelding van ' . $school . ' bij Groepskompas',
            "Hallo $name,\n\nBedankt voor het aanmelden van $school bij Groepskompas.\n\nMaak via deze link je account aan (" . INVITE_DAYS . " dagen geldig). Daarna accepteer je namens de school de verwerkersovereenkomst en nodig je je collega's uit:\n\n$link\n\nJe aanmelding: " . aanbod_tekst() . "\n\nHeb je je niet aangemeld? Dan kun je deze mail negeren; zonder account gebeurt er niets.\n\nMet vriendelijke groet,\nGroepskompas · " . (defined('COMPANY_NAME') ? COMPANY_NAME : 'NextSeven Enterprises B.V.') . "\n");
        $done = $email;
        unset($_SESSION['campaign']);
    }
}

header("Content-Security-Policy: default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
$opt = fn(array $a, string $sel) => implode('', array_map(fn($k) => '<option value="' . h($k) . '"' . ($k === $sel ? ' selected' : '') . '>' . h($a[$k]) . '</option>', array_keys($a)));
?><!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>School aanmelden · Groepskompas</title><link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="assets/site.css?v=<?= h(asset_version('site.css')) ?>"></head>
<body><header class="top small-top"><div class="wrap nav"><a class="brand" href="./"><img src="assets/logo-op-teal.svg" alt="" width="40" height="40"><span><b>Groepskompas</b>Groepsresultaten in één oogopslag</span></a><a class="btn light" href="login.php">Inloggen</a></div></header>
<main><section class="wrap narrow">
<?php if ($done): ?>
<h1>Check je mail</h1>
<p class="intro">We hebben een mail gestuurd naar <b><?= h($done) ?></b>. Maak via de link daarin je account aan. Daarna accepteer je de verwerkersovereenkomst en kun je meteen beginnen; er staan al voorbeeldgegevens klaar.</p>
<p class="small dark">Geen mail ontvangen? Kijk ook in je spam. De link is <?= INVITE_DAYS ?> dagen geldig.</p>
<?php else: ?>
<h1>Meld je school aan</h1>
<p class="intro">Binnen een paar minuten werk je met de resultaten van je eigen school.</p>
<div class="terms"><b>Zo werkt het</b><p><?= h(aanbod_tekst()) ?></p></div>
<?php if ($err): ?><p class="err" role="alert"><?= h($err) ?></p><?php endif; ?>
<form class="lead" method="post" action="aanmelden.php"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>">
<label>Naam van de school *<input name="school" required maxlength="120" autocomplete="organization" value="<?= h($v('school', $camp['school_label'] ?? '')) ?>"></label>
<div class="row"><label>Je naam *<input name="name" required maxlength="120" autocomplete="name" value="<?= h($v('name')) ?>"></label>
<label>E-mailadres *<input name="email" type="email" required autocomplete="email" value="<?= h($v('email')) ?>"></label></div>
<div class="row"><label>Je rol *<select name="role" required><option value="">Kies…</option><?= $opt(AANMELD_ROLLEN, $v('role')) ?></select></label>
<label>Aantal leerlingen in groep 3 t/m 8<input name="pupils" inputmode="numeric" maxlength="4" value="<?= h($v('pupils')) ?>"></label></div>
<label>Code uit de brief (als je die hebt)<input name="code" maxlength="10" autocomplete="off" value="<?= h($v('code', $camp['code'] ?? '')) ?>" placeholder="GK-XXXX"></label>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="check"><input type="checkbox" name="bevoegd" value="1" required<?= !empty($_POST['bevoegd']) ? ' checked' : '' ?>> Ik ben bevoegd om de school aan te melden, of doe dit met akkoord van de directie. *</label>
<label class="check"><input type="checkbox" name="akkoord" value="1" required<?= !empty($_POST['akkoord']) ? ' checked' : '' ?>> Ik ga akkoord met de aanmeldvoorwaarden hierboven, de <a href="verwerkersovereenkomst.php">verwerkersovereenkomst</a> en de <a href="privacy.php">privacyverklaring</a>. *</label>
<button class="btn or">School aanmelden</button>
<p class="small dark">Je ontvangt een mail om je account aan te maken. Pas daarna wordt de omgeving van je school actief.</p>
</form>
<?php endif; ?>
</section></main>
<footer class="wrap foot"><a href="./">Terug naar Groepskompas</a> · <a href="privacy.php">Privacyverklaring</a></footer>
</body></html>
