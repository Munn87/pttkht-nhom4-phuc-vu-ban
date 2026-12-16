# CHƯƠNG 8. THIẾT KẾ

> Bản nháp chương 8 của báo cáo. Gộp vào file Word ngày 13/12. Các chỗ `[Hình 8.x]` cần chèn ảnh chụp màn hình (xem danh sách ở mục 8.5).

Chương 6 đã trình bày thiết kế tổng thể (kiến trúc client–server, phân tầng, triển khai); chương 7 đã phân tích các ca sử dụng thành lớp và biểu đồ tuần tự. Chương này chuyển các đặc tả logic đó thành đặc tả vật lý, theo bốn phần của thiết kế hệ thống: **giao thức**, **giao diện**, **kiểm soát** và **cơ sở dữ liệu vật lý**. Mỗi quyết định thiết kế đều là thỏa hiệp giữa yêu cầu nghiệp vụ và điều kiện cụ thể của đề tài: một máy chủ chạy trên laptop, nhân viên dùng điện thoại và máy tính bảng qua wifi của quán, thời gian làm khoảng hai tuần.

## 8.1. Thiết kế giao thức

### 8.1.1. Hai kênh giao tiếp

Trình duyệt và máy chủ trao đổi qua hai kênh:

| Kênh | Dùng cho | Chiều |
| --- | --- | --- |
| **HTTP** (Express) | Tải trang, gửi thao tác ghi (mở bàn, gọi món, đổi trạng thái món, thanh toán…) | Trình duyệt → máy chủ |
| **WebSocket** (Socket.IO) | Báo "dữ liệu vừa thay đổi" để trình duyệt tải lại phần liên quan | Máy chủ → trình duyệt |

Quy ước quan trọng: **mọi thao tác ghi đều đi qua HTTP POST**, Socket.IO chỉ dùng để báo tin. Nhờ vậy phân quyền và kiểm tra dữ liệu chỉ cần đặt ở một chỗ (route HTTP), và khi mất kết nối Socket.IO thì hệ thống vẫn đúng, chỉ chậm hơn (xem 8.1.4).

### 8.1.2. Quy ước đường dẫn và kiểu yêu cầu

- Đường dẫn gốc theo vai trò: `/phuc-vu`, `/bep`, `/quay`, `/thu-ngan`, `/don-ban`, `/quan-ly`; tên viết kebab-case tiếng Việt không dấu.
- **GET** chỉ đọc, trả về trang HTML hoàn chỉnh (EJS render ở máy chủ) hoặc một **phần trang** (partial) để trình duyệt thay vào chỗ cũ khi cập nhật, ví dụ `GET /phuc-vu/luot/:maLuot/chi-tiet`, `GET /bep/hang-doi`, `GET /thu-ngan/danh-sach`.
- **POST** để ghi, có hai kiểu trả lời:
  - Form thường (đăng nhập, mở bàn, quản lý món, phân công, bàn giao ca): ghi xong thì **chuyển trang** (redirect) kèm thông báo một lần `req.session.thongBao`.
  - Thao tác nhanh trên màn hình đang mở (gọi món, +1 bia, hủy món, đổi trạng thái món, thu tiền, dọn bàn): gửi bằng `fetch`, máy chủ trả **JSON** `{ loai, thongBao }`, trình duyệt hiện thông báo nổi và tải lại phần trang.
- Mã trạng thái HTTP có nghĩa nghiệp vụ:

| Mã | Khi nào | Ví dụ thông báo |
| --- | --- | --- |
| 200 | Thành công | "Đã gửi 3 món tới bếp/quầy." |
| 400 | Dữ liệu gửi lên sai | "Chọn hoặc nhập lý do hủy" |
| 403 | Không đúng vai trò hoặc bàn không thuộc khu được phân công | "Bàn này không thuộc khu bạn được phân công" |
| 404 | Không tìm thấy bàn, lượt, món | "Không tìm thấy món" |
| 409 | Trạng thái đã đổi trong lúc thao tác (ghi đè đồng thời) | "Dữ liệu đã thay đổi, vui lòng tải lại" |

### Bảng 8.1. Mã trạng thái HTTP và ý nghĩa

**Ví dụ – gửi phiếu gọi món** (`POST /phuc-vu/luot/12/goi-mon`):

