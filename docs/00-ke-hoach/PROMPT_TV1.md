# PROMPT CHO TV1 – auth, ca, quản lý (B1–B4, B17, B18, B2)

Soạn ngày 08/12/2026. Mốc 2 (demo nội bộ) là **tối 09/12**, đóng băng tính năng **tối 11/12**.

## 0. Bức tranh chung

### TV1 làm gì

| Phần | Task kế hoạch | BFD / UC | Route | Ai đang chờ |
| --- | --- | --- | --- | --- |
| P1 Đăng nhập, phân quyền | M2.1 · B1 | 1.1 · UC01 | `/login`, `/logout`, `/` | **Cả nhóm** (không có session thì không ai test được) |
| P2 Layout theo vai trò, hàm dùng chung | M2.2 | 1.1 | `views/partials/` | Cả nhóm |
| P3 Socket.IO: vào phòng theo vai trò | phần nền của M4.3 | – | `src/app.js` | TV2, TV3, TV4 |
| P4 Lịch phân công ca theo tuần + kiểm tra khu (R6) | M2.4 · B3 | 3.1 · UC03 | `/quan-ly/phan-cong` | TV2 (mở bàn cần kiểm tra khu) |
| P5 Nhận ca + sơ đồ bàn | M2.3 · B3, B4 | 3.2, 4.1 · UC04, UC06 | `/phuc-vu` (trang chính) | TV2 |
| P6 Dashboard ưu tiên bàn | M6.2 · B18 | 4.2 · UC06 | `/phuc-vu` | – |
| P7 Bàn giao ca | M6.1 · B17 | 3.3 · UC05 | `/phuc-vu/ban-giao-ca` | – |
| P8 Quản lý món | M6.3 · B2 | 2.2, 2.3 · UC02 | `/quan-ly/mon` | – |
| P9 🟨 Quản lý nhân viên, tài khoản | M6.11 · N9 | 1.2, 1.3 · UC22 | `/quan-ly/nhan-vien` | Chỉ làm sau Mốc 2 |
| P10 🟨 Quản lý danh mục | M6.15 · N10 | 2.1 · UC23 | `/quan-ly/danh-muc` | Chỉ làm sau Mốc 2 |
| P11 Chuẩn bị vấn đáp, biểu đồ tuần tự | M6.8 (phần của mình) | – | – | – |

**Thứ tự làm:** P1 → P2 → P3 (hôm nay, vì cả nhóm đang chờ) → P4 → P5 (trước Mốc 2) → P7 → P6 → P8 (10–11/12) → P9, P10 nếu còn thời gian.

**Cần thống nhất với bạn khác trước khi làm** (chốt qua Zalo, mỗi việc 1 câu):

1. **Với TV2:** TV1 làm trang `GET /phuc-vu` (nhận ca + sơ đồ bàn + dashboard), TV2 làm các trang con (`/phuc-vu/mo-ban`, `/phuc-vu/luot/:maLuot/...`). Hỏi TV2 đường dẫn trang chi tiết bàn/lượt để sơ đồ bàn link tới. Hai router cùng gắn ở `/phuc-vu` vẫn chạy được trong Express.
2. **Với TV3:** "Hết món" (R8) có 2 nơi bấm: bếp/quầy (TV3, M4.5) và quản lý món (TV1, P8). Phải dùng **chung một hàm**, không viết 2 lần. Xem ghi chú ở P8.
3. **Với cả nhóm:** dùng `requireRole(...)` và `req.session.nguoiDung` theo đúng tên ở P1; khi thêm module thì báo TV1 để gắn route vào `src/app.js`.

### Quy trình cho mỗi prompt

1. `git checkout main && git pull origin main`, rồi `git checkout -b feature/<ten-viec>` (tên nhánh ghi ở từng prompt).
2. Mở phiên AI mới, dán **Prompt mở đầu** (mục 1) rồi dán prompt của phần đó.
3. Với phần có ⚠: đọc kỹ các câu SQL AI đề xuất, sửa nếu cần, rồi mới cho code.
4. Chạy `npm run db:reset` (tắt server trước) → `npm start` → test theo mục "Kiểm tra" của prompt.
5. Commit tiếng Việt, push, mở PR vào `main`.

---

## 1. Prompt mở đầu (dán đầu mỗi phiên AI)

```text
Tôi là TV1 của nhóm 4, phụ trách module auth, ca, quan-ly (B1–B4, B17, B18, B2) và các file dùng chung
(src/app.js, src/db.js, src/middleware/, src/views/partials/, database/schema.sql, database/seed.sql).

Trước khi viết code, đọc:
- CLAUDE.md (bắt buộc, làm đúng mọi quy tắc trong đó)
- docs/00-ke-hoach/KE_HOACH_BTL.md: mục 1.5 (luật R1–R11), mục 3.2 (mô tả chức năng), mục 5, mục 6
- docs/02-dac-ta/DAC_TA_USE_CASE.md: use case liên quan tới task
- database/schema.sql và database/seed.sql để biết đúng tên bảng, cột và dữ liệu mẫu
- Code hiện có trong src/

Lưu ý kỹ thuật của project:
- Express 5 (không phải 4): lỗi trong handler async tự chuyển tới error handler; cú pháp đường dẫn wildcard khác Express 4.
- better-sqlite3 là đồng bộ (không dùng await cho db). bcrypt 6: bcrypt.compare/hash trả Promise.
- Bootstrap phục vụ tại /vendor/bootstrap; Socket.IO client tại /socket.io/socket.io.js.
- Không có body JSON parser; form gửi bằng POST urlencoded. Nếu cần JSON thì hỏi tôi.
- Ngày giờ lấy từ SQLite: date('now','localtime'), datetime('now','localtime'), strftime('%H:%M','now','localtime').

Chỉ làm đúng task tôi giao dưới đây. Không sửa file của module khác. Nếu thấy cần đổi schema, seed hay
thêm thư viện thì dừng lại và nêu đề xuất. Sau khi xong: liệt kê file đã tạo/sửa, các bước test bằng tay,
và giải thích ngắn từng đoạn code (tôi phải trả lời vấn đáp về code này).
```

---

## P1. Đăng nhập, đăng xuất, phân quyền (M2.1 · B1 · UC01)

