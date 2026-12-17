# Kiểm tra trực quan • 17/12/2026

Đối tượng là [main.pdf](main.pdf), 216 trang. Đã render bằng PDFium ở tỷ lệ 1,6 và xem các trang theo thứ tự trên ảnh tổng quan. Sau khi sửa đã xem lại phần dồn trang. Tách riêng việc đọc ảnh nguồn và việc xem bố cục trang. Không coi ảnh tổng quan là hiệu đính từng chữ hay xác nhận cỡ chữ trên máy in.

|Trang PDF|Mức xem và phát hiện|
|---|---|
|1–18|Bìa, i–xvii. Đã sửa dòng sót trang 4 của bản thử. Cảm ơn và mở đầu tách trang. Xem riêng PDF 3.|
|19–28|Hai phiếu ở PDF 22. Đã bỏ phần thụt đầu dòng làm tràn khung. Bảng so sánh PDF 25.|
|29–44|BFD ngang, sáu luồng chính và bảng hoạt động phụ. PDF 32, 37 có khoảng trống trước hình cao.|
|45–67|Bảng luật PDF 45–46, đầu cột lặp. Đã xem riêng PDF 45. Đặc tả dài tiếp trang, kiểm theo hàng.|
|68–85|Máy trạng thái, ER, kiến trúc, lớp miền. Xem riêng PDF 76. Ảnh ER đủ đến MonAn và DanhMuc. Không thấy đoạn Phụ trách đi qua SĐT.|
|86–98|Chín SD và bốn BCE. Hình rộng xoay trong A4. Đoạn dẫn một số SD ở cuối trang trước. Xem riêng các PNG.|
|99–120|Triển khai, ba bảng ánh xạ, ERD, giao thức. PDF 111 đã xem riêng sau khi đổi đường FK.|
|121–147|Ảnh UI và kiểm soát. Đối chiếu 20 PNG. PDF 138 phóng vùng chuyển khoản HD-0019, đã sửa mép trên.|
|148–160|Cây thư mục, Bảng 5.2, mã rút gọn. Đã sửa lề số dòng và hai dòng rơi sang trang riêng. Xem riêng PDF 150 và kiểm tra mã tại PDF 156.|
|161–169|Kết quả thử. PDF 166 kiểm tra riêng, ô xanh hiện đủ 62/62 và exit code 0. PDF 169 là cuối chương, còn khoảng trống.|
|170–176|Kết luận, phân công và nguồn. Đưa tiêu đề phân công cùng bảng. 14 mục thư mục ở PDF 176.|
|177–188|A.1 cùng tiêu đề, các NV còn lại có hình cao. Đối chiếu PNG riêng.|
|189–202|B.1 và 17 bảng từ điển. Ưu tiên giữ cụm theo bảng, một số cuối trang còn trắng.|
|203–210|Bảng ca thử và kết quả BS riêng.|
|211–216|E.1, E.2 và yêu cầu phi chức năng. Đã mở PDF 214 riêng, cột mã UC12 hiện hai mã mỗi dòng ở nhiều hàng. PDF 216 dành cho cách đọc bằng chứng phi chức năng.|

## Đối chiếu hình, nguồn và trang

Mỗi hàng có ảnh nguồn đã xem và trang PDF đã xem ở mức bố cục. Số tab tính từ 1. Với ảnh chụp, độ phân giải là kích thước tệp, có thể khác khung nhìn CSS. Bản in [phóng to](SO_DO_IN_A4.pdf) có dấu trang theo hình, các vùng liền kề lặp một phần. Chỉ in những sơ đồ cần tra. Đã xem tổng quan 77 tờ và phóng một vùng của ER. Không có kiểm tra vật lý trên giấy.

