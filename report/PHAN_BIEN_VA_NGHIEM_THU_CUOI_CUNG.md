# Phản biện và nghiệm thu MI3120 · Nhóm 4

## Phiên bản và thay đổi

Bản ngày 17/12/2026 có [216 trang PDF](main.pdf), gồm bìa, i–xvii và 1–198. Cộng 18 vào số trang in Ả Rập để tra trên trình đọc. SHA-256 `aca178d27c60e74ae163835b80011be7af64a2e87be58c67077d210477f66fd5`.

G3 sửa 11 tệp TeX gồm preamble, 00–06, pl_a, pl_b và pl_e. Giữ điểm vào main.tex, kết quả lịch sử ở pl_c và phần đóng góp. Sửa [SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) các tab UC12, UC15, UC17, UC05 (3, 5, 6, 9) và [ERD](../docs/03-thiet-ke/ERD.drawio) tab 1. Xuất lại [năm PNG](../docs/05-bao-cao/hinh-anh/so-do/) lần lượt 3× cho bốn SD và 2× cho ERD, viền 10. Giữ ER khái niệm 1,5×. Không thay ảnh UI, ứng dụng, dữ liệu hay bộ thử.

XeLaTeX với -no-pdf và xdvipdfmx, đối chiếu mã băm bản xuất và main.pdf. Không có Overfull, nhãn trùng, tham chiếu hoặc trích dẫn thiếu. Còn 14 thông báo Underfull và cảnh báo babel thiếu mẫu ngắt từ tiếng Việt. Đã xem bố cục toàn bộ trang qua ảnh tổng quan, mở riêng các trang trọng điểm và xem từng ảnh nguồn. Chi tiết ở [sổ trực quan](KIEM_TRA_TRUC_QUAN_PDF.md).

Bộ gốc chạy lại bằng Node.js 26.14.0 và Edge ẩn trên bản sao tạm, cổng 3002, `node tests/chay-test-luat.js`, mã thoát 0, [62/62 đạt](G3_KET_QUA_62_CA.txt). Năm ca BS giữ kết quả lịch sử G1, không chạy lại. Không suy ra hiệu năng.

## Hồi quy P0 và P1

Mã bám theo mục 4–5 của [kế hoạch](TIEN_DO_HOAN_THIEN_BAO_CAO.md). Đạt về tài liệu nghĩa là mô tả phù hợp với bằng chứng được nêu. Chưa kiểm tra động mọi nhánh của phần mềm. Tệp của từng chương nằm trong [chapters](chapters/), theo số 00–06. Các tệp pl_a, pl_b, pl_c, pl_e tương ứng A–B, C, D, E.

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

## Sáu hạng mục P2

|Mã|Vị trí in|Tệp|Kết quả|Xử lý và giới hạn|
|---|---|---|---|---|
|P2-01|Bìa, i–ii, tr.4, Bảng 6.2 tr.157|00, 01|Đạt|Đối chiếu bốn tên và MSSV, rút gọn nhiệm vụ, tách cảm ơn và mở đầu. Hai phiếu bàn 12 chỉ ra rủi ro nhầm số lượng. Đã sửa thụt lề và dòng lẻ.|
|P2-02|Bảng 2.4–14 tr.27–49, A.1 tr.159|02, pl_a|Một phần|Luật thành longtable có đầu lặp. Sửa nhánh A/E, phân biệt cảnh báo khác khu và từ chối. NV01 cùng tiêu đề. Cần rà độc lập mọi nhánh ngắn.|
|P2-03|H.3.6–21 tr.58–80, H.4.2 tr.93|03, 04, preamble, SD_TuanTu, ERD|Một phần|Xoay hình rộng trong khung A4, tách bốn hình BCE, nêu ý nghĩa thao tác. Các hình dày cần bản phóng to. Chưa in thật.|
|P2-04|H.4.3–22 tr.107–125|04|Đạt ở mức tài liệu|Bổ sung điều kiện thao tác và giới hạn cho 20 hình, phóng vùng chuyển khoản ở H.4.16. Không dùng ảnh để suy ra nút 0đ. Không chụp lại.|
|P2-05|Bảng 1.4 tr.7 và 5.2 tr.133, H.5.1 tr.148, nguồn tr.158|01, 04, 05, 06|Đạt|Đặt câu dẫn trong Bảng 5.2 vừa một trang. Phóng dòng kết quả theo kích thước ảnh gốc. Tách nguồn kỹ thuật và gắn trích dẫn, kiểm tra URL ngày 17/12/2026.|
|P2-06|Toàn bản, E.2 tr.195–197|00–06, pl_a, pl_b, pl_e, preamble|Một phần|Chuẩn hóa khoảng giảm, bớt khẳng định tuyệt đối, sửa liên kết, nhãn trùng, giãn cột thử, dời phần đo sang tr.198. Đã rà bố cục, chưa hiệu đính từng câu và xác nhận trên giấy.|

