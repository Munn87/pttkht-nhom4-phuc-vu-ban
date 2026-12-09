// Nhận ca, sơ đồ bàn và dashboard ưu tiên bàn (B3, B4, B18, UC04, UC06). Gắn ở /phuc-vu.
// Chỉ đọc dữ liệu. requireRole đặt ở từng route để không chặn các route /phuc-vu/... của module khác.
const router = require('express').Router();
const db = require('../db');
const { requireRole } = require('../middleware/auth');
const { layCaHienTai, layPhanCong } = require('../middleware/khu-vuc');

const duocXem = requireRole('PhucVu', 'QuanLy');

// Trang chi tiết bàn do module order làm: đổi đường dẫn thì chỉ sửa ở đây
const duongDanBan = (maBan) => '/phuc-vu/ban/' + maBan;
// Bàn Trống thì chạm vào để mở bàn (module mo-ban)
const duongDanMoBan = (maBan) => '/phuc-vu/mo-ban?ban=' + maBan;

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
      lienKet: !trongKhu ? null : b.TrangThai === 'Trong' ? duongDanMoBan(b.MaBan) : duongDanBan(b.MaBan),
    });
  }

  const dsKhu = [...khu.values()];
  return { dsKhu, kvChon: phanCong?.MaKV ?? dsKhu[0]?.MaKV };
}

// B18: mỗi lượt đang phụ trách một dòng, xếp theo luật cố định:
// 1 có món sẵn sàng > 2 có yêu cầu/sự cố chưa xong > 3 món chờ quá 15 phút > 4 còn lại.
// Cùng mức thì việc chờ lâu hơn đứng trên. Tham số: MaNV hai lần, NULL = tất cả (quản lý).
const layUuTien = db.prepare(`
  WITH luot AS (
    SELECT MaLuot, TrangThai, GioVao FROM LuotPhucVu
    WHERE TrangThai IN ('DangPhucVu','ChoThanhToan') AND (? IS NULL OR MaNV = ?)
  ),
  mon AS (
    SELECT p.MaLuot,
           count(*) FILTER (WHERE c.TrangThai = 'SanSang') AS SoSanSang,
           min(CASE WHEN c.TrangThai = 'SanSang' THEN coalesce(
                 (SELECT max(h.ThoiDiem) FROM LichSuTrangThaiMon h
                   WHERE h.MaOrder = c.MaOrder AND h.STT = c.STT AND h.TrangThaiMoi = 'SanSang'),
                 p.ThoiGian) END) AS SanSangTu,
           count(*) FILTER (WHERE c.TrangThai IN ('DaDat','DangChuanBi')
                 AND p.ThoiGian < datetime('now','localtime','-15 minutes')) AS SoChoLau,
           min(CASE WHEN c.TrangThai IN ('DaDat','DangChuanBi') THEN p.ThoiGian END) AS ChoTu
    FROM luot l
    JOIN PhieuOrder p ON p.MaLuot = l.MaLuot
    JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder
    GROUP BY p.MaLuot
  ),
  suCo AS (
    SELECT y.MaLuot, count(*) AS SoSuCo, min(y.TGTao) AS SuCoTu
    FROM luot l
    JOIN YeuCauSuCo y ON y.MaLuot = l.MaLuot
    WHERE y.TrangThai IN ('Moi','DangXuLy')
    GROUP BY y.MaLuot
  ),
  xep AS (
    SELECT l.MaLuot, l.TrangThai, l.GioVao,
           coalesce(m.SoSanSang, 0) AS SoSanSang,
           coalesce(s.SoSuCo, 0) AS SoSuCo,
           coalesce(m.SoChoLau, 0) AS SoChoLau,
           CASE WHEN m.SoSanSang > 0 THEN 1
                WHEN s.SoSuCo > 0 THEN 2
                WHEN m.SoChoLau > 0 THEN 3
                ELSE 4 END AS Muc,
           m.SanSangTu, s.SuCoTu, m.ChoTu
    FROM luot l
    LEFT JOIN mon m ON m.MaLuot = l.MaLuot
    LEFT JOIN suCo s ON s.MaLuot = l.MaLuot
  )
  SELECT MaLuot, TrangThai, Muc, SoSanSang, SoSuCo, SoChoLau,
         CAST((julianday('now','localtime') - julianday(
           CASE Muc WHEN 1 THEN SanSangTu WHEN 2 THEN SuCoTu WHEN 3 THEN ChoTu ELSE GioVao END
         )) * 1440 AS INTEGER) AS SoPhut
  FROM xep
  ORDER BY Muc, SoPhut DESC, MaLuot`);