|Hình|Trang in / PDF|Nguồn và tab|Ảnh sử dụng|Pixel|Lưu ý|
|---|---|---|---|---|---|
|2.1|13 / 31|[BFD](../docs/02-dac-ta/BFD.drawio) · 1|[BFD.png](../docs/05-bao-cao/hinh-anh/so-do/BFD.png)|3816 × 1208|Xem bản in lớn|
|2.2|15 / 33|[NV00_TongThe](../docs/02-dac-ta/NV00_TongThe.drawio) · 1|[NV00_TongThe.png](../docs/05-bao-cao/hinh-anh/so-do/NV00_TongThe.png)|3001 × 3967|Xem bố cục|
|2.3|16 / 34|[NV04_GoiMon](../docs/02-dac-ta/NV04_GoiMon.drawio) · 1|[NV04_GoiMon.png](../docs/05-bao-cao/hinh-anh/so-do/NV04_GoiMon.png)|1938 × 2774|Xem bố cục|
|2.4|17 / 35|[NV05_GuiBepQuay](../docs/02-dac-ta/NV05_GuiBepQuay.drawio) · 1|[NV05_GuiBepQuay.png](../docs/05-bao-cao/hinh-anh/so-do/NV05_GuiBepQuay.png)|2767 × 3157|Xem bố cục|
|2.5|18 / 36|[NV07_PhucVuMon](../docs/02-dac-ta/NV07_PhucVuMon.drawio) · 1|[NV07_PhucVuMon.png](../docs/05-bao-cao/hinh-anh/so-do/NV07_PhucVuMon.png)|1938 × 2774|Xem bố cục|
|2.6|20 / 38|[NV13_YeuCauThanhToan](../docs/02-dac-ta/NV13_YeuCauThanhToan.drawio) · 1|[NV13_YeuCauThanhToan.png](../docs/05-bao-cao/hinh-anh/so-do/NV13_YeuCauThanhToan.png)|3667 × 5173|Xem bố cục|
|2.7|21 / 39|[NV14_ThanhToan](../docs/02-dac-ta/NV14_ThanhToan.drawio) · 1|[NV14_ThanhToan.png](../docs/05-bao-cao/hinh-anh/so-do/NV14_ThanhToan.png)|3667 × 5173|Xem bố cục|
|2.8|32 / 50|[UC_TongQuat](../docs/02-dac-ta/UC_TongQuat.drawio) · 1|[UC_TongQuat.png](../docs/05-bao-cao/hinh-anh/so-do/UC_TongQuat.png)|2304 × 2698|Xem bố cục|
|2.9|33 / 51|[UC_PhucVu](../docs/02-dac-ta/UC_PhucVu.drawio) · 1|[UC_PhucVu.png](../docs/05-bao-cao/hinh-anh/so-do/UC_PhucVu.png)|3613 × 3733|Xem bố cục|
|2.10|34 / 52|[UC_BepQuay](../docs/02-dac-ta/UC_BepQuay.drawio) · 1|[UC_BepQuay.png](../docs/05-bao-cao/hinh-anh/so-do/UC_BepQuay.png)|4039 × 1888|Xem bố cục|
|2.11|34 / 52|[UC_ThuNgan_DonBan](../docs/02-dac-ta/UC_ThuNgan_DonBan.drawio) · 1|[UC_ThuNgan_DonBan.png](../docs/05-bao-cao/hinh-anh/so-do/UC_ThuNgan_DonBan.png)|3082 × 2587|Xem bố cục|
|2.12|35 / 53|[UC_QuanLy](../docs/02-dac-ta/UC_QuanLy.drawio) · 1|[UC_QuanLy.png](../docs/05-bao-cao/hinh-anh/so-do/UC_QuanLy.png)|3070 × 3817|Xem bố cục|
|3.1|52 / 70|[ST_TrangThai](../docs/02-dac-ta/ST_TrangThai.drawio) · 1|[ST_TrangThai__Ban.png](../docs/05-bao-cao/hinh-anh/so-do/ST_TrangThai__Ban.png)|3607 × 1264|Xem bố cục|
|3.2|53 / 71|[ST_TrangThai](../docs/02-dac-ta/ST_TrangThai.drawio) · 2|[ST_TrangThai__LuotPhucVu.png](../docs/05-bao-cao/hinh-anh/so-do/ST_TrangThai__LuotPhucVu.png)|2955 × 1477|Xem bố cục|
|3.3|54 / 72|[ST_TrangThai](../docs/02-dac-ta/ST_TrangThai.drawio) · 3|[ST_TrangThai__Mon.png](../docs/05-bao-cao/hinh-anh/so-do/ST_TrangThai__Mon.png)|4456 × 2083|Xem bản in lớn|
|3.4|54 / 72|[ST_TrangThai](../docs/02-dac-ta/ST_TrangThai.drawio) · 4|[ST_TrangThai__HoaDon.png](../docs/05-bao-cao/hinh-anh/so-do/ST_TrangThai__HoaDon.png)|3361 × 1129|Xem bố cục|
|3.5|55 / 73|[ST_TrangThai](../docs/02-dac-ta/ST_TrangThai.drawio) · 5|[ST_TrangThai__YeuCauSuCo.png](../docs/05-bao-cao/hinh-anh/so-do/ST_TrangThai__YeuCauSuCo.png)|4261 × 953|Xem bản in lớn|
|3.6|58 / 76|[ERD_KhaiNiem](../docs/03-thiet-ke/ERD_KhaiNiem.drawio) · 1|[ERD_KhaiNiem.png](../docs/05-bao-cao/hinh-anh/so-do/ERD_KhaiNiem.png)|3978 × 3392|Xem bản in lớn|
|3.7|63 / 81|[KIEN_TRUC](../docs/03-thiet-ke/KIEN_TRUC.drawio) · 1|[KIEN_TRUC__KienTruc.png](../docs/05-bao-cao/hinh-anh/so-do/KIEN_TRUC__KienTruc.png)|3488 × 2620|Xem bố cục|
|3.8|65 / 83|[CD_Lop](../docs/02-dac-ta/CD_Lop.drawio) · 1|[CD_Lop__ThucThe.png](../docs/05-bao-cao/hinh-anh/so-do/CD_Lop__ThucThe.png)|3480 × 3102|Xem bản in lớn|
|3.9|68 / 86|[SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) · 9|[SD_TuanTu__UC05.png](../docs/05-bao-cao/hinh-anh/so-do/SD_TuanTu__UC05.png)|4478 × 3526|Xuất lại, xem bản lớn|
|3.10|69 / 87|[SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) · 1|[SD_TuanTu__UC07.png](../docs/05-bao-cao/hinh-anh/so-do/SD_TuanTu__UC07.png)|5228 × 4084|Xem bản in lớn|
|3.11|70 / 88|[SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) · 2|[SD_TuanTu__UC10.png](../docs/05-bao-cao/hinh-anh/so-do/SD_TuanTu__UC10.png)|5738 × 4210|Xem bản in lớn|
|3.12|71 / 89|[SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) · 3|[SD_TuanTu__UC12.png](../docs/05-bao-cao/hinh-anh/so-do/SD_TuanTu__UC12.png)|4478 × 4348|Xuất lại, xem bản lớn|
|3.13|72 / 90|[SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) · 4|[SD_TuanTu__UC13.png](../docs/05-bao-cao/hinh-anh/so-do/SD_TuanTu__UC13.png)|4478 × 2824|Xem bản in lớn|
|3.14|73 / 91|[SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) · 5|[SD_TuanTu__UC15.png](../docs/05-bao-cao/hinh-anh/so-do/SD_TuanTu__UC15.png)|3728 × 2716|Xuất lại, xem bản lớn|
|3.15|74 / 92|[SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) · 6|[SD_TuanTu__UC17.png](../docs/05-bao-cao/hinh-anh/so-do/SD_TuanTu__UC17.png)|5888 × 4216|Xuất lại, xem bản lớn|
|3.16|75 / 93|[SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) · 7|[SD_TuanTu__UC18.png](../docs/05-bao-cao/hinh-anh/so-do/SD_TuanTu__UC18.png)|5198 × 2968|Xem bản in lớn|
|3.17|76 / 94|[SD_TuanTu](../docs/02-dac-ta/SD_TuanTu.drawio) · 8|[SD_TuanTu__UC19.png](../docs/05-bao-cao/hinh-anh/so-do/SD_TuanTu__UC19.png)|5496 × 5884|Xem bản in lớn|
|3.18|77 / 95|[CD_Lop](../docs/02-dac-ta/CD_Lop.drawio) · 2|[CD_Lop__BCE_Ban.png](../docs/05-bao-cao/hinh-anh/so-do/CD_Lop__BCE_Ban.png)|4142 × 1993|Xem bản in lớn|
|3.19|78 / 96|[CD_Lop](../docs/02-dac-ta/CD_Lop.drawio) · 3|[CD_Lop__BCE_Order.png](../docs/05-bao-cao/hinh-anh/so-do/CD_Lop__BCE_Order.png)|4142 × 2251|Xem bản in lớn|
|3.20|79 / 97|[CD_Lop](../docs/02-dac-ta/CD_Lop.drawio) · 4|[CD_Lop__BCE_BepThuNgan.png](../docs/05-bao-cao/hinh-anh/so-do/CD_Lop__BCE_BepThuNgan.png)|4152 × 2251|Xem bản in lớn|
|3.21|80 / 98|[CD_Lop](../docs/02-dac-ta/CD_Lop.drawio) · 5|[CD_Lop__BCE_QuanLy.png](../docs/05-bao-cao/hinh-anh/so-do/CD_Lop__BCE_QuanLy.png)|4142 × 2161|Xem bản in lớn|
|4.1|83 / 101|[KIEN_TRUC](../docs/03-thiet-ke/KIEN_TRUC.drawio) · 2|[KIEN_TRUC__TrienKhai.png](../docs/05-bao-cao/hinh-anh/so-do/KIEN_TRUC__TrienKhai.png)|2640 × 1534|Xem bố cục|
|4.2|93 / 111|[ERD](../docs/03-thiet-ke/ERD.drawio) · 1|[ERD.png](../docs/05-bao-cao/hinh-anh/so-do/ERD.png)|3575 × 2401|Xuất lại, xem bản lớn|
|4.3|107 / 125|Ảnh chụp|[UI_03_ChuThichMauBan.png](../report/figures/UI_03_ChuThichMauBan.png)|473 × 231|Xem bố cục|
|4.4|109 / 127|Ảnh chụp|[UI_04_MenuDocQuanLy.png](../report/figures/UI_04_MenuDocQuanLy.png)|1024 × 637|Xem bố cục|
|4.5|109 / 127|Ảnh chụp|[UI_05_ThanhDuoiPhucVu.png](../report/figures/UI_05_ThanhDuoiPhucVu.png)|473 × 205|Xem bố cục|
|4.6|110 / 128|Ảnh chụp|[UI_06_DangNhap.png](../report/figures/UI_06_DangNhap.png)|473 × 1024|Xem bố cục|
|4.7|111 / 129|Ảnh chụp|[UI_07_SoDoBan.png](../report/figures/UI_07_SoDoBan.png)|473 × 1024|Xem bố cục|
|4.8|112 / 130|Ảnh chụp|[UI_08_TabCanUuTien.png](../report/figures/UI_08_TabCanUuTien.png)|473 × 1024|Xem bố cục|
|4.9|113 / 131|Ảnh chụp|[UI_09_MoBanGhep.png](../report/figures/UI_09_MoBanGhep.png)|473 × 1024|Xem bố cục|
|4.10|114 / 132|Ảnh chụp|[UI_10_GoiMonThucDon.png](../report/figures/UI_10_GoiMonThucDon.png)|473 × 1024|Xem bố cục|
|4.11|115 / 133|Ảnh chụp|[UI_11_GoiMonXemLai.png](../report/figures/UI_11_GoiMonXemLai.png)|473 × 1024|Xem bố cục|
|4.12|116 / 134|Ảnh chụp|[UI_12_ChiTietBan.png](../report/figures/UI_12_ChiTietBan.png)|473 × 1024|Xem bố cục|
|4.13|117 / 135|Ảnh chụp|[UI_13_HopThoaiHuyMon.png](../report/figures/UI_13_HopThoaiHuyMon.png)|473 × 1024|Xem bố cục|
|4.14|118 / 136|Ảnh chụp|[UI_14_HangDoiBep.png](../report/figures/UI_14_HangDoiBep.png)|1024 × 768|Xem bố cục|
|4.15|119 / 137|Ảnh chụp|[UI_15_HangDoiQuay.png](../report/figures/UI_15_HangDoiQuay.png)|1024 × 768|Xem bố cục|
|4.16|120 / 138|Ảnh chụp|[UI_16_ThuNganHoaDon.png](../report/figures/UI_16_ThuNganHoaDon.png)|1024 × 637|Có vùng phóng to|
|4.17|121 / 139|Ảnh chụp|[UI_17_DonBan.png](../report/figures/UI_17_DonBan.png)|473 × 1024|Xem bố cục|
|4.18|122 / 140|Ảnh chụp|[UI_18_QuanLyMon.png](../report/figures/UI_18_QuanLyMon.png)|1024 × 637|Xem bố cục|
|4.19|123 / 141|Ảnh chụp|[UI_19_PhanCongCa.png](../report/figures/UI_19_PhanCongCa.png)|1024 × 637|Xem bố cục|
|4.20|124 / 142|Ảnh chụp|[UI_20_TongKetCa.png](../report/figures/UI_20_TongKetCa.png)|1024 × 395|Xem bố cục|
|4.21|125 / 143|Ảnh chụp|[UI_21_InHoaDon80mm.png](../report/figures/UI_21_InHoaDon80mm.png)|1024 × 637|Xem bố cục|
|4.22|125 / 143|Ảnh chụp|[UI_22_BaoCaoThongKe.png](../report/figures/UI_22_BaoCaoThongKe.png)|1024 × 637|Xem bố cục|
|5.1|148 / 166|Ảnh chụp|[TEST_01_KetQua62TC.png](../report/figures/TEST_01_KetQua62TC.png)|960 × 1558|Có vùng phóng to|
|A.1|159 / 177|[NV01_NhanCa](../docs/02-dac-ta/NV01_NhanCa.drawio) · 1|[NV01_NhanCa.png](../docs/05-bao-cao/hinh-anh/so-do/NV01_NhanCa.png)|1938 × 2198|Xem bố cục|
|A.2|160 / 178|[NV02_DonKhach](../docs/02-dac-ta/NV02_DonKhach.drawio) · 1|[NV02_DonKhach.png](../docs/05-bao-cao/hinh-anh/so-do/NV02_DonKhach.png)|1938 × 2390|Xem bố cục|
|A.3|161 / 179|[NV03_GioiThieu](../docs/02-dac-ta/NV03_GioiThieu.drawio) · 1|[NV03_GioiThieu.png](../docs/05-bao-cao/hinh-anh/so-do/NV03_GioiThieu.png)|1938 × 2006|Xem bố cục|
|A.4|162 / 180|[NV06_HetMon](../docs/02-dac-ta/NV06_HetMon.drawio) · 1|[NV06_HetMon.png](../docs/05-bao-cao/hinh-anh/so-do/NV06_HetMon.png)|3667 × 3733|Xem bố cục|
|A.5|163 / 181|[NV08_ChamSoc](../docs/02-dac-ta/NV08_ChamSoc.drawio) · 1|[NV08_ChamSoc.png](../docs/05-bao-cao/hinh-anh/so-do/NV08_ChamSoc.png)|1938 × 1814|Xem bố cục|
|A.6|164 / 182|[NV09_GoiThem](../docs/02-dac-ta/NV09_GoiThem.drawio) · 1|[NV09_GoiThem.png](../docs/05-bao-cao/hinh-anh/so-do/NV09_GoiThem.png)|2767 × 4309|Xem bố cục|
|A.7|165 / 183|[NV10_DoiHuyMon](../docs/02-dac-ta/NV10_DoiHuyMon.drawio) · 1|[NV10_DoiHuyMon.png](../docs/05-bao-cao/hinh-anh/so-do/NV10_DoiHuyMon.png)|2538 × 3542|Xem bố cục|
|A.8|166 / 184|[NV11_SuCo](../docs/02-dac-ta/NV11_SuCo.drawio) · 1|[NV11_SuCo.png](../docs/05-bao-cao/hinh-anh/so-do/NV11_SuCo.png)|2538 × 2966|Xem bố cục|
|A.9|167 / 185|[NV12_NhieuBan](../docs/02-dac-ta/NV12_NhieuBan.drawio) · 1|[NV12_NhieuBan.png](../docs/05-bao-cao/hinh-anh/so-do/NV12_NhieuBan.png)|1867 × 2869|Xem bố cục|
|A.10|168 / 186|[NV15_KetThucBan](../docs/02-dac-ta/NV15_KetThucBan.drawio) · 1|[NV15_KetThucBan.png](../docs/05-bao-cao/hinh-anh/so-do/NV15_KetThucBan.png)|3607 × 3547|Xem bố cục|
|A.11|169 / 187|[NV16_DonBan](../docs/02-dac-ta/NV16_DonBan.drawio) · 1|[NV16_DonBan.png](../docs/05-bao-cao/hinh-anh/so-do/NV16_DonBan.png)|1338 × 2006|Xem bố cục|
|A.12|170 / 188|[NV17_BanGiaoCa](../docs/02-dac-ta/NV17_BanGiaoCa.drawio) · 1|[NV17_BanGiaoCa.png](../docs/05-bao-cao/hinh-anh/so-do/NV17_BanGiaoCa.png)|2767 × 3733|Xem bố cục|

