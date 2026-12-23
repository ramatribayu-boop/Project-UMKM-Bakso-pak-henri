<?php
require 'config.php';
need_seller();

$cols = 'id, customer_name, mode, address, pay, book_at, total, status, created_at';
$after = (int)($_GET['after_id'] ?? 0);
if ($after > 0) {
  $st = $db->prepare("SELECT $cols FROM orders WHERE id > ? ORDER BY id DESC");
  $st->execute([$after]);
} else {
  $st = $db->query("SELECT $cols FROM orders ORDER BY id DESC LIMIT 100");
}
out(orders_with_items($db, $st->fetchAll()));
