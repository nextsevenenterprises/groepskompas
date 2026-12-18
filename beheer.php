<?php
// Platformbeheer (alleen voor jou): scholen aanmaken en verwijderen.
// Bewust geen toegang tot resultaten of normen van scholen: die zijn van de school.
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
start_session();
$u = current_user();
if (!$u) redirect('login.php');
if ($u['role'] !== 'super') redirect('');

require __DIR__ . '/inc/schema.php';
db()->exec(leads_sql(db_driver()));
db()->exec(feedback_sql(db_driver()));
// aanvragen van de voorbeelden als CSV (opent in Excel)
if (($_GET['export'] ?? '') === 'leads') {
    audit(null, (int)$u['id'], 'aanvragen geëxporteerd');
    header('Content-Type: text/csv; charset=UTF-8');
    header('Content-Disposition: attachment; filename="groepskompas-aanvragen-' . date('Y-m-d') . '.csv"');
    $o = fopen('php://output', 'w'); fwrite($o, "\xEF\xBB\xBF");
    fputcsv($o, ['datum', 'e-mail', 'naam', 'school', 'rol', 'nieuwsbrief', 'downloads', 'laatste download'], ';');
    foreach (q('SELECT created_at, email, name, school, role, marketing, downloads, last_download_at FROM leads ORDER BY id DESC')->fetchAll(PDO::FETCH_NUM) as $r) { $r[5] = $r[5] ? 'ja' : 'nee'; fputcsv($o, $r, ';'); }
    exit;
}
$msg = ''; $err = ''; $link = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    $act = $_POST['act'] ?? '';
    if ($act === 'fbdone') {
        q('UPDATE feedback SET done = 1 - done WHERE id = ?', [(int)($_POST['id'] ?? 0)]);
        $msg = 'Feedback bijgewerkt.';
    }
    if ($act === 'leaddel') {
        q('DELETE FROM leads WHERE id = ?', [(int)($_POST['id'] ?? 0)]);
        audit(null, (int)$u['id'], 'aanvraag verwijderd');
        $msg = 'De aanvraag is verwijderd.';
    }
    if ($act === 'create') {
        $name = trim((string)($_POST['school'] ?? ''));
        $email = norm_email((string)($_POST['email'] ?? ''));
        if ($name === '' || mb_strlen($name) > 120) $err = 'Vul een schoolnaam in.';
        elseif (!valid_email($email)) $err = 'Vul een geldig e-mailadres in voor de eerste beheerder.';
        elseif (one('SELECT id FROM users WHERE email = ?', [$email])) $err = 'Dit e-mailadres heeft al een account.';
        else {
            q('INSERT INTO schools (name, created_at) VALUES (?, ?)', [$name, now()]);
            $sid = (int)db()->lastInsertId();
            [$t, $th] = token();
            q('INSERT INTO invites (school_id, email, role, token_hash, created_by, created_at, expires_at) VALUES (?,?,?,?,?,?,?)',
                [$sid, $email, 'beheerder', $th, $u['id'], now(), date('Y-m-d H:i:s', time() + INVITE_DAYS * 86400)]);
            $link = url('uitnodiging.php?token=' . $t);
            $sent = send_mail($email, 'Groepskompas staat voor je klaar', "Hallo,\n\nVoor $name is een omgeving in Groepskompas aangemaakt. Jij wordt de beheerder: je maakt je account aan, accepteert namens de school de verwerkersovereenkomst en nodigt daarna je collega's uit.\n\nMaak je account aan via deze link (" . INVITE_DAYS . " dagen geldig):\n\n$link\n");
            audit($sid, (int)$u['id'], 'school aangemaakt', $name);
            $msg = "School aangemaakt. " . ($sent ? 'De uitnodiging is gemaild naar ' . $email . '.' : 'De mail kon niet worden verstuurd; stuur de link hieronder zelf door.');
        }
    }
    if ($act === 'relink') {
        $sid = (int)($_POST['id'] ?? 0);
        $email = norm_email((string)($_POST['email'] ?? ''));
        if (!one('SELECT id FROM schools WHERE id = ?', [$sid]) || !valid_email($email)) $err = 'Onbekende school of ongeldig e-mailadres.';
        elseif (one('SELECT id FROM users WHERE email = ?', [$email])) $err = 'Dit e-mailadres heeft al een account.';
        else {
            [$t, $th] = token();
            q('DELETE FROM invites WHERE school_id = ? AND email = ? AND used_at IS NULL', [$sid, $email]);
            q('INSERT INTO invites (school_id, email, role, token_hash, created_by, created_at, expires_at) VALUES (?,?,?,?,?,?,?)',
                [$sid, $email, 'beheerder', $th, $u['id'], now(), date('Y-m-d H:i:s', time() + INVITE_DAYS * 86400)]);
            $link = url('uitnodiging.php?token=' . $t);
            audit($sid, (int)$u['id'], 'nieuwe beheerdersuitnodiging', $email);
            $msg = 'Nieuwe uitnodiging voor een beheerder gemaakt.';
        }
    }
    if ($act === 'delete') {
        $sid = (int)($_POST['id'] ?? 0);
        $s = one('SELECT * FROM schools WHERE id = ?', [$sid]);
        if (!$s || trim((string)($_POST['confirm'] ?? '')) !== $s['name']) $err = 'Typ de schoolnaam precies over om te verwijderen.';
        elseif (!password_verify((string)($_POST['password'] ?? ''), $u['password_hash'])) $err = 'Je wachtwoord klopt niet.';
        else {
            db()->beginTransaction();
            q('DELETE FROM audit WHERE school_id = ?', [$sid]);
            q('DELETE FROM schools WHERE id = ?', [$sid]);
            db()->commit();
            audit(null, (int)$u['id'], 'school verwijderd', 'school #' . $sid);
            $msg = 'De school en al haar gegevens zijn verwijderd.';
        }
    }
}

