<?php
require 'config.php';
need_seller();

$b = body();
$old = (string)($b['old'] ?? '');
$new = (string)($b['new'] ?? '');
if (strlen($new) < 6) out(['ok' => false, 'error' => 'Password baru minimal 6 karakter'], 400);

$st = $db->prepare('SELECT password_hash FROM sellers WHERE id = ?');
$st->execute([$_SESSION['seller_id']]);
$h = $st->fetchColumn();
if (!$h || !password_verify($old, $h)) out(['ok' => false, 'error' => 'Password lama salah'], 400);

$db->prepare('UPDATE sellers SET password_hash = ? WHERE id = ?')
   ->execute([password_hash($new, PASSWORD_DEFAULT), $_SESSION['seller_id']]);
out(['ok' => true]);