Nhánh: `feature/dang-nhap`

```text
Task M2.1: đăng nhập, đăng xuất, middleware phân quyền. Đọc thêm UC01 trong DAC_TA_USE_CASE.md mục 3.

1. src/middleware/auth.js, export:
   - requireLogin: chưa có req.session.nguoiDung thì redirect('/login').
   - requireRole(...vaiTro): gồm requireLogin; nếu vai trò không nằm trong danh sách thì
     status 403 và render 'loi' với thông báo "Bạn không có quyền vào trang này".
     KHÔNG tự cho QuanLy qua: module nào cho quản lý vào thì tự ghi requireRole('PhucVu', 'QuanLy').
   - ganNguoiDung: middleware gán res.locals.nguoiDung = req.session.nguoiDung || null để mọi view dùng.
   - trangChinhTheoVaiTro(vaiTro): trả đường dẫn PhucVu→/phuc-vu, Bep→/bep, Quay→/quay,
     ThuNgan→/thu-ngan, DonBan→/don-ban, QuanLy→/quan-ly.
   Comment ngắn tiếng Việt ở đầu file mô tả cách các module khác dùng.

2. src/routes/auth.js:
   - GET /login: form tên đăng nhập, mật khẩu (nút to, dùng tốt trên điện thoại). Đã đăng nhập thì chuyển về trang chính.
   - POST /login: 1 câu SELECT JOIN TaiKhoan với NhanVien theo TenDangNhap (tham số ?), so sánh bằng bcrypt.compare.
     Sai tên, sai mật khẩu hoặc NhanVien.TrangThai = 'NghiViec' → render lại form với cùng một thông báo
     "Sai tên đăng nhập hoặc mật khẩu" (không lộ tài khoản nào tồn tại), giữ lại tên đã nhập.
     Đúng → req.session.regenerate(), lưu req.session.nguoiDung = { MaNV, HoTen, VaiTro, TenDangNhap },
     rồi redirect tới trangChinhTheoVaiTro.
   - POST /logout: req.session.destroy() rồi redirect('/login'). Dùng POST, không dùng GET.
   - GET /: đã đăng nhập thì chuyển về trang chính theo vai trò, chưa thì về /login.

3. src/views/auth/dang-nhap.ejs: dùng partials/dau-trang và cuoi-trang có sẵn.

4. Trang tạm cho module chưa làm: src/routes/trang-tam.js, với mỗi đường dẫn /phuc-vu, /bep, /quay,
   /thu-ngan, /don-ban, /quan-ly: requireRole đúng vai trò (thêm QuanLy cho /phuc-vu) và render trang
   "Đang xây dựng – <vai trò>". Gắn router này SAU CÙNG trong app.js để route thật của các module ghi đè được.
   Ghi comment: "xóa từng dòng khi module thật đã có".

5. src/app.js: gắn ganNguoiDung trước các route; gắn auth trước, trang-tam sau cùng (trước 404).
   Bỏ route trang-chu cũ (src/routes/trang-chu.js và views/trang-chu/) vì GET / giờ thuộc auth;
   hỏi tôi trước khi xóa file.

Không sửa schema, seed.

Kiểm tra cần ghi vào phần hướng dẫn test:
- 7 tài khoản trong seed (quanly, phucvu, phucvu2, bep, quay, thungan, donban; mật khẩu 123456) mỗi tài
  khoản vào đúng trang chính.
- Sai mật khẩu: báo lỗi chung. Sửa tạm 1 nhân viên thành NghiViec bằng SQL → không đăng nhập được.
- Đăng nhập bep rồi gõ /thu-ngan → 403. Chưa đăng nhập gõ /quan-ly → về /login.
- Đăng xuất rồi bấm nút Back của trình duyệt, tải lại → về /login.
```

**Câu hỏi vấn đáp nên chuẩn bị:** vì sao kiểm tra quyền ở server chứ không chỉ ẩn nút; vì sao `regenerate` session khi đăng nhập (chống session fixation); vì sao báo lỗi chung; bcrypt khác mã hóa thế nào (băm một chiều, có salt).

---

## P2. Layout theo vai trò và hàm dùng chung (M2.2)

Nhánh: `feature/layout-vai-tro` (có thể làm luôn trên nhánh P1)

```text
Task M2.2: layout theo vai trò, dùng tốt trên điện thoại. Chỉ sửa src/views/partials/, src/public/css/style.css,
src/app.js (phần res.locals) và src/middleware/auth.js nếu cần.

1. partials/dau-trang.ejs: navbar Bootstrap thu gọn được trên điện thoại (navbar-expand-md + nút toggler).
   - Chưa đăng nhập: chỉ có tên hệ thống.
   - Đã đăng nhập: menu theo nguoiDung.VaiTro, bên phải là "Họ tên (vai trò tiếng Việt)" và nút Đăng xuất (form POST /logout).
   Menu:
     PhucVu: Sơ đồ bàn (/phuc-vu), Bàn giao ca (/phuc-vu/ban-giao-ca)
     Bep: Hàng đợi bếp (/bep)        Quay: Hàng đợi quầy (/quay)
     ThuNgan: Thu ngân (/thu-ngan)   DonBan: Bàn chờ dọn (/don-ban)
     QuanLy: Sơ đồ bàn (/phuc-vu), Phân công ca (/quan-ly/phan-cong), Món ăn (/quan-ly/mon),
             Bàn giao ca (/phuc-vu/ban-giao-ca), Thu ngân (/thu-ngan), Báo cáo (/quan-ly/bao-cao)
   Danh sách menu để trong 1 object ở partial (hoặc trong middleware) để dễ sửa; mục đang mở được tô đậm
   (so sánh với đường dẫn hiện tại, gán res.locals.duongDan = req.path).
   Giữ biến tieuDe như hiện tại.

2. Hàm dùng chung cho view, gán ở app.js qua app.locals:
   - dinhDangTien(150000) → "150.000đ" (số nguyên VNĐ)
   - tenVaiTro('PhucVu') → "Phục vụ" (cả 6 vai trò)
   - tenTrangThaiBan / tenTrangThaiMon: đổi mã trạng thái sang tiếng Việt có dấu (theo bảng giá trị trong CLAUDE.md)
   Ghi vào comment để các thành viên khác biết có các hàm này.

3. Thông báo một lần (flash) đơn giản không cần thư viện: middleware đọc req.session.thongBao
   ({ loai: 'success'|'danger'|'warning', noiDung }) vào res.locals rồi xóa khỏi session; dau-trang hiện bằng alert Bootstrap.
   Module khác dùng: req.session.thongBao = {...}; res.redirect(...).

4. style.css: nút tối thiểu cao 48px trên màn nhỏ, chữ đủ to; 4 màu trạng thái bàn dùng chung:
   .ban-Trong (xanh lá), .ban-CoKhach (xanh dương), .ban-ChoThanhToan (vàng), .ban-ChoDon (xám).

Kiểm tra: mở bằng chế độ điện thoại của Chrome (F12 → biểu tượng điện thoại), đăng nhập từng vai trò,
menu đúng, thu gọn được, đăng xuất chạy.
```

