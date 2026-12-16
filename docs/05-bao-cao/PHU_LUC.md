# PHỤ LỤC

> Tập hợp đầy đủ các biểu đồ hoạt động nghiệp vụ bổ sung (Phụ lục A), đặc tả ngắn 16 Use Case còn lại (Phụ lục B) và từ điển dữ liệu chi tiết 17 bảng khớp `database/schema.sql` (Phụ lục C), giúp phần thân 6 chương báo cáo gọn gàng mà vẫn đầy đủ toàn bộ hồ sơ mô hình hóa.

---

## PHỤ LỤC A. 12 BIỂU ĐỒ HOẠT ĐỘNG NGHIỆP VỤ BỔ SUNG

*(5 nghiệp vụ trọng tâm NV04, NV05, NV07, NV13, NV14 và quy trình tổng thể NV00 đã trình bày tại mục 2.2 Chương 2.)*

### A.1. NV01 – Nhận ca và khu vực phụ trách

![Hình A.1. Biểu đồ hoạt động NV01 – Nhận ca](hinh-anh/so-do/NV01_NhanCa.png)

### Hình A.1. Biểu đồ hoạt động NV01 – Nhận ca

### A.2. NV02 – Đón khách và bố trí bàn

![Hình A.2. Biểu đồ hoạt động NV02 – Đón khách](hinh-anh/so-do/NV02_DonKhach.png)

### Hình A.2. Biểu đồ hoạt động NV02 – Đón khách và bố trí bàn

### A.3. NV03 – Giới thiệu thực đơn

![Hình A.3. Biểu đồ hoạt động NV03 – Giới thiệu thực đơn](hinh-anh/so-do/NV03_GioiThieu.png)

### Hình A.3. Biểu đồ hoạt động NV03 – Giới thiệu thực đơn

### A.4. NV06 – Món không thể phục vụ (Hết món)

![Hình A.4. Biểu đồ hoạt động NV06 – Hết món](hinh-anh/so-do/NV06_HetMon.png)

### Hình A.4. Biểu đồ hoạt động NV06 – Báo hết món

### A.5. NV08 – Chăm sóc bàn

![Hình A.5. Biểu đồ hoạt động NV08 – Chăm sóc bàn](hinh-anh/so-do/NV08_ChamSoc.png)

### Hình A.5. Biểu đồ hoạt động NV08 – Chăm sóc bàn

### A.6. NV09 – Gọi bổ sung món

![Hình A.6. Biểu đồ hoạt động NV09 – Gọi thêm](hinh-anh/so-do/NV09_GoiThem.png)

### Hình A.6. Biểu đồ hoạt động NV09 – Gọi bổ sung món

### A.7. NV10 – Thay đổi và hủy món

![Hình A.7. Biểu đồ hoạt động NV10 – Đổi và hủy món](hinh-anh/so-do/NV10_DoiHuyMon.png)

### Hình A.7. Biểu đồ hoạt động NV10 – Thay đổi và hủy món

### A.8. NV11 – Xử lý sự cố phục vụ

![Hình A.8. Biểu đồ hoạt động NV11 – Xử lý sự cố](hinh-anh/so-do/NV11_SuCo.png)

### Hình A.8. Biểu đồ hoạt động NV11 – Xử lý sự cố phục vụ

### A.9. NV12 – Quản lý nhiều bàn (Ưu tiên)

![Hình A.9. Biểu đồ hoạt động NV12 – Quản lý nhiều bàn](hinh-anh/so-do/NV12_NhieuBan.png)

### Hình A.9. Biểu đồ hoạt động NV12 – Quản lý nhiều bàn

### A.10. NV15 – Kết thúc và giải phóng bàn

![Hình A.10. Biểu đồ hoạt động NV15 – Kết thúc bàn](hinh-anh/so-do/NV15_KetThucBan.png)

### Hình A.10. Biểu đồ hoạt động NV15 – Kết thúc và giải phóng bàn

### A.11. NV16 – Bàn giao dọn bàn

