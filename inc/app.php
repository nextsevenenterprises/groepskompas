<?php
// Groepskompas online: gedeelde code voor alle pagina's.
// Deze map (inc) is via .htaccess afgeschermd en mag nooit rechtstreeks bereikbaar zijn.
declare(strict_types=1);

if (!is_file(__DIR__ . '/config.php')) {
    http_response_code(500);
    header('Location: install.php'); exit;
}
require __DIR__ . '/config.php';

const APP_VERSION = '1.0';
const DPA_VERSION = 'VWO-4.0/2026-12';           // versie van de verwerkersovereenkomst
const PRIVACY_VERSION = '2026-12';               // versie van de privacyverklaring
const ROLES = ['beheerder' => 'Directie (beheerder)', 'ib' => 'Intern begeleider', 'leerkracht' => 'Leerkracht'];
const VAKKEN = ['Begrijpend lezen', 'Rekenen-Wiskunde', 'Spelling', 'Technisch lezen (DMT)'];
const METINGEN = ['Midden', 'Eind'];
const IDLE_MINUTES = 60;                          // automatisch uitloggen na inactiviteit
const MAX_SESSION_HOURS = 12;
const INVITE_DAYS = 7;
const RESET_MINUTES = 60;
const AUDIT_MONTHS = 12;                          // bewaartermijn logboek
const MIN_PASSWORD = 12;
const VERSIONS_KEEP = 100;   // zoveel eerdere versies van de resultaten bewaren we per school
const VERSION_SESSION_MIN = 30; // wijzigingen van één persoon binnen 30 minuten vormen samen één versie

ini_set('display_errors', '0');
error_reporting(E_ALL);
date_default_timezone_set('Europe/Amsterdam');

// ---------- beveiligingsheaders ----------
function security_headers(bool $html = true): void
{
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: no-referrer');
    header('X-Frame-Options: DENY');
    header('Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()');
    header('Cross-Origin-Opener-Policy: same-origin');
    if (is_https()) header('Strict-Transport-Security: max-age=31536000');
    if ($html) {
        header("Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");
        header('Cache-Control: no-store');
    }
}
function is_https(): bool
{
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
}

// Eén vast adres: de inlogsessie geldt alleen op het domein waar je inlogt. Wie met of juist zonder www binnenkomt,
// gaat daarom eerst naar het adres uit APP_URL. Andere domeinen blijven ongemoeid.
function canonical_host(): void
{
    if (!in_array($_SERVER['REQUEST_METHOD'] ?? '', ['GET', 'HEAD'], true)) return;
    $host = strtolower(preg_replace('/:\d+$/', '', (string)($_SERVER['HTTP_HOST'] ?? '')));
    $want = strtolower((string)parse_url(APP_URL, PHP_URL_HOST));
    $bare = fn(string $d): string => preg_replace('/^www\./', '', $d);
    if ($host === $want || $bare($host) !== $bare($want)) return;
    $port = parse_url(APP_URL, PHP_URL_PORT);
    header('Cache-Control: no-store');
    header('Location: ' . parse_url(APP_URL, PHP_URL_SCHEME) . '://' . $want . ($port ? ":$port" : '') . ($_SERVER['REQUEST_URI'] ?? '/'), true, 302);
    exit;
}
canonical_host();

// ---------- database ----------
function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $pdo = new PDO(DB_DSN, defined('DB_USER') ? DB_USER : null, defined('DB_PASS') ? DB_PASS : null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        if (db_driver($pdo) === 'sqlite') $pdo->exec('PRAGMA foreign_keys = ON');
    }
    return $pdo;
}
function db_driver(?PDO $p = null): string { return ($p ?? db())->getAttribute(PDO::ATTR_DRIVER_NAME); }
function q(string $sql, array $args = []): PDOStatement
{
    $st = db()->prepare($sql);
    $st->execute($args);
    return $st;
}
function one(string $sql, array $args = []): ?array { $r = q($sql, $args)->fetch(); return $r ?: null; }
function now(): string { return date('Y-m-d H:i:s'); }

