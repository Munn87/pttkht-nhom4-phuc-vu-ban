// Bếp và quầy bia: hàng đợi món, đổi trạng thái món, xử lý yêu cầu hủy, báo hết món (B8–B11, B13, N2).
// Một router dùng cho 2 nơi: taoRouter('Bep') gắn ở /bep, taoRouter('Quay') gắn ở /quay.
// Món chỉ hiện và chỉ đổi được ở nơi chế biến của nó (ChiTietOrder.NoiCheBien).
const express = require('express');
const db = require('../db');
const { requireRole } = require('../middleware/auth');
const { danhDauHetMon } = require('../nghiep-vu/het-mon');
const { anhMon } = require('../nghiep-vu/anh-mon');

const PHUT_CHO_LAU = 15;
const TRANG_THAI_HANG_DOI = ['DaDat', 'DangChuanBi', 'ChoHuy', 'SanSang'];

// CacBan: các bàn đang mở của lượt.
// SoPhut: với món chưa xong (DaDat, DangChuanBi, ChoHuy) là tổng phút chờ từ lúc đặt (PhieuOrder.ThoiGian)
// để xếp hàng đợi và cảnh báo > 15 phút đồng nhất với Dashboard ưu tiên, không bị reset khi bắt đầu làm
// hoặc khi từ chối hủy; với món SanSang là phút kể từ lúc xong.
// SoPhutNau: với món DangChuanBi / ChoHuy là phút kể từ lần ĐẦU TIÊN bếp bắt đầu làm (MIN ThoiDiem).
const layHangDoi = db.prepare(`
  SELECT c.MaOrder, c.STT, c.MaMon, m.TenMon, c.SoLuong, c.GhiChu, c.TrangThai, c.LyDo,
         p.MaLuot, nv.HoTen AS TenPhucVu,
         (SELECT group_concat(b.SoBan, '+') FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = p.MaLuot AND lb.DenLuc IS NULL) AS CacBan,
         p.MaOrder = (SELECT MIN(MaOrder) FROM PhieuOrder WHERE MaLuot = p.MaLuot) AS LaPhieuDau,
         CAST((julianday('now','localtime') - julianday(
           CASE WHEN c.TrangThai = 'SanSang' THEN COALESCE(
             (SELECT MAX(h.ThoiDiem) FROM LichSuTrangThaiMon h
               WHERE h.MaOrder = c.MaOrder AND h.STT = c.STT AND h.TrangThaiMoi = 'SanSang'),
             p.ThoiGian)
           ELSE p.ThoiGian END
         )) * 1440 AS INTEGER) AS SoPhut,
         CASE WHEN c.TrangThai IN ('DangChuanBi', 'ChoHuy') THEN (
           SELECT CAST((julianday('now','localtime') - julianday(MIN(h.ThoiDiem))) * 1440 AS INTEGER)
           FROM LichSuTrangThaiMon h
           WHERE h.MaOrder = c.MaOrder AND h.STT = c.STT AND h.TrangThaiMoi = 'DangChuanBi'
         ) END AS SoPhutNau
  FROM ChiTietOrder c
  JOIN PhieuOrder p ON p.MaOrder = c.MaOrder
  JOIN LuotPhucVu l ON l.MaLuot = p.MaLuot
  JOIN NhanVien nv ON nv.MaNV = l.MaNV
  JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE c.NoiCheBien = ? AND c.TrangThai IN ('DaDat', 'DangChuanBi', 'ChoHuy', 'SanSang')
  ORDER BY SoPhut DESC, c.MaOrder, c.STT`);

const layDsMon = db.prepare(`
  SELECT m.MaMon, m.TenMon, m.ConPhucVu, d.TenDM,
         (SELECT COUNT(*) FROM ChiTietOrder c WHERE c.MaMon = m.MaMon AND c.TrangThai = 'DaDat') AS SoPhieuCho
  FROM MonAn m JOIN DanhMuc d ON d.MaDM = m.MaDM
  WHERE d.NoiCheBien = ?
  ORDER BY d.ThuTu, m.TenMon`);

