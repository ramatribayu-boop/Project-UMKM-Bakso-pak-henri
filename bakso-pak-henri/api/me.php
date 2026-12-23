<?php
require 'config.php';
seller_session();
if (empty($_SESSION['seller_id'])) out(['ok' => false]);
$st = $db->prepare('SELECT name, email, role FROM sellers WHERE id = ?');
$st->execute([$_SESSION['seller_id']]);
$u = $st->fetch();
if (!$u) out(['ok' => false]);
out(['ok' => true, 'user' => $u]);
