<?php
date_default_timezone_set('Asia/Jakarta');
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Headers: Content-Type, X-Requested-With');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }

try {
  $db = new PDO('mysql:host=localhost;dbname=bakso_pak_henri;charset=utf8mb4', 'root', '', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  ]);
  $db->exec("SET time_zone = '+07:00'");
} catch (Exception $e) {
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => 'Koneksi database gagal']);
  exit;
}

function body() { return json_decode(file_get_contents('php://input'), true) ?: []; }

function out($data, $code = 200) {
  http_response_code($code);
  echo json_encode($data, JSON_UNESCAPED_UNICODE);
  exit;
}

function seller_session($lifetime = 0) {
  if (session_status() === PHP_SESSION_ACTIVE) return;
  ini_set('session.gc_maxlifetime', '2592000');
  session_set_cookie_params([
    'lifetime' => $lifetime,
    'path'     => '/',
    'httponly' => true,
    'samesite' => 'Lax',
  ]);
  session_start();
}

// Hanya penjual yang sudah login yang boleh lewat.
function need_seller() {
  seller_session();
  if (empty($_SESSION['seller_id']))
    out(['ok' => false, 'error' => 'Tidak diizinkan'], 401);
  // Perlindungan CSRF: permintaan selain GET harus membawa header buatan sendiri.
  if ($_SERVER['REQUEST_METHOD'] !== 'GET' && ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') !== 'fetch')
    out(['ok' => false, 'error' => 'Permintaan ditolak'], 403);
}

function orders_with_items($db, $rows) {
  if (!$rows) return [];
  $ids = array_column($rows, 'id');
  $in = implode(',', array_fill(0, count($ids), '?'));
  $st = $db->prepare("SELECT order_id, menu_id, name, price, qty FROM order_items WHERE order_id IN ($in)");
  $st->execute($ids);
  $by = [];
  foreach ($st->fetchAll() as $it) { $by[$it['order_id']][] = $it; }
  foreach ($rows as $i => $r) { $rows[$i]['items'] = $by[$r['id']] ?? []; }
  return $rows;
}
