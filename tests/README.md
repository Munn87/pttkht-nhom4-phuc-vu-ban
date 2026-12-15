# Kiểm thử tự động

`chay-test-luat.js` chạy **62 case** bằng Microsoft Edge ẩn: 49 case trong [`TEST_LUAT_NGHIEP_VU.md`](../docs/04-kiem-thu/TEST_LUAT_NGHIEP_VU.md) (luật R1–R11, chuyển bàn N3, khách bỏ về N7, thông báo phục vụ B11, 40 ảnh món và QR thanh toán, liên thông xử lý sự cố NV11→NV14) và 13 case trong [`TEST_DOI_HUY_MON.md`](../docs/04-kiem-thu/TEST_DOI_HUY_MON.md).

```text
npm install
node tests/chay-test-luat.js
```

- Mất khoảng 3 phút, in `ĐẠT` hoặc `LỖI` cho từng case và dòng tổng kết `62/62 đạt`.
- Chạy trên bản chép tạm ở cổng 3002: không đụng `database/app.db`, không cần tắt server đang mở.
- Script bấm nút qua mã, nên **không** kiểm tra bố cục, tràn chữ trên điện thoại hay cập nhật thời gian thực giữa các máy.
- Đổi chữ trên nút hoặc dữ liệu mẫu thì phải sửa script theo.