---

## P3. Socket.IO: vào phòng theo vai trò (nền cho M4.3)

Nhánh: `feature/socket-phong`

```text
Task: phần nền Socket.IO để các module phát và nhận sự kiện. Đọc mục "Realtime (Socket.IO)" trong CLAUDE.md.
Chỉ sửa src/app.js, src/views/partials/cuoi-trang.ejs và thêm src/public/js/realtime.js.

1. src/app.js: io.on('connection') đọc socket.request.session.nguoiDung (session đã được io.engine.use sẵn).
   Không có thì socket.disconnect(). Có thì join phòng:
     Bep → 'bep'; Quay → 'quay'; ThuNgan → 'thu-ngan'; DonBan → 'don-ban';
     QuanLy → 'quan-ly' và 'phuc-vu:<MaNV>'; PhucVu → 'phuc-vu:<MaNV>'.
   Không lắng nghe sự kiện nào từ trình duyệt (mọi thao tác ghi đi qua HTTP POST).

2. Quy ước phát sự kiện cho các module (ghi thành comment trong app.js):
   const io = req.app.get('io'); ... sau khi transaction ghi DB thành công:
   io.to('bep').emit('order:new', { maLuot }) ...
   Tên sự kiện chỉ dùng: order:new, item:status, item:unavailable, table:status, bill:requested, issue:new.

3. src/public/js/realtime.js (JS thuần): hàm toàn cục theoDoi(tenSuKien[], hamTaiLai):
   - Nếu có io thì kết nối 1 lần, khi nhận một trong các sự kiện thì gọi hamTaiLai().
   - Phương án dự phòng: setInterval(hamTaiLai, 5000).
   - Khi socket kết nối lại (sự kiện 'connect' lần sau) cũng gọi hamTaiLai().
   cuoi-trang.ejs nạp /socket.io/socket.io.js và /js/realtime.js chỉ khi đã đăng nhập.

4. Viết 1 ví dụ ngắn trong comment đầu realtime.js cho trang muốn tải lại một vùng HTML:
   theoDoi(['table:status'], () => fetch('/phuc-vu/so-do-ban').then(r => r.text()).then(h => vung.innerHTML = h));

Kiểm tra: đăng nhập phucvu ở Chrome và quanly ở cửa sổ ẩn danh; trong DevTools (Network → WS) thấy
kết nối socket. Thêm tạm 1 route test phát 'table:status' tới 'quan-ly' rồi xóa route đó trước khi commit.
```

---

## P4. Lịch phân công ca theo tuần và kiểm tra khu (M2.4 · B3 · UC03, R6, D14) ⚠

Nhánh: `feature/phan-cong-ca`

