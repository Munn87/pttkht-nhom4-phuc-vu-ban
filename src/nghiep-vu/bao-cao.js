// Báo cáo thống kê (B19, N8, N11, N14, UC21): chỉ đọc dữ liệu.
//
//   const { layKy, layBaoCao, taoCsv } = require('../nghiep-vu/bao-cao');
//   const ky = layKy('tuan', '2026-12-10');   // null nếu loại kỳ hoặc ngày không hợp lệ
//   const baoCao = layBaoCao(ky);
const db = require('../db');
const { tenTrangThaiMon } = require('../middleware/giao-dien');

const TEN_KY = { ngay: 'Ngày', tuan: 'Tuần', thang: 'Tháng', quy: 'Quý', nam: 'Năm' };
const SO_LA_MA = ['I', 'II', 'III', 'IV'];

// ---------- Khoảng thời gian [tu, den) ----------
const layHomNay = db.prepare(`SELECT date('now', 'localtime') AS d`);
const chuanNgay = db.prepare('SELECT date(?) AS d');
// Ngày đầu kỳ chứa ngày mốc; tuần tính từ thứ Hai
const DAU_KY = {
  ngay: db.prepare('SELECT date(?) AS d'),
  tuan: db.prepare(`SELECT date(?, 'weekday 0', '-6 days') AS d`),
  thang: db.prepare(`SELECT date(?, 'start of month') AS d`),
  quy: db.prepare(`
    SELECT date(?, 'start of month', '-' || ((CAST(strftime('%m', ?) AS INTEGER) - 1) % 3) || ' months') AS d`),
  nam: db.prepare(`SELECT date(?, 'start of year') AS d`),
};
const DO_DAI = { ngay: '+1 day', tuan: '+7 days', thang: '+1 month', quy: '+3 months', nam: '+1 year' };
const congNgay = db.prepare('SELECT date(?, ?) AS d');

const ngayThang = (d) => d.slice(8) + '/' + d.slice(5, 7);
const ngayDayDu = (d) => ngayThang(d) + '/' + d.slice(0, 4);

function nhanKy(loai, tu, cuoi, homNay) {
  if (loai === 'ngay') return (tu === homNay ? 'Hôm nay ' : 'Ngày ') + ngayDayDu(tu);
  if (loai === 'tuan') return `Tuần ${ngayThang(tu)} – ${ngayDayDu(cuoi)} (từ thứ Hai)`;
  if (loai === 'thang') return `Tháng ${tu.slice(5, 7)}/${tu.slice(0, 4)}`;
  if (loai === 'quy') return `Quý ${SO_LA_MA[Math.floor((Number(tu.slice(5, 7)) - 1) / 3)]}/${tu.slice(0, 4)}`;
  return `Năm ${tu.slice(0, 4)}`;
}

function layKy(loai, ngayMoc) {
  if (!Object.hasOwn(TEN_KY, loai)) return null;
  const homNay = layHomNay.get().d;
  const moc = ngayMoc === undefined ? homNay : ngayMoc;
  if (typeof moc !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(moc) || chuanNgay.get(moc).d !== moc) return null;
  const tu = DAU_KY[loai].get(...(loai === 'quy' ? [moc, moc] : [moc])).d;
  const den = tu && congNgay.get(tu, DO_DAI[loai]).d;
  const truoc = tu && congNgay.get(tu, '-1 day').d;
  if (!den || !truoc) return null;
  return {
    loai, tu, den, truoc,
    // Không cho xem kỳ chưa tới
    sau: den <= homNay ? den : null,
    homNay,
    nhan: nhanKy(loai, tu, congNgay.get(den, '-1 day').d, homNay),
  };
}

// ---------- Số liệu ----------
// Hóa đơn trong kỳ: đã thanh toán, tính theo lúc thu đủ tiền (khoản thu cuối cùng)
const HD_TRONG_KY = `WITH hd AS (
  SELECT h.MaHD, h.MaLuot, h.TongTien
  FROM HoaDon h JOIN ThanhToan t ON t.MaHD = h.MaHD
  WHERE h.TrangThai = 'DaThanhToan'
  GROUP BY h.MaHD
  HAVING MAX(t.ThoiGian) >= ? AND MAX(t.ThoiGian) < ?)`;

