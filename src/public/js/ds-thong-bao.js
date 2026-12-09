// Trang thông báo của phục vụ (B11): bấm "Đã phục vụ", tự tải lại khi có sự kiện (xem views/order/thong-bao.ejs).
document.addEventListener('DOMContentLoaded', () => {
  const vung = document.getElementById('vung-thong-bao');
  let htmlCu = null;
  let dangTai = false;

  // Cập nhật số đỏ trên mục Thông báo ở thanh dưới theo số món sẵn sàng vừa tải
  function capNhatSoDo() {
    const muc = document.querySelector('.dt-duoi a[href="/phuc-vu/thong-bao"]');
    const dem = vung.querySelector('[data-so-san-sang]');
    if (!muc || !dem) return;
    const so = Number(dem.dataset.soSanSang);
    let soDo = muc.querySelector('.dt-so-do');
    if (!so) { soDo?.remove(); return; }
    if (!soDo) {
      soDo = document.createElement('span');
      soDo.className = 'dt-so-do';
      muc.append(soDo);
    }
    soDo.textContent = so;
  }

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
    capNhatSoDo();
  }

  vung.addEventListener('click', async (e) => {
    const nut = e.target.closest('button[data-da-phuc-vu]');
    if (!nut) return;
    nut.disabled = true;
    const [maLuot, maOrder, stt] = nut.dataset.daPhucVu.split('-');
    const phanHoi = await fetch(`/phuc-vu/luot/${maLuot}/mon/${maOrder}/${stt}/da-phuc-vu`, { method: 'POST' });
    if (phanHoi.redirected) return location.reload();
    const kq = await phanHoi.json();
    hienThongBao(kq.loai, kq.thongBao);
    htmlCu = null;
    taiLai();
  });

  // theoDoi nạp ở cuối trang; 15 giây một lần để số phút tăng
  theoDoi(['item:status', 'item:unavailable', 'order:new', 'table:status'], taiLai);
  setInterval(taiLai, 15000);
});