BFD_nhap.drawio là bản nháp ngoài 47 trang sử dụng. Tên hình lấy theo main.aux, thứ tự ảnh duy nhất theo main.log, không đếm lại vùng cắt của H.4.16 và 5.1.


## G4 · 17/12/2026 · kiểm tra một phần

Bản c7c4add775ef47c04e88ab80aa4a05bb74fb5feb0415df7f5f7270c1f89950f1. Số PDF bằng trang Ả Rập cộng 19. Mốc 18 của G3 đã lỗi thời. Đã render từng trang bằng PDFium ở tỷ lệ 1,65. Bảng dưới ghi số ký tự trích được và tỷ lệ điểm ảnh có độ xám dưới 200 để tìm trang thưa. Tỷ lệ này bao gồm đầu và chân trang. Đã mở riêng 48 trang ở chiều rộng 740 hoặc 983 px. Trang có sơ đồ dày chỉ được tính là xem bố cục khi không đọc hết chữ. Không coi render là đọc.

- PDF 1, 19. Đủ mã học phần, Nhóm 4, học kỳ, TS. Lê Hải Hà và bốn tên, mã sinh viên đồng nhất với trang xviii.
- PDF 11–12. Danh mục Hình 3.17, 4.4, 4.7 và A.9. PDF 63, 67–68 kiểm UC13 và UC19. Bảng có đầu lặp, trang 68 còn khoảng trống cuối chương.
- PDF 77, 84, 87–99, 113. Thấy phần dưới của ER, không thấy mảng trắng mất nửa hình. Hình 3.6, 3.8, 3.9–11, 3.13–16 và 3.18–21 cần xoay để đọc. Chữ nhỏ, nhất là Hình 3.15. Chưa xác nhận hết nhãn, bản số và đầu mũi tên. Bản 77 tờ chưa được kiểm từng vùng trong G4.
- PDF 127–145 đã mở đủ 20 ảnh giao diện. 4.4 đã gộp câu dẫn vào chú thích. 4.7 không thấy huy hiệu ghép, sửa theo ghi chú bàn giao và khu. 4.8 chú thích ứng dụng gộp mức cuối. 4.9 chọn 3 và 6 đủ 12 ghế cho 8 khách. 4.10–11 tổng 69.000đ. 4.12 đã giữ lời dẫn cùng hình. 4.13 có mép dưới nút hủy bị giới hạn bởi khung nhìn. 4.14–15 có yêu cầu hủy. 4.16 đúng 228.000đ và HD-0019, không có minh chứng nút miễn phí. 4.17 không thấy hết bàn ghép. 4.18 chưa chứng minh thao tác sửa. 4.19 sửa theo hàm chep. 4.20 có 100.000 và 128.000 đồng của HD-0019. 4.21 có nút in và đóng riêng. 4.22 hiển thị báo cáo kỳ. Chưa tái diễn từng màn hình.
- PDF 167 thấy 62/62 và mã thoát 0. PDF 183–184, NV12 có năm mức, hai đường kết thúc và nhánh xem tiếp quay trước truy vấn. PDF 191 có các dòng UC21–25. PDF 215 bảng đo nằm trong lề. PDF 216 đủ 14 mục.
- Còn 15 Underfull. Danh sách trích log dưới đây không phải kết luận đạt về giãn chữ. Chưa in thử.

