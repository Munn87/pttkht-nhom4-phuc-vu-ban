# CHƯƠNG 6. KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

> Bản nháp chương 6 theo bố cục **6 chương + Phụ lục** (chuyển từ bản nháp Chương 10 cũ, đồng bộ lại cách phân tách *Phân tích* vs *Thiết kế* theo mạch OOAD/UML/RUP). **Mục 6.5 nhóm tự điền**: họ tên, mã số sinh viên, phần việc thực tế và tỉ lệ đóng góp.

## 6.1. Kết quả đạt được

### 6.1.1. Phân tích và thiết kế

- **Khảo sát & Mô hình hóa nghiệp vụ – Yêu cầu (Chương 1–2):** khảo sát hiện trạng quán bia hơi truyền thống và các phần mềm thương mại/mã nguồn mở; chuẩn hóa quy trình phục vụ 17 bước cùng 24 tình huống ngoại lệ (T1–T24); xây dựng Biểu đồ phân cấp chức năng mức logic gồm **9 chức năng chính, 36 chức năng lá** (khớp 100% phạm vi cài đặt); **18 biểu đồ hoạt động** có *swimlane* (NV00 + NV01–NV17); **11 luật nghiệp vụ R1–R11** cùng các quyết định chốt (D1–D15, P1–P7); **24 Use Case** đã cài đặt kèm đặc tả.
- **Phân tích hệ thống – mức logic (Chương 3):** **5 biểu đồ máy trạng thái** (bàn, lượt phục vụ, món, hóa đơn, phiếu sự cố); **mô hình ER mức khái niệm (Peter Chen)** gồm 15 thực thể và 2 liên kết nhiều–nhiều; **kiến trúc phân tầng 4 tầng** cùng 5 cơ chế phân tích; **9 biểu đồ tuần tự** và **5 biểu đồ lớp** (1 sơ đồ lớp thực thể miền + 4 sơ đồ lớp phân tích BCE) khớp với mã nguồn thật.
- **Thiết kế hệ thống – mức vật lý (Chương 4):** **sơ đồ triển khai** (Local LAN & Render Cloud); chuyển đổi sang **mô hình quan hệ 17 bảng** chuẩn 3NF kèm 7 cột phi chuẩn có chủ đích, **ERD Crow's Foot** và **CSDL vật lý SQLite** (27 khóa ngoại, CHECK, 3 chỉ mục); thiết kế giao thức HTTP/Socket.IO, giao diện theo 6 vai trò/thiết bị và hệ thống cơ chế kiểm soát.

### 6.1.2. Sản phẩm

Ứng dụng web chạy gọn trên một laptop trong quán (và hỗ trợ bản Cloud Demo trên Render.com); nhân viên dùng điện thoại, máy tính bảng, máy tính qua trình duyệt mà không phải cài đặt thêm ứng dụng. Hệ thống phục vụ đầy đủ 6 vai trò: phục vụ, bếp, quầy bia, thu ngân, dọn bàn và quản lý.

| Nhóm | Đã làm | Chưa làm |
| --- | --- | --- |
| Bắt buộc (B1–B19) | Đủ 19 chức năng, phủ trọn 17 nghiệp vụ | – |
| Nên có (N1–N14) | N1 bia theo cốc/ca/tháp, N2 quầy gom đồ uống theo loại, N3 chuyển bàn, N4 phần trả kết hợp nhiều khoản, N5 giảm giá theo lý do, N7 khách bỏ về, N8 món bán chạy, N9 nhân viên và tài khoản, N11 sản lượng bia và món hủy/trả, N12 ghi chú nhanh, N13 tổng kết thu theo ca, N14 xuất CSV | N4 phần chia đều N người (bỏ theo D15), N10 quản lý danh mục |

### Bảng 6.1. Mức độ hoàn thành chức năng so với kế hoạch

Những điểm nổi bật so với các phần mềm thương mại đã khảo sát:

- **Theo dõi từng món và thông báo thời gian thực cho đủ 6 vai trò:** món tự tách về bếp hoặc quầy kèm đồng hồ kép (tổng chờ / thời gian nấu); cả 6 vai trò đều nhận thông báo trực tiếp mà không phải tải lại trang. Phù hợp đặc thù bia ra nhanh, món nhắm ra chậm và gọi thêm liên tục (nút `+1 cốc`).
- **Thực đơn trực quan sát quán bia hơi thực tế:** đủ 40/40 ảnh món đúng định lượng và mặt bằng giá Hà Nội, hỗ trợ phóng to ảnh ngay trên màn gọi món để giới thiệu khách (UC10) và cho phép quản lý tải/đổi ảnh trực tiếp không cần sửa mã nguồn.
- **Luật nghiệp vụ được cưỡng chế ở máy chủ:** hủy món theo trạng thái (R2), không tính tiền món hủy/hết/trả lại (R3), chỉ thanh toán khi đã phục vụ hết món (R4), giữ giá lúc gọi (R9), phân quyền theo khu (R6; quản lý hỗ trợ được cả phục vụ và thu ngân khi đông khách). Ẩn nút trên giao diện chỉ là lớp hỗ trợ.
- **Chống xung đột khi nhiều người cùng thao tác:** giao dịch `BEGIN IMMEDIATE` kết hợp kiểm tra trạng thái cũ khi cập nhật, người thao tác sau nhận mã `409` *"Dữ liệu đã thay đổi, vui lòng tải lại"* thay vì ghi đè.
- **Truy vết đầy đủ:** mọi lần đổi trạng thái món đều ghi ai làm, lúc nào, lý do; báo cáo món hủy/trả lại trích xuất trực tiếp từ lịch sử này.
- **Phủ các nghiệp vụ thực tế ít được phần mềm POS chú trọng:** tab bàn cần ưu tiên cho phục vụ, phiếu chăm sóc và xử lý sự cố liên thông 3 vai trò (Phục vụ – Quản lý – Thu ngân), bàn giao ca và màn hình dọn bàn riêng.

### 6.1.3. Kiểm thử

**62/62 test case** kiểm tra luật nghiệp vụ R1–R11 và các chức năng mở rộng (chuyển bàn N3, khách bỏ về N7, quản lý thao tác thu ngân, thông báo phục vụ B11, 40 ảnh món/QR và liên thông xử lý sự cố sang Phục vụ & Thu ngân) chạy tự động trên trình duyệt thật bằng một lệnh duy nhất đều đạt 100%. Ứng dụng cài mới từ đầu theo README trên thư mục sạch thành công (Chương 5).

## 6.2. Hạn chế

### 6.2.1. Hạn chế về chức năng

- Không có chức năng **chia đều hóa đơn cho N người** (D15): khi khách tự chia tiền, thu ngân ghi nhận từng khoản thu riêng trên cùng hóa đơn.
- Chưa cài đặt **quản lý danh mục món** (N10 / UC23): thêm hoặc sửa danh mục hiện phải chỉnh trong dữ liệu mẫu.
- Chuyển khoản dùng **ảnh QR tĩnh**, thu ngân tự xác nhận đã nhận tiền; chưa tích hợp cổng thanh toán tự động.
- **Chuyển bàn** chỉ hỗ trợ trong cùng khu được phân công và khi lượt đang phục vụ; **khách bỏ về** không áp dụng nếu hóa đơn đã thu một phần (P6, P7).
- **Không in lại hóa đơn** sau khi đóng lượt và chưa có trang tra cứu lịch sử hóa đơn cũ.
- CSDL **không lưu nhân viên dọn bàn** thực hiện từng lượt dọn; số bàn đã dọn trong ca chỉ giữ theo phiên đăng nhập.
- Các mở rộng chủ động cắt để bảo đảm chất lượng luồng chính: gộp hai bàn đang có order, chuyển món mang nhầm sang bàn khác, tách bàn và chia hóa đơn theo món, khách tự gọi món bằng QR, đặt bàn trước, nhân viên tự đổi mật khẩu, combo/khuyến mãi giờ vàng, phụ thu vỡ cốc, quản lý kho nguyên liệu.

### 6.2.2. Hạn chế về kỹ thuật

