// Dọn bàn: danh sách bàn chờ dọn, xác nhận dọn xong để bàn về Trống (B16, UC09). Gắn ở /don-ban.
// Bàn ghép của một lượt gom chung một thẻ nhưng xác nhận được từng bàn (D11).
const router = require('express').Router();
const db = require('../db');
const { requireRole } = require('../middleware/auth');

router.use(requireRole('DonBan'));

// Mỗi bàn chờ dọn kèm dòng LuotPhucVu_Ban gần nhất của bàn đó.
// Số phút tính từ thời điểm bàn chuyển sang chờ dọn: lb.DenLuc (có cho cả đóng lượt lẫn chuyển bàn), dự phòng l.GioRa.
const layBanChoDon = db.prepare(`
  SELECT b.MaBan, b.SoBan, b.SoGhe, k.TenKV,
         lb.MaLuot, lb.DenLuc, l.TrangThai AS TrangThaiLuot, l.GioRa, l.MaNV AS MaNVPhuTrach, nv.HoTen AS TenPhucVu,
         CASE WHEN COALESCE(lb.DenLuc, l.GioRa) IS NULL THEN NULL
              ELSE CAST((julianday('now','localtime') - julianday(COALESCE(lb.DenLuc, l.GioRa))) * 1440 AS INTEGER) END AS SoPhut
  FROM Ban b
  JOIN KhuVuc k ON k.MaKV = b.MaKV
  LEFT JOIN LuotPhucVu_Ban lb ON lb.rowid = (
    SELECT x.rowid FROM LuotPhucVu_Ban x WHERE x.MaBan = b.MaBan
    ORDER BY COALESCE(x.DenLuc, x.TuLuc) DESC, x.rowid DESC LIMIT 1)
  LEFT JOIN LuotPhucVu l ON l.MaLuot = lb.MaLuot
  LEFT JOIN NhanVien nv ON nv.MaNV = l.MaNV
  WHERE b.TrangThai = 'ChoDon'`);

function duLieuTrang(session) {
  const nhom = new Map();
  for (const b of layBanChoDon.all()) {
    // Bàn không rõ lượt, hoặc bàn chờ dọn do chuyển bàn (lượt vẫn đang mở) đứng riêng một thẻ;
    // bàn gộp cùng một lượt đã đóng (DaDong / BoVe) gom chung một thẻ nhưng vẫn bấm xong từng bàn được (D11).
    const daDong = b.TrangThaiLuot === 'DaDong' || b.TrangThaiLuot === 'BoVe';
    const khoa = b.MaLuot && daDong ? b.MaLuot : 'ban-' + b.MaBan;
    if (!nhom.has(khoa)) nhom.set(khoa, []);
    nhom.get(khoa).push(b);
  }
  const dsThe = [...nhom.values()].map((dsBan) => {
    dsBan.sort((x, y) => x.SoBan - y.SoBan);
    const dau = dsBan[0];
    const gio = (dau.DenLuc || dau.GioRa || '').slice(11, 16);
    return {
      dsBan,
      nhan: dsBan.map((b) => b.SoBan).join('+'),
      khu: dau.TenKV,
      soGhe: dsBan.reduce((t, b) => t + b.SoGhe, 0),
      soPhut: dau.SoPhut,
      ghiChu: !dau.MaLuot ? ''
        : dau.TrangThaiLuot === 'BoVe' ? 'Khách bỏ về (quản lý đóng lượt)'
        : dau.TrangThaiLuot !== 'DaDong' ? `Chuyển bàn lúc ${gio} · ${dau.TenPhucVu}`
        : `Lượt đóng lúc ${gio} · ${dau.TenPhucVu}`,
    };
  }).sort((x, y) => (y.soPhut ?? -1) - (x.soPhut ?? -1));

  // CSDL không lưu ai dọn bàn nào, nên "đã dọn trong ca" lấy từ phiên đăng nhập của chính người dọn
  const homNay = db.prepare("SELECT date('now','localtime') AS d").get().d;
  const daDon = (session.daDon || []).filter((x) => x.ngay === homNay);
  const soBanCho = dsThe.reduce((t, th) => t + th.dsBan.length, 0);
  return { dsThe, soBanCho, daDon, soDaDon: daDon.length };
}

router.get('/', (req, res) => {
  res.render('don-ban/index', { tieuDe: 'Dọn bàn', ...duLieuTrang(req.session) });
});

router.get('/danh-sach', (req, res) => {
  res.render('don-ban/_danh-sach', duLieuTrang(req.session));
});

// Xác nhận dọn xong một hoặc nhiều bàn: chỉ đổi bàn còn đang ChoDon (người khác bấm trước thì không đổi)
const doiTrong = db.prepare("UPDATE Ban SET TrangThai = 'Trong' WHERE MaBan = ? AND TrangThai = 'ChoDon'");
const layThongTinBan = db.prepare(`
  SELECT b.SoBan, k.TenKV,
         (SELECT l.MaNV FROM LuotPhucVu_Ban lb JOIN LuotPhucVu l ON l.MaLuot = lb.MaLuot
           WHERE lb.MaBan = b.MaBan ORDER BY COALESCE(lb.DenLuc, lb.TuLuc) DESC, lb.rowid DESC LIMIT 1) AS MaNVPhuTrach
  FROM Ban b JOIN KhuVuc k ON k.MaKV = b.MaKV WHERE b.MaBan = ?`);
const gioHienTai = db.prepare("SELECT date('now','localtime') AS ngay, strftime('%H:%M','now','localtime') AS gio");

const giaoDichDon = db.transaction((dsMaBan) => {
  const daDon = [];
  for (const maBan of dsMaBan) {
    const thongTin = layThongTinBan.get(maBan);
    if (thongTin && doiTrong.run(maBan).changes) daDon.push({ maBan, ...thongTin });
  }
  return daDon;
});

router.post('/xong', (req, res) => {
  const ds = [].concat(req.body?.ban || []);
  if (!ds.length || !ds.every((x) => /^\d+$/.test(x))) {
    return res.status(400).json({ loai: 'danger', thongBao: 'Yêu cầu không hợp lệ' });
  }
  const daDon = giaoDichDon.immediate([...new Set(ds.map(Number))]);
  if (!daDon.length) {
    return res.status(409).json({ loai: 'warning', thongBao: 'Dữ liệu đã thay đổi, vui lòng tải lại' });
  }

  const { ngay, gio } = gioHienTai.get();
  req.session.daDon = [
    ...daDon.map((d) => ({ soBan: d.SoBan, khu: d.TenKV, gio, ngay })),
    ...(req.session.daDon || []),
  ].slice(0, 100);

  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công: sơ đồ bàn của phục vụ và quản lý tự cập nhật
  const phong = ['quan-ly', 'don-ban', ...new Set(daDon.filter((d) => d.MaNVPhuTrach).map((d) => 'phuc-vu:' + d.MaNVPhuTrach))];
  req.app.get('io').to(phong).emit('table:status', { dsBan: daDon.map((d) => d.maBan) });

  const soBan = daDon.map((d) => d.SoBan).join(' + ');
  const thieu = ds.length - daDon.length;
  res.json({
    loai: 'success',
    thongBao: `Bàn ${soBan} đã về Trống.` + (thieu ? ` ${thieu} bàn đã được dọn trước đó.` : ''),
  });
});

module.exports = router;
