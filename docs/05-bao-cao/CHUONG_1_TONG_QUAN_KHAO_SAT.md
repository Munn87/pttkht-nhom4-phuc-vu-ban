# CHƯƠNG 1. TỔNG QUAN VÀ KHẢO SÁT HIỆN TRẠNG

> Bản nháp chương 1 theo bố cục **6 chương + Phụ lục** (mạch **OOAD + UML + RUP**). Tổng hợp từ tài liệu khảo sát nghiệp vụ, khảo sát hệ thống hiện có và kế hoạch bài tập lớn của Nhóm 4.

Chương này trình bày bối cảnh thực tế của bài toán phục vụ bàn tại nhà hàng bia hơi, phân tích những tồn tại của cách làm thủ công, đối chiếu với các phần mềm quản lý nhà hàng hiện có để định vị sản phẩm, đồng thời xác định mục tiêu, tác nhân, phạm vi và quy trình phát triển áp dụng cho toàn bộ đồ án.

## 1.1. Bối cảnh và khảo sát hiện trạng

### 1.1.1. Đặc thù vận hành của nhà hàng bia hơi

Nhóm xây dựng bài toán trên mô hình một nhà hàng bia hơi quy mô vừa tại Hà Nội với các thông số vận hành giả định làm căn cứ phân tích:

| Hạng mục | Mô tả hiện trạng / giả định |
| --- | --- |
| Quy mô không gian | **30 bàn**, chia 3 khu: *Trong nhà* (12 bàn), *Tầng 2* (10 bàn) và *Vỉa hè* (8 bàn nhựa, thường xuyên phải ghép hoặc chuyển bàn) |
| Khung giờ & ca làm việc | Mở cửa 15:00–23:00, chia 2 ca: **Ca chiều** (15:00–19:00) và **Ca tối** (19:00–23:00); giờ cao điểm từ 17:30–21:00 và các tối cuối tuần hoặc có bóng đá |
| Nhân sự mỗi ca (~10 người) | 4 phục vụ (phân theo khu, riêng khu Trong nhà 2 người), 2 nhân viên bếp, 1 nhân viên quầy bia, 1 thu ngân, 1 nhân viên dọn bàn, 1 quản lý ca |
| Thực đơn đặc thù | Bia hơi bán theo nhiều định lượng (**cốc 0,5L / ca 1L / ca 2L / tháp 3L**), bia chai/lon, nước ngọt và 40 món nhắm (lạc, nem chua, đậu rán, nộm, mực nướng, lẩu…) |
| Phương thức thanh toán | Thu ngân ngồi quầy lập hóa đơn; khách thanh toán bằng **tiền mặt** hoặc **chuyển khoản qua mã QR**, thường có nhu cầu chia tiền hoặc trả kết hợp |
| Thiết bị triển khai | Chỉ nhân viên sử dụng phần mềm: Phục vụ và Dọn bàn dùng **điện thoại**; Bếp và Quầy bia dùng **máy tính bảng**; Thu ngân và Quản lý dùng **máy tính** |

### Bảng 1.1. Giả định quy mô và điều kiện vận hành quán bia hơi

So với nhà hàng ăn uống thông thường, mô hình quán bia hơi có **5 đặc thù nghiệp vụ nổi bật** tác động trực tiếp đến cách phân tích và thiết kế hệ thống:

1. **Hai luồng chế biến có tốc độ chênh lệch lớn:** bia và đồ uống rót ra chỉ trong 1–3 phút, trong khi món nhắm mất 5–25 phút. Vì vậy hệ thống bắt buộc phải tách riêng luồng **Quầy bia** và **Bếp**, theo dõi trạng thái tới từng dòng món thay vì gộp cả phiếu.
2. **Tần suất gọi bổ sung rất cao:** cứ 15–30 phút khách lại gọi thêm bia hoặc món nhắm (trung bình 5–10 phiếu gọi cho một bàn). Thao tác gọi thêm bia phải cực nhanh (1 chạm với nút `+1`), không bắt nhân viên đi lại toàn bộ màn hình chọn thực đơn.
3. **Nhu cầu gom đơn theo loại ở giờ cao điểm:** quầy bia có thể nhận 30–50 cốc trong vài phút nên cần chế độ gom đồ uống theo loại kèm danh sách bàn để rót đồng loạt.
4. **Ghép bàn và chuyển bàn linh hoạt:** đặc biệt tại khu vỉa hè khi nhóm khách đông đến thêm hoặc thời tiết thay đổi; nhiều bàn ghép cần tính chung một hóa đơn.
5. **Dễ phát sinh hết món / hết thùng bia và tranh cãi khi tính tiền:** cần cập nhật tình trạng thực đơn theo thời gian thực và ghi nhận chặt chẽ từng lần gọi, hủy, trả món thay cho cách đếm vỏ/cốc truyền thống.

