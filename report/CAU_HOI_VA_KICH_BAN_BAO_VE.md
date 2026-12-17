# Bảo vệ MI3120 · Nhóm 4

## 45 câu hỏi để luyện tập

Câu 1–35 kế thừa bộ phản biện G3 và bổ sung chỗ tra cứu. Khi trả lời, nêu điều kiện trước rồi minh họa bằng một lượt bàn cụ thể. Đường dẫn mã nguồn tính từ src hoặc src/routes.

1. **Vì sao cần quản lý lượt bên cạnh bàn?** Một lượt dùng nhiều bàn và có thể đổi bàn. Phiếu và hóa đơn phải theo lượt để không mất giao dịch khi đổi chỗ. *Tra Hình 3.1–2.*

2. **Căn cứ nào cho 30 bàn?** Đó là cấu hình mô phỏng trong dữ liệu mẫu. Muốn suy rộng cần biên bản, khung giờ quan sát và số lượt thực tế. *Tra database/seed.sql.*

3. **Tại sao có 36 lá nhưng chỉ 24 UC?** Lá mô tả việc hệ thống làm, UC diễn tả mục tiêu của tác nhân. Ví dụ UC21 dùng nhiều chức năng tổng hợp. *Tra Hình 2.1, E.1.*

4. **Vì sao thiếu UC23?** Quản trị nhóm thực đơn không thuộc phạm vi hiện tại. Giữ mã cũ giúp bảo toàn truy vết. *Tra Phụ lục B.*

5. **Khi nào dùng include?** Khi hành vi được bao gồm là phần bắt buộc của luồng đang xét. Mũi tên từ ca cơ sở tới hành vi dùng chung. *Tra Bảng 2.11.*

6. **Gom đồ uống là quan hệ gì?** Quầy có thể xem theo bàn mà không gom. Hành vi tùy chọn mở rộng Xem hàng đợi tại bước chọn chế độ. *Tra UC13 A2b.*

7. **Tại sao không dùng Join ở NV05?** Một lần xét một dòng với một nơi chế biến. Merge nhận nhánh đã chọn. Join có thể đợi một nhánh không bao giờ chạy. *Tra Hình 2.4.*

8. **Quầy có bắt đầu nấu không?** Không. Đồ uống đi từ DaDat sang SanSang. Bếp có thêm thao tác bat-dau. *Tra bep-quay.js 95–99.*

9. **Món đang nấu bị yêu cầu hủy thì sao?** Chuyển ChoHuy. Nếu từ chối, trở lại DangChuanBi, giữ mốc bắt đầu nấu. Xem TC-HUY-08. *Tra UC12 A4a.*

10. **Vì sao tạm tính không có Chờ hủy mà R4 vẫn chặn?** R3 lọc tiền, R4 kiểm tra công việc chưa xong. Hủy có thể bị từ chối. *Tra order.js · giaoDichYeuCauThanhToan.*

11. **Tất cả dòng bị hủy thì sao?** Không có DaPhucVu nên UC18 từ chối. Quy trình đóng bình thường cho lượt đó vẫn cần quyết định nghiệp vụ. *Tra UC18.*

12. **Tổng bằng 0 có vi phạm R4?** Có thể đã phục vụ món và được duyệt giảm 100%. R4 kiểm dòng, R10 kiểm giảm. Xác nhận miễn phí không tạo ThanhToan. *Tra UC19 A4a.*

13. **Thu ngân tự giảm 100% được không?** Không. Quản lý duyệt trên sự cố. Thu ngân chỉ áp dụng mức cố định hợp lệ trước khoản thu đầu. *Tra UC17, UC19 A3a.*

14. **Khách xem thêm thực đơn có làm mất hóa đơn không?** Không. R11 cần phiếu mới gửi thành công và chưa có khoản thu. Nếu chưa có hóa đơn thì bỏ qua bước hủy. *Tra order.js · giaoDichGuiPhieu.*

15. **Đưa 100.000đ cho hóa đơn 228.000đ có bị từ chối?** Có thể ghi một khoản 100.000đ, còn 128.000đ. Sau khoản đầu không thể mở lại lượt bằng R11. *Tra Hình 4.16, Bảng 2.14.*

