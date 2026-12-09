// Thông báo nổi dùng chung cho thao tác gửi bằng fetch (không chuyển trang), nạp sẵn ở partials/cuoi-trang:
//   hienThongBao('success', 'Đã lưu');   // loai: success | danger | warning | info
// Thao tác có chuyển trang thì vẫn dùng req.session.thongBao.
(() => {
  let hen = null;
  window.hienThongBao = (loai, noiDung) => {
    const khung = document.getElementById('toast-chung');
    khung.textContent = noiDung;
    khung.className = 'toast-chung ' + loai;
    khung.hidden = false;
    clearTimeout(hen);
    hen = setTimeout(() => { khung.hidden = true; }, 3500);
  };
})();
