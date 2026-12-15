# Kịch bản demo (5–7 phút)

Mục 10.2 của kế hoạch: theo luồng chính, cộng một tình huống ngoại lệ (hủy món bếp đang làm). Viết theo **bản cuối** (sau khi gộp các PR đang chờ). Tập 2 lần ngày 14/12, bấm giờ.

## 1. Chuẩn bị (trước giờ demo 15 phút)

| Việc | Ghi chú |
| --- | --- |
| `npm run db:reset` rồi `npm start` trên laptop | Dữ liệu mẫu phân ca theo **ngày chạy lệnh**, nên reset trong ngày demo. Tắt server trước khi reset |
| Laptop, điện thoại, máy tính bảng cùng một wifi | Mở địa chỉ `npm start` in ra (`http://<IP laptop>:3000`). Wifi trường chặn kết nối giữa máy thì phát wifi từ điện thoại |
| Ảnh QR chuyển khoản `src/public/images/qr-thanh-toan.png` | Đã có sẵn ảnh QR mẫu trong repo; nếu muốn quét tài khoản thật thì ghi đè ảnh QR ngân hàng vào đúng đường dẫn này |
| Đăng nhập sẵn từng thiết bị (bảng dưới) | Mỗi vai trò một trình duyệt hoặc cửa sổ ẩn danh riêng, tránh dùng chung phiên |
| Phóng to trình duyệt laptop 125–150% | Người xem ở xa đọc được |
| Mở sẵn video demo dự phòng | Quay ngày 13/12 (mục 10.2) |

| Người | Thiết bị | Tài khoản | Màn hình mở sẵn |
| --- | --- | --- | --- |
| A (dẫn chuyện) | Điện thoại, chiếu màn hình lên máy chiếu | `phucvu` | Sơ đồ bàn |
| B | Máy tính bảng (hoặc cửa sổ thứ 2 trên laptop) | `bep` và `quay` ở hai tab | Hàng đợi bếp, hàng đợi quầy |
| C | Laptop | `thungan` | Chờ thanh toán |
| D | Laptop, cửa sổ ẩn danh | `quanly`; điện thoại thứ 2 đăng nhập `donban` | Tổng quan |

Số tiền dưới đây tính theo dữ liệu mẫu: Bia hơi cốc 0,5L 12.000đ, Mực nướng sa tế 150.000đ, Nộm bò khô 60.000đ.

## 2. Kịch bản

| Phút | Ai / máy | Thao tác | Nói gì (luật, điểm thiết kế) |
| --- | --- | --- | --- |
| 0:00 | A | Giới thiệu: quán bia hơi 30 bàn, 3 khu, 6 vai trò. Mở **Sơ đồ bàn** trên điện thoại | "Phục vụ dùng điện thoại, chỉ thấy khu được phân công (Trong nhà, ca hiện tại). Màu ô bàn là trạng thái: trống, có khách, chờ thanh toán, chờ dọn." Chỉ tab **Cần ưu tiên** |
| 0:40 | A | Chạm bàn **4** (trống) → 3 khách → **Mở bàn và gọi món** | R1: chỉ mở bàn trống, đủ ghế; hai người cùng mở một bàn thì người sau bị báo |
| 1:00 | A | Chạm ảnh **Mực nướng sa tế** để phóng to giới thiệu khách rồi chọn **Bia hơi cốc 0,5L** ×3, **Mực nướng sa tế** ×1, **Nộm bò khô** ×1 → **5 món · xem lại** → chạm ghi chú nhanh "ít cay" cho Mực → **Gửi bếp/quầy** | "Thực đơn có ảnh thực tế đúng định lượng/giá quán bia hơi; gọi một món tối đa 3 chạm. Bia tự sang quầy, món ăn sang bếp; giá chốt lúc gọi." |
| 1:30 | B | Màn bếp và quầy **tự hiện** thẻ bàn 4, không cần tải lại. Bếp bấm **Bắt đầu làm** ở Nộm bò khô và Mực nướng sa tế | Socket.IO: máy chủ báo ngay sau khi ghi CSDL |
| 1:50 | A | **Ngoại lệ:** khách đổi ý không lấy Nộm. Mở chi tiết bàn 4 → **Yêu cầu hủy** ở Nộm → chạm lý do "Khách đổi ý" | R2: món bếp đang làm không hủy ngay; phải có lý do; tạm tính bỏ món này ngay (Chờ hủy không tính tiền) |
| 2:10 | B | Bếp thấy thẻ ở cột **Yêu cầu hủy** → **Đồng ý hủy**. Bếp bấm **Xong · Sẵn sàng** ở Mực; quầy bấm **Rót xong · báo phục vụ** | Mỗi lần đổi trạng thái món ghi một dòng lịch sử (ai, lúc nào, lý do) |
| 2:40 | A | Món chuyển *Sẵn sàng* → bấm **Đã phục vụ** ở Mực và Bia. Khách gọi thêm: bấm **+1 cốc** (một chạm) → quầy **Rót xong** → **Đã phục vụ** | Nút +1 dành cho gọi thêm bia liên tục, đặc thù bia hơi |
| 3:20 | A | **Yêu cầu thanh toán** → hộp rà soát đọc lại món → **Gửi thu ngân** | R4: còn món chưa phục vụ thì nút bị khóa, máy chủ cũng chặn |
| 3:40 | C | Bàn 4 **tự hiện** ở danh sách chờ thanh toán → chọn bàn. Tạm tính **198.000đ** (3 bia + 1 bia gọi thêm + Mực; Nộm đã hủy không tính) | R3. Nút giảm giá **Bù sự cố**, **Khách đoàn** mờ vì bàn không có sự cố và dưới 10 khách (R10) |
| 4:10 | C | **Tiền mặt** 100.000đ → **Ghi nhận khoản thu** → còn 98.000đ → **Chuyển khoản** (hiện QR và số tiền) → **Ghi nhận khoản thu** | Một hóa đơn nhiều khoản thu, trả kết hợp; đủ tiền thì hóa đơn khóa, không sửa được (R9) |
| 4:40 | C | **In hóa đơn** (xem bản in) → **Đóng lượt · bàn chờ dọn** | Bản in có số HĐ, bàn, giờ vào, thu ngân; không in món đã hủy. R5: chỉ đóng lượt khi đã trả đủ |
| 5:00 | D | Điện thoại `donban`: bàn 4 hiện ở danh sách → **Đã dọn xong**. A chỉ sơ đồ: bàn 4 về **Trống** | Vòng đời bàn: Trống → Có khách → Chờ thanh toán → Chờ dọn → Trống |
| 5:20 | D | Laptop `quanly`: **Báo cáo** → kỳ Ngày: doanh thu có 198.000đ, tách tiền mặt / chuyển khoản; bảng **Món hủy / trả lại** có Nộm bò khô, lý do "Khách đổi ý", người thao tác là nhân viên bếp (người xác nhận hủy) | Doanh thu chỉ tính hóa đơn đã thanh toán. Mọi lần hủy đều truy được ai, vì sao; lịch sử đầy đủ (phục vụ yêu cầu, bếp đồng ý) nằm ở `LichSuTrangThaiMon` |
| 5:50 | A | Kết: tóm tắt 17 nghiệp vụ đã phủ; mời hỏi | |

