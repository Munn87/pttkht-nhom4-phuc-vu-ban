// Hết món (R8, UC14). Dùng chung cho quản lý (/quan-ly/mon) và bếp, quầy.
//
//   const { danhDauHetMon } = require('../nghiep-vu/het-mon');
//   const dsAnhHuong = danhDauHetMon(maMon, req.session.nguoiDung.MaNV);
//
// Trả null nếu món không còn ở trạng thái "còn phục vụ" (không ghi gì);
// ngược lại trả các dòng vừa chuyển KhongPhucVu: { maOrder, stt, maLuot, maNVPhuTrach, noiCheBien }.
// Nơi gọi tự lo: kiểm tra quyền (bếp, quầy chỉ báo món của mình) và phát item:unavailable sau khi hàm trả về.
const db = require('../db');

const tatMon = db.prepare('UPDATE MonAn SET ConPhucVu = 0 WHERE MaMon = ? AND ConPhucVu = 1');
const layDongCho = db.prepare(`
  SELECT c.MaOrder AS maOrder, c.STT AS stt, c.NoiCheBien AS noiCheBien,
         p.MaLuot AS maLuot, l.MaNV AS maNVPhuTrach
  FROM ChiTietOrder c
  JOIN PhieuOrder p ON p.MaOrder = c.MaOrder
  JOIN LuotPhucVu l ON l.MaLuot = p.MaLuot
  WHERE c.MaMon = ? AND c.TrangThai = 'DaDat'`);
const doiTrangThai = db.prepare(`
  UPDATE ChiTietOrder SET TrangThai = 'KhongPhucVu', LyDo = 'Hết món'
  WHERE MaOrder = ? AND STT = ? AND TrangThai = 'DaDat'`);
const ghiLichSu = db.prepare(`
  INSERT INTO LichSuTrangThaiMon (MaOrder, STT, TrangThaiCu, TrangThaiMoi, MaNV, LyDo)
  VALUES (?, ?, 'DaDat', 'KhongPhucVu', ?, 'Hết món')`);

// Chỉ món chưa làm (DaDat) bị chuyển; món DangChuanBi, SanSang giữ nguyên
const giaoDich = db.transaction((maMon, maNV) => {
  if (tatMon.run(maMon).changes === 0) return null;
  const dsDong = layDongCho.all(maMon);
  for (const d of dsDong) {
    doiTrangThai.run(d.maOrder, d.stt);
    ghiLichSu.run(d.maOrder, d.stt, maNV);
  }
  return dsDong;
});

// immediate: khóa ghi ngay từ đầu để không ai chen vào giữa lúc đọc và lúc sửa
module.exports = { danhDauHetMon: (maMon, maNV) => giaoDich.immediate(maMon, maNV) };
