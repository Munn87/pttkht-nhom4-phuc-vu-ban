# KHUNG BÁO CÁO HOÀN THIỆN ĐỀ TÀI

**Đề tài:** Hệ thống quản lý phục vụ bàn nhà hàng bia hơi (Nhóm 4 – MI3120)

> Tài liệu thống nhất cấu trúc báo cáo cuối kỳ cho các thành viên, sắp xếp theo quy trình **OOAD + UML (khung RUP)** và khớp với các hiện vật trong `docs/`, `database/` và `src/`.

---

## MỞ ĐẦU *(Tùy chọn, 1–2 trang)*
- Lý do chọn đề tài, tóm tắt bài toán và cấu trúc báo cáo.

---

## CHƯƠNG 1. KHẢO SÁT

### 1.1. Bối cảnh và khảo sát hiện trạng nghiệp vụ quán bia hơi
- Đặc thù vận hành quán bia hơi (đồ uống ra nhanh, đồ nhắm ra chậm, gọi thêm liên tục, phục vụ theo khu, giờ cao điểm).
- Quy trình phục vụ hiện trạng (17 bước nghiệp vụ từ nhận ca → mở bàn → gọi món → chế biến → phục vụ → thanh toán → dọn bàn → bàn giao ca).
- Tổng hợp các vấn đề tồn đọng và **24 tình huống ngoại lệ thực tế (`T1–T24`)** (ghép bàn, chuyển bàn, báo hết món giữa chừng, đổi/hủy món, khách bỏ về, ghi đè đồng thời…).

### 1.2. Khảo sát các hệ thống tham khảo
- Khảo sát các phần mềm quản lý nhà hàng/POS phổ biến (ưu điểm, hạn chế khi áp dụng cho đặc thù quán bia hơi).
- Bảng so sánh đối chiếu và rút ra điểm cần giải quyết của hệ thống đề xuất.

### 1.3. Mục tiêu, phạm vi đề tài
- Mục tiêu hệ thống (đối tượng sử dụng là 6 vai trò nhân viên, thiết bị sử dụng qua mạng LAN/Wi-Fi).
- Phạm vi chức năng: danh mục **19 chức năng bắt buộc (`B1–B19`)** và **14 chức năng nên có (`N1–N14`)** (nêu rõ các mục đã hoàn thiện và các mục loại bỏ/chưa làm như chia đều hóa đơn `D15`, quản lý danh mục `N10`).

### 1.4. Quy trình phát triển phần mềm áp dụng (OOAD + UML theo khung RUP)
- Giải thích ngắn gọn cách nhóm áp dụng 4 pha của RUP (Khởi tạo – Tinh chế – Xây dựng – Chuyển giao) kết hợp hướng đối tượng OOAD và các biểu đồ UML xuyên suốt các chương sau.

---

## CHƯƠNG 2. ĐẶC TẢ YÊU CẦU

### 2.1. Biểu đồ phân cấp chức năng (BFD)
- *(Ghi chú vai trò: bước hệ thống hóa cây chức năng từ khảo sát làm đầu vào cho mô hình Use Case).*
- Biểu đồ phân cấp chức năng tổng thể (9 nhóm, 42 chức năng lá) và mô tả ngắn các phân hệ.

### 2.2. Yêu cầu hệ thống
- **2.2.1. Yêu cầu chức năng:** Phân nhóm theo 6 vai trò (Phục vụ, Bếp, Quầy bia, Thu ngân, Dọn bàn, Quản lý).
- **2.2.2. Yêu cầu phi chức năng:** Hiệu năng/độ trễ thời gian thực, khả năng dùng trên điện thoại (tối đa ~3 thao tác gọi món), tính sẵn sàng khi rớt mạng tạm thời, bảo mật & phân quyền, tính nhất quán dữ liệu.
- **2.2.3. Các quy tắc nghiệp vụ cốt lõi (`R1–R11`):** Bảng tổng hợp 11 luật nghiệp vụ và các quyết định chốt phạm vi (`D1–D15`, `P1–P7`).

