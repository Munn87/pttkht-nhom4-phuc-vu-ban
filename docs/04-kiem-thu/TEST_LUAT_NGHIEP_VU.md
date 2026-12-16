# Test case – Luật nghiệp vụ R1–R11

Task M7.1. Luật ở `docs/00-ke-hoach/KE_HOACH_BTL.md` mục 1.5. Riêng R2 (đổi/hủy món) đã có bộ test chi tiết ở [`TEST_DOI_HUY_MON.md`](TEST_DOI_HUY_MON.md).

## 0. Chuẩn bị

- `npm run db:reset`, `npm start`, mở `http://localhost:3000`. Mật khẩu mọi tài khoản: `123456`.
- **Chạy `npm run db:reset` trước mỗi mục**, vì các số liệu mong đợi tính theo dữ liệu mẫu. Dữ liệu mẫu phân ca theo ngày chạy lệnh, nên reset trong ngày test.
- Mỗi vai trò đăng nhập ở một trình duyệt (hoặc cửa sổ ẩn danh) riêng.
- Dữ liệu mẫu dùng đến:

| Bàn | Trạng thái | Ghi chú |
| --- | --- | --- |
| 5 | Có khách (lượt 2, `phucvu`) | Tạm tính 317.000đ, còn món chưa phục vụ |
| 23+24 | Có khách (lượt 3, `phucvu2`) | Tạm tính 438.000đ, có phiếu sự cố, 8 khách |
| 2 | Chờ thanh toán (lượt 4, `phucvu`) | 228.000đ, 3 khách |
| 7 | Chờ dọn | |
| 1–12 | Khu Trong nhà | `phucvu`, `phucvu6` được phân công |
| 13–22 | Tầng 2 | `phucvu4`, `phucvu7` được phân công |
| 23–30 | Vỉa hè | `phucvu2` được phân công |

- Cột **Kết quả**: ghi `Đạt` / `Lỗi: …` kèm ngày và người test.
- Lượt chạy 10/12/2026 (bản `main` 3236023): 31/31 đạt. Lượt chạy 11/12/2026: 43/43 + 11/11 N3/N7 (script riêng).
- **Lượt chạy 15/12/2026** (nhánh `feature/announce` đã gộp đủ 8 nhánh remote, bổ sung quản lý thao tác thu ngân, đồng hồ kép bếp, sửa chuyển bàn/dọn bàn, thông báo 6 vai trò, 40 ảnh món + QR và liên thông xử lý sự cố sang Phục vụ & Thu ngân): **62/62 đạt** toàn bộ trong một lần chạy [`tests/chay-test-luat.js`](../../tests/chay-test-luat.js) (49 case ở file này + 13 case ở [`TEST_DOI_HUY_MON.md`](TEST_DOI_HUY_MON.md)). Script chạy bằng Edge ẩn trên bản chép tạm ở cổng 3002; bố cục điện thoại và cập nhật realtime giữa nhiều thiết bị thật vẫn kiểm tra bổ sung bằng tay.

## 1. R1 – Mở bàn

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-R01-01 | Mở bàn thường | `phucvu` chạm bàn 4 (Trống), 3 khách, **Mở bàn và gọi món** | "Đã mở bàn 4 cho 3 khách.", vào màn gọi món; sơ đồ: bàn 4 *Có khách* | Đạt – 10/12, chạy tự động |
| TC-R01-02 | Ghép bàn | Chọn bàn 3 và 6, 10 khách, **Mở bàn và gọi món** | Tạo **một** lượt cho "3 + 6"; cả hai bàn *Có khách* | Đạt – 10/12, chạy tự động |
| TC-R01-03 | Không đủ ghế | Chọn bàn 10 (4 ghế), 6 khách; rồi gửi thẳng yêu cầu mở bàn | Nút **Mở bàn và gọi món** mờ, dòng "… chưa đủ ghế, chọn thêm bàn."; server cũng từ chối "Tổng số ghế (4) nhỏ hơn số khách (6), chọn thêm bàn"; bàn vẫn *Trống* | Đạt – 10/12, chạy tự động |
| TC-R01-04 | Hai người cùng mở một bàn | `phucvu` và `quanly` cùng mở màn Mở bàn, chọn bàn 8; `quanly` bấm trước, `phucvu` bấm sau | Người sau nhận "Bàn vừa được người khác mở, vui lòng chọn lại"; bàn 8 chỉ thuộc một lượt | Đạt – 10/12, chạy tự động |

