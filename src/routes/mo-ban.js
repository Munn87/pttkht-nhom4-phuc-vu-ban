// Mở bàn: nhập số khách, chọn một hoặc nhiều bàn trống (ghép bàn) rồi tạo lượt phục vụ (B5, UC07). Gắn ở /phuc-vu/mo-ban.
const router = require('express').Router();
const db = require('../db');
const { requireRole } = require('../middleware/auth');
const { layPhanCong } = require('../middleware/khu-vuc');

router.use(requireRole('PhucVu', 'QuanLy'));

const layBanTrong = db.prepare(`
  SELECT b.MaBan, b.SoBan, b.SoGhe, b.MaKV, k.TenKV
  FROM Ban b JOIN KhuVuc k ON k.MaKV = b.MaKV
  WHERE b.TrangThai = 'Trong' AND (? IS NULL OR b.MaKV = ?)
  ORDER BY b.MaKV, b.SoBan`);

const layBan = db.prepare('SELECT MaBan, SoBan, SoGhe, MaKV, TrangThai FROM Ban WHERE MaBan = ?');
const themLuot = db.prepare('INSERT INTO LuotPhucVu (MaNV, SoKhach) VALUES (?, ?)');
// Chỉ đổi khi bàn vẫn Trống (người khác mở trước thì không đổi)
const doiCoKhach = db.prepare("UPDATE Ban SET TrangThai = 'CoKhach' WHERE MaBan = ? AND TrangThai = 'Trong'");
const ganBan = db.prepare('INSERT INTO LuotPhucVu_Ban (MaLuot, MaBan) VALUES (?, ?)');

// Kiểm tra hết rồi mới ghi, nên không cần hoàn tác giữa chừng. immediate: khóa ghi ngay từ đầu để
// không ai chen vào giữa lúc kiểm tra và lúc ghi (T24).
const giaoDichMoBan = db.transaction((nguoiDung, phanCong, dsMaBan, soKhach) => {
  const dsBan = dsMaBan.map((m) => layBan.get(m));
  if (dsBan.some((b) => !b)) return { loi: 'khongThay' };
  // R6: phục vụ chỉ mở bàn thuộc khu được phân công; quản lý mở được tất cả
  if (nguoiDung.VaiTro === 'PhucVu' && !dsBan.every((b) => phanCong && b.MaKV === phanCong.MaKV)) return { loi: 'quyen' };
  // R1: chỉ mở bàn Trống
  if (dsBan.some((b) => b.TrangThai !== 'Trong')) return { loi: 'doi' };
  const tongGhe = dsBan.reduce((t, b) => t + b.SoGhe, 0);
  if (tongGhe < soKhach) return { loi: 'ghe', tongGhe };

  const maLuot = themLuot.run(nguoiDung.MaNV, soKhach).lastInsertRowid;
  for (const b of dsBan) {
    doiCoKhach.run(b.MaBan);
    ganBan.run(maLuot, b.MaBan);
  }
  return { maLuot, soBan: dsBan.map((b) => b.SoBan).join(' + ') };
});

router.get('/', (req, res) => {
  const nguoiDung = req.session.nguoiDung;
  const laQuanLy = nguoiDung.VaiTro === 'QuanLy';
  const phanCong = laQuanLy ? null : layPhanCong(nguoiDung.MaNV);
  const duLieu = { tieuDe: 'Mở bàn', quayLai: '/phuc-vu', phanCong, laQuanLy, dsBan: [], dsKhu: [], chon: [], soKhach: 2 };
  if (laQuanLy || phanCong) {
    const maKV = laQuanLy ? null : phanCong.MaKV;
    duLieu.dsBan = layBanTrong.all(maKV, maKV);
    const khu = new Map();
    for (const b of duLieu.dsBan) {
      if (!khu.has(b.MaKV)) khu.set(b.MaKV, { TenKV: b.TenKV, ban: [] });
      khu.get(b.MaKV).ban.push(b);
    }
    duLieu.dsKhu = [...khu.values()];
    // Bàn vừa chạm trên sơ đồ được chọn sẵn; số khách gợi ý tối đa 2 theo số ghế
    const chon = duLieu.dsBan.find((b) => String(b.MaBan) === req.query.ban);
    if (chon) {
      duLieu.chon = [chon.MaBan];
      duLieu.soKhach = Math.min(chon.SoGhe, 2);
    }
  }
  res.render('mo-ban/index', duLieu);
});

// Chỉ nhận chuỗi toàn chữ số
const soNguyen = (chuoi) => (/^\d+$/.test(chuoi) && Number.isSafeInteger(Number(chuoi)) ? Number(chuoi) : null);

router.post('/', (req, res) => {
  const nguoiDung = req.session.nguoiDung;
  const baoLoi = (noiDung) => {
    req.session.thongBao = { loai: 'danger', noiDung };
    res.redirect(303, '/phuc-vu/mo-ban');
  };

  const soKhach = soNguyen(String(req.body?.soKhach || '').trim());
  if (!soKhach || soKhach > 99) return baoLoi('Số khách phải là số nguyên dương');
  const dsMaBan = [...new Set([].concat(req.body?.ban || []).map((m) => soNguyen(String(m))))];
  if (!dsMaBan.length || dsMaBan.includes(null)) return baoLoi('Chưa chọn bàn');

  const phanCong = nguoiDung.VaiTro === 'PhucVu' ? layPhanCong(nguoiDung.MaNV) : null;
  const kq = giaoDichMoBan.immediate(nguoiDung, phanCong, dsMaBan, soKhach);

  if (kq.loi === 'quyen') {
    return res.status(403).render('loi', { tieuDe: 'Không có quyền', thongBao: 'Bàn này không thuộc khu bạn được phân công' });
  }
  if (kq.loi === 'khongThay') return baoLoi('Không tìm thấy bàn');
  if (kq.loi === 'doi') return baoLoi('Bàn vừa được người khác mở, vui lòng chọn lại');
  if (kq.loi === 'ghe') return baoLoi(`Tổng số ghế (${kq.tongGhe}) nhỏ hơn số khách (${soKhach}), chọn thêm bàn`);

  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công: sơ đồ bàn của quản lý và phục vụ tự cập nhật
  req.app.get('io').to(['quan-ly', 'phuc-vu:' + nguoiDung.MaNV]).emit('table:status', { maLuot: kq.maLuot, dsBan: dsMaBan });
  req.session.thongBao = { loai: 'success', noiDung: `Đã mở bàn ${kq.soBan} cho ${soKhach} khách.` };
  // Mở bàn xong vào luôn màn gọi món của lượt vừa tạo
  res.redirect(303, '/phuc-vu/luot/' + kq.maLuot + '/goi-mon');
});

module.exports = router;
