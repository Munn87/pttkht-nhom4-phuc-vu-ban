const router = require('express').Router();
const db = require('../db');
const { requireRole } = require('../middleware/auth');
const { danhDauHetMon } = require('../nghiep-vu/het-mon');
const { dinhDangTien } = require('../middleware/giao-dien');
const { TEN_LOAI_YC, TEN_TRANG_THAI_YC, CACH_XU_LY, tenCachGiamGia, tomTatSuCoLuot } = require('../nghiep-vu/su-co');
const { TEN_KY, layKy, layBaoCao, taoCsv, ngayMocTuChon, layDsNam } = require('../nghiep-vu/bao-cao');
const { layTongQuan, demSuCoMoi, suCoMoiNhat } = require('../nghiep-vu/tong-quan');
const { duLieuLich } = require('../nghiep-vu/lich');
const { anhMon, luuAnhMon } = require('../nghiep-vu/anh-mon');
const url = '/quan-ly/phan-cong';
// Các vai trò được phân ca; chỉ phục vụ gắn với khu
const dangLam = "VaiTro IN ('PhucVu','ThuNgan','DonBan') AND TrangThai='DangLam'";
const dm = d => d.slice(8) + '/' + d.slice(5, 7);
const doiNgay = (d, n) => db.prepare("SELECT date(?, ?) d").get(d, n + ' days').d;
const loi = (res, thongBao) => res.status(400).render('loi', { tieuDe: 'Lịch không hợp lệ', thongBao });

router.use(requireRole('QuanLy'));
router.use('/nhan-vien', require('./nhan-vien'));
router.get('/', (req, res) => res.render('quan-ly/index', { tieuDe: 'Tổng quan', tq: layTongQuan() }));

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
  const nv = db.prepare('SELECT MaNV, HoTen, VaiTro FROM NhanVien WHERE ' + dangLam + ' ORDER BY HoTen').all();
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
  // "MaCa:0" là ca không thuộc khu nào (thu ngân, dọn bàn)
  for (const c of [...ca, { MaCa: 'tat-ca', ten: 'Cả ngày' }]) {
    chon.set(c.MaCa + ':0', { ten: c.ten, khu: null, ca: c.MaCa === 'tat-ca' ? ca.map(x => x.MaCa) : [c.MaCa] });
  }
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
    const ma = (rows.length === 1 ? rows[0].MaCa : 'tat-ca') + ':' + (k ?? 0);
    if (rows.every(p => p.MaKV === k) && chon.get(ma).ca.length === rows.length) {
      o.set(key, { ma });
    } else {
      o.set(key, { ma: 'giu', ten: 'Giữ nguyên: ' + rows.map(p => chon.get(p.MaCa + ':' + (p.MaKV ?? 0)).ten).join(', ') });
    }
  }
  return o;
}

router.get('/phan-cong', (req,res) => {
  const t = layTuan(req.query.tuan, true);
  if (!t) return loi(res,'Ngày xem lịch không hợp lệ.');
  const m = danhMuc();
  res.render('quan-ly/phan-cong', { tieuDe: 'Phân công ca', t, url, ...m, lich: duLieuLich(t, m) });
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
    const nguoi = nv.find(n => String(n.MaNV) === id);
    if (!nguoi) return null;
    const truoc = cu.get(id+'/'+d)?.ma ?? '';
    if (ma === truoc) continue;
    if (!chon.has(ma)) return null;
    // Phục vụ phải có khu, thu ngân và dọn bàn thì không
    if (ma !== '' && (nguoi.VaiTro === 'PhucVu') !== (chon.get(ma).khu != null)) return null;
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
    anhHienTai: anhMon(maMon),
  });
}

// Số dòng đang chờ làm của từng món, để ghi vào hộp xác nhận "Hết món"
const demDongCho = db.prepare(`
  SELECT MaMon, count(*) AS SoDongCho FROM ChiTietOrder
  WHERE TrangThai = 'DaDat' GROUP BY MaMon`);

