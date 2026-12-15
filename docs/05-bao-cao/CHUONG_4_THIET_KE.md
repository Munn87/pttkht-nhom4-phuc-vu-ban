# CHƯƠNG 4. THIẾT KẾ HỆ THỐNG

> Bản nháp chương 4 theo bố cục **6 chương + Phụ lục** (chuyển từ bản nháp Chương 8 cũ và bổ sung phần thiết kế triển khai, chuyển đổi ER → Mô hình quan hệ 17 bảng). Các chỗ `[Hình 4.3]`…`[Hình 4.22]` là ảnh chụp màn hình cần chèn (xem danh sách ở mục 4.6).

Chương 3 đã trình bày các mô hình phân tích ở mức logic (trạng thái, ER khái niệm, kiến trúc 4 tầng, biểu đồ tuần tự và biểu đồ lớp BCE). Chương này chuyển các đặc tả logic đó thành **đặc tả vật lý** (*Lesson 6a, 6b*), trả lời câu hỏi *"làm như thế nào?"* qua năm nội dung chính: **thiết kế triển khai vật lý**, **thiết kế cơ sở dữ liệu (quan hệ & vật lý)**, **thiết kế giao thức**, **thiết kế giao diện** và **thiết kế các cơ chế kiểm soát**. Mỗi quyết định thiết kế đều là sự thỏa hiệp giữa tính hợp lý thuần về lý thuyết và điều kiện thực tế của đề tài: một máy chủ gọn nhẹ, nhân viên dùng điện thoại và máy tính bảng qua Wi-Fi, thời gian thực hiện hai tuần.

## 4.1. Thiết kế tổng thể và triển khai vật lý

Trên nền kiến trúc phân tầng 4 tầng đã phân tích ở mục 3.3, hệ thống được thiết kế triển khai gọn nhẹ theo hai chế độ vận hành song song (*UML Deployment Diagram*):

- **Chế độ vận hành tại quán (Local LAN `:3000`):** Một laptop/máy chủ nội bộ chạy môi trường Node.js 26 LTS (`npm start`) kết nối trực tiếp tệp CSDL SQLite `database/app.db`. Điện thoại nhân viên (Phục vụ, Dọn bàn), máy tính bảng (Bếp, Quầy bia) và máy tính (Thu ngân, Quản lý) truy cập qua trình duyệt trong cùng mạng Wi-Fi LAN bằng giao thức `HTTP + WebSocket (:3000)`, không cần cài thêm ứng dụng.
- **Chế độ Cloud Demo công khai (Render.com `HTTPS/WSS :443`):** Đóng gói cấu hình `render.yaml` chạy trên Linux Container (Singapore) với `trust proxy = 1`, `cookie.secure = 'auto'` và tự khởi tạo `database/app.db` từ `schema.sql` + `seed.sql` khi khởi động container để thuận tiện truy cập thử nghiệm từ xa.

![Hình 4.1. Sơ đồ triển khai vật lý hệ thống (Local LAN và Cloud Demo)](hinh-anh/so-do/KIEN_TRUC__TrienKhai.png)

### Hình 4.1. Sơ đồ triển khai hệ thống (*UML Deployment Diagram*)

## 4.2. Thiết kế cơ sở dữ liệu

### 4.2.1. Chuyển đổi từ mô hình ER khái niệm sang mô hình quan hệ (17 bảng)

Từ mô hình ER mức khái niệm ở mục 3.2 (15 thực thể khái niệm + 2 liên kết nhiều–nhiều), áp dụng các quy tắc chuyển đổi (*Lesson 6b*) để thu được **17 lược đồ quan hệ**:

1. **14 thực thể mạnh** chuyển trực tiếp thành 14 bảng với khóa chính tương ứng (`KhuVuc`, `Ban`, `NhanVien`, `TaiKhoan`, `CaLamViec`, `BanGiaoCa`, `DanhMuc`, `MonAn`, `LuotPhucVu`, `PhieuOrder`, `LichSuTrangThaiMon`, `YeuCauSuCo`, `HoaDon`, `ThanhToan`).
2. **1 thực thể yếu (`ChiTietOrder`)** nhận khóa định danh `MaOrder` từ thực thể chủ `PhieuOrder` ghép với khóa bộ phận `STT` tạo thành khóa chính ghép `(MaOrder, STT)`.
3. **2 liên kết nhiều–nhiều / 3 ngôi có thuộc tính** chuyển thành 2 bảng kết hợp: `PhanCong(MaNV, MaCa, NgayLam, MaKV?)` và `LuotPhucVu_Ban(MaLuot, MaBan, TuLuc, DenLuc?)`.
4. **Các liên kết `1–n`** (như `KhuVuc–Ban`, `DanhMuc–MonAn`, `LuotPhucVu–PhieuOrder`, `HoaDon–ThanhToan`…) chuyển bằng cách đưa khóa chính bên `1` sang làm khóa ngoại ở bảng bên `n`. Riêng quan hệ `1–0..1` giữa `NhanVien` và `TaiKhoan` đặt khóa ngoại `MaNV` có ràng buộc `UNIQUE` tại bảng `TaiKhoan`.

