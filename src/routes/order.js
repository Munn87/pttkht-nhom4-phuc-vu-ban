// Chi tiết bàn và gọi món: xem món của lượt, gửi phiếu order, +1 cốc bia, hủy món, xác nhận đã phục vụ,
// yêu cầu thanh toán, thông báo, chăm sóc / sự cố, chuyển bàn (B6, B7, B11–B14, N3, UC08, UC10–UC18). Gắn ở /phuc-vu.
const router = require('express').Router();
const db = require('../db');
const { requireRole } = require('../middleware/auth');
const { kiemTraBan, kiemTraLuot, layPhanCong } = require('../middleware/khu-vuc');
const { TEN_LOAI_YC, TEN_TRANG_THAI_YC, tomTatSuCoLuot } = require('../nghiep-vu/su-co');
const { anhMon } = require('../nghiep-vu/anh-mon');

const phucVu = requireRole('PhucVu', 'QuanLy');
const THEO_BAN = [phucVu, kiemTraBan('maBan')];
const THEO_LUOT = [phucVu, kiemTraLuot('maLuot')];

// Món không tính tiền (R3)
const KHONG_TINH_TIEN = ['DaHuy', 'KhongPhucVu', 'TraLai', 'ChoHuy'];
// Món chưa phục vụ: còn món này thì chưa yêu cầu thanh toán được (R4)
const CHUA_PHUC_VU = ['DaDat', 'DangChuanBi', 'SanSang', 'ChoHuy'];
// Nút "+1" mặc định khi bàn chưa gọi bia nào (B7)
const TEN_MON_NHANH = 'Bia hơi cốc 0,5L';
const LY_DO_HUY_TOI_DA = 200;
const GHI_CHU_TOI_DA = 200;
const SO_DONG_TOI_DA = 50;
const SO_LUONG_TOI_DA = 99;
const PHONG_NOI_CHE_BIEN = { Bep: 'bep', Quay: 'quay' };

const layBan = db.prepare('SELECT MaBan, SoBan, TrangThai FROM Ban WHERE MaBan = ?');
const layLuotDangMoCuaBan = db.prepare('SELECT MaLuot FROM LuotPhucVu_Ban WHERE MaBan = ? AND DenLuc IS NULL');

const layLuot = db.prepare(`
  SELECT l.MaLuot, l.SoKhach, l.TrangThai, l.MaNV AS MaNVPhuTrach, nv.HoTen AS TenPhucVu,
         CAST((julianday('now','localtime') - julianday(l.GioVao)) * 1440 AS INTEGER) AS SoPhutNgoi,
         (SELECT group_concat(b.SoBan, '+') FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = l.MaLuot AND lb.DenLuc IS NULL) AS CacBan,
         (SELECT MIN(lb.MaBan) FROM LuotPhucVu_Ban lb WHERE lb.MaLuot = l.MaLuot AND lb.DenLuc IS NULL) AS MaBanDau
  FROM LuotPhucVu l JOIN NhanVien nv ON nv.MaNV = l.MaNV WHERE l.MaLuot = ?`);

// Số phút chờ của món chưa xong tính từ lúc đặt (PhieuOrder.ThoiGian) để không bị reset khi bắt đầu làm
// hoặc khi bếp từ chối hủy (đồng nhất với Dashboard ưu tiên); món Sẵn sàng tính từ lúc làm xong.
const layMonCuaLuot = db.prepare(`
  SELECT c.MaOrder, c.STT, c.MaMon, m.TenMon, c.SoLuong, c.DonGiaBan, c.GhiChu, c.TrangThai, c.LyDo,
         substr(p.ThoiGian, 12, 5) AS GioGoi, nv.HoTen AS NguoiGoi,
         CAST((julianday('now','localtime') - julianday(
           CASE WHEN c.TrangThai = 'SanSang' THEN COALESCE(
             (SELECT MAX(h.ThoiDiem) FROM LichSuTrangThaiMon h
               WHERE h.MaOrder = c.MaOrder AND h.STT = c.STT AND h.TrangThaiMoi = 'SanSang'),
             p.ThoiGian)
           ELSE p.ThoiGian END
         )) * 1440 AS INTEGER) AS SoPhut
  FROM PhieuOrder p JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder JOIN MonAn m ON m.MaMon = c.MaMon
       JOIN NhanVien nv ON nv.MaNV = p.MaNV
  WHERE p.MaLuot = ? ORDER BY p.MaOrder, c.STT`);

const layDanhMuc = db.prepare('SELECT MaDM, TenDM, NoiCheBien FROM DanhMuc ORDER BY ThuTu, MaDM');
const layThucDon = db.prepare(`
  SELECT m.MaMon, m.TenMon, m.MaDM, m.DonGia, m.DonViTinh, m.LaMonDacBiet, m.ThoiGianCheBien, d.NoiCheBien
  FROM MonAn m JOIN DanhMuc d ON d.MaDM = m.MaDM
  WHERE m.ConPhucVu = 1 ORDER BY d.ThuTu, m.MaMon`);
const layMon = db.prepare(`
  SELECT m.MaMon, m.TenMon, m.DonGia, m.ConPhucVu, d.NoiCheBien
  FROM MonAn m JOIN DanhMuc d ON d.MaDM = m.MaDM WHERE m.MaMon = ?`);
// Món bia = món thuộc danh mục 1 "Bia hơi" hoặc 2 "Bia chai, lon" (seed.sql)
const layMonNhanh = db.prepare('SELECT MaMon, TenMon, DonViTinh FROM MonAn WHERE TenMon = ? AND ConPhucVu = 1');
const layMonBia = db.prepare('SELECT MaMon, TenMon FROM MonAn WHERE MaMon = ? AND MaDM IN (1, 2)');
// Nút "+1" cho từng món bia lượt đã gọi (bỏ món đã hủy, hết, trả lại), xếp theo lần gọi đầu tiên
const layBiaCuaLuot = db.prepare(`
  SELECT m.MaMon, m.TenMon, m.DonViTinh
  FROM PhieuOrder p JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE p.MaLuot = ? AND m.MaDM IN (1, 2) AND m.ConPhucVu = 1
    AND c.TrangThai NOT IN ('DaHuy', 'KhongPhucVu', 'TraLai', 'ChoHuy')
  GROUP BY m.MaMon ORDER BY MIN(c.MaOrder), MIN(c.STT)`);

// Yêu cầu chăm sóc, phiếu sự cố của lượt (B13), kèm cách xử lý của quản lý để phục vụ báo lại khách
const layYeuCauCuaLuot = db.prepare(`
  SELECT y.MaYC, y.Loai, y.NoiDung, y.TrangThai, y.CachXuLy, m.TenMon, c.SoLuong
  FROM YeuCauSuCo y
       LEFT JOIN ChiTietOrder c ON c.MaOrder = y.MaOrder AND c.STT = y.STT
       LEFT JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE y.MaLuot = ? ORDER BY y.MaYC`);