### Đối chiếu nhận xét cũ

- Đã xử lý các sai lệch R4, R10, R11 và việc đặt chi tiết cài đặt vào lớp phân tích. G3 còn bắt được 303 trong H.3.9 và công thức phụ thu tr.58–59. Đây là các lỗi ảnh hưởng trực tiếp đến lập luận.
- Không áp dụng đề nghị thêm Choice ở H.3.5 hoặc sửa dấu chấm tại 4.6 vì ảnh hiện tại không có hai lỗi đó. Lesson 4 tr.7 có khoảng bản số. Khu tùy chọn khác khóa phân công.
- H.2.10 chỉ hợp lý khi đọc UC13 theo phạm vi hoàn tất chế biến. Không phát lời mời nhận món cho mọi lần đổi trạng thái. Nên giải thích điều này khi trình bày. Ở mô hình tổng quát, cần đọc quan hệ vai trò cùng các hình chi tiết, tránh suy ra Quản lý luôn có mọi quyền của Phục vụ.
- Ưu tiên cao khi bảo vệ là chỉ rõ dữ liệu nào làm thay đổi quyết định thu tiền. Ưu tiên vừa là đọc đường nối SD và phân biệt mã thử trực tiếp với bước chuẩn bị. Các điểm chưa đủ chứng cứ vẫn để mở.

### Đánh giá theo chương và phụ lục

|Phần|Kết luận sau sửa|
|---|---|
|C1|Phân biệt giả định và tài liệu sản phẩm. Phiếu mẫu chỉ minh họa rủi ro thất lạc.|
|C2|Bảng luật và điểm rẽ giúp tra điều kiện. Số bảng quyết định và danh mục UC hiện là 2.5 và 2.6.|
|C3|Giải thích được trách nhiệm và trạng thái. Cần dùng bản phóng to khi chiếu các SD dài.|
|C4|Đường FK dễ đọc hơn. Kiểm tra SQLite cho 14 khóa đơn, ba khóa ghép, 31 CHECK và ba chỉ mục riêng. Chưa xác minh từng nhánh HTTP bằng yêu cầu thật.|
|C5|Có lệnh tái lập bộ thử và mã minh họa. Hình 5.1 vẫn là ảnh lịch sử.|
|C6|Kết luận giới hạn theo tình huống, giữ tỷ lệ của nhóm.|
|A|12 luồng bổ sung. NV01 cùng tiêu đề. NV12 có năm mức dù chú thích UI rút gọn.|
|B|16 UC ngắn. Không coi bảng tóm tắt là đặc tả đủ mọi ngoại lệ.|
|C|17 bảng. Phân biệt cột dự phòng với tiền thu. Chưa soát thủ công toàn bộ diễn giải NULL, mặc định và UNIQUE.|
|D|62 mã gốc và 5 BS tách riêng. Không lấy số lượng thay độ phủ.|
|E|E.1 có V1–13, R1–11, D1–15, P1–7 và 36 lá. T12, 15, 16, 20, 22 là giới hạn, T23 nằm ở khôi phục. E.2 phân biệt hành vi thử và tiền đề. UC12 có nhiều mã do vừa sửa vừa hủy.|

