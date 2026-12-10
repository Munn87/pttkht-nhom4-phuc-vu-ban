// Phân công ca: đổi cách xem, chọn ngày, hộp đổi ca và thêm người (xem views/quan-ly/phan-cong.ejs).
(() => {
  const du = JSON.parse(document.getElementById('pc-du-lieu').textContent);
  const form = document.getElementById('pc-form');
  const oGui = document.getElementById('pc-o');
  const hopSua = document.getElementById('pc-hop-sua');
  const hopThem = document.getElementById('pc-hop-them');
  const tao = (the, lop, chu) => Object.assign(document.createElement(the), { className: lop, textContent: chu ?? '' });

  // Lưu cách xem và ngày đang chọn để sau khi lưu (trang tải lại) vẫn ở đúng chỗ
  const nho = {
    doc: (k) => sessionStorage.getItem('pc.' + k),
    ghi: (k, v) => sessionStorage.setItem('pc.' + k, v),
  };
  function chonXem(xem) {
    document.querySelectorAll('[data-khi]').forEach((e) => { e.hidden = e.dataset.khi !== xem; });
    document.querySelectorAll('[data-xem]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.xem === xem));
    nho.ghi('xem', xem);
  }
  function chonNgay(d) {
    const bang = document.querySelector('[data-bang="' + d + '"]');
    if (!bang) return;
    document.querySelectorAll('[data-bang]').forEach((e) => { e.hidden = e !== bang; });
    document.querySelectorAll('[data-ngay]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ngay === d));
    nho.ghi('ngay', d);
  }

  // Gửi một ô lịch: '' = nghỉ, "MaCa:MaKV" hoặc "tat-ca:MaKV"; MaKV = 0 là không thuộc khu nào
  function luu(maNV, d, giaTri) {
    oGui.name = 'o[' + maNV + '][' + d + ']';
    oGui.value = giaTri;
    form.submit();
  }

  function nutChon(chu, dang, khiBam) {
    const nut = tao('button', 'pc-chon', chu);
    nut.type = 'button';
    nut.setAttribute('aria-pressed', dang);
    nut.addEventListener('click', khiBam);
    return nut;
  }

  function moSua(maNV, d) {
    const p = du.nguoi.find((x) => x.ma === maNV);
    const v = p.ngay[d];
    const coKhu = p.vaiTro === 'PhucVu';
    let caCho = null; // ca đã chọn nhưng còn thiếu khu
    function ve() {
      const caHien = caCho ?? v.maCa;
      document.getElementById('pc-sua-ten').textContent = p.ten;
      document.getElementById('pc-sua-ngay').textContent = p.tenVaiTro + ' · ' + du.nhanNgay[d];
      const dsCa = [{ ma: '', ten: 'Nghỉ' }, ...du.ca.map((c) => ({ ma: String(c.ma), ten: c.ten })), { ma: 'tat-ca', ten: 'Cả ngày' }];
      document.getElementById('pc-sua-ca').replaceChildren(...dsCa.map((c) => nutChon(c.ten, caHien === c.ma, () => {
        if (!c.ma) return luu(maNV, d, '');
        if (!coKhu) return luu(maNV, d, c.ma + ':0');
        if (v.maKV) return luu(maNV, d, c.ma + ':' + v.maKV);
        caCho = c.ma;
        ve();
      })));
      document.getElementById('pc-sua-khu').hidden = !coKhu || !caHien;
      const nhan = document.getElementById('pc-nhan-khu');
      nhan.textContent = caCho ? 'Chọn khu để lưu' : 'Khu';
      nhan.classList.toggle('thieu', Boolean(caCho));
      document.getElementById('pc-sua-ds-khu').replaceChildren(...du.khu.map((k) =>
        nutChon(k.ten, !caCho && v.maKV === k.ma, () => luu(maNV, d, caHien + ':' + k.ma))));
    }
    ve();
    hopSua.showModal();
  }

  // Chỉ gợi ý người chưa làm ca đó; đang làm ca kia thì thành cả ngày ở khu đang thêm
  function moThem(maCa, maKV, vaiTro, d) {
    const khu = du.khu.find((k) => k.ma === maKV); // không có với thu ngân, dọn bàn
    const ca = du.ca.find((c) => c.ma === maCa);
    const cungVai = du.nguoi.filter((p) => p.vaiTro === vaiTro);
    const tenHang = cungVai.length ? cungVai[0].tenVaiTro + (khu ? ' ' + khu.ten : '') : 'Thêm người';
    document.getElementById('pc-them-tieu-de').textContent = ca.ten + ' · ' + tenHang + ' · ' + du.nhanNgay[d];
    const ds = cungVai.filter((p) => !p.ngay[d].dsCa.includes(maCa)).map((p) => {
      const v = p.ngay[d];
      const nut = tao('button', 'pc-nguoi');
      nut.type = 'button';
      nut.append(tao('b', '', p.ten), tao('small', '', v.dsCa.length
        ? 'Đang làm ' + v.ten.toLowerCase() + (khu ? ' · ' + v.tenKhu : '') + ' → cả ngày' + (khu ? ' · ' + khu.ten : '')
        : 'Đang nghỉ'));
      nut.addEventListener('click', () => luu(p.ma, d, (v.dsCa.length ? 'tat-ca' : maCa) + ':' + maKV));
      return nut;
    });
    document.getElementById('pc-ung-vien').replaceChildren(...(ds.length ? ds : [tao('p', '', 'Không còn ai trống trong ca này.')]));
    hopThem.showModal();
  }

  document.addEventListener('click', (e) => {
    const nut = e.target.closest('button');
    if (!nut || nut.disabled) return;
    const ds = nut.dataset;
    if (ds.xem) chonXem(ds.xem);
    else if (ds.ngay) chonNgay(ds.ngay);
    else if (ds.moNgay) { chonXem('ngay'); chonNgay(ds.moNgay); }
    else if (ds.sua) moSua(Number(ds.sua), ds.d);
    else if (ds.them) moThem(Number(ds.them), Number(ds.kv), ds.vai, ds.d);
  });

  if (nho.doc('xem') === 'tuan') chonXem('tuan');
  // Ngày đã nhớ chỉ dùng khi thuộc tuần đang xem
  if (nho.doc('ngay')) chonNgay(nho.doc('ngay'));
})();
