# KẾ HOẠCH CHI TIẾT VIẾT BÁO CÁO LATEX (NHÓM 4 – MI3120)

> **Mục tiêu:** Chuyển toàn bộ nội dung từ `docs/`, `database/`, `src/`, `tests/` thành báo cáo LaTeX hoàn chỉnh, trình bày đồng bộ theo mẫu HUST (bìa xanh dương hình khối, tiêu đề chương hình thoi, `tcolorbox` bo góc cho định nghĩa/ví dụ/luật nghiệp vụ, `fancyhdr` dải ruy-băng chân trang, `booktabs` cho bảng, hình vẽ vector/PNG sắc nét).
>
> **Quy ước cho AI khi đọc file này:** Mỗi lần chạy, tìm bước đầu tiên có trạng thái `[ ]` (hoặc `IN_PROGRESS`), đọc đúng **Tài liệu nguồn** liệt kê ở bước đó, viết đúng file `.tex` đầu ra, kiểm tra biên dịch không lỗi, rồi đổi `[ ]` thành `[x]` trước khi kết thúc lượt.

---

## 1. Bảng kế hoạch từng giai đoạn

| Giai đoạn | Trạng thái | Nội dung thực hiện | File `.tex` đầu ra | Tài liệu nguồn AI phải đọc | Slash command / Model / Effort |
|---|---|---|---|---|---|
| **GĐ 0: Dựng khung LaTeX & chuẩn bị ảnh** | `[x]` *(Đã dựng `preamble.tex`, `main.tex` và kết nối đủ 47/47 sơ đồ PNG trong `docs/05-bao-cao/hinh-anh/so-do/` + `report/figures/`)* | - Tạo cấu trúc thư mục `report/` (`main.tex`, `preamble.tex`, `chapters/`, `figures/`).<br>- Cấu hình font tiếng Việt (`xelatex`), màu chủ đạo `#0B5FA5`, macro tiêu đề chương hình thoi, `tcolorbox` (`hoplythuyet`, `hopvidu`, `hopcanhbao`, `hopluat`, `hopcode`), `fancyhdr` chân trang.<br>- Liên kết 47 sơ đồ `.png` đã xuất trong `docs/05-bao-cao/hinh-anh/so-do/` và khung chờ ảnh giao diện qua `\hinhminhhoa`. | `report/preamble.tex`<br>`report/main.tex` | - `docs/05-bao-cao/MUC_LUC_BAO_CAO.md`<br>- `docs/05-bao-cao/KHUNG_BAO_CAO.md`<br>- `docs/05-bao-cao/hinh-anh/so-do/` | `/plan`<br>**Model:** Mạnh (Pro/Hydrogen)<br>**Effort:** High |
| **GĐ 1: Trang bìa, Phần mở đầu & Chương 1** | `[x]` *(Đã hoàn thiện bìa HUST điền đầy đủ GVHD TS. Lê Hải Hà + 4 thành viên Nhóm 4, Lời cảm ơn, Danh mục viết tắt và Chương 1 đầy đủ 9 bảng)* | - Thiết kế trang bìa HUST + Trường/Khoa + tên đề tài + GVHD + danh sách thành viên.<br>- Viết Lời cảm ơn, Bảng ký hiệu & chữ viết tắt (`R1–R11`, `B1–B19`, `N1–N14`, `V1–V13`, `T1–T24`, `UC`, `ERD`…).<br>- Viết **Chương 1 (1.1–1.4)**: Bối cảnh quán bia hơi, hiện trạng & tồn tại, hệ thống tham khảo, mục tiêu/phạm vi, quy trình OOAD + UML theo RUP. | `report/chapters/00_bia_mo_dau.tex`<br>`report/chapters/01_khao_sat.tex` | - `docs/05-bao-cao/CHUONG_1_TONG_QUAN_KHAO_SAT.md`<br>- `docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md`<br>- `docs/01-khao-sat/KHAO_SAT_HE_THONG.md`<br>- `docs/00-ke-hoach/KE_HOACH_BTL.md` | **Model:** Trung bình/Nhanh (Flash)<br>**Effort:** Medium |
| **GĐ 2: Chương 2 & Phụ lục A, B** | `[x]` *(Đã hoàn thiện Chương 2 gồm 12 sơ đồ + 13 bảng + hộp `hopluat` R1–R11, cùng Phụ lục A 12 sơ đồ Activity & Phụ lục B bảng 16 UC phụ; đã nhúng đủ 24/24 ảnh PNG và biên dịch `xelatex` 0 lỗi, 0 tràn lề)* | - Viết **Chương 2 (2.1–2.4)**: BFD, Biểu đồ hoạt động cốt lõi (`NV00` + 5 NV chính), Yêu cầu chức năng/phi chức năng, Quy tắc nghiệp vụ `R1–R11` (dùng `tcolorbox`), 5 biểu đồ Use Case, đặc tả chi tiết **8 UC chính** (bảng chuẩn).<br>- Viết **Phụ lục A & B**: 12 biểu đồ hoạt động còn lại + Bảng đặc tả ngắn **16 UC phụ**. | `report/chapters/02_dac_ta_yeu_cau.tex`<br>`report/chapters/pl_a_hoat_dong_uc.tex` | - `docs/05-bao-cao/CHUONG_2_NGHIEP_VU_YEU_CAU.md`<br>- `docs/05-bao-cao/PHU_LUC.md`<br>- `docs/02-dac-ta/DAC_TA_USE_CASE.md` | `/compact` trước khi chạy<br>**Model:** Trung bình/Mạnh<br>**Effort:** Medium |
| **GĐ 3: Chương 3 – Phân tích hệ thống** | `[x]` *(Đã hoàn thiện Chương 3 gồm 4 mục lớn 3.1–3.4, nhúng đủ 21/21 sơ đồ PNG từ `hinh-anh/so-do/` cùng 6 bảng phân tích/ánh xạ và hộp `hoplythuyet`; biên dịch `xelatex` 0 lỗi, 0 tràn lề)* | - Viết **Chương 3 (3.1–3.4)** mức Logic:<br>  - `3.1`: 5 State Machine (`Ban`, `LuotPhucVu`, `ChiTietOrder`, `HoaDon`, `YeuCauSuCo`)<br>  - `3.2`: Mô hình ER khái niệm Peter Chen (`ERD_KhaiNiem.png`)<br>  - `3.3`: Phân tích kiến trúc 4 tầng & 5 cơ chế phân tích<br>  - `3.4`: Phân tích Use Case (lớp thực thể & BCE, 9 Sequence Diagram, 4 biểu đồ lớp BCE). | `report/chapters/03_phan_tich.tex` | - `docs/05-bao-cao/CHUONG_3_PHAN_TICH.md`<br>- `docs/02-dac-ta/CD_Lop.drawio`<br>- `docs/02-dac-ta/SD_TuanTu.drawio`<br>- `docs/02-dac-ta/ST_TrangThai.drawio`<br>- `docs/03-thiet-ke/ERD_KhaiNiem.drawio` | `/boost`<br>**Model:** Mạnh (Pro/Hydrogen)<br>**Effort:** High |
| **GĐ 4: Chương 4 & Phụ lục C (Từ điển CSDL)** | `[x]` *(Đã hoàn thiện Chương 4 gồm 5 mục 4.1–4.5, nhúng đủ 2 sơ đồ `KIEN_TRUC__TrienKhai.png` & `ERD.png`, 20/20 ảnh chụp giao diện thực tế `UI_03`–`UI_22`, 11 bảng, hộp `hopcode`/`hoplythuyet` và Phụ lục C từ điển 17 bảng khớp 100% `schema.sql`, biên dịch `xelatex` 0 lỗi, 0 tràn lề)* | - Viết **Chương 4 (4.1–4.5)**: Thiết kế tổng thể & triển khai vật lý (Local LAN & Render Cloud), CSDL quan hệ 17 bảng (`ERD.png`), chuẩn hóa 3NF & phi chuẩn hóa (`R9`), giao thức HTTP + Socket.IO, giao diện (kèm 20 khung/ảnh chụp màn hình), cơ chế kiểm soát.<br>- Viết **Phụ lục C**: Từ điển dữ liệu đầy đủ **17 bảng**. | `report/chapters/04_thiet_ke.tex`<br>`report/chapters/pl_b_tu_dien_dl.tex` | - `docs/05-bao-cao/CHUONG_4_THIET_KE.md`<br>- `docs/05-bao-cao/PHU_LUC.md`<br>- `docs/03-thiet-ke/MO_HINH_QUAN_HE.md`<br>- `docs/03-thiet-ke/HUONG_DAN_GIAO_DIEN.md`<br>- `database/schema.sql`<br>- `src/app.js`, `src/routes/*.js` | `/boost` (nếu cần chụp ảnh UI thì dùng `/browser`)<br>**Model:** Mạnh (Pro/Hydrogen)<br>**Effort:** High |
| **GĐ 5: Chương 5, Chương 6 & TLTK** | `[x]` *(Đã hoàn thiện Chương 5 gồm 4 mục lớn 5.1–5.4 + 8 bảng + 6 hộp `hopcode` + nhúng ảnh kết quả test thực tế `TEST_01_KetQua62TC.png` đạt 62/62, Chương 6 gồm 6.1–6.5 điền đầy đủ Bảng 6.2 + 10 Tài liệu tham khảo và Phụ lục D danh mục đủ 62/62 test case)* | - Viết **Chương 5 (5.1–5.5)**: Công nghệ (`package.json`), cấu trúc `src/`, hướng dẫn cài đặt & chạy, trích đoạn cài đặt nghiệp vụ cốt lõi (`hopcode`/transaction, 409, Socket.IO), tổng hợp kết quả kiểm thử (62/62 test case đạt).<br>- Viết **Chương 6 (6.1–6.5)** + Tài liệu tham khảo.<br>- *(Tùy chọn)* Phụ lục danh sách test case chi tiết nếu cần tách riêng. | `report/chapters/05_cai_dat_kiem_thu.tex`<br>`report/chapters/06_ket_luan.tex`<br>`report/chapters/pl_c_kiem_thu.tex` | - `docs/05-bao-cao/CHUONG_5_CAI_DAT_KIEM_THU.md`<br>- `docs/05-bao-cao/CHUONG_6_KET_LUAN.md`<br>- `docs/05-bao-cao/MUC_LUC_BAO_CAO.md`<br>- `docs/04-kiem-thu/*.md`<br>- `tests/`, `package.json` | `/compact` trước khi chạy<br>**Model:** Trung bình/Mạnh<br>**Effort:** Medium |
| **GĐ 6: Rà soát chéo & Biên dịch PDF cuối** | `[x]` *(Hoàn thiện 100%: đối chiếu đồng bộ toàn bộ số liệu, nhúng đủ 68/68 hình = 47/47 sơ đồ PNG + 20/20 ảnh chụp giao diện thực tế + 1/1 ảnh kết quả test 62/62, điền đầy đủ GVHD & 4 thành viên, biên dịch `xelatex` ra `report/main.pdf` sẵn sàng in/nộp — 0 lỗi, 0 `Undefined`, 0 `Overfull`)* | - Kiểm tra biên dịch `main.tex` (2–3 pass để cập nhật Mục lục, Danh sách hình, Danh sách bảng, `\ref`).<br>- Sửa lỗi `Undefined reference`, `Overfull \hbox`, tràn bảng, mất dấu tiếng Việt.<br>- Đối chiếu số liệu (17 bảng, 24 UC, 18 AD, 11 luật, 47 sơ đồ, 62 test case) khớp 100% giữa các chương. | `report/main.pdf` | - Toàn bộ `report/`<br>- `docs/05-bao-cao/MUC_LUC_BAO_CAO.md` | `/boost`<br>**Model:** Mạnh<br>**Effort:** High |