## Nhận xét theo 24 tiêu chí

Số trang nhóm 36 tính từ bìa tệp main (7).pdf. Nhận xét chỉ so sánh tài liệu, không suy ra độ tin cậy của phần mềm nhóm 36.

|Tiêu chí|Nhóm 4 sau sửa|Đối chiếu nhóm 36|
|---|---|---|
|1. Bài toán|Theo lượt giúp giải thích bàn ghép và gọi thêm.|Mẫu tr.11 và 89 có thêm đặt bàn. Không đưa vào phạm vi nhóm 4.|
|2. Khảo sát|Hai phiếu giúp thấy vì sao phải giữ mã lần gọi. Yếu ở bằng chứng thực địa.|Tr.35 nối vật chứng với vấn đề cụ thể, đáng học cách lập luận.|
|3. Yêu cầu|Tách R, D, P và tình huống. Mã nhiều, cần E để tra.|Mẫu gom khảo sát và yêu cầu trong chương đầu, thuận đọc theo vấn đề.|
|4. BFD|9 nhánh và 36 lá đủ đối chiếu, chữ nhỏ.|Chưa đủ căn cứ chấm hơn kém riêng BFD từ mục lục mẫu.|
|5. Hoạt động|18 hình. Cần nhấn mạnh đơn vị một dòng trong NV05.|Tr.89 đưa khách đã đặt vào luồng tiếp đón, khác giả định.|
|6. UC|Các vai trò chuyên biệt giải thích quyền. UC tổng quát phải đọc cùng hình chi tiết.|Mẫu tr.55 có chuyển/gộp, tên gần nhưng điều kiện không tương đương.|
|7. Đặc tả|Tám ca dài, 16 ca ngắn. Nên thử đọc từ nhánh lỗi tới bước trở lại.|Tr.61 và 71 dùng cùng khuôn bảng, mô tả thanh toán chi tiết hơn theo bước.|
|8. Trạng thái|R4, R11, P7 tách bạch. Thiếu quyết định đóng lượt rỗng.|Tr.103 có đóng không thu tiền. Đó là lựa chọn riêng của mẫu.|
|9. ER|Mô hình tổng thể và bảng bảy vai trò, cần phóng to.|Mẫu tách liên kết nhân viên, mục lục tr.7 dẫn tr.130 in. Dễ đọc từng cụm.|
|10. Kiến trúc|Phân biệt tầng phụ thuộc và nút triển khai.|Mẫu tập trung thiết kế ở C3. Nhóm 4 cần chỉ rõ đường sang C4.|
|11. BCE|Phân trách nhiệm theo ca và ánh xạ tệp.|Tr.131 tra cứu lớp theo bảng. Không đủ căn cứ xác nhận cùng cách phân BCE.|
|12. Tuần tự|Chín ca, có nhánh từ chối. Một số kích hoạt rất ngắn.|Tr.121 dành phần lớn trang cho thanh toán, ghi chú sát hình.|
|13. Lớp|H.3.8 liệt kê dữ liệu, bốn hình còn lại theo cộng tác.|Tr.131 tách thuộc tính và phương thức thành cột, tiện đọc tên.|
|14. Chuyển đổi|Đối chiếu số cột và các cặp FK với SQLite.|Mẫu tr.151 cho phép theo dõi một số cột đến UC.|
|15. Chuẩn hóa|Nêu phản ví dụ giá lịch sử và dữ liệu tính sẵn. Tránh kết luận mọi bảng đạt 3NF.|Không suy ra 3NF chỉ từ từ điển tr.151 của mẫu.|
|16. Vật lý|CHECK, chỉ mục và giới hạn một giao dịch ghi được giải thích.|Mẫu có hóa đơn thay thế tr.151, 171. Nhóm 4 khóa hóa đơn đã thu.|
|17. Giao diện|20 hình với tình huống, chưa có ảnh riêng miễn phí.|Mẫu dùng mã màn hình trong A.1, tiện truy vết độc lập với số hình.|
|18. Giao thức|HTTP ghi, tin báo để đọc lại. Không suy diễn bảo đảm giao tin.|Không đủ bằng chứng so sánh mức phủ sự kiện phía mẫu.|
|19. Cài đặt và thử|Có thể chạy lại bộ gốc. Cần thêm số đo.|Tr.186, 194 nêu thao tác và số đo phi chức năng rõ hơn.|
|20. Truy vết|Hai bảng E nối từ vấn đề đến mã và kiểm thử. Phải tra qua UC.|A.1 mẫu tr.197 gọn hơn khi truy từ luật đến ca thử.|
|21. Nhất quán|Tìm được sai khác ở E6a và PhuThu, đã sửa.|Không kiểm chứng mã mẫu, chỉ đối chiếu mô tả trong PDF.|
|22. Trình bày|Đầu trang và liên kết rõ. Cần xoay hoặc dùng bản lớn khi đọc ER.|Mẫu tr.121 thuận đọc hình đứng, tr.71 có hàng dài dày chữ.|
|23. Trung thực|Tách mô phỏng, thử chức năng và mục tiêu chưa đo.|Học cách ghi giới hạn từng phép đo ở tr.194.|
|24. Bảo vệ|Có thể lần từ R4 qua H.3.16 đến TC-R04. Nên demo thêm thanh toán một phần.|Mẫu gắn ví dụ số với luồng. Không lấy số ca của mẫu làm thước đo chất lượng.|

