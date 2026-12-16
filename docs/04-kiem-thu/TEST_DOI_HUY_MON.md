# Test case – Đổi / hủy món (UC12, R2)

Chức năng: BFD 5.3 (phục vụ đổi/hủy món), 6.3 (bếp/quầy xử lý yêu cầu hủy món). Task M3.5.

## Chuẩn bị chung

- `npm run db:reset`, `npm start`.
- Máy 1: đăng nhập `phucvu` / `123456`. Máy 2: `bep` / `123456` (món ăn) hoặc `quay` / `123456` (bia, đồ uống).
- Mở một bàn trống thuộc khu của `phucvu`, gọi 2 món: **Nộm bò khô ×1** (bếp) và **Bia hơi cốc 0,5L ×2** (quầy).
- Lượt chạy 15/12/2026 (nhánh `feature/announce` đã gộp 8 nhánh và bổ sung đồng hồ kép cho bếp): **13/13 đạt** (thuộc bộ 60/60 của `node tests/chay-test-luat.js`, chạy bằng Edge ẩn, mỗi nhóm chuẩn bị lại từ đầu). Trước đó lượt 10/12 phát hiện `TC-HUY-05` lỗi (web tự đổi thành yêu cầu hủy khi bếp vừa bắt đầu làm), đã sửa ở `order.js` và `chi-tiet-ban.js`.
- Câu SQL kiểm tra dùng chung (thay `?` bằng `MaOrder`, `STT` của món):

```sql
SELECT TrangThai, SoLuong, GhiChu, LyDo, DonGiaBan FROM ChiTietOrder WHERE MaOrder = ? AND STT = ?;
SELECT TrangThaiCu, TrangThaiMoi, MaNV, LyDo FROM LichSuTrangThaiMon WHERE MaOrder = ? AND STT = ? ORDER BY MaLS;
```

## 1. Ba case hủy món (mỗi trạng thái một case)

| Mã | Trạng thái món | Bước | Kết quả mong đợi | Kiểm tra CSDL | Kết quả |
| --- | --- | --- | --- | --- | --- |
| TC-HUY-01 | `DaDat` (bếp chưa bấm gì) | Phục vụ bấm **Hủy** ở Nộm bò khô → chọn lý do "Khách đổi ý" | Thông báo "Đã hủy Nộm bò khô…". Món gạch ngang, nhãn *Đã hủy*. Tạm tính giảm đúng giá món. Thẻ món biến mất khỏi màn bếp | `TrangThai = 'DaHuy'`, `LyDo = 'Khách đổi ý'`; lịch sử thêm 1 dòng `DaDat → DaHuy` có `MaNV` của phục vụ và lý do | Đạt – 10/12, chạy tự động |
| TC-HUY-02a | `DangChuanBi`, bếp **đồng ý** hủy | Bếp bấm **Bắt đầu làm**. Phục vụ bấm **Yêu cầu hủy** → "Chờ lâu quá". Bếp bấm **Đồng ý hủy** | Sau bước phục vụ: nhãn *Chờ hủy*, tạm tính **đã bỏ** món này, bếp thấy thẻ ở cột *Yêu cầu hủy*. Sau khi bếp đồng ý: nhãn *Đã hủy* | Lịch sử thêm lần lượt `DaDat → DangChuanBi`, `DangChuanBi → ChoHuy` (lý do "Chờ lâu quá"), `ChoHuy → DaHuy` (`MaNV` của bếp) | Đạt – 10/12, chạy tự động |
| TC-HUY-02b | `DangChuanBi`, bếp **từ chối** | Như 02a nhưng bếp bấm **Từ chối, làm tiếp** rồi chọn một lý do từ chối | Món về *Đang chuẩn bị*, tạm tính **cộng lại** món này | Lịch sử có `ChoHuy → DangChuanBi`; `ChiTietOrder.TrangThai = 'DangChuanBi'` | Đạt – 10/12, chạy tự động |
| TC-HUY-03 | `SanSang` | Quầy bấm **Xong** ở Bia hơi cốc (quầy không có bước "Bắt đầu làm"). Trên trang phục vụ | Món **không có** nút Hủy, chỉ có nút *Đã phục vụ*. Gọi thẳng API hủy (xem 3.1) trả 409 "Món đã làm xong, không hủy được. Nếu khách không nhận món, lập phiếu sự cố." | `TrangThai` vẫn `SanSang`, không có dòng lịch sử mới | Đạt – 10/12, chạy tự động |

## 2. Đổi món chưa làm (UC12 – A2a)

