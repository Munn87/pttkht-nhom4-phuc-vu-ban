# CLAUDE.md

Hướng dẫn cho AI (Claude Code, Cursor, ChatGPT…) khi làm việc trong repo này. **Đọc hết file này trước khi viết code.**

## Dự án

BTL môn Phân tích thiết kế hệ thống (MI3120) – Nhóm 4: **Hệ thống quản lý phục vụ bàn nhà hàng bia hơi** (web). Hạn nộp 15/12/2026.
Người dùng chỉ là nhân viên: phục vụ (điện thoại), bếp và quầy bia (máy tính bảng), thu ngân, dọn bàn, quản lý.

Tài liệu nguồn, khi không chắc thì đọc lại các file này:

- `docs/00-ke-hoach/KE_HOACH_BTL.md`: **phạm vi (B1–B19, N1–N14), sơ đồ phân rã chức năng, milestone, quyết định công nghệ**
- `docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md`: quy trình 17 bước, tình huống T1–T24, dữ liệu, trạng thái
- `docs/00-ke-hoach/KE_HOACH_BTL.md` mục 5: danh sách bảng và cột; mục 6: các điểm đã chốt
- `docs/01-khao-sat/KHAO_SAT_HE_THONG.md`: các hệ thống tham khảo

## Công nghệ (đã chốt, không tự đổi)

- Node.js LTS · **Express** · **EJS** (render ở server) · JavaScript thuần ở trình duyệt · **Bootstrap 5**
- **Socket.IO** cho cập nhật thời gian thực · **SQLite** qua `better-sqlite3`, viết **SQL thuần**
- `express-session` + `bcrypt` để đăng nhập
- **KHÔNG dùng:** React/Vue, TypeScript, ORM (Prisma, Sequelize…), bundler/build tool, Docker, thư viện biểu đồ

## Lệnh
>
> Tạo ở task M0.4/M1.5. Nếu chưa có thì báo, đừng tự đoán.

- `npm install`: cài thư viện
- `npm run db:reset`: xóa DB, chạy `database/schema.sql` rồi `database/seed.sql`
- `npm start`: chạy server ở `http://localhost:3000` (điện thoại trong cùng wifi vào `http://<IP máy>:3000`)

Tài khoản demo trong seed (mật khẩu `123456`): mỗi vai trò ít nhất 1 tài khoản (`quanly`, `phucvu`, `bep`, `quay`, `thungan`, `donban`), thêm `phucvu2`, `phucvu4`, `phucvu5`, `phucvu6`, `phucvu7`, `bep2`, `quay2`, `thungan2`, `donban2`; `phucvu3` đã nghỉ việc nên không đăng nhập được (`phucvu5` không có phân công hôm nay để thử phân quyền).

## Cấu trúc

```text
package.json            # ở thư mục gốc
src/
  app.js                # khởi tạo Express, session, Socket.IO, gắn route   (TV1)
  db.js                 # kết nối SQLite dùng chung                          (TV1)
  middleware/           # auth, requireRole                                  (TV1)
  routes/<module>.js    # mỗi module 1 file
  views/<module>/       # EJS của module; views/partials/ là layout chung    (TV1)
  public/               # css, js, ảnh (ảnh QR thanh toán)
database/
  schema.sql, seed.sql  # CHỈ TV1 sửa, qua Pull Request
  app.db                # file DB sinh ra, không commit
docs/                   # tài liệu, sơ đồ .drawio (docs/03-thiet-ke/), test case (docs/04-kiem-thu/)
tests/
```

| Module | Route gốc | Người phụ trách | Chức năng |
| --- | --- | --- | --- |
| auth, ca, quan-ly | `/login`, `/quan-ly`, `/phuc-vu/ban-giao-ca` | TV1 | B1–B4, B17, B18, B2 |
| ban, order | `/phuc-vu` | TV2 | B5–B7, B12, N3 |
| bep | `/bep`, `/quay` | TV3 | B8–B11, B13, N2 |
| thanh-toan | `/thu-ngan`, `/don-ban` | TV4 | B14–B16, B19, N4, N5, N7, N8 |
| **Giao diện chung** | (mọi trang) | **TV1** | Thiết kế giao diện toàn hệ thống, duyệt phần giao diện của mọi PR |

**Phân công giao diện (từ 09/12/2026):** TV1 là người thiết kế giao diện cho toàn bộ hệ thống, vẫn giữ module auth, ca, quan-ly và CSDL. TV2–TV4 rà soát kỹ, hoàn thiện module của mình (route, SQL, view EJS) và **làm theo** [`docs/03-thiet-ke/HUONG_DAN_GIAO_DIEN.md`](docs/03-thiet-ke/HUONG_DAN_GIAO_DIEN.md).