- Mô hình một máy chủ chạy laptop với CSDL SQLite một tệp phù hợp một quán độc lập, nhưng **chưa có sao lưu tự động** và máy chủ gặp sự cố sẽ làm gián đoạn toàn quán.
- Vận hành mạng nội bộ quán dùng HTTP thuần, **chưa có HTTPS nội bộ**; chưa hỗ trợ chế độ ngoại tuyến (*offline*) khi mất Wi-Fi.
- **Kiểm thử còn giới hạn** (mục 5.5.5): chưa kiểm thử tải giờ cao điểm, chưa kiểm thử tự động bố cục hiển thị, kiểm thử thời gian thực nhiều thiết bị thật mới thực hiện thủ công.

## 6.3. Hướng phát triển

1. **Thanh toán:** Tích hợp VietQR động kèm số tiền/nội dung theo từng hóa đơn và đối soát webhook tự động; bổ sung chia đều, chia hóa đơn theo món và tra cứu/in lại hóa đơn cũ.
2. **Phục vụ:** Hỗ trợ gộp hai bàn đang có order, chuyển món mang nhầm bàn, khách tự gọi món bằng QR tại bàn (qua bước phục vụ duyệt) và đặt bàn trước.
3. **Bếp và kho:** Kết nối máy in nhiệt in phiếu bếp/quầy tự động; bổ sung quản lý kho nguyên liệu theo định mức món và cảnh báo sắp hết hàng.
4. **Quản lý và phân tích:** Hoàn thiện quản lý danh mục (N10), khuyến mãi giờ vàng/combo; bổ sung biểu đồ trực quan, so sánh giữa các kỳ và thống kê thời gian chế biến trung bình từng món.
5. **Hạ tầng:** Thiết lập sao lưu CSDL định kỳ, bật HTTPS nội bộ và nâng cấp sang hệ quản trị CSDL đa kết nối (như PostgreSQL) khi mở rộng chuỗi nhiều chi nhánh.

## 6.4. Bài học kinh nghiệm

- **Phân tích kỹ trước khi cài đặt:** Chuẩn hóa 11 luật nghiệp vụ (R1–R11) và chốt các điểm mở (D1–D15, P1–P7) thành tài liệu thống nhất giúp cả nhóm và công cụ AI viết mã theo cùng một đặc tả, đồng thời là căn cứ rõ ràng để xây dựng bộ test case.
- **Kiểm thử tự động hóa theo luật nghiệp vụ:** Bộ script 62 case giúp phát hiện nhanh lỗi hồi quy sau mỗi lần gộp nhánh và buộc nhóm kiểm chứng kết quả bằng con số cụ thể trên CSDL.
- **Đối chiếu chặt sơ đồ với mã nguồn:** Bảo đảm tên bảng, cột, route và luồng tương tác giữa báo cáo (Chương 2–4) và mã nguồn (Chương 5) thống nhất tuyệt đối, thuận tiện cho bảo vệ vấn đáp.
- **Quy trình Git rõ ràng và kiểm soát khi dùng AI:** Mỗi tính năng làm trên nhánh riêng qua Pull Request; các thao tác phức tạp (tính tiền, hủy món, chuyển bàn, bàn giao ca) đều rà soát câu SQL trước khi gộp và kiểm tra chéo giao diện.

## 6.5. Phân công và mức độ đóng góp

> Nhóm tự điền họ tên, MSSV, phần việc thực tế và tỉ lệ đóng góp trước khi xuất bản PDF nộp bài.

| Thành viên | Họ tên, MSSV | Phân công theo kế hoạch | Phần việc thực tế | Đóng góp (%) |
| --- | --- | --- | --- | --- |
| TV1 | | Đăng nhập, ca làm việc, quản lý (B1–B4, B17, B18); CSDL; thiết kế giao diện toàn hệ thống | | |
| TV2 | | Bàn, gọi món (B5–B7, B12, N3) | | |
| TV3 | | Bếp và quầy (B8–B11, B13, N2) | | |
| TV4 | | Thanh toán, dọn bàn, thống kê (B14–B16, B19, N4, N5, N7, N8) | | |

### Bảng 6.2. Bảng phân công công việc và mức độ đóng góp của thành viên Nhóm 4
