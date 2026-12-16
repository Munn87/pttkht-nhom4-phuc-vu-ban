# BẢN NHÁP – Sơ đồ phân rã chức năng (sửa theo đề xuất 1–4, 8)

> Bản nháp để xem thử, **chưa thay** `BFD.drawio` và mục 3 của `KE_HOACH_BTL.md`.
> Hình: [`BFD_nhap.drawio`](BFD_nhap.drawio). Duyệt xong thì xem mục cuối để biết các chỗ cần cập nhật theo.

## Thay đổi so với bản hiện tại

| # | Đề xuất | Bản cũ | Bản nháp |
| --- | --- | --- | --- |
| 1 | Bỏ tác nhân khỏi tên nhóm | 6. Chế biến (bếp, quầy bia) | **6. Chế biến món** |
| 2 | Tên chức năng là việc hệ thống làm | 7.1 Nhận thông báo món | **7.1 Thông báo trạng thái món** |
| 3 | Phân quyền là cơ chế, không phải chức năng | 1.2 Phân quyền theo vai trò | **Bỏ**; chuyển vào yêu cầu phi chức năng (Bảo mật). 1.3 → 1.2, 1.4 → 1.3 |
| 4 | Ghi chú nhanh là chi tiết giao diện của 5.2 | 5.3 Chọn ghi chú nhanh 🟨 | **Gộp vào 5.2**. 5.4 → 5.3, 5.5 → 5.4, 5.6 → 5.5 |
| 8 | Thống nhất tên giữa hình và tài liệu | 5.4 "…tới bếp / quầy" (chỉ ở tài liệu); 6.3 "…hủy món" (hình) / "…yêu cầu hủy món" (tài liệu) | **5.3 Gửi và định tuyến món**; **6.3 Xác nhận / từ chối yêu cầu hủy món** (dùng ở cả hai) |
| – | Tên 4.6 đọc thuận hơn | 4.6 Đóng lượt khách bỏ về | **4.6 Đóng lượt khi khách bỏ về** |

Số chức năng lá: 44 → **42**.

## 3.1. Cây chức năng

```text
0. HỆ THỐNG QUẢN LÝ PHỤC VỤ BÀN NHÀ HÀNG BIA HƠI
│
├── 1. Quản trị hệ thống
│   ├── 1.1 Đăng nhập / đăng xuất
│   ├── 1.2 Quản lý nhân viên                       🟨
│   └── 1.3 Quản lý tài khoản                       🟨
│
├── 2. Quản lý thực đơn
│   ├── 2.1 Quản lý danh mục                        🟨
│   ├── 2.2 Quản lý món
│   └── 2.3 Bật / tắt món (báo hết món)
│
├── 3. Quản lý ca làm việc
│   ├── 3.1 Phân công ca theo khu
│   ├── 3.2 Nhận ca
│   └── 3.3 Bàn giao ca
│
├── 4. Quản lý bàn
│   ├── 4.1 Xem sơ đồ bàn theo khu
│   ├── 4.2 Theo dõi bàn cần ưu tiên
│   ├── 4.3 Mở bàn
│   ├── 4.4 Chuyển bàn                              🟨
│   ├── 4.5 Đóng lượt phục vụ
│   ├── 4.6 Đóng lượt khi khách bỏ về             🟨
│   └── 4.7 Xác nhận dọn bàn
│
├── 5. Gọi món
│   ├── 5.1 Tra cứu thực đơn
│   ├── 5.2 Lập phiếu gọi món
│   ├── 5.3 Gửi và định tuyến món
│   ├── 5.4 Gọi thêm món
│   └── 5.5 Đổi / hủy món
│
├── 6. Chế biến món
│   ├── 6.1 Xem hàng đợi món
│   ├── 6.2 Cập nhật trạng thái chế biến
│   ├── 6.3 Xác nhận / từ chối yêu cầu hủy món
│   └── 6.4 Gom đồ uống theo loại                   🟨
│
├── 7. Phục vụ và chăm sóc bàn
│   ├── 7.1 Thông báo trạng thái món
│   ├── 7.2 Xác nhận đã phục vụ món
│   ├── 7.3 Ghi nhận yêu cầu chăm sóc
│   ├── 7.4 Lập phiếu sự cố
│   └── 7.5 Xử lý và đóng phiếu sự cố
│
├── 8. Thanh toán
│   ├── 8.1 Yêu cầu thanh toán
│   ├── 8.2 Lập hóa đơn
│   ├── 8.3 Giảm giá theo quyền                     🟨
│   ├── 8.4 Ghi nhận thanh toán
│   ├── 8.5 Trả kết hợp nhiều khoản                 🟨
│   └── 8.6 In hóa đơn
│
└── 9. Lập báo cáo thống kê
    ├── 9.1 Thống kê doanh thu
    ├── 9.2 Thống kê món bán chạy                   🟨
    ├── 9.3 Thống kê sản lượng bia tiêu thụ         🟨
    ├── 9.4 Thống kê món hủy / trả lại              🟨
    ├── 9.5 Tổng kết thu theo ca                    🟨
    └── 9.6 Xuất báo cáo ra file Excel              🟨
```