router.get('/mon', (req, res) => {
  const dangCho = new Map(demDongCho.all().map((d) => [d.MaMon, d.SoDongCho]));
  const dsMon = layDsMon.all().map((m) => ({
    ...m, SoDongCho: dangCho.get(m.MaMon) || 0, AnhMon: anhMon(m.MaMon),
  }));
  const nhom = layDanhMuc.all()
    .map((d) => ({ ...d, mon: dsMon.filter((m) => m.MaDM === d.MaDM) }))
    .filter((d) => d.mon.length);
  res.render('quan-ly/mon', { tieuDe: 'Thực đơn', urlMon, nhom, tenNoi: TEN_NOI });
});

router.get('/mon/them', (req, res) => hienForm(res, { nhap: {} }));

router.post('/mon/them', (req, res) => {
  const { nhap, duLieu, loiO, hopLe } = docFormMon(req.body);
  if (!hopLe) return hienForm(res, { nhap, loiO });
  const maMoi = themMon.run(duLieu).lastInsertRowid;
  const kqAnh = luuAnhMon(maMoi, req.body?.AnhData);
  req.session.thongBao = kqAnh.ok
    ? { loai: 'success', noiDung: 'Đã thêm món ' + duLieu.TenMon }
    : { loai: 'warning', noiDung: `Đã thêm món ${duLieu.TenMon}, nhưng chưa lưu được ảnh: ${kqAnh.loi}` };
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
  const kqAnh = luuAnhMon(mon.MaMon, req.body?.AnhData);
  if (!kqAnh.ok) return hienForm(res, { maMon: mon.MaMon, nhap, loiO: { AnhMon: kqAnh.loi } });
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
    noiDung: `Đã báo hết món ${mon.TenMon}. ${dsAnhHuong.length} dòng đang chờ chuyển Hết món.`,
  };
  res.redirect(303, urlMon);
});

router.post('/mon/:maMon/ban-lai', (req, res) => {
  const mon = layMon.get(req.params.maMon);
  if (!mon) return khongThayMon(res);
  if (banLai.run(mon.MaMon).changes) {
    // Báo bếp / quầy tải lại danh sách món sau khi ghi CSDL thành công
    const { NoiCheBien } = layNoiCheBien.get(mon.MaMon);
    req.app.get('io').to(['quan-ly', NoiCheBien === 'Bep' ? 'bep' : 'quay']).emit('item:unavailable', { maMon: mon.MaMon });
    req.session.thongBao = { loai: 'success', noiDung: 'Đã bán lại món ' + mon.TenMon };
  } else {
    req.session.thongBao = { loai: 'danger', noiDung: 'Dữ liệu đã thay đổi, vui lòng tải lại' };
  }
  res.redirect(303, urlMon);
});

// ---------- Sự cố (B13, UC17): nhận xử lý → chọn cách xử lý → đóng phiếu ----------
// Yêu cầu chăm sóc do phục vụ tự đánh dấu xong nên không hiện ở đây.
const urlSuCo = '/quan-ly/su-co';
const layDsSuCo = db.prepare(`
  SELECT y.MaYC, y.Loai, y.NoiDung, y.TrangThai, y.CachXuLy, strftime('%H:%M', y.TGTao) AS Gio,
         nv.HoTen AS NguoiBao, l.TrangThai AS TrangThaiLuot,
         m.TenMon, c.SoLuong, c.TrangThai AS TrangThaiMon,
         (SELECT group_concat(b.SoBan, '+' ORDER BY b.SoBan) FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = l.MaLuot
             AND (lb.DenLuc IS NULL
               OR (NOT EXISTS (SELECT 1 FROM LuotPhucVu_Ban x WHERE x.MaLuot = l.MaLuot AND x.DenLuc IS NULL)
                   AND lb.DenLuc = (SELECT MAX(x.DenLuc) FROM LuotPhucVu_Ban x WHERE x.MaLuot = l.MaLuot)))) AS CacBan
  FROM YeuCauSuCo y
       JOIN LuotPhucVu l ON l.MaLuot = y.MaLuot
       JOIN NhanVien nv ON nv.MaNV = y.MaNVTao
       LEFT JOIN ChiTietOrder c ON c.MaOrder = y.MaOrder AND c.STT = y.STT
       LEFT JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE y.Loai <> 'ChamSoc'
    AND (l.TrangThai NOT IN ('DaDong', 'BoVe') OR date(y.TGTao) = date('now', 'localtime'))
  ORDER BY CASE y.TrangThai WHEN 'Moi' THEN 0 WHEN 'DangXuLy' THEN 1 ELSE 2 END, y.TGTao DESC`);

