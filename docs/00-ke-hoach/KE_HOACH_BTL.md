# KẾ HOẠCH THỰC HIỆN BTL (bản 3) – HỆ THỐNG QUẢN LÝ PHỤC VỤ BÀN NHÀ HÀNG BIA HƠI

**Môn:** Phân tích thiết kế hệ thống (MI3120) · **Nhóm 4** (4 thành viên)
**Thời gian:** 02/12/2026 → **15/12/2026** (14 ngày) · Mỗi người khoảng **3 giờ/ngày** → tổng khoảng **168 giờ công**
**Hình thức:** Web · Code chủ yếu bằng AI (Claude Code / Cursor / ChatGPT) · Kinh nghiệm: trung bình
**Nộp:** Báo cáo Word + mã nguồn + slide + demo trực tiếp (UML hướng đối tượng, bám Lesson 7–9)

Tài liệu đầu vào: [Khảo sát hệ thống](../01-khao-sat/KHAO_SAT_HE_THONG.md) · [Khảo sát nghiệp vụ](../01-khao-sat/KHAO_SAT_NGHIEP_VU.md) · [Đề 17 nghiệp vụ](../05-bao-cao/tai-lieu-tham-khao/bt01-mo-hinh-hoa-nghiep-vu.docx) · [Slide môn học](../tai-lieu-mon-hoc/)

> **Ký hiệu:** ⚠ = dễ lỗi hoặc dễ vượt khả năng, đã kèm cách làm đơn giản hơn · 🟥 Bắt buộc · 🟨 Nên có · 🟩 Nếu còn thời gian

Bản 3 khác bản 2:

- Gộp kế hoạch bản 1 vào đây rồi xóa file cũ (mô hình dữ liệu, Use Case, luật nghiệp vụ, yêu cầu phi chức năng giờ nằm ở mục 1, 4, 5).
- Ưu tiên **khảo sát và phân tích xong toàn bộ bài toán trước**: thêm sơ đồ phân rã chức năng (mục 3) và danh sách điểm còn mở cần chốt (mục 6).
- **Chưa chia việc cho thành viên.** Các mục 8–10 chỉ liệt kê việc, thời lượng và ngày; phân công sẽ làm sau khi chốt phân tích.

---

## 0. Các quyết định đã chốt

| Phương án ban đầu | Đã chốt | Lý do |
| --- | --- | --- |
| React + Express + SQL Server (2 project, phải cài máy chủ CSDL) | **1 project Node.js: Express + EJS + Socket.IO + SQLite** | Code bằng AI ít lỗi hơn, chạy bằng 1 lệnh, không phải cài SQL Server |
| Bảng `BienTheMon` cho bia | **Bỏ bảng này**; cốc/ca/tháp là các món riêng trong danh mục "Bia hơi" | Bớt 1 bảng và 1 màn hình chọn biến thể, kết quả demo như nhau |
| Gộp bàn bất kỳ lúc nào | **Gộp bàn ngay lúc mở bàn** (chọn nhiều bàn); gộp 2 bàn đang có order để 🟩 | Gộp 2 lượt đang có order rất dễ lỗi dữ liệu |
| Quản lý làm CRUD đủ menu, bàn, khu vực, nhân viên | Bắt buộc: **quản lý món**. Nên có: nhân viên và tài khoản (N9), danh mục (N10). Bàn, khu vực, ca làm việc nạp sẵn bằng dữ liệu mẫu | CRUD bàn, khu vực tốn công mà ít giá trị khi demo |
| Quản lý món nằm trong "Quản trị hệ thống" | Tách thành nhánh riêng **Quản lý thực đơn** (danh mục, món, còn phục vụ) | Thực đơn là nghiệp vụ của quán, không phải quản trị hệ thống |
| Tách sơ đồ chức năng thành bếp riêng, quầy bia riêng | **Một nhánh "6. Quản lý chế biến món"** (không chia theo vai trò/phòng ban); phân biệt Bếp/Quầy ở biểu đồ Use Case và swimlane | BPC (BFD) chuẩn Nguyễn Văn Ba diễn tả hệ thống làm gì ở mức logic, không đồng nhất với sơ đồ tổ chức hay vai trò thực hiện |
| Bàn giao ca có bước người nhận xác nhận | **Bỏ bước xác nhận**: chỉ đổi người phụ trách lượt và ghi `BanGiaoCa` | Giảm 1 trạng thái và 1 màn hình (xem D1) |
| Khách hàng, đặt bàn, QR gọi món | **Không làm** (`KhachHang`, `DatBan` không có trong CSDL) | Người dùng hệ thống chỉ là nhân viên |

---

## 1. Bài toán (tóm tắt phân tích)

Chi tiết ở [Khảo sát nghiệp vụ](../01-khao-sat/KHAO_SAT_NGHIEP_VU.md) và [Khảo sát hệ thống](../01-khao-sat/KHAO_SAT_HE_THONG.md). Mục này chỉ giữ những gì cần để phân tích và thiết kế.

### 1.1. Bối cảnh và mục tiêu

- Quán bia hơi 30 bàn, 3 khu (Trong nhà 12, Tầng 2 10, Vỉa hè 8), 2 ca (15:00–19:00, 19:00–23:00), khoảng 10 nhân viên mỗi ca.
- Vấn đề khi làm thủ công: order truyền miệng sai món; không biết món tới đâu; hết món mà phục vụ không biết; tính tiền bằng đếm cốc; hủy món không dấu vết; đổi ca bỏ quên bàn; bàn bẩn không ai dọn (khảo sát nghiệp vụ mục 4, V1–V13).
- **Định vị:** đây là **hệ thống thông tin quản lý phục vụ bàn**, tập trung vào quy trình phục vụ từ mở bàn đến dọn bàn, không làm POS bán hàng đầy đủ. Mạnh ở luồng phục vụ ↔ bếp/quầy theo thời gian thực, bù các khoảng trống mà phần mềm thương mại ít làm: chăm sóc bàn (NV08), sự cố có truy vết (NV11), ưu tiên bàn (NV12), dọn bàn (NV16), bàn giao ca (NV17).
- **Đặc thù bia hơi:** bia ra nhanh (1–3 phút), món nhắm chậm (5–25 phút) nên tách quầy/bếp và theo dõi từng món; gọi thêm liên tục (5–10 phiếu/bàn) nên cần nút "+1 cốc"; ghép bàn ở vỉa hè; khách hay chia tiền, trả tiền mặt.

### 1.2. Quy trình tổng thể

Nhận ca → Đón khách, mở bàn → Gọi món → Tự gửi bếp/quầy → Chế biến → Phục vụ món → (Gọi thêm / đổi, hủy / chăm sóc / sự cố – lặp lại) → Yêu cầu thanh toán → Thanh toán → Đóng bàn → Dọn bàn → Bàn giao ca

### 1.3. Tác nhân

| Tác nhân | Vai trò (`NhanVien.VaiTro`) | Việc chính trên hệ thống | Thiết bị |
| --- | --- | --- | --- |
| Phục vụ | `PhucVu` | Xem khu được giao, mở bàn, gọi món, gọi thêm, đổi/hủy, nhận thông báo, chăm sóc, báo sự cố, yêu cầu thanh toán, bàn giao ca | Điện thoại |
| Bếp | `Bep` | Hàng đợi món ăn, đổi trạng thái, báo hết món, xác nhận/từ chối hủy món đang làm | Máy tính bảng |
| Quầy bia | `Quay` | Như bếp nhưng cho bia và đồ uống | Máy tính bảng |
| Thu ngân | `ThuNgan` | Lập hóa đơn, giảm giá ≤ 10%, nhận tiền, in hóa đơn, đóng lượt đã thanh toán, xem tổng kết thu ca | Máy tính |
| Dọn bàn | `DonBan` | Danh sách bàn chờ dọn, xác nhận đã dọn | Điện thoại |
| Quản lý | `QuanLy` | Quản lý thực đơn (kèm ảnh món), nhân viên và tài khoản, phân công ca, xử lý sự cố, khách bỏ về, báo cáo; được làm mọi thao tác của phục vụ và thu ngân | Điện thoại/máy tính |
| Khách hàng | – (tác nhân nghiệp vụ, không đăng nhập) | Gọi món, thanh toán qua nhân viên | – |

### 1.4. 17 nghiệp vụ → chức năng web

| Mã | Nghiệp vụ | Chức năng trên web | Tác nhân |
| --- | --- | --- | --- |
| NV01 | Nhận ca, nhận khu vực/bàn | Đăng nhập → xem phân công ca, khu vực, sơ đồ bàn, ghi chú bàn giao của ca trước | Phục vụ |
| NV02 | Đón khách, bố trí bàn | Gợi ý bàn trống đủ ghế → mở lượt phục vụ (chọn được nhiều bàn) | Phục vụ |
| NV03 | Giới thiệu thực đơn | Menu theo danh mục, ảnh món thực tế đúng định lượng/giá (phóng to xem mẫu), đánh dấu món đặc biệt, ẩn món hết | Phục vụ |
| NV04 | Tiếp nhận gọi món | Tạo phiếu order: món, số lượng, ghi chú; màn hình đọc lại để xác nhận | Phục vụ |
| NV05 | Gửi order tới bếp/quầy | Tự tách món ăn → Bếp, bia/đồ uống → Quầy; Đã đặt → Đang chuẩn bị → Sẵn sàng (thời gian thực) | Phục vụ, Bếp, Quầy |
| NV06 | Món không thể phục vụ | Bếp/quầy bấm "Hết món" → báo phục vụ → món tự ẩn khỏi menu | Bếp, Quầy, Phục vụ |
| NV07 | Nhận và phục vụ món | Thông báo "món sẵn sàng – bàn X" → xác nhận Đã phục vụ | Phục vụ |
| NV08 | Chăm sóc bàn | Ghi nhận yêu cầu phát sinh (đá, cốc, khăn…), đánh dấu đã xử lý | Phục vụ |
| NV09 | Order bổ sung | Thêm phiếu order mới vào cùng lượt; nút "+1 cốc" | Phục vụ |
| NV10 | Thay đổi/hủy món | Đổi/hủy theo trạng thái chế biến (luật R2) | Phục vụ, Bếp/Quầy |
| NV11 | Xử lý sự cố | Phiếu sự cố (sai/thiếu/chậm/chất lượng/khác) → quản lý xử lý (phối hợp bếp/quầy) → làm lại / trả món / giảm giá / xử lý tại chỗ | Phục vụ, Quản lý |
| NV12 | Quản lý nhiều bàn | Dashboard bàn phụ trách, xếp theo mức cần ưu tiên | Phục vụ |
| NV13 | Yêu cầu thanh toán | Rà soát món → gửi yêu cầu cho thu ngân; mở lại nếu khách gọi thêm | Phục vụ, Thu ngân |
| NV14 | Thực hiện thanh toán | Hóa đơn tự tính, giảm giá, tiền mặt (tiền thừa) / chuyển khoản (QR tĩnh), in hóa đơn | Thu ngân, Quản lý (Phục vụ báo khách) |
| NV15 | Kết thúc, giải phóng bàn | Hóa đơn đã thanh toán → đóng lượt → bàn Chờ dọn | Thu ngân, Quản lý (Phục vụ tiễn khách) |
| NV16 | Bàn giao dọn bàn | Danh sách bàn chờ dọn → xác nhận sạch → Trống | Dọn bàn |
| NV17 | Bàn giao, kết thúc ca | Liệt kê bàn/order/hóa đơn còn dở → chọn người nhận + ghi chú | Phục vụ, Quản lý |

5 nghiệp vụ thầy đánh dấu (bắt buộc có biểu đồ hoạt động kỹ): **NV04, NV05, NV07, NV13, NV14**.

