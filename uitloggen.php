<?php
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
start_session();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf($_POST['csrf'] ?? null);
    if ($u = current_user()) audit($u['school_id'] ? (int)$u['school_id'] : null, (int)$u['id'], 'uitloggen');
    end_session();
    start_session();
    $_SESSION['flash'] = 'Je bent uitgelogd.';
}
redirect(''); // terug naar de homepage
