// Chạy tự động 60 case của docs/04-kiem-thu/TEST_LUAT_NGHIEP_VU.md và TEST_DOI_HUY_MON.md bằng Edge ẩn (giao thức CDP, không cần thư viện thêm).
//
//   node tests/chay-test-luat.js        (cần Node 26, đã npm install, máy có Microsoft Edge hoặc đặt biến EDGE)
//
// Code được chép sang thư mục tạm và chạy ở cổng 3002, nên KHÔNG đụng database/app.db và server đang mở.
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const duAn = path.join(__dirname, '..');
const goc = fs.mkdtempSync(path.join(os.tmpdir(), 'test-bia-hoi-'));
for (const ten of ['src', 'database', 'package.json']) {
  fs.cpSync(path.join(duAn, ten), path.join(goc, ten), { recursive: true, filter: (tu) => !/app\.db/.test(path.basename(tu)) });
}
// Dùng lại thư viện đã cài bằng một liên kết thư mục
const lienKet = path.join(goc, 'node_modules');
fs.symlinkSync(path.join(duAn, 'node_modules'), lienKet, 'junction');
const Database = require(path.join(duAn, 'node_modules', 'better-sqlite3'));
const CONG = 3002, B = 'http://localhost:' + CONG;
const ngu = (ms) => new Promise((r) => setTimeout(r, ms));

let server, db, edge, ws, so = 0;
const cho = new Map(), nghe = new Map();
async function tatServer() {
  if (db) { db.close(); db = null; }
  if (!server) return;
  const xong = new Promise((r) => server.once('exit', r));
  server.kill(); await xong; server = null;
}
async function dongHetTrang() {
  for (const t of Object.values(trang)) {
    if (t.s) nghe.delete(t.s);
    if (t.ctx) {
      try { await gui('Target.disposeBrowserContext', { browserContextId: t.ctx }); } catch {}
    }
  }
  trang = {};
}
async function lamMoi() {
  await dongHetTrang();
  await tatServer();
  execFileSync(process.execPath, ['database/reset.js'], { cwd: goc });
  server = spawn(process.execPath, ['src/app.js'], { cwd: goc, env: { ...process.env, PORT: String(CONG) }, stdio: 'ignore' });
  for (let i = 0; ; i++) {
    try { if ((await fetch(B + '/login')).ok) break; } catch (e) { if (i > 60) throw e; }
    await ngu(250);
  }
  db = new Database(path.join(goc, 'database', 'app.db'), { readonly: true });
}
const q = (sql, ...a) => db.prepare(sql).get(...a);

function gui(method, params = {}, sessionId) {
  const id = ++so;
  ws.send(JSON.stringify({ id, method, params, sessionId }));
  // Edge không trả lời (ví dụ trang đang chuyển) thì báo lỗi sau 15 giây, không treo cả bộ test
  return new Promise((ok, loi) => {
    const hen = setTimeout(() => { cho.delete(id); loi(new Error(method + ': Edge không trả lời sau 15 giây')); }, 15000);
    cho.set(id, { ok: (v) => { clearTimeout(hen); ok(v); }, loi: (e) => { clearTimeout(hen); loi(e); }, method });
  });
}
async function moEdge() {
  const exe = [process.env.EDGE, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => p && fs.existsSync(p));
  if (!exe) throw new Error('Không tìm thấy Edge. Đặt biến EDGE là đường dẫn tới msedge.exe');
  edge = spawn(exe, ['--headless=new', '--disable-gpu', '--remote-debugging-port=9333', '--user-data-dir=' + path.join(goc, 'edge'), 'about:blank'], { stdio: 'ignore' });
  let url;
  for (let i = 0; !url; i++) {
    try { url = (await (await fetch('http://127.0.0.1:9333/json/version')).json()).webSocketDebuggerUrl; } catch (e) { if (i > 60) throw e; await ngu(250); }
  }
  ws = new WebSocket(url);
  await new Promise((r) => { ws.onopen = r; });
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id) {
      const c = cho.get(m.id);
      if (!c) return; // lệnh đã báo hết giờ, bỏ câu trả lời đến muộn
      cho.delete(m.id);
      if (m.error) c.loi(new Error(c.method + ': ' + m.error.message)); else c.ok(m.result);
      return;
    }
    nghe.get(m.sessionId)?.(m);
  };
}

class Trang {
  async mo(dienThoai) {
    const { browserContextId } = await gui('Target.createBrowserContext');
    this.ctx = browserContextId;
    const { targetId } = await gui('Target.createTarget', { url: 'about:blank', browserContextId });
    this.s = (await gui('Target.attachToTarget', { targetId, flatten: true })).sessionId;
    this.hopThoai = [];
    nghe.set(this.s, (m) => {
      if (m.method === 'Page.loadEventFired') this.daTai?.();
      if (m.method === 'Network.responseReceived' && m.params.type === 'Document') this.ma = m.params.response.status;
      if (m.method === 'Page.javascriptDialogOpening') { this.hopThoai.push(m.params.message); gui('Page.handleJavaScriptDialog', { accept: true }, this.s); }
    });
    await gui('Page.enable', {}, this.s); await gui('Runtime.enable', {}, this.s); await gui('Network.enable', {}, this.s);
    await gui('Emulation.setDeviceMetricsOverride', dienThoai ? { width: 390, height: 844, deviceScaleFactor: 1, mobile: true } : { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false }, this.s);
  }
  async js(bieuThuc) {
    const r = await gui('Runtime.evaluate', { expression: bieuThuc, returnByValue: true, awaitPromise: true }, this.s);
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description?.split('\n')[0] || 'lỗi JS');
    return r.result.value;
  }
  async taiXong(hanhDong) {
    const p = new Promise((ok, loi) => { const h = setTimeout(() => loi(new Error('trang không tải lại')), 8000); this.daTai = () => { clearTimeout(h); ok(); }; });
    // Chờ cả hai cùng lúc: nếu hết 8 giây trong khi hanhDong còn chạy thì lỗi vẫn được bắt, không thành unhandled rejection
    await Promise.all([hanhDong(), p]); await ngu(150);
  }
  async den(duong) { await this.taiXong(() => gui('Page.navigate', { url: B + duong }, this.s)); }
  // Bấm phần tử đang hiện trên màn hình; khung: { sel, chu } để giới hạn trong một thẻ có chữ đó
  async bam(sel, { khung, chu } = {}) {
    const tim = `(() => {
      let goc = document;
      const k = ${JSON.stringify(khung || null)};
      if (k) goc = [...document.querySelectorAll(k.sel)].find((e) => e.innerText.includes(k.chu));
      if (!goc) return 'khong-khung';
      const ds = [...goc.querySelectorAll(${JSON.stringify(sel)})].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'
        && (!${JSON.stringify(chu || null)} || e.innerText.includes(${JSON.stringify(chu || '')})));
      if (!ds.length) return 'khong-thay';
      if (ds[0].disabled) return 'bi-mo';
      // Bấm sau khi lệnh đã trả kết quả: bấm link làm trang chuyển ngay thì Edge có thể không trả lời lệnh này
      ds[0].scrollIntoView({ block: 'center' }); const e = ds[0]; setTimeout(() => e.click(), 0); return 'ok';
    })()`;
    let kq;
    for (let i = 0; i < 25; i++) { kq = await this.js(tim); if (kq === 'ok') return; await ngu(150); }
    throw new Error(`không bấm được ${sel}${chu ? ' "' + chu + '"' : ''}${khung ? ' trong "' + khung.chu + '"' : ''}: ${kq}`);
  }
  async bamTai(sel, o) { await this.taiXong(() => this.bam(sel, o)); }
  async dien(sel, giaTri) { await this.js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.value = ${JSON.stringify(String(giaTri))}; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); })()`); }
  chu() { return this.js('document.body.innerText'); }
  async thay(...ds) {
    let t;
    for (let i = 0; i < 40; i++) { t = await this.chu(); if (ds.every((x) => t.includes(x))) return t; await ngu(150); }
    throw new Error('không thấy chữ: ' + ds.filter((x) => !t.includes(x)).join(' | '));
  }
  mo_(sel) { return this.js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); return !e ? null : e.disabled; })()`); }
  api(duong, body) {
    return this.js(`fetch(${JSON.stringify(duong)}, { method: 'POST', body: new URLSearchParams(${JSON.stringify(body || {})}) }).then(async (r) => ({ ma: r.status, chu: await r.text() }))`);
  }
}

let trang = {};
async function vai(ten, khoa = ten) {
  if (trang[khoa]) return trang[khoa];
  const t = new Trang();
  await t.mo(['phucvu', 'phucvu2', 'donban'].includes(ten));
  await t.den('/login');
  await t.dien('#tenDangNhap', ten); await t.dien('#matKhau', '123456');
  await t.bamTai('button[type="submit"]', { chu: 'Đăng nhập' });
  return (trang[khoa] = t);
}
const dung = (dk, moTa) => { if (!dk) throw new Error(moTa); };
const bang = (thuc, mong, moTa) => dung(thuc === mong, `${moTa}: được ${thuc}, mong ${mong}`);
const trangThaiBan = (n) => q('SELECT TrangThai t FROM Ban WHERE SoBan = ?', n).t;
const mon = (o, s) => q('SELECT * FROM ChiTietOrder WHERE MaOrder = ? AND STT = ?', o, s);
const tamTinh = async (t, ban) => { await t.den('/phuc-vu/ban/' + ban); return t.js(`document.querySelector('.ob-tong strong').innerText`); };
const thucDon = async (t, luot) => { await t.den(`/phuc-vu/luot/${luot}/goi-mon`); await t.thay('Món hết đã tự ẩn'); return t.js(`document.getElementById('gm-ds-mon').innerText`); };