### 1.5. Luật nghiệp vụ

| Mã | Luật |
| --- | --- |
| R1 | Chỉ mở lượt mới cho bàn `Trong` và đủ ghế; một bàn chỉ thuộc tối đa 1 lượt đang mở |
| R2 | Hủy món: `DaDat` → hủy ngay (`DaHuy`); `DangChuanBi` → `ChoHuy`, bếp/quầy xác nhận thành `DaHuy` hoặc từ chối quay lại `DangChuanBi`; `SanSang`/`DaPhucVu` → không hủy, chỉ qua phiếu sự cố (có thể thành `TraLai`). Luôn bắt buộc lý do |
| R3 | Món `DaHuy`, `KhongPhucVu`, `TraLai`, `ChoHuy` không tính tiền |
| R4 | Chỉ gửi được yêu cầu thanh toán khi không còn món `DaDat`, `DangChuanBi`, `SanSang`, `ChoHuy`; nếu còn thì cảnh báo để chờ xong hoặc hủy |
| R5 | Chỉ đóng lượt, giải phóng bàn khi hóa đơn `DaThanhToan` |
| R6 | Phục vụ chỉ thao tác bàn thuộc khu được phân công trong ca (quản lý được tất cả) |
| R7 | Kết thúc ca: lượt/order/hóa đơn còn dở phải được bàn giao cho người nhận |
| R8 | Món `ConPhucVu = 0` không hiện để gọi; món đang `DaDat` chuyển `KhongPhucVu` |
| R9 | `DonGiaBan` chốt lúc gọi; không sửa hóa đơn đã thanh toán |
| R10 | Giảm giá: chọn một lý do trong danh sách cố định (bù sự cố, khách đoàn); thu ngân tự áp dụng tối đa 10% tạm tính (khách đoàn 5% từ 10 khách, bù sự cố 5% hoặc 10%); riêng giảm giá bù sự cố theo % tùy nhập (1–100%) do Quản lý chốt trực tiếp trên phiếu sự cố (UC17) và hệ thống tự đồng bộ kèm ghi chú sang Thu ngân, lưu `HoaDon.MaNVDuyetGiam` (D7) |
| R11 | Khách gọi thêm khi bàn `ChoThanhToan` → bàn về `CoKhach`, lượt về `DangPhucVu`, hóa đơn tạm `DaHuy`; không mở lại được nếu hóa đơn đã có khoản thanh toán |

### 1.6. Yêu cầu phi chức năng

- **Thời gian thực:** trạng thái món/bàn cập nhật ≤ 2 giây giữa phục vụ ↔ bếp/quầy (Socket.IO; dự phòng tự tải lại mỗi 5 giây).
- **Dễ dùng trên điện thoại/máy tính bảng:** nút lớn, ≤ 3 thao tác để gọi 1 món, giao diện tiếng Việt.
- **Bảo mật:** mật khẩu băm bcrypt, server kiểm tra vai trò ở mọi chức năng; phục vụ chỉ thao tác bàn thuộc khu được phân công trong ca, quản lý thao tác được tất cả (R6).
- **Toàn vẹn dữ liệu:** khóa ngoại, ràng buộc CHECK trạng thái, transaction khi ghi nhiều bảng, chống ghi đè đồng thời (T24).
- **Truy vết:** mọi lần đổi trạng thái món ghi `LichSuTrangThaiMon` (đo món chậm, chống hủy "ảo").
- **Chịu lỗi tối thiểu:** tải lại trang không mất dữ liệu; không làm chế độ offline.

### 1.7. Máy trạng thái

| Đối tượng | Chuyển trạng thái |
| --- | --- |
| Bàn | `Trong` → `CoKhach` → `ChoThanhToan` → `ChoDon` → `Trong` · `ChoThanhToan` → `CoKhach` (R11) · `CoKhach`/`ChoThanhToan` → `ChoDon` (chuyển bàn N3 / khách bỏ về N7) |
| Lượt phục vụ | `DangPhucVu` → `ChoThanhToan` → `DaThanhToan` → `DaDong` · `ChoThanhToan` → `DangPhucVu` (R11) · → `BoVe` (quản lý) |
| Món (`ChiTietOrder`) | `DaDat` → `DangChuanBi` → `SanSang` → `DaPhucVu` · `DaDat` → `DaHuy` / `KhongPhucVu` · `DangChuanBi` → `ChoHuy` → `DaHuy` hoặc `DangChuanBi` · `SanSang`/`DaPhucVu` → `TraLai` (qua sự cố) |
| Hóa đơn | `ChuaThanhToan` → `DaThanhToan` · `ChuaThanhToan` → `DaHuy` (R11) |
| Yêu cầu/sự cố | `Moi` → `DangXuLy` → `DaXuLy` |

---

## 2. Phạm vi

### 🟥 Bắt buộc (phủ đủ 17 nghiệp vụ, xong trước tối 11/12)

| # | Chức năng | NV | Giữ vì / cách làm gọn |
| --- | --- | --- | --- |
| B1 | Đăng nhập, phân quyền 6 vai trò, tự chuyển tới màn hình theo vai trò | NV01 | Nền cho mọi chức năng |
| B2 | Quản lý món: thêm/sửa giá, bật/tắt *còn phục vụ* | NV03 | Gọn: không xóa món, ngừng bán bằng *còn phục vụ*; bếp, quầy được bật/tắt món của mình |
| B3 | Phân công ca bằng **lịch tuần** (thứ Hai – Chủ nhật) cho phục vụ, thu ngân, dọn bàn; phục vụ thấy khu được giao | NV01 | Gọn: phục vụ chọn ca + khu, thu ngân và dọn bàn chỉ chọn ca; chép lịch tuần trước; quản lý nhập thẳng, không có đăng ký hay chờ duyệt (D14) |
| B4 | Sơ đồ bàn theo khu, màu theo trạng thái, thời gian khách đã ngồi | NV01, NV12 | Màn hình trung tâm của demo |
| B5 | Mở bàn: chọn bàn trống đủ ghế, **chọn được nhiều bàn (gộp khi mở)** | NV02 | Có bảng `LuotPhucVu_Ban` nên gộp ở bước mở bàn gần như không tốn thêm công |
| B6 | Menu gọi món: lọc danh mục, tìm, ẩn món hết, ghi chú, màn hình xác nhận | NV03, NV04 | Luồng chính |
| B7 | Gọi thêm nhiều lần, nút **"+1 cốc"** | NV09 | Đặc thù bia hơi |
| B8 | Tự tách order: bia → quầy, món ăn → bếp (theo `DanhMuc.NoiCheBien`) | NV05 | Chỉ là một cột trong DB |
| B9 | Màn hình bếp và quầy dạng thẻ, đồng hồ chờ, đổi trạng thái | NV05 | ⚠ Phần thời gian thực: xem M4 |
| B10 | Báo hết món → ẩn khỏi menu, món đang chờ chuyển *Không phục vụ được*, báo phục vụ | NV06 | |
| B11 | Thông báo món sẵn sàng → phục vụ bấm *Đã phục vụ* | NV07 | |
| B12 | Đổi/hủy món theo trạng thái (R2), ghi lý do và lịch sử | NV10 | ⚠ Dễ sai luật: viết test case trước |
| B13 | Yêu cầu chăm sóc và phiếu sự cố (tạo → xử lý → đóng) | NV08, NV11 | Gọn: 1 bảng, 1 danh sách, 3 trạng thái |
| B14 | Yêu cầu thanh toán, mở lại nếu khách gọi thêm | NV13 | |
| B15 | Hóa đơn tự tính, tiền mặt (tính tiền thừa) / chuyển khoản, in hóa đơn | NV14 | Gọn: QR là **ảnh tĩnh** kèm số tiền; in bằng `window.print()` |
| B16 | Đóng bàn → *Chờ dọn* → màn hình dọn bàn → *Trống* | NV15, NV16 | |
| B17 | Bàn giao ca: liệt kê lượt/order/hóa đơn còn dở → chọn người nhận → chuyển phụ trách | NV17 | ⚠ Gọn: chỉ đổi `MaNV` phụ trách của lượt và ghi `BanGiaoCa` |
| B18 | Dashboard ưu tiên bàn cho phục vụ | NV12 | Gọn: luật cố định (có món sẵn sàng > có sự cố > món chờ quá 15 phút > còn lại) |
| B19 | Thống kê doanh thu (tách tiền mặt / chuyển khoản), xem theo ngày / tuần / tháng / quý / năm | – | Gọn: chỉ tính hóa đơn `DaThanhToan`; vài câu SQL + bảng, **không vẽ biểu đồ**; tuần tính từ thứ Hai |

### 🟨 Nên có (chỉ làm sau Mốc 2 – 09/12)

| # | Chức năng | Ghi chú |
| --- | --- | --- |
| N1 | Bia theo cốc / ca 1L / ca 2L / tháp | Chỉ là dữ liệu mẫu (món riêng), **gần như không tốn công** → làm luôn ở M1 |
| N2 | Màn hình quầy gom đồ uống theo loại | 1,5 giờ; demo giờ cao điểm rất ấn tượng |
| N3 | Chuyển bàn | Đóng dòng `LuotPhucVu_Ban` cũ, thêm dòng mới; bàn cũ chuyển `ChoDon` |
| N4 | Trả kết hợp: nhiều khoản thu, tiền mặt + chuyển khoản trên một hóa đơn | Bảng `ThanhToan` đã thiết kế sẵn. Không làm chia đều N người (D15) |
| N5 | Giảm giá theo lý do cố định, thu ngân tối đa 10%, không cần quản lý duyệt | Danh sách lý do cố định trong code, ghi vào `HoaDon.LyDoGiam`; không sửa CSDL |
| N7 | Đóng lượt "khách bỏ về" (chỉ quản lý) | 1 giờ |
| N8 | Thống kê món bán chạy (top 5), xem theo ngày / tuần / tháng / quý / năm | Dùng chung bộ lọc thời gian với B19 |
| N9 | Quản lý nhân viên và tài khoản: thêm, sửa, gán vai trò, khóa/mở, đặt lại mật khẩu | Không xóa; khóa bằng `NhanVien.TrangThai` (D13), đăng nhập phải kiểm tra cột này |
| N10 | Quản lý danh mục: thêm, sửa tên, thứ tự, nơi chế biến | Không xóa |
| N11 | Báo cáo bổ sung: sản lượng bia, món hủy / trả lại kèm lý do; xem theo ngày / tuần / tháng / quý / năm | Bia: đếm số lượng món `DaPhucVu` theo từng loại (cốc, ca, tháp); không quy ra lít |
| N12 | Ghi chú nhanh khi gọi món ("ít cay", "không đá", "ra sau") | Danh sách nút cố định trong code, ghi vào `ChiTietOrder.GhiChu` |
| N13 | Tổng kết thu theo ca: số hóa đơn, tiền mặt, chuyển khoản | Chỉ xem, tính từ `ThanhToan.ThoiGian`; không lưu biên bản chốt két |
| N14 | Xuất báo cáo ra file Excel | Xuất CSV (UTF-8 có BOM) mở bằng Excel, đúng khoảng thời gian đang xem; không cài thêm thư viện |

**Thứ tự làm nhóm N9–N14:** N9 → N11 → N12 → N13 → N14 → N10.

### 🟩 Nếu còn thời gian (mặc định **không làm**, đưa vào "hướng phát triển")

