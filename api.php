<?php
// JSON-koppeling tussen de app en de database. Elke actie controleert inloggen, rol en school.
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
start_session();
security_headers(false);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function out(array $d, int $code = 200): never { http_response_code($code); echo json_encode($d, JSON_UNESCAPED_UNICODE); exit; }
function fail(string $msg, int $code = 400): never { out(['error' => $msg], $code); }

$u = current_user();
if (!$u) fail('Je bent niet (meer) ingelogd.', 401);
if ($u['role'] === 'super' || !$u['school_id']) fail('Dit account heeft geen school.', 403);
$sid = (int)$u['school_id'];
require_once __DIR__ . '/inc/schema.php';
db()->exec(results_sub_sql(db_driver())); // bestaat ook bij installaties van vóór de parallelgroepen
db()->exec(school_logo_sql(db_driver()));
db()->exec(results_excl_sql(db_driver())); // niet meegetelde leerlingen
db()->exec(dl_recent_sql(db_driver()));     // laatste downloads (instellingen, geen documenten)
function school_logo(int $sid): ?string { $r = one('SELECT data FROM school_logo WHERE school_id = ?', [$sid]); return $r ? $r['data'] : null; }
const SUBS = ['A', 'B', 'C', 'D', 'E', 'F'];
const DL_KEEP = 20;
// welke downloads een rol zelf kan maken; de lijst 'Laatste downloads' toont alleen die soorten
const DL_KINDS = ['beheerder' => ['rapport-pdf', 'groepsanalyse-pdf', 'teambespreking-pptx'], 'ib' => ['rapport-pdf', 'groepsanalyse-pdf', 'teambespreking-pptx'], 'leerkracht' => ['rapport-pdf', 'groepsanalyse-pdf', 'teambespreking-pptx']];
// instellingen van een download: alleen korte, platte waarden (vak, meting, jaar, keuzes); geen leerlinggegevens
function clean_dl_settings($s): ?string
{
    if (!is_array($s) || count($s) > 20) return null;
    $o = [];
    foreach ($s as $k => $v) {
        if (!is_string($k) || !preg_match('/^[a-z]{1,12}$/', $k)) return null;
        if (is_array($v)) {
            if (count($v) > 12) return null;
            $w = [];
            foreach ($v as $k2 => $x) {
                if (!is_string($k2) || !preg_match('/^[a-z]{1,12}$/', $k2) || !(is_bool($x) || is_int($x))) return null;
                $w[$k2] = is_bool($x) ? $x : (int)$x;
            }
            $o[$k] = $w;
        } elseif (is_string($v)) { if (mb_strlen($v) > 40) return null; $o[$k] = $v; }
        elseif (is_int($v) || is_bool($v) || $v === null) $o[$k] = $v;
        else return null;
    }
    $j = json_encode($o, JSON_UNESCAPED_UNICODE);
    return strlen($j) <= 1500 ? $j : null;
}
$uid = (int)$u['id'];
$role = $u['role'];
$a = (string)($_GET['a'] ?? '');
$post = $_SERVER['REQUEST_METHOD'] === 'POST';
if ($post) {
    check_csrf($_SERVER['HTTP_X_CSRF'] ?? null);
    $raw = file_get_contents('php://input', false, null, 0, 600000);
    $in = json_decode($raw ?: '{}', true);
    if (!is_array($in)) fail('Ongeldig verzoek.');
} else $in = [];

