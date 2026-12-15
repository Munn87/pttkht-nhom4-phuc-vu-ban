# ĐẶC TẢ USE CASE – HỆ THỐNG QUẢN LÝ PHỤC VỤ BÀN NHÀ HÀNG BIA HƠI

**Nhóm 4 – BTL PTTKHT (MI3120)** · Task M1.7 · Dùng cho Chương 4 của báo cáo

Tài liệu liên quan: [Kế hoạch](../00-ke-hoach/KE_HOACH_BTL.md) (luật R1–R11 ở mục 1.5, bảng use case ở mục 4) · [Khảo sát nghiệp vụ](../01-khao-sat/KHAO_SAT_NGHIEP_VU.md) (tình huống T1–T24)
Biểu đồ: [`UC_TongQuat`](UC_TongQuat.drawio) · [`UC_PhucVu`](UC_PhucVu.drawio) · [`UC_BepQuay`](UC_BepQuay.drawio) · [`UC_ThuNgan_DonBan`](UC_ThuNgan_DonBan.drawio) · [`UC_QuanLy`](UC_QuanLy.drawio)

---

## 0. Quy ước

- Mọi use case trừ UC01 có chung tiền điều kiện **"người dùng đã đăng nhập đúng vai trò"**, nên không lặp lại ở từng bảng.
- Server kiểm tra vai trò ở mọi thao tác. Phục vụ chỉ thao tác bàn thuộc khu được phân công; quản lý thao tác được tất cả (R6).
- Quản lý làm được mọi thao tác của phục vụ, kể cả ở use case chỉ ghi tác nhân Phục vụ.
- 🟨 = phần "nên có", chỉ làm sau khi xong phần bắt buộc.
- Mọi thao tác ghi nhiều bảng nằm trong một transaction. Khi đổi trạng thái, server kiểm tra trạng thái cũ; nếu đã bị người khác đổi thì báo **"Dữ liệu đã thay đổi, vui lòng tải lại"** và không ghi gì (gọi tắt là **lỗi ghi đè**).
- Mỗi lần món đổi trạng thái ghi một dòng `LichSuTrangThaiMon`.
- Ký hiệu luồng: **A** = luồng thay thế, **E** = ngoại lệ. Số đi kèm là bước của luồng chính (A3a rẽ ra từ bước 3).

### 0.1. Các điểm đã chốt được áp dụng

Các quyết định đầy đủ nằm ở mục 6 của kế hoạch (chốt ngày 05/12; D14 chốt ngày 08/12).

| Mã | Quyết định | Use case bị ảnh hưởng |
| --- | --- | --- |
| D1, D2 | Bàn giao ca không cần người nhận xác nhận; danh sách lượt được giao ghi vào `BanGiaoCa.GhiChu` | UC05 |
| D5 | Thông báo món sẵn sàng gửi cho phục vụ phụ trách lượt | UC13, UC15 |
| D6, P1 | Còn món chưa phục vụ thì cảnh báo; phải chờ xong hoặc hủy hết mới yêu cầu thanh toán được | UC18 |
| D7 | Thu ngân tự giảm tối đa 10% tạm tính; riêng giảm giá bù sự cố theo % tùy nhập (1–100%) do Quản lý chốt trực tiếp trên phiếu sự cố (UC17), hệ thống lưu `HoaDon.MaNVDuyetGiam` và tự đồng bộ kèm ghi chú sang Thu ngân (cập nhật 15/12) | UC17, UC19 |
| D8 | Một lượt chỉ có một hóa đơn chưa hủy | UC19 |
| D9 | Người đóng phiếu sự cố chọn "Trả món"; giảm giá bù ghi ở hóa đơn | UC17 |
| D10 | Không hủy hóa đơn đã thanh toán, kể cả quản lý | UC19 |
| D11 | Các bàn gộp trong một lượt đổi trạng thái cùng nhau | UC07, UC09, UC20 |
| D13 | `NhanVien.TrangThai` là `DangLam` hoặc `NghiViec` | UC01, UC22 |
| D14 | Phân công ca bằng lịch tuần do quản lý nhập thẳng, cho phục vụ, thu ngân, dọn bàn | UC03 |
| P2 | Không mở lại bàn khi hóa đơn đã có khoản thanh toán | UC18 |
| P3 | Món lỗi chuyển `TraLai`, món làm lại gọi phiếu mới và tính tiền | UC17 |
| P4 | Món `SanSang` khách không muốn nữa: xử lý qua phiếu sự cố | UC12, UC17 |
| P5 | Chuyển bàn: bàn cũ `ChoDon` | UC08 |
| P6 | Chuyển bàn chỉ khi lượt đang phục vụ, từng bàn một, đủ ghế; phục vụ chỉ sang bàn cùng khu được phân công | UC08 |
| P7 | Khách bỏ về: lý do và tiền thất thoát ghi phiếu sự cố `Khac` đã xử lý; hủy món chưa xong và hóa đơn tạm; hóa đơn đã có khoản thu thì không cho | UC20 |