// Lấy bàn riêng để lượt gộp nhiều bàn không làm số món bị đếm lặp
const layBanCuaLuot = db.prepare(`
  SELECT lb.MaLuot, b.MaBan, b.SoBan, b.MaKV
  FROM LuotPhucVu_Ban lb
  JOIN LuotPhucVu l ON l.MaLuot = lb.MaLuot
  JOIN Ban b ON b.MaBan = lb.MaBan
  WHERE lb.DenLuc IS NULL AND l.TrangThai IN ('DangPhucVu','ChoThanhToan') AND (? IS NULL OR l.MaNV = ?)
  ORDER BY b.SoBan`);

function duLieuUuTien(nguoiDung, phanCong) {
  const laQuanLy = nguoiDung.VaiTro === 'QuanLy';
  const maNV = laQuanLy ? null : nguoiDung.MaNV;
  const dsBan = layBanCuaLuot.all(maNV, maNV);
  const dsUuTien = layUuTien.all(maNV, maNV).map((l) => {
    const ban = dsBan.filter((b) => b.MaLuot === l.MaLuot);
    // R6 như ở sơ đồ bàn: chỉ gắn liên kết tới bàn thuộc khu được phân công
    const banMoDuoc = ban.find((b) => laQuanLy || phanCong?.MaKV === b.MaKV);
    return {
      ...l,
      cacBan: ban.map((b) => b.SoBan).join(' + '),
      lienKet: banMoDuoc ? duongDanBan(banMoDuoc.MaBan) : null,
    };
  });
  return { dsUuTien, laQuanLy };
}

const phanCongCua = (nguoiDung) => (nguoiDung.VaiTro === 'PhucVu' ? layPhanCong(nguoiDung.MaNV) : null);

router.get('/', duocXem, (req, res) => {
  const nguoiDung = req.session.nguoiDung;
  const ca = layCaHienTai();
  const phanCong = phanCongCua(nguoiDung);
  res.render('nhan-ca/index', {
    tieuDe: 'Sơ đồ bàn',
    phuDe: [ca?.TenCa, phanCong ? 'Khu ' + phanCong.TenKV : nguoiDung.VaiTro === 'QuanLy' ? 'Tất cả khu' : null].filter(Boolean).join(' · ') || undefined,
    ca: ca && { ...ca, ...layGioCa.get(ca.MaCa) },
    phanCong,
    ghiChu: layGhiChuBanGiao.all(nguoiDung.MaNV),
    ...duLieuSoDo(nguoiDung, phanCong),
    ...duLieuUuTien(nguoiDung, phanCong),
  });
});

// Chỉ trả vùng sơ đồ để trình duyệt tải lại
router.get('/so-do-ban', duocXem, (req, res) => {
  const nguoiDung = req.session.nguoiDung;
  res.render('nhan-ca/_so-do-ban', duLieuSoDo(nguoiDung, phanCongCua(nguoiDung)));
});

// Chỉ trả vùng dashboard ưu tiên để trình duyệt tải lại
router.get('/uu-tien', duocXem, (req, res) => {
  const nguoiDung = req.session.nguoiDung;
  res.render('nhan-ca/_uu-tien', duLieuUuTien(nguoiDung, phanCongCua(nguoiDung)));
});

module.exports = router;
