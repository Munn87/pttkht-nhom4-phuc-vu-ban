# KHẢO SÁT CÁC HỆ THỐNG PHỤC VỤ BÀN HIỆN CÓ

**Đề tài:** Hệ thống quản lý phục vụ bàn của nhà hàng bia hơi – Nhóm 4
**Ngày khảo sát:** 01/12/2026 · Dùng làm nội dung cho **Chương 1 – Khảo sát hiện trạng** của báo cáo

> **Lưu ý về nguồn:** phần lớn thông tin lấy từ trang giới thiệu và tài liệu hướng dẫn của chính các nhà cung cấp, nên ưu điểm thường được nói nhiều hơn nhược điểm. Nhược điểm lấy từ các trang đánh giá (G2, Capterra, Merchant Maverick), diễn đàn người dùng và bài so sánh của bên thứ ba. Chỗ nào **chưa kiểm chứng được** thì ghi rõ. Danh sách nguồn ở cuối file.

---

## 1. Mục đích và phương pháp

### Mục đích

1. Hiểu các quán bia hơi/nhà hàng đang phục vụ bàn như thế nào: làm tay hoặc dùng phần mềm.
2. Rút ra ưu điểm để học theo, nhược điểm để tránh, và những phần các hệ thống hiện có **chưa làm tốt**. Đây là chỗ để hệ thống của nhóm có điểm khác biệt.
3. Dùng làm căn cứ chốt phạm vi và yêu cầu (Lesson 2 – Requirements).

### Phương pháp

- Nghiên cứu tài liệu: trang sản phẩm, tài liệu hướng dẫn chính thức, bài đánh giá độc lập.
- Phân loại theo 3 nhóm: (A) phần mềm Việt Nam, (B) phần mềm quốc tế, (C) mã nguồn mở để tham khảo kỹ thuật.
- So khớp tính năng với 17 nghiệp vụ NV01–NV17 của đề bài.
- *Đề xuất bổ sung:* nhóm đi khảo sát **1 quán bia hơi thật** và phỏng vấn nhân viên/chủ quán (bộ câu hỏi ở mục 7). Như vậy báo cáo có số liệu thực tế, không chỉ dựa vào tài liệu.

---

## 2. Hiện trạng tại quán bia hơi truyền thống (làm thủ công)

Ở phần lớn quán bia hơi bình dân, việc phục vụ thường diễn ra như sau:

- Nhân viên **nhớ hoặc ghi giấy** món khách gọi, rồi chạy vào bếp đọc hoặc dán phiếu. Bia rót ngay tại quầy.
- Tiền bia thường tính bằng cách **đếm cốc/vại trên bàn** hoặc theo số gạch trên phiếu, nên dễ nhầm khi bàn đã được dọn bớt cốc.
- Giờ cao điểm (tan tầm, cuối tuần, có bóng đá) khách gọi mãi không thấy người, món ra nhầm bàn.
- Bàn nhựa ngoài vỉa hè thường được **ghép/tách** liên tục khi khách đến thêm.

Các nhận định trên do nhóm tự quan sát; nên kiểm chứng lại bằng buổi khảo sát thực tế ở mục 7.

**Các vấn đề thường gặp** (một phần được nêu trong tài liệu của Sapo, MISA):

| # | Vấn đề | Hậu quả | Nghiệp vụ liên quan |
| --- | --- | --- | --- |
| P1 | Order truyền miệng/ghi tay | Sai món, thiếu món, nhầm bàn | NV04, NV05, NV07 |
| P2 | Không biết món đang ở bước nào | Phục vụ phải chạy vào bếp hỏi; khách chờ lâu | NV05, NV07, NV12 |
| P3 | Món hết nhưng phục vụ vẫn nhận order | Khách chờ rồi mới bị báo hết | NV03, NV06 |
| P4 | **"Đổ lỗi vòng tròn"**: món chậm thì phục vụ đổ cho bếp, bếp đổ cho người nhận order | Không ai chịu trách nhiệm, lỗi lặp lại | NV11 |
| P5 | Tính tiền thủ công, đếm cốc | Tính nhầm, thất thoát, tranh cãi với khách | NV13, NV14 |
| P6 | Hủy/bớt món không có dấu vết | Có thể bị lạm dụng để gian lận | NV10 |
| P7 | Đổi ca không bàn giao rõ | Bàn bị bỏ quên, hóa đơn treo | NV01, NV17 |
| P8 | Không biết bàn nào đang chờ dọn | Khách mới đứng chờ trong khi bàn bẩn vẫn để đó | NV15, NV16 |

