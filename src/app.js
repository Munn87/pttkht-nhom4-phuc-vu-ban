// Khởi tạo Express, session, Socket.IO và gắn route
const http = require('http');
const os = require('os');
const path = require('path');
const express = require('express');
const session = require('express-session');
const { Server } = require('socket.io');

const { ganNguoiDung } = require('./middleware/auth');
const giaoDien = require('./middleware/giao-dien');
const auth = require('./routes/auth');
const trangTam = require('./routes/trang-tam');

const PORT = process.env.PORT || 3000;
const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
// Hàm hiển thị dùng được trong mọi view: dinhDangTien, tenVaiTro, tenTrangThaiBan, tenTrangThaiMon
Object.assign(app.locals, {
  dinhDangTien: giaoDien.dinhDangTien,
  tenVaiTro: giaoDien.tenVaiTro,
  tenTrangThaiBan: giaoDien.tenTrangThaiBan,
  tenTrangThaiMon: giaoDien.tenTrangThaiMon,
});

app.use(express.static(path.join(__dirname, 'public')));
// Bootstrap lấy từ node_modules nên chạy được khi không có Internet
app.use('/vendor/bootstrap', express.static(path.join(__dirname, '..', 'node_modules', 'bootstrap', 'dist')));
app.use(express.urlencoded({ extended: false }));

const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || 'chi-dung-cho-demo',
  resave: false,
  saveUninitialized: false,
});
app.use(sessionMiddleware);
// Socket.IO đọc chung session với Express (để sau này vào đúng phòng theo vai trò)
io.engine.use(sessionMiddleware);
// Route lấy io bằng req.app.get('io') để phát sự kiện
app.set('io', io);

// Mọi view đều có biến nguoiDung (null nếu chưa đăng nhập)
app.use(ganNguoiDung);
// Menu theo vai trò và thông báo một lần (req.session.thongBao)
app.use(giaoDien.ganGiaoDien);

// Mỗi module gắn route của mình ở đây
app.use('/', auth);

// Trang tạm phải nằm sau route của các module
app.use('/', trangTam);

app.use((req, res) => {
  res.status(404).render('loi', { tieuDe: 'Không tìm thấy trang', thongBao: 'Đường dẫn không tồn tại.' });
});

server.listen(PORT, () => {
  const diaChiLan = Object.values(os.networkInterfaces())
    .flat()
    .filter((i) => i.family === 'IPv4' && !i.internal)
    .map((i) => `http://${i.address}:${PORT}`);
  process.stdout.write(`Server đang chạy: http://localhost:${PORT}\n`);
  process.stdout.write(`Điện thoại cùng wifi: ${diaChiLan.join('  ') || 'chưa có mạng'}\n`);
});
