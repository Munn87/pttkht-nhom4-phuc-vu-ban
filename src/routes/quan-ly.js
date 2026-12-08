const router = require('express').Router();
const db = require('../db');
const { requireRole } = require('../middleware/auth');
const { danhDauHetMon } = require('../nghiep-vu/het-mon');
const url = '/quan-ly/phan-cong';
const dangLam = "VaiTro='PhucVu' AND TrangThai='DangLam'";
const dm = d => d.slice(8) + '/' + d.slice(5, 7);
const doiNgay = (d, n) => db.prepare("SELECT date(?, ?) d").get(d, n + ' days').d;
const loi = (res, thongBao) => res.status(400).render('loi', { tieuDe: 'Lịch không hợp lệ', thongBao });

router.use(requireRole('QuanLy'));
router.get('/', (req, res) => res.render('quan-ly/index', { tieuDe: 'Quản lý' }));

function layTuan(d, macDinh = false) {
  const nay = db.prepare("SELECT date('now','localtime') d").get().d;
  if (macDinh && d === undefined) d = nay;
  if (typeof d !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(d) || doiNgay(d, 0) !== d) return null;
  const dau = db.prepare("SELECT date(?, 'weekday 0', '-6 days') d").get(d).d;
  if (!dau || !doiNgay(dau, 6)) return null;
  const ngay = Array.from({ length: 7 }, (_, i) => doiNgay(dau, i));
  return { nay, dau, ngay, cuoi: ngay[6], truoc: doiNgay(dau,-7), sau: doiNgay(dau,7) };
}

function danhMuc() {
  const nv = db.prepare('SELECT MaNV, HoTen FROM NhanVien WHERE ' + dangLam + ' ORDER BY HoTen').all();
  const ca = db.prepare('SELECT * FROM CaLamViec ORDER BY GioBatDau').all();
  for (const c of ca) {
    const ten = c.TenCa.replace(/^ca\s+/i, '');
    c.ten = ten.charAt(0).toUpperCase() + ten.slice(1);
  }
  const khu = db.prepare('SELECT * FROM KhuVuc ORDER BY MaKV').all();
  const chon = new Map([['', { ten: 'Nghỉ', ca: [], mau: 'transparent' }]]);
  khu.forEach((k,i) => {
    const mau = 'hsl(' + ((158 + i * 107) % 360) + ' 62% 91%)';
    for (const c of [...ca, { MaCa: 'tat-ca', ten: 'Cả ngày' }]) {
      chon.set(c.MaCa + ':' + k.MaKV, {
        ten: c.ten + ' · ' + k.TenKV, mau, khu: k.MaKV,
        ca: c.MaCa === 'tat-ca' ? ca.map(x => x.MaCa) : [c.MaCa],
      });
    }
  });
  return { nv, ca, khu, chon };
}

function docO(t, chon) {
  const nhom = new Map();
  for (const p of db.prepare('SELECT * FROM PhanCong WHERE NgayLam BETWEEN ? AND ? ORDER BY MaCa').all(t.dau,t.cuoi)) {
    const key = p.MaNV + '/' + p.NgayLam;
    if (!nhom.has(key)) nhom.set(key, []);
    nhom.get(key).push(p);
  }
  const o = new Map();
  for (const [key, rows] of nhom) {
    const k = rows[0].MaKV;
    const ma = (rows.length === 1 ? rows[0].MaCa : 'tat-ca') + ':' + k;
    if (rows.every(p => p.MaKV === k) && chon.get(ma).ca.length === rows.length) {
      o.set(key, { ma });
    } else {
      o.set(key, { ma: 'giu', ten: 'Giữ nguyên: ' + rows.map(p => chon.get(p.MaCa + ':' + p.MaKV).ten).join(', ') });
    }
  }
  return o;
}