### Điểm tham khảo và giới hạn

Đây là trọng số đề xuất của người phản biện, không phải rubric chính thức MI3120. Khảo sát và yêu cầu 16/20 do thiếu xác minh thực địa. Mô hình phân tích 25/30 do hình dày và một số nhánh chưa được xác minh độc lập. Thiết kế 18/20 nhờ đối chiếu CSDL và phân quyền, còn giới hạn lịch sử. Kiểm thử và truy vết 16/20 do thiếu số đo và một số ca mới có bằng chứng gián tiếp. Trình bày và khả năng giải thích 8/10 do phải tra bản phóng to. **Tổng 83/100**, chưa tính phần trình bày trực tiếp.

### Cần xác nhận trước khi nộp

- Xác nhận thông tin giảng viên, học kỳ, họ tên và tỷ lệ đóng góp với hồ sơ nhóm. Không thay số liệu khi chưa có căn cứ.
- In thử tr.58, 70, 76, 93, 120 và 196 đúng tỷ lệ. Dùng [bản sơ đồ phóng to](SO_DO_IN_A4.pdf) khi cần. Đây là tài liệu hỗ trợ, không ghép vào báo cáo.
- Giữ giả định khảo sát nếu không có biên bản. Nếu muốn công bố hiệu năng, cần ghi thiết bị, mạng, thời điểm đầu cuối, số lần và phân bố kết quả.
- Chốt với người phụ trách nghiệp vụ về lượt không còn món tính tiền. Không dùng P7 thay cho khách ra về bình thường. Thử thêm Chờ hủy đơn độc, chỉ có lịch ca sau và hóa đơn qua ca.
- Kiểm tra lại phông, màu và mép đóng quyển trên máy in dự kiến. Chưa đối chiếu độc lập mọi thông tin xuất bản sách hoặc từng phép đo kích thước nút.


## Câu hỏi bảo vệ