![Hình A.11. Biểu đồ hoạt động NV16 – Dọn bàn](hinh-anh/so-do/NV16_DonBan.png)

### Hình A.11. Biểu đồ hoạt động NV16 – Bàn giao dọn bàn

### A.12. NV17 – Bàn giao và kết thúc ca

![Hình A.12. Biểu đồ hoạt động NV17 – Bàn giao ca](hinh-anh/so-do/NV17_BanGiaoCa.png)

### Hình A.12. Biểu đồ hoạt động NV17 – Bàn giao và kết thúc ca

---

## PHỤ LỤC B. ĐẶC TẢ NGẮN 16 USE CASE CÒN LẠI

*(8 Use Case cốt lõi `UC05`, `UC07`, `UC10`, `UC12`, `UC13`, `UC15`, `UC18`, `UC19` đã đặc tả chi tiết tại mục 2.4.3 Chương 2.)*

| UC | Tiền điều kiện | Luồng chính | Hậu điều kiện | Thay thế / ngoại lệ |
| --- | --- | --- | --- | --- |
| **UC01** Đăng nhập | Có tài khoản | Nhập tên, mật khẩu → hệ thống kiểm tra → chuyển tới màn hình theo vai trò | Có phiên đăng nhập | Sai thông tin hoặc nhân viên `NghiViec`: từ chối bằng một câu chung. Đăng xuất: hủy phiên |
| **UC02** Quản lý món | – | Xem danh sách (kèm ảnh món) → thêm hoặc sửa món, tải/đổi ảnh → kiểm tra → lưu | Thực đơn và ảnh món cập nhật | Giá nguyên dương. Không xóa món, ngừng bán bằng `ConPhucVu = 0`. Sửa giá không đổi món đã gọi (R9). Ảnh lưu tĩnh `public/images/mon/mon-<MaMon>.jpg`. Báo hết món chuyển dòng `DaDat` thành `KhongPhucVu` (R8) |
| **UC03** Phân công ca | Có ca, khu, nhân viên đang làm | Chọn tuần → xem lịch thứ Hai–Chủ nhật kèm số chỗ trống → chọn nhân viên/ngày → gán ca (phục vụ chọn thêm khu) → lưu ngay | Mỗi ca làm là 1 dòng `PhanCong` | Trùng (MaNV, MaCa, NgayLam): cập nhật dòng cũ. Ngày đã qua chỉ xem. Thu ngân, dọn bàn không gắn khu. Chép lịch tuần trước khi tuần mới chưa có phân công (D14) |
| **UC04** Nhận ca | Đã được phân công | Đăng nhập → xem khu được giao, sơ đồ bàn và ghi chú bàn giao ca trước | Không đổi dữ liệu | Chưa được phân công: thông báo liên hệ quản lý |
| **UC06** Xem sơ đồ / dashboard bàn | – | Chọn khu → xem trạng thái, số khách, thời gian ngồi; tab ưu tiên xếp theo mức khẩn cấp | Không đổi dữ liệu | Thứ tự: có món sẵn sàng > có sự cố > món chờ > 15 phút > còn lại. Bàn gộp hiện huy hiệu `Gộp 3+4`. Quản lý thấy "Ca hiện tại" |
| **UC08** Chuyển bàn | Lượt `DangPhucVu`; bàn đích `Trong`, đủ ghế | Chọn lượt → chọn bàn đích → đóng dòng bàn cũ (`DenLuc`), thêm dòng bàn mới | Món đi theo lượt; bàn đích `CoKhach`; bàn cũ `ChoDon` | Phục vụ chỉ chuyển cùng khu được giao (P6); quản lý chuyển mọi khu; bàn đích vừa có người báo lỗi ghi đè |
| **UC09** Dọn bàn | Có bàn `ChoDon` | Xem danh sách bàn chờ dọn kèm thời gian chờ → bấm *Đã dọn* | Bàn chuyển `Trong` | Bàn gộp xác nhận từng bàn |
| **UC11** Gọi thêm | Lượt `DangPhucVu` | Chọn nút `+1 cốc` hoặc mở menu gọi thêm → gửi | Thêm `PhieuOrder` vào cùng lượt, tự định tuyến món | Món đã hết: từ chối. Bàn đang `ChoThanhToan` chưa có khoản thu: mở lại trước (R11) |
| **UC14** Báo hết món | Món đang `ConPhucVu = 1` | Chọn món → *Hết món* → xác nhận | `ConPhucVu = 0`; dòng `DaDat` chuyển `KhongPhucVu`; phát `item:unavailable` | Bếp, Quầy chỉ báo món thuộc bộ phận mình; mở bán lại khi có hàng; món đang làm/đã xong giữ nguyên |
| **UC16** Ghi nhận yêu cầu chăm sóc | Lượt đang mở | Chọn bàn → nhập yêu cầu phát sinh → lưu → làm xong đánh dấu | `YeuCauSuCo` loại `ChamSoc`: `Moi → DaXuLy` | Yêu cầu có tính tiền thực hiện qua gọi thêm (UC11) |
| **UC17** Xử lý sự cố | Lượt đang mở | Phục vụ lập phiếu (loại, nội dung, món liên quan) → Quản lý nhận (`DangXuLy`) → chọn phương án (làm lại / trả món / giảm giá tự nhập 1–100% / xử lý tại chỗ) → đóng (`DaXuLy`) | Đồng bộ `CachXuLy` sang Phục vụ; nếu giảm giá thì hiện ghi chú từ Quản lý ở Thu ngân và tự áp vào hóa đơn kèm `MaNVDuyetGiam` | Trả món chuyển `SanSang`/`DaPhucVu → TraLai`; làm lại gọi phiếu mới tính tiền (P3); chốt *"không bù trừ"* khóa nút *Bù sự cố* ở Thu ngân |
| **UC20** Đóng lượt | Hóa đơn `DaThanhToan` (R5) hoặc khách bỏ về chưa có khoản thu | Thu ngân/Quản lý chọn lượt → *Đóng lượt* → xác nhận | Lượt `DaDong`, ghi `GioRa`, cập nhật `DenLuc`, bàn → `ChoDon` | Khách bỏ về (chỉ Quản lý): bắt buộc lý do → lượt `BoVe`, hủy món chưa phục vụ & hóa đơn tạm, ghi phiếu sự cố thất thoát (P7) |
| **UC21** Xem báo cáo thống kê | – | Chọn kỳ ngày/tuần/tháng/quý/năm → xem doanh thu, top 5 món, sản lượng bia, món hủy/trả | Không đổi dữ liệu | Chỉ tính hóa đơn `DaThanhToan`; hỗ trợ xuất CSV đúng kỳ đang xem (N14) |
| **UC22** Quản lý nhân viên và tài khoản | – | Thêm/sửa nhân viên, cấp tài khoản, gán vai trò, khóa/mở (`DangLam`/`NghiViec`), đặt lại mật khẩu | Hồ sơ & tài khoản cập nhật; mật khẩu băm bcrypt | Trùng `TenDangNhap` từ chối; không xóa nhân viên; không tự khóa chính mình |
| **UC24** Xem tổng kết thu theo ca | – | Chọn ngày, ca → xem số hóa đơn, tiền mặt, chuyển khoản và từng khoản thu | Không đổi dữ liệu | Thu ngân xem két cá nhân; Quản lý xem tổng hợp toàn quán kèm cột *Thu ngân* |
| **UC25** Theo dõi tổng quan hoạt động quán | – | Mở `/quan-ly` → xem thống kê bàn theo trạng thái/3 khu, nhân sự trực ca, lượt đang mở, sự cố mới và thực thu ngày | Không đổi dữ liệu | Chỉ đọc dữ liệu thời gian thực phục vụ điều hành |
| *(**UC23** Quản lý danh mục)* | *Chưa cài đặt (N10)* | *Định hướng mở rộng: thêm/sửa tên, thứ tự, nơi chế biến* | *Ngoài phạm vi cài đặt* | *Ghi nhận tại mục Hạn chế & Hướng phát triển (Chương 6)* |

