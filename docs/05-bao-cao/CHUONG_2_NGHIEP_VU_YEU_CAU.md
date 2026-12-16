# CHƯƠNG 2. MÔ HÌNH HÓA NGHIỆP VỤ VÀ ĐẶC TẢ YÊU CẦU

> Bản nháp chương 2 theo bố cục **6 chương + Phụ lục** (mạch **OOAD + UML + RUP**). Tổng hợp từ BFD chuẩn hóa, 18 biểu đồ hoạt động nghiệp vụ, tập luật R1–R11 và đặc tả 24 Use Case của Nhóm 4.

Từ hiện trạng và phạm vi đã xác định ở Chương 1, chương này tiến hành **mô hình hóa nghiệp vụ** và **đặc tả yêu cầu hệ thống** ở góc nhìn hộp đen (từ phía nghiệp vụ và người dùng). Cụ thể, Biểu đồ phân cấp chức năng (BFD) chốt bức tranh tĩnh về phạm vi chức năng mức logic; các Biểu đồ hoạt động (*Activity Diagram*) mô tả trình tự xử lý và sự phối hợp giữa các vai trò; từ đó hình thành bộ yêu cầu chức năng, yêu cầu phi chức năng, 11 luật nghiệp vụ và Mô hình Use Case làm đầu vào trực tiếp cho Chương 3 (Phân tích hệ thống).

## 2.1. Biểu đồ phân cấp chức năng (BFD)

Biểu đồ phân cấp chức năng (*Business Function Diagram* – BFD) được xây dựng theo chuẩn mức logic (giáo trình *Phân tích và thiết kế hệ thống thông tin* – Nguyễn Văn Ba):

- **Cấu trúc 3 tầng nút (Mức 0 → Mức 1 → Mức 2):** nút gốc không đánh số `0.` và không kèm từ "Hệ thống"; phân rã thuần túy theo **chức năng nghiệp vụ logic** (`Động từ + Bổ ngữ`), không đồng nhất với cơ cấu phòng ban hay vai trò (ví dụ Bếp và Quầy bia được gom chung vào nhánh *6. Quản lý chế biến món*, còn sự khác biệt về vai trò thể hiện trên Biểu đồ Use Case và *swimlane* của Biểu đồ hoạt động).
- **Khớp 100% phạm vi cài đặt thực tế:** gồm **9 chức năng chính** và **36 chức năng lá** đã cài đặt đầy đủ; chức năng *Quản lý danh mục món* (N10 – chưa cài đặt) không đưa vào BFD chính thức và được ghi nhận tại Chương 6.

![Hình 2.1. Biểu đồ phân cấp chức năng mức logic của hệ thống](hinh-anh/so-do/BFD.png)

### Hình 2.1. Biểu đồ phân cấp chức năng (BFD) – 9 chức năng chính, 36 chức năng lá

```text
Quản lý phục vụ bàn nhà hàng bia hơi
├── 1. Quản trị hệ thống
│   ├── 1.1 Đăng nhập và đăng xuất hệ thống
│   ├── 1.2 Quản lý thông tin nhân viên
│   └── 1.3 Quản lý tài khoản đăng nhập
├── 2. Quản lý thực đơn
│   ├── 2.1 Quản lý thông tin món ăn
│   ├── 2.2 Cập nhật tình trạng phục vụ món
│   └── 2.3 Tra cứu thực đơn
├── 3. Quản lý ca làm việc
│   ├── 3.1 Phân công ca làm việc
│   ├── 3.2 Nhận ca làm việc
│   └── 3.3 Bàn giao ca làm việc
├── 4. Quản lý bàn và lượt phục vụ
│   ├── 4.1 Theo dõi sơ đồ bàn theo khu
│   ├── 4.2 Theo dõi bàn cần ưu tiên
│   ├── 4.3 Mở và ghép bàn
│   ├── 4.4 Chuyển bàn
│   ├── 4.5 Đóng lượt phục vụ
│   └── 4.6 Xác nhận dọn bàn
├── 5. Quản lý gọi món
│   ├── 5.1 Lập và gửi phiếu gọi món
│   ├── 5.2 Gọi bổ sung món
│   └── 5.3 Thay đổi và hủy món
├── 6. Quản lý chế biến món
│   ├── 6.1 Theo dõi hàng đợi chế biến
│   ├── 6.2 Cập nhật trạng thái chế biến
│   └── 6.3 Xử lý yêu cầu hủy món
├── 7. Phục vụ bàn và xử lý sự cố
│   ├── 7.1 Theo dõi thông báo trạng thái món
│   ├── 7.2 Xác nhận đã phục vụ món
│   ├── 7.3 Ghi nhận và xử lý yêu cầu chăm sóc bàn
│   ├── 7.4 Lập phiếu sự cố phục vụ
│   └── 7.5 Xử lý và đóng phiếu sự cố
├── 8. Quản lý thanh toán
│   ├── 8.1 Tiếp nhận yêu cầu thanh toán
│   ├── 8.2 Lập hóa đơn thanh toán
│   ├── 8.3 Áp dụng giảm giá hóa đơn
│   ├── 8.4 Ghi nhận thanh toán
│   └── 8.5 Tổng kết tiền thu theo ca
└── 9. Giám sát và thống kê báo cáo
    ├── 9.1 Theo dõi tổng quan hoạt động quán
    ├── 9.2 Thống kê doanh thu
    ├── 9.3 Thống kê món bán chạy
    ├── 9.4 Thống kê sản lượng bia tiêu thụ
    └── 9.5 Thống kê món hủy và trả lại
```