![Hình 4.2. Sơ đồ ERD mức logic / vật lý gồm 17 bảng (ký hiệu Crow's Foot)](hinh-anh/so-do/ERD.png)

### Hình 4.2. Sơ đồ thực thể – liên kết mức logic / vật lý (Crow's Foot – 17 bảng)

Danh sách **17 lược đồ quan hệ** (ký hiệu: **in đậm** = khóa chính; *in nghiêng* = khóa ngoại; `?` = cho phép NULL):

- **KhuVuc** (**MaKV**, TenKV, MoTa?)
- **Ban** (**MaBan**, SoBan, SoGhe, TrangThai, *MaKV*)
- **NhanVien** (**MaNV**, HoTen, SDT?, VaiTro, NgayVaoLam?, TrangThai)
- **TaiKhoan** (**TenDangNhap**, MatKhauHash, *MaNV*)
- **CaLamViec** (**MaCa**, TenCa, GioBatDau, GioKetThuc)
- **PhanCong** (***MaNV***, ***MaCa***, **NgayLam**, *MaKV*?)
- **BanGiaoCa** (**MaBG**, *MaNVGiao*, *MaNVNhan*, *MaCa*, NgayLam, ThoiGian, GhiChu?)
- **DanhMuc** (**MaDM**, TenDM, ThuTu, NoiCheBien)
- **MonAn** (**MaMon**, TenMon, *MaDM*, DonGia, DonViTinh, ConPhucVu, LaMonDacBiet, ThoiGianCheBien?)
- **LuotPhucVu** (**MaLuot**, *MaNV*, SoKhach, GioVao, GioRa?, TrangThai)
- **LuotPhucVu_Ban** (***MaLuot***, ***MaBan***, TuLuc, DenLuc?)
- **PhieuOrder** (**MaOrder**, *MaLuot*, *MaNV*, ThoiGian)
- **ChiTietOrder** (***MaOrder***, **STT**, *MaMon*, SoLuong, DonGiaBan, GhiChu?, NoiCheBien, TrangThai, LyDo?)
- **LichSuTrangThaiMon** (**MaLS**, *MaOrder*, *STT*, TrangThaiCu?, TrangThaiMoi, ThoiDiem, *MaNV*, LyDo?)
- **YeuCauSuCo** (**MaYC**, *MaLuot*, *MaOrder*?, *STT*?, Loai, NoiDung, TrangThai, *MaNVTao*, *MaNVXuLy*?, TGTao, TGXuLy?, CachXuLy?)
- **HoaDon** (**MaHD**, *MaLuot*, *MaNVThuNgan*, ThoiGianLap, TamTinh, GiamGia, LyDoGiam?, *MaNVDuyetGiam*?, PhuThu, TongTien, TrangThai)
- **ThanhToan** (**MaTT**, *MaHD*, PhuongThuc, SoTien, TienKhachDua?, TienThua?, ThoiGian, *MaNV*)

*(Từ điển dữ liệu chi tiết từng bảng và cột xem đầy đủ tại **Phụ lục C**.)*

### 4.2.2. Đánh giá chuẩn hóa (1NF–3NF) và thiết kế phi chuẩn có chủ đích

Toàn bộ 17 lược đồ quan hệ đều đảm bảo **1NF** (mọi thuộc tính nhận giá trị nguyên tử), **2NF** (mọi thuộc tính không khóa phụ thuộc hàm đầy đủ vào toàn bộ khóa chính, kể cả các bảng khóa ghép như `PhanCong`, `LuotPhucVu_Ban`, `ChiTietOrder`) và **3NF** (không tồn tại phụ thuộc bắc cầu giữa các thuộc tính không khóa về mặt cấu trúc danh mục/nghiệp vụ).

Bên cạnh đó, theo nguyên tắc *thiết kế phi chuẩn có chủ đích* (*Lesson 6b* – đánh đổi tối ưu lưu trữ lấy tính chốt lịch sử và tốc độ truy vấn thời gian thực), hệ thống chủ động giữ lại **7 cột dư thừa/suy diễn** kèm cơ chế đồng bộ chặt trong transaction:

| Cột phi chuẩn | Lý do lưu giữ | Cách giữ nhất quán dữ liệu |
| --- | --- | --- |
| `ChiTietOrder.NoiCheBien` | Chốt nơi chế biến lúc gọi (tương tự `DonGiaBan` chốt giá): sửa danh mục sau đó không làm món đang chờ đổi nơi chế biến; giúp hàng đợi bếp/quầy lọc trực tiếp trên 1 bảng | Sao chép từ `DanhMuc.NoiCheBien` khi gửi món, không sửa sau đó |
| `ChiTietOrder.TrangThai` | Trạng thái hiện hành để lọc nhanh hàng đợi và chống ghi đè (`WHERE TrangThai = <cũ>`); `LichSuTrangThaiMon` đóng vai trò nhật ký | Cập nhật món và chèn dòng lịch sử trong cùng transaction |
| `ChiTietOrder.LyDo` | Lưu bản sao lý do hủy/trả gần nhất để hiển thị ngay trên thẻ món không cần JOIN bảng lịch sử | Ghi đồng thời với dòng lịch sử |
| `Ban.TrangThai` | `CoKhach`, `ChoThanhToan` có thể suy từ lượt mở, nhưng `ChoDon` và `Trong` cần lưu trực tiếp để điều phối màn Dọn bàn | Đổi cùng transaction với `LuotPhucVu`; các bàn gộp đổi đồng loạt |
| `HoaDon.TamTinh` | Số tiền chốt tại thời điểm lập hóa đơn; giữ nguyên lịch sử cho cả hóa đơn tạm bị hủy (R11) | Tính bằng câu SQL chuẩn R3 khi lập hóa đơn |
| `HoaDon.TongTien` | Thuộc tính suy diễn (`TamTinh - GiamGia + PhuThu`), lưu cố định làm tổng thu chốt | Tính lại trong cùng transaction khi lập hóa đơn hoặc đổi giảm giá |
| `ThanhToan.TienThua` | Thuộc tính suy diễn (`TienKhachDua - SoTien`), lưu sẵn phục vụ in biên lai và đối chiếu két | Tính và lưu khi ghi nhận khoản thu tiền mặt |

### Bảng 4.1. Các cột phi chuẩn có chủ đích và cơ chế giữ nhất quán

### 4.2.3. Thiết kế cơ sở dữ liệu vật lý (SQLite)

**Lựa chọn hệ quản trị:** **SQLite**, truy cập qua thư viện `better-sqlite3`, viết SQL thuần (không dùng ORM). Lý do: CSDL là một file duy nhất, không phải cài đặt máy chủ CSDL riêng; khởi tạo lại từ đầu bằng một lệnh `npm run db:reset` (chạy `schema.sql` rồi `seed.sql`); tốc độ đọc/ghi cao với quy mô một quán vài chục bàn. Hạn chế: chỉ một tiến trình ghi tại một thời điểm, phù hợp quy mô một quán nhưng cần chuyển sang PostgreSQL nếu mở rộng chuỗi nhiều chi nhánh.

| Loại dữ liệu | Kiểu vật lý | Ghi chú |
| --- | --- | --- |
| Mã (khóa chính tự tăng) | `INTEGER PRIMARY KEY` | Riêng `TaiKhoan` dùng `TenDangNhap TEXT` làm khóa |
| Tiền | `INTEGER` (VNĐ) | Không dùng số thực; hiển thị dạng `150.000đ` |
| Thời gian | `TEXT` `YYYY-MM-DD HH:MM:SS` | Giờ Việt Nam, mặc định `datetime('now','localtime')` |
| Trạng thái, loại | `TEXT` + `CHECK (… IN (…))` | Giá trị PascalCase không dấu, ví dụ `ChoThanhToan` |
| Cờ đúng/sai | `INTEGER` + `CHECK (… IN (0, 1))` | `ConPhucVu`, `LaMonDacBiet` |
| Tên bảng, cột | PascalCase tiếng Việt không dấu | `ChiTietOrder.DonGiaBan`, khớp tuyệt đối với Hình 4.2 |

### Bảng 4.2. Quy ước kiểu dữ liệu vật lý SQLite

| Bảng | Số cột | Khóa chính | Khóa ngoại → bảng | Số CHECK |
| --- | --- | --- | --- | --- |
| KhuVuc | 3 | MaKV | – | 0 |
| Ban | 5 | MaBan | MaKV → KhuVuc | 2 |
| NhanVien | 6 | MaNV | – | 2 |
| TaiKhoan | 3 | TenDangNhap | MaNV → NhanVien | 0 |
| CaLamViec | 4 | MaCa | – | 0 |
| PhanCong | 4 | (MaNV, MaCa, NgayLam) | MaNV → NhanVien; MaCa → CaLamViec; MaKV → KhuVuc | 0 |
| BanGiaoCa | 7 | MaBG | MaNVGiao, MaNVNhan → NhanVien; MaCa → CaLamViec | 1 |
| DanhMuc | 4 | MaDM | – | 1 |
| MonAn | 8 | MaMon | MaDM → DanhMuc | 4 |
| LuotPhucVu | 6 | MaLuot | MaNV → NhanVien | 2 |
| LuotPhucVu_Ban | 4 | (MaLuot, MaBan) | MaLuot → LuotPhucVu; MaBan → Ban | 0 |
| PhieuOrder | 4 | MaOrder | MaLuot → LuotPhucVu; MaNV → NhanVien | 0 |
| ChiTietOrder | 9 | (MaOrder, STT) | MaOrder → PhieuOrder; MaMon → MonAn | 5 |
| LichSuTrangThaiMon | 8 | MaLS | (MaOrder, STT) → ChiTietOrder; MaNV → NhanVien | 2 |
| YeuCauSuCo | 12 | MaYC | MaLuot → LuotPhucVu; (MaOrder, STT) → ChiTietOrder; MaNVTao, MaNVXuLy → NhanVien | 3 |
| HoaDon | 11 | MaHD | MaLuot → LuotPhucVu; MaNVThuNgan, MaNVDuyetGiam → NhanVien | 5 |
| ThanhToan | 8 | MaTT | MaHD → HoaDon; MaNV → NhanVien | 4 |

### Bảng 4.3. Tổng hợp 17 bảng, 27 khóa ngoại và ràng buộc CHECK trong CSDL vật lý

Một số quyết định thiết kế khóa và cột đáng chú ý:

- `ChiTietOrder` dùng khóa **(MaOrder, STT)** thay vì `(MaOrder, MaMon)`, cho phép một phiếu gọi cùng một món nhiều lần với ghi chú khác nhau.
- `LuotPhucVu_Ban` có `TuLuc`, `DenLuc` ghi nhận trọn vẹn cả ghép bàn và chuyển bàn mà không mất lịch sử.
- `HoaDon.MaNVDuyetGiam` lưu mã nhân viên Quản lý khi mức giảm giá bù sự cố (1–100%) được chốt từ phiếu sự cố (`YeuCauSuCo`) và đồng bộ sang hóa đơn; để trống (`NULL`) với các mức giảm thu ngân tự áp dụng ≤ 10%.

**Thiết kế chỉ mục (*Lesson 6b*):** Ngoài chỉ mục tự động trên các khóa chính, hệ thống lập **3 chỉ mục chuyên biệt** phục vụ các truy vấn tần suất cao và ràng buộc R1:

| Chỉ mục | Cột | Phục vụ truy vấn / ràng buộc |
| --- | --- | --- |
| `IX_ChiTietOrder_HangDoi` | `ChiTietOrder (NoiCheBien, TrangThai)` | Tải hàng đợi bếp/quầy liên tục theo thời gian thực |
| `IX_PhieuOrder_Luot` | `PhieuOrder (MaLuot)` | Lấy danh sách món của một lượt và tính tạm tính |
| `UX_LuotPhucVu_Ban_DangMo` | `LuotPhucVu_Ban (MaBan) WHERE DenLuc IS NULL` | Tìm lượt đang mở của bàn; đồng thời cưỡng chế luật R1 ở mức CSDL |

### Bảng 4.4. Danh sách chỉ mục trong CSDL vật lý

## 4.3. Thiết kế giao thức

### 4.3.1. Hai kênh giao tiếp

Trình duyệt và máy chủ trao đổi qua hai kênh:

| Kênh | Dùng cho | Chiều |
| --- | --- | --- |
| **HTTP** (Express) | Tải trang, gửi thao tác ghi (mở bàn, gọi món, đổi trạng thái món, thanh toán…) | Trình duyệt → máy chủ |
| **WebSocket** (Socket.IO) | Báo "dữ liệu vừa thay đổi" để trình duyệt tải lại phần liên quan | Máy chủ → trình duyệt |

Quy ước quan trọng: **mọi thao tác ghi đều đi qua HTTP POST**, Socket.IO chỉ dùng để báo tin. Nhờ vậy phân quyền và kiểm tra dữ liệu chỉ cần đặt ở một chỗ (route HTTP), và khi mất kết nối Socket.IO thì hệ thống vẫn đúng, chỉ cập nhật chậm hơn (xem 4.3.4).

### 4.3.2. Quy ước đường dẫn và kiểu yêu cầu

- Đường dẫn gốc theo vai trò: `/phuc-vu`, `/bep`, `/quay`, `/thu-ngan`, `/don-ban`, `/quan-ly`; đặt tên `kebab-case` tiếng Việt không dấu.
- **GET** chỉ đọc, trả về trang HTML hoàn chỉnh (EJS render ở máy chủ) hoặc một **phần trang** (*partial*) để trình duyệt thay vào vùng dữ liệu cũ khi cập nhật, ví dụ `GET /phuc-vu/luot/:maLuot/chi-tiet`, `GET /bep/hang-doi`, `GET /thu-ngan/danh-sach`.
- **POST** để ghi, có hai kiểu phản hồi:
  - *Form thường* (đăng nhập, mở bàn, quản lý món, phân công, bàn giao ca): ghi xong thì chuyển trang (redirect) kèm thông báo một lần `req.session.thongBao`.
  - *Thao tác nhanh trên màn hình đang mở* (gọi món, +1 bia, hủy món, đổi trạng thái món, thu tiền, dọn bàn): gửi bằng `fetch`, máy chủ trả **JSON** `{ loai, thongBao }`, trình duyệt hiện thông báo nổi và tải lại phần trang.

| Mã | Khi nào | Ví dụ thông báo |
| --- | --- | --- |
| 200 | Thành công | "Đã gửi 3 món tới bếp/quầy." |
| 400 / 422 | Dữ liệu gửi lên sai hoặc không thỏa điều kiện nghiệp vụ | "Chọn hoặc nhập lý do hủy" |
| 403 | Không đúng vai trò hoặc bàn không thuộc khu được phân công | "Bàn này không thuộc khu bạn được phân công" |
| 404 | Không tìm thấy bàn, lượt, món | "Không tìm thấy món" |
| 409 | Trạng thái đã đổi trong lúc thao tác (ghi đè đồng thời) | "Dữ liệu đã thay đổi, vui lòng tải lại" |

### Bảng 4.5. Mã trạng thái HTTP và ý nghĩa nghiệp vụ

**Ví dụ – gửi phiếu gọi món** (`POST /phuc-vu/luot/12/goi-mon`):

```text
Yêu cầu (application/x-www-form-urlencoded):
  phieu = [{"maMon":1,"soLuong":4,"ghiChu":""},{"maMon":18,"soLuong":1,"ghiChu":"ít cay"}]

Trả lời 200 (JSON):
  { "loai": "success", "thongBao": "Đã gửi 2 món tới bếp/quầy.", "chuyenDen": "/phuc-vu/ban/5" }

Trả lời 409 khi một món vừa hết:
  { "loai": "warning", "thongBao": "Món vừa hết, chọn lại: Bia hơi ca 1L" }
```

### 4.3.3. Danh sách giao thức theo phân hệ

| Phân hệ | GET (trang, phần trang) | POST (thao tác) |
| --- | --- | --- |
| Đăng nhập | `/login` | `/login`, `/logout` |
| Phục vụ | `/phuc-vu` (sơ đồ bàn, ưu tiên), `/phuc-vu/so-do-ban`, `/phuc-vu/uu-tien`, `/phuc-vu/mo-ban`, `/phuc-vu/ban/:maBan`, `/phuc-vu/luot/:maLuot/chi-tiet`, `/phuc-vu/luot/:maLuot/goi-mon`, `/phuc-vu/luot/:maLuot/su-co`, `/phuc-vu/luot/:maLuot/chuyen-ban`, `/phuc-vu/thong-bao`, `/phuc-vu/thong-bao/noi-dung`, `/phuc-vu/thong-bao/chua-xem`, `/phuc-vu/ban-giao-ca` | `/phuc-vu/mo-ban`, `/luot/:maLuot/goi-mon`, `/luot/:maLuot/them-bia`, `/luot/:maLuot/mon/:maOrder/:stt/sua`, `…/huy`, `…/da-phuc-vu`, `/luot/:maLuot/yeu-cau-thanh-toan`, `/luot/:maLuot/su-co`, `/yeu-cau/:maYC/xong`, `/luot/:maLuot/chuyen-ban`, `/phuc-vu/ban-giao-ca` |
| Bếp, quầy | `/bep`, `/quay`, `…/hang-doi`, `…/mon-an` | `…/mon/:hanhDong` (bắt đầu, sẵn sàng, đồng ý hủy, từ chối), `…/het-mon`, `…/ban-lai` |
| Thu ngân | `/thu-ngan` (chờ thanh toán, tổng kết ca – cả Thu ngân và Quản lý), `/thu-ngan/danh-sach` | `/luot/:maLuot/hoa-don`, `/hoa-don/:maHD/giam-gia`, `/hoa-don/:maHD/thanh-toan`, `/hoa-don/:maHD/mien-phi`, `/hoa-don/:maHD/dong-luot` |
| Dọn bàn | `/don-ban`, `/don-ban/danh-sach` | `/don-ban/xong` |
| Quản lý | `/quan-ly`, `/quan-ly/phan-cong`, `/quan-ly/mon`, `/quan-ly/mon/them`, `/quan-ly/mon/:maMon/sua`, `/quan-ly/nhan-vien`, `/quan-ly/su-co`, `/quan-ly/su-co/so-moi`, `/quan-ly/bao-cao`, `/quan-ly/bao-cao/xuat-csv` | `/phan-cong`, `/phan-cong/chep-tuan-truoc`, `/mon/them`, `/mon/:maMon/sua`, `…/het-mon`, `…/ban-lai`, `/nhan-vien/...`, `/su-co/:maYC/...`, `/luot/:maLuot/bo-ve` |

### Bảng 4.6. Danh sách giao thức HTTP của hệ thống

### 4.3.4. Giao thức thời gian thực (Socket.IO)

Khi người dùng kết nối, máy chủ đọc **phiên đăng nhập** và tự xếp kết nối vào **phòng** theo vai trò; trình duyệt không được tự chọn phòng:

- Bếp / Quầy / Thu ngân / Dọn bàn → `bep` / `quay` / `thu-ngan` / `don-ban`.
- Phục vụ → `phuc-vu:<MaNV>` (chỉ nhận tin về bàn mình phụ trách).
- Quản lý → `phuc-vu:<MaNV>` và `quan-ly` (nhận mọi tin).

| Sự kiện | Phát khi | Gửi tới |
| --- | --- | --- |
| `order:new` | Phục vụ gửi phiếu order | `bep` và/hoặc `quay` theo nơi chế biến của món, `quan-ly` |
| `item:status` | Món đổi trạng thái (bắt đầu làm, sẵn sàng, hủy, đã phục vụ, sửa món) | Nơi chế biến, phục vụ phụ trách, `quan-ly` |
| `item:unavailable` | Bếp/quầy/quản lý báo hết món hoặc bán lại | Nơi chế biến, phục vụ có món bị chuyển *Hết món*, `quan-ly` |
| `table:status` | Bàn đổi trạng thái (mở bàn, chuyển bàn, đóng lượt, khách bỏ về, dọn xong, bàn giao ca) | `don-ban`, `thu-ngan`, phục vụ liên quan, `quan-ly` |
| `bill:requested` | Phục vụ gửi yêu cầu thanh toán hoặc khách gọi thêm mở lại bàn | `thu-ngan`, `quan-ly` |
| `issue:new` | Phục vụ lập phiếu sự cố hoặc quản lý nhận/đóng sự cố | `quan-ly`, phục vụ phụ trách, `thu-ngan` |

### Bảng 4.7. Các sự kiện thời gian thực Socket.IO

Máy chủ **chỉ phát sự kiện sau khi giao dịch ghi CSDL thành công**. Sự kiện chỉ mang mã (lượt, món), không mang toàn bộ bản ghi; trình duyệt nhận tin thì gọi GET phần trang để lấy dữ liệu mới nhất, đồng thời `public/js/chuong-thong-bao.js` hiện **thông báo nổi và cập nhật số đỏ** cho cả 6 nhóm người dùng. **Phương án dự phòng:** nếu mất kết nối WebSocket, trình duyệt tự tải lại phần trang mỗi 5 giây (`public/js/realtime.js`).

## 4.4. Thiết kế giao diện

### 4.4.1. Nguyên tắc chung

Toàn bộ quy ước giao diện thống nhất theo tài liệu hướng dẫn giao diện nội bộ (`docs/03-thiet-ke/HUONG_DAN_GIAO_DIEN.md`):

1. **Điện thoại trước (*Mobile-first*):** phục vụ dùng điện thoại một tay; bếp, quầy dùng máy tính bảng ngang; thu ngân, quản lý dùng máy tính.
2. **Giảm tối đa số thao tác:** gọi một món tối đa 3 chạm; thao tác thường xuyên nhất (gọi món, `+1` bia, đã phục vụ) đặt ở vị trí dễ chạm nhất.
3. **Không chỉ dựa vào màu sắc:** trạng thái luôn có nhãn chữ đi kèm màu; bàn *Chờ dọn* có thêm viền nét đứt.
4. **Ngôn ngữ nghiệp vụ nhất quán:** tiếng Việt có dấu ("Gửi bếp", "Yêu cầu hủy", "Đã phục vụ").
5. **Xác nhận thao tác không hoàn tác được:** hủy món, báo hết món, xác nhận thanh toán, bàn giao ca đều yêu cầu xác nhận hoặc chọn lý do.

### 4.4.2. Hệ màu và cách hiển thị trạng thái

- **Màu chủ đạo:** xanh chai bia `#14452f` (thanh trên cùng), xanh `#1b6b45` (nút chính), vàng hổ phách `#f2b134` (điểm nhấn, viền chọn), khai báo qua biến CSS `--mau-*` trong `style.css`.
- **Font chữ:** *Be Vietnam Pro* đóng gói sẵn cục bộ trong dự án để hoạt động không cần Internet.
- **Trạng thái dùng chung:** toàn bộ màn hình sử dụng chung bộ class CSS và hàm hiển thị (`tenTrangThaiBan`, `tenTrangThaiMon`, `tenTrangThaiLuot`).

| Bàn | Màu | Món | Màu |
| --- | --- | --- | --- |
| Trống | Trắng, viền xám | Đã đặt | Xanh xám nhạt |
| Có khách | Vàng nhạt | Đang làm | Vàng nhạt |
| Chờ thanh toán | Xanh dương nhạt | **Sẵn sàng** | **Xanh đậm, chữ trắng** (nổi bật nhất) |
| Chờ dọn | Xám, **viền đứt** | Đã phục vụ | Xám nhạt |
| | | Chờ hủy | Cam nhạt |
| | | Đã hủy, Hết món, Trả lại | Xám, gạch ngang, không tính tiền |

### Bảng 4.8. Quy ước màu trạng thái bàn và món

[Hình 4.3. Chú thích màu trạng thái bàn trên sơ đồ bàn]

### 4.4.3. Thiết kế menu theo vai trò

Menu sinh tự động ở máy chủ theo vai trò (`MENU` trong `middleware/giao-dien.js`):

| Vai trò | Thiết bị | Dạng menu | Các mục (theo thứ tự tần suất) |
| --- | --- | --- | --- |
| Phục vụ | Điện thoại / máy tính | Thanh dưới 3 nút lớn (điện thoại) · thanh ngang (máy tính) | Bàn · Thông báo (kèm số đỏ) · Bàn giao ca |
| Dọn bàn | Điện thoại | Thanh trên gọn | Bàn chờ dọn |
| Bếp / Quầy | Máy tính bảng | Thanh ngang | Hàng đợi bếp / Hàng đợi quầy |
| Thu ngân | Máy tính | Thanh ngang + 2 tab | Chờ thanh toán · Tổng kết ca |
| Quản lý | Máy tính | Menu dọc bên trái | Tổng quan · Sơ đồ bàn · Thu ngân · Phân công ca · Thực đơn · Nhân viên · Bàn giao ca · Sự cố (kèm số đỏ) · Báo cáo |

### Bảng 4.9. Thiết kế thanh điều hướng (menu) theo vai trò

[Hình 4.4. Menu dọc của quản lý trên máy tính] [Hình 4.5. Thanh dưới của phục vụ trên điện thoại]

### 4.4.4. Thiết kế các màn hình chính (form / trang web)

**a) Đăng nhập:** Gồm tên đăng nhập và mật khẩu; đăng nhập thành công tự điều hướng về màn hình chính theo vai trò. Sai thông tin hoặc tài khoản nhân viên `NghiViec` đều trả về một thông báo chung để tránh lộ tài khoản tồn tại. [Hình 4.6]

**b) Sơ đồ bàn và tab Cần ưu tiên (Phục vụ):** Lưới 4 cột (6 cột trên máy tính) chia theo 3 khu; mỗi ô bàn hiện số bàn, nhãn trạng thái, số khách, thời gian ngồi và huy hiệu bàn gộp (`Gộp 3+4`). Tab *Cần ưu tiên* xếp bàn theo thứ tự: có món sẵn sàng > có sự cố chưa đóng > có món chờ quá 15 phút. [Hình 4.7, 4.8]