---

## 3. Các hệ thống tham khảo

### 3.1. Nhóm A – Phần mềm Việt Nam

#### Sapo FnB

- **Mô hình:** tách thành nhiều app theo vai trò: *Sapo Phục vụ, Sapo Bar/Bếp, Sapo Thu ngân* và app quản lý. Có trang giải pháp riêng cho **quán nhậu, bia hơi, đặc sản**.
- **Tính năng nổi bật:**
  - Nhân viên chọn món xong, món tự động gửi tới bếp/bar và thu ngân.
  - **Bếp có thể nhận hoặc từ chối món khi thiếu nguyên liệu**, hệ thống tự báo cho phục vụ.
  - Gọi món tại bàn bằng QR hoặc máy cầm tay, nhân viên xác nhận đơn QR.
  - **Vẫn gọi món, xem bàn, gửi bếp, thanh toán được khi mất mạng.**
  - Đặt định mức nguyên liệu cho từng món, tự trừ kho, cảnh báo sắp hết.
  - Tự tổng hợp doanh thu sau mỗi ca để đối chiếu chênh lệch.
  - Kết nối GrabFood/ShopeeFood; lưu thông tin và tích điểm khách hàng.
- **Ưu điểm:** chia vai trò rõ ràng, có luồng báo hết món, chạy được khi mất mạng, có giải pháp riêng cho quán nhậu.
- **Nhược điểm / hạn chế:** thông tin gần như chỉ từ Sapo nên chưa có đánh giá độc lập; trả phí theo tháng (khoảng 170.000đ/tháng trở lên theo trang của Sapo, cần kiểm tra lại); nhiều app phải cài và học.

#### MISA CukCuk

- **Mô hình:** bộ app *CukCuk Sale* (phục vụ/thu ngân) và *CukCuk Manager* (chủ quán).
- **Tính năng:** nhận đặt bàn, ghi order, gửi order xuống bếp/bar, **ghi nhận món đã phục vụ**, thanh toán, quản lý ngăn kéo tiền. Cập nhật nhanh việc hủy món, thêm món, **chuyển bàn, tách bàn** tới bếp/quầy.
- **Ưu điểm:** giao diện được đánh giá thân thiện, dễ dùng; thiết kế cho đủ các vai trò (lễ tân, thu ngân, order, chạy bàn, bếp, chủ quán).
- **Nhược điểm:** bài so sánh của Sapo cho rằng một số nghiệp vụ F&B chưa chuyên sâu (đây là đối thủ nhận xét nên cần cân nhắc); chưa tìm thấy nguồn xác nhận tính năng gộp bàn.

#### iPOS (FABi / FABIBOX)

- **Tính năng:**
  - **Đẩy order tới đúng khu vực chế biến** (bếp nóng, bếp lạnh, bar) qua máy in hoặc màn hình bếp (KDS).
  - Phục vụ theo dõi trạng thái món.
  - **Các thao tác nhạy cảm như sửa/xóa hóa đơn, giảm giá, bỏ món sau khi in tạm tính đều cần quyền riêng.**
  - Order, xếp chỗ, quản lý bàn trên một máy tính bảng; tùy chọn món kèm/topping.
  - Có thêm các sản phẩm riêng: kho, CRM, đặt bàn, kế toán, web order.
- **Ưu điểm:** định tuyến món theo khu vực chế biến; phân quyền thao tác nhạy cảm rất đáng học; hệ sinh thái đầy đủ.
- **Nhược điểm:** chi phí đầu tư được đánh giá tương đối cao; cần thời gian làm quen ở mức trung bình; gói rẻ giới hạn số hóa đơn/tháng (theo bài của Thế Giới Di Động, chưa xác minh).

#### KiotViet FnB, POS365

- **KiotViet:** có app *Nhân viên Nhà hàng* bao quát từ đón khách, xếp bàn, gọi món, chế biến, phục vụ đến thanh toán. Giá rẻ, hợp với quán đơn giản. Một bài so sánh năm 2022 cho rằng KiotViet chưa có một số tính năng mà iPOS/CukCuk có, nhưng thông tin này có thể đã cũ.
- **POS365:** gọi món xong thì gửi bếp, hợp quán nhỏ và vừa; chỉ cho dùng thử, sau đó trả phí theo năm.

