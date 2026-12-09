// Mở bàn: tăng giảm số khách, chọn bàn, báo đủ ghế chưa (server vẫn kiểm tra lại, xem routes/mo-ban.js).
(() => {
  const o = document.getElementById('so-khach-hien');
  const dsBan = [...document.querySelectorAll('input[name="ban"]')];
  const nut = document.getElementById('nut-mo-ban');
  const thongBao = document.getElementById('thong-bao-ghe');

  const soKhach = () => Number(o.value.replace(/\D/g, '')) || 0;

  function capNhat() {
    const chon = dsBan.filter((b) => b.checked);
    const tongGhe = chon.reduce((t, b) => t + Number(b.dataset.ghe), 0);
    const khach = soKhach();
    const du = chon.length > 0 && khach > 0 && tongGhe >= khach;
    thongBao.className = 'mb-thong-bao ' + (du ? 'du' : 'thieu');
    if (!chon.length) thongBao.textContent = 'Chưa chọn bàn.';
    else if (khach <= 0) thongBao.textContent = 'Nhập số khách lớn hơn 0.';
    else {
      thongBao.textContent = 'Đã chọn bàn ' + chon.map((b) => b.dataset.so).join(' + ') + ': ' + tongGhe + ' ghế cho ' + khach + ' khách'
        + (du ? '.' : ' – chưa đủ ghế, chọn thêm bàn.');
    }
    nut.disabled = !du;
  }

  document.getElementById('bot-khach').addEventListener('click', () => { o.value = Math.max(1, soKhach() - 1); capNhat(); });
  document.getElementById('them-khach').addEventListener('click', () => { o.value = Math.min(99, soKhach() + 1); capNhat(); });
  o.addEventListener('input', capNhat);
  dsBan.forEach((b) => b.addEventListener('change', capNhat));
  capNhat();
})();