## 2. R2 – Hủy món

Xem `TEST_DOI_HUY_MON.md`: TC-HUY-01 (`DaDat`), 02a/02b (`DangChuanBi`, đồng ý/từ chối), 03 (`SanSang`), 04 (bắt buộc lý do), 05 (ghi đè), 06 (khác khu), 07 (bàn chờ thanh toán).

## 3. R3 – Món không tính tiền

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-R03-01 | Loại món Chờ hủy, Đã hủy, Hết món | `phucvu` mở bàn 5 | Tạm tính **317.000đ**: không cộng Nem chua rán (Chờ hủy), Khoai tây chiên (Đã hủy), Ngao hấp sả (Hết món) | Đạt – 10/12, chạy tự động |
| TC-R03-02 | Loại món Trả lại | `phucvu2` mở bàn 23 | Tạm tính **438.000đ**: không cộng Chân gà nướng ×2 (Trả lại) | Đạt – 10/12, chạy tự động |
| TC-R03-03 | Trả món qua sự cố | `phucvu` bấm **Đã phục vụ** món Bia hơi ca 2L (bàn 5), lập phiếu sự cố "Chất lượng món" cho món đó. `quanly` → **Sự cố** → **Nhận xử lý** → **Trả món – không tính tiền** | Món thành *Trả lại*; tạm tính còn **272.000đ** | Đạt – 10/12, chạy tự động |

## 4. R4 – Yêu cầu thanh toán

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-R04-01 | Còn món chưa phục vụ | `phucvu`, bàn 5 → **Yêu cầu thanh toán** | Hộp rà soát liệt kê món chưa phục vụ; nút **Gửi thu ngân** mờ; bàn vẫn *Có khách* | Đạt – 10/12, chạy tự động |
| TC-R04-02 | Chặn ở server | Bàn 5, gọi API ở mục 12.1 | Mã 409 "Còn món chưa phục vụ, chờ xong hoặc hủy rồi gửi lại: …"; dữ liệu không đổi | Đạt – 10/12, chạy tự động |
| TC-R04-03 | Đủ điều kiện | `bep` bấm **Xong** ở Lẩu riêu cua (bàn 23+24), `quay` bấm **Xong** ở Trà đá; `phucvu2` bấm **Đã phục vụ** cả hai → **Yêu cầu thanh toán** → **Gửi thu ngân** | Bàn 23 và 24 *Chờ thanh toán*; `thungan` thấy bàn 23+24, **438.000đ** | Đạt – 10/12, chạy tự động |

## 5. R5 – Chỉ giải phóng bàn khi đã thanh toán

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-R05-01 | Chưa trả đủ thì không đóng được | `thungan` chọn bàn 2; thu tiền mặt 100.000đ; gọi API ở mục 12.2 | "Đã ghi nhận 100.000đ, còn lại 128.000đ."; không có nút **Đóng lượt**; API trả 409; bàn vẫn *Chờ thanh toán* | Đạt – 10/12, chạy tự động |
| TC-R05-02 | Đóng lượt rồi dọn | Thu tiếp tiền mặt 200.000đ → **Đóng lượt · bàn chờ dọn** → `donban` xác nhận dọn xong bàn 2 | Tiền thừa **72.000đ**; sau khi đóng: bàn 2 *Chờ dọn*; sau khi dọn: "Bàn 2 đã về Trống." | Đạt – 10/12, chạy tự động |