### 3.2. Nhóm B – Phần mềm quốc tế

#### Toast (Mỹ)

- **Tính năng:**
  - Máy cầm tay Toast Go cho phục vụ order ngay tại bàn.
  - **Phục vụ nhận thông báo trên máy cầm tay khi bếp làm xong món trên KDS**, không phải chạy vào bếp hỏi.
  - **Giữ món rồi gửi bếp sau (hold & fire):** món được ghi vào hóa đơn nhưng chỉ gửi bếp khi phục vụ bấm gửi. Có thể gửi theo từng món hoặc theo lượt món.
  - Có bộ phận điều phối (expediter) quyết định thời điểm ra món.
  - Toast Tables quản lý đặt bàn và danh sách chờ.
- **Ưu điểm:** luồng phục vụ ↔ bếp khép kín, có thông báo món sẵn sàng; G2 chấm 8,9 điểm về quản lý bàn.
- **Nhược điểm:** gắn với phần cứng riêng của Toast; một số tùy chọn không bật được cùng lúc (ví dụ gửi theo lượt món và gửi theo từng món); hệ thống phức tạp với quán nhỏ.

#### Square for Restaurants (Mỹ)

- **Tính năng:** kéo thả để vẽ sơ đồ bàn; **trạng thái bàn có màu và đồng hồ đếm thời gian**; KDS có định tuyến phiếu, đồng hồ, cập nhật thời gian thực; giữ lượt món rồi gửi sau.
- **Ưu điểm:** sơ đồ bàn trực quan, có đồng hồ để phát hiện bàn/món chờ lâu.
- **Nhược điểm (theo người dùng):**
  - Món đang giữ **vẫn in phiếu xuống bếp, đến lúc gửi lại in thêm phiếu thứ 2**, dễ làm trùng món.
  - Đổi thứ tự lượt món trong phiếu đang mở rất khó.
  - Thiết bị Square Terminal không hỗ trợ đủ tính năng nhà hàng.
  - Quản lý kho còn hạn chế.

#### TouchBistro (Canada)

- **Tính năng:** chạy trên iPad; sửa sơ đồ bàn (thêm/bớt bàn, tường, khu, phòng) và tự đồng bộ; KDS **hoạt động khi mất mạng** và có số liệu thống kê; tách hóa đơn.
- **Ưu điểm:** dễ dùng, giá công khai rõ ràng.
- **Nhược điểm:** chỉ chạy iPad, không có máy cầm tay dùng sóng di động; hợp đồng cần đọc kỹ; xếp bàn hoàn toàn thủ công, không có gợi ý; G2 chấm quản lý bàn 6,7 điểm (thấp hơn Toast).

#### Odoo POS – Restaurant (mã nguồn mở một phần)

- **Tính năng (có tài liệu chính thức chi tiết):**
  - Sơ đồ tầng/bàn theo dõi trạng thái bàn và order bếp.
  - **Món được gửi bếp/in theo danh mục sản phẩm**: mỗi màn hình chuẩn bị (Preparation Display) gắn với một số danh mục.
  - Màn hình chuẩn bị có **các bước xử lý (stages) tự cấu hình**; nhân viên tick từng món hoặc cả phiếu.
  - Hiển thị số order đang xử lý và **thời gian hoàn thành trung bình**.
  - Gửi lượt món thứ 2 khi khách sẵn sàng.
- **Ưu điểm:** tài liệu công khai, mô hình dữ liệu rõ ràng, đọc rất tiện để tham khảo thiết kế.
- **Nhược điểm:** là cả một hệ thống ERP nên nặng và khó cấu hình; một số tính năng màn hình bếp nâng cao chỉ có ở module của bên thứ ba.

### 3.3. Nhóm C – Mã nguồn mở (tham khảo kỹ thuật khi code)

| Dự án | Công nghệ | Đáng học |
| --- | --- | --- |
| **satisfecho/pos** | Angular, FastAPI, PostgreSQL | Gọi món bằng QR tại bàn, màn hình bếp toàn màn hình cập nhật qua WebSocket |
| **OpenEats** | Express, SQLite, Docker | Gọn nhẹ, có order, sơ đồ bàn, màn hình bếp, thanh toán; gần với công nghệ nhóm dự định dùng (Node/Express) |
| **URY** | ERPNext | POS web và màn hình bếp tương tác; nặng |