router.get('/su-co', (req, res) => {
  const dsSuCo = layDsSuCo.all().map((y) => ({
    ...y,
    // Trả món, làm lại: chỉ khi phiếu gắn món đã làm xong và bàn chưa gửi thu ngân (hóa đơn tạm chưa chốt tiền)
    doiMonDuoc: ['SanSang', 'DaPhucVu'].includes(y.TrangThaiMon) && y.TrangThaiLuot === 'DangPhucVu',
  }));
  res.render('quan-ly/su-co', { tieuDe: 'Sự cố', dsSuCo, urlSuCo, TEN_LOAI_YC, TEN_TRANG_THAI_YC, CACH_XU_LY });
});

// Số sự cố mới cho badge đỏ và thông báo nổi realtime của quản lý (js/chuong-thong-bao.js)
router.get('/su-co/so-moi', (req, res) => {
  const so = demSuCoMoi();
  const moi = so ? suCoMoiNhat() : null;
  res.json({
    so,
    tieuDe: moi ? `Sự cố mới · Bàn ${moi.CacBan || '?'} (${TEN_LOAI_YC[moi.Loai]}): ${moi.NoiDung}` : null,
  });
});

const baoVe = (req, res, loai, noiDung) => {
  req.session.thongBao = { loai, noiDung };
  res.redirect(303, urlSuCo);
};
const layPhongPhucVu = db.prepare(`
  SELECT l.MaLuot, l.MaNV FROM YeuCauSuCo y JOIN LuotPhucVu l ON l.MaLuot = y.MaLuot WHERE y.MaYC = ?`);
const nhanSuCo = db.prepare(`
  UPDATE YeuCauSuCo SET TrangThai = 'DangXuLy', MaNVXuLy = ?
  WHERE MaYC = ? AND Loai <> 'ChamSoc' AND TrangThai = 'Moi'`);

router.post('/su-co/:maYC/nhan', (req, res) => {
  const maYC = Number(req.params.maYC);
  if (!nhanSuCo.run(req.session.nguoiDung.MaNV, maYC).changes) return baoVe(req, res, 'danger', 'Dữ liệu đã thay đổi, vui lòng tải lại');
  const luot = layPhongPhucVu.get(maYC);
  req.app.get('io').to(['quan-ly', 'thu-ngan', 'phuc-vu:' + luot.MaNV]).emit('issue:new', { maLuot: luot.MaLuot, maYC });
  baoVe(req, res, 'success', 'Đã nhận xử lý sự cố.');
});

const layPhieuDong = db.prepare(`
  SELECT y.MaYC, y.MaLuot, y.MaOrder, y.STT, y.NoiDung, y.TrangThai, l.TrangThai AS TrangThaiLuot, l.MaNV AS MaNVPhuTrach,
         (SELECT group_concat(b.SoBan, '+' ORDER BY b.SoBan) FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = l.MaLuot AND lb.DenLuc IS NULL) AS CacBan,
         c.MaMon, c.SoLuong, c.DonGiaBan, c.NoiCheBien, c.TrangThai AS TrangThaiMon, m.TenMon, m.ConPhucVu
  FROM YeuCauSuCo y JOIN LuotPhucVu l ON l.MaLuot = y.MaLuot
       LEFT JOIN ChiTietOrder c ON c.MaOrder = y.MaOrder AND c.STT = y.STT
       LEFT JOIN MonAn m ON m.MaMon = c.MaMon
  WHERE y.MaYC = ? AND y.Loai <> 'ChamSoc'`);
const dongSuCo = db.prepare(`
  UPDATE YeuCauSuCo SET TrangThai = 'DaXuLy', TGXuLy = datetime('now', 'localtime'), CachXuLy = ?
  WHERE MaYC = ? AND TrangThai = 'DangXuLy'`);
const laySuCoCuaLuot = db.prepare('SELECT Loai, TrangThai, CachXuLy, MaNVXuLy FROM YeuCauSuCo WHERE MaLuot = ?');
const layHoaDonMo = db.prepare("SELECT MaHD, TamTinh FROM HoaDon WHERE MaLuot = ? AND TrangThai = 'ChuaThanhToan'");
const demKhoanThuCuaHD = db.prepare('SELECT COUNT(*) AS So FROM ThanhToan WHERE MaHD = ?');
const apGiamGiaHoaDon = db.prepare(`
  UPDATE HoaDon SET GiamGia = ?, LyDoGiam = 'Bù sự cố', MaNVDuyetGiam = ?, TongTien = TamTinh - ?
  WHERE MaHD = ? AND TrangThai = 'ChuaThanhToan'
    AND NOT EXISTS (SELECT 1 FROM ThanhToan WHERE MaHD = HoaDon.MaHD)`);
