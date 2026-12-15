# CHƯƠNG 10. KẾT LUẬN

> Bản nháp chương 10 của báo cáo. Số liệu cập nhật theo **bản hoàn thiện ngày 15/12/2026** trên nhánh `feature/announce` (62/62 test tự động đạt). **Mục 10.5 nhóm tự điền**: họ tên, mã số sinh viên, phần việc thực tế và tỉ lệ đóng góp.

## 10.1. Kết quả đạt được

### 10.1.1. Phân tích và thiết kế

- **Khảo sát:** hiện trạng quán bia hơi truyền thống và các phần mềm bán hàng đang dùng cho nhà hàng; quy trình phục vụ 17 bước; 24 tình huống ngoại lệ (T1–T24) như ghép bàn, khách gọi thêm khi đã tính tiền, món hết giữa chừng, khách bỏ về.
- **Phân tích:** biểu đồ phân cấp chức năng chuẩn mức logic gồm 9 chức năng chính, 36 chức năng lá (khớp 100% với phạm vi cài đặt); 11 luật nghiệp vụ R1–R11 và các quyết định đã chốt (D1–D15, P1–P7); 24 use case đã cài đặt kèm đặc tả; 18 biểu đồ hoạt động theo nghiệp vụ; 5 biểu đồ trạng thái (bàn, lượt phục vụ, món, hóa đơn, phiếu sự cố).
- **Thiết kế:** kiến trúc client–server phân tầng và sơ đồ triển khai; 9 biểu đồ tuần tự và biểu đồ lớp (phân tích BCE + thiết kế) vẽ theo mã thật; ERD (Peter Chen + quan hệ) 17 bảng; thiết kế giao thức, giao diện theo vai trò và thiết bị, cơ chế kiểm soát, cơ sở dữ liệu vật lý (chương 8).

### 10.1.2. Sản phẩm

Ứng dụng web chạy trên một laptop trong quán, nhân viên dùng điện thoại, máy tính bảng, máy tính qua wifi, không cài thêm ứng dụng. Hệ thống phục vụ 6 vai trò: phục vụ, bếp, quầy bia, thu ngân, dọn bàn, quản lý.

| Nhóm | Đã làm | Chưa làm |
| --- | --- | --- |
| Bắt buộc (B1–B19) | Đủ 19 chức năng, phủ 17 nghiệp vụ | – |
| Nên có (N1–N14) | N1 bia theo cốc/ca/tháp, N2 quầy gom đồ uống theo loại, N3 chuyển bàn, N4 phần trả kết hợp nhiều khoản, N5 giảm giá theo lý do, N7 khách bỏ về, N8 món bán chạy, N9 nhân viên và tài khoản, N11 sản lượng bia và món hủy/trả, N12 ghi chú nhanh, N13 tổng kết thu theo ca, N14 xuất CSV | N4 phần chia đều N người (bỏ theo D15), N10 quản lý danh mục |

### Bảng 10.1. Mức độ hoàn thành chức năng

Những điểm nhóm cho là làm tốt so với các phần mềm bán hàng nhà hàng đã khảo sát:

- **Theo dõi từng món và thông báo thời gian thực cho đủ 6 vai trò:** món tự tách về bếp hoặc quầy kèm đồng hồ kép (tổng chờ / thời gian nấu); bếp, quầy, phục vụ, thu ngân, dọn bàn và quản lý đều nhận thông báo trực tiếp mà không phải tải lại trang. Hợp với đặc thù bia ra nhanh, món nhắm ra chậm, khách gọi thêm liên tục (nút "+1 cốc").
- **Thực đơn trực quan sát quán bia hơi thực tế:** đủ 40/40 ảnh món đúng định lượng và mặt bằng giá Hà Nội, hỗ trợ phóng to ảnh ngay trên màn gọi món để giới thiệu khách (UC08) và cho phép quản lý tải/đổi ảnh trực tiếp không cần sửa mã nguồn.
- **Luật nghiệp vụ được giữ ở máy chủ:** hủy món theo trạng thái (R2), không tính tiền món hủy/hết/trả lại (R3), chỉ thanh toán khi đã phục vụ hết món (R4), giữ giá lúc gọi (R9), phân quyền theo khu (R6; quản lý hỗ trợ được cả phục vụ và thu ngân khi đông khách). Ẩn nút trên giao diện chỉ là phụ.
- **Nhiều người cùng thao tác vẫn đúng:** giao dịch và kiểm tra trạng thái cũ khi cập nhật, người đến sau nhận "Dữ liệu đã thay đổi, vui lòng tải lại" thay vì ghi đè.
- **Truy vết:** mỗi lần đổi trạng thái món đều ghi ai làm, lúc nào, lý do; báo cáo món hủy/trả lại lấy từ đây.
- **Các nghiệp vụ phần mềm thương mại ít làm:** bàn cần ưu tiên cho phục vụ, phiếu chăm sóc và sự cố có xử lý, bàn giao ca, màn hình dọn bàn.

### 10.1.3. Kiểm thử

62/62 test case theo luật nghiệp vụ (R1–R11) và chức năng mở rộng (chuyển bàn N3, khách bỏ về N7, quản lý thu ngân, thông báo phục vụ B11, 40 ảnh món và QR thanh toán, liên thông xử lý sự cố sang Phục vụ & Thu ngân) chạy tự động trên trình duyệt thật bằng một lệnh duy nhất đều đạt 100%. Ứng dụng cài được từ đầu theo README trên thư mục mới (chương 9).