*(Chưa kiểm tra giấy phép và mức độ còn được bảo trì của các dự án này. Chỉ đọc để tham khảo cách tổ chức, không sao chép code.)*

---

## 4. So sánh tính năng theo nghiệp vụ

Ký hiệu: ✔ có trong nguồn đã tìm · ? chưa tìm thấy nguồn xác nhận (**không có nghĩa là không có tính năng**)

| Tính năng | NV | Sapo | CukCuk | iPOS | Toast | Square | Odoo |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sơ đồ bàn + trạng thái | 01, 12 | ✔ | ✔ | ✔ | ✔ | ✔ (màu + đồng hồ) | ✔ |
| Order trên máy cầm tay/tablet | 04, 09 | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| Tự gửi món tới đúng bếp/quầy | 05 | ✔ | ✔ | ✔ (theo khu chế biến) | ✔ | ✔ | ✔ (theo danh mục) |
| Màn hình bếp (KDS) có trạng thái | 05 | ✔ | ? | ✔ | ✔ | ✔ | ✔ (stage tự cấu hình) |
| Bếp từ chối / báo hết món | 06 | ✔ | ? | ? | ? | ? | ? |
| Báo phục vụ khi món sẵn sàng | 07 | ? | ✔ (ghi nhận đã phục vụ) | ✔ (theo dõi trạng thái) | ✔ (thông báo trên máy cầm tay) | ? | ✔ |
| Giữ món, gửi bếp sau | 04, 05 | ? | ? | ? | ✔ | ✔ (có lỗi in trùng) | ✔ |
| Phân quyền hủy món/giảm giá | 10, 14 | ? | ? | ✔ | ? | ? | ? |
| Chuyển / tách / gộp bàn | mở rộng | ✔ | ✔ chuyển, tách | ? | ? | ? | ? |
| Gọi món bằng QR | mở rộng | ✔ | ? | ✔ (O2O) | ✔ | ✔ | ✔ |
| Chạy khi mất mạng | phi chức năng | ✔ | ? | ? | ? | ? | ? |
| Đối chiếu doanh thu theo ca | 17 | ✔ | ✔ (ngăn kéo tiền) | ✔ | ✔ | ✔ | ✔ |
| Yêu cầu chăm sóc bàn | 08 | ? | ? | ? | ? | ? | ? |
| Ghi nhận sự cố, truy trách nhiệm | 11 | ? | ? | ? | ? | ? | ? |
| Bàn giao bàn/order khi đổi ca phục vụ | 17 | ? | ? | ? | ? | ? | ? |
| Vai trò dọn bàn riêng | 16 | ? | ? | ? | ? | ? | ? |

---

## 5. Nhận xét chung

### Điểm mạnh chung của các hệ thống hiện có

1. **Tách giao diện theo vai trò** (phục vụ / bếp-bar / thu ngân / quản lý).
2. **Tự định tuyến món tới đúng nơi chế biến**, bỏ được bước chạy giấy.
3. **Màn hình bếp có trạng thái và đồng hồ đếm giờ**, giúp nhìn ra món chậm.
4. **Phân quyền cho thao tác nhạy cảm** (hủy món sau khi đã gửi bếp, giảm giá, sửa hóa đơn) để chống gian lận.
5. Có báo cáo doanh thu, chốt ca.

**Điểm yếu / khoảng trống** (dựa trên tài liệu công khai đã tìm, nếu khảo sát thực tế thì có thể khác)

1. Các hệ thống tập trung vào **bán hàng và thu tiền**. Những nghiệp vụ "mềm" của người chạy bàn như **chăm sóc bàn (NV08), xử lý sự cố có truy vết (NV11), bàn giao bàn khi đổi ca (NV17), dọn bàn (NV16)** gần như không thấy mô tả.
2. Chốt ca chủ yếu là **chốt tiền của thu ngân**, chưa phải bàn giao các bàn và order đang dở của nhân viên phục vụ.
3. Màn hình "nhiều bàn" chỉ tô màu trạng thái, **chưa sắp xếp gợi ý bàn nào nên ưu tiên** (NV12).
4. Sản phẩm thương mại phải trả phí hằng tháng, cần thiết bị riêng, nhiều app phải học. Hệ thống quốc tế không có đặc thù bia hơi (cốc/ca/tháp, ghép bàn vỉa hè, tiền mặt).
5. Tính năng giữ món/gửi sau dễ gây lỗi (Square in trùng phiếu) → bài học: **trạng thái phải rõ ràng, món đang giữ tuyệt đối không được gửi bếp**.
6. QR tại bàn trong quán nhậu: mã dễ bẩn, mờ vì nước, dầu mỡ; khách lớn tuổi khó dùng; vẫn cần nhân viên xác nhận.

