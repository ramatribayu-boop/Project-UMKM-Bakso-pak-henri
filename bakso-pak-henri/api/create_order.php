<?php
require 'config.php';

$b = body();
$token = substr(trim($b['token'] ?? ''), 0, 40);
$mode  = $b['mode'] ?? '';
$pay   = $b['pay'] ?? '';
$addr  = trim($b['address'] ?? '');
$name  = mb_substr(trim($b['name'] ?? ''), 0, 60);
if ($name === '') $name = 'Pelanggan';
$book  = trim($b['book'] ?? '');
$items = $b['items'] ?? [];

if ($token === '' || !in_array($mode, ['ambil', 'antar'], true) || !in_array($pay, ['tunai', 'qris', 'transfer'], true) || !$items)
  out(['ok' => false, 'error' => 'Data tidak lengkap'], 400);
if ($mode === 'antar' && $addr === '')
  out(['ok' => false, 'error' => 'Alamat wajib diisi'], 400);

$bookAt = null;
if ($book !== '') {
  $d = DateTime::createFromFormat('Y-m-d H:i', $book);
  if (!$d) out(['ok' => false, 'error' => 'Jadwal tidak valid'], 400);
  $bookAt = $d->format('Y-m-d H:i:00');
}

// Harga selalu diambil dari database, bukan dari browser.
$menu = [];
foreach ($db->query('SELECT id, name, price FROM menu') as $m) $menu[$m['id']] = $m;

$total = 0;
$lines = [];
foreach ($items as $it) {
  $id = (int)($it['id'] ?? 0);
  $qty = (int)($it['qty'] ?? 0);
  if (!isset($menu[$id]) || $qty < 1 || $qty > 200)
    out(['ok' => false, 'error' => 'Item tidak valid'], 400);
  $total += (int)$menu[$id]['price'] * $qty;
  $lines[] = [$id, $menu[$id]['name'], (int)$menu[$id]['price'], $qty];
}
if ($mode === 'antar') $total += 5000; // ongkir

$db->beginTransaction();
$st = $db->prepare('INSERT INTO orders (customer_token, customer_name, mode, address, pay, book_at, total, status) VALUES (?,?,?,?,?,?,?,?)');
$st->execute([$token, $name, $mode, $mode === 'antar' ? $addr : null, $pay, $bookAt, $total, 'Baru']);
$oid = (int)$db->lastInsertId();
$li = $db->prepare('INSERT INTO order_items (order_id, menu_id, name, price, qty) VALUES (?,?,?,?,?)');
foreach ($lines as $l) $li->execute([$oid, $l[0], $l[1], $l[2], $l[3]]);
$db->commit();

out(['ok' => true, 'id' => $oid, 'total' => $total]);