// ---------- sessie ----------
function start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $path = rtrim(parse_url(APP_URL, PHP_URL_PATH) ?: '/', '/') . '/';
    session_name('groepskompas');
    session_set_cookie_params(['lifetime' => 0, 'path' => $path, 'secure' => is_https(), 'httponly' => true, 'samesite' => 'Lax']);
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    session_start();
    $t = time();
    if (!empty($_SESSION['uid'])) {
        $idle = $t - ($_SESSION['seen'] ?? 0) > IDLE_MINUTES * 60;
        $old = $t - ($_SESSION['born'] ?? 0) > MAX_SESSION_HOURS * 3600;
        if ($idle || $old) { end_session(); session_start(); $_SESSION['flash'] = 'Je bent automatisch uitgelogd. Log opnieuw in.'; }
    }
    $_SESSION['seen'] = $t;
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
}
function end_session(): void
{
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', ['expires' => time() - 3600, 'path' => $p['path'], 'secure' => $p['secure'], 'httponly' => true, 'samesite' => 'Lax']);
    }
    session_destroy();
}
function csrf(): string { return $_SESSION['csrf'] ?? ''; }
function check_csrf(?string $token): void
{
    if (!$token || !hash_equals(csrf(), $token)) { http_response_code(403); exit('Je sessie is verlopen. Laad de pagina opnieuw.'); }
}
function current_user(): ?array
{
    static $u = false;
    if ($u !== false) return $u;
    $u = null;
    if (!empty($_SESSION['uid'])) {
        $u = one('SELECT u.*, s.name AS school_name, s.dpa_accepted_at, s.deleted_at AS school_deleted FROM users u LEFT JOIN schools s ON s.id = u.school_id WHERE u.id = ?', [$_SESSION['uid']]);
        if (!$u || !$u['active'] || $u['school_deleted'] || (int)$u['session_gen'] !== (int)($_SESSION['gen'] ?? -1)) { $u = null; end_session(); start_session(); }
    }
    return $u;
}
function login_user(array $u): void
{
    session_regenerate_id(true);
    $_SESSION['uid'] = (int)$u['id'];
    $_SESSION['gen'] = (int)$u['session_gen'];
    $_SESSION['born'] = time();
    $_SESSION['seen'] = time();
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
    q('UPDATE users SET last_login_at = ?, failed_logins = 0, locked_until = NULL WHERE id = ?', [now(), $u['id']]);
    audit((int)$u['school_id'] ?: null, (int)$u['id'], 'inloggen');
    housekeeping();
}

