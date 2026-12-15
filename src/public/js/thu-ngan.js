// Thu ngân: chọn bàn, giảm giá, ghi nhận khoản thu, đóng lượt (xem views/thu-ngan).
document.addEventListener('DOMContentLoaded', () => {
  const vungDanhSach = document.getElementById('vung-danh-sach');
  const vungHoaDon = document.getElementById('vung-hoa-don');
  const dinhDang = (n) => n.toLocaleString('vi-VN') + 'đ';
  const an = new Set(JSON.parse(sessionStorage.getItem('tnAn') || '[]'));
  let maLuotChon = 0;
  let htmlCu = null;
  let dangTai = false;

  async function taiDanhSach() {
    if (dangTai) return;
    dangTai = true;
    const phanHoi = await fetch('/thu-ngan/danh-sach?chon=' + maLuotChon).finally(() => { dangTai = false; });
    if (phanHoi.redirected) return location.reload();
    if (!phanHoi.ok) return;
    const html = await phanHoi.text();
    if (html === htmlCu) return;
    htmlCu = html;
    vungDanhSach.innerHTML = html;
    // Bản ghi "đã hủy" mà thu ngân đã ẩn thì không hiện lại
    vungDanhSach.querySelectorAll('[data-da-huy]').forEach((e) => { if (an.has(e.dataset.luot)) e.remove(); });
    // Cập nhật con số trên tab Chờ thanh toán theo danh sách mới nhất
    const dem = document.getElementById('tn-dem-cho');
    if (dem) {
      dem.textContent = vungDanhSach.querySelectorAll('[data-luot]:not([data-da-huy]):not(:has(.tn-xong))').length;
    }
  }

  async function post(duongDan, thamSo) {
    const phanHoi = await fetch(duongDan, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(thamSo || {}),
    });
    if (phanHoi.redirected) { location.reload(); return null; }
    return phanHoi;
  }

  // Mở (lập) hóa đơn của một lượt rồi hiện chi tiết
  async function moHoaDon(maLuot) {
    maLuotChon = Number(maLuot);
    const phanHoi = await post('/thu-ngan/luot/' + maLuot + '/hoa-don');
    if (!phanHoi) return;
    if (!phanHoi.ok) {
      const kq = await phanHoi.json();
      hienThongBao(kq.loai, kq.thongBao);
      vungHoaDon.innerHTML = '<p class="tn-goi-y">Chọn một bàn ở bên trái để xem hóa đơn.</p>';
      maLuotChon = 0;
    } else {
      vungHoaDon.innerHTML = await phanHoi.text();
      khoiTaoThanhToan();
    }
    htmlCu = null;
    taiDanhSach();
  }

  async function guiThaoTac(duongDan, thamSo) {
    const phanHoi = await post(duongDan, thamSo);
    if (!phanHoi) return null;
    const kq = await phanHoi.json();
    hienThongBao(kq.loai, kq.thongBao);
    return phanHoi.ok ? kq : null;
  }

  // ----- Khung thanh toán: đổi phương thức, tiền thừa, QR (tính ở trình duyệt chỉ để hiển thị; server tính lại) -----
  function khoiTaoThanhToan() {
    const khung = document.getElementById('tn-thanh-toan');
    if (!khung) return;
    const goc = vungHoaDon.querySelector('[data-ma-hd]');
    const conLai = Number(goc.dataset.conLai);
    const o = document.getElementById('tn-so-tien');
    const nutGhi = document.getElementById('tn-ghi-nhan');
    const canhBao = document.getElementById('tn-canh-bao');
    let phuongThuc = 'TienMat';
    const soTien = () => Number(o.value.replace(/\D/g, '')) || 0;

    function capNhat() {
      const n = soTien();
      const laCK = phuongThuc === 'ChuyenKhoan';
      const vuot = laCK && n > conLai;
      document.getElementById('tn-tien-thua').textContent = dinhDang(Math.max(0, n - conLai));
      document.getElementById('tn-hang-thua').hidden = laCK;
      document.getElementById('tn-khung-qr').hidden = !laCK;
      document.getElementById('tn-so-tien-ck').textContent = dinhDang(n);
      document.getElementById('tn-nhan-so-tien').textContent = laCK ? 'Số tiền chuyển khoản' : 'Khách đưa';
      khung.querySelectorAll('[data-tien-mat]').forEach((e) => { e.hidden = laCK; });
      khung.querySelectorAll('[data-chuyen-khoan]').forEach((e) => { e.hidden = !laCK; });
      canhBao.hidden = !vuot;
      canhBao.textContent = vuot ? 'Lớn hơn số còn lại (' + dinhDang(conLai) + ').' : '';
      nutGhi.disabled = n <= 0 || vuot || conLai <= 0;
    }

    o.addEventListener('input', () => {
      const n = soTien();
      o.value = n ? n.toLocaleString('vi-VN') : '';
      capNhat();
    });
    khung.addEventListener('click', (e) => {
      const nut = e.target.closest('button');
      if (!nut) return;
      if (nut.dataset.phuongThuc) {
        phuongThuc = nut.dataset.phuongThuc;
        khung.querySelectorAll('[data-phuong-thuc]').forEach((b) => {
          b.classList.toggle('on', b === nut);
          b.setAttribute('aria-pressed', b === nut);
        });
        o.value = phuongThuc === 'ChuyenKhoan' && conLai ? conLai.toLocaleString('vi-VN') : '';
        capNhat();
      } else if (nut.dataset.dien) {
        o.value = Number(nut.dataset.dien).toLocaleString('vi-VN');
        capNhat();
      }
    });
    nutGhi.addEventListener('click', async () => {
      nutGhi.disabled = true;
      const kq = await guiThaoTac('/thu-ngan/hoa-don/' + goc.dataset.maHd + '/thanh-toan', { phuongThuc, soTien: String(soTien()) });
      // Thành công hay báo "đã thay đổi" đều tải lại hóa đơn để thấy số mới nhất
      moHoaDon(goc.dataset.maLuot);
      if (!kq) return;
    });
    capNhat();
  }

  vungDanhSach.addEventListener('click', (e) => {
    const the = e.target.closest('[data-luot]');
    if (the) moHoaDon(the.dataset.luot);
  });

  vungHoaDon.addEventListener('click', async (e) => {
    const nut = e.target.closest('button');
    if (!nut) return;
    const goc = vungHoaDon.querySelector('[data-ma-hd]');
    if (nut.dataset.giam !== undefined) {
      const kq = await guiThaoTac('/thu-ngan/hoa-don/' + goc.dataset.maHd + '/giam-gia', { lyDo: nut.dataset.giam, pct: nut.dataset.pct });
      moHoaDon(goc.dataset.maLuot);
      if (!kq) return;
    } else if (nut.dataset.mienPhi !== undefined) {
      nut.disabled = true;
      await guiThaoTac('/thu-ngan/hoa-don/' + goc.dataset.maHd + '/mien-phi');
      moHoaDon(goc.dataset.maLuot);
    } else if (nut.dataset.inHoaDon !== undefined) {
      window.print();
    } else if (nut.dataset.dongLuot !== undefined) {
      nut.disabled = true;
      const kq = await guiThaoTac('/thu-ngan/hoa-don/' + goc.dataset.maHd + '/dong-luot');
      if (kq) {
        vungHoaDon.innerHTML = '<p class="tn-goi-y">Chọn một bàn ở bên trái để xem hóa đơn.</p>';
        maLuotChon = 0;
        htmlCu = null;
        taiDanhSach();
      } else {
        moHoaDon(goc.dataset.maLuot);
      }
    } else if (nut.dataset.anHoaDon) {
      an.add(nut.dataset.anHoaDon);
      sessionStorage.setItem('tnAn', JSON.stringify([...an]));
      vungHoaDon.innerHTML = '<p class="tn-goi-y">Chọn một bàn ở bên trái để xem hóa đơn.</p>';
      maLuotChon = 0;
      htmlCu = null;
      taiDanhSach();
    }
  });

  // theoDoi nạp ở cuối trang; 15 giây một lần để số phút chờ tăng.
  // Khi quản lý xử lý sự cố (vd. chốt giảm giá cho bàn đang mở hóa đơn), tải lại cả danh sách lẫn hóa đơn đang chọn.
  theoDoi(['bill:requested', 'table:status', 'item:status', 'issue:new'], (duLieu, ten) => {
    taiDanhSach();
    if (ten === 'issue:new' && maLuotChon && (!duLieu?.maLuot || Number(duLieu.maLuot) === maLuotChon)) {
      moHoaDon(maLuotChon);
    }
  });
  setInterval(taiDanhSach, 15000);
  taiDanhSach();
});