### Bảng B.1. Đặc tả ngắn 16 Use Case còn lại (và ghi chú UC23 ngoài phạm vi)

---

## PHỤ LỤC C. TỪ ĐIỂN DỮ LIỆU CHI TIẾT (17 BẢNG)

Khớp 100% với tệp [`database/schema.sql`](../../database/schema.sql) và mô hình quan hệ tại mục 4.2 (Chương 4).

### 1. KhuVuc

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaKV` | `INTEGER` | `PK` | Mã khu vực |
| `TenKV` | `TEXT` | `NOT NULL`, `UNIQUE` | Tên khu vực (Trong nhà, Tầng 2, Vỉa hè) |
| `MoTa` | `TEXT` | `NULL` | Mô tả bổ sung |

### 2. Ban

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaBan` | `INTEGER` | `PK` | Mã bàn |
| `SoBan` | `INTEGER` | `NOT NULL`, `UNIQUE` | Số bàn hiển thị (1–30) |
| `SoGhe` | `INTEGER` | `NOT NULL`, `CHECK (SoGhe > 0)` | Số ghế ngồi tiêu chuẩn |
| `TrangThai` | `TEXT` | `NOT NULL`, `DEFAULT 'Trong'`, `CHECK IN ('Trong','CoKhach','ChoThanhToan','ChoDon')` | Trạng thái hiện tại của bàn |
| `MaKV` | `INTEGER` | `NOT NULL`, `FK → KhuVuc(MaKV)` | Khu vực chứa bàn |