```text
Task M2.4: lịch phân công ca theo tuần và hàm kiểm tra khu được phân công (R6). Đọc UC03, UC04, mục 3.2
"3. Quản lý ca làm việc" và quyết định D14 (mục 6) trong kế hoạch. Trước khi code, liệt kê các câu SQL sẽ
dùng để tôi duyệt.

Đã chốt (D14): quản lý nhập lịch cả tuần trước đầu tuần, KHÔNG có nhân viên đăng ký hay chờ duyệt; chỉ
phân công nhân viên phục vụ (vai trò khác không gắn với khu); không làm full-time/part-time, chấm công.
Không đổi CSDL: PhanCong (MaNV, MaCa, NgayLam, MaKV) vẫn lưu mỗi ca đi làm là 1 dòng.

1. src/middleware/khu-vuc.js (thư mục TV1 quản lý), export:
   - layCaHienTai(): trả { MaCa, TenCa, NgayLam } dựa vào strftime('%H:%M','now','localtime') so với
     CaLamViec.GioBatDau <= giờ < GioKetThuc; NgayLam = date('now','localtime').
     Ngoài giờ mọi ca (để demo buổi sáng vẫn chạy): trước ca đầu tiên thì lấy ca đầu tiên,
     sau ca cuối thì lấy ca cuối, cùng ngày. Comment rõ đây là quy ước cho demo.
   - layPhanCong(maNV): dòng PhanCong + TenKV của nhân viên trong ca hiện tại, hoặc null.
   - coQuyenVoiBan(nguoiDung, maBan): QuanLy → true; PhucVu → bàn thuộc MaKV được phân công ca hiện tại; còn lại false.
   - coQuyenVoiLuot(nguoiDung, maLuot): QuanLy → true; PhucVu → mọi bàn đang mở của lượt
     (LuotPhucVu_Ban.DenLuc IS NULL) thuộc khu được phân công. (Lượt gộp bàn chỉ nằm trong một khu.)
   - Middleware kiemTraBan(thamSo='maBan') và kiemTraLuot(thamSo='maLuot'): đọc req.params, sai quyền thì 403
     render 'loi' với "Bàn này không thuộc khu bạn được phân công".
   Comment đầu file: TV2 dùng thế nào, ví dụ router.post('/luot/:maLuot/goi-mon', requireRole('PhucVu','QuanLy'), kiemTraLuot(), ...).

2. src/routes/quan-ly.js (gắn ở /quan-ly, requireRole('QuanLy') cho cả router).
   Tuần tính từ thứ Hai (giống báo cáo B19). Thứ Hai của tuần chứa ngày d, tính bằng SQLite:
   date(d, 'weekday 0', '-6 days')   (đúng cả khi d là Chủ nhật).

   GET /quan-ly/phan-cong?tuan=YYYY-MM-DD (ngày bất kỳ trong tuần, mặc định hôm nay → đổi về thứ Hai):
     - Thanh điều hướng: "‹ Tuần trước", "Tuần 08/12 – 14/12/2026", "Tuần sau ›", "Tuần này".
     - Bảng lịch: mỗi dòng là 1 nhân viên phục vụ đang làm (VaiTro='PhucVu', TrangThai='DangLam', theo HoTen);
       7 cột T2 … CN có ngày dd/mm; cột hôm nay tô nổi bật.
     - Mỗi ô là 1 <select> với các lựa chọn: "Nghỉ"; với mỗi khu: "Chiều · <TenKV>", "Tối · <TenKV>",
       "Cả ngày · <TenKV>" (lấy ca và khu từ bảng CaLamViec, KhuVuc, không viết cứng).
       Giá trị gửi lên dạng "<MaCa>:<MaKV>", "tat-ca:<MaKV>" hoặc "" (nghỉ).
       Nếu dữ liệu cũ của ngày đó không biểu diễn được bằng 1 lựa chọn (2 ca ở 2 khu khác nhau) thì thêm lựa chọn
       "Giữ nguyên: Chiều · A, Tối · B" với giá trị "giu", được chọn sẵn; lưu thì không đụng ô đó.
       Ô thuộc ngày đã qua: disabled (chỉ xem).
     - Ô "Nghỉ" màu xám, ô có ca màu nhạt theo khu, để nhìn lướt được.
     - Dòng tổng ở đầu bảng, mỗi ngày: "Chiều: n người · Tối: m người"; nếu có khu chưa ai trong một ca thì
       hiện cảnh báo vàng "Tầng 2 chưa có người ca tối". Đếm bằng 1 câu SQL GROUP BY NgayLam, MaCa, MaKV.
     - Nút "Lưu lịch tuần" (to, cố định ở cuối màn hình trên điện thoại) gửi cả bảng.
     - Nút "Chép lịch tuần trước" (form POST riêng, có confirm()).
   POST /quan-ly/phan-cong (gửi tuan và các ô o[<MaNV>][<NgayLam>]):
     - Kiểm tra: tuan là thứ Hai hợp lệ; NgayLam nằm trong tuần đó; MaNV là phục vụ đang làm; MaCa, MaKV tồn tại;
       giá trị ô đúng một trong các dạng trên. Sai thì không ghi gì và báo lỗi.
     - Ngày đã qua (NgayLam < date('now','localtime')): bỏ qua, kể cả khi bị gửi tay bằng DevTools.
     - Trong 1 transaction, với mỗi ô không phải "giu":
         DELETE FROM PhanCong WHERE MaNV = ? AND NgayLam = ?
         rồi INSERT các dòng (MaNV, MaCa, NgayLam, MaKV) tương ứng (0, 1 hoặc 2 dòng).
       (Kết quả giống UC03 "trùng thì sửa dòng cũ"; giải thích vì sao xóa rồi thêm theo ngày đơn giản hơn
        upsert từng ca.)
     - Xong thì flash "Đã lưu lịch tuần dd/mm – dd/mm" (req.session.thongBao) và redirect về đúng tuần.
   POST /quan-ly/phan-cong/chep-tuan-truoc (gửi tuan):
     - Chỉ chép khi tuần đang xem chưa có dòng PhanCong nào từ hôm nay trở đi; nếu đã có thì báo
       "Tuần này đã có phân công, hãy sửa trực tiếp" và không ghi gì.
     - 1 câu INSERT INTO PhanCong (...) SELECT MaNV, MaCa, date(NgayLam, '+7 days'), MaKV FROM PhanCong
       WHERE NgayLam BETWEEN <thứ Hai tuần trước> AND <Chủ nhật tuần trước>
         AND date(NgayLam, '+7 days') >= date('now','localtime')
         AND MaNV IN (phục vụ đang làm).
     - Flash số dòng đã chép.
   Trang chủ /quan-ly: tạm thời là danh sách liên kết tới các trang quản lý (xóa dòng /quan-ly trong trang-tam.js).

3. View src/views/quan-ly/phan-cong.ejs: bảng cuộn ngang trên điện thoại, cột họ tên cố định (position: sticky)
   khi cuộn. Ghi chú ngắn trên trang: "Sửa lịch hôm nay có hiệu lực ngay: phục vụ chỉ mở được bàn ở khu mới".

Không sửa schema, seed.

Kiểm tra (seed chỉ có phân công HÔM NAY: phucvu (MaNV 2) Trong nhà cả 2 ca, phucvu2 (MaNV 7) Vỉa hè cả 2 ca):
- Mở /quan-ly/phan-cong: tuần hiện tại, ô hôm nay của phucvu là "Cả ngày · Trong nhà", của phucvu2 là
  "Cả ngày · Vỉa hè"; dòng tổng hôm nay "Chiều: 2 người · Tối: 2 người" và cảnh báo Tầng 2 chưa có người.
- Đổi phucvu2 hôm nay sang "Tối · Tầng 2", lưu: trong DB chỉ còn 1 dòng (7, 2, hôm nay, 2); cảnh báo đổi thành
  Tầng 2 có người ca tối, Vỉa hè thiếu cả 2 ca.
- Điền lịch cho cả tuần, lưu, sang "Tuần sau", bấm "Chép lịch tuần trước" → tuần sau giống tuần này;
  bấm lần nữa → báo đã có phân công, không ghi gì.
- Xem tuần trước: mọi ô bị khóa, không có nút Lưu; gửi POST tay cho ngày đã qua → DB không đổi.
- tuan=2026-12-13 (Chủ nhật) → hiện tuần 07/12 – 13/12.
- Sửa tay 1 dòng PhanCong cho phucvu: hôm nay ca chiều Trong nhà, ca tối Vỉa hè → ô hiện "Giữ nguyên: …";
  lưu cả bảng thì 2 dòng đó không bị đổi.
- Đăng nhập phucvu vào /quan-ly/phan-cong → 403.
- Thử coQuyenVoiBan bằng route tạm: phucvu với bàn 5 → true, bàn 23 → false; quanly → true. Xóa route tạm trước khi commit.
```

