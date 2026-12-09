// Dọn bàn: xác nhận dọn xong bằng fetch rồi tải lại danh sách (xem views/don-ban).
document.addEventListener('DOMContentLoaded', () => {
  const vung = document.getElementById('vung-don-ban');
  const khungThongBao = document.getElementById('db-thong-bao');
  let htmlCu = null;
  let dangTai = false;
  let hen = null;

  function hienThongBao(loai, noiDung) {
    khungThongBao.textContent = noiDung;
    khungThongBao.className = 'db-thong-bao ' + loai;
    khungThongBao.hidden = false;
    clearTimeout(hen);
    hen = setTimeout(() => { khungThongBao.hidden = true; }, 3000);
  }

  async function taiLai() {
    if (dangTai) return;
    dangTai = true;
    const phanHoi = await fetch('/don-ban/danh-sach').finally(() => { dangTai = false; });
    // Hết phiên đăng nhập: tải lại cả trang để về màn hình đăng nhập
    if (phanHoi.redirected) return location.reload();
    if (!phanHoi.ok) return;
    const html = await phanHoi.text();
    if (html === htmlCu) return;
    htmlCu = html;
    vung.innerHTML = html;
  }

  vung.addEventListener('click', async (e) => {
    const nut = e.target.closest('button[data-ban]');
    if (!nut) return;
    nut.disabled = true;
    const thamSo = new URLSearchParams();
    nut.dataset.ban.split(',').forEach((m) => thamSo.append('ban', m));
    const phanHoi = await fetch('/don-ban/xong', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: thamSo,
    });
    if (phanHoi.redirected) return location.reload();
    const kq = await phanHoi.json();
    hienThongBao(kq.loai, kq.thongBao);
    htmlCu = null;
    taiLai();
  });

  // theoDoi nạp ở cuối trang; 15 giây một lần để số phút chờ tăng
  theoDoi(['table:status'], taiLai);
  setInterval(taiLai, 15000);
});
