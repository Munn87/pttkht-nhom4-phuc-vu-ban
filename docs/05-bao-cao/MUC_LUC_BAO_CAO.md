# MỤC LỤC BÁO CÁO BÀI TẬP LỚN (BỐ CỤC 6 CHƯƠNG + PHỤ LỤC)

**Học phần:** Phân tích thiết kế hệ thống (MI3120) – Khoa Toán–Tin, ĐH Bách Khoa Hà Nội
**Đề tài:** Hệ thống quản lý phục vụ bàn nhà hàng bia hơi (Nhóm 4)
**Phương pháp luận:** Phân tích và thiết kế hướng đối tượng (**OOAD + UML + RUP**) kết hợp mô hình dữ liệu ER / Quan hệ

---

## 1. Cấu trúc các tệp báo cáo trong `docs/05-bao-cao/`

| Thứ tự | Phần / Chương | Tệp bản nháp | Số sơ đồ (`.png`) | Số ảnh chụp cần chèn |
| --- | --- | --- | --- | --- |
| 1 | **Chương 1.** Tổng quan và Khảo sát hiện trạng | [`CHUONG_1_TONG_QUAN_KHAO_SAT.md`](CHUONG_1_TONG_QUAN_KHAO_SAT.md) | 0 | 0 |
| 2 | **Chương 2.** Mô hình hóa nghiệp vụ và Đặc tả yêu cầu | [`CHUONG_2_NGHIEP_VU_YEU_CAU.md`](CHUONG_2_NGHIEP_VU_YEU_CAU.md) | 12 *(BFD + NV00 + 5 NV chính + 5 UC)* | 0 |
| 3 | **Chương 3.** Phân tích hệ thống *(mức Logic)* | [`CHUONG_3_PHAN_TICH.md`](CHUONG_3_PHAN_TICH.md) | 21 *(5 State + ER Peter Chen + Kiến trúc 4 tầng + 9 Sequence + 5 Class)* | 0 |
| 4 | **Chương 4.** Thiết kế hệ thống *(mức Vật lý)* | [`CHUONG_4_THIET_KE.md`](CHUONG_4_THIET_KE.md) | 2 *(Triển khai + ERD Crow's Foot)* | 20 *(Hình 4.3–4.22)* |
| 5 | **Chương 5.** Cài đặt, Triển khai và Kiểm thử | [`CHUONG_5_CAI_DAT_KIEM_THU.md`](CHUONG_5_CAI_DAT_KIEM_THU.md) | 0 | 1 *(Hình 5.1 – terminal 62/62)* |
| 6 | **Chương 6.** Kết luận và Hướng phát triển | [`CHUONG_6_KET_LUAN.md`](CHUONG_6_KET_LUAN.md) | 0 | 0 |
| 7 | **Phụ lục A, B, C** *(12 Activity phụ, 16 UC ngắn, Từ điển 17 bảng)* | [`PHU_LUC.md`](PHU_LUC.md) | 12 *(NV01–03, 06, 08–12, 15–17)* | 0 |
| | **Tổng cộng** | **7 tệp báo cáo** | **47 vị trí hình (đủ 47/47 sơ đồ `.png` trong `hinh-anh/so-do/`)** | **21 ảnh chụp màn hình** |

*(Các bản nháp cũ theo khung 10 chương trước đây được lưu dự phòng nguyên vẹn trong thư mục `ban-cu-10-chuong/`.)*

---

## 2. Mục lục chi tiết toàn văn

- **PHẦN MỞ ĐẦU:** Trang bìa · Mục lục · Danh mục hình vẽ · Danh mục bảng biểu · Danh mục từ viết tắt
- **CHƯƠNG 1. TỔNG QUAN VÀ KHẢO SÁT HIỆN TRẠNG**
  - 1.1. Bối cảnh và khảo sát hiện trạng *(1.1.1 Đặc thù quán bia hơi; 1.1.2 Hiện trạng thủ công & 13 tồn tại V1–V13)*
  - 1.2. Khảo sát các hệ thống tham khảo *(Việt Nam, Quốc tế, Mã nguồn mở & định vị sản phẩm)*
  - 1.3. Mục tiêu, tác nhân và phạm vi hệ thống *(1.3.1 Mục tiêu; 1.3.2 6 vai trò; 1.3.3 Phạm vi B1–B19, N1–N14)*
  - 1.4. Quy trình phát triển phần mềm áp dụng *(OOAD + UML + RUP)*
- **CHƯƠNG 2. MÔ HÌNH HÓA NGHIỆP VỤ VÀ ĐẶC TẢ YÊU CẦU**
  - 2.1. Biểu đồ phân cấp chức năng (BFD – 9 nhánh, 36 chức năng lá)
  - 2.2. Biểu đồ hoạt động quy trình nghiệp vụ *(2.2.1 NV00 tổng thể; 2.2.2 5 nghiệp vụ trọng tâm NV04, NV05, NV07, NV13, NV14; 2.2.3 Tóm tắt 12 nghiệp vụ còn lại)*
  - 2.3. Đặc tả yêu cầu hệ thống *(2.3.1 Yêu cầu chức năng; 2.3.2 Yêu cầu phi chức năng; 2.3.3 11 luật nghiệp vụ R1–R11)*
  - 2.4. Mô hình Use Case *(2.4.1 Biểu đồ tổng quát & 4 biểu đồ theo vai trò; 2.4.2 Bảng ánh xạ 24 UC; 2.4.3 Đặc tả chi tiết 8 UC cốt lõi)*
- **CHƯƠNG 3. PHÂN TÍCH HỆ THỐNG** *(Mức Logic)*
  - 3.1. Phân tích trạng thái đối tượng *(5 Biểu đồ máy trạng thái)*
  - 3.2. Phân tích dữ liệu – Mô hình thực thể liên kết mức khái niệm *(ER Peter Chen: mở rộng → kinh điển → hạn chế)*
  - 3.3. Phân tích kiến trúc hệ thống *(3.3.1 Kiến trúc phân tầng 4 tầng; 3.3.2 5 cơ chế phân tích)*
  - 3.4. Phân tích Use Case (*Use-Case Realization*: *3.4.1 Lớp thực thể miền & phân loại BCE; 3.4.2 9 Biểu đồ tuần tự; 3.4.3 Hợp nhất 4 Biểu đồ lớp phân tích BCE*)
- **CHƯƠNG 4. THIẾT KẾ HỆ THỐNG** *(Mức Vật lý)*
  - 4.1. Thiết kế tổng thể và triển khai vật lý *(Local LAN & Render Cloud)*
  - 4.2. Thiết kế cơ sở dữ liệu *(4.2.1 Chuyển đổi ER → 17 quan hệ & ERD Crow's Foot; 4.2.2 Chuẩn hóa 3NF & 7 cột phi chuẩn có chủ đích; 4.2.3 CSDL vật lý SQLite & 3 chỉ mục)*
  - 4.3. Thiết kế giao thức *(HTTP GET/POST & Socket.IO 6 phòng, 6 sự kiện)*
  - 4.4. Thiết kế giao diện *(Nguyên tắc, hệ màu, menu 6 vai trò, các màn hình chính, hóa đơn 80mm & báo cáo)*
  - 4.5. Thiết kế các cơ chế kiểm soát *(Chính xác, an toàn, bí mật, toàn vẹn)*
  - 4.6. Danh sách 20 hình giao diện cần chụp
- **CHƯƠNG 5. CÀI ĐẶT, TRIỂN KHAI VÀ KIỂM THỬ**
  - 5.1. Môi trường và công nghệ
  - 5.2. Cấu trúc mã nguồn
  - 5.3. Cài đặt và chạy
  - 5.4. Một số điểm cài đặt chính
  - 5.5. Kiểm thử *(Phương pháp, tổng hợp 62 test case, kết quả 62/62 đạt, các lỗi đã sửa, hạn chế kiểm thử)*
  - 5.6. Danh sách hình cần chụp
- **CHƯƠNG 6. KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN**
  - 6.1. Kết quả đạt được
  - 6.2. Hạn chế
  - 6.3. Hướng phát triển
  - 6.4. Bài học kinh nghiệm
  - 6.5. Phân công và mức độ đóng góp
- **TÀI LIỆU THAM KHẢO**
- **PHỤ LỤC**
  - Phụ lục A. 12 Biểu đồ hoạt động nghiệp vụ bổ sung *(Hình A.1–A.12)*
  - Phụ lục B. Đặc tả ngắn 16 Use Case còn lại *(Bảng B.1)*
  - Phụ lục C. Từ điển dữ liệu chi tiết 17 bảng

---

## 3. Tài liệu tham khảo gợi ý cho cuối báo cáo

1. Nguyễn Văn Ba (2009), *Phân tích và thiết kế hệ thống thông tin – Các phương pháp có cấu trúc*, NXB Đại học Quốc gia Hà Nội.
2. Peter Pin-Shan Chen (1976), *The Entity-Relationship Model – Toward a Unified View of Data*, ACM Transactions on Database Systems, Vol. 1, No. 1, pp. 9–36.
3. James Rumbaugh, Ivar Jacobson, Grady Booch (2004), *The Unified Modeling Language Reference Manual (2nd Edition)*, Addison-Wesley.
4. Raul Sidnei Wazlawick (2014), *Object-Oriented Analysis and Design for Information Systems: Modeling with UML, OCL and IFML*, Elsevier.
5. Bộ bài giảng học phần *Phân tích thiết kế hệ thống (MI3120)*, Khoa Toán–Tin, Đại học Bách Khoa Hà Nội (`Lesson 1A–9`, `A1–A2`).
6. Tài liệu sản phẩm và đánh giá các hệ thống tham khảo: Sapo FnB, MISA CukCuk, iPOS FABi, Toast POS, Square for Restaurants, TouchBistro, Odoo POS – Restaurant (chi tiết đường dẫn tại [`docs/01-khao-sat/KHAO_SAT_HE_THONG.md`](../01-khao-sat/KHAO_SAT_HE_THONG.md)).
