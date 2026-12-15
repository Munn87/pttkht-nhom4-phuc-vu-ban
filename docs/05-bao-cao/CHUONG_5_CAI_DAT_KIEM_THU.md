# CHƯƠNG 5. CÀI ĐẶT, TRIỂN KHAI VÀ KIỂM THỬ

> Bản nháp chương 5 theo bố cục **6 chương + Phụ lục** (chuyển từ bản nháp Chương 9 cũ). Số liệu cập nhật theo **bản hoàn thiện ngày 15/12/2026** trên nhánh `feature/announce` (bộ kiểm thử tự động đạt **62/62**). Chỗ `[Hình 5.1]` cần chèn ảnh chụp terminal kết quả chạy test (xem mục 5.6).

Chương 4 đã đặc tả vật lý triển khai, cơ sở dữ liệu, giao thức, giao diện và các cơ chế kiểm soát. Chương này trình bày cách các đặc tả đó được cài đặt thành ứng dụng web hoàn chỉnh, hướng dẫn triển khai vận hành, và cách nhóm kiểm thử xác minh hệ thống tuân thủ đúng 11 luật nghiệp vụ R1–R11 đã đặc tả ở Chương 2.

## 5.1. Môi trường và công nghệ

### 5.1.1. Công nghệ sử dụng

| Thành phần | Công nghệ | Phiên bản | Lý do chọn |
| --- | --- | --- | --- |
| Môi trường chạy | Node.js | 26 LTS (thử với v26.14.0) | Một ngôn ngữ (JavaScript) cho cả máy chủ và trình duyệt; cả nhóm dùng cùng phiên bản |
| Máy chủ web | Express | 5.3 | Nhỏ gọn, phổ biến; mỗi phân hệ là một file route |
| Giao diện | EJS (render ở máy chủ) + JavaScript thuần + Bootstrap | EJS 7.0, Bootstrap 5.3 | Trang HTML hoàn chỉnh tạo ở máy chủ, không cần bước build; Bootstrap có sẵn bố cục co giãn cho điện thoại |
| Thời gian thực | Socket.IO | 4.8 | Máy chủ báo cho bếp, quầy, phục vụ, thu ngân ngay khi dữ liệu đổi; tự kết nối lại khi rớt mạng |
| Cơ sở dữ liệu | SQLite qua better-sqlite3, SQL viết tay | better-sqlite3 13.2 | CSDL là một file, tạo lại bằng một lệnh; viết SQL thuần đúng với nội dung môn học |
| Đăng nhập | express-session + bcrypt | 1.19 / 6.0 | Phiên lưu ở máy chủ, hợp với kiểu render ở máy chủ; mật khẩu lưu dạng băm |

### Bảng 5.1. Công nghệ sử dụng

Nhóm **không dùng** framework giao diện (React, Vue), TypeScript, ORM, công cụ đóng gói (bundler), Docker và thư viện biểu đồ. Lý do: phạm vi đề tài vừa với một ứng dụng render ở máy chủ, thời gian làm khoảng hai tuần, và mỗi thành viên phải giải thích được từng dòng mã khi vấn đáp. Ít tầng trung gian thì dễ đọc, dễ sửa và ít lỗi khó tìm.

### 5.1.2. Môi trường triển khai

- **Chế độ vận hành tại quán (Local LAN):** Một laptop trong quán chạy `npm start`; CSDL là file `database/app.db` nằm cạnh mã nguồn. Các thiết bị trạm (điện thoại phục vụ/dọn bàn, máy tính bảng bếp/quầy bia, máy tính thu ngân/quản lý) trong cùng mạng Wi-Fi truy cập `http://<IP máy chủ>:3000` qua trình duyệt, không cài thêm ứng dụng.
- **Chế độ Cloud Demo (Render.com):** Hỗ trợ triển khai tự động qua `render.yaml` (`HTTPS/WSS :443`), tự khởi tạo CSDL mẫu khi container khởi động.
- Sơ đồ triển khai chi tiết: xem **Hình 4.1 (mục 4.1 của Chương 4)**.

## 5.2. Cấu trúc mã nguồn