Gộp 2 bàn đang có order · chuyển món mang nhầm sang bàn khác (N6) · tách bàn, chia hóa đơn theo món · gọi món bằng QR của khách · đặt bàn trước · đổi mật khẩu · lịch sử hóa đơn, in lại · combo, khuyến mãi giờ vàng · phụ thu vỡ cốc · chạy khi mất mạng · quản lý kho.
**Lý do cắt:** mỗi mục đụng tới nhiều bảng và nhiều luật, AI sinh code dễ làm hỏng dữ liệu đã chạy đúng, trong khi điểm cộng khi demo không lớn bằng việc luồng chính chạy trơn tru.

---

## 3. Biểu đồ phân cấp chức năng (BPC / BFD)

File vẽ: [`docs/02-dac-ta/BFD.drawio`](../02-dac-ta/BFD.drawio) · Ảnh: [`BFD.png`](../02-dac-ta/BFD.png) và [`docs/05-bao-cao/hinh-anh/so-do/BFD.png`](../05-bao-cao/hinh-anh/so-do/BFD.png) (task M1.1).

**Chuẩn hóa theo giáo trình *Nguyễn Văn Ba – PTTKHTTT* (Chương 3):**

- **Mô hình dạng chuẩn, 3 tầng nút (Mức 0 → Mức 1 → Mức 2):** nút gốc không đánh số `0.` và không kèm từ "Hệ thống"; 100% hình chữ nhật nét liền + đường nối vuông góc nét liền (không vẽ hộp nét đứt cho chức năng ngoài phạm vi).
- **Tên chức năng mức logic (`Động từ + Bổ ngữ`):** loại bỏ tên tác nhân, cơ chế kỹ thuật và thao tác vật lý thuần in ấn/xuất tệp hoặc chế độ hiển thị UI (*in ra giấy*, *file Excel*, *định tuyến*, *gom đồ uống*, *trả kết hợp nhiều khoản* được đưa về đúng mô tả/đầu ra của chức năng logic tương ứng).
- **Phạm vi khớp 100% hệ thống thực tế:** bỏ chức năng *Quản lý danh mục món* (N10 – chưa cài đặt, chuyển sang Hướng phát triển Chương 10) khỏi BFD chính thức; bổ sung *9.1 Theo dõi tổng quan hoạt động quán* (`/quan-ly`); chuyển *8.5 Tổng kết tiền thu theo ca* về đúng nhánh Thanh toán; chuyển *2.3 Tra cứu thực đơn* về đúng nhánh Quản lý thực đơn.

### 3.1. Cây phân cấp chức năng (9 chức năng chính, 36 chức năng lá)

```text
Quản lý phục vụ bàn nhà hàng bia hơi
│
├── 1. Quản trị hệ thống
│   ├── 1.1 Đăng nhập và đăng xuất hệ thống
│   ├── 1.2 Quản lý thông tin nhân viên             🟨
│   └── 1.3 Quản lý tài khoản đăng nhập             🟨
│
├── 2. Quản lý thực đơn
│   ├── 2.1 Quản lý thông tin món ăn
│   ├── 2.2 Cập nhật tình trạng phục vụ món
│   └── 2.3 Tra cứu thực đơn
│
├── 3. Quản lý ca làm việc
│   ├── 3.1 Phân công ca làm việc
│   ├── 3.2 Nhận ca làm việc
│   └── 3.3 Bàn giao ca làm việc
│
├── 4. Quản lý bàn và lượt phục vụ
│   ├── 4.1 Theo dõi sơ đồ bàn theo khu
│   ├── 4.2 Theo dõi bàn cần ưu tiên
│   ├── 4.3 Mở và ghép bàn
│   ├── 4.4 Chuyển bàn                              🟨
│   ├── 4.5 Đóng lượt phục vụ
│   └── 4.6 Xác nhận dọn bàn
│
├── 5. Quản lý gọi món
│   ├── 5.1 Lập và gửi phiếu gọi món
│   ├── 5.2 Gọi bổ sung món
│   └── 5.3 Thay đổi và hủy món
│
├── 6. Quản lý chế biến món
│   ├── 6.1 Theo dõi hàng đợi chế biến
│   ├── 6.2 Cập nhật trạng thái chế biến
│   └── 6.3 Xử lý yêu cầu hủy món
│
├── 7. Phục vụ bàn và xử lý sự cố
│   ├── 7.1 Theo dõi thông báo trạng thái món
│   ├── 7.2 Xác nhận đã phục vụ món
│   ├── 7.3 Ghi nhận và xử lý yêu cầu chăm sóc bàn
│   ├── 7.4 Lập phiếu sự cố phục vụ
│   └── 7.5 Xử lý và đóng phiếu sự cố
│
├── 8. Quản lý thanh toán
│   ├── 8.1 Tiếp nhận yêu cầu thanh toán
│   ├── 8.2 Lập hóa đơn thanh toán
│   ├── 8.3 Áp dụng giảm giá hóa đơn                🟨
│   ├── 8.4 Ghi nhận thanh toán
│   └── 8.5 Tổng kết tiền thu theo ca               🟨
│
└── 9. Giám sát và thống kê báo cáo
    ├── 9.1 Theo dõi tổng quan hoạt động quán
    ├── 9.2 Thống kê doanh thu
    ├── 9.3 Thống kê món bán chạy                   🟨
    ├── 9.4 Thống kê sản lượng bia tiêu thụ         🟨
    └── 9.5 Thống kê món hủy và trả lại             🟨
```

### 3.2. Mô tả chức năng lá

Quản lý làm được mọi chức năng của Phục vụ và Thu ngân, nên cột Tác nhân ghi vai trò chính để tránh lặp. R1–R11 là luật nghiệp vụ ở mục 1.5.

#### 1. Quản trị hệ thống

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 1.1 | Đăng nhập và đăng xuất hệ thống | Xác thực tên đăng nhập, mật khẩu (bcrypt) và trạng thái `DangLam`; tạo phiên và điều hướng theo vai trò; đăng xuất hủy phiên | Tất cả | B1 | NV01 |
| 1.2 | Quản lý thông tin nhân viên | Thêm, sửa hồ sơ nhân viên (họ tên, SĐT, ngày vào làm, vai trò) và cập nhật trạng thái làm việc `DangLam`/`NghiViec` (bảng `NhanVien`; không xóa nhân viên để giữ lịch sử thao tác) | Quản lý | N9 🟨 | – |
| 1.3 | Quản lý tài khoản đăng nhập | Cấp tài khoản gắn 1–1 với nhân viên (`TenDangNhap` duy nhất, băm mật khẩu bcrypt), đặt lại mật khẩu và khóa/mở quyền đăng nhập (bảng `TaiKhoan`; không tự khóa chính mình) | Quản lý | N9 🟨 | – |

#### 2. Quản lý thực đơn

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 2.1 | Quản lý thông tin món ăn | Thêm, sửa tên món, danh mục, đơn giá, đơn vị tính, ảnh món (40 ảnh thực tế, tải/đổi trực tiếp), đánh dấu món đặc biệt, thời gian chế biến; không xóa món; sửa giá không ảnh hưởng món đã gọi (R9) | Quản lý | B2 | NV03 |
| 2.2 | Cập nhật tình trạng phục vụ món | Báo hết món (`ConPhucVu = 0`) hoặc mở bán lại (`ConPhucVu = 1`); khi báo hết, món ẩn khỏi thực đơn gọi món, mọi dòng đang `DaDat` tự chuyển `KhongPhucVu` và báo phục vụ (R8). Bếp/Quầy chỉ thao tác món thuộc bộ phận mình | Quản lý, Bếp, Quầy | B2, B10 | NV03, NV06 |
| 2.3 | Tra cứu thực đơn | Xem danh sách món theo danh mục, tìm theo tên, xem món đặc biệt và phóng to ảnh món đúng định lượng/giá để giới thiệu cho khách; tự động ẩn món hết hàng | Phục vụ | B6 | NV03 |

#### 3. Quản lý ca làm việc

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 3.1 | Phân công ca làm việc | Lập lịch tuần (thứ Hai – Chủ nhật) cho Phục vụ (kèm khu), Thu ngân và Dọn bàn; xem số chỗ trống từng ca/khu; chép lịch tuần trước sang tuần chưa phân công; ngày đã qua chỉ xem (D14) | Quản lý | B3 | NV01 |
| 3.2 | Nhận ca làm việc | Xem lịch trực, khu vực được phân công, sơ đồ bàn đầu ca và ghi chú bàn giao của ca trước; chưa phân công thì báo liên hệ quản lý | Phục vụ | B3 | NV01 |
| 3.3 | Bàn giao ca làm việc | Liệt kê lượt, món chưa phục vụ và hóa đơn chưa thanh toán của người giao; chọn người nhận hợp lệ, nhập ghi chú, chuyển phụ trách lượt và ghi `BanGiaoCa` (R7, D1–D2). Quản lý làm thay được | Phục vụ, Quản lý | B17 | NV17 |

#### 4. Quản lý bàn và lượt phục vụ

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 4.1 | Theo dõi sơ đồ bàn theo khu | Xem 30 bàn chia theo 3 khu với màu và nhãn trạng thái (Trống, Có khách, Chờ thanh toán, Chờ dọn), số khách, thời gian đã ngồi và huy hiệu bàn gộp | Phục vụ, Quản lý | B4 | NV01, NV12 |
| 4.2 | Theo dõi bàn cần ưu tiên | Xếp thứ tự các bàn phụ trách cần xử lý ngay theo mức: có món sẵn sàng > có sự cố chưa đóng > có món chờ quá 15 phút > còn lại | Phục vụ | B18 | NV12 |
| 4.3 | Mở và ghép bàn | Nhập số khách, chọn một hoặc nhiều bàn trống đủ tổng số ghế trong khu được phân công để mở một lượt phục vụ (R1, R6, D11) | Phục vụ | B5 | NV02 |
| 4.4 | Chuyển bàn | Chuyển từng bàn của lượt đang phục vụ sang bàn trống cùng khu (Quản lý chuyển được mọi khu) đảm bảo đủ tổng số ghế, giữ nguyên món; bàn cũ chuyển `ChoDon` (P5, P6) | Phục vụ | N3 🟨 | – |
| 4.5 | Đóng lượt phục vụ | Kết thúc lượt và chuyển các bàn của lượt sang `ChoDon`: (a) đóng lượt bình thường khi hóa đơn đã `DaThanhToan` (R5); (b) đóng lượt ngoại lệ khi khách bỏ về (chỉ Quản lý, bắt buộc lý do, hủy món chưa xong & hóa đơn tạm, ghi sự cố thất thoát – N7, P7) | Thu ngân, Quản lý | B16, N7 🟨 | NV15 |
| 4.6 | Xác nhận dọn bàn | Xem danh sách bàn `ChoDon` kèm thời gian chờ và xác nhận đã dọn sạch để trả bàn về trạng thái `Trong` (bàn gộp xác nhận từng bàn) | Dọn bàn | B16 | NV16 |

#### 5. Quản lý gọi món

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 5.1 | Lập và gửi phiếu gọi món | Chọn món, số lượng, ghi chú (kèm gợi ý ghi chú nhanh N12), xem lại để xác nhận với khách rồi gửi; hệ thống kiểm tra `ConPhucVu`, chốt `DonGiaBan`, lưu `PhieuOrder`/`ChiTietOrder` và tự phân bổ món ăn tới Bếp, bia/đồ uống tới Quầy | Phục vụ | B6, B8, N12 🟨 | NV04, NV05 |
| 5.2 | Gọi bổ sung món | Gọi thêm phiếu order mới vào lượt đang mở hoặc bấm gọi nhanh `+1` cho các loại bia bàn đã gọi; nếu bàn đang `ChoThanhToan` chưa có khoản thu thì tự mở lại lượt và hủy hóa đơn tạm (R11, P2) | Phục vụ | B7 | NV09 |
| 5.3 | Thay đổi và hủy món | Sửa số lượng/ghi chú hoặc hủy ngay món ở trạng thái `DaDat`; gửi yêu cầu hủy (`ChoHuy`) khi món đang `DangChuanBi`; bắt buộc chọn/nhập lý do và ghi lịch sử `LichSuTrangThaiMon` (R2) | Phục vụ | B12 | NV10 |

