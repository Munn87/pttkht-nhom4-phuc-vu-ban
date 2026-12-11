// Thu ngân: danh sách chờ thanh toán, lập hóa đơn, giảm giá, ghi nhận khoản thu, đóng lượt, tổng kết ca
// (B14–B16, N4, N5, UC19). Gắn ở /thu-ngan.
const fs = require('fs');
const path = require('path');
const router = require('express').Router();
const db = require('../db');
const { requireRole } = require('../middleware/auth');
const { layCaHienTai } = require('../middleware/khu-vuc');

router.use(requireRole('ThuNgan'));

// Món không tính tiền (R3)
const KHONG_TINH_TIEN = "('DaHuy', 'KhongPhucVu', 'TraLai', 'ChoHuy')";
const DUONG_DAN_QR = '/images/qr-thanh-toan.png';
const coAnhQr = () => fs.existsSync(path.join(__dirname, '..', 'public', DUONG_DAN_QR));

// Giảm giá cố định (R10): tối đa 10% tạm tính, thu ngân tự chọn, không cần quản lý duyệt (D7)
const LY_DO_GIAM = {
  'Không giảm': { mucGiam: [0] },
  'Bù sự cố': { mucGiam: [5, 10] },
  'Khách đoàn': { mucGiam: [5] },
};
const SO_KHACH_DOAN = 10;

const maHienThi = (maHD) => 'HD-' + String(maHD).padStart(4, '0');

// ---------- Danh sách ----------
const SQL_TAM_TINH = `(SELECT COALESCE(SUM(c.SoLuong * c.DonGiaBan), 0)
  FROM PhieuOrder p JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder
  WHERE p.MaLuot = l.MaLuot AND c.TrangThai NOT IN ${KHONG_TINH_TIEN})`;
const SQL_CAC_BAN = `(SELECT group_concat(b.SoBan, '+') FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
  WHERE lb.MaLuot = l.MaLuot)`;

// Lượt đang chờ thanh toán hoặc vừa thanh toán xong nhưng chưa đóng. Số phút chờ lấy từ lần đổi trạng thái món
// gần nhất của lượt (CSDL không có giờ chuyển sang chờ thanh toán).
const layDanhSach = db.prepare(`
  SELECT l.MaLuot, l.SoKhach, l.TrangThai AS TrangThaiLuot, nv.HoTen AS TenPhucVu,
         ${SQL_CAC_BAN} AS CacBan,
         hd.MaHD, hd.TrangThai AS TrangThaiHD,
         CASE WHEN hd.MaHD IS NULL THEN ${SQL_TAM_TINH} ELSE hd.TongTien END AS Tong,
         (SELECT COALESCE(SUM(tt.SoTien), 0) FROM ThanhToan tt WHERE tt.MaHD = hd.MaHD) AS DaThu,
         CAST((julianday('now','localtime') - julianday(COALESCE(
           (SELECT MAX(h.ThoiDiem) FROM LichSuTrangThaiMon h JOIN PhieuOrder p ON p.MaOrder = h.MaOrder
             WHERE p.MaLuot = l.MaLuot), l.GioVao))) * 1440 AS INTEGER) AS SoPhut
  FROM LuotPhucVu l
  JOIN NhanVien nv ON nv.MaNV = l.MaNV
  LEFT JOIN HoaDon hd ON hd.MaLuot = l.MaLuot AND hd.TrangThai <> 'DaHuy'
  WHERE l.TrangThai IN ('ChoThanhToan', 'DaThanhToan')
  ORDER BY (hd.MaHD IS NULL) DESC, SoPhut DESC`);