| Nhánh chức năng | Các chức năng lá | Nghiệp vụ phủ | Vai trò chính |
| --- | --- | --- | --- |
| 1. Quản trị hệ thống | 1.1–1.3 (đăng nhập/xuất, hồ sơ nhân viên, tài khoản) | NV01 | Tất cả, Quản lý |
| 2. Quản lý thực đơn | 2.1–2.3 (thông tin & ảnh món, báo hết/bán lại, tra cứu) | NV03, NV06 | Quản lý, Bếp, Quầy, Phục vụ |
| 3. Quản lý ca làm việc | 3.1–3.3 (phân công lịch tuần, nhận ca, bàn giao ca) | NV01, NV17 | Quản lý, Phục vụ |
| 4. Quản lý bàn và lượt phục vụ | 4.1–4.6 (sơ đồ bàn, ưu tiên, mở/ghép, chuyển, đóng lượt, dọn bàn) | NV01, NV02, NV12, NV15, NV16 | Phục vụ, Thu ngân, Dọn bàn, Quản lý |
| 5. Quản lý gọi món | 5.1–5.3 (lập & gửi phiếu, gọi bổ sung/+1 bia, đổi/hủy) | NV04, NV05, NV09, NV10 | Phục vụ |
| 6. Quản lý chế biến món | 6.1–6.3 (hàng đợi & gom đồ uống, cập nhật trạng thái, xử lý hủy) | NV05, NV10 | Bếp, Quầy |
| 7. Phục vụ bàn và xử lý sự cố | 7.1–7.5 (thông báo món, xác nhận phục vụ, chăm sóc, lập & đóng sự cố) | NV06, NV07, NV08, NV11 | Phục vụ, Quản lý |
| 8. Quản lý thanh toán | 8.1–8.5 (yêu cầu TT, lập hóa đơn, giảm giá, ghi nhận TT, tổng kết ca) | NV13, NV14 | Phục vụ, Thu ngân, Quản lý |
| 9. Giám sát và thống kê báo cáo | 9.1–9.5 (tổng quan quán, doanh thu, món bán chạy, sản lượng bia, hủy/trả) | – | Quản lý |

### Bảng 2.1. Tóm tắt 9 nhánh chức năng trên BFD và ánh xạ nghiệp vụ

## 2.2. Biểu đồ hoạt động quy trình nghiệp vụ

Biểu đồ hoạt động (*Activity Diagram*) mô tả luồng công việc theo trình tự thời gian, điều kiện rẽ nhánh, luồng song song (*fork/join*) và phân trách nhiệm theo từng vai trò bằng phân làn (*swimlane*). Nhóm đã mô hình hóa đầy đủ **1 biểu đồ tổng thể (`NV00`)** và **17 biểu đồ cho 17 nghiệp vụ (`NV01–NV17`)**. Dưới đây trình bày quy trình tổng thể cùng **5 nghiệp vụ trọng tâm**; 12 biểu đồ hoạt động còn lại được đặt trọn bộ tại **Phụ lục A**.

### 2.2.1. Quy trình phục vụ tổng thể (NV00)

Quy trình khép kín một ca phục vụ diễn ra theo mạch: *Nhận ca → Đón khách, mở bàn → Gọi món → Tự gửi bếp/quầy → Chế biến → Phục vụ món → (lặp lại: gọi thêm / đổi hủy / chăm sóc / xử lý sự cố) → Yêu cầu thanh toán → Thanh toán → Đóng lượt → Dọn bàn → Bàn giao ca*.

![Hình 2.2. Biểu đồ hoạt động quy trình phục vụ tổng thể (NV00)](hinh-anh/so-do/NV00_TongThe.png)

### Hình 2.2. Biểu đồ hoạt động quy trình phục vụ tổng thể (NV00)

### 2.2.2. Năm nghiệp vụ trọng tâm (NV04, NV05, NV07, NV13, NV14)

**a) NV04 – Tiếp nhận gọi món:** Phục vụ chọn món trên thực đơn số (ẩn món đã hết, phóng to ảnh mẫu khi cần), nhập số lượng và ghi chú nhanh, đọc lại cho khách tại màn hình xác nhận trước khi gửi; nếu khách điều chỉnh thì quay lại sửa ngay trước khi tạo phiếu order.

![Hình 2.3. Biểu đồ hoạt động NV04 – Tiếp nhận gọi món](hinh-anh/so-do/NV04_GoiMon.png)

### Hình 2.3. Biểu đồ hoạt động NV04 – Tiếp nhận gọi món

**b) NV05 – Gửi order tới bếp/quầy và chế biến:** Khi phục vụ bấm gửi, hệ thống tách nhánh song song (*fork*) theo `DanhMuc.NoiCheBien`: món ăn sang **Bếp**, bia/đồ uống sang **Quầy bia**. Mỗi bộ phận tiếp nhận thẻ món, chuyển lần lượt `DaDat → DangChuanBi → SanSang`; trường hợp thiếu nguyên liệu thì kích hoạt nhánh báo hết món (NV06).

![Hình 2.4. Biểu đồ hoạt động NV05 – Gửi order tới bếp/quầy](hinh-anh/so-do/NV05_GuiBepQuay.png)

### Hình 2.4. Biểu đồ hoạt động NV05 – Gửi order tới bếp/quầy

**c) NV07 – Nhận và phục vụ món:** Ngay khi bếp/quầy bấm *Sẵn sàng*, hệ thống gửi thông báo thời gian thực tới phục vụ phụ trách bàn. Phục vụ đối chiếu món tại cửa bếp/quầy: nếu sai hoặc không đạt chất lượng thì chuyển sang lập phiếu sự cố (NV11); nếu đạt thì mang ra bàn và xác nhận `DaPhucVu`.

![Hình 2.5. Biểu đồ hoạt động NV07 – Nhận và phục vụ món](hinh-anh/so-do/NV07_PhucVuMon.png)

### Hình 2.5. Biểu đồ hoạt động NV07 – Nhận và phục vụ món

**d) NV13 – Yêu cầu thanh toán:** Phục vụ rà soát toàn bộ danh sách món và tạm tính với khách. Hệ thống kiểm tra luật R4: nếu còn bất kỳ món nào chưa phục vụ (`DaDat`, `DangChuanBi`, `SanSang`, `ChoHuy`) thì chặn và yêu cầu xử lý xong/hủy trước; khi hợp lệ mới chuyển bàn và lượt sang `ChoThanhToan` và báo Thu ngân.