```text
Yêu cầu (application/x-www-form-urlencoded):
  phieu = [{"maMon":1,"soLuong":4,"ghiChu":""},{"maMon":18,"soLuong":1,"ghiChu":"ít cay"}]

Trả lời 200 (JSON):
  { "loai": "success", "thongBao": "Đã gửi 2 món tới bếp/quầy.", "chuyenDen": "/phuc-vu/ban/5" }

Trả lời 409 khi một món vừa hết:
  { "loai": "warning", "thongBao": "Món vừa hết, chọn lại: Bia hơi ca 1L" }
```

### 8.1.3. Danh sách giao thức theo phân hệ

| Phân hệ | GET (trang, phần trang) | POST (thao tác) |
| --- | --- | --- |
| Đăng nhập | `/login` | `/login`, `/logout` |
| Phục vụ | `/phuc-vu` (sơ đồ bàn, ưu tiên), `/phuc-vu/so-do-ban`, `/phuc-vu/uu-tien`, `/phuc-vu/mo-ban`, `/phuc-vu/ban/:maBan`, `/phuc-vu/luot/:maLuot/chi-tiet`, `/phuc-vu/luot/:maLuot/goi-mon`, `/phuc-vu/luot/:maLuot/su-co`, `/phuc-vu/luot/:maLuot/chuyen-ban`, `/phuc-vu/thong-bao`, `/phuc-vu/thong-bao/noi-dung`, `/phuc-vu/thong-bao/chua-xem`, `/phuc-vu/ban-giao-ca` | `/phuc-vu/mo-ban`, `/luot/:maLuot/goi-mon`, `/luot/:maLuot/them-bia`, `/luot/:maLuot/mon/:maOrder/:stt/sua`, `…/huy`, `…/da-phuc-vu`, `/luot/:maLuot/yeu-cau-thanh-toan`, `/luot/:maLuot/su-co`, `/yeu-cau/:maYC/xong`, `/luot/:maLuot/chuyen-ban`, `/phuc-vu/ban-giao-ca` |
| Bếp, quầy | `/bep`, `/quay`, `…/hang-doi`, `…/mon-an` | `…/mon/:hanhDong` (bắt đầu, sẵn sàng, đồng ý hủy, từ chối), `…/het-mon`, `…/ban-lai` |
| Thu ngân | `/thu-ngan` (chờ thanh toán, tổng kết ca – cả Thu ngân và Quản lý), `/thu-ngan/danh-sach` | `/luot/:maLuot/hoa-don`, `/hoa-don/:maHD/giam-gia`, `/hoa-don/:maHD/thanh-toan`, `/hoa-don/:maHD/dong-luot` |
| Dọn bàn | `/don-ban`, `/don-ban/danh-sach` | `/don-ban/xong` |
| Quản lý | `/quan-ly`, `/quan-ly/phan-cong`, `/quan-ly/mon`, `/quan-ly/mon/them`, `/quan-ly/mon/:maMon/sua`, `/quan-ly/nhan-vien`, `/quan-ly/su-co`, `/quan-ly/su-co/so-moi`, `/quan-ly/bao-cao`, `/quan-ly/bao-cao/xuat-csv` | `/phan-cong`, `/phan-cong/chep-tuan-truoc`, `/mon/them`, `/mon/:maMon/sua`, `…/het-mon`, `…/ban-lai`, `/nhan-vien/...`, `/su-co/:maYC/...`, `/luot/:maLuot/bo-ve` |

### Bảng 8.2. Giao thức HTTP của hệ thống

### 8.1.4. Giao thức thời gian thực

Khi người dùng kết nối, máy chủ đọc **phiên đăng nhập** và tự xếp kết nối vào **phòng** theo vai trò; trình duyệt không được tự chọn phòng.

| Vai trò | Phòng |
| --- | --- |
| Bếp / Quầy / Thu ngân / Dọn bàn | `bep` / `quay` / `thu-ngan` / `don-ban` |
| Phục vụ | `phuc-vu:<MaNV>` (chỉ nhận tin về bàn mình phụ trách) |
| Quản lý | `phuc-vu:<MaNV>` và `quan-ly` (nhận mọi tin) |

| Sự kiện | Phát khi | Gửi tới |
| --- | --- | --- |
| `order:new` | Phục vụ gửi phiếu order | `bep` và/hoặc `quay` theo nơi chế biến của món, `quan-ly` |
| `item:status` | Món đổi trạng thái (bắt đầu làm, sẵn sàng, hủy, đã phục vụ, sửa món) | Nơi chế biến, phục vụ phụ trách, `quan-ly` |
| `item:unavailable` | Bếp/quầy/quản lý báo hết món hoặc bán lại | Nơi chế biến, phục vụ có món bị chuyển *Hết món*, `quan-ly` |
| `table:status` | Bàn đổi trạng thái (mở bàn, chuyển bàn, đóng lượt, khách bỏ về, dọn xong, bàn giao ca) | `don-ban`, `thu-ngan`, phục vụ liên quan, `quan-ly` |
| `bill:requested` | Phục vụ gửi yêu cầu thanh toán hoặc khách gọi thêm mở lại bàn | `thu-ngan`, `quan-ly` |
| `issue:new` | Phục vụ lập phiếu sự cố hoặc quản lý nhận/đóng sự cố | `quan-ly`, phục vụ phụ trách |

