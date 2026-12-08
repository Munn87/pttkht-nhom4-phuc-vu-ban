// Lệnh `npm run db:reset`: xóa CSDL cũ, chạy schema.sql rồi seed.sql
const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const duongDanDb = path.join(__dirname, 'app.db');

// Nếu server đang chạy thì Windows không cho xóa file: tắt server rồi chạy lại
fs.rmSync(duongDanDb, { force: true });

const db = new Database(duongDanDb);
for (const tep of ['schema.sql', 'seed.sql']) {
  db.exec(fs.readFileSync(path.join(__dirname, tep), 'utf8'));
}
db.close();

process.stdout.write('Đã tạo lại database/app.db từ schema.sql và seed.sql\n');
