// Nhân viên và tài khoản (UC22, theo bản thiết kế). Gắn trong routes/quan-ly.js ở /quan-ly/nhan-vien,
// nên đã qua requireRole('QuanLy'). Không xóa nhân viên: nghỉ việc thì đổi TrangThai để giữ lịch sử.
const router = require('express').Router();
const bcrypt = require('bcrypt');
const db = require('../db');
const { tenVaiTro } = require('../middleware/giao-dien');

const url = '/quan-ly/nhan-vien';
const MAT_KHAU_MAC_DINH = '123456';
const VAI_TRO = ['PhucVu', 'Bep', 'Quay', 'ThuNgan', 'DonBan', 'QuanLy'];
// Tên đăng nhập gợi ý khi thêm: phucvu, phucvu2…
const GOC_TAI_KHOAN = { PhucVu: 'phucvu', Bep: 'bep', Quay: 'quay', ThuNgan: 'thungan', DonBan: 'donban', QuanLy: 'quanly' };
const DA_DOI = 'Dữ liệu đã thay đổi, vui lòng tải lại';

const layDanhSach = db.prepare(`
  SELECT nv.MaNV, nv.HoTen, nv.SDT, nv.VaiTro, nv.NgayVaoLam, nv.TrangThai, tk.TenDangNhap
  FROM NhanVien nv LEFT JOIN TaiKhoan tk ON tk.MaNV = nv.MaNV
  ORDER BY nv.TrangThai = 'NghiViec',
           CASE nv.VaiTro WHEN 'PhucVu' THEN 1 WHEN 'Bep' THEN 2 WHEN 'Quay' THEN 3
                WHEN 'ThuNgan' THEN 4 WHEN 'DonBan' THEN 5 ELSE 6 END,
           nv.MaNV`);
const layNhanVien = db.prepare('SELECT * FROM NhanVien WHERE MaNV = ?');
const coTaiKhoan = db.prepare('SELECT 1 FROM TaiKhoan WHERE TenDangNhap = ?');
const themNhanVien = db.prepare('INSERT INTO NhanVien (HoTen, SDT, VaiTro, NgayVaoLam) VALUES (?, ?, ?, ?)');
const themTaiKhoan = db.prepare('INSERT INTO TaiKhoan (TenDangNhap, MatKhauHash, MaNV) VALUES (?, ?, ?)');
const suaNhanVien = db.prepare(`
  UPDATE NhanVien SET HoTen = ?, SDT = ?, VaiTro = ?, NgayVaoLam = ? WHERE MaNV = ? AND VaiTro = ?`);
const datMatKhau = db.prepare('UPDATE TaiKhoan SET MatKhauHash = ? WHERE MaNV = ?');
const doiTrangThai = db.prepare('UPDATE NhanVien SET TrangThai = ? WHERE MaNV = ? AND TrangThai = ?');
const boCaTuHomNay = db.prepare(`DELETE FROM PhanCong WHERE MaNV = ? AND NgayLam >= date('now', 'localtime')`);
// Lượt chưa đóng đang giao cho nhân viên: phải bàn giao ca trước khi nghỉ hoặc đổi vai trò
const layLuotDo = db.prepare(`
  SELECT (SELECT group_concat(b.SoBan, '+') FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = l.MaLuot AND lb.DenLuc IS NULL) AS CacBan
  FROM LuotPhucVu l
  WHERE l.MaNV = ? AND l.TrangThai IN ('DangPhucVu', 'ChoThanhToan', 'DaThanhToan')`);
const banDangGiu = (maNV) => layLuotDo.all(maNV).map((l) => l.CacBan).join(', ');
const layNgay = db.prepare('SELECT date(?) AS d');

function bao(req, res, loai, noiDung) {
  req.session.thongBao = { loai, noiDung };
  res.redirect(303, url);
}