### Bảng 8.3. Phòng và sự kiện Socket.IO

Máy chủ **chỉ phát sự kiện sau khi giao dịch ghi CSDL thành công**. Sự kiện chỉ mang mã (lượt, món), không mang dữ liệu; trình duyệt nhận tin thì gọi lại GET phần trang để lấy dữ liệu mới nhất, đồng thời `public/js/chuong-thong-bao.js` hiện **thông báo nổi và cập nhật số đỏ** theo vai trò cho cả 6 nhóm người dùng (không bật âm thanh). **Phương án dự phòng:** nếu mất kết nối WebSocket, trình duyệt tự tải lại phần trang mỗi 5 giây (`public/js/realtime.js`).

## 8.2. Thiết kế giao diện

### 8.2.1. Nguyên tắc

Toàn bộ quy ước giao diện được ghi trong `docs/03-thiet-ke/HUONG_DAN_GIAO_DIEN.md` để các phân hệ thống nhất:

1. **Điện thoại trước:** phục vụ dùng điện thoại một tay; bếp, quầy dùng máy tính bảng ngang; thu ngân, quản lý dùng máy tính.
2. **Bấm ít:** gọi một món tối đa khoảng 3 thao tác; việc hay làm nhất (gọi món, +1 cốc bia, đã phục vụ) nằm ngay trên màn hình.
3. **Không dựa vào màu:** trạng thái luôn có chữ đi kèm màu; bàn *Chờ dọn* còn có viền đứt.
4. **Gọi đúng tên nghiệp vụ** bằng tiếng Việt có dấu: "Gửi bếp", "Yêu cầu hủy", "Đã phục vụ".
5. Thao tác không quay lại được (hủy món, hết món, xác nhận thanh toán, bàn giao ca) phải hỏi lại hoặc bắt chọn lý do.

### 8.2.2. Hệ màu và cách hiện trạng thái

- **Màu chủ đạo:** xanh chai bia `#14452f` (thanh trên cùng), xanh `#1b6b45` (nút chính), vàng hổ phách `#f2b134` (điểm nhấn, viền chọn). Tất cả khai báo thành biến CSS `--mau-*` trong `style.css`; CSS riêng của từng phân hệ chỉ dùng biến, không viết mã màu mới.
- **Font:** Be Vietnam Pro, đặt sẵn trong dự án nên chạy được khi không có Internet.
- **Trạng thái bàn và món** dùng chung một bộ class cho mọi màn hình, chữ lấy từ hàm dùng chung (`tenTrangThaiBan`, `tenTrangThaiMon`, `tenTrangThaiLuot`) nên cùng một trạng thái luôn có cùng chữ và màu ở phục vụ, bếp, thu ngân:

| Bàn | Màu | Món | Màu |
| --- | --- | --- | --- |
| Trống | trắng, viền xám | Đã đặt | xanh xám nhạt |
| Có khách | vàng nhạt | Đang làm | vàng nhạt |
| Chờ thanh toán | xanh dương nhạt | **Sẵn sàng** | **xanh đậm, chữ trắng** (nổi nhất: cần mang ra) |
| Chờ dọn | xám, **viền đứt** | Đã phục vụ | xám nhạt |
| | | Chờ hủy | cam nhạt |
| | | Đã hủy, Hết món, Trả lại | xám, gạch ngang, không tính tiền |

### Bảng 8.4. Màu trạng thái bàn và món

[Hình 8.1. Chú thích màu trạng thái bàn trên sơ đồ bàn]

### 8.2.3. Thiết kế menu

Menu sinh ở máy chủ theo vai trò (`MENU` trong `middleware/giao-dien.js`); mỗi vai trò chỉ thấy mục của mình, mục đang mở được tô màu.