// Khoản thu của hóa đơn chưa hủy thuộc lượt (P2)
const demKhoanThuCuaLuot = db.prepare(`
  SELECT COUNT(*) AS So FROM ThanhToan tt JOIN HoaDon hd ON hd.MaHD = tt.MaHD
  WHERE hd.MaLuot = ? AND hd.TrangThai <> 'DaHuy'`);

function dsBiaNhanh(maLuot) {
  const ds = layBiaCuaLuot.all(maLuot);
  if (ds.length) return ds;
  const macDinh = layMonNhanh.get(TEN_MON_NHANH);
  return macDinh ? [macDinh] : [];
}

function duLieuChiTiet(maLuot) {
  const luot = layLuot.get(maLuot);
  const dsMon = layMonCuaLuot.all(maLuot);
  dsMon.forEach((m) => { m.khongTinhTien = KHONG_TINH_TIEN.includes(m.TrangThai); });
  const tamTinh = dsMon.filter((m) => !m.khongTinhTien).reduce((t, m) => t + m.SoLuong * m.DonGiaBan, 0);
  // Gom món theo phiếu order (mỗi lần gọi là một phiếu), giữ thứ tự gọi
  const dsPhieu = [];
  for (const m of dsMon) {
    let phieu = dsPhieu[dsPhieu.length - 1];
    if (!phieu || phieu.MaOrder !== m.MaOrder) {
      phieu = { MaOrder: m.MaOrder, LanGoi: dsPhieu.length + 1, GioGoi: m.GioGoi, NguoiGoi: m.NguoiGoi, dsMon: [] };
      dsPhieu.push(phieu);
    }
    phieu.dsMon.push(m);
  }
  // Rà soát trước khi yêu cầu thanh toán (UC18): món chưa phục vụ chặn gửi (R4)
  const dsChuaPhucVu = dsMon.filter((m) => CHUA_PHUC_VU.includes(m.TrangThai));
  const dsTinhTien = dsMon.filter((m) => !m.khongTinhTien);
  // P2: hóa đơn đã có khoản thu thì không mở lại bàn được
  const daCoKhoanThu = luot.TrangThai === 'ChoThanhToan' && demKhoanThuCuaLuot.get(maLuot).So > 0;
  const dsYeuCau = layYeuCauCuaLuot.all(maLuot);
  const suCoLuot = tomTatSuCoLuot(dsYeuCau);
  const duKienGiam = suCoLuot.mucGiamDeXuat ? Math.floor((tamTinh * suCoLuot.mucGiamDeXuat) / 100) : 0;
  return {
    luot, dsPhieu, tamTinh, dsBiaNhanh: dsBiaNhanh(maLuot), dsChuaPhucVu, dsTinhTien, daCoKhoanThu,
    dsYeuCau, suCoLuot, duKienGiam, TEN_LOAI_YC, TEN_TRANG_THAI_YC,
  };
}

// ---------- Trang ----------
router.get('/ban/:maBan', ...THEO_BAN, (req, res) => {
  const ban = layBan.get(req.params.maBan);
  if (!ban) return res.status(404).render('loi', { tieuDe: 'Không tìm thấy bàn', thongBao: 'Bàn này không tồn tại.' });
  if (ban.TrangThai === 'Trong') return res.redirect('/phuc-vu/mo-ban?ban=' + ban.MaBan);
  const dong = layLuotDangMoCuaBan.get(ban.MaBan);
  if (!dong) {
    req.session.thongBao = { loai: 'info', noiDung: `Bàn ${ban.SoBan} đang chờ dọn.` };
    return res.redirect('/phuc-vu');
  }
  const duLieu = duLieuChiTiet(dong.MaLuot);
  res.render('order/ban', { tieuDe: 'Bàn ' + duLieu.luot.CacBan, quayLai: '/phuc-vu', ...duLieu });
});

router.get('/luot/:maLuot/chi-tiet', ...THEO_LUOT, (req, res) => {
  res.render('order/_ban', duLieuChiTiet(Number(req.params.maLuot)));
});

router.get('/luot/:maLuot/goi-mon', ...THEO_LUOT, (req, res) => {
  const luot = layLuot.get(req.params.maLuot);
  if (!luot) return res.status(404).render('loi', { tieuDe: 'Không tìm thấy lượt', thongBao: 'Lượt này không tồn tại.' });
  const urlBan = '/phuc-vu/ban/' + luot.MaBanDau;
  // Bàn chờ thanh toán vẫn gọi thêm được (gửi món thì mở lại, R11), trừ khi hóa đơn đã thu tiền (P2)
  const choThanhToan = luot.TrangThai === 'ChoThanhToan';
  if (choThanhToan && demKhoanThuCuaLuot.get(luot.MaLuot).So) {
    req.session.thongBao = { loai: 'warning', noiDung: 'Hóa đơn đã thu tiền nên không gọi thêm được. Thanh toán xong, đóng lượt rồi mở lượt mới.' };
    return res.redirect(urlBan);
  }
  if (luot.TrangThai !== 'DangPhucVu' && !choThanhToan) {
    req.session.thongBao = { loai: 'warning', noiDung: 'Bàn không còn ở trạng thái đang phục vụ nên chưa gọi món được.' };
    return res.redirect(urlBan);
  }
  const dsMon = layThucDon.all().map((m) => ({ ...m, AnhMon: anhMon(m.MaMon) }));
  res.render('order/goi-mon', {
    tieuDe: 'Gọi món · Bàn ' + luot.CacBan, quayLai: urlBan, anThanhDuoi: true, luot, choThanhToan,
    dsDanhMuc: layDanhMuc.all(), dsMon,
  });
});

// ---------- Gửi phiếu ----------
const themPhieu = db.prepare('INSERT INTO PhieuOrder (MaLuot, MaNV) VALUES (?, ?)');
const themDong = db.prepare(`
  INSERT INTO ChiTietOrder (MaOrder, STT, MaMon, SoLuong, DonGiaBan, GhiChu, NoiCheBien, TrangThai)
  VALUES (?, ?, ?, ?, ?, ?, ?, 'DaDat')`);
const ghiLichSu = db.prepare(`
  INSERT INTO LichSuTrangThaiMon (MaOrder, STT, TrangThaiCu, TrangThaiMoi, MaNV, LyDo) VALUES (?, ?, ?, ?, ?, ?)`);