## 3.2. Mô tả chức năng lá (chỉ các dòng thay đổi)

### 1. Quản trị hệ thống

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 1.1 | Đăng nhập / đăng xuất | Kiểm tra tên đăng nhập, mật khẩu, trạng thái nhân viên; tạo và hủy phiên; chuyển tới màn hình theo vai trò | Tất cả | B1 | NV01 |
| 1.2 | Quản lý nhân viên | Thêm, sửa thông tin, gán vai trò, đổi trạng thái làm việc | Quản lý | N9 🟨 | – |
| 1.3 | Quản lý tài khoản | Cấp tài khoản cho nhân viên, khóa / mở, đặt lại mật khẩu | Quản lý | N9 🟨 | – |

> Việc "server kiểm tra vai trò ở mọi chức năng; phục vụ chỉ thao tác khu được giao" chuyển sang mục 1.6 Yêu cầu phi chức năng → **Bảo mật** (và luật R6).

### 5. Gọi món

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
| --- | --- | --- | --- | --- | --- |
| 5.1 | Tra cứu thực đơn | Xem theo danh mục, tìm món, thấy món đặc biệt; món hết bị ẩn | Phục vụ | B6 | NV03 |
| 5.2 | Lập phiếu gọi món | Chọn món, số lượng, ghi chú (🟨 có nút ghi chú nhanh); đọc lại và xác nhận trước khi gửi | Phục vụ | B6, N12 🟨 | NV04 |
| 5.3 | Gửi và định tuyến món | Lưu phiếu, chốt giá bán, tự tách món tới bếp hoặc quầy theo danh mục | Hệ thống | B8 | NV05 |
| 5.4 | Gọi thêm món | Thêm phiếu mới vào cùng lượt; nút "+1 cốc" | Phục vụ | B7 | NV09 |
| 5.5 | Đổi / hủy món | Theo trạng thái chế biến (luật R2), bắt buộc lý do | Phục vụ | B12 | NV10 |

### 6. Chế biến món

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
|---|---|---|---|---|---|
| 6.3 | Xác nhận / từ chối yêu cầu hủy món | Xử lý yêu cầu hủy món đang chế biến | Bếp, Quầy | B12 | NV10 |

### 7. Phục vụ và chăm sóc bàn

| Mã | Chức năng | Nội dung | Tác nhân | Phạm vi | NV |
|---|---|---|---|---|---|
| 7.1 | Thông báo trạng thái món | Báo cho phục vụ món sẵn sàng, món hết, kết quả yêu cầu hủy | Hệ thống → Phục vụ | B10, B11 | NV06, NV07 |

**Đối chiếu:** 9 nhóm, 42 chức năng lá. 17/17 nghiệp vụ và 19/19 chức năng bắt buộc vẫn có ít nhất 1 chức năng lá (B1 → 1.1; N12 → 5.2).

## Nếu duyệt bản nháp thì cần cập nhật theo

| File | Chỗ cần sửa |
| --- | --- |
| `docs/02-dac-ta/BFD.drawio`, `BFD.png` | Thay bằng `BFD_nhap.drawio`, xuất lại PNG |
| `KE_HOACH_BTL.md` mục 0 (dòng 28) | "Một nhánh **Chế biến món**" |
| `KE_HOACH_BTL.md` mục 1.6 | Thêm vào Bảo mật: kiểm tra vai trò ở mọi chức năng, phục vụ chỉ thao tác khu được giao |
| `KE_HOACH_BTL.md` mục 3 | Thay bằng nội dung bản nháp này |
| `KE_HOACH_BTL.md` mục 4 (Use Case) | UC01: `1.1`; UC10: `5.1–5.3`; UC11: `5.4`; UC12: `5.5, 6.3`; UC22: `1.2, 1.3` |
| `KE_HOACH_BTL.md` mục 8–10 (task) | M2.1: `1.1`; M2.2: `1.1`; M3.2: `5.2, 5.3`; M3.4: `5.4`; M3.5: `5.5`; M4.3: `5.3, 7.1`; M6.11: `1.2, 1.3`; M6.13: `5.2` |
| `docs/02-dac-ta/DAC_TA_USE_CASE.md` | UC10: `5.1–5.3`; UC12: `5.5, 6.3`, extend "Xác nhận / từ chối yêu cầu hủy món" |
| `KE_HOACH_BTL.md` mục 3.2 (dòng 273) | Tên 4.6: "Đóng lượt khi khách bỏ về" |
| `docs/02-dac-ta/UC_PhucVu.drawio`, `UC_QuanLy.drawio` | Kiểm tra tên extend "khách bỏ về" của UC20, nếu ghi tên chức năng thì đổi cho khớp 4.6 |
| `docs/02-dac-ta/UC_BepQuay.drawio`, `UC_PhucVu.drawio` | Đang ghi "…từ chối hủy món" → đổi thành "Xác nhận / từ chối yêu cầu hủy món" |