## 6. R6 – Phân quyền theo khu

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-R06-01 | Phục vụ ngoài khu | `phucvu` xem sơ đồ tab Tầng 2; rồi gõ địa chỉ `/phuc-vu/ban/23` hoặc gọi API sửa/hủy món của lượt 3 | Bàn ngoài khu mờ, không bấm được; truy cập thẳng bị từ chối 403, dữ liệu không đổi | Đạt – 10/12, chạy tự động |
| TC-R06-02 | Quản lý được tất cả | `quanly` mở bàn 13 | Mở được | Đạt – 10/12, chạy tự động |
| TC-R06-03 | Sai vai trò | `phucvu` gõ `/thu-ngan`, `/quan-ly/bao-cao` | 403 | Đạt – 15/12, chạy tự động |
| TC-R06-04 | Quản lý thao tác thu ngân | `quanly` mở `/thu-ngan`, chọn bàn 2, thu đủ tiền, đóng lượt và mở tab *Tổng kết ca* | Quản lý truy cập và thu tiền, đóng lượt được như thu ngân; tab *Tổng kết ca* hiện tiêu đề `(toàn quán)` và có cột *Thu ngân* kèm khoản thu vừa ghi nhận (kể cả khi chạy demo ngoài khung giờ ca) | Đạt – 15/12, chạy tự động |

## 7. R7 – Bàn giao ca

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-R07-01 | Giao đủ lượt dở | `phucvu` → **Bàn giao ca**, chọn Vũ Minh Đức, **Xác nhận bàn giao ca** | Liệt kê lượt bàn 2 và bàn 5 cùng món dở; cảnh báo khác khu; "Đã bàn giao 2 lượt cho Vũ Minh Đức"; sơ đồ hiện người phụ trách mới. Vũ Minh Đức khác khu nên theo R6 không thao tác được bàn 2, 5 cho tới khi quản lý sửa lịch | Đạt – 10/12, chạy tự động |
| TC-R07-02 | Danh sách đã cũ (reset lại trước case này) | `phucvu` mở trang Bàn giao ca (chưa bấm); ở cửa sổ khác `phucvu` mở thêm bàn 4; quay lại bấm xác nhận | "Dữ liệu đã thay đổi, vui lòng tải lại"; không lượt nào đổi người | Đạt – 10/12, chạy tự động |
| TC-R07-03 | Người nhận chưa được phân công | `phucvu` → **Bàn giao ca**: xem danh sách người nhận; sửa tay form để gửi `phucvu5` (không có phân công hôm nay) rồi xác nhận | `phucvu5` không có trong danh sách; gửi thì báo "…chưa được phân công ca này / ca sau"; không lượt nào đổi người | Đạt – 11/12, chạy tự động |

## 8. R8 – Hết món

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-R08-01 | Bếp báo hết | `bep` → tab "Món của bếp · hết món" → **Báo hết món** ở Đậu rán tẩm hành → **Xác nhận hết món** | "Hết Đậu rán tẩm hành. 1 phiếu chuyển Hết món, đã báo phục vụ."; bàn 5: món thành *Hết món*, tạm tính giảm 30.000đ còn **287.000đ**; `phucvu` có thông báo; thực đơn gọi món không còn món này | Đạt – 10/12, chạy tự động |
| TC-R08-02 | Hủy hộp xác nhận | Bấm **Báo hết món** ở Khoai tây chiên rồi bấm **Quay lại**; làm lại và bấm phím Esc | Không có gì thay đổi | Đạt – 10/12, chạy tự động |
| TC-R08-03 | Món đang làm không bị chuyển | `quanly` → **Thực đơn** → **Hết món** ở Mực nướng sa tế (đang làm ở bàn 5) | Món ở bàn 5 vẫn *Đang làm*, vẫn tính tiền; thực đơn không còn món này | Đạt – 10/12, chạy tự động |
| TC-R08-04 | Bán lại | Bấm **Bán lại** món vừa hết | Món hiện lại trong thực đơn; phiếu đã chuyển *Hết món* giữ nguyên | Đạt – 10/12, chạy tự động |

## 9. R9 – Giữ giá, không sửa hóa đơn đã trả

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-R09-01 | Đổi giá không ảnh hưởng món đã gọi | `quanly` sửa giá Bia hơi cốc 0,5L từ 12.000đ thành 15.000đ; `phucvu` mở bàn 5, rồi **+1** cốc | Món cũ vẫn 12.000đ; dòng mới 15.000đ; tạm tính **332.000đ** | Đạt – 10/12, chạy tự động |
| TC-R09-02 | Hóa đơn đã trả bị khóa | Thu đủ bàn 2; gọi API ở mục 12.3 | "Hóa đơn đã khóa, không sửa được"; hai lệnh ở 12.3 (đổi lệnh giảm giá thành `lyDo: 'Không giảm', pct: 0`) đều trả 409, tiền không đổi | Đạt – 10/12, chạy tự động |