const layTrangThaiLuot = db.prepare('SELECT TrangThai FROM LuotPhucVu WHERE MaLuot = ?');
const demBanKhacTrangThai = db.prepare(`
  SELECT COUNT(*) AS So FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
  WHERE lb.MaLuot = ? AND lb.DenLuc IS NULL AND b.TrangThai <> ?`);
const doiTrangThaiLuot = db.prepare('UPDATE LuotPhucVu SET TrangThai = ? WHERE MaLuot = ? AND TrangThai = ?');
// Các bàn gộp trong một lượt đổi trạng thái cùng nhau (D11)
const doiTrangThaiBanCuaLuot = db.prepare(`
  UPDATE Ban SET TrangThai = ?
  WHERE TrangThai = ? AND MaBan IN (SELECT MaBan FROM LuotPhucVu_Ban WHERE MaLuot = ? AND DenLuc IS NULL)`);
const huyHoaDonTam = db.prepare(`UPDATE HoaDon SET TrangThai = 'DaHuy' WHERE MaLuot = ? AND TrangThai = 'ChuaThanhToan'`);

// Kiểm tra hết rồi mới ghi; immediate để khóa ghi từ đầu (món vừa hết không lọt vào phiếu).
// Lượt đang chờ thanh toán thì gửi phiếu cũng là mở lại bàn (R11), trong cùng transaction
const giaoDichGuiPhieu = db.transaction((maLuot, maNV, dsDong) => {
  const trangThai = layTrangThaiLuot.get(maLuot)?.TrangThai;
  if (trangThai !== 'DangPhucVu' && trangThai !== 'ChoThanhToan') return { loi: 'luot' };
  const moLai = trangThai === 'ChoThanhToan';
  if (moLai) {
    // P2: hóa đơn đã có khoản thu thì không mở lại; khách gọi thêm thì thanh toán xong, mở lượt mới
    if (demKhoanThuCuaLuot.get(maLuot).So) return { loi: 'daThu' };
    if (demBanKhacTrangThai.get(maLuot, 'ChoThanhToan').So) return { loi: 'luot' };
  }
  const dsMon = dsDong.map((d) => layMon.get(d.maMon));
  if (dsMon.some((m) => !m)) return { loi: 'khongThay' };
  // R8: món vừa hết thì không lưu gì, chỉ rõ món nào
  const dsHet = dsMon.filter((m) => !m.ConPhucVu).map((m) => m.TenMon);
  if (dsHet.length) return { loi: 'het', dsHet: [...new Set(dsHet)] };

  let huyHD = 0;
  if (moLai) {
    huyHD = huyHoaDonTam.run(maLuot).changes;
    if (!doiTrangThaiLuot.run('DangPhucVu', maLuot, 'ChoThanhToan').changes) return { loi: 'luot' };
    doiTrangThaiBanCuaLuot.run('CoKhach', 'ChoThanhToan', maLuot);
  }

  const maOrder = themPhieu.run(maLuot, maNV).lastInsertRowid;
  const phong = new Set();
  dsDong.forEach((d, i) => {
    const mon = dsMon[i];
    // R9: DonGiaBan chốt tại lúc gọi; định tuyến theo danh mục (bia, nước → quầy; món ăn → bếp)
    themDong.run(maOrder, i + 1, mon.MaMon, d.soLuong, mon.DonGia, d.ghiChu || null, mon.NoiCheBien);
    ghiLichSu.run(maOrder, i + 1, null, 'DaDat', maNV, null);
    phong.add(PHONG_NOI_CHE_BIEN[mon.NoiCheBien]);
  });
  return { maOrder, phong: [...phong], soMon: dsDong.length, moLai, huyHD };
});

const soNguyenDuong = (v, toiDa) => (Number.isInteger(v) && v > 0 && v <= toiDa ? v : null);

// "phieu" là JSON: [{ maMon, soLuong, ghiChu }]. Trả null nếu có dòng sai hoặc không có dòng nào (E6a)
function docPhieu(chuoi) {
  let ds;
  try { ds = JSON.parse(chuoi); } catch { return null; }
  if (!Array.isArray(ds) || !ds.length || ds.length > SO_DONG_TOI_DA) return null;
  const dsDong = [];
  for (const d of ds) {
    const maMon = soNguyenDuong(d?.maMon, Number.MAX_SAFE_INTEGER);
    const soLuong = soNguyenDuong(d?.soLuong, SO_LUONG_TOI_DA);
    if (!maMon || !soLuong) return null;
    const ghiChu = typeof d.ghiChu === 'string' ? d.ghiChu.trim().slice(0, GHI_CHU_TOI_DA) : '';
    dsDong.push({ maMon, soLuong, ghiChu });
  }
  return dsDong;
}

const traLoi = (res, trangThai, loai, thongBao, them) => res.status(trangThai).json({ loai, thongBao, ...them });

function guiPhieu(req, res, dsDong, thongBaoThanhCong) {
  const maLuot = Number(req.params.maLuot);
  const kq = giaoDichGuiPhieu.immediate(maLuot, req.session.nguoiDung.MaNV, dsDong);
  if (kq.loi === 'luot') return traLoi(res, 409, 'warning', 'Bàn không còn ở trạng thái đang phục vụ, vui lòng tải lại');
  if (kq.loi === 'khongThay') return traLoi(res, 404, 'danger', 'Không tìm thấy món');
  if (kq.loi === 'het') return traLoi(res, 409, 'warning', 'Món vừa hết, chọn lại: ' + kq.dsHet.join(', '));
  if (kq.loi === 'daThu') {
    return traLoi(res, 409, 'warning', 'Hóa đơn đã thu tiền nên không gọi thêm được. Thanh toán xong, đóng lượt rồi mở lượt mới.');
  }
  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công
  const luot = layLuot.get(maLuot);
  const io = req.app.get('io');
  io.to([...kq.phong, 'quan-ly']).emit('order:new', { maLuot, maOrder: kq.maOrder });
  // Mở lại bàn: thu ngân bỏ lượt khỏi danh sách chờ, sơ đồ bàn đổi màu
  if (kq.moLai) io.to(['thu-ngan', 'quan-ly', 'phuc-vu:' + luot.MaNVPhuTrach]).emit('table:status', { maLuot });
  const thongBao = kq.moLai
    ? `Đã mở lại bàn${kq.huyHD ? ', hủy hóa đơn tạm' : ''} và gửi ${kq.soMon} món.`
    : thongBaoThanhCong(kq);
  req.session.thongBao = { loai: 'success', noiDung: thongBao };
  res.json({ loai: 'success', thongBao, chuyenDen: '/phuc-vu/ban/' + luot.MaBanDau });
}