const traMon = db.prepare(`UPDATE ChiTietOrder SET TrangThai = 'TraLai', LyDo = ? WHERE MaOrder = ? AND STT = ? AND TrangThai = ?`);
const ghiLichSuMon = db.prepare(`
  INSERT INTO LichSuTrangThaiMon (MaOrder, STT, TrangThaiCu, TrangThaiMoi, MaNV, LyDo) VALUES (?, ?, ?, ?, ?, ?)`);
const themPhieuLamLai = db.prepare('INSERT INTO PhieuOrder (MaLuot, MaNV) VALUES (?, ?)');
const themDongLamLai = db.prepare(`
  INSERT INTO ChiTietOrder (MaOrder, STT, MaMon, SoLuong, DonGiaBan, GhiChu, NoiCheBien, TrangThai)
  VALUES (?, 1, ?, ?, ?, 'Làm lại do sự cố', ?, 'DaDat')`);

// Kiểm tra hết rồi mới ghi (immediate: không ai chen vào giữa lúc kiểm tra và lúc ghi)
const giaoDichDongSuCo = db.transaction((maYC, maNV, cach, pctGiam = 0) => {
  const y = layPhieuDong.get(maYC);
  if (!y || y.TrangThai !== 'DangXuLy') return { loi: 'doi' };
  if (cach.doiMon) {
    if (!y.MaOrder || !['SanSang', 'DaPhucVu'].includes(y.TrangThaiMon)) return { loi: 'mon' };
    // Hóa đơn tạm đã chốt tiền khi bàn chờ thanh toán: không đổi món, dùng giảm giá bù sự cố (D9)
    if (y.TrangThaiLuot !== 'DangPhucVu') return { loi: 'luot' };
    if (cach.lamLai && !y.ConPhucVu) return { loi: 'het', tenMon: y.TenMon };
  }
  const tenLuu = cach.giamGia ? tenCachGiamGia(pctGiam) : cach.ten;
  if (!dongSuCo.run(tenLuu, maYC).changes) return { loi: 'doi' };
  let maOrderMoi = null;
  let daCapNhatHD = false;
  let hdDaThu = false;
  let mucApDung = 0;
  if (cach.doiMon) {
    // P3: món lỗi chuyển TraLai, không tính tiền (R3)
    const lyDo = ('Sự cố: ' + y.NoiDung).slice(0, 200);
    if (!traMon.run(lyDo, y.MaOrder, y.STT, y.TrangThaiMon).changes) throw new Error('Món của phiếu sự cố vừa đổi trạng thái');
    ghiLichSuMon.run(y.MaOrder, y.STT, y.TrangThaiMon, 'TraLai', maNV, lyDo);
    if (cach.lamLai) {
      // Gọi lại đúng món, số lượng, giữ DonGiaBan đã chốt; món làm lại tính tiền một lần (P3)
      maOrderMoi = themPhieuLamLai.run(y.MaLuot, maNV).lastInsertRowid;
      themDongLamLai.run(maOrderMoi, y.MaMon, y.SoLuong, y.DonGiaBan, y.NoiCheBien);
      ghiLichSuMon.run(maOrderMoi, 1, null, 'DaDat', maNV, 'Làm lại do sự cố');
    }
  } else if (cach.giamGia) {
    // Nếu bàn đã có hóa đơn tạm chưa thu tiền thì áp dụng ngay mức giảm cao nhất Quản lý đã chốt (1–100%)
    const hd = layHoaDonMo.get(y.MaLuot);
    const sc = tomTatSuCoLuot(laySuCoCuaLuot.all(y.MaLuot));
    mucApDung = sc.mucGiamDeXuat;
    if (hd) {
      if (demKhoanThuCuaHD.get(hd.MaHD).So > 0) {
        hdDaThu = true;
      } else if (mucApDung > 0) {
        const soTienGiam = Math.floor((hd.TamTinh * mucApDung) / 100);
        daCapNhatHD = Boolean(apGiamGiaHoaDon.run(soTienGiam, sc.maNVDuyetGiam || maNV, soTienGiam, hd.MaHD).changes);
      }
    }
  }
  return { y, tenLuu, maOrderMoi, daCapNhatHD, hdDaThu, mucApDung };
});

