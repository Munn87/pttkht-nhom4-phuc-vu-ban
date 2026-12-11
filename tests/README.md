# Kiểm thử tự động

`chay-test-luat.js` chạy 31 case trong [`docs/04-kiem-thu/TEST_LUAT_NGHIEP_VU.md`](../docs/04-kiem-thu/TEST_LUAT_NGHIEP_VU.md) bằng Microsoft Edge ẩn.

```
npm install
node tests/chay-test-luat.js
```

- Mất khoảng một phút, in `ĐẠT` hoặc `LỖI` cho từng case.
- Chạy trên bản chép tạm ở cổng 3002: không đụng `database/app.db`, không cần tắt server đang mở.
- Script bấm nút qua mã, nên **không** kiểm tra bố cục, tràn chữ trên điện thoại hay cập nhật thời gian thực giữa các máy.
- Đổi chữ trên nút hoặc dữ liệu mẫu thì phải sửa script theo.
