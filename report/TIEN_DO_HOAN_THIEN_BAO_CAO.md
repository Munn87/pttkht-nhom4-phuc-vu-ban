# Theo dõi hoàn thiện báo cáo MI3120 · Nhóm 4 · 2026.1

Cập nhật 17/12/2026 · Giai đoạn 1 (P0) · Mốc Git `main` tại `cdf2d9f`. Khi bắt đầu, Git chỉ báo tệp chưa theo dõi [RA_SOAT_VA_UU_TIEN_CHINH_SUA.md](RA_SOAT_VA_UU_TIEN_CHINH_SUA.md). Giữ nguyên tệp đó làm checklist gốc. Xem nhật ký G1 tại mục 8 để tra các thay đổi và lần chạy thử mới nhất. Không sửa logic phần mềm.

## 1. Nhận định trước khi chấm tại mốc G0

Báo cáo có điểm mạnh ở việc theo sát một lượt phục vụ qua nhiều bộ phận, có mô hình trạng thái, thiết kế dữ liệu và ca kiểm thử tra được theo mã. **Chưa nên chốt bản nộp.** Khi hỏi “không có tiền phải thu thì đóng bàn thế nào?”, người đọc có thể đi đến ba đáp án khác nhau. Phải tách lượt không còn món tính tiền, hóa đơn được miễn toàn bộ và khách bỏ về. Sai khác này ảnh hưởng cả số hóa đơn trong báo cáo doanh thu. Ưu tiên giải thích được từng kết quả bằng trạng thái, quyền và bản ghi lưu lại trước khi chỉnh bố cục.

| Mốc | Trạng thái | Điều kiện chuyển bước |
|---|---|---|
| G0 · Kiểm kê, đối chiếu và lập kế hoạch | Đã hoàn thành | Đã lập danh sách bên dưới, phân biệt phát hiện tĩnh với kết quả chạy |
| G1 · P0 | Đã hoàn thành phần báo cáo | T01–T10 đã cập nhật. Xem mục 8 về bằng chứng và giới hạn. |
| G2 · P1 | Chưa làm | Khép các liên kết từ nghiệp vụ đến bằng chứng, giải thích mọi ô thiếu |
| G3 · P2 | Chưa làm | Soát bản in cuối và đối chiếu lại toàn bộ tham chiếu |

Quy ước trạng thái cho từng mã công việc là **Chưa làm** nếu chưa ghi khác. Khi bắt tay sửa, đổi thành **Đang làm**. Dùng **Cần xác nhận** cho dữ kiện hoặc quyết định chưa có căn cứ. Chỉ ghi **Đã hoàn thành** sau khi đối chiếu nguồn, PDF và các vị trí liên quan. Trạng thái G0 không xác nhận đã sửa lỗi.

### Phạm vi và cách kiểm chứng

- [Bản nhóm](main.pdf) có 196 trang. Trang 1–179 dưới đây là số in, cộng 17 khi mở PDF. Bìa là trang PDF 1, i–xvi là PDF 2–17. [Mẫu nhóm 36](<C:/Users/HANG/Downloads/main (7).pdf>) có 200 trang, dẫn theo trang PDF. Đã quét văn bản hai bản, đối chiếu mục lục, nội dung trọng điểm và phóng to các vị trí tranh luận. Chưa kiểm tra trực quan từng trang hay từng đường nối ở kích thước in.
- Đối chiếu [phản biện 14 mục](<C:/Users/HANG/Downloads/b_o_c_o_th_m_nh_l_1_tr_c_1_tr_c_2.md>) với checklist gốc, nguồn TeX, nhãn và cạnh Draw.io, [bài giảng](../docs/tai-lieu-mon-hoc/), hồ sơ `docs/00-ke-hoach` đến `05-bao-cao`, mã trong `src/`, `database/schema.sql`, `tests/`, `package.json`. Rà theo chủ đề và kiểm tra tĩnh, chưa duyệt thủ công từng dòng của mọi tệp. Bản nháp BFD và thư mục báo cáo cũ 10 chương chỉ dùng tra lịch sử.
- Đã nạp lược đồ vào SQLite trong bộ nhớ và so tập mã TC. Chưa chạy ứng dụng, chưa chạy lại kiểm thử, chưa đo mạng hay biên dịch XeLaTeX. Số liệu chạy cũ giữ nguyên nguồn gốc. Không lấy ngày rà soát làm ngày thử nghiệm hoặc khảo sát.
- Đường dẫn rút gọn trong bảng dưới đây dùng C0–C6 cho `report/chapters/00_bia_mo_dau.tex`, `01_khao_sat.tex`, `02_dac_ta_yeu_cau.tex`, `03_phan_tich.tex`, `04_thiet_ke.tex`, `05_cai_dat_kiem_thu.tex`, `06_ket_luan.tex`. A và B cùng nằm trong `pl_a_hoat_dong_uc.tex`, C trong `pl_b_tu_dien_dl.tex`, D trong `pl_c_kiem_thu.tex`. Tên NV, UC, ST, SD, CD và BFD chỉ tệp `.drawio` ở [02-dac-ta](../docs/02-dac-ta/), hai ERD và KIEN_TRUC ở [03-thiet-ke](../docs/03-thiet-ke/). Tên JS là căn cứ đọc, không thuộc danh sách sửa.

## 2. So sánh theo chương và tiêu chí học phần

| Nhóm 4 | Mẫu và điều có thể học | Quyết định cho nhóm 4 |
|---|---|---|
| Bìa, i–xvi | 1–10 tách lời mở đầu, danh mục và phân công | Tách lời cảm ơn, rút thông tin nhiệm vụ trùng trên bìa, giữ chi tiết ở Bảng 6.2 |
| C1, 1–10 | 11–35 nối từng bước hiện trạng với chứng từ, 35–36 nối nhược điểm với mục tiêu | Thêm cặp phiếu cùng bàn, phân biệt minh họa với chứng cứ và liên kết V → T → yêu cầu |
| C2, 11–48 | 36–48 có bảng luật, thuật ngữ. 49–95 trình bày tác nhân, UC và hoạt động | Giữ BFD, 8 đặc tả dài và 16 ngắn. Tách tương tác người dùng khỏi thuật toán, thống nhất nhánh ngoại lệ |
| C3, 49–78 | 96–105 tách trạng thái và lớp phân tích. 108–132 trình bày tuần tự, lớp chi tiết | Giữ tuần tự nghiệp vụ trong phân tích nếu diễn đạt bằng trách nhiệm. Chuyển chi tiết kỹ thuật sang C4 với bảng đối chiếu |
| C4, 79–116 | 106–108 kiến trúc, 133–156 dữ liệu, 157–174 giao diện | Giải thích vì sao chọn cơ chế, chỉ ra nơi kiểm soát ràng buộc và phản hồi người dùng |
| C5, 117–137 | 175–184 demo một ca, 185–195 nêu lệnh, ngày và kết quả | Dùng kịch bản thật của nhóm từ mở đến dọn bàn, tách kết quả cũ, kiểm thử đề xuất và phép đo chưa làm |
| C6, 138–144 | 196 kết luận ngắn, 200 nguồn | Giữ đánh giá, phân công, hạn chế riêng. Mỗi kết luận có bằng chứng và phạm vi |
| A–D, 145–179 | 197–199 ma trận và quy ước Activity | Giữ A–D, đề xuất E cho truy vết hai chiều. Đưa ký hiệu ngắn trước Hình 2.2 |

Không lấy quy mô, ca kiểm thử, quy tắc hay chức năng đặt bàn, check-in của mẫu làm tiêu chí chấm. Chưa có thang điểm chính thức trong căn cứ dùng ở đây.

**Căn cứ phương pháp** theo trang PDF từng bài, dùng để kiểm nghiệm đề xuất chứ không áp đặt bố cục của mẫu.

- Lesson 1a tr.21, 1b tr.11–14, 1c tr.9–11 và 26 phân biệt mức logic với vật lý, cách phát triển lặp và kiểm định. Lesson 2 tr.6–11 hướng dẫn khảo sát và biên tập thông tin. Phải truy được nguồn của một yêu cầu.
- A1 tr.11 và Lesson 7 tr.11–18 đặt trọng tâm vào mục tiêu tác nhân, kết quả, kịch bản và từ vựng. A2 tr.11–12 phân biệt quyết định/hợp luồng và phân nhánh/đồng bộ song song.
- Lesson 4 tr.5–7, 10–13 phân biệt ER mở rộng, kinh điển và hạn chế. Lesson 6b tr.6–12 dùng phụ thuộc hàm, dạng chuẩn và ràng buộc tĩnh/động. Không quy kết sai chỉ vì một liên kết có khoảng bản số.
- Lesson 5 tr.14, 61, Lesson 8 tr.4–6, 19–21 đặt trọng tâm vào tầng, gói, phụ thuộc, trừu tượng và hiện thực hóa UC. Lesson 9 tr.21–22, 28, 36 yêu cầu phân bổ hành vi và hợp nhất các lớp phân tích. Lesson 6a tr.3–11 dùng cho bước chuyển sang thiết kế và biểu mẫu.

## 3. Phản biện hai bản nhận xét

