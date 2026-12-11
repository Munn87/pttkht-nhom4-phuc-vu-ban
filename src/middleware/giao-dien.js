// Phần giao diện dùng chung: menu theo vai trò, thông báo một lần, hàm hiển thị.
//
// Hàm dùng được trong MỌI view EJS (app.js gán vào app.locals) và trong code server (require file này):
//   dinhDangTien(150000)          → "150.000đ"
//   tenVaiTro('PhucVu')           → "Phục vụ"
//   tenTrangThaiBan('ChoDon')     → "Chờ dọn"
//   tenTrangThaiMon('DangChuanBi')→ "Đang làm"
//   tenTrangThaiLuot('ChoThanhToan') → "Chờ thanh toán"
//
// Biến tùy chọn route truyền vào res.render để dùng khung điện thoại:
//   quayLai: '/phuc-vu'      → hiện nút ← ở thanh trên
//   phuDe: 'Ca tối · Khu A'  → dòng chữ nhỏ dưới tiêu đề (mặc định là tên vai trò)
//   soChuaDoc: 2             → số đỏ trên mục Thông báo (với Phục vụ, ganGiaoDien tự đếm số thông báo chưa xem;
//                              trình duyệt tự cập nhật số này qua /phuc-vu/thong-bao/chua-xem, xem js/chuong-thong-bao.js)
//
// Thông báo một lần (hiện ở đầu trang tiếp theo rồi tự mất):
//   req.session.thongBao = { loai: 'success', noiDung: 'Đã lưu' };   // loai: success | danger | warning | info
//   res.redirect('/...');

const MENU = {
  PhucVu: [
    { duongDan: '/phuc-vu', ten: 'Sơ đồ bàn' },
    { duongDan: '/phuc-vu/ban-giao-ca', ten: 'Bàn giao ca' },
  ],
  Bep: [{ duongDan: '/bep', ten: 'Hàng đợi bếp' }],
  Quay: [{ duongDan: '/quay', ten: 'Hàng đợi quầy' }],
  ThuNgan: [{ duongDan: '/thu-ngan', ten: 'Thu ngân' }],
  DonBan: [{ duongDan: '/don-ban', ten: 'Bàn chờ dọn' }],
  QuanLy: [
    { duongDan: '/quan-ly', ten: 'Tổng quan' },
    { duongDan: '/phuc-vu', ten: 'Sơ đồ bàn' },
    { duongDan: '/quan-ly/phan-cong', ten: 'Phân công ca' },
    { duongDan: '/quan-ly/mon', ten: 'Thực đơn' },
    { duongDan: '/quan-ly/nhan-vien', ten: 'Nhân viên' },
    { duongDan: '/phuc-vu/ban-giao-ca', ten: 'Bàn giao ca' },
    { duongDan: '/quan-ly/su-co', ten: 'Sự cố' },
    { duongDan: '/quan-ly/bao-cao', ten: 'Báo cáo' },
  ],
};

// Thanh điều hướng dưới cho điện thoại (chỉ hiện ở màn hẹp, vai trò có khung điện thoại).
// sapCo: true = route chưa có, hiện mờ "Sắp có"; module phụ trách xóa cờ khi làm xong route.
const THANH_DUOI = {
  PhucVu: [
    { duongDan: '/phuc-vu', ten: 'Bàn', bieuTuong: 'ban' },
    { duongDan: '/phuc-vu/thong-bao', ten: 'Thông báo', bieuTuong: 'chuong' },
    { duongDan: '/phuc-vu/ban-giao-ca', ten: 'Bàn giao ca', bieuTuong: 'doi-ca' },
  ],
  DonBan: [],
};

const TEN_VAI_TRO = {
  PhucVu: 'Phục vụ',
  Bep: 'Bếp',
  Quay: 'Quầy bia',
  ThuNgan: 'Thu ngân',
  DonBan: 'Dọn bàn',
  QuanLy: 'Quản lý',
};