### Ghi chú cho bạn

- Quy ước "ngoài giờ thì lấy ca gần nhất" là để demo được vào buổi sáng; nếu không muốn thì sửa lại dòng đó trong prompt.
- Lựa chọn "Cả ngày · khu" nghĩa là cả 2 ca ở cùng một khu; một ngày làm 2 ca ở 2 khu khác nhau thì không nhập được bằng lịch tuần (chỉ giữ nguyên nếu đã có). Đây là cách làm gọn có chủ ý, nhớ để trả lời vấn đáp.
- Nhớ báo TV2 tên các hàm `kiemTraBan`, `kiemTraLuot`.

---

## P5. Nhận ca và sơ đồ bàn (M2.3 · B3, B4 · UC04, UC06)

Nhánh: `feature/so-do-ban`

```text
Task M2.3 + nhận ca: trang chính của phục vụ GET /phuc-vu. Đọc UC04, UC06, mục 4.1 và 3.2 trong kế hoạch.
Đã thống nhất với TV2: TV1 làm GET /phuc-vu và GET /phuc-vu/so-do-ban; TV2 làm các trang con.
Trang chi tiết bàn của TV2 là <ĐIỀN ĐƯỜNG DẪN TV2 CHO, ví dụ /phuc-vu/ban/:maBan>.

1. src/routes/nhan-ca.js, gắn ở /phuc-vu, requireRole('PhucVu','QuanLy'):
   GET /phuc-vu:
   - Khung "Ca của bạn": tên ca, giờ, khu được phân công (dùng layPhanCong ở src/middleware/khu-vuc.js).
     PhucVu chưa được phân công → alert "Bạn chưa được phân công ca này, vui lòng liên hệ quản lý" và vẫn xem
     được sơ đồ nhưng không có liên kết thao tác bàn. QuanLy: ghi "Quản lý – xem tất cả khu".
   - Khung "Ghi chú bàn giao": các dòng BanGiaoCa có MaNVNhan = tôi, NgayLam = hôm nay, mới nhất trước,
     kèm tên người giao, giờ, ghi chú. Không có thì ẩn khung.
   - Sơ đồ bàn (render bằng partial, xem mục 2). Mặc định mở tab khu của mình; QuanLy mặc định khu đầu tiên.
   - Chỗ trống cho dashboard ưu tiên (task sau): <div id="dashboard-uu-tien"></div>.
   GET /phuc-vu/so-do-ban: chỉ trả HTML của partial sơ đồ (để JS tải lại một vùng).

2. Sơ đồ bàn – 1 câu SQL:
   SELECT b.MaBan, b.SoBan, b.SoGhe, b.TrangThai, b.MaKV, k.TenKV,
          l.MaLuot, l.SoKhach, l.MaNV, nv.HoTen AS TenPhucVu,
          CAST((julianday('now','localtime') - julianday(l.GioVao)) * 1440 AS INTEGER) AS SoPhutNgoi
   FROM Ban b JOIN KhuVuc k ON k.MaKV = b.MaKV
   LEFT JOIN LuotPhucVu_Ban lb ON lb.MaBan = b.MaBan AND lb.DenLuc IS NULL
   LEFT JOIN LuotPhucVu l ON l.MaLuot = lb.MaLuot
   LEFT JOIN NhanVien nv ON nv.MaNV = l.MaNV
   ORDER BY b.MaKV, b.SoBan
   (Kiểm tra lại câu này với schema; nếu sai thì sửa và giải thích.)
   Partial src/views/nhan-ca/_so-do-ban.ejs:
   - Tab Bootstrap theo khu (tên khu + số bàn trống/tổng).
   - Mỗi bàn là 1 ô vuông lớn (lưới 3 cột trên điện thoại, 6 cột trên máy tính) tô màu .ban-<TrangThai>:
     "Bàn 5", số ghế, trạng thái tiếng Việt; nếu có lượt: số khách, "45 phút", tên phục vụ.
     Các bàn gộp cùng lượt hiện chung huy hiệu "Lượt #3".
   - Bàn thuộc khu của tôi (hoặc tôi là QuanLy) là liên kết tới trang chi tiết bàn của TV2; bàn khu khác mờ đi, không bấm được.
   - Chú thích 4 màu ở dưới.

3. Tự cập nhật: dùng theoDoi(['table:status','item:status','order:new'], ...) ở /js/realtime.js
   để tải lại vùng sơ đồ từ /phuc-vu/so-do-ban (có dự phòng 5 giây). Giữ nguyên tab đang mở khi tải lại.

4. app.js: gắn router nhan-ca; xóa dòng /phuc-vu trong trang-tam.js.

Không sửa schema, seed.

Kiểm tra (sau npm run db:reset):
- phucvu: thấy ca, khu Trong nhà; bàn 5 Có khách (4 khách, ~45 phút), bàn 2 Chờ thanh toán, bàn 7 Chờ dọn; bàn 23, 24 bị mờ.
- phucvu2: khu Vỉa hè; bàn 23 và 24 cùng "Lượt #3".
- quanly: bấm được mọi bàn.
- Sửa tay 1 bàn sang ChoDon bằng SQL → trong ≤ 5 giây sơ đồ đổi màu mà không bấm tải lại.
- Màn hình điện thoại: ô bàn đủ to để bấm.
```

**Tùy chọn (chỉ khi bạn muốn demo UC04 có ghi chú bàn giao ngay):** thêm prompt sau cho AI:
> Thêm vào cuối `database/seed.sql` (trước COMMIT) 1 dòng `BanGiaoCa`: người giao MaNV 7, người nhận MaNV 2, ca 1, ngày hôm nay, ghi chú "Bàn 23–24 khách quen, đã xin thêm đá". Chỉ thêm dòng này, không sửa gì khác.

---

## P6. Dashboard ưu tiên bàn (M6.2 · B18 · UC06)

Nhánh: `feature/dashboard-uu-tien`