```text
src/
  app.js            khởi tạo Express, phiên đăng nhập, Socket.IO, gắn các route
  db.js             kết nối SQLite dùng chung
  middleware/       auth.js (đăng nhập, requireRole), khu-vuc.js (quyền theo khu R6),
                    giao-dien.js (menu theo vai trò, hàm hiển thị tiền và trạng thái)
  routes/           mỗi phân hệ một file (Bảng 5.2)
  nghiep-vu/        luật dùng chung nhiều route: hết món, sự cố, báo cáo, lịch phân công, tổng quan, ảnh món (anh-mon.js)
  views/<phân hệ>/  trang EJS; views/partials/ là khung trang chung
  public/           css/ (style.css chung + CSS riêng từng phân hệ), js/ (mã trình duyệt), images/ (40 ảnh món mon-1..40.jpg + qr-thanh-toan.png)
database/
  schema.sql        17 bảng, khóa chính, khóa ngoại, CHECK cho cột trạng thái, chỉ mục
  seed.sql          dữ liệu mẫu: 3 khu, 30 bàn, thực đơn, tài khoản demo, vài bàn đang phục vụ
  reset.js          xóa và tạo lại app.db (npm run db:reset)
tests/
  chay-test-luat.js chạy tự động các test case (mục 5.5)
```

| File route | Đường dẫn | Chức năng (BFD) |
| --- | --- | --- |
| `auth.js` | `/login`, `/logout` | Đăng nhập và đăng xuất hệ thống (1.1) |
| `nhan-ca.js` | `/phuc-vu` | Nhận ca làm việc, sơ đồ bàn, bàn cần ưu tiên, đếm thông báo (3.2, 4.1, 4.2, 7.1) |
| `mo-ban.js` | `/phuc-vu/mo-ban` | Mở và ghép bàn (4.3) |
| `order.js` | `/phuc-vu/...` | Tra cứu thực đơn, chuyển bàn, gọi món, gọi bổ sung (+1 bia), đổi/hủy món, theo dõi thông báo, xác nhận phục vụ, chăm sóc bàn, lập phiếu sự cố, yêu cầu thanh toán (2.3, 4.4, 5.1–5.3, 7.1–7.4, 8.1) |
| `bep-quay.js` | `/bep`, `/quay` | Cập nhật tình trạng món (hết món / bán lại), theo dõi hàng đợi chế biến (gồm gom đồ uống), cập nhật trạng thái chế biến, xử lý yêu cầu hủy món (2.2, 6.1–6.3) |
| `thu-ngan.js` | `/thu-ngan` | Đóng lượt sau thanh toán, lập hóa đơn, áp dụng giảm giá, ghi nhận thanh toán (kèm trả kết hợp, xác nhận miễn phí 0đ, in hóa đơn), tổng kết tiền thu theo ca (4.5, 8.2–8.5) |
| `don-ban.js` | `/don-ban` | Xác nhận dọn bàn (4.6) |
| `ban-giao-ca.js` | `/phuc-vu/ban-giao-ca` | Bàn giao ca làm việc (3.3) |
| `quan-ly.js`, `nhan-vien.js` | `/quan-ly` | Thông tin nhân viên và tài khoản, thực đơn và ảnh món, phân công ca, đóng lượt khách bỏ về, xử lý và đóng phiếu sự cố, theo dõi tổng quan quán, báo cáo thống kê và xuất CSV (1.2, 1.3, 2.1, 2.2, 3.1, 4.5, 7.5, 9.1–9.5) |

### Bảng 5.2. Các phân hệ và route trong mã nguồn

Quy mô bản cuối: khoảng 3.300 dòng JavaScript ở máy chủ, 860 dòng JavaScript ở trình duyệt, 1.860 dòng EJS (32 trang và phần trang), 1.140 dòng CSS, 450 dòng SQL.

## 5.3. Cài đặt và chạy

```text
npm install        # cài thư viện (file .npmrc giúp không cần Visual Studio)
npm run db:reset   # tạo database/app.db từ schema.sql và seed.sql
npm start          # chạy ở http://localhost:3000
```

- Điện thoại cùng Wi-Fi vào địa chỉ mà `npm start` in ra (`http://<IP máy>:3000`).
- Tài khoản demo, mật khẩu `123456`: `quanly`, `phucvu`, `phucvu2`, `phucvu4`, `phucvu5`, `bep`, `bep2`, `quay`, `thungan`, `thungan2`, `donban`, `donban2`; `phucvu3` là nhân viên đã nghỉ việc nên bị từ chối đăng nhập.
- Ngày 11/12 nhóm đã clone repo vào một thư mục mới và làm đúng theo README từ đầu: cài đặt, tạo CSDL, chạy máy chủ đều thành công; 12 tài khoản demo vào đúng màn hình theo vai trò, `phucvu3` bị từ chối.

## 5.4. Một số điểm cài đặt chính