- **Chỉ TV1 sửa:** `src/views/partials/`, `src/public/css/style.css`, `src/public/js/` dùng chung, `src/middleware/giao-dien.js` (menu, hàm hiển thị) và file hướng dẫn giao diện.
- **Mỗi module tự viết:** `src/views/<module>/`; CSS riêng (nếu cần) để ở `src/public/css/<module>.css`, chỉ chứa bố cục riêng của module, dùng biến màu `--mau-*` của `style.css`, không định nghĩa lại màu, nút, ô nhập.
- Cần thành phần giao diện mới dùng ở nhiều trang (màu trạng thái, thẻ món, hộp thoại…) thì **đề xuất với TV1**, không tự thêm vào file chung.
- PR có sửa view hoặc CSS phải có TV1 duyệt phần giao diện.

## Quy tắc bắt buộc cho AI

1. **Chỉ làm đúng task được giao.** Không tự thêm tính năng; đặc biệt không làm các mục "Nếu còn thời gian" (🟩) trong kế hoạch.
2. **Không sửa** `database/schema.sql`, `database/seed.sql`, `src/app.js`, `src/db.js`, `src/middleware/`, `src/views/partials/`, `src/public/css/style.css`, `src/public/js/` hay file của module khác, trừ khi người dùng yêu cầu rõ. Nếu cần đổi thì **dừng lại, nêu đề xuất** để người dùng quyết.
3. **Không tự đổi tên bảng hoặc cột**, không thêm bảng. Tên phải khớp ERD.
4. **Không cài thêm thư viện npm** khi chưa hỏi.
5. **Không chạy lệnh nguy hiểm:** `git reset --hard`, `git push --force`, `git clean`, xóa file/thư mục, xóa `database/app.db` (trừ khi dùng `npm run db:reset`).
6. Gặp lỗi thì đọc kỹ thông báo lỗi và sửa đúng nguyên nhân; **không bọc try/catch để nuốt lỗi**, không tắt kiểm tra. Nếu sửa cùng một lỗi **3 lần** chưa xong thì dừng, tóm tắt những gì đã thử và hỏi người dùng.
7. Trước khi viết thao tác phức tạp (tính tiền, hủy món, bàn giao ca, gộp/chuyển bàn), **mô tả các câu SQL sẽ dùng** để người dùng duyệt.
8. **Sau mỗi task:** liệt kê file đã tạo/sửa, các bước test bằng tay, và giải thích ngắn code làm gì (người dùng phải trả lời vấn đáp về code này).

## Quy ước code

- **Giao diện:** tiếng Việt có dấu, dùng được trên điện thoại (nút to, tối đa khoảng 3 thao tác để gọi 1 món). Màu, nút, bố cục, cách hiện trạng thái: theo `docs/03-thiet-ke/HUONG_DAN_GIAO_DIEN.md`.
- **Tên:**
  - bảng, cột: tiếng Việt không dấu, PascalCase (`ChiTietOrder.DonGiaBan`);
  - biến, hàm JS: camelCase;
  - route, file: kebab-case không dấu (`/thu-ngan`, `ban-giao-ca.ejs`).
- **SQL:**
  - luôn dùng **tham số `?`** (prepared statement), không nối chuỗi;
  - thao tác ghi nhiều bảng phải nằm trong **transaction** (`db.transaction`).
- **Tiền:** số nguyên VNĐ (`INTEGER`), không dùng số thực. Hiển thị dạng `150.000đ`.
- **Thời gian:** `TEXT` dạng `YYYY-MM-DD HH:MM:SS`, giờ Việt Nam (`datetime('now','localtime')`).
- **Phân quyền:** kiểm tra ở **server** bằng `requireRole(...)` cho mọi route, không chỉ ẩn nút ở giao diện.
- **Ghi đè đồng thời:** khi đổi trạng thái thì `UPDATE ... WHERE Ma = ? AND TrangThai = <trạng thái cũ>`; nếu không có dòng nào bị đổi thì báo "Dữ liệu đã thay đổi, vui lòng tải lại".
- **Lịch sử:** mọi lần đổi trạng thái món phải ghi 1 dòng `LichSuTrangThaiMon` (cũ, mới, thời điểm, MaNV, lý do).
- Không để `console.log` rác khi commit; comment ngắn bằng tiếng Việt ở chỗ có luật nghiệp vụ.

## Giá trị trạng thái và mã (dùng đúng chuỗi này trong DB và code)