```text
Task M6.2: dashboard ưu tiên bàn trên trang /phuc-vu (đã có <div id="dashboard-uu-tien">).
Đọc mục 4.2 trong kế hoạch và UC06. Trước khi code, viết câu SQL để tôi duyệt.

Luật cố định (B18), xét các lượt đang mở (TrangThai IN ('DangPhucVu','ChoThanhToan','DaThanhToan'))
mà tôi phụ trách (LuotPhucVu.MaNV = tôi); QuanLy thì xét mọi lượt đang mở:
  Mức 1: có món TrangThai = 'SanSang'                                → "Có món sẵn sàng – mang ra"
  Mức 2: có YeuCauSuCo TrangThai <> 'DaXuLy'                          → "Có yêu cầu / sự cố chưa xử lý"
  Mức 3: có món 'DaDat' hoặc 'DangChuanBi' mà PhieuOrder.ThoiGian quá 15 phút → "Món chờ lâu"
  Mức 4: còn lại.
Cùng mức thì lượt có GioVao sớm hơn đứng trước. Một lượt có thể thỏa nhiều mức: lấy mức cao nhất,
nhưng vẫn hiện huy hiệu cho tất cả điều kiện đúng.

1. Viết 1 câu SQL dùng EXISTS + CASE tính MucUuTien, kèm số món sẵn sàng, số yêu cầu mở, số món chờ lâu,
   danh sách số bàn của lượt (GROUP_CONCAT từ LuotPhucVu_Ban với DenLuc IS NULL). Đặt trong src/routes/nhan-ca.js.
2. Partial src/views/nhan-ca/_dashboard.ejs: danh sách thẻ, mỗi thẻ: "Bàn 23, 24", màu viền theo mức
   (đỏ, cam, vàng, xám), các huy hiệu, số phút đã ngồi, liên kết tới trang chi tiết bàn của TV2.
   Không có lượt nào → "Bạn chưa phụ trách bàn nào".
3. GET /phuc-vu/dashboard trả HTML partial; trang /phuc-vu tải lại vùng này cùng lúc với sơ đồ bàn
   (thêm các sự kiện 'issue:new', 'item:status').
4. Dashboard đặt TRÊN sơ đồ bàn với PhucVu (việc cần làm trước), có thể thu gọn.

Không sửa schema, seed.

Kiểm tra với seed (giờ tính lùi từ lúc reset):
- phucvu: lượt 2 (bàn 5) ở Mức 1 vì món 6-1 SanSang; lượt 4 (bàn 2) ở Mức 4.
- phucvu2: lượt 3 (bàn 23, 24) ở Mức 2 (yêu cầu số 2 'Moi'); có thêm huy hiệu "Món chờ lâu" vì lẩu (5-2) DangChuanBi từ ~25 phút.
- Sửa món 6-1 sang DaPhucVu bằng SQL → lượt 2 tụt xuống mức thấp hơn trong ≤ 5 giây.
Ghi kết quả từng câu trên vào phần hướng dẫn test.
```

---

## P7. Bàn giao ca (M6.1 · B17 · UC05) ⚠

Nhánh: `feature/ban-giao-ca`

```text
Task M6.1: bàn giao ca tại /phuc-vu/ban-giao-ca. Đọc kỹ UC05 trong DAC_TA_USE_CASE.md (luồng chính,
A1a, A2a, E3a, E5a), luật R7, quyết định D1, D2 trong kế hoạch mục 6, KHAO_SAT_NGHIEP_VU.md tình huống T21.
Đây là thao tác phức tạp: TRƯỚC KHI CODE, mô tả từng câu SQL sẽ dùng và thứ tự trong transaction để tôi duyệt.

Đã chốt: người nhận KHÔNG phải xác nhận; không thêm bảng/cột; danh sách lượt được giao ghi vào BanGiaoCa.GhiChu.
"Lượt chưa đóng" = LuotPhucVu.TrangThai IN ('DangPhucVu','ChoThanhToan','DaThanhToan').

1. src/routes/ban-giao-ca.js, gắn ở /phuc-vu/ban-giao-ca, requireRole('PhucVu','QuanLy').
   GET:
   - Người giao = tôi. Nếu tôi là QuanLy (A1a): có ô chọn người giao (phục vụ đang làm), qua ?maNVGiao=.
   - Liệt kê lượt chưa đóng người giao đang phụ trách: số bàn, số khách, giờ vào, trạng thái lượt,
     các món chưa phục vụ (TrangThai IN ('DaDat','DangChuanBi','SanSang','ChoHuy')) và hóa đơn
     'ChuaThanhToan' (TongTien, đã trả bao nhiêu từ ThanhToan) nếu có.
   - Không có lượt nào (A2a): báo "Không còn việc dở", vẫn cho chọn người nhận và ghi chú.
   - Ô chọn người nhận: NhanVien VaiTro='PhucVu', TrangThai='DangLam', khác người giao. Người được phân
     công ở ca kế tiếp cùng ngày hiện trước, có chữ "(ca sau)". Dùng layCaHienTai ở src/middleware/khu-vuc.js.
   - Ô ghi chú, nút "Bàn giao" (hiện hộp xác nhận bằng confirm()).
   - Form gửi kèm danh sách MaLuot đang hiện (input hidden) để kiểm tra ghi đè.
   POST:
   - Kiểm tra: người nhận hợp lệ và khác người giao (E3a); PhucVu chỉ giao việc của chính mình.
   - Transaction:
       a) Đọc lại danh sách MaLuot chưa đóng của người giao. Khác với danh sách gửi lên (có lượt mới mở
          hoặc lượt đã bị đóng/đổi người) → không ghi gì, báo "Dữ liệu đã thay đổi, vui lòng tải lại" (E5a).
       b) Mỗi lượt: UPDATE LuotPhucVu SET MaNV = ?nhan WHERE MaLuot = ? AND MaNV = ?giao
          AND TrangThai IN (...); nếu changes = 0 thì throw để rollback và báo như trên.
       c) INSERT BanGiaoCa (MaNVGiao, MaNVNhan, MaCa, NgayLam, GhiChu) với MaCa, NgayLam của ca hiện tại;
          GhiChu = ghi chú người dùng + xuống dòng + "Bàn giao: Lượt 2 (bàn 5), Lượt 4 (bàn 2)" (hoặc "Không có lượt dở").
   - Sau khi commit: phát 'table:status' tới 'phuc-vu:<người nhận>', 'phuc-vu:<người giao>' và 'quan-ly'.
     Flash "Đã bàn giao N lượt cho <tên>" rồi về /phuc-vu.
   Không bọc try/catch để nuốt lỗi: chỉ bắt đúng lỗi "dữ liệu đã thay đổi" mình tự throw, lỗi khác để Express xử lý.

2. View src/views/ban-giao-ca/index.ejs, dùng tốt trên điện thoại.

3. Ghi chú bàn giao người nhận thấy ở trang /phuc-vu (đã làm ở P5) – kiểm tra lại là hiện đúng.

Không sửa schema, seed.

Kiểm tra:
- phucvu giao cho phucvu2: trang liệt kê lượt 2 (bàn 5, có món chưa phục vụ) và lượt 4 (bàn 2, chờ thanh toán).
  Sau khi giao: LuotPhucVu 2 và 4 có MaNV = 7; có 1 dòng BanGiaoCa, GhiChu chứa "Lượt 2 (bàn 5), Lượt 4 (bàn 2)".
  Đăng nhập phucvu2 thấy ghi chú và thấy 2 lượt trong dashboard.
- Chọn chính mình làm người nhận bằng DevTools → bị từ chối.
- Mở trang bàn giao ở 2 tab; ở tab 2 dùng SQL mở thêm 1 lượt cho phucvu; tab 1 bấm Bàn giao → báo
  "Dữ liệu đã thay đổi", DB không đổi gì.
- quanly chọn người giao phucvu, giao cho phucvu2 → chạy được, BanGiaoCa.MaNVGiao = 2.
- Người giao không còn lượt → vẫn ghi được BanGiaoCa với "Không có lượt dở".
```

