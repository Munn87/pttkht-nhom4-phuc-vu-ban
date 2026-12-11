# CHƯƠNG 9. CÀI ĐẶT VÀ KIỂM THỬ

> Bản nháp chương 9 của báo cáo. Gộp vào file Word ngày 13/12. Số liệu viết theo **bản cuối**: `main` sau khi gộp các PR #48–#51 và các nhánh chuyển bàn / khách bỏ về, sửa test, sửa README (đã gộp thử và chạy test ngày 11/12/2026). Nếu có nhánh không được gộp thì sửa lại số liệu ở 9.2 và 9.5. Chỗ `[Hình 9.x]` cần chèn ảnh (xem 9.6).

Chương 8 đã đặc tả vật lý giao thức, giao diện, kiểm soát và cơ sở dữ liệu. Chương này trình bày cách các đặc tả đó được cài đặt thành ứng dụng web chạy được, rồi cách nhóm kiểm tra rằng hệ thống làm đúng các luật nghiệp vụ R1–R11 đã phân tích ở chương 1.

## 9.1. Môi trường và công nghệ

### 9.1.1. Công nghệ sử dụng

| Thành phần | Công nghệ | Phiên bản | Lý do chọn |
|---|---|---|---|
| Môi trường chạy | Node.js | 26 LTS (thử với v26.14.0) | Một ngôn ngữ (JavaScript) cho cả máy chủ và trình duyệt; cả nhóm dùng cùng phiên bản |
| Máy chủ web | Express | 5.3 | Nhỏ gọn, phổ biến; mỗi phân hệ là một file route |
| Giao diện | EJS (render ở máy chủ) + JavaScript thuần + Bootstrap | EJS 7.0, Bootstrap 5.3 | Trang HTML hoàn chỉnh tạo ở máy chủ, không cần bước build; Bootstrap có sẵn bố cục co giãn cho điện thoại |
| Thời gian thực | Socket.IO | 4.8 | Máy chủ báo cho bếp, quầy, phục vụ, thu ngân ngay khi dữ liệu đổi; tự kết nối lại khi rớt mạng |
| Cơ sở dữ liệu | SQLite qua better-sqlite3, SQL viết tay | better-sqlite3 13.2 | CSDL là một file, tạo lại bằng một lệnh; viết SQL thuần đúng với nội dung môn học |
| Đăng nhập | express-session + bcrypt | 1.19 / 6.0 | Phiên lưu ở máy chủ, hợp với kiểu render ở máy chủ; mật khẩu lưu dạng băm |

*Bảng 9.1. Công nghệ sử dụng*

Nhóm **không dùng** framework giao diện (React, Vue), TypeScript, ORM, công cụ đóng gói (bundler), Docker và thư viện biểu đồ. Lý do: phạm vi đề tài vừa với một ứng dụng render ở máy chủ, thời gian làm khoảng hai tuần, và mỗi thành viên phải giải thích được từng dòng mã khi vấn đáp. Ít tầng trung gian thì dễ đọc, dễ sửa và ít lỗi khó tìm.

### 9.1.2. Môi trường triển khai
- **Máy chủ:** một laptop trong quán chạy `npm start`; CSDL là file `database/app.db` cạnh mã nguồn.
- **Máy trạm:** trình duyệt trên điện thoại (phục vụ, dọn bàn), máy tính bảng (bếp, quầy bia), máy tính (thu ngân, quản lý), cùng mạng wifi với máy chủ, truy cập `http://<IP máy chủ>:3000`. Không cài thêm ứng dụng nào trên máy trạm.
- Sơ đồ triển khai: xem chương 6 (`docs/03-thiet-ke/KIEN_TRUC.drawio`, trang *Sơ đồ triển khai*).

## 9.2. Cấu trúc mã nguồn

