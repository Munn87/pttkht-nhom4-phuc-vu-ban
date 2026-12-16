# KHẢO SÁT NGHIỆP VỤ – HỆ THỐNG QUẢN LÝ PHỤC VỤ BÀN NHÀ HÀNG BIA HƠI

**Nhóm 4 – BTL PTTKHT (MI3120)** · Dùng cho Chương 1–3 của báo cáo (khảo sát, mô tả bài toán, đặc tả yêu cầu)
Tài liệu liên quan: [Kế hoạch BTL](../00-ke-hoach/KE_HOACH_BTL.md) · [Khảo sát hệ thống hiện có](KHAO_SAT_HE_THONG.md)

---

## 0. Giả định về quán

| Mục | Giả định |
| --- | --- |
| Quy mô | **30 bàn**, chia 3 khu: Trong nhà (12 bàn), Tầng 2 (10 bàn), Vỉa hè (8 bàn nhựa, hay phải ghép bàn) |
| Giờ mở cửa | 15:00 – 23:00, 2 ca: **Ca chiều** 15:00–19:00, **Ca tối** 19:00–23:00. Cao điểm 17:30–21:00 và các tối có bóng đá |
| Nhân sự mỗi ca (~10 người) | 4 phục vụ (mỗi người 1 khu, khu trong nhà 2 người), 2 bếp, 1 quầy bia, 1 thu ngân, 1 dọn bàn, 1 quản lý ca |
| Sản phẩm | Bia hơi bán theo **cốc 0,5L / ca 1L / ca 2L / tháp 3L**; bia chai/lon, nước ngọt; khoảng 40 món nhắm (lạc, nem chua, đậu rán, nộm, mực nướng, lẩu…) |
| Thanh toán | Thu ngân ngồi quầy lập hóa đơn; phục vụ mang hóa đơn ra bàn; khách trả **tiền mặt** hoặc **quét QR chuyển khoản** |
| Người dùng hệ thống | **Chỉ nhân viên**: khách gọi qua phục vụ. Gọi món bằng QR là mở rộng |
| Thiết bị | Phục vụ: điện thoại. Bếp, quầy bia: máy tính bảng/laptop treo màn hình. Thu ngân: máy tính + máy in hóa đơn (in qua trình duyệt) |
| Hình thức, công nghệ | Web responsive: Node.js + Express + EJS + Socket.IO + SQLite (đã chốt ở [kế hoạch](../00-ke-hoach/KE_HOACH_BTL.md) mục 7) |
| Nhóm | 4 người, 2 tuần (hạn 15/12/2026) |

---

## 1. Quy trình phục vụ điển hình

### 1.1. Quy trình tổng thể

Nhận ca → Đón khách → Gọi món → Gửi bếp/quầy → Theo dõi món → Phục vụ → Gọi thêm/điều chỉnh (lặp lại) → Thanh toán → Kết thúc bàn → Dọn bàn → Bàn giao ca

### 1.2. Chi tiết từng bước