**c) Mở bàn:** Nhập số khách, chọn một hoặc nhiều bàn trống (ghép bàn) bằng ô bấm lớn kèm chỉ báo tổng số ghế đã đủ hay chưa. [Hình 4.9]

**d) Gọi món:** Thanh danh mục cuộn ngang, 40 món đều có ảnh thực tế (`public/images/mon/mon-1..40.jpg`, bấm ảnh mở hộp `<dialog>` phóng to giới thiệu cho khách theo UC10), nút `−`/`+` cỡ 44px, tự ẩn món hết. Thanh giỏ cố định ở đáy chuyển sang màn *Xem lại* có nút ghi chú nhanh và tóm tắt số món gửi Bếp / Quầy trước khi bấm *Gửi bếp/quầy*. [Hình 4.10, 4.11]

**e) Chi tiết bàn:** Hiển thị thông tin lượt, nút *Gọi món* và các nút **`+1`** một chạm cho các loại bia bàn đã gọi. Món gom theo từng lần gọi kèm nút thao tác đúng với trạng thái (*Sửa*, *Hủy*, *Yêu cầu hủy*, *Đã phục vụ*); thao tác hủy mở hộp chọn lý do bắt buộc. [Hình 4.12, 4.13]

**f) Hàng đợi bếp và quầy bia (máy tính bảng):** Bốn cột *Chờ làm · Đang làm · Yêu cầu hủy · Sẵn sàng*; thẻ món cỡ chữ lớn có **đồng hồ kép** (`chờ X phút · nấu Y phút`) đo tổng chờ từ `PhieuOrder.ThoiGian` (cảnh báo đỏ > 15 phút) và thời gian nấu từ lúc bắt đầu `DangChuanBi` (không reset khi từ chối hủy). Quầy bia hỗ trợ thêm chế độ gom đồ uống theo loại. [Hình 4.14, 4.15]