```
src/
  app.js            khởi tạo Express, phiên đăng nhập, Socket.IO, gắn các route
  db.js             kết nối SQLite dùng chung
  middleware/       auth.js (đăng nhập, requireRole), khu-vuc.js (quyền theo khu R6),
                    giao-dien.js (menu theo vai trò, hàm hiển thị tiền và trạng thái)
  routes/           mỗi phân hệ một file (bảng 9.2)
  nghiep-vu/        luật dùng chung nhiều route: hết món, sự cố, báo cáo, lịch phân công, tổng quan
  views/<phân hệ>/  trang EJS; views/partials/ là khung trang chung
  public/           css/ (style.css chung + CSS riêng từng phân hệ), js/ (mã trình duyệt), ảnh QR
database/
  schema.sql        17 bảng, khóa chính, khóa ngoại, CHECK cho cột trạng thái, chỉ mục
  seed.sql          dữ liệu mẫu: 3 khu, 30 bàn, thực đơn, tài khoản demo, vài bàn đang phục vụ
  reset.js          xóa và tạo lại app.db (npm run db:reset)
tests/
  chay-test-luat.js chạy tự động các test case (mục 9.5)
```

| File route | Đường dẫn | Chức năng (BFD) |
|---|---|---|
| `auth.js` | `/login`, `/logout` | Đăng nhập, đăng xuất (1.1) |
| `nhan-ca.js` | `/phuc-vu` | Nhận ca, sơ đồ bàn, bàn cần ưu tiên (3.2, 4.1, 4.2) |
| `mo-ban.js` | `/phuc-vu/mo-ban` | Mở bàn, ghép bàn (4.3) |
| `order.js` | `/phuc-vu/...` | Gọi món, +1 bia, đổi/hủy món, đã phục vụ, yêu cầu thanh toán, thông báo, chăm sóc/sự cố, chuyển bàn (4.4, 5.x, 7.1–7.4, 8.1) |
| `bep-quay.js` | `/bep`, `/quay` | Hàng đợi, đổi trạng thái chế biến, xác nhận hủy, báo hết món (6.x) |
| `thu-ngan.js` | `/thu-ngan` | Hóa đơn, giảm giá, thu tiền, in hóa đơn, đóng lượt, tổng kết ca (4.5, 8.2–8.6, 9.5) |
| `don-ban.js` | `/don-ban` | Xác nhận dọn bàn (4.7) |
| `ban-giao-ca.js` | `/phuc-vu/ban-giao-ca` | Bàn giao ca (3.3) |
| `quan-ly.js`, `nhan-vien.js` | `/quan-ly` | Tổng quan, phân công ca, thực đơn, nhân viên và tài khoản, xử lý sự cố, khách bỏ về, báo cáo (1.2, 1.3, 2.x, 3.1, 4.6, 7.5, 9.x) |

*Bảng 9.2. Các phân hệ và route*

Quy mô bản cuối: khoảng 3.300 dòng JavaScript ở máy chủ, 860 dòng JavaScript ở trình duyệt, 1.860 dòng EJS (32 trang và phần trang), 1.140 dòng CSS, 450 dòng SQL.

## 9.3. Cài đặt và chạy

```
npm install        # cài thư viện (file .npmrc giúp không cần Visual Studio)
npm run db:reset   # tạo database/app.db từ schema.sql và seed.sql
npm start          # chạy ở http://localhost:3000
```

- Điện thoại cùng wifi vào địa chỉ mà `npm start` in ra (`http://<IP máy>:3000`).
- Tài khoản demo, mật khẩu `123456`: `quanly`, `phucvu`, `phucvu2`, `phucvu4`, `phucvu5`, `bep`, `bep2`, `quay`, `thungan`, `thungan2`, `donban`, `donban2`; `phucvu3` là nhân viên đã nghỉ việc nên bị từ chối đăng nhập.
- Ngày 11/12 nhóm đã clone repo vào một thư mục mới và làm đúng theo README từ đầu (task M7.3): cài đặt, tạo CSDL, chạy máy chủ đều thành công; 12 tài khoản demo vào đúng màn hình theo vai trò, `phucvu3` bị từ chối.

## 9.4. Một số điểm cài đặt chính

Các cơ chế kiểm soát ở mục 8.3 được cài đặt như sau (mỗi điểm đều có test case ở 9.5):

