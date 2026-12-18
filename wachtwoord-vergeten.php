<?php
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
start_session();

$done = false;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    $email = norm_email((string)($_POST['email'] ?? ''));
    if (!too_many('reset-ip', ip_hash(), 10, 60)) {
        attempt('reset-ip', ip_hash());
        $u = one('SELECT u.* FROM users u LEFT JOIN schools s ON s.id = u.school_id WHERE u.email = ? AND u.active = 1 AND s.deleted_at IS NULL', [$email])
            ?? one("SELECT * FROM users WHERE email = ? AND active = 1 AND role = 'super'", [$email]);
        if ($u) {
            [$t, $th] = token();
            q('INSERT INTO resets (user_id, token_hash, created_at, expires_at) VALUES (?,?,?,?)', [$u['id'], $th, now(), date('Y-m-d H:i:s', time() + RESET_MINUTES * 60)]);
            send_mail($email, 'Nieuw wachtwoord voor Groepskompas',
                "Hallo {$u['name']},\n\nJe hebt gevraagd om een nieuw wachtwoord voor Groepskompas. Kies een nieuw wachtwoord via deze link (" . RESET_MINUTES . " minuten geldig):\n\n" . url('wachtwoord-herstel.php?token=' . $t) . "\n\nHeb je dit niet zelf gevraagd? Dan kun je deze mail negeren.\n");
            audit($u['school_id'] ? (int)$u['school_id'] : null, (int)$u['id'], 'wachtwoordherstel aangevraagd');
        }
    }
    $done = true;
}
page_head('Wachtwoord vergeten');
echo '<h1>Wachtwoord vergeten</h1>';
if ($done) {
    echo '<p class="msg">Als dit adres bij een account hoort, krijg je binnen een paar minuten een mail met een link. Kijk ook in je map met ongewenste mail.</p>'
        . '<p class="small">Geen mail ontvangen? Vraag de directie van je school om een nieuwe link via het tabblad Team.</p>';
} else {
    echo '<form method="post"><input type="hidden" name="csrf" value="' . h(csrf()) . '">'
        . '<label>E-mailadres<input name="email" type="email" required autocomplete="email" autofocus></label>'
        . '<button class="btn p">Stuur mij een link</button></form>';
}
echo '<p><a href="login.php">Terug naar inloggen</a></p>';
page_foot();
