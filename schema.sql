CREATE DATABASE IF NOT EXISTS cameras_db;
USE cameras_db;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  brand VARCHAR(100) NOT NULL,
  type ENUM('camera', 'drone') NOT NULL,
  detail TEXT,
  coverimage VARCHAR(500),
  price DECIMAL(10,2) NOT NULL,
  rating DECIMAL(3,1) DEFAULT 0,
  likes INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