| Cột | Giá trị |
| --- | --- |
| `NhanVien.VaiTro` | `PhucVu`, `Bep`, `Quay`, `ThuNgan`, `DonBan`, `QuanLy` |
| `NhanVien.TrangThai` | `DangLam`, `NghiViec` |
| `DanhMuc.NoiCheBien` | `Bep`, `Quay` |
| `Ban.TrangThai` | `Trong`, `CoKhach`, `ChoThanhToan`, `ChoDon` |
| `LuotPhucVu.TrangThai` | `DangPhucVu`, `ChoThanhToan`, `DaThanhToan`, `DaDong`, `BoVe` |
| `ChiTietOrder.TrangThai` | `DaDat`, `DangChuanBi`, `SanSang`, `DaPhucVu`, `ChoHuy`, `DaHuy`, `KhongPhucVu`, `TraLai` |
| `HoaDon.TrangThai` | `ChuaThanhToan`, `DaThanhToan`, `DaHuy` |
| `ThanhToan.PhuongThuc` | `TienMat`, `ChuyenKhoan` |
| `YeuCauSuCo.Loai` | `ChamSoc`, `SaiMon`, `ThieuMon`, `Cham`, `ChatLuong`, `Khac` |
| `YeuCauSuCo.TrangThai` | `Moi`, `DangXuLy`, `DaXuLy` |

## Luật nghiệp vụ cốt lõi

- **Mở bàn:** chỉ mở được bàn `Trong`; phục vụ chỉ thao tác bàn thuộc khu được phân công (quản lý thì được tất cả). Một bàn chỉ thuộc tối đa 1 lượt đang mở (`LuotPhucVu_Ban.DenLuc` rỗng).
- **Giá:** `ChiTietOrder.DonGiaBan` chốt tại thời điểm gọi, không đọc lại `MonAn.DonGia` khi tính tiền.
- **Định tuyến:** món được gửi theo `DanhMuc.NoiCheBien` (bia và đồ uống → `Quay`, món ăn → `Bep`).
- **Hủy món:**
  - `DaDat` → hủy ngay (`DaHuy`);
  - `DangChuanBi` → chuyển `ChoHuy`, bếp/quầy xác nhận thì thành `DaHuy`, từ chối thì quay lại `DangChuanBi`;
  - `SanSang`, `DaPhucVu` → không hủy, chỉ xử lý qua phiếu sự cố (có thể thành `TraLai`);
  - luôn bắt buộc có lý do.
- **Hết món:** `MonAn.ConPhucVu = 0` → món ẩn khỏi menu; các món đang `DaDat` chuyển thành `KhongPhucVu`, đồng thời báo cho phục vụ.
- **Tính tiền:** tổng `SoLuong * DonGiaBan` của các món **không** thuộc `DaHuy`, `KhongPhucVu`, `TraLai`, `ChoHuy`. Sau đó trừ giảm giá: thu ngân chọn lý do cố định, mức giảm tối đa 10% tạm tính; không có mức cao hơn và không có bước quản lý duyệt (D7). Chỉ gửi được yêu cầu thanh toán khi không còn món chưa phục vụ.
- **Thanh toán:** một `HoaDon` có nhiều `ThanhToan`; hóa đơn chỉ thành `DaThanhToan` khi tổng `SoTien` ≥ `TongTien`. Không sửa hóa đơn đã thanh toán.
- **Kết thúc bàn:** chỉ đóng lượt khi hóa đơn `DaThanhToan` → bàn `ChoDon` → người dọn xác nhận → `Trong`. Nếu khách gọi thêm khi bàn đang `ChoThanhToan` thì quay về `CoKhach`/`DangPhucVu` và hủy hóa đơn tạm. Không cho gọi thêm kiểu này nếu hóa đơn đã có khoản thanh toán.

## Realtime (Socket.IO)

- **Phòng:** `bep`, `quay`, `thu-ngan`, `don-ban`, `quan-ly`, `phuc-vu:<MaNV>`.
- **Sự kiện:** `order:new`, `item:status`, `item:unavailable`, `table:status`, `bill:requested`, `issue:new`.
- Server chỉ phát sự kiện **sau khi** ghi DB thành công; trình duyệt nhận sự kiện thì tải lại phần dữ liệu liên quan. Phương án dự phòng là tự tải lại mỗi 5 giây.

## Git

- Mỗi việc một nhánh `feature/<ten-viec>` hoặc `docs/<ten-viec>`; gộp vào `main` qua Pull Request.
- `git pull origin main` mỗi sáng.
- Commit nhỏ, mỗi khi một bước đã chạy được; nội dung commit viết tiếng Việt, ngắn gọn.
- Không commit `database/app.db`, `.env`, `node_modules/`.