| Mã | Mục đích | Bước | Kết quả mong đợi | Kiểm tra CSDL | Kết quả |
| --- | --- | --- | --- | --- | --- |
| TC-SUA-01 | Đổi số lượng, ghi chú | Món `DaDat` Bia hơi cốc ×2. Bấm **Sửa** → tăng lên 4, ghi chú "ít đá" → **Lưu** | Trang hiện ×4, ghi chú "ít đá", tạm tính tăng 2 × 12.000đ. Màn quầy thấy ×4 và ghi chú mới mà không phải tải lại tay | `SoLuong = 4`, `GhiChu = 'ít đá'`, `DonGiaBan` **không đổi**, `TrangThai` vẫn `DaDat`; **không** có dòng lịch sử mới | Đạt – 10/12, chạy tự động |
| TC-SUA-02 | Không sửa món đang làm | Bếp bấm **Bắt đầu làm** món X | Trên trang phục vụ, món X không còn nút **Sửa** (chỉ còn *Yêu cầu hủy*) | – | Đạt – 10/12, chạy tự động |
| TC-SUA-03 | Ghi đè đồng thời (T24) | Phục vụ mở hộp **Sửa** món `DaDat`; trong lúc đó bếp bấm **Bắt đầu làm** món đó; phục vụ bấm **Lưu** | Báo "Dữ liệu đã thay đổi, vui lòng tải lại…", món không bị sửa | `SoLuong`, `GhiChu` giữ giá trị cũ | Đạt – 10/12, chạy tự động |
| TC-SUA-04 | Số lượng không hợp lệ | Gọi API sửa với `soLuong = 0`, `-1`, `100`, `abc` | 400 "Số lượng từ 1 đến 99…" | Không đổi | Đạt – 10/12, chạy tự động |

## 3. Ngoại lệ

| Mã | Mục đích | Bước | Kết quả mong đợi | Kết quả |
| --- | --- | --- | --- | --- |
| TC-HUY-04 | Bắt buộc lý do (E3a) | (a) Mở hộp hủy rồi bấm **Thôi, không hủy**. (b) Gọi API hủy không có `lyDo`. (c) Hộp hủy → **Khác** → để trống ô ghi lý do → **Xác nhận** | (a) Không đổi gì. (b) Trả 400 "Chọn hoặc nhập lý do hủy", món không đổi. (c) Được tính là đã chọn lý do: hủy (hoặc gửi yêu cầu hủy) với lý do "Khác" | Đạt – 10/12, chạy tự động |
| TC-HUY-05 | Ghi đè khi hủy (E5a) | Phục vụ mở hộp hủy món `DaDat` (chưa chọn lý do); bếp bấm **Bắt đầu làm**; phục vụ chọn lý do | Báo "Dữ liệu đã thay đổi, vui lòng tải lại (bếp có thể vừa bắt đầu làm món này…)". Món vẫn `DangChuanBi` | Đạt – 10/12, chạy tự động (lượt đầu lỗi, đã sửa) |
| TC-HUY-06 | Phân quyền khu | Đăng nhập phục vụ khác khu, gọi API hủy/sửa món của bàn này | 403, không đổi dữ liệu | Đạt – 10/12, chạy tự động |
| TC-HUY-07 | Bàn chờ thanh toán | Lượt ở `ChoThanhToan`, gọi API hủy/sửa | 409 "Bàn không còn ở trạng thái đang phục vụ…"; trang không hiện nút Hủy/Sửa | Đạt – 15/12, chạy tự động |
| TC-HUY-08 | Đồng hồ chờ/nấu không bị reset khi từ chối hủy | Món đang `DangChuanBi` bị gửi yêu cầu hủy (`ChoHuy`), bếp bấm **Từ chối, làm tiếp** | Màn bếp hiển thị đủ đồng hồ `chờ X phút · nấu Y phút`; mốc bắt đầu nấu lấy từ lần `DangChuanBi` đầu tiên (`MIN(ThoiDiem)`), tổng chờ từ `PhieuOrder.ThoiGian`, không bị reset về 0 | Đạt – 15/12, chạy tự động |

### 3.1. Gọi API trực tiếp (để thử ngoại lệ)

Mở DevTools (F12) → Console trên trang chi tiết bàn, thay `MA_LUOT`, `MA_ORDER`, `STT`:

```js
fetch('/phuc-vu/luot/MA_LUOT/mon/MA_ORDER/STT/huy', { method: 'POST', body: new URLSearchParams({ lyDo: 'thử' }) })
  .then((r) => r.json()).then(console.log);
fetch('/phuc-vu/luot/MA_LUOT/mon/MA_ORDER/STT/sua', { method: 'POST', body: new URLSearchParams({ soLuong: 0, ghiChu: '' }) })
  .then((r) => r.json()).then(console.log);
```
