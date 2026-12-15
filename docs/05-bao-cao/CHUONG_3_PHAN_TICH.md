# CHƯƠNG 3. PHÂN TÍCH HỆ THỐNG

> Bản nháp chương 3 theo bố cục **6 chương + Phụ lục** (mạch **OOAD + UML + RUP**). Bám sát nội dung bài giảng Lesson 4 (ER khái niệm), Lesson 5 & 8 (Phân tích kiến trúc) và Lesson 9 (Phân tích Use Case).

Chương 2 đã mô tả hệ thống từ góc nhìn bên ngoài (hộp đen) qua BFD, biểu đồ hoạt động, yêu cầu, 11 luật nghiệp vụ và đặc tả Use Case. Chương này mở hệ thống theo góc nhìn **hộp trắng ở mức logic** để trả lời câu hỏi hệ thống quản lý những đối tượng nào và các thành phần bên trong phối hợp với nhau ra sao: từ **máy trạng thái**, **phân tích dữ liệu (mô hình ER mức khái niệm)**, **phân tích kiến trúc phân tầng**, đến **phân tích Use Case** (lớp thực thể miền, lớp phân tích BCE, biểu đồ tuần tự và hợp nhất biểu đồ lớp).

## 3.1. Phân tích trạng thái đối tượng (Biểu đồ máy trạng thái)

Năm đối tượng cốt lõi của nghiệp vụ phục vụ bàn có vòng đời trạng thái phức tạp và chi phối trực tiếp các luật R1–R11 là **Bàn**, **Lượt phục vụ**, **Món (`ChiTietOrder`)**, **Hóa đơn** và **Yêu cầu / Sự cố**.

| Đối tượng | Tập trạng thái hợp lệ | Các chuyển trạng thái nhạy cảm cần kiểm soát chặt |
| --- | --- | --- |
| **Bàn** | `Trong`, `CoKhach`, `ChoThanhToan`, `ChoDon` | `ChoThanhToan → CoKhach` khi khách gọi thêm và chưa có khoản thu (R11); chuyển bàn hoặc khách bỏ về đưa bàn cũ sang `ChoDon` rồi Dọn bàn xác nhận mới về `Trong` |
| **Lượt phục vụ** | `DangPhucVu`, `ChoThanhToan`, `DaThanhToan`, `DaDong`, `BoVe` | Chỉ sang `DaDong` sau khi đã `DaThanhToan` (R5); `ChoThanhToan → DangPhucVu` theo R11; nhánh ngoại lệ `BoVe` chỉ do Quản lý thực hiện khi chưa có khoản thu |
| **Món (`ChiTietOrder`)** | `DaDat`, `DangChuanBi`, `SanSang`, `DaPhucVu`, `ChoHuy`, `DaHuy`, `KhongPhucVu`, `TraLai` | `DangChuanBi → ChoHuy → DaHuy` (bếp/quầy đồng ý) hoặc quay lại `DangChuanBi` (từ chối, không đặt lại đồng hồ nấu – R2); `DaDat → KhongPhucVu` khi báo hết món (R8); `SanSang`/`DaPhucVu → TraLai` chỉ qua phiếu sự cố (UC17) |
| **Hóa đơn** | `ChuaThanhToan`, `DaThanhToan`, `DaHuy` | `ChuaThanhToan → DaHuy` chỉ khi khách gọi thêm theo R11 (chưa có khoản thu); `DaThanhToan` là trạng thái kết thúc, không sửa hoặc hủy được (R9) |
| **Yêu cầu / Sự cố** | `Moi`, `DangXuLy`, `DaXuLy` | Yêu cầu chăm sóc đi thẳng `Moi → DaXuLy`; phiếu sự cố đi qua `Moi → DangXuLy` (Quản lý tiếp nhận) `→ DaXuLy` (đóng kèm phương án xử lý) |

### Bảng 3.1. Tổng hợp vòng đời trạng thái của 5 đối tượng nghiệp vụ

![Hình 3.1. Biểu đồ máy trạng thái đối tượng Bàn](hinh-anh/so-do/ST_TrangThai__Ban.png)

### Hình 3.1. Biểu đồ máy trạng thái – Bàn

![Hình 3.2. Biểu đồ máy trạng thái đối tượng Lượt phục vụ](hinh-anh/so-do/ST_TrangThai__LuotPhucVu.png)