→ **Định vị hệ thống của nhóm:** làm **hệ thống thông tin quản lý phục vụ bàn** (đúng tên đề tài), tập trung vào quy trình phục vụ từ mở bàn đến dọn bàn, không cạnh tranh làm POS bán hàng đầy đủ. Mạnh ở luồng phục vụ ↔ bếp/quầy theo thời gian thực, và **bù vào các khoảng trống NV08, NV11, NV12, NV16, NV17**.

---

## 6. Những gì nhóm học hỏi và áp dụng

| # | Học từ | Áp dụng vào hệ thống | NV | Ảnh hưởng thiết kế | Mức ưu tiên |
| --- | --- | --- | --- | --- | --- |
| L1 | Sapo (app theo vai trò) | Web chia theo vai trò: `/phuc-vu`, `/bep`, `/quay`, `/thu-ngan`, `/don-ban`, `/quan-ly` | Tất cả | Phân quyền theo `VaiTro` | **Bắt buộc** |
| L2 | iPOS, Odoo (định tuyến theo danh mục) | Danh mục có thuộc tính *Nơi chế biến* (Bếp/Quầy); món tự tách khi gửi | NV05 | `DanhMuc.NoiCheBien` | **Bắt buộc** |
| L3 | Odoo, Square (KDS có stage + đồng hồ) | Màn hình bếp/quầy dạng thẻ, mỗi thẻ hiện số phút chờ, đổi màu khi quá X phút | NV05, NV11 | Lưu thời điểm đổi trạng thái món | **Bắt buộc** |
| L4 | Sapo (bếp từ chối món) | Nút "Hết món" trên màn hình bếp → món đổi sang *Không phục vụ được* → báo phục vụ → món ẩn khỏi menu | NV06, NV03 | `MonAn.ConPhucVu`, sự kiện socket `item:unavailable` | **Bắt buộc** |
| L5 | Toast (thông báo món sẵn sàng) | Phục vụ nhận thông báo "Bàn 12 – 2 đĩa nem sẵn sàng", bấm *Đã phục vụ* | NV07 | Sự kiện `item:ready` gửi tới phục vụ phụ trách khu vực | **Bắt buộc** |
| L6 | iPOS (phân quyền thao tác nhạy cảm) | Hủy món khi đã *Đang chuẩn bị*, giảm giá, hủy hóa đơn phải có bếp hoặc quản lý xác nhận; ghi lại người và lý do | NV10, NV14 | Thêm `LyDo`, `NguoiDuyet` và nhật ký thao tác | **Bắt buộc** |
| L7 | Square, TouchBistro (sơ đồ bàn) | Sơ đồ bàn theo khu vực, màu theo trạng thái, hiện thời gian khách đã ngồi | NV01, NV02, NV12 | – | **Bắt buộc** |
| L8 | Khoảng trống (mục 5) | Dashboard NV12 **xếp hạng bàn cần ưu tiên**: có món sẵn sàng > khách gọi/sự cố > món chờ quá lâu > bàn lâu không ai ghé | NV12 | Hàm tính điểm ưu tiên | **Điểm khác biệt** |
| L9 | Khoảng trống | Phiếu sự cố có loại, người xử lý, thời gian; giải quyết "đổ lỗi vòng tròn" nhờ xem lại lịch sử trạng thái món | NV11, NV08 | Bảng `YeuCauSuCo` | **Điểm khác biệt** |
| L10 | Sapo (chốt ca) + khoảng trống | Bàn giao ca: hệ thống tự liệt kê bàn/order/hóa đơn còn dở, chọn người nhận, người nhận bấm xác nhận | NV17, NV01 | Bảng `BanGiaoCa` | **Điểm khác biệt** |
| L11 | Toast (giữ món) + lỗi của Square | *(Tùy chọn)* Ghi món ở trạng thái *Chờ gửi*, gửi bếp một lần; món đang giữ không bao giờ xuất hiện ở màn hình bếp | NV04 | Thêm trạng thái `ChoGui` | Nên có |
| L12 | CukCuk (chuyển/tách bàn) | Chuyển bàn, gộp bàn cho bàn ghép vỉa hè | mở rộng | Bảng `LuotPhucVu_Ban` | Mở rộng |
| L13 | Sapo, iPOS (QR) – có tính đến nhược điểm | QR gọi món, **phục vụ phải duyệt** trước khi gửi bếp | mở rộng | Order có trạng thái *Chờ duyệt* | Mở rộng (làm sau cùng) |
| L14 | Đặc thù bia hơi | Bia theo cốc / ca 1L / ca 2L / tháp; nút **"+1 cốc"** chỉ một chạm vì khách gọi thêm bia liên tục | NV04, NV09 | Biến thể/đơn vị của món | Nên có |
| L15 | Sapo, TouchBistro (offline) | **Không làm** offline (quá sức trong 2 tuần); chỉ tự kết nối lại socket và có nút *Làm mới*, ghi vào phần hạn chế của báo cáo | phi chức năng | – | Không làm |
| L16 | Sapo (trừ kho theo định mức) | **Ngoài phạm vi** (đề tài là phục vụ bàn, không phải quản lý kho), chỉ có cờ *Còn phục vụ* | – | – | Không làm |

