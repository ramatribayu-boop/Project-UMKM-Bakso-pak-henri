<?php
require 'config.php';

$b = body();
$email = strtolower(trim($b['email'] ?? ''));
$pass  = (string)($b['password'] ?? '');
$remember = !empty($b['remember']);
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';

// Batasi percobaan salah: maksimal 8 kali per 10 menit untuk tiap alamat IP.
$st = $db->prepare('SELECT COUNT(*) FROM login_attempts WHERE ip = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)');
$st->execute([$ip]);
if ((int)$st->fetchColumn() >= 8)
  out(['ok' => false, 'error' => 'Terlalu banyak percobaan. Coba lagi dalam 10 menit.'], 429);

$st = $db->prepare('SELECT id, email, name, role, password_hash FROM sellers WHERE email = ?');
$st->execute([$email]);
$u = $st->fetch();

if (!$u || !password_verify($pass, $u['password_hash'])) {
  $db->prepare('INSERT INTO login_attempts (ip) VALUES (?)')->execute([$ip]);
  usleep(600000);
  out(['ok' => false, 'error' => 'Email atau password salah'], 401);
}

$db->prepare('DELETE FROM login_attempts WHERE ip = ?')->execute([$ip]);
seller_session($remember ? 2592000 : 0);
session_regenerate_id(true);
$_SESSION['seller_id'] = (int)$u['id'];
out(['ok' => true, 'user' => ['name' => $u['name'], 'email' => $u['email'], 'role' => $u['role']]]);