const tongDoanhThu = db.prepare(`${HD_TRONG_KY}
  SELECT COUNT(*) AS SoHD, COALESCE(SUM(TongTien), 0) AS DoanhThu FROM hd`);
const theoPhuongThuc = db.prepare(`${HD_TRONG_KY}
  SELECT t.PhuongThuc, SUM(t.SoTien) AS Tong
  FROM ThanhToan t JOIN hd ON hd.MaHD = t.MaHD
  GROUP BY t.PhuongThuc`);

// Top 5 theo số lượng, chỉ món có tính tiền (R3); cột tiền là trước giảm giá
const topMon = db.prepare(`${HD_TRONG_KY}
  SELECT m.TenMon, SUM(c.SoLuong) AS SoLuong, SUM(c.SoLuong * c.DonGiaBan) AS Tien
  FROM hd
  JOIN PhieuOrder p ON p.MaLuot = hd.MaLuot
  JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder
  JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE c.TrangThai NOT IN ('DaHuy', 'KhongPhucVu', 'TraLai', 'ChoHuy')
  GROUP BY m.MaMon
  ORDER BY SoLuong DESC, Tien DESC, m.TenMon
  LIMIT 5`);

// Bia đã phục vụ theo giờ phục vụ: bia hơi tách từng loại, bia chai và lon gộp một dòng
const sanLuongBia = db.prepare(`
  SELECT CASE WHEN d.TenDM = 'Bia hơi' THEN m.TenMon ELSE d.TenDM END AS Ten, SUM(c.SoLuong) AS SoLuong
  FROM LichSuTrangThaiMon h
  JOIN ChiTietOrder c ON c.MaOrder = h.MaOrder AND c.STT = h.STT
  JOIN MonAn m ON m.MaMon = c.MaMon
  JOIN DanhMuc d ON d.MaDM = m.MaDM
  WHERE h.TrangThaiMoi = 'DaPhucVu' AND c.TrangThai = 'DaPhucVu'
    AND d.TenDM LIKE 'Bia%' AND h.ThoiDiem >= ? AND h.ThoiDiem < ?
  GROUP BY Ten
  ORDER BY MIN(d.ThuTu), MIN(m.MaMon)`);

// Món hủy, trả, hết: lấy dòng lịch sử mới nhất của mỗi món để biết lúc nào, ai làm
const monHuyTra = db.prepare(`
  SELECT h.ThoiDiem,
         (SELECT group_concat(b.SoBan, '+' ORDER BY b.SoBan) FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = p.MaLuot
             AND (lb.DenLuc IS NULL
               OR (NOT EXISTS (SELECT 1 FROM LuotPhucVu_Ban x WHERE x.MaLuot = p.MaLuot AND x.DenLuc IS NULL)
                   AND lb.DenLuc = (SELECT MAX(x.DenLuc) FROM LuotPhucVu_Ban x WHERE x.MaLuot = p.MaLuot)))) AS CacBan,
         m.TenMon, c.SoLuong, c.TrangThai, COALESCE(c.LyDo, h.LyDo) AS LyDo, nv.HoTen
  FROM ChiTietOrder c
  JOIN PhieuOrder p ON p.MaOrder = c.MaOrder
  JOIN MonAn m ON m.MaMon = c.MaMon
  JOIN LichSuTrangThaiMon h ON h.MaLS =
       (SELECT MAX(x.MaLS) FROM LichSuTrangThaiMon x WHERE x.MaOrder = c.MaOrder AND x.STT = c.STT)
  JOIN NhanVien nv ON nv.MaNV = h.MaNV
  WHERE c.TrangThai IN ('DaHuy', 'TraLai', 'KhongPhucVu', 'ChoHuy')
    AND h.ThoiDiem >= ? AND h.ThoiDiem < ?
  ORDER BY h.ThoiDiem DESC, h.MaLS DESC`);

