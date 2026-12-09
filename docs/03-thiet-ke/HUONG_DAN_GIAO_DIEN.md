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
- **Khung điện thoại** (vai trò Phục vụ, Dọn bàn): dưới màn hình lớn (< 992px) thanh menu được thay bằng thanh trên gọn (tiêu đề, dòng phụ, Đăng xuất) và thanh dưới **Bàn · Thông báo · Bàn giao ca**; từ màn lớn vẫn là thanh menu thường. Tự bật theo vai trò, view không cần làm gì thêm. Route có thể truyền thêm vào `res.render`:
  - `quayLai: '/phuc-vu'` → hiện nút ← ở thanh trên (dùng ở màn con: bàn, thực đơn, xác nhận);
  - `phuDe: 'Ca tối · Khu A'` → dòng nhỏ dưới tiêu đề (mặc định: tên người dùng · vai trò);
  - `soChuaDoc: 2` → số đỏ trên mục Thông báo.
- Mục **Thông báo** đang hiện mờ "Sắp có" vì chưa có route `/phuc-vu/thong-bao`. Module phục vụ (TV2) làm xong route thì xóa `sapCo: true` ở `THANH_DUOI` trong `middleware/giao-dien.js` (báo TV1 sửa).
- **Quản lý trên máy tính** (từ 992px): menu dọc bên trái thay cho menu ngang, tự bật theo vai trò; nội dung nằm trong `<main class="noi-dung-quan-ly">`, view không cần làm gì thêm. Thêm mục menu: báo TV1 sửa `MENU.QuanLy` trong `middleware/giao-dien.js`.
- Thanh dưới cố định nên không đặt nút quan trọng sát đáy trang; `body` đã chừa chỗ.

## 3. Màu
Khai báo trong `src/public/css/style.css`. Trong CSS module **chỉ dùng biến**, không viết mã màu mới cho những thứ đã có biến.

| Biến | Mã | Dùng cho |
|---|---|---|
| `--mau-chai` | `#14452f` | Thanh trên cùng, nhãn đậm |
| `--mau-chinh` | `#1b6b45` | Nút chính, liên kết, viền khi chọn (đã gán vào `btn-primary`) |
| `--mau-chinh-dam` | `#135234` | Nút khi rê chuột |
| `--mau-bia` | `#f2b134` | Điểm nhấn: mục đang mở, viền focus |
| `--mau-nen` | `#f4f6f3` | Nền trang |
| `--mau-vien` | `#dde3dc` | Viền thẻ, ô |

Màu ngữ nghĩa dùng class Bootstrap: `danger` cho hủy, xóa, lỗi; `warning` cho cảnh báo, chờ; `success` cho thành công; `secondary` cho trạng thái đã xong, không còn tác dụng.

## 4. Hiện trạng thái
Màu theo bản thiết kế UI/UX (canvas). Luôn lấy chữ từ hàm dùng chung, **không tự gõ lại chữ**: `tenTrangThaiBan(...)`, `tenTrangThaiMon(...)`, `tenVaiTro(...)`; tiền dùng `dinhDangTien(...)` → `150.000đ`.

**Bàn** – class có sẵn `ban-<TrangThai>` (nền + viền + chữ), trong `style.css`:

| Trạng thái | Class | Nền / viền | Ghi chú |
|---|---|---|---|
| Trống | `ban-Trong` | trắng / xám nhạt | |
| Có khách | `ban-CoKhach` | vàng nhạt / vàng | |
| Chờ thanh toán | `ban-ChoThanhToan` | xanh dương nhạt / xanh dương | |
| Chờ dọn | `ban-ChoDon` | xám / xám | viền **đứt** (`.o-ban`, `.chu-thich-mau`) |

**Món** – huy hiệu `huy-hieu-mon mon-<TrangThai>`, thống nhất cho phục vụ, bếp, quầy, thu ngân:

```ejs
<span class="huy-hieu-mon mon-<%= m.TrangThai %>"><%= tenTrangThaiMon(m.TrangThai) %></span>
```

| Mã trạng thái | Chữ hiển thị | Màu |
|---|---|---|
| `DaDat` | Đã đặt | xanh xám nhạt |
| `DangChuanBi` | **Đang làm** | vàng nhạt |
| `SanSang` | Sẵn sàng | **xanh chai đậm, chữ trắng** (nổi nhất: phục vụ cần mang ra) |
| `DaPhucVu` | Đã phục vụ | xám nhạt |
| `ChoHuy` | Chờ hủy | cam nhạt |
| `DaHuy` | Đã hủy | xám |
| `KhongPhucVu` | **Hết món** | xám |
| `TraLai` | Trả lại | xám |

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
|---|---|---|
| Phục vụ | Điện thoại | 1 cột; lưới bàn 3 cột (`.luoi-ban`); danh sách món dạng `list-group` |
| Bếp, Quầy | Máy tính bảng ngang | Thẻ phiếu theo cột, chữ to đọc từ xa, nút đổi trạng thái to ngay trên thẻ |
| Thu ngân | Máy tính | 2 cột: danh sách bàn chờ thanh toán bên trái, hóa đơn bên phải (`row` + `col-lg-*`) |
| Dọn bàn | Điện thoại | Danh sách bàn chờ dọn, mỗi bàn một nút "Đã dọn" |
| Quản lý | Máy tính / điện thoại | Bảng (`table-responsive`), danh sách chức năng `.muc-chuc-nang` |

Kiểm tra mọi trang ở bề rộng **375px** (DevTools, chế độ điện thoại): không có thanh cuộn ngang, trừ bảng nằm trong `table-responsive`.

## 7. Thành phần dùng chung đã có
| Class | File | Dùng cho |
|---|---|---|
| `.luoi-ban`, `.o-ban`, `.chu-thich` | `css/so-do-ban.css` | Sơ đồ bàn (lưới, ô bàn, chú thích màu) |
| `.ds-uu-tien`, `.the-uu-tien.muc-1..3` | `css/so-do-ban.css` | Thẻ có vạch màu bên trái theo mức |
| `.muc-chuc-nang` | `css/style.css` | Danh sách chức năng trang quản lý |
| `.khung-dang-nhap` | `css/style.css` | Trang đăng nhập |
| `#lich`, `.lich-*` | `css/lich.css` | Lịch phân công tuần |

## 8. Trạng thái rỗng, lỗi, cập nhật thời gian thực
- Danh sách rỗng: một câu `p.text-secondary` nói rõ tình huống ("Chưa có món nào chờ làm."), không để trang trắng.
- Báo kết quả sau khi gửi form: đặt `req.session.thongBao = { loai, noiDung }` rồi `redirect`; không tự làm alert riêng.
- Lỗi "Dữ liệu đã thay đổi, vui lòng tải lại" dùng `loai: 'warning'`.
- Trang cần cập nhật ngay: dùng `theoDoi([...sựKiện], hamTaiLai)` trong `public/js/realtime.js` (tự tải lại mỗi 5 giây khi mất kết nối). Phần được tải lại nên là một partial `_ten.ejs` riêng, giống `views/nhan-ca/_so-do-ban.ejs`.

## 9. Kiểm tra trước khi tạo PR
- [ ] Trang có `tieuDe`, include `dau-trang`/`cuoi-trang`
- [ ] Trạng thái dùng đúng class ở mục 4 và có chữ
- [ ] Tiền hiện bằng `dinhDangTien`
- [ ] Không có mã màu mới trong CSS module, không sửa file chung
- [ ] Bấm thử ở bề rộng 375px: nút bấm được bằng ngón tay, không cuộn ngang
- [ ] Thao tác không quay lại được có hỏi xác nhận; hủy/giảm giá có lý do