router.post('/luot/:maLuot/goi-mon', ...THEO_LUOT, (req, res) => {
  // Express 5: không có body thì req.body là undefined
  const dsDong = docPhieu(req.body?.phieu);
  if (!dsDong) return traLoi(res, 400, 'danger', 'Chọn ít nhất một món, số lượng là số nguyên dương');
  guiPhieu(req, res, dsDong, (kq) => `Đã gửi ${kq.soMon} món tới bếp/quầy.`);
});

router.post('/luot/:maLuot/them-bia', ...THEO_LUOT, (req, res) => {
  // Chỉ nhận món bia; món vừa hết hay lượt không còn phục vụ thì giaoDichGuiPhieu báo lỗi
  const mon = layMonBia.get(Number(req.body?.maMon));
  if (!mon) return traLoi(res, 404, 'danger', 'Không tìm thấy món bia này');
  guiPhieu(req, res, [{ maMon: mon.MaMon, soLuong: 1, ghiChu: '' }], () => `+1 ${mon.TenMon} đã gửi quầy.`);
});

// ---------- Hủy món, đã phục vụ ----------
// Món phải thuộc đúng lượt trong đường dẫn (không sửa được món của lượt khác)
const layDongCuaLuot = db.prepare(`
  SELECT c.MaOrder, c.STT, c.TrangThai, c.NoiCheBien, m.TenMon
  FROM ChiTietOrder c JOIN PhieuOrder p ON p.MaOrder = c.MaOrder JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE c.MaOrder = ? AND c.STT = ? AND p.MaLuot = ?`);
const doiTrangThai = db.prepare('UPDATE ChiTietOrder SET TrangThai = ?, LyDo = COALESCE(?, LyDo) WHERE MaOrder = ? AND STT = ? AND TrangThai = ?');

const giaoDichHuy = db.transaction((maLuot, maOrder, stt, maNV, lyDo, trangThaiCu) => {
  if (layTrangThaiLuot.get(maLuot)?.TrangThai !== 'DangPhucVu') return { loi: 'luot' };
  const dong = layDongCuaLuot.get(maOrder, stt, maLuot);
  if (!dong) return { loi: 'khongThay' };
  // R2: DaDat hủy ngay; DangChuanBi phải chờ bếp/quầy xác nhận; còn lại không hủy được
  const moi = { DaDat: 'DaHuy', DangChuanBi: 'ChoHuy' }[dong.TrangThai];
  if (!moi) return { loi: ['SanSang', 'DaPhucVu'].includes(dong.TrangThai) ? 'khongHuyDuoc' : 'doi' };
  // E5a: người dùng chọn lý do khi món còn ở trạng thái khác (bếp vừa bắt đầu làm) thì không tự đổi sang yêu cầu hủy
  if (trangThaiCu && trangThaiCu !== dong.TrangThai) return { loi: 'doi' };
  if (!doiTrangThai.run(moi, lyDo, maOrder, stt, dong.TrangThai).changes) return { loi: 'doi' };
  ghiLichSu.run(maOrder, stt, dong.TrangThai, moi, maNV, lyDo);
  return { dong, moi };
});

router.post('/luot/:maLuot/mon/:maOrder/:stt/huy', ...THEO_LUOT, (req, res) => {
  const maLuot = Number(req.params.maLuot);
  const maOrder = Number(req.params.maOrder);
  const stt = Number(req.params.stt);
  // Không có body, hoặc gửi lyDo nhiều lần (thành mảng) thì coi như chưa có lý do
  const lyDo = typeof req.body?.lyDo === 'string' ? req.body.lyDo.trim().slice(0, LY_DO_HUY_TOI_DA) : '';
  if (!lyDo) return traLoi(res, 400, 'danger', 'Chọn hoặc nhập lý do hủy');
  if (!Number.isSafeInteger(maOrder) || !Number.isSafeInteger(stt)) return traLoi(res, 400, 'danger', 'Yêu cầu không hợp lệ');

  const trangThaiCu = typeof req.body?.trangThai === 'string' ? req.body.trangThai : '';
  const kq = giaoDichHuy.immediate(maLuot, maOrder, stt, req.session.nguoiDung.MaNV, lyDo, trangThaiCu);
  if (kq.loi === 'luot') return traLoi(res, 409, 'warning', 'Bàn không còn ở trạng thái đang phục vụ, vui lòng tải lại');
  if (kq.loi === 'khongThay') return traLoi(res, 404, 'danger', 'Không tìm thấy món');
  if (kq.loi === 'khongHuyDuoc') {
    return traLoi(res, 409, 'warning', 'Món đã làm xong, không hủy được. Nếu khách không nhận món, lập phiếu sự cố.');
  }
  if (kq.loi === 'doi') {
    return traLoi(res, 409, 'warning', 'Dữ liệu đã thay đổi, vui lòng tải lại (bếp có thể vừa bắt đầu làm món này, khi đó gửi yêu cầu hủy)');
  }
  req.app.get('io').to([PHONG_NOI_CHE_BIEN[kq.dong.NoiCheBien], 'quan-ly']).emit('item:status', {
    dong: [{ maOrder, stt, trangThai: kq.moi }],
  });
  res.json({
    loai: 'success',
    thongBao: kq.moi === 'DaHuy'
      ? `Đã hủy ${kq.dong.TenMon} (lý do: ${lyDo}).`
      : `Đã gửi yêu cầu hủy ${kq.dong.TenMon} (lý do: ${lyDo}), chờ bếp/quầy xác nhận.`,
  });
});

// Đổi số lượng, ghi chú (UC12 – A2a): chỉ món DaDat (bếp/quầy chưa làm).
// Giữ DonGiaBan đã chốt; trạng thái không đổi nên không ghi LichSuTrangThaiMon
const suaMon = db.prepare(`UPDATE ChiTietOrder SET SoLuong = ?, GhiChu = ? WHERE MaOrder = ? AND STT = ? AND TrangThai = 'DaDat'`);

const giaoDichSua = db.transaction((maLuot, maOrder, stt, soLuong, ghiChu) => {
  if (layTrangThaiLuot.get(maLuot)?.TrangThai !== 'DangPhucVu') return { loi: 'luot' };
  const dong = layDongCuaLuot.get(maOrder, stt, maLuot);
  if (!dong) return { loi: 'khongThay' };
  if (!suaMon.run(soLuong, ghiChu || null, maOrder, stt).changes) return { loi: 'doi' };
  return { dong };
});

