// TV2 đặt kiểm tra khu sau requireRole, trước khi ghi dữ liệu:
// router.post('/luot/:maLuot/goi-mon', requireRole('PhucVu','QuanLy'), kiemTraLuot(), xuLy);
// Với bàn dùng kiemTraBan(), truyền tên tham số nếu khác maBan.
const db = require('../db');

function layCaHienTai() {
  // Demo ngoài giờ: dùng ca đầu trước giờ mở và ca cuối sau giờ đóng, vẫn tính hôm nay.
  return db.prepare(`
    WITH gio AS (SELECT strftime('%H:%M','now','localtime') AS h)
    SELECT MaCa, TenCa, date('now','localtime') AS NgayLam
    FROM CaLamViec, gio
    WHERE (GioBatDau <= h AND h < GioKetThuc)
       OR (h < GioBatDau AND GioBatDau = (SELECT min(GioBatDau) FROM CaLamViec))
       OR (h >= GioKetThuc AND GioKetThuc = (SELECT max(GioKetThuc) FROM CaLamViec))
    LIMIT 1`).get() || null;
}

function layPhanCong(maNV) {
  const ca = layCaHienTai();
  if (!ca) return null;
  return db.prepare(`SELECT p.*, k.TenKV FROM PhanCong p JOIN KhuVuc k USING(MaKV)
    WHERE MaNV=? AND MaCa=? AND NgayLam=?`).get(maNV, ca.MaCa, ca.NgayLam) || null;
}

function dungKhu(user, danhSachBan) {
  if (user?.VaiTro === 'QuanLy') return true;
  if (user?.VaiTro !== 'PhucVu') return false;
  const pc = layPhanCong(user.MaNV);
  if (!pc) return false;
  const ban = danhSachBan();
  return ban.length > 0 && ban.every(b => b.MaKV === pc.MaKV);
}

function coQuyenVoiBan(user, maBan) {
  return dungKhu(user, () => db.prepare('SELECT MaKV FROM Ban WHERE MaBan=?').all(maBan));
}

function coQuyenVoiLuot(user, maLuot) {
  return dungKhu(user, () => db.prepare(`SELECT MaKV FROM LuotPhucVu_Ban
    JOIN Ban USING(MaBan) WHERE MaLuot=? AND DenLuc IS NULL`).all(maLuot));
}

function kiemTra(kiemQuyen, ten) {
  return (req, res, next) => {
    if (kiemQuyen(req.session.nguoiDung, req.params[ten])) return next();
    res.status(403).render('loi', {
      tieuDe: 'Không có quyền', thongBao: 'Bàn này không thuộc khu bạn được phân công',
    });
  };
}

module.exports = {
  layCaHienTai, layPhanCong, coQuyenVoiBan, coQuyenVoiLuot,
  kiemTraBan: (ten = 'maBan') => kiemTra(coQuyenVoiBan, ten),
  kiemTraLuot: (ten = 'maLuot') => kiemTra(coQuyenVoiLuot, ten),
};