---

## 1. Danh sách use case

| UC | Tên | Tác nhân | Mức đặc tả |
| --- | --- | --- | --- |
| UC01 | Đăng nhập | Tất cả | Ngắn |
| UC02 | Quản lý món | Quản lý (bật/tắt: thêm Bếp, Quầy) | Ngắn |
| UC03 | Phân công ca | Quản lý | Ngắn |
| UC04 | Nhận ca | Phục vụ | Ngắn |
| **UC05** | Bàn giao ca | Phục vụ, Quản lý | **Chi tiết** |
| UC06 | Xem sơ đồ / dashboard bàn | Phục vụ, Quản lý | Ngắn |
| **UC07** | Mở bàn | Phục vụ | **Chi tiết** |
| UC08 | Chuyển bàn 🟨 | Phục vụ | Ngắn |
| UC09 | Dọn bàn | Dọn bàn | Ngắn |
| **UC10** | Gọi món | Phục vụ | **Chi tiết** |
| UC11 | Gọi thêm | Phục vụ | Ngắn |
| **UC12** | Đổi / hủy món | Phục vụ, Bếp, Quầy | **Chi tiết** |
| **UC13** | Cập nhật trạng thái chế biến | Bếp, Quầy | **Chi tiết** |
| UC14 | Báo hết món | Bếp, Quầy | Ngắn |
| **UC15** | Xác nhận phục vụ món | Phục vụ | **Chi tiết** |
| UC16 | Ghi nhận yêu cầu chăm sóc | Phục vụ | Ngắn |
| UC17 | Xử lý sự cố | Phục vụ, Quản lý | Ngắn |
| **UC18** | Yêu cầu thanh toán | Phục vụ | **Chi tiết** |
| **UC19** | Thanh toán hóa đơn | Thu ngân, Quản lý | **Chi tiết** |
| UC20 | Đóng lượt | Thu ngân, Quản lý | Ngắn |
| UC21 | Xem báo cáo thống kê | Quản lý | Ngắn |
| UC22 | Quản lý nhân viên và tài khoản 🟨 | Quản lý | Ngắn |
| UC24 | Xem tổng kết thu theo ca 🟨 | Thu ngân, Quản lý | Ngắn |
| UC25 | Theo dõi tổng quan hoạt động quán | Quản lý | Ngắn |
| *(UC23)* | *Quản lý danh mục 🟨 (chưa cài đặt – N10, chuyển Hướng phát triển)* | *Quản lý* | *Ngoài phạm vi cài đặt* |

---

## 2. Đặc tả chi tiết

### UC05 – Bàn giao ca

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ (chính); Quản lý (làm thay) |
| **Nghiệp vụ / chức năng** | NV17 · 3.3 |
| **Mô tả** | Chuyển các lượt còn dở sang người của ca sau |
| **Tiền điều kiện** | Người giao đang trong ca; có người nhận là phục vụ đang làm việc, được phân công ca này hoặc ca sau của hôm nay |
| **Hậu điều kiện** | Mọi lượt chưa đóng của người giao đổi người phụ trách sang người nhận; có một dòng `BanGiaoCa` |

#### Luồng chính

1. Phục vụ chọn "Bàn giao ca".
2. Hệ thống liệt kê các lượt đang mở mình phụ trách, món chưa phục vụ và hóa đơn chưa thanh toán.
3. Phục vụ chọn người nhận.
4. Phục vụ nhập ghi chú và xác nhận.
5. Hệ thống đổi `LuotPhucVu.MaNV` của các lượt sang người nhận.
6. Hệ thống ghi `BanGiaoCa`, đưa danh sách bàn được giao vào ghi chú.
7. Người nhận thấy các bàn và ghi chú khi nhận ca (UC04).

#### Luồng thay thế

- **A1a – Quản lý làm thay:** nhân viên nghỉ đột xuất, quản lý chọn người giao rồi thực hiện từ bước 2.
- **A2a – Không còn việc dở:** phục vụ chỉ ghi chú cho ca sau.

#### Ngoại lệ

