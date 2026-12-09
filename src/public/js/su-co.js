// Form chăm sóc / sự cố (views/order/su-co.ejs): chữ gợi ý theo loại, khóa nút khi chưa nhập, bỏ chọn món.
// Không có JS form vẫn gửi được: server kiểm tra lại mọi thứ.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('sc-form');
  const oNoiDung = document.getElementById('noi-dung');
  const nutGhiNhan = document.getElementById('sc-ghi-nhan');

  const capNhatNut = () => { nutGhiNhan.disabled = !oNoiDung.value.trim(); };
  oNoiDung.addEventListener('input', capNhatNut);
  capNhatNut();

  form.addEventListener('change', (e) => {
    if (e.target.name !== 'loai') return;
    oNoiDung.placeholder = e.target.value === 'ChamSoc' ? 'vd: thêm 1 xô đá, 4 cốc' : 'Mô tả sự cố…';
  });

  // Món liên quan là tùy chọn: chạm lại món đang chọn thì bỏ chọn (radio thường không bỏ được)
  form.addEventListener('pointerdown', (e) => {
    const nhan = e.target.closest('.sc-vien');
    if (!nhan) return;
    const o = document.getElementById(nhan.htmlFor);
    nhan.dataset.dangChon = o.checked ? '1' : '';
  });
  form.addEventListener('click', (e) => {
    const nhan = e.target.closest('.sc-vien');
    if (!nhan || !nhan.dataset.dangChon) return;
    e.preventDefault();
    document.getElementById(nhan.htmlFor).checked = false;
    nhan.dataset.dangChon = '';
  });
});
