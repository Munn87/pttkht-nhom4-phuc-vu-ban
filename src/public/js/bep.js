// Bếp và quầy bia: gửi thao tác bằng fetch rồi tải lại vùng hàng đợi (xem views/bep).
document.addEventListener('DOMContentLoaded', () => {
  const vung = document.getElementById('vung-bep');
  const goc = vung.dataset.goc;
  let htmlCu = null;
  let dangTai = false;

  async function taiVung() {
    if (dangTai) return;
    dangTai = true;
    const phanHoi = await fetch(vung.dataset.duongDan).finally(() => { dangTai = false; });
    // Hết phiên đăng nhập: tải lại cả trang để về màn hình đăng nhập
    if (phanHoi.redirected) return location.reload();
    if (!phanHoi.ok) return;
    const html = await phanHoi.text();
    if (html === htmlCu) return;
    htmlCu = html;
    vung.innerHTML = html;
  }

  // Đang chọn lý do từ chối thì không tải lại, kẻo mất ô đang gõ
  const dangChonLyDo = () => vung.querySelector('.bep-ly-do:not([hidden])');
  const taiLai = () => { if (!dangChonLyDo()) taiVung(); };

  async function gui(duongDan, thamSo, nut) {
    if (nut) nut.disabled = true;
    const phanHoi = await fetch(goc + duongDan, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: thamSo,
    });
    if (phanHoi.redirected) return location.reload();
    const kq = await phanHoi.json();
    hienThongBao(kq.loai, kq.thongBao);
    htmlCu = null;
    taiVung();
  }

  // Hộp xác nhận hết món; bấm Quay lại hoặc phím Esc thì không gửi gì
  const hop = document.getElementById('hop-het-mon');
  let monCho = null;
  function hoiHetMon(maMon, ten) {
    monCho = maMon;
    hop.returnValue = '';
    hop.querySelector('h2').textContent = 'Báo hết ' + ten + '?';
    hop.showModal();
  }
  hop.addEventListener('close', () => {
    if (hop.returnValue === 'het-mon') gui('/het-mon', new URLSearchParams({ maMon: monCho }));
  });

  vung.addEventListener('click', (e) => {
    const nut = e.target.closest('button');
    if (!nut) return;
    const tieuDe = nut.closest('.bep-the, .bep-dong-huy');

    if (nut.dataset.moLyDo !== undefined || nut.dataset.dongLyDo !== undefined) {
      const hangNut = tieuDe.querySelector('.bep-hanh-dong-huy');
      const khungLyDo = tieuDe.querySelector('.bep-ly-do');
      const mo = nut.dataset.moLyDo !== undefined;
      hangNut.hidden = mo;
      khungLyDo.hidden = !mo;
      if (!mo) khungLyDo.querySelector('.bep-ly-do-khac').hidden = true;
    } else if (nut.dataset.moKhac !== undefined) {
      const o = tieuDe.querySelector('.bep-ly-do-khac');
      o.hidden = false;
      o.querySelector('input').focus();
    } else if (nut.dataset.hanhDong) {
      const thamSo = new URLSearchParams();
      nut.dataset.dong.split(',').forEach((d) => thamSo.append('dong', d));
      if (nut.dataset.hanhDong === 'tu-choi') {
        const lyDo = nut.dataset.lyDoTuO !== undefined
          ? nut.closest('.bep-ly-do-khac').querySelector('input').value
          : nut.dataset.lyDo;
        thamSo.append('lyDo', lyDo);
      }
      gui('/mon/' + nut.dataset.hanhDong, thamSo, nut);
    } else if (nut.dataset.hetMon) {
      hoiHetMon(nut.dataset.hetMon, nut.dataset.ten);
    } else if (nut.dataset.banLai) {
      gui('/ban-lai', new URLSearchParams({ maMon: nut.dataset.banLai }), nut);
    }
  });

  // theoDoi nạp ở cuối trang nên đợi DOMContentLoaded; 15 giây một lần để số phút chờ tăng
  theoDoi(['order:new', 'item:status', 'item:unavailable'], taiLai);
  setInterval(taiLai, 15000);
});