1. **Vì sao cần quản lý lượt bên cạnh bàn?** Một lượt dùng nhiều bàn và có thể đổi bàn. Phiếu và hóa đơn phải theo lượt để không mất giao dịch khi đổi chỗ.
2. **Căn cứ nào cho 30 bàn?** Đó là cấu hình mô phỏng trong dữ liệu mẫu. Muốn suy rộng cần biên bản, khung giờ quan sát và số lượt thực tế.
3. **Tại sao có 36 lá nhưng chỉ 24 UC?** Lá mô tả việc hệ thống làm, UC diễn tả mục tiêu của tác nhân. Ví dụ UC21 dùng nhiều chức năng tổng hợp.
4. **Vì sao thiếu UC23?** Quản trị nhóm thực đơn không thuộc phạm vi hiện tại. Giữ mã cũ giúp bảo toàn truy vết.
5. **Khi nào dùng include?** Khi hành vi được bao gồm là phần bắt buộc của luồng đang xét. Mũi tên từ ca cơ sở tới hành vi dùng chung.
6. **Gom đồ uống là quan hệ gì?** Quầy có thể xem theo bàn mà không gom. Hành vi tùy chọn mở rộng Xem hàng đợi tại bước chọn chế độ.
7. **Tại sao không dùng Join ở NV05?** Một lần xét một dòng với một nơi chế biến. Merge nhận nhánh đã chọn. Join có thể đợi một nhánh không bao giờ chạy.
8. **Quầy có bắt đầu nấu không?** Không. Đồ uống đi từ DaDat sang SanSang. Bếp có thêm thao tác bat-dau.
9. **Món đang nấu bị yêu cầu hủy thì sao?** Chuyển ChoHuy. Nếu từ chối, trở lại DangChuanBi, giữ mốc bắt đầu nấu. Xem TC-HUY-08.
10. **Vì sao tạm tính không có Chờ hủy mà R4 vẫn chặn?** R3 lọc tiền, R4 kiểm tra công việc chưa xong. Hủy có thể bị từ chối.
11. **Tất cả dòng bị hủy thì sao?** Không có DaPhucVu nên UC18 từ chối. Quy trình đóng bình thường cho lượt đó vẫn cần quyết định nghiệp vụ.
12. **Tổng bằng 0 có vi phạm R4?** Có thể đã phục vụ món và được duyệt giảm 100%. R4 kiểm dòng, R10 kiểm giảm. Xác nhận miễn phí không tạo ThanhToan.
13. **Thu ngân tự giảm 100% được không?** Không. Quản lý duyệt trên sự cố. Thu ngân chỉ áp dụng mức cố định hợp lệ trước khoản thu đầu.
14. **Khách xem thêm thực đơn có làm mất hóa đơn không?** Không. R11 cần phiếu mới gửi thành công và chưa có khoản thu. Nếu chưa có hóa đơn thì bỏ qua bước hủy.
15. **Đưa 100.000đ cho hóa đơn 228.000đ có bị từ chối?** Có thể ghi một khoản 100.000đ, còn 128.000đ. Sau khoản đầu không thể mở lại lượt bằng R11.
16. **Tiền dư được ghi thế nào?** Tiền mặt chỉ ghi tối đa số còn lại, phần dư là TienThua. Chuyển khoản vượt số dư bị từ chối.
17. **Vì sao UC19 chưa giải phóng bàn?** UC19 tất toán. UC20 đóng lượt, chuyển sang chờ dọn. UC09 xác nhận dọn xong mới trả về Trống.
18. **P7 có thể thay UC20 thường không?** P7 là ngoại lệ khách bỏ về, chỉ Quản lý ghi lý do khi chưa thu. BoVe khác DaDong và không tạo doanh thu.
19. **Nhận bàn giao có được mở bàn khác khu?** Không. MaNV phụ trách đổi theo lượt, quyền ghi còn xét khu trực. Xem TC-R07-01.
20. **Vì sao STT là khóa bộ phận?** STT lặp giữa các phiếu. Cặp MaOrder và STT mới định danh được dòng. Gồm là liên kết nhận dạng.
21. **Bản số hóa đơn và khoản thu?** Mỗi khoản thuộc một hóa đơn. Hóa đơn có từ 0 đến nhiều khoản khi mới lập, miễn phí hoặc trả nhiều đợt.
22. **Phân công không có khu có mất khóa không?** Không. Khóa là nhân viên, ca và ngày. MaKV tùy chọn.
23. **Tại sao 27 FK nhưng 29 dòng?** Hai FK ghép tham chiếu dòng món qua MaOrder và STT. Mỗi ràng buộc này thêm một dòng ánh xạ.
24. **Giá thực đơn thay đổi có vi phạm 3NF?** Giá danh mục hiện tại và giá bán tại lúc gọi là hai sự kiện khác nhau. MaMon không xác định giá bán của mọi lần gọi.
25. **Có thể khẳng định toàn bộ đạt 3NF?** Cần xét mỗi phụ thuộc không tầm thường và các khóa ứng viên. TongTien lưu sẵn từ TamTinh và GiamGia cần kiểm soát cập nhật. PhuThu chưa tham gia tính.
26. **Tại sao A–B–A mất lịch sử?** Khóa MaLuot và MaBan chỉ giữ một khoảng cho mỗi cặp. Muốn lưu từng lần cần thêm định danh lần sử dụng.
27. **Màn hình có được tự quyết định mở bàn?** Boundary nhận lựa chọn, Control kiểm tra quyền và sức chứa, Entity biểu diễn bàn và lượt. Máy chủ kiểm tra lại khi ghi.
28. **Tại sao không tìm thấy phương thức cùng tên thông điệp?** Sơ đồ phân tích giao trách nhiệm. Bảng 4.3 chỉ ra mô-đun hiện thực, có thể dùng truy vấn thay phương thức của lớp.
29. **BEGIN IMMEDIATE bảo đảm gì?** Xin quyền ghi sớm. Không thay thế kiểm tra trạng thái kỳ vọng khi người dùng đã mở biểu mẫu từ trước.
30. **Trả về đối tượng lỗi có rollback không?** Không tự động. Với better-sqlite3 cần phân biệt thoát bình thường và ngoại lệ. Phải xem có lệnh ghi nào trước chỗ trả về.
31. **Mất tin Socket.IO thì sao?** Đọc lại dữ liệu qua HTTP. Chu kỳ dự phòng năm giây không chứng minh đạt mục tiêu đồng bộ hai giây.
32. **Vì sao UC21 khác UC24?** UC21 theo khoản cuối của hóa đơn đã tất toán. UC24 theo khoản thu trong ca và phạm vi người thu. Hóa đơn miễn phí không có hàng để JOIN.
33. **Ca hiện tại xác định ra sao?** UC24 lấy ngày hiện tại và ca tương ứng, có nới giờ cho demo. Không trình bày như bộ lọc kỳ tùy chọn.
34. **Truy ngược một lỗi tính tiền bằng cách nào?** Từ E.1 tìm R4 và NV13, theo UC18 sang E.2, Hình 3.16, order.js, TC-R04 và BS-R4. Kiểm từng điều kiện thay vì chỉ đếm mã.
35. **62/62 chứng minh điều gì?** Các khẳng định đã viết trong bộ thử đều đạt ở lần chạy đó. Cần đo đa thiết bị và thử giới hạn còn thiếu trước khi kết luận về vận hành.

