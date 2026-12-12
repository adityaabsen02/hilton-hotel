-- Skema database: Aplikasi Booking Hotel
CREATE DATABASE IF NOT EXISTS hotel_booking;
USE hotel_booking;

-- 1. User (3 role: admin, manager, resepsionis). Password disimpan sebagai hash MD5.
CREATE TABLE IF NOT EXISTS user (
  id_user INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  password CHAR(32) NOT NULL,
  role ENUM('admin','manager','resepsionis') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tipe kamar
CREATE TABLE IF NOT EXISTS tipe_kamar (
  id_tipe INT AUTO_INCREMENT PRIMARY KEY,
  nama_tipe VARCHAR(50) NOT NULL,
  harga_per_malam INT NOT NULL,
  kapasitas INT NOT NULL DEFAULT 2,
  fasilitas VARCHAR(255)
);

-- 3. Kamar
CREATE TABLE IF NOT EXISTS kamar (
  id_kamar INT AUTO_INCREMENT PRIMARY KEY,
  nomor_kamar VARCHAR(10) NOT NULL UNIQUE,
  id_tipe INT NOT NULL,
  status ENUM('tersedia','terisi','perawatan') NOT NULL DEFAULT 'tersedia',
  FOREIGN KEY (id_tipe) REFERENCES tipe_kamar(id_tipe)
);

-- 4. Tamu
CREATE TABLE IF NOT EXISTS tamu (
  id_tamu INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  no_identitas VARCHAR(30) NOT NULL,
  no_hp VARCHAR(20),
  email VARCHAR(100)
);

-- 5. Booking
CREATE TABLE IF NOT EXISTS booking (
  id_booking INT AUTO_INCREMENT PRIMARY KEY,
  id_tamu INT NOT NULL,
  id_kamar INT NOT NULL,
  id_user INT NOT NULL,              -- resepsionis yang memproses
  tgl_checkin DATE NOT NULL,
  tgl_checkout DATE NOT NULL,
  total_harga INT NOT NULL,
  status ENUM('dibooking','checkin','checkout','batal') NOT NULL DEFAULT 'dibooking',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_tamu) REFERENCES tamu(id_tamu),
  FOREIGN KEY (id_kamar) REFERENCES kamar(id_kamar),
  FOREIGN KEY (id_user) REFERENCES user(id_user)
);

-- Data awal (password: admin123, manager123, resepsionis123 -> MD5)
INSERT INTO user (nama, username, password, role) VALUES
('Administrator', 'admin', MD5('admin123'), 'admin'),
('Manager Hotel', 'manager', MD5('manager123'), 'manager'),
('Resepsionis 1', 'resepsionis', MD5('resepsionis123'), 'resepsionis');

INSERT INTO tipe_kamar (nama_tipe, harga_per_malam, kapasitas, fasilitas) VALUES
('Standard', 350000, 2, 'AC, TV, WiFi'),
('Deluxe', 550000, 3, 'AC, TV, WiFi, Sarapan'),
('Suite', 950000, 4, 'AC, TV, WiFi, Sarapan, Bathtub');

INSERT INTO kamar (nomor_kamar, id_tipe) VALUES
('101',1),('102',1),('201',2),('202',2),('301',3);