### Hình 3.2. Biểu đồ máy trạng thái – Lượt phục vụ

![Hình 3.3. Biểu đồ máy trạng thái đối tượng Món (ChiTietOrder)](hinh-anh/so-do/ST_TrangThai__Mon.png)

### Hình 3.3. Biểu đồ máy trạng thái – Món (`ChiTietOrder`)

![Hình 3.4. Biểu đồ máy trạng thái đối tượng Hóa đơn](hinh-anh/so-do/ST_TrangThai__HoaDon.png)

### Hình 3.4. Biểu đồ máy trạng thái – Hóa đơn

![Hình 3.5. Biểu đồ máy trạng thái đối tượng Yêu cầu / Sự cố](hinh-anh/so-do/ST_TrangThai__YeuCauSuCo.png)

### Hình 3.5. Biểu đồ máy trạng thái – Yêu cầu / Sự cố

## 3.2. Phân tích dữ liệu – Mô hình thực thể liên kết mức khái niệm (ER)

Ở giai đoạn phân tích dữ liệu (*Lesson 4*), mục tiêu là trả lời câu hỏi **"hệ thống cần quản lý những thông tin gì?"** ở mức khái niệm, độc lập với hệ quản trị CSDL cụ thể. Nhóm biểu diễn mô hình bằng ký hiệu **Peter Chen**.

![Hình 3.6. Sơ đồ thực thể – liên kết mức khái niệm (Peter Chen ER Diagram)](hinh-anh/so-do/ERD_KhaiNiem.png)

### Hình 3.6. Sơ đồ thực thể – liên kết mức khái niệm (Peter Chen)

### 3.2.1. Thành phần của mô hình ER khái niệm

- **15 kiểu thực thể khái niệm:**
  - *14 thực thể mạnh:* `KhuVuc`, `Ban`, `NhanVien`, `TaiKhoan`, `CaLamViec`, `BanGiaoCa`, `DanhMuc`, `MonAn`, `LuotPhucVu`, `PhieuOrder`, `LichSuTrangThaiMon`, `YeuCauSuCo`, `HoaDon`, `ThanhToan`.
  - *1 thực thể yếu:* `ChiTietOrder` (hình chữ nhật nét đôi), phụ thuộc tồn tại và định danh vào `PhieuOrder` thông qua liên kết định danh *Gồm* (hình thoi nét đôi) với khóa bộ phận `STT` (gạch chân nét đứt). Cách thiết kế này cho phép một phiếu order gọi cùng một món nhiều lần với ghi chú khác nhau (ví dụ một đĩa "ít cay", một đĩa bình thường).
- **2 liên kết nhiều–nhiều (N–N) có thuộc tính riêng:**
  - Liên kết 3 ngôi *Phân công* giữa `NhanVien`, `CaLamViec` và `KhuVuc` (trong đó `KhuVuc` tham gia tùy chọn `0..1` vì chỉ phục vụ gắn khu, thu ngân và dọn bàn để trống), mang thuộc tính `NgayLam`.
  - Liên kết *Sử dụng bàn* giữa `Ban` và `LuotPhucVu`, mang thuộc tính thời gian `TuLuc` và `DenLuc` để hỗ trợ cả ghép bàn (1 lượt – nhiều bàn) lẫn chuyển bàn mà vẫn giữ nguyên lịch sử bàn đã ngồi.
- **2 thuộc tính suy diễn** *(elip nét đứt)*: `HoaDon.TongTien` (suy từ `TamTinh - GiamGia + PhuThu`) và `ThanhToan.TienThua` (suy từ `TienKhachDua - SoTien`).

### 3.2.2. Chuẩn hóa mô hình ER (Mở rộng → Kinh điển → Hạn chế)

Áp dụng các quy tắc biến đổi trong *Lesson 4* để chuẩn bị đầu vào chuyển sang mô hình quan hệ ở Chương 4:

1. **Từ ER mở rộng về ER kinh điển:**
   - Mọi thuộc tính đều là thuộc tính **đơn trị, sơ đẳng** (không có thuộc tính đa trị hay phức hợp; cỡ bia cốc/ca/tháp được tách thành từng thực thể `MonAn` riêng trong danh mục "Bia hơi").
   - **Xử lý thực thể con (Quy tắc 4.1):** thay vì tách 6 kiểu thực thể con cho 6 vai trò nhân viên, nhóm gộp chung vào một thực thể `NhanVien` và dùng thuộc tính phân loại `VaiTro` (`PhucVu`, `Bep`, `Quay`, `ThuNgan`, `DonBan`, `QuanLy`).
