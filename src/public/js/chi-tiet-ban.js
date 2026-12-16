// Chi tiết bàn: +1 bia, đã phục vụ, sửa món, hủy món, tự tải lại khi có sự kiện (xem views/order/ban.ejs).
document.addEventListener('DOMContentLoaded', () => {
  const vung = document.getElementById('vung-ban');
  const maLuot = vung.dataset.maLuot;
  const goc = '/phuc-vu/luot/' + maLuot;
  const hopHuy = document.getElementById('hop-huy');
  const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(hopHuy);
  let htmlCu = null;
  let dangTai = false;
  let monDangHuy = null;
  let trangThaiLucMo = null;
  const hopSua = document.getElementById('hop-sua');
  const offcanvasSua = bootstrap.Offcanvas.getOrCreateInstance(hopSua);
  const oSoLuong = document.getElementById('sua-so-luong');
  const oGhiChu = document.getElementById('o-sua-ghi-chu');
  let monDangSua = null;
  let soLuongSua = 1;
  const hopThanhToan = document.getElementById('hop-thanh-toan');
  const noiDungThanhToan = document.getElementById('hop-thanh-toan-noi-dung');
  const offcanvasThanhToan = bootstrap.Offcanvas.getOrCreateInstance(hopThanhToan);

  // Chép nội dung rà soát mới nhất (từ phần chi tiết bàn vừa tải) vào hộp thanh toán
  function capNhatRaSoat() {
    const mau = document.getElementById('mau-ra-soat');
    if (mau) noiDungThanhToan.replaceChildren(mau.content.cloneNode(true));
    else offcanvasThanhToan.hide();
  }

  async function taiLai() {
    if (dangTai) return;
    dangTai = true;
    const phanHoi = await fetch(goc + '/chi-tiet').finally(() => { dangTai = false; });
    // Hết phiên đăng nhập: tải lại cả trang để về màn hình đăng nhập
    if (phanHoi.redirected) return location.reload();
    if (!phanHoi.ok) return;
    const html = await phanHoi.text();
    if (html === htmlCu) return;
    htmlCu = html;
    vung.innerHTML = html;
    // Hộp rà soát đang mở thì cập nhật theo (vd. món vừa được phục vụ)
    if (hopThanhToan.classList.contains('show')) capNhatRaSoat();
  }

  async function gui(duongDan, thamSo) {
    const phanHoi = await fetch(goc + duongDan, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(thamSo || {}),
    });
    if (phanHoi.redirected) { location.reload(); return null; }
    const kq = await phanHoi.json();
    hienThongBao(kq.loai, kq.thongBao);
    htmlCu = null;
    taiLai();
    return phanHoi.ok ? kq : null;
  }

  vung.addEventListener('click', (e) => {
    const nut = e.target.closest('button');
    if (!nut) return;
    if (nut.id === 'nut-yeu-cau-thanh-toan') {
      capNhatRaSoat();
      offcanvasThanhToan.show();
    } else if (nut.id === 'nut-bo-ve') {
      // Khách bỏ về (N7): chỉ quản lý thấy nút và hộp này
      document.getElementById('hop-bo-ve-tieu-de').textContent = 'Khách bỏ về · Bàn ' + nut.dataset.ban;
      document.getElementById('hop-bo-ve-that-thoat').textContent = 'Tiền thất thoát (món đã phục vụ): ' + nut.dataset.thatThoat;
      document.getElementById('o-ly-do-bo-ve').value = '';
      bootstrap.Offcanvas.getOrCreateInstance(document.getElementById('hop-bo-ve')).show();
    } else if (nut.dataset.themBia) {
      // Bàn chờ thanh toán: +1 cũng là gửi món nên server mở lại bàn (R11)
      nut.disabled = true;
      gui('/them-bia', { maMon: nut.dataset.themBia });
    } else if (nut.dataset.xongYc) {
      // Yêu cầu chăm sóc đã đáp ứng (B13)
      nut.disabled = true;
      gui('/su-co/' + nut.dataset.xongYc + '/xong');
    } else if (nut.dataset.daPhucVu) {
      nut.disabled = true;
      const [maOrder, stt] = nut.dataset.daPhucVu.split('-');
      gui('/mon/' + maOrder + '/' + stt + '/da-phuc-vu');
    } else if (nut.dataset.sua) {
      monDangSua = nut.dataset.sua;
      soLuongSua = Number(nut.dataset.soLuong);
      oSoLuong.textContent = soLuongSua;
      oGhiChu.value = nut.dataset.ghiChu;
      document.getElementById('hop-sua-tieu-de').textContent = 'Sửa món: ' + nut.dataset.ten;
      offcanvasSua.show();
    } else if (nut.dataset.huy) {
      monDangHuy = nut.dataset.huy;
      trangThaiLucMo = nut.dataset.trangThai;
      const ngay = nut.dataset.trangThai === 'DaDat';
      document.getElementById('hop-huy-tieu-de').textContent = (ngay ? 'Hủy món: ' : 'Yêu cầu hủy: ') + nut.dataset.ten;
      document.getElementById('hop-huy-ghi-chu').textContent = ngay
        ? 'Món chưa làm. Chạm một lý do là hủy ngay, không cần gõ.'
        : 'Bếp/quầy đang làm món này. Chạm một lý do để gửi yêu cầu; bếp/quầy xác nhận thì món mới bị hủy.';
      document.getElementById('ly-do-khac').hidden = true;
      document.getElementById('o-ly-do-khac').value = '';
      offcanvas.show();
    }
  });

  async function huy(lyDo) {
    const [maOrder, stt] = monDangHuy.split('-');
    offcanvas.hide();
    // Gửi kèm trạng thái lúc mở hộp để server phát hiện bếp/quầy vừa đổi trạng thái món (UC12 – E5a)
    await gui('/mon/' + maOrder + '/' + stt + '/huy', { lyDo, trangThai: trangThaiLucMo });
  }
  hopHuy.addEventListener('click', (e) => {
    const nut = e.target.closest('button');
    if (!nut) return;
    if (nut.dataset.lyDo) huy(nut.dataset.lyDo);
    else if (nut.id === 'chon-ly-do-khac') {
      document.getElementById('ly-do-khac').hidden = false;
      document.getElementById('o-ly-do-khac').focus();
    } else if (nut.id === 'gui-ly-do-khac') {
      // "Khác": ghi thêm là không bắt buộc, không ghi thì lưu chữ "Khác"
      huy('Khác' + (document.getElementById('o-ly-do-khac').value.trim() ? ': ' + document.getElementById('o-ly-do-khac').value.trim() : ''));
    }
  });

  // Số lượng sửa từ 1 đến 99; muốn bỏ món thì dùng Hủy
  hopSua.addEventListener('click', (e) => {
    const nut = e.target.closest('button');
    if (!nut) return;
    if (nut.id === 'sua-bot' || nut.id === 'sua-them') {
      soLuongSua = Math.min(99, Math.max(1, soLuongSua + (nut.id === 'sua-them' ? 1 : -1)));
      oSoLuong.textContent = soLuongSua;
    } else if (nut.id === 'luu-sua') {
      const [maOrder, stt] = monDangSua.split('-');
      offcanvasSua.hide();
      gui('/mon/' + maOrder + '/' + stt + '/sua', { soLuong: soLuongSua, ghiChu: oGhiChu.value });
    }
  });

  // Gửi yêu cầu thanh toán (UC18); server kiểm tra lại món chưa phục vụ (R4)
  hopThanhToan.addEventListener('click', async (e) => {
    const nut = e.target.closest('#gui-thanh-toan');
    if (!nut) return;
    nut.disabled = true;
    const kq = await gui('/yeu-cau-thanh-toan');
    if (kq) offcanvasThanhToan.hide();
    else nut.disabled = false;
  });

  // Xác nhận khách bỏ về: lý do bắt buộc; xong thì lượt đã đóng nên về sơ đồ bàn
  const nutXacNhanBoVe = document.getElementById('xac-nhan-bo-ve');
  if (nutXacNhanBoVe) {
    nutXacNhanBoVe.addEventListener('click', async () => {
      const lyDo = document.getElementById('o-ly-do-bo-ve').value.trim();
      if (!lyDo) return hienThongBao('warning', 'Nhập lý do khách bỏ về.');
      nutXacNhanBoVe.disabled = true;
      const phanHoi = await fetch('/quan-ly/luot/' + maLuot + '/bo-ve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ lyDo }),
      });
      if (phanHoi.redirected) return location.reload();
      const kq = await phanHoi.json();
      if (phanHoi.ok) { location.href = kq.chuyenDen; return; }
      nutXacNhanBoVe.disabled = false;
      hienThongBao(kq.loai, kq.thongBao);
      htmlCu = null;
      taiLai();
    });
  }

  // theoDoi nạp ở cuối trang; 15 giây một lần để số phút chờ tăng
  theoDoi(['item:status', 'item:unavailable', 'order:new', 'table:status', 'issue:new'], taiLai);
  setInterval(taiLai, 15000);
});