// Hóa đơn vừa bị hủy vì khách gọi thêm (R11): lượt đã quay về phục vụ
const layDaHuy = db.prepare(`
  SELECT l.MaLuot, l.SoKhach, nv.HoTen AS TenPhucVu, ${SQL_CAC_BAN} AS CacBan, hd.MaHD, hd.TongTien AS Tong
  FROM HoaDon hd
  JOIN LuotPhucVu l ON l.MaLuot = hd.MaLuot
  JOIN NhanVien nv ON nv.MaNV = l.MaNV
  WHERE hd.TrangThai = 'DaHuy' AND l.TrangThai = 'DangPhucVu'
    AND hd.ThoiGianLap >= datetime('now', 'localtime', '-2 hours')
  ORDER BY hd.ThoiGianLap DESC`);

// ---------- Một hóa đơn ----------
const layLuot = db.prepare(`
  SELECT l.MaLuot, l.SoKhach, l.TrangThai, l.GioVao, l.MaNV AS MaNVPhuTrach, nv.HoTen AS TenPhucVu, ${SQL_CAC_BAN} AS CacBan,
         ${SQL_TAM_TINH} AS TamTinh,
         EXISTS (SELECT 1 FROM YeuCauSuCo y WHERE y.MaLuot = l.MaLuot AND y.Loai <> 'ChamSoc') AS CoSuCo
  FROM LuotPhucVu l JOIN NhanVien nv ON nv.MaNV = l.MaNV WHERE l.MaLuot = ?`);
const layHoaDonCuaLuot = db.prepare(`SELECT * FROM HoaDon WHERE MaLuot = ? AND TrangThai = 'ChuaThanhToan'`);
const layHoaDonMoiNhat = db.prepare('SELECT * FROM HoaDon WHERE MaLuot = ? ORDER BY MaHD DESC LIMIT 1');
// Kèm tên thu ngân lập hóa đơn để in ở phần đầu hóa đơn
const layHoaDon = db.prepare(`
  SELECT hd.*, nv.HoTen AS TenThuNgan FROM HoaDon hd LEFT JOIN NhanVien nv ON nv.MaNV = hd.MaNVThuNgan WHERE hd.MaHD = ?`);
const themHoaDon = db.prepare(`
  INSERT INTO HoaDon (MaLuot, MaNVThuNgan, TamTinh, GiamGia, TongTien) VALUES (?, ?, ?, 0, ?)`);
const layDongMon = db.prepare(`
  SELECT m.TenMon, c.SoLuong, c.DonGiaBan, c.GhiChu, c.TrangThai, c.LyDo
  FROM PhieuOrder p JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE p.MaLuot = ? ORDER BY p.MaOrder, c.STT`);
const layKhoanThu = db.prepare(`
  SELECT PhuongThuc, SoTien, TienThua, strftime('%H:%M', ThoiGian) AS Gio FROM ThanhToan WHERE MaHD = ? ORDER BY MaTT`);

// Mở hóa đơn của lượt đang chờ thanh toán: có hóa đơn chưa thanh toán thì dùng lại, không lập thêm (D8)
const moHoaDon = db.transaction((maLuot, maNV) => {
  const luot = layLuot.get(maLuot);
  if (!luot) return null;
  const cu = layHoaDonCuaLuot.get(maLuot);
  if (cu) return cu.MaHD;
  if (luot.TrangThai !== 'ChoThanhToan') {
    const hd = layHoaDonMoiNhat.get(maLuot);
    return hd ? hd.MaHD : null;
  }
  return themHoaDon.run(maLuot, maNV, luot.TamTinh, luot.TamTinh).lastInsertRowid;
});

function duLieuHoaDon(maHD) {
  const hd = layHoaDon.get(maHD);
  const luot = layLuot.get(hd.MaLuot);
  const khoanThu = layKhoanThu.all(hd.MaHD);
  const daThu = khoanThu.reduce((t, k) => t + k.SoTien, 0);
  return {
    hd, luot, khoanThu, daThu,
    maHienThi: maHienThi(hd.MaHD),
    conLai: Math.max(0, hd.TongTien - daThu),
    xong: hd.TrangThai === 'DaThanhToan',
    daHuy: hd.TrangThai === 'DaHuy',
    khoaGiamGia: khoanThu.length > 0 || hd.TrangThai !== 'ChuaThanhToan',
    dsDong: layDongMon.all(hd.MaLuot),
    tienThua: khoanThu.length ? khoanThu[khoanThu.length - 1].TienThua || 0 : 0,
    // Điều kiện từng lý do giảm (UC19 A3a)
    duDieuKien: { 'Không giảm': true, 'Bù sự cố': Boolean(luot.CoSuCo), 'Khách đoàn': luot.SoKhach >= SO_KHACH_DOAN },
    LY_DO_GIAM, SO_KHACH_DOAN, coAnhQr: coAnhQr(), duongDanQr: DUONG_DAN_QR,
  };
}