| Vai trò | Thiết bị | Dạng menu | Các mục (theo thứ tự) |
| --- | --- | --- | --- |
| Phục vụ | Điện thoại / máy tính | Thanh dưới 3 nút lớn (điện thoại) · thanh ngang (máy tính) | Bàn · Thông báo (kèm số đỏ) · Bàn giao ca |
| Dọn bàn | Điện thoại | Thanh trên gọn | Bàn chờ dọn |
| Bếp / Quầy | Máy tính bảng | Thanh ngang | Hàng đợi bếp / Hàng đợi quầy |
| Thu ngân | Máy tính | Thanh ngang + 2 tab | Chờ thanh toán · Tổng kết ca |
| Quản lý | Máy tính | Menu dọc bên trái | Tổng quan · Sơ đồ bàn · Thu ngân · Phân công ca · Thực đơn · Nhân viên · Bàn giao ca · Sự cố (kèm số đỏ) · Báo cáo |

### Bảng 8.5. Menu theo vai trò

Thứ tự mục đặt theo tần suất dùng: với phục vụ, "Bàn" là việc làm liên tục nên ở đầu; với quản lý, "Tổng quan" đứng đầu, tiếp theo là các chức năng theo trình tự một ca làm việc (sơ đồ bàn → phân công → thực đơn, nhân viên → bàn giao → sự cố → báo cáo). Trên điện thoại, thanh dưới cố định để bấm bằng ngón cái; màn con (chi tiết bàn, gọi món) có nút ← quay lại ở thanh trên.

[Hình 8.2. Menu dọc của quản lý trên máy tính] [Hình 8.3. Thanh dưới của phục vụ trên điện thoại]

### 8.2.4. Thiết kế các màn hình (form / trang web)

**a) Đăng nhập** – một form gồm tên đăng nhập, mật khẩu; đăng nhập xong tự chuyển tới trang chính của vai trò. Sai tên hoặc mật khẩu đều báo **một câu chung** để người ngoài không dò được tài khoản. [Hình 8.4]

**b) Sơ đồ bàn (phục vụ)** – hai tab lớn *Cần ưu tiên* và *Sơ đồ bàn*. Sơ đồ bàn là lưới 4 cột (6 cột trên máy tính) chia theo khu; mỗi ô bàn hiện số bàn, chữ trạng thái, số khách và số phút đã ngồi; bàn khác khu hiện mờ; các bàn gộp cùng một lượt có huy hiệu "Gộp 3+4" để biết chúng tính chung một hóa đơn. Dòng đầu ghi ca và khu: phục vụ thấy "Ca của bạn", quản lý (không được phân ca) thấy "Ca hiện tại · xem tất cả khu". Tab *Cần ưu tiên* xếp các bàn cần làm ngay theo ba mức: có món sẵn sàng chờ mang ra, có sự cố chưa xử lý, có món chờ quá lâu. [Hình 8.5, 8.6]

**c) Mở bàn** – nhập số khách, chọn một hoặc nhiều bàn trống (ghép bàn) bằng ô bấm lớn; dòng gợi ý cho biết tổng số ghế đã đủ cho số khách chưa. [Hình 8.7]

**d) Gọi món** – thanh danh mục cuộn ngang, mỗi món có ảnh thực tế đúng định lượng/giá quán bia hơi (`public/images/mon/mon-1.jpg`…`mon-40.jpg`, bấm vào ảnh mở hộp `<dialog>` phóng to để phục vụ giới thiệu cho khách theo UC08), nút −/+ cỡ 44px, món đặc biệt có nhãn riêng; món hết tự ẩn. Thanh giỏ cố định ở đáy hiện số món và tạm tính; bấm vào để sang màn *xem lại*, ở đó thêm ghi chú (có gợi ý ghi chú nhanh) và xem số món gửi Bếp, gửi Quầy bia, rồi bấm *Gửi bếp/quầy*. Gọi một món: chạm + → *xem lại* → *Gửi bếp/quầy* (3 thao tác). [Hình 8.8, 8.9]

**e) Chi tiết bàn** – đầu trang là số khách, thời gian ngồi, người phụ trách và nhãn trạng thái lượt; tiếp theo là nút *Gọi món* và các nút **+1** cho từng loại bia bàn đã gọi (một chạm để gọi thêm). Món chia theo từng **lần gọi** (giờ, người gọi), mỗi món có huy hiệu trạng thái và nút đúng với trạng thái: *Sửa*, *Hủy* khi chưa làm; *Yêu cầu hủy* khi đang làm; *Đã phục vụ* khi sẵn sàng. Hủy món mở hộp chọn lý do (bắt buộc). Cuối là dòng tạm tính, ghi rõ không tính món hủy, hết, trả lại, chờ hủy. [Hình 8.10, 8.11]

