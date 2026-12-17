# Chỉnh và xem riêng một chương

Mở thư mục dự án đầy đủ để LaTeX tìm thấy hình trong docs. Chỉ sửa tệp được phân công trong [chapters](chapters/). Giữ tên nhãn hiện có nếu hình hoặc bảng đã được chương khác tham chiếu.

Ví dụ, bạn phụ trách Chương 3 sửa [03_phan_tich.tex](chapters/03_phan_tich.tex), lưu lại, rồi chạy từ thư mục gốc dự án với Node.js và XeLaTeX đã cài.

~~~powershell
node report/xem.cjs 3
~~~

Mở **report/build/3/xem.pdf**. Nếu đã ở trong report, dùng `node xem.cjs 3`. Chạy `node xem.cjs` để xem danh sách mã. Mỗi phần có thư mục riêng. Các tệp trong build được Git bỏ qua.

|Mã|Phần|Tệp trong chapters|
|---|---|---|
|0|Bìa và mở đầu|00_bia_mo_dau.tex|
|0B|Ký hiệu và phân công|00b_ky_hieu_phan_cong.tex|
|1|Khảo sát|01_khao_sat.tex|
|2|Đặc tả yêu cầu|02_dac_ta_yeu_cau.tex|
|3|Phân tích|03_phan_tich.tex|
|4|Thiết kế|04_thiet_ke.tex|
|5|Cài đặt và kiểm thử|05_cai_dat_kiem_thu.tex|
|6|Kết luận|06_ket_luan.tex|
|7|Tài liệu tham khảo|07_tai_lieu_tham_khao.tex|
|A|Hoạt động bổ sung|pl_a_hoat_dong_uc.tex|
|B|Đặc tả ngắn Use Case|pl_b_dac_ta_uc.tex|
|C|Từ điển dữ liệu|pl_b_tu_dien_dl.tex|
|D|Kiểm thử|pl_c_kiem_thu.tex|
|E|Truy vết|pl_e_truy_vet.tex|

Bản xem giữ số chương và phụ lục, đánh số trang riêng và tắt liên kết PDF. Lệnh tự chạy tối đa ba lượt XeLaTeX cho phần đã chọn và chỉ xuất PDF một lần. Tham chiếu sang phần khác dùng dữ liệu từ main.aux nếu có. Sau khi mới tải dự án hoặc khi nhãn thay đổi, có thể thấy ?? hoặc số cũ.

## Ghép bản nộp

Người tổng hợp biên dịch main.tex bằng XeLaTeX từ thư mục report như trước. Khi cần cập nhật mục lục và tham chiếu, chạy lại đến khi hết thông báo yêu cầu biên dịch lại. Có thể dùng `latexmk -xelatex main.tex` nếu đã cài latexmk. Kiểm tra main.pdf trước khi gửi. Không cần sửa main.tex để đổi chương đang xem.
