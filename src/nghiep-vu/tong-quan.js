// Tổng quan quán cho quản lý (/quan-ly): chỉ đọc dữ liệu.
//
//   const { layTongQuan, demSuCoMoi } = require('../nghiep-vu/tong-quan');
//   demSuCoMoi() cũng dùng cho số đỏ trên mục Sự cố của menu (middleware/giao-dien.js).
const db = require('../db');
const { layCaHienTai } = require('../middleware/khu-vuc');

// Sự cố chưa ai nhận, cùng phạm vi với trang /quan-ly/su-co (không tính yêu cầu chăm sóc)
const cauSuCoMoi = db.prepare(`
  SELECT COUNT(*) AS So
  FROM YeuCauSuCo y JOIN LuotPhucVu l ON l.MaLuot = y.MaLuot
  WHERE y.TrangThai = 'Moi' AND y.Loai <> 'ChamSoc'
    AND (l.TrangThai NOT IN ('DaDong', 'BoVe') OR date(y.TGTao) = date('now', 'localtime'))`);

// Tiền thực thu trong ngày, kể cả khoản trả một phần
const daThuHomNay = db.prepare(`
  SELECT COALESCE(SUM(SoTien), 0) AS Tong FROM ThanhToan WHERE date(ThoiGian) = date('now', 'localtime')`);

const layBan = db.prepare(`
  SELECT b.MaBan, b.SoBan, b.TrangThai, b.MaKV, k.TenKV
  FROM Ban b JOIN KhuVuc k ON k.MaKV = b.MaKV
  ORDER BY b.MaKV, b.SoBan`);

const layPhucVuTrongCa = db.prepare(`
  SELECT p.MaKV, nv.HoTen
  FROM PhanCong p JOIN NhanVien nv ON nv.MaNV = p.MaNV
  WHERE p.MaCa = ? AND p.NgayLam = ?
    AND nv.VaiTro = 'PhucVu' AND nv.TrangThai = 'DangLam'
  ORDER BY nv.HoTen`);

// Lượt chưa đóng (gồm cả đã thanh toán vì bàn còn bị giữ); tạm tính bỏ món không tính tiền (R3)
const layLuotDangMo = db.prepare(`
  SELECT l.MaLuot, l.SoKhach, strftime('%H:%M', l.GioVao) AS GioVao, l.TrangThai, nv.HoTen AS TenPhucVu,
         (SELECT group_concat(b.SoBan, '+') FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = l.MaLuot AND lb.DenLuc IS NULL) AS CacBan,
         (SELECT COALESCE(SUM(c.SoLuong * c.DonGiaBan), 0)
            FROM PhieuOrder p JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder
           WHERE p.MaLuot = l.MaLuot
             AND c.TrangThai NOT IN ('DaHuy', 'KhongPhucVu', 'TraLai', 'ChoHuy')) AS TamTinh
  FROM LuotPhucVu l JOIN NhanVien nv ON nv.MaNV = l.MaNV
  WHERE l.TrangThai IN ('DangPhucVu', 'ChoThanhToan', 'DaThanhToan')
  ORDER BY l.GioVao`);

// Sự cố chưa ai nhận mới nhất (để hiện thông báo nổi cho quản lý khi có sự cố mới)
const cauSuCoMoiNhat = db.prepare(`
  SELECT y.Loai, y.NoiDung,
         (SELECT group_concat(b.SoBan, '+' ORDER BY b.SoBan) FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = l.MaLuot
             AND (lb.DenLuc IS NULL
               OR (NOT EXISTS (SELECT 1 FROM LuotPhucVu_Ban x WHERE x.MaLuot = l.MaLuot AND x.DenLuc IS NULL)
                   AND lb.DenLuc = (SELECT MAX(x.DenLuc) FROM LuotPhucVu_Ban x WHERE x.MaLuot = l.MaLuot)))) AS CacBan
  FROM YeuCauSuCo y JOIN LuotPhucVu l ON l.MaLuot = y.MaLuot
  WHERE y.TrangThai = 'Moi' AND y.Loai <> 'ChamSoc'
    AND (l.TrangThai NOT IN ('DaDong', 'BoVe') OR date(y.TGTao) = date('now', 'localtime'))
  ORDER BY y.MaYC DESC LIMIT 1`);

const demSuCoMoi = () => cauSuCoMoi.get().So;
const suCoMoiNhat = () => cauSuCoMoiNhat.get() || null;

function layTongQuan() {
  const dsBan = layBan.all();
  const ca = layCaHienTai();
  const phucVu = ca ? layPhucVuTrongCa.all(ca.MaCa, ca.NgayLam) : [];

  const khu = new Map();
  for (const b of dsBan) {
    if (!khu.has(b.MaKV)) {
      const ten = phucVu.filter((p) => p.MaKV === b.MaKV).map((p) => p.HoTen).join(', ');
      khu.set(b.MaKV, { TenKV: b.TenKV, phucVu: ten, ban: [] });
    }
    khu.get(b.MaKV).ban.push(b);
  }

  const dem = (trangThai) => dsBan.filter((b) => b.TrangThai === trangThai).length;
  return {
    tenCa: ca ? ca.TenCa.toLowerCase() : null,
    tongBan: dsBan.length,
    coKhach: dem('CoKhach'),
    choThanhToan: dem('ChoThanhToan'),
    choDon: dem('ChoDon'),
    suCoMoi: demSuCoMoi(),
    daThu: daThuHomNay.get().Tong,
    dsKhu: [...khu.values()],
    dsLuot: layLuotDangMo.all(),
  };
}

module.exports = { layTongQuan, demSuCoMoi, suCoMoiNhat };
