<?php
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
start_session();

$t = (string)($_GET['token'] ?? $_POST['token'] ?? '');
$r = preg_match('/^[a-f0-9]{64}$/', $t) ? one('SELECT r.*, u.email, u.name, u.school_id, u.active FROM resets r JOIN users u ON u.id = r.user_id WHERE r.token_hash = ? AND r.used_at IS NULL AND r.expires_at > ?', [hash('sha256', $t), now()]) : null;

page_head('Nieuw wachtwoord');
echo '<h1>Nieuw wachtwoord kiezen</h1>';
if (!$r || !$r['active']) {
    echo '<p class="err">Deze link is verlopen of al gebruikt.</p><p><a href="wachtwoord-vergeten.php">Vraag een nieuwe link aan</a></p>';
    page_foot(); exit;
}
$err = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    $pw = (string)($_POST['password'] ?? '');
    if ($p = password_problem($pw, $r['email'])) $err = $p;
    elseif ($pw !== ($_POST['password2'] ?? '')) $err = 'De twee wachtwoorden zijn niet gelijk.';
    else {
        // nieuw wachtwoord en alle bestaande sessies van dit account beëindigen
        q('UPDATE users SET password_hash = ?, session_gen = session_gen + 1, failed_logins = 0, locked_until = NULL WHERE id = ?', [password_hash($pw, PASSWORD_DEFAULT), $r['user_id']]);
        q('UPDATE resets SET used_at = ? WHERE user_id = ? AND used_at IS NULL', [now(), $r['user_id']]);
        audit($r['school_id'] ? (int)$r['school_id'] : null, (int)$r['user_id'], 'wachtwoord gewijzigd via link');
        $_SESSION['flash'] = 'Je nieuwe wachtwoord is opgeslagen. Log in.';
        redirect('login.php');
    }
}
if ($err) echo '<p class="err" role="alert">' . h($err) . '</p>';
echo '<p>Voor ' . h($r['email']) . '.</p><form method="post"><input type="hidden" name="csrf" value="' . h(csrf()) . '"><input type="hidden" name="token" value="' . h($t) . '">'
    . '<input type="email" name="username" value="' . h($r['email']) . '" autocomplete="username" hidden>'
    . '<label>Nieuw wachtwoord (minstens ' . MIN_PASSWORD . ' tekens)<input name="password" type="password" required minlength="' . MIN_PASSWORD . '" autocomplete="new-password" autofocus></label>'
    . '<label>Nog een keer<input name="password2" type="password" required autocomplete="new-password"></label>'
    . '<button class="btn p">Opslaan</button></form>';
page_foot();