| # | Bước | Ai làm | Diễn ra thế nào | Hệ thống hỗ trợ | NV |
| --- | --- | --- | --- | --- | --- |
| 1 | Nhận ca | Phục vụ, Quản lý | Đầu ca, quản lý phân khu cho từng phục vụ; phục vụ xem bàn nào đang có khách, ghi chú của ca trước | Đăng nhập → thấy khu được giao, sơ đồ bàn, ghi chú bàn giao | NV01 |
| 2 | Đón khách | Phục vụ | Hỏi số người → chọn bàn đủ chỗ (ghép bàn nếu đông) → mời ngồi | Gợi ý bàn trống đủ ghế; mở lượt phục vụ, bàn chuyển sang **Có khách** | NV02 |
| 3 | Lượt gọi đầu tiên | Phục vụ | Khách gần như luôn gọi **bia trước** ("cho 6 cốc"), sau đó mới xem món nhắm | Menu theo danh mục, món hết bị ẩn, món đặc biệt được đánh dấu | NV03, NV04 |
| 4 | Xác nhận và gửi | Phục vụ | Đọc lại order cho khách → gửi | Màn hình xác nhận → bấm Gửi → **bia tự sang quầy, món ăn tự sang bếp** | NV04, NV05 |
| 5 | Ra bia | Quầy bia | Rót bia rất nhanh (1–3 phút), phục vụ hoặc chính quầy mang ra | Quầy bấm **Sẵn sàng** → phục vụ nhận thông báo | NV05, NV07 |
| 6 | Chế biến món nhắm | Bếp | Món nguội ra nhanh (lạc, nem: ~5 phút), món nướng/xào/lẩu lâu hơn (10–25 phút) | Màn hình bếp: thẻ món theo thứ tự, đồng hồ chờ; Đang chuẩn bị → Sẵn sàng | NV05 |
| 7 | Phục vụ món | Phục vụ | Nhận món ở cửa bếp, đối chiếu bàn, mang ra | Thông báo "Bàn 12 – Mực nướng sẵn sàng" → bấm **Đã phục vụ** | NV07 |
| 8 | Chăm sóc bàn | Phục vụ | Thêm đá, cốc, khăn giấy, thay gạt tàn, dọn bớt vỏ, đĩa | Ghi nhận yêu cầu, đánh dấu đã xong | NV08 |
| 9 | **Gọi thêm (lặp lại nhiều lần)** | Phục vụ | Đặc thù bia hơi: cứ 15–30 phút lại "thêm 4 cốc", thêm 1–2 món. Một bàn có thể gọi **5–10 lượt** | Thêm phiếu order mới vào cùng lượt phục vụ; nút **"+1 cốc"** một chạm | NV09 |
| 10 | Đổi/hủy món | Phục vụ, Bếp | Khách đổi ý, gọi nhầm, món lâu quá muốn hủy | Kiểm tra món đang ở trạng thái nào rồi mới cho đổi/hủy (luật ở mục 3) | NV10 |
| 11 | Xử lý sự cố | Phục vụ, Bếp, Quản lý | Món sai, thiếu, chậm, bia nhạt/không lạnh | Phiếu sự cố → người xử lý → làm lại / bỏ món / giảm giá | NV06, NV11 |
| 12 | Theo dõi nhiều bàn | Phục vụ | Một người trông 6–8 bàn cùng lúc | Dashboard xếp bàn theo mức cần ưu tiên | NV12 |
| 13 | Yêu cầu thanh toán | Phục vụ | Khách gọi "tính tiền" → phục vụ hỏi còn gọi thêm không, rà lại món | Danh sách món đã gọi/hủy/trả → gửi yêu cầu cho thu ngân; bàn sang **Chờ thanh toán** | NV13 |
| 14 | Thanh toán | Thu ngân, Phục vụ | Thu ngân in hóa đơn → phục vụ mang ra → khách trả tiền mặt/QR → trả tiền thừa | Hóa đơn tự tính; QR theo số tiền; tính tiền thừa; ghi nhiều khoản thu khi khách chia tiền | NV14 |
| 15 | Tiễn khách, đóng bàn | Phục vụ | Cảm ơn, kiểm tra đồ bỏ quên | Đóng lượt; bàn sang **Chờ dọn** | NV15 |
| 16 | Dọn bàn | Dọn bàn | Thu cốc, vỏ, lau bàn, xếp lại ghế | Danh sách bàn chờ dọn → bấm **Đã dọn** → bàn **Trống** | NV16 |
| 17 | Bàn giao ca | Phục vụ, Quản lý | Hết ca nhưng còn bàn đang ngồi | Hệ thống liệt kê bàn/order/hóa đơn còn dở → chọn người nhận → người nhận xác nhận | NV17 |

### 1.3. Đặc thù của quán bia hơi