const TEN_TRANG_THAI_BAN = {
  Trong: 'Trống',
  CoKhach: 'Có khách',
  ChoThanhToan: 'Chờ thanh toán',
  ChoDon: 'Chờ dọn',
};

const TEN_TRANG_THAI_MON = {
  DaDat: 'Đã đặt',
  DangChuanBi: 'Đang làm',
  SanSang: 'Sẵn sàng',
  DaPhucVu: 'Đã phục vụ',
  ChoHuy: 'Chờ hủy',
  DaHuy: 'Đã hủy',
  KhongPhucVu: 'Hết món',
  TraLai: 'Trả lại',
};

const TEN_TRANG_THAI_LUOT = {
  DangPhucVu: 'Đang phục vụ',
  ChoThanhToan: 'Chờ thanh toán',
  DaThanhToan: 'Đã thanh toán',
  DaDong: 'Đã đóng',
  BoVe: 'Khách bỏ về',
};

const LOAI_THONG_BAO = ['success', 'danger', 'warning', 'info'];

const db = require('../db');
const { demSuCoMoi } = require('../nghiep-vu/tong-quan');
// Thông báo chưa xem của phục vụ: cùng điều kiện với layThongBao trong routes/order.js, chỉ lấy MaLS > mốc đã xem
const demThongBaoChuaXem = db.prepare(`
  SELECT COUNT(*) AS So FROM LichSuTrangThaiMon h
       JOIN PhieuOrder p ON p.MaOrder = h.MaOrder JOIN LuotPhucVu l ON l.MaLuot = p.MaLuot
  WHERE h.MaLS > ?
    AND (h.TrangThaiMoi IN ('SanSang', 'KhongPhucVu') OR (h.TrangThaiCu = 'ChoHuy' AND h.TrangThaiMoi IN ('DaHuy', 'DangChuanBi')))
    AND l.TrangThai NOT IN ('DaDong', 'BoVe') AND l.MaNV = ?`);
// Thông báo chưa xem mới nhất, để hiện thông báo nổi khi số đỏ tăng (cùng điều kiện như trên)
const layThongBaoMoiNhat = db.prepare(`
  SELECT h.TrangThaiCu, h.TrangThaiMoi, m.TenMon,
         (SELECT group_concat(b.SoBan, '+') FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = l.MaLuot AND lb.DenLuc IS NULL) AS CacBan
  FROM LichSuTrangThaiMon h
       JOIN ChiTietOrder c ON c.MaOrder = h.MaOrder AND c.STT = h.STT
       JOIN PhieuOrder p ON p.MaOrder = c.MaOrder JOIN LuotPhucVu l ON l.MaLuot = p.MaLuot
       JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE h.MaLS > ?
    AND (h.TrangThaiMoi IN ('SanSang', 'KhongPhucVu') OR (h.TrangThaiCu = 'ChoHuy' AND h.TrangThaiMoi IN ('DaHuy', 'DangChuanBi')))
    AND l.TrangThai NOT IN ('DaDong', 'BoVe') AND l.MaNV = ?
  ORDER BY h.MaLS DESC LIMIT 1`);
const TIEU_DE_THONG_BAO = { SanSang: 'Món sẵn sàng', KhongPhucVu: 'Hết món', DaHuy: 'Đồng ý hủy', DangChuanBi: 'Từ chối hủy' };

// Số thông báo chưa xem của phục vụ và tiêu đề cái mới nhất (null nếu không có)
function thongBaoChuaXem(req) {
  const nguoiDung = req.session.nguoiDung;
  if (nguoiDung?.VaiTro !== 'PhucVu') return { so: 0, tieuDe: null };
  const daXem = req.session.thongBaoDaXem || 0;
  const so = demThongBaoChuaXem.get(daXem, nguoiDung.MaNV).So;
  const t = so ? layThongBaoMoiNhat.get(daXem, nguoiDung.MaNV) : null;
  return {
    so,
    tieuDe: t && `${TIEU_DE_THONG_BAO[t.TrangThaiMoi]} · Bàn ${t.CacBan || '?'}: ${t.TenMon}`,
  };
}

