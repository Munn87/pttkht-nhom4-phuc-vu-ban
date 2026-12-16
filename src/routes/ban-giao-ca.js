// Bàn giao ca (B17, UC05, R7). Gắn ở /phuc-vu/ban-giao-ca.
// Chỉ đổi người phụ trách lượt (LuotPhucVu.MaNV) và ghi 1 dòng BanGiaoCa; món và hóa đơn giữ nguyên.
// Người nhận không phải xác nhận (D1); danh sách lượt được giao ghi vào GhiChu (D2).
const router = require('express').Router();
const db = require('../db');
const { requireRole } = require('../middleware/auth');
const { layCaHienTai } = require('../middleware/khu-vuc');

const duongDan = '/phuc-vu/ban-giao-ca';
const CHUA_DONG = "('DangPhucVu','ChoThanhToan','DaThanhToan')";
const TEN_TRANG_THAI_LUOT = {
  DangPhucVu: 'Đang phục vụ',
  ChoThanhToan: 'Chờ thanh toán',
  DaThanhToan: 'Đã thanh toán, chờ đóng bàn',
};
const DO_DAI_GHI_CHU = 500;

router.use(requireRole('PhucVu', 'QuanLy'));

const layLuot = db.prepare(`
  SELECT l.MaLuot, l.SoKhach, strftime('%H:%M', l.GioVao) AS GioVao, l.TrangThai,
         group_concat(b.SoBan, ', ' ORDER BY b.SoBan) AS CacBan,
         group_concat(k.TenKV, '|') AS CacKhu
  FROM LuotPhucVu l
  LEFT JOIN LuotPhucVu_Ban lb ON lb.MaLuot = l.MaLuot AND lb.DenLuc IS NULL
  LEFT JOIN Ban b ON b.MaBan = lb.MaBan
  LEFT JOIN KhuVuc k ON k.MaKV = b.MaKV
  WHERE l.MaNV = ? AND l.TrangThai IN ${CHUA_DONG}
  GROUP BY l.MaLuot
  ORDER BY l.GioVao`);

const layMonDo = db.prepare(`
  SELECT p.MaLuot, m.TenMon, c.SoLuong, c.TrangThai
  FROM LuotPhucVu l
  JOIN PhieuOrder p ON p.MaLuot = l.MaLuot
  JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder
  JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE l.MaNV = ? AND l.TrangThai IN ${CHUA_DONG}
    AND c.TrangThai IN ('DaDat','DangChuanBi','SanSang','ChoHuy')
  ORDER BY p.ThoiGian, c.STT`);

const layHoaDonDo = db.prepare(`
  SELECT h.MaLuot, h.TongTien, coalesce(sum(t.SoTien), 0) AS DaTra
  FROM HoaDon h
  JOIN LuotPhucVu l ON l.MaLuot = h.MaLuot
  LEFT JOIN ThanhToan t ON t.MaHD = h.MaHD
  WHERE l.MaNV = ? AND l.TrangThai IN ${CHUA_DONG} AND h.TrangThai = 'ChuaThanhToan'
  GROUP BY h.MaHD`);

const layCaSau = db.prepare(`
  SELECT MaCa FROM CaLamViec
  WHERE GioBatDau > (SELECT GioBatDau FROM CaLamViec WHERE MaCa = ?)
  ORDER BY GioBatDau LIMIT 1`);

// Phục vụ đang làm (trừ người giao), kèm khu được phân công trong một ca
const layNguoiNhan = db.prepare(`
  SELECT nv.MaNV, nv.HoTen, k.TenKV
  FROM NhanVien nv
  LEFT JOIN PhanCong p ON p.MaNV = nv.MaNV AND p.MaCa = ? AND p.NgayLam = ?
  LEFT JOIN KhuVuc k ON k.MaKV = p.MaKV
  WHERE nv.VaiTro = 'PhucVu' AND nv.TrangThai = 'DangLam' AND nv.MaNV <> ?
  ORDER BY p.MaNV IS NULL, nv.HoTen`);