![Hình 2.6. Biểu đồ hoạt động NV13 – Yêu cầu thanh toán](hinh-anh/so-do/NV13_YeuCauThanhToan.png)

### Hình 2.6. Biểu đồ hoạt động NV13 – Yêu cầu thanh toán

**e) NV14 – Thực hiện thanh toán:** Thu ngân (hoặc Quản lý) mở lượt chờ thanh toán, hệ thống tự tính tạm tính loại trừ món không tính tiền (R3), áp dụng giảm giá hợp lệ (nếu có, kèm đồng bộ mức giảm sự cố từ Quản lý), thu một hoặc nhiều khoản bằng tiền mặt (tự tính tiền thừa) hoặc chuyển khoản (ảnh QR tĩnh) cho đến khi đủ `TongTien`, khóa hóa đơn `DaThanhToan` và in hóa đơn 80mm.

![Hình 2.7. Biểu đồ hoạt động NV14 – Thực hiện thanh toán](hinh-anh/so-do/NV14_ThanhToan.png)

### Hình 2.7. Biểu đồ hoạt động NV14 – Thực hiện thanh toán

### 2.2.3. Tóm tắt 12 nghiệp vụ còn lại

| Mã | Tên nghiệp vụ | Các làn (*swimlane*) chính | Điểm nghiệp vụ đáng chú ý | Biểu đồ |
| --- | --- | --- | --- | --- |
| NV01 | Nhận ca, nhận khu vực/bàn | Quản lý, Phục vụ, Hệ thống | Lịch phân công tuần; xem khu phụ trách & ghi chú bàn giao ca trước | Phụ lục A (Hình A.1) |
| NV02 | Đón khách, bố trí bàn | Khách, Phục vụ, Hệ thống | Gợi ý bàn trống đủ ghế; hỗ trợ chọn nhiều bàn để ghép ngay khi mở | Phụ lục A (Hình A.2) |
| NV03 | Giới thiệu thực đơn | Khách, Phục vụ, Hệ thống | Lọc danh mục, đánh dấu món đặc biệt, phóng to ảnh món, tự ẩn món hết | Phụ lục A (Hình A.3) |
| NV06 | Món không thể phục vụ | Bếp/Quầy, Phục vụ, Hệ thống | Báo hết món → ẩn khỏi thực đơn, món `DaDat` chuyển `KhongPhucVu` (R8) | Phụ lục A (Hình A.4) |
| NV08 | Chăm sóc bàn | Khách, Phục vụ, Hệ thống | Ghi nhận yêu cầu không tính tiền (đá, cốc, khăn…) và đánh dấu đã xử lý | Phụ lục A (Hình A.5) |
| NV09 | Order bổ sung | Khách, Phục vụ, Hệ thống | Tạo thêm `PhieuOrder` mới trong cùng lượt; nút `+1` gọi nhanh bia | Phụ lục A (Hình A.6) |
| NV10 | Thay đổi / hủy món | Khách, Phục vụ, Bếp/Quầy, Hệ thống | Hủy theo trạng thái món (R2), bắt buộc lý do, bếp xác nhận khi đang làm | Phụ lục A (Hình A.7) |
| NV11 | Xử lý sự cố | Khách, Phục vụ, Quản lý, Hệ thống | Lập phiếu sự cố → Quản lý đóng bằng làm lại / trả món / giảm giá 1–100% / tại chỗ | Phụ lục A (Hình A.8) |
| NV12 | Quản lý nhiều bàn | Phục vụ, Hệ thống | Xếp hạng bàn cần ưu tiên: món sẵn sàng > sự cố > chờ quá 15 phút | Phụ lục A (Hình A.9) |
| NV15 | Kết thúc, giải phóng bàn | Thu ngân/Quản lý, Phục vụ, Hệ thống | Chỉ đóng lượt khi hóa đơn `DaThanhToan` (R5) → bàn chuyển `ChoDon` | Phụ lục A (Hình A.10) |
| NV16 | Bàn giao dọn bàn | Dọn bàn, Hệ thống | Danh sách bàn chờ dọn kèm thời gian chờ → xác nhận sạch → `Trong` | Phụ lục A (Hình A.11) |
| NV17 | Bàn giao, kết thúc ca | Phục vụ giao/nhận, Quản lý, Hệ thống | Liệt kê lượt/món/hóa đơn dở → chuyển `MaNV` phụ trách & ghi `BanGiaoCa` | Phụ lục A (Hình A.12) |

### Bảng 2.2. Tóm tắt 12 nghiệp vụ còn lại (xem hình chi tiết tại Phụ lục A)

## 2.3. Đặc tả yêu cầu hệ thống

### 2.3.1. Yêu cầu chức năng

Các yêu cầu chức năng được tổng hợp trực tiếp từ 17 nghiệp vụ (NV01–NV17) và 36 chức năng lá của BFD, chia thành 6 nhóm nghiệp vụ lớn:

1. **Quản trị, thực đơn và ca làm việc (B1–B3, N9):** Xác thực tài khoản (`DangLam`), điều hướng theo 6 vai trò; quản lý nhân viên và tài khoản (không xóa, khóa qua trạng thái); quản lý thực đơn kèm ảnh món và tình trạng `ConPhucVu`; lập lịch phân công ca theo tuần và chép lịch tuần trước; nhận ca và bàn giao ca (B17).
2. **Quản lý bàn và phục vụ nhiều bàn (B4–B5, B18, N3):** Sơ đồ 30 bàn theo 3 khu với màu trạng thái và thời gian ngồi; mở bàn đơn hoặc ghép nhiều bàn đủ ghế; chuyển bàn sang bàn trống cùng khu; dashboard xếp hạng bàn ưu tiên.
3. **Gọi món, bổ sung và đổi/hủy (B6–B8, B12, N1, N12):** Thực đơn theo danh mục, ẩn món hết, ảnh phóng to, ghi chú nhanh; bước xác nhận trước khi gửi; tự định tuyến món ăn sang Bếp, đồ uống sang Quầy; gọi thêm nhiều phiếu và nút `+1` bia; đổi/hủy món chặt chẽ theo trạng thái.
4. **Chế biến và điều phối Bếp/Quầy (B9–B11, N2):** Hàng đợi dạng thẻ theo thời gian đặt kèm đồng hồ kép (tổng chờ / thời gian nấu), cảnh báo > 15 phút; gom đồ uống theo loại tại Quầy; chuyển trạng thái chế biến; báo hết món / mở bán lại; xác nhận hoặc từ chối hủy món đang làm; thông báo món sẵn sàng sang Phục vụ.
5. **Chăm sóc bàn và xử lý sự cố (B13):** Ghi nhận và đóng yêu cầu chăm sóc; lập phiếu sự cố gắn lượt/món; Quản lý tiếp nhận và đóng phiếu theo 4 phương án, đồng bộ kết quả sang Phục vụ và mức giảm giá sang Thu ngân.
6. **Thanh toán, dọn bàn và thống kê báo cáo (B14–B16, B19, N4–N5, N7–N8, N11, N13–N14):** Yêu cầu thanh toán và mở lại nếu gọi thêm; lập hóa đơn tự tính, giảm giá có điều kiện, thanh toán nhiều khoản tiền mặt/QR tĩnh, in hóa đơn 80mm; đóng lượt bình thường hoặc khách bỏ về; dọn bàn; tổng kết thu theo ca; tổng quan hoạt động quán và 4 báo cáo thống kê theo kỳ kèm xuất CSV.

### 2.3.2. Yêu cầu phi chức năng

| Nhóm yêu cầu | Tiêu chuẩn cụ thể |
| --- | --- |
| **Thời gian thực** | Mọi thay đổi trạng thái món, bàn, hóa đơn, sự cố cập nhật giữa các thiết bị trong **≤ 2 giây** qua Socket.IO; dự phòng tự tải lại mỗi **5 giây** khi mất kết nối WebSocket |
| **Khả năng sử dụng (UX)** | Giao diện tiếng Việt có dấu, thiết kế ưu tiên điện thoại một tay cho phục vụ (nút chạm ≥ 44px, tối đa 3 thao tác để gọi 1 món), màn hình ngang cho máy tính bảng bếp/quầy |
| **Bảo mật & phân quyền** | Mật khẩu băm một chiều bằng `bcrypt`; kiểm tra vai trò ở máy chủ (`requireRole`) trên mọi route; phục vụ chỉ thao tác bàn thuộc khu được phân công trong ca (R6); chống SQL Injection (prepared statement `?`) và XSS (EJS auto-escape) |
| **Toàn vẹn & đồng thời** | Đầy đủ khóa chính, khóa ngoại, ràng buộc `CHECK`; thao tác ghi nhiều bảng đặt trong transaction `IMMEDIATE`; chống ghi đè đồng thời bằng kiểm tra trạng thái cũ (trả lỗi 409) |
| **Truy vết nghiệp vụ** | Mọi lần chuyển trạng thái món ghi nhận đầy đủ trong `LichSuTrangThaiMon` (trạng thái cũ, mới, thời điểm, người thao tác, lý do) |
| **Chịu lỗi tối thiểu** | Dữ liệu lưu tập trung trên máy chủ nên tải lại trang không mất đơn; không xây dựng chế độ ngoại tuyến (offline) |

### Bảng 2.3. Yêu cầu phi chức năng của hệ thống

### 2.3.3. Luật nghiệp vụ cốt lõi (R1–R11)

Toàn bộ các ràng buộc nghiệp vụ và các điểm chốt phạm vi (D1–D15, P1–P7) được chuẩn hóa thành **11 luật bắt buộc** làm căn cứ xuyên suốt từ đặc tả Use Case đến kiểm thử:

| Mã | Nội dung luật nghiệp vụ |
| --- | --- |
| **R1** | Chỉ mở lượt mới cho bàn đang `Trong` và tổng số ghế ≥ số khách; một bàn chỉ thuộc tối đa 1 lượt đang mở (`LuotPhucVu_Ban.DenLuc` rỗng) |
| **R2** | Hủy món theo trạng thái: `DaDat` → hủy ngay (`DaHuy`); `DangChuanBi` → `ChoHuy` để bếp/quầy xác nhận (`DaHuy`) hoặc từ chối (quay lại `DangChuanBi`); `SanSang`/`DaPhucVu` → không hủy, chỉ xử lý qua phiếu sự cố (có thể thành `TraLai`). Luôn bắt buộc có lý do |
| **R3** | Món thuộc `DaHuy`, `KhongPhucVu`, `TraLai`, `ChoHuy` không được tính tiền |
| **R4** | Chỉ gửi được yêu cầu thanh toán khi lượt có ít nhất 1 món tính tiền và không còn món nào ở trạng thái `DaDat`, `DangChuanBi`, `SanSang`, `ChoHuy` |
| **R5** | Chỉ đóng lượt và chuyển bàn sang `ChoDon` khi hóa đơn ở trạng thái `DaThanhToan` (ngoại lệ duy nhất: Quản lý đóng lượt `BoVe` khi chưa có khoản thu) |
| **R6** | Phục vụ chỉ được thao tác bàn/lượt thuộc khu được phân công trong ca hiện tại; Quản lý được thao tác mọi khu |
| **R7** | Bàn giao ca: toàn bộ lượt, món và hóa đơn còn dở của người giao được chuyển sang phục vụ hợp lệ đã được phân công ca này hoặc ca sau và ghi nhận vào `BanGiaoCa` |
| **R8** | Khi báo hết món (`MonAn.ConPhucVu = 0`), món ẩn khỏi thực đơn gọi món; các dòng đang `DaDat` tự động chuyển `KhongPhucVu` và phát thông báo tới phục vụ (món đang làm hoặc đã xong giữ nguyên) |
| **R9** | `ChiTietOrder.DonGiaBan` chốt tại thời điểm gọi món (không bị đổi khi sửa giá thực đơn); không cho sửa hoặc hủy hóa đơn đã `DaThanhToan` |
| **R10** | Giảm giá chỉ chọn lý do cố định: *Khách đoàn* (≥ 10 khách: 5%) hoặc *Bù sự cố* (Thu ngân tự chọn 5% hoặc 10%); riêng Quản lý được nhập mức % giảm bù sự cố (1–100%) ngay trên phiếu sự cố (UC17), hệ thống tự đồng bộ kèm ghi chú sang Thu ngân và lưu `HoaDon.MaNVDuyetGiam` |
| **R11** | Nếu khách gọi thêm khi bàn đang `ChoThanhToan` và hóa đơn tạm chưa có khoản thu nào: tự động mở lại bàn về `CoKhach`, lượt về `DangPhucVu` và chuyển hóa đơn tạm sang `DaHuy`; nếu đã có khoản thanh toán thì không cho mở lại |

