/**
 * Seed script: inserts test data with correct bcrypt hashes.
 * Run from the backend/ directory: node seed.js
 * Requires .env to be configured with valid DB credentials.
 */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

async function seed() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    console.log('Connected to MySQL. Seeding...');

    // Clear in dependency order
    await conn.query('SET FOREIGN_KEY_CHECKS = 0');
    await conn.query('TRUNCATE TABLE ratings');
    await conn.query('TRUNCATE TABLE stores');
    await conn.query('TRUNCATE TABLE users');
    await conn.query('SET FOREIGN_KEY_CHECKS = 1');

    const adminHash = await bcrypt.hash('Admin@123!', 12);
    const ownerHash = await bcrypt.hash('Owner@123!', 12);
    const userHash  = await bcrypt.hash('User@1234!', 12);

    // Admin
    await conn.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      ['System Administrator User', 'admin@storerating.com', adminHash, '123 Admin Street, New York, NY 10001', 'admin']
    );

    // Store Owner
    await conn.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      ['Store Owner Business Name', 'owner@storerating.com', ownerHash, '456 Owner Avenue, Los Angeles, CA 90001', 'owner']
    );

    // 5 Normal Users
    const normalUsers = [
      ['Alice Johnson Regular User',    'alice@example.com', '789 User Lane, Chicago, IL 60601'],
      ['Bob Smith Normal Account',      'bob@example.com',   '321 Main Street, Houston, TX 77001'],
      ['Carol Williams Standard User',  'carol@example.com', '654 Oak Avenue, Phoenix, AZ 85001'],
      ['David Brown Regular Member',    'david@example.com', '987 Pine Road, Philadelphia, PA 19101'],
      ['Eve Davis Platform Normal User','eve@example.com',   '147 Elm Street, San Antonio, TX 78201'],
    ];

    for (const [name, email, address] of normalUsers) {
      await conn.query(
        'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
        [name, email, userHash, address, 'user']
      );
    }

    // 3 Stores (owner_id = 2)
    const stores = [
      ['Fresh Market Grocery Store',      'freshmarket@stores.com',   '100 Market Plaza, New York, NY 10002'],
      ['Tech Gadgets Electronics Shop',   'techgadgets@stores.com',   '200 Tech Blvd, San Francisco, CA 94102'],
      ['Urban Clothing Boutique Store',   'urbanclothing@stores.com', '300 Fashion Ave, Los Angeles, CA 90002'],
    ];

    for (const [name, email, address] of stores) {
      await conn.query(
        'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
        [name, email, address, 2]
      );
    }

    // Ratings (user_ids 3–7 for store_ids 1–3)
    const ratings = [
      [3,1,5],[3,2,4],[3,3,3],
      [4,1,4],[4,2,5],[4,3,4],
      [5,1,3],[5,2,4],[5,3,5],
      [6,1,5],[6,2,3],
      [7,2,4],[7,3,2],
    ];

    for (const [user_id, store_id, rating] of ratings) {
      await conn.query(
        'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)',
        [user_id, store_id, rating]
      );
    }

    console.log('Seeding complete!');
    console.log('');
    console.log('Test Credentials:');
    console.log('  Admin:  admin@storerating.com  /  Admin@123!');
    console.log('  Owner:  owner@storerating.com  /  Owner@123!');
    console.log('  Users:  alice@example.com       /  User@1234!');
  } finally {
    await conn.end();
  }
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