|PDF|Số cuối trích|Ký tự|Mực ước tính %|Mở riêng|
|---|---|---|---|---|
|1|2026.1|336|6.71|Có|
|2|i|557|1.8|Chưa|
|3|ii|1951|6.02|Chưa|
|4|iii|1459|3.06|Chưa|
|5|iv|2425|4.98|Chưa|
|6|v|2659|5.17|Chưa|
|7|vi|2469|4.77|Chưa|
|8|vii|2501|4.51|Chưa|
|9|viii|507|1.25|Chưa|
|10|ix|2198|5.29|Chưa|
|11|x|2772|6.91|Có|
|12|xi|2401|5.31|Có|
|13|xii|2221|4.83|Chưa|
|14|xiii|2670|6.04|Chưa|
|15|xiv|1886|3.58|Chưa|
|16|xv|1483|4.78|Chưa|
|17|xvi|1867|5.2|Chưa|
|18|xvii|1600|4.69|Chưa|
|19|xviii|1841|5.09|Có|
|20|1|2015|7.25|Chưa|
|21|2|2125|6.5|Chưa|
|22|3|1821|5.11|Chưa|
|23|4|2016|6.46|Chưa|
|24|5|1671|5.28|Chưa|
|25|6|2606|7.67|Chưa|
|26|7|1600|4.65|Chưa|
|27|8|1251|3.97|Chưa|
|28|9|2259|6.54|Chưa|
|29|10|2048|6.64|Chưa|
|30|11|2099|7.38|Chưa|
|31|12|1974|5.9|Chưa|
|32|13|180|2.87|Chưa|
|33|14|942|3.07|Chưa|
|34|15|512|3.43|Chưa|
|35|16|334|2.12|Chưa|
|36|17|637|3.53|Chưa|
|37|18|605|2.98|Chưa|
|38|19|598|1.85|Chưa|
|39|20|583|3.21|Chưa|
|40|21|354|2.53|Chưa|
|41|22|1486|4.26|Chưa|
|42|23|1826|5.68|Chưa|
|43|24|2760|8.43|Chưa|
|44|25|1295|4.01|Chưa|
|45|26|2680|7.59|Chưa|
|46|27|1981|5.87|Chưa|
|47|28|2180|6.35|Chưa|
|48|29|2009|5.49|Chưa|
|49|30|2174|6.54|Chưa|
|50|31|2043|6.2|Chưa|
|51|32|168|2.14|Chưa|
|52|33|140|1.68|Chưa|
|53|34|221|2.43|Chưa|
|54|35|577|3.74|Chưa|
|55|36|1441|4.24|Chưa|
|56|37|1790|5.75|Chưa|
|57|38|1915|5.54|Chưa|
|58|39|1390|4.44|Chưa|
|59|40|1880|5.61|Chưa|
|60|41|2316|6.6|Chưa|
|61|42|1537|4.94|Chưa|
|62|43|2226|6.45|Chưa|
|63|44|2040|5.96|Có|
|64|45|1880|5.88|Chưa|
|65|46|1447|4.76|Chưa|
|66|47|1944|6.04|Chưa|
|67|48|2277|6.45|Có|
|68|49|1053|3.3|Có|
|69|50|1938|6.8|Chưa|
|70|51|1994|6.21|Chưa|
|71|52|1644|5.58|Chưa|
|72|53|1459|5.37|Chưa|
|73|54|1303|5.23|Chưa|
|74|55|1790|5.87|Chưa|
|75|56|1521|4.32|Chưa|
|76|57|1600|5.22|Chưa|
|77|58|682|3.99|Có|
|78|59|2241|6.6|Chưa|
|79|60|1822|5.1|Chưa|
|80|61|2395|7.32|Chưa|
|81|62|1216|4.13|Chưa|
|82|63|139|3.02|Chưa|
|83|64|1829|6.09|Chưa|
|84|65|837|4.88|Có|
|85|66|1743|5.36|Chưa|
|86|67|1037|3.28|Chưa|
|87|68|256|1.97|Có|
|88|69|266|2.11|Có|
|89|70|281|2.09|Có|
|90|71|279|2.39|Có|
|91|72|307|2.0|Có|
|92|73|281|2.02|Có|
|93|74|288|2.0|Có|
|94|75|284|1.79|Có|
|95|76|436|3.16|Có|
|96|77|206|1.84|Có|
|97|78|334|2.8|Có|
|98|79|353|2.82|Có|
|99|80|605|4.45|Có|
|100|81|2252|7.5|Chưa|
|101|82|2743|8.56|Chưa|
|102|83|1399|6.36|Chưa|
|103|84|1496|4.56|Chưa|
|104|85|1603|4.88|Chưa|
|105|86|2031|6.22|Chưa|
|106|87|1618|5.12|Chưa|
|107|88|2291|7.11|Chưa|
|108|89|2910|9.1|Chưa|
|109|90|2613|8.25|Chưa|
|110|91|2573|7.97|Chưa|
|111|92|2536|8.14|Chưa|
|112|93|575|1.76|Chưa|
|113|94|416|4.11|Có|
|114|95|2246|7.78|Chưa|
|115|96|1493|4.63|Chưa|
|116|97|2182|6.43|Chưa|
|117|98|1611|5.29|Chưa|
|118|99|1765|4.9|Chưa|
|119|100|1999|6.5|Chưa|
|120|101|2511|8.16|Chưa|
|121|102|1870|5.84|Chưa|
|122|103|2355|6.26|Chưa|
|123|104|2283|6.63|Chưa|
|124|105|2139|6.79|Chưa|
|125|106|2560|7.96|Chưa|
|126|107|1698|5.79|Chưa|
|127|108|779|3.13|Có|
|128|109|1263|6.6|Có|
|129|110|865|3.09|Có|
|130|111|615|5.46|Có|
|131|112|655|7.1|Có|
|132|113|650|5.69|Có|
|133|114|546|6.27|Có|
|134|115|689|9.83|Có|
|135|116|613|6.58|Có|
|136|117|585|6.75|Có|
|137|118|692|22.83|Có|
|138|119|559|7.64|Có|
|139|120|996|8.73|Có|
|140|121|578|7.28|Có|
|141|122|472|9.38|Có|
|142|123|691|4.93|Có|
|143|124|1630|8.91|Có|
|144|125|1594|6.69|Có|
|145|126|661|6.74|Có|
|146|127|1934|4.78|Chưa|
|147|128|2135|6.64|Chưa|
|148|129|2600|8.29|Chưa|
|149|130|2373|7.4|Chưa|
|150|131|1162|4.24|Chưa|
|151|132|2010|5.88|Chưa|
|152|133|1805|4.25|Chưa|
|153|134|2281|5.3|Chưa|
|154|135|1986|6.22|Chưa|
|155|136|2246|7.04|Chưa|
|156|137|1891|5.05|Chưa|
|157|138|2534|7.25|Chưa|
|158|139|2181|5.12|Chưa|
|159|140|2726|7.31|Chưa|
|160|141|2298|5.49|Chưa|
|161|142|2012|4.85|Chưa|
|162|143|2509|7.97|Chưa|
|163|144|2300|6.14|Chưa|
|164|145|2032|5.03|Chưa|
|165|146|2413|6.08|Chưa|
|166|147|1108|3.33|Chưa|
|167|148|366|27.23|Có|
|168|149|2983|7.27|Chưa|
|169|150|1223|4.32|Chưa|
|170|151|711|2.19|Chưa|
|171|152|2190|7.51|Chưa|
|172|153|2240|6.99|Chưa|
|173|154|2465|7.97|Chưa|
|174|155|2585|7.91|Chưa|
|175|156|2306|7.33|Chưa|
|176|157|319|2.44|Chưa|
|177|158|438|2.75|Chưa|
|178|159|824|3.78|Chưa|
|179|160|410|2.33|Chưa|
|180|161|462|2.27|Chưa|
|181|162|523|3.12|Chưa|
|182|163|525|2.79|Chưa|
|183|164|636|3.24|Có|
|184|165|572|3.46|Có|
|185|166|495|2.85|Chưa|
|186|167|559|2.82|Chưa|
|187|168|217|2.46|Chưa|
|188|169|1921|5.44|Chưa|
|189|170|2266|5.8|Chưa|
|190|171|1997|5.2|Chưa|
|191|172|2224|5.63|Có|
|192|173|1255|4.57|Chưa|
|193|174|1477|5.1|Chưa|
|194|175|1338|4.28|Chưa|
|195|176|1415|4.51|Chưa|
|196|177|1501|4.72|Chưa|
|197|178|1845|5.44|Chưa|
|198|179|1064|3.13|Chưa|
|199|180|1484|3.98|Chưa|
|200|181|1381|3.69|Chưa|
|201|182|1079|3.07|Chưa|
|202|183|1832|5.61|Chưa|
|203|184|2622|6.21|Chưa|
|204|185|2300|6.19|Chưa|
|205|186|2226|5.47|Chưa|
|206|187|2252|6.14|Chưa|
|207|188|2305|5.66|Chưa|
|208|189|2376|6.11|Chưa|
|209|190|1866|5.39|Chưa|
|210|191|1128|4.59|Chưa|
|211|192|1466|4.67|Chưa|
|212|193|1179|4.04|Chưa|
|213|194|1199|4.12|Chưa|
|214|195|885|3.05|Chưa|
|215|196|1740|5.62|Có|
|216|197|1588|4.85|Có|