**f) Hàng đợi bếp (máy tính bảng)** – bốn cột *Chờ làm · Đang làm · Yêu cầu hủy · Sẵn sàng*; mỗi thẻ món có số bàn, số lượng, ghi chú, đồng hồ chờ, chữ to đọc từ xa và nút đổi trạng thái ngay trên thẻ. Thẻ ở cột *Đang làm* và *Yêu cầu hủy* hiển thị đồng thời **hai mốc thời gian** (`chờ X phút · nấu Y phút`): tổng thời gian khách chờ tính từ lúc đặt (`PhieuOrder.ThoiGian`, dùng để xếp ưu tiên và cảnh báo đỏ > 15 phút đồng nhất với Dashboard ưu tiên) và thời gian nấu tính từ lần đầu tiên chuyển `DangChuanBi`, nên không bị đặt lại về 0 khi bếp bắt đầu làm hay từ chối hủy. Quầy bia gộp đồ uống theo bàn hoặc theo loại để rót một lượt. [Hình 8.12, 8.13]

**g) Thu ngân (máy tính, cho cả Thu ngân và Quản lý)** – hai cột: trái là các bàn chờ thanh toán (kèm số lượng đang chờ), phải là hóa đơn của bàn đang chọn (danh sách món, tạm tính, giảm giá theo lý do cố định, các khoản đã thu, tiền thừa trả khách, ảnh QR tĩnh `qr-thanh-toan.png`, nút in hóa đơn và đóng lượt sau khi thu đủ). [Hình 8.14]

**h) Dọn bàn (điện thoại)** – danh sách bàn chờ dọn, mỗi bàn một nút *Đã dọn* lớn. [Hình 8.15]

**i) Quản lý** – lưới thẻ chức năng; trang món ăn dạng bảng (bật/tắt bán, sửa giá); lịch phân công ca theo tuần (phục vụ × 7 ngày, mỗi ô chọn ca và khu, nút chép tuần trước). [Hình 8.16, 8.17]

**Phản hồi sau thao tác:** form có chuyển trang thì hiện hộp thông báo ở đầu trang tiếp theo; thao tác nhanh thì hiện **thông báo nổi** ở đáy màn hình (trên thanh dưới khi dùng điện thoại), tự ẩn sau 3,5 giây, màu đỏ khi lỗi, vàng khi cần tải lại. Danh sách rỗng luôn có một câu nói rõ tình huống ("Chưa có món nào chờ làm.") thay vì để trang trắng.

### 8.2.5. Thiết kế báo cáo

- **Tổng kết thu theo ca** (thu ngân và quản lý): số hóa đơn đã thu, tiền mặt, chuyển khoản, tổng thu, kèm bảng từng khoản thu (giờ, hóa đơn, bàn, phương thức, số tiền); thu ngân xem két của chính mình, quản lý xem tổng kết toàn quán kèm cột *Thu ngân* để đối chiếu khi giao ca. [Hình 8.18]
- **Hóa đơn**: nút *In hóa đơn* ở màn thu ngân, in bằng chức năng in của trình duyệt, khổ giấy in nhiệt 80mm. Phần đầu chỉ có khi in: tên quán (`BIA HƠI HÀ NỘI – NHÓM 4`), tiêu đề "HÓA ĐƠN THANH TOÁN", số hóa đơn, bàn, số khách, giờ vào, giờ lập hóa đơn, thu ngân, phục vụ. Thân: danh sách món còn tính tiền (số lượng × đơn giá đã chốt; món hủy, hết món, trả lại không in), tạm tính, giảm giá và lý do, tổng tiền, các khoản đã trả; cuối là lời cảm ơn. Không có dòng thuế hay "bớt tiền lẻ" vì hệ thống không tính thuế và giảm giá chỉ theo lý do cố định (R10). [Hình 8.19]
- **Báo cáo thống kê** (quản lý, B19, N8, N11, N14): chọn kỳ ngày / tuần / tháng / quý / năm (tuần tính từ thứ Hai), chuyển kỳ bằng ◀ ▶ (nút ▶ khóa khi đã tới kỳ hiện tại) hoặc chọn thẳng ngày, tháng, quý, năm. Bốn ô số: doanh thu (kèm số hóa đơn), tiền mặt, chuyển khoản (kèm tỷ lệ %), trung bình mỗi hóa đơn sau giảm giá; ba bảng: top 5 món bán chạy, sản lượng bia đã phục vụ theo loại, món hủy / trả lại kèm lý do và người thao tác. Doanh thu chỉ tính hóa đơn đã thanh toán, theo lúc thu đủ tiền. Nút *Xuất Excel (CSV)* xuất đúng kỳ đang xem. [Hình 8.20]