2. **Từ ER kinh điển về ER hạn chế:**
   - **Xử lý liên kết 1–1 (Quy tắc 5 – Cách 1):** giữa `NhanVien` và `TaiKhoan` là quan hệ `1 – 0..1`, được giữ tách thành hai thực thể riêng (xem như trường hợp riêng của `1–n` có ràng buộc duy nhất) nhằm cô lập thông tin xác thực (`TenDangNhap`, `MatKhauHash`) khỏi hồ sơ nhân sự.
   - **Xử lý liên kết N–N và 3 ngôi (Quy tắc 6):** thực thể hóa liên kết 3 ngôi *Phân công* thành thực thể kết hợp `PhanCong` và liên kết N–N *Sử dụng bàn* thành `LuotPhucVu_Ban`, biến đổi toàn bộ về các liên kết 2 ngôi `1–n`.

*(Quá trình chuyển đổi chi tiết 15 thực thể + 2 liên kết N–N thành 17 quan hệ, kiểm tra chuẩn hóa 1NF–3NF và thiết kế CSDL vật lý SQLite được trình bày tại **mục 4.2 của Chương 4**.)*

## 3.3. Phân tích kiến trúc hệ thống

### 3.3.1. Kiến trúc phân tầng và tổ chức phân hệ

Dựa trên yêu cầu nghiệp vụ nhiều vai trò hoạt động đồng thời qua mạng Wi-Fi nội bộ và yêu cầu cập nhật thời gian thực ≤ 2 giây (Chương 2), hệ thống áp dụng **kiến trúc Client–Server phân tầng gồm 4 tầng** (*UML Layered Package Architecture*) kết hợp **mẫu hướng sự kiện** (*Event-Driven* qua Socket.IO):

![Hình 3.7. Kiến trúc phân tầng 4 tầng của hệ thống](hinh-anh/so-do/KIEN_TRUC__KienTruc.png)

### Hình 3.7. Kiến trúc phân tầng hệ thống (4 tầng `<<layer>>`)

| Tầng (`<<layer>>`) | Thành phần chính | Trách nhiệm |
| --- | --- | --- |
| **1. Tầng trình bày (*Presentation*)** | Trình duyệt máy khách (điện thoại, máy tính bảng, máy tính); các mẫu giao diện EJS & tài nguyên tĩnh (`views/`, `public/`); mô-đun thông báo realtime client (`chuong-thong-bao.js`, `realtime.js`, `order.js`, `bep-quay.js`, `thu-ngan.js`) | Hiển thị giao diện theo vai trò/thiết bị, gửi yêu cầu HTTP và lắng nghe sự kiện WebSocket để tự tải lại phần trang liên quan |
| **2. Tầng ứng dụng & Thời gian thực** | Máy chủ Express 5 (`src/app.js`, phiên `express-session`); tầng *Middleware kiểm soát* (`auth.js`, `khu-vuc.js`, `giao-dien.js`); máy chủ *Socket.IO 4.8* quản lý 6 nhóm phòng (`bep`, `quay`, `thu-ngan`, `don-ban`, `quan-ly`, `phuc-vu:<MaNV>`) | Tiếp nhận yêu cầu HTTP, kiểm tra xác thực/phân quyền 2 lớp, kết xuất EJS và phát sự kiện thời gian thực sau khi ghi CSDL thành công |
| **3. Tầng nghiệp vụ (*Business Logic*)** | 10 bộ điều khiển tuyến (`src/routes/`: `auth`, `nhan-ca`, `mo-ban`, `order`, `bep-quay`, `thu-ngan`, `don-ban`, `ban-giao-ca`, `quan-ly`, `nhan-vien`) và các dịch vụ nghiệp vụ dùng chung (`src/nghiep-vu/`: `het-mon`, `su-co`, `anh-mon`, `bao-cao`, `csv`, `phan-cong`, `tong-quan`) | Cài đặt toàn bộ 11 luật nghiệp vụ R1–R11, điều phối giao dịch nhiều bảng và gom logic dùng chung giữa nhiều vai trò |
| **4. Tầng truy cập & Lưu trữ dữ liệu** | Lớp kết nối `src/db.js` (`better-sqlite3`, câu lệnh SQL thuần có tham số `?`, khóa giao dịch `BEGIN IMMEDIATE`) và kho dữ liệu SQLite `database/app.db` (17 bảng, 27 khóa ngoại) | Đảm bảo lưu trữ bền vững, tính nguyên tử của giao dịch và toàn vẹn tham chiếu |

