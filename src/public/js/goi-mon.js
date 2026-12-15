// Gọi món: chọn món, xem lại, ghi chú nhanh rồi gửi phiếu (xem views/order/goi-mon.ejs).
// Giỏ lưu trong sessionStorage nên tải lại trang không mất. Server kiểm tra lại giá, món hết, quyền.
(() => {
  const du = JSON.parse(document.getElementById('du-lieu-thuc-don').textContent);
  const khoa = 'gio-' + du.maLuot;
  const tien = (n) => n.toLocaleString('vi-VN') + 'đ';
  const mon = new Map(du.mon.map((m) => [m.MaMon, m]));
  // Ghi chú hiển thị khẩu phần tham khảo cho danh mục Lẩu để phục vụ tư vấn khách (không đổi logic order/giá)
  const danhMucLau = new Set(
    du.danhMuc.filter((d) => d.TenDM.trim().toLocaleLowerCase('vi') === 'lẩu').map((d) => d.MaDM)
  );
  const ghiChuKhauPhan = (m) => (danhMucLau.has(m.MaDM) ? 'Phù hợp 3–4 người' : '');
  // N12: nút ghi chú nhanh theo nơi chế biến (chỉ điền nhanh, vẫn gõ tự do được)
  const GOI_Y = { Quay: ['không đá', 'nhiều đá', 'mang sau'], Bep: ['ít cay', 'không cay', 'ra sau', 'không hành'] };
  const GOI_Y_MAU = { Quay: 'vd: không đá, mang cùng lẩu', Bep: 'vd: ít cay, không hành' };

  // gio: Map maMon -> { soLuong, ghiChu, moGhiChu }
  const gio = new Map(JSON.parse(sessionStorage.getItem(khoa) || '[]').filter(([ma]) => mon.has(ma)));
  let danhMuc = 0;
  let tuKhoa = '';

  const luu = () => sessionStorage.setItem(khoa, JSON.stringify([...gio]));
  const tong = () => [...gio].reduce((t, [ma, d]) => t + d.soLuong * mon.get(ma).DonGia, 0);
  const dem = () => [...gio.values()].reduce((t, d) => t + d.soLuong, 0);

  function tao(the, lop, noiDung, thuocTinh = {}) {
    const e = document.createElement(the);
    if (lop) e.className = lop;
    if (noiDung !== undefined) e.textContent = noiDung;
    for (const [k, v] of Object.entries(thuocTinh)) e.setAttribute(k, v);
    return e;
  }
  const nutSo = (nhan, aria, kieu, xuLy) => {
    const n = tao('button', 'gm-nut-so ' + kieu, nhan, { type: 'button', 'aria-label': aria });
    n.addEventListener('click', xuLy);
    return n;
  };

  function doiSoLuong(ma, d) {
    const hien = gio.get(ma);
    if (!hien && d > 0) gio.set(ma, { soLuong: 1, ghiChu: '', moGhiChu: false });
    else if (hien) {
      hien.soLuong = Math.min(99, hien.soLuong + d);
      if (hien.soLuong <= 0) gio.delete(ma);
    }
    luu();
    veTatCa();
  }

  function veDanhMuc() {
    const khung = document.getElementById('gm-danh-muc');
    khung.replaceChildren();
    [{ MaDM: 0, TenDM: 'Tất cả' }, ...du.danhMuc].forEach((d) => {
      const n = tao('button', 'gm-chip' + (d.MaDM === danhMuc ? ' on' : ''), d.TenDM, { type: 'button', 'aria-pressed': d.MaDM === danhMuc });
      n.addEventListener('click', () => { danhMuc = d.MaDM; veTatCa(); });
      khung.append(n);
    });
  }

  function veThucDon() {
    const khung = document.getElementById('gm-ds-mon');
    khung.replaceChildren();
    const q = tuKhoa.trim().toLocaleLowerCase('vi');
    const ds = du.mon.filter((m) => (!danhMuc || m.MaDM === danhMuc) && (!q || m.TenMon.toLocaleLowerCase('vi').includes(q)));
    ds.forEach((m) => {
      const d = gio.get(m.MaMon);
      const dong = tao('div', 'gm-mon');
      const nutAnh = tao('button', 'gm-anh-nut', undefined, { type: 'button', 'aria-label': 'Xem ảnh ' + m.TenMon });
      nutAnh.append(tao('img', 'gm-anh', undefined, {
        src: m.AnhMon || '/images/mon/mac-dinh.svg', alt: '', width: '60', height: '60', loading: 'lazy', decoding: 'async',
      }));
      nutAnh.addEventListener('click', () => moXemMon(m));
      const ten = tao('div', 'gm-mon-ten');
      const tieuDe = tao('strong', '', m.TenMon);
      if (m.LaMonDacBiet) tieuDe.append(' ', tao('span', 'gm-dac-biet', 'ĐẶC BIỆT'));
      ten.append(tieuDe, tao('small', '', tien(m.DonGia) + ' / ' + m.DonViTinh + ' · ' + (m.NoiCheBien === 'Quay' ? 'Quầy' : 'Bếp')));
      const khauPhan = ghiChuKhauPhan(m);
      if (khauPhan) ten.append(tao('span', 'gm-khau-phan', khauPhan));
      dong.append(nutAnh, ten);
      if (d) dong.append(nutSo('−', 'Bớt ' + m.TenMon, 'bot', () => doiSoLuong(m.MaMon, -1)), tao('strong', 'gm-sl', String(d.soLuong)));
      dong.append(nutSo('+', 'Thêm ' + m.TenMon, 'them', () => doiSoLuong(m.MaMon, 1)));
      khung.append(dong);
    });
    if (!ds.length) khung.append(tao('p', 'ob-rong', 'Không có món nào khớp.'));
  }

  // Hộp phóng to xem ảnh món khi phục vụ giới thiệu thực đơn cho khách (UC08)
  const hopXem = document.getElementById('hop-xem-mon');
  let maMonDangXem = null;
  function moXemMon(m) {
    if (!hopXem) return;
    maMonDangXem = m.MaMon;
    const anh = document.getElementById('xm-anh');
    anh.src = m.AnhMon || '/images/mon/mac-dinh.svg';
    anh.alt = m.TenMon;
    document.getElementById('xm-ten').textContent = m.TenMon;
    document.getElementById('xm-dac-biet').hidden = !m.LaMonDacBiet;
    document.getElementById('xm-gia').textContent = tien(m.DonGia) + ' / ' + m.DonViTinh;
    const noi = m.NoiCheBien === 'Quay' ? 'Quầy bia' : 'Bếp';
    const tg = m.ThoiGianCheBien ? ' · dự kiến ~' + m.ThoiGianCheBien + ' phút' : '';
    document.getElementById('xm-phu').textContent = noi + tg;
    const oGhiChu = document.getElementById('xm-ghi-chu');
    if (oGhiChu) {
      const khauPhan = ghiChuKhauPhan(m);
      oGhiChu.textContent = khauPhan ? `Khẩu phần tham khảo: ${khauPhan.toLowerCase()} / ${m.DonViTinh}` : '';
      oGhiChu.hidden = !khauPhan;
    }
    hopXem.showModal();
  }
  if (hopXem) {
    document.getElementById('xm-dong').addEventListener('click', () => hopXem.close());
    document.getElementById('xm-them').addEventListener('click', () => {
      if (maMonDangXem) doiSoLuong(maMonDangXem, 1);
      hopXem.close();
    });
    hopXem.addEventListener('click', (e) => { if (e.target === hopXem) hopXem.close(); });
  }

  function veThanhGio() {
    const n = dem();
    document.getElementById('gm-gio-dem').textContent = n + ' món · xem lại';
    document.getElementById('gm-gio-tien').textContent = tien(tong());
    document.getElementById('gm-xem-lai').disabled = n === 0;
  }

  function veXacNhan() {
    const khung = document.getElementById('gm-dong-phieu');
    khung.replaceChildren();
    let quay = 0;
    let bep = 0;
    [...gio].forEach(([ma, d]) => {
      const m = mon.get(ma);
      if (m.NoiCheBien === 'Quay') quay++; else bep++;
      const dong = tao('div', 'gm-dong-xn');
      const hang = tao('div', 'gm-dong-xn-hang');
      const ten = tao('div', 'gm-mon-ten');
      ten.append(tao('strong', '', m.TenMon), tao('small', '', (m.NoiCheBien === 'Quay' ? 'Quầy bia' : 'Bếp') + ' · ' + tien(m.DonGia * d.soLuong)));
      hang.append(ten, nutSo('−', 'Bớt ' + m.TenMon, 'bot', () => doiSoLuong(ma, -1)), tao('strong', 'gm-sl', String(d.soLuong)),
        nutSo('+', 'Thêm ' + m.TenMon, 'them', () => doiSoLuong(ma, 1)));
      dong.append(hang);
      if (!d.moGhiChu && !d.ghiChu) {
        const them = tao('button', 'gm-them-ghi-chu', '+ Ghi chú', { type: 'button' });
        them.addEventListener('click', () => { d.moGhiChu = true; luu(); veXacNhan(); });
        dong.append(them);
      } else {
        const o = tao('input', 'form-control', undefined, { type: 'text', maxlength: '200', 'aria-label': 'Ghi chú cho ' + m.TenMon, placeholder: GOI_Y_MAU[m.NoiCheBien] });
        o.value = d.ghiChu;
        o.addEventListener('input', () => { d.ghiChu = o.value; luu(); });
        // Bấm nút gợi ý thì điền vào ô rồi vẽ lại để ẩn nút đã dùng
        const chips = tao('div', 'gm-goi-y');
        GOI_Y[m.NoiCheBien].filter((t) => !d.ghiChu.includes(t)).forEach((t) => {
          const c = tao('button', 'gm-chip', '+ ' + t, { type: 'button' });
          c.addEventListener('click', () => { d.ghiChu = d.ghiChu.trim() ? d.ghiChu.trim() + ', ' + t : t; luu(); veXacNhan(); });
          chips.append(c);
        });
        dong.append(o, chips);
      }
      khung.append(dong);
    });
    document.getElementById('gm-so-quay').textContent = quay + ' món';
    document.getElementById('gm-so-bep').textContent = bep + ' món';
    const gui = document.getElementById('gm-gui');
    gui.textContent = 'Gửi bếp/quầy · ' + tien(tong());
    gui.disabled = gio.size === 0;
  }

  function veTatCa() {
    veDanhMuc();
    veThucDon();
    veThanhGio();
    if (!document.getElementById('man-xac-nhan').hidden) {
      if (!gio.size) hienMan('thuc-don'); else veXacNhan();
    }
  }

  function hienMan(ten) {
    document.getElementById('man-thuc-don').hidden = ten !== 'thuc-don';
    document.getElementById('man-xac-nhan').hidden = ten !== 'xac-nhan';
    document.getElementById('gm-thanh-gio').hidden = ten !== 'thuc-don';
    document.getElementById('gm-canh-bao').hidden = true;
    if (ten === 'xac-nhan') veXacNhan();
    window.scrollTo(0, 0);
  }

  document.getElementById('tim-mon').addEventListener('input', (e) => { tuKhoa = e.target.value; veThucDon(); });
  document.getElementById('gm-xem-lai').addEventListener('click', () => hienMan('xac-nhan'));
  document.getElementById('gm-quay-lai').addEventListener('click', () => hienMan('thuc-don'));

  document.getElementById('gm-gui').addEventListener('click', async (e) => {
    const nut = e.currentTarget;
    const canhBao = document.getElementById('gm-canh-bao');
    nut.disabled = true;
    const phieu = [...gio].map(([ma, d]) => ({ maMon: ma, soLuong: d.soLuong, ghiChu: d.ghiChu.trim() }));
    const phanHoi = await fetch('/phuc-vu/luot/' + du.maLuot + '/goi-mon', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ phieu: JSON.stringify(phieu) }),
    });
    if (phanHoi.redirected) return location.reload();
    const kq = await phanHoi.json();
    if (phanHoi.ok) {
      sessionStorage.removeItem(khoa);
      location.href = kq.chuyenDen;
      return;
    }
    // Lỗi (món vừa hết, bàn đã đổi trạng thái…): giữ nguyên giỏ để chọn lại
    canhBao.textContent = kq.thongBao;
    canhBao.hidden = false;
    nut.disabled = gio.size === 0;
  });

  veTatCa();
})();
