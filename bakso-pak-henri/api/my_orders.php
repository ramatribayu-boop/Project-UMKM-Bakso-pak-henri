<?php
require 'config.php';

$token = $_GET['token'] ?? '';
if ($token === '') out([]);

$st = $db->prepare('SELECT id, mode, address, pay, book_at, total, status, created_at FROM orders WHERE customer_token = ? ORDER BY id DESC LIMIT 50');
$st->execute([$token]);
out(orders_with_items($db, $st->fetchAll()));