---

## 2. Gợi ý dùng Slash Command, Model và Effort

| Tình huống | Nên dùng gì | Lý do |
|---|---|---|
| **Khởi tạo khung LaTeX (`GĐ 0`)** | `/plan` + Model mạnh + Effort High | Thiết kế `preamble.tex` chuẩn ngay từ đầu giúp các chương sau không phải sửa lại định dạng. |
| **Viết chương kỹ thuật nặng (`GĐ 3, 4, 6`)** | `/boost` + Model mạnh + Effort High | Cần đối chiếu chéo giữa `schema.sql`, `src/`, `.drawio` và text báo cáo để không sai tên bảng/cột/route. |
| **Chụp ảnh giao diện thực tế (`GĐ 4`)** | `/browser` | Chạy `npm start` rồi dùng trình duyệt tự động chụp từng màn hình vai trò (`PhucVu`, `Bep`, `Quay`, `ThuNgan`, `DonBan`, `QuanLy`). |
| **Chuyển giai đoạn giữa các chương** | `/compact` | Giải phóng ngữ cảnh cũ sau khi xong mỗi chương dài, giúp AI giữ độ tập trung cao ở chương tiếp theo. |
| **Viết song song nhiều chương** | `/teamwork` | Chỉ dùng nếu muốn chia 2–3 agent viết song song Chương 1–2, Chương 3–4, Chương 5–6 sau khi đã chốt `GĐ 0`. |