router.post('/luot/:maLuot/mon/:maOrder/:stt/sua', ...THEO_LUOT, (req, res) => {
  const maOrder = Number(req.params.maOrder);
  const stt = Number(req.params.stt);
  if (!Number.isSafeInteger(maOrder) || !Number.isSafeInteger(stt)) return traLoi(res, 400, 'danger', 'Yêu cầu không hợp lệ');
  // Muốn bỏ hẳn món thì dùng Hủy (bắt buộc lý do), không cho giảm về 0
  const soLuong = soNguyenDuong(Number(req.body?.soLuong), SO_LUONG_TOI_DA);
  if (!soLuong) return traLoi(res, 400, 'danger', `Số lượng từ 1 đến ${SO_LUONG_TOI_DA}. Muốn bỏ món thì bấm Hủy.`);
  const ghiChu = String(req.body?.ghiChu ?? '').trim().slice(0, GHI_CHU_TOI_DA);

  const kq = giaoDichSua.immediate(Number(req.params.maLuot), maOrder, stt, soLuong, ghiChu);
  if (kq.loi === 'luot') return traLoi(res, 409, 'warning', 'Bàn không còn ở trạng thái đang phục vụ, vui lòng tải lại');
  if (kq.loi === 'khongThay') return traLoi(res, 404, 'danger', 'Không tìm thấy món');
  if (kq.loi === 'doi') {
    return traLoi(res, 409, 'warning', 'Dữ liệu đã thay đổi, vui lòng tải lại (bếp/quầy có thể vừa bắt đầu làm món này)');
  }
  req.app.get('io').to([PHONG_NOI_CHE_BIEN[kq.dong.NoiCheBien], 'quan-ly']).emit('item:status', {
    dong: [{ maOrder, stt, trangThai: 'DaDat' }],
  });
  res.json({ loai: 'success', thongBao: `Đã sửa ${kq.dong.TenMon}: ×${soLuong}${ghiChu ? ' · ' + ghiChu : ''}.` });
});

// Xác nhận đã mang món ra cho khách (UC15): SanSang → DaPhucVu
const giaoDichDaPhucVu = db.transaction((maLuot, maOrder, stt, maNV) => {
  const dong = layDongCuaLuot.get(maOrder, stt, maLuot);
  if (!dong) return { loi: 'khongThay' };
  if (!doiTrangThai.run('DaPhucVu', null, maOrder, stt, 'SanSang').changes) return { loi: 'doi' };
  ghiLichSu.run(maOrder, stt, 'SanSang', 'DaPhucVu', maNV, null);
  return { dong };
});

router.post('/luot/:maLuot/mon/:maOrder/:stt/da-phuc-vu', ...THEO_LUOT, (req, res) => {
  const maOrder = Number(req.params.maOrder);
  const stt = Number(req.params.stt);
  if (!Number.isSafeInteger(maOrder) || !Number.isSafeInteger(stt)) return traLoi(res, 400, 'danger', 'Yêu cầu không hợp lệ');
  const kq = giaoDichDaPhucVu.immediate(Number(req.params.maLuot), maOrder, stt, req.session.nguoiDung.MaNV);
  if (kq.loi === 'khongThay') return traLoi(res, 404, 'danger', 'Không tìm thấy món');
  if (kq.loi === 'doi') return traLoi(res, 409, 'warning', 'Dữ liệu đã thay đổi, vui lòng tải lại');
  const luot = layLuot.get(Number(req.params.maLuot));
  req.app.get('io').to([PHONG_NOI_CHE_BIEN[kq.dong.NoiCheBien], 'quan-ly', 'phuc-vu:' + luot.MaNVPhuTrach]).emit('item:status', {
    dong: [{ maOrder, stt, trangThai: 'DaPhucVu' }],
  });
  res.json({ loai: 'success', thongBao: `Đã phục vụ: ${kq.dong.TenMon}` });
});

// ---------- Yêu cầu thanh toán (UC18, B14), mở lại khi khách gọi thêm (R11) ----------
const layMonChuaPhucVu = db.prepare(`
  SELECT m.TenMon, c.SoLuong, c.TrangThai
  FROM PhieuOrder p JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE p.MaLuot = ? AND c.TrangThai IN ('DaDat', 'DangChuanBi', 'SanSang', 'ChoHuy')
  ORDER BY p.MaOrder, c.STT`);
const demMonTinhTien = db.prepare(`
  SELECT COUNT(*) AS So FROM PhieuOrder p JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder
  WHERE p.MaLuot = ? AND c.TrangThai NOT IN ('DaHuy', 'KhongPhucVu', 'TraLai', 'ChoHuy')`);

// Kiểm tra hết rồi mới ghi, nên không có trường hợp ghi dở dang
const giaoDichYeuCauThanhToan = db.transaction((maLuot) => {
  if (layTrangThaiLuot.get(maLuot)?.TrangThai !== 'DangPhucVu') return { loi: 'doi' };
  // R4: còn món chưa phục vụ thì phải chờ xong hoặc hủy
  const dsChua = layMonChuaPhucVu.all(maLuot);
  if (dsChua.length) return { loi: 'chuaPhucVu', dsChua };
  if (!demMonTinhTien.get(maLuot).So) return { loi: 'rong' };
  if (demBanKhacTrangThai.get(maLuot, 'CoKhach').So) return { loi: 'doi' };
  if (!doiTrangThaiLuot.run('ChoThanhToan', maLuot, 'DangPhucVu').changes) return { loi: 'doi' };
  doiTrangThaiBanCuaLuot.run('ChoThanhToan', 'CoKhach', maLuot);
  return {};
});

const DA_DOI = 'Dữ liệu đã thay đổi, vui lòng tải lại';

router.post('/luot/:maLuot/yeu-cau-thanh-toan', ...THEO_LUOT, (req, res) => {
  const maLuot = Number(req.params.maLuot);
  const kq = giaoDichYeuCauThanhToan.immediate(maLuot);
  if (kq.loi === 'doi') return traLoi(res, 409, 'warning', DA_DOI);
  if (kq.loi === 'rong') return traLoi(res, 422, 'warning', 'Chưa có món tính tiền nên chưa yêu cầu thanh toán được.');
  if (kq.loi === 'chuaPhucVu') {
    const ds = kq.dsChua.map((m) => `${m.TenMon} ×${m.SoLuong}`).join(', ');
    return traLoi(res, 409, 'warning', 'Còn món chưa phục vụ, chờ xong hoặc hủy rồi gửi lại: ' + ds);
  }
  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công
  const luot = layLuot.get(maLuot);
  const io = req.app.get('io');
  io.to(['thu-ngan', 'quan-ly']).emit('bill:requested', { maLuot });
  io.to(['quan-ly', 'phuc-vu:' + luot.MaNVPhuTrach]).emit('table:status', { maLuot });
  res.json({ loai: 'success', thongBao: `Đã gửi yêu cầu thanh toán bàn ${luot.CacBan} tới thu ngân.` });
});