router.get('/phan-cong', (req,res) => {
  const t = layTuan(req.query.tuan, true);
  if (!t) return loi(res,'Ngày xem lịch không hợp lệ.');
  const m = danhMuc();
  const dem = db.prepare(`SELECT NgayLam, MaCa, MaKV, count(*) n FROM PhanCong
    JOIN NhanVien USING(MaNV) WHERE ${dangLam} AND NgayLam BETWEEN ? AND ?
    GROUP BY NgayLam, MaCa, MaKV`).all(t.dau,t.cuoi);
  const tong = t.ngay.map(d => m.ca.map(c => {
    const ds = dem.filter(x => x.NgayLam === d && x.MaCa === c.MaCa);
    return { ten: c.ten, n: ds.reduce((s,x) => s+x.n,0),
      thieu: m.khu.filter(k => !ds.some(x => x.MaKV === k.MaKV)).map(k => k.TenKV) };
  }));
  res.render('quan-ly/phan-cong', { tieuDe: 'Phân công ca', t, dm, url, ...m, tong, o: docO(t,m.chon) });
});

const xoa = db.prepare('DELETE FROM PhanCong WHERE MaNV=? AND NgayLam=?');
const them = db.prepare('INSERT INTO PhanCong(MaNV,MaCa,NgayLam,MaKV) VALUES(?,?,?,?)');
function luu(t, body) {
  const { nv, chon } = danhMuc();
  const cu = docO(t,chon);
  const sua = [];
  // express.urlencoded({ extended: false }) giữ nguyên tên o[MaNV][NgayLam].
  for (const [key,ma] of Object.entries(body)) {
    if (key === 'tuan') continue;
    const match = /^o\[(\d+)\]\[([\d-]+)\]$/.exec(key);
    if (!match || !t.ngay.includes(match[2])) return null;
    const [,id,d] = match;
    if (d < t.nay) continue;
    if (!nv.some(n => String(n.MaNV) === id)) return null;
    const truoc = cu.get(id+'/'+d)?.ma ?? '';
    if (ma === truoc) continue;
    if (!chon.has(ma)) return null;
    sua.push({ id,d,v:chon.get(ma) });
  }
  // Thay trọn ngày để bỏ cả ca cũ khi chuyển từ cả ngày sang một ca hoặc nghỉ.
  for (const { id,d,v } of sua) {
    xoa.run(id,d);
    for (const c of v.ca) them.run(id,c,d,v.khu);
  }
  return { loai:'success', noiDung:'Đã lưu lịch tuần '+dm(t.dau)+' – '+dm(t.cuoi) };
}

function chep(t) {
  const tu = t.nay > t.dau ? t.nay : t.dau;
  if (db.prepare('SELECT 1 FROM PhanCong WHERE NgayLam BETWEEN ? AND ? LIMIT 1').get(tu,t.cuoi)) {
    return { loai:'warning', noiDung:'Tuần này đã có phân công, hãy sửa trực tiếp' };
  }
  const kq = db.prepare(`INSERT INTO PhanCong(MaNV,MaCa,NgayLam,MaKV)
    SELECT MaNV,MaCa,date(NgayLam,'+7 days'),MaKV FROM PhanCong JOIN NhanVien USING(MaNV)
    WHERE NgayLam BETWEEN ? AND date(?,'-1 day') AND date(NgayLam,'+7 days') >= ? AND ${dangLam}`)
    .run(t.truoc,t.dau,t.nay);
  return { loai:'success', noiDung:'Đã chép '+kq.changes+' dòng phân công.' };
}

function ghi(xuLy) {
  const giaoDich = db.transaction(body => {
    const t = layTuan(body?.tuan);
    if (!t || t.dau !== body.tuan) return null;
    return xuLy(t,body);
  });
  return (req,res) => {
    const tin = giaoDich.immediate(req.body);
    if (!tin) return loi(res,'Kiểm tra lại tuần, nhân viên, ca và khu. Chưa ghi thay đổi nào.');
    req.session.thongBao = tin;
    res.redirect(303,url+'?tuan='+req.body.tuan);
  };
}
router.post('/phan-cong',ghi(luu));
router.post('/phan-cong/chep-tuan-truoc',ghi(chep));

// ===== Quản lý món (B2, UC02). Không có chức năng xóa món =====
const urlMon = '/quan-ly/mon';
const TEN_NOI = { Bep: 'Bếp', Quay: 'Quầy bia' };