- **Hai luồng tốc độ khác nhau:** bia ra trong 1–3 phút, món nhắm từ 5 đến 25 phút. Vì vậy phải tách bia sang quầy và món sang bếp, theo dõi riêng từng món, không theo dõi cả phiếu.
- **Gọi thêm liên tục:** số phiếu order trên một bàn nhiều hơn hẳn nhà hàng thường. Thao tác gọi thêm bia phải **cực nhanh** (1–2 chạm), không bắt đi lại toàn bộ luồng gọi món.
- **Cao điểm:** quầy bia có thể nhận 30–50 cốc trong vài phút. Màn hình quầy cần **gom theo loại** (ví dụ "Bia hơi cốc ×18: bàn 3, 7, 12") để rót một loạt.
- **Ghép bàn ở vỉa hè:** khách đến thêm thì kéo bàn bên cạnh; nhóm lớn ngồi 2–3 bàn nhựa nhưng tính chung một hóa đơn.
- **Khách hay chia tiền** ("mỗi người 150 nghìn"), trả tiền mặt nhiều.
- **Bia có thể hết thùng (keg) giữa ca:** cần báo ngay để phục vụ không nhận thêm.

---

## 2. Các tác nhân (Actor)

| Tác nhân | Công việc chính | Thông tin cần từ hệ thống | Thiết bị |
| --- | --- | --- | --- |
| **Khách hàng** (tác nhân nghiệp vụ, không đăng nhập) | Gọi món, gọi thêm, yêu cầu, thanh toán | Menu, giá, hóa đơn chi tiết, QR thanh toán | – (mở rộng: điện thoại quét QR) |
| **Nhân viên phục vụ** | Đón khách, mở bàn, gọi món, gọi thêm, đổi/hủy, mang món, chăm sóc bàn, báo sự cố, yêu cầu thanh toán, đóng bàn, bàn giao ca | Khu và bàn được giao; trạng thái từng bàn; trạng thái từng món; thông báo món sẵn sàng / hết món; menu còn bán; tổng tiền tạm tính | Điện thoại |
| **Quầy bia / đồ uống** | Nhận order đồ uống, rót, báo sẵn sàng, báo hết bia | Danh sách đồ uống chờ làm (gom theo loại), số bàn, thời gian chờ | Máy tính bảng |
| **Bếp** | Nhận món, chế biến, cập nhật trạng thái, báo hết món, xác nhận hủy món đang làm, xử lý món làm lại | Hàng đợi món theo thứ tự thời gian, ghi chú ("ít cay"), đồng hồ chờ, yêu cầu hủy/làm lại | Máy tính bảng/màn hình |
| **Thu ngân** | Lập hóa đơn, áp giảm giá (trong quyền hạn), nhận tiền, in hóa đơn, chốt tiền cuối ca | Danh sách bàn chờ thanh toán, chi tiết món tính tiền, các khoản đã trả, tổng thu theo phương thức | Máy tính + máy in |
| **Nhân viên dọn bàn** | Dọn bàn, báo bàn sẵn sàng | Danh sách bàn chờ dọn và đã chờ bao lâu | Điện thoại |
| **Quản lý ca** | Phân công khu, duyệt hủy món/giảm giá vượt quyền, xử lý sự cố, nhận bàn giao, xem tình hình quán | Toàn bộ sơ đồ bàn, sự cố đang mở, yêu cầu chờ duyệt, doanh thu trong ca | Điện thoại/máy tính |
| **Chủ quán / Quản trị** (có thể gộp với Quản lý) | Quản lý menu, giá, bàn, khu vực, nhân viên, tài khoản; xem báo cáo | Báo cáo doanh thu, món bán chạy, thời gian phục vụ | Máy tính |

### Quyền hạn chính

| Thao tác | Phục vụ | Bếp/Quầy | Thu ngân | Quản lý |
| --- | --- | --- | --- | --- |
| Mở bàn, gọi món, gọi thêm | ✔ (khu của mình) | | | ✔ |
| Hủy món chưa chế biến | ✔ | | | ✔ |
| Hủy món đang chế biến | Gửi yêu cầu | Xác nhận | | ✔ |
| Đổi trạng thái chế biến, báo hết món | | ✔ | | ✔ |
| Lập hóa đơn, nhận tiền | | | ✔ | ✔ |
| Giảm giá | | | ≤ 10% | ✔ không giới hạn |
| Hủy hóa đơn đã thanh toán | | | | ✔ |
| Sửa menu, giá, bàn, nhân viên | | | | ✔ |

---

## 3. Tình huống đặc thù và ngoại lệ