### 3. NhanVien

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaNV` | `INTEGER` | `PK` | Mã nhân viên |
| `HoTen` | `TEXT` | `NOT NULL` | Họ và tên |
| `SDT` | `TEXT` | `NULL` | Số điện thoại liên hệ |
| `VaiTro` | `TEXT` | `NOT NULL`, `CHECK IN ('PhucVu','Bep','Quay','ThuNgan','DonBan','QuanLy')` | Vai trò phân quyền |
| `NgayVaoLam` | `TEXT` | `NULL` | Ngày vào làm (`YYYY-MM-DD`) |
| `TrangThai` | `TEXT` | `NOT NULL`, `DEFAULT 'DangLam'`, `CHECK IN ('DangLam','NghiViec')` | Trạng thái làm việc |

### 4. TaiKhoan

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `TenDangNhap` | `TEXT` | `PK` | Tên đăng nhập duy nhất |
| `MatKhauHash` | `TEXT` | `NOT NULL` | Mật khẩu băm bcrypt |
| `MaNV` | `INTEGER` | `NOT NULL`, `UNIQUE`, `FK → NhanVien(MaNV)` | Nhân viên sở hữu tài khoản (1–1) |

### 5. CaLamViec

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaCa` | `INTEGER` | `PK` | Mã ca làm việc |
| `TenCa` | `TEXT` | `NOT NULL` | Tên ca (Ca chiều, Ca tối) |
| `GioBatDau` | `TEXT` | `NOT NULL` | Giờ bắt đầu (`HH:MM`) |
| `GioKetThuc` | `TEXT` | `NOT NULL` | Giờ kết thúc (`HH:MM`) |

### 6. PhanCong

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaNV` | `INTEGER` | `PK`, `FK → NhanVien(MaNV)` | Nhân viên được phân ca |
| `MaCa` | `INTEGER` | `PK`, `FK → CaLamViec(MaCa)` | Ca làm việc |
| `NgayLam` | `TEXT` | `PK` | Ngày làm việc (`YYYY-MM-DD`) |
| `MaKV` | `INTEGER` | `NULL`, `FK → KhuVuc(MaKV)` | Khu vực trực (bắt buộc với Phục vụ; Thu ngân & Dọn bàn để trống) |

### 7. BanGiaoCa

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaBG` | `INTEGER` | `PK` | Mã phiếu bàn giao ca |
| `MaNVGiao` | `INTEGER` | `NOT NULL`, `FK → NhanVien(MaNV)`, `CHECK (MaNVGiao <> MaNVNhan)` | Nhân viên bàn giao |
| `MaNVNhan` | `INTEGER` | `NOT NULL`, `FK → NhanVien(MaNV)` | Nhân viên nhận ca |
| `MaCa` | `INTEGER` | `NOT NULL`, `FK → CaLamViec(MaCa)` | Ca bàn giao |
| `NgayLam` | `TEXT` | `NOT NULL` | Ngày bàn giao |
| `ThoiGian` | `TEXT` | `NOT NULL`, `DEFAULT datetime('now','localtime')` | Thời điểm thực hiện |
| `GhiChu` | `TEXT` | `NULL` | Ghi chú kèm danh sách bàn được giao |

