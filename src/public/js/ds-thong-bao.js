// Trang thông báo của phục vụ (B11): tự tải lại khi có sự kiện (xem views/order/thong-bao.ejs).
// Mỗi lần tải, server đánh dấu đã xem nên số đỏ trên trang này luôn là 0.
document.addEventListener('DOMContentLoaded', () => {
  const vung = document.getElementById('vung-thong-bao');
  let htmlCu = null;
  let dangTai = false;

  async function taiLai() {
    if (dangTai) return;
    dangTai = true;
    const phanHoi = await fetch('/phuc-vu/thong-bao/noi-dung').finally(() => { dangTai = false; });
    // Hết phiên đăng nhập: tải lại cả trang để về màn hình đăng nhập
    if (phanHoi.redirected) return location.reload();
    if (!phanHoi.ok) return;
    const html = await phanHoi.text();
    if (html === htmlCu) return;
    htmlCu = html;
    vung.innerHTML = html;
  }

  // theoDoi nạp ở cuối trang; 30 giây một lần để cột giờ ("5 phút") tăng
  theoDoi(['item:status', 'item:unavailable', 'order:new'], taiLai);
  setInterval(taiLai, 30000);
});
