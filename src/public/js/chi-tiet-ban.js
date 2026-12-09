// Chi tiết bàn: +1 bia, đã phục vụ, sửa món, hủy món, tự tải lại khi có sự kiện (xem views/order/ban.ejs).
document.addEventListener('DOMContentLoaded', () => {
  const vung = document.getElementById('vung-ban');
  const maLuot = vung.dataset.maLuot;
  const goc = '/phuc-vu/luot/' + maLuot;
  const hopHuy = document.getElementById('hop-huy');
  const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(hopHuy);
  const khungToast = document.getElementById('ob-toast');
  let htmlCu = null;
  let dangTai = false;
  let hen = null;
  let monDangHuy = null;
  const hopSua = document.getElementById('hop-sua');
  const offcanvasSua = bootstrap.Offcanvas.getOrCreateInstance(hopSua);
  const oSoLuong = document.getElementById('sua-so-luong');
  const oGhiChu = document.getElementById('o-sua-ghi-chu');
  let monDangSua = null;
  let soLuongSua = 1;

  function hienThongBao(loai, noiDung) {
    khungToast.textContent = noiDung;
    khungToast.className = 'ob-toast ' + loai;
    khungToast.hidden = false;
    clearTimeout(hen);
    hen = setTimeout(() => { khungToast.hidden = true; }, 3500);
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
    if (nut.dataset.themBia) {
      nut.disabled = true;
      gui('/them-bia', { maMon: nut.dataset.themBia });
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
    await gui('/mon/' + maOrder + '/' + stt + '/huy', { lyDo });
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

  // theoDoi nạp ở cuối trang; 15 giây một lần để số phút chờ tăng
  theoDoi(['item:status', 'item:unavailable', 'order:new'], taiLai);
  setInterval(taiLai, 15000);
});
