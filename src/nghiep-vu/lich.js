// Dữ liệu hiển thị trang Phân công ca (/quan-ly/phan-cong): chỉ đọc. Ghi lịch vẫn ở routes/quan-ly.js.
//
//   const { duLieuLich } = require('../nghiep-vu/lich');
//   duLieuLich(tuan, { nv, ca, khu })  // tuan từ layTuan(), danh mục từ danhMuc()
const db = require('../db');

const layPhanCongTuan = db.prepare('SELECT MaNV, MaCa, NgayLam, MaKV FROM PhanCong WHERE NgayLam BETWEEN ? AND ?');

const THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const ngayThang = (d) => d.slice(8) + '/' + d.slice(5, 7);

function duLieuLich(t, { nv, ca, khu }) {
  // Mỗi hàng của bảng theo ngày: phục vụ chia theo khu, thu ngân và dọn bàn một hàng
  const hang = [
    ...khu.map((k) => ({ ten: 'Phục vụ', phu: k.TenKV, vaiTro: 'PhucVu', maKV: k.MaKV })),
    { ten: 'Thu ngân', phu: '', vaiTro: 'ThuNgan', maKV: 0 },
    { ten: 'Dọn bàn', phu: '', vaiTro: 'DonBan', maKV: 0 },
  ];
  const nhom = new Map();
  for (const p of layPhanCongTuan.all(t.dau, t.cuoi)) {
    const khoa = p.MaNV + '/' + p.NgayLam;
    if (!nhom.has(khoa)) nhom.set(khoa, []);
    nhom.get(khoa).push(p);
  }
  const tenKhu = new Map(khu.map((k) => [k.MaKV, k.TenKV]));
  const tenCa = new Map(ca.map((c) => [c.MaCa, c.ten]));

  // Một người trong một ngày. mau: nghi | ca-0 (ca đầu) | ca-1 | ca-ngay.
  // maKV = 0 khi không thuộc khu nào (thu ngân, dọn bàn); null khi nghỉ hoặc hai ca ở hai khu khác nhau
  function trangThai(maNV, d) {
    const dong = nhom.get(maNV + '/' + d) || [];
    if (!dong.length) return { mau: 'nghi', ten: 'Nghỉ', maCa: '', maKV: null, tenKhu: '', dsCa: [] };
    const caNgay = dong.length === ca.length;
    const cungKhu = dong.every((p) => p.MaKV === dong[0].MaKV);
    return {
      mau: caNgay ? 'ca-ngay' : 'ca-' + ca.findIndex((c) => c.MaCa === dong[0].MaCa),
      ten: caNgay ? 'Cả ngày' : dong.map((p) => tenCa.get(p.MaCa)).join(', '),
      maCa: caNgay ? 'tat-ca' : String(dong[0].MaCa),
      maKV: cungKhu ? dong[0].MaKV ?? 0 : null,
      tenKhu: cungKhu ? tenKhu.get(dong[0].MaKV) || '' : 'Khác khu',
      dsCa: dong.map((p) => p.MaCa),
    };
  }

  const dsNgay = t.ngay.map((d, i) => {
    const dsHang = hang.map((h) => ({
      ...h,
      ca: ca.map((c) => ({
        maCa: c.MaCa,
        nguoi: nv.filter((n) => n.VaiTro === h.vaiTro
            && (nhom.get(n.MaNV + '/' + d) || []).some((p) => p.MaCa === c.MaCa && (p.MaKV ?? 0) === h.maKV))
          .map((n) => ({ MaNV: n.MaNV, HoTen: n.HoTen, mau: trangThai(n.MaNV, d).mau })),
      })),
    }));
    return {
      d, nhan: THU[i] + ' ' + ngayThang(d), qua: d < t.nay, homNay: d === t.nay, dsHang,
      soTrong: dsHang.reduce((tong, o) => tong + o.ca.filter((x) => !x.nguoi.length).length, 0),
    };
  });

  const nguoi = nv.map((n) => ({ ...n, ngay: Object.fromEntries(t.ngay.map((d) => [d, trangThai(n.MaNV, d)])) }));
  // Bảng cả tuần: nhân viên gom theo vai trò
  const nhomVaiTro = [['PhucVu', 'Phục vụ'], ['ThuNgan', 'Thu ngân'], ['DonBan', 'Dọn bàn']]
    .map(([vaiTro, ten]) => ({ ten, ds: nguoi.filter((p) => p.VaiTro === vaiTro) }))
    .filter((g) => g.ds.length);
  return {
    dsNgay, nguoi, nhomVaiTro,
    // Ngày mở sẵn: hôm nay nếu đang xem tuần này, không thì thứ Hai
    ngayChon: t.ngay.includes(t.nay) ? t.nay : t.dau,
    tuan: `${ngayThang(t.dau)} – ${ngayThang(t.cuoi)}/${t.cuoi.slice(0, 4)}`,
  };
}

module.exports = { duLieuLich };