### 1.1.2. Hiện trạng làm thủ công và các tồn tại cần giải quyết

Tại phần lớn quán bia hơi bình dân chưa áp dụng phần mềm, phục vụ ghi order bằng giấy hoặc nhớ miệng rồi chạy vào bếp/quầy đọc phiếu; cuối buổi tính tiền bia bằng cách đếm cốc/vỏ trên bàn và cộng tay. Quá trình khảo sát chỉ ra **13 tồn tại cốt lõi (V1–V13)**:

| Mã | Tồn tại khi làm thủ công | Hậu quả thực tế | Hướng hệ thống giải quyết |
| --- | --- | --- | --- |
| V1 | Ghi order tay chữ khó đọc, đọc miệng giữa tiếng ồn | Sai món, sai số lượng, nhầm bàn | Chọn món trên điện thoại từ thực đơn số, gắn sẵn bàn, có bước đọc lại xác nhận |
| V2 | Phục vụ phải tự chạy vào bếp/quầy báo món | Mất thời gian, bỏ trống khu vực bàn | Tự động chuyển món ăn tới Bếp, bia/đồ uống tới Quầy ngay khi gửi |
| V3 | Không biết tiến độ chế biến của từng món | Phục vụ chạy vào hỏi liên tục; không trả lời được khách | Theo dõi trạng thái từng món theo thời gian thực kèm đồng hồ chờ |
| V4 | Bếp/quầy hết món nhưng phục vụ không biết | Nhận order rồi chờ 15 phút mới báo hết, gây khó chịu | Nút *Hết món* ẩn ngay khỏi thực đơn và báo tức thời tới phục vụ có món chờ |
| V5 | Món làm xong để nguội ở cửa bếp | Giảm chất lượng món, dễ mang nhầm bàn | Thông báo "món sẵn sàng – bàn X" đúng phục vụ phụ trách lượt |
| V6 | Tính tiền bia bằng cách đếm cốc/vỏ trên bàn | Tính thiếu khi đã dọn bớt cốc, tranh cãi với khách | Lưu chi tiết mọi phiếu gọi và gọi thêm; hóa đơn liệt kê từng dòng |
| V7 | Cộng tiền và tính tiền thừa thủ công | Nhầm lẫn, thất thoát tiền mặt | Hóa đơn tự động tính từ đơn giá đã chốt, tự tính tiền thừa |
| V8 | Hủy món không để lại dấu vết, dễ gian lận hủy "ảo" | Thất thoát doanh thu khó kiểm soát | Món đang chế biến phải có bếp/quầy xác nhận hủy; mọi lần hủy bắt buộc lý do và lưu lịch sử |
| V9 | "Đổ lỗi vòng tròn" khi món ra chậm hoặc sai | Không rõ trách nhiệm giữa phục vụ và bếp | Lưu nhật ký thời điểm đổi trạng thái từng món và phiếu sự cố có người xử lý |
| V10 | Một phục vụ trông 6–8 bàn dễ bỏ sót bàn | Khách chờ lâu không có người hỗ trợ | Màn hình *Cần ưu tiên* xếp bàn theo mức khẩn cấp |
| V11 | Không rõ bàn nào khách đã về để dọn | Khách mới phải đứng chờ dù bàn đã trống người | Luồng trạng thái `Chờ dọn` gửi trực tiếp sang màn hình nhân viên dọn bàn |
| V12 | Đổi ca bàn giao bằng lời nói | Bỏ quên bàn đang ngồi, hóa đơn còn treo | Chức năng bàn giao ca liệt kê đầy đủ lượt, món, hóa đơn còn dở và ghi nhận lịch sử |
| V13 | Cuối ngày không có số liệu tổng hợp kịp thời | Khó đánh giá doanh thu, món bán chạy, tỷ lệ hủy món | Trang tổng kết thu theo ca và báo cáo thống kê theo ngày/tuần/tháng/quý/năm |

### Bảng 1.2. Tổng hợp các tồn tại của quy trình thủ công và hướng giải quyết

## 1.2. Khảo sát các hệ thống tham khảo

Nhóm tiến hành nghiên cứu tài liệu sản phẩm và đánh giá người dùng đối với ba nhóm hệ thống hiện có trên thị trường để rút kinh nghiệm thiết kế:

- **Phần mềm Việt Nam:** *Sapo FnB* (tách ứng dụng theo vai trò, hỗ trợ bếp từ chối món hết nguyên liệu, chạy được khi mất mạng), *MISA CukCuk* (giao diện thân thiện, hỗ trợ ghi nhận đã phục vụ, chuyển/tách bàn), *iPOS FABi* (định tuyến theo khu chế biến, phân quyền chặt thao tác nhạy cảm như hủy món, giảm giá), *KiotViet FnB* và *POS365* (gọn, dễ dùng cho quán nhỏ).
- **Phần mềm quốc tế:** *Toast* (thông báo món sẵn sàng về máy cầm tay của phục vụ), *Square for Restaurants* (sơ đồ bàn có màu và đồng hồ thời gian, nhưng từng bị phản ánh lỗi in trùng phiếu với tính năng giữ món), *TouchBistro* (sơ đồ bàn trực quan trên iPad), *Odoo POS – Restaurant* (mô hình dữ liệu mở, định tuyến theo danh mục sản phẩm và cấu hình nhiều bước chế biến).
- **Dự án mã nguồn mở tham khảo kỹ thuật:** *satisfecho/pos* (WebSocket cho màn hình bếp), *OpenEats* (kiến trúc gọn nhẹ dùng Express và SQLite).

| Nhóm tính năng | Nghiệp vụ | Sapo | CukCuk | iPOS | Toast | Square | Odoo |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sơ đồ bàn và trạng thái màu/thời gian | NV01, NV12 | Có | Có | Có | Có | Có | Có |
| Gọi món trên thiết bị cầm tay | NV04, NV09 | Có | Có | Có | Có | Có | Có |
| Tự định tuyến món tới bếp/quầy | NV05 | Có | Có | Có | Có | Có | Có |
| Màn hình bếp (KDS) theo trạng thái | NV05 | Có | ? | Có | Có | Có | Có |
| Bếp báo hết món sang phục vụ | NV06 | Có | ? | ? | ? | ? | ? |
| Báo phục vụ khi món sẵn sàng | NV07 | ? | Có | Có | Có | ? | Có |
| Phân quyền thao tác hủy/giảm giá | NV10, NV14 | ? | ? | Có | ? | ? | ? |
| Yêu cầu chăm sóc bàn phát sinh | NV08 | ? | ? | ? | ? | ? | ? |
| Phiếu sự cố có truy vết lịch sử món | NV11 | ? | ? | ? | ? | ? | ? |
| Xếp hạng ưu tiên nhiều bàn | NV12 | ? | ? | ? | ? | ? | ? |
| Vai trò dọn bàn và bàn giao ca phục vụ | NV16, NV17 | ? | ? | ? | ? | ? | ? |

*(Ký hiệu `?`: chưa tìm thấy mô tả chi tiết trong tài liệu công khai được khảo sát.)*

### Bảng 1.3. So sánh một số tính năng chính của các hệ thống tham khảo

**Nhận xét và định vị đề tài:** Các phần mềm thương mại hiện nay mạnh về bán hàng (POS), tính tiền, quản lý kho và tích hợp giao đồ ăn, nhưng phải trả phí duy trì, thường đòi hỏi phần cứng riêng và ít nhấn mạnh vào các nghiệp vụ "mềm" của quy trình phục vụ tại bàn như **chăm sóc bàn (NV08), xử lý sự cố có truy vết (NV11), ưu tiên bàn cho phục vụ (NV12), điều phối dọn bàn (NV16) và bàn giao lượt đang dở khi đổi ca (NV17)**.

Do đó, nhóm định vị sản phẩm là **Hệ thống thông tin quản lý phục vụ bàn nhà hàng bia hơi** chạy trên nền web đáp ứng đa thiết bị trong mạng nội bộ của quán, tập trung làm chặt luồng thời gian thực *Phục vụ ↔ Bếp/Quầy ↔ Thu ngân ↔ Dọn bàn ↔ Quản lý*, kế thừa các điểm mạnh (tách giao diện theo vai trò, định tuyến theo danh mục, KDS có đồng hồ, phân quyền thao tác nhạy cảm) và lấp đầy 5 khoảng trống nghiệp vụ nêu trên.

## 1.3. Mục tiêu, tác nhân và phạm vi hệ thống

### 1.3.1. Mục tiêu