## 10. R10 – Giảm giá

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-R10-01 | Không đủ điều kiện | `thungan` chọn bàn 2 (3 khách, không sự cố) | Nút **Bù sự cố** và **Khách đoàn** mờ | Đạt – 10/12, chạy tự động |
| TC-R10-02 | Bù sự cố | Làm TC-R04-03, `thungan` chọn bàn 23+24 → **Bù sự cố** → 5%, rồi 10% | 5%: giảm 21.900đ, còn **416.100đ**. 10%: giảm 43.800đ, còn **394.200đ**. Hóa đơn ghi lý do | Đạt – 10/12, chạy tự động |
| TC-R10-03 | Khách đoàn | `phucvu` mở bàn 3+6, 10 khách, gọi Bia hơi ca 2L ×2; `quay` **Xong**; **Đã phục vụ**; **Yêu cầu thanh toán**; `thungan` chọn **Khách đoàn** | Giảm 4.500đ, còn **85.500đ** | Đạt – 10/12, chạy tự động |
| TC-R10-04 | Vượt mức, giả mạo yêu cầu | Gọi API ở mục 12.3 với `pct: 15`, và `lyDo: 'Khách đoàn', pct: 5` cho bàn 2 | `pct: 15` → 400 "Yêu cầu không hợp lệ"; khách đoàn → 422 "Khách đoàn cần từ 10 khách (lượt này 3)." | Đạt – 10/12, chạy tự động |
| TC-R10-05 | Khóa sau khi đã thu | Bàn 2: thu 100.000đ rồi thử đổi giảm giá | Nút giảm giá mờ; "Đã có khoản thu nên không đổi giảm giá được." | Đạt – 10/12, chạy tự động |

## 11. R11 – Khách gọi thêm khi chờ thanh toán

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-R11-01 | Mở lại bàn | `thungan` mở hóa đơn bàn 2 (chưa thu); `phucvu` vào bàn 2 → **Gọi món** → gửi 1 cốc bia | "Đã mở lại bàn, hủy hóa đơn tạm và gửi 1 món."; bàn *Có khách*; `thungan` thấy hóa đơn *Đã hủy* | Đạt – 10/12, chạy tự động |
| TC-R11-02 | Chỉ xem thực đơn thì chưa mở lại (reset lại trước case này) | Bàn 2: bấm **Gọi món** rồi quay lại, không gửi | Bàn vẫn *Chờ thanh toán*, hóa đơn còn nguyên | Đạt – 10/12, chạy tự động |
| TC-R11-03 | Đã có khoản thu (reset lại trước case này) | `phucvu` mở sẵn **Gọi món** bàn 2 và chọn 1 món; `thungan` thu 100.000đ; `phucvu` bấm Gửi | "Hóa đơn đã thu tiền nên không gọi thêm được. Thanh toán xong, đóng lượt rồi mở lượt mới."; không tạo phiếu mới | Đạt – 10/12, chạy tự động |

## 12. Gọi API trực tiếp

Mở DevTools (F12) → Console ở trình duyệt đang đăng nhập đúng vai trò.

12.1. Yêu cầu thanh toán (`phucvu`, lượt 2):

```js
fetch('/phuc-vu/luot/2/yeu-cau-thanh-toan', { method: 'POST' }).then((r) => r.json()).then(console.log);
```

12.2. Đóng lượt (`thungan`; thay `MA_HD` bằng số trong mã hóa đơn đang mở, ví dụ HD-0002 là 2):

```js
fetch('/thu-ngan/hoa-don/MA_HD/dong-luot', { method: 'POST' }).then((r) => r.json()).then(console.log);
```

12.3. Giảm giá và thu tiền (`thungan`):

```js
fetch('/thu-ngan/hoa-don/MA_HD/giam-gia', { method: 'POST', body: new URLSearchParams({ lyDo: 'Bù sự cố', pct: 15 }) })
  .then((r) => r.json()).then(console.log);
fetch('/thu-ngan/hoa-don/MA_HD/thanh-toan', { method: 'POST', body: new URLSearchParams({ phuongThuc: 'TienMat', soTien: 1000 }) })
  .then((r) => r.json()).then(console.log);
```