const layDanhMuc = db.prepare('SELECT MaDM, TenDM, NoiCheBien FROM DanhMuc ORDER BY ThuTu, MaDM');
const layDsMon = db.prepare(`
  SELECT m.MaMon, m.TenMon, m.MaDM, m.DonGia, m.DonViTinh, m.ConPhucVu, m.LaMonDacBiet
  FROM MonAn m JOIN DanhMuc d ON d.MaDM = m.MaDM
  ORDER BY d.ThuTu, d.MaDM, m.MaMon`);
const layMon = db.prepare(`
  SELECT MaMon, TenMon, MaDM, DonGia, DonViTinh, LaMonDacBiet, ThoiGianCheBien
  FROM MonAn WHERE MaMon = ?`);
const layNoiCheBien = db.prepare(
  'SELECT d.NoiCheBien FROM MonAn m JOIN DanhMuc d ON d.MaDM = m.MaDM WHERE m.MaMon = ?');
const coDanhMuc = db.prepare('SELECT 1 FROM DanhMuc WHERE MaDM = ?');
const themMon = db.prepare(`
  INSERT INTO MonAn (TenMon, MaDM, DonGia, DonViTinh, LaMonDacBiet, ThoiGianCheBien)
  VALUES (@TenMon, @MaDM, @DonGia, @DonViTinh, @LaMonDacBiet, @ThoiGianCheBien)`);
// R9: sửa giá chỉ đổi MonAn; ChiTietOrder.DonGiaBan đã chốt lúc gọi nên không đụng tới
const suaMon = db.prepare(`
  UPDATE MonAn SET TenMon = @TenMon, MaDM = @MaDM, DonGia = @DonGia, DonViTinh = @DonViTinh,
         LaMonDacBiet = @LaMonDacBiet, ThoiGianCheBien = @ThoiGianCheBien
  WHERE MaMon = @MaMon`);
const banLai = db.prepare('UPDATE MonAn SET ConPhucVu = 1 WHERE MaMon = ? AND ConPhucVu = 0');

// Chỉ nhận chuỗi toàn chữ số (loại 12.5, -1, 1e3, "abc"); sai thì trả null
function soNguyen(chuoi) {
  if (!/^\d+$/.test(chuoi)) return null;
  const so = Number(chuoi);
  return Number.isSafeInteger(so) ? so : null;
}

// Kiểm tra dữ liệu form ở server. nhap: giữ nguyên chữ đã gõ để hiện lại; duLieu: để ghi DB
function docFormMon(body = {}) {
  const chu = (ten) => String(body[ten] ?? '').trim();
  const nhap = {
    TenMon: chu('TenMon'), MaDM: chu('MaDM'), DonGia: chu('DonGia'), DonViTinh: chu('DonViTinh'),
    LaMonDacBiet: body.LaMonDacBiet === '1' ? 1 : 0, ThoiGianCheBien: chu('ThoiGianCheBien'),
  };
  const duLieu = {
    ...nhap,
    MaDM: soNguyen(nhap.MaDM),
    DonGia: soNguyen(nhap.DonGia),
    ThoiGianCheBien: nhap.ThoiGianCheBien === '' ? null : soNguyen(nhap.ThoiGianCheBien),
  };
  const loiO = {};
  if (!nhap.TenMon) loiO.TenMon = 'Nhập tên món.';
  if (duLieu.MaDM === null || !coDanhMuc.get(duLieu.MaDM)) loiO.MaDM = 'Chọn danh mục.';
  if (!duLieu.DonGia) loiO.DonGia = 'Giá phải là số nguyên dương, ví dụ 15000.';
  if (!nhap.DonViTinh) loiO.DonViTinh = 'Nhập đơn vị tính.';
  if (nhap.ThoiGianCheBien !== '' && duLieu.ThoiGianCheBien === null) {
    loiO.ThoiGianCheBien = 'Để trống hoặc nhập số phút nguyên từ 0.';
  }
  return { nhap, duLieu, loiO, hopLe: Object.keys(loiO).length === 0 };
}

const khongThayMon = (res) =>
  res.status(404).render('loi', { tieuDe: 'Không tìm thấy món', thongBao: 'Món này không tồn tại.' });