Cập nhật vào kế hoạch ([`KE_HOACH_BTL.md`](../00-ke-hoach/KE_HOACH_BTL.md)):

- Thêm vào yêu cầu chức năng: L3, L5, L6, L8, L9, L10.
- Máy trạng thái món thêm `Chờ gửi` (nếu làm L11) và `Không phục vụ được`.
- Các bảng mới cần có trong ERD: `YeuCauSuCo`, `BanGiaoCa`, nhật ký trạng thái món hoặc thao tác; `DanhMuc.NoiCheBien`.
- Mở rộng chọn: **L12 chuyển/gộp bàn + L14 bia theo cốc/ca/tháp** (đặc thù bia hơi, chi phí thấp), sau đó mới đến L13 QR.

---

## 7. Đề xuất khảo sát thực tế (nửa buổi, 1–2 người)

Chọn 1 quán bia hơi quen, đến **ngoài giờ cao điểm** và hỏi nhân viên/chủ quán:

1. Một ca có bao nhiêu phục vụ, chia theo khu hay theo bàn? Đổi ca bàn giao những gì?
2. Order ghi giấy hay dùng máy? Gửi bếp bằng cách nào? Bia và đồ ăn có tách riêng không?
3. Món hết thì bếp báo phục vụ thế nào?
4. Khách hủy hoặc đổi món khi bếp đã làm thì xử lý ra sao? Ai được quyết?
5. Sai món/món chậm thì xử lý thế nào? Có giảm giá không, ai duyệt?
6. Tính tiền bia thế nào (đếm cốc, phiếu)? Có hay nhầm không? Khách trả tiền mặt hay chuyển khoản?
7. Có ghép/chuyển bàn thường xuyên không?
8. Cái gì làm anh/chị mệt nhất trong giờ cao điểm?

Chụp ảnh phiếu order, menu, cách bố trí bàn (nếu được phép). Đưa vào báo cáo mục "Khảo sát thực tế", rất có lợi khi bảo vệ và khi trả lời Câu 4 của đề thi.

---

## Nguồn tham khảo

### Việt Nam