**Câu hỏi vấn đáp nên chuẩn bị:** vì sao cần transaction; vì sao `WHERE MaNV = ?giao` (chống ghi đè, T24); vì sao bỏ bước xác nhận (D1); vì sao không có bảng nối BanGiaoCa–LuotPhucVu (D2).

---

## P8. Quản lý món (M6.3 · B2 · UC02, R8, R9) ⚠

Nhánh: `feature/quan-ly-mon`

**Trước khi dán:** hỏi TV3 đã làm "Hết món" (M4.5) chưa.

- Nếu **đã có** hàm xử lý hết món mà TV3 export được → điền tên file và tên hàm vào chỗ `<...>` dưới đây.
- Nếu **chưa**: bạn viết hàm, TV3 dùng lại. Nơi đặt hàm cần cả nhóm đồng ý vì cấu trúc thư mục trong CLAUDE.md chưa có chỗ cho code dùng chung. Đề xuất `src/nghiep-vu/het-mon.js`; nếu nhóm chọn chỗ khác thì sửa prompt.

```text
Task M6.3: quản lý món tại /quan-ly/mon (router quan-ly.js đã có, requireRole('QuanLy')).
Đọc UC02, UC14, mục 2.2 và 2.3 trong kế hoạch, luật R8, R9.

1. GET /quan-ly/mon: danh sách món nhóm theo danh mục (theo DanhMuc.ThuTu), mỗi món: tên, giá dạng 150.000đ,
   đơn vị, nơi chế biến, huy hiệu "Đặc biệt", công tắc "Còn phục vụ". Ô tìm theo tên (lọc bằng JS ở trình duyệt).
2. GET /quan-ly/mon/them và /quan-ly/mon/:maMon/sua: 1 form dùng chung: TenMon, MaDM (select), DonGia,
   DonViTinh, LaMonDacBiet (checkbox), ThoiGianCheBien (phút, có thể trống).
   POST tương ứng: kiểm tra ở server – tên không rỗng; DonGia là số nguyên dương (không nhận 12.5, -1, "abc");
   ThoiGianCheBien rỗng hoặc số nguyên >= 0; MaDM tồn tại. Sai thì render lại form, giữ dữ liệu đã nhập, báo lỗi từng ô.
   Sửa giá chỉ UPDATE MonAn; KHÔNG đụng ChiTietOrder (R9: DonGiaBan đã chốt). Comment luật này trong code.
   Không có chức năng xóa món.
3. POST /quan-ly/mon/:maMon/con-phuc-vu với giaTri = 0 hoặc 1:
   - Bán lại (1): UPDATE MonAn SET ConPhucVu = 1 WHERE MaMon = ? AND ConPhucVu = 0.
   - Hết món (0): dùng hàm <TÊN HÀM, FILE – hoặc viết mới ở src/nghiep-vu/het-mon.js nếu nhóm đã đồng ý>:
       danhDauHetMon(maMon, maNV) chạy trong 1 transaction:
         a) UPDATE MonAn SET ConPhucVu = 0 WHERE MaMon = ? AND ConPhucVu = 1 (changes = 0 → "Dữ liệu đã thay đổi")
         b) Lấy các ChiTietOrder của món đó có TrangThai = 'DaDat' (kèm MaLuot, LuotPhucVu.MaNV phụ trách)
         c) Mỗi món: UPDATE ChiTietOrder SET TrangThai='KhongPhucVu', LyDo='Hết món' WHERE MaOrder=? AND STT=? AND TrangThai='DaDat'
            và INSERT LichSuTrangThaiMon (cũ 'DaDat', mới 'KhongPhucVu', MaNV, LyDo 'Hết món')
         d) Trả về danh sách { maLuot, maNVPhuTrach, maOrder, stt } bị ảnh hưởng.
       Món đang DangChuanBi / SanSang giữ nguyên (UC14).
     Sau commit (ở route, không ở trong hàm): phát 'item:unavailable' tới 'phuc-vu:<MaNV phụ trách>' của từng lượt,
     tới 'bep' hoặc 'quay' theo nơi chế biến, và 'quan-ly'.
   - Hiện confirm() trước khi đánh dấu hết, nói rõ "N món đang chờ sẽ chuyển Không phục vụ được".
   Trước khi viết phần hết món, mô tả lại các câu SQL để tôi duyệt.
4. View src/views/quan-ly/mon.ejs, mon-form.ejs.

Không sửa schema, seed.

Kiểm tra:
- Thêm món "Bia hơi cốc 0,3L" giá 8000 → có trong danh sách; DonGia -1 hoặc 12.5 → báo lỗi.
- Sửa giá Trà đá 10000 → 12000: ChiTietOrder (7,1) vẫn DonGiaBan 10000.
- Hết món "Đậu rán tẩm hành" (MaMon 21): ChiTietOrder (6,2) DaDat → KhongPhucVu, LyDo 'Hết món', có 1 dòng
  LichSuTrangThaiMon mới; phucvu (phụ trách lượt 2) nhận sự kiện item:unavailable.
- Hết món "Lẩu riêu cua" (MaMon 38): ChiTietOrder (5,2) đang DangChuanBi vẫn giữ nguyên.
- Bán lại "Ngao hấp sả" (MaMon 34) → ConPhucVu = 1.
```