// ---------- Thông báo của phục vụ (B11, UC15, BFD 7.1) ----------
// Không có bảng thông báo: mỗi thông báo là một dòng LichSuTrangThaiMon của lượt chưa đóng:
// món sẵn sàng, món hết, bếp/quầy đồng ý hoặc từ chối hủy. Phục vụ thấy lượt mình phụ trách (D5), quản lý thấy tất cả.
// "Đã xem tới" là MaLS lớn nhất đã hiện, lưu trong session (đếm số đỏ ở middleware/giao-dien.js, cùng điều kiện).
const SO_THONG_BAO_TOI_DA = 50;
const layThongBao = db.prepare(`
  SELECT h.MaLS, h.TrangThaiCu, h.TrangThaiMoi, h.LyDo, substr(h.ThoiDiem, 12, 5) AS Gio,
         CAST((julianday('now','localtime') - julianday(h.ThoiDiem)) * 1440 AS INTEGER) AS SoPhut,
         m.TenMon, c.SoLuong, c.NoiCheBien,
         (SELECT group_concat(b.SoBan, '+') FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = l.MaLuot AND lb.DenLuc IS NULL) AS CacBan,
         (SELECT MIN(lb.MaBan) FROM LuotPhucVu_Ban lb WHERE lb.MaLuot = l.MaLuot AND lb.DenLuc IS NULL) AS MaBanDau
  FROM LichSuTrangThaiMon h
       JOIN ChiTietOrder c ON c.MaOrder = h.MaOrder AND c.STT = h.STT
       JOIN PhieuOrder p ON p.MaOrder = c.MaOrder JOIN LuotPhucVu l ON l.MaLuot = p.MaLuot
       JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE ((h.TrangThaiMoi = 'SanSang' AND c.TrangThai = 'SanSang')
         OR h.TrangThaiMoi = 'KhongPhucVu'
         OR (h.TrangThaiCu = 'ChoHuy' AND h.TrangThaiMoi IN ('DaHuy', 'DangChuanBi')))
    AND l.TrangThai NOT IN ('DaDong', 'BoVe') AND (? = 1 OR l.MaNV = ?)
  ORDER BY h.ThoiDiem DESC, h.MaLS DESC LIMIT ${SO_THONG_BAO_TOI_DA}`);

const NOI = { Bep: 'Bếp', Quay: 'Quầy' };
const gioTuongDoi = (t) => (t.SoPhut < 1 ? 'vừa xong' : t.SoPhut < 60 ? t.SoPhut + ' phút' : t.Gio);

// Tiêu đề, nội dung, màu chấm của một thông báo (theo bản thiết kế giao diện)
function noiDungThongBao(t) {
  const mon = t.TenMon + (t.SoLuong > 1 ? ' ×' + t.SoLuong : '');
  const ban = ' · Bàn ' + (t.CacBan || '?');
  if (t.TrangThaiMoi === 'SanSang') {
    return { loai: 'san-sang', tieuDe: 'Món sẵn sàng' + ban, noiDung: `${mon} – mang ra bàn` };
  }
  if (t.TrangThaiMoi === 'KhongPhucVu') {
    return { loai: 'het', tieuDe: 'Hết món' + ban, noiDung: `${t.TenMon} đã hết, món chuyển Không phục vụ. Báo khách chọn món khác.` };
  }
  if (t.TrangThaiMoi === 'DaHuy') {
    return { loai: 'huy', tieuDe: `${NOI[t.NoiCheBien]} đồng ý hủy` + ban, noiDung: mon };
  }
  // ChoHuy → DangChuanBi; LyDo đã có dạng "Từ chối hủy: …"
  return { loai: 'tu-choi', tieuDe: `${NOI[t.NoiCheBien]} từ chối hủy` + ban, noiDung: `${mon} – vẫn làm tiếp. ${t.LyDo || ''}`.trim() };
}

// Đọc danh sách và đánh dấu đã xem tới thông báo mới nhất đang hiện
function duLieuThongBao(req) {
  const nguoiDung = req.session.nguoiDung;
  const dsGoc = layThongBao.all(nguoiDung.VaiTro === 'QuanLy' ? 1 : 0, nguoiDung.MaNV);
  const daXem = req.session.thongBaoDaXem || 0;
  const dsThongBao = dsGoc.map((t) => ({
    ...noiDungThongBao(t), gio: gioTuongDoi(t), moi: t.MaLS > daXem, MaBanDau: t.MaBanDau,
  }));
  req.session.thongBaoDaXem = Math.max(daXem, ...dsGoc.map((t) => t.MaLS));
  return { dsThongBao };
}

router.get('/thong-bao', phucVu, (req, res) => {
  // Mở trang là đã xem hết: số đỏ về 0
  res.render('order/thong-bao', { tieuDe: 'Thông báo', ...duLieuThongBao(req), soChuaDoc: 0 });
});

router.get('/thong-bao/noi-dung', phucVu, (req, res) => {
  res.render('order/_thong-bao', duLieuThongBao(req));
});

// ---------- Chăm sóc / sự cố (B13, UC16, UC17) ----------
// Phục vụ lập phiếu; chăm sóc (đá, cốc, khăn…) phục vụ tự đánh dấu xong; sự cố quản lý xử lý ở /quan-ly/su-co.
const NOI_DUNG_YC_TOI_DA = 200;
const LUOT_LAP_YC = ['DangPhucVu', 'ChoThanhToan'];
// Món chọn được cho phiếu sự cố: bỏ món đã hủy, hết, trả lại
const layMonChonSuCo = db.prepare(`
  SELECT c.MaOrder, c.STT, m.TenMon, c.SoLuong, c.TrangThai
  FROM PhieuOrder p JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE p.MaLuot = ? AND c.TrangThai NOT IN ('DaHuy', 'KhongPhucVu', 'TraLai')
  ORDER BY p.MaOrder, c.STT`);
const themYeuCau = db.prepare(`
  INSERT INTO YeuCauSuCo (MaLuot, MaOrder, STT, Loai, NoiDung, MaNVTao) VALUES (?, ?, ?, ?, ?, ?)`);
const xongChamSoc = db.prepare(`
  UPDATE YeuCauSuCo SET TrangThai = 'DaXuLy', MaNVXuLy = ?, TGXuLy = datetime('now', 'localtime')
  WHERE MaYC = ? AND MaLuot = ? AND Loai = 'ChamSoc' AND TrangThai = 'Moi'`);

function hienFormSuCo(res, luot, nhap, trangThai = 200, loi = null) {
  res.status(trangThai).render('order/su-co', {
    tieuDe: 'Chăm sóc / sự cố · Bàn ' + luot.CacBan, quayLai: '/phuc-vu/ban/' + luot.MaBanDau, anThanhDuoi: true,
    luot, nhap, loi, dsMon: layMonChonSuCo.all(luot.MaLuot), TEN_LOAI_YC, NOI_DUNG_YC_TOI_DA,
  });
}

