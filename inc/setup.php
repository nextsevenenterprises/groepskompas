<?php
// Installatie stap 1: maakt inc/config.php aan vanuit een formulier.
// Alleen wie de databasegegevens uit hPanel kent, kan dit afronden: de database moet op deze server (localhost) bereikbaar zijn.
// De geheime sleutel (APP_SECRET) wordt hier automatisch en willekeurig gemaakt.
declare(strict_types=1);
ini_set('display_errors', '0');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'none'; form-action 'self'; frame-ancestors 'none'");

$cfg = __DIR__ . '/config.php';
$local = in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true);
$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
$e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');

session_name('gk_setup');
session_set_cookie_params(['path' => '/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
session_start();
if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(16));

// eenvoudige rem op raden: hoogstens 10 pogingen per uur
$lock = __DIR__ . '/.setup_attempts';
$tries = array_filter(array_map('intval', @file($lock) ?: []), fn($t) => $t > time() - 3600);

$err = '';
$v = ['db' => '', 'user' => '', 'addr' => '', 'kvk' => '', 'loc' => 'Nederland'];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach ($v as $k => $_) $v[$k] = trim((string)($_POST[$k] ?? ''));
    $pass = (string)($_POST['pass'] ?? '');
    if (!hash_equals($_SESSION['csrf'], (string)($_POST['csrf'] ?? ''))) $err = 'De pagina was verlopen. Probeer het nog een keer.';
    elseif (!$https && !$local) $err = 'Open deze pagina via https://. Zet in hPanel eerst SSL aan voor het domein.';
    elseif (count($tries) >= 10) $err = 'Te veel pogingen. Probeer het over een uur opnieuw.';
    elseif (is_file($cfg)) $err = 'De instellingen bestaan al.';
    elseif (!preg_match('/^[A-Za-z0-9_]{1,64}$/', $v['db']) && !($local && str_starts_with($v['db'], 'sqlite:'))) $err = 'Vul de databasenaam in zoals hPanel die toont (letters, cijfers en _).';
    elseif (!preg_match('/^[A-Za-z0-9_]{1,64}$/', $v['user']) && !($local && str_starts_with($v['db'], 'sqlite:'))) $err = 'Vul de databasegebruiker in zoals hPanel die toont.';
    elseif (mb_strlen($v['addr']) < 8 || !preg_match('/^\d{8}$/', $v['kvk'])) $err = 'Vul het adres en het KvK-nummer (8 cijfers) van NextSeven Enterprises B.V. in.';
    elseif (!in_array($v['loc'], ['Nederland', 'Litouwen', 'Duitsland', 'Frankrijk'], true)) $err = 'Kies het datacenter.';
    else {
        $dsn = ($local && str_starts_with($v['db'], 'sqlite:')) ? $v['db'] : 'mysql:host=localhost;dbname=' . $v['db'] . ';charset=utf8mb4';
        try {
            new PDO($dsn, $v['user'], $pass, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_TIMEOUT => 5]);
        } catch (Throwable $ex) {
            $tries[] = time(); @file_put_contents($lock, implode("\n", $tries), LOCK_EX);
            $err = 'Geen verbinding met de database. Controleer de databasenaam, de gebruiker en het wachtwoord in hPanel.';
        }
        if (!$err) {
            $host = strtolower(preg_replace('/[^A-Za-z0-9.\-:]/', '', (string)($_SERVER['HTTP_HOST'] ?? 'localhost')));
            $path = rtrim(str_replace('\\', '/', dirname((string)($_SERVER['SCRIPT_NAME'] ?? '/'))), '/');
            $dom = preg_replace('/^www\./', '', preg_replace('/:\d+$/', '', $host));
            $c = [
                'DB_DSN' => $dsn, 'DB_USER' => $v['user'], 'DB_PASS' => $pass,
                'APP_URL' => ($https ? 'https://' : 'http://') . $host . $path,
                'MAIL_FROM' => 'noreply@' . $dom, 'PRIVACY_CONTACT' => 'privacy@' . $dom,
                'COMPANY_NAME' => 'NextSeven Enterprises B.V.', 'COMPANY_ADDRESS' => mb_substr($v['addr'], 0, 160), 'COMPANY_KVK' => $v['kvk'],
                'COMPANY_CONTACT_NAME' => 'Jelmer van Beek', 'HOSTING_LOCATION' => $v['loc'],
                'APP_SECRET' => bin2hex(random_bytes(32)),
            ];
            $php = "<?php\n// Aangemaakt door de installatie op " . date('Y-m-d H:i') . ". Bevat geheime gegevens: deel dit bestand met niemand.\n";
            foreach ($c as $k => $val) $php .= "const $k = " . var_export($val, true) . ";\n";
            if (@file_put_contents($cfg, $php, LOCK_EX) === false) $err = 'Het instellingenbestand kon niet worden opgeslagen. Controleer of de map inc schrijfbaar is.';
            else { @chmod($cfg, 0640); @unlink($lock); header('Location: install.php'); exit; }
        }
    }
}
?><!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><title>Groepskompas installeren</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="stylesheet" href="assets/form.css"></head>
<body><main class="card"><span class="brand"><img src="assets/logo.svg" alt="" width="44" height="44"><span><b>Groepskompas</b>Groepsresultaten in één oogopslag</span></span>
<h1>Installeren, stap 1 van 2</h1>
<p>Vul de gegevens in van de MySQL-database die je in hPanel hebt aangemaakt (Databases → MySQL-databases). Groepskompas slaat ze veilig op de server op en maakt zelf een geheime sleutel aan.</p>
<?php if ($err): ?><p class="err"><?= $e($err) ?></p><?php endif; ?>
<form method="post" autocomplete="off"><input type="hidden" name="csrf" value="<?= $e($_SESSION['csrf']) ?>">
<label>Databasenaam (bijv. u123456789_groepskompas)<input name="db" required value="<?= $e($v['db']) ?>"></label>
<label>Databasegebruiker<input name="user" required value="<?= $e($v['user']) ?>"></label>
<label>Wachtwoord van de database<input name="pass" type="password" required autocomplete="new-password"></label>
<label>Adres van NextSeven Enterprises B.V.<input name="addr" required placeholder="Straat 1, 1234 AB Plaats" value="<?= $e($v['addr']) ?>"></label>
<label>KvK-nummer<input name="kvk" required inputmode="numeric" maxlength="8" value="<?= $e($v['kvk']) ?>"></label>
<label>Datacenter (zie hPanel)<select name="loc"><?php foreach (['Nederland', 'Litouwen', 'Duitsland', 'Frankrijk'] as $o): ?><option<?= $o === $v['loc'] ? ' selected' : '' ?>><?= $o ?></option><?php endforeach; ?></select></label>
<button class="btn p">Opslaan en verder</button></form>
</main></body></html>
