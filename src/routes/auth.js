// Đăng nhập, đăng xuất (B1, UC01)
const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db');
const { trangChinhTheoVaiTro } = require('../middleware/auth');

const router = express.Router();

const LOI_DANG_NHAP = 'Sai tên đăng nhập hoặc mật khẩu';

const timTaiKhoan = db.prepare(`
  SELECT tk.TenDangNhap, tk.MatKhauHash, nv.MaNV, nv.HoTen, nv.VaiTro, nv.TrangThai
  FROM TaiKhoan tk
  JOIN NhanVien nv ON nv.MaNV = tk.MaNV
  WHERE tk.TenDangNhap = ?
`);

function hienFormDangNhap(res, tenDangNhap, loi, maTrangThai = 200) {
  res.status(maTrangThai).render('auth/dang-nhap', { tieuDe: 'Đăng nhập', tenDangNhap, loi });
}

router.get('/', (req, res) => {
  if (req.session.nguoiDung) {
    return res.redirect(trangChinhTheoVaiTro(req.session.nguoiDung.VaiTro));
  }
  res.redirect('/login');
});

router.get('/login', (req, res) => {
  if (req.session.nguoiDung) {
    return res.redirect(trangChinhTheoVaiTro(req.session.nguoiDung.VaiTro));
  }
  hienFormDangNhap(res, '', null);
});

router.post('/login', async (req, res, next) => {
  // Express 5: không có body thì req.body là undefined; gửi một trường nhiều lần thì thành mảng
  const tenDangNhap = typeof req.body?.tenDangNhap === 'string' ? req.body.tenDangNhap.trim() : '';
  const matKhau = typeof req.body?.matKhau === 'string' ? req.body.matKhau : '';

  if (!tenDangNhap || !matKhau) {
    return hienFormDangNhap(res, tenDangNhap, 'Vui lòng nhập tên đăng nhập và mật khẩu', 400);
  }

  const taiKhoan = timTaiKhoan.get(tenDangNhap);
  const dungMatKhau = taiKhoan ? await bcrypt.compare(matKhau, taiKhoan.MatKhauHash) : false;

  // Chỉ nhân viên đang làm được đăng nhập (D13). Mọi trường hợp sai đều báo cùng một câu
  // để người ngoài không dò được tên đăng nhập nào có thật.
  if (!dungMatKhau || taiKhoan.TrangThai !== 'DangLam') {
    return hienFormDangNhap(res, tenDangNhap, LOI_DANG_NHAP, 401);
  }

  // Tạo session mới khi đăng nhập để chống chiếm phiên (session fixation)
  req.session.regenerate((loi) => {
    if (loi) return next(loi);
    req.session.nguoiDung = {
      MaNV: taiKhoan.MaNV,
      HoTen: taiKhoan.HoTen,
      VaiTro: taiKhoan.VaiTro,
      TenDangNhap: taiKhoan.TenDangNhap,
    };
    req.session.save((loiLuu) => {
      if (loiLuu) return next(loiLuu);
      res.redirect(trangChinhTheoVaiTro(taiKhoan.VaiTro));
    });
  });
});

router.post('/logout', (req, res, next) => {
  req.session.destroy((loi) => {
    if (loi) return next(loi);
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
});

module.exports = router;
