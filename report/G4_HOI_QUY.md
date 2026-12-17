# G4 · Đối chiếu 36 mã

Cột đầu trỏ đến từng yêu cầu gốc trong nhật ký. Cột G3 giữ nguyên đánh giá lịch sử. G4 ghi phạm vi đã làm, chưa nghiệm thu toàn bộ mã khi còn thiếu bằng chứng. Vị trí hình mới tra trong KIEM_DINH_CHI_TIET_UML_G4.md.

|Mã|Kết quả G3|Kiểm tra G4 và phần còn mở|
|---|---|---|
|[P0-T01](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L69)|Đạt về tài liệu|UC18, order.js. G4 kiểm ba trạng thái ChoHuy, DaHuy, KhongPhucVu. Đều chặn đúng, khác mã lỗi.|
|[P0-T02](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L70)|Đạt về tài liệu|UC19 và UC20, 03 và 04. Tách tiêu đề, thử thu 1.000đ và từ chối chuyển quá dư nợ.|
|[P0-T03](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L71)|Đạt về tài liệu|R10. Xác nhận 0đ hai lần, lần hai trả null, số khoản và số hóa đơn trong báo cáo không tăng.|
|[P0-T04](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L72)|Đạt về tài liệu|R11. Lượt 4 không hóa đơn, gửi món 1 thành công, về DangPhucVu.|
|[P0-T05](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L73)|Đạt về tài liệu|P7. Năm TC-N7 đạt, chưa đối chiếu mọi tác động phụ.|
|[P0-T06](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L74)|Đạt về tài liệu|UC13. bep-quay.js 95–99 phân biệt bat-dau và san-sang. Đã sửa A2a–c.|
|[P0-T07](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L75)|Đạt về tài liệu|UC12. G4 kiểm trạng thái cũ 4-1, giữ DangChuanBi. Chưa kiểm mọi cạnh trả món.|
|[P0-T08](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L76)|Đạt về tài liệu|D12 đã nêu giả định. Khảo sát thực địa vẫn mở.|
|[P0-T09](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L77)|Đạt về tài liệu|Hình 5.1 tr.148. Bộ gốc đạt riêng. Phép đo cục bộ ở E.1.|
|[P0-T10](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L78)|Đạt về tài liệu|UC05. Kiểm kiemNguoiNhan khi chỉ có lịch ca 2. Chưa thử ghi khác khu sau giao.|
|[P1-01](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L88)|Đạt về tài liệu|C2, D12 có trong bảng. Chưa xác minh hết thuật ngữ.|
|[P1-02](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L89)|Đạt về tài liệu|C1. Đã tra sáu tài liệu sản phẩm, chưa xác minh mọi ô so sánh.|
|[P1-03](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L96)|Đạt về tài liệu|Hình 2.1 và E.1. Kiểm số lá theo cạnh, chưa xác nhận nghĩa hai chiều.|
|[P1-04](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L97)|Một phần|NV00–17. Đã kiểm đường đi tĩnh, sửa NV12. Chưa kiểm hết guard.|
|[P1-05](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L98)|Một phần|NV12 và UC06. Đã sửa A.9, xác nhận ORDER BY và ca bằng phút mức 4.|
|[P1-06](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L99)|Một phần|UC13, UC21, UC25. Sửa điểm quay về, kỳ thu, thời điểm tải. Còn rà vai trò của 16 UC ngắn.|
|[P1-07](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L114)|Đạt về tài liệu|Hình 3.1–5. Đã tách danh sách cạnh, đối chiếu nhóm thanh toán. Chưa ghép ca thử từng cạnh.|
|[P1-08](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L115)|Đạt về tài liệu|Hình 3.6. Lesson 4 tr.7 cho phép khoảng. Còn kiểm giao cắt và đầu nối.|
|[P1-09](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L116)|Đạt về tài liệu|Hình 3.7, 4.1. Đã kiểm tệp và tab. Còn soát phụ thuộc.|
|[P1-10](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L117)|Một phần|Hình 3.9–17. Đã ghép tọa độ với đường sống, chưa duyệt hết activation và return.|
|[P1-11](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L118)|Đạt về tài liệu|BCE 3.18–21. Đã trích quan hệ, còn so chức năng với mô-đun.|
|[P1-12](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L125)|Đạt về tài liệu|Hình 4.2 và C. Đủ 106 cột, còn so ngữ nghĩa và các đầu nối.|
|[P1-13](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L126)|Một phần|C4. Bổ sung phụ thuộc có điều kiện tiền mặt. Chưa chứng minh tập phụ thuộc đầy đủ.|
|[P1-14](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L127)|Đạt về tài liệu|C.11. Kiểm A–B–A và nhánh trả lỗi sau ghi trong giaoDichGuiPhieu.|
|[P1-15](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L128)|Một phần|C4, UC25. Sửa lịch tải 30 giây, chưa kiểm mọi mã HTTP.|
|[P1-16](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L129)|Đạt về tài liệu|UC21, UC24. Kiểm kỳ cắt lúc 15h, chưa chạy hai ca làm việc thật.|
|[P1-17](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L136)|Đạt về tài liệu|C5. Node 26.14.0 và Edge 159 chạy được. Chưa so toàn bộ lockfile.|
|[P1-18](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L137)|Đạt về tài liệu|Hình 5.1, D. Bộ gốc 62/62. Mười một ca G4 riêng, không thay thế năm ca G1.|
|[P1-19](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L138)|Đạt về tài liệu|Bảng 1 trang xviii thay cho địa chỉ 6.2 trong G3. Không đổi tỷ lệ.|
|[P1-20](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L139)|Một phần|E.2. Chưa chứng nhận toàn bộ cặp UC và TC. E.1 về phi chức năng thêm phép đo.|
|[P2-01](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L90)|Đạt|Bảng phân công đã dời từ trước G4. Cần nhóm xác nhận thông tin cá nhân.|
|[P2-02](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L100)|Một phần|Bảng 2.11 và 2.14. Sửa nhánh UC13 và UC19, còn soát nhánh khác.|
|[P2-03](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L119)|Một phần|Hình A.9 xuất lại. Vẫn cần kiểm bản in các hình dày.|
|[P2-04](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L130)|Đạt ở mức tài liệu|Hình 4.16 thấy 228.000đ, chuyển khoản. Thiếu ảnh nhánh miễn phí.|
|[P2-05](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L140)|Đạt|Hình 5.1 rõ tổng, tài liệu tham khảo tr.197. Còn xác minh ấn bản Nguyễn Văn Ba.|
|[P2-06](TIEN_DO_HOAN_THIEN_BAO_CAO.md#L141)|Một phần|Bỏ khẳng định 100% ở C và C4, chưa hiệu đính từng câu.|