~~~text
Underfull \hbox (badness 1009) in paragraph at lines 117--117
Underfull \hbox (badness 1009) in paragraph at lines 123--123
Underfull \hbox (badness 2426) in paragraph at lines 32--33
Underfull \hbox (badness 1024) in paragraph at lines 219--220
Underfull \hbox (badness 1859) in paragraph at lines 233--234
Underfull \hbox (badness 1275) in paragraph at lines 250--252
Underfull \hbox (badness 1424) in paragraph at lines 260--261
Underfull \hbox (badness 1325) in paragraph at lines 282--283
Underfull \hbox (badness 5203) in paragraph at lines 311--312
Underfull \hbox (badness 1383) in paragraph at lines 496--497
Underfull \hbox (badness 1953) in paragraph at lines 791--792
Underfull \hbox (badness 1067) in paragraph at lines 792--793
Underfull \hbox (badness 2903) in paragraph at lines 912--913
Underfull \hbox (badness 1009) in paragraph at lines 43--44
Underfull \hbox (badness 2173) in paragraph at lines 285--286
~~~

## Tái kiểm G4 · 17/12/2026

SHA-256 bda66823080ec47c4d4eedcd98f8a73a9668e3f6a3e2f21ea38165483e6be0f8. Đã mở ảnh riêng 168 trang còn lại của bản 216 trang, cộng với 48 đã xem. Ảnh rà bố cục có lược lề và khoảng trắng. Đã kết xuất toàn bộ bản 215 trang ở hệ số 1,65 và so điểm ảnh với trang cùng vị trí hoặc trang kế trong bản cũ, bỏ qua thay đổi chỉ ở chân trang. 71 trang khớp cùng số, 64 trang khớp sau dịch một trang. Đã xem lại 80 trang có khác biệt nội dung hoặc bố cục dưới đây.

