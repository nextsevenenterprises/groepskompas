<?php
// Platformbeheer (alleen voor jou): scholen aanmaken en verwijderen.
// Bewust geen toegang tot resultaten of normen van scholen: die zijn van de school.
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
start_session();
$u = current_user();
if (!$u) redirect('login.php');
if ($u['role'] !== 'super') redirect('');

$msg = ''; $err = ''; $link = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    $act = $_POST['act'] ?? '';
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

page_head('Platformbeheer');
echo '<h1>Platformbeheer</h1><p class="small">Ingelogd als ' . h($u['name']) . '. Je ziet hier alleen scholen en accounts, geen resultaten of normen.</p>';
if ($msg) echo '<p class="msg">' . h($msg) . '</p>';
if ($err) echo '<p class="err" role="alert">' . h($err) . '</p>';
if ($link) echo '<p class="small">Uitnodigingslink, ' . INVITE_DAYS . ' dagen geldig:</p><p><input class="copy" readonly value="' . h($link) . '"></p>';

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