function layBaoCao(ky) {
  const khoang = [ky.tu, ky.den];
  const { SoHD, DoanhThu } = tongDoanhThu.get(...khoang);
  const thu = Object.fromEntries(theoPhuongThuc.all(...khoang).map((d) => [d.PhuongThuc, d.Tong]));
  const tienMat = thu.TienMat || 0;
  const phanTramTienMat = DoanhThu ? Math.round((tienMat * 100) / DoanhThu) : 0;
  return {
    soHD: SoHD,
    doanhThu: DoanhThu,
    tienMat,
    chuyenKhoan: thu.ChuyenKhoan || 0,
    phanTramTienMat,
    phanTramChuyenKhoan: DoanhThu ? 100 - phanTramTienMat : 0,
    trungBinh: SoHD ? Math.floor(DoanhThu / SoHD) : 0,
    dsTop: topMon.all(...khoang),
    dsBia: sanLuongBia.all(...khoang),
    dsHuy: monHuyTra.all(...khoang),
  };
}

// ---------- CSV ----------
// Ô chữ bắt đầu bằng = + - @ bị Excel hiểu là công thức (lý do hủy do người dùng gõ) nên thêm dấu '
function oCsv(giaTri) {
  let s = String(giaTri ?? '');
  if (typeof giaTri === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n]/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
}

// Tiền để dạng số nguyên để cộng được trong Excel; BOM để Excel đọc đúng tiếng Việt
function taoCsv(ky, bc) {
  const dong = [
    ['BÁO CÁO THỐNG KÊ', ky.nhan],
    ['Từ ngày', ky.tu, 'Trước ngày', ky.den],
    [],
    ['DOANH THU (hóa đơn đã thanh toán, đơn vị đồng)'],
    ['Số hóa đơn', bc.soHD],
    ['Doanh thu', bc.doanhThu],
    ['Tiền mặt', bc.tienMat],
    ['Chuyển khoản', bc.chuyenKhoan],
    ['Trung bình / hóa đơn', bc.trungBinh],
    [],
    ['TOP 5 MÓN BÁN CHẠY'],
    ['#', 'Món', 'Số lượng', 'Tiền trước giảm giá'],
    ...bc.dsTop.map((m, i) => [i + 1, m.TenMon, m.SoLuong, m.Tien]),
    [],
    ['SẢN LƯỢNG BIA ĐÃ PHỤC VỤ'],
    ['Loại', 'Số lượng'],
    ...bc.dsBia.map((b) => [b.Ten, b.SoLuong]),
    [],
    ['MÓN HỦY / TRẢ LẠI'],
    ['Thời điểm', 'Bàn', 'Món', 'Số lượng', 'Kết quả', 'Lý do', 'Người thao tác'],
    ...bc.dsHuy.map((h) => [h.ThoiDiem, h.CacBan, h.TenMon, h.SoLuong, tenTrangThaiMon(h.TrangThai), h.LyDo, h.HoTen]),
  ];
  return '﻿' + dong.map((d) => d.map(oCsv).join(',')).join('\r\n') + '\r\n';
}

// Ô "Chọn kỳ" gửi tháng/quý + năm thay cho ngày mốc: đổi về ngày đầu kỳ. Sai định dạng thì trả null để layKy báo lỗi.
function ngayMocTuChon({ ngay, thang, quy, nam }) {
  if (nam === undefined) return ngay;
  const thangDau = thang !== undefined ? Number(thang) : quy !== undefined ? (Number(quy) - 1) * 3 + 1 : 1;
  if (!/^\d{4}$/.test(String(nam)) || !Number.isInteger(thangDau) || thangDau < 1 || thangDau > 12) return null;
  return `${nam}-${String(thangDau).padStart(2, '0')}-01`;
}

// Các năm cho ô chọn: từ năm có hóa đơn đầu tiên đến năm nay
const layNamDau = db.prepare(`
  SELECT CAST(COALESCE(MIN(strftime('%Y', ThoiGianLap)), strftime('%Y', 'now', 'localtime')) AS INTEGER) AS n FROM HoaDon`);
function layDsNam() {
  const namNay = Number(layHomNay.get().d.slice(0, 4));
  const ds = [];
  for (let n = namNay; n >= Math.min(layNamDau.get().n, namNay); n--) ds.push(n);
  return ds;
}

module.exports = { TEN_KY, layKy, layBaoCao, taoCsv, ngayMocTuChon, layDsNam };