**g) Thu ngân (cho cả Thu ngân và Quản lý):** Bố cục hai cột: trái là danh sách bàn chờ thanh toán, phải là hóa đơn chi tiết (tạm tính, hộp *Ghi chú từ Quản lý* nếu có giảm giá sự cố, giảm giá, các khoản đã thu, tiền thừa, ảnh QR tĩnh `qr-thanh-toan.png`, nút in hóa đơn và đóng lượt). [Hình 4.16]

**h) Dọn bàn (điện thoại):** Danh sách bàn `Chờ dọn` kèm thời gian chờ, mỗi bàn có nút *Đã dọn* lớn. [Hình 4.17]

**i) Quản lý:** Trang tổng quan quán, trang quản lý món kèm tải/đổi ảnh trực tiếp, lịch phân công ca theo tuần có nút chép lịch tuần trước. [Hình 4.18, 4.19]

### 4.4.5. Thiết kế báo cáo và mẫu in hóa đơn

- **Tổng kết thu theo ca:** Hiển thị số hóa đơn, tổng tiền mặt, tổng chuyển khoản, tổng thu và danh sách từng khoản thu; Thu ngân xem két cá nhân, Quản lý xem tổng hợp toàn quán kèm cột *Thu ngân*. [Hình 4.20]
- **Hóa đơn in (khổ 80mm):** In trực tiếp qua `window.print()` với CSS `@media print`; gồm phần đầu (`BIA HƠI HÀ NỘI – NHÓM 4`, số HĐ, bàn, số khách, giờ vào/lập, thu ngân, phục vụ), danh sách món tính tiền (loại trừ món hủy/hết/trả lại), tạm tính, giảm giá kèm lý do, tổng tiền và các khoản đã thu. [Hình 4.21]
- **Báo cáo thống kê (Quản lý):** Bộ lọc kỳ ngày / tuần / tháng / quý / năm, 4 thẻ số liệu doanh thu và 3 bảng (top 5 món bán chạy, sản lượng bia theo loại, danh sách món hủy/trả lại kèm lý do & người thao tác) cùng nút *Xuất Excel (CSV)*. [Hình 4.22]