### Bảng 3.2. Phân trách nhiệm 4 tầng kiến trúc hệ thống

**Nguyên tắc tổ chức gói không phụ thuộc vòng (*Lesson 8*):** Quan hệ phụ thuộc chỉ đi một chiều từ trên xuống (`Trình bày → Ứng dụng & Middleware → Nghiệp vụ (routes → nghiep-vu) → Truy cập dữ liệu`). Các luật dùng chung bởi nhiều phân hệ (như *báo hết món* dùng ở cả Bếp/Quầy và Quản lý, hay *tóm tắt giảm giá sự cố* dùng ở Quản lý, Phục vụ và Thu ngân) được tách riêng vào gói `src/nghiep-vu/` để tránh phụ thuộc chéo giữa các file route.

### 3.3.2. Các cơ chế phân tích (*Analysis Mechanisms*)

Theo quy trình phân tích kiến trúc (*Lesson 8*), các yêu cầu phi chức năng được ánh xạ thành **5 cơ chế phân tích cốt lõi** trước khi chuyển thành thiết kế cụ thể ở Chương 4:

| Cơ chế phân tích | Yêu cầu đáp ứng | Định hướng kỹ thuật áp dụng |
| --- | --- | --- |
| **Lưu trữ bền vững (*Persistency*)** | Lưu 17 thực thể, toàn vẹn khóa ngoại & lịch sử trạng thái | CSDL quan hệ SQLite (WAL mode, `PRAGMA foreign_keys = ON`) |
| **Truyền thông (*Communication*)** | Thao tác tin cậy + đồng bộ thời gian thực ≤ 2 giây | Mọi thao tác ghi qua HTTP POST; Socket.IO chỉ phát tín hiệu sau `COMMIT` để client tải lại phần trang; dự phòng polling 5 giây |
| **Bảo mật (*Security*)** | Chống truy cập trái phép, phân khu R6, bảo vệ mật khẩu | Phiên máy chủ (`express-session`), băm `bcrypt`, middleware `requireRole` + kiểm tra khu vực ở mọi thao tác |
| **Giao dịch & Đồng thời (*Transaction & Concurrency*)** | Không ghi dở dang; hai người sửa cùng bàn/món không đè nhau (T24) | `BEGIN IMMEDIATE` transaction + kiểm tra điều kiện trạng thái cũ (`WHERE TrangThai = <cũ>`), trả lỗi xung đột `409` |
| **Xử lý lỗi & Truy vết (*Error Handling & Audit*)** | Không phát sinh lỗi 500 khi thiếu dữ liệu; truy vết mọi lần đổi món | Kiểm tra dữ liệu đầu vào ở máy chủ (400/422) + bắt buộc ghi `LichSuTrangThaiMon` trong cùng transaction |

### Bảng 3.3. Ánh xạ các cơ chế phân tích của hệ thống

## 3.4. Phân tích Use Case (*Use-Case Realization*)

Phân tích Use Case (*Lesson 9*) là bước **hiện thực hóa** các đặc tả Use Case ở Chương 2 thành cấu trúc các đối tượng phối hợp bên trong hệ thống. Quy trình gồm 3 nhịp chuẩn của RUP: **(1)** xác định các lớp thực thể miền và phân loại 3 nhóm lớp phân tích **BCE**; **(2)** vẽ **Biểu đồ tuần tự** phân bổ hành vi cho từng Use Case; **(3)** rút ra phương thức và quan hệ từ các biểu đồ tuần tự để **hợp nhất thành Biểu đồ lớp phân tích**.

### 3.4.1. Lớp thực thể miền (*Key Abstractions*) và phân loại lớp BCE

Từ phân tích dữ liệu (mục 3.2) và bảng từ vựng nghiệp vụ, hệ thống có **17 lớp thực thể miền** tạo thành bộ khung tĩnh cốt lõi:

![Hình 3.8. Biểu đồ lớp thực thể miền của hệ thống (17 lớp)](hinh-anh/so-do/CD_Lop__ThucThe.png)

### Hình 3.8. Biểu đồ lớp thực thể miền (*Key Abstractions* – 17 lớp)

Trong từng Use Case, hành vi hệ thống được phân bổ đều vào **3 stereotype lớp phân tích**:

| Loại lớp phân tích | Vai trò theo lý thuyết (*Lesson 9*) | Ánh xạ trong hệ thống |
| --- | --- | --- |
| **`<<boundary>>` (Lớp biên)** | Trung gian giao tiếp giữa tác nhân bên ngoài và hệ thống (hiển thị thông tin, tiếp nhận thao tác) | Các màn hình giao diện EJS theo vai trò (`mo-ban.ejs`, `goi-mon.ejs`, `ban.ejs`, `hang-doi.ejs`, `thu-ngan/index.ejs`, `su-co.ejs`, `bao-cao.ejs`…) và mô-đun chuông thông báo client (`chuong-thong-bao.js`) |
| **`<<control>>` (Lớp điều khiển)** | Phối hợp luồng sự kiện của Use Case, thực thi luật nghiệp vụ và điều phối giao dịch | Các bộ điều khiển route (`mo-ban.js`, `order.js`, `bep-quay.js`, `thu-ngan.js`, `ban-giao-ca.js`, `quan-ly.js`) và các lớp dịch vụ nghiệp vụ dùng chung (`het-mon.js`, `su-co.js`, `anh-mon.js`, `bao-cao.js`, `csv.js`) |
| **`<<entity>>` (Lớp thực thể)** | Lưu giữ và quản lý trạng thái thông tin nghiệp vụ lâu dài, độc lập giao diện | 17 lớp thực thể miền trên Hình 3.8 (`Ban`, `LuotPhucVu`, `PhieuOrder`, `ChiTietOrder`, `LichSuTrangThaiMon`, `YeuCauSuCo`, `HoaDon`, `ThanhToan`…) |

### Bảng 3.4. Quy tắc phân bổ lớp phân tích BCE trong hệ thống

### 3.4.2. Hiện thực hóa 9 Use Case trọng tâm qua Biểu đồ tuần tự

Nhóm thực hiện phân bổ hành vi chi tiết cho **9 Use Case cốt lõi** bao phủ toàn bộ vòng đời phục vụ (`UC05`, `UC07`, `UC10`, `UC12`, `UC13`, `UC15`, `UC17`, `UC18`, `UC19`). Các biểu đồ tuân thủ thống nhất: lớp biên gọi lớp điều khiển qua HTTP, lớp điều khiển bọc thao tác nhiều bảng trong giao dịch `BEGIN IMMEDIATE`, chỉ phát sự kiện Socket.IO sau `COMMIT`.

**a) UC05 – Bàn giao ca (`ban-giao-ca.js` · R7):** Lớp điều khiển đọc danh sách lượt, món, hóa đơn còn dở và lọc phục vụ hợp lệ đã phân ca; khi xác nhận, kiểm tra lại danh sách lượt trong `banGiao()` chống ghi đè rồi cập nhật `LuotPhucVu.MaNV`, lưu `BanGiaoCa` và phát `table:status`.

![Hình 3.9. Biểu đồ tuần tự UC05 – Bàn giao ca](hinh-anh/so-do/SD_TuanTu__UC05.png)

### Hình 3.9. Biểu đồ tuần tự – UC05 (Bàn giao ca)

**b) UC07 – Mở bàn (`mo-ban.js` · R1, R6):** Đọc khu vực phân công (`PhanCong`) và bàn trống (`Ban`); khi xác nhận chọn một hoặc nhiều bàn ghép, giao dịch `giaoDichMoBan()` kiểm tra quyền khu, trạng thái `Trong` và tổng số ghế trước khi chèn `LuotPhucVu`, đổi `Ban` sang `CoKhach`, chèn `LuotPhucVu_Ban` và phát `table:status`.

![Hình 3.10. Biểu đồ tuần tự UC07 – Mở bàn](hinh-anh/so-do/SD_TuanTu__UC07.png)