### Bảng 2.4. Tập 11 luật nghiệp vụ cốt lõi (R1–R11)

## 2.4. Mô hình Use Case

Mô hình Use Case mô tả tương tác giữa các tác nhân bên ngoài và hệ thống dưới góc nhìn **hộp đen** (hệ thống cung cấp giá trị gì cho người dùng, chưa đi vào các lớp xử lý bên trong).

### 2.4.1. Biểu đồ Use Case tổng quát và phân rã theo vai trò

Trên biểu đồ tổng quát, các vai trò kế thừa từ tác nhân chung *Nhân viên* (dùng chung chức năng *Đăng nhập*), *Bếp* và *Quầy bia* kế thừa từ *Nhân viên chế biến*, còn *Quản lý* kế thừa quyền thao tác của *Phục vụ* và dùng chung phân hệ *Thu ngân*.

![Hình 2.8. Biểu đồ Use Case tổng quát của hệ thống](hinh-anh/so-do/UC_TongQuat.png)

### Hình 2.8. Biểu đồ Use Case tổng quát

Để đảm bảo dễ đọc và thể hiện rõ các quan hệ `<<include>>` / `<<extend>>`, hệ thống phân rã thành **4 biểu đồ Use Case theo nhóm vai trò**:

![Hình 2.9. Biểu đồ Use Case phân hệ Phục vụ](hinh-anh/so-do/UC_PhucVu.png)

### Hình 2.9. Biểu đồ Use Case – Nhóm tác nhân Phục vụ

![Hình 2.10. Biểu đồ Use Case phân hệ Bếp và Quầy bia](hinh-anh/so-do/UC_BepQuay.png)

### Hình 2.10. Biểu đồ Use Case – Nhóm tác nhân Bếp và Quầy bia

![Hình 2.11. Biểu đồ Use Case phân hệ Thu ngân và Dọn bàn](hinh-anh/so-do/UC_ThuNgan_DonBan.png)

### Hình 2.11. Biểu đồ Use Case – Nhóm tác nhân Thu ngân và Dọn bàn

![Hình 2.12. Biểu đồ Use Case phân hệ Quản lý](hinh-anh/so-do/UC_QuanLy.png)

### Hình 2.12. Biểu đồ Use Case – Tác nhân Quản lý

### 2.4.2. Bảng ánh xạ Use Case – BFD – Nghiệp vụ

Toàn bộ hệ thống đã cài đặt gồm **24 Use Case** (`UC01–UC22`, `UC24–UC25`; riêng `UC23 – Quản lý danh mục` thuộc phần chưa cài đặt nên chuyển sang Chương 6):

| Mã UC | Tên Use Case | Tác nhân | Ánh xạ BFD | Nghiệp vụ | Mức đặc tả |
| --- | --- | --- | --- | --- | --- |
| UC01 | Đăng nhập | Tất cả | 1.1 | NV01 | Phụ lục B |
| UC02 | Quản lý món | Quản lý *(bật/tắt: thêm Bếp, Quầy)* | 2.1, 2.2 | NV03, NV06 | Phụ lục B |
| UC03 | Phân công ca | Quản lý | 3.1 | NV01 | Phụ lục B |
| UC04 | Nhận ca | Phục vụ | 3.2 | NV01 | Phụ lục B |
| **UC05** | **Bàn giao ca** | Phục vụ, Quản lý | 3.3 | NV17 | **Chi tiết (2.4.3)** |
| UC06 | Xem sơ đồ / dashboard bàn | Phục vụ, Quản lý | 4.1, 4.2 | NV01, NV12 | Phụ lục B |
| **UC07** | **Mở bàn** | Phục vụ, Quản lý | 4.3 | NV02 | **Chi tiết (2.4.3)** |
| UC08 | Chuyển bàn | Phục vụ, Quản lý | 4.4 | – | Phụ lục B |
| UC09 | Dọn bàn | Dọn bàn | 4.6 | NV16 | Phụ lục B |
| **UC10** | **Gọi món** (*include*: tra cứu thực đơn, xác nhận, định tuyến; *extend*: ghi chú nhanh) | Phục vụ, Bếp, Quầy | 2.3, 5.1 | NV03–NV05 | **Chi tiết (2.4.3)** |
| UC11 | Gọi thêm | Phục vụ | 5.2 | NV09 | Phụ lục B |
| **UC12** | **Đổi / hủy món** (*extend*: xử lý yêu cầu hủy) | Phục vụ, Bếp, Quầy, Quản lý | 5.3, 6.3 | NV10 | **Chi tiết (2.4.3)** |
| **UC13** | **Cập nhật trạng thái chế biến** (*extend*: gom đồ uống) | Bếp, Quầy | 6.1, 6.2 | NV05 | **Chi tiết (2.4.3)** |
| UC14 | Báo hết món | Bếp, Quầy | 2.2 | NV06 | Phụ lục B |
| **UC15** | **Xác nhận phục vụ món** | Phục vụ | 7.1, 7.2 | NV07 | **Chi tiết (2.4.3)** |
| UC16 | Ghi nhận yêu cầu chăm sóc | Phục vụ | 7.3 | NV08 | Phụ lục B |
| UC17 | Xử lý sự cố | Phục vụ, Quản lý | 7.4, 7.5 | NV11 | Phụ lục B |
| **UC18** | **Yêu cầu thanh toán** (*extend*: mở lại bàn) | Phục vụ, Thu ngân, Quản lý | 8.1 | NV13 | **Chi tiết (2.4.3)** |
| **UC19** | **Thanh toán hóa đơn** (*extend*: giảm giá, trả kết hợp, in) | Thu ngân, Quản lý | 8.2–8.4 | NV14 | **Chi tiết (2.4.3)** |
| UC20 | Đóng lượt (*extend*: khách bỏ về – Quản lý) | Thu ngân, Quản lý | 4.5 | NV15 | Phụ lục B |
| UC21 | Xem báo cáo thống kê (*extend*: xuất CSV) | Quản lý | 9.2–9.5 | – | Phụ lục B |
| UC22 | Quản lý nhân viên và tài khoản | Quản lý | 1.2, 1.3 | – | Phụ lục B |
| UC24 | Xem tổng kết thu theo ca | Thu ngân, Quản lý | 8.5 | – | Phụ lục B |
| UC25 | Theo dõi tổng quan hoạt động quán | Quản lý | 9.1 | – | Phụ lục B |

