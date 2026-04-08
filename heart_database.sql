-- 💖 ХАЙРЫН ӨГӨГДЛИЙН САН 💖

CREATE DATABASE IF NOT EXISTS SuperHeartDB;
USE SuperHeartDB;

CREATE TABLE LoveRecords (
    id INT PRIMARY KEY AUTO_INCREMENT,
    person_name VARCHAR(100),
    love_level INT DEFAULT 999999,
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO LoveRecords (person_name, love_level, message) VALUES
('Чи', 1000000, 'Чи бол миний зүрхний гол түлхүүр'),
('Чиний инээмсэглэл', 999999, 'Миний өдрийн гэрэл'),
('Чиний дуу хоолой', 999999, 'Миний дуртай хөгжим');

SELECT * FROM LoveRecords WHERE love_level > 900000;