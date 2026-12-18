const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is missing in backend/.env');
}

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false },
});

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'USER',
      created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS collections (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      color TEXT DEFAULT '#ef4444',
      user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS links (
      id SERIAL PRIMARY KEY,
      original_url TEXT NOT NULL,
      short_code TEXT UNIQUE NOT NULL,
      title TEXT,
      description TEXT,
      preview_image TEXT,
      tags TEXT[] DEFAULT '{}',
      notes TEXT,
      is_favorite BOOLEAN DEFAULT FALSE,
      status TEXT NOT NULL DEFAULT 'ACTIVE',
      http_status INT,
      last_checked TIMESTAMP,
      user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      collection_id INT REFERENCES collections(id) ON DELETE SET NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS clicks (
      id SERIAL PRIMARY KEY,
      link_id INT NOT NULL REFERENCES links(id) ON DELETE CASCADE,
      referrer TEXT,
      user_agent TEXT,
      clicked_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS reports (
      id SERIAL PRIMARY KEY,
      reason TEXT NOT NULL,
      link_id INT NOT NULL REFERENCES links(id) ON DELETE CASCADE,
      user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
}

module.exports = { pool, initDB };