### 2.3. Biểu đồ hoạt động (Activity Diagram)
- Trình bày **6 biểu đồ hoạt động cốt lõi** (gồm luồng tổng thể `NV00` và 5 quy trình trọng tâm: Mở bàn/Gọi món, Chế biến Bếp/Quầy, Đổi/Hủy món, Thanh toán, Bàn giao ca).
- *(12 biểu đồ hoạt động còn lại dẫn chiếu sang **Phụ lục A**).*

### 2.4. Mô hình Use Case
- **2.4.1. Các tác nhân (Actors):** Định nghĩa 6 tác nhân và mối quan hệ kế thừa/kiêm nhiệm (Quản lý thao tác được nghiệp vụ Phục vụ).
- **2.4.2. Biểu đồ Use Case:** Biểu đồ Use Case tổng quát (`UC_TongQuat`) và 4 biểu đồ phân rã theo nhóm vai trò (`UC_PhucVu`, `UC_BepQuay`, `UC_ThuNgan_DonBan`, `UC_QuanLy`).
- **2.4.3. Đặc tả chi tiết 8 Use Case chính:** `UC05` (Bàn giao ca), `UC07` (Mở bàn), `UC10` (Gọi món), `UC12` (Đổi/hủy món), `UC13` (Cập nhật trạng thái chế biến), `UC15` (Xác nhận phục vụ món), `UC18` (Yêu cầu thanh toán), `UC19` (Thanh toán hóa đơn).
- *(Bảng tóm tắt **16 Use Case phụ** dẫn chiếu sang **Phụ lục A**).*

---

## CHƯƠNG 3. PHÂN TÍCH HỆ THỐNG

### 3.1. Phân tích kiến trúc
- Kiến trúc phân tích tổng quan (Client–Server, tách biệt tầng trình diễn, điều khiển nghiệp vụ và thực thể dữ liệu).
- Các cơ chế kiến trúc chung (xác thực phiên, phân quyền theo vai trò & khu vực, cập nhật thời gian thực, giao dịch chống ghi đè đồng thời).

### 3.2. Phân tích Use Case
- **3.2.1. Xác định các lớp phân tích (Boundary – Control – Entity):** Bảng ánh xạ từ Use Case sang các lớp Biên, Điều khiển, Thực thể.
- **3.2.2. Biểu đồ tuần tự hiện thực hóa Use Case (Sequence Diagram):** Trình bày các biểu đồ tuần tự cho những luồng nghiệp vụ chính (Mở bàn, Gọi món, Đổi/hủy món, Bếp/Quầy cập nhật món, Thanh toán, Bàn giao ca…).
- **3.2.3. Biểu đồ lớp tổng thể (Analysis Class Diagram):** Mối quan hệ, thuộc tính và phương thức chính của các lớp trong hệ thống.

### 3.3. Phân tích trạng thái đối tượng (State Machine Diagram)
- 5 biểu đồ máy trạng thái kèm điều kiện chuyển trạng thái:
  1. Bàn (`Ban`)
  2. Lượt phục vụ (`LuotPhucVu`)
  3. Món trong order (`ChiTietOrder`)
  4. Hóa đơn (`HoaDon`)
  5. Yêu cầu / Sự cố (`YeuCauSuCo`)

### 3.4. Phân tích dữ liệu (Mô hình thực thể – liên kết ER)
- Xác định các thực thể, thuộc tính, khóa và bản số liên kết.
- Sơ đồ ERD tổng thể (17 thực thể/bảng), làm bước chuyển tiếp sang thiết kế CSDL ở Chương 4.

---

## CHƯƠNG 4. THIẾT KẾ HỆ THỐNG

