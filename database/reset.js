// Lệnh `npm run db:reset`: xóa CSDL cũ, chạy schema.sql rồi seed.sql
process.env.TZ = process.env.TZ || 'Asia/Ho_Chi_Minh';
const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const duongDanDb = process.env.DB_PATH || path.join(__dirname, 'app.db');
fs.mkdirSync(path.dirname(duongDanDb), { recursive: true });

// Nếu server đang chạy thì Windows không cho xóa file: tắt server rồi chạy lại
fs.rmSync(duongDanDb, { force: true });

const db = new Database(duongDanDb);
for (const tep of ['schema.sql', 'seed.sql']) {
  db.exec(fs.readFileSync(path.join(__dirname, tep), 'utf8'));
}
db.close();

process.stdout.write(`Đã tạo lại ${duongDanDb} từ schema.sql và seed.sql\n`);