// Tiền là số nguyên VNĐ; dấu chấm ngăn cách hàng nghìn
function dinhDangTien(soTien) {
  const so = Math.trunc(Number(soTien) || 0);
  const chuoi = String(Math.abs(so)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (so < 0 ? '-' : '') + chuoi + 'đ';
}

const tenVaiTro = (ma) => TEN_VAI_TRO[ma] || ma;
const tenTrangThaiBan = (ma) => TEN_TRANG_THAI_BAN[ma] || ma;
const tenTrangThaiMon = (ma) => TEN_TRANG_THAI_MON[ma] || ma;
const tenTrangThaiLuot = (ma) => TEN_TRANG_THAI_LUOT[ma] || ma;

// Mục menu đang mở: mục có đường dẫn dài nhất khớp với trang hiện tại
// (ở /phuc-vu/ban-giao-ca thì tô "Bàn giao ca", không tô "Sơ đồ bàn")
function timMucDangMo(menu, duongDan) {
  let mucDangMo = null;
  for (const muc of menu) {
    const khop = duongDan === muc.duongDan || duongDan.startsWith(muc.duongDan + '/');
    if (khop && (!mucDangMo || muc.duongDan.length > mucDangMo.length)) {
      mucDangMo = muc.duongDan;
    }
  }
  return mucDangMo;
}

// Gắn sau session và ganNguoiDung
function ganGiaoDien(req, res, next) {
  const nguoiDung = req.session.nguoiDung;
  const menu = nguoiDung ? MENU[nguoiDung.VaiTro] || [] : [];
  // Số đỏ trên mục Sự cố của quản lý: số sự cố chưa ai nhận
  res.locals.menu = nguoiDung?.VaiTro === 'QuanLy'
    ? menu.map((muc) => (muc.duongDan === '/quan-ly/su-co' ? { ...muc, so: demSuCoMoi() } : muc))
    : menu;
  res.locals.mucDangMo = timMucDangMo(menu, req.path);
  // Quản lý trên máy tính: menu dọc bên trái thay cho menu ngang (xem partials/dau-trang, cuoi-trang)
  res.locals.menuDoc = nguoiDung?.VaiTro === 'QuanLy';

  // Khung điện thoại: thanh trên gọn + thanh dưới (xem partials/dau-trang, cuoi-trang)
  const thanhDuoi = nguoiDung ? THANH_DUOI[nguoiDung.VaiTro] : undefined;
  res.locals.khungDienThoai = Boolean(thanhDuoi);
  res.locals.thanhDuoi = thanhDuoi || [];
  res.locals.mucThanhDuoi = timMucDangMo(res.locals.thanhDuoi, req.path);
  // Số đỏ trên mục Thông báo: số thông báo chưa xem của lượt mình phụ trách (B11); mở trang Thông báo thì về 0
  res.locals.soChuaDoc = nguoiDung?.VaiTro === 'PhucVu'
    ? demThongBaoChuaXem.get(req.session.thongBaoDaXem || 0, nguoiDung.MaNV).So : 0;
  res.locals.laPhucVu = nguoiDung?.VaiTro === 'PhucVu';

  // Thông báo một lần: đọc ra rồi xóa khỏi session
  const thongBao = req.session.thongBao;
  res.locals.thongBao = null;
  if (thongBao) {
    delete req.session.thongBao;
    res.locals.thongBao = {
      loai: LOAI_THONG_BAO.includes(thongBao.loai) ? thongBao.loai : 'info',
      noiDung: thongBao.noiDung,
    };
  }
  next();
}

module.exports = {
  ganGiaoDien,
  thongBaoChuaXem,
  dinhDangTien,
  tenVaiTro,
  tenTrangThaiBan,
  tenTrangThaiMon,
  tenTrangThaiLuot,
};