| Yêu cầu | Cách cài đặt |
|---|---|
| Không bị chèn SQL | Mọi câu SQL dùng tham số `?` (prepared statement), không nối chuỗi |
| Thao tác ghi nhiều bảng không ghi dở dang | Gói trong `db.transaction(...)`; gọi `.immediate()` để khóa ghi ngay từ đầu, kiểm tra xong mới ghi; có lỗi thì hoàn tác cả giao dịch |
| Hai người cùng sửa một món, một bàn (T24) | `UPDATE ... WHERE Ma = ? AND TrangThai = <trạng thái cũ>`; không dòng nào bị đổi thì trả 409 "Dữ liệu đã thay đổi, vui lòng tải lại" |
| Phân quyền | `requireRole(...)` đặt ở mọi route trên máy chủ; phục vụ chỉ thao tác bàn thuộc khu được phân công (`kiemTraBan`, `kiemTraLuot`); ẩn nút trên giao diện chỉ là phụ |
| Truy vết | Mỗi lần đổi trạng thái món ghi một dòng `LichSuTrangThaiMon` (cũ, mới, thời điểm, người làm, lý do) |
| Giá không đổi sau khi gọi | `ChiTietOrder.DonGiaBan` chốt lúc gọi; hóa đơn tính từ cột này, không đọc lại `MonAn.DonGia` |
| Thời gian thực | Máy chủ chỉ phát sự kiện Socket.IO **sau khi** ghi CSDL thành công; trình duyệt nhận sự kiện thì tải lại phần trang liên quan. Mất kết nối thì tự tải lại 5 giây một lần; các màn có đồng hồ chờ (bếp, chi tiết bàn, thu ngân, dọn bàn) tải lại thêm 15 giây một lần |
| Dữ liệu gửi lên sai | Kiểm tra lại ở máy chủ (số nguyên dương, giới hạn độ dài, lý do bắt buộc); POST thiếu dữ liệu trả 400/422 kèm thông báo, không gây lỗi 500 |

*Bảng 9.3. Cài đặt các cơ chế kiểm soát*

## 9.5. Kiểm thử

### 9.5.1. Phương pháp
- **Kiểm thử hộp đen theo luật nghiệp vụ:** mỗi luật R1–R11 có ít nhất một case luồng bình thường và các case ngoại lệ (sai quyền, thiếu dữ liệu, hai người cùng thao tác). Riêng đổi/hủy món (R2) có bộ case chi tiết theo từng trạng thái món.
- **Dữ liệu:** chạy `npm run db:reset` trước mỗi nhóm case; kết quả mong đợi (số tiền, trạng thái bàn) tính sẵn theo dữ liệu mẫu.
- **Kiểm tra cả máy chủ:** ngoài bấm trên giao diện, các case ngoại lệ còn gửi thẳng yêu cầu tới máy chủ (bỏ qua nút đã bị ẩn) để chắc chắn luật được chặn ở máy chủ, rồi đối chiếu CSDL bằng câu SQL ghi trong test case.
- **Chạy tự động:** script `tests/chay-test-luat.js` điều khiển Microsoft Edge ẩn qua giao thức DevTools (không cài thêm thư viện), đăng nhập nhiều vai trò cùng lúc, bấm nút, đọc chữ trên trang và kiểm tra CSDL. Script chạy trên một bản chép riêng ở cổng 3002 nên không đụng CSDL đang dùng; toàn bộ mất khoảng một phút.
- **Kiểm tra bằng mắt:** bố cục trên điện thoại, máy tính bảng và cập nhật thời gian thực giữa nhiều máy được thử bằng tay, vì script không đánh giá được.

Test case chi tiết: [`docs/04-kiem-thu/TEST_LUAT_NGHIEP_VU.md`](../04-kiem-thu/TEST_LUAT_NGHIEP_VU.md) và [`TEST_DOI_HUY_MON.md`](../04-kiem-thu/TEST_DOI_HUY_MON.md).

### 9.5.2. Tổng hợp test case