router.get('/luot/:maLuot/su-co', ...THEO_LUOT, (req, res) => {
  const luot = layLuot.get(req.params.maLuot);
  if (!luot) return res.status(404).render('loi', { tieuDe: 'Không tìm thấy lượt', thongBao: 'Lượt này không tồn tại.' });
  if (!LUOT_LAP_YC.includes(luot.TrangThai)) {
    req.session.thongBao = { loai: 'warning', noiDung: 'Bàn không còn phục vụ nên không lập yêu cầu được.' };
    return res.redirect('/phuc-vu/ban/' + luot.MaBanDau);
  }
  // Từ nút "Báo sự cố" của một món: chọn sẵn món đó, loại Chất lượng món
  const mon = typeof req.query.mon === 'string' ? req.query.mon : '';
  hienFormSuCo(res, luot, { loai: mon ? 'ChatLuong' : 'ChamSoc', mon, noiDung: '' });
});

const giaoDichLapYeuCau = db.transaction((maLuot, maNV, loai, mon, noiDung) => {
  if (!LUOT_LAP_YC.includes(layTrangThaiLuot.get(maLuot)?.TrangThai)) return { loi: 'luot' };
  if (mon) {
    // Món phải thuộc đúng lượt và chưa bị hủy, hết, trả lại
    const dong = layDongCuaLuot.get(mon.maOrder, mon.stt, maLuot);
    if (!dong || ['DaHuy', 'KhongPhucVu', 'TraLai'].includes(dong.TrangThai)) return { loi: 'mon' };
  }
  const maYC = themYeuCau.run(maLuot, mon?.maOrder ?? null, mon?.stt ?? null, loai, noiDung, maNV).lastInsertRowid;
  return { maYC };
});

router.post('/luot/:maLuot/su-co', ...THEO_LUOT, (req, res) => {
  const luot = layLuot.get(req.params.maLuot);
  if (!luot) return res.status(404).render('loi', { tieuDe: 'Không tìm thấy lượt', thongBao: 'Lượt này không tồn tại.' });
  const loai = typeof req.body?.loai === 'string' && TEN_LOAI_YC[req.body.loai] ? req.body.loai : '';
  const chuoiMon = typeof req.body?.mon === 'string' ? req.body.mon : '';
  const noiDung = typeof req.body?.noiDung === 'string' ? req.body.noiDung.trim().slice(0, NOI_DUNG_YC_TOI_DA) : '';
  const nhap = { loai, mon: chuoiMon, noiDung };
  if (!loai) return hienFormSuCo(res, luot, nhap, 400, 'Chọn loại yêu cầu.');
  if (!noiDung) return hienFormSuCo(res, luot, nhap, 400, 'Nhập nội dung yêu cầu.');
  // Chăm sóc không gắn món; sự cố gắn món thì tùy ("12-3" = MaOrder-STT)
  let mon = null;
  if (loai !== 'ChamSoc' && chuoiMon) {
    const kq = /^(\d+)-(\d+)$/.exec(chuoiMon);
    if (!kq) return hienFormSuCo(res, luot, nhap, 400, 'Món không hợp lệ.');
    mon = { maOrder: Number(kq[1]), stt: Number(kq[2]) };
  }

  const kq = giaoDichLapYeuCau.immediate(luot.MaLuot, req.session.nguoiDung.MaNV, loai, mon, noiDung);
  if (kq.loi === 'luot') return hienFormSuCo(res, luot, nhap, 409, 'Bàn không còn phục vụ, vui lòng tải lại.');
  if (kq.loi === 'mon') return hienFormSuCo(res, luot, { ...nhap, mon: '' }, 409, 'Món vừa thay đổi (hủy, hết hoặc trả lại), chọn lại.');
  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công (nếu bàn đang chờ thanh toán thì báo thêm thu ngân)
  const phong = ['quan-ly', 'phuc-vu:' + luot.MaNVPhuTrach];
  if (loai !== 'ChamSoc' && luot.TrangThai === 'ChoThanhToan') phong.push('thu-ngan');
  req.app.get('io').to(phong).emit('issue:new', { maLuot: luot.MaLuot, maYC: kq.maYC });
  req.session.thongBao = {
    loai: 'success',
    noiDung: loai === 'ChamSoc' ? 'Đã ghi yêu cầu chăm sóc.' : 'Đã lập phiếu sự cố, đã báo quản lý.',
  };
  res.redirect(303, '/phuc-vu/ban/' + luot.MaBanDau);
});

router.post('/luot/:maLuot/su-co/:maYC/xong', ...THEO_LUOT, (req, res) => {
  const maLuot = Number(req.params.maLuot);
  const maYC = Number(req.params.maYC);
  if (!Number.isSafeInteger(maYC)) return traLoi(res, 400, 'danger', 'Yêu cầu không hợp lệ');
  if (!xongChamSoc.run(req.session.nguoiDung.MaNV, maYC, maLuot).changes) return traLoi(res, 409, 'warning', DA_DOI);
  const luot = layLuot.get(maLuot);
  req.app.get('io').to(['quan-ly', 'phuc-vu:' + luot.MaNVPhuTrach]).emit('issue:new', { maLuot, maYC });
  res.json({ loai: 'success', thongBao: 'Đã xong yêu cầu chăm sóc.' });
});

// ---------- Chuyển bàn (N3, UC08) ----------
// Lượt đang phục vụ chuyển một bàn của mình sang một bàn Trống; món, hóa đơn đi theo lượt nên không đổi.
// Bàn cũ chuyển ChoDon (P5). Phục vụ chỉ chuyển sang bàn cùng khu được phân công (R6), quản lý thì mọi khu.
const layBanCuaLuot = db.prepare(`
  SELECT b.MaBan, b.SoBan, b.SoGhe, b.MaKV FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
  WHERE lb.MaLuot = ? AND lb.DenLuc IS NULL ORDER BY b.SoBan`);
const layBanTrongChuyen = db.prepare(`
  SELECT b.MaBan, b.SoBan, b.SoGhe, b.MaKV, k.TenKV FROM Ban b JOIN KhuVuc k ON k.MaKV = b.MaKV
  WHERE b.TrangThai = 'Trong' AND (? IS NULL OR b.MaKV = ?) ORDER BY b.MaKV, b.SoBan`);
