<?php
// Eenmalige installatie: maakt de tabellen en het eerste platformaccount (voor jou).
// Stap 1 (inc/setup.php) maakt de instellingen aan; stap 2 hieronder het eerste account.
// Werkt alleen zolang er nog geen accounts zijn; daarna is deze pagina vergrendeld.
declare(strict_types=1);
if (!is_file(__DIR__ . '/inc/config.php')) { require __DIR__ . '/inc/setup.php'; exit; }
require __DIR__ . '/inc/app.php';
require __DIR__ . '/inc/schema.php';
start_session();

$problems = [];
if (str_contains(APP_SECRET, 'VUL_IN') || strlen(APP_SECRET) < 32) $problems[] = 'Vul in inc/config.php bij APP_SECRET een lange willekeurige tekst in.';
if (!is_https() && !in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true)) $problems[] = 'Open deze pagina via https://. Zet in Hostinger eerst SSL aan voor het domein.';
try { db(); } catch (Throwable $e) { $problems[] = 'Geen verbinding met de database. Controleer DB_DSN, DB_USER en DB_PASS in inc/config.php.'; }

$installed = false;
if (!$problems) {
    try { $installed = (int)one('SELECT COUNT(*) AS n FROM users')['n'] > 0; } catch (Throwable $e) { $installed = false; }
}

page_head('Installatie');
echo '<h1>Installeren, stap 2 van 2</h1>';
if ($installed) {
    echo '<p class="msg">Groepskompas is al geïnstalleerd. Deze pagina is vergrendeld.</p><p><a class="btn" href="login.php">Naar inloggen</a></p>';
    page_foot(); exit;
}
if ($problems) {
    echo '<ul class="err">' . implode('', array_map(fn($p) => '<li>' . h($p) . '</li>', $problems)) . '</ul>';
    page_foot(); exit;
}

$err = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    $name = trim((string)($_POST['name'] ?? ''));
    $email = norm_email((string)($_POST['email'] ?? ''));
    $pw = (string)($_POST['password'] ?? '');
    if ($name === '' || !valid_email($email)) $err = 'Vul je naam en een geldig e-mailadres in.';
    elseif ($p = password_problem($pw, $email)) $err = $p;
    elseif ($pw !== ($_POST['password2'] ?? '')) $err = 'De twee wachtwoorden zijn niet gelijk.';
    else {
        foreach (schema_sql(db_driver()) as $sql) db()->exec($sql);
        q('INSERT INTO users (school_id, email, name, password_hash, role, created_at, privacy_ack) VALUES (NULL,?,?,?,?,?,?)',
            [$email, mb_substr($name, 0, 120), password_hash($pw, PASSWORD_DEFAULT), 'super', now(), PRIVACY_VERSION]);
        audit(null, (int)db()->lastInsertId(), 'installatie');
        echo '<p class="msg">Klaar. Je platformaccount is aangemaakt en deze pagina is nu vergrendeld. Log in om je eerste school aan te maken.</p><p><a class="btn" href="login.php">Naar inloggen</a></p>';
        page_foot(); exit;
    }
}
echo '<p>De verbinding met de database werkt. Maak nu jouw eigen platformaccount aan. Met dat account maak je scholen aan. Schoolgegevens zie je er niet mee.</p>';
if ($err) echo '<p class="err">' . h($err) . '</p>';
echo '<form method="post" autocomplete="on"><input type="hidden" name="csrf" value="' . h(csrf()) . '">'
    . '<label>Je naam<input name="name" required maxlength="120" autocomplete="name" value="' . h($_POST['name'] ?? '') . '"></label>'
    . '<label>E-mailadres<input name="email" type="email" required autocomplete="email" value="' . h($_POST['email'] ?? '') . '"></label>'
    . '<label>Wachtwoord (minstens ' . MIN_PASSWORD . ' tekens)<input name="password" type="password" required minlength="' . MIN_PASSWORD . '" autocomplete="new-password"></label>'
    . '<label>Wachtwoord nog een keer<input name="password2" type="password" required autocomplete="new-password"></label>'
    . '<button class="btn p">Installeren</button></form>';
page_foot();