function need(string ...$roles): void { global $role; if (!in_array($role, $roles, true)) fail('Je hebt hiervoor geen rechten.', 403); }
function need_dpa(): void { global $u; if (!$u['dpa_accepted_at']) fail('De school heeft de verwerkersovereenkomst nog niet geaccepteerd.', 409); }
// hoogste vaardigheidsscore die we opslaan; de schaal van DIA loopt door tot boven de 1000
const VS_MAX = 1999.9;
function int_or_null($v, int $max): ?int
{
    if ($v === null || $v === '') return null;
    if (!is_int($v) && !(is_float($v) && floor($v) == $v)) throw new InvalidArgumentException();
    $v = (int)$v;
    if ($v < 0 || $v > $max) throw new InvalidArgumentException();
    return $v;
}
function num_or_null($v, float $max, int $dec = 1): ?float
{
    if ($v === null || $v === '') return null;
    if (!is_int($v) && !is_float($v)) throw new InvalidArgumentException();
    if ($v < 0 || $v > $max) throw new InvalidArgumentException();
    return round((float)$v, $dec);
}
function valid_year(string $j): bool
{
    // schooljaren van 2010-2011 tot en met twee jaar na het lopende schooljaar
    if (!preg_match('/^(20\d\d)-(20\d\d)$/', $j, $m) || (int)$m[2] !== (int)$m[1] + 1) return false;
    $cy = (int)date('n') >= 8 ? (int)date('Y') : (int)date('Y') - 1;
    return (int)$m[1] >= 2010 && (int)$m[1] <= $cy + 2;
}
// Instellingen (normen) alleen in de bekende vorm opslaan; al het andere wordt weggegooid.
function clean_settings($s): array
{
    if (!is_array($s)) throw new InvalidArgumentException();
    $o = ['school' => mb_substr(trim((string)($s['school'] ?? '')), 0, 120), 'nn' => [], 'vs' => [], 'sig' => []];
    foreach (array_slice(is_array($s['nn'] ?? null) ? $s['nn'] : [], 0, 4) as $z) {
        if (!is_array($z)) continue;
        $na = int_or_null($z['a'] ?? null, 5); $nb = int_or_null($z['b'] ?? null, 5);
        if (!$na || !$nb || $nb < $na) continue;
        $p = [];
        foreach (VAKKEN as $v) {
            $row = is_array($z['p'][$v] ?? null) ? array_values($z['p'][$v]) : [];
            $p[$v] = array_map(fn($i) => num_or_null($row[$i] ?? null, 1, 4), range(0, 6));
        }
        $o['nn'][] = ['a' => $na, 'b' => $nb, 'r' => ($z['r'] ?? '') === 'max' ? 'max' : 'min', 'p' => $p];
    }
    foreach (VAKKEN as $v) foreach (METINGEN as $m) {
        $row = is_array($s['vs']["$v|$m"] ?? null) ? array_values($s['vs']["$v|$m"]) : [];
        $o['vs']["$v|$m"] = array_map(fn($i) => num_or_null($row[$i] ?? null, VS_MAX, 1), range(0, 6));
    }
    foreach (array_slice(VAKKEN, 0, 3) as $v) foreach ([6, 7, 8] as $g) {
        $row = is_array($s['sig'][$v][$g] ?? null) ? array_values($s['sig'][$v][$g]) : [];
        $o['sig'][$v][(string)$g] = [num_or_null($row[0] ?? null, 1, 4), num_or_null($row[1] ?? null, 1, 4)];
    }
    // huisstijlkleuren: alleen geldige hexkleuren (#rrggbb), anders de standaardkleuren
    $k = is_array($s['kleur'] ?? null) ? $s['kleur'] : [];
    $hex = fn($x) => is_string($x) && preg_match('/^#[0-9a-fA-F]{6}$/', $x) ? strtolower($x) : null;
    if ($hex($k['d'] ?? null) && $hex($k['o'] ?? null)) $o['kleur'] = ['d' => $hex($k['d']), 'o' => $hex($k['o'])];
    if (!empty($s['demo'])) $o['demo'] = true;
    // leerlingvolgsysteem: cito (standaard, niet opgeslagen), iep, boom of dia
    if (in_array($s['lvs'] ?? null, ['iep', 'boom', 'dia'], true)) $o['lvs'] = $s['lvs'];
    // aantal groepen per leerjaar, per schooljaar (alleen als het er meer dan één zijn)
    $par = is_array($s['par'] ?? null) ? $s['par'] : [];
    foreach (array_slice($par, 0, 40, true) as $j => $gs) {
        if (!is_string($j) || !valid_year($j) || !is_array($gs)) continue;
        foreach ($gs as $g => $n) if (in_array((int)$g, [3, 4, 5, 6, 7, 8], true) && is_int($n) && $n >= 2 && $n <= 6) $o['par'][$j][(string)(int)$g] = $n;
    }
    // groepen per leerjaar met eigen namen (bv. 3A/3B of '3 Noord'), per school
    $pg = is_array($s['pg'] ?? null) ? $s['pg'] : [];
    foreach ($pg as $g => $names) {
        if (!in_array((int)$g, [3, 4, 5, 6, 7, 8], true) || !is_array($names)) continue;
        $names = array_values(array_slice($names, 0, 6));
        if (count($names) < 2) continue;
        $clean = [];
        foreach ($names as $k => $nm) {
            $nm = is_string($nm) ? trim(preg_replace('/[\x00-\x1F\x7F]/u', '', $nm) ?? '') : '';
            $clean[] = $nm === '' ? ((int)$g . 'ABCDEF'[$k]) : mb_substr($nm, 0, 30);
        }
        $o['pg'][(string)(int)$g] = $clean;
    }
    // groepsbespreking (pagina 2 van de groepsanalyse): 4 rubriekkoppen ("" = standaard) en eventueel een eigen vragenlijst
    // nieuwe vorm: {v:2, r:[4], q?:[{s,rub,q,h,tab,th,rows}]} met hoogstens 4 vragen per rubriek en 10 in totaal
    $txt = fn($x, int $max) => is_string($x) ? mb_substr(trim(preg_replace('/[\x00-\x1F\x7F<>]/u', '', strip_tags($x)) ?? ''), 0, $max) : '';
    $gb = is_array($s['gb'] ?? null) ? $s['gb'] : [];
    if ($gb && (int)($gb['v'] ?? 0) !== 2) {
        // oude vorm (5 vragen + 4 tabelkoppen): ongewijzigd en schoon bewaren; de app zet die bij het lezen om
        // naar de rubrieken en slaat bij de eerstvolgende wijziging de nieuwe vorm op
        $gq = []; $gth = [];
        for ($i = 0; $i < 5; $i++) { $it = is_array($gb['q'][$i] ?? null) ? array_values($gb['q'][$i]) : []; $gq[] = [$txt($it[0] ?? '', 160), $txt($it[1] ?? '', 200)]; }
        for ($k = 0; $k < 4; $k++) $gth[] = $txt(is_array($gb['th'] ?? null) ? ($gb['th'][$k] ?? '') : '', 40);
        if (array_filter(array_merge(...$gq)) || array_filter($gth)) $o['gb'] = ['q' => $gq, 'th' => $gth];
        $gb = [];
    }
    if ($gb) {
        $r = [];
        for ($k = 0; $k < 4; $k++) $r[] = ''; // rubriekkopjes zijn vast
        $out = ['v' => 2, 'r' => $r];
        if (is_array($gb['q'] ?? null)) {
            $per = [0, 0, 0, 0]; $q = [];
            foreach (array_slice(array_values($gb['q']), 0, 40) as $x) {
                if (!is_array($x) || count($q) >= 10) continue;
                $si = isset($x['s']) && is_int($x['s']) && $x['s'] >= 0 && $x['s'] <= 8 ? $x['s'] : -1;
                $ru = $si >= 0 ? [0, 0, 1, 1, 2, 2, 2, 3, 3][$si] : max(0, min(3, (int)($x['rub'] ?? 0)));
                if ($per[$ru] >= 4) continue;
                $qt = $txt($x['q'] ?? '', 160);
                if ($qt === '') continue; // lege vraag: weg
                $tab = !empty($x['tab']); $th = []; $rows = 0;
                if ($tab) {
                    foreach (array_slice(is_array($x['th'] ?? null) ? array_values($x['th']) : [], 0, 4) as $k => $t) $th[] = $txt($t, 40);
                    while (count($th) < 2) $th[] = ''; foreach ($th as $k => $t) if ($t === '') $th[$k] = 'Kolom ' . ($k + 1);
                    $rows = max(3, min(6, (int)($x['rows'] ?? 4)));
                }
                $per[$ru]++;
                $q[] = ['s' => $si, 'rub' => $ru, 'q' => $qt, 'h' => $txt($x['h'] ?? '', 200), 'tab' => $tab, 'th' => $th, 'rows' => $rows];
            }
            $out['q'] = $q;
        }
        if (isset($out['q']) || array_filter($r)) $o['gb'] = $out;
    }
    // schoolbespreking: vaste rubrieken, eigen vragen {q:[{s,rub,q,h}]}; hoogstens 5 per rubriek en 16 in totaal
    $sb = is_array($s['sb'] ?? null) ? $s['sb'] : [];
    if (is_array($sb['q'] ?? null)) {
        $per = [0, 0, 0, 0]; $q = [];
        foreach (array_slice(array_values($sb['q']), 0, 40) as $x) {
            if (!is_array($x) || count($q) >= 16) continue;
            $si = isset($x['s']) && is_int($x['s']) && $x['s'] >= 0 && $x['s'] <= 14 ? $x['s'] : -1;
            $ru = $si >= 0 ? [0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3][$si] : max(0, min(3, (int)($x['rub'] ?? 0)));
            if ($per[$ru] >= 5) continue;
            $qt = $txt($x['q'] ?? '', 160);
            if ($qt === '') continue;
            $per[$ru]++;
            $q[] = ['s' => $si, 'rub' => $ru, 'q' => $qt, 'h' => $txt($x['h'] ?? '', 200)];
        }
        $o['sb'] = ['q' => $q];
    }
    return $o;
}
// ---------- versies van de resultaten ----------
function results_rows(int $sid): array
{
    $rows = q('SELECT jaar, meting, vak, groep, aantal, n1, n2, n3, n4, n5, vs, r0, r1, r2 FROM results WHERE school_id = ? ORDER BY jaar, meting, vak, groep', [$sid])->fetchAll(PDO::FETCH_NUM);
    foreach ($rows as &$r) { $r[3] = (int)$r[3]; for ($i = 4; $i < 14; $i++) if ($r[$i] !== null) $r[$i] = $i === 10 ? (float)$r[$i] : (int)$r[$i]; }
    unset($r);
    return array_merge($rows, sub_rows($sid), array_map(fn($x) => array_merge(['#x'], $x), excl_rows($sid)));
}
// niet meegetelde leerlingen: [jaar, meting, vak, groep, letter ('' = leerjaar), aantal]
function excl_rows(int $sid): array
{
    $rows = q('SELECT jaar, meting, vak, groep, sub, n FROM results_excl WHERE school_id = ? ORDER BY jaar, meting, vak, groep, sub', [$sid])->fetchAll(PDO::FETCH_NUM);
    foreach ($rows as &$r) { $r[3] = (int)$r[3]; $r[5] = (int)$r[5]; }
    return $rows;
}
function clean_excl($x): array
{
    if (!is_array($x) || count($x) !== 6) throw new InvalidArgumentException();
    [$j, $m, $v, $g, $l, $n] = $x;
    if (!is_string($j) || !valid_year($j) || !in_array($m, METINGEN, true) || !in_array($v, VAKKEN, true) || !in_array($g, [3, 4, 5, 6, 7, 8], true)) throw new InvalidArgumentException();
    if ($l !== '' && !in_array($l, SUBS, true)) throw new InvalidArgumentException();
    if (!is_int($n) || $n < 0 || $n > 999) throw new InvalidArgumentException();
    return [$j, $m, $v, $g, $l, $n];
}
function put_excl(int $sid, array $x): void
{
    q('DELETE FROM results_excl WHERE school_id = ? AND jaar = ? AND meting = ? AND vak = ? AND groep = ? AND sub = ?', [$sid, $x[0], $x[1], $x[2], $x[3], $x[4]]);
    if ($x[5] > 0) q('INSERT INTO results_excl (school_id, jaar, meting, vak, groep, sub, n) VALUES (?,?,?,?,?,?,?)', [$sid, $x[0], $x[1], $x[2], $x[3], $x[4], $x[5]]);
}
// rijen per groep binnen een leerjaar: zelfde vorm als results, met de letter (A-F) als 15e veld
function sub_rows(int $sid): array
{
    $rows = q('SELECT jaar, meting, vak, groep, aantal, n1, n2, n3, n4, n5, vs, r0, r1, r2, sub FROM results_sub WHERE school_id = ? ORDER BY jaar, meting, vak, groep, sub', [$sid])->fetchAll(PDO::FETCH_NUM);
    foreach ($rows as &$r) { $r[3] = (int)$r[3]; for ($i = 4; $i < 14; $i++) if ($r[$i] !== null) $r[$i] = $i === 10 ? (float)$r[$i] : (int)$r[$i]; }
    return $rows;
}
// controleert één rij; geeft [jaar, meting, vak, groep, waarden, letter] terug
function clean_row($r, bool $sub): array
{
    if (!is_array($r) || count($r) !== ($sub ? 15 : 14)) throw new InvalidArgumentException();
    [$j, $m, $v, $g] = $r;
    if (!is_string($j) || !valid_year($j) || !in_array($m, METINGEN, true) || !in_array($v, VAKKEN, true) || !in_array($g, [3, 4, 5, 6, 7, 8], true)) throw new InvalidArgumentException();
    if ($sub && !in_array($r[14], SUBS, true)) throw new InvalidArgumentException();
    $vals = [];
    for ($i = 4; $i < 14; $i++) $vals[] = $i === 10 ? num_or_null($r[$i], VS_MAX) : int_or_null($r[$i], 999);
    return [$j, $m, $v, $g, $vals, $sub ? $r[14] : ''];
}
// Legt de huidige stand vast. Een automatische versie van dezelfde persoon van minder dan 30 minuten geleden wordt bijgewerkt in plaats van een nieuwe te maken.
function snapshot(int $sid, ?int $uid, string $kind, string $note = ''): void
{
    $rows = results_rows($sid); $data = json_encode($rows, JSON_UNESCAPED_UNICODE);
    $nrows = count(array_filter($rows, fn($r) => ($r[0] ?? '') !== '#x'));
    $last = one('SELECT id, user_id, kind, created_at FROM versions WHERE school_id = ? ORDER BY id DESC LIMIT 1', [$sid]);
    $recent = $last && $last['kind'] === 'automatisch' && (int)$last['user_id'] === (int)$uid && strtotime($last['created_at']) > time() - VERSION_SESSION_MIN * 60;
    if ($recent && in_array($kind, ['automatisch', 'opgeslagen'], true)) {
        q('UPDATE versions SET kind = ?, note = ?, nrows = ?, data = ?, created_at = ? WHERE id = ?', [$kind, $note, $nrows, $data, now(), $last['id']]);
    } else {
        q('INSERT INTO versions (school_id, user_id, kind, note, nrows, data, created_at) VALUES (?,?,?,?,?,?,?)', [$sid, $uid, $kind, $note, $nrows, $data, now()]);
    }
    $old = q('SELECT id FROM versions WHERE school_id = ? ORDER BY id DESC LIMIT 1000 OFFSET ' . VERSIONS_KEEP, [$sid])->fetchAll(PDO::FETCH_COLUMN);
    if ($old) q('DELETE FROM versions WHERE id IN (' . implode(',', array_map('intval', $old)) . ')');
}
function put_rows(int $sid, int $uid, array $rows): void
{
    q('DELETE FROM results WHERE school_id = ?', [$sid]);
    q('DELETE FROM results_sub WHERE school_id = ?', [$sid]);
    q('DELETE FROM results_excl WHERE school_id = ?', [$sid]);
    foreach ($rows as $r) {
        if (is_array($r) && count($r) === 7 && $r[0] === '#x') {
            try { put_excl($sid, clean_excl(array_slice($r, 1))); } catch (InvalidArgumentException) {}
            continue;
        }
        if (is_array($r) && count($r) === 15) {
            try { [$j, $m, $v, $g, $vals, $l] = clean_row($r, true); } catch (InvalidArgumentException) { continue; }
            if (array_filter($vals, fn($x) => $x !== null))
                q('INSERT INTO results_sub (school_id, jaar, meting, vak, groep, sub, aantal, n1, n2, n3, n4, n5, vs, r0, r1, r2, updated_at, updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
                    array_merge([$sid, $j, $m, $v, $g, $l], $vals, [now(), $uid]));
            continue;
        }
        if (!is_array($r) || count($r) !== 14 || !valid_year((string)$r[0]) || !in_array($r[1], METINGEN, true) || !in_array($r[2], VAKKEN, true) || !in_array((int)$r[3], [3, 4, 5, 6, 7, 8], true)) continue;
        $vals = []; for ($i = 4; $i < 14; $i++) $vals[] = $i === 10 ? num_or_null($r[$i], VS_MAX) : int_or_null($r[$i], 999);
        if (!array_filter($vals, fn($x) => $x !== null)) continue;
        q('INSERT INTO results (school_id, jaar, meting, vak, groep, aantal, n1, n2, n3, n4, n5, vs, r0, r1, r2, updated_at, updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
            array_merge([$sid, $r[0], $r[1], $r[2], (int)$r[3]], $vals, [now(), $uid]));
    }
}
// Een nieuwe school (nog nooit resultaten en geen versies) krijgt fictieve voorbeeldgegevens, zodat meteen te zien is wat Groepskompas doet.
function seed_demo(int $sid): bool
{
    if ((int)one('SELECT COUNT(*) AS n FROM results WHERE school_id = ?', [$sid])['n'] > 0) return false;
    if ((int)one('SELECT COUNT(*) AS n FROM versions WHERE school_id = ?', [$sid])['n'] > 0) return false;
    $s = school_row($sid); $set = $s['settings'] ? json_decode($s['settings'], true) : [];
    if (isset($set['demo']) && $set['demo'] === false) return false;
    $rows = json_decode((string)@file_get_contents(__DIR__ . '/inc/demo.json'), true);
    if (!is_array($rows)) return false;
    $cy = (int)date('n') >= 8 ? (int)date('Y') : (int)date('Y') - 1;
    $sh = ($cy - 1) - 2025; // laatste volledige schooljaar = vorig schooljaar
    db()->beginTransaction();
    foreach ($rows as $r) {
        $y = (int)substr($r[0], 0, 4) + $sh;
        q('INSERT INTO results (school_id, jaar, meting, vak, groep, aantal, n1, n2, n3, n4, n5, vs, r0, r1, r2, updated_at, updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,NULL)',
            array_merge([$sid, $y . '-' . ($y + 1), $r[1], $r[2], (int)$r[3]], array_slice($r, 4, 10), [now()]));
    }
    $set['demo'] = true;
    q('UPDATE schools SET settings = ? WHERE id = ?', [json_encode($set, JSON_UNESCAPED_UNICODE), $sid]);
    db()->commit();
    return true;
}
function school_row(int $sid): array { return one('SELECT id, name, settings, dpa_accepted_at, dpa_signatory, dpa_version FROM schools WHERE id = ?', [$sid]); }
function users_of(int $sid): array
{
    return q('SELECT id, name, email, role, active, created_at, last_login_at FROM users WHERE school_id = ? ORDER BY name', [$sid])->fetchAll();
}
function link_mail(string $to, string $subject, string $text): bool { return send_mail($to, $subject, $text); }