#### 6. Quản lý chế biến món

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 6.1 | Theo dõi hàng đợi chế biến | Xem danh sách món chờ làm, đang làm, chờ hủy theo thứ tự đặt kèm số bàn, ghi chú, đồng hồ kép (tổng thời gian chờ / thời gian nấu, cảnh báo đỏ > 15 phút); riêng Quầy hỗ trợ chế độ gom đồ uống theo loại (N2) | Bếp, Quầy | B9, N2 🟨 | NV05 |
| 6.2 | Cập nhật trạng thái chế biến | Chuyển trạng thái chế biến từng món (`DaDat` → `DangChuanBi` → `SanSang`), ghi lịch sử `LichSuTrangThaiMon` và phát thông báo món sẵn sàng cho phục vụ phụ trách (D5) | Bếp, Quầy | B9 | NV05 |
| 6.3 | Xử lý yêu cầu hủy món | Xem thẻ món đang `ChoHuy` để đồng ý hủy (`DaHuy`) hoặc từ chối hủy kèm lý do (quay lại `DangChuanBi` không reset đồng hồ chờ/nấu), ghi lịch sử và báo kết quả cho phục vụ (R2) | Bếp, Quầy | B12 | NV10 |

#### 7. Phục vụ bàn và xử lý sự cố

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 7.1 | Theo dõi thông báo trạng thái món | Theo dõi danh sách và thông báo thời gian thực các món `SanSang`, món vừa hết (`KhongPhucVu`) và kết quả xác nhận/từ chối hủy món thuộc các lượt phụ trách | Phục vụ | B10, B11 | NV06, NV07 |
| 7.2 | Xác nhận đã phục vụ món | Nhận món tại bếp/quầy, mang ra bàn và xác nhận chuyển trạng thái `SanSang` → `DaPhucVu`, ghi lịch sử và tự gỡ món khỏi danh sách thông báo | Phục vụ | B11 | NV07 |
| 7.3 | Ghi nhận và xử lý yêu cầu chăm sóc bàn | Ghi nhận các yêu cầu phát sinh không tính tiền (đá, cốc, khăn, tương ớt…) của lượt đang mở và đánh dấu đã hoàn thành (`Moi` → `DaXuLy`) | Phục vụ | B13 | NV08 |
| 7.4 | Lập phiếu sự cố phục vụ | Ghi nhận sự cố phát sinh (sai món, thiếu món, ra chậm, chất lượng món, khác), mô tả chi tiết và gắn món liên quan (nếu có) gửi Quản lý | Phục vụ | B13 | NV11 |
| 7.5 | Xử lý và đóng phiếu sự cố | Quản lý tiếp nhận (`DangXuLy`), chọn phương án xử lý (làm lại món, trả món không tính tiền, giảm giá cho bàn tự nhập `1–100%`, xử lý tại chỗ không bù trừ) và đóng phiếu (`DaXuLy`), tự đồng bộ `CachXuLy` sang Phục vụ và ghi chú kèm mức giảm sang Thu ngân (D9, P3, P4) | Quản lý | B13 | NV11 |

#### 8. Quản lý thanh toán

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 8.1 | Tiếp nhận yêu cầu thanh toán | Rà soát toàn bộ món và tạm tính với khách; chặn gửi nếu còn món chưa phục vụ (R4, P1); chuyển lượt và bàn sang `ChoThanhToan` báo Thu ngân | Phục vụ | B14 | NV13 |
| 8.2 | Lập hóa đơn thanh toán | Tự động tính tạm tính bằng tổng `SoLuong × DonGiaBan` loại trừ món không tính tiền (`DaHuy`, `KhongPhucVu`, `TraLai`, `ChoHuy` – R3), tạo hóa đơn `ChuaThanhToan` (hoặc mở lại hóa đơn tạm đang có – D8) | Thu ngân, Quản lý | B15 | NV14 |
| 8.3 | Áp dụng giảm giá hóa đơn | Chọn lý do giảm giá cố định và kiểm tra điều kiện (Khách đoàn ≥ 10 khách: 5%; Bù sự cố: Thu ngân tự chọn 5%/10%, hoặc tự áp đúng mức `1–100%` kèm ghi chú từ Quản lý ở phiếu sự cố và lưu `MaNVDuyetGiam` – R10, D7) | Thu ngân, Quản lý | N5 🟨 | NV14 |
| 8.4 | Ghi nhận thanh toán | Thu tiền mặt (tự tính tiền thừa) và/hoặc chuyển khoản (ảnh QR tĩnh), hỗ trợ trả nhiều khoản kết hợp nhiều phương thức (N4, D15) và xác nhận miễn phí `0đ` khi giảm `100%`; thu đủ thì chốt `DaThanhToan` không sửa được (R9) và xuất bản in hóa đơn 80mm cho khách | Thu ngân, Quản lý | B15, N4 🟨 | NV14 |
| 8.5 | Tổng kết tiền thu theo ca | Tra cứu số hóa đơn, tổng tiền mặt, tổng chuyển khoản và danh sách khoản thu theo ngày và ca làm việc (Thu ngân xem két cá nhân, Quản lý xem tổng hợp toàn quán kèm cột Thu ngân) | Thu ngân, Quản lý | N13 🟨 | – |

#### 9. Giám sát và thống kê báo cáo

9.2–9.5 hỗ trợ lọc theo ngày / tuần / tháng / quý / năm (tuần tính từ thứ Hai), chuyển kỳ nhanh ◀ ▶ hoặc chọn thẳng kỳ, và hỗ trợ xuất dữ liệu báo cáo kỳ đang xem ra tệp CSV (N14 🟨).

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 9.1 | Theo dõi tổng quan hoạt động quán | Xem bảng điều hành tức thời toàn quán: số bàn theo trạng thái & 3 khu, danh sách phục vụ trực ca, các lượt đang mở kèm tạm tính, số sự cố mới chưa nhận và tổng tiền thực thu trong ngày | Quản lý | B4, B19 | – |
| 9.2 | Thống kê doanh thu | Thống kê tổng doanh thu từ hóa đơn `DaThanhToan`, số hóa đơn, trung bình/hóa đơn, tách tiền mặt và chuyển khoản kèm tỷ lệ % | Quản lý | B19, N14 🟨 | – |
| 9.3 | Thống kê món bán chạy | Thống kê top 5 món được gọi nhiều nhất theo số lượng phục vụ trong kỳ | Quản lý | N8 🟨, N14 🟨 | – |
| 9.4 | Thống kê sản lượng bia tiêu thụ | Thống kê số lượng các loại bia (cốc, ca 1L, ca 2L, tháp) đã phục vụ trong kỳ | Quản lý | N11 🟨, N14 🟨 | – |
| 9.5 | Thống kê món hủy và trả lại | Thống kê danh sách món bị hủy hoặc trả lại kèm lý do, thời điểm và nhân viên thao tác | Quản lý | N11 🟨, N14 🟨 | – |

**Đối chiếu:** 9 chức năng chính, 36 chức năng lá (100% đã cài đặt, khớp tuyệt đối với 10 router trong `src/routes/`). **17/17 nghiệp vụ (NV01–NV17)** và **19/19 chức năng bắt buộc (B1–B19)** đều phủ kín. N1 (bia theo cốc/ca/tháp) là dữ liệu mẫu nên không tạo chức năng riêng; N10 (*Quản lý danh mục món*) chưa cài đặt nên không đưa vào BFD chính thức và được ghi nhận tại Chương 10 (Hạn chế & Hướng phát triển).

---

## 4. Ánh xạ Use Case – BFD – Nghiệp vụ

| UC | Tên | BFD | NV | Tác nhân |
| --- | --- | --- | --- | --- |
| UC01 | Đăng nhập | 1.1 | NV01 | Tất cả |
| UC02 | Quản lý món | 2.1, 2.2 | NV03, NV06 | Quản lý (bật/tắt: thêm Bếp, Quầy) |
| UC03 | Phân công ca | 3.1 | NV01 | Quản lý |
| UC04 | Nhận ca | 3.2 | NV01 | Phục vụ |
| UC05 | Bàn giao ca | 3.3 | NV17 | Phục vụ, Quản lý |
| UC06 | Xem sơ đồ / dashboard bàn | 4.1, 4.2 | NV01, NV12 | Phục vụ, Quản lý |
| UC07 | Mở bàn | 4.3 | NV02 | Phục vụ |
| UC08 | Chuyển bàn 🟨 | 4.4 | – | Phục vụ |
| UC09 | Dọn bàn | 4.6 | NV16 | Dọn bàn |
| UC10 | Gọi món – *include* tra cứu thực đơn, xác nhận order; *extend*: ghi chú nhanh | 2.3, 5.1 | NV03, NV04, NV05 | Phục vụ |
| UC11 | Gọi thêm | 5.2 | NV09 | Phục vụ |
| UC12 | Đổi / hủy món – *extend*: xử lý yêu cầu hủy món | 5.3, 6.3 | NV10 | Phục vụ, Bếp, Quầy |
| UC13 | Cập nhật trạng thái chế biến – *extend*: gom đồ uống theo loại | 6.1, 6.2 | NV05 | Bếp, Quầy |
| UC14 | Báo hết món | 2.2 | NV06 | Bếp, Quầy |
| UC15 | Xác nhận phục vụ món | 7.1, 7.2 | NV07 | Phục vụ |
| UC16 | Ghi nhận yêu cầu chăm sóc | 7.3 | NV08 | Phục vụ |
| UC17 | Xử lý sự cố | 7.4, 7.5 | NV11 | Phục vụ (lập phiếu), Quản lý (xử lý, đóng) |
| UC18 | Yêu cầu thanh toán | 8.1 | NV13 | Phục vụ |
| UC19 | Thanh toán hóa đơn – *extend*: giảm giá, trả kết hợp, in hóa đơn | 8.2–8.4 | NV14 | Thu ngân, Quản lý |
| UC20 | Đóng lượt (*extend*: khách bỏ về – chỉ Quản lý) | 4.5 | NV15 | Thu ngân, Quản lý |
| UC21 | Xem báo cáo thống kê – *extend* 🟨: xuất CSV | 9.2–9.5 | – | Quản lý |
| UC22 | Quản lý nhân viên và tài khoản 🟨 | 1.2, 1.3 | – | Quản lý |
| UC24 | Xem tổng kết thu theo ca 🟨 | 8.5 | – | Thu ngân, Quản lý |
| UC25 | Theo dõi tổng quan hoạt động quán | 9.1 | – | Quản lý |
| *(UC23)* | *Quản lý danh mục 🟨 (chưa cài đặt – N10, chuyển Hướng phát triển)* | *Ngoài phạm vi BFD* | – | *Quản lý* |

Đặc tả kỹ (tiền/hậu điều kiện, luồng chính 3–9 bước, luồng thay thế, ngoại lệ) tối thiểu cho: UC07, UC10, UC12, UC13, UC15, UC18, UC19, UC05.

---

## 5. Mô hình dữ liệu (17 bảng)

Đây là danh sách **chuẩn** để vẽ ERD và viết `schema.sql`. Tên bảng và cột phải khớp tuyệt đối. **In đậm** = khóa chính; `→` = khóa ngoại; `?` = được để trống.

