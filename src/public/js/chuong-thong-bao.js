// Thông báo nổi và số đỏ (badge) thời gian thực cho toàn bộ 6 vai trò.
// Nạp ở partials/cuoi-trang sau realtime.js, không dùng âm thanh.
// - Phục vụ: hỏi /phuc-vu/thong-bao/chua-xem, cập nhật số đỏ ở cả thanh dưới (điện thoại) và menu (máy tính), hiện toast khi số tăng.
// - Quản lý: hỏi /quan-ly/su-co/so-moi, cập nhật số đỏ mục Sự cố (menu dọc và thanh trên), hiện toast khi có sự cố mới hoặc bàn yêu cầu thanh toán.
// - Bếp / Quầy: hiện toast khi có order mới hoặc yêu cầu hủy món mới.
// - Thu ngân: hiện toast khi có bàn mới yêu cầu thanh toán.
// - Dọn bàn: hiện toast khi có bàn mới chuyển Chờ dọn.
const duLieuScript = document.currentScript?.dataset || {};
const vaiTro = duLieuScript.vaiTro || '';
const soChuaDocBanDau = Number(duLieuScript.soChuaDoc) || 0;
const soSuCoBanDau = Number(duLieuScript.soSuCo) || 0;

document.addEventListener('DOMContentLoaded', () => {
  // Cập nhật số đỏ gắn trên mục menu (navbar máy tính / menu dọc) và thanh dưới điện thoại
  function veBadge(selector, lopSo, so) {
    document.querySelectorAll(selector).forEach((muc) => {
      let the = muc.querySelector('.' + lopSo);
      if (!so) return the?.remove();
      if (!the) {
        the = document.createElement('span');
        the.className = lopSo;
        muc.append(lopSo === 'so-menu' ? ' ' : '', the);
      }
      the.textContent = so;
    });
  }

  // Tạo hàm tải lại có hàng đợi 1 bước: không bao giờ nuốt sự kiện thứ 2 xảy ra sát nhau lúc đang fetch
  function taoTaiLaiCoHangDoi(duongDan, soBanDau, xuLy) {
    let soCu = soBanDau;
    let dangTai = false;
    let canTaiLai = false;

    async function chay() {
      if (dangTai) {
        canTaiLai = true;
        return;
      }
      dangTai = true;
      canTaiLai = false;
      try {
        const phanHoi = await fetch(duongDan);
        if (phanHoi.redirected || !phanHoi.ok) return;
        const kq = await phanHoi.json();
        xuLy(kq, soCu);
        soCu = kq.so;
      } finally {
        dangTai = false;
        if (canTaiLai) chay();
      }
    }
    return chay;
  }

  if (vaiTro === 'PhucVu') {
    // Trang Thông báo tự tải danh sách và đánh dấu đã xem (ds-thong-bao.js), không cần chuông
    if (location.pathname === '/phuc-vu/thong-bao') return;
    const taiLai = taoTaiLaiCoHangDoi('/phuc-vu/thong-bao/chua-xem', soChuaDocBanDau, ({ so, tieuDe }, soCu) => {
      if (so > soCu && tieuDe) {
        const them = so - soCu - 1;
        hienThongBao('info', tieuDe + (them > 0 ? ` (và ${them} thông báo khác)` : ''));
      }
      veBadge('[data-chuong]', 'dt-so-do', so);
      veBadge('[data-badge-muc="chuong"]', 'so-menu', so);
    });
    theoDoi(['item:status', 'item:unavailable'], taiLai);
    theoDoi(['issue:new'], (duLieu, ten) => {
      if (ten === 'issue:new' && duLieu?.daXuLy && duLieu?.cachXuLy) {
        const ban = duLieu.cacBan ? ` · Bàn ${duLieu.cacBan}` : '';
        hienThongBao('info', `Quản lý đã xử lý sự cố${ban}: ${duLieu.cachXuLy}.`);
      }
    });
    return;
  }

  if (vaiTro === 'QuanLy') {
    const taiSuCo = taoTaiLaiCoHangDoi('/quan-ly/su-co/so-moi', soSuCoBanDau, ({ so, tieuDe }, soCu) => {
      if (so > soCu && tieuDe) {
        const them = so - soCu - 1;
        hienThongBao('warning', tieuDe + (them > 0 ? ` (và ${them} sự cố khác)` : ''));
      }
      veBadge('[data-badge-muc="su-co"]', 'so-menu', so);
    });
    theoDoi(['issue:new'], taiSuCo);
    theoDoi(['bill:requested'], (_duLieu, ten) => {
      if (ten === 'bill:requested') hienThongBao('info', 'Có bàn mới yêu cầu thanh toán.');
    });
    return;
  }

  if (vaiTro === 'Bep' || vaiTro === 'Quay') {
    theoDoi(['order:new', 'item:status'], (duLieu, ten) => {
      if (ten === 'order:new') {
        hienThongBao('info', vaiTro === 'Bep' ? 'Có món mới trong hàng đợi bếp.' : 'Có đồ uống mới cần rót.');
      } else if (ten === 'item:status' && duLieu?.dong?.some((d) => d.trangThai === 'ChoHuy')) {
        hienThongBao('warning', 'Có yêu cầu hủy món mới từ phục vụ.');
      }
    });
    return;
  }

  if (vaiTro === 'ThuNgan') {
    theoDoi(['bill:requested', 'issue:new'], (duLieu, ten) => {
      if (ten === 'bill:requested') hienThongBao('info', 'Có bàn mới yêu cầu thanh toán.');
      else if (ten === 'issue:new' && duLieu?.daXuLy && duLieu?.giamGiaPct > 0) {
        const ban = duLieu.cacBan ? ` · Bàn ${duLieu.cacBan}` : '';
        hienThongBao('warning', `Quản lý chốt giảm ${duLieu.giamGiaPct}% bù sự cố${ban}.`);
      }
    });
    return;
  }

  if (vaiTro === 'DonBan') {
    theoDoi(['table:status'], (duLieu, ten) => {
      if (ten === 'table:status' && duLieu?.choDon) hienThongBao('info', 'Có bàn mới chuyển Chờ dọn.');
    });
  }
});
