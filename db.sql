CREATE DATABASE IF NOT EXISTS parkwise;

USE parkwise;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS parking_lots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL UNIQUE,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    total_slots INT NOT NULL,
    available_slots INT NOT NULL,
    hourly_rate DECIMAL(10, 2) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO parking_lots (name, address, city, total_slots, available_slots, hourly_rate, is_active) VALUES
('Central Plaza Parking', '120 Main Street', 'New York', 100, 42, 5.00, TRUE),
('Airport North Lot', '450 Terminal Way', 'New York', 250, 118, 8.50, TRUE),
('City Mall Garage', '88 Market Avenue', 'Brooklyn', 150, 0, 4.00, TRUE);

CREATE TABLE IF NOT EXISTS slots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lot_id INT NOT NULL,
    slot_name VARCHAR(20) NOT NULL,
    status ENUM('available', 'occupied', 'reserved') NOT NULL DEFAULT 'available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_lot_slot (lot_id, slot_name),
    CONSTRAINT fk_slots_lot FOREIGN KEY (lot_id) REFERENCES parking_lots(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

INSERT IGNORE INTO slots (lot_id, slot_name, status)
SELECT p.id, s.slot_name, s.status
FROM parking_lots p
JOIN (
    SELECT 'A1' AS slot_name, 'available' AS status
    UNION ALL SELECT 'A2', 'occupied'
    UNION ALL SELECT 'A3', 'available'
    UNION ALL SELECT 'A4', 'available'
    UNION ALL SELECT 'A5', 'reserved'
) s
WHERE p.name = 'Central Plaza Parking';