# Rà soát báo cáo MI3120 nhóm 4 và thứ tự chỉnh sửa

Đối chiếu ngày 17/12/2026. Bản nhóm 4 là [main.pdf](main.pdf), 196 trang PDF. Sau phần đầu, lấy số trang in cộng 17 để tìm trang trên trình đọc. Bản tham khảo là [báo cáo giữa kỳ nhóm 36](<C:/Users/HANG/Downloads/main (7).pdf>), 200 trang. Mọi số trang của **mẫu** dưới đây đều tính từ bìa PDF. Số trang của **nhóm 4** theo chân trang.

Đã rà văn bản trích từ cả hai PDF, xem bố cục và phóng to các hình, bảng trọng điểm, đối chiếu với nguồn LaTeX, cây tệp, lược đồ và một số luồng xử lý. Chưa chạy lại ứng dụng hoặc 62 ca kiểm thử. Các đề xuất về dàn trang là lựa chọn biên tập. Không có căn cứ xem mẫu của nhóm khác là quy định chấm điểm.

## 1. Thứ tự thực hiện

| Thứ tự | Mức | Việc cần chốt | Dấu hiệu đã sửa xong |
|---|---|---|---|
| 1 | P0 | Quy tắc thu tiền, miễn phí, bỏ về và mở lại | Cùng một tình huống cho cùng kết quả ở NV13–14, UC18–20, máy trạng thái, ER và bảng kiểm thử |
| 2 | P0 | Bếp, Quầy và vòng đời món | Từ trạng thái ban đầu có thể lần theo từng thao tác đúng quyền đến lúc phục vụ hoặc trả món |
| 3 | P0 | Bằng chứng khảo sát và kết luận về mức hoàn thành | Mỗi khẳng định thực địa, độ trễ, độ bao phủ có nguồn hoặc được ghi rõ là giả định, mục tiêu hay giới hạn |
| 4 | P1 | Ranh giới phân tích và thiết kế, tên tệp, tác nhân, mã quy ước | Hình và bảng dùng cùng thuật ngữ, mỗi đường dẫn ghi cụ thể đều tra được |
| 5 | P1 | Ma trận truy vết, kiểm thử và phụ lục | Từ mỗi luật tìm được UC, màn hình, ca kiểm thử hoặc khoảng trống bằng chứng |
| 6 | P2 | Dàn trang, hình lớn, chú thích, tài liệu tham khảo | Đọc được khi in A4, tiêu đề đi cùng nội dung, cập nhật lại mục lục và tham chiếu sau cùng |

P0 cần xử lý trước khi bảo vệ vì ảnh hưởng cách hiểu nghiệp vụ hoặc độ tin cậy. P1 giúp người đọc kiểm chứng. P2 cải thiện cách đọc. Nếu chỉ còn một buổi, làm ba dòng P0 và sửa các tên tệp sai ở Hình 3.7, 3.18, 3.20 và 3.21.

## 2. Học cách trình bày từ bản mẫu