## 4.5. Thiết kế các cơ chế kiểm soát

### 4.5.1. Tính chính xác

| Rủi ro | Cơ chế kiểm soát |
| --- | --- |
| Nhập sai số lượng, tiền | Máy chủ kiểm tra lại toàn bộ dữ liệu gửi lên (số lượng nguyên 1–99, phiếu không rỗng tối đa 50 dòng); tiền lưu số nguyên VNĐ không sai số làm tròn |
| Giá món thay đổi sau khi gọi | `ChiTietOrder.DonGiaBan` chốt giá tại thời điểm gọi; tính tiền chỉ đọc giá đã chốt (R9) |
| Cộng nhầm món hủy/trả | Tạm tính tính bằng một câu SQL dùng chung `SUM(SoLuong * DonGiaBan)` loại trừ `DaHuy`, `KhongPhucVu`, `TraLai`, `ChoHuy` (R3) |
| Giảm giá tùy tiện | Chỉ chọn lý do cố định; Thu ngân giới hạn ≤ 10%, mức giảm bù sự cố riêng (1–100%) chỉ do Quản lý chốt trên phiếu sự cố kèm `MaNVDuyetGiam` (R10) |
| Gọi món vừa bị báo hết | Kiểm tra lại `MonAn.ConPhucVu` ngay trong transaction gửi phiếu (R8) |