### 4.1. Thiết kế tổng thể và triển khai vật lý
- **Quyết định kiến trúc & lựa chọn công nghệ:** Lý do chọn kiến trúc Server-Side Rendering (EJS) + Express + SQLite + Socket.IO thay cho SPA/ORM.
- **Kiến trúc thành phần 4 tầng:** Mô tả 4 tầng (Client/Browser – Presentation/EJS & Route – Business/Middleware & Transaction – Data/SQLite) và ánh xạ tương ứng với cấu trúc `src/`.
- **Sơ đồ triển khai:** Mô hình triển khai thực tế trên **Local LAN/Wi-Fi nội bộ** (1 laptop server + các thiết bị trạm), và ghi chú **phương án mở rộng Cloud** (mô hình tham khảo/định hướng).
- **Chuẩn mực thể hiện:** Quy ước đặt tên (PascalCase cho DB, camelCase cho JS, kebab-case cho route), định dạng tiền tệ VNĐ (số nguyên), thời gian (`YYYY-MM-DD HH:MM:SS`).

### 4.2. Thiết kế cơ sở dữ liệu
- **4.2.1. Chuyển đổi ER sang mô hình quan hệ, chuẩn hóa 3NF và thiết kế phi chuẩn:** Giải thích các bảng trung gian (`LuotPhucVu_Ban`) và các trường hợp phi chuẩn hóa có chủ đích (như lưu `DonGiaBan` tại thời điểm gọi món để giữ giá theo luật `R9`, lưu `LichSuTrangThaiMon`).
- **4.2.2. Sơ đồ cơ sở dữ liệu quan hệ / vật lý:** Sơ đồ 17 bảng kèm khóa chính, khóa ngoại, kiểu dữ liệu SQLite và chỉ mục (index). *(Từ điển dữ liệu chi tiết 17 bảng đặt ở **Phụ lục B**).*

### 4.3. Thiết kế giao thức
- Mô hình 2 kênh giao tiếp: **HTTP (GET/POST)** cho toàn bộ thao tác đọc/ghi và **WebSocket (Socket.IO)** chỉ dùng để phát tín hiệu cập nhật.
- Bảng mã trạng thái HTTP nghiệp vụ (200, 400, 403, 404, 409) và cấu trúc JSON trả về.
- Danh sách endpoint theo phân hệ và thiết kế phòng (room) + sự kiện (event) Socket.IO.

### 4.4. Thiết kế giao diện
- **4.4.1. Nguyên tắc thiết kế, hệ màu và hiển thị trạng thái:** Chuẩn UI cho điện thoại/tablet, bảng màu trạng thái thống nhất.
- **4.4.2. Thiết kế menu / điều hướng theo vai trò:** Cấu trúc điều hướng riêng cho 6 vai trò.
- **4.4.3. Thiết kế các màn hình chức năng chính:** Mô tả bố cục kèm ảnh chụp màn hình thực tế từng phân hệ.
- **4.4.4. Thiết kế báo cáo và hóa đơn:** Màn hình chi tiết hóa đơn, tổng kết ca, báo cáo quản lý và xuất dữ liệu CSV.

### 4.5. Thiết kế các kiểm soát
- **Chính xác:** Kiểm tra dữ liệu đầu vào ở server, khóa trạng thái chống ghi đè đồng thời (`WHERE Ma = ? AND TrangThai = ?`), transaction nhiều bảng.
- **An toàn & Bí mật:** Băm mật khẩu (`bcrypt`), quản lý phiên (`express-session`), phân quyền 2 lớp (`requireRole` + kiểm tra khu vực phân công).
- **Toàn vẹn:** Ràng buộc khóa ngoại, kiểm soát chuyển trạng thái hợp lệ, ghi log lịch sử đổi trạng thái món (`LichSuTrangThaiMon`).

---

## CHƯƠNG 5. CÀI ĐẶT, TRIỂN KHAI VÀ KIỂM THỬ

