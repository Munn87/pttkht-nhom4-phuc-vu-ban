# HƯỚNG DẪN GIAO DIỆN – Bia hơi Nhóm 4

Người thiết kế giao diện: **TV1**. Mọi view EJS phải làm theo file này. Cần thứ gì chưa có ở đây thì đề xuất với TV1, không tự thêm vào file chung (xem `CLAUDE.md`, mục Phân công giao diện).

## 1. Nguyên tắc

1. **Điện thoại trước.** Phục vụ dùng điện thoại một tay; bếp, quầy dùng máy tính bảng; thu ngân, quản lý dùng máy tính. Thiết kế màn hẹp trước rồi mới nới ra.
2. **Bấm ít.** Gọi 1 món tối đa khoảng 3 thao tác. Việc hay làm nhất phải nằm ngay trên màn hình, không giấu trong menu.
3. **Không dựa vào màu.** Trạng thái luôn có **chữ** đi kèm màu (người mù màu, màn hình chói vẫn đọc được).
4. **Tiếng Việt có dấu**, câu ngắn, gọi đúng tên nghiệp vụ: "Gửi bếp", "Yêu cầu thanh toán", không viết "Submit", "OK".
5. **Dùng Bootstrap 5 trước**, chỉ viết CSS riêng khi Bootstrap không làm được.

## 2. Khung trang

Mọi trang có dạng:

```ejs
<%- include('../partials/dau-trang') %>
<link rel="stylesheet" href="/css/<module>.css">   <%# chỉ khi module có CSS riêng %>

<h1 class="h3 mb-3">Tên trang</h1>
...
<%- include('../partials/cuoi-trang') %>
```

- `dau-trang` đã có thanh trên cùng, menu theo vai trò, tên người dùng, nút đăng xuất và **thông báo một lần** (`req.session.thongBao`). Không tự làm lại các phần này.
- Route phải truyền `tieuDe` khi `res.render(...)`.
- Thêm mục menu cho vai trò: báo TV1 sửa `MENU` trong `src/middleware/giao-dien.js`.
- Tiêu đề trang dùng `h1.h3`; tiêu đề nhóm trong trang dùng `h2.h5`.
- Tiêu đề có nút hành động chính (vd. "Thêm món"): đặt chung một hàng
  `<div class="d-flex justify-content-between align-items-center gap-2 mb-3">`.

### Font và khung điện thoại

- **Font:** Be Vietnam Pro, file nằm trong `src/public/fonts/`, khai báo ở `css/fonts.css` (chạy được khi không có Internet). Đã gán sẵn cho `body`, không khai báo lại.
- **Khung điện thoại** (vai trò Phục vụ, Dọn bàn): dưới màn hình lớn (< 992px) thanh menu được thay bằng thanh trên gọn (tiêu đề, dòng phụ, Đăng xuất) và thanh dưới **Bàn · Thông báo · Bàn giao ca**; từ màn lớn vẫn là thanh menu ngang với đủ 3 mục (kèm số đỏ ở mục Thông báo). Tự bật theo vai trò, view không cần làm gì thêm. Route có thể truyền thêm vào `res.render`:
  - `quayLai: '/phuc-vu'` → hiện nút ← ở thanh trên (dùng ở màn con: bàn, thực đơn, xác nhận);
  - `phuDe: 'Ca tối · Khu A'` → dòng nhỏ dưới tiêu đề (mặc định: tên người dùng · vai trò);
  - `soChuaDoc: 2` → số đỏ trên mục Thông báo (cả thanh dưới điện thoại lẫn thanh menu máy tính). `js/chuong-thong-bao.js` nạp cho **cả 6 vai trò** (không bật âm thanh): cập nhật số đỏ + thông báo nổi thời gian thực cho Phục vụ (`item:status`, `item:unavailable`) và Quản lý (`issue:new`, `bill:requested`), đồng thời hiện thông báo nổi cho Bếp/Quầy (`order:new`, yêu cầu hủy), Thu ngân (`bill:requested`) và Dọn bàn (`table:status` có bàn chờ dọn mới); view không cần làm gì thêm.
