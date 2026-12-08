// Phần giao diện dùng chung: menu theo vai trò, thông báo một lần, hàm hiển thị.
//
// Hàm dùng được trong MỌI view EJS (app.js gán vào app.locals) và trong code server (require file này):
//   dinhDangTien(150000)          → "150.000đ"
//   tenVaiTro('PhucVu')           → "Phục vụ"
//   tenTrangThaiBan('ChoDon')     → "Chờ dọn"
//   tenTrangThaiMon('DangChuanBi')→ "Đang chuẩn bị"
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
    { duongDan: '/phuc-vu', ten: 'Sơ đồ bàn' },
    { duongDan: '/quan-ly/phan-cong', ten: 'Phân công ca' },
    { duongDan: '/quan-ly/mon', ten: 'Món ăn' },
    { duongDan: '/phuc-vu/ban-giao-ca', ten: 'Bàn giao ca' },
    { duongDan: '/quan-ly/bao-cao', ten: 'Báo cáo' },
  ],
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
  DangChuanBi: 'Đang chuẩn bị',
  SanSang: 'Sẵn sàng',
  DaPhucVu: 'Đã phục vụ',
  ChoHuy: 'Chờ hủy',
  DaHuy: 'Đã hủy',
  KhongPhucVu: 'Không phục vụ được',
  TraLai: 'Trả lại',
};

const LOAI_THONG_BAO = ['success', 'danger', 'warning', 'info'];

// Tiền là số nguyên VNĐ; dấu chấm ngăn cách hàng nghìn
function dinhDangTien(soTien) {
  const so = Math.trunc(Number(soTien) || 0);
  const chuoi = String(Math.abs(so)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (so < 0 ? '-' : '') + chuoi + 'đ';
}

const tenVaiTro = (ma) => TEN_VAI_TRO[ma] || ma;
const tenTrangThaiBan = (ma) => TEN_TRANG_THAI_BAN[ma] || ma;
const tenTrangThaiMon = (ma) => TEN_TRANG_THAI_MON[ma] || ma;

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
  res.locals.menu = menu;
  res.locals.mucDangMo = timMucDangMo(menu, req.path);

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
  dinhDangTien,
  tenVaiTro,
  tenTrangThaiBan,
  tenTrangThaiMon,
};