### 5.1. Công nghệ sử dụng và cấu trúc mã nguồn
- Bảng phiên bản công nghệ cụ thể theo `package.json` (Node.js, Express 5, EJS 7, Bootstrap 5, Socket.IO 4, `better-sqlite3`, `bcrypt`, `express-session`).
- Cây thư mục mã nguồn (`src/`, `database/`, `tests/`) và vai trò từng thư mục/module.

### 5.2. Hướng dẫn cài đặt và triển khai vận hành (LAN/Wi-Fi nội bộ)
- Yêu cầu môi trường, các bước khởi tạo CSDL (`npm run db:reset`), khởi chạy máy chủ (`npm start`).
- Cấu hình mạng LAN/Wi-Fi nội bộ để điện thoại/tablet truy cập qua IP máy chủ và danh sách tài khoản demo theo vai trò.

### 5.3. Một số điểm cài đặt nghiệp vụ cốt lõi
- Minh họa logic xử lý trọng tâm:
  - Giao dịch mở bàn/gọi món và tự động tách món về Bếp hoặc Quầy.
  - Cơ chế chống ghi đè đồng thời (HTTP 409) và ghi `LichSuTrangThaiMon`.
  - Tính tiền hóa đơn, giảm giá tối đa 10% và đóng lượt phục vụ.
  - Phát sự kiện Socket.IO theo phòng vai trò/khu vực và cơ chế tự đồng bộ khi kết nối lại.

### 5.4. Kiểm thử hệ thống
- Phương pháp và phạm vi kiểm thử (kiểm thử theo luật nghiệp vụ `R1–R11` và chức năng trên các vai trò).
- Tổng hợp kết quả kiểm thử (54 test case, tỷ lệ đạt của test tự động và test thủ công). *(Chi tiết từng test case dẫn chiếu sang **Phụ lục C** nếu cần).*

---

## CHƯƠNG 6. KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

### 6.1. Kết quả đạt được
- Tổng kết mức độ hoàn thành về mặt phân tích – thiết kế, sản phẩm phần mềm (đáp ứng 19/19 chức năng bắt buộc và các chức năng nên có) và kết quả kiểm thử.

### 6.2. Đánh giá hệ thống
- **Điểm mạnh:** Bám sát đặc thù quán bia hơi, xử lý tốt nghiệp vụ thời gian thực và chống ghi đè, kiểm soát chặt luật nghiệp vụ ở server, dễ triển khai không cần hạ tầng phức tạp.
- **Hạn chế:** Giao diện chưa hỗ trợ in bill nhiệt trực tiếp qua máy in ESC/POS, SQLite giới hạn khi mở rộng nhiều chi nhánh/nhiều server, một số chức năng mở rộng chưa triển khai.

### 6.3. Hướng phát triển
- Tích hợp máy in hóa đơn/phiếu bếp qua mạng LAN, mở rộng CSDL sang PostgreSQL/MySQL nếu triển khai nhiều chi nhánh hoặc Cloud, bổ sung quản lý kho nguyên liệu và đặt bàn trước.

### 6.4. Phân công và mức độ đóng góp
- Bảng phân công công việc, module phụ trách và tỷ lệ (%) đóng góp của từng thành viên trong nhóm.

---

## TÀI LIỆU THAM KHẢO
- Danh sách giáo trình, slide môn học Phân tích thiết kế hệ thống (MI3120), tài liệu chuẩn UML/RUP và tài liệu kỹ thuật công nghệ sử dụng.

---

## PHỤ LỤC
- **Phụ lục A:** 12 biểu đồ hoạt động còn lại + Bảng tóm tắt 16 Use Case phụ.
- **Phụ lục B:** Từ điển dữ liệu đầy đủ 17 bảng trong CSDL.
- **Phụ lục C *(khuyến nghị thêm nếu bảng test dài)*:** Danh sách chi tiết 54 test case kiểm thử hệ thống.