- **Quản lý trên máy tính** (từ 992px): menu dọc bên trái (gồm cả mục **Thu ngân** và số đỏ **Sự cố**) thay cho menu ngang, tự bật theo vai trò; nội dung nằm trong `<main class="noi-dung-quan-ly">`, view không cần làm gì thêm. Thêm mục menu: báo TV1 sửa `MENU.QuanLy` trong `middleware/giao-dien.js`.
- Thanh dưới cố định nên không đặt nút quan trọng sát đáy trang; `body` đã chừa chỗ.

## 3. Màu

Khai báo trong `src/public/css/style.css`. Trong CSS module **chỉ dùng biến**, không viết mã màu mới cho những thứ đã có biến.

| Biến | Mã | Dùng cho |
| --- | --- | --- |
| `--mau-chai` | `#14452f` | Thanh trên cùng, nhãn đậm |
| `--mau-chinh` | `#1b6b45` | Nút chính, liên kết, viền khi chọn (đã gán vào `btn-primary`) |
| `--mau-chinh-dam` | `#135234` | Nút khi rê chuột |
| `--mau-bia` | `#f2b134` | Điểm nhấn: mục đang mở, viền focus |
| `--mau-nen` | `#f4f6f3` | Nền trang |
| `--mau-vien` | `#dde3dc` | Viền thẻ, ô |

**Màu phụ** (giá trị lấy đúng từ các màu các module đã dùng; gặp mã màu nào có trong bảng thì thay bằng biến):

| Biến | Mã | Dùng cho |
| --- | --- | --- |
| `--mau-chu` | `#1d2721` | Chữ chính (`body`), nền thông báo nổi |
| `--mau-chu-vua` | `#3c4a41` | Chữ phụ đậm |
| `--mau-chu-phu` | `#55635a` | Chữ phụ, chú thích, số phút |
| `--mau-chu-mo` | `#8a948d` | Chữ mờ, món gạch ngang |
| `--mau-ke` | `#eef1ed` | Đường kẻ giữa các dòng, nền xám nhạt |
| `--mau-nen-nhat` | `#f9faf8` | Nền dòng tổng, đầu nhóm |
| `--mau-vien-dam` | `#c9d2c8` | Viền nút −/+, chip |
| `--mau-chinh-nhat` | `#e7f3ec` | Nền ô đang chọn |
| `--mau-vang-nhat` / `--mau-vang` / `--mau-vang-dam` | `#fdf3dc` / `#e0a020` / `#6b4a00` | Nền / viền / chữ Có khách, Đang làm; thông báo cảnh báo |
| `--mau-xanh-duong-nhat` / `--mau-xanh-duong-dam` | `#e3edfb` / `#1f4f9a` | Nền / chữ Chờ thanh toán |
| `--mau-cam-dam` | `#8a3a0c` | Chữ Chờ hủy |
| `--mau-do` / `--mau-do-nhat` | `#a12a1f` / `#fdecea` | Chữ, nền lỗi; thông báo lỗi |

`#fff`, bóng đổ (`#0004`) và màu chỉ một module dùng thì được viết thẳng; màu mới mà nhiều module cần thì đề xuất TV1 thêm biến.

Màu ngữ nghĩa dùng class Bootstrap: `danger` cho hủy, xóa, lỗi; `warning` cho cảnh báo, chờ; `success` cho thành công; `secondary` cho trạng thái đã xong, không còn tác dụng.

## 4. Hiện trạng thái

Màu theo bản thiết kế UI/UX (canvas). Luôn lấy chữ từ hàm dùng chung, **không tự gõ lại chữ**: `tenTrangThaiBan(...)`, `tenTrangThaiMon(...)`, `tenTrangThaiLuot(...)`, `tenVaiTro(...)`; tiền dùng `dinhDangTien(...)` → `150.000đ`.