| Bảng | Thuộc tính | Ghi chú |
| --- | --- | --- |
| KhuVuc | **MaKV**, TenKV, MoTa | Trong nhà / Tầng 2 / Vỉa hè |
| Ban | **MaBan**, SoBan, SoGhe, TrangThai, MaKV→KhuVuc | |
| NhanVien | **MaNV**, HoTen, SDT, VaiTro, NgayVaoLam, TrangThai | VaiTro: `PhucVu`, `Bep`, `Quay`, `ThuNgan`, `DonBan`, `QuanLy` |
| TaiKhoan | **TenDangNhap**, MatKhauHash, MaNV→NhanVien | |
| CaLamViec | **MaCa**, TenCa, GioBatDau, GioKetThuc | |
| PhanCong | **MaNV, MaCa, NgayLam**, MaKV?→KhuVuc | Phân công ca (NV01). Phục vụ có khu; thu ngân, dọn bàn để trống |
| BanGiaoCa | **MaBG**, MaNVGiao→NhanVien, MaNVNhan→NhanVien, MaCa→CaLamViec, NgayLam, ThoiGian, GhiChu | NV17 |
| DanhMuc | **MaDM**, TenDM, ThuTu, NoiCheBien | NoiCheBien: `Bep`, `Quay` → tự tách order |
| MonAn | **MaMon**, TenMon, MaDM→DanhMuc, DonGia, DonViTinh, ConPhucVu, LaMonDacBiet, ThoiGianCheBien | Cốc/ca/tháp bia là các món riêng |
| LuotPhucVu | **MaLuot**, MaNV→NhanVien, SoKhach, GioVao, GioRa?, TrangThai | Một lần một nhóm khách ngồi; MaNV = phục vụ phụ trách; không có FK MaBan |
| LuotPhucVu_Ban | **MaLuot, MaBan**, TuLuc, DenLuc? | Một lượt nhiều bàn (gộp); chuyển bàn = đóng dòng cũ + thêm dòng mới; một bàn chỉ thuộc tối đa 1 lượt đang mở (DenLuc rỗng) |
| PhieuOrder | **MaOrder**, MaLuot→LuotPhucVu, MaNV→NhanVien, ThoiGian | Nhiều phiếu / lượt (NV04 + NV09) |
| ChiTietOrder | **MaOrder, STT**, MaMon→MonAn, SoLuong, DonGiaBan, GhiChu, NoiCheBien, TrangThai, LyDo | **DonGiaBan chốt giá lúc gọi** |
| LichSuTrangThaiMon | **MaLS**, (MaOrder, STT)→ChiTietOrder, TrangThaiCu, TrangThaiMoi, ThoiDiem, MaNV→NhanVien, LyDo | Mỗi lần món đổi trạng thái |
| YeuCauSuCo | **MaYC**, MaLuot→LuotPhucVu, (MaOrder, STT)?→ChiTietOrder, Loai, NoiDung, TrangThai, MaNVTao, MaNVXuLy?, TGTao, TGXuLy?, CachXuLy | Gộp chăm sóc (NV08) và sự cố (NV11) |
| HoaDon | **MaHD**, MaLuot→LuotPhucVu, MaNVThuNgan, ThoiGianLap, TamTinh, GiamGia, LyDoGiam, MaNVDuyetGiam?, PhuThu, TongTien, TrangThai | Hóa đơn bị hủy (R11) được giữ lại, nên MaLuot chỉ duy nhất trong các hóa đơn chưa hủy (D8). `MaNVDuyetGiam` lưu mã Quản lý khi áp mức giảm bù sự cố (1–100%) từ phiếu sự cố, để trống với mức thu ngân tự giảm ≤ 10% (D7) |
| ThanhToan | **MaTT**, MaHD→HoaDon, PhuongThuc, SoTien, TienKhachDua, TienThua, ThoiGian, MaNV→NhanVien | Nhiều khoản / hóa đơn → trả nhiều lần, trả kết hợp |

**Quan hệ chính:** KhuVuc 1–n Ban · LuotPhucVu n–n Ban (qua LuotPhucVu_Ban) · LuotPhucVu 1–n PhieuOrder · PhieuOrder 1–n ChiTietOrder · MonAn 1–n ChiTietOrder · DanhMuc 1–n MonAn · ChiTietOrder 1–n LichSuTrangThaiMon · LuotPhucVu 1–n YeuCauSuCo · LuotPhucVu 1–n HoaDon (tối đa 1 hóa đơn có hiệu lực) · HoaDon 1–n ThanhToan · NhanVien n–n CaLamViec (qua PhanCong, kèm khu vực) · NhanVien 1–1 TaiKhoan.

Giá trị trạng thái: dùng đúng bảng trong [`CLAUDE.md`](../../CLAUDE.md).

---

## 6. Các điểm đã chốt

Đã chốt ngày **05/12** theo các đề xuất (D1–D13 và P1–P5 phát hiện khi viết đặc tả use case); D14 chốt ngày **08/12**. Muốn đổi thì sửa cột cuối rồi sửa các mục liên quan.

| # | Câu hỏi | Đề xuất | Ảnh hưởng | Quyết định |
| --- | --- | --- | --- | --- |
| D1 | Bàn giao ca có cần bước người nhận xác nhận không? (khảo sát L10 có, mục 0 đã bỏ) | Không. Nếu muốn ghi nhận thì chỉ thêm cột `BanGiaoCa.DaXacNhan` | UC05, bảng BanGiaoCa | Không cần người nhận xác nhận; không thêm cột |
| D2 | `BanGiaoCa` không liên kết tới các lượt được giao. Báo cáo/vấn đáp có cần biết "giao những lượt nào" không? | Không thêm bảng; liệt kê lượt vào `GhiChu` khi bàn giao | ERD | Không thêm bảng; danh sách lượt được giao ghi vào `BanGiaoCa.GhiChu` |
| D3 | Khảo sát mục 5.1 có `LuotPhucVu.GhiChu` và `PhieuOrder` "số thứ tự lượt gọi", nhưng danh sách bảng ở mục 5 không có | Bỏ: số thứ tự lượt gọi tính được bằng `ORDER BY ThoiGian` | ERD | Bỏ cả hai; số thứ tự lượt gọi tính bằng `ORDER BY ThoiGian` |
| D4 | `PhieuOrder.TrangThai` dùng những giá trị nào? (CLAUDE.md chưa có) | Bỏ cột này, vì trạng thái theo dõi ở từng món; nếu giữ thì chỉ `DaGui` | ERD, CLAUDE.md | Bỏ cột `PhieuOrder.TrangThai`; trạng thái theo dõi ở từng món |
| D5 | Thông báo "món sẵn sàng" gửi cho ai: phục vụ phụ trách lượt hay mọi phục vụ của khu? | Phục vụ phụ trách lượt (`LuotPhucVu.MaNV`, phòng `phuc-vu:<MaNV>`) | UC15, socket | Phục vụ phụ trách lượt (phòng `phuc-vu:<MaNV>`) |
| D6 | Yêu cầu thanh toán khi còn món `DaDat`/`DangChuanBi`/`SanSang`: chặn hay chỉ cảnh báo? | Cảnh báo, phục vụ phải hủy hoặc chờ xong; món chưa xong không tính tiền | UC18, R4 | Cảnh báo và liệt kê món chưa phục vụ; phải chờ xong hoặc hủy hết mới gửi được yêu cầu (sửa theo P1) |
| D7 | Giảm giá > 10%: quản lý duyệt bằng cách nào? | Thu ngân nhập tài khoản + mật khẩu quản lý ngay trên form; lưu `MaNVDuyetGiam` | UC17, UC19 | Sửa ngày 09/12: thu ngân tự giảm tối đa 10%. **Cập nhật 15/12:** với sự cố, Quản lý tự nhập mức % giảm giá (1–100%) ngay trên phiếu sự cố (UC17), hệ thống lưu `HoaDon.MaNVDuyetGiam` và tự đồng bộ kèm ghi chú sang Thu ngân; không đổi schema |
| D8 | Một lượt có thể có hóa đơn `DaHuy` (R11) rồi hóa đơn mới, vậy `HoaDon.MaLuot` có UNIQUE không? | Không UNIQUE; kiểm tra "chỉ 1 hóa đơn chưa hủy" bằng code (hoặc partial unique index của SQLite) | schema | Không UNIQUE; code kiểm tra "chỉ 1 hóa đơn chưa hủy" trong transaction |
| D9 | Ai chuyển món sang `TraLai` khi xử lý sự cố, và giảm giá bù sự cố ghi vào đâu? | Người đóng phiếu sự cố (bếp/quản lý) chọn "Trả món" → `TraLai`; giảm giá bù ghi ở hóa đơn (`LyDoGiam`) | UC17 | Người đóng phiếu sự cố chọn "Trả món" → `TraLai`; giảm giá bù ghi ở `HoaDon.LyDoGiam` |
| D10 | Quản lý có được hủy hóa đơn đã thanh toán không? (khảo sát mục 2 có quyền này) | Không làm, vì luật R9 "không sửa hóa đơn đã thanh toán" | UC19 | Không làm (R9) |
| D11 | Khi gộp bàn, trạng thái các bàn đổi thế nào? | Mọi bàn của lượt đổi trạng thái cùng nhau | UC07, UC09 | Mọi bàn của lượt đổi trạng thái cùng nhau |
| D12 | Có đi khảo sát thực tế 1 quán bia (khảo sát hệ thống mục 7) không? | Có, nửa buổi, nếu kịp trước 05/12; nếu không thì ghi là hạn chế | Ch.1 báo cáo | Đi khảo sát nửa buổi nếu kịp; nếu không thì ghi là hạn chế trong báo cáo |
| D13 | `NhanVien.TrangThai` dùng những giá trị nào? (CLAUDE.md chưa có, N9 cần để khóa tài khoản) | `DangLam`, `NghiViec`; chỉ `DangLam` được đăng nhập | schema, CLAUDE.md, UC22 | `DangLam`, `NghiViec`; chỉ `DangLam` được đăng nhập |
| D14 | Phân công ca nhập từng ngày (1 form) hay lập lịch cả tuần? Nhân viên có tự đăng ký ca rồi chờ duyệt không? | Lịch tuần do quản lý nhập trước đầu tuần, không có đăng ký/chờ duyệt; chỉ cho phục vụ (vai trò khác không gắn với khu); mỗi ô chọn ca + khu; không làm full-time/part-time, chấm công | B3, 3.1, UC03, M2.4 | Lịch tuần, quản lý nhập thẳng, lưu theo ngày. **Sửa ngày 10/12:** phân ca cả thu ngân và dọn bàn; `PhanCong.MaKV` cho phép để trống |
| D15 | Có làm "chia đều N người" ở màn thu ngân không? (N4, 8.4, UC19 A5b) | Thu ngân nhập N, hệ thống gợi ý số tiền mỗi phần | N4, 8.4, UC19, M5.3 | **Chốt ngày 10/12:** không làm, vì bản mẫu màn thu ngân không có nút này. Giữ trả kết hợp: một hóa đơn nhiều khoản thu, nhiều phương thức; khách tự chia thì thu ngân ghi từng khoản |
| P1 | Món chưa phục vụ có tính tiền khi yêu cầu thanh toán không? (D6 mâu thuẫn với luật tính tiền) | Giữ luật tính tiền; bắt buộc xử lý hết món chưa phục vụ | UC18, R4 | Theo đề xuất |
| P2 | Khách gọi thêm khi hóa đơn tạm đã trả một phần? | Không cho mở lại | UC18, R11 | Không cho mở lại khi hóa đơn đã có dòng `ThanhToan` |
| P3 | Món làm lại do sự cố có tính tiền không? | Món lỗi không tính, món làm lại tính một lần | UC17 | Món lỗi chuyển `TraLai`; món làm lại gọi phiếu mới và tính tiền |
| P4 | Món `SanSang` nhưng khách không muốn nữa? | Xử lý qua phiếu sự cố | UC12, UC17 | Lập phiếu sự cố, quản lý quyết định trả món (`TraLai`) |
| P5 | Chuyển bàn thì bàn cũ về trạng thái nào? | `ChoDon` | UC08, UC09 | Bàn cũ chuyển `ChoDon` |
| P6 | Chuyển bàn khi nào, được sang khu khác không? | Chỉ khi đang phục vụ; phục vụ chỉ trong khu được phân công | UC08 | **Chốt 11/12:** chỉ khi lượt `DangPhucVu`; chuyển từng bàn một, tổng ghế sau khi chuyển phải đủ số khách; phục vụ chỉ sang bàn cùng khu được phân công (sang khu khác thì họ mất quyền với chính lượt đó, vì R6 yêu cầu mọi bàn của lượt thuộc khu của họ), quản lý chuyển được mọi khu |
| P7 | Khách bỏ về: lý do lưu ở đâu, món đang làm và hóa đơn tạm xử lý thế nào? | Ghi phiếu sự cố; hủy món chưa xong và hóa đơn tạm | UC20 | **Chốt 11/12:** `LuotPhucVu` không có cột lý do và không đổi schema, nên lý do và tiền thất thoát (tổng món `DaPhucVu`) ghi thành một phiếu `YeuCauSuCo` loại `Khac`, `DaXuLy`, `CachXuLy` = "Khách bỏ về". Món `DaDat`, `DangChuanBi`, `ChoHuy`, `SanSang` → `DaHuy` kèm lịch sử (ngoại lệ do quản lý quyết, không theo R2); hóa đơn tạm → `DaHuy`. Hóa đơn đã có khoản thu thì không cho, thu ngân xử lý tiếp |