| Mục phản biện | Kết luận tại bản hiện tại và cách xử lý |
|---|---|
| 1, 8 | Xác nhận N7 trên bốn hình và R4 thiếu một vế. Hình 3.5 tr.54 đã có hình thoi sau nút đầu. Giữ Choice, kiểm tra điều kiện loại trừ nhau. Hiệu ứng sau dấu / chỉ ghi khi có. Giữ mã kiểm thử TC-N7. |
| 2, 14 | Xác nhận lệch tên tệp ở Hình 3.7, 3.18, 3.20, 3.21. Bổ sung kiểm tra thông điệp render ở SD UC05, UC07 cũng dùng tên rút gọn. Phóng to Hình 2.1 tr.13 và kiểm tra BFD gốc cho thấy “4.6 Xác nhận dọn bàn” đúng. |
| 3, 12 | Quan hệ Quản lý → Thu ngân ở Hình 2.11 lệch quy ước tổng quát. Ngay cả kế thừa Phục vụ cũng cần kiểm tra khả năng thay thế ở UC04. Không suy ra kế thừa từ một vài quyền trùng. Tách người khởi tạo, người phối hợp và người nhận tin. |
| 4 | Chọn phạm vi UC13 từ xem hàng đợi đến hoàn tất một dòng theo Bảng 2.10 tr.42–43. Ưu tiên ghi thông báo ở bước hoàn tất và hậu điều kiện. Nếu tách hành vi dùng chung bắt buộc trên đường thành công thì có thể giữ include tại bước này. Không tự đổi sang extend chỉ vì thao tác bắt đầu chưa phát tin. |
| 5, 10 | Có trộn mức mô hình. Một đoạn giải thích RUP không giải quyết được việc dùng SQL làm trách nhiệm phân tích. Đối chiếu thông điệp với trách nhiệm bên nhận, ánh xạ truy vấn vào đúng mô-đun, không thêm phương thức giả cho Entity. |
| 6, 7 | NV05 thiếu hết món. Join chờ cả hai nhánh có thể chặn phiếu chỉ có bia. Merge đi vào kết thúc toàn hoạt động có thể dừng luồng còn chạy. NV00 cần tách hoạt động phát sinh. **Bác đề nghị in tạm trước thu như chức năng hiện có** trong cả hai bản nhận xét, xem T02. |
| 9 | Hình 3.6 tr.55 đã có ghi chú bảy liên kết nhân viên. Lesson 4 tr.7 dùng 1 và 0..* trong ví dụ. Cần giải thích tối thiểu/tối đa và đưa liên kết vào bảng tra. Nơi chế biến tại lúc gọi là dữ kiện lịch sử R9. |
| 11 | Bốn mã D có nguồn. Giữ số và giải thích tại nơi sử dụng, không đánh lại toàn bộ. |
| 13 | Đã xem vùng bảng trên PDF tr.12, 40, 45, 66. “hủy/trả”, “1–99”, “UC10/UC11” và “quan-ly.js” đều đọc đúng. Đóng nhận xét này, không áp bản vá cũ. |

## 4. G1 · P0 theo luồng nghiệp vụ

Đã cập nhật báo cáo cho cả T01–T10. Bảng giữ vị trí và nhận xét ban đầu để đối chiếu. T01 còn quyết định nghiệp vụ, T08 còn nguồn thực địa nếu muốn xác nhận. Hai điểm này đã được trình bày dưới dạng giới hạn và giả định.

Mỗi dòng là một phần việc xuyên chương. Kiểm tra đồng thời mô tả, hình, điều kiện trước/sau, dữ liệu và ca đối chứng. Các ca mới dưới đây là đề xuất.

| Mã và vị trí | Phát hiện, căn cứ | Xử lý và tiêu chí nghiệm thu | Tệp sửa |
|---|---|---|---|
| T01 · NV13 tr.19–20, R4 tr.27, Bảng 2.12 tr.45–46, H.3.1–2, 3.16 tr.51–52, 74 | R4 viết đủ nhưng điều kiện trước UC18 làm E4a bất khả thi. `order.js:378–405` kiểm tra món dở, số dòng tính tiền và trạng thái bàn | Giữ lượt đang phục vụ và quyền thao tác ở đầu. Kiểm tra không còn DaDat, DangChuanBi, SanSang, ChoHuy và có ít nhất một DaPhucVu trước khi đổi tất cả bàn đang gắn. Thử có món dở, toàn hủy/trả/hết, bàn ghép hợp lệ. ChoHuy bị trừ khỏi tạm tính nhưng vẫn chặn R4 | C2, C3, D, NV13_YeuCauThanhToan, ST_TrangThai, SD_TuanTu UC18 |
| T02 · NV14 tr.20–21, H.2.11 tr.33, Bảng 2.5, 2.13 tr.35, 46–48, H.3.17 tr.75, mẫu in C4 | `src/views/thu-ngan/_hoa-don.ejs:90–104,158` chỉ đặt nút In trong nhánh xong. `src/public/js/thu-ngan.js:142–148` gọi window.print. UC19 bước 4 lại yêu cầu in trước thu | Trước thu đối chiếu tổng trên màn hình. Sau thu đủ hoặc xác nhận miễn phí mới tùy chọn in, khi còn mở chi tiết, rồi UC20. Không hứa in lại lịch sử. Giữ vị trí in sau thu của NV14, bổ sung đường 0đ. Phân biệt nhu cầu phiếu giấy trong khảo sát với chức năng sản phẩm | C2–C5, NV14_ThanhToan, UC_ThuNgan_DonBan, SD_TuanTu UC19 |
| T03 · R10 tr.28, UC17–19, H.3.4 tr.53, Bảng 3.2 tr.57, C.16–17 tr.170–171 | `quan-ly.js:403–415`, `thu-ngan.js:96–110,196–223,280–295`. Có thể tái dùng hóa đơn, mức duyệt bù sự cố cao nhất áp dụng trước khoản đầu. Giao dịch miễn phí kiểm tra tổng bằng 0 và trạng thái, không tự duyệt lại | Tách tự chọn mức cố định với áp mức Quản lý duyệt. Tổng dương mới ghi một/nhiều khoản, khóa giảm sau khoản đầu. Tổng 0 cần xác nhận riêng, không suy từ 0 ≥ 0. Hóa đơn và lượt đã thanh toán, bàn chờ UC20. Mỗi hóa đơn có 0..* khoản, mỗi khoản thuộc đúng 1 hóa đơn, SoTien > 0. Thử 100% trước/sau lập hóa đơn và sau thu một phần | C2–C5, B–D, ST_TrangThai, ERD_KhaiNiem, ERD, UC_ThuNgan_DonBan, NV14, SD UC17/19 |
| T04 · R11, H.2.9, Bảng 2.12, tr.32–33, 45–46, 50–53, 159, 177 | `order.js:143–146,179–203`. UC18 có thể đã kết thúc khi khách gọi thêm. Lượt chờ chưa chắc có hóa đơn | Đặt nhánh mở lại tại gửi phiếu UC10/11, dẫn từ hậu điều kiện UC18. Xem menu, bỏ giỏ hay gửi món hết giữ nguyên. Phiếu hợp lệ chưa có khoản thu mới hủy hóa đơn tạm nếu có, mở lại lượt và các bàn, lưu phiếu cùng giao dịch. Đã thu dở thì từ chối. Thử thêm tình huống chưa lập hóa đơn | C2, C3, B, D, UC_PhucVu, NV09/13, ST, SD UC10/18/19 |
| T05 · P7 tr.29, H.3.1–3.5 tr.51–54, A.10 tr.154, B.1 tr.160, D tr.178 | `quan-ly.js:470–519` phân biệt BoVe với DaDong. Bỏ về có thể xảy ra khi chưa hề lập hóa đơn | Chỉ Quản lý, có lý do, lượt đang phục vụ hoặc chờ thanh toán và chưa thu. Hủy món dở và hóa đơn tạm nếu có, ghi lịch sử, tính thất thoát theo số lượng × giá bán của dòng đã phục vụ trước giảm, ghi phiếu Khac đã xử lý, bàn chờ dọn. Ghi (P7) ngoài điều kiện. TC-N7-01…05 giữ mã. Kiểm tra đường từ chối khi đã thu | C2–C3, A, B, D, NV15_KetThucBan, ST bốn tab trừ HoaDon, UC_QuanLy, UC_ThuNgan_DonBan |
| T06 · NV00/05/06, H.2.2, 2.4 tr.15, 17, A.4 tr.148, UC12–14, H.3.3, 3.13, Bảng 4.6 | `bep-quay.js:95–99,136–163`, `nghiep-vu/het-mon.js`. Quầy không có bat-dau. Xử lý được dữ liệu DangChuanBi có sẵn không có nghĩa Quầy tạo được trạng thái đó | NV00 tách gọi thêm, chăm sóc, đổi/hủy, sự cố và bàn giao cuối ca. NV05 xử lý theo dòng, rẽ theo nơi chế biến, báo hết trước khi làm sang NV06, R8 chỉ đổi DaDat. Bếp qua DangChuanBi, Quầy đi thẳng SanSang. Mỗi dòng xong báo riêng. Thử phiếu chỉ bia, chỉ đồ ăn, hỗn hợp và hết một món | C2–C3, A, B, NV00_TongThe, NV05_GuiBepQuay, NV06_HetMon, ST, SD UC13, UC_BepQuay |
| T07 · R2/3, tr.27, 41–44, 52–53, 72–73, 151–152, 174 | DaPhucVu còn đường trả. `order.js:278–309`, `quan-ly.js:377–402` còn giới hạn lượt. Đề nghị cũ “tới khi chốt” quá rộng | Chỉ trả/làm lại qua Quản lý xử lý sự cố khi lượt DangPhucVu và món SanSang hoặc DaPhucVu. Không hủy trực tiếp. Khi đã chờ thanh toán kiểm tra nhánh bù sự cố. Làm lại tạo phiếu mới giữ giá, số lượng, nơi chế biến, dòng cũ TraLai. Bỏ cạnh kết thúc tức thì, sửa đếm trạng thái. Nối TC-R03-03 | C2, C3, A–D, NV10/11, ST tab Món, SD UC12/15/17 |
| T08 · Bảng 1.1–1.4 tr.2–7, dẫn luật tr.27, kết luận tr.138–141 | **Cần xác nhận** nguồn 30 bàn, ba khu, hai ca và câu “khảo sát thực địa”. D12 dòng 418 của KE_HOACH_BTL và KHAO_SAT_HE_THONG mục 7 mới là dự kiến | Chỉ ghi thực địa nếu có thời điểm, phương pháp, đối tượng, biên bản hoặc phiếu phù hợp. Nếu chưa cung cấp được, trình bày là thông số mô phỏng, phân biệt tài liệu tham khảo, dữ liệu mẫu và quan sát. Không suy ra nhóm chưa đi khảo sát | C0–C2, C6 |
| T09 · Bảng 2.3 tr.26, Bảng 5.5–5.8, H.5.1 tr.130–137, Bảng 6.1, D | 62 mã khác nhau khớp giữa script, hai tài liệu kiểm thử và PDF Phụ lục D, tính riêng HUY-02a/02b. Mã khớp chưa chứng minh từng kết quả. TC-SC-01 thử 0% bị từ chối, 15% và 20%, khác hóa đơn 0đ | Ghi kết quả theo đợt Bảng 5.7, ngày, môi trường, phiên bản nếu có, dẫn ảnh gốc. Tách các ca thiếu ở mục 6. Sửa kết luận “khớp 100%”, “bao phủ toàn diện”, phân biệt mục tiêu 2 giây, dự phòng 5 giây và số đo nhiều máy | C0, C2–C3, C5–C6, D, đối chiếu figures/TEST_01_KetQua62TC.png |
| T10 · R6/R7, UC05/08 tr.36–38, 66–67, 157–159, hạn chế tr.141 | `ban-giao-ca.js:70–76` kiểm lịch người nhận ca này/kế, `middleware/khu-vuc.js` kiểm mọi bàn đang gắn theo khu hiện tại. `order.js:590–611` cho Quản lý chuyển liên khu. Có tên phụ trách chưa đảm bảo thao tác được | Tách quyền nhận thông báo D5 khỏi quyền thao tác R6. Sửa tr.141 chỉ giới hạn Phục vụ. Kiểm tình huống bàn giao khác khu, nhận ca kế tiếp và ghép bàn khác khu. Nêu nguy cơ bị từ chối, chưa kết luận tái hiện lỗi. Không thêm quy tắc tự đổi phân công | C2–C3, C5–C6, A, B, NV17, SD UC05 |

