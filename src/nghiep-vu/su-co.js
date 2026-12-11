// Yêu cầu chăm sóc và phiếu sự cố (B13, UC16, UC17): tên hiển thị dùng chung cho phục vụ (/phuc-vu) và quản lý (/quan-ly/su-co).
//
//   const { TEN_LOAI_YC, TEN_TRANG_THAI_YC, CACH_XU_LY } = require('../nghiep-vu/su-co');

// Giá trị YeuCauSuCo.Loai → tên hiển thị (theo bản thiết kế)
const TEN_LOAI_YC = {
  ChamSoc: 'Chăm sóc (đá, cốc, khăn…)',
  SaiMon: 'Sai món',
  ThieuMon: 'Thiếu món',
  Cham: 'Món ra chậm',
  ChatLuong: 'Chất lượng món',
  Khac: 'Khác',
};

const TEN_TRANG_THAI_YC = { Moi: 'Mới', DangXuLy: 'Đang xử lý', DaXuLy: 'Đã xong' };

// Cách xử lý khi quản lý đóng phiếu sự cố, ghi vào YeuCauSuCo.CachXuLy.
// doiMon: món của phiếu chuyển TraLai (không tính tiền, R3); lamLai: tự gọi lại món đó, tính tiền một lần (P3).
const CACH_XU_LY = [
  { ten: 'Làm lại món', doiMon: true, lamLai: true },
  { ten: 'Trả món – không tính tiền', doiMon: true, lamLai: false },
  { ten: 'Giảm giá cho bàn', doiMon: false, lamLai: false },
  { ten: 'Đã xử lý tại chỗ (không bù trừ)', doiMon: false, lamLai: false },
];

module.exports = { TEN_LOAI_YC, TEN_TRANG_THAI_YC, CACH_XU_LY };
