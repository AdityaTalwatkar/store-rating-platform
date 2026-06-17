/**
 * Run this script to print the correct bcrypt hashes for seed.sql.
 * Usage: node generate_seed_hashes.js
 * Then copy the output hashes into seed.sql
 */
const bcrypt = require('bcryptjs');

async function main() {
  const passwords = [
    { label: 'Admin (admin@storerating.com)', password: 'Admin@123!' },
    { label: 'Owner (owner@storerating.com)', password: 'Owner@123!' },
    { label: 'Users (alice, bob, carol, david, eve)', password: 'User@1234!' },
  ];

  for (const item of passwords) {
    const hash = await bcrypt.hash(item.password, 12);
    console.log(`${item.label}:`);
    console.log(`  password: ${item.password}`);
    console.log(`  hash:     ${hash}`);
    console.log();
  }
}

main();
