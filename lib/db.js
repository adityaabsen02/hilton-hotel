import mysql from 'mysql2/promise';

// Konfigurasi dibaca dari environment variable.
// Lokal (XAMPP): cukup DB_HOST/DB_USER/DB_PASS/DB_NAME.
// Cloud (mis. TiDB Cloud): isi juga DB_PORT dan DB_SSL=true.
const pool =
  globalThis._hotelPool ||
  mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'hotel_booking',
    dateStrings: true,
    connectionLimit: 5,
    ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2', rejectUnauthorized: true } : undefined,
  });
globalThis._hotelPool = pool;

export default pool;