- **E3a:** chọn chính người giao, người không làm việc, hoặc người chưa được phân công ca này / ca sau (nhận cũng không thao tác được bàn, R6) → không cho xác nhận. Người nhận khác khu với bàn được giao thì chỉ cảnh báo.
- **E5a:** danh sách lượt đã thay đổi sau bước 2 → lỗi ghi đè, xem lại danh sách.

**Dữ liệu:** `LuotPhucVu`, `BanGiaoCa`; đọc `ChiTietOrder`, `HoaDon` · **Luật:** R7

---

### UC07 – Mở bàn

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ (chính); Quản lý |
| **Nghiệp vụ / chức năng** | NV02 · 4.3 |
| **Mô tả** | Tạo lượt phục vụ cho một nhóm khách mới, gắn với một hoặc nhiều bàn |
| **Tiền điều kiện** | Phục vụ được phân công khu trong ca hiện tại (quản lý không cần); có ít nhất một bàn `Trong` |
| **Hậu điều kiện** | Có một `LuotPhucVu` trạng thái `DangPhucVu` do người mở phụ trách; mỗi bàn được chọn có một dòng `LuotPhucVu_Ban` (`DenLuc` rỗng) và chuyển `CoKhach` |

#### Luồng chính

1. Phục vụ mở sơ đồ bàn của khu và chọn "Mở bàn".
2. Phục vụ nhập số khách.
3. Hệ thống gợi ý các bàn `Trong` đủ ghế.
4. Phục vụ chọn bàn và xác nhận.
5. Hệ thống kiểm tra quyền theo khu, trạng thái và số ghế của bàn.
6. Hệ thống tạo lượt phục vụ, gắn bàn, đổi trạng thái bàn sang `CoKhach`.
7. Hệ thống cập nhật sơ đồ bàn và chuyển tới trang của lượt vừa mở.

#### Luồng thay thế

- **A4a – Gộp bàn:** không có bàn đơn đủ ghế, hoặc nhóm khách đông: phục vụ chọn nhiều bàn, hệ thống cộng số ghế và tạo **một** lượt cho tất cả.

#### Ngoại lệ

- **E3a:** không còn đủ bàn trống trong khu → báo không có bàn phù hợp, kết thúc.
- **E2a:** số khách không phải số nguyên dương → yêu cầu nhập lại.
- **E5a:** bàn không thuộc khu được phân công → từ chối (R6).
- **E5b:** tổng số ghế nhỏ hơn số khách → yêu cầu chọn thêm bàn (R1).
- **E6a:** bàn vừa được người khác mở → lỗi ghi đè, không tạo lượt (R1, T24).

**Dữ liệu:** `LuotPhucVu`, `LuotPhucVu_Ban`, `Ban`

---

### UC10 – Gọi món

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ (chính); Bếp, Quầy nhận món |
| **Nghiệp vụ / chức năng** | NV03, NV04, NV05 · 2.3, 5.1 |
| **Mô tả** | Lập phiếu gọi món cho một lượt và gửi từng món tới đúng nơi chế biến |
| **Tiền điều kiện** | Lượt đang `DangPhucVu` (nếu đang `ChoThanhToan` thì xem UC18, luồng A-mở lại) |
| **Hậu điều kiện** | Có một `PhieuOrder` mới; mỗi món là một `ChiTietOrder` trạng thái `DaDat`, đã chốt `DonGiaBan` và `NoiCheBien`; bếp, quầy thấy món mới |
| **include** | Tra cứu thực đơn · Xác nhận lại order · Gửi và định tuyến món |
| **extend** | Chọn ghi chú nhanh (N12 🟨) |

**Luồng chính**

1. Phục vụ mở trang của bàn và chọn "Gọi món".
2. Hệ thống hiện thực đơn theo danh mục, chỉ gồm món còn phục vụ; món đặc biệt được đánh dấu.
3. Phục vụ chọn món, số lượng và ghi chú nếu có.
4. Phục vụ chọn "Xem lại".
5. Hệ thống hiện danh sách món, số lượng, ghi chú để phục vụ đọc lại cho khách.
6. Phục vụ bấm "Gửi".
7. Hệ thống lưu phiếu và các món, lấy giá hiện tại làm `DonGiaBan`, lấy `NoiCheBien` từ danh mục.
8. Hệ thống ghi lịch sử và báo món mới tới bếp, quầy (`order:new`).

**Luồng thay thế**

- **A3a – Tìm món:** phục vụ gõ tên hoặc chọn danh mục để lọc.
- **A3b – Ghi chú nhanh 🟨:** bấm nút có sẵn ("ít cay", "không đá"…) thay vì gõ.
- **A5a – Sửa trước khi gửi:** phục vụ quay lại bước 3 để thêm, bớt (T1).