// ---------- Trang ----------
function duLieuDanhSach() {
  const dsLuot = layDanhSach.all();
  return { dsLuot, dsDaHuy: layDaHuy.all() };
}

const layGioCa = db.prepare('SELECT TenCa, GioBatDau, GioKetThuc FROM CaLamViec WHERE MaCa = ?');
// Các khoản thu của thu ngân này, hôm nay, trong khung giờ của ca hiện tại
const layKhoanThuCa = db.prepare(`
  SELECT strftime('%H:%M', tt.ThoiGian) AS Gio, hd.MaHD, tt.PhuongThuc, tt.SoTien,
         (SELECT group_concat(b.SoBan, '+') FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = hd.MaLuot) AS CacBan
  FROM ThanhToan tt JOIN HoaDon hd ON hd.MaHD = tt.MaHD
  WHERE tt.MaNV = ? AND date(tt.ThoiGian) = date('now', 'localtime')
    AND strftime('%H:%M', tt.ThoiGian) >= ? AND strftime('%H:%M', tt.ThoiGian) < ?
  ORDER BY tt.ThoiGian, tt.MaTT`);

router.get('/', (req, res) => {
  const tab = req.query.tab === 'tong-ket' ? 'tong-ket' : 'cho-thanh-toan';
  const duLieu = { tieuDe: 'Thu ngân', tab, ...duLieuDanhSach(), maHienThi };
  if (tab === 'tong-ket') {
    const ca = layCaHienTai();
    const gio = ca ? layGioCa.get(ca.MaCa) : { TenCa: 'Cả ngày', GioBatDau: '00:00', GioKetThuc: '24:00' };
    const dsKhoan = layKhoanThuCa.all(req.session.nguoiDung.MaNV, gio.GioBatDau, gio.GioKetThuc);
    const tong = (pt) => dsKhoan.filter((k) => k.PhuongThuc === pt).reduce((t, k) => t + k.SoTien, 0);
    Object.assign(duLieu, {
      gio, dsKhoan,
      soHoaDon: new Set(dsKhoan.map((k) => k.MaHD)).size,
      tienMat: tong('TienMat'), chuyenKhoan: tong('ChuyenKhoan'),
    });
  }
  res.render('thu-ngan/index', duLieu);
});

router.get('/danh-sach', (req, res) => {
  res.render('thu-ngan/_danh-sach', { ...duLieuDanhSach(), maHienThi, chon: Number(req.query.chon) || 0 });
});

const DA_DOI = 'Dữ liệu đã thay đổi, vui lòng tải lại';
const traLoi = (res, trangThai, loai, thongBao) => res.status(trangThai).json({ loai, thongBao });

// Mở (lập) hóa đơn của một lượt và trả phần HTML chi tiết hóa đơn
router.post('/luot/:maLuot/hoa-don', (req, res) => {
  const maLuot = Number(req.params.maLuot);
  const maHD = Number.isSafeInteger(maLuot) ? moHoaDon.immediate(maLuot, req.session.nguoiDung.MaNV) : null;
  if (!maHD) return traLoi(res, 409, 'warning', DA_DOI);
  res.render('thu-ngan/_hoa-don', { ...duLieuHoaDon(Number(maHD)), dinhDangMa: maHienThi });
});