### Đối chiếu bổ sung sau khi xuất PDF

Đối chiếu theo thứ tự bảng và cột trong SQLite tạo từ schema.sql trên bộ nhớ với 106 dòng dữ liệu Phụ lục C. Tên cột, kiểu, dấu khóa chính, NOT NULL và mặc định khớp theo khai báo. Bốn cột UNIQUE là KhuVuc.TenKV, Ban.SoBan, TaiKhoan.MaNV và DanhMuc.TenDM. Chỉ mục duy nhất có điều kiện trên LuotPhucVu_Ban.MaBan chỉ xét DenLuc IS NULL. Kiểm tra này không chứng minh mọi mô tả nghiệp vụ trong từ điển.

Danh mục hình gồm 68 nhãn, tương ứng 47 sơ đồ thực dùng, 20 ảnh UI và một ảnh kiểm thử. BFD_nhap.drawio không được tính. Bản chính có 216 trang, tệp hỗ trợ in phóng to riêng có 77 trang. Không sử dụng số trang làm thước đo chất lượng.


## G4 · Phản biện tạm thời ngày 17/12/2026

Chưa đủ căn cứ chốt điểm. Không sử dụng 8,3 làm mốc. Không có rubric chính thức trong phần tài liệu đã kiểm. Số trang mẫu tính từ bìa. So sánh dựa trên nội dung trích và các trang chọn lọc, chưa thẩm định toàn bộ mẫu.