---

## 7. Công nghệ

| Thành phần | Chọn | Ghi chú |
| --- | --- | --- |
| Runtime | **Node.js LTS**, cả nhóm cùng phiên bản (ghi vào README) | |
| Web | **Express** + **EJS** (render ở server) + JS thuần ở trình duyệt | Không dùng framework frontend |
| Giao diện | **Bootstrap 5** | Responsive sẵn cho điện thoại |
| Realtime | **Socket.IO** | Phòng theo vai trò: `bep`, `quay`, `thu-ngan`, `don-ban`, `quan-ly`, `phuc-vu:<MaNV>` |
| CSDL | **SQLite** qua **better-sqlite3**, SQL viết tay | ⚠ Nếu không cài được trên Windows thì dùng `node:sqlite` có sẵn trong Node |
| Đăng nhập | **express-session** + **bcrypt** | Đơn giản hơn JWT khi render ở server |
| Không dùng | ORM, TypeScript, Docker, bundler, framework CSS khác, thư viện biểu đồ | Bớt thứ AI có thể làm rối |

**Vì sao chọn** (dùng cho chương Kiến trúc): 1 project, chạy bằng `npm start`; mẫu Express/EJS rất phổ biến nên AI sinh code ít lỗi; SQLite là 1 file, reset bằng 1 lệnh, viết SQL thuần khớp với môn; demo bằng 1 laptop, điện thoại vào `http://<IP laptop>:3000`.

**Kiến trúc:** client–server 3 tầng: *Trình bày* (EJS theo vai trò) · *Nghiệp vụ* (route theo module: auth, ca, ban, order, bep, su-co, thanh-toan, quan-ly) · *Dữ liệu* (SQLite). Cấu trúc thư mục xem [`CLAUDE.md`](../../CLAUDE.md).

---

## 8. Các việc cần làm

> Cột "Giờ" là ước lượng công cho 1 người.

### Phân công (cập nhật 09/12/2026)

| Thành viên | Phụ trách |
| --- | --- |
| TV1 | **Thiết kế giao diện toàn hệ thống**: layout chung, `style.css`, menu, hướng dẫn giao diện ([HUONG_DAN_GIAO_DIEN.md](../03-thiet-ke/HUONG_DAN_GIAO_DIEN.md)), duyệt phần giao diện của mọi PR. Vẫn giữ module auth, ca, quan-ly (B1–B4, B17, B18) và CSDL |
| TV2 | Rà soát, hoàn thiện module ban, order (B5–B7, B12, N3) |
| TV3 | Rà soát, hoàn thiện module bếp, quầy (B8–B11, B13, N2) |
| TV4 | Rà soát, hoàn thiện module thanh toán, dọn bàn (B14–B16, B19, N4, N5, N7, N8) |

TV2–TV4 tự viết view EJS của module mình theo hướng dẫn giao diện; thành phần dùng chung nhiều trang thì đề xuất để TV1 thêm vào file chung.

### Định nghĩa xong chung cho mọi task code

1. Chạy được sau `npm run db:reset && npm start`.
2. Tự bấm thử đúng luồng.
3. Không còn lỗi đỏ trên console.
4. Đã commit và push lên nhánh.
5. **Tự giải thích được code đó làm gì.**

### M0 – Khởi động và nền tảng (02–03/12)

| Task | Giờ | Trạng thái |
| --- | --- | --- |
| M0.1 Họp 1 giờ: đọc kế hoạch này, chốt các điểm mở (mục 6), **phân công**, quy ước Git | 1 | |
| M0.2 Mỗi người cài Node LTS, Git, VS Code, draw.io; clone repo | 0,5 × 4 | |
| M0.3 Viết `CLAUDE.md`: công nghệ, cấu trúc, quy ước đặt tên, "không được làm" | 1 | ✅ |
| M0.4 Khởi tạo project Express + EJS + Bootstrap + Socket.IO; trang chủ; `npm start` chạy được | 1,5 | |

**DoD:** 4 máy chạy `npm install && npm start`, mở được `localhost:3000`.

### M1 – Khảo sát, phân tích và CSDL (03–04/12) · **ưu tiên số 1**

**Mục tiêu:** phân tích xong toàn bộ bài toán; CSDL chạy được kèm dữ liệu mẫu ở mọi trạng thái để các phần code làm song song được.

| Task | Giờ | Đầu ra |
| --- | --- | --- |
| M1.0 Chốt 13 điểm mở D1–D13, sửa lại mục 1, 4, 5 và khảo sát nghiệp vụ cho khớp | 1,5 | Kế hoạch + khảo sát đã đồng bộ |
| M1.1 **Sơ đồ phân rã chức năng** bằng draw.io từ mục 3 | 1,5 | `docs/02-dac-ta/BFD.drawio` + PNG |
| M1.2 Biểu đồ Use Case tổng + phân rã theo tác nhân (Phục vụ, Bếp/Quầy, Thu ngân/Dọn bàn, Quản lý) | 2,5 | `docs/02-dac-ta/UC_*.drawio` |
| M1.3a Biểu đồ hoạt động tổng thể (mục 1.2) | 1 | `docs/02-dac-ta/NV00_TongThe.drawio` |
| M1.3b Biểu đồ hoạt động có swimlane NV01–NV17 (ưu tiên NV04, NV05, NV07, NV13, NV14; NV04 đã có, rà lại) | 10 | `docs/02-dac-ta/NVxx_*.drawio` |
| M1.4 ERD (17 bảng, mục 5) + mô hình quan hệ | 2 | `docs/03-thiet-ke/ERD.drawio` |
| M1.5 `schema.sql` + `seed.sql` + lệnh `db:reset`. Dữ liệu mẫu: 30 bàn/3 khu, 6 tài khoản, khoảng 40 món (có cốc/ca/tháp), **vài lượt đang mở với món ở đủ trạng thái** | 3 | ⚠ `database/` |
| M1.6 Biểu đồ trạng thái Bàn, Lượt, Món, Hóa đơn (mục 1.7) | 1,5 | `docs/02-dac-ta/ST_*.drawio` |
| M1.7 Đặc tả Use Case (8 UC chính ở mục 4, còn lại đặc tả ngắn) | 8 | `docs/02-dac-ta/DAC_TA_USE_CASE.md` |
| M1.8 Đặc tả yêu cầu: chức năng (theo BFD), phi chức năng, luật nghiệp vụ → nháp Chương 3 | 2 | |

#### DoD (Mốc 1 – tối 04/12)

- Không còn ô trống ở cột "Quyết định" của mục 6.
- File `.drawio` + PNG nằm trong `docs/02-dac-ta/` và `docs/03-thiet-ke/`.
- BFD, Use Case, biểu đồ hoạt động dùng **cùng tên chức năng**; mỗi chức năng lá của BFD có Use Case tương ứng.
- `npm run db:reset` tạo DB không lỗi; **tên bảng và cột trong ERD trùng với schema**.
- Mỗi sơ đồ được 1 người khác soát.

⚠ **Rủi ro:** AI hay tự đổi tên cột hoặc thêm bảng. **Cách làm:** đưa đúng mục 5 cho AI; đọc lại từng bảng trước khi push.

#### Prompt gợi ý (M1.5)

> Đọc CLAUDE.md và docs/00-ke-hoach/KE_HOACH_BTL.md mục 5 và mục 6 (cột "Quyết định"). Viết database/schema.sql cho SQLite với ĐÚNG 17 bảng và tên cột như tài liệu, có PRIMARY KEY, FOREIGN KEY, CHECK cho các cột trạng thái. Không tự thêm bảng hay cột; nếu thấy thiếu thì liệt kê để tôi quyết. Sau đó viết database/seed.sql: 3 khu, 30 bàn, 6 tài khoản (mỗi vai trò 1 tài khoản, mật khẩu 123456 đã băm), khoảng 40 món chia danh mục có NoiCheBien, và 3 lượt đang mở có món ở các trạng thái khác nhau.

### M2 – Đăng nhập, sơ đồ bàn, mở bàn (05–07/12)

| Task | Giờ | BFD |
| --- | --- | --- |
| M2.1 Đăng nhập/đăng xuất bằng session + middleware kiểm tra vai trò + chuyển hướng theo vai trò | 3 | 1.1 |
| M2.2 Layout theo vai trò (menu khác nhau), responsive trên điện thoại | 1,5 | 1.1 |
| M2.3 Sơ đồ bàn theo khu: màu theo trạng thái, số khách, số phút đã ngồi | 3 | 4.1 |
| M2.4 Lịch phân công ca theo tuần (phục vụ × 7 ngày, mỗi ô chọn ca + khu, đếm người đi làm, chép tuần trước); phục vụ chỉ thao tác bàn thuộc khu mình | 3 | 3.1, 3.2 |
| M2.5 Mở bàn: nhập số khách, gợi ý bàn đủ ghế, chọn 1 hoặc nhiều bàn → tạo lượt phục vụ | 2,5 | 4.3 |

**DoD:** đăng nhập được 6 tài khoản; phục vụ mở bàn 5 cho 4 khách thì bàn chuyển màu *Có khách*; phục vụ khu khác không mở được bàn này.

#### Prompt gợi ý (M2.1)

> Đọc CLAUDE.md. Làm chức năng đăng nhập: trang /login, kiểm tra TaiKhoan bằng bcrypt, lưu MaNV và VaiTro vào session, middleware requireRole(...roles), sau khi đăng nhập chuyển tới /phuc-vu, /bep, /quay, /thu-ngan, /don-ban hoặc /quan-ly theo vai trò (tạm thời trang trống). Chỉ sửa các file liên quan đến auth và layout. Sau khi xong, ghi cách test bằng 6 tài khoản trong seed.

### M3 – Gọi món (05–09/12)