$schools = q("SELECT s.id, s.name, s.created_at, s.dpa_accepted_at, s.dpa_signatory,
    (SELECT COUNT(*) FROM users u WHERE u.school_id = s.id AND u.active = 1) AS users,
    (SELECT MAX(last_login_at) FROM users u WHERE u.school_id = s.id) AS last_login,
    (SELECT COUNT(*) FROM invites i WHERE i.school_id = s.id AND i.used_at IS NULL AND i.expires_at > ?) AS open_invites
    FROM schools s ORDER BY s.name", [now()])->fetchAll();

// ---------- gebruiksoverzicht: alleen tellingen, geen resultaten, normen of namen ----------
$since = date('Y-m-d H:i:s', time() - 30 * 86400);
$stat = [];
foreach (q("SELECT school_id, action, detail, COUNT(*) AS n FROM audit WHERE school_id IS NOT NULL AND created_at >= ? AND action IN ('inloggen','resultaten opgeslagen','normen opgeslagen','download','uitnodiging verstuurd','versie opgeslagen','versie teruggezet','gegevens geëxporteerd') GROUP BY school_id, action, detail", [$since])->fetchAll() as $r) {
    $k = $r['action'] === 'download' ? 'download:' . $r['detail'] : $r['action'];
    $stat[(int)$r['school_id']][$k] = ($stat[(int)$r['school_id']][$k] ?? 0) + (int)$r['n'];
}
$roles = [];
foreach (q('SELECT school_id, role, COUNT(*) AS n FROM users WHERE active = 1 AND school_id IS NOT NULL GROUP BY school_id, role')->fetchAll() as $r) $roles[(int)$r['school_id']][$r['role']] = (int)$r['n'];
$res = [];
foreach (q('SELECT school_id, COUNT(*) AS n, MIN(jaar) AS j0, MAX(jaar) AS j1, COUNT(DISTINCT vak) AS vakken FROM results GROUP BY school_id')->fetchAll() as $r) $res[(int)$r['school_id']] = $r;
$lastAct = [];
foreach (q('SELECT school_id, MAX(created_at) AS t FROM audit WHERE school_id IS NOT NULL GROUP BY school_id')->fetchAll() as $r) $lastAct[(int)$r['school_id']] = $r['t'];
// inlogs per week, laatste 12 weken, alle scholen samen
$weeks = [];
for ($i = 11; $i >= 0; $i--) { $start = strtotime('monday this week', time()) - $i * 7 * 86400; $weeks[date('Y-m-d', $start)] = 0; }
$first = array_key_first($weeks);
foreach (q("SELECT created_at FROM audit WHERE action = 'inloggen' AND school_id IS NOT NULL AND created_at >= ?", [$first . ' 00:00:00'])->fetchAll(PDO::FETCH_COLUMN) as $t) {
    $wk = date('Y-m-d', strtotime('monday this week', strtotime($t)));
    if (isset($weeks[$wk])) $weeks[$wk]++;
}
$sum = fn(string $k) => array_sum(array_map(fn($x) => $x[$k] ?? 0, $stat));
$actief = count(array_filter($stat, fn($x) => ($x['inloggen'] ?? 0) > 0));
$dpaOk = count(array_filter($schools, fn($x) => $x['dpa_accepted_at']));
$accounts = array_sum(array_map('array_sum', $roles));
$downloads = $sum('download:rapport-pdf') + $sum('download:groepsanalyse-pdf') + $sum('download:teambespreking-pptx');

page_head('Platformbeheer');
echo '<h1>Platformbeheer</h1><p class="small">Ingelogd als ' . h($u['name']) . '. Je ziet hier alleen scholen en accounts, geen resultaten of normen.</p>';
if ($msg) echo '<p class="msg">' . h($msg) . '</p>';
if ($err) echo '<p class="err" role="alert">' . h($err) . '</p>';
if ($link) echo '<p class="small">Uitnodigingslink, ' . INVITE_DAYS . ' dagen geldig:</p><p><input class="copy" readonly value="' . h($link) . '"></p>';

echo '<div class="dash">';
$tile = fn($l, $v, $sub = '') => '<div class="tile"><span>' . h($l) . '</span><b>' . h((string)$v) . '</b>' . ($sub !== '' ? '<em>' . h($sub) . '</em>' : '') . '</div>';
echo '<h2>Gebruik</h2><div class="tiles">'
    . $tile('Scholen', count($schools), $dpaOk . ' met verwerkersovereenkomst')
    . $tile('Actieve scholen', $actief, 'ingelogd in de laatste 30 dagen')
    . $tile('Accounts', $accounts, 'actief, alle scholen')
    . $tile('Keer ingelogd', $sum('inloggen'), 'laatste 30 dagen')
    . $tile('Downloads', $downloads, 'rapporten, analyses en PowerPoints, 30 dagen')
    . '</div>';
// staafgrafiek inlogs per week
$max = max(1, max($weeks)); $bw = 100 / count($weeks); $bars = ''; $i = 0;
foreach ($weeks as $wk => $n) {
    $hgt = round($n / $max * 100, 1);
    $bars .= '<rect x="' . round($i * $bw + $bw * .15, 2) . '" y="' . (100 - $hgt) . '" width="' . round($bw * .7, 2) . '" height="' . $hgt . '" rx="1" fill="#00a6a6"><title>Week van ' . h(date('j-n', strtotime($wk))) . ': ' . $n . ' keer ingelogd</title></rect>';
    $i++;
}
echo '<h3>Keer ingelogd per week (laatste 12 weken)</h3><svg class="bars" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Aantal keer ingelogd per week">' . $bars . '</svg>'
    . '<div class="axis"><span>' . h(date('j M', strtotime($first))) . '</span><span>deze week · hoogste: ' . max($weeks) . '</span></div>';
// gebruik per functie
$feat = ['inloggen' => 'Inloggen', 'resultaten opgeslagen' => 'Resultaten opgeslagen', 'normen opgeslagen' => 'Normen aangepast', 'download:rapport-pdf' => 'Rapport (PDF) gedownload',
    'download:groepsanalyse-pdf' => 'Groepsanalyses (PDF) gedownload', 'download:teambespreking-pptx' => 'Teambespreking (PowerPoint) gedownload', 'versie opgeslagen' => 'Versie opgeslagen',
    'versie teruggezet' => 'Versie teruggezet', 'uitnodiging verstuurd' => 'Collega uitgenodigd', 'gegevens geëxporteerd' => 'Gegevens geëxporteerd'];
echo '<h3>Gebruik per functie (laatste 30 dagen)</h3><table class="t"><thead><tr><th>Functie</th><th class="r">Aantal</th><th class="r">Scholen</th></tr></thead><tbody>';
foreach ($feat as $k => $l) echo '<tr><td>' . h($l) . '</td><td class="r">' . $sum($k) . '</td><td class="r">' . count(array_filter($stat, fn($x) => ($x[$k] ?? 0) > 0)) . '</td></tr>';
echo '</tbody></table>';
// per school
echo '<h3>Per school</h3><div class="scroll"><table class="t"><thead><tr><th>School</th><th class="r">Directie</th><th class="r">IB</th><th class="r">Leerkr.</th><th class="r">Ingelogd 30 d</th><th class="r">Downloads 30 d</th><th class="r">Ingevulde regels</th><th>Schooljaren</th><th>Laatste activiteit</th><th>Overeenkomst</th></tr></thead><tbody>';
foreach ($schools as $s0) {
    $id = (int)$s0['id']; $st = $stat[$id] ?? []; $ro = $roles[$id] ?? []; $rs = $res[$id] ?? null;
    $dl = ($st['download:rapport-pdf'] ?? 0) + ($st['download:groepsanalyse-pdf'] ?? 0) + ($st['download:teambespreking-pptx'] ?? 0);
    echo '<tr><td>' . h($s0['name']) . '</td><td class="r">' . ($ro['beheerder'] ?? 0) . '</td><td class="r">' . ($ro['ib'] ?? 0) . '</td><td class="r">' . ($ro['leerkracht'] ?? 0) . '</td>'
        . '<td class="r">' . ($st['inloggen'] ?? 0) . '</td><td class="r">' . $dl . '</td><td class="r">' . ($rs ? (int)$rs['n'] : 0) . '</td>'
        . '<td>' . ($rs ? h(substr($rs['j0'], 0, 4) . '–' . substr($rs['j1'], 5, 4)) . ' · ' . (int)$rs['vakken'] . ' vak(ken)' : '–') . '</td>'
        . '<td>' . h($lastAct[$id] ?? 'nog niets') . '</td><td>' . ($s0['dpa_accepted_at'] ? 'ja' : '<span class="warn">nee</span>') . '</td></tr>';
}
echo '</tbody></table></div><p class="small">Je ziet alleen tellingen: geen resultaten, normen of namen van leerlingen of medewerkers.</p>';
// feedback van gebruikers
$fb = q('SELECT f.*, s.name AS school, u.name AS uname, u.email AS uemail, u.role AS urole FROM feedback f LEFT JOIN schools s ON s.id = f.school_id LEFT JOIN users u ON u.id = f.user_id ORDER BY f.done, f.id DESC LIMIT 100')->fetchAll();
$fbOpen = count(array_filter($fb, fn($x) => !$x['done']));
$fk = ['idee' => 'Idee', 'probleem' => 'Iets werkt niet', 'vraag' => 'Vraag'];
echo '<h2>Feedback' . ($fbOpen ? ' <span class="badge">' . $fbOpen . ' open</span>' : '') . '</h2>';
if ($fb) {
    echo '<div class="fblist">';
    foreach ($fb as $f) {
        echo '<div class="fbi' . ($f['done'] ? ' done' : '') . '"><div class="fbm"><b>' . h($fk[$f['kind']] ?? $f['kind']) . '</b> · ' . h($f['school'] ?? 'verwijderde school') . ' · ' . h(ROLES[$f['urole']] ?? 'gebruiker') . ' · pagina ' . h($f['page'] ?: '–') . ' · ' . h(substr($f['created_at'], 0, 16)) . '</div>'
            . '<p>' . nl2br(h($f['message'])) . '</p><div class="fbm">'
            . ($f['contact_ok'] && $f['uemail'] ? 'Contact: ' . h($f['uname']) . ' · <a href="mailto:' . h($f['uemail']) . '?subject=' . rawurlencode('Je feedback over Groepskompas') . '">' . h($f['uemail']) . '</a>' : 'Wil liever geen contact')
            . ' <form method="post" class="inline"><input type="hidden" name="csrf" value="' . h(csrf()) . '"><input type="hidden" name="act" value="fbdone"><input type="hidden" name="id" value="' . (int)$f['id'] . '"><button class="btn sm">' . ($f['done'] ? 'Weer openzetten' : 'Afgehandeld') . '</button></form></div></div>';
    }
    echo '</div>';
} else echo '<p class="small">Nog geen feedback. Gebruikers geven feedback met de knop rechtsboven in de app.</p>';
// aanvragen van de voorbeelden (leads)
$leads = q('SELECT * FROM leads ORDER BY id DESC LIMIT 100')->fetchAll();
$ln = (int)one('SELECT COUNT(*) AS n FROM leads')['n']; $l30 = (int)one('SELECT COUNT(*) AS n FROM leads WHERE created_at >= ?', [$since])['n'];
$lm = (int)one('SELECT COUNT(*) AS n FROM leads WHERE marketing = 1')['n'];
$rl = ['directie' => 'Directie', 'ib' => 'Intern begeleider', 'leerkracht' => 'Leerkracht', 'bestuur' => 'Bestuur', 'anders' => 'Anders'];
echo '<h2>Aanvragen voorbeelden</h2><div class="tiles">' . $tile('Aanvragen', $ln, 'totaal') . $tile('Laatste 30 dagen', $l30) . $tile('Nieuwsbrief', $lm, 'mogen gemaild worden') . '</div>';
echo '<p><a class="btn" href="beheer.php?export=leads">Download alle aanvragen (CSV voor Excel of je CRM)</a></p>';
if ($leads) {
    echo '<div class="scroll"><table class="t"><thead><tr><th>Datum</th><th>E-mail</th><th>Naam</th><th>School</th><th>Rol</th><th>Nieuwsbrief</th><th class="r">Downloads</th><th></th></tr></thead><tbody>';
    foreach ($leads as $l) echo '<tr><td>' . h(substr($l['created_at'], 0, 16)) . '</td><td><a href="mailto:' . h($l['email']) . '">' . h($l['email']) . '</a></td><td>' . h($l['name']) . '</td><td>' . h($l['school']) . '</td><td>' . h($rl[$l['role']] ?? $l['role']) . '</td><td>' . ($l['marketing'] ? 'ja' : 'nee') . '</td><td class="r">' . (int)$l['downloads'] . '</td>'
        . '<td><form method="post" class="inline"><input type="hidden" name="csrf" value="' . h(csrf()) . '"><input type="hidden" name="act" value="leaddel"><input type="hidden" name="id" value="' . (int)$l['id'] . '"><button class="btn sm">Verwijderen</button></form></td></tr>';
    echo '</tbody></table></div><p class="small">Mail alleen mensen met "ja" bij nieuwsbrief over Groepskompas. Aanvragen worden na twee jaar automatisch verwijderd.</p>';
} else echo '<p class="small">Nog geen aanvragen.</p>';
echo '</div>';

echo '<h2>Nieuwe school</h2><form method="post"><input type="hidden" name="csrf" value="' . h(csrf()) . '"><input type="hidden" name="act" value="create">'
    . '<label>Naam van de school<input name="school" required maxlength="120"></label>'
    . '<label>E-mailadres van de eerste beheerder (meestal de directeur)<input name="email" type="email" required></label>'
    . '<button class="btn p">School aanmaken en uitnodigen</button></form>';

echo '<h2>Scholen (' . count($schools) . ')</h2>';
if (!$schools) echo '<p class="small">Nog geen scholen.</p>';
foreach ($schools as $s) {
    echo '<details class="school"><summary><b>' . h($s['name']) . '</b> · ' . (int)$s['users'] . ' actieve gebruiker(s) · '
        . ($s['dpa_accepted_at'] ? 'verwerkersovereenkomst geaccepteerd' : '<span class="warn">verwerkersovereenkomst nog niet geaccepteerd</span>') . '</summary>'
        . '<p class="small">Aangemaakt ' . h($s['created_at']) . '. Laatst ingelogd: ' . h($s['last_login'] ?: 'nog nooit') . '. Openstaande uitnodigingen: ' . (int)$s['open_invites'] . '.'
        . ($s['dpa_accepted_at'] ? ' Overeenkomst geaccepteerd op ' . h($s['dpa_accepted_at']) . ' door ' . h($s['dpa_signatory']) . '.' : '') . '</p>'
        . '<form method="post" class="inline"><input type="hidden" name="csrf" value="' . h(csrf()) . '"><input type="hidden" name="act" value="relink"><input type="hidden" name="id" value="' . (int)$s['id'] . '">'
        . '<label>Nieuwe beheerder uitnodigen<input name="email" type="email" required placeholder="e-mailadres"></label><button class="btn">Uitnodigen</button></form>'
        . '<form method="post" class="inline danger"><input type="hidden" name="csrf" value="' . h(csrf()) . '"><input type="hidden" name="act" value="delete"><input type="hidden" name="id" value="' . (int)$s['id'] . '">'
        . '<label>School verwijderen: typ de schoolnaam<input name="confirm" required autocomplete="off"></label><label>Je wachtwoord<input name="password" type="password" required autocomplete="current-password"></label><button class="btn danger">Definitief verwijderen</button></form></details>';
}
echo '<form method="post" action="uitloggen.php"><input type="hidden" name="csrf" value="' . h(csrf()) . '"><button class="btn">Uitloggen</button></form>';
page_foot();