|Tiêu chí|Nhóm 4 và việc cần làm|Nhóm 36|
|---|---|---|
|1. Bài toán|Theo lượt giải thích đổi và ghép bàn. Cần quyết định lượt rỗng.|Tr.89 có nhánh đặt trước, nằm ngoài phạm vi nhóm 4.|
|2. Khảo sát|D12 ghi mô phỏng. Cần biên bản trước khi suy rộng.|Tr.35 gắn hạn chế với sơ đồ giấy, đáng học cách dẫn chứng.|
|3. Yêu cầu|Bảng 2.3 có mốc đo. E.1 nay có số liệu cục bộ.|Tr.194 ghi chỉ tiêu và phạm vi mẫu rộng hơn.|
|4. BFD|XML có 45 cạnh, 36 lá. Chưa xác nhận nghĩa mọi liên kết.|Chưa xác định được hình tương đương trực tiếp.|
|5. Hoạt động|Đã sửa vòng lặp và danh sách rỗng A.9. Cần kiểm logic guard còn lại.|Tr.89 cho thấy nhiều vai trong một luồng.|
|6. Sơ đồ UC|UC13 chỉ bảo vệ được include khi phạm vi tới sẵn sàng.|Tr.41–42 dùng để đối chiếu cách nêu vai trò.|
|7. Đặc tả|Bảng 2.11 và 2.14 có điểm tiếp tục cụ thể. Chưa duyệt hết B.1.|Mẫu tập trung đặc tả ở mục 2.3.|
|8. Trạng thái|Hình 3.4 và thử 0đ khớp. Còn cần lập chỉ mục ca thử theo cạnh.|Tr.102 có lập hóa đơn thay thế, không áp vào R11.|
|9. ER|Hình 3.6 dày, khó đọc tên thuộc tính khi in. Cần tách vùng chủ đề.|Tr.103 là điểm tra mô hình, không dùng làm chuẩn ký pháp Chen.|
|10. Kiến trúc|Hình 3.7 và 4.1 có mục đích riêng. Chưa duyệt mọi mũi tên.|Tr.106 và 175 nối thiết kế với cài đặt.|
|11. BCE|Có thể tra trách nhiệm từ UC. Cần so tên từng thao tác với SD.|Tr.131 tiện tra theo cột lớp và phương thức.|
|12. Tuần tự|Hình 3.17 đã tách tên hai UC. Hình 3.15 khó đọc khi thu nhỏ.|Tr.121 tách rõ đối tượng lập hóa đơn và điều khiển.|
|13. Lớp|Hình 3.8 cần xoay khi đọc. Nên thêm các hình con theo cụm.|Tr.131 có bảng chữ hỗ trợ đọc chi tiết.|
|14. Quan hệ|Phụ lục C có khóa ghép và FK. Cần xác nhận vai trò của từng FK ghép.|Tr.151 cho thấy cách ghi mục đích FK tại dòng.|
|15. Chuẩn hóa|Đã giới hạn 3NF và xét riêng tiền mặt. Chưa lập phủ tối thiểu.|Không tìm được cụm phụ thuộc hàm trong văn bản trích, chưa kết luận thiếu.|
|16. Vật lý|Kiểm 106 cột bằng SQLite. Hình 4.2 vẫn khó đọc đường dài.|Tr.151 tra được cột của hóa đơn thay thế.|
|17. Giao diện|4.16 minh họa thu thường. Thiếu ảnh xác nhận 0đ.|Mục 3.5 là điểm tra thiết kế giao diện.|
|18. Giao thức|Chương 4 tách lịch 5 và 30 giây. Còn thử các tổ hợp mã lỗi.|Tr.175 và 193 đề cập Socket, cần xét môi trường đo riêng.|
|19. Kiểm thử|62 ca gốc và 11 ca G4 tách riêng. Ba lần đo là mẫu nhỏ.|Tr.186 có đầu vào biên, tr.194 có nhiều tổ hợp đo.|
|20. Truy vết|D và E chứa đủ 62 mã. Còn xác minh assertion cho từng liên kết.|Tr.197–198 có phần truy vết.|
|21. Nhất quán|UC25 sửa theo index.ejs. Còn rà các quyền khi bàn giao khác khu.|Không có mã nguồn nhóm 36 để so mức khớp thực thi.|
|22. Hình thức|Bản số và chữ trên SD còn nhỏ. Kiểm giấy là điều kiện mở.|Tr.131 dùng bảng thay cho việc chỉ đọc hình.|
|23. Trung thực|Tách rõ khảo sát mô phỏng và đo trên cùng máy.|Tr.194 đáng tham khảo cách công bố giới hạn.|
|24. Bảo vệ|Có kịch bản 12 phút. Cần diễn tập có bấm giờ.|Mục 4.2 kể theo một ca phục vụ.|