**Ngoại lệ**

- **E6a:** chưa chọn món nào hoặc số lượng không phải số nguyên dương → không cho gửi.
- **E7a:** có món vừa bị báo hết → không lưu phiếu, chỉ rõ món đó để phục vụ chọn lại (R8).
- **E7b:** lượt không còn `DangPhucVu` → lỗi ghi đè.

**Dữ liệu:** `PhieuOrder`, `ChiTietOrder`, `LichSuTrangThaiMon`; đọc `MonAn`, `DanhMuc`

---

### UC12 – Đổi / hủy món

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ (chính); Bếp, Quầy (xác nhận hủy); Quản lý |
| **Nghiệp vụ / chức năng** | NV10 · 5.3, 6.3 |
| **Mô tả** | Đổi hoặc hủy món đã gửi, tùy theo trạng thái chế biến |
| **Tiền điều kiện** | Lượt đang `DangPhucVu`; món đã được gửi |
| **Hậu điều kiện** | Món được sửa, hoặc chuyển `DaHuy` / `ChoHuy` (bị từ chối hủy thì về lại `DangChuanBi`); khi hủy, lý do và người thao tác được lưu |
| **extend** | Xác nhận / từ chối yêu cầu hủy món |

**Luồng chính** (hủy món chưa chế biến)

1. Phục vụ mở danh sách món của lượt.
2. Phục vụ chọn một món và chọn "Hủy".
3. Phục vụ nhập lý do.
4. Hệ thống kiểm tra món đang `DaDat`.
5. Hệ thống chuyển món sang `DaHuy`, lưu lý do và ghi lịch sử.
6. Hệ thống cập nhật màn hình bếp hoặc quầy (`item:status`) và tạm tính của lượt.

**Luồng thay thế**

- **A2a – Đổi số lượng, ghi chú:** chỉ với món `DaDat`; phục vụ sửa trực tiếp, hệ thống cập nhật bếp hoặc quầy.
- **A2b – Đổi sang món khác:** hủy món cũ theo use case này rồi gọi món mới (UC10).
- **A4a – Món đang chế biến:**
  1. Hệ thống chuyển món sang `ChoHuy` và báo bếp hoặc quầy.
  2. Bếp hoặc quầy chọn **xác nhận** → món `DaHuy`.
  3. Nếu chọn **từ chối** → món trở lại `DangChuanBi`.
  4. Hệ thống báo kết quả cho phục vụ.

**Ngoại lệ**

- **E3a:** không nhập lý do → không cho hủy (R2).
- **E4a:** món `SanSang` hoặc `DaPhucVu` → không cho hủy, hướng dẫn lập phiếu sự cố (UC17).
- **E5a:** bếp vừa bắt đầu làm món → lỗi ghi đè; phục vụ tải lại rồi gửi yêu cầu theo A4a.

**Dữ liệu:** `ChiTietOrder`, `LichSuTrangThaiMon` · **Luật:** R2, R3

---

### UC13 – Cập nhật trạng thái chế biến

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Bếp, Quầy |
| **Nghiệp vụ / chức năng** | NV05 · 6.1, 6.2 |
| **Mô tả** | Theo dõi hàng đợi và báo tiến độ chế biến từng món |
| **Tiền điều kiện** | Có món thuộc nơi chế biến của người dùng đang chờ |
| **Hậu điều kiện** | Món chuyển trạng thái, có lịch sử; nếu `SanSang` thì phục vụ phụ trách được báo |
| **include** | Thông báo món sẵn sàng (khi chuyển `SanSang`) |
| **extend** | Gom đồ uống theo loại (N2, chỉ quầy) |

**Luồng chính**

1. Người dùng mở màn hình bếp hoặc quầy.
2. Hệ thống hiện các món `DaDat`, `DangChuanBi`, `ChoHuy` thuộc nơi chế biến đó, món gọi trước đứng trước, kèm số bàn, ghi chú, thời gian chờ.
3. Người dùng chọn "Bắt đầu làm" trên một món `DaDat`.
4. Hệ thống chuyển món sang `DangChuanBi` và ghi lịch sử.
5. Làm xong, người dùng chọn "Sẵn sàng".
6. Hệ thống chuyển món sang `SanSang`, ghi lịch sử.
7. Hệ thống báo phục vụ phụ trách lượt (`item:status`) và bỏ món khỏi hàng đợi.

**Luồng thay thế**

