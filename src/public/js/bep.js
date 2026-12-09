// Bếp và quầy bia: gửi thao tác bằng fetch rồi tải lại vùng hàng đợi (xem views/bep).
document.addEventListener('DOMContentLoaded', () => {
  const vung = document.getElementById('vung-bep');
  const khungThongBao = document.getElementById('bep-thong-bao');
  const goc = vung.dataset.goc;
  let htmlCu = null;
  let dangTai = false;
  let hen = null;

  function hienThongBao(loai, noiDung) {
    khungThongBao.textContent = noiDung;
    khungThongBao.className = 'bep-thong-bao ' + loai;
    khungThongBao.hidden = false;
    clearTimeout(hen);
    hen = setTimeout(() => { khungThongBao.hidden = true; }, 3500);
  }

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
      if (!confirm('Báo hết ' + nut.dataset.ten + '? Các phiếu đang chờ làm sẽ chuyển Hết món và báo phục vụ.')) return;
      gui('/het-mon', new URLSearchParams({ maMon: nut.dataset.hetMon }), nut);
    } else if (nut.dataset.banLai) {
      gui('/ban-lai', new URLSearchParams({ maMon: nut.dataset.banLai }), nut);
    }
  });

  // theoDoi nạp ở cuối trang nên đợi DOMContentLoaded; 15 giây một lần để số phút chờ tăng
  theoDoi(['order:new', 'item:status', 'item:unavailable'], taiLai);
  setInterval(taiLai, 15000);
});
