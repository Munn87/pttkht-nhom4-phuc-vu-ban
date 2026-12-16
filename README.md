# BTL Phân tích thiết kế hệ thống (MI3120) – Nhóm 4

**Đề tài:** Hệ thống quản lý phục vụ bàn của nhà hàng bia hơi (ứng dụng web)
**Hạn nộp:** 18/12/2026

## Tài liệu chính

- [Kế hoạch BTL](docs/00-ke-hoach/KE_HOACH_BTL.md): phân tích bài toán, phạm vi, sơ đồ phân rã chức năng, use case, CSDL, các việc cần làm, lịch trình
- [Khảo sát hệ thống hiện có](docs/01-khao-sat/KHAO_SAT_HE_THONG.md): Sapo, CukCuk, iPOS, Toast, Square, Odoo… và những gì nhóm học hỏi
- [Khảo sát nghiệp vụ](docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md): quy trình phục vụ, tác nhân, tình huống ngoại lệ, dữ liệu, đề xuất chức năng
- [Đặc tả use case](docs/02-dac-ta/DAC_TA_USE_CASE.md): luồng chính, luồng thay thế, ngoại lệ của từng use case
- [Mô hình quan hệ](docs/03-thiet-ke/MO_HINH_QUAN_HE.md) và [hướng dẫn giao diện](docs/03-thiet-ke/HUONG_DAN_GIAO_DIEN.md)
- [Test case luật nghiệp vụ](docs/04-kiem-thu/TEST_LUAT_NGHIEP_VU.md) và [test case đổi/hủy món](docs/04-kiem-thu/TEST_DOI_HUY_MON.md)

## Cách chạy

Cần **Node.js 26 LTS** (cả nhóm cùng phiên bản; đã thử với v26.14.0).

```text
npm install        # cài thư viện
npm run db:reset   # tạo lại database/app.db kèm dữ liệu mẫu (tắt server trước khi chạy)
npm start          # mở http://localhost:3000
```

Điện thoại cùng wifi vào `http://<IP máy>:3000` (địa chỉ được in ra khi `npm start`). Nếu PowerShell không cho chạy `npm`, dùng `npm.cmd`.

Cổng 3000 đang bận thì chạy cổng khác: PowerShell `$env:PORT=3001; npm start`, Git Bash `PORT=3001 npm start`.

### Triển khai Online (Render.com Free — chạy song song với bản local)

Repo đã có sẵn [`render.yaml`](render.yaml) và [`.node-version`](.node-version) (Node 26, múi giờ `Asia/Ho_Chi_Minh`, tự khởi tạo CSDL mẫu khi chưa có file `app.db`, hỗ trợ HTTPS + Socket.IO):

1. Đẩy nhánh đã hoàn thiện lên GitHub (`main`).
2. Đăng nhập [render.com](https://render.com) bằng tài khoản GitHub → **New +** → **Blueprint** → chọn repo `pttkht-nhom4-phuc-vu-ban` → **Apply**.
3. Sau 2–3 phút khi trạng thái chuyển **Live**, mở link `https://<ten-service>.onrender.com/login` bằng tài khoản demo bên dưới (mật khẩu `123456`). Kiểm tra máy chủ tại `/health`.

Kiểm thử tự động: `node tests/chay-test-luat.js` chạy **62 test case** (luật nghiệp vụ R1–R11, đổi/hủy món, chuyển bàn, khách bỏ về, thông báo phục vụ, 40 ảnh món & QR, liên thông xử lý sự cố) bằng Microsoft Edge ẩn, khoảng 3 phút, không đụng `database/app.db` (xem [tests/README.md](tests/README.md)).

File `.npmrc` giúp `npm install` không cần Visual Studio, **không xóa**.

Tài khoản demo (mật khẩu `123456`): `quanly`, `phucvu`, `phucvu2`, `phucvu4`, `phucvu5`, `phucvu6`, `phucvu7`, `bep`, `bep2`, `quay`, `quay2`, `thungan`, `thungan2`, `donban`, `donban2` (`phucvu3` đã nghỉ việc nên không đăng nhập được; `phucvu5` hôm nay không có ca để thử phân quyền). Đăng nhập tại `http://localhost:3000/login`; xong sẽ tự chuyển tới màn hình theo vai trò.

## Cấu trúc thư mục

```text
.
├── README.md
├── CLAUDE.md
├── .gitignore
├── docs/
│   ├── 00-ke-hoach/
│   ├── 01-khao-sat/
│   ├── 02-dac-ta/
│   ├── 03-thiet-ke/
│   ├── 04-kiem-thu/
│   ├── 05-bao-cao/
│   │   └── tai-lieu-tham-khao/
│   └── tai-lieu-mon-hoc/
├── src/
├── database/
└── tests/
```

| Thư mục | Mục đích |
| --- | --- |
| `docs/00-ke-hoach/` | Kế hoạch BTL: phạm vi, lịch trình, phân công |
| `docs/01-khao-sat/` | Khảo sát hệ thống hiện có và khảo sát nghiệp vụ |
| `docs/02-dac-ta/` | Sơ đồ phân rã chức năng (BFD), đặc tả use case; sơ đồ `.drawio`: nghiệp vụ (`NVxx_`), use case (`UC_`), tuần tự (`SD_`), lớp (`CD_`), trạng thái (`ST_`) |
| `docs/03-thiet-ke/` | ERD, mô hình quan hệ, sơ đồ kiến trúc và triển khai, hướng dẫn giao diện |
| `docs/04-kiem-thu/` | Bảng test case và kết quả: luật nghiệp vụ R1–R11, đổi/hủy món |
| `docs/05-bao-cao/` | Báo cáo cuối kỳ, slide thuyết trình; `tai-lieu-tham-khao/` chứa đề bài 17 nghiệp vụ (BT01) và tài liệu ERM |
| `docs/tai-lieu-mon-hoc/` | Slide bài giảng của môn (Lesson 1–9, Use Case, Activity Diagram) |
| `src/` | Mã nguồn ứng dụng web |
| `database/` | `schema.sql` (tạo bảng), `seed.sql` (dữ liệu mẫu), `reset.js` (tạo lại `app.db`, chạy bằng `npm run db:reset`) |
| `tests/` | Script chạy tự động các test case luật nghiệp vụ |

## Quy ước làm việc

- Tạo nhánh riêng cho mỗi việc: `feature/<ten-viec>` hoặc `docs/<ten-viec>`, rồi mở Pull Request vào `main`, nhờ một bạn khác review.
- Kéo code mới về trước khi làm: `git pull origin main`.
- Đặt tên sơ đồ: `NVxx_TenNghiepVu.drawio`, `UCxx_...`, `SD_...`.
- Không commit file `.env`, mật khẩu, `node_modules/`.
- File Word/PDF không xem được thay đổi trên git, nên ghi rõ đã sửa gì trong nội dung commit.