router.post('/su-co/:maYC/dong', (req, res) => {
  const cach = CACH_XU_LY[Number(req.body?.cach)];
  if (!cach) return baoVe(req, res, 'danger', 'Chọn cách xử lý');
  let pctGiam = 0;
  if (cach.giamGia) {
    const chuoiPct = typeof req.body?.phanTramGiam === 'string' ? req.body.phanTramGiam.trim() : '';
    pctGiam = /^\d{1,3}$/.test(chuoiPct) ? Number(chuoiPct) : 0;
    if (pctGiam < 1 || pctGiam > 100) return baoVe(req, res, 'warning', 'Nhập mức giảm giá từ 1% đến 100%.');
  }
  const kq = giaoDichDongSuCo.immediate(Number(req.params.maYC), req.session.nguoiDung.MaNV, cach, pctGiam);
  if (kq.loi === 'doi') return baoVe(req, res, 'danger', 'Dữ liệu đã thay đổi, vui lòng tải lại');
  if (kq.loi === 'mon') return baoVe(req, res, 'warning', 'Phiếu không gắn món đã làm xong nên không trả hay làm lại được.');
  if (kq.loi === 'luot') {
    return baoVe(req, res, 'warning', 'Bàn đã gửi thu ngân nên không đổi món được: nhập % và chọn "Giảm giá cho bàn" để áp dụng giảm bù sự cố.');
  }
  if (kq.loi === 'het') return baoVe(req, res, 'warning', `${kq.tenMon} đã hết nên không làm lại được.`);

  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công (báo cả thu-ngan để cập nhật hóa đơn / ghi chú sự cố realtime)
  const { y, tenLuu, maOrderMoi, daCapNhatHD, hdDaThu, mucApDung } = kq;
  const io = req.app.get('io');
  const phongNoi = y.NoiCheBien === 'Bep' ? 'bep' : 'quay';
  io.to(['quan-ly', 'thu-ngan', 'phuc-vu:' + y.MaNVPhuTrach]).emit('issue:new', {
    maLuot: y.MaLuot, maYC: y.MaYC, cacBan: y.CacBan, daXuLy: true, cachXuLy: tenLuu, giamGiaPct: pctGiam,
  });
  if (cach.doiMon) {
    io.to(['quan-ly', phongNoi, 'phuc-vu:' + y.MaNVPhuTrach]).emit('item:status', {
      dong: [{ maOrder: y.MaOrder, stt: y.STT, trangThai: 'TraLai' }],
    });
  }
  if (maOrderMoi) io.to([phongNoi, 'quan-ly']).emit('order:new', { maLuot: y.MaLuot, maOrder: maOrderMoi });

  let ghiChuThem = '.';
  if (maOrderMoi) ghiChuThem = `. Đã gửi làm lại ${y.TenMon} ×${y.SoLuong}.`;
  else if (daCapNhatHD) ghiChuThem = `. Đã tự động áp dụng giảm ${mucApDung}% và hiện ghi chú trên hóa đơn của bàn.`;
  else if (hdDaThu) ghiChuThem = '. Lưu ý: hóa đơn của bàn đã có khoản thu nên không tự sửa giảm giá được.';
  else if (cach.giamGia) ghiChuThem = `. Hệ thống sẽ hiện ghi chú và tự áp dụng giảm ${mucApDung || pctGiam}% khi thu ngân lập hóa đơn.`;
  baoVe(req, res, hdDaThu ? 'warning' : 'success', 'Đã đóng phiếu: ' + tenLuu + ghiChuThem);
});

