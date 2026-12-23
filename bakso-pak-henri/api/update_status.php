<?php
require 'config.php';
need_seller();

$b = body();
$id = (int)($b['id'] ?? 0);
$s  = $b['status'] ?? '';
if ($id < 1 || !in_array($s, ['Baru', 'Diproses', 'Siap', 'Selesai', 'Dibatalkan'], true))
  out(['ok' => false, 'error' => 'Data tidak valid'], 400);

$st = $db->prepare('UPDATE orders SET status = ? WHERE id = ?');
$st->execute([$s, $id]);
out(['ok' => true]);