- Sapo – Phần mềm quản lý quán nhậu: <https://www.sapo.vn/blog/phan-mem-quan-ly-quan-nhau>
- Sapo – Phần mềm quản lý quán bar, pub: <https://www.sapo.vn/phan-mem-quan-ly-quan-bar.html>
- Sapo – Phần mềm quản lý nhà hàng: <https://sapo.vn/phan-mem-quan-ly-nha-hang.html>
- Sapo – Phần mềm order bằng điện thoại: <https://www.sapo.vn/blog/phan-mem-order-bang-dien-thoai-mien-phi>
- Sapo – Top phần mềm order (so sánh iPOS, CukCuk…): <https://www.sapo.vn/blog/top-phan-mem-quan-ly-nha-hang-tot-hien-nay>
- Sapo – Phần mềm thu ngân nhà hàng: <https://www.sapo.vn/blog/phan-mem-thu-ngan-nha-hang>
- Sapo – Quy trình quản lý nhà hàng: <https://www.sapo.vn/blog/quy-trinh-quan-ly-nha-hang-chuyen-nghiep/>
- Sapo – Kinh nghiệm mở quán bia hơi: <https://www.sapo.vn/blog/kinh-nghiem-mo-quan-bia-hoi-dat-khach>
- Sapo – Cách tạo mã QR cho nhà hàng: <https://www.sapo.vn/blog/cach-tao-ma-qr-cho-nha-hang-quan-cafe>
- Sapo FnB Staff (App Store): <https://apps.apple.com/vn/app/sapo-fnb-staff/id1481818437>
- CukCuk Sale (App Store): <https://apps.apple.com/vn/app/cukcuk-sale/id1106895954>
- MoMo × MISA CukCuk: <https://www.momo.vn/tin-tuc/khuyen-mai/danh-cho-chu-quan-misa-cukcuk-da-co-momo-toi-uu-6187>
- MISA – Quản lý nhân viên nhà hàng: <https://amis.misa.vn/291599/quan-ly-nhan-vien-nha-hang/>
- iPOS FABi: <https://ipos.vn/en/san-pham/phan-mem-quan-ly-ban-hang-ipos-fabi/>
- iPOS – Giải pháp nhà hàng: <https://ipos.vn/en/mo-hinh-nha-hang-do-au/>
- iPOS FABIBOX: <https://ipos.vn/en/san-pham/phan-mem-quan-ly-ban-hang-ipos-fabibox/>
- iPOS O2O (menu điện tử): <https://ipos.vn/en/san-pham/menu-dien-tu-ipos-o2o/>
- Thế Giới Di Động – 10 phần mềm quản lý nhà hàng: <https://www.thegioididong.com/game-app/10-phan-mem-quan-ly-nha-hang-tot-nhat-hieu-qua-nhat-hien-nay-1313724>
- Tinhte – So sánh POS365, iPOS, CukCuk, DanTriSoft, Sapo, KiotViet: <https://tinhte.vn/thread/so-sanh-pos365-ipos-cukcuk-dantrisoft-sapo-kiotviet.3565503/>
- KiotViet Nhân viên Nhà hàng (App Store): <https://apps.apple.com/ng/app/kiotviet-nh%C3%A2n-vi%C3%AAn-nh%C3%A0-h%C3%A0ng/id1320788126>
- POS365 Cashier (App Store): <https://apps.apple.com/us/app/id1517773105>

### Quốc tế

- Toast – Server Item Firing: <https://support.toasttab.com/en/article/Using-Server-Item-Firing>
- Toast – Course Firing Options: <https://support.toasttab.com/article/Course-Firing-Options>
- Toast – Toast Go & KDS: <https://pos.toasttab.com/news/toastgo-toastkds>
- TechCrunch – Toast handheld & KDS: <https://techcrunch.com/?p=1631502>
- Toast vs TouchBistro: <https://fitsmallbusiness.com/touchbistro-vs-toast/> · <https://www.g2.com/compare/toasttab-com-vs-touchbistro-restaurant-pos> · <https://www.capterra.com/compare/136301-140677/Toast-POS-vs-TouchBistro>
- Square – Table management: <https://squareup.com/gb/en/point-of-sale/restaurants/features/table-management-system>
- Merchant Maverick – Square for Restaurants review: <https://www.merchantmaverick.com/reviews/square-for-restaurants-pos-review>
- Square Community – "So many issues with Square for Restaurants": <https://community.squareup.com/t5/Orders-Menu-Items-Catalog/So-many-issues-with-Square-for-Restaurants/m-p/125223/highlight/true>
- Odoo – Restaurant features: <https://www.odoo.com/documentation/18.0/applications/sales/point_of_sale/restaurant.html>
- Odoo – Preparation display: <https://www.odoo.com/documentation/18.0/applications/sales/point_of_sale/preparation.html>
- QR Code Tiger – QR menu quán rượu: <https://www.qrcode-tiger.com/vi/pub-food-menu>

### Mã nguồn mở

- satisfecho/pos: <https://github.com/satisfecho/pos>
- OpenEats: <https://github.com/BenJonesVA/OpenEats>
- URY: <https://github.com/genforge/ury>