4, 6, 7, 8, 9, 11, 12, 13, 14, 15, 20, 21, 26, 27, 30, 31, 33, 41, 43, 50, 55, 56, 57, 58, 59, 60, 61, 62, 63, 66, 71, 74, 75, 76, 101, 102, 108, 109, 110, 111, 112, 113, 114, 115, 116, 118, 119, 120, 121, 122, 123, 124, 147, 148, 149, 150, 151, 153, 156, 157, 158, 159, 160, 164, 165, 168, 169, 173, 176, 191, 196, 197, 203, 204, 205, 206, 207, 208, 211, 212.

Sau sửa mục 4.4, ví dụ JSON, sao lưu và phần thử bổ sung, so lại băm ảnh toàn trang của 215 trang. Đã mở lại 10 trang khác bản trung gian gồm 6, 118–122, 147–148, 168–169. Đã kiểm số in liên tục 1–196. Danh mục có Bảng 3.2 ở PDF 13, nội dung PDF 74–76. Tiêu đề UC10 và UC13 nằm cùng bảng ở PDF 60 và 63. Nhãn R6, R11 và liên thông sự cố nằm cùng ca đầu ở PDF 204, 206, 208. Danh sách 68 hình và vị trí mới ở [hồ sơ UML](KIEM_DINH_CHI_TIET_UML_G4.md). Không dùng số trang của bản cũ cho bản này.

Phạm vi 215/215 theo đối chiếu ảnh, không phải 215 lần đọc lại từ đầu trên bản cuối. Không xác nhận mọi chữ trong sơ đồ hoặc kích thước in. Còn trang thưa, đặc biệt PDF 38, 165, 168. Không thu nhỏ thêm hình để dồn trang. 15 Underfull, cảnh báo babel về ngắt từ, 0 Overfull.