12.4. Chuyển bàn (`phucvu`, lượt 2 đang ở bàn 5; mã bàn trùng số bàn trong dữ liệu mẫu). Trả về chuyển trang, xem kết quả ở thông báo và mã trạng thái:

```js
fetch('/phuc-vu/luot/2/chuyen-ban', { method: 'POST', body: new URLSearchParams({ banCu: 5, banMoi: 13 }) })
  .then((r) => console.log(r.status, r.url));
```

12.5. Khách bỏ về (`quanly` hoặc thử bằng `phucvu`):

```js
fetch('/quan-ly/luot/2/bo-ve', { method: 'POST', body: new URLSearchParams({ lyDo: '' }) })
  .then(async (r) => console.log(r.status, await r.text()));
```

## 13. Bảng phủ luật

| Luật | Test case |
| --- | --- |
| R1 | TC-R01-01 … 04 |
| R2 | TC-HUY-01 … 08, TC-SUA-01 … 04 (`TEST_DOI_HUY_MON.md`) |
| R3 | TC-R03-01 … 03 |
| R4 | TC-R04-01 … 03 |
| R5 | TC-R05-01, 02 |
| R6 | TC-R06-01 … 04, TC-HUY-06 |
| R7 | TC-R07-01 … 03 |
| R8 | TC-R08-01 … 04 |
| R9 | TC-R09-01, 02 |
| R10 | TC-R10-01 … 05 |
| R11 | TC-R11-01 … 03 |
| N3 Chuyển bàn | TC-N3-01 … 07 |
| N7 Khách bỏ về | TC-N7-01 … 05 |
| Thông báo (B11) & Ảnh món / QR | TC-TB-01, TC-ANH-01 |
| Liên thông xử lý sự cố (NV11 → NV14) | TC-SC-01, TC-SC-02 |

## 14. N3 – Chuyển bàn (UC08, P5, P6)

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-N3-01 | Chuyển bàn thường | `phucvu` mở bàn 5 → **Chuyển bàn** → chọn bàn 1 → **Chuyển bàn** | Trang chọn chỉ có bàn trống khu Trong nhà. "Đã chuyển bàn 5 sang bàn 1. Bàn 5 chờ dọn.", về chi tiết bàn 1: món giữ nguyên, tạm tính **317.000đ**. Sơ đồ: bàn 1 *Có khách*, bàn 5 *Chờ dọn*; màn bếp hiện bàn 1 ở thẻ Mực nướng sa tế. CSDL: dòng `LuotPhucVu_Ban` (2, 5) có `DenLuc`, thêm dòng (2, 1) `DenLuc` rỗng | Đạt – 15/12, chạy tự động |
| TC-N3-02 | Chuyển một bàn của lượt ghép | `quanly` mở bàn 23+24 → **Chuyển bàn** → "Chuyển bàn nào?" chọn 23 → chọn bàn 25 | Lượt 3 thành bàn 24+25, tạm tính vẫn **438.000đ**; bàn 23 *Chờ dọn*, bàn 24 vẫn *Có khách* | Đạt – 15/12, chạy tự động |
| TC-N3-03 | Không đủ ghế | `phucvu` mở bàn 3 (6 ghế) cho 6 khách → **Chuyển bàn** → chọn bàn 4 (4 ghế) | "Bàn mới không đủ ghế: 4 ghế cho 6 khách."; không đổi gì | Đạt – 15/12, chạy tự động |
| TC-N3-04 | Bàn đích vừa có người (T24) | `phucvu` mở trang **Chuyển bàn** của bàn 5 (chưa bấm); ở cửa sổ khác `quanly` mở bàn 4; `phucvu` chọn bàn 4 → **Chuyển bàn** | "Dữ liệu đã thay đổi, vui lòng tải lại"; bàn 4 chỉ thuộc lượt của `quanly`, lượt 2 vẫn ở bàn 5 | Đạt – 15/12, chạy tự động |
| TC-N3-05 | Bàn khác khu, thiếu dữ liệu | `phucvu` gọi API ở mục 12.4 với `banMoi: 13` (Tầng 2); rồi gửi không có body | Bàn khác khu: 403, không đổi dữ liệu. Không có body: về trang chọn, "Chưa chọn bàn muốn chuyển sang.", không lỗi 500 | Đạt – 15/12, chạy tự động |
| TC-N3-06 | Chỉ khi đang phục vụ | `phucvu` mở bàn 2 (chờ thanh toán); gõ địa chỉ `/phuc-vu/luot/4/chuyen-ban` | Bàn 2 không có nút **Chuyển bàn**; gõ địa chỉ thì về chi tiết bàn với "Chỉ chuyển bàn khi bàn đang phục vụ." | Đạt – 15/12, chạy tự động |
| TC-N3-07 | Dọn bàn, chuyển ngược về bàn cũ, lọc bàn ở thu ngân | Chuyển bàn 5→1, kiểm tra màn dọn bàn, xác nhận dọn bàn 5 rồi chuyển ngược 1→5 trong cùng lượt; mở bàn 4→gọi bia→chuyển sang bàn 10→thanh toán & đóng lượt→xem Tổng kết ca | Màn dọn bàn hiện `Chuyển bàn lúc HH:MM` + `Chờ X phút`; chuyển ngược 1→5 thành công không lỗi 500 `UNIQUE(MaLuot, MaBan)`; danh sách thu ngân và Tổng kết ca chỉ hiện bàn `10` (không gộp `4+10`) | Đạt – 15/12, chạy tự động |