### 8. DanhMuc

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaDM` | `INTEGER` | `PK` | Mã danh mục |
| `TenDM` | `TEXT` | `NOT NULL`, `UNIQUE` | Tên danh mục món |
| `ThuTu` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Thứ tự sắp xếp trên thực đơn |
| `NoiCheBien` | `TEXT` | `NOT NULL`, `CHECK IN ('Bep','Quay')` | Bộ phận tiếp nhận chế biến |

### 9. MonAn

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaMon` | `INTEGER` | `PK` | Mã món |
| `TenMon` | `TEXT` | `NOT NULL` | Tên món ăn / đồ uống |
| `MaDM` | `INTEGER` | `NOT NULL`, `FK → DanhMuc(MaDM)` | Danh mục chứa món |
| `DonGia` | `INTEGER` | `NOT NULL`, `CHECK (DonGia > 0)` | Đơn giá niêm yết hiện tại (VNĐ) |
| `DonViTinh` | `TEXT` | `NOT NULL` | Đơn vị tính (cốc, ca, tháp, đĩa, nồi…) |
| `ConPhucVu` | `INTEGER` | `NOT NULL`, `DEFAULT 1`, `CHECK IN (0,1)` | Trạng thái còn bán (`1`) / hết hàng (`0`) |
| `LaMonDacBiet` | `INTEGER` | `NOT NULL`, `DEFAULT 0`, `CHECK IN (0,1)` | Đánh dấu món đặc biệt của quán |
| `ThoiGianCheBien` | `INTEGER` | `NULL`, `CHECK (ThoiGianCheBien >= 0)` | Thời gian chế biến dự kiến (phút) |

### 10. LuotPhucVu

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaLuot` | `INTEGER` | `PK` | Mã lượt phục vụ |
| `MaNV` | `INTEGER` | `NOT NULL`, `FK → NhanVien(MaNV)` | Nhân viên phục vụ đang phụ trách |
| `SoKhach` | `INTEGER` | `NOT NULL`, `CHECK (SoKhach > 0)` | Số khách của nhóm |
| `GioVao` | `TEXT` | `NOT NULL`, `DEFAULT datetime('now','localtime')` | Thời điểm mở bàn |
| `GioRa` | `TEXT` | `NULL` | Thời điểm đóng lượt |
| `TrangThai` | `TEXT` | `NOT NULL`, `DEFAULT 'DangPhucVu'`, `CHECK IN ('DangPhucVu','ChoThanhToan','DaThanhToan','DaDong','BoVe')` | Trạng thái lượt phục vụ |

### 11. LuotPhucVu_Ban

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaLuot` | `INTEGER` | `PK`, `FK → LuotPhucVu(MaLuot)` | Mã lượt phục vụ |
| `MaBan` | `INTEGER` | `PK`, `FK → Ban(MaBan)` | Mã bàn thuộc lượt (partial unique index khi `DenLuc IS NULL`) |
| `TuLuc` | `TEXT` | `NOT NULL`, `DEFAULT datetime('now','localtime')` | Thời điểm bắt đầu ngồi bàn |
| `DenLuc` | `TEXT` | `NULL` | Thời điểm rời bàn (khi chuyển bàn hoặc đóng lượt) |