Các cơ chế kiểm soát ở mục 4.5 (Chương 4) được cài đặt cụ thể như sau (mỗi điểm đều có test case xác minh ở mục 5.5):

| Yêu cầu | Cách cài đặt |
| --- | --- |
| Không bị chèn SQL | Mọi câu SQL dùng tham số `?` (prepared statement), không nối chuỗi |
| Thao tác ghi nhiều bảng không ghi dở dang | Gói trong `db.transaction(...)`; gọi `.immediate()` để khóa ghi ngay từ đầu, kiểm tra xong mới ghi; có lỗi thì hoàn tác cả giao dịch |
| Hai người cùng sửa một món, một bàn (T24) | `UPDATE ... WHERE Ma = ? AND TrangThai = <trạng thái cũ>`; không dòng nào bị đổi thì trả 409 "Dữ liệu đã thay đổi, vui lòng tải lại" |
| Phân quyền | `requireRole(...)` đặt ở mọi route trên máy chủ; phục vụ chỉ thao tác bàn thuộc khu được phân công (`kiemTraBan`, `kiemTraLuot`); ẩn nút trên giao diện chỉ là phụ |
| Truy vết | Mỗi lần đổi trạng thái món ghi một dòng `LichSuTrangThaiMon` (cũ, mới, thời điểm, người làm, lý do) |
| Giá không đổi sau khi gọi | `ChiTietOrder.DonGiaBan` chốt lúc gọi; hóa đơn tính từ cột này, không đọc lại `MonAn.DonGia` |
| Thời gian thực | Máy chủ chỉ phát sự kiện Socket.IO **sau khi** ghi CSDL thành công; trình duyệt nhận sự kiện thì tải lại phần trang liên quan. Mất kết nối thì tự tải lại 5 giây một lần; các màn có đồng hồ chờ (bếp, chi tiết bàn, thu ngân, dọn bàn) tải lại thêm 15 giây một lần |
| Dữ liệu gửi lên sai | Kiểm tra lại ở máy chủ (số nguyên dương, giới hạn độ dài, lý do bắt buộc); POST thiếu dữ liệu trả 400/422 kèm thông báo, không gây lỗi 500 |

### Bảng 5.3. Cài đặt các cơ chế kiểm soát trọng yếu

## 5.5. Kiểm thử

### 5.5.1. Phương pháp kiểm thử

- **Kiểm thử hộp đen theo luật nghiệp vụ:** mỗi luật R1–R11 có ít nhất một case luồng bình thường và các case ngoại lệ (sai quyền, thiếu dữ liệu, hai người cùng thao tác). Riêng đổi/hủy món (R2) có bộ case chi tiết theo từng trạng thái món.
- **Dữ liệu:** chạy `npm run db:reset` trước mỗi nhóm case; kết quả mong đợi (số tiền, trạng thái bàn) tính sẵn theo dữ liệu mẫu.
- **Kiểm tra cả máy chủ:** ngoài bấm trên giao diện, các case ngoại lệ còn gửi thẳng yêu cầu tới máy chủ (bỏ qua nút đã bị ẩn) để chắc chắn luật được chặn ở máy chủ, rồi đối chiếu CSDL bằng câu SQL ghi trong test case.
- **Chạy tự động:** script `tests/chay-test-luat.js` điều khiển Microsoft Edge ẩn qua giao thức DevTools (không cài thêm thư viện), đăng nhập nhiều vai trò cùng lúc, bấm nút, đọc chữ trên trang và kiểm tra CSDL. Script chạy trên một bản chép riêng ở cổng 3002 nên không đụng CSDL đang dùng; toàn bộ mất khoảng một phút.
- **Kiểm tra bằng mắt:** bố cục trên điện thoại, máy tính bảng và cập nhật thời gian thực giữa nhiều máy được thử bằng tay, vì script không đánh giá được.

Tài liệu test case chi tiết: [`docs/04-kiem-thu/TEST_LUAT_NGHIEP_VU.md`](../04-kiem-thu/TEST_LUAT_NGHIEP_VU.md) và [`TEST_DOI_HUY_MON.md`](../04-kiem-thu/TEST_DOI_HUY_MON.md).

### 5.5.2. Tổng hợp test case