## 3. Nếu còn thời gian (chọn 1)

| Tình huống | Thao tác | Luật |
| --- | --- | --- |
| Hết món | Bếp → tab **Món của bếp · hết món** → **Báo hết món** ở Đậu rán tẩm hành → **Xác nhận hết món**. Điện thoại: món biến mất khỏi thực đơn; phiếu đang chờ của món đó thành *Hết món*, phục vụ nhận thông báo | R8 |
| Phân quyền | Điện thoại `phucvu` gõ địa chỉ `/phuc-vu/ban/23` (khu Vỉa hè) | R6: bị từ chối 403, kiểm tra ở máy chủ chứ không chỉ ẩn nút |
| Chuyển bàn | Bàn 5 → **Chuyển bàn** → chọn bàn trống → bàn cũ thành Chờ dọn, món đi theo | N3 |
| Gọi thêm khi chờ thanh toán | Bàn 2 (đang chờ thanh toán) → **Gọi món** → gửi 1 bia: bàn mở lại, hóa đơn tạm bị hủy | R11 |

## 4. Sự cố khi demo

| Sự cố | Xử lý |
| --- | --- |
| Màn bếp hoặc thu ngân không tự hiện | Chờ 5 giây (tự tải lại khi mất kết nối) hoặc bấm F5; nói rõ đây là phương án dự phòng đã thiết kế |
| Điện thoại không vào được máy chủ | Kiểm tra cùng wifi, đúng IP; không được thì demo phục vụ bằng cửa sổ thu nhỏ trên laptop (DevTools, bề rộng 375px) |
| Lỡ tay làm sai dữ liệu | Tiếp tục với bàn khác (8, 9 trống); không reset giữa buổi |
| Máy chủ lỗi | Chuyển sang video dự phòng |

## 5. Câu hỏi có thể gặp

| Câu hỏi | Trả lời ngắn | Xem thêm |
| --- | --- | --- |
| Hai phục vụ cùng sửa một món thì sao? | `UPDATE ... WHERE ... AND TrangThai = <cũ>`; người sau nhận "Dữ liệu đã thay đổi, vui lòng tải lại" | Chương 4.5.2, TC-HUY-05 |
| Đổi giá món thì hóa đơn cũ có đổi không? | Không: `ChiTietOrder.DonGiaBan` chốt lúc gọi | R9, TC-R09-01 |
| Vì sao món đang làm không hủy ngay? | Bếp đã tốn nguyên liệu; phải bếp xác nhận | R2 |
| Mất mạng thì sao? | Mọi thao tác ghi qua HTTP; Socket.IO chỉ báo tin, mất kết nối thì trình duyệt tự tải lại 5 giây một lần | Chương 4.3.4 |
| Quản lý làm được việc của phục vụ, có hợp lý không? | Quán đông thì quản lý đứng bàn thay; mọi thao tác vẫn ghi `MaNV` nên truy được | Kế hoạch mục 1.3 |
| Khách chia tiền thì sao? | Một hóa đơn nhiều khoản thu, nhiều phương thức; không làm chia đều tự động | D15 |
| Vì sao không dùng React, ORM? | Phạm vi vừa với render ở máy chủ; viết SQL thuần để giải thích được và đúng nội dung môn | Chương 5.1 |