### Bảng 4.10. Cơ chế kiểm soát tính chính xác dữ liệu

### 4.5.2. Tính an toàn

- **Giao dịch nguyên tử:** Mọi thao tác ghi nhiều bảng đặt trong transaction `BEGIN IMMEDIATE` khóa ghi ngay từ đầu; phát sinh lỗi sẽ rollback toàn bộ.
- **Chống ghi đè đồng thời (T24):** Mọi câu lệnh chuyển trạng thái dùng điều kiện `UPDATE … SET TrangThai = ? WHERE Ma = ? AND TrangThai = <trạng thái cũ>`; nếu 0 dòng bị ảnh hưởng thì trả mã `409` *"Dữ liệu đã thay đổi, vui lòng tải lại"*.
- **Truy vết & khóa dữ liệu chốt:** Mọi chuyển đổi trạng thái món đều ghi `LichSuTrangThaiMon`; hóa đơn `DaThanhToan` không được sửa/hủy; hóa đơn đã có khoản thu không cho mở lại lượt.
- **Sao lưu:** CSDL gọn trong một tệp `database/app.db`, sao lưu bằng cách chép tệp khi dừng máy chủ.

### 4.5.3. Tính bí mật

- **Mật khẩu & phiên:** Mật khẩu băm một chiều bằng `bcrypt`; tái tạo phiên (`req.session.regenerate()`) khi đăng nhập chống chiếm phiên, hủy phiên khi đăng xuất và gửi tiêu đề `Cache-Control: no-store`. Chỉ nhân viên `DangLam` được phép đăng nhập.
- **Phân quyền 2 lớp ở máy chủ:** (1) Theo vai trò qua middleware `requireRole(...)` (sai vai trò trả `403`); (2) Theo khu vực phân công trong ca qua `kiemTraBan`, `kiemTraLuot` (R6).
- **Bảo vệ kênh thời gian thực & chống chèn mã:** Phòng Socket.IO gán tự động ở máy chủ từ session; mọi câu SQL dùng tham số `?` (chống SQL Injection); EJS tự động mã hóa HTML qua `<%= %>` (chống XSS).