- **A2a – Món chờ lâu:** món chờ quá 15 phút được đổi màu (T6).
- **A2b – Gom đồ uống 🟨:** quầy chuyển sang chế độ gom để thấy tổng số lượng từng loại kèm danh sách bàn.
- **A2c – Có yêu cầu hủy:** xử lý theo UC12, A4a.

**Ngoại lệ**

- **E3a:** hết nguyên liệu → thực hiện UC14 (Báo hết món).
- **E4a / E6a:** món vừa bị yêu cầu hủy, bị hủy hoặc đã được người khác đổi → lỗi ghi đè.

**Dữ liệu:** `ChiTietOrder`, `LichSuTrangThaiMon`

---

### UC15 – Xác nhận phục vụ món

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ |
| **Nghiệp vụ / chức năng** | NV07 · 7.1, 7.2 |
| **Mô tả** | Nhận thông báo món sẵn sàng, mang ra bàn và xác nhận |
| **Tiền điều kiện** | Có món `SanSang` thuộc lượt do phục vụ phụ trách |
| **Hậu điều kiện** | Món ở trạng thái `DaPhucVu`, có lịch sử; thông báo được gỡ |

**Luồng chính**

1. Hệ thống thông báo "Bàn X – món Y sẵn sàng".
2. Phục vụ mở danh sách món sẵn sàng.
3. Phục vụ nhận món ở bếp hoặc quầy, đối chiếu số bàn và mang ra.
4. Phục vụ bấm "Đã phục vụ".
5. Hệ thống chuyển món sang `DaPhucVu` và ghi lịch sử.
6. Hệ thống gỡ món khỏi danh sách thông báo sẵn sàng, giảm số đỏ trên chuông thông báo và xếp lại mức ưu tiên của bàn trên dashboard.

**Luồng thay thế**

- **A1a – Lỡ thông báo hoặc mất kết nối:** phục vụ vẫn thấy món sẵn sàng khi mở hoặc tải lại danh sách (T23).

**Ngoại lệ**

- **E3a:** món sai hoặc không đạt → không bấm "Đã phục vụ", lập phiếu sự cố (UC17).
- **E5a:** món không còn `SanSang` → lỗi ghi đè.

**Dữ liệu:** `ChiTietOrder`, `LichSuTrangThaiMon`

---

### UC18 – Yêu cầu thanh toán

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ (chính); Thu ngân, Quản lý nhận yêu cầu |
| **Nghiệp vụ / chức năng** | NV13 · 8.1 |
| **Mô tả** | Rà soát món với khách và chuyển lượt sang chờ thanh toán |
| **Tiền điều kiện** | Lượt đang `DangPhucVu` và có ít nhất một món tính tiền |
| **Hậu điều kiện** | Lượt `ChoThanhToan`; các bàn của lượt `ChoThanhToan`; thu ngân thấy yêu cầu |
| **extend** | Mở lại bàn khi khách gọi thêm |

**Luồng chính**

1. Phục vụ mở trang của lượt và chọn "Yêu cầu thanh toán".
2. Hệ thống liệt kê các món, trạng thái và tạm tính (không gồm món không tính tiền, R3).
3. Phục vụ rà soát với khách và xác nhận.
4. Hệ thống kiểm tra không còn món chưa phục vụ (`DaDat`, `DangChuanBi`, `SanSang`, `ChoHuy`).
5. Hệ thống chuyển lượt và bàn sang `ChoThanhToan`.
6. Hệ thống báo thu ngân (`bill:requested`).

**Luồng thay thế**

- **A4a – Còn món chưa phục vụ:** hệ thống cảnh báo, liệt kê và chưa cho đi tiếp; phục vụ chờ món xong rồi mang ra, hủy theo UC12, hoặc lập phiếu sự cố với món `SanSang` khách không nhận (R4). Sau đó làm lại.
- **Mở lại bàn (khách gọi thêm khi đang `ChoThanhToan`):**
  1. Phục vụ chọn "Gọi thêm".
  2. Hệ thống chuyển lượt về `DangPhucVu`, bàn về `CoKhach`, hóa đơn tạm (nếu có) sang `DaHuy` (R11).
  3. Thực hiện UC11.

**Ngoại lệ**

- **E5a:** trạng thái lượt đã đổi → lỗi ghi đè.
- **E-mở lại:** hóa đơn đã `DaThanhToan` hoặc đã có khoản thanh toán → không mở lại được; khách gọi thêm thì thanh toán xong, đóng lượt và mở lượt mới (T18, P2).

**Dữ liệu:** `LuotPhucVu`, `Ban`, `HoaDon`; đọc `ChiTietOrder`

---