// ---------- Thao tác dùng chung ----------
async function chonBan(t, ds, khach) {
  await t.den('/phuc-vu/mo-ban');
  for (const b of ds) await t.bam(`label[for="ban-${b}"]`);
  await t.dien('#so-khach-hien', khach);
}
async function thuBan(t, luot, soTien) {
  await t.den('/thu-ngan');
  await t.bam(`[data-luot="${luot}"]`);
  await t.thay('Tổng cần thu');
  if (soTien !== undefined) { await t.dien('#tn-so-tien', soTien); await t.bam('#tn-ghi-nhan'); }
}
async function yeuCauThanhToan(t, ban) {
  await t.den('/phuc-vu/ban/' + ban);
  await t.bam('#nut-yeu-cau-thanh-toan');
  await t.bam('#gui-thanh-toan');
  await t.thay('Đã gửi yêu cầu thanh toán');
}
async function xongLuot3() {
  const bep = await vai('bep'), quay = await vai('quay'), pv2 = await vai('phucvu2');
  await bep.den('/bep'); await bep.bam('[data-hanh-dong="san-sang"][data-dong="5-2"]'); await bep.thay('sẵn sàng');
  await quay.den('/quay'); await quay.bam('[data-hanh-dong="san-sang"][data-dong="7-1"]'); await quay.thay('sẵn sàng');
  for (const d of ['5-2', '7-1']) {
    await pv2.den('/phuc-vu/ban/23');
    await pv2.bam(`[data-da-phuc-vu="${d}"]`);
    await pv2.thay('Đã phục vụ:');
    await ngu(300);
  }
  await yeuCauThanhToan(pv2, 23);
}
async function themCoc(t) {
  await t.bam('button[aria-label="Thêm Bia hơi cốc 0,5L"]');
  await t.bam('#gm-xem-lai');
}

// ---------- Chuẩn bị cho nhóm đổi / hủy món ----------
let luotDangThu;
// phucvu mở bàn 4, gọi Nộm bò khô ×1 (bếp, dòng 1) và Bia hơi cốc ×2 (quầy, dòng 2)
async function chuanBi() {
  await lamMoi();
  const pv = await vai('phucvu');
  await chonBan(pv, [4], 2); await pv.bamTai('#nut-mo-ban');
  await pv.bam('button[aria-label="Thêm Nộm bò khô"]');
  for (let i = 0; i < 2; i++) await pv.bam('button[aria-label="Thêm Bia hơi cốc 0,5L"]');
  await pv.bam('#gm-xem-lai'); await pv.bamTai('#gm-gui');
  const x = q('SELECT MaOrder o, MaLuot l FROM PhieuOrder ORDER BY MaOrder DESC LIMIT 1');
  luotDangThu = x.l;
  return { pv, o: x.o, luot: x.l };
}
const moPhucVu = (t) => t.den('/phuc-vu/ban/4');
const tong = (t) => t.js(`document.querySelector('.ob-tong strong').innerText`);
const duongMon = (o, s) => `/phuc-vu/luot/${luotDangThu}/mon/${o}/${s}`;
const lichSu = (o, s) => db.prepare('SELECT TrangThaiCu c, TrangThaiMoi m FROM LichSuTrangThaiMon WHERE MaOrder = ? AND STT = ? ORDER BY MaLS')
  .all(o, s).map((x) => x.c + '>' + x.m).join(',');
async function huyMon(t, o, s, lyDo) {
  await t.bam(`[data-huy="${o}-${s}"]`);
  await t.bam(`#hop-huy [data-ly-do="${lyDo}"]`);
}
async function batDauLam(o, s) {
  const bep = await vai('bep');
  await bep.den('/bep'); await bep.bam(`[data-hanh-dong="bat-dau"][data-dong="${o}-${s}"]`); await bep.thay('Đã nhận làm');
  return bep;
}

