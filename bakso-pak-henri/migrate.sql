USE bakso_pak_henri;

-- Hapus pesanan uji coba lama (status lamanya tidak cocok dengan panel penjual)
DELETE FROM orders;

ALTER TABLE orders
  ADD COLUMN customer_name VARCHAR(60) NOT NULL DEFAULT 'Pelanggan' AFTER customer_token;

ALTER TABLE orders
  MODIFY status ENUM('Baru','Diproses','Siap','Selesai','Dibatalkan') NOT NULL DEFAULT 'Baru';
