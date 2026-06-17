-- Store Rating Platform - Seed Data
-- Run AFTER schema.sql
-- Passwords are bcrypt hashed: all use "Admin@123" for admin, "Owner@123" for owner, "User@1234" for users

USE store_rating_platform;

-- Clear existing data
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE ratings;
TRUNCATE TABLE stores;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- 1 Admin (password: Admin@123!)
INSERT INTO users (name, email, password, address, role) VALUES
('System Administrator User', 'admin@storerating.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4osl3lCm2K', '123 Admin Street, New York, NY 10001', 'admin');

-- 1 Store Owner (password: Owner@123!)
INSERT INTO users (name, email, password, address, role) VALUES
('Store Owner Business Name', 'owner@storerating.com', '$2a$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '456 Owner Avenue, Los Angeles, CA 90001', 'owner');

-- 5 Normal Users (password: User@1234!)
INSERT INTO users (name, email, password, address, role) VALUES
('Alice Johnson Regular User', 'alice@example.com', '$2a$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '789 User Lane, Chicago, IL 60601', 'user'),
('Bob Smith Normal Account', 'bob@example.com', '$2a$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '321 Main Street, Houston, TX 77001', 'user'),
('Carol Williams Standard User', 'carol@example.com', '$2a$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '654 Oak Avenue, Phoenix, AZ 85001', 'user'),
('David Brown Regular Member', 'david@example.com', '$2a$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '987 Pine Road, Philadelphia, PA 19101', 'user'),
('Eve Davis Platform Normal User', 'eve@example.com', '$2a$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '147 Elm Street, San Antonio, TX 78201', 'user');

-- 3 Stores (all owned by the owner user, id=2)
INSERT INTO stores (name, email, address, owner_id) VALUES
('Fresh Market Grocery Store', 'freshmarket@stores.com', '100 Market Plaza, New York, NY 10002', 2),
('Tech Gadgets Electronics Shop', 'techgadgets@stores.com', '200 Tech Blvd, San Francisco, CA 94102', 2),
('Urban Clothing Boutique Store', 'urbanclothing@stores.com', '300 Fashion Ave, Los Angeles, CA 90002', 2);

-- Random Ratings (user_ids 3-7 for store_ids 1-3)
INSERT INTO ratings (user_id, store_id, rating) VALUES
(3, 1, 5),
(3, 2, 4),
(3, 3, 3),
(4, 1, 4),
(4, 2, 5),
(4, 3, 4),
(5, 1, 3),
(5, 2, 4),
(5, 3, 5),
(6, 1, 5),
(6, 2, 3),
(7, 2, 4),
(7, 3, 2);