16. **Tiền dư được ghi thế nào?** Tiền mặt chỉ ghi tối đa số còn lại, phần dư là TienThua. Chuyển khoản vượt số dư bị từ chối. *Tra thu-ngan.js · giaoDichThu.*

17. **Vì sao UC19 chưa giải phóng bàn?** UC19 tất toán. UC20 đóng lượt, chuyển sang chờ dọn. UC09 xác nhận dọn xong mới trả về Trống. *Tra Hình 3.17.*

18. **P7 có thể thay UC20 thường không?** P7 là ngoại lệ khách bỏ về, chỉ Quản lý ghi lý do khi chưa thu. BoVe khác DaDong và không tạo doanh thu. *Tra Hình A.10.*

19. **Nhận bàn giao có được mở bàn khác khu?** Không. MaNV phụ trách đổi theo lượt, quyền ghi còn xét khu trực. Xem TC-R07-01. *Tra UC05, Hình A.12.*

20. **Vì sao STT là khóa bộ phận?** STT lặp giữa các phiếu. Cặp MaOrder và STT mới định danh được dòng. Gồm là liên kết nhận dạng. *Tra Hình 3.6.*

21. **Bản số hóa đơn và khoản thu?** Mỗi khoản thuộc một hóa đơn. Hóa đơn có từ 0 đến nhiều khoản khi mới lập, miễn phí hoặc trả nhiều đợt. *Tra C.16–17.*

22. **Phân công không có khu có mất khóa không?** Không. Khóa là nhân viên, ca và ngày. MaKV tùy chọn. *Tra C · PhanCong.*

23. **Tại sao 27 FK nhưng 29 dòng?** Hai FK ghép tham chiếu dòng món qua MaOrder và STT. Mỗi ràng buộc này thêm một dòng ánh xạ. *Tra schema.sql.*

24. **Giá thực đơn thay đổi có vi phạm 3NF?** Giá danh mục hiện tại và giá bán tại lúc gọi là hai sự kiện khác nhau. MaMon không xác định giá bán của mọi lần gọi. *Tra R9, C.13.*

25. **Có thể khẳng định toàn bộ đạt 3NF?** Cần xét mỗi phụ thuộc không tầm thường và các khóa ứng viên. TongTien lưu sẵn từ TamTinh và GiamGia cần kiểm soát cập nhật. PhuThu chưa tham gia tính. *Tra Chương 4 · chuẩn hóa.*

26. **Tại sao A–B–A mất lịch sử?** Khóa MaLuot và MaBan chỉ giữ một khoảng cho mỗi cặp. Muốn lưu từng lần cần thêm định danh lần sử dụng. *Tra UC08, C.11.*

27. **Màn hình có được tự quyết định mở bàn?** Boundary nhận lựa chọn, Control kiểm tra quyền và sức chứa, Entity biểu diễn bàn và lượt. Máy chủ kiểm tra lại khi ghi. *Tra Hình 3.9.*

28. **Tại sao không tìm thấy phương thức cùng tên thông điệp?** Sơ đồ phân tích giao trách nhiệm. Bảng 4.3 chỉ ra mô-đun hiện thực, có thể dùng truy vấn thay phương thức của lớp. *Tra Hình 3.18–21.*

29. **BEGIN IMMEDIATE bảo đảm gì?** Xin quyền ghi sớm. Không thay thế kiểm tra trạng thái kỳ vọng khi người dùng đã mở biểu mẫu từ trước. *Tra Chương 4 · giao dịch.*

30. **Trả về đối tượng lỗi có rollback không?** Không tự động. Với better-sqlite3 cần phân biệt thoát bình thường và ngoại lệ. Phải xem có lệnh ghi nào trước chỗ trả về. *Tra order.js · giaoDichChuyenBan.*

31. **Mất tin Socket.IO thì sao?** Đọc lại dữ liệu qua HTTP. Chu kỳ dự phòng năm giây không chứng minh đạt mục tiêu đồng bộ hai giây. *Tra public/js/realtime.js.*

32. **Vì sao UC21 khác UC24?** UC21 theo khoản cuối của hóa đơn đã tất toán. UC24 theo khoản thu trong ca và phạm vi người thu. Hóa đơn miễn phí không có hàng để JOIN. *Tra nghiep-vu/bao-cao.js.*