| # | Tình huống | Cách xử lý đề xuất | Luật / ràng buộc | NV | Phạm vi |
| --- | --- | --- | --- | --- | --- |
| T1 | **Gọi nhầm** (phục vụ bấm sai món/số lượng) | Sửa thoải mái trước khi bấm Gửi; sau khi gửi thì áp dụng luật hủy món (T3) | Màn hình xác nhận đọc lại order | NV04 | Bắt buộc |
| T2 | **Khách đổi ý** (đổi món, đổi số lượng) | Món chưa làm thì đổi trực tiếp; đang làm thì gửi yêu cầu cho bếp | Như T3 | NV10 | Bắt buộc |
| T3 | **Hủy món** | `Đã đặt` → hủy ngay · `Đang chuẩn bị` → bếp/quầy xác nhận · `Sẵn sàng`/`Đã phục vụ` → không hủy, chỉ xử lý qua sự cố (T9) | Bắt buộc ghi **lý do** và **người thao tác** | NV10 | Bắt buộc |
| T4 | **Món hết hàng** giữa ca | Bếp bấm "Hết món" → các món đang chờ chuyển sang *Không phục vụ được* → phục vụ được báo, đề xuất món thay thế → món bị ẩn khỏi menu | Món hết không tính tiền | NV06 | Bắt buộc |
| T5 | **Hết thùng bia** | Như T4 nhưng do quầy báo; gợi ý loại bia khác | | NV06 | Bắt buộc (dùng chung T4) |
| T6 | **Món chậm** | Thẻ món trên màn hình bếp đổi màu khi quá X phút; phục vụ có thể nhắc bếp | Lưu thời điểm đổi trạng thái để biết chậm ở khâu nào | NV11, NV12 | Bắt buộc |
| T7 | **Món sai / thiếu / chất lượng kém** | Phục vụ tạo phiếu sự cố → bếp làm lại hoặc quản lý quyết định bỏ món/giảm giá | Món *Trả lại* không tính tiền | NV11 | Bắt buộc |
| T8 | **Yêu cầu phát sinh** (thêm đá, cốc, bát, khăn) | Ghi nhanh yêu cầu; nếu không mất tiền thì không tạo order | | NV08 | Nên có |
| T9 | **Mang nhầm món sang bàn khác** | Phục vụ hủy trạng thái *Đã phục vụ* ở bàn sai (có lý do); nếu bàn kia nhận dùng thì **chuyển món sang bàn đó** | Ghi nhật ký | NV07, NV11 | Nên có |
| T10 | **Chuyển bàn** (khách muốn ra chỗ mát, vào trong) | Chuyển cả lượt phục vụ sang bàn trống khác; order và món đang làm đi theo | Bàn đích phải *Trống* | – | Nên có |
| T11 | **Gộp bàn** (ghép 2–3 bàn cho nhóm đông, hoặc 2 nhóm quen nhau ngồi chung) | Một lượt phục vụ gắn nhiều bàn; nếu 2 bàn đều đã có order thì gộp order về một lượt | Hóa đơn tính chung | – | Nên có |
| T12 | **Tách bàn** (một nhóm về trước, nhóm còn lại ngồi tiếp) | Chuyển một số món sang lượt mới để tính riêng | | – | Nếu còn thời gian |
| T13 | **Chia tiền nhiều người** | (a) **Chia đều** cho N người, nhiều lần thanh toán trên một hóa đơn; (b) **Chia theo món**, tách thành nhiều hóa đơn | Không làm chức năng chia đều (quyết định 10/12, D15): khách tự chia, thu ngân ghi từng khoản thu trên một hóa đơn | NV14 | (a) Không làm · (b) Nếu còn thời gian |
| T14 | **Trả kết hợp** tiền mặt + chuyển khoản | Một hóa đơn có nhiều khoản thanh toán | Tổng các khoản ≥ tổng tiền | NV14 | Nên có |
| T15 | **Combo** (ví dụ "Combo nhậu 4 người": 1 tháp + 3 món) | Combo là món có giá riêng; khi gửi bếp/quầy thì **tách thành các món con** | Món con không tính tiền riêng | NV04, NV05 | Nếu còn thời gian |
| T16 | **Đồng giá / giờ vàng** (ví dụ bia giảm 20% từ 15h–17h, nhóm món đồng giá 39k) | Bảng khuyến mãi theo khung giờ/danh mục; giá chốt khi gọi | `DonGiaBan` lưu tại thời điểm gọi | NV04, NV14 | Nếu còn thời gian |
| T17 | **Giảm giá** (khách quen, bù sự cố) | Thu ngân giảm ≤ 10%; cao hơn thì quản lý duyệt | Ghi lý do, người duyệt | NV14 | Nên có |
| T18 | **Khách gọi thêm khi đã yêu cầu tính tiền** | Cho mở lại: bàn từ *Chờ thanh toán* về *Có khách*, hóa đơn tạm bị hủy và lập lại | Không mở lại được khi hóa đơn đã thanh toán | NV13 | Bắt buộc |
| T19 | **Khách bỏ về không trả tiền** | Quản lý đóng lượt với trạng thái *Bỏ về*, ghi lý do và số tiền thất thoát | Chỉ quản lý | NV15 | Nên có |
| T20 | **Vỡ cốc / hỏng đồ** | Thêm khoản phụ thu vào hóa đơn (tùy quán) | | NV14 | Nếu còn thời gian |
| T21 | **Đổi ca khi bàn đang phục vụ** | Bàn giao ca: chuyển bàn đang mở cho phục vụ ca sau | Không kết thúc ca khi còn việc dở chưa bàn giao | NV17 | Bắt buộc |
| T22 | **Đặt bàn trước** | Bàn chuyển *Đã đặt* trước giờ khách đến 30 phút; quá 15 phút không đến thì tự hủy | | NV02 | Nếu còn thời gian |
| T23 | **Mất mạng / tải lại trang** | Dữ liệu nằm trên máy chủ nên tải lại không mất; socket tự kết nối lại; có nút *Làm mới* | Không làm chế độ offline | – | Bắt buộc (mức tối thiểu) |
| T24 | **Hai phục vụ cùng sửa một bàn** | Máy chủ kiểm tra trạng thái trước khi ghi; thao tác sau bị báo lỗi nếu trạng thái đã đổi | | – | Bắt buộc |