// Dữ liệu trang. form: null | { maNV (null khi thêm), nhap, loi }; hoi: { loai: 'mat-khau' | 'nghi', maNV }
function hienTrang(req, res, { form = null, hoi = null } = {}) {
  const ds = layDanhSach.all();
  const daDung = new Set(ds.map((n) => n.TenDangNhap));
  const goiY = Object.fromEntries(VAI_TRO.map((v) => {
    let so = 1;
    let ten = GOC_TAI_KHOAN[v];
    while (daDung.has(ten)) ten = GOC_TAI_KHOAN[v] + ++so;
    return [v, ten];
  }));
  if (hoi?.loai === 'nghi') hoi.banGiu = banDangGiu(hoi.maNV);
  res.status(form?.loi ? 400 : 200).render('quan-ly/nhan-vien', {
    tieuDe: 'Nhân viên', url, ds, form, hoi, goiY, VAI_TRO, maToi: req.session.nguoiDung.MaNV,
  });
}

// Kiểm tra ở server; nhap giữ nguyên chữ đã gõ để hiện lại
function docForm(body = {}) {
  const chu = (ten) => String(body[ten] ?? '').trim();
  const nhap = {
    HoTen: chu('HoTen'), SDT: chu('SDT'), NgayVaoLam: chu('NgayVaoLam'),
    VaiTro: chu('VaiTro'), TenDangNhap: chu('TenDangNhap').toLowerCase(),
  };
  let loi = null;
  if (!nhap.HoTen || nhap.HoTen.length > 100) loi = 'Nhập họ tên (tối đa 100 ký tự).';
  else if (nhap.SDT && !/^\d{8,15}$/.test(nhap.SDT)) loi = 'Số điện thoại chỉ gồm 8–15 chữ số.';
  else if (nhap.NgayVaoLam && layNgay.get(nhap.NgayVaoLam).d !== nhap.NgayVaoLam) loi = 'Ngày vào làm không hợp lệ.';
  else if (!VAI_TRO.includes(nhap.VaiTro)) loi = 'Chọn vai trò.';
  return { nhap, loi };
}

const soNguyen = (v) => (/^\d+$/.test(String(v)) ? Number(v) : 0);

router.get('/', (req, res) => {
  const { them, sua, hoi, ma } = req.query;
  let form = null;
  if (them) form = { maNV: null, nhap: { VaiTro: 'PhucVu' } };
  const nv = sua && layNhanVien.get(soNguyen(sua));
  if (nv) form = { maNV: nv.MaNV, nhap: nv, vaiTroCu: nv.VaiTro };
  const hopLe = ['mat-khau', 'nghi'].includes(hoi) && soNguyen(ma);
  hienTrang(req, res, { form, hoi: hopLe ? { loai: hoi, maNV: soNguyen(ma) } : null });
});

const giaoDichThem = db.transaction((d, matKhauHash) => {
  if (coTaiKhoan.get(d.TenDangNhap)) return false;
  const maNV = themNhanVien.run(d.HoTen, d.SDT || null, d.VaiTro, d.NgayVaoLam || null).lastInsertRowid;
  themTaiKhoan.run(d.TenDangNhap, matKhauHash, maNV);
  return true;
});

router.post('/them', (req, res) => {
  const { nhap, loi } = docForm(req.body);
  const loiTen = !/^[a-z0-9_.]{3,30}$/.test(nhap.TenDangNhap) && 'Tên đăng nhập gồm 3–30 ký tự: chữ không dấu, số, dấu . hoặc _.';
  if (loi || loiTen) return hienTrang(req, res, { form: { maNV: null, nhap, loi: loi || loiTen } });
  if (!giaoDichThem.immediate(nhap, bcrypt.hashSync(MAT_KHAU_MAC_DINH, 10))) {
    return hienTrang(req, res, { form: { maNV: null, nhap, loi: 'Tên đăng nhập đã có người dùng.' } });
  }
  bao(req, res, 'success', `Đã thêm ${nhap.HoTen} (${tenVaiTro(nhap.VaiTro)}). Đăng nhập: ${nhap.TenDangNhap} / ${MAT_KHAU_MAC_DINH}.`);
});