### 4.5.4. Tính toàn vẹn

Ràng buộc được cưỡng chế trực tiếp ngay tại tầng CSDL SQLite (`database/schema.sql`): khóa chính cho 17 bảng, **27 khóa ngoại** (`PRAGMA foreign_keys = ON`), ràng buộc `CHECK` cho toàn bộ cột trạng thái và giá trị số, chỉ mục duy nhất có điều kiện `UX_LuotPhucVu_Ban_DangMo` bảo đảm luật R1, cùng ràng buộc đa cột (`MaNVGiao <> MaNVNhan`, `(MaOrder IS NULL) = (STT IS NULL)`).

## 4.6. Danh sách hình giao diện cần chụp cho Chương 4

Chụp sau lệnh `npm run db:reset`, đăng nhập đúng tài khoản mẫu; điện thoại chụp ở bề rộng `375px` (DevTools), máy tính bảng `1024px` ngang, máy tính `1366px`.

| Hình | Màn hình | Tài khoản | Bề rộng (px) |
| --- | --- | --- | --- |
| 4.3 | Chú thích màu trạng thái bàn trên sơ đồ bàn | phucvu | 375 |
| 4.4 | Menu dọc của quản lý | quanly | 1366 |
| 4.5 | Thanh điều hướng dưới của phục vụ | phucvu | 375 |
| 4.6 | Màn hình đăng nhập | – | 375 |
| 4.7 | Sơ đồ bàn theo khu vực | phucvu | 375 |
| 4.8 | Tab Cần ưu tiên | phucvu | 375 |
| 4.9 | Mở bàn (đã chọn 2 bàn ghép) | phucvu | 375 |
| 4.10 | Gọi món – danh sách thực đơn kèm ảnh | phucvu | 375 |
| 4.11 | Gọi món – màn hình xem lại trước khi gửi | phucvu | 375 |
| 4.12 | Chi tiết bàn (2 lần gọi, có món sẵn sàng) | phucvu | 375 |
| 4.13 | Hộp thoại chọn lý do hủy món | phucvu | 375 |
| 4.14 | Hàng đợi bếp (4 cột + đồng hồ kép) | bep | 1024 |
| 4.15 | Hàng đợi quầy bia (chế độ gom theo loại) | quay | 1024 |
| 4.16 | Màn hình thu ngân – chi tiết hóa đơn | thungan | 1366 |
| 4.17 | Màn hình bàn chờ dọn | donban | 375 |
| 4.18 | Quản lý – danh sách món ăn & ảnh | quanly | 1366 |
| 4.19 | Quản lý – lịch phân công ca theo tuần | quanly | 1366 |
| 4.20 | Tổng kết thu theo ca | thungan | 1366 |
| 4.21 | Bản xem trước in hóa đơn 80mm | thungan | 1366 |
| 4.22 | Báo cáo thống kê theo kỳ | quanly | 1366 |

### Bảng 4.11. Danh mục 20 ảnh giao diện minh họa cho Chương 4
