# BTL Phân tích thiết kế hệ thống (MI3120) – Nhóm 4

**Đề tài:** Hệ thống phục vụ bàn của nhà hàng bia hơi (ứng dụng web)
**Hạn nộp:** 15/12/2026

## Tài liệu chính
- [Kế hoạch BTL](KE_HOACH_BTL.md): phạm vi, 17 nghiệp vụ, use case, CSDL đề xuất, lịch trình, phân công
- [Khảo sát hệ thống hiện có](KHAO_SAT_HE_THONG.md): Sapo, CukCuk, iPOS, Toast, Square, Odoo… và những gì nhóm học hỏi
- [Khảo sát nghiệp vụ](KHAO_SAT_NGHIEP_VU.md): quy trình phục vụ, tác nhân, tình huống ngoại lệ, dữ liệu, đề xuất chức năng

## Cấu trúc thư mục
| Thư mục | Nội dung |
|---|---|
| `Tai lieu/` | Slide bài giảng của môn |
| `Tai lieu tham khao cho bao cao/` | Đề bài 17 nghiệp vụ (BT01), tài liệu ERM |
| `diagrams/` | *(sẽ tạo)* file `.drawio`: hoạt động, use case, ERD, tuần tự, lớp |
| `report/` | *(sẽ tạo)* báo cáo, slide thuyết trình |
| `src/` | *(sẽ tạo)* mã nguồn web |

## Quy ước làm việc
- Tạo nhánh riêng cho mỗi việc: `feature/<ten-viec>` hoặc `docs/<ten-viec>`, rồi mở Pull Request vào `main`, nhờ một bạn khác review.
- Kéo code mới về trước khi làm: `git pull origin main`.
- Đặt tên sơ đồ: `NVxx_TenNghiepVu.drawio`, `UCxx_...`, `SD_...`.
- Không commit file `.env`, mật khẩu, `node_modules/`.
- File Word/PDF không xem được thay đổi trên git, nên ghi rõ đã sửa gì trong nội dung commit.