| Luật / chức năng | Số case | Mã | Nội dung chính |
|---|---|---|---|
| R1 Mở bàn | 4 | TC-R01-01 … 04 | Mở thường, ghép bàn, không đủ ghế, hai người cùng mở một bàn |
| R2 Đổi / hủy món | 12 | TC-HUY-01 … 07, TC-SUA-01 … 04 | Hủy theo từng trạng thái (`DaDat`, `DangChuanBi` đồng ý/từ chối, `SanSang`); sửa món chưa làm; bắt buộc lý do; ghi đè; khác khu; bàn chờ thanh toán |
| R3 Món không tính tiền | 3 | TC-R03-01 … 03 | Không cộng món chờ hủy, đã hủy, hết món, trả lại |
| R4 Yêu cầu thanh toán | 3 | TC-R04-01 … 03 | Chặn khi còn món chưa phục vụ, cả ở máy chủ |
| R5 Giải phóng bàn | 2 | TC-R05-01, 02 | Chưa trả đủ thì không đóng lượt; đóng lượt rồi dọn bàn |
| R6 Phân quyền theo khu | 3 | TC-R06-01 … 03 | Phục vụ ngoài khu, quản lý mọi khu, sai vai trò (403) |
| R7 Bàn giao ca | 2 | TC-R07-01, 02 | Giao đủ lượt dở; danh sách đã cũ |
| R8 Hết món | 4 | TC-R08-01 … 04 | Báo hết, hủy hộp xác nhận, món đang làm không bị chuyển, bán lại |
| R9 Giữ giá, khóa hóa đơn | 2 | TC-R09-01, 02 | Đổi giá không ảnh hưởng món đã gọi; hóa đơn đã trả không sửa được |
| R10 Giảm giá | 5 | TC-R10-01 … 05 | Không đủ điều kiện, bù sự cố, khách đoàn, vượt mức / giả mạo yêu cầu, khóa sau khi đã thu |
| R11 Gọi thêm khi chờ thanh toán | 3 | TC-R11-01 … 03 | Mở lại bàn và hủy hóa đơn tạm; chỉ xem thực đơn thì chưa mở lại; đã có khoản thu thì không cho |
| N3 Chuyển bàn | 6 | TC-N3-01 … 06 | Chuyển thường, chuyển một bàn của lượt ghép, không đủ ghế, bàn đích vừa có người, khác khu / thiếu dữ liệu, chỉ khi đang phục vụ |
| N7 Khách bỏ về | 5 | TC-N7-01 … 05 | Đóng lượt (hủy món chưa xong, ghi lý do và thất thoát), bắt buộc lý do, chỉ quản lý, bỏ về lúc chờ thanh toán, đã có khoản thu thì không cho |
| **Tổng** | **54** | | 43 case chạy bằng `tests/chay-test-luat.js`, 11 case N3/N7 chạy bằng script riêng |

*Bảng 9.4. Tổng hợp test case theo luật nghiệp vụ và chức năng*

Một số case tiêu biểu:

| Mã | Mục đích | Kết quả mong đợi |
|---|---|---|
| TC-R01-04 | Hai người cùng mở bàn 8 | Người bấm sau nhận "Bàn vừa được người khác mở, vui lòng chọn lại"; bàn chỉ thuộc một lượt |
| TC-HUY-02a | Hủy món bếp đang làm, bếp đồng ý | Món qua *Chờ hủy* (tạm tính bỏ món ngay), bếp đồng ý thì *Đã hủy*; lịch sử có đủ ba dòng `DaDat → DangChuanBi → ChoHuy → DaHuy` |
| TC-HUY-05 | Phục vụ đang chọn lý do hủy thì bếp bấm bắt đầu làm | Báo "Dữ liệu đã thay đổi, vui lòng tải lại", không tự đổi sang yêu cầu hủy |
| TC-R04-02 | Gửi thẳng yêu cầu thanh toán khi còn món chưa phục vụ | 409 "Còn món chưa phục vụ…" kèm danh sách món; dữ liệu không đổi |
| TC-R06-01 | Phục vụ khu Trong nhà gõ địa chỉ bàn 23 (Vỉa hè) | 403, không đổi dữ liệu |
| TC-R10-04 | Gửi mức giảm 15%, hoặc "Khách đoàn" cho bàn 3 khách | Máy chủ từ chối; hóa đơn không đổi |
| TC-R11-03 | Khách gọi thêm sau khi thu ngân đã thu một phần | "Hóa đơn đã thu tiền nên không gọi thêm được…"; không tạo phiếu order mới |

*Bảng 9.5. Một số test case tiêu biểu*

Hai chức năng làm sau cùng, chuyển bàn (N3) và khách bỏ về (N7), có 11 case ở mục 14–15 của `TEST_LUAT_NGHIEP_VU.md`. Các case này chạy bằng một script riêng làm đúng từng bước của test case, chưa gộp vào `tests/chay-test-luat.js`.

### 9.5.3. Kết quả

| Lượt chạy | Bản | Kết quả |
|---|---|---|
| 10/12/2026 | `main` trước khi thêm bộ case đổi/hủy món | 31/31 đạt |
| 11/12/2026 | Bản cuối (gộp thử tất cả nhánh), chạy 2 lần liên tiếp | **43/43 đạt** cả hai lần |
| 11/12/2026 | Bản cuối, 11 case chuyển bàn và khách bỏ về (TC-N3, TC-N7) | 11/11 đạt |
| 11/12/2026 | Cài từ đầu theo README trên thư mục mới | Thành công |

