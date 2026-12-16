# PROMPT LÀM TIẾP – B14 Yêu cầu thanh toán (09/12/2026)

Dán nguyên khối dưới đây vào một phiên AI mới. Trước đó chạy `git switch main && git pull origin main`.
Muốn làm việc khác ở mục "Việc còn lại" thì thay phần "Việc cần làm", giữ nguyên phần bối cảnh.

````
Đọc CLAUDE.md trước. Bối cảnh: tôi là TV1 nhưng tự làm code cả 4 module (tài khoản GitHub Munn87),
nên được sửa module order và thu-ngan khi tôi yêu cầu. Hôm nay 09/12/2026, tối nay demo nội bộ (Mốc 2),
11/12 đóng băng tính năng.

## Tình trạng hiện tại (main, sau PR #27)
- Đã có: đăng nhập, phân công ca, sơ đồ bàn + tab ưu tiên, mở bàn (ghép bàn), gọi món, chi tiết bàn
  (món chia theo lần gọi, +1 cho từng loại bia, sửa món DaDat, hủy món theo R2, đã phục vụ), bếp/quầy,
  thu ngân (lập hóa đơn, giảm giá, nhiều khoản thu, đóng lượt, tổng kết ca), dọn bàn, quản lý món, bàn giao ca.
- Giao diện chung: biến màu --mau-* trong style.css, toast dùng chung hienThongBao(loai, noiDung)
  (public/js/thong-bao.js), hàm tenTrangThaiLuot/Ban/Mon. Làm theo docs/03-thiet-ke/HUONG_DAN_GIAO_DIEN.md.
- LỖ HỔNG CHẶN DEMO: không route nào chuyển LuotPhucVu sang 'ChoThanhToan' → phục vụ không yêu cầu
  thanh toán được, luồng chính đứt giữa gọi món và thu ngân.

## Việc cần làm: B14 Yêu cầu thanh toán (M5.1, UC18, BFD 8.1) + mở lại khi khách gọi thêm (R11)
1. Đọc: docs/02-dac-ta/DAC_TA_USE_CASE.md mục UC18; KE_HOACH_BTL.md luật R4, R11, điểm P2;
   src/routes/order.js, src/views/order/_ban.ejs, src/public/js/chi-tiet-ban.js;
   src/routes/thu-ngan.js (cách lập HoaDon, hóa đơn tạm, phần "Hóa đơn vừa bị hủy vì khách gọi thêm").
2. Yêu cầu nghiệp vụ:
   - Nút "Yêu cầu thanh toán" ở trang chi tiết bàn (lượt DangPhucVu), hiện rà soát món trước khi gửi.
   - Chỉ gửi được khi không còn món chưa phục vụ (DaDat, DangChuanBi, SanSang, ChoHuy) – R4; nếu còn thì liệt kê món.
   - Gửi: LuotPhucVu DangPhucVu → ChoThanhToan; các bàn của lượt (LuotPhucVu_Ban.DenLuc IS NULL) CoKhach → ChoThanhToan.
   - R11: khách gọi thêm khi lượt ChoThanhToan → lượt về DangPhucVu, bàn về CoKhach, hóa đơn tạm ChuaThanhToan → DaHuy;
     KHÔNG cho mở lại nếu hóa đơn đã có dòng ThanhToan.
   - Ghi đè đồng thời: UPDATE ... WHERE ... AND TrangThai = <cũ>; 0 dòng → 409 "Dữ liệu đã thay đổi, vui lòng tải lại".
   - Sau khi ghi thành công phát bill:requested tới 'thu-ngan', 'quan-ly' và table:status.
   - Phân quyền: requireRole('PhucVu','QuanLy') + kiemTraLuot('maLuot').
3. TRƯỚC KHI CODE: mô tả các câu SQL và transaction sẽ dùng để tôi duyệt (CLAUDE.md quy tắc 7). Dừng chờ tôi duyệt.
4. Sau khi code: liệt kê file đã sửa, cách test bằng tay, giải thích ngắn. Chưa commit cho tới khi tôi bảo.
   Hỏi tôi trước khi bật server hay ghi vào database/app.db.

## Việc còn lại (chỉ để biết, KHÔNG làm trong phiên này)
- Bắt buộc: B13 chăm sóc/phiếu sự cố (mới có phần đọc), B19 thống kê doanh thu (menu "Báo cáo" đang 404),
  trang /phuc-vu/thong-bao (B11), nút chia đều N người (N4); sửa lỗi 500 khi POST không có body ở /goi-mon, /huy.
- Tài liệu: biểu đồ hoạt động, trạng thái, tuần tự, lớp, kiến trúc; test case ≥ 20 (docs/04-kiem-thu/);
  báo cáo chương 1–7, 9, 10 (chương 8 đã có nháp ở docs/05-bao-cao/CHUONG_8_THIET_KE.md, thiếu ảnh).
````

**Lưu ý khi duyệt SQL ở bước 3:** phần R11 (hủy hóa đơn tạm, chặn mở lại khi đã có khoản thu) là chỗ dễ sai nhất.
