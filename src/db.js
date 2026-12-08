// Kết nối SQLite dùng chung cho mọi module: const db = require('../db');
const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const duongDanDb = path.join(__dirname, '..', 'database', 'app.db');

if (!fs.existsSync(duongDanDb)) {
  throw new Error('Chưa có database/app.db. Hãy chạy: npm run db:reset');
}

const db = new Database(duongDanDb);
// SQLite mặc định bỏ qua khóa ngoại, phải bật cho từng kết nối
db.pragma('foreign_keys = ON');

module.exports = db;