---

## P9. 🟨 Quản lý nhân viên và tài khoản (M6.11 · N9 · UC22)

**Chỉ làm khi Mốc 2 (09/12) đã đạt và P4–P8 xong.** Nhánh: `feature/quan-ly-nhan-vien`

```text
Task M6.11 (N9 – nên có, đã được nhóm cho phép làm): quản lý nhân viên và tài khoản tại /quan-ly/nhan-vien.
Đọc UC22, mục 1.2, 1.3 trong kế hoạch, quyết định D13.

1. Danh sách nhân viên: họ tên, SĐT, vai trò tiếng Việt, ngày vào làm, trạng thái, tên đăng nhập; lọc theo vai trò.
2. Thêm nhân viên kèm tài khoản trong 1 transaction (INSERT NhanVien rồi INSERT TaiKhoan, mật khẩu băm bcrypt,
   cost 10 như seed). Tên đăng nhập trùng → báo lỗi, không ghi gì. Mật khẩu ít nhất 6 ký tự.
3. Sửa: họ tên, SĐT, vai trò, ngày vào làm. Không sửa tên đăng nhập.
4. Khóa / mở: đổi NhanVien.TrangThai giữa 'DangLam' và 'NghiViec' (UPDATE ... WHERE MaNV = ? AND TrangThai = <cũ>).
   Không được tự khóa chính mình (kiểm tra ở server). Hiện cảnh báo nếu nhân viên còn phụ trách lượt chưa đóng
   (gợi ý bàn giao ca trước), nhưng vẫn cho khóa.
5. Đặt lại mật khẩu: quản lý nhập mật khẩu mới, lưu bản băm.
6. Nhân viên bị khóa đang đăng nhập: thêm vào requireLogin (src/middleware/auth.js) một câu SELECT TrangThai theo
   MaNV; nếu 'NghiViec' thì hủy session và về /login. Giải thích chi phí của việc này (1 câu SELECT mỗi request).
Không xóa nhân viên. Thêm mục "Nhân viên" vào menu QuanLy trong partials.

Kiểm tra: thêm "phucvu3" → đăng nhập được; trùng tên → lỗi; khóa phucvu khi đang đăng nhập ở tab khác →
tải lại tab đó bị đẩy về /login; quanly tự khóa mình → bị từ chối.
```

---

## P10. 🟨 Quản lý danh mục (M6.15 · N10 · UC23)

**Làm cuối cùng** (thứ tự N9 → … → N10 trong kế hoạch). Nhánh: `feature/quan-ly-danh-muc`

```text
Task M6.15 (N10 – nên có, đã được nhóm cho phép làm): quản lý danh mục tại /quan-ly/danh-muc. Đọc UC23, mục 2.1.
- Danh sách theo ThuTu: tên, thứ tự, nơi chế biến (Bếp/Quầy), số món.
- Thêm, sửa tên, ThuTu (số nguyên >= 0), NoiCheBien ('Bep' | 'Quay'). Trùng tên → báo lỗi. Không xóa.
- Đổi nơi chế biến chỉ UPDATE DanhMuc; ChiTietOrder đã gọi giữ nguyên cột NoiCheBien (món gọi sau mới theo nơi mới).
  Comment luật này và nói rõ trên form.
- Thêm mục "Danh mục" vào menu QuanLy.
Kiểm tra: đổi "Nước uống" sang Bep → món nước đã gọi trước đó vẫn ở hàng đợi quầy; gọi món nước mới → vào bếp.
```

---

## P11. Chuẩn bị vấn đáp và biểu đồ tuần tự (M6.8 – phần của TV1)

Dùng sau khi code của bạn đã gộp vào `main`. Không sửa code.

```text
Đọc code tôi phụ trách: src/middleware/auth.js, src/middleware/khu-vuc.js, src/routes/auth.js, nhan-ca.js,
ban-giao-ca.js, quan-ly.js và các view tương ứng. KHÔNG sửa file nào.

1. Với UC01 Đăng nhập, UC03 Phân công ca, UC05 Bàn giao ca, UC02 (phần hết món): mô tả biểu đồ tuần tự THEO ĐÚNG CODE
   (không bịa hàm không có): các đối tượng theo lớp Boundary (view EJS) – Control (route/middleware) – Entity (bảng),
   từng thông điệp theo thứ tự, đoạn alt cho nhánh lỗi. Viết dạng danh sách để tôi vẽ lại bằng draw.io.
2. Lập 15 câu hỏi vấn đáp thầy có thể hỏi về phần này (bảo mật đăng nhập, phân quyền R6, transaction và chống ghi đè
   khi bàn giao, vì sao DonGiaBan chốt lúc gọi, hết món ảnh hưởng món đang chờ ra sao...) kèm câu trả lời ngắn,
   có chỉ ra dòng code liên quan.
3. Với mỗi file, tóm tắt trong 3–5 dòng nó làm gì.
```

---

## Phụ lục: những việc TV1 KHÔNG làm trong các prompt trên

- B19 thống kê doanh thu, N8, N13, N14: của TV4 (có thể nằm dưới `/quan-ly/bao-cao` – TV4 tự làm file riêng, TV1 chỉ gắn route vào `app.js`).
- M6.4 chống ghi đè (T24): đã lồng vào từng prompt bằng `UPDATE ... WHERE ... AND TrangThai = <cũ>`; module khác tự làm phần của họ.
- N11 (báo cáo sản lượng bia, món hủy) chưa được giao cho ai trong bảng module của CLAUDE.md: hỏi nhóm trước khi nhận.
- Các mục 🟩 (đổi mật khẩu, gộp bàn đang có order…): không làm.
