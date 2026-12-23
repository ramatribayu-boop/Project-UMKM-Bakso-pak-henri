CREATE DATABASE IF NOT EXISTS bakso_pak_henri CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bakso_pak_henri;

CREATE TABLE IF NOT EXISTS menu (
  id INT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  price INT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_token VARCHAR(40) NOT NULL,
  customer_name VARCHAR(60) NOT NULL DEFAULT 'Pelanggan',
  mode ENUM('ambil','antar') NOT NULL,
  address TEXT NULL,
  pay ENUM('tunai','qris','transfer') NOT NULL,
  book_at DATETIME NULL,
  total INT NOT NULL,
  status ENUM('Baru','Diproses','Siap','Selesai','Dibatalkan') NOT NULL DEFAULT 'Baru',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX (customer_token)
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  menu_id INT NOT NULL,
  name VARCHAR(80) NOT NULL,
  price INT NOT NULL,
  qty INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

INSERT INTO menu (id, name, price) VALUES
 (1,'Mie Ayam',15000),(2,'Mie Ayam Bakso',16000),(3,'Mie Bakso',15000),(4,'Siomay',10000),
 (5,'Bakso Urat',18000),(6,'Pangsit Goreng',8000),(7,'Es Teh Manis',5000),(8,'Es Jeruk',6000)
ON DUPLICATE KEY UPDATE name=VALUES(name), price=VALUES(price);