// ---------- Khách bỏ về (N7, UC20 extend): chỉ quản lý ----------
// Lượt đóng BoVe, bàn ChoDon. Món chưa xong bị hủy (ngoại lệ do quản lý quyết, không theo luồng hủy R2) để bếp/quầy
// không làm tiếp; hóa đơn tạm bị hủy. Hóa đơn đã có khoản thu thì không cho (thu ngân xử lý tiếp).
// LuotPhucVu không có cột lý do nên lý do và tiền thất thoát ghi thành một phiếu YeuCauSuCo đã xử lý.
const LY_DO_BO_VE_TOI_DA = 200;
const MON_CHUA_XONG = ['DaDat', 'DangChuanBi', 'ChoHuy', 'SanSang'];
const layLuotBoVe = db.prepare(`
  SELECT l.MaLuot, l.MaNV, l.TrangThai,
         (SELECT group_concat(b.SoBan, '+') FROM LuotPhucVu_Ban lb JOIN Ban b ON b.MaBan = lb.MaBan
           WHERE lb.MaLuot = l.MaLuot AND lb.DenLuc IS NULL) AS CacBan
  FROM LuotPhucVu l WHERE l.MaLuot = ?`);
const demKhoanThuHoaDonMo = db.prepare(`
  SELECT COUNT(*) AS So FROM ThanhToan t JOIN HoaDon h ON h.MaHD = t.MaHD
  WHERE h.MaLuot = ? AND h.TrangThai = 'ChuaThanhToan'`);
const tinhThatThoat = db.prepare(`
  SELECT COALESCE(SUM(c.SoLuong * c.DonGiaBan), 0) AS Tien
  FROM PhieuOrder p JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder
  WHERE p.MaLuot = ? AND c.TrangThai = 'DaPhucVu'`);
const layMonChuaXong = db.prepare(`
  SELECT c.MaOrder, c.STT, c.TrangThai FROM PhieuOrder p JOIN ChiTietOrder c ON c.MaOrder = p.MaOrder
  WHERE p.MaLuot = ? AND c.TrangThai IN (${MON_CHUA_XONG.map(() => '?').join(',')})`);
const huyMonBoVe = db.prepare(`
  UPDATE ChiTietOrder SET TrangThai = 'DaHuy', LyDo = ? WHERE MaOrder = ? AND STT = ? AND TrangThai = ?`);
const ghiLichSuBoVe = db.prepare(`
  INSERT INTO LichSuTrangThaiMon (MaOrder, STT, TrangThaiCu, TrangThaiMoi, MaNV, LyDo) VALUES (?, ?, ?, 'DaHuy', ?, ?)`);
const huyHoaDonTam = db.prepare("UPDATE HoaDon SET TrangThai = 'DaHuy' WHERE MaLuot = ? AND TrangThai = 'ChuaThanhToan'");
const dongLuotBoVe = db.prepare(`
  UPDATE LuotPhucVu SET TrangThai = 'BoVe', GioRa = datetime('now','localtime') WHERE MaLuot = ? AND TrangThai = ?`);
const doiBanBoVeSangChoDon = db.prepare(`
  UPDATE Ban SET TrangThai = 'ChoDon'
  WHERE MaBan IN (SELECT MaBan FROM LuotPhucVu_Ban WHERE MaLuot = ? AND DenLuc IS NULL)`);
const dongBanCuaLuot = db.prepare(`
  UPDATE LuotPhucVu_Ban SET DenLuc = datetime('now','localtime') WHERE MaLuot = ? AND DenLuc IS NULL`);
const ghiPhieuBoVe = db.prepare(`
  INSERT INTO YeuCauSuCo (MaLuot, Loai, NoiDung, TrangThai, MaNVTao, MaNVXuLy, TGXuLy, CachXuLy)
  VALUES (?, 'Khac', ?, 'DaXuLy', ?, ?, datetime('now','localtime'), 'Khách bỏ về')`);