// Một dòng món cần đổi trạng thái, chỉ lấy nếu đúng nơi chế biến
const layDong = db.prepare(`
  SELECT c.MaOrder, c.STT, c.TrangThai, c.LyDo, c.SoLuong, m.TenMon,
         l.MaNV AS MaNVPhuTrach, nv.HoTen AS TenPhucVu,
         (SELECT group_concat(b.SoBan, '+') FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = p.MaLuot AND lb.DenLuc IS NULL) AS CacBan
  FROM ChiTietOrder c
  JOIN PhieuOrder p ON p.MaOrder = c.MaOrder
  JOIN LuotPhucVu l ON l.MaLuot = p.MaLuot
  JOIN NhanVien nv ON nv.MaNV = l.MaNV
  JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE c.MaOrder = ? AND c.STT = ? AND c.NoiCheBien = ?`);
// Chỉ đổi khi vẫn đúng trạng thái cũ (tránh ghi đè khi 2 người cùng bấm)
const doiTrangThai = db.prepare(`
  UPDATE ChiTietOrder SET TrangThai = ? WHERE MaOrder = ? AND STT = ? AND TrangThai = ?`);
const ghiLichSu = db.prepare(`
  INSERT INTO LichSuTrangThaiMon (MaOrder, STT, TrangThaiCu, TrangThaiMoi, MaNV, LyDo)
  VALUES (?, ?, ?, ?, ?, ?)`);

const layNoiCheBienMon = db.prepare(`
  SELECT d.NoiCheBien, m.TenMon FROM MonAn m JOIN DanhMuc d ON d.MaDM = m.MaDM WHERE m.MaMon = ?`);
const banLai = db.prepare('UPDATE MonAn SET ConPhucVu = 1 WHERE MaMon = ? AND ConPhucVu = 0');

// Đổi trạng thái cả loạt trong 1 transaction: kiểm tra hết rồi mới ghi, sai 1 dòng thì không đổi dòng nào.
// immediate: khóa ghi từ đầu để không ai chen vào giữa lúc kiểm tra và lúc sửa.
const giaoDichDoi = db.transaction((noi, dsDong, buoc, maNV, lyDoLichSu) => {
  const dsHang = [];
  for (const { maOrder, stt } of dsDong) {
    const hang = layDong.get(maOrder, stt, noi);
    if (!hang || !buoc.cu.includes(hang.TrangThai)) return null;
    dsHang.push(hang);
  }
  for (const hang of dsHang) {
    doiTrangThai.run(buoc.moi, hang.MaOrder, hang.STT, hang.TrangThai);
    // Đồng ý hủy ghi lại lý do hủy của phục vụ; các bước khác dùng lý do truyền vào
    ghiLichSu.run(hang.MaOrder, hang.STT, hang.TrangThai, buoc.moi, maNV,
      buoc.moi === 'DaHuy' ? hang.LyDo : lyDoLichSu);
  }
  return dsHang;
});

// Bước đổi trạng thái được phép ở từng nơi
function cacBuoc(noi) {
  return {
    'dong-y-huy': { cu: ['ChoHuy'], moi: 'DaHuy' },
    'tu-choi': { cu: ['ChoHuy'], moi: 'DangChuanBi' },
    'san-sang': { cu: noi === 'Bep' ? ['DangChuanBi'] : ['DaDat', 'DangChuanBi'], moi: 'SanSang' },
    // Quầy rót xong là có luôn, không có bước "bắt đầu làm"
    ...(noi === 'Bep' ? { 'bat-dau': { cu: ['DaDat'], moi: 'DangChuanBi' } } : {}),
  };
}

// Chỉ nhận chuỗi toàn chữ số
const soNguyen = (chuoi) => (/^\d+$/.test(chuoi) && Number.isSafeInteger(Number(chuoi)) ? Number(chuoi) : null);

// "12-3" → { maOrder: 12, stt: 3 }; trả null nếu có phần tử sai hoặc không có phần tử nào
function docDsDong(giaTri) {
  const ds = [].concat(giaTri || []);
  const khoa = new Set();
  const dsDong = [];
  for (const chuoi of ds) {
    const kq = /^(\d+)-(\d+)$/.exec(String(chuoi));
    if (!kq || khoa.has(kq[0])) return null;
    khoa.add(kq[0]);
    dsDong.push({ maOrder: Number(kq[1]), stt: Number(kq[2]) });
  }
  return dsDong.length ? dsDong : null;
}