### Bảng 2.5. Danh mục 24 Use Case và ánh xạ với BFD, nghiệp vụ

### 2.4.3. Đặc tả chi tiết 8 Use Case cốt lõi

Quy ước chung: mọi Use Case dưới đây đều có tiền điều kiện ngầm định là *"người dùng đã đăng nhập đúng vai trò"*; mọi thao tác ghi nhiều bảng nằm trong một transaction và kiểm tra trạng thái cũ chống ghi đè (gọi tắt là *lỗi ghi đè*).

#### a) UC05 – Bàn giao ca

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ (chính); Quản lý (làm thay) · **Nghiệp vụ / BFD:** NV17 / 3.3 |
| **Mô tả** | Chuyển toàn bộ các lượt phục vụ còn dở của người giao sang phục vụ ca này hoặc ca sau |
| **Tiền điều kiện** | Người giao đang trong ca; có ít nhất một phục vụ đang làm việc được phân công ca này hoặc ca sau trong ngày |
| **Hậu điều kiện** | Mọi lượt chưa đóng của người giao đổi `LuotPhucVu.MaNV` sang người nhận; sinh 1 dòng `BanGiaoCa` kèm danh sách bàn trong ghi chú |
| **Luồng chính** | 1. Phục vụ chọn *Bàn giao ca*. 2. Hệ thống liệt kê lượt đang mở, món chưa phục vụ và hóa đơn chưa thanh toán. 3. Phục vụ chọn người nhận. 4. Nhập ghi chú và xác nhận. 5. Hệ thống chuyển `LuotPhucVu.MaNV` sang người nhận. 6. Lưu `BanGiaoCa` kèm danh sách bàn được giao. 7. Người nhận thấy bàn và ghi chú khi nhận ca (UC04). |
| **Luồng thay thế** | **A1a – Quản lý làm thay:** Quản lý chọn người giao rồi thực hiện từ bước 2. **A2a – Không còn việc dở:** chỉ lưu ghi chú cho ca sau. |
| **Ngoại lệ** | **E3a:** chọn chính người giao, người nghỉ việc hoặc chưa phân ca → từ chối. **E5a:** danh sách lượt đã thay đổi sau bước 2 → lỗi ghi đè, yêu cầu xem lại. |

#### b) UC07 – Mở bàn

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ (chính); Quản lý · **Nghiệp vụ / BFD:** NV02 / 4.3 |
| **Mô tả** | Tạo một lượt phục vụ mới cho nhóm khách, gắn với một hoặc nhiều bàn trống |
| **Tiền điều kiện** | Phục vụ được phân công khu trong ca hiện tại (Quản lý không cần); có bàn `Trong` |
| **Hậu điều kiện** | Tạo 1 `LuotPhucVu` trạng thái `DangPhucVu`; mỗi bàn chọn có 1 dòng `LuotPhucVu_Ban` (`DenLuc` rỗng) và chuyển sang `CoKhach` |
| **Luồng chính** | 1. Phục vụ chọn *Mở bàn*. 2. Nhập số khách. 3. Hệ thống gợi ý các bàn `Trong` đủ ghế. 4. Phục vụ chọn bàn và xác nhận. 5. Hệ thống kiểm tra quyền khu (R6), trạng thái và tổng ghế (R1). 6. Tạo `LuotPhucVu`, gắn `LuotPhucVu_Ban`, đổi `Ban.TrangThai = 'CoKhach'`. 7. Chuyển tới trang chi tiết / gọi món của lượt vừa mở. |
| **Luồng thay thế** | **A4a – Gộp bàn:** phục vụ chọn nhiều bàn trống cùng khu; hệ thống cộng tổng số ghế và tạo chung một lượt phục vụ. |
| **Ngoại lệ** | **E2a:** số khách ≤ 0 → báo nhập lại. **E3a:** hết bàn trống → kết thúc. **E5a:** bàn khác khu → từ chối 403 (R6). **E5b:** tổng ghế < số khách → yêu cầu chọn thêm bàn (R1). **E6a:** bàn vừa bị người khác mở → lỗi ghi đè. |