| Task | Giờ | BFD |
| --- | --- | --- |
| M3.1 Màn hình menu: tab danh mục, ô tìm, ẩn món `ConPhucVu = 0`, đánh dấu món đặc biệt | 3 | 2.3 |
| M3.2 Giỏ order (JS thuần) + ghi chú + màn hình xác nhận + Gửi → tạo `PhieuOrder` và `ChiTietOrder` (chốt `DonGiaBan`, `NoiCheBien`) ⚠ | 3 | 5.1 |
| M3.3 Trang chi tiết bàn: món theo từng phiếu, trạng thái, tạm tính | 2,5 | 5.1 |
| M3.4 Gọi thêm (phiếu mới, cùng lượt) + nút **+1 cốc** cho các món bia | 2 | 5.2 |
| M3.5 Đổi/hủy món theo R2; ghi `LichSuTrangThaiMon` kèm lý do ⚠ | 3 | 5.3 |

**DoD:** một bàn có 2 phiếu order, DB đúng số dòng và đúng giá; 3 test case hủy món (mỗi trạng thái 1 case) cho kết quả đúng.
⚠ **M3.2:** giỏ order bằng JS dễ rối. **Cách đơn giản hơn:** mỗi món có nút +/−, giỏ chỉ là một form HTML ẩn; đừng để AI dựng "mini React".
⚠ **M3.5:** viết 3 test case **trước** rồi mới đưa cho AI.

#### Prompt gợi ý (M3.2)

> Đọc CLAUDE.md và docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md (mục 1.2 bước 3–4, mục 3 T1). Làm màn hình gọi món cho phục vụ tại /phuc-vu/luot/:maLuot/goi-mon: menu theo danh mục, nút +/− mỗi món, ô ghi chú, nút "Xem lại" hiện danh sách để xác nhận, nút "Gửi" tạo 1 PhieuOrder và các ChiTietOrder (DonGiaBan lấy từ MonAn.DonGia, NoiCheBien lấy từ DanhMuc, TrangThai = 'DaDat'). Dùng EJS + JS thuần, không dùng framework. Không sửa schema. Chỉ sửa file trong module order.

### M4 – Bếp và quầy theo thời gian thực (05–09/12)

| Task | Giờ | BFD |
| --- | --- | --- |
| M4.1 Màn hình bếp và quầy (đọc dữ liệu mẫu): thẻ món, số bàn, ghi chú, đồng hồ chờ, đổi màu khi quá 15 phút | 3 | 6.1 |
| M4.2 Nút đổi trạng thái *Đang chuẩn bị* / *Sẵn sàng* + ghi `LichSuTrangThaiMon` | 2 | 6.2 |
| M4.3 Socket.IO: phòng theo vai trò; phát `order:new`, `item:status` ⚠ | 3 | 5.1, 7.1 |
| M4.4 Phục vụ nhận thông báo "Bàn X – món sẵn sàng" + nút *Đã phục vụ* | 2 | 7.1, 7.2 |
| M4.5 Nút "Hết món": `ConPhucVu = 0`, món đang chờ chuyển *Không phục vụ được*, báo phục vụ | 2,5 | 2.2 |
| M4.6 Bếp xác nhận hoặc từ chối yêu cầu hủy món đang làm (ghép với M3.5) | 1,5 | 6.3 |
| N2 Quầy gom đồ uống theo loại 🟨 | 1,5 | 6.1 |

**DoD:** mở 2 trình duyệt (phục vụ, bếp). Phục vụ gửi món thì bếp thấy trong ≤ 2 giây; bếp bấm *Sẵn sàng* thì phục vụ có thông báo; tải lại trang không mất dữ liệu.
⚠ **M4.3 là task rủi ro nhất.** **Phương án B:** trang bếp, quầy và phục vụ **tự tải dữ liệu mỗi 5 giây**. Nếu sau 3 giờ chưa chạy thì chuyển sang phương án B ngay.

#### Prompt gợi ý (M4.1)

> Đọc CLAUDE.md và docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md (mục 1.2 bước 5–7, mục 5.3 trạng thái Món). Làm màn hình /bep và /quay: lấy ChiTietOrder có NoiCheBien tương ứng và TrangThai thuộc ('DaDat','DangChuanBi','ChoHuy'), hiện dạng thẻ (tên món, số lượng, số bàn, ghi chú, số phút chờ), có nút chuyển trạng thái; mỗi lần chuyển ghi 1 dòng LichSuTrangThaiMon. CHƯA làm Socket.IO ở bước này. Không sửa schema, chỉ sửa file module bep.

### M5 – Thanh toán và kết thúc bàn (05–09/12)

| Task | Giờ | BFD |
| --- | --- | --- |
| M5.1 Yêu cầu thanh toán: rà soát món, cảnh báo món chưa xong, bàn → *Chờ thanh toán*; mở lại (R11) | 2,5 | 8.1 |
| M5.2 Màn hình thu ngân: danh sách bàn chờ thanh toán, lập hóa đơn tự tính (R3) ⚠ | 3 | 8.2 |
| M5.3 Ghi nhận `ThanhToan`: tiền mặt (tiền thừa) / chuyển khoản (ảnh QR tĩnh + số tiền); nhiều khoản, trả kết hợp | 3 | 8.4 |
| M5.4 Trang in hóa đơn (CSS cho in + `window.print()`) | 1,5 | 8.4 |
| M5.5 Đóng bàn → *Chờ dọn*; màn hình dọn bàn → *Trống* | 2 | 4.5, 4.6 |
| N5 Giảm giá: thu ngân chọn lý do ≤ 10%, Quản lý tự nhập 1–100% ở phiếu sự cố 🟨 | 1,5 | 8.3 |

**DoD:** test case "bàn có 1 món hủy, 1 món trả lại, trả 2 lần (tiền mặt + chuyển khoản)" ra tổng tiền đúng; bàn quay về *Trống*.
⚠ **M5.2:** AI hay cộng nhầm cả món đã hủy. Tính tổng bằng **1 câu SQL có điều kiện trạng thái**, rồi kiểm tra bằng tay với test case.
⚠ **QR:** **không** tích hợp cổng thanh toán thật, chỉ hiện ảnh QR của tài khoản mẫu và số tiền.

#### Prompt gợi ý (M5.2)

> Đọc CLAUDE.md và docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md (mục 1.2 bước 13–16, mục 3 T13–T14, T18). Làm màn hình /thu-ngan: danh sách LuotPhucVu có TrangThai 'ChoThanhToan'; trang lập hóa đơn tính TamTinh = tổng SoLuong*DonGiaBan của ChiTietOrder có TrangThai KHÔNG thuộc ('DaHuy','KhongPhucVu','TraLai','ChoHuy'), cho nhập GiamGia, tạo HoaDon. Viết hàm tính tiền riêng và cho tôi 3 ví dụ số để tự kiểm tra. Không sửa schema, chỉ sửa file module thanh-toan.

**🏁 Mốc 2 – tối 09/12: demo nội bộ luồng chính**, cả nhóm ngồi cùng nhau, 1 giờ:
Mở bàn → gọi bia và món → bếp/quầy làm → phục vụ mang ra → gọi thêm → hủy 1 món → thanh toán kết hợp tiền mặt + chuyển khoản → dọn bàn.

### M6 – Nghiệp vụ phụ và quản lý (10–11/12)

Đóng băng tính năng tối 11/12.

| Task | Giờ | BFD |
| --- | --- | --- |
| M6.1 Bàn giao ca (B17): liệt kê việc dở, chọn người nhận, chuyển phụ trách, ghi `BanGiaoCa` ⚠ | 3 | 3.3 |
| M6.2 Dashboard ưu tiên bàn (B18) theo luật cố định | 2,5 | 4.2 |
| M6.3 Quản lý món (B2): thêm, sửa giá, ảnh món, bật/tắt | 2 | 2.1, 2.2 |
| M6.4 Chặn hai người cùng sửa một bàn (T24): khi UPDATE kiểm tra trạng thái cũ | 1 | – |
| M6.5 Yêu cầu chăm sóc và phiếu sự cố (B13) | 3 | 7.3–7.5 |
| M6.6 Chuyển bàn (N3) 🟨 | 2 | 4.4 |
| M6.7 Khách bỏ về (N7) + món bán chạy (N8) 🟨 | 3 | 4.5, 9.3 |
| M6.8 Biểu đồ tuần tự cho các UC chính, **vẽ theo code thật** (9 biểu đồ) | 8 | – |
| M6.9 Biểu đồ lớp (lớp phân tích Boundary/Control/Entity + lớp thiết kế) | 2 | – |
| M6.10 Sơ đồ kiến trúc + sơ đồ triển khai | 1 | – |
| M6.11 Quản lý nhân viên và tài khoản (N9) 🟨 | 3 | 1.2, 1.3 |
| M6.12 Báo cáo sản lượng bia, món hủy / trả lại (N11) 🟨 | 2 | 9.4, 9.5 |
| M6.13 Ghi chú nhanh khi gọi món (N12) 🟨 | 1 | 5.1 |
| M6.14 Tổng kết thu theo ca (N13) 🟨 | 1,5 | 8.5 |
| M6.15 Quản lý danh mục (N10 – chưa cài đặt, chuyển Hướng phát triển) 🟨 | 1,5 | – |
| M6.16 Thống kê doanh thu (B19) + tổng quan hoạt động quán + bộ lọc ngày / tuần / tháng / quý / năm | 2 | 9.1, 9.2 |
| M6.17 Xuất báo cáo ra CSV (N14) 🟨 | 1 | 9.2–9.5 |

**DoD:** đi được đủ 17 nghiệp vụ trên web; biểu đồ tuần tự khớp với code.
⚠ **M6.1:** nếu không kịp thì chỉ làm trang **liệt kê việc dở** cộng **đổi người phụ trách cho từng lượt**.

#### Prompt gợi ý (M6.1)

> Đọc CLAUDE.md và docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md (mục 1.2 bước 17, mục 3 T21). Làm trang /phuc-vu/ban-giao-ca: liệt kê LuotPhucVu đang mở mà tôi phụ trách, các ChiTietOrder chưa phục vụ và HoaDon chưa thanh toán; chọn nhân viên nhận (phục vụ của ca sau), bấm Bàn giao → cập nhật MaNV của các lượt đó và ghi 1 dòng BanGiaoCa. Không sửa schema. Trước khi code, mô tả các câu SQL sẽ dùng để tôi duyệt.

### M7 – Kiểm thử và ổn định (12/12)

| Task | Giờ |
| --- | --- |
| M7.1 Viết và chạy test case thủ công (≥ 20 case: bình thường + ngoại lệ, phủ R1–R11) → `docs/04-kiem-thu/` | 6 |
| M7.2 Sửa lỗi tìm được (chỉ sửa lỗi, **không thêm tính năng**) | 4 |
| M7.3 Clone repo vào thư mục mới, làm theo README từ đầu, sửa README đến khi chạy được | 1 |
| M7.4 Dữ liệu mẫu cho demo (tên món thật, giá hợp lý, 2–3 bàn đang ngồi sẵn) | 0,5 |

**DoD:** mọi test case đạt hoặc lỗi được ghi rõ là "hạn chế"; chạy từ đầu theo README trên máy sạch thành công.

### M8 – Báo cáo, slide, demo (song song suốt dự án, chốt 12–15/12)

Chi tiết ở mục 10.

---

## 9. Lịch theo ngày

Hôm nay **03/12**. **Đậm** = mốc kiểm tra.