### 12. PhieuOrder

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaOrder` | `INTEGER` | `PK` | Mã phiếu gọi món |
| `MaLuot` | `INTEGER` | `NOT NULL`, `FK → LuotPhucVu(MaLuot)` | Lượt phục vụ được gọi món |
| `MaNV` | `INTEGER` | `NOT NULL`, `FK → NhanVien(MaNV)` | Nhân viên lập phiếu |
| `ThoiGian` | `TEXT` | `NOT NULL`, `DEFAULT datetime('now','localtime')` | Thời điểm gửi phiếu |

### 13. ChiTietOrder

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaOrder` | `INTEGER` | `PK`, `FK → PhieuOrder(MaOrder)` | Mã phiếu order |
| `STT` | `INTEGER` | `PK`, `CHECK (STT > 0)` | Số thứ tự dòng trong phiếu |
| `MaMon` | `INTEGER` | `NOT NULL`, `FK → MonAn(MaMon)` | Món được gọi |
| `SoLuong` | `INTEGER` | `NOT NULL`, `CHECK (SoLuong > 0)` | Số lượng gọi |
| `DonGiaBan` | `INTEGER` | `NOT NULL`, `CHECK (DonGiaBan > 0)` | Đơn giá chốt tại thời điểm gọi (R9) |
| `GhiChu` | `TEXT` | `NULL` | Ghi chú chế biến ("ít cay", "không đá"…) |
| `NoiCheBien` | `TEXT` | `NOT NULL`, `CHECK IN ('Bep','Quay')` | Nơi chế biến chốt tại thời điểm gọi |
| `TrangThai` | `TEXT` | `NOT NULL`, `DEFAULT 'DaDat'`, `CHECK IN ('DaDat','DangChuanBi','SanSang','DaPhucVu','ChoHuy','DaHuy','KhongPhucVu','TraLai')` | Trạng thái hiện hành của món |
| `LyDo` | `TEXT` | `NULL` | Lý do hủy / từ chối / trả lại gần nhất |

### 14. LichSuTrangThaiMon

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaLS` | `INTEGER` | `PK` | Mã bản ghi nhật ký |
| `MaOrder` | `INTEGER` | `NOT NULL`, `FK (MaOrder, STT) → ChiTietOrder` | Phiếu order của dòng món |
| `STT` | `INTEGER` | `NOT NULL`, `FK (MaOrder, STT) → ChiTietOrder` | Số thứ tự dòng món |
| `TrangThaiCu` | `TEXT` | `NULL`, `CHECK` (8 trạng thái món) | Trạng thái trước khi đổi (`NULL` lúc mới đặt) |
| `TrangThaiMoi` | `TEXT` | `NOT NULL`, `CHECK` (8 trạng thái món) | Trạng thái sau khi đổi |
| `ThoiDiem` | `TEXT` | `NOT NULL`, `DEFAULT datetime('now','localtime')` | Thời điểm thay đổi |
| `MaNV` | `INTEGER` | `NOT NULL`, `FK → NhanVien(MaNV)` | Nhân viên thực hiện thao tác |
| `LyDo` | `TEXT` | `NULL` | Lý do thao tác (nếu có) |

### 15. YeuCauSuCo

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaYC` | `INTEGER` | `PK` | Mã yêu cầu / phiếu sự cố |
| `MaLuot` | `INTEGER` | `NOT NULL`, `FK → LuotPhucVu(MaLuot)` | Lượt phục vụ phát sinh |
| `MaOrder` | `INTEGER` | `NULL`, `FK (MaOrder, STT) → ChiTietOrder`, `CHECK ((MaOrder IS NULL) = (STT IS NULL))` | Phiếu chứa món bị sự cố (nếu có) |
| `STT` | `INTEGER` | `NULL`, `FK (MaOrder, STT) → ChiTietOrder` | Số thứ tự món bị sự cố (nếu có) |
| `Loai` | `TEXT` | `NOT NULL`, `CHECK IN ('ChamSoc','SaiMon','ThieuMon','Cham','ChatLuong','Khac')` | Phân loại chăm sóc hoặc sự cố |
| `NoiDung` | `TEXT` | `NOT NULL` | Nội dung mô tả chi tiết |
| `TrangThai` | `TEXT` | `NOT NULL`, `DEFAULT 'Moi'`, `CHECK IN ('Moi','DangXuLy','DaXuLy')` | Trạng thái xử lý |
| `MaNVTao` | `INTEGER` | `NOT NULL`, `FK → NhanVien(MaNV)` | Nhân viên tạo phiếu |
| `MaNVXuLy` | `INTEGER` | `NULL`, `FK → NhanVien(MaNV)` | Nhân viên xử lý / đóng phiếu |
| `TGTao` | `TEXT` | `NOT NULL`, `DEFAULT datetime('now','localtime')` | Thời điểm tạo |
| `TGXuLy` | `TEXT` | `NULL` | Thời điểm đóng phiếu |
| `CachXuLy` | `TEXT` | `NULL` | Phương án xử lý (kèm mức % giảm giá nếu có) |