### Hình 3.10. Biểu đồ tuần tự – UC07 (Mở bàn)

**c) UC10 – Gọi món (`order.js`, `anh-mon.js` · R8, R9, R11):** Tải thực đơn kèm ảnh món (`anhMon(MaMon)`); khi gửi phiếu, `giaoDichGuiPhieu()` kiểm tra trạng thái lượt, kiểm tra `ConPhucVu`, tự mở lại lượt & hủy hóa đơn tạm nếu đang `ChoThanhToan` chưa có khoản thu (R11), sau đó chốt `DonGiaBan` và `NoiCheBien` cho từng dòng `ChiTietOrder`, ghi `LichSuTrangThaiMon` và phát `order:new`.

![Hình 3.11. Biểu đồ tuần tự UC10 – Gọi món](hinh-anh/so-do/SD_TuanTu__UC10.png)

### Hình 3.11. Biểu đồ tuần tự – UC10 (Gọi món)

**d) UC12 – Đổi / hủy món đã gọi (`order.js` · R2):** Tách hai nhánh `alt`: sửa số lượng/ghi chú chỉ áp dụng cho món `DaDat` (`giaoDichSua()`); hủy món bắt buộc lý do (`giaoDichHuy()`) kiểm tra trạng thái thực tế để chuyển `DaDat → DaHuy` hoặc `DangChuanBi → ChoHuy`, từ chối `409` nếu món đã xong hoặc trạng thái thay đổi, đồng thời ghi `LichSuTrangThaiMon` và phát `item:status`.

![Hình 3.12. Biểu đồ tuần tự UC12 – Đổi / hủy món](hinh-anh/so-do/SD_TuanTu__UC12.png)

### Hình 3.12. Biểu đồ tuần tự – UC12 (Đổi / hủy món)

**e) UC13 – Cập nhật trạng thái chế biến (`bep-quay.js`):** Khi Bếp/Quầy bấm *Bắt đầu làm*, *Sẵn sàng*, *Đồng ý hủy* hoặc *Từ chối*, `giaoDichDoi()` kiểm tra toàn bộ dòng món thuộc đúng `NoiCheBien` và đúng trạng thái kỳ vọng trước khi ghi (`WHERE TrangThai = cũ`), ghi lịch sử và phát `item:status` sang phục vụ phụ trách.

![Hình 3.13. Biểu đồ tuần tự UC13 – Cập nhật trạng thái chế biến](hinh-anh/so-do/SD_TuanTu__UC13.png)

### Hình 3.13. Biểu đồ tuần tự – UC13 (Cập nhật trạng thái chế biến)

**f) UC15 – Xác nhận phục vụ món (`order.js`):** Nhận tín hiệu `item:status` (`SanSang`) qua chuông thông báo, phục vụ mang món ra và xác nhận; `giaoDichDaPhucVu()` cập nhật `UPDATE ... WHERE TrangThai = 'SanSang'`, ghi lịch sử và phát lại `item:status` để gỡ thông báo sẵn sàng.

![Hình 3.14. Biểu đồ tuần tự UC15 – Xác nhận phục vụ món](hinh-anh/so-do/SD_TuanTu__UC15.png)

### Hình 3.14. Biểu đồ tuần tự – UC15 (Xác nhận phục vụ món)

**g) UC17 – Lập và xử lý sự cố (`order.js`, `quan-ly.js`, `su-co.js` · R10, P3–P4):** Phục vụ tạo phiếu (`giaoDichLapYeuCau()`) phát `issue:new` tới Quản lý; Quản lý nhận xử lý (`DangXuLy`) rồi đóng phiếu (`giaoDichDongSuCo()`) theo 3 nhánh lớn: *Trả món / Làm lại món* (chuyển món lỗi thành `TraLai`, tạo phiếu order mới nếu làm lại), *Giảm giá cho bàn 1–100%* (gọi `su-co.js`, tự áp vào hóa đơn tạm chưa thu kèm `MaNVDuyetGiam` và đồng bộ ghi chú sang màn Thu ngân), hoặc *Đã xử lý tại chỗ – không bù trừ* (khóa nút *Bù sự cố* ở Thu ngân).

![Hình 3.15. Biểu đồ tuần tự UC17 – Lập và xử lý sự cố](hinh-anh/so-do/SD_TuanTu__UC17.png)