// immediate: khóa ghi từ đầu để thu ngân hay bếp không chen vào giữa lúc kiểm tra và lúc ghi (T24)
const giaoDichBoVe = db.transaction((maLuot, maNV, lyDo) => {
  const luot = layLuotBoVe.get(maLuot);
  if (!luot) return { loi: 'khongThay' };
  if (!['DangPhucVu', 'ChoThanhToan'].includes(luot.TrangThai)) return { loi: 'doi' };
  if (demKhoanThuHoaDonMo.get(maLuot).So) return { loi: 'daThu' };
  const thatThoat = tinhThatThoat.get(maLuot).Tien;

  const lyDoMon = 'Khách bỏ về: ' + lyDo;
  const dsMon = layMonChuaXong.all(maLuot, ...MON_CHUA_XONG);
  for (const m of dsMon) {
    if (!huyMonBoVe.run(lyDoMon, m.MaOrder, m.STT, m.TrangThai).changes) throw new Error('Trạng thái món đã thay đổi');
    ghiLichSuBoVe.run(m.MaOrder, m.STT, m.TrangThai, maNV, lyDoMon);
  }
  huyHoaDonTam.run(maLuot);
  if (!dongLuotBoVe.run(maLuot, luot.TrangThai).changes) throw new Error('Trạng thái lượt đã thay đổi');
  doiBanBoVeSangChoDon.run(maLuot);
  dongBanCuaLuot.run(maLuot);
  ghiPhieuBoVe.run(maLuot, `${lyDoMon} · thất thoát ${dinhDangTien(thatThoat)}`, maNV, maNV);
  return { luot, thatThoat, soMonHuy: dsMon.length };
});

router.post('/luot/:maLuot/bo-ve', (req, res) => {
  const traLoi = (ma, loai, thongBao) => res.status(ma).json({ loai, thongBao });
  const maLuot = Number(req.params.maLuot);
  const lyDo = String(req.body?.lyDo ?? '').trim();
  if (!Number.isSafeInteger(maLuot)) return traLoi(400, 'danger', 'Yêu cầu không hợp lệ');
  if (!lyDo) return traLoi(422, 'warning', 'Nhập lý do khách bỏ về.');
  if (lyDo.length > LY_DO_BO_VE_TOI_DA) return traLoi(422, 'warning', `Lý do tối đa ${LY_DO_BO_VE_TOI_DA} ký tự.`);

  const nguoiDung = req.session.nguoiDung;
  const kq = giaoDichBoVe.immediate(maLuot, nguoiDung.MaNV, lyDo);
  if (kq.loi === 'khongThay') return traLoi(404, 'danger', 'Không tìm thấy lượt phục vụ.');
  if (kq.loi === 'doi') return traLoi(409, 'warning', 'Dữ liệu đã thay đổi, vui lòng tải lại');
  if (kq.loi === 'daThu') return traLoi(409, 'warning', 'Hóa đơn đã có khoản thu nên không đóng "khách bỏ về" được. Thu ngân xử lý tiếp.');

  // Chỉ phát sự kiện sau khi đã ghi CSDL thành công
  const io = req.app.get('io');
  io.to(['bep', 'quay', 'quan-ly', 'phuc-vu:' + kq.luot.MaNV]).emit('item:status', { maLuot });
  io.to(['quan-ly', 'thu-ngan', 'don-ban', 'phuc-vu:' + kq.luot.MaNV]).emit('table:status', { maLuot, choDon: true });
  req.session.thongBao = {
    loai: 'success',
    noiDung: `Đã đóng bàn ${kq.luot.CacBan}: khách bỏ về, thất thoát ${dinhDangTien(kq.thatThoat)}`
      + (kq.soMonHuy ? `, hủy ${kq.soMonHuy} món chưa phục vụ.` : '.') + ' Bàn chờ dọn.',
  };
  res.json({ loai: 'success', chuyenDen: '/phuc-vu' });
});

// Báo cáo thống kê (B19, N8, N11, N14)
function docKy(req, res) {
  const ky = layKy(req.query.ky === undefined ? 'ngay' : req.query.ky, ngayMocTuChon(req.query));
  if (!ky) res.status(400).render('loi', { tieuDe: 'Kỳ báo cáo không hợp lệ', thongBao: 'Chọn lại kỳ ở trang Báo cáo.' });
  return ky;
}

router.get('/bao-cao', (req, res) => {
  const ky = docKy(req, res);
  if (ky) res.render('quan-ly/bao-cao', { tieuDe: 'Báo cáo', ky, bc: layBaoCao(ky), TEN_KY, dsNam: layDsNam(), urlBaoCao: '/quan-ly/bao-cao' });
});

router.get('/bao-cao/xuat.csv', (req, res) => {
  const ky = docKy(req, res);
  if (!ky) return;
  res.attachment(`bao-cao-${ky.loai}-${ky.tu}.csv`);
  res.type('text/csv; charset=utf-8').send(taoCsv(ky, layBaoCao(ky)));
});

module.exports = router;