---

## 4. Vấn đề của quy trình thủ công và giải pháp

| # | Vấn đề khi làm giấy/miệng | Hậu quả | Phần mềm giải quyết thế nào |
| --- | --- | --- | --- |
| V1 | Ghi order tay, chữ khó đọc, đọc miệng vào bếp giữa tiếng ồn | Sai món, sai số lượng, nhầm bàn | Order nhập trên điện thoại, chọn từ menu; số bàn gắn sẵn; có bước xác nhận |
| V2 | Phục vụ phải tự chạy vào bếp/quầy để báo món | Mất thời gian, bỏ bàn không có người trông | **Tự gửi** đúng bếp/quầy ngay khi bấm Gửi |
| V3 | Không biết món đang tới đâu | Phục vụ chạy đi hỏi; khách hỏi "món của anh đâu" mà không trả lời được | Trạng thái từng món theo thời gian thực, đồng hồ chờ |
| V4 | Món hết nhưng phục vụ không biết | Nhận order rồi 15 phút sau quay lại báo hết, khách khó chịu | Bếp bấm Hết món → menu ẩn ngay, phục vụ được báo |
| V5 | Món làm xong để nguội ở cửa bếp | Chất lượng giảm, mang nhầm bàn | Thông báo "món sẵn sàng" tới đúng phục vụ phụ trách bàn |
| V6 | Đếm cốc/vỏ để tính tiền bia | Tính thiếu khi cốc đã được dọn, tranh cãi với khách | Mỗi lượt gọi bia đều được ghi lại; hóa đơn có chi tiết từng lượt |
| V7 | Cộng tiền thủ công | Tính nhầm, thối nhầm | Hóa đơn tự tính, tự tính tiền thừa |
| V8 | **Thất thoát:** gọi món không ghi, hủy món "ảo", bán ngoài sổ | Quán mất tiền mà không biết | Món không có order thì bếp không làm; mọi lần hủy đều ghi lý do và người làm; hủy món đang làm cần bếp xác nhận |
| V9 | "Đổ lỗi vòng tròn" khi món chậm | Không ai chịu trách nhiệm, lỗi lặp lại | Lưu thời điểm từng lần đổi trạng thái → biết món chậm ở khâu nào; phiếu sự cố có người xử lý |
| V10 | Một người trông nhiều bàn, quên bàn | Khách chờ lâu, gọi mãi không có ai | Dashboard xếp bàn theo mức cần ưu tiên |
| V11 | Bàn bẩn không ai biết để dọn | Khách mới phải đứng chờ | Danh sách bàn chờ dọn cho người dọn bàn |
| V12 | Đổi ca nói miệng | Quên bàn đang ngồi, hóa đơn treo | Bàn giao ca có danh sách việc dở và người nhận xác nhận |
| V13 | Cuối ngày không biết bán được gì | Không có số liệu để nhập hàng, xếp ca | Báo cáo doanh thu, món bán chạy, theo ca/ngày |

