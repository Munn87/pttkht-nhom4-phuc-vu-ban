const router = require('express').Router();
const db = require('../db');
const { requireRole } = require('../middleware/auth');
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
module.exports = router;