#### c) UC10 – Gọi món

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ (chính); Bếp, Quầy (nhận món) · **Nghiệp vụ / BFD:** NV03–NV05 / 2.3, 5.1 |
| **Quan hệ** | `<<include>>` Tra cứu thực đơn, Xác nhận lại order, Gửi và định tuyến món · `<<extend>>` Ghi chú nhanh |
| **Tiền điều kiện** | Lượt đang `DangPhucVu` (nếu `ChoThanhToan` và chưa có khoản thu thì tự mở lại theo R11) |
| **Hậu điều kiện** | Tạo 1 `PhieuOrder`; mỗi món thành 1 `ChiTietOrder` (`DaDat`, chốt `DonGiaBan` và `NoiCheBien`), ghi `LichSuTrangThaiMon` và báo bếp/quầy |
| **Luồng chính** | 1. Phục vụ chọn *Gọi món* trên trang bàn. 2. Hệ thống hiển thị thực đơn còn phục vụ theo danh mục kèm ảnh món và nhãn món đặc biệt. 3. Phục vụ chọn món, số lượng, ghi chú. 4. Chọn *Xem lại*. 5. Hệ thống hiển thị tóm tắt để đọc lại với khách. 6. Phục vụ bấm *Gửi*. 7. Hệ thống kiểm tra `ConPhucVu`, lưu `PhieuOrder`/`ChiTietOrder` với giá chốt và nơi chế biến. 8. Ghi lịch sử và phát sự kiện `order:new` tới Bếp/Quầy. |
| **Luồng thay thế** | **A3a:** tìm món theo tên/danh mục hoặc bấm phóng to ảnh món giới thiệu khách. **A3b:** chọn nút ghi chú nhanh. **A5a:** quay lại bước 3 chỉnh sửa trước khi gửi. |
| **Ngoại lệ** | **E6a:** phiếu rỗng hoặc số lượng không hợp lệ → không cho gửi. **E7a:** có món vừa hết hàng (R8) → không lưu phiếu, chỉ rõ tên món để chọn lại. **E7b:** lượt không còn mở hoặc hóa đơn đã thu tiền → lỗi ghi đè. |

#### d) UC12 – Đổi / hủy món

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ (chính); Bếp, Quầy (xác nhận hủy); Quản lý · **Nghiệp vụ / BFD:** NV10 / 5.3, 6.3 |
| **Quan hệ** | `<<extend>>` Xác nhận / từ chối yêu cầu hủy món |
| **Tiền điều kiện** | Lượt đang `DangPhucVu`; món đã được gửi |
| **Hậu điều kiện** | Món được cập nhật hoặc chuyển `DaHuy` / `ChoHuy` (từ chối thì về `DangChuanBi`); lưu lý do và dòng `LichSuTrangThaiMon` |
| **Luồng chính** | *(Hủy món chưa chế biến)* 1. Phục vụ mở chi tiết bàn. 2. Chọn món và bấm *Hủy*. 3. Chọn/nhập lý do hủy. 4. Hệ thống kiểm tra món đang `DaDat`. 5. Chuyển món sang `DaHuy`, lưu `LyDo` và lịch sử. 6. Phát `item:status` cập nhật Bếp/Quầy và tính lại tạm tính. |
| **Luồng thay thế** | **A2a – Sửa món `DaDat`:** đổi số lượng hoặc ghi chú trực tiếp. **A2b – Đổi sang món khác:** hủy món cũ rồi gọi món mới (UC10). **A4a – Món đang `DangChuanBi`:** hệ thống chuyển sang `ChoHuy` báo bếp/quầy; bếp/quầy chọn *Đồng ý* (`DaHuy`) hoặc *Từ chối* (về `DangChuanBi` không đặt lại đồng hồ nấu) và báo kết quả cho phục vụ. |
| **Ngoại lệ** | **E3a:** thiếu lý do → từ chối (R2). **E4a:** món đã `SanSang`/`DaPhucVu` → chặn hủy, hướng dẫn lập phiếu sự cố (UC17). **E5a:** bếp vừa bắt đầu làm trong lúc phục vụ đang chọn lý do → lỗi ghi đè (409). |

#### e) UC13 – Cập nhật trạng thái chế biến

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Bếp, Quầy · **Nghiệp vụ / BFD:** NV05 / 6.1, 6.2 |
| **Quan hệ** | `<<include>>` Thông báo món sẵn sàng · `<<extend>>` Gom đồ uống theo loại (Quầy) |
| **Tiền điều kiện** | Có dòng `ChiTietOrder` thuộc đúng `NoiCheBien` đang chờ xử lý |
| **Hậu điều kiện** | Món chuyển trạng thái hợp lệ, ghi `LichSuTrangThaiMon`; khi đạt `SanSang` thì phát thông báo cho phục vụ phụ trách lượt |
| **Luồng chính** | 1. Mở màn hình `/bep` hoặc `/quay`. 2. Hệ thống hiển thị các món `DaDat`, `DangChuanBi`, `ChoHuy` theo thứ tự thời gian kèm số bàn, ghi chú, đồng hồ chờ/nấu. 3. Bấm *Bắt đầu làm* ở món `DaDat`. 4. Chuyển `DangChuanBi` và ghi lịch sử. 5. Làm xong bấm *Sẵn sàng*. 6. Chuyển `SanSang` và ghi lịch sử. 7. Phát `item:status` báo phục vụ phụ trách và gỡ khỏi hàng đợi chế biến. |
| **Luồng thay thế** | **A2a:** món chờ > 15 phút tự đổi màu cảnh báo. **A2b:** Quầy chuyển chế độ gom đồ uống theo loại. **A2c:** xử lý thẻ yêu cầu hủy theo UC12 (A4a). |
| **Ngoại lệ** | **E3a:** thiếu nguyên liệu → chuyển sang UC14 (Báo hết món). **E4a/E6a:** món vừa bị hủy hoặc người khác đổi trạng thái → lỗi ghi đè (409). |