*Bảng 9.6. Kết quả kiểm thử*

[Hình 9.1. Kết quả chạy `node tests/chay-test-luat.js`]

### 9.5.4. Lỗi phát hiện và đã sửa

| Lỗi | Phát hiện nhờ | Cách sửa |
|---|---|---|
| Gửi yêu cầu gọi món, hủy món không kèm dữ liệu làm máy chủ báo lỗi 500 (Express 5 để `req.body` rỗng là `undefined`) | Gửi thẳng yêu cầu thiếu dữ liệu | Đọc bằng `req.body?.…`, thiếu dữ liệu thì trả 400/422 có thông báo. Cùng lỗi này lặp lại ở route chuyển bàn mới viết và được sửa ngày 11/12 |
| Rà soát lại ngày 11/12: thêm 9 route vẫn lỗi 500 khi POST không có body hoặc một trường gửi hai lần (đăng nhập; bếp/quầy đổi trạng thái, hết món, bán lại; dọn bàn; mở bàn; thu ngân giảm giá, thu tiền) | Gửi POST rỗng tới mọi route có đọc dữ liệu gửi lên | Đọc bằng `req.body?.…`; trường dạng chữ kiểm tra `typeof … === 'string'`. Sau khi sửa, cả 14 route thử đều trả 303/400/404 có thông báo |
| Phục vụ mở hộp hủy khi món *Đã đặt*, chọn lý do sau khi bếp đã bắt đầu làm: hệ thống tự đổi thành *yêu cầu hủy* mà người dùng không biết | TC-HUY-05 | Gửi kèm trạng thái món lúc mở hộp; khác trạng thái hiện tại thì báo "Dữ liệu đã thay đổi, vui lòng tải lại" |
| Script kiểm thử thỉnh thoảng treo (lỗi của công cụ, không phải của hệ thống): lệnh bấm link chờ trình duyệt trả lời trong lúc trang đang chuyển | Chạy lặp lại nhiều lần | Bấm sau khi lệnh đã trả kết quả; mỗi lệnh gửi trình duyệt có giới hạn 15 giây; lỗi hết giờ được báo rõ ở đúng case |

*Bảng 9.7. Lỗi phát hiện qua kiểm thử*

Ngoài kiểm thử theo luật, ngày 11/12 các thành viên rà soát giao diện và gửi 7 nhận xét. Nhóm sửa 5 nhận xét: huy hiệu bàn gộp ghi "Gộp 3+4" thay cho mã lượt nội bộ; quản lý thấy "Ca hiện tại" thay vì "Ca của bạn"; đổi tên cách đóng phiếu sự cố "Đã giải thích khách" thành "Đã xử lý tại chỗ (không bù trừ)"; hóa đơn in có phần đầu theo mẫu hóa đơn giấy; báo cáo chọn thẳng được tháng, quý, năm. Nhận xét về loại sự cố "Khác" thì chức năng đã có sẵn. Nhận xét còn lại, quản lý làm được việc của phục vụ, được giữ nguyên vì là quyết định nghiệp vụ đã chốt.

### 9.5.5. Hạn chế của kiểm thử
- Script chỉ đọc chữ và CSDL, **không đánh giá bố cục**: hiển thị trên các cỡ màn hình được xem bằng tay, chưa có quy trình ghi lại.
- Cập nhật thời gian thực giữa **nhiều thiết bị thật** chỉ thử bằng tay; script chạy trên một máy.
- **Chưa kiểm thử tải** (nhiều người dùng cùng lúc ở giờ cao điểm) và chưa thử có hệ thống trên nhiều trình duyệt; script chỉ dùng Microsoft Edge.
- Dữ liệu kiểm thử là dữ liệu mẫu cố định; chưa thử với lượng dữ liệu lớn (nhiều tháng hóa đơn) cho trang báo cáo.

## 9.6. Danh sách hình cần chụp

| Hình | Nội dung | Cách chụp |
|---|---|---|
| 9.1 | Kết quả chạy script kiểm thử | Chạy `node tests/chay-test-luat.js` trên bản cuối, chụp cửa sổ terminal có dòng "43/43 đạt" |