### UC19 – Thanh toán hóa đơn

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Thu ngân, Quản lý |
| **Nghiệp vụ / chức năng** | NV14 · 8.2–8.4 |
| **Mô tả** | Lập hóa đơn, nhận tiền và hoàn tất thanh toán cho một lượt |
| **Tiền điều kiện** | Lượt đang `ChoThanhToan` |
| **Hậu điều kiện** | Hóa đơn `DaThanhToan`, có một hoặc nhiều dòng `ThanhToan`; lượt `DaThanhToan` |
| **include** | Lập hóa đơn (tự tính tiền) · Ghi nhận thanh toán |
| **extend** | Giảm giá (N5) · Trả kết hợp (N4) · In hóa đơn |

**Luồng chính**

1. Thu ngân (hoặc Quản lý) chọn một lượt trong danh sách chờ thanh toán.
2. Hệ thống tính tạm tính bằng tổng `SoLuong × DonGiaBan` của các món không thuộc `DaHuy`, `KhongPhucVu`, `TraLai`, `ChoHuy`.
3. Thu ngân kiểm tra và lập hóa đơn (`ChuaThanhToan`), `TongTien` = tạm tính − giảm giá.
4. Thu ngân in hóa đơn, phục vụ mang ra cho khách.
5. Thu ngân chọn phương thức: tiền mặt hoặc chuyển khoản.
6. Với tiền mặt, thu ngân nhập tiền khách đưa; hệ thống tính tiền thừa.
7. Thu ngân xác nhận đã nhận tiền.
8. Hệ thống lưu `ThanhToan`; khi tổng đã trả đủ thì chuyển hóa đơn và lượt sang `DaThanhToan`.
9. Thu ngân (hoặc Quản lý) bấm đóng lượt để chuyển bàn sang Chờ dọn (UC20).

**Luồng thay thế**

- **A1a – Lượt đã có hóa đơn chưa thanh toán:** hệ thống mở lại hóa đơn đó, không lập thêm (D8).
- **A3a – Giảm giá 🟨:** thu ngân chọn **một** lý do trong danh sách cố định; hệ thống kiểm tra điều kiện, tính số tiền giảm (số nguyên VNĐ, làm tròn xuống) và ghi tên lý do vào `LyDoGiam`.

  | Lý do | Điều kiện | Mức giảm |
  | --- | --- | --- |
  | Bù sự cố | Lượt có phiếu sự cố đã xử lý không phải *"không bù trừ"*. Thu ngân tự giảm 5% hoặc 10% (R10); nếu quản lý nhập mức % riêng (1–100%) ở phiếu sự cố (UC17) thì hệ thống hiện **ghi chú từ Quản lý** ở màn Thu ngân, tự điền sẵn mức giảm đó và lưu `MaNVDuyetGiam` vào hóa đơn | Thu ngân tự chọn ≤ 10%, hoặc áp đúng mức 1–100% do Quản lý chốt |
  | Khách đoàn | `SoKhach` từ 10 người trở lên | 5% |

  Thu ngân tự giảm tối đa 10% tạm tính (R10, D7); mức giảm bù sự cố riêng (1–100%) chỉ do Quản lý nhập ở phiếu sự cố (UC17) và tự đồng bộ kèm ghi chú sang Thu ngân.
- **A5a – Chuyển khoản:** hệ thống hiện ảnh QR tĩnh và số tiền; thu ngân tự kiểm tra đã nhận tiền rồi xác nhận.
- **A5b – Khách tự chia tiền:** hệ thống không có chức năng chia đều (D15); thu ngân ghi từng khoản khách đưa, lặp bước 5–8 đến khi đủ tổng tiền.
- **A5c – Trả kết hợp 🟨:** ghi một khoản tiền mặt và một khoản chuyển khoản.

**Ngoại lệ**

- **E3a:** hóa đơn đã có khoản thu → không đổi giảm giá được (giảm giá chốt trước khi thu tiền), báo "Dữ liệu đã thay đổi, vui lòng tải lại".
- **E3b:** lượt không đủ điều kiện của lý do đã chọn → không áp dụng, báo điều kiện còn thiếu.
- **E6a:** tiền khách đưa nhỏ hơn số tiền của khoản đang trả → không cho xác nhận.
- **E7a:** hóa đơn vừa bị hủy do khách gọi thêm (R11) → lỗi ghi đè, không ghi khoản thu.
- **E8a:** tổng đã trả chưa đủ → hóa đơn giữ `ChuaThanhToan`, hiện số còn thiếu.
- **E-sửa:** hóa đơn đã `DaThanhToan` → không sửa, không hủy (R9).
- **E-bỏ về 🟨:** khách bỏ đi không trả → quản lý đóng lượt `BoVe` (UC20).