33. **Ca hiện tại xác định ra sao?** UC24 lấy ngày hiện tại và ca tương ứng, có nới giờ cho demo. Không trình bày như bộ lọc kỳ tùy chọn. *Tra thu-ngan.js 149–178.*

34. **Truy ngược một lỗi tính tiền bằng cách nào?** Từ E.1 tìm R4 và NV13, theo UC18 sang E.2, Hình 3.16, order.js, TC-R04 và BS-R4. Kiểm từng điều kiện thay vì chỉ đếm mã. *Tra Phụ lục E.*

35. **62/62 chứng minh điều gì?** Các khẳng định đã viết trong bộ thử đều đạt ở lần chạy đó. Cần đo đa thiết bị và thử giới hạn còn thiếu trước khi kết luận về vận hành. *Tra Hình 5.1, Phụ lục D.*

### Hỏi xoáy

36. **Có thể chỉ ra ca đồng hạng thực sự không?** G4 đặt lượt 2 và 3 cùng giờ vào, cùng mức 4. Kết quả là 2 rồi 3. Chưa bao phủ mọi mức. *Hình A.9, G4_BO_SUNG.txt.*

37. **Nếu chưa từng có hóa đơn thì R11 hủy gì?** Không có gì để hủy. Gửi thành công phiếu mới vẫn chuyển lượt về đang phục vụ. *G4, lượt 4.*

38. **Sao tổng quan chưa tăng khi đã thu 1.000 đồng?** Thu một phần chưa phát table:status. Trang tổng quan còn tải định kỳ 30 giây. *views/quan-ly/index.ejs, UC25.*

39. **Tại sao báo cáo kỳ có thể thiếu một hóa đơn đã tất toán?** JOIN với ThanhToan loại hóa đơn miễn phí không có đợt thu. *bao-cao.js, HD_TRONG_KY.*

40. **Hai khoản ở hai kỳ được tính thế nào?** Ví dụ hóa đơn 545.000 đồng nhận tiền lúc 11h và 18h. Chia kỳ lúc 15h thì kỳ sau nhận toàn bộ doanh thu hóa đơn. Tổng kết ca lại xét từng khoản. *G4_BO_SUNG.txt, UC24.*

41. **Bếp nhấn bắt đầu có báo món sẵn sàng không?** Chưa. Chỉ bước 6–7 của UC13 mới chuyển sẵn sàng và báo cho người phụ trách. *Bảng 2.11.*

42. **Ghi trạng thái mới nhưng dữ liệu vừa đổi thì sao?** Khi yêu cầu hủy mang trạng thái cũ Đã đặt mà dòng đã chuyển Đang chuẩn bị, giaoDichHuy trả lỗi doi. Cần xem lại trước khi yêu cầu hủy. *G4, dòng 4-1.*

43. **CHECK có chặn nhảy thẳng từ Đã đặt sang Đã phục vụ không?** CHECK chỉ xét giá trị mới thuộc miền. Thao tác xác nhận ở order.js yêu cầu trạng thái cũ SanSang. *Hình 3.3.*

44. **Nhận bàn giao có nghĩa là đang trực không?** Truy vấn chấp nhận người có lịch ca sau. Phải kiểm riêng quyền trên lượt và quyền theo khu. *ban-giao-ca.js, kiemNguoiNhan.*

45. **Sao không đóng luôn lượt toàn món hủy bằng miễn phí?** R4 chưa thỏa. Miễn phí dành cho hóa đơn có căn cứ giảm về 0. Cần quy định riêng cách đóng lượt rỗng. *UC18, UC19, Chương 6.*

## Kịch bản 12 phút

Phân vai theo Bảng 1 trang xviii của bản nhận được. Bốn thành viên vẫn giữ 25% mỗi người.