### 16. HoaDon

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaHD` | `INTEGER` | `PK` | Mã hóa đơn |
| `MaLuot` | `INTEGER` | `NOT NULL`, `FK → LuotPhucVu(MaLuot)` | Lượt phục vụ được tính tiền |
| `MaNVThuNgan` | `INTEGER` | `NOT NULL`, `FK → NhanVien(MaNV)` | Nhân viên lập hóa đơn |
| `ThoiGianLap` | `TEXT` | `NOT NULL`, `DEFAULT datetime('now','localtime')` | Thời điểm lập hóa đơn |
| `TamTinh` | `INTEGER` | `NOT NULL`, `CHECK (TamTinh >= 0)` | Tổng tiền các món tính tiền (R3) |
| `GiamGia` | `INTEGER` | `NOT NULL`, `DEFAULT 0`, `CHECK (GiamGia >= 0)` | Số tiền giảm giá (VNĐ) |
| `LyDoGiam` | `TEXT` | `NULL` | Lý do giảm giá cố định |
| `MaNVDuyetGiam` | `INTEGER` | `NULL`, `FK → NhanVien(MaNV)` | Mã Quản lý chốt mức giảm sự cố 1–100% (`NULL` nếu Thu ngân tự giảm ≤ 10%) |
| `PhuThu` | `INTEGER` | `NOT NULL`, `DEFAULT 0`, `CHECK (PhuThu >= 0)` | Khoản phụ thu (mặc định 0) |
| `TongTien` | `INTEGER` | `NOT NULL`, `CHECK (TongTien >= 0)` | Tổng tiền phải thu (`TamTinh - GiamGia + PhuThu`) |
| `TrangThai` | `TEXT` | `NOT NULL`, `DEFAULT 'ChuaThanhToan'`, `CHECK IN ('ChuaThanhToan','DaThanhToan','DaHuy')` | Trạng thái hóa đơn |

### 17. ThanhToan

| Cột | Kiểu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `MaTT` | `INTEGER` | `PK` | Mã khoản thanh toán |
| `MaHD` | `INTEGER` | `NOT NULL`, `FK → HoaDon(MaHD)` | Hóa đơn được thanh toán |
| `PhuongThuc` | `TEXT` | `NOT NULL`, `CHECK IN ('TienMat','ChuyenKhoan')` | Phương thức thanh toán |
| `SoTien` | `INTEGER` | `NOT NULL`, `CHECK (SoTien > 0)` | Số tiền ghi nhận vào hóa đơn (VNĐ) |
| `TienKhachDua` | `INTEGER` | `NULL`, `CHECK (TienKhachDua >= 0)` | Tiền mặt khách đưa (nếu trả tiền mặt) |
| `TienThua` | `INTEGER` | `NULL`, `CHECK (TienThua >= 0)` | Tiền thừa trả khách (`TienKhachDua - SoTien`) |
| `ThoiGian` | `TEXT` | `NOT NULL`, `DEFAULT datetime('now','localtime')` | Thời điểm ghi nhận thanh toán |
| `MaNV` | `INTEGER` | `NOT NULL`, `FK → NhanVien(MaNV)` | Nhân viên thu tiền |
