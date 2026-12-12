import mysql from 'mysql2/promise';

const pool =
  globalThis._hotelPool ||
  mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'hotel_booking',
    dateStrings: true,
  });
globalThis._hotelPool = pool;

export default pool;
