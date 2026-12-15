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

const KHONG_BU_TRU = 'Đã xử lý tại chỗ (không bù trừ)';

// Cách xử lý khi quản lý đóng phiếu sự cố, ghi vào YeuCauSuCo.CachXuLy.
// doiMon: món của phiếu chuyển TraLai (không tính tiền, R3); lamLai: tự gọi lại món đó, tính tiền một lần (P3).
// giamGia: quản lý tự nhập mức % giảm giá cho bàn (1–100%), lưu vào CachXuLy và tự đồng bộ note + mức giảm sang Thu ngân.
const CACH_XU_LY = [
  { ten: 'Làm lại món', doiMon: true, lamLai: true, giamGia: false },
  { ten: 'Trả món – không tính tiền', doiMon: true, lamLai: false, giamGia: false },
  { ten: 'Giảm giá cho bàn', doiMon: false, lamLai: false, giamGia: true },
  { ten: KHONG_BU_TRU, doiMon: false, lamLai: false, giamGia: false },
];

const tenCachGiamGia = (pct) => `Giảm giá cho bàn (${pct}%)`;

// Đọc mức % giảm giá (1..100) từ chuỗi CachXuLy (giữ tương thích dữ liệu cũ 'Giảm giá cho bàn' -> 5%)
function mucGiamTuCachXuLy(cachXuLy) {
  if (!cachXuLy) return 0;
  if (cachXuLy === 'Giảm giá cho bàn') return 5;
  const kq = /^Giảm giá cho bàn \((\d{1,3})%\)$/.exec(String(cachXuLy).trim());
  if (!kq) return 0;
  const pct = Number(kq[1]);
  return pct >= 1 && pct <= 100 ? pct : 0;
}

// Tổng hợp phiếu sự cố (loại bỏ ChamSoc và phiếu ghi nhận 'Khách bỏ về') của một lượt phục vụ:
// - mucGiamDeXuat: mức % cao nhất Quản lý đã nhập duyệt giảm bù sự cố (0 hoặc 1..100)
// - maNVDuyetGiam, tenNguoiDuyetGiam: quản lý chốt mức giảm cao nhất đó (lưu sang HoaDon.MaNVDuyetGiam và hiện note ở Thu ngân)
// - duDieuKienGiam: có ít nhất 1 phiếu sự cố đã xử lý KHÔNG phải 'không bù trừ'
// - chiKhongBuTru: có sự cố đã xử lý nhưng tất cả đều chốt 'không bù trừ'
// - soChuaXuLy: số phiếu sự cố còn Moi / DangXuLy
function tomTatSuCoLuot(dsYeuCau) {
  const dsSuCo = (dsYeuCau || []).filter((y) => y.Loai !== 'ChamSoc' && y.CachXuLy !== 'Khách bỏ về');
  let mucGiamDeXuat = 0;
  let maNVDuyetGiam = null;
  let tenNguoiDuyetGiam = null;
  let duDieuKienGiam = false;
  let soChuaXuLy = 0;
  let soDaXuLy = 0;
  for (const y of dsSuCo) {
    if (y.TrangThai !== 'DaXuLy') {
      soChuaXuLy++;
      continue;
    }
    soDaXuLy++;
    const pct = mucGiamTuCachXuLy(y.CachXuLy);
    if (pct > mucGiamDeXuat) {
      mucGiamDeXuat = pct;
      maNVDuyetGiam = y.MaNVXuLy || null;
      tenNguoiDuyetGiam = y.TenNguoiXuLy || null;
    }
    if (y.CachXuLy !== KHONG_BU_TRU) duDieuKienGiam = true;
  }
  return {
    dsSuCo,
    mucGiamDeXuat,
    maNVDuyetGiam,
    tenNguoiDuyetGiam,
    duDieuKienGiam,
    soChuaXuLy,
    chiKhongBuTru: soDaXuLy > 0 && !duDieuKienGiam && soChuaXuLy === 0,
  };
}

module.exports = {
  TEN_LOAI_YC, TEN_TRANG_THAI_YC, CACH_XU_LY, KHONG_BU_TRU,
  tenCachGiamGia, mucGiamTuCachXuLy, tomTatSuCoLuot,
};