function hienForm(res, { maMon = null, nhap, loiO = {} }) {
  res.status(Object.keys(loiO).length ? 400 : 200).render('quan-ly/mon-form', {
    tieuDe: maMon ? 'Sửa món' : 'Thêm món',
    hanhDong: maMon ? `${urlMon}/${maMon}/sua` : `${urlMon}/them`,
    urlMon, maMon, nhap, loiO, dsDanhMuc: layDanhMuc.all(), tenNoi: TEN_NOI,
  });
}

// Số dòng đang chờ làm của từng món, để ghi vào hộp xác nhận "Hết món"
const demDongCho = db.prepare(`
  SELECT MaMon, count(*) AS SoDongCho FROM ChiTietOrder
  WHERE TrangThai = 'DaDat' GROUP BY MaMon`);

router.get('/mon', (req, res) => {
  const dangCho = new Map(demDongCho.all().map((d) => [d.MaMon, d.SoDongCho]));
  const dsMon = layDsMon.all().map((m) => ({ ...m, SoDongCho: dangCho.get(m.MaMon) || 0 }));
  const nhom = layDanhMuc.all()
    .map((d) => ({ ...d, mon: dsMon.filter((m) => m.MaDM === d.MaDM) }))
    .filter((d) => d.mon.length);
  res.render('quan-ly/mon', { tieuDe: 'Món ăn', urlMon, nhom, tenNoi: TEN_NOI });
});

router.get('/mon/them', (req, res) => hienForm(res, { nhap: {} }));

router.post('/mon/them', (req, res) => {
  const { nhap, duLieu, loiO, hopLe } = docFormMon(req.body);
  if (!hopLe) return hienForm(res, { nhap, loiO });
  themMon.run(duLieu);
  req.session.thongBao = { loai: 'success', noiDung: 'Đã thêm món ' + duLieu.TenMon };
  res.redirect(303, urlMon);
});

router.get('/mon/:maMon/sua', (req, res) => {
  const mon = layMon.get(req.params.maMon);
  if (!mon) return khongThayMon(res);
  hienForm(res, { maMon: mon.MaMon, nhap: mon });
});

router.post('/mon/:maMon/sua', (req, res) => {
  const mon = layMon.get(req.params.maMon);
  if (!mon) return khongThayMon(res);
  const { nhap, duLieu, loiO, hopLe } = docFormMon(req.body);
  if (!hopLe) return hienForm(res, { maMon: mon.MaMon, nhap, loiO });
  suaMon.run({ ...duLieu, MaMon: mon.MaMon });
  req.session.thongBao = { loai: 'success', noiDung: 'Đã lưu món ' + duLieu.TenMon };
  res.redirect(303, urlMon);
});

router.post('/mon/:maMon/het-mon', (req, res) => {
  const mon = layMon.get(req.params.maMon);
  if (!mon) return khongThayMon(res);
  const dsAnhHuong = danhDauHetMon(mon.MaMon, req.session.nguoiDung.MaNV);
  if (!dsAnhHuong) {
    req.session.thongBao = { loai: 'danger', noiDung: 'Dữ liệu đã thay đổi, vui lòng tải lại' };
    return res.redirect(303, urlMon);
  }

  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công
  const { NoiCheBien } = layNoiCheBien.get(mon.MaMon);
  const phong = ['quan-ly', NoiCheBien === 'Bep' ? 'bep' : 'quay',
    ...dsAnhHuong.map((d) => 'phuc-vu:' + d.maNVPhuTrach)];
  req.app.get('io').to(phong).emit('item:unavailable', { maMon: mon.MaMon });
  req.session.thongBao = {
    loai: 'success',
    noiDung: `Đã báo hết món ${mon.TenMon}. ${dsAnhHuong.length} dòng đang chờ chuyển Không phục vụ được.`,
  };
  res.redirect(303, urlMon);
});

router.post('/mon/:maMon/ban-lai', (req, res) => {
  const mon = layMon.get(req.params.maMon);
  if (!mon) return khongThayMon(res);
  req.session.thongBao = banLai.run(mon.MaMon).changes
    ? { loai: 'success', noiDung: 'Đã bán lại món ' + mon.TenMon }
    : { loai: 'danger', noiDung: 'Dữ liệu đã thay đổi, vui lòng tải lại' };
  res.redirect(303, urlMon);
});

module.exports = router;