#### f) UC15 – Xác nhận phục vụ món

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ · **Nghiệp vụ / BFD:** NV07 / 7.1, 7.2 |
| **Tiền điều kiện** | Có món ở trạng thái `SanSang` thuộc lượt do phục vụ phụ trách |
| **Hậu điều kiện** | Món chuyển `DaPhucVu`, ghi lịch sử, gỡ khỏi danh sách thông báo và cập nhật lại thứ tự ưu tiên bàn |
| **Luồng chính** | 1. Hệ thống hiển thị thông báo nổi và số đỏ trên chuông *"Bàn X – món Y sẵn sàng"*. 2. Phục vụ mở danh sách thông báo hoặc chi tiết bàn. 3. Nhận món tại bếp/quầy, đối chiếu và mang ra bàn. 4. Bấm *Đã phục vụ*. 5. Hệ thống chuyển `SanSang → DaPhucVu` và ghi `LichSuTrangThaiMon`. 6. Gỡ món khỏi danh sách sẵn sàng và cập nhật dashboard ưu tiên. |
| **Luồng thay thế** | **A1a:** nếu lỡ thông báo nổi hoặc tạm mất kết nối, phục vụ vẫn thấy món khi mở hoặc tải lại trang. |
| **Ngoại lệ** | **E3a:** món sai/lỗi → không bấm *Đã phục vụ*, lập phiếu sự cố (UC17). **E5a:** trạng thái món không còn `SanSang` → lỗi ghi đè. |

#### g) UC18 – Yêu cầu thanh toán

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Phục vụ (chính); Thu ngân, Quản lý (nhận yêu cầu) · **Nghiệp vụ / BFD:** NV13 / 8.1 |
| **Quan hệ** | `<<extend>>` Mở lại bàn khi khách gọi thêm (R11) |
| **Tiền điều kiện** | Lượt đang `DangPhucVu` và có ít nhất 1 món tính tiền |
| **Hậu điều kiện** | Lượt và toàn bộ bàn của lượt chuyển `ChoThanhToan`; phát sự kiện `bill:requested` tới Thu ngân và Quản lý |
| **Luồng chính** | 1. Phục vụ chọn *Yêu cầu thanh toán* trên trang chi tiết bàn. 2. Hệ thống hiển thị bảng rà soát món và tạm tính (loại trừ món theo R3). 3. Phục vụ đối chiếu với khách và xác nhận gửi. 4. Hệ thống kiểm tra không còn món chưa phục vụ (R4). 5. Chuyển `LuotPhucVu` và các `Ban` sang `ChoThanhToan`. 6. Phát `bill:requested` sang Thu ngân. |
| **Luồng thay thế** | **A4a – Còn món chưa phục vụ:** cảnh báo và liệt kê các món chưa xong, chặn gửi cho tới khi phục vụ xong hoặc hủy/lập sự cố. **A-mở lại (R11):** nếu khách gọi thêm khi bàn `ChoThanhToan` và chưa có khoản thu, hệ thống tự chuyển bàn về `CoKhach`, lượt về `DangPhucVu`, hủy hóa đơn tạm (`DaHuy`) rồi cho gọi tiếp. |
| **Ngoại lệ** | **E5a:** trạng thái lượt đã đổi → lỗi ghi đè. **E-mở lại:** hóa đơn đã có khoản thanh toán hoặc đã `DaThanhToan` → không cho mở lại. |

#### h) UC19 – Thanh toán hóa đơn

| Mục | Nội dung |
| --- | --- |
| **Tác nhân** | Thu ngân, Quản lý · **Nghiệp vụ / BFD:** NV14 / 8.2–8.4 |
| **Quan hệ** | `<<include>>` Lập hóa đơn (tự tính tiền), Ghi nhận thanh toán · `<<extend>>` Giảm giá, Trả kết hợp, In hóa đơn |
| **Tiền điều kiện** | Lượt đang `ChoThanhToan` |
| **Hậu điều kiện** | Hóa đơn và lượt chuyển `DaThanhToan`; lưu đủ các dòng `ThanhToan` với tổng `SoTien ≥ TongTien` (hoặc xác nhận miễn phí 0đ khi giảm 100%) |
| **Luồng chính** | 1. Thu ngân/Quản lý chọn bàn trong danh sách chờ thanh toán. 2. Hệ thống tự tính `TamTinh` (R3) và kiểm tra ghi chú giảm giá sự cố từ Quản lý (nếu có). 3. Mở hoặc lập hóa đơn `ChuaThanhToan` với `TongTien = TamTinh - GiamGia`. 4. In hóa đơn 80mm gửi khách kiểm tra. 5. Chọn phương thức (Tiền mặt / Chuyển khoản). 6. Với tiền mặt, nhập `TienKhachDua` để hệ thống tính `TienThua`. 7. Xác nhận nhận tiền. 8. Lưu `ThanhToan`; khi tổng thu đủ `TongTien`, khóa hóa đơn và lượt sang `DaThanhToan`. 9. Bấm đóng lượt (UC20). |
| **Luồng thay thế** | **A1a:** lượt đã có hóa đơn tạm thì mở lại, không lập mới (D8). **A3a – Giảm giá (R10):** chọn *Khách đoàn* (≥ 10 khách: 5%) hoặc *Bù sự cố* (Thu ngân tự chọn ≤ 10%, hoặc tự áp mức 1–100% do Quản lý chốt trên phiếu sự cố kèm `MaNVDuyetGiam`). **A5a – Chuyển khoản:** hiển thị ảnh QR tĩnh và số tiền. **A5b/A5c – Nhiều khoản / Trả kết hợp:** lặp bước 5–8 cho nhiều khoản tiền mặt + chuyển khoản. **A6a – Miễn phí 0đ:** khi Quản lý chốt giảm 100%, dùng nút *Xác nhận miễn phí (0đ)*. |
| **Ngoại lệ** | **E3a:** đã có khoản thu → khóa giảm giá. **E3b:** không đủ điều kiện giảm hoặc phiếu sự cố chốt *"không bù trừ"* → từ chối 422. **E6a:** tiền khách đưa nhỏ hơn số tiền thu → từ chối. **E7a:** hóa đơn vừa bị hủy do khách gọi thêm (R11) → lỗi ghi đè. **E-sửa:** hóa đơn đã `DaThanhToan` → không sửa/hủy (R9). |

*(Đặc tả ngắn 16 Use Case còn lại xem đầy đủ tại **Phụ lục B**.)*