## 15. N7 – Khách bỏ về (UC20, P7)

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-N7-01 | Đóng lượt khách bỏ về | `quanly` mở bàn 5 → **Khách bỏ về** → hộp hiện "Tiền thất thoát (món đã phục vụ): 92.000đ" → lý do "Đi lúc đông khách" → **Xác nhận khách bỏ về** | Về sơ đồ bàn: "Đã đóng bàn 5: khách bỏ về, thất thoát 92.000đ, hủy 4 món chưa phục vụ. Bàn chờ dọn."; bàn 5 *Chờ dọn*; màn bếp, quầy không còn món của bàn 5; trang **Sự cố** có phiếu "Khách bỏ về: Đi lúc đông khách · thất thoát 92.000đ"; màn dọn bàn ghi "Khách bỏ về (quản lý đóng lượt)". CSDL: lượt 2 `BoVe`, có `GioRa`; 4 món (Mực nướng sa tế, Bia hơi ca 2L, Đậu rán tẩm hành, Nem chua rán) `DaHuy` với `LyDo` "Khách bỏ về: …", mỗi món 1 dòng lịch sử | Đạt – 15/12, chạy tự động |
| TC-N7-02 | Bắt buộc lý do | Mở hộp, để trống lý do, bấm xác nhận; rồi gọi API ở mục 12.5 (`lyDo: ''`) | Hộp nhắc "Nhập lý do khách bỏ về."; API trả 422; không đổi dữ liệu | Đạt – 15/12, chạy tự động |
| TC-N7-03 | Chỉ quản lý | `phucvu` mở bàn 5; gọi API ở mục 12.5 với `lyDo: 'thử'` | Không có nút **Khách bỏ về**; API trả 403 | Đạt – 15/12, chạy tự động |
| TC-N7-04 | Bỏ về lúc chờ thanh toán | `thungan` chọn bàn 2 (mở hóa đơn, chưa thu); `quanly` mở bàn 2 → **Khách bỏ về** → nhập lý do → xác nhận | Lượt 4 `BoVe`, bàn 2 *Chờ dọn*; hóa đơn tạm `DaHuy`, bàn 2 biến khỏi danh sách thu ngân; báo cáo doanh thu không tính | Đạt – 15/12, chạy tự động |
| TC-N7-05 | Đã có khoản thu (reset lại trước case này) | `thungan` chọn bàn 2, thu tiền mặt 100.000đ; `quanly` mở bàn 2; gọi API ở mục 12.5 cho lượt 4 với `lyDo: 'thử'` | Không có nút **Khách bỏ về**; API trả 409 "Hóa đơn đã có khoản thu nên không đóng "khách bỏ về" được. Thu ngân xử lý tiếp."; lượt vẫn chờ thanh toán | Đạt – 15/12, chạy tự động |

