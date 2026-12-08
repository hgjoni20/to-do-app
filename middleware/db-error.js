import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = process.env.DB_PATH || path.resolve(__dirname, '../db.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('⚠️ Gabim në hapjen e databazës (middleware):', err.message);
  }
});

export const checkDatabaseConnection = (req, res, next) => {
  db.get('SELECT 1', (err) => {
    if (err) {
      console.error('⚠️ Gabim: Databaza nuk po përgjigjet!', err.message);
      return res.status(500).json({
        success: false,
        error: 'Server Error: Lidhja me bazën e të dhënave dështoi.'
      });
    }
    next();
  });
};