---

## 5. Dữ liệu cần quản lý

### 5.1. Các đối tượng chính

| Đối tượng | Thông tin cần lưu | Ghi chú |
| --- | --- | --- |
| **KhuVuc** | Mã, tên, mô tả | Trong nhà / Tầng 2 / Vỉa hè |
| **Ban** | Mã, số bàn, số ghế, khu vực, trạng thái | Trạng thái: Trống, Có khách, Chờ thanh toán, Chờ dọn (Đã đặt chỉ có nếu làm đặt bàn – không làm) |
| **NhanVien** | Mã, họ tên, SĐT, vai trò, ngày vào làm, trạng thái | Vai trò: Phục vụ, Bếp, Quầy, Thu ngân, Dọn bàn, Quản lý |
| **TaiKhoan** | Tên đăng nhập, mật khẩu (băm), nhân viên | |
| **CaLamViec** | Mã, tên ca, giờ bắt đầu, giờ kết thúc | |
| **PhanCong** | Nhân viên, ca, ngày, khu vực | Phân công theo khu |
| **BanGiaoCa** | Mã, người giao, người nhận, ca, ngày, thời gian, ghi chú, trạng thái xác nhận | Kèm danh sách bàn/lượt được bàn giao |
| **DanhMuc** | Mã, tên, thứ tự, **nơi chế biến** (Bếp/Quầy) | Dùng để tự định tuyến món |
| **MonAn** | Mã, tên, danh mục, giá, đơn vị tính, còn phục vụ, món đặc biệt, thời gian chế biến dự kiến, ảnh | |
| ~~BienTheMon~~ *(đã bỏ)* | – | **Đã chốt:** mỗi cỡ bia (cốc/ca 1L/ca 2L/tháp) là một món riêng trong danh mục "Bia hơi" |
| **LuotPhucVu** | Mã, phục vụ phụ trách, số khách, giờ vào, giờ ra, trạng thái, ghi chú | Một lần một nhóm khách ngồi |
| **LuotPhucVu_Ban** | Lượt, bàn | Cho phép gộp bàn (một lượt nhiều bàn) |
| **PhieuOrder** | Mã, lượt, người tạo, thời gian, số thứ tự lượt gọi | Mỗi lần gọi/gọi thêm là một phiếu |
| **ChiTietOrder** | Phiếu, số thứ tự, món, số lượng, **đơn giá bán (chốt lúc gọi)**, ghi chú, nơi chế biến, trạng thái, lý do hủy/trả | Đơn vị theo dõi chính của bếp/quầy |
| **LichSuTrangThaiMon** | Chi tiết order, trạng thái cũ, trạng thái mới, thời điểm, người thao tác | Đo thời gian, truy vết sự cố, chống gian lận |
| **YeuCauSuCo** | Mã, lượt, món liên quan (nếu có), loại (chăm sóc / sai món / thiếu / chậm / chất lượng / khác), nội dung, trạng thái, người tạo, người xử lý, thời gian tạo, thời gian xử lý, cách xử lý | Gộp yêu cầu chăm sóc (NV08) và sự cố (NV11) |
| **HoaDon** | Mã, lượt, thu ngân, thời gian lập, tạm tính, giảm giá, lý do giảm, người duyệt giảm, phụ thu, tổng tiền, trạng thái | Trạng thái: Chưa thanh toán, Đã thanh toán, Đã hủy |
| **ThanhToan** | Mã, hóa đơn, phương thức (tiền mặt / chuyển khoản), số tiền, tiền khách đưa, tiền thừa, thời gian | Nhiều khoản trên một hóa đơn → trả nhiều lần, trả kết hợp |
| **KhachHang** *(mở rộng)* | Mã, họ tên, SĐT | Đặt bàn, khách quen |
| **DatBan** *(mở rộng)* | Mã, khách, bàn, giờ đến, số khách, trạng thái | |
| **KhuyenMai** *(mở rộng)* | Mã, tên, áp dụng cho món/danh mục, % hoặc giá đồng giá, khung giờ, ngày hiệu lực | Giờ vàng, đồng giá |