**Dữ liệu:** `HoaDon`, `ThanhToan`, `LuotPhucVu`; đọc `ChiTietOrder`

---

## 3. Đặc tả ngắn

| UC | Tiền điều kiện | Luồng chính | Hậu điều kiện | Thay thế / ngoại lệ |
| --- | --- | --- | --- | --- |
| **UC01** Đăng nhập | Có tài khoản | Nhập tên, mật khẩu → hệ thống kiểm tra → chuyển tới màn hình theo vai trò | Có phiên đăng nhập | Sai thông tin hoặc nhân viên `NghiViec`: từ chối. Đăng xuất: hủy phiên |
| **UC02** Quản lý món | – | Xem danh sách (kèm ảnh món) → thêm hoặc sửa món, tải/đổi ảnh → kiểm tra → lưu | Thực đơn và ảnh món cập nhật | Giá phải là số nguyên dương. Không xóa món, ngừng bán bằng cách tắt còn phục vụ. Sửa giá không đổi món đã gọi (R9). Ảnh lưu tĩnh theo mã món (`public/images/mon/mon-<MaMon>.jpg`), không thêm cột CSDL. Cập nhật tình trạng bán (hết món / bán lại): hết món thì món `DaDat` chuyển `KhongPhucVu` (R8) |
| **UC03** Phân công ca | Có ca, khu, nhân viên phục vụ, thu ngân, dọn bàn đang làm | Chọn tuần → hệ thống hiện lịch thứ Hai – Chủ nhật, xem theo ngày hoặc cả tuần, kèm số chỗ còn trống → chọn một người trong một ngày → chọn nghỉ hoặc ca (chiều / tối / cả ngày), phục vụ chọn thêm khu → lưu ngay | Mỗi ca đi làm là một dòng `PhanCong`; phục vụ thấy khu được giao khi nhận ca (UC04) | Trùng nhân viên, ca, ngày: sửa dòng cũ. Ngày đã qua chỉ xem. Khu hoặc vai trò chưa có người trong ca: báo ô trống. Thu ngân, dọn bàn không gắn khu. Chép lịch tuần trước: chỉ khi tuần đang xem chưa có phân công. Không có bước nhân viên đăng ký hay chờ duyệt (D14) |
| **UC04** Nhận ca | Đã được phân công | Đăng nhập → xem khu được giao, sơ đồ bàn, ghi chú bàn giao | Không đổi dữ liệu | Chưa được phân công: báo liên hệ quản lý |
| **UC06** Xem sơ đồ / dashboard bàn | – | Chọn khu → xem trạng thái, thời gian đã ngồi; dashboard xếp bàn theo mức ưu tiên | Không đổi dữ liệu | Thứ tự: có món sẵn sàng > có sự cố > món chờ quá 15 phút > còn lại. Bàn gộp cùng lượt hiện huy hiệu "Gộp 3+4" (số bàn, không hiện mã lượt). Quản lý không được phân ca nên dòng đầu ghi "Ca hiện tại" |
| **UC08** Chuyển bàn 🟨 | Lượt đang mở; bàn đích `Trong`, đủ ghế | Chọn lượt → chọn bàn đích → đóng dòng bàn cũ, thêm dòng mới | Món đi theo lượt; bàn đích mang trạng thái của lượt; bàn cũ `ChoDon` | Bàn đích vừa có người: lỗi ghi đè |
| **UC09** Dọn bàn | Có bàn `ChoDon` | Xem danh sách → dọn → bấm "Đã dọn" | Bàn `Trong` | Bàn gộp: xác nhận từng bàn |
| **UC11** Gọi thêm | Lượt `DangPhucVu` | Chọn "+1 cốc" hoặc chọn món → gửi | Thêm `PhieuOrder` vào cùng lượt, món được định tuyến | Món đã hết: từ chối. Đang `ChoThanhToan`: mở lại trước (R11) |
| **UC14** Báo hết món | Món đang còn phục vụ | Chọn món → "Hết món" → xác nhận | `ConPhucVu = 0`; món `DaDat` chuyển `KhongPhucVu`; phục vụ được báo (`item:unavailable`) | Bếp, Quầy chỉ báo món của mình. Bán lại khi có hàng. Món đang làm hoặc đã xong giữ nguyên |
| **UC16** Ghi nhận yêu cầu chăm sóc | Lượt đang mở | Chọn bàn → nhập yêu cầu → lưu → làm xong đánh dấu | `YeuCauSuCo` loại `ChamSoc`: `Moi` → `DaXuLy` | Yêu cầu có tính tiền thì gọi món (UC11) |
| **UC17** Xử lý sự cố | Lượt đang mở | Phục vụ lập phiếu (loại: sai món, thiếu món, chậm, chất lượng, khác; nội dung; món nếu có) → Quản lý nhận xử lý (phối hợp miệng với bếp/quầy khi cần) → chọn cách xử lý (nếu giảm giá cho bàn thì tự nhập số % từ 1–100%) → đóng; hệ thống đồng bộ `CachXuLy` sang Phục vụ và hiện ghi chú kèm mức giảm sang Thu ngân | Phiếu `Moi` → `DangXuLy` → `DaXuLy`; Phục vụ thấy cách xử lý để báo khách; nếu chọn giảm giá cho bàn (X%) thì hiện ghi chú từ Quản lý, tự áp dụng vào hóa đơn tạm chưa thu hoặc khi thu ngân lập hóa đơn (ghi `MaNVDuyetGiam`) | Trả món: món `SanSang` hoặc `DaPhucVu` → `TraLai`, không tính tiền. Làm lại: món lỗi `TraLai`, gọi phiếu mới và tính tiền (P3). Món `SanSang` khách không muốn nữa: quản lý quyết định trả (P4). Giảm giá bù ghi lý do ở hóa đơn (D9). Bốn cách đóng phiếu: Làm lại món · Trả món – không tính tiền · Giảm giá cho bàn (quản lý tự nhập 1–100%) · Đã xử lý tại chỗ (không bù trừ: khóa nút *Bù sự cố* ở Thu ngân nếu không có phiếu bù trừ nào khác); phiếu không gắn món chỉ có hai cách sau |
| **UC20** Đóng lượt | Hóa đơn `DaThanhToan` (R5); riêng khách bỏ về thì chưa có khoản thu | Thu ngân hoặc Quản lý chọn lượt → "Đóng lượt" → xác nhận | Lượt `DaDong`, ghi `GioRa`; dòng bàn có `DenLuc`; bàn `ChoDon` | Khách bỏ về (N7 🟨): chỉ Quản lý, nhập lý do → lượt `BoVe`, hủy món chưa phục vụ và hóa đơn tạm, ghi phiếu sự cố thất thoát, bàn `ChoDon` |
| **UC21** Xem báo cáo thống kê | – | Chọn xem theo ngày / tuần / tháng / quý / năm → chuyển kỳ bằng ◀ ▶ hoặc chọn thẳng ngày, tháng, quý, năm → xem trên một trang: doanh thu, món bán chạy, sản lượng bia, món hủy / trả | Không đổi dữ liệu | Doanh thu chỉ tính hóa đơn `DaThanhToan`. Chưa có số liệu: hiện 0. Kỳ không hợp lệ (ví dụ tháng 13): báo lỗi, chọn lại. Xuất file Excel (CSV) đúng khoảng thời gian đang xem (N14 🟨) |
| **UC22** Quản lý nhân viên và tài khoản 🟨 | – | Thêm, sửa nhân viên → cấp tài khoản, gán vai trò → khóa / mở, đặt lại mật khẩu | Dữ liệu cập nhật; mật khẩu được băm | Trùng tên đăng nhập: từ chối. Không xóa. Không tự khóa chính mình |
| **UC24** Xem tổng kết thu theo ca 🟨 | – | Chọn ngày, ca → xem số hóa đơn, tiền mặt, chuyển khoản | Không đổi dữ liệu | Tính theo `ThanhToan.ThoiGian` nằm trong giờ của ca. Thu ngân xem các khoản thu do mình thực hiện; Quản lý xem tổng kết toàn quán kèm cột Thu ngân |
| **UC25** Theo dõi tổng quan hoạt động quán | – | Mở trang `/quan-ly` → xem số bàn theo trạng thái & 3 khu, nhân sự phục vụ đang trực ca, danh sách lượt đang mở kèm tạm tính, số sự cố mới và tiền thực thu trong ngày | Không đổi dữ liệu | Chỉ đọc dữ liệu tức thời phục vụ giám sát điều hành của Quản lý (`src/nghiep-vu/tong-quan.js`) |
| *(**UC23** Quản lý danh mục 🟨)* | *Chưa cài đặt (N10)* | *Định hướng mở rộng: thêm, sửa tên, thứ tự, nơi chế biến (Bếp/Quầy)* | *Ngoài phạm vi BFD chính thức* | *Ghi nhận tại mục Hạn chế & Hướng phát triển (Chương 10)* |