function taoRouter(noi) {
  const router = express.Router();
  const laBep = noi === 'Bep';
  const goc = laBep ? '/bep' : '/quay';
  const phongNoi = laBep ? 'bep' : 'quay';
  const BUOC = cacBuoc(noi);

  router.use(requireRole(noi));

  const nhanDong = (d) => ({ ...d, ChoLau: d.TrangThai !== 'SanSang' && d.SoPhut > PHUT_CHO_LAU });

  function duLieuHangDoi(cach) {
    const dsDong = layHangDoi.all(noi).map(nhanDong);
    const duLieu = { noi, laBep, goc, cach, PHUT_CHO_LAU };
    if (laBep) {
      duLieu.cot = [
        { tieuDe: 'Chờ làm', trangThai: 'DaDat', mau: '#34405a', rong: 'Không có món chờ.' },
        { tieuDe: 'Đang làm', trangThai: 'DangChuanBi', mau: '#b07a00', rong: 'Chưa làm món nào.' },
        { tieuDe: 'Yêu cầu hủy', trangThai: 'ChoHuy', mau: '#c4321f', rong: 'Không có yêu cầu hủy.' },
        { tieuDe: 'Sẵn sàng · chờ mang ra', trangThai: 'SanSang', mau: '#1b6b45', rong: 'Chưa có món xong.' },
      ].map((c) => ({ ...c, dsDong: dsDong.filter((d) => d.TrangThai === c.trangThai) }));
      return duLieu;
    }
    // Quầy: đồ uống chờ rót gộp theo bàn (bàn mới lên trước) hoặc theo loại
    const canRot = dsDong.filter((d) => d.TrangThai === 'DaDat' || d.TrangThai === 'DangChuanBi');
    const theoBan = new Map();
    const theoLoai = new Map();
    for (const d of canRot) {
      if (!theoBan.has(d.CacBan)) theoBan.set(d.CacBan, []);
      theoBan.get(d.CacBan).push(d);
      if (!theoLoai.has(d.TenMon)) theoLoai.set(d.TenMon, []);
      theoLoai.get(d.TenMon).push(d);
    }
    duLieu.dsBan = [...theoBan].map(([cacBan, dong]) => ({
      cacBan, dong,
      soPhutMax: Math.max(...dong.map((d) => d.SoPhut)),
      banMoi: dong.some((d) => d.LaPhieuDau),
    })).sort((a, b) => (b.banMoi - a.banMoi) || (b.soPhutMax - a.soPhutMax));
    duLieu.dsLoai = [...theoLoai].map(([tenMon, dong]) => ({
      tenMon, dong, tong: dong.reduce((t, d) => t + d.SoLuong, 0),
    })).sort((a, b) => b.tong - a.tong);
    duLieu.soCanRot = canRot.length;
    duLieu.daRot = dsDong.filter((d) => d.TrangThai === 'SanSang');
    duLieu.dsHuy = dsDong.filter((d) => d.TrangThai === 'ChoHuy');
    return duLieu;
  }

  const cachXem = (req) => (req.query.cach === 'loai' ? 'loai' : 'ban');

  const dsMonKemAnh = () => layDsMon.all(noi).map((m) => ({ ...m, AnhMon: anhMon(m.MaMon) }));

  router.get('/', (req, res) => {
    const tab = req.query.tab === 'mon' ? 'mon' : 'hang-doi';
    res.render('bep/index', {
      tieuDe: laBep ? 'Bếp' : 'Quầy bia',
      noi, laBep, goc, tab, cach: cachXem(req),
      ...(tab === 'mon' ? { dsMon: dsMonKemAnh() } : duLieuHangDoi(cachXem(req))),
    });
  });

  // Hai vùng để trình duyệt tải lại khi có sự kiện
  router.get('/hang-doi', (req, res) => res.render('bep/_hang-doi', duLieuHangDoi(cachXem(req))));
  router.get('/mon-an', (req, res) => res.render('bep/_mon-an', { noi, laBep, goc, dsMon: dsMonKemAnh() }));

  const traLoi = (res, trangThai, loai, thongBao) => res.status(trangThai).json({ loai, thongBao });
  const DA_DOI = 'Dữ liệu đã thay đổi, vui lòng tải lại';

  router.post('/mon/:hanhDong', (req, res) => {
    const buoc = BUOC[req.params.hanhDong];
    const dsDong = docDsDong(req.body?.dong);
    if (!buoc || !dsDong) return traLoi(res, 400, 'danger', 'Yêu cầu không hợp lệ');

    let lyDo = null;
    if (req.params.hanhDong === 'tu-choi') {
      lyDo = (typeof req.body?.lyDo === 'string' ? req.body.lyDo.trim().slice(0, 200) : '') || 'Khác';
      lyDo = 'Từ chối hủy: ' + lyDo;
    }

    const dsHang = giaoDichDoi.immediate(noi, dsDong, buoc, req.session.nguoiDung.MaNV, lyDo);
    if (!dsHang) return traLoi(res, 409, 'warning', DA_DOI);

    // Chỉ phát sự kiện sau khi đã ghi CSDL thành công: báo phục vụ phụ trách, quản lý và máy cùng nơi
    const phong = ['quan-ly', phongNoi, ...new Set(dsHang.map((h) => 'phuc-vu:' + h.MaNVPhuTrach))];
    req.app.get('io').to(phong).emit('item:status', {
      dong: dsHang.map((h) => ({ maOrder: h.MaOrder, stt: h.STT, trangThai: buoc.moi })),
    });

    const h = dsHang[0];
    const mon = dsHang.length === 1 ? `${h.TenMon} – Bàn ${h.CacBan}` : `${dsHang.length} món`;
    const noiDung = {
      'bat-dau': `Đã nhận làm ${mon}.`,
      'san-sang': `Đã báo ${h.TenPhucVu}: ${mon} sẵn sàng.`,
      'dong-y-huy': `Đã hủy ${mon}, đã báo ${h.TenPhucVu}.`,
      'tu-choi': `Từ chối hủy ${mon}. Đã báo ${h.TenPhucVu}.`,
    }[req.params.hanhDong];
    res.json({ loai: 'success', thongBao: noiDung });
  });

  // Hết món, bán lại: chỉ món của nơi mình (R8)
  function laMonCuaNoi(req, res) {
    const maMon = soNguyen(String(req.body?.maMon || ''));
    const mon = maMon && layNoiCheBienMon.get(maMon);
    if (!mon || mon.NoiCheBien !== noi) {
      traLoi(res, 404, 'danger', 'Không tìm thấy món');
      return null;
    }
    return { maMon, tenMon: mon.TenMon };
  }

  router.post('/het-mon', (req, res) => {
    const mon = laMonCuaNoi(req, res);
    if (!mon) return;
    const dsAnhHuong = danhDauHetMon(mon.maMon, req.session.nguoiDung.MaNV);
    if (!dsAnhHuong) return traLoi(res, 409, 'warning', DA_DOI);
    const phong = ['quan-ly', phongNoi, ...dsAnhHuong.map((d) => 'phuc-vu:' + d.maNVPhuTrach)];
    req.app.get('io').to(phong).emit('item:unavailable', { maMon: mon.maMon });
    res.json({ loai: 'success', thongBao: `Hết ${mon.tenMon}. ${dsAnhHuong.length} phiếu chuyển Hết món, đã báo phục vụ.` });
  });

  router.post('/ban-lai', (req, res) => {
    const mon = laMonCuaNoi(req, res);
    if (!mon) return;
    if (!banLai.run(mon.maMon).changes) return traLoi(res, 409, 'warning', DA_DOI);
    req.app.get('io').to(['quan-ly', phongNoi]).emit('item:unavailable', { maMon: mon.maMon });
    res.json({ loai: 'success', thongBao: `${mon.tenMon} bán lại, đã hiện trong thực đơn.` });
  });

  return router;
}

module.exports = taoRouter;