1. **Về nghiệp vụ:** Tin học hóa khép kín quy trình 17 bước phục vụ bàn (NV01–NV17) từ nhận ca, đón khách, gọi món, chế biến, phục vụ, xử lý sự cố đến thanh toán, dọn bàn và bàn giao ca; loại bỏ hoàn toàn order truyền miệng và tính tiền đếm cốc.
2. **Về kỹ thuật và trải nghiệm:** Xây dựng ứng dụng web gọn nhẹ, không cần cài ứng dụng riêng trên điện thoại/máy tính bảng, cập nhật thời gian thực giữa các bộ phận trong ≤ 2 giây, kiểm soát toàn vẹn dữ liệu và phân quyền chặt ở phía máy chủ.
3. **Về học thuật:** Vận dụng đầy đủ quy trình phân tích và thiết kế hướng đối tượng (OOAD + UML + RUP) kết hợp chuẩn hóa cơ sở dữ liệu quan hệ, đảm bảo mọi sơ đồ thống nhất với mã nguồn thực tế.

### 1.3.2. Các tác nhân của hệ thống

Hệ thống phục vụ **6 vai trò nhân viên đăng nhập** (cột `NhanVien.VaiTro`); **Khách hàng** là tác nhân nghiệp vụ bên ngoài, tương tác gián tiếp thông qua nhân viên phục vụ và thu ngân.

| Tác nhân | Mã vai trò | Nhiệm vụ chính trên hệ thống | Thiết bị chính |
| --- | --- | --- | --- |
| Phục vụ | `PhucVu` | Nhận ca, xem sơ đồ bàn & tab ưu tiên trong khu được giao, mở/ghép/chuyển bàn, gọi món, gọi thêm (+1 bia), đổi/hủy món, xác nhận phục vụ, chăm sóc bàn, lập phiếu sự cố, yêu cầu thanh toán, bàn giao ca | Điện thoại |
| Bếp | `Bep` | Theo dõi hàng đợi món ăn kèm đồng hồ chờ/nấu, chuyển trạng thái chế biến, báo hết/bán lại món bếp, xác nhận hoặc từ chối yêu cầu hủy món đang làm | Máy tính bảng |
| Quầy bia | `Quay` | Tương tự Bếp đối với bia và đồ uống; bổ sung chế độ gom đồ uống theo loại để rót đồng loạt | Máy tính bảng |
| Thu ngân | `ThuNgan` | Theo dõi danh sách bàn chờ thanh toán, lập hóa đơn tự tính, áp dụng giảm giá theo quy định, thu tiền mặt/chuyển khoản (hỗ trợ trả kết hợp nhiều khoản), in hóa đơn, đóng lượt sau thanh toán, xem tổng kết thu cá nhân theo ca | Máy tính + máy in |
| Dọn bàn | `DonBan` | Theo dõi danh sách bàn `Chờ dọn` kèm thời gian chờ và xác nhận đã dọn sạch để trả bàn về `Trống` | Điện thoại |
| Quản lý | `QuanLy` | Theo dõi tổng quan hoạt động quán, phân công ca theo tuần, quản lý thực đơn (kèm ảnh món), quản lý nhân viên & tài khoản, xử lý và đóng phiếu sự cố (kèm quyết định giảm giá 1–100%), đóng lượt khách bỏ về, xem báo cáo thống kê & xuất CSV; được thao tác hỗ trợ mọi chức năng của Phục vụ và Thu ngân khi quán đông | Máy tính / điện thoại |
| Khách hàng | *(không đăng nhập)* | Gọi món, gọi thêm, phản ánh sự cố, thanh toán qua nhân viên | – |

### Bảng 1.4. Các tác nhân và vai trò trong hệ thống

### 1.3.3. Phạm vi hệ thống

Do thời gian thực hiện bài tập lớn là 2 tuần (nhóm 4 thành viên), phạm vi hệ thống được phân tầng rõ ràng nhằm đảm bảo luồng nghiệp vụ cốt lõi vận hành chính xác và ổn định:

| Mức độ | Nhóm chức năng | Tình trạng hoàn thiện |
| --- | --- | --- |
| **Bắt buộc (B1–B19)** | Đăng nhập & phân quyền 6 vai trò; quản lý món & tình trạng phục vụ; phân công ca lịch tuần; sơ đồ bàn theo khu & dashboard ưu tiên; mở & ghép bàn; gọi món, gọi thêm (+1 bia), tự tách Bếp/Quầy; màn hình KDS thời gian thực & báo hết món; thông báo món sẵn sàng & xác nhận phục vụ; đổi/hủy món theo trạng thái; yêu cầu chăm sóc & phiếu sự cố; yêu cầu thanh toán & mở lại khi gọi thêm; lập hóa đơn, thanh toán tiền mặt/QR tĩnh & in hóa đơn; đóng lượt & dọn bàn; bàn giao ca; thống kê doanh thu | Hoàn thiện **19/19** chức năng, phủ đủ **17/17 nghiệp vụ** |
| **Nên có (N1–N14)** | Bia theo cốc/ca/tháp (N1); quầy gom đồ uống theo loại (N2); chuyển bàn (N3); trả kết hợp nhiều khoản & phương thức (N4); giảm giá theo lý do cố định & giảm sự cố do Quản lý chốt (N5); đóng lượt khách bỏ về (N7); món bán chạy top 5 (N8); quản lý nhân viên & tài khoản (N9); báo cáo sản lượng bia & món hủy/trả lại (N11); ghi chú nhanh khi gọi món (N12); tổng kết thu theo ca (N13); xuất báo cáo CSV (N14) | Hoàn thiện **12/14** mục (bỏ phần chia đều N người trong N4 theo quyết định D15; chưa cài đặt quản lý danh mục N10) |
| **Ngoài phạm vi (Hướng phát triển)** | Quản lý danh mục món (N10), gộp hai bàn đang có order, tách bàn/chia hóa đơn theo món, chuyển món mang nhầm bàn, khách tự gọi món bằng QR, đặt bàn trước, combo/khuyến mãi giờ vàng, phụ thu vỡ cốc, chế độ chạy ngoại tuyến (offline), tích hợp cổng thanh toán tự động, quản lý kho định mức | Không cài đặt; ghi nhận ở Chương 6 |

### Bảng 1.5. Phân định phạm vi của đề tài

## 1.4. Quy trình phát triển phần mềm áp dụng

Trong hai phương pháp mô hình hóa được giới thiệu ở môn học (*phương pháp có cấu trúc* và *phương pháp hướng đối tượng*), nhóm lựa chọn **phương pháp phân tích thiết kế hướng đối tượng (OOAD)** sử dụng ngôn ngữ mô hình hóa **UML** theo khung quy trình lặp tăng trưởng **RUP (Rational Unified Process)**, kết hợp chuẩn hóa cơ sở dữ liệu theo **mô hình thực thể – liên kết (ER)** và **mô hình quan hệ (RM)**.

Chuỗi mô hình hóa của báo cáo được tổ chức chặt chẽ theo đúng tiến trình từ *nghiệp vụ → yêu cầu → phân tích (mức logic) → thiết kế (mức vật lý) → cài đặt & kiểm thử*:

1. **Khảo sát & Khởi đầu (Chương 1):** Xác định bài toán, tồn tại, tác nhân và phạm vi.
2. **Mô hình hóa nghiệp vụ & Đặc tả yêu cầu (Chương 2):** Dùng **Biểu đồ phân cấp chức năng (BFD)** để chốt cấu trúc tĩnh phạm vi chức năng mức logic, **Biểu đồ hoạt động (Activity Diagram)** có *swimlane* để mô tả luồng quy trình nghiệp vụ thực tế, từ đó rút ra **Yêu cầu, Luật nghiệp vụ (R1–R11)** và **Mô hình Use Case + Đặc tả Use Case** (góc nhìn hộp đen).
3. **Phân tích hệ thống – mức Logic (Chương 3):** Chuyển từ góc nhìn bên ngoài vào bên trong hệ thống qua **Biểu đồ trạng thái (State Machine)**, **Mô hình ER mức khái niệm (Peter Chen)**, **Phân tích kiến trúc phân tầng & cơ chế phân tích**, và **Phân tích Use Case** (nhận diện lớp **Boundary – Control – Entity**, vẽ **Biểu đồ tuần tự** phân bổ hành vi rồi hợp nhất thành **Biểu đồ lớp**).
4. **Thiết kế hệ thống – mức Vật lý (Chương 4):** Chuyển các đặc tả logic sang giải pháp cụ thể gồm **Thiết kế triển khai**, **Chuyển đổi ER → Mô hình quan hệ (17 bảng, chuẩn 3NF, phi chuẩn có chủ đích) & CSDL vật lý SQLite**, **Thiết kế giao thức (HTTP & Socket.IO)**, **Thiết kế giao diện** và **Thiết kế kiểm soát**.
5. **Cài đặt, Triển khai, Kiểm thử & Kết luận (Chương 5–6):** Hiện thực hóa hệ thống web, chạy bộ kiểm thử tự động 62 tình huống và đánh giá kết quả.

> **Ghi chú về phương pháp luận:** Vì đồ án đi theo hướng đối tượng (**OOAD + UML + RUP**), báo cáo **không sử dụng Sơ đồ luồng dữ liệu (DFD)** của phương pháp có cấu trúc; vai trò mô tả luồng xử lý nghiệp vụ và luồng trao đổi thông điệp bên trong hệ thống được đảm nhiệm bởi bộ ba **Biểu đồ hoạt động**, **Use Case** và **Biểu đồ tuần tự**.