### Kết luận theo rủi ro

- Cao khi bảo vệ nghiệp vụ. Không dùng P7 để giải quyết mọi lượt không có món tính tiền. Quyết định đóng lượt rỗng còn thiếu. Không dùng kết quả truy vấn người nhận ca sau làm bằng chứng có quyền ghi mọi khu.
- Trung bình khi đọc bản in. Hình 3.6, 3.8, 3.15 và 4.2 cần đối chiếu ở kích thước thật. Sơ đồ phóng to hỗ trợ tra cứu, không giải quyết chữ nhỏ trên bản chính.
- Đối chiếu nhận xét cũ. Mục 4 về UC13 cần phân biệt đích sẵn sàng với một thao tác bắt đầu. Mục 6 về NV05 không áp Join khi chọn đúng một nhánh. Mục 11 về thiếu mã đã lỗi thời ít nhất với D4 và D12. Mục 10 về độ khớp SD và lớp còn mở.
- Chỉ nên dùng để diễn tập. Trước khi nộp cần duyệt các bảng và mô hình còn mở trong [hồ sơ](KIEM_DINH_CHI_TIET_UML_G4.md), rà hết trang và kiểm nguồn khảo sát.

## Kết luận cập nhật · 17/12/2026

Bản 215 trang, SHA-256 bda66823080ec47c4d4eedcd98f8a73a9668e3f6a3e2f21ea38165483e6be0f8. Đã hoàn tất rà bố cục qua so ảnh và mở lại các trang thay đổi. Xem [trạng thái A–I](TIEN_DO_HOAN_THIEN_BAO_CAO.md). Chưa chốt điểm cho 36 mã.

Bằng chứng mới ở trang in 150 thay đổi đánh giá tiêu chí 19–21. [BS-KV](G4_BAN_GIAO_HTTP.txt) kiểm tra quyền ghi sau chuyển người phụ trách. Người nhận khác khu bị chặn, người giao còn trực đúng khu vẫn ghi được. Quy tắc khu vực hoạt động nhưng có nguy cơ người nhận ca không thể xử lý lượt. Cần quyết định nghiệp vụ về lịch trực và cảnh báo khi giao. Ví dụ giao thức trang 101 đã được chạy với hai kết quả JSON. Thử 409 dùng cờ hết hàng đặt trực tiếp trong CSDL tạm, không xác minh giao diện Quầy trong ca này.

Đề nghị dùng bản này để tập bảo vệ, giữ mở nghiệm thu bản in, nguồn khảo sát, điều kiện đóng lượt rỗng và các chi tiết UML còn thiếu chứng cứ.