### 5.2. Quan hệ chính

- KhuVuc 1–n Ban
- LuotPhucVu n–n Ban (qua LuotPhucVu_Ban)
- LuotPhucVu 1–n PhieuOrder; PhieuOrder 1–n ChiTietOrder; MonAn 1–n ChiTietOrder; DanhMuc 1–n MonAn
- ChiTietOrder 1–n LichSuTrangThaiMon
- LuotPhucVu 1–n YeuCauSuCo
- LuotPhucVu 1–1 HoaDon (hóa đơn có hiệu lực); HoaDon 1–n ThanhToan
- NhanVien n–n CaLamViec (qua PhanCong, kèm khu vực)

### 5.3. Trạng thái

| Đối tượng | Các trạng thái và chuyển đổi |
| --- | --- |
| Bàn | Trống → Có khách → Chờ thanh toán → Chờ dọn → Trống · (Trống → Đã đặt → Có khách) · Chờ thanh toán → Có khách (T18) |
| Món | Đã đặt → Đang chuẩn bị → Sẵn sàng → Đã phục vụ · nhánh: Đã hủy, Không phục vụ được, Trả lại · Đang chuẩn bị → **Chờ hủy** → Đã hủy (bếp/quầy xác nhận) hoặc quay lại Đang chuẩn bị (từ chối) |
| Lượt phục vụ | Đang phục vụ → Chờ thanh toán → Đã thanh toán → Đã đóng · (Bỏ về) |
| Hóa đơn | Chưa thanh toán → Đã thanh toán · (Đã hủy) |
| Sự cố | Mới → Đang xử lý → Đã xử lý |

---

## 6. Đề xuất chức năng và phạm vi

> **Lưu ý:** mục 6 là đề xuất ban đầu từ khảo sát. Phạm vi **chính thức** đã chốt nằm ở [kế hoạch](../00-ke-hoach/KE_HOACH_BTL.md) mục 0 và mục 2 (B2 chỉ quản lý món; B17 bỏ bước xác nhận; N3 chỉ chuyển bàn, gộp bàn làm ngay khi mở bàn; N1 là dữ liệu mẫu; N9–N14 bổ sung sau, chỉ ghi ở kế hoạch).

### 6.1. Bắt buộc (phủ đủ 17 nghiệp vụ, phải xong trước tối 11/12)

