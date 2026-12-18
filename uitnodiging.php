<?php
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
start_session();

$t = (string)($_GET['token'] ?? $_POST['token'] ?? '');
$inv = preg_match('/^[a-f0-9]{64}$/', $t) ? one('SELECT i.*, s.name AS school_name FROM invites i JOIN schools s ON s.id = i.school_id WHERE i.token_hash = ? AND i.used_at IS NULL AND i.expires_at > ? AND s.deleted_at IS NULL', [hash('sha256', $t), now()]) : null;

page_head('Uitnodiging');
if (!$inv) {
    echo '<h1>Uitnodiging</h1><p class="err">Deze uitnodiging is verlopen of al gebruikt. Vraag de directie van je school om een nieuwe.</p><p><a href="login.php">Naar inloggen</a></p>';
    page_foot(); exit;
}
$exists = one('SELECT id FROM users WHERE email = ?', [$inv['email']]);
echo '<h1>Welkom bij Groepskompas</h1><p>Je bent uitgenodigd voor <b>' . h($inv['school_name']) . '</b> als ' . h(strtolower(ROLES[$inv['role']] ?? $inv['role'])) . '.</p>';
if ($exists) {
    echo '<p class="err">Er bestaat al een account met ' . h($inv['email']) . '. Eén e-mailadres kan bij één school horen. Neem contact op met de directie van je school.</p>';
    page_foot(); exit;
}
$err = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    $name = trim((string)($_POST['name'] ?? ''));
    $pw = (string)($_POST['password'] ?? '');
    if ($name === '') $err = 'Vul je naam in.';
    elseif ($p = password_problem($pw, $inv['email'])) $err = $p;
    elseif ($pw !== ($_POST['password2'] ?? '')) $err = 'De twee wachtwoorden zijn niet gelijk.';
    elseif (empty($_POST['privacy'])) $err = 'Lees de privacyverklaring en vink het vakje aan.';
    else {
        db()->beginTransaction();
        q('UPDATE invites SET used_at = ? WHERE id = ?', [now(), $inv['id']]);
        q('INSERT INTO users (school_id, email, name, password_hash, role, created_at, privacy_ack) VALUES (?,?,?,?,?,?,?)',
            [$inv['school_id'], $inv['email'], mb_substr($name, 0, 120), password_hash($pw, PASSWORD_DEFAULT), $inv['role'], now(), PRIVACY_VERSION]);
        $uid = (int)db()->lastInsertId();
        db()->commit();
        audit((int)$inv['school_id'], $uid, 'account aangemaakt', ROLES[$inv['role']] ?? $inv['role']);
        login_user(one('SELECT * FROM users WHERE id = ?', [$uid]));
        redirect('');
    }
}
if ($err) echo '<p class="err" role="alert">' . h($err) . '</p>';
echo '<form method="post"><input type="hidden" name="csrf" value="' . h(csrf()) . '"><input type="hidden" name="token" value="' . h($t) . '">'
    . '<label>E-mailadres<input type="email" name="username" value="' . h($inv['email']) . '" autocomplete="username" readonly></label>'
    . '<label>Je naam<input name="name" required maxlength="120" autocomplete="name" value="' . h($_POST['name'] ?? '') . '" autofocus></label>'
    . '<label>Kies een wachtwoord (minstens ' . MIN_PASSWORD . ' tekens)<input name="password" type="password" required minlength="' . MIN_PASSWORD . '" autocomplete="new-password"></label>'
    . '<label>Nog een keer<input name="password2" type="password" required autocomplete="new-password"></label>'
    . '<label class="check"><input type="checkbox" name="privacy" value="1" required> Ik heb de <a href="privacy.php" target="_blank" rel="noopener">privacyverklaring</a> gelezen.</label>'
    . '<button class="btn p">Account aanmaken</button></form>';
page_foot();