const giaoDichSua = db.transaction((maNV, d, vaiTroCu, maToi) => {
  const cu = layNhanVien.get(maNV);
  if (!cu || cu.VaiTro !== vaiTroCu) return { loi: DA_DOI };
  const doiVaiTro = d.VaiTro !== cu.VaiTro;
  if (doiVaiTro && maNV === maToi) return { loi: 'Không tự đổi vai trò của mình được.' };
  const ban = doiVaiTro && banDangGiu(maNV);
  if (ban) return { loi: `Đang phụ trách bàn ${ban}. Bàn giao ca trước khi đổi vai trò.` };
  suaNhanVien.run(d.HoTen, d.SDT || null, d.VaiTro, d.NgayVaoLam || null, maNV, vaiTroCu);
  // Ca từ hôm nay gắn với vai trò cũ (khu, hàng trong lịch) nên bỏ, quản lý phân lại
  if (doiVaiTro) boCaTuHomNay.run(maNV);
  return { doiVaiTro };
});

router.post('/:maNV/sua', (req, res) => {
  const maNV = soNguyen(req.params.maNV);
  const { nhap, loi } = docForm(req.body);
  const vaiTroCu = String(req.body?.vaiTroCu ?? '');
  if (loi) return hienTrang(req, res, { form: { maNV, nhap, loi, vaiTroCu } });
  const kq = giaoDichSua.immediate(maNV, nhap, vaiTroCu, req.session.nguoiDung.MaNV);
  if (kq.loi) return hienTrang(req, res, { form: { maNV, nhap, loi: kq.loi, vaiTroCu } });
  bao(req, res, 'success', `Đã lưu thông tin ${nhap.HoTen}.` + (kq.doiVaiTro ? ' Các ca từ hôm nay đã bỏ, hãy phân lại.' : ''));
});

router.post('/:maNV/mat-khau', (req, res) => {
  const nv = layNhanVien.get(soNguyen(req.params.maNV));
  if (!nv || nv.TrangThai !== 'DangLam' || !datMatKhau.run(bcrypt.hashSync(MAT_KHAU_MAC_DINH, 10), nv.MaNV).changes) {
    return bao(req, res, 'danger', DA_DOI);
  }
  bao(req, res, 'success', `Đã đặt lại mật khẩu của ${nv.HoTen} về ${MAT_KHAU_MAC_DINH}.`);
});

const giaoDichNghi = db.transaction((maNV) => {
  const ban = banDangGiu(maNV);
  if (ban) return { loi: `Đang phụ trách bàn ${ban}. Bàn giao ca trước.` };
  if (!doiTrangThai.run('NghiViec', maNV, 'DangLam').changes) return { loi: DA_DOI };
  boCaTuHomNay.run(maNV);
  return {};
});

router.post('/:maNV/nghi-viec', (req, res) => {
  const maNV = soNguyen(req.params.maNV);
  const nv = layNhanVien.get(maNV);
  if (!nv) return bao(req, res, 'danger', DA_DOI);
  if (maNV === req.session.nguoiDung.MaNV) return bao(req, res, 'warning', 'Không tự cho mình nghỉ việc được.');
  const kq = giaoDichNghi.immediate(maNV);
  if (kq.loi) return bao(req, res, 'warning', kq.loi);
  bao(req, res, 'success', `Đã cho ${nv.HoTen} nghỉ việc. Lịch sử thao tác vẫn giữ nguyên.`);
});

router.post('/:maNV/di-lam-lai', (req, res) => {
  const nv = layNhanVien.get(soNguyen(req.params.maNV));
  if (!nv || !doiTrangThai.run('DangLam', nv.MaNV, 'NghiViec').changes) return bao(req, res, 'danger', DA_DOI);
  bao(req, res, 'success', `${nv.HoTen} đi làm lại, đăng nhập được như cũ.`);
});

module.exports = router;