## 8.3. Thiết kế kiểm soát

Bảng sau gom các cơ chế kiểm soát theo bốn mục tiêu: chính xác, an toàn, bí mật, toàn vẹn.

### 8.3.1. Tính chính xác

| Rủi ro | Cơ chế |
| --- | --- |
| Nhập sai số lượng, tiền | Máy chủ kiểm tra lại mọi dữ liệu gửi lên (số lượng là số nguyên 1–99, phiếu order không rỗng, tối đa 50 dòng); không tin kiểm tra ở trình duyệt. Tiền lưu số nguyên VNĐ, không dùng số thực nên không sai số làm tròn |
| Giá món đổi sau khi khách gọi | `ChiTietOrder.DonGiaBan` **chốt giá tại lúc gọi**; tính tiền chỉ đọc giá đã chốt, không đọc lại `MonAn.DonGia` |
| Cộng nhầm món đã hủy | Tạm tính tính bằng **một câu SQL** `SUM(SoLuong * DonGiaBan)` có điều kiện loại trừ trạng thái `DaHuy`, `KhongPhucVu`, `TraLai`, `ChoHuy`; dùng chung ở chi tiết bàn và thu ngân |
| Giảm giá tùy tiện | Chỉ chọn từ danh sách lý do cố định; thu ngân tự áp dụng tối đa 10% tạm tính, còn mức giảm bù sự cố riêng (1–100%) chỉ do Quản lý nhập trên phiếu sự cố và hệ thống tự đồng bộ kèm `MaNVDuyetGiam` |
| Gọi món vừa hết | Trong giao dịch gửi phiếu, máy chủ kiểm tra lại `ConPhucVu`; có món hết thì không lưu gì và báo rõ tên món |

### 8.3.2. Tính an toàn (dữ liệu không bị mất, không bị ghi sai khi nhiều người cùng làm)

- **Giao dịch:** thao tác ghi nhiều bảng (gửi phiếu, hủy món, thu tiền, đóng lượt, bàn giao ca) nằm trong một **transaction**, mở ở chế độ `IMMEDIATE` để khóa ghi ngay từ đầu; lỗi giữa chừng thì không có thay đổi nào được lưu.
- **Ghi đè đồng thời** (hai người cùng thao tác một bàn, hoặc phục vụ hủy đúng lúc bếp bắt đầu làm): mọi lệnh đổi trạng thái có dạng
  `UPDATE … SET TrangThai = ? WHERE Ma = ? AND TrangThai = <trạng thái cũ>`;
  nếu không có dòng nào được cập nhật thì trả 409 "Dữ liệu đã thay đổi, vui lòng tải lại".
- **Theo dõi vết:** mỗi lần món đổi trạng thái ghi một dòng `LichSuTrangThaiMon` (trạng thái cũ, mới, thời điểm, người thao tác, lý do); hủy món, giảm giá, trả lại đều bắt buộc lý do.
- **Không sửa dữ liệu đã chốt:** hóa đơn đã thanh toán không được sửa; khách gọi thêm khi đã có khoản thanh toán thì không cho mở lại lượt.
- **Sao lưu:** CSDL là một file `database/app.db`; sao lưu bằng cách chép file khi máy chủ dừng.

### 8.3.3. Tính bí mật

- **Mật khẩu** băm bằng **bcrypt**, không lưu mật khẩu gốc.
- **Phiên đăng nhập:** tạo phiên mới khi đăng nhập (chống chiếm phiên), hủy phiên khi đăng xuất; trang cần đăng nhập gửi kèm `Cache-Control: no-store` để bấm Back sau khi đăng xuất không thấy lại dữ liệu. Chỉ nhân viên trạng thái `DangLam` đăng nhập được.
- **Phân quyền hai lớp, kiểm tra ở máy chủ** (không chỉ ẩn nút):
  1. *Theo vai trò:* mọi route gắn `requireRole(...)`; sai vai trò trả 403.
  2. *Theo khu vực:* phục vụ chỉ thao tác bàn/lượt thuộc khu được phân công trong ca hiện tại (`kiemTraBan`, `kiemTraLuot`); quản lý được tất cả.
- **Thời gian thực:** phòng Socket.IO do máy chủ chọn từ phiên đăng nhập; kết nối không có phiên bị ngắt.
- **Chống chèn mã:** câu SQL luôn dùng tham số `?` (prepared statement), không nối chuỗi; EJS tự mã hóa ký tự HTML khi in dữ liệu (`<%= %>`).

### 8.3.4. Tính toàn vẹn