**Cần xác nhận cùng T01** nếu khách kết thúc bình thường khi chưa gọi gì hoặc toàn bộ dòng đã hủy/trả/hết, quy trình nào giải phóng bàn? Hiện xác định được E4a từ chối, có thể tiếp tục gọi khi còn nhu cầu. Chưa có cơ sở cho phép đóng thường không thu. Không gán P7 hoặc miễn phí để lấp khoảng trống. Nếu chưa có quyết định, ghi giới hạn ở C6.

## 5. G2 và G3 · Công việc theo chương

### Phần đầu và Chương 1

| Mã | Vị trí, tệp | Căn cứ và phương án nghiệm thu |
|---|---|---|
| P1-01 | C0 iii–v, C2 Bảng 2.4 tr.28–29 | Theo [KE_HOACH_BTL](../docs/00-ke-hoach/KE_HOACH_BTL.md#L409), D3 bỏ ghi chú lượt và số thứ tự đợt gọi lưu riêng, D4 theo dõi trạng thái từng dòng, D5 báo người phụ trách, D12 dự kiến khảo sát. Dẫn tới C4, UC15 và C1. Lập bảng từ vựng lượt, phiếu, dòng, tạm tính, hóa đơn, khoản thu. Phân biệt mã nghiệp vụ và viết tắt, kiểm tra BFD/BPC |
| P1-02 | C1 Bảng 1.2–1.4 tr.2–7, mục 1.3 tr.8–10, C6 (thebibliography) | Nối từng bất cập V, tình huống T với mục tiêu và luật, ví dụ T18 → R11. Tách thủ công hiện tại và quy trình đề xuất. Ghi nguồn, ngày kiểm tra thật từng sản phẩm. “Chưa tìm thấy tài liệu” không chứng minh thiếu chức năng. Chốt sáu vai trò và loại trừ |
| P2-01 | C0, C1, C6, main.tex, preamble.tex | Giữ nhận diện bìa, giảm lặp nhiệm vụ, đối chiếu tên, MSSV với Bảng 6.2. Lời mở đầu nêu vấn đề, phạm vi, đầu ra và cấu trúc. Lời cảm ơn riêng. Thêm hai phiếu minh họa cùng bàn sau Bảng 1.2, ghi nguồn hoặc do nhóm dựng, chỉ ra trường dễ thất lạc |

### Chương 2 và A–B

| Mã | Vị trí, tệp | Việc kiểm tra và kết quả cần có |
|---|---|---|
| P1-03 | C2 Bảng 2.1–2.5 tr.11–36, BFD.drawio | Kiểm tra hai chiều 9 nhánh, 36 lá với 24 UC. Theo dõi cả 17 NV và NV00 tổng quan. Không ép chức năng quản trị vào NV giả. Dẫn UC08 đến P5–6, T24. Giải thích các chức năng con không có mã UC riêng và UC23 ngoài phạm vi |
| P1-04 | C2 tr.14–22, A tr.145–157, NV00–17 | Ngoài T01–07, kiểm NV01 lịch và khu, 02 đủ ghế, 03 thực đơn, 04 gửi phiếu, 07 đúng dòng sẵn sàng, 08 chăm sóc miễn tính tiền, 09 R11, 12 ưu tiên, 16 dọn từng bàn, 17 bàn giao. Với từng hình kiểm làn chịu trách nhiệm, điều kiện phủ đủ, lối thoát, kết thúc luồng/hoạt động và tham chiếu NV tiếp theo |
| P1-05 | A.9 tr.153, UC06, C2, NV12_NhieuBan | Mô tả A đang gộp phần cuối. `nhan-ca.js:92–121` có 5 mức. Dẫn đúng thứ tự món sẵn sàng → yêu cầu/sự cố chưa xong → món chờ trên 15 phút → bình thường → chỉ chờ thanh toán. Đối chiếu cách xếp khi cùng mức |
| P1-06 | C2 mục 2.4, H.2.8–12, Bảng 2.5–13, Bảng B.1, cả 5 UC_*.drawio | Lập bảng vai trò trực tiếp, phối hợp, nhận kết quả. Ưu tiên liên kết trực tiếp Quản lý với UC19/20/24. Chỉ dùng cha chung cho nghiệp vụ thực sự dùng chung. Với UC04 đưa kiểm lịch vào luồng để nhánh thiếu phân công khả thi. Chỉ rõ điểm mở rộng, điều kiện và hướng mũi tên. Gom đồ uống mở rộng Xem hàng đợi. Tách thanh toán số dương khỏi miễn phí và mở lại khỏi UC18 đã kết thúc |
| P2-02 | C2 tr.26–29, 36–48, A–B, preamble.tex | Chuyển luật dài sang bảng lặp tiêu đề, có điều kiện và kết quả. Dùng mẫu UC thống nhất, mỗi nhánh A/E quay về bước xác định hoặc kết thúc rõ. Tránh đưa mã HTTP vào mô tả hộp đen. Ghép tiêu đề với hình A.1 nếu còn đọc được |

**Danh sách kiểm đủ 24 UC** cho P1-06. Từng ô chỉ đánh dấu sau khi đã kiểm tác nhân, tiền điều kiện, luồng thành công, nhánh thay thế/lỗi, hậu điều kiện và dòng truy vết.

- [ ] UC01 đăng nhập sáu vai trò, UC02 quản lý món và bật/tắt, UC03 phân công có hoặc không có khu, UC04 nhận ca khi chưa có lịch.
- [ ] UC05 chuyển trách nhiệm và xung đột danh sách, UC06 sơ đồ/ưu tiên, UC07 ghép bàn và tổng ghế, UC08 chuyển một bàn trong lượt ghép, UC09 dọn từng bàn.
- [ ] UC10 gọi món và kiểm lại trước gửi, UC11 gọi thêm, UC12 hủy ngay/chờ duyệt/từ chối, UC13 xử lý tới sẵn sàng, UC14 báo hết tại đúng bộ phận.
- [ ] UC15 xác nhận mang món, UC16 chăm sóc, UC17 trả/làm lại/bù sự cố, UC18 rà soát và gửi yêu cầu, UC19 lập hoặc dùng lại hóa đơn, UC20 đóng thường và P7.
- [ ] UC21 báo cáo và xuất CSV (sửa nhãn “file Excel” ở UC_QuanLy), UC22 nhân viên/tài khoản, UC24 tổng kết ca, UC25 tổng quan quán. UC23 quản lý danh mục giữ ngoài phạm vi.

### Chương 3

| Mã | Vị trí, tệp | Căn cứ và phương án nghiệm thu |
|---|---|---|
| P1-07 | C3 Bảng 3.1, H.3.1–5 tr.49–54, ST_TrangThai | Từ T01–07 lập bảng trạng thái nguồn, sự kiện, điều kiện, hiệu ứng, đích, tác nhân. Kiểm riêng bàn đã thu nhưng chưa đóng, lượt mở lại, món chờ hủy bị từ chối không đặt lại giờ nấu, hóa đơn thu dở, phiếu chăm sóc/sự cố và Khac do P7. Mỗi cạnh phải có đường vào và căn cứ |
| P1-08 | C3 H.3.6, Bảng 3.2 tr.54–57, ERD_KhaiNiem, C4, C | Ghi vai trò nhân viên lập phiếu, ghi lịch sử, tạo/xử lý yêu cầu, lập/duyệt hóa đơn và thu tiền thành bảy dòng. Giải thích ChiTietOrder yếu, khóa bộ phận STT. PhanCong có khóa nhân viên–ca–ngày, khu tùy chọn. Phân biệt lượt mới chưa có phiếu, nhiều hóa đơn lịch sử và tối đa một chưa hủy. Kiểm nét qua SĐT |
| P1-09 | C3 H.3.7, Bảng 3.3–4 tr.58–62, KIEN_TRUC, C4 | Một hình gói logic và hướng phụ thuộc, một ánh xạ triển khai. Phân biệt gọi mã với thông báo lúc chạy. 32 EJS, bỏ số 28. JS trình duyệt dùng goi-mon, chi-tiet-ban, bep, realtime, thu-ngan. Routes có order, bep-quay, nhan-ca, nhan-vien. Dịch vụ có lich, tong-quan, taoCsv trong bao-cao.js. Không giữ so-do.js, csv.js |
| P1-10 | C3 H.3.8–21, Bảng 3.6 tr.62–78, SD_TuanTu, CD_Lop, C4 | Giữ 9 SD cho UC05/07/10/12/13/15/17/18/19, ghi rõ phần UC20 nối sau UC19. Đối chiếu từng lifeline với lớp nhận, trình tự, alt/opt/loop và hậu điều kiện. Tách lớp thực thể CSDL H.3.8 khỏi 4 hình BCE. H.3.19 đồng bộ phạm vi UC11/16/17. H.3.21 tách ba cặp thực thể gộp. Đưa HTTP, SQL, tệp sang bảng thiết kế có tham chiếu ngược |
| P1-11 | C3 tr.66–78, SD UC05/07, CD BCE_Ban, BCE_BepThuNgan, BCE_QuanLy | Ánh xạ mo-ban/index.ejs, ban-giao-ca/index.ejs, bep/index.ejs, bep/_hang-doi.ejs. layPhanCong thuộc middleware/khu-vuc, kiemNguoiNhan và docLaiLuot ở ban-giao-ca, layThucDon, layMonChuaPhucVu và demMonTinhTien ở order. Dùng tên nghiệp vụ trong mô hình logic |
| P2-03 | C3 tr.53–59, 76–78, C4 và A | Thử trang ngang cho ER và kiến trúc, đưa ghi chú dài ra ngoài, tách H.3.19–20 nếu cần. Trước mỗi hình nêu câu hỏi hoặc phạm vi, sau hình giải thích quyết định hoặc ngoại lệ quan trọng. Kiểm đường nối, đầu mũi tên và cỡ chữ ở A4 |

### Chương 4 và Phụ lục C

| Mã | Vị trí, tệp | Căn cứ và phương án nghiệm thu |
|---|---|---|
| P1-12 | C4 mục 4.1–4.2 tr.79–88, ERD, KIEN_TRUC tab triển khai, C tr.162–171 | Phân biệt tầng logic với nút triển khai. Giữ 17 bảng, 106 cột, 27 ràng buộc FK, 3 chỉ mục khai báo riêng. SQLite trả 29 dòng ánh xạ FK do hai khóa ghép cùng tham chiếu (MaOrder, STT). Đếm theo bảng và mã FK. Kiểm đủ PK, UNIQUE, CHECK, NULL, mặc định và nguồn ER. Phân biệt chỉ mục duy nhất bàn mở với D8 do ứng dụng kiểm |
| P1-13 | C4 mục 4.2.2 tr.84–85, tr.114–116, C.13–17 | Liệt kê khóa ứng viên và phụ thuộc hàm trước kết luận 3NF. Ví dụ (MaOrder, STT) xác định đơn giá bán lúc gọi, MaMon không xác định giá bán lịch sử. Tách TongTien tính sẵn khỏi dữ kiện lịch sử. Kiểm PhuThu có trong schema với công thức áp dụng thực tế. CHECK cặp mã món cùng rỗng không đảm bảo món thuộc đúng lượt, đối chiếu order.js. Phân biệt trả kết quả lỗi với ném ngoại lệ gây rollback, tránh cam kết mọi lỗi tự hoàn tác |
| P1-14 | C3 tr.56, C4, C.11 tr.166, B UC08, C6 | `order.js:584–587` dùng ON CONFLICT cập nhật TuLuc và xóa DenLuc khi quay lại bàn cũ. Với A → B → A sau dọn, còn danh sách bàn đã dùng nhưng không đủ từng khoảng thời gian. Sửa diễn giải bảo toàn lịch sử, không tự đổi khóa chính |
| P1-15 | C3 tr.74, C4 Bảng 4.5–7 tr.90–93, C5 Bảng 5.2 | So từng động từ, tiền tố app.js, đường dẫn con, vai trò, phản hồi và mã lỗi. Phân biệt 10 tệp nghiệp vụ và trang-tam.js. Với order:new, item:status, item:unavailable, issue:new, bill:requested, table:status ghi nơi phát, phòng, dữ liệu và thao tác tải lại. Đóng thường gửi don-ban, quan-ly, thu-ngan, `phuc-vu:<MaNV>` theo thu-ngan.js:318. Không sao chép danh sách phòng này cho xác nhận miễn phí |
| P1-16 | C2 UC21/24, B tr.160–161, C4 H.4.20–22 tr.111–112, C5–6 | `thu-ngan.js:149–178` tự xác định ca hôm nay, có nới giờ demo. Sửa “chọn ngày và ca” trong UC24. Đếm mã hóa đơn khác nhau theo khoản thu trong ca, Thu ngân chỉ thấy khoản mình thu. `nghiep-vu/bao-cao.js:57–81` xếp hóa đơn đã thanh toán theo thời điểm khoản cuối. JOIN loại hóa đơn miễn phí khỏi số hóa đơn và top món, không làm tăng doanh thu. Khoản thu khác ca có thể khiến hai báo cáo khác nhau. Nêu rõ tập dữ liệu và kiểm riêng sản lượng bia, hủy/trả |
| P2-04 | C4 tr.94–113, figures/UI_*.png | Mỗi hình có vai trò, UC, điều kiện mở, hành động và phản hồi lỗi. Phóng vùng quyết định ở H.4.16, không dùng ảnh thu thường làm bằng chứng nút miễn phí. Khi có ảnh mới, đồng bộ bảng kê, kích thước và dữ liệu minh họa. Ghép ảnh điện thoại chỉ khi còn đọc tốt |

### Chương 5, 6, tài liệu tham khảo và phụ lục

| Mã | Vị trí, tệp | Việc cần làm |
|---|---|---|
| P1-17 | C5 tr.117–129, Bảng 5.1–2 | Đối chiếu package.json (Node ≥26, start, db:reset), lockfile và môi trường thực dùng. Không hướng dẫn npm test khi chưa có script. Phân biệt khởi tạo dữ liệu mẫu với chạy thường. Đối chiếu KICH_BAN_DEMO.md rồi thêm demo trước 5.4 |
| P1-18 | C5 tr.130–137, D tr.172–179 | Dẫn lệnh `node tests/chay-test-luat.js`, bản sao tạm, Edge, cổng 3002 theo tests/README.md. Phân biệt kiểm giao diện qua thao tác, HTTP, hậu kiểm CSDL và quan sát nhiều máy. Chỉ ghi kết quả khi có đầu ra. Với yêu cầu phi chức năng ghi thiết bị, mạng, số lần, điểm bắt đầu/kết thúc, tiêu chí đạt và trạng thái chưa đo |
| P1-19 | C6 tr.138–143, Bảng 6.1–2 | Thay khẳng định tuyệt đối bằng mục tiêu → bằng chứng → giới hạn. Nếu giữ 47 sơ đồ, ghi cách đếm 1 BFD + 18 Activity + 5 UC + 5 trạng thái + 1 ER + 1 kiến trúc + 9 SD + 5 lớp + 1 triển khai + 1 ERD vật lý. Gắn hướng phát triển với hạn chế T01, T10, P1-14, P1-16 và đo tải. Giữ đóng góp theo hồ sơ nhóm |
| P1-20 | A–D và đề xuất E | Thêm `chapters/pl_e_truy_vet.tex` sau D trong main.tex khi triển khai, cập nhật số phụ lục ở C0. Dùng tham chiếu tự động cho số hình/bảng. Kiểm mỗi hàng theo mục 6 |
| P2-05 | C5 tr.119–121, 135, C6 và tài liệu tr.144 | Đưa câu dẫn tr.120 đi cùng Bảng 5.2, lặp tiêu đề khi ngắt, phóng dòng tổng kết H.5.1. Tách tài liệu [8]–[10] trong C6, bổ sung đúng nguồn better-sqlite3, phiên bản và ngày truy cập thật. Gắn trích dẫn trực tiếp vào Bảng 1.4 |
| P2-06 | Toàn bộ, main.tex, preamble.tex, chapters | Soát chính tả, câu lặp, lạm dụng chữ đậm/hộp, khoảng 1–100% tr.53, 76, 179. Giữ tỷ lệ 100% khi là dữ kiện giảm giá. Kiểm mục lục, danh mục hình/bảng, đầu/chân trang, trang trống, bảng tràn, ký hiệu và liên kết sau lần biên dịch cuối |

## 6. Khung nghiệm thu và bằng chứng còn thiếu

**Demo đề xuất** dùng một lượt và theo dõi cùng mã bàn qua H.4.7–17. Mở bàn trống đủ ghế → gửi một món Bếp và một bia → Quầy báo xong trước → Phục vụ giao bia → yêu cầu thanh toán bị chặn, bàn còn khách → Bếp làm xong, Phục vụ giao → gửi lại thành công, bàn chờ thanh toán → thu đủ, lượt đã thanh toán → in tùy chọn → đóng lượt, bàn chờ dọn → Dọn bàn xác nhận trống. Chạy nhánh gọi thêm, miễn phí và bỏ về trên các lượt riêng, tránh ghép các kết cục loại trừ nhau.

**Ma trận E dự kiến** chia hai bảng liên kết qua mã UC để vừa A4. E.1 nối nguồn khảo sát V/T → yêu cầu, R/D/P → NV, lá BFD → UC và tác nhân. E.2 nối UC và nhánh → trạng thái/SD/BCE → bảng và ràng buộc → hình giao diện, route/sự kiện → TC, bằng chứng, giới hạn. Dùng “không áp dụng” kèm lý do hoặc “chưa có bằng chứng”. Không ép mọi UC có SD riêng.

| Luật | UC trọng tâm | Đối chiếu hiện có ở D và script | Khoảng trống hoặc điều cần thử thêm |
|---|---|---|---|
| R1 | 07, 08 | R01 (4), N3 (7) | Ghép nhiều bàn, quay lại bàn cũ sau dọn |
| R2 | 12, 13 | HUY (9), SUA (4) | Đối chiếu đường hủy Quầy có thể đi tới từ trạng thái nào |
| R3 | 15, 17, 19 | R03 (3) | Tách trả, làm lại và tổng tính tiền |
| R4 | 18 | R04 (3) | Không còn dòng tính tiền, ChoHuy là dòng dở duy nhất |
| R5 | 19, 20, 09 | R05 (2) | Tách thu đủ khỏi đóng và dọn từng bàn |
| R6 | 04, 06–08, 10 | R06 (4) | Phân biệt quyền trên khu với người nhận thông báo |
| R7 | 05 | R07 (3) | Người nhận khác khu hoặc chưa đến ca |
| R8 | 02, 10, 13, 14 | R08 (4) | Cùng món có dòng đang làm và dòng mới đặt |
| R9 | 10, 17, 19 | R09 (2) | Đổi giá danh mục trước khi làm lại |
| R10 | 17, 19, 21, 24 | R10 (5), SC (2) | Giảm 100%, xác nhận miễn phí, không có khoản thu, kiểm số hóa đơn |
| R11 | 10, 11, 18, 19 | R11 (3) | Gửi khi chưa lập hóa đơn và gửi thất bại do món vừa hết |
| P7 | 20 | N7 (5) | Kiểm số thất thoát và phiếu Khac, đối chiếu chặn sau thu dở |
| D5 và giao diện | 13, 15, 19 | TB (1), ANH (1) | Tin đến đúng người sau bàn giao và đo độ trễ nhiều máy |

Các nhóm trên phân bổ 62 mã đúng một lần theo nhóm chính. Khi lập E cần tách từng mã và đọc điều kiện kiểm tra thực tế, cho phép một TC dẫn đến nhiều luật. Bổ sung kiểm ngược đủ R1–11, D1–15, P1–7, UC01–22/24–25, 36 lá, NV00–17 và các yêu cầu phi chức năng. Không cộng cột đề xuất vào số ca đạt.

**Câu hỏi bảo vệ cần trả lời được**

1. Vì sao ChoHuy không tính tiền nhưng vẫn ngăn gửi yêu cầu thanh toán? Chỉ ra khác biệt giữa R3 và R4.
2. Vì sao lượt đã thanh toán vẫn chưa dọn bàn được? Chỉ ra hai thời điểm UC19 và UC20, kể cả miễn phí.
3. Khi bàn giao khác khu, ai nhận tin và ai được thao tác? Dẫn D5, R6, R7 và giới hạn T10.
4. Vì sao tổng kết ca và báo cáo kỳ có thể khác nhau? Nêu đơn vị tính, mốc thời gian, lọc nhân viên và trường hợp 0đ.
5. Ràng buộc nào được SQLite bảo đảm, ràng buộc nào cần giao dịch ứng dụng? Đối chiếu R1 với D8 và liên kết phiếu sự cố.

## 7. Nhật ký và cách tiếp tục

| Ngày | Phạm vi | Trạng thái | Bằng chứng và bước kế |
|---|---|---|---|
| 17/12/2026 | G0 | Đã hoàn thành | Kiểm tra Git, hai PDF, hai bản nhận xét, 13 bài giảng, đối chiếu tĩnh và lập kế hoạch. Chờ yêu cầu triển khai G1 |

Thứ tự đã dùng cho G1 là T01 → T04 → T02/T03 → T05, sau đó T06–07 và T10. Theo dõi nguồn khảo sát T08 và bằng chứng T09 trong suốt quá trình. Không chờ quyết định T01 để sửa các điều kiện đã xác định.

Thực hiện bốn bước sau mỗi phần.

1. Kiểm tra lại Git và phiên bản PDF. Đọc lại đúng vị trí theo nhãn nếu số trang đã thay đổi. Ghi mã việc, lý do, tệp và phương án trước khi sửa.
2. Nếu liên quan hình, sửa tab Draw.io gốc, xuất PNG đúng tên trong `docs/05-bao-cao/hinh-anh/so-do/`. Kiểm tra đường dẫn thực của macro tại `report/preamble.tex` và bản trùng trong `report/figures/`. Không ghi đè ảnh giao diện bằng sơ đồ.
3. Từ `report/`, chạy `xelatex -interaction=nonstopmode -halt-on-error main.tex` đủ lượt tới khi tham chiếu ổn định. Kiểm log, mở PDF tại trang đã sửa và hai trang lân cận, xem cả khổ A4 và phóng to. Đối chiếu lại C1–6 và A–E theo luồng.
4. Ghi nhật ký ngày, mã, trạng thái, tệp thực sửa, số trang mới, căn cứ nghiệm thu, ca đã chạy/chưa chạy, vấn đề tồn và bước kế tiếp. Kiểm tra Git lần cuối để loại thay đổi ngoài phạm vi khỏi bản giao.

## 8. Triển khai G1 · 17/12/2026

Các ghi chú chưa sửa và số trang ở trên thuộc mốc G0. Trạng thái từng mục được ghi theo thời điểm sửa. Kết quả chạy bổ sung ở cuối nhật ký thay thế các ghi chú chờ thử trước đó.

### R4
T01 · Đã hoàn thành phần tài liệu. Sửa C2, C3, C6, D và xuất lại NV13, ST Bàn/Lượt, SD UC18. XeLaTeX 196 trang, đã xem tr.20, 45, 51–52, 74, 179. Phân biệt lỗi 409 và 422, sửa mô tả TC-R04-03. Cần xác nhận cách giải phóng bàn khi khách ra về bình thường mà không có món tính tiền. Tiếp theo T04.

### R11
T04 · Đã hoàn thành phần tài liệu. C2, C3, C5, A, B, D và NV09/13, UC_PhucVu, ST Bàn/Lượt, SD UC10. XeLaTeX 195 trang, xem tr.20, 32, 40, 45, 50–51, 68, 150. Nhánh A7a nằm ở thao tác gửi phiếu, UC18 đã kết thúc. Cần thử thêm lượt chưa lập hóa đơn và món vừa hết. Tiếp theo T02–03.

### R10
T02–T03 · Đã hoàn thành phần tài liệu. Sửa C2–5, B–D, NV14, UC_ThuNgan_DonBan, ST Lượt/Hóa đơn, SD UC19, ERD_KhaiNiem. Giữ ERD vật lý vì cạnh r26 đã là ERmandOne → ERzeroToMany. SD UC17 đã có nhánh cập nhật trước thu. XeLaTeX 195 trang, xem tr.21, 33, 46–47, 51–52, 54, 56, 74, 107, 170, 178. Đã chỉnh đường đi nhánh 0đ và xuất lại NV14. Ca giảm toàn bộ chỉ là đề xuất. Tiếp theo T05.

### P7
T05 · Đã hoàn thành phần tài liệu. Sửa C2, C3, C5, A, B, D, NV15, UC Quản lý và Thu ngân/Dọn bàn, ST Bàn/Lượt/Món/Yêu cầu. XeLaTeX 195 trang. Xem tr.29, 33–34, 50–53, 154 và 177. Phân biệt BoVe và DaDong, ghi điều kiện, lý do, số tiền trước giảm và năm mã TC-N7. Tiếp tục T06–07.

### T06–T07 · Bếp, Quầy và vòng đời món
Đã hoàn thành phần tài liệu. C2, C3, A–B, NV00/05/06, UC_BepQuay, ST Món, SD UC13. Mỗi lần chạy NV05 xét một dòng nên không cần đồng bộ cuối phiếu. XeLaTeX 195 trang, xem tr.15, 17, 33, 43, 51–52, 70, 147. Căn lại hai đường ra khỏi bước Xong. Tiếp theo T08–09.

### T08–T09 · Khảo sát và phạm vi bằng chứng
C0–2, C5–6, XeLaTeX 195 trang, xem tr.2–3, 26, 129, 133, 137–138, 140. T08 đã chuyển sang giả định mô phỏng do thiếu biên bản. Cần xác nhận nếu muốn dẫn thực địa. T09 đã tách số liệu ngày 15/12 khỏi mục tiêu độ trễ, bỏ tỷ lệ 12/14 ở Bảng 6.1 do liệt kê ba hạng mục chưa làm và không có mẫu số kiểm chứng. Đang chạy lại kiểm thử. Tiếp theo T10.

### T10 · Bàn giao, quyền thao tác và đối chiếu cuối T09
Đã hoàn thành phần tài liệu. Sửa UC05, C3–6, A và D, xuất NV17 và SD UC05. Xem tr.37, 66, 133, 140, 156, 178. **Đính chính G0** TC-R07-01 thực sự đã kiểm tra người nhận khác khu mở bàn 5 bị từ chối (403). Cảnh báo khác khu không chặn đổi người phụ trách. Khi danh sách lượt thay đổi, biểu mẫu trả chuyển hướng 303 kèm cảnh báo. Tình huống chỉ có lịch ca sau chưa được thử riêng.

**Bằng chứng ngày 17/12/2026**

- Bộ gốc `node tests/chay-test-luat.js` trên mã `cdf2d9f`, Node.js 26.14.0, Edge ẩn, bản sao tạm ở cổng 3002. Kết quả 62/62 đạt, mã thoát 0. Giữ ảnh lịch sử Hình 5.1, ghi lần chạy lại tại Bảng 5.7 tr.133.
- Chạy thêm 5 trường hợp bằng các hàm hỗ trợ của cùng bộ thử, nạp kịch bản riêng trong bộ nhớ, máy chủ tạm cổng 3012 và Edge cổng 9343. Lần đầu lỗi đường dẫn thư viện trước khi chạy ca nào. Chuyển đường dẫn gốc sang tuyệt đối rồi chạy lại được **5/5 đạt**, mã thoát 0. Không thay đổi script 62 ca. Đầu vào và kết quả ở cuối D tr.178. Các kết quả này cập nhật trạng thái đề xuất lúc sửa R4, R11, R10.
- BS-R4 thử bàn 4 trống và hủy dòng duy nhất. BS-R11 thử món hết rồi món hợp lệ khi chưa lập hóa đơn. BS-R10-1/2/3 duyệt 100% trước lập hóa đơn, sau lập nhưng chưa thu và sau khi đã thu một phần. Kiểm tra cả xác nhận miễn phí lặp lại. Không suy rộng sang tải mạng, phiếu chỉ còn Chờ hủy hay mọi tổ hợp ngoại lệ.

### Chốt bản G1

Đã hoàn thành phần tài liệu T01–T10. Bản [main.pdf](main.pdf) có 195 trang, phần nội dung in từ 1 đến 178, cộng 17 để tra trang PDF. Đã sửa 10 tệp TeX, 15 tệp Draw.io và xuất lại 23 PNG. Đã kiểm tra cấu trúc XML, liên kết nguồn/đích, PNG, tên ảnh trong log, số trang và các trang trọng điểm. Sau khi tách các đường đi bị chồng ở NV09 và dời nhãn ở NV13, đã biên dịch và xem lại tr.20, 150, 178. Log cuối không có Overfull, tham chiếu thiếu hoặc nhãn trùng. Không thay đổi src, database hay tests.

**Còn mở** T01 cần quyết định cách đóng lượt không phát sinh món tính tiền khi khách ra về bình thường. T08 cần biên bản nếu khẳng định khảo sát thực địa. Chưa đo tải nhiều thiết bị, chưa thử riêng lượt chỉ còn Chờ hủy. Không xem kết quả kiểm thử chức năng là bằng chứng về các chỉ tiêu này.

**Tiếp theo** G2, ưu tiên bảng vai trò và quan hệ UC, rà từng cạnh của 5 máy trạng thái, phân tách BCE và thiết kế, rồi lập ma trận truy vết. Cập nhật lại số trang của checklist theo nhãn. Việc rà từng trang in A4 thuộc G3.

## 9. Nhật ký G2 · 17/12/2026

### A · P1-01, P1-02
Đã sửa 00, 01, 02, 06 (chapters). Bổ sung từ vựng, quyết định thiếu ở Bảng 2.4 theo KE_HOACH_BTL, tách hiện trạng giả định theo Lesson 2, hạ mức khẳng định Bảng 1.4 dựa trên 6 liên kết hãng. XeLaTeX phase2.pdf 194 trang do main.pdf không mở ghi được. Xem bố cục iv–v, tr.5–7, 27–28. Không đổi hình. Nối tiếp ở ma trận E. Chưa có biên bản thực địa.

### B · P1-03–06
Đã đối chiếu 9 nhánh BFD với bảng UC, đọc guard NV00–17, kiểm chiều liên kết 5 UC theo a1/a2. C2 mục 2.4 tr.29–35, A.9 tr.153, B.1 tr.157–158 sửa vai trò, điểm quay lại UC13, điều kiện UC04 và NV12 theo nhan-ca.js. Xuất NV12_NhieuBan.drawio → PNG 3x. XeLaTeX 195 trang, xem tổng thể các trang trên, chưa kiểm chi tiết mọi nhánh lỗi. UC24 tiếp tục ở E.

### C · P1-07–08
C3 tr.53–59, H.3.1–6. Thêm bảng cạnh từ XML ST, vai trò và bản số bảy FK theo Lesson 4, schema, order, bep-quay, thu-ngan, quan-ly. Giới hạn lịch sử chuyển bàn, phân biệt bàn và lượt khi tất toán. Giữ hình G1, chưa xác minh chi tiết nét qua SĐT. XeLaTeX 197 trang, xem tr.53–56, 58–59. Bằng chứng thử theo nhóm UC ở E, không khẳng định phủ mọi cạnh.

### D · P1-09–11
Theo Lesson 8–9, tách 4 tầng logic và cộng tác BCE (C3 tr.60–73) khỏi bảng mô-đun và chi tiết truy vấn C4 mục 4.2. Xác nhận 32 mẫu EJS, 12 JS trình duyệt, phân biệt order, nhan-ca, middleware và 6 dịch vụ. Sửa KIEN_TRUC trang 1, SD_TuanTu 9 trang, CD_Lop trang 2–5, tách 3 cặp thực thể quản lý. XML và 14 PNG xuất mới đạt kiểm tra tệp. XeLaTeX 201 trang, xem bố cục tr.60–79, xem riêng kiến trúc, quản lý, UC10/19. Cần tiếp tục kiểm chi tiết kích thước kích hoạt và giao cắt khi in.

### E · P1-12–16
C4 mục 4.3–4.4 tr.85–98, H.4.20–22 tr.117–118, 05, B UC24 và C.11, C.16. Đối chiếu Lesson 6, SQLite trong bộ nhớ, 17 bảng 106 cột, 27 FK/29 ánh xạ, chỉ mục và giới hạn chuẩn hóa. Sửa PhuThu, lịch sử A–B–A, trả lỗi và ngoại lệ. Đọc đăng ký GET/POST trong app và routes, 6 nhóm tin và realtime.js, tách UC21/24 theo thu-ngan và bao-cao. Không đổi hình. XeLaTeX 203 trang, xem bố cục các trang liên quan. Chưa thử tất cả phản hồi HTTP hay đo trễ.

### F · P1-17–20 và chốt kiểm tra G2

- P1-17 · C5 tr.123–136. Đối chiếu package.json, package-lock, .npmrc, KICH_BAN_DEMO. Phân biệt chạy thường và tái tạo CSDL mẫu. Thêm demo nhiều vai trò và ngoại lệ hủy ở cuối mục 5.3, có tham chiếu hình.
- P1-18 · C5 tr.136–144, D tr.180–187. Xác minh 62 mã với script gốc. Giữ kết quả G1 ngày 17/12, 62/62 và 5/5 riêng, không chạy lại ở G2. Thêm cách đo đề xuất, chưa đo tải hoặc độ trễ. Không dùng chu kỳ 5 giây thay cho chỉ tiêu 2 giây.
- P1-19 · C6 tr.145–152. Bổ sung phép đếm 47 trang sơ đồ, sửa kết luận chuẩn hóa, ưu tiên kiểm chứng T01, T10, chuyển lại bàn cũ và khoản thu khác ca. Giữ phân công.
- P1-20 · main.tex, 00_bia_mo_dau, pl_e_truy_vet.tex mới. E.1 và E.2 tr.188–193 nối theo UC, kèm giới hạn, ngoại lệ ngoài phạm vi và sáu nhóm phi chức năng. Kiểm tra đủ 36 mã lá và 62 mã gốc trong PDF phần E, 5 mã bổ sung tách riêng. Các tham chiếu hình dùng nhãn tự động.
- Kiểm tra chéo P1-06 và P1-08. H.2.12 tr.34 sửa nhãn CSV trong UC_QuanLy và xuất lại. H.3.6 tr.56 phát hiện PNG G1 có nửa dưới trắng mặc dù tệp đọc được. Dời SDT khỏi cạnh Phụ trách trong ERD_KhaiNiem, xuất lại 1,5x thay cho 3x để đủ phần dưới. Xem lại cả ảnh và trang PDF, có đủ phần từ PhieuOrder tới MonAn, DanhMuc. Cập nhật A.9 tr.162, B tr.166–169, C tr.170–179. Đây là lỗi xuất hình còn sót, không thay đổi quy tắc P0.
- Kiểm tra bổ sung P1-04, P1-12, P1-15. Kiểm tra đầu và cuối cạnh cho 18 NV, 47 trang XML và 47 tệp PNG. Đối chiếu 106 dòng từ điển C với SQLite theo thứ tự tên, kiểu, NOT NULL và sự hiện diện DEFAULT. Có 31 CHECK. Chỉnh lại cách diễn giải chỉ mục bàn đang mở, dữ liệu item:status và phạm vi phòng nhận.
- Kết quả cuối: đã triển khai cả 20 mục ở mức tài liệu. 6 tệp Draw.io sửa trong G2 và 17 PNG xuất lại. XeLaTeX nhiều lượt tạo XDV rồi xdvipdfmx xuất main.pdf thành công 211 trang (cộng 18 vào số trang in). Log main không có Overfull, tham chiếu thiếu, yêu cầu chạy lại hay nhãn trùng. Đã xem bố cục qua ảnh thu nhỏ và kiểm các trang trọng điểm kể cả E.1–2. Git không có thay đổi src, database, tests, package hoặc README. Chưa commit.
- Giới hạn nghiệm thu: chưa kiểm từng thao tác, mã lỗi và từng đường đi bằng chạy thực tế. Kiểm bố cục thu nhỏ không thay thế đọc từng nét và thanh kích hoạt trên bản in. Biên bản khảo sát, kiểm thử nhiều máy và quyết định đóng lượt trống vẫn mở. Bước tiếp theo là kiểm bản in A4 theo G3 khi được yêu cầu. Các số trang ở mục 5 là mốc cũ, dùng nhật ký này và nhãn trong main.aux để tra bản mới.


## 10. Nhật ký triển khai Giai đoạn 3

Bản ngày 17/12/2026 có [216 trang PDF](main.pdf), gồm bìa, i–xvii và 1–198. Cộng 18 vào số trang in Ả Rập để tra trên trình đọc. SHA-256 `aca178d27c60e74ae163835b80011be7af64a2e87be58c67077d210477f66fd5`.

G3 sửa 11 tệp TeX gồm preamble, 00–06, pl_a, pl_b và pl_e. Giữ điểm vào main.tex, kết quả lịch sử ở pl_c và phần đóng góp. Sửa [SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) các tab UC12, UC15, UC17, UC05 (3, 5, 6, 9) và [ERD](../docs/03-thiet-ke/ERD.drawio) tab 1. Xuất lại [năm PNG](../docs/05-bao-cao/hinh-anh/so-do/) lần lượt 3× cho bốn SD và 2× cho ERD, viền 10. Giữ ER khái niệm 1,5×. Không thay ảnh UI, ứng dụng, dữ liệu hay bộ thử.

XeLaTeX với -no-pdf và xdvipdfmx, đối chiếu mã băm bản xuất và main.pdf. Không có Overfull, nhãn trùng, tham chiếu hoặc trích dẫn thiếu. Còn 14 thông báo Underfull và cảnh báo babel thiếu mẫu ngắt từ tiếng Việt. Đã xem bố cục toàn bộ trang qua ảnh tổng quan, mở riêng các trang trọng điểm và xem từng ảnh nguồn. Chi tiết ở [sổ trực quan](KIEM_TRA_TRUC_QUAN_PDF.md).

Bộ gốc chạy lại bằng Node.js 26.14.0 và Edge ẩn trên bản sao tạm, cổng 3002, `node tests/chay-test-luat.js`, mã thoát 0, [62/62 đạt](G3_KET_QUA_62_CA.txt). Năm ca BS giữ kết quả lịch sử G1, không chạy lại. Không suy ra hiệu năng.

### Kiểm tra hồi quy

|Mã|Trang in|Nội dung|Căn cứ, kết quả và giới hạn|Đánh giá|
|---|---|---|---|---|
|P0-T01|19–20,27,46,75|R4 · NV13, UC18|order.js, BS-R4. Đếm dòng Đã phục vụ sau khi loại tình huống còn món dở. Đã ghi rõ trạng thái ở Bảng 2.4. Chưa thử riêng chỉ còn Chờ hủy.|Đạt về tài liệu|
|P0-T02|21,47–49,76,125|Thu và đóng · UC19–20|thu-ngan.js 238–318. Tách nút in sau thu. Sửa E6a ở Bảng 2.14 vì thu tiền mặt ít hơn số dư vẫn hợp lệ.|Đạt về tài liệu|
|P0-T03|28,54,76,191–192|R10 · miễn phí|thu-ngan.js, BS-R10-1/2/3. Xác nhận riêng, không ghi khoản thu. Đã bổ sung kết quả vào luật.|Đạt về tài liệu|
|P0-T04|41,53,70,164|R11 · gọi thêm|order.js, NV09, TC-R11 và BS-R11. Mở thực đơn không ghi. Gửi hợp lệ mới mở lại, kể cả chưa lập hóa đơn.|Đạt về tài liệu|
|P0-T05|29–30,52–55,168|P7 · bỏ về|quan-ly.js, TC-N7-01 đến 05. Chỉ Quản lý, cần lý do và chưa thu. BoVe khác DaDong. Giữ dòng đã giao để tính thất thoát.|Đạt về tài liệu|
|P0-T06|17,44,54,72|Phân tuyến · NV05|bep-quay.js và a2. Xét một dòng mỗi lần. Bếp bắt đầu làm, Quầy có thể báo xong từ Đã đặt. Nút hợp luồng phù hợp.|Đạt về tài liệu|
|P0-T07|27,42–44,54|Hủy, trả và lịch sử|order.js, quan-ly.js, TC-HUY-08. Chờ hủy không tính tiền nhưng chặn R4. Dòng đã giao có thể trả qua sự cố.|Đạt về tài liệu|
|P0-T08|1–7|Nguồn khảo sát|Lesson 2 tr.7, KHAO_SAT_NGHIEP_VU. Bảng 1.1 là giả định. Chưa có hồ sơ thực địa.|Đạt về tài liệu|
|P0-T09|26,144–151,185–192|Chứng cứ thử|tests/README và đầu ra G3. 62 mã đạt, giữ năm BS lịch sử. Sửa nhận định tải ở C3–6. Chưa đo trễ.|Đạt về tài liệu|
|P0-T10|38,68,88,170|Bàn giao|ban-giao-ca.js, middleware/khu-vuc.js, TC-R07-01. Có thể nhận khác khu, không tự có quyền ghi. Chưa tách riêng trường hợp chỉ có ca sau.|Đạt về tài liệu|
|P1-01|iii–v,29–30|Từ vựng và quyết định|KE_HOACH_BTL, C0 và C2. D3–5 tách phiếu, trạng thái và người nhận. D12 giới hạn khảo sát. BFD phân rã theo chức năng.|Đạt về tài liệu|
|P1-02|2–10,193–194|V, T và sản phẩm|C1, E.1. Đã thu hẹp tiêu chí định tuyến theo tài liệu hãng. V13 nối tổng hợp kỳ. T18 nối R11. Không suy từ dấu hỏi.|Đạt về tài liệu|
|P1-03|12–13,36–37,193–194|BFD và UC|BFD.drawio, DAC_TA_USE_CASE. 36 mã lá khác nhau trong E.1, 24 UC. UC08 dùng 4.4, P5–6. Phần quản trị không cần NV giả.|Đạt về tài liệu|
|P1-04|15–23,159–170|18 hoạt động|a2, NV00–17. Đã xem làn và các nhánh chính. NV10 cần đọc trong phạm vi dòng còn sửa, hủy hoặc báo sự cố được. Chưa kiểm hết đường đi tổ hợp.|Một phần|
|P1-05|167,193|Ưu tiên|nhan-ca.js, NV12. Phân biệt sẵn sàng, việc mở, quá 15 phút, bình thường, chỉ chờ thu. Chưa thử đủ các trường hợp đồng hạng.|Một phần|
|P1-06|31–49,171–174|Tác nhân và UC|a1 và UC_*. Quản lý trực tiếp thu, đóng và đối soát. Gom đồ uống là mở rộng. Đã bổ sung điểm quay lại. Chưa đóng kiểm tra mọi nhánh của 16 đặc tả ngắn.|Một phần|
|P1-07|51–57|Máy trạng thái|ST_TrangThai, schema, order và thu-ngan. Hình 3.5 có Choice. Đã tách điều kiện chuyển khỏi miền CHECK.|Đạt về tài liệu|
|P1-08|58–62|ER Chen|Lesson 4 tr.7, schema, H.3.6. Đủ phần dưới, SĐT tách khỏi Phụ trách. STT định danh trong phiếu. Bổ sung 0..* cho phiếu ở Bảng 3.3 và sửa công thức tổng.|Đạt về tài liệu|
|P1-09|63–64,84–85|Kiến trúc|Lesson 8, KIEN_TRUC, app.js. Phụ thuộc sử dụng khác hướng tin lúc chạy. Đổi tên nhãn ba bảng đã chuyển chương.|Đạt về tài liệu|
|P1-10|65–80|Tuần tự và BCE|Lesson 9, SD_TuanTu, CD_Lop. Bỏ 303 ở UC05, làm rõ điều kiện báo sửa UC12, kết quả UC15 và mức giảm UC17. Chưa xác nhận từng đầu thanh kích hoạt trên giấy.|Một phần|
|P1-11|84–90|Ánh xạ lớp|C4, bảng 4.1–3. Đếm 32 EJS và 12 JS trình duyệt. Kiểm tra chức năng bàn giao, mở bàn, tra món theo mô-đun thực tế. Không coi mọi tin là hàm thực thể.|Đạt về tài liệu|
|P1-12|93,98–99,175–184|CSDL vật lý|Lesson 6, schema.sql trong bộ nhớ. ERD đúng 106 tên cột và 27 cặp bảng có tính số lần lặp. Đã đi lại đường FK che PhieuOrder, PhanCong và HoaDon.|Đạt về tài liệu|
|P1-13|94–99,175–184|Khóa và chuẩn hóa|Lesson 6b. Khóa ghép của chi tiết xác định giá bán. Tổng tiền là giá trị tính sẵn. Đã bỏ khẳng định mọi liên kết đều 1–N. Chưa chứng minh tập phụ thuộc tối thiểu toàn miền.|Một phần|
|P1-14|59,96,127–129|Lịch sử và ghi|order.js 584–587. A–B–A ghi lại khoảng gần nhất. Kết quả trả lỗi không tự rollback. Bỏ suy luận hiệu năng từ mô hình một người ghi.|Đạt về tài liệu|
|P1-15|101–105,133|HTTP và sự kiện|app.js, routes, realtime.js. Đối chiếu các nhóm tuyến và sáu tên tin. thu-ngan.js 293 và 318 phát khác phòng. Chưa thử mọi tổ hợp mã phản hồi.|Một phần|
|P1-16|124–125,171–174,197|Báo cáo|bao-cao.js, thu-ngan.js, TC-R06-04. Sửa E.2 cho UC24. Ca lấy theo thời điểm hiện tại, kỳ lấy khoản cuối của hóa đơn đã thu. Chưa thử qua hai ca.|Đạt về tài liệu|
|P1-17|130–143|Môi trường và demo|package, lock, README, KICH_BAN_DEMO. Node ≥26, better-sqlite3 13.2.0. Không có npm test. Đã làm rõ mã rút gọn.|Đạt về tài liệu|
|P1-18|144–151,185–192|Kiểm thử|chay-test-luat.js. Chạy lại độc lập 62/62. Dẫn 5 BS theo G1, không cộng chung. Mốc đo nhiều máy còn mở.|Đạt về tài liệu|
|P1-19|152–157|Kết luận|Đếm tab Draw.io theo XML và ảnh. Bỏ cam kết loại trừ mọi xung đột. Đối chiếu bốn MSSV với Bảng 6.2, không sửa tỷ lệ.|Đạt về tài liệu|
|P1-20|159–198|Phụ lục A–E|Đủ mã TC và BS. Sửa quan hệ gián tiếp UC01, 02, 03, 15, 21, 24. Một ca liên quan không đồng nghĩa phủ trọn UC. Chưa chứng minh mọi cặp liên kết bằng thử riêng.|Một phần|

### Thực hiện P2

|Mã|Vị trí in|Tệp|Kết quả|Xử lý và giới hạn|
|---|---|---|---|---|
|P2-01|Bìa, i–ii, tr.4, Bảng 6.2 tr.157|00, 01|Đạt|Đối chiếu bốn tên và MSSV, rút gọn nhiệm vụ, tách cảm ơn và mở đầu. Hai phiếu bàn 12 chỉ ra rủi ro nhầm số lượng. Đã sửa thụt lề và dòng lẻ.|
|P2-02|Bảng 2.4–14 tr.27–49, A.1 tr.159|02, pl_a|Một phần|Luật thành longtable có đầu lặp. Sửa nhánh A/E, phân biệt cảnh báo khác khu và từ chối. NV01 cùng tiêu đề. Cần rà độc lập mọi nhánh ngắn.|
|P2-03|H.3.6–21 tr.58–80, H.4.2 tr.93|03, 04, preamble, SD_TuanTu, ERD|Một phần|Xoay hình rộng trong khung A4, tách bốn hình BCE, nêu ý nghĩa thao tác. Các hình dày cần bản phóng to. Chưa in thật.|
|P2-04|H.4.3–22 tr.107–125|04|Đạt ở mức tài liệu|Bổ sung điều kiện thao tác và giới hạn cho 20 hình, phóng vùng chuyển khoản ở H.4.16. Không dùng ảnh để suy ra nút 0đ. Không chụp lại.|
|P2-05|Bảng 1.4 tr.7 và 5.2 tr.133, H.5.1 tr.148, nguồn tr.158|01, 04, 05, 06|Đạt|Đặt câu dẫn trong Bảng 5.2 vừa một trang. Phóng dòng kết quả theo kích thước ảnh gốc. Tách nguồn kỹ thuật và gắn trích dẫn, kiểm tra URL ngày 17/12/2026.|
|P2-06|Toàn bản, E.2 tr.195–197|00–06, pl_a, pl_b, pl_e, preamble|Một phần|Chuẩn hóa khoảng giảm, bớt khẳng định tuyệt đối, sửa liên kết, nhãn trùng, giãn cột thử, dời phần đo sang tr.198. Đã rà bố cục, chưa hiệu đính từng câu và xác nhận trên giấy.|

### Kiểm tra sau biên dịch và bàn giao

Bản thử có trang lẻ sau lời mở đầu, nhãn bảng luật lặp lại, Bảng 5.2 vượt chiều cao và vùng cắt H.5.1 sai do đơn vị ảnh. Đã rút phần giới thiệu, dùng endfirsthead, gắn câu dẫn trong bảng và cắt theo tỷ lệ hộp ảnh. Khi tăng lề số dòng mã, cây thư mục tách hai dòng sang trang trống. Đã rút chú thích trong cây và xem lại trang 132. E.2 tr.196 giảm chiều cao dòng UC12. Tài liệu [phản biện](PHAN_BIEN_VA_NGHIEM_THU_CUOI_CUNG.md) có 24 tiêu chí và 35 câu hỏi. [Sơ đồ in riêng](SO_DO_IN_A4.pdf) gồm 77 tờ chia vùng của 19 sơ đồ.

Trạng thái G3 còn một phần. Cần kiểm bản in, kiểm tra chi tiết các nhánh và kích hoạt còn mở, xác nhận khảo sát, đo đa thiết bị, quyết định lượt rỗng. Không commit hoặc push.

### Đối chiếu bổ sung sau khi xuất PDF

Đối chiếu theo thứ tự bảng và cột trong SQLite tạo từ schema.sql trên bộ nhớ với 106 dòng dữ liệu Phụ lục C. Tên cột, kiểu, dấu khóa chính, NOT NULL và mặc định khớp theo khai báo. Bốn cột UNIQUE là KhuVuc.TenKV, Ban.SoBan, TaiKhoan.MaNV và DanhMuc.TenDM. Chỉ mục duy nhất có điều kiện trên LuotPhucVu_Ban.MaBan chỉ xét DenLuc IS NULL. Kiểm tra này không chứng minh mọi mô tả nghiệp vụ trong từ điển.

Danh mục hình gồm 68 nhãn, tương ứng 47 sơ đồ thực dùng, 20 ảnh UI và một ảnh kiểm thử. BFD_nhap.drawio không được tính. Bản chính có 216 trang, tệp hỗ trợ in phóng to riêng có 77 trang. Không sử dụng số trang làm thước đo chất lượng.


## 11. Nhật ký triển khai Giai đoạn 4

Ngày 17/12/2026. **Chưa nghiệm thu cuối.** Đầu vào thực tế có 216 trang và SHA-256 3d539f15364f8a2379edf2cc1225ba9a4bde1e0a85aa2b79647018593b45f44e. Bìa, i–xviii, 1–197. Phân công ở Bảng 1, xviii. Tài liệu tham khảo cuối báo cáo. Không thay thứ tự này. Kết quả 216 trang, SHA-256 c7c4add775ef47c04e88ab80aa4a05bb74fb5feb0415df7f5f7270c1f89950f1.

|Nhóm|Thực hiện và căn cứ|Còn mở|
|---|---|---|
|G4-A|[36 mã và liên kết yêu cầu gốc](G4_HOI_QUY.md). Bảo toàn Git, không chạm ứng dụng, schema, seed và tests.|Chưa duyệt từng yêu cầu con và toàn bộ thay đổi G3.|
|G4-B|02, pl_a. Bảng 2.11 tr.44, 2.14 tr.48–49, B.1 tr.172. Sửa A2a–c, số dư và lỗi chuyển khoản, UC21 và UC25. NV12_NhieuBan.drawio tab 1 và PNG 3x, A.9 tr.165. Kiểm XML 18 luồng. BFD 45 cạnh, 36 lá.|Rà các nhánh còn lại, kiểm guard và quyền khác khu.|
|G4-C|03 và 04. Hình 3.17 tr.76 trước gộp tên hai ca, nay ghi rõ UC19 và UC20. Làm rõ 15 kiểu ban đầu và hai thực thể kết hợp ở tr.80. [Hồ sơ UML](KIEM_DINH_CHI_TIET_UML_G4.md).|Soát kích hoạt, trả về, BCE, FK và hình học từng cạnh.|
|G4-D|04 và pl_b. Tr.96, 105, 181–182. [CSDL](G4_DOI_CHIEU_CSDL.md) và [giao thức](G4_GIAO_THUC_VA_TRUY_VET.md). Tách CHECK và khóa nghiệp vụ, xét phụ thuộc tiền mặt, sửa lịch cập nhật UC25.|Chưa duyệt nghĩa mọi cột, mọi phản hồi hoặc toàn bộ phụ thuộc hàm.|
|G4-E|pl_e tr.196. [62/62](G4_KET_QUA_62_CA.txt), [11/11 bổ sung](G4_BO_SUNG.txt), [ba lần đo](G4_DO_CUC_BO.txt). Đủ mã gốc trong D và E. Không cộng các tập thử.|Chưa thử ghi sau giao khác khu, mạng thật hay mọi khẳng định E.2.|
|G4-F|Bỏ khẳng định tuyệt đối về hiệu năng chỉ mục và độ khớp từ điển. Chỉnh lời dẫn 4.4, 4.7, 4.12, 4.19.|Chưa hiệu đính từng câu.|
|G4-G|07 tr.197. Đối chiếu [UML](https://www.informit.com/store/unified-modeling-language-reference-manual-9780321245625), [RUP](https://www.informit.com/store/rational-unified-process-an-introduction-9780321197702), [OOAD](https://www.sciencedirect.com/book/9780124186736/object-oriented-analysis-and-design-for-information-systems), [Chen](https://bowringj.people.charleston.edu/classes/csci%20332/Chen1976.pdf). Tra các URL kỹ thuật và sáu sản phẩm, Odoo qua chỉ mục tìm kiếm. Gỡ năm chưa đủ căn cứ của sách tiếng Việt và bài giảng.|Xác minh bản sách nhóm dùng và nội dung cụ thể hỗ trợ từng trích dẫn.|
|G4-H|Hai lượt XeLaTeX cuối có aux ổn định, xdvipdfmx thành công. Không Overfull, thiếu tham chiếu, trích dẫn hay nhãn trùng. Còn babel tiếng Việt và 15 Underfull. [Nhật ký trang](KIEM_TRA_TRUC_QUAN_PDF.md).|Đã mở riêng 48/216. Kiểm phần còn lại và in giấy.|
|G4-I|[24 tiêu chí](PHAN_BIEN_VA_NGHIEM_THU_CUOI_CUNG.md), [45 câu hỏi và kịch bản](CAU_HOI_VA_KICH_BAN_BAO_VE.md).|So sánh mẫu có chọn lọc, chưa chốt điểm.|

### Điều kiện tái kiểm

Node 26.14.0, Edge 159, Windows. Bộ gốc chạy bằng node tests/chay-test-luat.js trên bản sao tạm sau khi sandbox chặn truy cập AppData. Ca bổ sung dùng bản sao chỉ thêm xuất hàm để gọi trong bộ đo, DB_PATH bằng :memory:, mỗi ca được cô lập bằng savepoint. Ca chia kỳ sửa giờ hai khoản có sẵn, không chạy hai ca nhân viên. Ca người nhận kiểm truy vấn điều kiện, không kiểm toàn luồng. Lần đo đầu bị xét duyệt tự động chặn do rủi ro lẫn thư mục dự án và dữ liệu thử. Đã dùng bản sao riêng cả node_modules trong TEMP, kiểm tra đường dẫn và chỉ khởi tạo CSDL thử. Mã thoát các lần thành công đều bằng 0.

Ưu tiên tiếp theo là kiểm từng cạnh và nhánh theo hồ sơ, rà trang chưa mở và xác minh nguồn. Nhóm cần xác nhận khảo sát thực địa, quy trình đóng lượt không còn dòng hợp lệ và bản in vật lý. Không commit, không push.


## G4 tiếp tục ngày 17/12/2026 · kiểm tra sau dàn trang

Bản đối chiếu trước lượt này có 216 trang, SHA-256 c7c4add775ef47c04e88ab80aa4a05bb74fb5feb0415df7f5f7270c1f89950f1. Bản mới có **215 trang**, bìa, i–xviii và 1–196. Cộng 19 vào số in để tìm trang PDF. Ưu tiên số trang trong [hồ sơ UML cập nhật](KIEM_DINH_CHI_TIET_UML_G4.md) khi tra hình. SHA-256 cuối **bda66823080ec47c4d4eedcd98f8a73a9668e3f6a3e2f21ea38165483e6be0f8**.

### Những thay đổi đã xác nhận trong lượt này

Đếm theo nhóm lỗi có cùng nguyên nhân, không tính lặp theo số vị trí sửa. Bổ sung thí nghiệm không tính là lỗi.

|Loại|Số nhóm|Phạm vi sửa|
|---|---:|---|
|Học thuật và kỹ thuật|8|Gắn nhãn thông số giả định ngay đầu Chương 1, bỏ độ trễ micro giây chưa đo, sửa mô tả cấp mã, chỉ mục khóa chính, giới hạn CHECK với tiền, điều kiện cài gói nhị phân, kiểm soát đầu vào và giới hạn đảm bảo bảo mật, phân biệt mất Socket.IO với mất mạng.|
|Nghiệp vụ và giao thức|11|Quyền hỗ trợ của Quản lý, UC07 chọn và ghép bàn, phân biệt 303 với 403 khi mở bàn, ghi chú tại bước xem lại UC10, UC12 sửa và hủy theo trạng thái, UC13 cảnh báo, R4 cần món đã phục vụ, nhánh P7 và người có quyền, lý do từ chối hủy lưu ở lịch sử, dọn từng bàn độc lập. Nhóm thứ 11 đồng bộ dữ liệu minh họa HTTP với seed.|
|Trình bày|9|Tách mục 1.3, giữ cụm “yêu cầu”, tách mục 2.2, gói quy ước nhánh trước UC05, giữ tiêu đề UC10 và UC13 với bảng, khôi phục tên Bảng 3.2, giữ mục 4.4 và ví dụ HTTP liền mạch, gom phần đo ở cuối Chương 5, giữ nhãn nhóm 6/11/15 với ca thử đầu tiên.|

### Kết quả theo nhóm

- **A**. [36 mã](G4_HOI_QUY.md) còn phải duyệt từng điều kiện con. Git không có thay đổi ở src, tests, database. Không commit hay push.
- **B**. Đọc lại các đặc tả trong PDF, sửa các nhánh trên. Kiểm XML 18 hoạt động, 5 UC. Chưa xác nhận toàn bộ điều kiện rẽ và từng liên kết kế thừa.
- **C**. Đối chiếu 5 vòng đời với Bảng 3.2, rà 124 bước có số của 9 SD, gồm cả nhãn rời. Xem hồ sơ cuối tệp UML. Chưa nghiệm thu hết thanh kích hoạt, mũi tên và bội số lớp.
- **D**. SQLite trong bộ nhớ theo schema và seed. PRAGMA index_list cho 4 chỉ mục nguồn pk, 4 nguồn u và 3 nguồn c. Thử cập nhật MonAn.DonGia của mã 1 thành 3.5, SQLite lưu kiểu real. Đây là thử DDL trực tiếp, không kết luận giao diện cho phép nhập số lẻ. Đã rà các bảng C.1–17, còn kiểm từng phụ thuộc và thông điệp. 
- **E**. [Nhật ký HTTP và mã thử](G4_BAN_GIAO_HTTP.txt) bổ sung cho 62 ca và 11 phép thử trước, không gộp số. Bảng E.2 dẫn BS-KV tại UC05 và UC16. Chưa kiểm người chỉ có lịch ca kế tiếp bằng toàn luồng, chưa thử mọi dòng E.
- **F–G**. Hiệu đính các đoạn có bằng chứng mới. Vẫn cần xác nhận bản giáo trình nhóm sử dụng, tài liệu khảo sát và nguồn cho từng nhận định so sánh.
- **H**. [Nhật ký trực quan](KIEM_TRA_TRUC_QUAN_PDF.md). Biên dịch thành công, 0 Overfull, không có nhãn trùng, tham chiếu hoặc trích dẫn thiếu. Còn 15 Underfull và cảnh báo babel tiếng Việt. Chưa in giấy.
- **I**. Bổ sung kết luận phản biện và câu hỏi thực hành về quyền ghi sau bàn giao. Đủ để tập trình bày, chưa ký nghiệm thu toàn bộ G4.

