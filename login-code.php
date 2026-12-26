<?php
// Inloggen met een eenmalige code per e-mail, als alternatief voor het wachtwoord (login.php).
// De code staat alleen als hash in de sessie en werkt dus alleen in de browser waarin hij is aangevraagd.
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
start_session();
if (current_user()) redirect('');

const CODE_MINUTES = 10; // geldigheid van een code
const CODE_TRIES = 5;    // zo vaak mag je een code intypen; daarna is een nieuwe nodig

function code_hash(string $code): string { return hash_hmac('sha256', 'inlogcode|' . $code, APP_SECRET); }

$err = '';
$email = norm_email((string)($_POST['email'] ?? ''));

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);

    if (isset($_POST['code'])) {
        $p = $_SESSION['login_code'] ?? null;
        if (!$p || $p['expires'] < time()) {
            unset($_SESSION['login_code']);
            $email = $p['email'] ?? '';
            $err = 'Deze code is verlopen. Vraag een nieuwe aan.';
        } elseif (too_many('login-ip', ip_hash(), 30, 15)) {
            $err = 'Te veel pogingen. Wacht een kwartier en probeer het opnieuw.';
        } elseif (hash_equals($p['hash'], code_hash((string)preg_replace('/\D/', '', (string)$_POST['code'])))) {
            unset($_SESSION['login_code']); // een code werkt één keer
            $u = one('SELECT u.*, s.deleted_at AS school_deleted FROM users u LEFT JOIN schools s ON s.id = u.school_id WHERE u.id = ?', [$p['uid']]);
            // session_gen verandert bij een nieuw wachtwoord of blokkade; dan vervalt ook een openstaande code
            if ($u && $u['active'] && !$u['school_deleted'] && (int)$u['session_gen'] === $p['gen']) {
                login_user($u); // heft ook een blokkade na foute wachtwoorden op, net als een nieuw wachtwoord via de mail
                redirect('');
            }
            $err = 'Deze code is verlopen. Vraag een nieuwe aan.';
        } else {
            attempt('login-ip', ip_hash());
            if ($p['uid']) audit($p['school'], $p['uid'], 'inloggen mislukt', 'code per e-mail');
            if (++$_SESSION['login_code']['tries'] >= CODE_TRIES) {
                unset($_SESSION['login_code']);
                $email = $p['email'];
                $err = 'Deze code is te vaak verkeerd ingevuld. Vraag een nieuwe aan.';
            } else {
                $err = 'Deze code klopt niet. Controleer de cijfers uit de laatste mail.';
            }
        }
    } elseif (isset($_POST['opnieuw'])) {
        $email = $_SESSION['login_code']['email'] ?? '';
        unset($_SESSION['login_code']);
    } elseif ($email !== '' && !valid_email($email)) {
        $err = 'Vul een geldig e-mailadres in.';
    } elseif ($email !== '') {
        $ek = hash_hmac('sha256', $email, APP_SECRET);
        if (too_many('code-ip', ip_hash(), 30, 15) || too_many('code-mail', $ek, 5, 60) || too_many('code-mail', $ek, 15, 1440)) {
            $err = 'Er zijn te veel codes aangevraagd. Probeer het later opnieuw of log in met je wachtwoord.';
        } else {
            attempt('code-ip', ip_hash());
            attempt('code-mail', $ek);
            $u = one('SELECT u.*, s.deleted_at AS school_deleted FROM users u LEFT JOIN schools s ON s.id = u.school_id WHERE u.email = ?', [$email]);
            if ($u && (!$u['active'] || $u['school_deleted'])) $u = null;
            $code = str_pad((string)random_int(0, 999999), 6, '0', STR_PAD_LEFT);
            // zonder account ziet alles er hetzelfde uit, zodat niet te zien is welke adressen bestaan; de code wordt dan nergens getoond of verstuurd
            $_SESSION['login_code'] = [
                'uid' => $u ? (int)$u['id'] : 0, 'gen' => $u ? (int)$u['session_gen'] : 0, 'school' => $u && $u['school_id'] ? (int)$u['school_id'] : null,
                'email' => $email, 'hash' => code_hash($code), 'expires' => time() + CODE_MINUTES * 60, 'tries' => 0,
            ];
            header('Location: ' . url('login-code.php'));
            session_write_close();
            // eerst antwoorden en dan pas mailen: zo verraadt ook de wachttijd niet of een account bestaat
            if (function_exists('fastcgi_finish_request')) fastcgi_finish_request();
            elseif (function_exists('litespeed_finish_request')) litespeed_finish_request();
            if ($u) {
                $ok = send_mail($email, 'Je inlogcode voor Groepskompas',
                    "Hallo {$u['name']},\n\nJe inlogcode voor Groepskompas is:\n\n" . substr($code, 0, 3) . ' ' . substr($code, 3) . "\n\nVul de code in op de pagina waar je hem hebt aangevraagd. De code is " . CODE_MINUTES . " minuten geldig en werkt één keer.\n\nGeef deze code aan niemand door; wij vragen er nooit om. Heb je geen code aangevraagd? Dan kun je deze mail negeren.\n");
                audit($u['school_id'] ? (int)$u['school_id'] : null, (int)$u['id'], $ok ? 'inlogcode aangevraagd' : 'inlogcode mailen mislukt');
            }
            exit;
        }
    }
}

$p = $_SESSION['login_code'] ?? null;
$csrf = '<input type="hidden" name="csrf" value="' . h(csrf()) . '">';
page_head('Inloggen met een code');
echo '<h1>Inloggen met een code</h1>';
if ($err) echo '<p class="err" role="alert">' . h($err) . '</p>';
if ($p) {
    if (!$err) echo '<p class="msg">Als ' . h($p['email']) . ' bij een account hoort, krijg je binnen een paar minuten een mail met een code van 6 cijfers.</p>';
    echo '<form method="post" action="login-code.php">' . $csrf
        . '<label>Code uit de mail<input name="code" required inputmode="numeric" autocomplete="one-time-code" maxlength="12" autofocus></label>'
        . '<p><button class="btn p">Inloggen</button></p></form>'
        . '<p class="small">De code is ' . CODE_MINUTES . ' minuten geldig. Laat deze pagina open terwijl je je mail bekijkt. Niets ontvangen? Kijk ook in je map met ongewenste mail.</p>'
        . '<form method="post" action="login-code.php">' . $csrf . '<p><button class="btn" name="opnieuw" value="1">Nieuwe code of ander e-mailadres</button></p></form>';
} else {
    echo '<p>Je krijgt een mail met een code van 6 cijfers. Daarmee log je in zonder wachtwoord.</p>'
        . '<form method="post" action="login-code.php">' . $csrf
        . '<label>E-mailadres<input name="email" type="email" required autocomplete="username" autofocus value="' . h($email) . '"></label>'
        . '<button class="btn p">Stuur mij een code</button></form>';
}
echo '<p><a href="login.php">Inloggen met je wachtwoord</a></p>';
page_foot();
