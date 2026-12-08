// Đăng nhập và phân quyền theo vai trò (B1, luật R6 kiểm tra ở server).
//
// Cách các module dùng:
//   const { requireRole } = require('../middleware/auth');
//   router.get('/bep', requireRole('Bep'), (req, res) => { ... });
//   router.post('/luot/:maLuot/goi-mon', requireRole('PhucVu', 'QuanLy'), ...);
// requireRole KHÔNG tự cho QuanLy qua: trang nào quản lý được vào thì ghi rõ 'QuanLy'.
// Người đang đăng nhập: req.session.nguoiDung = { MaNV, HoTen, VaiTro, TenDangNhap }
// (trong view EJS dùng biến nguoiDung).

const TRANG_CHINH = {
  PhucVu: '/phuc-vu',
  Bep: '/bep',
  Quay: '/quay',
  ThuNgan: '/thu-ngan',
  DonBan: '/don-ban',
  QuanLy: '/quan-ly',
};

function trangChinhTheoVaiTro(vaiTro) {
  return TRANG_CHINH[vaiTro] || '/login';
}

function requireLogin(req, res, next) {
  if (!req.session.nguoiDung) {
    return res.redirect('/login');
  }
  next();
}

function requireRole(...vaiTro) {
  return (req, res, next) => {
    const nguoiDung = req.session.nguoiDung;
    if (!nguoiDung) {
      return res.redirect('/login');
    }
    if (!vaiTro.includes(nguoiDung.VaiTro)) {
      return res.status(403).render('loi', {
        tieuDe: 'Không có quyền',
        thongBao: 'Bạn không có quyền vào trang này.',
      });
    }
    next();
  };
}

// Gán người đang đăng nhập cho mọi view
function ganNguoiDung(req, res, next) {
  res.locals.nguoiDung = req.session.nguoiDung || null;
  if (req.session.nguoiDung) {
    // Không cho trình duyệt lưu trang cần đăng nhập: đăng xuất rồi bấm Back sẽ không thấy lại dữ liệu
    res.set('Cache-Control', 'no-store');
  }
  next();
}

module.exports = { requireLogin, requireRole, ganNguoiDung, trangChinhTheoVaiTro };