Ràng buộc được đặt ngay trong CSDL để dữ liệu sai không thể lưu, kể cả khi code có lỗi:

- **Khóa chính** cho 17 bảng, **27 khóa ngoại** (bật `PRAGMA foreign_keys = ON` cho mỗi kết nối).
- **Ràng buộc CHECK** cho mọi cột trạng thái và mã liệt kê (chỉ nhận đúng các giá trị như `'DaDat'`, `'DangChuanBi'`…), và cho giá trị số (`SoLuong > 0`, `DonGia > 0`, `SoTien > 0`, `GiamGia >= 0`…).
- **Một bàn chỉ thuộc tối đa một lượt đang mở** (luật R1): chỉ mục duy nhất có điều kiện
  `CREATE UNIQUE INDEX UX_LuotPhucVu_Ban_DangMo ON LuotPhucVu_Ban (MaBan) WHERE DenLuc IS NULL`.
- Ràng buộc trên nhiều cột: người giao ca khác người nhận (`MaNVGiao <> MaNVNhan`); phiếu sự cố gắn món thì phải có đủ cả `MaOrder` và `STT`.

## 8.4. Thiết kế cơ sở dữ liệu vật lý

### 8.4.1. Lựa chọn hệ quản trị

**SQLite**, truy cập qua thư viện `better-sqlite3`, viết SQL thuần (không dùng ORM). Lý do: CSDL là một file, không cần cài máy chủ CSDL; tạo lại từ đầu bằng một lệnh `npm run db:reset` (chạy `schema.sql` rồi `seed.sql`); đủ nhanh cho một quán với vài chục bàn và một máy chủ. Hạn chế: chỉ một tiến trình ghi tại một thời điểm, phù hợp với quy mô một quán nhưng không phù hợp chuỗi nhiều chi nhánh.

### 8.4.2. Quy ước kiểu dữ liệu

| Loại dữ liệu | Kiểu vật lý | Ghi chú |
| --- | --- | --- |
| Mã (khóa chính tự tăng) | `INTEGER PRIMARY KEY` | Riêng `TaiKhoan` dùng `TenDangNhap TEXT` làm khóa |
| Tiền | `INTEGER` (VNĐ) | Hiển thị dạng `150.000đ` |
| Thời gian | `TEXT` `YYYY-MM-DD HH:MM:SS` | Giờ Việt Nam, mặc định `datetime('now','localtime')` |
| Trạng thái, loại | `TEXT` + `CHECK (… IN (…))` | Giá trị PascalCase không dấu, vd `ChoThanhToan` |
| Cờ đúng/sai | `INTEGER` + `CHECK (… IN (0, 1))` | `ConPhucVu`, `LaMonDacBiet` |
| Tên bảng, cột | PascalCase tiếng Việt không dấu | `ChiTietOrder.DonGiaBan`, khớp ERD (chương 5) |

### Bảng 8.6. Quy ước kiểu dữ liệu

### 8.4.3. Danh sách bảng

| Bảng | Số cột | Khóa chính | Khóa ngoại → bảng | Số CHECK |
| --- | --- | --- | --- | --- |
| KhuVuc | 3 | MaKV | – | 0 |
| Ban | 5 | MaBan | MaKV → KhuVuc | 2 |
| NhanVien | 6 | MaNV | – | 2 |
| TaiKhoan | 3 | TenDangNhap | MaNV → NhanVien | 0 |
| CaLamViec | 4 | MaCa | – | 0 |
| PhanCong | 4 | (MaNV, MaCa, NgayLam) | MaNV → NhanVien; MaCa → CaLamViec; MaKV → KhuVuc | 0 |
| BanGiaoCa | 7 | MaBG | MaNVGiao, MaNVNhan → NhanVien; MaCa → CaLamViec | 1 |
| DanhMuc | 4 | MaDM | – | 1 |
| MonAn | 8 | MaMon | MaDM → DanhMuc | 4 |
| LuotPhucVu | 6 | MaLuot | MaNV → NhanVien | 2 |
| LuotPhucVu_Ban | 4 | (MaLuot, MaBan) | MaLuot → LuotPhucVu; MaBan → Ban | 0 |
| PhieuOrder | 4 | MaOrder | MaLuot → LuotPhucVu; MaNV → NhanVien | 0 |
| ChiTietOrder | 9 | (MaOrder, STT) | MaOrder → PhieuOrder; MaMon → MonAn | 5 |
| LichSuTrangThaiMon | 8 | MaLS | (MaOrder, STT) → ChiTietOrder; MaNV → NhanVien | 2 |
| YeuCauSuCo | 12 | MaYC | MaLuot → LuotPhucVu; (MaOrder, STT) → ChiTietOrder; MaNVTao, MaNVXuLy → NhanVien | 3 |
| HoaDon | 11 | MaHD | MaLuot → LuotPhucVu; MaNVThuNgan, MaNVDuyetGiam → NhanVien | 5 |
| ThanhToan | 8 | MaTT | MaHD → HoaDon; MaNV → NhanVien | 4 |