| Luật / chức năng | Số case | Mã | Nội dung chính |
| --- | --- | --- | --- |
| R1 Mở bàn | 4 | TC-R01-01 … 04 | Mở thường, ghép bàn, không đủ ghế, hai người cùng mở một bàn |
| R2 Đổi / hủy món | 13 | TC-HUY-01 … 08, TC-SUA-01 … 04 | Hủy theo từng trạng thái (`DaDat`, `DangChuanBi` đồng ý/từ chối, `SanSang`); sửa món chưa làm; bắt buộc lý do; ghi đè; khác khu; bàn chờ thanh toán; đồng hồ kép chờ/nấu không reset khi từ chối hủy |
| R3 Món không tính tiền | 3 | TC-R03-01 … 03 | Không cộng món chờ hủy, đã hủy, hết món, trả lại |
| R4 Yêu cầu thanh toán | 3 | TC-R04-01 … 03 | Chặn khi còn món chưa phục vụ, cả ở máy chủ |
| R5 Giải phóng bàn | 2 | TC-R05-01, 02 | Chưa trả đủ thì không đóng lượt; đóng lượt rồi dọn bàn |
| R6 Phân quyền theo khu & vai trò | 4 | TC-R06-01 … 04 | Phục vụ ngoài khu, quản lý mọi khu, sai vai trò (403), quản lý thao tác thu ngân và xem tổng kết ca toàn quán |
| R7 Bàn giao ca | 3 | TC-R07-01 … 03 | Giao đủ lượt dở; danh sách đã cũ; từ chối người nhận chưa được phân công |
| R8 Hết món | 4 | TC-R08-01 … 04 | Báo hết, hủy hộp xác nhận, món đang làm không bị chuyển, bán lại |
| R9 Giữ giá, khóa hóa đơn | 2 | TC-R09-01, 02 | Đổi giá không ảnh hưởng món đã gọi; hóa đơn đã trả không sửa được |
| R10 Giảm giá | 5 | TC-R10-01 … 05 | Không đủ điều kiện, bù sự cố, khách đoàn, vượt mức / giả mạo yêu cầu, khóa sau khi đã thu |
| R11 Gọi thêm khi chờ thanh toán | 3 | TC-R11-01 … 03 | Mở lại bàn và hủy hóa đơn tạm; chỉ xem thực đơn thì chưa mở lại; đã có khoản thu thì không cho |
| N3 Chuyển bàn | 7 | TC-N3-01 … 07 | Chuyển thường, chuyển một bàn của lượt ghép, không đủ ghế, bàn đích vừa có người, khác khu / thiếu dữ liệu, chỉ khi đang phục vụ; dọn bàn sau chuyển bàn, chuyển ngược về bàn cũ không lỗi 500, thu ngân & tổng kết ca chỉ hiện bàn cuối |
| N7 Khách bỏ về | 5 | TC-N7-01 … 05 | Đóng lượt (hủy món chưa xong, ghi lý do và thất thoát), bắt buộc lý do, chỉ quản lý, bỏ về lúc chờ thanh toán, đã có khoản thu thì không cho |
| Thông báo (B11) & Ảnh món / QR | 2 | TC-TB-01, TC-ANH-01 | Lọc & tự gỡ thông báo món đã phục vụ, link thông báo trên menu desktop; kiểm tra đủ 40 ảnh món, hộp phóng to giới thiệu khách (UC10) và ảnh QR thanh toán |
| Liên thông xử lý sự cố (NV11 → NV14) | 2 | TC-SC-01, TC-SC-02 | Quản lý tự nhập % giảm giá (`1–100%`) tự động đồng bộ Phục vụ, hiện hộp **Ghi chú từ Quản lý** ở Thu ngân, lưu `MaNVDuyetGiam` và áp dụng sẵn vào Hóa đơn (kể cả hóa đơn đang mở; hỗ trợ xác nhận miễn phí `0đ` khi giảm `100%`); chốt *"không bù trừ"* khóa nút *Bù sự cố* ở Thu ngân và API trả 422 |
| **Tổng** | **62** | | Toàn bộ 62 case chạy tự động trong một lệnh `node tests/chay-test-luat.js` |

### Bảng 5.4. Tổng hợp 62 test case theo luật nghiệp vụ và chức năng

Một số test case tiêu biểu:

| Mã | Mục đích | Kết quả mong đợi |
| --- | --- | --- |
| TC-R01-04 | Hai người cùng mở bàn 8 | Người bấm sau nhận "Bàn vừa được người khác mở, vui lòng chọn lại"; bàn chỉ thuộc một lượt |
| TC-HUY-02a | Hủy món bếp đang làm, bếp đồng ý | Món qua *Chờ hủy* (tạm tính bỏ món ngay), bếp đồng ý thì *Đã hủy*; lịch sử có đủ ba dòng `DaDat → DangChuanBi → ChoHuy → DaHuy` |
| TC-HUY-05 | Phục vụ đang chọn lý do hủy thì bếp bấm bắt đầu làm | Báo "Dữ liệu đã thay đổi, vui lòng tải lại", không tự đổi sang yêu cầu hủy |
| TC-R04-02 | Gửi thẳng yêu cầu thanh toán khi còn món chưa phục vụ | 409 "Còn món chưa phục vụ…" kèm danh sách món; dữ liệu không đổi |
| TC-R06-01 | Phục vụ khu Trong nhà gõ địa chỉ bàn 23 (Vỉa hè) | 403, không đổi dữ liệu |
| TC-R10-04 | Gửi mức giảm 15%, hoặc "Khách đoàn" cho bàn 3 khách | Máy chủ từ chối; hóa đơn không đổi |
| TC-R11-03 | Khách gọi thêm sau khi thu ngân đã thu một phần | "Hóa đơn đã thu tiền nên không gọi thêm được…"; không tạo phiếu order mới |

### Bảng 5.5. Một số test case tiêu biểu

### 5.5.3. Kết quả kiểm thử

| Lượt chạy | Bản | Kết quả |
| --- | --- | --- |
| 10/12/2026 | `main` trước khi thêm bộ case đổi/hủy món | 31/31 đạt |
| 11/12/2026 | Bản gộp thử các nhánh (43 case + 11 case N3/N7 riêng) | 43/43 + 11/11 đạt |
| 15/12/2026 | Bản hoàn thiện `feature/announce` (đủ 8 nhánh + sửa lỗi đồng bộ + ảnh món/QR + liên thông sự cố) | **62/62 đạt** (exit code 0) |
| 11/12/2026 | Cài từ đầu theo README trên thư mục mới | Thành công |

### Bảng 5.6. Tổng hợp kết quả các đợt chạy kiểm thử

[Hình 5.1. Kết quả chạy `node tests/chay-test-luat.js` đạt 62/62]

### 5.5.4. Các lỗi phát hiện và đã khắc phục