## 10.2. Hạn chế

### Chức năng

- Không có **chia đều hóa đơn cho N người** (D15): khách tự chia thì thu ngân ghi từng khoản thu.
- Chưa có **quản lý danh mục món** (N10): thêm hoặc đổi danh mục phải sửa dữ liệu mẫu.
- Chuyển khoản dùng **ảnh QR tĩnh**, thu ngân tự kiểm tra đã nhận tiền; hệ thống không tự xác nhận giao dịch.
- **Chuyển bàn** chỉ trong khu được phân công và chỉ khi bàn đang phục vụ; **khách bỏ về** không xử lý được khi hóa đơn đã thu một phần (P6, P7).
- **Không in lại hóa đơn** sau khi đóng lượt và không có trang tra cứu hóa đơn cũ.
- CSDL **không lưu người dọn bàn nào**; số bàn đã dọn trong ca chỉ lấy theo phiên đăng nhập.
- Các mục nhóm chủ động không làm vì đụng nhiều bảng và nhiều luật (kế hoạch mục 2): gộp hai bàn đang có order, chuyển món mang nhầm sang bàn khác, tách bàn và chia hóa đơn theo món, khách tự gọi món bằng mã QR, đặt bàn trước, nhân viên tự đổi mật khẩu, combo và khuyến mãi theo giờ, phụ thu vỡ cốc, quản lý kho.

### Kỹ thuật

- Một máy chủ chạy trên laptop với CSDL SQLite một file: phù hợp một quán, nhưng **không có sao lưu tự động** và máy chủ hỏng thì cả quán dừng.
- Chỉ dùng trong mạng nội bộ của quán, **chưa có HTTPS**; mất wifi thì không thao tác được (không có chế độ ngoại tuyến).
- **Kiểm thử còn hạn chế** (mục 9.5.5): chưa kiểm thử tải giờ cao điểm, chưa đánh giá bố cục tự động, realtime giữa nhiều thiết bị thật chỉ thử bằng tay.

## 10.3. Hướng phát triển

1. **Thanh toán:** QR động theo từng hóa đơn và tự xác nhận khi nhận được tiền; chia đều và chia theo món; in lại, tra cứu hóa đơn cũ.
2. **Phục vụ:** gộp hai bàn đang có order, chuyển món nhầm bàn, khách tự gọi món bằng QR tại bàn, đặt bàn trước.
3. **Bếp và kho:** in phiếu bếp bằng máy in nhiệt; quản lý nguyên liệu, tự trừ kho theo món đã bán, cảnh báo sắp hết món.
4. **Quản lý:** quản lý danh mục, combo và khuyến mãi theo giờ; báo cáo có biểu đồ, so sánh giữa các kỳ, thời gian phục vụ trung bình mỗi món.
5. **Hạ tầng:** sao lưu CSDL định kỳ, HTTPS, chuyển sang hệ quản trị CSDL nhiều người dùng (ví dụ PostgreSQL) khi mở nhiều chi nhánh.

## 10.4. Bài học rút ra

- **Phân tích kỹ trước khi viết mã:** chốt luật nghiệp vụ (R1–R11) và các điểm còn mơ hồ (D, P) thành văn bản giúp cả nhóm và công cụ AI sinh mã theo cùng một cách hiểu, và là căn cứ để viết test case.
- **Viết test case từ luật, chạy lặp lại được:** bộ test tự động phát hiện lỗi hồi quy sau mỗi lần sửa, và buộc nhóm mô tả kết quả mong đợi bằng con số cụ thể.
- **Vẽ biểu đồ tuần tự và lớp sau khi có mã:** sơ đồ khớp với hệ thống thật, dễ trả lời vấn đáp.
- **Làm việc qua nhánh và Pull Request:** mỗi việc một nhánh nhỏ, có người xem lại phần giao diện; rà soát chéo của thành viên (11/12) tìm ra những chỗ người làm không nhận thấy.
- **Dùng AI có quy tắc:** file hướng dẫn chung (`CLAUDE.md`) quy định công nghệ, tên bảng, luật bắt buộc và những file không được sửa; các thao tác phức tạp (tính tiền, hủy món, bàn giao ca, chuyển bàn) phải mô tả câu SQL để người duyệt trước khi viết mã; mã sinh ra luôn được đọc lại và chạy test.

## 10.5. Phân công và đóng góp

> Nhóm điền. Cột "Phân công theo kế hoạch" lấy từ kế hoạch (mục 8) và `CLAUDE.md`; ghi phần việc **thực tế** từng người đã làm vào cột tiếp theo.

| Thành viên | Họ tên, MSSV | Phân công theo kế hoạch | Phần việc thực tế | Đóng góp (%) |
| --- | --- | --- | --- | --- |
| TV1 | | Đăng nhập, ca làm việc, quản lý (B1–B4, B17, B18); CSDL; thiết kế giao diện toàn hệ thống | | |
| TV2 | | Bàn, gọi món (B5–B7, B12, N3) | | |
| TV3 | | Bếp và quầy (B8–B11, B13, N2) | | |
| TV4 | | Thanh toán, dọn bàn, thống kê (B14–B16, B19, N4, N5, N7, N8) | | |

### Bảng 10.2. Phân công và đóng góp