**Bàn** – class có sẵn `ban-<TrangThai>` (nền + viền + chữ), trong `style.css`:

| Trạng thái | Class | Nền / viền | Ghi chú |
| --- | --- | --- | --- |
| Trống | `ban-Trong` | trắng / xám nhạt | |
| Có khách | `ban-CoKhach` | vàng nhạt / vàng | |
| Chờ thanh toán | `ban-ChoThanhToan` | xanh dương nhạt / xanh dương | |
| Chờ dọn | `ban-ChoDon` | xám / xám | viền **đứt** (`.o-ban`, `.chu-thich-mau`) |

**Món** – huy hiệu `huy-hieu-mon mon-<TrangThai>`, thống nhất cho phục vụ, bếp, quầy, thu ngân:

```ejs
<span class="huy-hieu-mon mon-<%= m.TrangThai %>"><%= tenTrangThaiMon(m.TrangThai) %></span>
```

| Mã trạng thái | Chữ hiển thị | Màu |
| --- | --- | --- |
| `DaDat` | Đã đặt | xanh xám nhạt |
| `DangChuanBi` | **Đang làm** | vàng nhạt |
| `SanSang` | Sẵn sàng | **xanh chai đậm, chữ trắng** (nổi nhất: phục vụ cần mang ra) |
| `DaPhucVu` | Đã phục vụ | xám nhạt |
| `ChoHuy` | Chờ hủy | cam nhạt |
| `DaHuy` | Đã hủy | xám |
| `KhongPhucVu` | **Hết món** | xám |
| `TraLai` | Trả lại | xám |

**Lượt phục vụ** – chữ lấy từ `tenTrangThaiLuot(...)`; chưa có class màu chung, module tự tô trong CSS riêng bằng biến `--mau-*`:

| Mã trạng thái | Chữ hiển thị |
| --- | --- |
| `DangPhucVu` | Đang phục vụ |
| `ChoThanhToan` | Chờ thanh toán |
| `DaThanhToan` | Đã thanh toán |
| `DaDong` | Đã đóng |
| `BoVe` | Khách bỏ về |

Món không tính tiền (`DaHuy`, `KhongPhucVu`, `TraLai`, `ChoHuy`): thêm class `mon-khong-tinh-tien` vào tên và số tiền (gạch ngang) và ghi rõ "không tính tiền" ở dòng tổng.

## 5. Nút và form

- Nút đã cao tối thiểu 44px (48px trên điện thoại) nhờ `style.css`; **không** dùng `btn-sm` cho thao tác chính.
- Mỗi màn hình **một** nút chính `btn-primary`; nút phụ dùng `btn-outline-primary`; thao tác nguy hiểm dùng `btn-outline-danger`.
- Thao tác không quay lại được (hủy món, hết món, xác nhận thanh toán, bàn giao ca) phải hỏi lại trước: thêm `data-xac-nhan="Câu hỏi?"` vào `<form>` và đoạn script như `views/quan-ly/mon.ejs`. Câu hỏi nói rõ hậu quả.
- Hủy món, giảm giá, trả lại: bắt buộc có ô **lý do** (`required`).
- Ô nhập luôn có `<label>`; số lượng, tiền dùng `inputmode="numeric"` để điện thoại bật bàn phím số.
- Nút trên điện thoại hay bấm (Gửi bếp, Yêu cầu thanh toán) đặt ở cuối màn hình, rộng hết hàng (`w-100`).

## 6. Bố cục theo thiết bị