// Quản lý làm thay: phục vụ đang làm, và bất kỳ ai còn giữ lượt chưa đóng
const layNguoiGiao = db.prepare(`
  SELECT MaNV, HoTen FROM NhanVien
  WHERE (VaiTro = 'PhucVu' AND TrangThai = 'DangLam')
     OR MaNV IN (SELECT MaNV FROM LuotPhucVu WHERE TrangThai IN ${CHUA_DONG})
  ORDER BY HoTen`);

// Người nhận phải được phân công khu trong ca này hoặc ca sau của hôm nay (R6):
// không có phân công thì nhận lượt cũng không thao tác được bàn nào
const kiemNguoiNhan = db.prepare(`
  SELECT HoTen FROM NhanVien nv
  WHERE nv.MaNV = ? AND nv.VaiTro = 'PhucVu' AND nv.TrangThai = 'DangLam' AND nv.MaNV <> ?
    AND EXISTS (SELECT 1 FROM PhanCong p WHERE p.MaNV = nv.MaNV AND p.NgayLam = ? AND p.MaCa IN (?, ?))`);
const docLaiLuot = db.prepare(`SELECT MaLuot FROM LuotPhucVu WHERE MaNV = ? AND TrangThai IN ${CHUA_DONG}`);
const chuyenLuot = db.prepare(`
  UPDATE LuotPhucVu SET MaNV = ?
  WHERE MaLuot = ? AND MaNV = ? AND TrangThai IN ${CHUA_DONG}`);
const ghiBienBan = db.prepare(`
  INSERT INTO BanGiaoCa (MaNVGiao, MaNVNhan, MaCa, NgayLam, GhiChu) VALUES (?, ?, ?, ?, ?)`);

const loi = (res, maTrangThai, thongBao) =>
  res.status(maTrangThai).render('loi', { tieuDe: 'Không bàn giao được', thongBao });

// Phục vụ chỉ giao việc của chính mình; quản lý chọn người giao (A1a)
function chonNguoiGiao(nguoiDung, maGui) {
  if (nguoiDung.VaiTro !== 'QuanLy') return { maGiao: nguoiDung.MaNV, dsGiao: null };
  const dsGiao = layNguoiGiao.all();
  if (!maGui) return { maGiao: null, dsGiao };
  const nguoi = dsGiao.find((n) => String(n.MaNV) === maGui);
  return nguoi ? { maGiao: nguoi.MaNV, dsGiao } : null;
}

// Chỉ người có phân công ca này hoặc ca sau; người của ca sau đứng trước.
// Cảnh báo (không chặn) khi khu của họ không bao hết các bàn được giao (R6)
function danhSachNhan(ca, maGiao, dsLuot) {
  const caSau = layCaSau.get(ca.MaCa);
  const caNay = new Map(layNguoiNhan.all(ca.MaCa, ca.NgayLam, maGiao).map((n) => [n.MaNV, n.TenKV]));
  const khuCanCo = [...new Set(dsLuot.flatMap((l) => (l.CacKhu ? l.CacKhu.split('|') : [])))];

  return layNguoiNhan.all(caSau?.MaCa ?? null, ca.NgayLam, maGiao)
    .filter((n) => n.TenKV || caNay.get(n.MaNV))
    .map((n) => {
      const khu = n.TenKV || caNay.get(n.MaNV);
      const moTa = n.TenKV ? 'ca sau, khu ' + n.TenKV : 'ca này, khu ' + khu;
      return { ...n, moTa, khacKhu: khuCanCo.filter((k) => k !== khu) };
    });
}

router.get('/', (req, res) => {
  const maGui = typeof req.query.maNVGiao === 'string' ? req.query.maNVGiao : '';
  const chon = chonNguoiGiao(req.session.nguoiDung, maGui);
  if (!chon) return loi(res, 400, 'Người giao không hợp lệ.');

  const ca = layCaHienTai();
  if (!ca) return loi(res, 400, 'Không xác định được ca hiện tại.');

  const { maGiao, dsGiao } = chon;
  let dsLuot = [];
  let dsNhan = [];
  if (maGiao) {
    const mon = layMonDo.all(maGiao);
    const hoaDon = layHoaDonDo.all(maGiao);
    dsLuot = layLuot.all(maGiao).map((l) => ({
      ...l,
      tenTrangThai: TEN_TRANG_THAI_LUOT[l.TrangThai],
      mon: mon.filter((m) => m.MaLuot === l.MaLuot),
      hoaDon: hoaDon.find((h) => h.MaLuot === l.MaLuot),
    }));
    dsNhan = danhSachNhan(ca, maGiao, dsLuot);
  }

  res.render('ban-giao-ca/index', {
    tieuDe: 'Bàn giao ca', duongDan, dsGiao, maGiao, dsLuot, dsNhan, doDaiGhiChu: DO_DAI_GHI_CHU,
  });
});