// Giảm giá: server tự kiểm tra điều kiện và tính số tiền (số nguyên, làm tròn xuống)
const capNhatGiamGia = db.prepare(`
  UPDATE HoaDon SET GiamGia = ?, LyDoGiam = ?, TongTien = TamTinh - ?
  WHERE MaHD = ? AND TrangThai = 'ChuaThanhToan'
    AND NOT EXISTS (SELECT 1 FROM ThanhToan WHERE MaHD = HoaDon.MaHD)`);

router.post('/hoa-don/:maHD/giam-gia', (req, res) => {
  const hd = layHoaDon.get(Number(req.params.maHD));
  if (!hd) return traLoi(res, 404, 'danger', 'Không tìm thấy hóa đơn');
  const lyDo = req.body?.lyDo;
  const pct = Number(req.body?.pct);
  const cau = LY_DO_GIAM[lyDo];
  if (!cau || !cau.mucGiam.includes(pct)) return traLoi(res, 400, 'danger', 'Yêu cầu không hợp lệ');
  const luot = layLuot.get(hd.MaLuot);
  if (lyDo === 'Bù sự cố' && !luot.CoSuCo) return traLoi(res, 422, 'warning', 'Lượt này không có phiếu sự cố nên không giảm được.');
  if (lyDo === 'Khách đoàn' && luot.SoKhach < SO_KHACH_DOAN) {
    return traLoi(res, 422, 'warning', `Khách đoàn cần từ ${SO_KHACH_DOAN} khách (lượt này ${luot.SoKhach}).`);
  }
  const soTienGiam = Math.floor((hd.TamTinh * pct) / 100);
  const ghiLyDo = pct === 0 ? null : lyDo;
  if (!capNhatGiamGia.run(soTienGiam, ghiLyDo, soTienGiam, hd.MaHD).changes) return traLoi(res, 409, 'warning', DA_DOI);
  res.json({ loai: 'success', thongBao: pct ? `Đã giảm ${pct}% (${lyDo}).` : 'Đã bỏ giảm giá.' });
});

// Ghi nhận một khoản thu; trả đủ thì hóa đơn và lượt sang DaThanhToan (R9)
const tongDaThu = db.prepare('SELECT COALESCE(SUM(SoTien), 0) AS Tong FROM ThanhToan WHERE MaHD = ?');
const themKhoanThu = db.prepare(`
  INSERT INTO ThanhToan (MaHD, PhuongThuc, SoTien, TienKhachDua, TienThua, MaNV) VALUES (?, ?, ?, ?, ?, ?)`);
const hoanTatHoaDon = db.prepare(`UPDATE HoaDon SET TrangThai = 'DaThanhToan' WHERE MaHD = ? AND TrangThai = 'ChuaThanhToan'`);
const hoanTatLuot = db.prepare(`UPDATE LuotPhucVu SET TrangThai = 'DaThanhToan' WHERE MaLuot = ? AND TrangThai = 'ChoThanhToan'`);

const giaoDichThu = db.transaction((maHD, phuongThuc, soNhan, maNV) => {
  const hd = layHoaDon.get(maHD);
  if (!hd || hd.TrangThai !== 'ChuaThanhToan') return { loi: 'doi' };
  const luot = layLuot.get(hd.MaLuot);
  if (luot.TrangThai !== 'ChoThanhToan') return { loi: 'doi' };
  const conLai = hd.TongTien - tongDaThu.get(maHD).Tong;
  if (conLai <= 0) return { loi: 'doi' };
  if (phuongThuc === 'ChuyenKhoan' && soNhan > conLai) return { loi: 'vuot', conLai };
  // Tiền mặt: số khách đưa có thể dư, phần dư là tiền thừa trả khách, không tính vào hóa đơn
  const soTien = Math.min(soNhan, conLai);
  const tienThua = phuongThuc === 'TienMat' ? soNhan - soTien : null;
  themKhoanThu.run(maHD, phuongThuc, soTien, phuongThuc === 'TienMat' ? soNhan : null, tienThua, maNV);
  const xong = soTien >= conLai;
  if (xong) {
    hoanTatHoaDon.run(maHD);
    hoanTatLuot.run(hd.MaLuot);
  }
  return { soTien, tienThua, xong, conLai: conLai - soTien, maHD, maLuot: hd.MaLuot, maNVPhuTrach: luot.MaNVPhuTrach };
});