| Vị trí trong mẫu | Điều đáng học | Áp dụng cho nhóm 4 |
|---|---|---|
| Tr. 1, 2, 10 | Bìa phân cấp rõ, lời mở đầu riêng, bảng phân công có chỗ riêng | Giữ màu xanh hiện có, rút bảng trên bìa xuống tên và MSSV. Để nhiệm vụ chi tiết ở Bảng 6.2. Tách mục tiêu, phạm vi và bố cục khỏi lời cảm ơn. |
| Tr. 15–35 | Trình bày quy trình hiện tại, biểu mẫu, rồi mới rút ra bất cập | Sau Bảng 1.2 thêm một phiếu gọi món và một phiếu tính tiền có cùng số bàn. Ghi rõ nguồn hoặc “minh họa do nhóm dựng”. Chú thích trường nào dễ mất khi chuyển phiếu. |
| Tr. 36–48 | Luật nghiệp vụ dạng bảng, thuật ngữ có chỗ tra cứu riêng | Chuyển khung R1–R11 dài hai trang thành bảng có tiêu đề lặp. Thêm thuật ngữ “lượt”, “đợt gọi”, “dòng món”, “hóa đơn tạm”, “khoản thu”. |
| Tr. 51–87, 88–105, 108–132 | Đặc tả UC theo mẫu ổn định, tách lớp phân tích khỏi sơ đồ tuần tự và lớp chi tiết | Giữ 8 UC chính và 16 UC ngắn để tránh lặp. Dành Chương 3 cho trách nhiệm, trạng thái, thông điệp nghiệp vụ. Đưa HTTP, SQL và ánh xạ tệp sang Chương 4. |
| Tr. 177–195 | Demo một ca liên tục rồi trình bày kiểm thử | Bổ sung một kịch bản xuyên vai trò trước mục 5.4. Dùng tham chiếu đến ảnh Chương 4 để tránh in lại ảnh. |
| Tr. 197–199 | Ma trận quy tắc – UC – màn hình – kiểm thử và bảng ký hiệu Activity | Thêm Phụ lục E theo mục 5 dưới đây. Đặt quy ước ký hiệu trước Hình 2.2. Giữ mã R, P, UC và TC của nhóm 4. |

Giữ cấu trúc 6 chương vì báo cáo nhóm 4 có phần triển khai, kiểm thử và đánh giá riêng. Mẫu có nghiệp vụ đặt bàn và check-in. Không đưa các nghiệp vụ đó vào phạm vi chỉ để giống mẫu.

## 3. Rà soát theo từng phần

### Bìa và phần đầu · bìa, i–xvi