| Lỗi | Phát hiện nhờ | Cách sửa |
| --- | --- | --- |
| Gửi yêu cầu gọi món, hủy món không kèm dữ liệu làm máy chủ báo lỗi 500 (Express 5 để `req.body` rỗng là `undefined`) | Gửi thẳng yêu cầu thiếu dữ liệu | Đọc bằng `req.body?.…`, thiếu dữ liệu thì trả 400/422 có thông báo. Cùng lỗi này lặp lại ở route chuyển bàn mới viết và được sửa ngày 11/12 |
| Rà soát lại ngày 11/12: thêm 9 route vẫn lỗi 500 khi POST không có body hoặc một trường gửi hai lần | Gửi POST rỗng tới mọi route có đọc dữ liệu gửi lên | Đọc bằng `req.body?.…`; trường dạng chữ kiểm tra `typeof … === 'string'`. Sau khi sửa, cả 14 route thử đều trả 303/400/404 có thông báo |
| Phục vụ mở hộp hủy khi món *Đã đặt*, chọn lý do sau khi bếp đã bắt đầu làm: hệ thống tự đổi thành *yêu cầu hủy* mà người dùng không biết | TC-HUY-05 | Gửi kèm trạng thái món lúc mở hộp; khác trạng thái hiện tại thì báo "Dữ liệu đã thay đổi, vui lòng tải lại" |
| Chuyển ngược bàn về lại bàn cũ trong cùng một lượt gây lỗi 500 `UNIQUE(MaLuot, MaBan)`; màn thu ngân và tổng kết ca gộp cả bàn cũ đã chuyển đi; màn dọn bàn hiện thiếu thời gian chờ cho bàn vừa chuyển đi | Rà soát chéo & TC-N3-07 | Dùng `ON CONFLICT(MaLuot, MaBan) DO UPDATE` ở `order.js`; chuẩn hóa truy vấn `sqlCacBan` chỉ lấy bàn cuối cùng của lượt ở `thu-ngan.js`, `quan-ly.js`, `tong-quan.js`, `bao-cao.js`; sửa `don-ban.js` lấy dòng `LuotPhucVu_Ban` mới nhất tính từ `COALESCE(DenLuc, GioRa)` |
| Bếp từ chối hủy làm đồng hồ nấu reset về 0; phục vụ đã bấm *Đã phục vụ* nhưng chuông thông báo vẫn đếm món cũ | Rà soát chéo & TC-HUY-08, TC-TB-01 | Tách đồng hồ kép `chờ X phút · nấu Y phút` lấy từ `PhieuOrder.ThoiGian` và `MIN(ThoiDiem)` của `DangChuanBi`; bổ sung điều kiện `c.TrangThai = 'SanSang'` khi đếm/liệt kê thông báo và phát `item:status` khi bấm *Đã phục vụ* |
| Khi đóng lượt *Khách bỏ về*, request AJAX nền (`/chi-tiet`, `/so-moi`) chạy qua middleware `ganGiaoDien` vô tình xóa mất `req.session.thongBao` trước khi trang đích kịp tải; Tổng kết ca ẩn khoản thu khi demo ngoài khung giờ 15:00–23:00 | TC-N7-01 & TC-R06-04 | Đọc và xóa `req.session.thongBao` lười qua hàm `layThongBao()` chỉ gọi trong `partials/dau-trang.ejs`; nới biên giờ lọc Tổng kết ca khi chạy demo ngoài khung giờ mở quán |
| Xử lý sự cố chọn *Giảm giá cho bàn* bị đứt liên thông với Phục vụ và Thu ngân (Thu ngân không thấy chỉ đạo giảm giá, còn chọn *"không bù trừ"* nút *Bù sự cố* vẫn mở); sự kiện `issue:new` từ thao tác đóng phiếu trên `/quan-ly/su-co` gây tự reload làm mất thông báo kết quả | Kiểm thử thủ công & TC-SC-01, TC-SC-02 | Cho phép Quản lý tự nhập `%` giảm giá (`1–100%`) ngay trên phiếu sự cố, lưu `CachXuLy = 'Giảm giá cho bàn (X%)'` và `HoaDon.MaNVDuyetGiam`, tự áp dụng vào hóa đơn tạm chưa thu và khi lập hóa đơn mới (hỗ trợ nút *Xác nhận miễn phí (0đ)* khi giảm `100%`); hiển thị nổi bật hộp **Ghi chú từ Quản lý** ở Thu ngân và `CachXuLy` ở Phục vụ; khóa nút *Bù sự cố* khi *"không bù trừ"* hoặc chưa xử lý; thêm cờ `dangGui` ở `su-co.ejs` tránh tự reload đè redirect |
| Script kiểm thử thỉnh thoảng treo hoặc cạn ngữ cảnh trình duyệt sau ~50 case | Chạy lặp lại 62 case liên tiếp | Bấm sau khi lệnh đã trả kết quả, giới hạn 15 giây/lệnh và đóng sạch `Target.disposeBrowserContext` trước mỗi lần `lamMoi()` |

### Bảng 5.7. Các lỗi phát hiện và đã khắc phục qua kiểm thử

Ngoài kiểm thử theo luật, ngày 11/12 các thành viên rà soát giao diện và gửi 7 nhận xét. Nhóm đã chỉnh sửa 5 nhận xét: huy hiệu bàn gộp ghi "Gộp 3+4" thay cho mã lượt nội bộ; quản lý thấy "Ca hiện tại" thay vì "Ca của bạn"; đổi tên cách đóng phiếu sự cố "Đã giải thích khách" thành "Đã xử lý tại chỗ (không bù trừ)"; hóa đơn in có phần đầu theo mẫu hóa đơn giấy; báo cáo chọn thẳng được tháng, quý, năm.

### 5.5.5. Hạn chế của kiểm thử

- Script tự động chỉ kiểm tra văn bản và CSDL, **không đánh giá bố cục trực quan** (bố cục đa thiết bị được rà bằng tay).
- Cập nhật thời gian thực giữa **nhiều thiết bị thật** thử bằng tay; script tự động chạy giả lập nhiều trình duyệt trên một máy.
- **Chưa kiểm thử tải** (nhiều người dùng đồng thời ở giờ cao điểm) và chưa kiểm thử có hệ thống trên nhiều loại trình duyệt ngoài Microsoft Edge.
- Dữ liệu kiểm thử là dữ liệu mẫu cố định, chưa kiểm thử hiệu năng báo cáo trên dữ liệu lớn nhiều tháng.

## 5.6. Danh sách hình cần chụp cho Chương 5

| Hình | Nội dung | Cách chụp |
| --- | --- | --- |
| 5.1 | Kết quả chạy script kiểm thử tự động | Chạy `node tests/chay-test-luat.js` trên bản cuối, chụp cửa sổ terminal có dòng "62/62 đạt" |