| # | Chức năng | NV | Tình huống |
| --- | --- | --- | --- |
| B1 | Đăng nhập, phân quyền theo vai trò | NV01 | |
| B2 | Quản lý menu, danh mục (nơi chế biến), bàn, khu vực, nhân viên | – | |
| B3 | Phân công ca theo khu; phục vụ xem khu được giao | NV01 | |
| B4 | Sơ đồ bàn theo khu, màu theo trạng thái, thời gian đã ngồi | NV01, NV02, NV12 | |
| B5 | Mở bàn (chọn bàn đủ ghế) | NV02 | |
| B6 | Menu gọi món: tìm, lọc danh mục, ẩn món hết, ghi chú, xác nhận | NV03, NV04 | T1 |
| B7 | Gọi thêm nhiều lần, nút **"+1 cốc"** | NV09 | |
| B8 | Tự tách order: bia → quầy, món → bếp | NV05 | |
| B9 | Màn hình bếp và quầy: thẻ món, đồng hồ, đổi trạng thái, cập nhật thời gian thực | NV05 | T6 |
| B10 | Báo hết món, hết bia → thông báo phục vụ, ẩn khỏi menu, đổi/hủy món | NV06 | T4, T5 |
| B11 | Thông báo món sẵn sàng → xác nhận đã phục vụ | NV07 | |
| B12 | Đổi/hủy món theo trạng thái, có lý do; bếp xác nhận hủy món đang làm | NV10 | T2, T3 |
| B13 | Yêu cầu chăm sóc, phiếu sự cố (tạo, xử lý, đóng) | NV08, NV11 | T7 |
| B14 | Yêu cầu thanh toán (rà soát món) và mở lại khi khách gọi thêm | NV13 | T18 |
| B15 | Lập hóa đơn, thanh toán tiền mặt/QR, tính tiền thừa, in hóa đơn | NV14 | |
| B16 | Đóng bàn → Chờ dọn; màn hình dọn bàn → Trống | NV15, NV16 | |
| B17 | Bàn giao ca: liệt kê việc dở, chọn người nhận, xác nhận | NV17 | T21 |
| B18 | Dashboard ưu tiên bàn cho phục vụ | NV12 | |
| B19 | Thống kê doanh thu theo ngày / tuần / tháng / quý / năm | – | |

### 6.2. Nên có (làm sau Mốc 2 – 09/12)

| # | Chức năng | Tình huống |
| --- | --- | --- |
| N1 | Bia theo biến thể cốc/ca/tháp | |
| N2 | Màn hình quầy gom đồ uống theo loại để rót một loạt | |
| N3 | Chuyển bàn, gộp bàn | T10, T11 |
| N4 | Trả kết hợp nhiều khoản, nhiều phương thức (không làm chia đều, D15) | T13, T14 |
| N5 | Giảm giá có giới hạn theo quyền, quản lý duyệt | T17 |
| N6 | Chuyển món mang nhầm sang bàn khác | T9 |
| N7 | Đóng lượt "khách bỏ về" | T19 |
| N8 | Báo cáo: món bán chạy, thời gian ra món trung bình | |

### 6.3. Nếu còn thời gian

| # | Chức năng | Tình huống |
| --- | --- | --- |
| M1 | Khách gọi món bằng QR tại bàn (phục vụ duyệt trước khi gửi) | |
| M2 | Đặt bàn trước | T22 |
| M3 | Combo, khuyến mãi giờ vàng, đồng giá | T15, T16 |
| M4 | Tách bàn, chia hóa đơn theo món | T12, T13b |
| M5 | Phụ thu vỡ cốc, hỏng đồ | T20 |

### 6.4. Không làm (ghi vào phần hạn chế của báo cáo)

Chạy khi mất mạng, quản lý kho nguyên liệu theo định mức, kế toán, tích điểm khách hàng, kết nối GrabFood/ShopeeFood, cổng thanh toán thật.

### 6.5. Gợi ý phạm vi cho 2 tuần

- **Phạm vi chốt:** toàn bộ nhóm **Bắt buộc (B1–B19)** cộng **N1, N3, N4**, vì đây là 3 điểm thể hiện rõ đặc thù bia hơi mà không tốn nhiều công.
- N2, N5–N8 làm nếu xong Bắt buộc trước 10/12. Nhóm "Nếu còn thời gian" chỉ đụng tới sau khi đã khóa tính năng ổn định.
- **Ước lượng công sức:** B1–B19 khoảng 70% khối lượng code. Phần tốn nhất là B9 (realtime) và B12 (luật hủy món), nên làm sớm.
- Kết quả khảo sát đã đưa vào [`KE_HOACH_BTL.md`](../00-ke-hoach/KE_HOACH_BTL.md): thêm các bảng `ThanhToan`, `LichSuTrangThaiMon`, `LuotPhucVu_Ban` (mục 5); thêm trạng thái bàn quay lại *Có khách* (T18), trạng thái lượt *Bỏ về* (T19) và trạng thái món *Chờ hủy* (mục 1.7). Bảng `BienTheMon` đã bỏ.