| Ngày | Việc chính | Mốc |
| --- | --- | --- |
| T4 02/12 | M0.3 ✅ | |
| **T5 03/12** | M0.1 (chốt điểm mở + phân công), M0.2, M0.4, M1.0, M1.1, M1.2, M1.3a; bắt đầu M1.3b | Web trống chạy trên 4 máy |
| T6 04/12 | M1.3b xong, M1.4, M1.5, M1.6, M1.7, M1.8; báo cáo Ch.1 | **Mốc 1: phân tích xong + DB chạy được** |
| T7 05/12 | M2.1, M3.1, M4.1, M5.2 | |
| CN 06/12 | M2.2, M2.3, M2.5, M4.2, M4.3 (bắt đầu), M5.1 | |
| T2 07/12 | M2.3 xong, M2.4, M3.2, M4.3, M5.3 | |
| T3 08/12 | Gộp nhánh; M3.3, M3.4, M4.4, M4.5, M5.4, M5.5; báo cáo Ch.2–5 | |
| T4 09/12 | Sửa lỗi tích hợp; M3.5, M4.6, N2, N5 | **Mốc 2: demo nội bộ** |
| T5 10/12 | M6.1, M6.5, M6.6, M6.7, M6.8 (bắt đầu), M6.16; báo cáo Ch.6 | |
| T6 11/12 | M6.2, M6.3, M6.4, M6.8 xong, M6.9, M6.10, M6.17 (nếu kịp); báo cáo Ch.7–8 | **Đóng băng tính năng** |
| T7 12/12 | M7.1–M7.4; báo cáo Ch.9–10; kịch bản demo; khung slide | Bản báo cáo nháp đủ chương |
| CN 13/12 | 🛟 **DỰ PHÒNG**. Nếu đúng tiến độ: gộp báo cáo, slide, quay video demo | |
| T2 14/12 | 🛟 **DỰ PHÒNG** (sáng) · tập demo (tối) | **Tập demo 2 lần + hỏi đáp thử** |
| T3 15/12 | Checklist mục 12, nộp | **NỘP** |

### Quy tắc dự phòng

- Ngày 13 và 14/12 **không xếp việc mới**, chỉ dùng cho việc bị trễ.
- Nếu tối 04/12 phân tích chưa xong: vẫn bắt đầu code từ 05/12 với phần đã chốt (schema là bắt buộc), sơ đồ còn thiếu làm song song.
- Nếu tối 09/12 luồng chính chưa chạy: **cắt hết 🟨** (trừ N1), dồn người hỗ trợ phần đang trễ.
- Nếu tối 11/12 vẫn còn task 🟥 dở: làm bản gọn đã ghi ở dấu ⚠ của task đó.

**Họp ngắn 15 phút mỗi tối** (Zalo/Meet): hôm nay xong gì, mai làm gì, đang vướng gì. Ai vướng quá 45 phút thì báo ngay, không ngồi một mình với AI.

---

## 10. Báo cáo, slide, demo

### 10.1. Báo cáo: viết song song với code

| Chương | Nội dung | Viết ngày | Nguồn có sẵn | Lesson |
| --- | --- | --- | --- | --- |
| 1. Khảo sát và mô tả bài toán | Hiện trạng, các hệ thống tham khảo, quy trình, tác nhân, phạm vi | 03–04/12 | 2 file khảo sát, mục 1–2 | 1A, 2 |
| 2. Mô hình hóa nghiệp vụ | Sơ đồ phân rã chức năng, biểu đồ hoạt động tổng thể + 17 nghiệp vụ có swimlane | 04–08/12 | M1.1, M1.3 | A2 |
| 3. Đặc tả yêu cầu | Yêu cầu chức năng/phi chức năng, luật nghiệp vụ, máy trạng thái | 04/12 | Mục 1.5–1.7, M1.6, M1.8 | 2, 7 |
| 4. Mô hình Use Case | Biểu đồ + đặc tả | 05–08/12 | M1.2, M1.7 | A1, 7 |
| 5. Mô hình dữ liệu | ERD, chuyển sang mô hình quan hệ (nêu quy tắc chuyển đổi), từ điển dữ liệu | 08/12 | M1.4, `schema.sql` | 4, 6b |
| 6. Phân tích kiến trúc | Client–server, phân tầng, sơ đồ triển khai | 10/12 | Mục 7, M6.10 | 5, 8 |
| 7. Phân tích Use Case | Lớp Boundary/Control/Entity, biểu đồ tuần tự, biểu đồ lớp | 11/12 | M6.8, M6.9 | 9 |
| 8. Thiết kế | Giao diện (ảnh chụp), kiểm soát (phân quyền, ràng buộc), CSDL vật lý | 11/12 | Ảnh chụp màn hình | 6a |
| 9. Cài đặt và kiểm thử | Công nghệ, bảng test case, kết quả | 12/12 | M7.1 | – |
| 10. Kết luận | Kết quả, hạn chế (các mục 🟩), hướng phát triển, **bảng phân công và đóng góp** | 12/12 | | – |
| Gộp và định dạng Word | Mục lục, đánh số hình và bảng | 13/12 (dự phòng) | | |

### 10.2. Slide, demo, vấn đáp

- [ ] **12/12** – Kịch bản demo (5–7 phút, theo luồng của Mốc 2 cộng 1 tình huống ngoại lệ: hết món hoặc hủy món).
- [ ] **12–13/12** – Slide 15–20 trang: bài toán → khảo sát → BFD → Use Case → hoạt động → ERD → kiến trúc → demo → kết luận.
- [ ] **13/12** – Quay video demo dự phòng 3–5 phút, lưu trong `docs/05-bao-cao/` hoặc Drive.
- [ ] **14/12 tối** – Tập demo 2 lần, bấm giờ; người hỏi thử đóng vai thầy.
- [ ] **14/12** – Mỗi người tự viết nửa trang cho **Câu 4 của đề thi thử** (2 điểm): (a) 1 quy trình mình đã mô hình hóa: tác nhân, luồng chính, dữ liệu vào/ra, ngoại lệ, loại sơ đồ đã dùng và vì sao; (b) 1 quyết định thiết kế mình đóng góp: vấn đề → phương án → lý do → ưu/nhược. Gợi ý quyết định:
  - phân công theo *khu vực* thay vì theo bàn; phân quyền ở middleware;
  - Socket.IO hay polling; chọn SQLite;
  - tách `LuotPhucVu` → nhiều `PhieuOrder` để gọi thêm; khóa (MaOrder, STT) thay vì (MaOrder, MaMon);
  - luật hủy món theo trạng thái chế biến, trạng thái `ChoHuy`;
  - định tuyến món theo `DanhMuc.NoiCheBien`; lưu `LichSuTrangThaiMon` để phát hiện món chậm;
  - chốt `DonGiaBan` lúc gọi; tách `ThanhToan` khỏi `HoaDon`; `LuotPhucVu_Ban` để gộp/chuyển bàn.

---

## 11. Quản lý rủi ro khi vibe code

| # | Rủi ro | Dấu hiệu | Phòng tránh | Phương án B |
| --- | --- | --- | --- | --- |
| R1 | AI sinh code lỗi hoặc không chạy | Lỗi đỏ, trang trắng | Giao task nhỏ (1 màn hình hoặc 1 chức năng), chạy thử ngay, **commit mỗi khi chạy được** | `git restore` về commit chạy được gần nhất, giao lại cho AI với mô tả hẹp hơn |
| R2 | **Vòng lặp sửa lỗi**: AI sửa chỗ này hỏng chỗ kia | Sửa quá 3 lần cùng một lỗi | **Luật 3 lần / 45 phút**: quá mức thì dừng | Quay về commit tốt, mở phiên AI mới, dán **đúng thông báo lỗi** và file liên quan; hoặc nhờ người khác xem |
| R3 | Nhiều người, nhiều phiên AI sửa trùng file; AI tự đổi schema | Xung đột khi gộp, lỗi "no such column" | Mỗi module có file riêng; `CLAUDE.md` cấm sửa schema và file chung; `git pull` mỗi sáng | Schema chỉ đổi qua PR do người phụ trách CSDL duyệt; nếu vỡ thì `npm run db:reset` |
| R4 | Hết thời gian | Tối 09/12 luồng chính chưa chạy | Mốc 2 bắt buộc; 🟨 chỉ làm sau Mốc 2; đóng băng tính năng 11/12 | Cắt 🟨, dùng bản gọn ở các dấu ⚠, dùng 2 ngày dự phòng |
| R5 | Mất code | – | **Push lên GitHub mỗi ngày**, mỗi việc một nhánh; không để AI chạy lệnh git nguy hiểm | Lấy lại từ GitHub |
| R6 | Demo lỗi (wifi, Socket.IO, dữ liệu bẩn) | – | `npm run db:reset` trước demo; 1 laptop + **điểm phát wifi từ điện thoại**; tập 2 lần | Nút *Làm mới* / polling; **video demo dự phòng** |
| R7 | Không hiểu code AI viết → không trả lời được khi vấn đáp | – | DoD có mục "tự giải thích được"; yêu cầu AI giải thích sau mỗi task | Ôn kỹ phần mình phụ trách và Câu 4 |
| R8 | Sơ đồ không khớp code | Biểu đồ tuần tự có hàm không tồn tại | Vẽ biểu đồ tuần tự và lớp **sau** khi code (M6.8); ERD khớp schema | Rà lại ngày 12/12, sửa sơ đồ cho khớp code |
| R9 | Không cài được `better-sqlite3` trên Windows | Lỗi khi `npm install` | Cả nhóm dùng cùng Node LTS | Dùng `node:sqlite` có sẵn trong Node, hoặc gói `sqlite3` |
| R10 | Phân tích kéo dài, lấn sang thời gian code | Tối 04/12 còn điểm mở chưa chốt | Chốt mục 6 ngay trong buổi họp M0.1 | Chọn theo cột "Đề xuất" và đi tiếp |

---

## 12. Checklist trước khi nộp (15/12)

### Code

- [ ] Clone repo vào thư mục mới → làm đúng theo README → chạy được, không cần sửa gì
- [ ] README ghi: phiên bản Node, lệnh cài, `npm run db:reset`, `npm start`, 6 tài khoản demo
- [ ] Dữ liệu mẫu đẹp: tên món thật, giá hợp lý, 2–3 bàn đang ngồi sẵn
- [ ] Không còn `console.log` rác, không có file `.env`, mật khẩu thật hay `node_modules/` trong repo
- [ ] Đi được đủ 17 nghiệp vụ trên web (đối chiếu bảng B1–B19)
- [ ] Mọi thay đổi đã gộp vào `main` và push

### Báo cáo

- [ ] Đủ 10 chương (mục 10.1), có mục lục, hình và bảng đánh số
- [ ] BFD, 17 biểu đồ hoạt động, Use Case + đặc tả, ERD, máy trạng thái, biểu đồ tuần tự, biểu đồ lớp, kiến trúc
- [ ] Tên bảng/cột trong báo cáo = ERD = `schema.sql`
- [ ] Ảnh chụp màn hình chức năng chính
- [ ] Bảng test case và kết quả
- [ ] Bảng phân công và đóng góp từng người
- [ ] Phần hạn chế ghi rõ các mục không làm
- [ ] Xuất PDF, kiểm tra font tiếng Việt

### Slide và demo

- [ ] Slide 15–20 trang, có sơ đồ chính và ảnh giao diện
- [ ] Kịch bản demo 5–7 phút đã tập ít nhất 2 lần
- [ ] Trước demo: sạc laptop, chạy `npm run db:reset`, kiểm tra điện thoại vào được `http://<IP>:3000`
- [ ] Video demo dự phòng (lưu offline trên laptop và trên Drive)
- [ ] Mỗi người đã chuẩn bị câu trả lời cho Câu 4

### Nộp

- [ ] File báo cáo, slide, link repo đúng định dạng và tên file theo yêu cầu
- [ ] Nộp trước hạn ít nhất vài giờ