const dinhDangTien = require('../middleware/giao-dien').dinhDangTien;

router.post('/hoa-don/:maHD/thanh-toan', (req, res) => {
  const phuongThuc = req.body?.phuongThuc;
  const soNhan = /^\d+$/.test(req.body?.soTien || '') ? Number(req.body.soTien) : 0;
  if (!['TienMat', 'ChuyenKhoan'].includes(phuongThuc) || !Number.isSafeInteger(soNhan) || soNhan <= 0) {
    return traLoi(res, 400, 'danger', 'Nhập số tiền lớn hơn 0');
  }
  const kq = giaoDichThu.immediate(Number(req.params.maHD), phuongThuc, soNhan, req.session.nguoiDung.MaNV);
  if (kq.loi === 'doi') return traLoi(res, 409, 'warning', DA_DOI);
  if (kq.loi === 'vuot') return traLoi(res, 422, 'warning', `Lớn hơn số còn lại (${dinhDangTien(kq.conLai)}).`);
  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công
  if (kq.xong) req.app.get('io').to(['quan-ly', 'phuc-vu:' + kq.maNVPhuTrach]).emit('table:status', { maLuot: kq.maLuot });
  res.json({
    loai: 'success',
    thongBao: kq.xong
      ? `Đã thu đủ. Hóa đơn ${maHienThi(kq.maHD)} đã thanh toán.`
      : `Đã ghi nhận ${dinhDangTien(kq.soTien)}, còn lại ${dinhDangTien(kq.conLai)}.`,
  });
});

// Đóng lượt khi đã thanh toán: bàn của lượt sang Chờ dọn (R5, B16)
const layBanDangMo = db.prepare('SELECT MaBan FROM LuotPhucVu_Ban WHERE MaLuot = ? AND DenLuc IS NULL');
const dongLuot = db.prepare(`
  UPDATE LuotPhucVu SET TrangThai = 'DaDong', GioRa = datetime('now', 'localtime')
  WHERE MaLuot = ? AND TrangThai = 'DaThanhToan'`);
const ketThucBan = db.prepare(`UPDATE LuotPhucVu_Ban SET DenLuc = datetime('now', 'localtime') WHERE MaLuot = ? AND DenLuc IS NULL`);
const banChoDon = db.prepare(`UPDATE Ban SET TrangThai = 'ChoDon' WHERE MaBan = ? AND TrangThai = 'ChoThanhToan'`);

const giaoDichDong = db.transaction((maHD) => {
  const hd = layHoaDon.get(maHD);
  if (!hd || hd.TrangThai !== 'DaThanhToan') return null;
  const dsBan = layBanDangMo.all(hd.MaLuot).map((b) => b.MaBan);
  if (!dongLuot.run(hd.MaLuot).changes) return null;
  ketThucBan.run(hd.MaLuot);
  for (const maBan of dsBan) banChoDon.run(maBan);
  return { maLuot: hd.MaLuot, dsBan, soBan: layLuot.get(hd.MaLuot).CacBan, maNVPhuTrach: layLuot.get(hd.MaLuot).MaNVPhuTrach };
});

router.post('/hoa-don/:maHD/dong-luot', (req, res) => {
  const kq = giaoDichDong.immediate(Number(req.params.maHD));
  if (!kq) return traLoi(res, 409, 'warning', DA_DOI);
  req.app.get('io').to(['don-ban', 'quan-ly', 'phuc-vu:' + kq.maNVPhuTrach]).emit('table:status', { dsBan: kq.dsBan });
  res.json({ loai: 'success', thongBao: `Đã đóng lượt. Bàn ${kq.soBan} chuyển Chờ dọn, đã báo người dọn bàn.` });
});

module.exports = router;