// ---------- hulpfuncties ----------
function h(?string $s): string { return htmlspecialchars((string)$s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function url(string $page = ''): string { return rtrim(APP_URL, '/') . '/' . ltrim($page, '/'); }
// Versie achter css en js: de wijzigingstijd van het bestand, zodat browsers een nieuwe versie meteen ophalen.
function asset_version(string $file): string { return (string)(@filemtime(__DIR__ . '/../assets/' . $file) ?: APP_VERSION); }
function redirect(string $page): never { header('Location: ' . url($page)); exit; }
function ip_hash(): string { return substr(hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '-', APP_SECRET), 0, 16); }
function token(): array { $t = bin2hex(random_bytes(32)); return [$t, hash('sha256', $t)]; }
function norm_email(string $e): string { return strtolower(trim($e)); }
function valid_email(string $e): bool { return (bool)filter_var($e, FILTER_VALIDATE_EMAIL) && strlen($e) <= 190; }
function password_problem(string $p, string $email = ''): ?string
{
    if (mb_strlen($p) < MIN_PASSWORD) return 'Kies een wachtwoord van minstens ' . MIN_PASSWORD . ' tekens.';
    if (mb_strlen($p) > 200) return 'Dat wachtwoord is te lang.';
    $local = explode('@', $email)[0];
    if (mb_strlen($local) >= 4 && stripos($p, $local) !== false) return 'Gebruik je e-mailadres niet in je wachtwoord.';
    if (count(array_unique(mb_str_split($p))) < 5) return 'Kies een wachtwoord met meer verschillende tekens.';
    return null;
}
// Logboek: wie deed wat, zonder inhoud van resultaten. IP-adressen alleen versleuteld (gehasht).
function audit(?int $school, ?int $user, string $action, string $detail = ''): void
{
    q('INSERT INTO audit (school_id, user_id, action, detail, ip_hash, created_at) VALUES (?,?,?,?,?,?)',
        [$school, $user, $action, mb_substr($detail, 0, 250), ip_hash(), now()]);
}
// Opruimen volgens de bewaartermijnen; draait bij het inloggen.
function housekeeping(): void
{
    if (random_int(1, 10) !== 1) return;
    $t = now();
    q('DELETE FROM invites WHERE expires_at < ? OR used_at IS NOT NULL', [$t]);
    q('DELETE FROM resets WHERE expires_at < ? OR used_at IS NOT NULL', [$t]);
    q('DELETE FROM attempts WHERE created_at < ?', [date('Y-m-d H:i:s', time() - 86400)]);
    q('DELETE FROM audit WHERE created_at < ?', [date('Y-m-d H:i:s', strtotime('-' . AUDIT_MONTHS . ' months'))]);
    try { q('DELETE FROM leads WHERE created_at < ?', [date('Y-m-d H:i:s', strtotime('-2 years'))]); } catch (Throwable $e) {}
    try { q('DELETE FROM campaign_codes WHERE created_at < ?', [date('Y-m-d H:i:s', strtotime('-2 years'))]); } catch (Throwable $e) {}
}
// Verwijdert een school met alles wat erbij hoort, ook de aanmelding (naam en e-mailadres van de aanmelder) en feedback.
// Tabellen eerst aanmaken en pas daarna de transactie starten: CREATE TABLE sluit in MySQL een lopende transactie af.
function delete_school_data(int $sid): void
{
    require_once __DIR__ . '/schema.php';
    $d = db_driver();
    foreach ([school_logo_sql($d), results_excl_sql($d), dl_recent_sql($d), feedback_sql($d), ...campaign_sql($d)] as $sql) db()->exec($sql);
    db()->beginTransaction();
    foreach (['audit', 'school_logo', 'results_excl', 'dl_recent', 'feedback', 'subscriptions'] as $t) q("DELETE FROM $t WHERE school_id = ?", [$sid]);
    q('DELETE FROM schools WHERE id = ?', [$sid]); // accounts, resultaten, versies en uitnodigingen gaan mee
    db()->commit();
}
// Te veel pogingen vanaf één adres of op één account? Dan even blokkeren.
function too_many(string $kind, string $key, int $max, int $minutes): bool
{
    $since = date('Y-m-d H:i:s', time() - $minutes * 60);
    $n = (int)one('SELECT COUNT(*) AS n FROM attempts WHERE kind = ? AND keyhash = ? AND created_at > ?', [$kind, $key, $since])['n'];
    return $n >= $max;
}
function attempt(string $kind, string $key): void
{
    q('INSERT INTO attempts (kind, keyhash, created_at) VALUES (?,?,?)', [$kind, $key, now()]);
}
function send_mail(string $to, string $subject, string $body, string $html = ''): bool
{
    if (!defined('MAIL_FROM') || !MAIL_FROM) return false;
    $reply = defined('CONTACT_EMAIL') ? CONTACT_EMAIL : (defined('PRIVACY_CONTACT') ? PRIVACY_CONTACT : MAIL_FROM);
    $headers = ['From: Groepskompas <' . MAIL_FROM . '>', 'Reply-To: ' . $reply, 'Content-Type: text/plain; charset=UTF-8', 'X-Mailer: Groepskompas'];
    if ($html !== '') { // opgemaakte mail met de tekst als alternatief
        $b = 'gk' . bin2hex(random_bytes(12));
        $headers[2] = 'MIME-Version: 1.0';
        $headers[] = 'Content-Type: multipart/alternative; boundary="' . $b . '"';
        $part = fn(string $type, string $c): string => "--$b\r\nContent-Type: $type; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($c));
        $body = $part('text/plain', $body) . $part('text/html', $html) . "--$b--\r\n";
    }
    return @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . MAIL_FROM);
}

// ---------- paginaopbouw voor de losse pagina's (inloggen, uitnodiging, ...) ----------
function page_head(string $title): void
{
    security_headers();
    echo '<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        . '<meta name="robots" content="noindex,nofollow"><title>' . h($title) . ' · Groepskompas</title>'
        . '<link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="assets/form.css?v=' . asset_version('form.css') . '"></head><body>'
        . '<main class="card"><a class="brand" href="' . h(url('')) . '"><img src="assets/logo.svg" alt="" width="44" height="44"><span><b>Groepskompas</b>Groepsresultaten in één oogopslag</span></a>';
}
function page_foot(): void
{
    echo '<p class="foot"><a href="privacy.php">Privacyverklaring</a></p></main></body></html>';
}
function flash(): string
{
    $f = $_SESSION['flash'] ?? '';
    unset($_SESSION['flash']);
    return $f ? '<p class="msg">' . h($f) . '</p>' : '';
}

// verwijslink: korte, niet-herleidbare code per school (?via=...), alleen voor tellingen
function via_code(int $sid): string { return substr(hash_hmac('sha256', 'via|' . $sid, APP_SECRET), 0, 8); }
function referral_table(): void { require_once __DIR__ . '/schema.php'; db()->exec(referrals_sql(db_driver())); }
function referral_visit(): void
{
    $v = (string)($_GET['via'] ?? '');
    if (!preg_match('/^[a-f0-9]{8}$/', $v)) return;
    if (($_SESSION['via'] ?? '') === $v) return; // één keer per sessie tellen
    $_SESSION['via'] = $v;
    referral_table();
    q('INSERT INTO referrals (via, kind, school_id, created_at) VALUES (?,?,NULL,?)', [$v, 'bezoek', now()]);
}