---

## 3. Master Prompt (Dán vào mỗi lần chạy AI)

Mỗi lần bắt đầu phiên mới hoặc sau khi `/compact`, bạn chỉ cần copy nguyên khối dưới đây gửi cho AI:

```text
Bạn đang thực hiện viết báo cáo hoàn thiện môn Phân tích thiết kế hệ thống (MI3120 – Nhóm 4) bằng LaTeX.

Hãy làm đúng quy trình sau:
1. Đọc file `docs/05-bao-cao/KHUNG_BAO_CAO.md` và `docs/05-bao-cao/KE_HOACH_VIET_BAO_CAO.md`.
2. Tìm giai đoạn đầu tiên trong bảng kế hoạch đang ở trạng thái `[ ]` (hoặc `[~]`).
3. Chỉ làm ĐÚNG giai đoạn đó: đọc đầy đủ các file nguồn được liệt kê ở cột "Tài liệu nguồn AI phải đọc".
4. Quy tắc trình bày LaTeX:
   - Tuân thủ nghiêm ngặt các macro, môi trường `tcolorbox`, `booktabs`, `fancyhdr` đã định nghĩa trong `report/preamble.tex` (nếu là GĐ 0 thì tạo mới bộ khung `report/preamble.tex` và `report/main.tex` theo phong cách báo cáo HUST: bìa hình khối xanh dương `#0B5FA5`, tiêu đề chương có hình thoi xanh chứa số chương, hộp `tcolorbox` bo góc cho định nghĩa/luật nghiệp vụ/ví dụ, chân trang dải ruy-băng xanh).
   - Mọi số liệu, tên bảng, tên cột, route, trạng thái, kết quả test phải đối chiếu trực tiếp từ `database/schema.sql`, `src/`, `docs/`, `tests/` — tuyệt đối không bịa đặt hay suy đoán.
   - Đặt `\label{}` và dùng `\ref{}` cho mọi hình, bảng, mục; giữ bảng gọn không tràn lề (`tabularx` / `longtable` / `\small`).
5. Nếu có trình biên dịch LaTeX (`xelatex`/`pdflatex`), chạy biên dịch kiểm tra không có lỗi cú pháp nghiêm trọng.
6. Cập nhật trạng thái giai đoạn vừa hoàn thành trong `docs/05-bao-cao/KE_HOACH_VIET_BAO_CAO.md` từ `[ ]` thành `[x]` (và ghi chú ngắn nếu thiếu ảnh chụp hoặc sơ đồ chưa xuất).
7. Kết thúc lượt: tóm tắt ngắn gọn file đã tạo/sửa, các chỗ cần nhóm tự bổ sung (nếu có) và gợi ý bước tiếp theo.
```