### Hình 3.15. Biểu đồ tuần tự – UC17 (Lập và xử lý sự cố)

**h) UC18 – Yêu cầu thanh toán (`order.js` · R4):** Sau khi phục vụ rà soát món và bấm gửi, `giaoDichYeuCauThanhToan()` kiểm tra lượt đang `DangPhucVu`, đếm món chưa phục vụ và món tính tiền; nếu còn món chưa xong thì trả lỗi `409/422`, hợp lệ thì chuyển đồng thời `LuotPhucVu` và mọi `Ban` của lượt sang `ChoThanhToan` rồi phát `bill:requested` tới Thu ngân và Quản lý.

![Hình 3.16. Biểu đồ tuần tự UC18 – Yêu cầu thanh toán](hinh-anh/so-do/SD_TuanTu__UC18.png)

### Hình 3.16. Biểu đồ tuần tự – UC18 (Yêu cầu thanh toán)

**i) UC19 – Thanh toán hóa đơn và đóng lượt (`thu-ngan.js`, `su-co.js` · R3, R5, R9, R10):** Khi chọn bàn chờ thanh toán, `moHoaDon()` kiểm tra ghi chú giảm sự cố (`tomTatSuCoLuot()`), mở hoặc tạo `HoaDon` tạm; hỗ trợ áp giảm giá khi chưa có khoản thu, xác nhận miễn phí `0đ` (`giaoDichMienPhi()`) nếu Quản lý chốt giảm 100%, hoặc lặp ghi nhận nhiều khoản `ThanhToan` (`giaoDichThu()`) đến khi đủ `TongTien` để khóa `DaThanhToan`, cuối cùng `giaoDichDong()` đóng lượt, cập nhật `Ban = 'ChoDon'` và phát `table:status` sang Dọn bàn.

![Hình 3.17. Biểu đồ tuần tự UC19 – Thanh toán hóa đơn và đóng lượt](hinh-anh/so-do/SD_TuanTu__UC19.png)

### Hình 3.17. Biểu đồ tuần tự – UC19 (Thanh toán hóa đơn và đóng lượt)

### 3.4.3. Hợp nhất Biểu đồ lớp phân tích BCE theo phân hệ

Từ các thông điệp gọi nhau và đường tương tác trên 9 biểu đồ tuần tự ở mục 3.4.2, nhóm tổng hợp trách nhiệm (phương thức), thuộc tính và các quan hệ kết hợp giữa `<<boundary>>`, `<<control>>` và `<<entity>>` thành **4 biểu đồ lớp phân tích BCE** theo phân hệ:

![Hình 3.18. Biểu đồ lớp phân tích BCE – Mở bàn (UC07) và Bàn giao ca (UC05)](hinh-anh/so-do/CD_Lop__BCE_Ban.png)

### Hình 3.18. Biểu đồ lớp phân tích BCE – Phân hệ Mở bàn và Bàn giao ca

![Hình 3.19. Biểu đồ lớp phân tích BCE – Gọi món, Đổi/hủy, Chuyển bàn và Yêu cầu thanh toán](hinh-anh/so-do/CD_Lop__BCE_Order.png)

### Hình 3.19. Biểu đồ lớp phân tích BCE – Phân hệ Gọi món và Phục vụ bàn

![Hình 3.20. Biểu đồ lớp phân tích BCE – Chế biến Bếp/Quầy và Thanh toán Thu ngân](hinh-anh/so-do/CD_Lop__BCE_BepThuNgan.png)

### Hình 3.20. Biểu đồ lớp phân tích BCE – Phân hệ Chế biến Bếp/Quầy và Thu ngân

![Hình 3.21. Biểu đồ lớp phân tích BCE – Xử lý sự cố, Thực đơn và Báo cáo Quản lý](hinh-anh/so-do/CD_Lop__BCE_QuanLy.png)

### Hình 3.21. Biểu đồ lớp phân tích BCE – Phân hệ Quản lý (Sự cố, Thực đơn, Báo cáo)

Toàn bộ các mô hình logic ở Chương 3 (trạng thái, ER khái niệm, kiến trúc 4 tầng, 9 biểu đồ tuần tự và 5 biểu đồ lớp) là đầu vào trực tiếp để chuyển đổi sang đặc tả vật lý tại **Chương 4 – Thiết kế hệ thống**.
