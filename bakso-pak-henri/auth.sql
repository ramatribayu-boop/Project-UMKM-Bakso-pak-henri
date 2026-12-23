USE bakso_pak_henri;

CREATE TABLE IF NOT EXISTS sellers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(60) NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'Owner',
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS login_attempts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ip VARCHAR(45) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (ip, created_at)
);

-- Akun awal: email henri@gmail.com, kata sandi henri123 (segera ganti lewat menu Profil)
INSERT INTO sellers (email, name, role, password_hash)
VALUES ('henri@gmail.com', 'Henri', 'Owner', '$2y$10$8ryCVWdzV/5q0XSph8r07OiUWIr5M/2NfZE1vjWhxRGllNfYpw.he')
ON DUPLICATE KEY UPDATE name = VALUES(name);
