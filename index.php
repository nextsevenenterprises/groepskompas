<?php
declare(strict_types=1);
require __DIR__ . '/inc/app.php';
start_session();
$u = current_user();
if (!$u) { require __DIR__ . '/inc/landing.php'; exit; } // niet ingelogd: productpagina met inlogknop
if ($u['role'] === 'super') redirect('beheer.php');

security_headers();
$boot = json_encode([
    'user' => ['id' => (int)$u['id'], 'name' => $u['name'], 'email' => $u['email'], 'role' => $u['role']],
    'school' => ['name' => $u['school_name']],
    'csrf' => csrf(),
    'contact' => defined('CONTACT_EMAIL') ? CONTACT_EMAIL : PRIVACY_CONTACT,
    // facturen en abonnement: BILLING_EMAIL uit config.php, anders facturen@ op het domein van de app
    'billing' => defined('BILLING_EMAIL') ? BILLING_EMAIL : 'facturen@' . preg_replace('/^www\./', '', (string)parse_url(APP_URL, PHP_URL_HOST)),
    'tip' => url('') . '?via=' . via_code((int)$u['school_id']), // verwijslink naar de openbare homepage
], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE);
echo strtr(file_get_contents(__DIR__ . '/inc/app.html'), [
    '{{BOOT}}' => $boot,
    '{{NAME}}' => h($u['name']),
    '{{ROLE}}' => h(ROLES[$u['role']] ?? $u['role']),
    '{{SCHOOL}}' => h($u['school_name']),
    '{{CSRF}}' => h(csrf()),
    '{{V}}' => max(asset_version('app.css'), asset_version('app.js')),
]);