|Thời gian|Người trình bày|Lời dẫn và thao tác|
|---|---|---|
|0–2 phút|Vũ Thị Thanh Hằng|“Nếu khách đổi bàn, chúng ta tính tiền theo bàn cũ hay bàn mới?” Mở Hình 3.6, lần theo lượt, bàn, phiếu và dòng món. Nêu phạm vi mô phỏng.|
|2–5 phút|Trịnh Thị Thanh Loan|“Mã lượt giữ nguyên khi khách đổi chỗ.” Chọn bàn trống đủ ghế, mở cho hai khách. Gọi một món Bếp và một bia còn bán. Ghi số bàn, đọc lại giỏ và gửi.|
|5–8 phút|Hoàng Thị Thanh Thúy|Mở hai hàng đợi. Cho Bếp bắt đầu, Quầy báo sẵn sàng. Chỉ ra hai dòng cùng phiếu khác trạng thái. Mang bia, xác nhận phục vụ. Thử yêu cầu tính tiền khi Bếp còn làm. Hoàn tất món Bếp và xác nhận đã mang.|
|8–11 phút|Lê Thị Thùy Dung|Yêu cầu thanh toán lại, mở hóa đơn, đọc tổng T. Nếu T lớn hơn 1.000đ, thu 1.000đ tiền mặt, chỉ số dư T trừ 1.000đ. Giả lập nhận đủ phần còn lại, in xem trước, đóng lượt, chuyển sang Dọn bàn và xác nhận.|
|11–12 phút|Vũ Thị Thanh Hằng|Đối chiếu UC18 với E.2 và một ca R4. Chốt giới hạn khảo sát, độ trễ và lưu lịch sử A–B–A.|

### Chuẩn bị và demo ngoại lệ

Dùng bản sao demo và các phiên đăng nhập riêng. Chuẩn bị sẵn một lượt còn món Đang chuẩn bị, một lượt chờ thu chưa có khoản thu và một lượt được Quản lý duyệt giảm 100%. Kiểm tra trước giờ bảo vệ. Không chuyển tiền thật.

- **Hủy khi đang làm, khoảng 60 giây.** Phục vụ nhập lý do, chuyển sang Bếp kiểm tra Chờ hủy. Từ chối để trở lại Đang chuẩn bị. Chỉ mốc bắt đầu nấu và lịch sử. Nếu chọn đồng ý, kết thúc dòng và kiểm lại điều kiện R4.
- **Gọi thêm, khoảng 45 giây.** Ghi mã hóa đơn tạm. Xem thực đơn rồi quay lại, đối chiếu mã. Gửi thêm một món còn bán. Kiểm tra lượt mở lại, hóa đơn tạm bị hủy. Khi đã có khoản thu thì không dùng kịch bản này.
- **Miễn phí, khoảng 45 giây.** Chọn lượt đã giảm về 0, xác nhận miễn phí, kiểm trạng thái, rồi đóng riêng. Hình 4.16 chỉ minh họa thu thường.

### Nếu demo bị gián đoạn

1. Mất tin thì kiểm tra mã lượt và tải lại màn hình nhận. Chưa rõ khoản thu đã ghi hay chưa thì tra lịch sử trước khi bấm lại.
2. Nếu dữ liệu bị người khác thay đổi, đọc trạng thái mới và chuyển sang lượt dự phòng. Không đặt lại CSDL vận hành.
3. Nếu máy chủ dừng, dùng Hình 3.17, 4.16, 5.1 và nhật ký G4. Nói rõ đang trình bày bằng chứng đã lưu. Không tính đây là lần chạy trực tiếp.

### Những câu nên tránh

- “Đã khảo sát thực địa 30 bàn” khi mới có cấu hình mô phỏng.
- “Mọi lần cập nhật đều dưới hai giây” khi chưa đo trên các thiết bị vật lý.
- “62 ca đã phủ hết các UC” khi một số UC chỉ được dùng để chuẩn bị.
- “Lỗi nào cũng rollback” khi hàm có thể trả đối tượng lỗi sau ghi.
- “In hóa đơn là đã dọn bàn” vì còn UC20 và UC09.

## Tình huống hỏi thêm sau phần bàn giao

**Nếu tên người phụ trách đã đổi, vì sao người cũ còn ghi được và người mới lại bị chặn?**

Bàn giao đổi người chịu trách nhiệm. Khi ghi, máy chủ kiểm tra khu của từng bàn đang gắn với lượt theo lịch ca hiện tại. Trong BS-KV tại trang in 150, người nhận số 7 khác khu bị từ chối tạo yêu cầu chăm sóc. Người giao vẫn trực đúng khu nên tạo và hoàn tất được. Có thể mở [kết quả HTTP](G4_BAN_GIAO_HTTP.txt) để chỉ ra mã 403, 303, 200 và lần xác nhận lặp 409. Cần thống nhất quy trình phân công khi bàn giao khác khu. Ca này chưa đo thời điểm đổi ca thực tế.