| Vai trò | Thiết bị | Gợi ý |
| --- | --- | --- |
| Phục vụ | Điện thoại | 1 cột; lưới bàn 4 cột, 6 cột từ màn lớn (`.luoi-ban`); danh sách món dạng `list-group` |
| Bếp, Quầy | Máy tính bảng ngang | Thẻ phiếu theo cột, chữ to đọc từ xa, nút đổi trạng thái to ngay trên thẻ |
| Thu ngân | Máy tính | 2 cột: danh sách bàn chờ thanh toán bên trái, hóa đơn bên phải (`row` + `col-lg-*`) |
| Dọn bàn | Điện thoại | Danh sách bàn chờ dọn, mỗi bàn một nút "Đã dọn" |
| Quản lý | Máy tính / điện thoại | Bảng (`table-responsive`), danh sách chức năng `.muc-chuc-nang` |

Kiểm tra mọi trang ở bề rộng **375px** (DevTools, chế độ điện thoại): không có thanh cuộn ngang, trừ bảng nằm trong `table-responsive`.

## 7. Thành phần dùng chung đã có

**Dùng được ở mọi trang**: nằm trong `css/style.css`, `dau-trang` đã nạp sẵn.

| Class | Dùng cho | Ghi chú |
| --- | --- | --- |
| `ban-<TrangThai>` | Màu nền, viền, chữ theo trạng thái bàn | Xem mục 4 |
| `huy-hieu-mon mon-<TrangThai>` | Huy hiệu trạng thái món | Xem mục 4 |
| `mon-khong-tinh-tien` | Gạch ngang tên, số tiền của món không tính tiền | |
| `h1.h3` | Tiêu đề trang (chữ đậm) | |
| `khung-dang-nhap`, `tieu-de-dang-nhap` | Trang đăng nhập | |
| `dt-tren`, `dt-duoi`, `dt-muc` | Khung điện thoại: thanh trên, thanh dưới | **Tự sinh** từ `dau-trang`/`cuoi-trang`, view không dùng trực tiếp |
| `khung-quan-ly`, `menu-doc`, `noi-dung-quan-ly` | Menu dọc của quản lý | **Tự sinh**, như trên |
| `toast-chung` | Thông báo nổi sau thao tác gửi bằng fetch | **Tự sinh** ở `cuoi-trang`; gọi `hienThongBao(loai, noiDung)` (xem mục 8) |
| `muc-chuc-nang` | Dòng chức năng có mũi tên | Cũ, không còn trang nào dùng; làm mới thì dùng `the-chuc-nang` |

**Theo từng module**: chỉ có khi view nạp file CSS đó bằng `<link rel="stylesheet" href="/css/<tên>.css">` ngay sau `dau-trang`. Muốn dùng ở module khác thì **đề xuất với TV1 chuyển vào `style.css`**, không tự sao chép.