const layBanChuyen = db.prepare('SELECT MaBan, SoBan, SoGhe, MaKV, TrangThai FROM Ban WHERE MaBan = ?');
const doiBanTrongSangCoKhach = db.prepare("UPDATE Ban SET TrangThai = 'CoKhach' WHERE MaBan = ? AND TrangThai = 'Trong'");
const dongDongBan = db.prepare(`
  UPDATE LuotPhucVu_Ban SET DenLuc = datetime('now','localtime') WHERE MaLuot = ? AND MaBan = ? AND DenLuc IS NULL`);
// Nếu lượt chuyển quay lại bàn từng ngồi trước đó (đã có dòng đóng với DenLuc), mở lại dòng đó thay vì lỗi khóa chính
const ganBanChoLuot = db.prepare(`
  INSERT INTO LuotPhucVu_Ban (MaLuot, MaBan, TuLuc, DenLuc) VALUES (?, ?, datetime('now','localtime'), NULL)
  ON CONFLICT(MaLuot, MaBan) DO UPDATE SET TuLuc = datetime('now','localtime'), DenLuc = NULL`);
const doiBanCuSangChoDon = db.prepare("UPDATE Ban SET TrangThai = 'ChoDon' WHERE MaBan = ? AND TrangThai = 'CoKhach'");

const khuDuocChuyen = (nguoiDung) => (nguoiDung.VaiTro === 'QuanLy' ? null : layPhanCong(nguoiDung.MaNV)?.MaKV ?? -1);

// Kiểm tra hết rồi mới ghi; immediate: khóa ghi từ đầu để không ai mở bàn đích chen vào giữa (T24)
const giaoDichChuyenBan = db.transaction((nguoiDung, maLuot, maBanCu, maBanMoi) => {
  const luot = layLuot.get(maLuot);
  if (!luot) return { loi: 'doi' };
  if (luot.TrangThai !== 'DangPhucVu') return { loi: 'trangThai' };
  const dsBan = layBanCuaLuot.all(maLuot);
  const banCu = dsBan.find((b) => b.MaBan === maBanCu);
  const banMoi = layBanChuyen.get(maBanMoi);
  if (!banCu || !banMoi) return { loi: 'doi' };
  const maKV = khuDuocChuyen(nguoiDung);
  if (maKV !== null && banMoi.MaKV !== maKV) return { loi: 'quyen' };
  if (banMoi.TrangThai !== 'Trong') return { loi: 'doi' };
  // Đủ ghế: các bàn còn lại của lượt cộng bàn mới phải đủ cho số khách
  const tongGhe = dsBan.reduce((t, b) => t + (b.MaBan === maBanCu ? 0 : b.SoGhe), 0) + banMoi.SoGhe;
  if (tongGhe < luot.SoKhach) return { loi: 'ghe', tongGhe, soKhach: luot.SoKhach };

  if (!doiBanTrongSangCoKhach.run(maBanMoi).changes) return { loi: 'doi' };
  if (!dongDongBan.run(maLuot, maBanCu).changes) throw new Error('Dòng bàn cũ của lượt đã thay đổi');
  ganBanChoLuot.run(maLuot, maBanMoi);
  if (!doiBanCuSangChoDon.run(maBanCu).changes) throw new Error('Trạng thái bàn cũ đã thay đổi');
  return { banCu, banMoi, maNV: luot.MaNVPhuTrach };
});

router.get('/luot/:maLuot/chuyen-ban', ...THEO_LUOT, (req, res) => {
  const maLuot = Number(req.params.maLuot);
  const luot = layLuot.get(maLuot);
  if (!luot) return res.status(404).render('loi', { tieuDe: 'Không tìm thấy lượt', thongBao: 'Lượt phục vụ này không tồn tại.' });
  if (luot.TrangThai !== 'DangPhucVu') {
    req.session.thongBao = { loai: 'warning', noiDung: 'Chỉ chuyển bàn khi bàn đang phục vụ.' };
    return res.redirect('/phuc-vu/ban/' + luot.MaBanDau);
  }
  const maKV = khuDuocChuyen(req.session.nguoiDung);
  const khu = new Map();
  for (const b of layBanTrongChuyen.all(maKV, maKV)) {
    if (!khu.has(b.MaKV)) khu.set(b.MaKV, { TenKV: b.TenKV, ban: [] });
    khu.get(b.MaKV).ban.push(b);
  }
  res.render('order/chuyen-ban', {
    tieuDe: 'Chuyển bàn ' + luot.CacBan, quayLai: '/phuc-vu/ban/' + luot.MaBanDau,
    luot, dsBanCuaLuot: layBanCuaLuot.all(maLuot), dsKhu: [...khu.values()],
    laQuanLy: req.session.nguoiDung.VaiTro === 'QuanLy',
  });
});

router.post('/luot/:maLuot/chuyen-ban', ...THEO_LUOT, (req, res) => {
  const maLuot = Number(req.params.maLuot);
  const veLai = (loai, noiDung) => {
    req.session.thongBao = { loai, noiDung };
    res.redirect(303, '/phuc-vu/luot/' + maLuot + '/chuyen-ban');
  };
  const maBanCu = soNguyenDuong(Number(req.body?.banCu), Number.MAX_SAFE_INTEGER);
  const maBanMoi = soNguyenDuong(Number(req.body?.banMoi), Number.MAX_SAFE_INTEGER);
  if (!maBanCu || !maBanMoi) return veLai('danger', 'Chưa chọn bàn muốn chuyển sang.');

  const kq = giaoDichChuyenBan.immediate(req.session.nguoiDung, maLuot, maBanCu, maBanMoi);
  if (kq.loi === 'quyen') {
    return res.status(403).render('loi', { tieuDe: 'Không có quyền', thongBao: 'Bàn này không thuộc khu bạn được phân công' });
  }
  if (kq.loi === 'trangThai') return veLai('warning', 'Chỉ chuyển bàn khi bàn đang phục vụ.');
  if (kq.loi === 'doi') return veLai('warning', DA_DOI);
  if (kq.loi === 'ghe') return veLai('danger', `Bàn mới không đủ ghế: ${kq.tongGhe} ghế cho ${kq.soKhach} khách.`);

  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công: sơ đồ bàn, dọn bàn, bếp/quầy (số bàn trên thẻ món) tải lại
  const io = req.app.get('io');
  io.to(['quan-ly', 'don-ban', 'phuc-vu:' + kq.maNV]).emit('table:status', { maLuot, dsBan: [maBanCu, maBanMoi], choDon: true });
  io.to(['bep', 'quay']).emit('item:status', { maLuot });
  req.session.thongBao = { loai: 'success', noiDung: `Đã chuyển bàn ${kq.banCu.SoBan} sang bàn ${kq.banMoi.SoBan}. Bàn ${kq.banCu.SoBan} chờ dọn.` };
  res.redirect(303, '/phuc-vu/ban/' + maBanMoi);
});

module.exports = router;