### Bảng 8.7. Các bảng của CSDL vật lý

Một số quyết định đáng chú ý:

- `ChiTietOrder` dùng khóa **(MaOrder, STT)** thay vì (MaOrder, MaMon), để một phiếu gọi cùng một món hai lần với ghi chú khác nhau (vd. một đĩa "ít cay", một đĩa bình thường).
- `ChiTietOrder.NoiCheBien` được chép từ `DanhMuc` lúc gọi món, để hàng đợi bếp/quầy lọc trực tiếp trên một bảng và không đổi theo khi danh mục bị sửa sau đó.
- `LuotPhucVu_Ban` có `TuLuc`, `DenLuc` để ghi lại việc ghép bàn và chuyển bàn mà không mất lịch sử.
- `HoaDon.MaNVDuyetGiam` lưu mã nhân viên Quản lý khi mức giảm giá bù sự cố (1–100%) được chốt từ phiếu sự cố (`YeuCauSuCo`) và đồng bộ sang hóa đơn; để trống (NULL) với các mức giảm thu ngân tự áp dụng ≤ 10%.

### 8.4.4. Chỉ mục

| Chỉ mục | Cột | Phục vụ truy vấn |
| --- | --- | --- |
| `IX_ChiTietOrder_HangDoi` | `ChiTietOrder (NoiCheBien, TrangThai)` | Hàng đợi bếp/quầy, tải lại liên tục |
| `IX_PhieuOrder_Luot` | `PhieuOrder (MaLuot)` | Danh sách món của một lượt, tính tạm tính |
| `UX_LuotPhucVu_Ban_DangMo` | `LuotPhucVu_Ban (MaBan) WHERE DenLuc IS NULL` | Tìm lượt đang mở của bàn; đồng thời là ràng buộc R1 |

### Bảng 8.8. Chỉ mục

Các khóa chính đã có chỉ mục sẵn. Hai truy vấn được gọi nhiều nhất (màn bếp/quầy và chi tiết bàn tự tải lại sau mỗi sự kiện) đều có chỉ mục riêng.

## 8.5. Danh sách hình cần chụp

Chụp sau `npm run db:reset`, đăng nhập bằng tài khoản demo tương ứng; điện thoại chụp ở bề rộng 375px (DevTools), máy tính bảng ở 1024px ngang, máy tính ở 1366px.

| Hình | Màn hình | Tài khoản | Bề rộng |
| --- | --- | --- | --- |
| 8.1 | Chú thích màu trạng thái bàn | phucvu | 375 |
| 8.2 | Menu dọc của quản lý | quanly | 1366 |
| 8.3 | Thanh dưới của phục vụ | phucvu | 375 |
| 8.4 | Đăng nhập | – | 375 |
| 8.5 | Sơ đồ bàn | phucvu | 375 |
| 8.6 | Tab Cần ưu tiên | phucvu | 375 |
| 8.7 | Mở bàn (đã chọn 2 bàn ghép) | phucvu | 375 |
| 8.8 | Gọi món – menu | phucvu | 375 |
| 8.9 | Gọi món – xem lại trước khi gửi | phucvu | 375 |
| 8.10 | Chi tiết bàn (2 lần gọi, có món sẵn sàng) | phucvu | 375 |
| 8.11 | Hộp chọn lý do hủy món | phucvu | 375 |
| 8.12 | Hàng đợi bếp | bep | 1024 |
| 8.13 | Hàng đợi quầy (gộp theo loại) | quay | 1024 |
| 8.14 | Thu ngân – hóa đơn | thungan | 1366 |
| 8.15 | Bàn chờ dọn | donban | 375 |
| 8.16 | Quản lý – món ăn | quanly | 1366 |
| 8.17 | Quản lý – phân công ca | quanly | 1366 |
| 8.18 | Tổng kết thu theo ca | thungan | 1366 |
| 8.19 | Hóa đơn in (bản xem trước khi in, sau khi thu đủ tiền) | thungan | 1366 |
| 8.20 | Báo cáo thống kê (kỳ tháng, có ô chọn kỳ) | quanly | 1366 |
