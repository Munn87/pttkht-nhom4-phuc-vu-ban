// Kết nối SQLite dùng chung cho mọi module: const db = require('../db');
process.env.TZ = process.env.TZ || 'Asia/Ho_Chi_Minh';
const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const thuMucSql = path.join(__dirname, '..', 'database');
const duongDanDb = process.env.DB_PATH || path.join(thuMucSql, 'app.db');
const chuaCoDb = !fs.existsSync(duongDanDb);

if (chuaCoDb) fs.mkdirSync(path.dirname(duongDanDb), { recursive: true });

const db = new Database(duongDanDb);
// Khi chạy lần đầu trên cloud (Render) chưa có sẵn file app.db, tự nạp schema.sql và seed.sql
if (chuaCoDb) {
  for (const tep of ['schema.sql', 'seed.sql']) {
    db.exec(fs.readFileSync(path.join(thuMucSql, tep), 'utf8'));
  }
  process.stdout.write(`Đã tự khởi tạo CSDL mẫu tại ${duongDanDb}\n`);
}
// SQLite mặc định bỏ qua khóa ngoại, phải bật cho từng kết nối
db.pragma('foreign_keys = ON');

module.exports = db;
