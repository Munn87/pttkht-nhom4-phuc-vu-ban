// Chuông Thông báo của phục vụ (B11): khi bếp/quầy báo món sẵn sàng, hết món, đồng ý/từ chối hủy
// thì cập nhật số đỏ trên thanh dưới và hiện thông báo nổi, không cần tải lại trang.
// Nạp ở partials/cuoi-trang sau realtime.js, chỉ với vai trò Phục vụ.
// Số ban đầu lấy từ server (data-so-chua-doc), vì trang ẩn thanh dưới (gọi món, sự cố) không có số đỏ để đọc.
const soBanDau = Number(document.currentScript?.dataset.soChuaDoc) || 0;
document.addEventListener('DOMContentLoaded', () => {
  // Trang Thông báo tự tải danh sách và đánh dấu đã xem (ds-thong-bao.js), không cần chuông
  if (location.pathname === '/phuc-vu/thong-bao') return;

  const chuong = document.querySelector('[data-chuong]');
  const soDo = () => chuong?.querySelector('.dt-so-do');
  let soCu = soBanDau;
  let dangTai = false;

  function veSo(so) {
    if (!chuong) return;
    let the = soDo();
    if (!so) return the?.remove();
    if (!the) {
      the = document.createElement('span');
      the.className = 'dt-so-do';
      chuong.append(the);
    }
    the.textContent = so;
  }

  async function taiLai() {
    if (dangTai) return;
    dangTai = true;
    const phanHoi = await fetch('/phuc-vu/thong-bao/chua-xem').finally(() => { dangTai = false; });
    // Hết phiên thì server chuyển về trang đăng nhập: để lần thao tác sau xử lý
    if (phanHoi.redirected || !phanHoi.ok) return;
    const { so, tieuDe } = await phanHoi.json();
    if (so > soCu && tieuDe) {
      const them = so - soCu - 1;
      hienThongBao('info', tieuDe + (them > 0 ? ` (và ${them} thông báo khác)` : ''));
    }
    soCu = so;
    veSo(so);
  }

  theoDoi(['item:status', 'item:unavailable'], taiLai);
});