## 16. Thông báo phục vụ (B11) và Ảnh món ăn + QR thanh toán

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-TB-01 | Lọc và tự gỡ thông báo món đã phục vụ | `phucvu` mở `/phuc-vu`, kiểm tra menu desktop có link *Thông báo* và số chưa xem; vào bàn 5 bấm **Đã phục vụ** cho Bia hơi ca 2L (món đang `SanSang`); mở `/phuc-vu/thong-bao` | Ban đầu chỉ đếm `2` (1 món `SanSang` + 1 báo hết món, không đếm 5 món đã phục vụ từ trước); sau khi bấm *Đã phục vụ* ở chi tiết bàn số chưa đọc tự giảm từ `2` xuống `1`; trang *Thông báo* chỉ còn báo hết món *Ngao hấp sả* và đưa số chưa xem về `0` | Đạt – 15/12, chạy tự động |
| TC-ANH-01 | 40 ảnh món, hộp phóng to giới thiệu khách (UC08) & ảnh QR | `phucvu` mở màn gọi món lượt 2, kiểm tra 39 ảnh món đang bán, bấm mở hộp phóng to ảnh *Mực nướng sa tế* rồi bấm **+ Thêm vào phiếu**; `quanly` mở `/quan-ly/mon` và kiểm tra HTTP 200 cho `/images/qr-thanh-toan.png` và `/images/mon/mon-40.jpg` | 39/39 món đang bán và 40/40 món ở màn quản lý gắn đúng ảnh riêng `mon-1.jpg`..`mon-40.jpg`; hộp phóng to hiện giá/đơn vị, thời gian chế biến và thêm món vào phiếu thành công; ảnh QR và ảnh món trả HTTP 200 | Đạt – 15/12, chạy tự động |

## 17. Liên thông xử lý sự cố (NV11 → Phục vụ → Thu ngân)

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-SC-01 | Quản lý tự nhập % giảm giá (1–100%) tự động đồng bộ Phục vụ, Ghi chú Thu ngân và Hóa đơn | (1) Mở hóa đơn tạm bàn 2 (`228.000đ`), `phucvu` lập phiếu sự cố → kiểm tra Thu ngân khi chưa xử lý → `quanly` thử nhập `0%` (bị chặn), sau đó nhập **`15%`** và chốt **Giảm giá cho bàn**. (2) Bàn 4 đang phục vụ gọi 2 cốc bia (`24.000đ`), lập sự cố, `quanly` nhập **`20%`** chốt **Giảm giá cho bàn** rồi mới gửi thu ngân | (1) Khi chưa xử lý: Thu ngân khóa nút *Bù sự cố*; khi Quản lý chốt `15%`: tự động cập nhật ngay hóa đơn đang mở (`GiamGia = 34.200đ`, `TongTien = 193.800đ`, `MaNVDuyetGiam = 1`), Thu ngân hiện hộp **"Ghi chú từ Quản lý (Nguyễn Thị Lan): Giảm giá cho bàn 15% bù sự cố"**, Phục vụ thấy *Cách xử lý* và dòng dự kiến giảm. (2) Danh sách Thu ngân hiện nhãn `Quản lý giảm 20%` (`19.200đ`) và khi lập hóa đơn lần đầu tự điền sẵn giảm `4.800đ` + `MaNVDuyetGiam = 1` | Đạt – 15/12, chạy tự động |
| TC-SC-02 | Quản lý chốt "không bù trừ" khóa nút giảm bù sự cố ở Thu ngân | `phucvu` lập phiếu sự cố bàn 2, `quanly` chốt **Đã xử lý tại chỗ (không bù trừ)**; `thungan` mở hóa đơn bàn 2 và gọi thẳng API giảm giá `Bù sự cố` | Phục vụ thấy `Cách xử lý: Đã xử lý tại chỗ (không bù trừ)` (không hiện giảm giá); Thu ngân thấy lý do *"không bù trừ"*, nút *Bù sự cố* bị khóa (`disabled`) và API trả 422 | Đạt – 15/12, chạy tự động |