- [ ] **P1** Trang i–ii đang ghép lời cảm ơn với giới thiệu 6 chương. Viết lời mở đầu khoảng nửa trang gồm vấn đề, đối tượng, phạm vi và kết quả chính. Chuyển mục tiêu “đồng bộ 100%” thành mục tiêu có thể kiểm tra bằng ma trận.
- [ ] **P1** Trang iii ghi D1–D15 nhưng Bảng 2.4 chỉ trình bày 11 mã D. [Kế hoạch gốc](../docs/00-ke-hoach/KE_HOACH_BTL.md#L409) cho thấy D3 và D4 là quyết định về dữ liệu, D5 xác định người nhận thông báo, D12 là kế hoạch khảo sát. Dẫn D3–D4 đến Chương 4, D5 đến UC15 và mục Socket.IO, D12 đến phương pháp khảo sát. Giữ nguyên số để bảo toàn tham chiếu.
- [ ] **P2** Danh mục viết tắt kéo dài ba trang. Tách bảng mã truy vết khỏi thuật ngữ kỹ thuật, sửa cách ghi “BFD / BPC” nếu nhóm chỉ sử dụng BFD. Giữ số trang La Mã để phân biệt với thân bài.

### Chương 1 · Tổng quan và khảo sát, tr. 1–10

- [ ] **P0** Tr. 2 khẳng định “khảo sát thực địa” và nêu 30 bàn, ba khu, hai ca. Bảng 1.1 cần ghi thời gian, hình thức thu thập, số buổi, vai trò người cung cấp và nguồn của số liệu. D12 chỉ ghi kế hoạch. Nếu chưa có bằng chứng thực địa, dùng “Thông số giả định của quán mô phỏng” và sửa cả phần dẫn. Không suy ra đã đi hay chưa đi từ kế hoạch.
- [ ] **P1** Ở Bảng 1.2 phân biệt thao tác thủ công quan sát được với chức năng đề xuất. Thêm cột hoặc bảng nhỏ nối bất cập V, tình huống T và luật xử lý. Ví dụ T18 → R11 → UC11/18 → TC-R11-01…03.
- [ ] **P1** Bảng 1.4, tr. 7 cần chú giải cho “chưa thấy tài liệu xác nhận” để tránh suy ra sản phẩm thiếu tính năng. Gắn nguồn theo từng sản phẩm và ngày đối chiếu. Cuối chương chốt phạm vi 6 vai trò, chức năng loại trừ và giới hạn khảo sát.

### Chương 2 · Nghiệp vụ và yêu cầu, tr. 11–48

- [ ] **P1** Hình 2.2, tr. 15 chỉ có vòng gọi thêm. Tạo hoạt động “Xử lý phát sinh trong bữa” dẫn sang NV08–NV11. Chỉ nhánh gọi bổ sung hoặc đặt món thay thế quay lại gửi phiếu. Đổi nhãn chung sẽ khiến cả yêu cầu thêm đá cũng phải qua Bếp. Tách bàn giao cuối ca khỏi điều kiện đã dọn xong bàn đang xét.
- [ ] **P0** Hình 2.4, tr. 17 cần nhánh hết nguyên liệu trước khi bắt đầu chế biến, dẫn sang NV06, Hình A.4. R8 chỉ tự chuyển dòng còn Đã đặt. Dùng điều kiện “có dòng Bếp” và “có dòng Quầy” nếu xét cả phiếu. Mỗi dòng xong báo ngay rồi kết thúc luồng riêng. Nút kết thúc toàn hoạt động sau Merge có thể kết thúc cả nhánh còn chạy. Tránh Join bắt buộc chờ đủ hai bộ phận với phiếu chỉ có bia.
- [ ] **P0** NV13, tr. 19–20 và Bảng 2.12, tr. 45–46 cần cùng ghi hai vế R4 ở bước kiểm tra. Chuyển “có món tính tiền” từ tiền điều kiện xuống bước 4 để nhánh E4a có thể xảy ra. Nếu toàn bộ món bị hủy hoặc trả, nêu bước xử lý tiếp theo cần nhóm chốt. Không tự động coi đây là hóa đơn giảm 100% hoặc khách bỏ về.
- [ ] **P0** Hình 2.7, tr. 21 và Bảng 2.13, tr. 46–48 cần phân biệt in tạm tính tùy chọn trước thu với in lại sau thu. Đưa nhánh 0đ lên trước chọn phương thức. Tách thao tác đóng lượt UC20 sau khi đã thanh toán. Kiểm tra lại quan hệ “ghi nhận thanh toán” ở Hình 2.11 vì nhánh miễn phí không tạo khoản thu.
- [ ] **P1** Hình 2.8, 2.11, 2.12 và mục 2.4.1, tr. 30–34 nên dùng cùng cách thể hiện Quản lý tham gia trực tiếp UC19, UC20, UC24. Giữ đường riêng cho xử lý sự cố và đóng lượt bỏ về khi phản ánh thẩm quyền riêng. Ghi rõ UC04 yêu cầu lịch Phục vụ, còn Quản lý có thể thao tác ngoài khu vực trực.
- [ ] **P1** Hình 2.10, Bảng 2.5 và Bảng 2.10, tr. 33, 35, 42–43 cần thống nhất phạm vi UC13. Bước 1–7 đã bao quát đến khi hoàn tất, vì vậy có thể giữ include nếu đổi tên thành “Xử lý món đến khi sẵn sàng”. Nếu mỗi lần cập nhật là một lần thực hiện UC, mô tả thông báo là hệ quả khi chuyển sang SanSang. Trên hình, “Gom đồ uống” mở rộng “Xem hàng đợi”, cần ghi đúng UC cơ sở ở bảng. Dùng “Không phục vụ” cho KhongPhucVu.
- [ ] **P1** Bảng 2.5, tr. 35–36 cần quy ước liệt kê tác nhân trực tiếp và kế thừa, kể cả UC10. Phân biệt Quản lý tắt món qua UC02 với Bếp/Quầy báo hết qua UC14. Với UC17 ghi Thu ngân nhận kết quả nếu có giảm giá. UC08 đang để trống cột NV, nên dẫn tình huống chuyển bàn và P5–P6.
- [ ] **P1** Bảng 2.3, tr. 26 nên gắn chỉ tiêu phi chức năng với phương pháp đo, điều kiện mạng, thiết bị, số lần thử và trạng thái đã đo/chưa đo. Đối chiếu giới hạn tr. 137 trước khi kết luận.

### Chương 3 · Phân tích, tr. 49–78

- [ ] **P0** Tr. 51–54 đổi N7 trong Hình 3.1, 3.2, 3.3, 3.5 thành tham chiếu (P7). Đặt điều kiện chưa có khoản thu trên nhánh bỏ về từ Chờ thanh toán. Bổ sung cả hai vế R4 ở Hình 3.1 và 3.2. Thống nhất rằng hành động sau dấu / được ghi khi cần. Hình 3.5 đã có nút hình thoi.
- [ ] **P0** Tr. 52–53 ghi Quầy có cả luồng hai bước. [Bộ xử lý](../src/routes/bep-quay.js#L97) chỉ cấp bat-dau cho Bếp, phù hợp Bảng 4.6. Quầy có thể báo xong từ DaDat và bộ xử lý cũng chấp nhận DangChuanBi nếu dòng đã ở trạng thái đó. Không mô tả Quầy tự khởi tạo bước đang chuẩn bị. Đồng bộ Hình 3.3 và 3.13.
- [ ] **P0** Hình 3.3 có cạnh từ DaPhucVu tới nút kết thúc ngay, đồng thời cho phép chuyển sang TraLai. Tr. 52 gọi DaPhucVu là trạng thái kết thúc, nhưng TC-R03-03 tr. 174 chứng minh có đường trả sau phục vụ. Giữ DaPhucVu cho tới khi lượt chốt hoặc có quyết định trả/làm lại hợp lệ. Sửa cách đếm “4 trung gian, 4 kết thúc” ở phần dẫn.
- [ ] **P0** Bảng 3.2, tr. 57 viết mỗi hóa đơn thu qua một hoặc nhiều đợt. Hóa đơn mới, đã hủy trước thu hoặc được miễn phí có thể có 0 khoản. Giữ liên kết 1–N, giải thích mức tối thiểu phía hóa đơn bằng 0. Mỗi khoản thu vẫn thuộc đúng một hóa đơn. Xem [giao dịch miễn phí](../src/routes/thu-ngan.js#L280).
- [ ] **P1** Hình 3.6 tr. 55 đã chú thích bảy liên kết nhân viên. Chuyển chú thích ra ngoài hình thành bảng nhỏ để đọc được. Giải thích 0..1 và nơi chế biến chốt lúc gọi so với nơi chế biến hiện tại trong danh mục. Với phân công không gắn khu, cân nhắc biểu diễn PhanCong thành thực thể liên kết có quan hệ tùy chọn tới KhuVuc.
- [ ] **P1** Hình 3.7, tr. 59 ghi 28 mẫu, Bảng 3.3 và thư mục views có 32. Nếu tiếp tục ghi tệp, sửa JS trình duyệt thành goi-mon.js, chi-tiet-ban.js, bep.js, realtime.js. Giữ order.js và bep-quay.js ở routes. Thay so-do.js bằng nhan-ca.js, bổ sung nhan-vien.js. Dịch vụ có lich.js, tong-quan.js và taoCsv trong bao-cao.js. Phân biệt mũi tên phụ thuộc mã với thông báo lúc chạy vì chú thích hình hiện coi mọi nét đứt là phụ thuộc.
- [ ] **P1** Tr. 62–78, giữ BCE ở mức trách nhiệm. Nếu cần giữ hình kỹ thuật, chuyển chúng sang mục thiết kế tương tác, để bảng ánh xạ ở cuối Chương 3. Hình 3.18 dùng mo-ban/index.ejs và ban-giao-ca/index.ejs. Hình 3.20 dùng bep/index.ejs và bep/_hang-doi.ejs. Hình 3.21 bỏ csv.js, tách ba cặp thực thể gộp. Hình 3.19 cần thống nhất phạm vi UC11, UC16, UC17 với tr. 76.
- [ ] **P1** Không gán máy móc truy vấn vào lớp thực thể. layPhanCong được nhập từ middleware/khu-vuc, kiemNguoiNhan và docLaiLuot là truy vấn chuẩn bị sẵn ở ban-giao-ca.js, layThucDon, layMonChuaPhucVu và demMonTinhTien thuộc order.js. Mô tả trách nhiệm nghiệp vụ trên BCE và ánh xạ tới tệp thực hiện ở bảng riêng.
- [ ] **P1** Tr. 74 ghi phòng phuc-vu khi đóng lượt. Sửa thành `phuc-vu:<MaNV>` của người phụ trách cùng ba phòng don-ban, quan-ly, thu-ngan theo [mã phát sự kiện](../src/routes/thu-ngan.js#L318).

### Chương 4 · Thiết kế, tr. 79–116

- [ ] **P1** Mục 4.1–4.2 phân biệt kiến trúc triển khai và tổ chức mã. Giữ thống kê 17 bảng, 106 cột, 27 ràng buộc khóa ngoại và 3 chỉ mục khai báo riêng đã đối chiếu với schema.sql. Tr. 84–85 tách mô hình quan hệ trước tối ưu khỏi các cột lưu giá trị lịch sử hoặc tính sẵn. Nêu phụ thuộc hàm cụ thể trước khi kết luận 3NF.
- [ ] **P1** Tr. 91–93 phân biệt 10 tuyến nghiệp vụ với 11 tệp có cả trang-tam.js ở Chương 5. Bảng 4.6 giữ đúng khác biệt bat-dau. Với bảng Socket.IO thêm tình huống phát và đối tượng nhận, phân biệt nhận tín hiệu với tải lại dữ liệu.
- [ ] **P1** Tr. 94–113, với mỗi màn hình ghi vai trò, UC, điều kiện thao tác và phản hồi khi thất bại. Nên dùng số hình làm mã tra cứu. Đặt cạnh nhau hai ảnh điện thoại cùng tác vụ nếu chữ còn đọc rõ. Phóng to vùng quyết định trên ảnh thu ngân, đặc biệt nút xác nhận 0đ.
- [ ] **P1** Tr. 114–116 thay “loại bỏ” và “100%” bằng phạm vi kiểm soát có thể chứng minh. Chẳng hạn “Các truy vấn nhận giá trị đầu vào dùng tham số liên kết. Máy chủ kiểm tra quyền trước khi cập nhật lượt.” Tách biện pháp thiết kế khỏi kết quả kiểm thử.

### Chương 5 · Cài đặt và kiểm thử, tr. 117–137

- [ ] **P2** Tr. 120 chỉ có câu dẫn Bảng 5.2, bảng bắt đầu tr. 121. Đưa câu dẫn đi cùng bảng, cho phép bảng ngắt trang và lặp tiêu đề. Đổi cây thư mục tr. 119 thành bản rút gọn nếu cần thêm chỗ.
- [ ] **P1** Tr. 122–129 thêm kịch bản demo sau phần cài đặt. Mở bàn → gọi một món Bếp và một bia → Quầy báo xong trước → Phục vụ xác nhận bia → yêu cầu tính tiền bị chặn vì còn món Bếp → phục vụ xong → thu đủ → đóng lượt → dọn bàn. Ghi trạng thái mong đợi sau từng bước và dẫn hình sẵn có.
- [ ] **P0** Tr. 130–137 ghi 62/62 theo lần chạy được báo cáo, kèm ngày, phiên bản mã và môi trường nếu có. TC-SC-01 ở tr. 179 thử 0% bị chặn rồi 15% và 20%. Chưa thấy bằng chứng riêng cho xác nhận miễn phí 100% hoặc R4 khi tất cả dòng đều không tính tiền. Đánh dấu cần bổ sung, chưa cộng vào số ca đạt.
- [ ] **P1** Phân biệt mục tiêu đồng bộ trong 2 giây với chu kỳ dự phòng 5 giây ở Bảng 3.4. Nếu chưa có số liệu nhiều thiết bị, ghi “chưa đo trên mạng thực tế ở tải giờ cao điểm” phù hợp giới hạn tr. 137. Hình kết quả tr. 135 nên cắt vào dòng tổng kết để dễ đọc.

### Chương 6 và tài liệu tham khảo · tr. 138–144

- [ ] **P0** Tr. 138 bỏ “khớp 100% với mã nguồn”. Có thể giữ tổng 47 sơ đồ nếu nêu cách đếm gồm 1 BFD, 18 Activity, 5 Use Case, 5 máy trạng thái, 1 ER khái niệm, 1 kiến trúc, 9 tuần tự, 5 lớp, 1 triển khai và 1 ERD vật lý.
- [ ] **P1** Tr. 139–143 thu gọn phần lặp kiến trúc thành bảng mục tiêu, bằng chứng và giới hạn. Gắn mỗi hướng phát triển với hạn chế cụ thể. Giữ bảng đóng góp chi tiết ở đây.
- [ ] **P2** Tr. 144 tách nguồn [8]–[10] theo từng tài liệu. Mục [9] nêu cả better-sqlite3 nhưng chỉ có đường dẫn SQLite. Bổ sung tài liệu đúng thư viện, phiên bản đã dùng và ngày tra cứu thực. Liên kết nguồn sản phẩm với Bảng 1.4.

### Phụ lục A–D · tr. 145–179

| Phần | Mức | Việc chỉnh |
|---|---|---|
| A, 145–157 | P1 | Dẫn Hình A.4 từ NV05. Đối chiếu NV10 với điều kiện hủy, NV15 với P7, NV17 với bàn đang phục vụ. Giữ tiêu đề, đoạn dẫn và hình cùng trang nếu đủ chỗ. Tr. 145 có thể đặt thêm Hình A.1 nếu giảm khoảng trắng. |
| B, 158–161 | P1 | UC04 ghi đã được phân công nhưng cũng có nhánh chưa phân công. Đổi tiền điều kiện thành đăng nhập với vai trò Phục vụ, kiểm tra phân công trong luồng. Ghi rõ liên hệ UC02–14, UC17–19 và ngoại lệ P7 của UC20. |
| C, 162–171 | P1 | Tr. 170–171 nêu SoTien > 0 áp dụng cho từng khoản thực thu. Miễn phí không tạo dòng ThanhToan. Phân biệt NULL của người duyệt và giá trị 0 của tiền giảm. Đối chiếu tên trạng thái với Hình 3.3. |
| D, 172–179 | P0 | Giữ TC-N7-01…05 và ghi chú P7 ở đầu nhóm tr. 178. Nối TC-R03-03 với đường trả sau phục vụ. Tách các ca đề xuất khỏi danh sách đã đạt. |

## 4. Các đoạn có thể thay trực tiếp

**Điều kiện yêu cầu thanh toán, mục 2.2.2d và UC18**

> Hệ thống chỉ chuyển lượt và các bàn đang gắn với lượt sang Chờ thanh toán khi không còn dòng món ở trạng thái Đã đặt, Đang chuẩn bị, Sẵn sàng hoặc Chờ hủy và có ít nhất một dòng Đã phục vụ. Nếu còn món dở, hệ thống liệt kê các món cần xử lý. Nếu không còn dòng tính tiền, hệ thống từ chối yêu cầu theo E4a.

**Thanh toán, mục 2.2.2e và UC19**

> Thu ngân có thể in phiếu tạm tính để khách đối chiếu. Với hóa đơn có số tiền phải thu lớn hơn 0, thu ngân ghi nhận từng khoản đến khi thu đủ. Với hóa đơn được Quản lý duyệt giảm 100% và có tổng tiền bằng 0, thu ngân chọn Xác nhận miễn phí. Hệ thống đánh dấu hóa đơn và lượt là Đã thanh toán mà không tạo khoản thu. Thu ngân hoặc Quản lý thực hiện UC20 để chuyển các bàn sang Chờ dọn.

**Chú thích dưới Bảng 2.4 và tại Phụ lục D**

> P7 là quy ước xử lý khách bỏ về khi chưa phát sinh khoản thu. Nhóm kiểm thử TC-N7-01 đến TC-N7-05 giữ mã đã sử dụng trong kịch bản kiểm thử và cùng kiểm chứng P7.

**Kết luận, mục 6.1**

> Nhóm đã mô hình hóa 17 nghiệp vụ và đặc tả 24 ca sử dụng cho 6 vai trò. Bộ kiểm thử được trình bày ở Chương 5 ghi nhận 62/62 ca đạt trong môi trường đã mô tả. Khả năng đáp ứng khi nhiều thiết bị cùng thao tác trong giờ cao điểm cần được đo thêm.

## 5. Ma trận truy vết đề xuất cho Phụ lục E

Các hàng dưới đây minh họa cách điền từ hồ sơ hiện tại. Khi đưa vào báo cáo, mở rộng đủ R1–R11 và các ngoại lệ quan trọng. Dùng tham chiếu tự động cho số hình, bảng.

| Luật | UC | Màn hình hoặc thao tác | Bằng chứng | Giới hạn |
|---|---|---|---|---|
| R3 | UC15, UC17 | Chi tiết bàn, Quản lý trả món | TC-R03-03, tr. 174 | Món đã phục vụ vẫn có thể bị trả |
| R4 | UC18 | Chi tiết bàn, gửi yêu cầu | TC-R04-01…03, tr. 174 | Cần ca riêng cho lượt không có dòng tính tiền |
| R10 | UC17, UC19 | Đóng sự cố, hóa đơn thu ngân | TC-SC-01…02, tr. 179 | Cần chứng minh riêng mức 100% và số khoản thu bằng 0 |
| R11 | UC10, UC11, UC18 | Gọi thêm khi chờ thanh toán | TC-R11-01…03, tr. 177 | Phân biệt xem thực đơn với gửi phiếu |
| P7 | UC20 | Quản lý đóng lượt bỏ về | TC-N7-01…05, tr. 178 | Chặn nếu đã thu một phần |

## 6. Kiểm tra bản in sau khi sửa

- [ ] Giữ nguyên các nội dung đã hiển thị đúng ở tr. 12, 40, 45, 66 và nhãn 4.6 tr. 13. Một số khoảng số như 1--100% ở tr. 53, 76, 179 còn hiển thị hai gạch trong phông mã. Chuyển khoảng số trong lời văn sang 1–100%.
- [ ] Ưu tiên một trang ngang cho Hình 3.6 và 3.7, tách ghi chú dài ra dưới hình. Kiểm tra đường nối đi qua thuộc tính SĐT ở Hình 3.6. Với Hình 3.19–3.20, mỗi hình một trang nếu chữ còn nhỏ.
- [ ] Sửa tệp Draw.io gốc rồi xuất đúng ảnh mà LaTeX sử dụng. So lại tên ảnh ở report/figures và docs/05-bao-cao/hinh-anh/so-do để tránh lấy nhầm bản cũ.
- [ ] Khi thêm Phụ lục E, cập nhật số phụ lục trong lời mở đầu. Biên dịch lại, kiểm tra trang 120 cũ, mục lục, danh mục hình và bảng, nhãn tham chiếu, chữ sát lề và độ rõ khi in A4.
