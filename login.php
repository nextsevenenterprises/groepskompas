<?php
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
start_session();
if (current_user()) redirect('');

$err = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    $email = norm_email((string)($_POST['email'] ?? ''));
    $pw = (string)($_POST['password'] ?? '');
    $ek = hash_hmac('sha256', $email, APP_SECRET);
    if (too_many('login-ip', ip_hash(), 30, 15) || too_many('login-mail', $ek, 10, 15)) {
        $err = 'Te veel pogingen. Wacht een kwartier en probeer het opnieuw.';
    } else {
        $u = one('SELECT u.*, s.deleted_at AS school_deleted FROM users u LEFT JOIN schools s ON s.id = u.school_id WHERE u.email = ?', [$email]);
        // ook zonder account even lang rekenen, zodat niet te zien is welke adressen bestaan
        $ok = password_verify($pw, $u['password_hash'] ?? '$2y$10$j5TNkiBFDWknSQiCOzGLW.jVv3Rs3tDls1iZ26vpiEqKbu9J33Uua');
        $locked = $u && $u['locked_until'] && $u['locked_until'] > now();
        if ($u && $ok && !$locked && $u['active'] && !$u['school_deleted']) {
            if (password_needs_rehash($u['password_hash'], PASSWORD_DEFAULT)) q('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash($pw, PASSWORD_DEFAULT), $u['id']]);
            login_user($u);
            redirect('');
        }
        attempt('login-ip', ip_hash());
        attempt('login-mail', $ek);
        if ($u) {
            $f = (int)$u['failed_logins'] + 1;
            q('UPDATE users SET failed_logins = ?, locked_until = ? WHERE id = ?', [$f, $f % 10 === 0 ? date('Y-m-d H:i:s', time() + 900) : $u['locked_until'], $u['id']]);
            audit($u['school_id'] ? (int)$u['school_id'] : null, (int)$u['id'], 'inloggen mislukt');
        }
        $err = $locked ? 'Dit account is tijdelijk geblokkeerd na te veel pogingen. Probeer het over een kwartier opnieuw.' : 'Dit e-mailadres en wachtwoord horen niet bij elkaar, of het account is niet actief.';
    }
}
page_head('Inloggen');
echo '<h1>Inloggen</h1>' . flash();
if ($err) echo '<p class="err" role="alert">' . h($err) . '</p>';
echo '<form method="post"><input type="hidden" name="csrf" value="' . h(csrf()) . '">'
    . '<label>E-mailadres<input name="email" type="email" required autocomplete="username" autofocus value="' . h($_POST['email'] ?? '') . '"></label>'
    . '<label>Wachtwoord<input name="password" type="password" required autocomplete="current-password"></label>'
    . '<p><button class="btn p">Inloggen</button></p>'
    // zelfde formulier, zodat een al ingevuld e-mailadres meegaat naar de code
    . '<p class="small">Of log in zonder wachtwoord, met een code die we naar je e-mailadres sturen:</p>'
    . '<p><button class="btn" formaction="login-code.php" formnovalidate>Stuur mij een code</button></p></form>'
    . '<p><a href="wachtwoord-vergeten.php">Wachtwoord vergeten?</a> · <a href="./">Over Groepskompas</a></p>'
    . '<p class="small">Nog geen account? Je krijgt een uitnodiging van de directie van je school.</p>';
page_foot();