// Lỗi nghiệp vụ tự ném để hủy transaction; lỗi khác để Express xử lý
class KhongBanGiaoDuoc extends Error {}
const DA_THAY_DOI = 'Dữ liệu đã thay đổi, vui lòng tải lại';

const banGiao = db.transaction(({ maGiao, maNhan, maLuotDaXem, ghiChu, ca }) => {
  const caSau = layCaSau.get(ca.MaCa)?.MaCa ?? null;
  const nguoiNhan = kiemNguoiNhan.get(maNhan, maGiao, ca.NgayLam, ca.MaCa, caSau);
  if (!nguoiNhan) throw new KhongBanGiaoDuoc('Người nhận không hợp lệ hoặc chưa được phân công ca này / ca sau.');

  // E5a: danh sách lượt phải đúng như lúc người dùng đã xem
  const dsLuot = layLuot.all(maGiao);
  const hienCo = docLaiLuot.all(maGiao).map((l) => String(l.MaLuot)).sort();
  if (hienCo.join() !== [...maLuotDaXem].sort().join()) throw new KhongBanGiaoDuoc(DA_THAY_DOI);

  for (const l of dsLuot) {
    if (chuyenLuot.run(maNhan, l.MaLuot, maGiao).changes !== 1) throw new KhongBanGiaoDuoc(DA_THAY_DOI);
  }

  const danhSach = dsLuot.length
    ? 'Bàn giao: ' + dsLuot.map((l) => `Lượt ${l.MaLuot} (bàn ${l.CacBan ?? '?'})`).join(', ')
    : 'Không có lượt dở';
  ghiBienBan.run(maGiao, maNhan, ca.MaCa, ca.NgayLam, [ghiChu, danhSach].filter(Boolean).join('\n'));
  return { soLuot: dsLuot.length, tenNhan: nguoiNhan.HoTen };
});

router.post('/', (req, res) => {
  const body = req.body || {};
  const nguoiDung = req.session.nguoiDung;
  const chon = chonNguoiGiao(nguoiDung, body.maNVGiao);
  if (!chon?.maGiao) return loi(res, 400, 'Người giao không hợp lệ.');
  const ca = layCaHienTai();
  if (!ca) return loi(res, 400, 'Không xác định được ca hiện tại.');

  const { maGiao } = chon;
  const quayLai = nguoiDung.VaiTro === 'QuanLy' ? `${duongDan}?maNVGiao=${maGiao}` : duongDan;
  const ghiChu = String(body.ghiChu ?? '').replace(/\r\n/g, '\n').trim();
  if (ghiChu.length > DO_DAI_GHI_CHU) return loi(res, 400, `Ghi chú tối đa ${DO_DAI_GHI_CHU} ký tự.`);

  const maNhan = Number(body.maNVNhan);
  let ketQua;
  try {
    ketQua = banGiao.immediate({
      maGiao,
      maNhan: Number.isInteger(maNhan) ? maNhan : 0,
      maLuotDaXem: [].concat(body.maLuot ?? []).map(String),
      ghiChu,
      ca,
    });
  } catch (e) {
    if (!(e instanceof KhongBanGiaoDuoc)) throw e;
    req.session.thongBao = { loai: 'danger', noiDung: e.message };
    return res.redirect(303, quayLai);
  }

  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công
  req.app.get('io')
    .to(`phuc-vu:${maNhan}`).to(`phuc-vu:${maGiao}`).to('quan-ly')
    .emit('table:status', {});
  req.session.thongBao = {
    loai: 'success',
    noiDung: `Đã bàn giao ${ketQua.soLuot} lượt cho ${ketQua.tenNhan}`,
  };
  res.redirect(303, '/phuc-vu');
});

module.exports = router;
