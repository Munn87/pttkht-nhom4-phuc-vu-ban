// Nhận ca và sơ đồ bàn (B3, B4, UC04, UC06). Gắn ở /phuc-vu.
// Chỉ đọc dữ liệu. requireRole đặt ở từng route để không chặn các route /phuc-vu/... của module khác.
const router = require('express').Router();
const db = require('../db');
const { requireRole } = require('../middleware/auth');
const { layCaHienTai, layPhanCong } = require('../middleware/khu-vuc');

const duocXem = requireRole('PhucVu', 'QuanLy');

// Trang chi tiết bàn do module order làm: đổi đường dẫn thì chỉ sửa ở đây
const duongDanBan = (maBan) => '/phuc-vu/ban/' + maBan;

// Mỗi bàn một dòng, kèm lượt đang mở nếu có (DenLuc rỗng)
const layBan = db.prepare(`
  SELECT b.MaBan, b.SoBan, b.SoGhe, b.TrangThai, b.MaKV, k.TenKV,
         l.MaLuot, l.SoKhach, nv.HoTen AS TenPhucVu,
         CAST((julianday('now','localtime') - julianday(l.GioVao)) * 1440 AS INTEGER) AS SoPhutNgoi
  FROM Ban b
  JOIN KhuVuc k ON k.MaKV = b.MaKV
  LEFT JOIN LuotPhucVu_Ban lb ON lb.MaBan = b.MaBan AND lb.DenLuc IS NULL
  LEFT JOIN LuotPhucVu l ON l.MaLuot = lb.MaLuot
  LEFT JOIN NhanVien nv ON nv.MaNV = l.MaNV
  ORDER BY b.MaKV, b.SoBan`);

const layGioCa = db.prepare('SELECT GioBatDau, GioKetThuc FROM CaLamViec WHERE MaCa = ?');

const layGhiChuBanGiao = db.prepare(`
  SELECT strftime('%H:%M', bg.ThoiGian) AS Gio, bg.GhiChu, nv.HoTen AS TenNguoiGiao
  FROM BanGiaoCa bg
  JOIN NhanVien nv ON nv.MaNV = bg.MaNVGiao
  WHERE bg.MaNVNhan = ? AND bg.NgayLam = date('now','localtime')
  ORDER BY bg.ThoiGian DESC`);

function duLieuSoDo(nguoiDung, phanCong) {
  const laQuanLy = nguoiDung.VaiTro === 'QuanLy';
  const dsBan = layBan.all();

  // Lượt gộp nhiều bàn thì các bàn đó hiện chung huy hiệu
  const soBanCuaLuot = new Map();
  for (const b of dsBan) {
    if (b.MaLuot) soBanCuaLuot.set(b.MaLuot, (soBanCuaLuot.get(b.MaLuot) || 0) + 1);
  }

  const khu = new Map();
  for (const b of dsBan) {
    if (!khu.has(b.MaKV)) khu.set(b.MaKV, { MaKV: b.MaKV, TenKV: b.TenKV, soTrong: 0, ban: [] });
    const k = khu.get(b.MaKV);
    if (b.TrangThai === 'Trong') k.soTrong++;
    // R6: phục vụ chỉ thao tác bàn thuộc khu được phân công; đây chỉ là hiển thị,
    // route thao tác vẫn phải kiểm tra lại bằng kiemTraBan
    const trongKhu = laQuanLy || phanCong?.MaKV === b.MaKV;
    k.ban.push({
      ...b,
      gop: soBanCuaLuot.get(b.MaLuot) > 1,
      mo: !laQuanLy && Boolean(phanCong) && !trongKhu,
      lienKet: trongKhu ? duongDanBan(b.MaBan) : null,
    });
  }

  const dsKhu = [...khu.values()];
  return { dsKhu, kvChon: phanCong?.MaKV ?? dsKhu[0]?.MaKV };
}

const phanCongCua = (nguoiDung) => (nguoiDung.VaiTro === 'PhucVu' ? layPhanCong(nguoiDung.MaNV) : null);

router.get('/', duocXem, (req, res) => {
  const nguoiDung = req.session.nguoiDung;
  const ca = layCaHienTai();
  const phanCong = phanCongCua(nguoiDung);
  res.render('nhan-ca/index', {
    tieuDe: 'Sơ đồ bàn',
    ca: ca && { ...ca, ...layGioCa.get(ca.MaCa) },
    phanCong,
    ghiChu: layGhiChuBanGiao.all(nguoiDung.MaNV),
    ...duLieuSoDo(nguoiDung, phanCong),
  });
});

// Chỉ trả vùng sơ đồ để trình duyệt tải lại
router.get('/so-do-ban', duocXem, (req, res) => {
  const nguoiDung = req.session.nguoiDung;
  res.render('nhan-ca/_so-do-ban', duLieuSoDo(nguoiDung, phanCongCua(nguoiDung)));
});

module.exports = router;