// ---------- Các case ----------
const MUC = {
  R01: {
    'TC-R01-01': async () => {
      const t = await vai('phucvu');
      await t.den('/phuc-vu'); await t.bam('#tab-so-do'); await t.bamTai('#ban-4');
      await t.dien('#so-khach-hien', 3); await t.bamTai('#nut-mo-ban');
      await t.thay('Đã mở bàn 4 cho 3 khách.');
      dung((await t.js('location.pathname')).endsWith('/goi-mon'), 'không vào màn gọi món');
      bang(trangThaiBan(4), 'CoKhach', 'bàn 4');
    },
    'TC-R01-02': async () => {
      const t = await vai('phucvu');
      await chonBan(t, [3, 6], 10); await t.bamTai('#nut-mo-ban');
      await t.thay('Đã mở bàn 3 + 6 cho 10 khách.');
      bang(q('SELECT COUNT(DISTINCT MaLuot) n FROM LuotPhucVu_Ban WHERE MaBan IN (3,6) AND DenLuc IS NULL').n, 1, 'số lượt');
      bang(trangThaiBan(3) + trangThaiBan(6), 'CoKhachCoKhach', 'hai bàn');
    },
    'TC-R01-03': async () => {
      const t = await vai('phucvu');
      await chonBan(t, [10], 6);
      await t.thay('chưa đủ ghế, chọn thêm bàn');
      bang(await t.mo_('#nut-mo-ban'), true, 'nút Mở bàn bị mờ');
      const r = await t.api('/phuc-vu/mo-ban', { soKhach: 6, ban: 10 });
      await t.den('/phuc-vu/mo-ban');
      dung(r.chu.includes('Tổng số ghế (4) nhỏ hơn số khách (6)') || (await t.chu()).includes('Tổng số ghế (4)'), 'server không báo thiếu ghế');
      bang(trangThaiBan(10), 'Trong', 'bàn 10');
    },
    'TC-R01-04': async () => {
      const pv = await vai('phucvu'), ql = await vai('quanly');
      await chonBan(pv, [8], 2); await chonBan(ql, [8], 2);
      await ql.bamTai('#nut-mo-ban'); await ql.thay('Đã mở bàn 8');
      await pv.bamTai('#nut-mo-ban'); await pv.thay('Bàn vừa được người khác mở, vui lòng chọn lại');
      bang(q('SELECT COUNT(*) n FROM LuotPhucVu_Ban WHERE MaBan = 8 AND DenLuc IS NULL').n, 1, 'số lượt ở bàn 8');
    },
  },
  R03: {
    'TC-R03-01': async () => bang(await tamTinh(await vai('phucvu'), 5), '317.000đ', 'tạm tính bàn 5'),
    'TC-R03-02': async () => bang(await tamTinh(await vai('phucvu2'), 23), '438.000đ', 'tạm tính bàn 23'),
    'TC-R03-03': async () => {
      const pv = await vai('phucvu'), ql = await vai('quanly');
      await pv.den('/phuc-vu/ban/5'); await pv.bam('[data-da-phuc-vu][data-ten="Bia hơi ca 2L"]'); await pv.thay('Đã phục vụ: Bia hơi ca 2L');
      await pv.den('/phuc-vu/ban/5');
      await pv.bamTai('a[href*="su-co?mon="]', { khung: { sel: '.ob-mon', chu: 'Bia hơi ca 2L' } });
      await pv.bam('label[for="loai-ChatLuong"]'); await pv.dien('#noi-dung', 'Bia nhạt'); await pv.bamTai('#sc-ghi-nhan');
      await ql.den('/quan-ly/su-co');
      const the = { sel: '.the-su-co', chu: 'Bia hơi ca 2L' };
      await ql.bamTai('button', { khung: the, chu: 'Nhận xử lý' });
      await ql.bamTai('button', { khung: the, chu: 'Trả món – không tính tiền' });
      bang(mon(6, 1).TrangThai, 'TraLai', 'trạng thái món');
      bang(await tamTinh(pv, 5), '272.000đ', 'tạm tính sau khi trả');
    },
  },
  R04: {
    'TC-R04-01': async () => {
      const pv = await vai('phucvu');
      await pv.den('/phuc-vu/ban/5'); await pv.bam('#nut-yeu-cau-thanh-toan');
      await pv.thay('Rà soát trước khi thanh toán', 'món chưa phục vụ', 'Mực nướng sa tế');
      bang(await pv.mo_('#hop-thanh-toan #gui-thanh-toan'), true, 'nút Gửi thu ngân bị mờ');
      bang(trangThaiBan(5), 'CoKhach', 'bàn 5');
    },
    'TC-R04-02': async () => {
      const pv = await vai('phucvu'); await pv.den('/phuc-vu/ban/5');
      const r = await pv.api('/phuc-vu/luot/2/yeu-cau-thanh-toan');
      bang(r.ma, 409, 'mã'); dung(r.chu.includes('Còn món chưa phục vụ'), 'thông báo: ' + r.chu);
      bang(q('SELECT TrangThai t FROM LuotPhucVu WHERE MaLuot = 2').t, 'DangPhucVu', 'lượt 2');
    },
    'TC-R04-03': async () => {
      await xongLuot3();
      bang(trangThaiBan(23) + ',' + trangThaiBan(24), 'ChoThanhToan,ChoThanhToan', 'bàn 23, 24');
      const tn = await vai('thungan'); await tn.den('/thu-ngan');
      await tn.thay('Bàn 23+24', '438.000đ');
    },
  },
  R05: {
    'TC-R05-01': async () => {
      const tn = await vai('thungan');
      await thuBan(tn, 4, 100000);
      await tn.thay('Đã ghi nhận 100.000đ, còn lại 128.000đ.');
      await tn.thay('Đã có khoản thu');
      bang(await tn.mo_('[data-dong-luot]'), null, 'không có nút Đóng lượt');
      const hd = q('SELECT MaHD h FROM HoaDon WHERE MaLuot = 4').h;
      bang((await tn.api(`/thu-ngan/hoa-don/${hd}/dong-luot`)).ma, 409, 'API đóng lượt');
      bang(trangThaiBan(2), 'ChoThanhToan', 'bàn 2');
    },
    'TC-R05-02': async () => {
      const tn = await vai('thungan'), db_ = await vai('donban');
      await thuBan(tn, 4, 200000);
      await tn.thay('Đã thanh toán đủ', 'Trả lại khách: 72.000đ');
      await tn.bam('[data-dong-luot]'); await tn.thay('Bàn 2 chuyển Chờ dọn');
      bang(trangThaiBan(2), 'ChoDon', 'bàn 2 sau đóng');
      await db_.den('/don-ban'); await db_.bam('[data-ban="2"]'); await db_.thay('Bàn 2 đã về Trống.');
      bang(trangThaiBan(2), 'Trong', 'bàn 2 sau dọn');
    },
  },
  R06: {
    'TC-R06-01': async () => {
      const pv = await vai('phucvu');
      await pv.den('/phuc-vu'); await pv.bam('#tab-so-do'); await pv.bam('#tab-khu-2');
      await pv.thay('không được phân công cho bạn');
      dung(await pv.js(`[...document.querySelectorAll('#khu-2 .o-ban')].every((e) => e.classList.contains('khac-khu') && !e.getAttribute('href'))`), 'bàn tầng 2 còn bấm được');
      await pv.den('/phuc-vu/ban/23'); bang(pv.ma, 403, 'mở thẳng bàn 23');
      bang((await pv.api('/phuc-vu/luot/3/mon/7/1/huy', { lyDo: 'thử' })).ma, 403, 'API hủy');
      bang(mon(7, 1).TrangThai, 'DaDat', 'món không đổi');
    },
    'TC-R06-02': async () => {
      const ql = await vai('quanly');
      await ql.den('/phuc-vu'); await ql.bam('#tab-so-do'); await ql.bam('#tab-khu-2'); await ql.bamTai('#ban-13');
      bang(ql.ma, 200, 'mã trang'); await ql.thay('Mở bàn và gọi món');
    },
    'TC-R06-03': async () => {
      const pv = await vai('phucvu');
      for (const d of ['/thu-ngan', '/quan-ly/bao-cao']) { await pv.den(d); bang(pv.ma, 403, d); }
    },
    'TC-R06-04': async () => {
      const ql = await vai('quanly'), tn = await vai('thungan');
      await ql.den('/thu-ngan'); bang(ql.ma, 200, 'quản lý mở /thu-ngan');
      await ql.bam('[data-luot="4"]'); await ql.thay('Tổng cần thu', '228.000đ');
      await thuBan(tn, 4, 228000); await tn.thay('Đã thanh toán đủ');
      await ql.den('/thu-ngan?tab=tong-ket');
      await ql.thay('toàn quán', 'Thu ngân', 'Hoàng Thị Thu', '228.000đ');
      await tn.den('/thu-ngan?tab=tong-ket');
      await tn.thay('228.000đ');
      dung(!(await tn.chu()).includes('toàn quán'), 'thu ngân không xem mục toàn quán');
    },
  },
  R07: {
    'TC-R07-01': async () => {
      const pv = await vai('phucvu');
      await pv.den('/phuc-vu/ban-giao-ca'); await pv.thay('Việc còn dở (2 lượt)', 'Bàn 2', 'Bàn 5');
      await pv.bam('label[for="nhan-7"]');
      bang(await pv.js(`document.getElementById('canh-bao-khu').hidden`), false, 'cảnh báo khác khu hiện');
      await pv.bamTai('#form-ban-giao button');
      await pv.thay('Đã bàn giao 2 lượt cho Vũ Minh Đức');
      bang(q('SELECT COUNT(*) n FROM LuotPhucVu WHERE MaLuot IN (2,4) AND MaNV = 7').n, 2, 'lượt đã đổi người');
      const pv2 = await vai('phucvu2'); await pv2.den('/phuc-vu/ban/5'); bang(pv2.ma, 403, 'người nhận khác khu mở bàn 5');
    },
    'TC-R07-02': async () => {
      await lamMoi();
      const pv = await vai('phucvu');
      await pv.den('/phuc-vu/ban-giao-ca'); await pv.bam('label[for="nhan-7"]');
      const r = await pv.api('/phuc-vu/mo-ban', { soKhach: 2, ban: 4 }); // cùng phiên, như mở ở cửa sổ khác
      bang(trangThaiBan(4), 'CoKhach', 'bàn 4 đã mở');
      await pv.bamTai('#form-ban-giao button');
      await pv.thay('Dữ liệu đã thay đổi, vui lòng tải lại');
      bang(q('SELECT COUNT(*) n FROM LuotPhucVu WHERE MaNV = 7 AND MaLuot IN (2,4)').n, 0, 'không lượt nào đổi người');
    },
    'TC-R07-03': async () => {
      const pv = await vai('phucvu');
      await pv.den('/phuc-vu/ban-giao-ca'); await pv.thay('Người nhận');
      bang(await pv.js(`Boolean(document.getElementById('nhan-10'))`), false, 'phucvu5 không có trong danh sách');
      // Sửa tay form để gửi phucvu5 (chưa được phân công): server phải chặn
      await pv.js(`document.getElementById('nhan-7').value = '10'`);
      await pv.bam('label[for="nhan-7"]');
      await pv.bamTai('#form-ban-giao button');
      await pv.thay('chưa được phân công ca này / ca sau');
      bang(q('SELECT COUNT(*) n FROM LuotPhucVu WHERE MaNV = 10').n, 0, 'không lượt nào sang phucvu5');
    },
  },
  R08: {
    'TC-R08-01': async () => {
      const bep = await vai('bep'), pv = await vai('phucvu');
      await bep.den('/bep?tab=mon');
      await bep.bam('[data-het-mon]', { khung: { sel: '.bep-the-mon', chu: 'Đậu rán tẩm hành' } });
      await bep.bam('#hop-het-mon button[value="het-mon"]');
      await bep.thay('Hết Đậu rán tẩm hành. 1 phiếu chuyển Hết món, đã báo phục vụ.');
      bang(mon(6, 2).TrangThai, 'KhongPhucVu', 'món ở bàn 5');
      bang(await tamTinh(pv, 5), '287.000đ', 'tạm tính');
      await pv.den('/phuc-vu/thong-bao'); await pv.thay('Hết món · Bàn 5', 'Đậu rán');
      dung(!(await thucDon(pv, 2)).includes('Đậu rán'), 'thực đơn vẫn còn Đậu rán');
    },
    'TC-R08-02': async () => {
      const bep = await vai('bep'); await bep.den('/bep?tab=mon');
      const the = { khung: { sel: '.bep-the-mon', chu: 'Khoai tây chiên' } };
      const mo = () => bep.js(`document.getElementById('hop-het-mon').open`);
      await bep.bam('[data-het-mon]', the); bang(await mo(), true, 'hộp mở');
      await bep.bam('#hop-het-mon button[value="quay-lai"]'); await ngu(400); bang(await mo(), false, 'hộp đóng khi Quay lại');
      await bep.bam('[data-het-mon]', the);
      for (const type of ['keyDown', 'keyUp']) await gui('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }, bep.s);
      await ngu(400); bang(await mo(), false, 'hộp đóng khi Esc');
      bang(q(`SELECT ConPhucVu c FROM MonAn WHERE TenMon = 'Khoai tây chiên'`).c, 1, 'món còn bán');
    },
    'TC-R08-03': async () => {
      const ql = await vai('quanly'), pv = await vai('phucvu');
      const truoc = await tamTinh(pv, 5);
      await ql.den('/quan-ly/mon');
      await ql.bamTai('button', { khung: { sel: 'li.dong-mon', chu: 'Mực nướng sa tế' }, chu: 'Hết món' });
      bang(mon(4, 3).TrangThai, 'DangChuanBi', 'món đang làm');
      bang(await tamTinh(pv, 5), truoc, 'tạm tính không đổi');
      dung(!(await thucDon(pv, 2)).includes('Mực nướng sa tế'), 'thực đơn vẫn còn');
    },
    'TC-R08-04': async () => {
      const ql = await vai('quanly'), pv = await vai('phucvu');
      await ql.den('/quan-ly/mon');
      await ql.bamTai('button', { khung: { sel: 'li.dong-mon', chu: 'Đậu rán tẩm hành' }, chu: 'Bán lại' });
      dung((await thucDon(pv, 2)).includes('Đậu rán'), 'món chưa hiện lại');
      bang(mon(6, 2).TrangThai, 'KhongPhucVu', 'phiếu cũ giữ nguyên');
    },
  },
  R09: {
    'TC-R09-01': async () => {
      const ql = await vai('quanly'), pv = await vai('phucvu');
      await ql.den('/quan-ly/mon');
      await ql.bamTai('a', { khung: { sel: 'li.dong-mon', chu: 'Bia hơi cốc 0,5L' }, chu: 'Sửa' });
      await ql.dien('#DonGia', 15000); await ql.bamTai('button[type="submit"]', { chu: 'Lưu món' });
      await pv.den('/phuc-vu/ban/5'); await pv.bam('[data-them-bia="1"]'); await pv.thay('đã gửi quầy');
      bang(mon(4, 1).DonGiaBan, 12000, 'giá món cũ');
      bang(q('SELECT DonGiaBan g FROM ChiTietOrder WHERE MaMon = 1 ORDER BY MaOrder DESC LIMIT 1').g, 15000, 'giá dòng mới');
      bang(await tamTinh(pv, 5), '332.000đ', 'tạm tính');
    },
    'TC-R09-02': async () => {
      const tn = await vai('thungan');
      await thuBan(tn, 4, 228000);
      await tn.thay('Hóa đơn đã khóa, không sửa được');
      const hd = q('SELECT MaHD h FROM HoaDon WHERE MaLuot = 4').h;
      bang((await tn.api(`/thu-ngan/hoa-don/${hd}/giam-gia`, { lyDo: 'Không giảm', pct: 0 })).ma, 409, 'API giảm giá');
      bang((await tn.api(`/thu-ngan/hoa-don/${hd}/thanh-toan`, { phuongThuc: 'TienMat', soTien: 1000 })).ma, 409, 'API thu thêm');
      bang(q('SELECT SUM(SoTien) s FROM ThanhToan WHERE MaHD = ?', hd).s, 228000, 'tiền không đổi');
    },
  },
  R10: {
    'TC-R10-01': async () => {
      const tn = await vai('thungan'); await thuBan(tn, 4);
      bang(await tn.mo_('[data-giam="Bù sự cố"]'), true, 'Bù sự cố mờ');
      bang(await tn.mo_('[data-giam="Khách đoàn"]'), true, 'Khách đoàn mờ');
    },
    'TC-R10-04': async () => {
      const tn = await vai('thungan'); await thuBan(tn, 4);
      const hd = q('SELECT MaHD h FROM HoaDon WHERE MaLuot = 4').h;
      const a = await tn.api(`/thu-ngan/hoa-don/${hd}/giam-gia`, { lyDo: 'Bù sự cố', pct: 15 });
      bang(a.ma, 400, 'pct 15'); dung(a.chu.includes('Yêu cầu không hợp lệ'), a.chu);
      const b = await tn.api(`/thu-ngan/hoa-don/${hd}/giam-gia`, { lyDo: 'Khách đoàn', pct: 5 });
      bang(b.ma, 422, 'khách đoàn'); dung(b.chu.includes('Khách đoàn cần từ 10 khách (lượt này 3).'), b.chu);
    },
    'TC-R10-05': async () => {
      const tn = await vai('thungan'); await thuBan(tn, 4, 100000);
      await tn.thay('Đã có khoản thu nên không đổi giảm giá được.');
      dung(await tn.js(`[...document.querySelectorAll('[data-giam]')].every((e) => e.disabled)`), 'còn nút giảm giá bấm được');
    },
    'TC-R10-02': async () => {
      await xongLuot3();
      const tn = await vai('thungan'); await tn.den('/thu-ngan');
      const luot = 3; await thuBan(tn, luot);
      await tn.bam('[data-giam="Bù sự cố"]'); await tn.thay('416.100đ', '21.900đ');
      await ngu(300);
      await tn.bam('[data-giam="Bù sự cố"][data-pct="10"]'); await tn.thay('394.200đ', '43.800đ');
      bang(q('SELECT LyDoGiam l FROM HoaDon WHERE MaLuot = 3').l, 'Bù sự cố', 'lý do ghi vào hóa đơn');
    },
    'TC-R10-03': async () => {
      const pv = await vai('phucvu'), quay = await vai('quay'), tn = await vai('thungan');
      await chonBan(pv, [3, 6], 10); await pv.bamTai('#nut-mo-ban');
      for (let i = 0; i < 2; i++) await pv.bam('button[aria-label="Thêm Bia hơi ca 2L"]');
      await pv.bam('#gm-xem-lai'); await pv.bamTai('#gm-gui');
      const x = q('SELECT p.MaOrder o, p.MaLuot l FROM PhieuOrder p ORDER BY p.MaOrder DESC LIMIT 1');
      await quay.den('/quay'); await quay.bam(`[data-hanh-dong="san-sang"][data-dong="${x.o}-1"]`); await quay.thay('sẵn sàng');
      await pv.den('/phuc-vu/ban/3'); await pv.bam(`[data-da-phuc-vu="${x.o}-1"]`); await pv.thay('Đã phục vụ:'); await ngu(300);
      await yeuCauThanhToan(pv, 3);
      await thuBan(tn, x.l);
      await tn.bam('[data-giam="Khách đoàn"]'); await tn.thay('85.500đ', '4.500đ');
    },
  },
  R11: {
    'TC-R11-01': async () => {
      const tn = await vai('thungan'), pv = await vai('phucvu');
      await thuBan(tn, 4);
      await pv.den('/phuc-vu/ban/2'); await pv.bamTai('a', { chu: 'Gọi món' });
      await themCoc(pv); await pv.bamTai('#gm-gui');
      await pv.thay('Đã mở lại bàn, hủy hóa đơn tạm và gửi 1 món.');
      bang(trangThaiBan(2), 'CoKhach', 'bàn 2');
      bang(q('SELECT TrangThai t FROM HoaDon WHERE MaLuot = 4').t, 'DaHuy', 'hóa đơn');
      await tn.den('/thu-ngan'); await tn.thay('Đã hủy · khách gọi thêm');
    },
    'TC-R11-02': async () => {
      await lamMoi();
      const tn = await vai('thungan'), pv = await vai('phucvu');
      await thuBan(tn, 4);
      await pv.den('/phuc-vu/ban/2'); await pv.bamTai('a', { chu: 'Gọi món' });
      await themCoc(pv); await pv.den('/phuc-vu/ban/2');
      bang(trangThaiBan(2), 'ChoThanhToan', 'bàn 2');
      bang(q('SELECT TrangThai t FROM HoaDon WHERE MaLuot = 4').t, 'ChuaThanhToan', 'hóa đơn');
    },
    'TC-R11-03': async () => {
      await lamMoi();
      const tn = await vai('thungan'), pv = await vai('phucvu');
      await pv.den('/phuc-vu/luot/4/goi-mon'); await themCoc(pv);
      await thuBan(tn, 4, 100000); await tn.thay('Đã ghi nhận 100.000đ');
      const truoc = q('SELECT COUNT(*) n FROM PhieuOrder').n;
      await pv.bam('#gm-gui');
      await pv.thay('Hóa đơn đã thu tiền nên không gọi thêm được. Thanh toán xong, đóng lượt rồi mở lượt mới.');
      bang(q('SELECT COUNT(*) n FROM PhieuOrder').n, truoc, 'số phiếu');
      await pv.den('/phuc-vu/ban/2'); await pv.thay('Hóa đơn đã thu tiền nên không gọi thêm được');
    },
  },
  // ---------- Đổi / hủy món (TEST_DOI_HUY_MON.md). Mỗi case chuẩn bị lại từ đầu ----------
  HUY: {
    'TC-HUY-01': async () => {
      const { pv, o } = await chuanBi();
      const bep = await vai('bep'); await bep.den('/bep'); await bep.thay('Nộm bò khô');
      await huyMon(pv, o, 1, 'Khách đổi ý');
      await pv.thay('Đã hủy Nộm bò khô');
      bang(mon(o, 1).TrangThai + '|' + mon(o, 1).LyDo, 'DaHuy|Khách đổi ý', 'món');
      bang(lichSu(o, 1), 'null>DaDat,DaDat>DaHuy', 'lịch sử');
      await pv.den('/phuc-vu/ban/4'); await pv.thay('Đã hủy');
      bang(await tong(pv), '24.000đ', 'tạm tính');
      await bep.den('/bep'); dung(!(await bep.chu()).includes('Nộm bò khô'), 'bếp vẫn còn thẻ món');
    },
    'TC-HUY-02a': async () => {
      const { pv, o } = await chuanBi();
      const bep = await batDauLam(o, 1);
      await moPhucVu(pv); await huyMon(pv, o, 1, 'Chờ lâu quá'); await pv.thay('Đã gửi yêu cầu hủy');
      await moPhucVu(pv); await pv.thay('Chờ hủy'); bang(await tong(pv), '24.000đ', 'tạm tính khi chờ hủy');
      await bep.den('/bep'); await bep.bam(`[data-hanh-dong="dong-y-huy"][data-dong="${o}-1"]`); await bep.thay('Đã hủy Nộm bò khô');
      bang(mon(o, 1).TrangThai, 'DaHuy', 'món');
      bang(lichSu(o, 1), 'null>DaDat,DaDat>DangChuanBi,DangChuanBi>ChoHuy,ChoHuy>DaHuy', 'lịch sử');
    },
    'TC-HUY-02b': async () => {
      const { pv, o } = await chuanBi();
      const bep = await batDauLam(o, 1);
      await moPhucVu(pv); await huyMon(pv, o, 1, 'Chờ lâu quá'); await pv.thay('Đã gửi yêu cầu hủy');
      await bep.den('/bep');
      const the = { khung: { sel: '.bep-the', chu: 'Nộm bò khô' } };
      await bep.bam('[data-mo-ly-do]', the); await bep.bam('[data-ly-do="Đã làm gần xong"]', the);
      await bep.thay('Từ chối hủy');
      bang(mon(o, 1).TrangThai, 'DangChuanBi', 'món');
      dung(lichSu(o, 1).endsWith('ChoHuy>DangChuanBi'), 'lịch sử: ' + lichSu(o, 1));
      await moPhucVu(pv); bang(await tong(pv), '84.000đ', 'tạm tính cộng lại');
    },
    'TC-HUY-03': async () => {
      const { pv, o } = await chuanBi();
      const quay = await vai('quay'); await quay.den('/quay'); await quay.bam(`[data-hanh-dong="san-sang"][data-dong="${o}-2"]`); await quay.thay('sẵn sàng');
      await moPhucVu(pv);
      bang(await pv.mo_(`[data-huy="${o}-2"]`), null, 'không có nút Hủy');
      dung(await pv.mo_(`[data-da-phuc-vu="${o}-2"]`) === false, 'không có nút Đã phục vụ');
      const truoc = lichSu(o, 2);
      const r = await pv.api(`${duongMon(o, 2)}/huy`, { lyDo: 'thử' });
      bang(r.ma, 409, 'mã'); dung(r.chu.includes('Món đã làm xong, không hủy được'), r.chu);
      bang(mon(o, 2).TrangThai, 'SanSang', 'món'); bang(lichSu(o, 2), truoc, 'lịch sử không đổi');
    },
    'TC-HUY-04': async () => {
      const { pv, o } = await chuanBi();
      await pv.bam(`[data-huy="${o}-1"]`); await pv.bam('#hop-huy [data-bs-dismiss="offcanvas"]'); await ngu(500);
      bang(mon(o, 1).TrangThai, 'DaDat', '(a) Thôi: món không đổi');
      const r = await pv.api(`${duongMon(o, 1)}/huy`, {});
      bang(r.ma, 400, '(b) mã'); dung(r.chu.includes('Chọn hoặc nhập lý do hủy'), r.chu);
      bang(mon(o, 1).TrangThai, 'DaDat', '(b) món không đổi');
      await pv.bam(`[data-huy="${o}-1"]`); await pv.bam('#chon-ly-do-khac'); await pv.bam('#gui-ly-do-khac');
      await pv.thay('Đã hủy Nộm bò khô');
      bang(mon(o, 1).TrangThai + '|' + mon(o, 1).LyDo, 'DaHuy|Khác', '(c)');
    },
    'TC-HUY-05': async () => {
      const { pv, o } = await chuanBi();
      await pv.bam(`[data-huy="${o}-1"]`); await pv.thay('Chạm một lý do là hủy ngay');
      await batDauLam(o, 1);
      await pv.bam('#hop-huy [data-ly-do="Khách đổi ý"]');
      await ngu(1200);
      const toast = await pv.js(`document.getElementById('toast-chung').textContent`);
      dung(mon(o, 1).TrangThai === 'DangChuanBi' && toast.includes('Dữ liệu đã thay đổi'),
        `món thành ${mon(o, 1).TrangThai}, thông báo: "${toast}"`);
    },
    'TC-HUY-06': async () => {
      const { o, luot } = await chuanBi();
      const pv2 = await vai('phucvu2'); await pv2.den('/phuc-vu');
      bang((await pv2.api(`/phuc-vu/luot/${luot}/mon/${o}/1/huy`, { lyDo: 'thử' })).ma, 403, 'API hủy');
      bang((await pv2.api(`/phuc-vu/luot/${luot}/mon/${o}/1/sua`, { soLuong: 3 })).ma, 403, 'API sửa');
      bang(mon(o, 1).TrangThai + '|' + mon(o, 1).SoLuong, 'DaDat|1', 'dữ liệu không đổi');
    },
    'TC-HUY-07': async () => {
      await lamMoi();
      const pv = await vai('phucvu'); await pv.den('/phuc-vu/ban/2');
      bang(await pv.mo_('[data-huy]'), null, 'không có nút Hủy'); bang(await pv.mo_('[data-sua]'), null, 'không có nút Sửa');
      for (const [viec, body] of [['huy', { lyDo: 'thử' }], ['sua', { soLuong: 2 }]]) {
        const r = await pv.api(`/phuc-vu/luot/4/mon/2/1/${viec}`, body);
        bang(r.ma, 409, 'API ' + viec); dung(r.chu.includes('Bàn không còn ở trạng thái đang phục vụ'), r.chu);
      }
    },
    'TC-SUA-01': async () => {
      const { pv, o } = await chuanBi();
      const quay = await vai('quay'); await quay.den('/quay'); await quay.thay('×2');
      const truoc = lichSu(o, 2);
      await pv.bam(`[data-sua="${o}-2"]`); await pv.bam('#sua-them'); await pv.bam('#sua-them');
      await pv.dien('#o-sua-ghi-chu', 'ít đá'); await pv.bam('#luu-sua');
      await pv.thay('Đã sửa Bia hơi cốc 0,5L');
      await quay.thay('×4', 'ít đá'); // trang quầy không tải lại, phải tự cập nhật
      const d = mon(o, 2);
      bang([d.SoLuong, d.GhiChu, d.DonGiaBan, d.TrangThai].join('|'), '4|ít đá|12000|DaDat', 'món');
      bang(lichSu(o, 2), truoc, 'không thêm lịch sử');
      await moPhucVu(pv); bang(await tong(pv), '108.000đ', 'tạm tính');
    },
    'TC-SUA-02': async () => {
      const { pv, o } = await chuanBi();
      await batDauLam(o, 1); await moPhucVu(pv);
      bang(await pv.mo_(`[data-sua="${o}-1"]`), null, 'không có nút Sửa');
      await pv.thay('Yêu cầu hủy');
    },
    'TC-SUA-03': async () => {
      const { pv, o } = await chuanBi();
      await pv.bam(`[data-sua="${o}-1"]`); await pv.bam('#sua-them');
      await batDauLam(o, 1);
      await pv.bam('#luu-sua');
      await pv.thay('Dữ liệu đã thay đổi, vui lòng tải lại');
      bang(mon(o, 1).SoLuong + '|' + mon(o, 1).GhiChu, '1|null', 'giữ giá trị cũ');
    },
    'TC-SUA-04': async () => {
      const { pv, o } = await chuanBi();
      for (const sl of ['0', '-1', '100', 'abc']) {
        const r = await pv.api(`${duongMon(o, 1)}/sua`, { soLuong: sl, ghiChu: '' });
        bang(r.ma, 400, 'soLuong ' + sl); dung(r.chu.includes('Số lượng từ 1 đến 99'), r.chu);
      }
      bang(mon(o, 1).SoLuong, 1, 'không đổi');
    },
    'TC-HUY-08': async () => {
      await lamMoi();
      const pv = await vai('phucvu'), bep = await vai('bep');
      await pv.den('/phuc-vu/ban/5');
      await huyMon(pv, 4, 3, 'Chờ lâu quá');
      await pv.thay('Đã gửi yêu cầu hủy');
      await bep.den('/bep');
      const the = { khung: { sel: '.bep-the', chu: 'Mực nướng sa tế' } };
      await bep.bam('[data-mo-ly-do]', the);
      await bep.bam('[data-ly-do="Đã làm gần xong"]', the);
      await bep.thay('Từ chối hủy');
      await bep.den('/bep');
      const thongTin = await bep.js(`(() => {
        const t = [...document.querySelectorAll('.bep-the')].find((e) => e.innerText.includes('Mực nướng sa tế'));
        return t ? { choLau: t.classList.contains('cho-lau'), chu: t.innerText } : null;
      })()`);
      dung(thongTin && thongTin.choLau, 'thẻ Mực nướng sa tế phải giữ cảnh báo chờ lâu');
      const mCho = /chờ\s+(\d+)\s+phút/.exec(thongTin.chu);
      const mNau = /nấu\s+(\d+)\s+phút/.exec(thongTin.chu);
      dung(mCho && Number(mCho[1]) >= 40, 'tổng phút chờ không được reset: ' + thongTin.chu);
      dung(mNau && Number(mNau[1]) >= 20, 'phút nấu không được reset: ' + thongTin.chu);
    },
  },
  // ---------- Chuyển bàn (N3, TEST_LUAT_NGHIEP_VU.md mục 14) ----------
  N3: {
    'TC-N3-01': async () => {
      const pv = await vai('phucvu'), bep = await vai('bep');
      await pv.den('/phuc-vu/ban/5');
      await pv.bamTai('a[href$="/chuyen-ban"]');
      bang(await pv.js(`Boolean(document.getElementById('ban-moi-13'))`), false, 'không hiện bàn khu khác');
      await pv.bam('label[for="ban-moi-1"]');
      await pv.bamTai('button[type="submit"]', { chu: 'Chuyển bàn' });
      await pv.thay('Đã chuyển bàn 5 sang bàn 1. Bàn 5 chờ dọn.');
      bang(await tamTinh(pv, 1), '317.000đ', 'tạm tính bàn 1');
      bang(trangThaiBan(1) + ',' + trangThaiBan(5), 'CoKhach,ChoDon', 'trạng thái bàn 1, 5');
      dung(Boolean(q('SELECT DenLuc d FROM LuotPhucVu_Ban WHERE MaLuot = 2 AND MaBan = 5').d), 'bàn 5 phải có DenLuc');
      bang(q('SELECT DenLuc d FROM LuotPhucVu_Ban WHERE MaLuot = 2 AND MaBan = 1').d, null, 'bàn 1 chưa đóng');
      await bep.den('/bep');
      const the = await bep.js(`[...document.querySelectorAll('.bep-the')].find((e) => e.innerText.includes('Mực nướng sa tế'))?.innerText || ''`);
      dung(the.includes('Bàn 1'), 'màn bếp phải đổi sang Bàn 1: ' + the);
    },
    'TC-N3-02': async () => {
      const ql = await vai('quanly');
      await ql.den('/phuc-vu/ban/23');
      await ql.bamTai('a[href$="/chuyen-ban"]');
      await ql.thay('Chuyển bàn nào?');
      await ql.bam('label[for="ban-cu-23"]');
      await ql.bam('label[for="ban-moi-25"]');
      await ql.bamTai('button[type="submit"]', { chu: 'Chuyển bàn' });
      await ql.thay('ghép bàn 24+25');
      bang(await tamTinh(ql, 24), '438.000đ', 'tạm tính lượt ghép');
      bang([trangThaiBan(23), trangThaiBan(24), trangThaiBan(25)].join(','), 'ChoDon,CoKhach,CoKhach', 'bàn 23, 24, 25');
    },
    'TC-N3-03': async () => {
      const pv = await vai('phucvu');
      await chonBan(pv, [3], 6); await pv.bamTai('#nut-mo-ban');
      await pv.den('/phuc-vu/ban/3');
      await pv.bamTai('a[href$="/chuyen-ban"]');
      await pv.bam('label[for="ban-moi-4"]');
      await pv.bamTai('button[type="submit"]', { chu: 'Chuyển bàn' });
      await pv.thay('Bàn mới không đủ ghế: 4 ghế cho 6 khách.');
      bang(trangThaiBan(3) + ',' + trangThaiBan(4), 'CoKhach,Trong', 'không đổi bàn');
    },
    'TC-N3-04': async () => {
      await lamMoi();
      const pv = await vai('phucvu'), ql = await vai('quanly');
      await pv.den('/phuc-vu/luot/2/chuyen-ban');
      await chonBan(ql, [4], 2); await ql.bamTai('#nut-mo-ban'); await ql.thay('Đã mở bàn 4');
      await pv.bam('label[for="ban-moi-4"]');
      await pv.bamTai('button[type="submit"]', { chu: 'Chuyển bàn' });
      await pv.thay('Dữ liệu đã thay đổi, vui lòng tải lại');
      bang(q('SELECT COUNT(*) n FROM LuotPhucVu_Ban WHERE MaBan = 4 AND DenLuc IS NULL').n, 1, 'bàn 4 chỉ 1 lượt');
      bang(q('SELECT MaBan b FROM LuotPhucVu_Ban WHERE MaLuot = 2 AND DenLuc IS NULL').b, 5, 'lượt 2 vẫn ở bàn 5');
    },
    'TC-N3-05': async () => {
      const pv = await vai('phucvu'); await pv.den('/phuc-vu/ban/5');
      const r = await pv.api('/phuc-vu/luot/2/chuyen-ban', { banCu: 5, banMoi: 13 });
      bang(r.ma, 403, 'chuyển sang khu khác');
      bang(q('SELECT MaBan b FROM LuotPhucVu_Ban WHERE MaLuot = 2 AND DenLuc IS NULL').b, 5, 'lượt 2 không đổi');
      const r2 = await pv.js(`fetch('/phuc-vu/luot/2/chuyen-ban', { method: 'POST' }).then(async (x) => ({ ma: x.status, url: x.url, chu: await x.text() }))`);
      bang(r2.ma, 200, 'không lỗi 500 khi body rỗng');
      dung(r2.chu.includes('Chưa chọn bàn muốn chuyển sang.'), 'báo thiếu bàn đích');
    },
    'TC-N3-06': async () => {
      const pv = await vai('phucvu');
      await pv.den('/phuc-vu/ban/2');
      bang(await pv.mo_('a[href$="/chuyen-ban"]'), null, 'không có nút Chuyển bàn khi chờ thanh toán');
      await pv.den('/phuc-vu/luot/4/chuyen-ban');
      await pv.thay('Chỉ chuyển bàn khi bàn đang phục vụ.');
    },
    'TC-N3-07': async () => {
      await lamMoi();
      const pv = await vai('phucvu'), db_ = await vai('donban'), quay = await vai('quay'), tn = await vai('thungan');
      // 1) Chuyển bàn 5 -> 1: kiểm tra màn dọn bàn hiện "Chuyển bàn lúc" và số phút khác null
      await pv.den('/phuc-vu/luot/2/chuyen-ban');
      await pv.bam('label[for="ban-moi-1"]');
      await pv.bamTai('button[type="submit"]', { chu: 'Chuyển bàn' });
      await db_.den('/don-ban');
      const the5 = await db_.js(`[...document.querySelectorAll('.db-the')].find((e) => e.querySelector('[data-ban="5"]'))?.innerText || ''`);
      dung(the5.includes('Chuyển bàn lúc') && /Chờ \d+ phút/.test(the5), 'dọn bàn sau chuyển bàn: ' + the5);
      await db_.bam('[data-ban="5"]'); await db_.thay('Bàn 5 đã về Trống.');
      // 2) Chuyển ngược 1 -> 5 trong cùng lượt: không được lỗi 500 UNIQUE(MaLuot, MaBan)
      await pv.den('/phuc-vu/luot/2/chuyen-ban');
      await pv.bam('label[for="ban-moi-5"]');
      await pv.bamTai('button[type="submit"]', { chu: 'Chuyển bàn' });
      await pv.thay('Đã chuyển bàn 1 sang bàn 5. Bàn 1 chờ dọn.');
      bang(trangThaiBan(5) + ',' + trangThaiBan(1), 'CoKhach,ChoDon', 'chuyển ngược về bàn 5');
      // 3) Mở bàn 4 -> gọi 1 bia -> chuyển sang bàn 10 -> thanh toán & đóng: Thu ngân chỉ hiện Bàn 10 (không phải 4+10)
      await chonBan(pv, [4], 2); await pv.bamTai('#nut-mo-ban');
      await themCoc(pv); await pv.bamTai('#gm-gui');
      const x = q('SELECT MaOrder o, MaLuot l FROM PhieuOrder ORDER BY MaOrder DESC LIMIT 1');
      await quay.den('/quay'); await quay.bam(`[data-hanh-dong="san-sang"][data-dong="${x.o}-1"]`); await quay.thay('sẵn sàng');
      await pv.den('/phuc-vu/ban/4'); await pv.bam(`[data-da-phuc-vu="${x.o}-1"]`); await pv.thay('Đã phục vụ:');
      await pv.den(`/phuc-vu/luot/${x.l}/chuyen-ban`);
      await pv.bam('label[for="ban-moi-10"]');
      await pv.bamTai('button[type="submit"]', { chu: 'Chuyển bàn' });
      await pv.thay('Đã chuyển bàn 4 sang bàn 10');
      await ngu(1100); // tách giây giữa DenLuc của bàn chuyển đi và lúc đóng lượt
      await yeuCauThanhToan(pv, 10);
      await tn.den('/thu-ngan');
      const nutCho = await tn.js(`document.querySelector('[data-luot="${x.l}"]')?.innerText || ''`);
      dung(nutCho.includes('Bàn 10') && !nutCho.includes('4+10') && !nutCho.includes('10+4'), 'danh sách thu ngân phải chỉ hiện Bàn 10: ' + nutCho);
      await thuBan(tn, x.l, 12000);
      await tn.thay('Đã thanh toán đủ');
      await tn.bam('[data-dong-luot]'); await tn.thay('Bàn 10 chuyển Chờ dọn');
      await tn.den('/thu-ngan?tab=tong-ket');
      const oBan = await tn.js(`[...document.querySelectorAll('table tbody tr td:nth-child(3)')].map((e) => e.textContent.trim())`);
      dung(oBan.includes('10') && !oBan.some((b) => b.includes('4')), 'tổng kết ca chỉ hiện bàn 10: ' + JSON.stringify(oBan));
    },
  },
  // ---------- Khách bỏ về (N7, TEST_LUAT_NGHIEP_VU.md mục 15) ----------
  N7: {
    'TC-N7-01': async () => {
      const ql = await vai('quanly'), bep = await vai('bep'), quay = await vai('quay'), db_ = await vai('donban');
      await ql.den('/phuc-vu/ban/5');
      await ql.bam('#nut-bo-ve');
      await ql.thay('Tiền thất thoát (món đã phục vụ): 92.000đ');
      await ql.dien('#o-ly-do-bo-ve', 'Đi lúc đông khách');
      await ql.bamTai('#xac-nhan-bo-ve');
      await ql.thay('Đã đóng bàn 5: khách bỏ về, thất thoát 92.000đ, hủy 4 món chưa phục vụ. Bàn chờ dọn.');
      bang(trangThaiBan(5), 'ChoDon', 'bàn 5 chờ dọn');
      const l2 = q('SELECT TrangThai t, GioRa g FROM LuotPhucVu WHERE MaLuot = 2');
      bang(l2.t, 'BoVe', 'lượt 2 BoVe'); dung(Boolean(l2.g), 'có GioRa');
      for (const [o, s] of [[4, 3], [6, 1], [6, 2], [6, 3]]) {
        const d = mon(o, s);
        bang(d.TrangThai, 'DaHuy', `món ${o}-${s}`);
        dung(String(d.LyDo).startsWith('Khách bỏ về:'), `lý do ${o}-${s}: ${d.LyDo}`);
      }
      await bep.den('/bep'); dung(!(await bep.chu()).includes('Mực nướng sa tế'), 'bếp hết món bàn 5');
      await quay.den('/quay'); dung(!(await quay.chu()).includes('Bàn 5'), 'quầy hết món bàn 5');
      await ql.den('/quan-ly/su-co'); await ql.thay('Khách bỏ về: Đi lúc đông khách · thất thoát 92.000đ');
      await db_.den('/don-ban'); await db_.thay('Khách bỏ về (quản lý đóng lượt)');
    },
    'TC-N7-02': async () => {
      await lamMoi();
      const ql = await vai('quanly');
      await ql.den('/phuc-vu/ban/5');
      await ql.bam('#nut-bo-ve');
      await ql.bam('#xac-nhan-bo-ve');
      await ql.thay('Nhập lý do khách bỏ về.');
      const r = await ql.api('/quan-ly/luot/2/bo-ve', { lyDo: '' });
      bang(r.ma, 422, 'API bỏ về thiếu lý do');
      bang(q('SELECT TrangThai t FROM LuotPhucVu WHERE MaLuot = 2').t, 'DangPhucVu', 'lượt 2 không đổi');
    },
    'TC-N7-03': async () => {
      const pv = await vai('phucvu');
      await pv.den('/phuc-vu/ban/5');
      bang(await pv.mo_('#nut-bo-ve'), null, 'phục vụ không thấy nút Khách bỏ về');
      bang((await pv.api('/quan-ly/luot/2/bo-ve', { lyDo: 'thử' })).ma, 403, 'API 403');
      bang(q('SELECT TrangThai t FROM LuotPhucVu WHERE MaLuot = 2').t, 'DangPhucVu', 'lượt 2 không đổi');
    },
    'TC-N7-04': async () => {
      const tn = await vai('thungan'), ql = await vai('quanly');
      await thuBan(tn, 4);
      await ql.den('/phuc-vu/ban/2');
      await ql.bam('#nut-bo-ve');
      await ql.dien('#o-ly-do-bo-ve', 'Khách bỏ đi lúc chờ tính tiền');
      await ql.bamTai('#xac-nhan-bo-ve');
      bang(q('SELECT TrangThai t FROM LuotPhucVu WHERE MaLuot = 4').t, 'BoVe', 'lượt 4 BoVe');
      bang(trangThaiBan(2), 'ChoDon', 'bàn 2 chờ dọn');
      bang(q('SELECT TrangThai t FROM HoaDon WHERE MaLuot = 4').t, 'DaHuy', 'hóa đơn tạm DaHuy');
      await tn.den('/thu-ngan');
      bang(await tn.mo_('[data-luot="4"]'), null, 'bàn 2 biến khỏi danh sách thu ngân');
    },
    'TC-N7-05': async () => {
      await lamMoi();
      const tn = await vai('thungan'), ql = await vai('quanly');
      await thuBan(tn, 4, 100000); await tn.thay('Đã ghi nhận 100.000đ');
      await ql.den('/phuc-vu/ban/2');
      bang(await ql.mo_('#nut-bo-ve'), null, 'không có nút Khách bỏ về khi đã thu tiền');
      const r = await ql.api('/quan-ly/luot/4/bo-ve', { lyDo: 'thử' });
      bang(r.ma, 409, 'API 409 khi đã thu tiền');
      dung(r.chu.includes('Hóa đơn đã có khoản thu nên không đóng'), r.chu);
      bang(q('SELECT TrangThai t FROM LuotPhucVu WHERE MaLuot = 4').t, 'ChoThanhToan', 'lượt 4 vẫn chờ thanh toán');
    },
  },
  // ---------- Thông báo Phục vụ (B11) và Ảnh món ăn + QR demo ----------
  TB_ANH: {
    'TC-TB-01': async () => {
      const pv = await vai('phucvu');
      await pv.den('/phuc-vu');
      const truoc = await pv.js(`fetch('/phuc-vu/thong-bao/chua-xem').then((r) => r.json())`);
      bang(truoc.so, 2, 'chỉ đếm món còn SanSang + hết món (không đếm 5 món đã phục vụ)');
      const coLinkDesktop = await pv.js(`Boolean(document.querySelector('#menuChinh a[href="/phuc-vu/thong-bao"]'))`);
      bang(coLinkDesktop, true, 'menu desktop của phục vụ phải có link Thông báo');
      // Bấm Đã phục vụ ngay ở chi tiết bàn: số đỏ tự giảm từ 2 xuống 1 (không cần mở trang thông báo trước)
      await pv.den('/phuc-vu/ban/5');
      await pv.bam('[data-da-phuc-vu="6-1"]');
      await pv.thay('Đã phục vụ: Bia hơi ca 2L');
      const sau = await pv.js(`fetch('/phuc-vu/thong-bao/chua-xem').then((r) => r.json())`);
      bang(sau.so, 1, 'số thông báo giảm từ 2 xuống 1 sau khi bấm Đã phục vụ');
      await pv.den('/phuc-vu/thong-bao');
      const noiDung = await pv.chu();
      dung(noiDung.includes('Ngao hấp sả'), 'vẫn hiện thông báo hết món Ngao hấp sả');
      dung(!noiDung.includes('Bia hơi ca 2L'), 'món vừa phục vụ phải biến khỏi danh sách thông báo');
      dung(!noiDung.includes('Lạc rang húng lìu'), 'không hiện món đã phục vụ từ trước');
      const sauXem = await pv.js(`fetch('/phuc-vu/thong-bao/chua-xem').then((r) => r.json())`);
      bang(sauXem.so, 0, 'sau khi mở trang thông báo thì số chưa đọc về 0');
    },
    'TC-ANH-01': async () => {
      const pv = await vai('phucvu'), ql = await vai('quanly');
      await pv.den('/phuc-vu/luot/2/goi-mon');
      await pv.thay('Mực nướng sa tế');
      const ktMenu = await pv.js(`(() => {
        const ds = [...document.querySelectorAll('img.gm-anh')];
        return { tong: ds.length, hopLe: ds.filter((i) => /\\/images\\/mon\\/mon-\\d+\\.jpg/.test(i.getAttribute('src') || '')).length };
      })()`);
      bang(ktMenu.tong, 39, '39 món đang bán trong thực đơn');
      bang(ktMenu.hopLe, 39, 'cả 39 món đều gắn ảnh riêng');
      // Mở hộp phóng to giới thiệu khách (UC08) rồi bấm + Thêm vào phiếu
      await pv.bam('button[aria-label="Xem ảnh Mực nướng sa tế"]');
      bang(await pv.js(`document.getElementById('hop-xem-mon').open`), true, 'hộp phóng to ảnh mở');
      await pv.thay('150.000đ / đĩa', '20 phút');
      await pv.bam('#xm-them');
      bang(await pv.js(`document.getElementById('hop-xem-mon').open`), false, 'hộp đóng sau khi thêm');
      await pv.thay('1 món · xem lại', '150.000đ');
      // Kiểm tra cả 40 ảnh món + QR thanh toán đều tải HTTP 200
      await ql.den('/quan-ly/mon');
      const ktQl = await ql.js(`(async () => {
        const ds = [...document.querySelectorAll('img.ql-anh-mon')];
        const qr = await fetch('/images/qr-thanh-toan.png');
        const m40 = await fetch('/images/mon/mon-40.jpg');
        return { tong: ds.length, qr: qr.status, m40: m40.status };
      })()`);
      bang(ktQl.tong, 40, 'màn quản lý hiện đủ 40 ảnh món');
      bang(ktQl.qr, 200, 'ảnh QR thanh toán 200');
      bang(ktQl.m40, 200, 'ảnh món 40 trả 200');
    },
  },
  // ---------- Liên thông xử lý sự cố (NV11 -> Phục vụ -> Thu ngân) ----------
  SU_CO: {
    'TC-SC-01': async () => {
      const pv = await vai('phucvu'), ql = await vai('quanly'), tn = await vai('thungan'), quay = await vai('quay');
      // 1) Bàn 2 đang ChoThanhToan đã mở hóa đơn: báo sự cố -> chưa xử lý thì khóa Bù sự cố;
      // Quản lý tự nhập 15% (>10%) -> tự áp dụng ngay vào hóa đơn, ghi MaNVDuyetGiam và hiện ghi chú ở Thu ngân
      await thuBan(tn, 4);
      await pv.den('/phuc-vu/luot/4/su-co?mon=2-3');
      await pv.dien('textarea[name="noiDung"]', 'Món có mùi lạ');
      await pv.bamTai('#sc-ghi-nhan');
      await pv.thay('Đã lập phiếu sự cố');
      await thuBan(tn, 4);
      await tn.thay('Sự cố của bàn (1)', 'chưa được quản lý xử lý xong');
      bang(await tn.mo_('[data-giam="Bù sự cố"]'), true, 'chưa xử lý sự cố thì khóa Bù sự cố');

      await ql.den('/quan-ly/su-co');
      const the2 = { sel: '.the-su-co', chu: 'Món có mùi lạ' };
      await ql.bamTai('button', { khung: the2, chu: 'Nhận xử lý' });
      // Thử nhập rỗng/sai (0%) bị từ chối, không đóng phiếu
      await ql.bamTai('button', { khung: the2, chu: 'Giảm giá cho bàn' });
      await ql.thay('Nhập mức giảm giá từ 1% đến 100%.');
      // Nhập mức tự chọn 15% rồi bấm Giảm giá cho bàn
      await ql.js(`(() => {
        const the = [...document.querySelectorAll('.the-su-co')].find((e) => e.innerText.includes('Món có mùi lạ'));
        the.querySelector('input[name="phanTramGiam"]').value = '15';
      })()`);
      await ql.bamTai('button', { khung: the2, chu: 'Giảm giá cho bàn' });
      await ql.thay('Đã tự động áp dụng giảm 15% và hiện ghi chú trên hóa đơn của bàn.');

      await pv.den('/phuc-vu/ban/2');
      await pv.thay('Cách xử lý: Giảm giá cho bàn (15%)', 'Quản lý chốt giảm bù sự cố (15%)', '34.200đ', '193.800đ');
      await thuBan(tn, 4);
      await tn.thay('Giảm giá (15% · Bù sự cố)', '34.200đ', '193.800đ', 'Ghi chú từ Quản lý (Nguyễn Thị Lan): Giảm giá cho bàn 15% bù sự cố', '15% (Quản lý chốt)');
      const hd4 = q('SELECT GiamGia g, LyDoGiam l, MaNVDuyetGiam d, TongTien t FROM HoaDon WHERE MaLuot = 4 AND TrangThai = \'ChuaThanhToan\'');
      bang(`${hd4.g},${hd4.l},${hd4.d},${hd4.t}`, '34200,Bù sự cố,1,193800', 'tự áp giảm 15% vào hóa đơn đang mở kèm MaNVDuyetGiam');

      // 2) Bàn 4 đang phục vụ: Quản lý nhập 20% trước khi gửi thu ngân -> danh sách Thu ngân hiện nhãn 20% & lập hóa đơn tự điền sẵn 20%
      await chonBan(pv, [4], 2); await pv.bamTai('#nut-mo-ban');
      for (let i = 0; i < 2; i++) await pv.bam('button[aria-label="Thêm Bia hơi cốc 0,5L"]');
      await pv.bam('#gm-xem-lai'); await pv.bamTai('#gm-gui');
      const x = q('SELECT MaOrder o, MaLuot l FROM PhieuOrder ORDER BY MaOrder DESC LIMIT 1');
      await quay.den('/quay'); await quay.bam(`[data-hanh-dong="san-sang"][data-dong="${x.o}-1"]`); await quay.thay('sẵn sàng');
      await pv.den('/phuc-vu/ban/4'); await pv.bam(`[data-da-phuc-vu="${x.o}-1"]`); await pv.thay('Đã phục vụ:');
      await pv.den(`/phuc-vu/luot/${x.l}/su-co?mon=${x.o}-1`);
      await pv.dien('textarea[name="noiDung"]', 'Bia hơi nguội');
      await pv.bamTai('#sc-ghi-nhan');
      await ql.den('/quan-ly/su-co');
      const the4 = { sel: '.the-su-co', chu: 'Bia hơi nguội' };
      await ql.bamTai('button', { khung: the4, chu: 'Nhận xử lý' });
      await ql.js(`(() => {
        const the = [...document.querySelectorAll('.the-su-co')].find((e) => e.innerText.includes('Bia hơi nguội'));
        the.querySelector('input[name="phanTramGiam"]').value = '20';
      })()`);
      await ql.bamTai('button', { khung: the4, chu: 'Giảm giá cho bàn' });
      await ql.thay('sẽ hiện ghi chú và tự áp dụng giảm 20% khi thu ngân lập hóa đơn');
      await yeuCauThanhToan(pv, 4);
      await tn.den('/thu-ngan');
      const nut4 = await tn.js(`document.querySelector('[data-luot="${x.l}"]')?.innerText || ''`);
      dung(nut4.includes('Giảm bù sự cố 20%') && nut4.includes('19.200đ'), 'danh sách thu ngân hiện nhãn giảm 20%: ' + nut4);
      await thuBan(tn, x.l);
      await tn.thay('Giảm giá (20% · Bù sự cố)', '4.800đ', '19.200đ', 'Ghi chú từ Quản lý (Nguyễn Thị Lan): Giảm giá cho bàn 20% bù sự cố');
    },
    'TC-SC-02': async () => {
      await lamMoi();
      const pv = await vai('phucvu'), ql = await vai('quanly'), tn = await vai('thungan');
      await pv.den('/phuc-vu/luot/4/su-co?mon=2-3');
      await pv.dien('textarea[name="noiDung"]', 'Khách hỏi thêm gia vị');
      await pv.bamTai('#sc-ghi-nhan');
      await ql.den('/quan-ly/su-co');
      const the = { sel: '.the-su-co', chu: 'Khách hỏi thêm gia vị' };
      await ql.bamTai('button', { khung: the, chu: 'Nhận xử lý' });
      await ql.bamTai('button', { khung: the, chu: 'Đã xử lý tại chỗ (không bù trừ)' });
      await pv.den('/phuc-vu/ban/2');
      await pv.thay('Cách xử lý: Đã xử lý tại chỗ (không bù trừ)');
      dung(!(await pv.chu()).includes('Quản lý chốt giảm bù sự cố'), 'không hiện dòng giảm giá khi không bù trừ');
      await thuBan(tn, 4);
      await tn.thay('không bù trừ');
      bang(await tn.mo_('[data-giam="Bù sự cố"]'), true, 'nút Bù sự cố bị khóa khi không bù trừ');
      const hd = q('SELECT MaHD h FROM HoaDon WHERE MaLuot = 4 AND TrangThai = \'ChuaThanhToan\'').h;
      const r = await tn.api(`/thu-ngan/hoa-don/${hd}/giam-gia`, { lyDo: 'Bù sự cố', pct: 5 });
      bang(r.ma, 422, 'API chặn giảm giá khi không bù trừ');
      dung(r.chu.includes('không bù trừ'), r.chu);
    },
  },
};

(async () => {
  const kq = [];
  try {
    await moEdge();
    for (const [muc, ds] of Object.entries(MUC)) {
      await lamMoi();
      for (const [ma, chay] of Object.entries(ds)) {
        try { await chay(); kq.push({ ma, dat: true }); console.log(ma, 'ĐẠT'); }
        catch (e) { kq.push({ ma, dat: false, loi: e.message }); console.log(ma, 'LỖI:', e.message); }
      }
    }
  } finally {
    const dat = kq.filter((x) => x.dat).length;
    console.log(`\n${dat}/${kq.length} đạt`);
    if (dat !== kq.length || !kq.length) process.exitCode = 1;
    await tatServer();
    ws?.close(); edge?.kill();
    await ngu(1500);
    // Gỡ liên kết trước để việc xóa thư mục tạm không đi vào node_modules thật
    fs.unlinkSync(lienKet);
    try { fs.rmSync(goc, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 }); }
    catch (e) { console.log('Chưa xóa được thư mục tạm ' + goc + ': ' + e.code); }
  }
})();