try {
    switch ($a) {
        case 'state':
            seed_demo($sid);
            $s = school_row($sid);
            $rows = q('SELECT jaar, meting, vak, groep, aantal, n1, n2, n3, n4, n5, vs, r0, r1, r2 FROM results WHERE school_id = ?', [$sid])->fetchAll(PDO::FETCH_NUM);
            foreach ($rows as &$r) { $r[3] = (int)$r[3]; for ($i = 4; $i < 14; $i++) if ($r[$i] !== null) $r[$i] = $i === 10 ? (float)$r[$i] : (int)$r[$i]; }
            $who = q('SELECT r.jaar, r.meting, r.vak, r.groep, r.updated_at, u.name, r.updated_by FROM results r LEFT JOIN users u ON u.id = r.updated_by WHERE r.school_id = ?', [$sid])->fetchAll(PDO::FETCH_NUM);
            $meta = array_map(fn($w) => [$w[0] . '|' . $w[1] . '|' . $w[2] . '|' . (int)$w[3], $w[4], $w[6] === null ? 'Groepskompas (voorbeeldgegevens)' : ($w[5] ?? 'verwijderd account')], $who);
            out(['rows' => $rows, 'subs' => sub_rows($sid), 'x' => excl_rows($sid), 'logo' => school_logo($sid), 'meta' => $meta, 'settings' => $s['settings'] ? json_decode($s['settings'], true) : null,
                'school' => ['name' => $s['name'], 'dpa' => (bool)$s['dpa_accepted_at'], 'dpa_at' => $s['dpa_accepted_at'], 'dpa_by' => $s['dpa_signatory'], 'dpa_version' => $s['dpa_version']],
                'me' => ['id' => $uid, 'name' => $u['name'], 'email' => $u['email'], 'role' => $role, 'privacy_ok' => $u['privacy_ack'] === PRIVACY_VERSION]]);

        case 'save':
            need('beheerder', 'ib'); need_dpa();
            $rows = is_array($in['rows'] ?? null) ? $in['rows'] : [];
            $subs = is_array($in['subs'] ?? null) ? $in['subs'] : [];
            $xs = is_array($in['x'] ?? null) ? $in['x'] : [];
            if (count($rows) > 400 || count($subs) > 400 || count($xs) > 800) fail('Te veel regels in één keer.');
            $cleanSub = array_map(fn($r) => clean_row($r, true), $subs);
            $cleanX = array_map('clean_excl', $xs);
            $clean = [];
            foreach ($rows as $r) {
                if (!is_array($r) || count($r) !== 14) throw new InvalidArgumentException();
                [$j, $m, $v, $g] = $r;
                if (!is_string($j) || !valid_year($j) || !in_array($m, METINGEN, true) || !in_array($v, VAKKEN, true) || !in_array($g, [3, 4, 5, 6, 7, 8], true)) throw new InvalidArgumentException();
                $vals = [];
                for ($i = 4; $i < 14; $i++) $vals[] = $i === 10 ? num_or_null($r[$i], VS_MAX) : int_or_null($r[$i], 999);
                $clean[] = [$j, $m, $v, $g, $vals];
            }
            $settings = array_key_exists('settings', $in) ? clean_settings($in['settings']) : null;
            db()->beginTransaction();
            foreach ($clean as [$j, $m, $v, $g, $vals]) {
                q('DELETE FROM results WHERE school_id = ? AND jaar = ? AND meting = ? AND vak = ? AND groep = ?', [$sid, $j, $m, $v, $g]);
                if (array_filter($vals, fn($x) => $x !== null))
                    q('INSERT INTO results (school_id, jaar, meting, vak, groep, aantal, n1, n2, n3, n4, n5, vs, r0, r1, r2, updated_at, updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
                        array_merge([$sid, $j, $m, $v, $g], $vals, [now(), $uid]));
            }
            foreach ($cleanSub as [$j, $m, $v, $g, $vals, $l]) {
                q('DELETE FROM results_sub WHERE school_id = ? AND jaar = ? AND meting = ? AND vak = ? AND groep = ? AND sub = ?', [$sid, $j, $m, $v, $g, $l]);
                if (array_filter($vals, fn($x) => $x !== null))
                    q('INSERT INTO results_sub (school_id, jaar, meting, vak, groep, sub, aantal, n1, n2, n3, n4, n5, vs, r0, r1, r2, updated_at, updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
                        array_merge([$sid, $j, $m, $v, $g, $l], $vals, [now(), $uid]));
            }
            foreach ($cleanX as $x) put_excl($sid, $x);
            if ($settings) {
                q('UPDATE schools SET settings = ? WHERE id = ?', [json_encode($settings, JSON_UNESCAPED_UNICODE), $sid]);
            }
            db()->commit();
            if (($cleanSub || $cleanX) && !$clean) snapshot($sid, $uid, 'automatisch');
            if ($clean) { audit($sid, $uid, 'resultaten opgeslagen', count($clean) . ' regel(s)'); snapshot($sid, $uid, 'automatisch'); }
            if ($settings) audit($sid, $uid, 'normen opgeslagen');
            out(['ok' => true]);

        case 'clear':
            need('beheerder', 'ib'); need_dpa();
            snapshot($sid, $uid, 'voor wissen', 'stand vóór alle resultaten wissen');
            q('DELETE FROM results WHERE school_id = ?', [$sid]);
            q('DELETE FROM results_sub WHERE school_id = ?', [$sid]);
            q('DELETE FROM results_excl WHERE school_id = ?', [$sid]);
            audit($sid, $uid, 'alle resultaten gewist');
            out(['ok' => true]);

        case 'team':
            need('beheerder');
            $inv = q('SELECT id, email, role, created_at, expires_at FROM invites WHERE school_id = ? AND used_at IS NULL AND expires_at > ? ORDER BY created_at DESC', [$sid, now()])->fetchAll();
            out(['users' => users_of($sid), 'invites' => $inv, 'roles' => ROLES]);

        case 'invite':
            need('beheerder'); need_dpa();
            $email = norm_email((string)($in['email'] ?? ''));
            $r = (string)($in['role'] ?? '');
            if (!valid_email($email)) fail('Vul een geldig e-mailadres in.');
            if (!isset(ROLES[$r])) fail('Kies een rol.');
            if (one('SELECT id FROM users WHERE email = ?', [$email])) fail('Dit e-mailadres heeft al een account.');
            if ((int)one('SELECT COUNT(*) AS n FROM invites WHERE school_id = ? AND created_at > ?', [$sid, date('Y-m-d H:i:s', time() - 86400)])['n'] >= 50) fail('Je hebt vandaag al veel uitnodigingen verstuurd. Probeer het morgen opnieuw.');
            q('DELETE FROM invites WHERE school_id = ? AND email = ? AND used_at IS NULL', [$sid, $email]);
            [$t, $th] = token();
            q('INSERT INTO invites (school_id, email, role, token_hash, created_by, created_at, expires_at) VALUES (?,?,?,?,?,?,?)',
                [$sid, $email, $r, $th, $uid, now(), date('Y-m-d H:i:s', time() + INVITE_DAYS * 86400)]);
            $link = url('uitnodiging.php?token=' . $t);
            $sent = link_mail($email, 'Uitnodiging voor Groepskompas', "Hallo,\n\n{$u['name']} nodigt je uit voor Groepskompas, de analyse van de toetsresultaten van {$u['school_name']}.\n\nMaak je account aan via deze link (" . INVITE_DAYS . " dagen geldig):\n\n$link\n");
            audit($sid, $uid, 'uitnodiging verstuurd', $email . ' (' . ROLES[$r] . ')');
            out(['ok' => true, 'link' => $link, 'mailed' => $sent]);

        case 'revoke':
            need('beheerder');
            q('DELETE FROM invites WHERE id = ? AND school_id = ?', [(int)($in['id'] ?? 0), $sid]);
            audit($sid, $uid, 'uitnodiging ingetrokken');
            out(['ok' => true]);

        case 'user_update':
        case 'user_delete':
        case 'user_link':
            need('beheerder');
            $id = (int)($in['id'] ?? 0);
            $t = one('SELECT * FROM users WHERE id = ? AND school_id = ?', [$id, $sid]);
            if (!$t) fail('Onbekende gebruiker.', 404);
            if ($id === $uid && $a !== 'user_link') fail('Je kunt je eigen account hier niet wijzigen. Vraag een andere beheerder.');
            $admins = (int)one("SELECT COUNT(*) AS n FROM users WHERE school_id = ? AND role = 'beheerder' AND active = 1 AND id <> ?", [$sid, $id])['n'];
            if ($a === 'user_update') {
                $r = isset($in['role']) ? (string)$in['role'] : $t['role'];
                $act = isset($in['active']) ? ($in['active'] ? 1 : 0) : (int)$t['active'];
                if (!isset(ROLES[$r])) fail('Onbekende rol.');
                if ($t['role'] === 'beheerder' && ($r !== 'beheerder' || !$act) && $admins === 0) fail('Er moet minstens één actieve beheerder blijven.');
                q('UPDATE users SET role = ?, active = ?, session_gen = session_gen + ? WHERE id = ?', [$r, $act, ($r !== $t['role'] || $act !== (int)$t['active']) ? 1 : 0, $id]);
                audit($sid, $uid, 'gebruiker gewijzigd', $t['email'] . ': ' . ROLES[$r] . ($act ? '' : ', geblokkeerd'));
                out(['ok' => true]);
            }
            if ($a === 'user_delete') {
                if ($t['role'] === 'beheerder' && $admins === 0) fail('Er moet minstens één actieve beheerder blijven.');
                q('DELETE FROM users WHERE id = ?', [$id]);
                audit($sid, $uid, 'gebruiker verwijderd', $t['email']);
                out(['ok' => true]);
            }
            // nieuwe link om een wachtwoord in te stellen, voor als de mail niet aankomt
            [$tk, $th] = token();
            q('INSERT INTO resets (user_id, token_hash, created_at, expires_at) VALUES (?,?,?,?)', [$id, $th, now(), date('Y-m-d H:i:s', time() + 24 * 3600)]);
            audit($sid, $uid, 'link voor nieuw wachtwoord gemaakt', $t['email']);
            out(['ok' => true, 'link' => url('wachtwoord-herstel.php?token=' . $tk)]);

        case 'password':
            $old = (string)($in['old'] ?? ''); $new = (string)($in['new'] ?? '');
            if (too_many('pw-change', (string)$uid, 10, 15)) fail('Te veel pogingen. Wacht een kwartier.', 429);
            if (!password_verify($old, $u['password_hash'])) { attempt('pw-change', (string)$uid); fail('Je huidige wachtwoord klopt niet.'); }
            if ($p = password_problem($new, $u['email'])) fail($p);
            q('UPDATE users SET password_hash = ?, session_gen = session_gen + 1 WHERE id = ?', [password_hash($new, PASSWORD_DEFAULT), $uid]);
            $_SESSION['gen'] = (int)$u['session_gen'] + 1;      // deze sessie blijft geldig, andere apparaten worden uitgelogd
            audit($sid, $uid, 'wachtwoord gewijzigd');
            out(['ok' => true]);

        case 'privacy_ack':
            q('UPDATE users SET privacy_ack = ? WHERE id = ?', [PRIVACY_VERSION, $uid]);
            audit($sid, $uid, 'privacyverklaring gelezen', PRIVACY_VERSION);
            out(['ok' => true]);

        case 'dpa':
            need('beheerder');
            $who = trim((string)($in['signatory'] ?? ''));
            if (mb_strlen($who) < 3 || empty($in['authorized'])) fail('Vul naam en functie in en bevestig dat je bevoegd bent.');
            q('UPDATE schools SET dpa_accepted_at = ?, dpa_accepted_by = ?, dpa_signatory = ?, dpa_version = ? WHERE id = ?', [now(), $uid, mb_substr($who, 0, 200), DPA_VERSION, $sid]);
            audit($sid, $uid, 'verwerkersovereenkomst geaccepteerd', DPA_VERSION . ', ' . $who);
            out(['ok' => true]);

        case 'school_name':
            need('beheerder');
            $n = trim((string)($in['name'] ?? ''));
            if ($n === '' || mb_strlen($n) > 120) fail('Vul een schoolnaam in van hoogstens 120 tekens.');
            q('UPDATE schools SET name = ? WHERE id = ?', [$n, $sid]);
            audit($sid, $uid, 'schoolnaam gewijzigd');
            out(['ok' => true]);

        case 'logo_save':
            need('beheerder');
            if (!$post) fail('Ongeldig verzoek.');
            $d = (string)($in['data'] ?? '');
            if (!preg_match('#^data:(image/(png|jpeg));base64,([A-Za-z0-9+/=]+)$#', $d, $mm)) fail('Kies een PNG- of JPG-bestand.');
            $bin = base64_decode($mm[3], true);
            if ($bin === false || strlen($bin) > 300000) fail('Het logo is te groot (maximaal 300 KB).');
            $info = @getimagesizefromstring($bin);
            if (!$info || !in_array($info['mime'], ['image/png', 'image/jpeg'], true) || $info['mime'] !== $mm[1]) fail('Dit bestand is geen geldige PNG- of JPG-afbeelding.');
            if ($info[0] < 8 || $info[1] < 8 || $info[0] > 1200 || $info[1] > 1200) fail('Het logo moet tussen 8 en 1200 pixels breed en hoog zijn.');
            $clean = 'data:' . $info['mime'] . ';base64,' . base64_encode($bin);
            q('DELETE FROM school_logo WHERE school_id = ?', [$sid]);
            q('INSERT INTO school_logo (school_id, mime, data, updated_at, updated_by) VALUES (?,?,?,?,?)', [$sid, $info['mime'], $clean, now(), $uid]);
            audit($sid, $uid, 'schoollogo opgeslagen', $info[0] . 'x' . $info[1]);
            out(['logo' => $clean]);

        case 'logo_delete':
            need('beheerder');
            if (!$post) fail('Ongeldig verzoek.');
            q('DELETE FROM school_logo WHERE school_id = ?', [$sid]);
            audit($sid, $uid, 'schoollogo verwijderd');
            out(['ok' => true]);

        case 'abonnement':
        case 'abonnement_save':
            need('beheerder');
            require_once __DIR__ . '/inc/aanbod.php';
            campaign_tables();
            $sub = one('SELECT plan, started_at, free_until, cancel_before, cancelled_at, pupils FROM subscriptions WHERE school_id = ?', [$sid]);
            if ($a === 'abonnement_save') {
                if (!$post) fail('Ongeldig verzoek.');
                $n = $in['pupils'] ?? null;
                if (!is_int($n) && !(is_string($n) && ctype_digit($n))) fail('Vul het aantal leerlingen in als getal.');
                $n = (int)$n;
                if ($n < 1 || $n > 2000) fail('Het aantal leerlingen moet tussen 1 en 2000 liggen.');
                if ($sub) q('UPDATE subscriptions SET pupils = ? WHERE school_id = ?', [$n, $sid]);
                else q('INSERT INTO subscriptions (school_id, plan, started_at, signed_by, pupils) VALUES (?,?,?,?,?)', [$sid, 'kostenvrij', now(), '', $n]);
                audit($sid, $uid, 'leerlingaantal aangepast', (string)$n);
                $sub = one('SELECT plan, started_at, free_until, cancel_before, cancelled_at, pupils FROM subscriptions WHERE school_id = ?', [$sid]);
            }
            out(['plan' => $sub['plan'] ?? 'kostenvrij', 'started_at' => $sub['started_at'] ?? null, 'free_until' => $sub['free_until'] ?? null,
                'cancel_before' => $sub['cancel_before'] ?? null, 'cancelled_at' => $sub['cancelled_at'] ?? null,
                'pupils' => isset($sub['pupils']) ? (int)$sub['pupils'] : null, 'price' => PRICE_PER_PUPIL, 'vat' => VAT_PCT, 'invoices' => []]);

        case 'feedback':
            require_once __DIR__ . '/inc/schema.php';
            db()->exec(feedback_sql(db_driver()));
            $kinds = ['idee' => 'Idee', 'probleem' => 'Iets werkt niet', 'vraag' => 'Vraag'];
            $kind = (string)($in['kind'] ?? ''); $msg = trim((string)($in['message'] ?? ''));
            if (!isset($kinds[$kind])) fail('Kies wat voor feedback het is.');
            if (mb_strlen($msg) < 3) fail('Schrijf je feedback in het tekstvak.');
            $msg = mb_substr($msg, 0, 2000);
            if (too_many('feedback', (string)$uid, 20, 1440)) fail('Je hebt vandaag al veel feedback gestuurd. Dank je wel! Probeer het morgen opnieuw.');
            attempt('feedback', (string)$uid);
            $page = preg_replace('/[^a-z]/', '', (string)($in['page'] ?? ''));
            $ok = !empty($in['contact']) ? 1 : 0;
            q('INSERT INTO feedback (school_id, user_id, kind, message, page, contact_ok, created_at) VALUES (?,?,?,?,?,?,?)', [$sid, $uid, $kind, $msg, mb_substr($page, 0, 40), $ok, now()]);
            $to = defined('CONTACT_EMAIL') ? CONTACT_EMAIL : PRIVACY_CONTACT;
            send_mail($to, 'Feedback Groepskompas: ' . $kinds[$kind] . ' (' . $u['school_name'] . ')',
                "School: {$u['school_name']}\nRol: " . (ROLES[$role] ?? $role) . "\nPagina: $page\nSoort: {$kinds[$kind]}\n"
                . ($ok ? "Contact: {$u['name']} <{$u['email']}>\n" : "Contact: liever niet\n") . "\n$msg\n\n(Ook te zien in het beheerpaneel.)");
            out(['ok' => true]);

        case 'event':
            // alleen tellen welk soort download er werd gemaakt; geen inhoud
            $t = (string)($in['t'] ?? '');
            if (!in_array($t, ['rapport-pdf', 'groepsanalyse-pdf', 'teambespreking-pptx'], true)) fail('Onbekend.');
            audit($sid, $uid, 'download', $t);
            if (isset($in['s'])) {
                $set = clean_dl_settings($in['s']);
                $sum = trim(preg_replace('/\s+/u', ' ', (string)($in['sum'] ?? '')));
                if ($set !== null && $sum !== '') {
                    q('INSERT INTO dl_recent (school_id, user_id, kind, settings, summary, created_at) VALUES (?,?,?,?,?,?)', [$sid, $uid, $t, $set, mb_substr($sum, 0, 240), now()]);
                    $old = q('SELECT id FROM dl_recent WHERE school_id = ? ORDER BY id DESC LIMIT 1000 OFFSET ' . DL_KEEP, [$sid])->fetchAll();
                    foreach ($old as $o) q('DELETE FROM dl_recent WHERE id = ?', [(int)$o['id']]);
                }
            }
            out(['ok' => true]);

        case 'downloads':
            $kinds = DL_KINDS[$role] ?? [];
            if (!$kinds) out(['downloads' => []]);
            $ph = implode(',', array_fill(0, count($kinds), '?'));
            $n = max(1, min(DL_KEEP, (int)($_GET['n'] ?? 5)));
            $rows = q("SELECT d.id, d.kind, d.settings, d.summary, d.created_at, u.name FROM dl_recent d LEFT JOIN users u ON u.id = d.user_id WHERE d.school_id = ? AND d.kind IN ($ph) ORDER BY d.id DESC LIMIT $n", array_merge([$sid], $kinds))->fetchAll();
            foreach ($rows as &$r) $r['settings'] = json_decode($r['settings'], true);
            out(['downloads' => $rows]);

        case 'log':
            need('beheerder');
            $log = q('SELECT a.created_at, a.action, a.detail, u.name FROM audit a LEFT JOIN users u ON u.id = a.user_id WHERE a.school_id = ? ORDER BY a.id DESC LIMIT 200', [$sid])->fetchAll();
            out(['log' => $log]);

        case 'versions':
            need('beheerder', 'ib');
            out(['versions' => q('SELECT v.id, v.created_at, v.kind, v.note, v.nrows, u.name FROM versions v LEFT JOIN users u ON u.id = v.user_id WHERE v.school_id = ? ORDER BY v.id DESC LIMIT ' . VERSIONS_KEEP, [$sid])->fetchAll()]);

        case 'version_save':
            need('beheerder', 'ib'); need_dpa();
            snapshot($sid, $uid, 'opgeslagen', mb_substr(trim((string)($in['note'] ?? '')), 0, 160));
            audit($sid, $uid, 'versie opgeslagen');
            out(['ok' => true]);

        case 'version_restore':
            need('beheerder', 'ib'); need_dpa();
            $v = one('SELECT id, created_at, data FROM versions WHERE id = ? AND school_id = ?', [(int)($in['id'] ?? 0), $sid]);
            if (!$v) fail('Deze versie bestaat niet (meer).', 404);
            $rows = json_decode($v['data'], true);
            if (!is_array($rows)) fail('Deze versie is beschadigd en kan niet worden teruggezet.');
            db()->beginTransaction();
            snapshot($sid, $uid, 'voor terugzetten', 'stand vóór het terugzetten');
            put_rows($sid, $uid, $rows);
            db()->commit();
            snapshot($sid, $uid, 'teruggezet', 'versie van ' . date('d-m-Y H:i', strtotime($v['created_at'])));
            audit($sid, $uid, 'versie teruggezet', 'versie ' . $v['id'] . ' van ' . $v['created_at']);
            out(['ok' => true]);

        case 'export':
            need('beheerder');
            $s = school_row($sid);
            $data = [
                'export' => ['gemaakt' => now(), 'door' => $u['email'], 'toelichting' => 'Alle gegevens die Groepskompas over deze school bewaart.'],
                'school' => ['naam' => $s['name'], 'verwerkersovereenkomst' => ['geaccepteerd' => $s['dpa_accepted_at'], 'door' => $s['dpa_signatory'], 'versie' => $s['dpa_version']]],
                'normen' => $s['settings'] ? json_decode($s['settings'], true) : null,
                'resultaten' => q('SELECT jaar, meting, vak, groep, aantal, n1 AS niveau_I, n2 AS niveau_II, n3 AS niveau_III, n4 AS niveau_IV, n5 AS niveau_V, vs AS gem_vaardigheidsscore, r0 AS onder_1F, r1 AS op_1F, r2 AS op_2F_1S, updated_at FROM results WHERE school_id = ? ORDER BY jaar, vak, meting, groep', [$sid])->fetchAll(),
                'niet_meegeteld' => q('SELECT jaar, meting, vak, groep, sub AS groep_letter, n AS aantal_niet_meegeteld FROM results_excl WHERE school_id = ? ORDER BY jaar, vak, meting, groep, sub', [$sid])->fetchAll(),
                'resultaten_per_groep' => q('SELECT jaar, meting, vak, groep, sub AS groep_letter, aantal, n1 AS niveau_I, n2 AS niveau_II, n3 AS niveau_III, n4 AS niveau_IV, n5 AS niveau_V, vs AS gem_vaardigheidsscore, r0 AS onder_1F, r1 AS op_1F, r2 AS op_2F_1S, updated_at FROM results_sub WHERE school_id = ? ORDER BY jaar, vak, meting, groep, sub', [$sid])->fetchAll(),
                'gebruikers' => users_of($sid),
                'schoollogo' => school_logo($sid),
                'laatste_downloads' => q('SELECT d.created_at, d.kind AS soort, d.summary AS omschrijving, d.settings AS instellingen, u.email FROM dl_recent d LEFT JOIN users u ON u.id = d.user_id WHERE d.school_id = ? ORDER BY d.id', [$sid])->fetchAll(),
                'versies' => q('SELECT v.created_at, v.kind, v.note, v.nrows, u.email FROM versions v LEFT JOIN users u ON u.id = v.user_id WHERE v.school_id = ? ORDER BY v.id', [$sid])->fetchAll(),
                'logboek' => q('SELECT a.created_at, a.action, a.detail, u.email FROM audit a LEFT JOIN users u ON u.id = a.user_id WHERE a.school_id = ? ORDER BY a.id', [$sid])->fetchAll(),
            ];
            audit($sid, $uid, 'gegevens geëxporteerd');
            header('Content-Disposition: attachment; filename="groepskompas-export-' . date('Y-m-d') . '.json"');
            echo json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
            exit;

        case 'delete_school':
            need('beheerder');
            if (trim((string)($in['confirm'] ?? '')) !== $u['school_name']) fail('Typ de schoolnaam precies over om te bevestigen.');
            if (!password_verify((string)($in['password'] ?? ''), $u['password_hash'])) fail('Je wachtwoord klopt niet.');
            db()->beginTransaction();
            q('DELETE FROM audit WHERE school_id = ?', [$sid]);
            q('DELETE FROM school_logo WHERE school_id = ?', [$sid]);
            q('DELETE FROM results_excl WHERE school_id = ?', [$sid]);
            q('DELETE FROM dl_recent WHERE school_id = ?', [$sid]);
            q('DELETE FROM schools WHERE id = ?', [$sid]);       // accounts, resultaten en uitnodigingen gaan mee
            db()->commit();
            audit(null, null, 'school verwijderd door de school zelf', 'school #' . $sid);
            end_session();
            out(['ok' => true]);
    }
    fail('Onbekende actie.', 404);
} catch (InvalidArgumentException $e) {
    if (db()->inTransaction()) db()->rollBack();
    fail('Er staan ongeldige waarden in de gegevens. Controleer de invoer.');
} catch (Throwable $e) {
    if (db()->inTransaction()) db()->rollBack();
    error_log('Groepskompas api: ' . $e->getMessage());
    fail('Er ging iets mis aan de serverkant. Probeer het opnieuw.', 500);
}