| File | Class | Dùng cho |
| --- | --- | --- |
| `so-do-ban.css` | `hai-tab` (+ `nav-pills`) | Hai tab lớn kiểu nút chuyển, vd. Cần ưu tiên / Sơ đồ bàn |
| | `so-do-khu` (+ `nav-pills`) | Hàng nút chọn khu |
| | `luoi-ban`, `o-ban`, `o-ban-so`, `o-ban-trang-thai`, `o-ban-phu`, `o-ban-gop` | Lưới bàn 4 cột (điện thoại) / 6 cột (máy tính) và ô bàn; thêm `khac-khu` cho bàn không được thao tác |
| | `chu-thich`, `chu-thich-mau` | Chú thích màu trạng thái bàn |
| | `canh-bao-khu` | Dòng cảnh báo vàng nhạt trên một khu |
| | `ds-uu-tien`, `the-uu-tien muc-1..3`, `the-uu-tien-ban`, `-noi-dung`, `-ly-do`, `-chi-tiet`, `-phu`, `-mui-ten` | Thẻ ưu tiên: ô "BÀN + số" tô theo mức, lý do, chi tiết, mũi tên. Chi tiết mỗi việc một dòng: `viec-mang-ra` (xanh, đậm), `viec-su-co` (đỏ), `viec-cho-lau` (vàng đậm) |
| | `ghi-chu-ban-giao`, `trang-thai-rong` | Hộp ghi chú; câu trạng thái rỗng căn giữa |
| `ban-giao-ca.css` | `ds-viec-do`, `viec-do`, `viec-do-dong`, `-phu`, `-nhan`, `-mon`, `-hoa-don`, `-trang-thai` | Danh sách việc còn dở |
| | `ds-nguoi-nhan` + `<input type="radio" class="btn-check">` + `the-nguoi-nhan` | Chọn một trong nhiều bằng thẻ bấm to (thay cho ô chọn sổ xuống) |
| | `khong-con-viec`, `tieu-de-muc` | Hộp "không còn việc"; tiêu đề nhóm cỡ 1rem đậm |
| `quan-ly.css` | `luoi-chuc-nang`, `the-chuc-nang` | Lưới thẻ chức năng bấm được |
| | `huy-hieu-dac-biet`, `huy-hieu-dang-ban`, `dong-mon het-mon` | Huy hiệu món đặc biệt, đang bán; dòng món hết |
| | `the-form` | Form trong thẻ trắng, hai cột từ màn vừa |
| `phan-cong.css` | `pc-*`: `pc-ngay`, `pc-bang`, `pc-vien`, `pc-them`, `pc-hop` | Phân công ca: thẻ ngày, bảng theo ngày và cả tuần, viên tên theo màu ca, hộp đổi ca |

Ví dụ nút chọn một trong nhiều bằng thẻ:

```ejs
<input type="radio" class="btn-check" name="maNVNhan" id="nhan-<%= n.MaNV %>" value="<%= n.MaNV %>" required>
<label class="the-nguoi-nhan" for="nhan-<%= n.MaNV %>"><%= n.HoTen %></label>
```

Phần việc bếp, quầy, thu ngân, dọn bàn: nếu cần kiểu thẻ mới (thẻ phiếu món, thẻ hóa đơn…), tự đặt trong `css/<module>.css` của mình, dùng biến `--mau-*` và màu trạng thái ở mục 4; cái nào thấy dùng chung được thì báo TV1.

## 8. Trạng thái rỗng, lỗi, cập nhật thời gian thực

- Danh sách rỗng: một câu `p.text-secondary` nói rõ tình huống ("Chưa có món nào chờ làm."), không để trang trắng.
- Báo kết quả sau khi gửi form: đặt `req.session.thongBao = { loai, noiDung }` rồi `redirect`; không tự làm alert riêng.
- Thao tác gửi bằng `fetch` (không chuyển trang): server trả JSON `{ loai, thongBao }`, trình duyệt gọi `hienThongBao(kq.loai, kq.thongBao)` (nạp sẵn từ `js/thong-bao.js`, tự ẩn sau 3,5 giây, nằm trên thanh dưới ở điện thoại). Không tự làm khung thông báo riêng trong module.
- Lỗi "Dữ liệu đã thay đổi, vui lòng tải lại" dùng `loai: 'warning'`.
- Trang cần cập nhật ngay: dùng `theoDoi([...sựKiện], hamTaiLai)` trong `public/js/realtime.js` (tự tải lại mỗi 5 giây khi mất kết nối). Phần được tải lại nên là một partial `_ten.ejs` riêng, giống `views/nhan-ca/_so-do-ban.ejs`.

## 9. Kiểm tra trước khi tạo PR

- [ ] Trang có `tieuDe`, include `dau-trang`/`cuoi-trang`
- [ ] Trạng thái dùng đúng class ở mục 4 và có chữ
- [ ] Tiền hiện bằng `dinhDangTien`
- [ ] Không có mã màu mới trong CSS module, không sửa file chung
- [ ] Bấm thử ở bề rộng 375px: nút bấm được bằng ngón tay, không cuộn ngang
- [ ] Thao tác không quay lại được có hỏi xác nhận; hủy/giảm giá có lý do
