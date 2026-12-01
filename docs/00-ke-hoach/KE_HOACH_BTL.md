# KẾ HOẠCH THỰC HIỆN BTL (bản 2) – HỆ THỐNG PHỤC VỤ BÀN NHÀ HÀNG BIA HƠI

**Môn:** Phân tích thiết kế hệ thống (MI3120) · **Nhóm 4** (4 thành viên: TV1–TV4)
**Thời gian:** 02/12/2026 → **15/12/2026** (14 ngày) · Mỗi người khoảng **3 giờ/ngày** → tổng khoảng **168 giờ công**
**Hình thức:** Web · Code chủ yếu bằng AI (Claude Code / Cursor / ChatGPT) · Kinh nghiệm: trung bình
**Nộp:** Báo cáo Word + mã nguồn + slide + demo trực tiếp (UML hướng đối tượng, bám Lesson 7–9)

Tài liệu đầu vào: [Khảo sát hệ thống](../01-khao-sat/KHAO_SAT_HE_THONG.md) · [Khảo sát nghiệp vụ](../01-khao-sat/KHAO_SAT_NGHIEP_VU.md) · [Kế hoạch bản 1](KE_HOACH_BTL_cu.md) · [Đề 17 nghiệp vụ](../05-bao-cao/tai-lieu-tham-khao/bt01-mo-hinh-hoa-nghiep-vu.docx)

> **Ký hiệu:** ⚠ = dễ lỗi hoặc dễ vượt khả năng, đã kèm cách làm đơn giản hơn · 🟥 Bắt buộc · 🟨 Nên có · 🟩 Nếu còn thời gian

### Khác gì so với bản 1
| Bản 1 | Bản 2 | Lý do |
|---|---|---|
| React + Express + SQL Server (2 project, phải cài máy chủ CSDL) | **1 project Node.js: Express + EJS + Socket.IO + SQLite** | Code bằng AI ít lỗi hơn, chạy bằng 1 lệnh, không phải cài SQL Server |
| Bảng `BienTheMon` cho bia | **Bỏ bảng này**; cốc/ca/tháp là các món riêng trong danh mục "Bia hơi" | Bớt 1 bảng và 1 màn hình chọn biến thể, kết quả demo vẫn như nhau |
| Gộp bàn bất kỳ lúc nào | **Gộp bàn ngay lúc mở bàn** (chọn nhiều bàn); gộp 2 bàn đang có order thì để 🟩 | Gộp 2 lượt đang có order rất dễ lỗi dữ liệu |
| Quản lý làm CRUD đủ menu, bàn, khu vực, nhân viên | Chỉ làm **quản lý món** trên giao diện; bàn, khu vực, nhân viên nạp sẵn bằng dữ liệu mẫu | CRUD tốn công mà ít giá trị khi demo |
| Lịch chung chung | Milestone có task 1–3 giờ, lịch theo ngày, **2 ngày dự phòng** | Theo dõi được, có chỗ chứa việc bị trễ |

---

## 1. Tóm tắt phạm vi

### 🟥 Bắt buộc (phủ đủ 17 nghiệp vụ, xong trước tối 11/12)
| # | Chức năng | NV | Giữ vì / cách làm gọn |
|---|---|---|---|
| B1 | Đăng nhập, phân quyền 6 vai trò, tự chuyển tới màn hình theo vai trò | NV01 | Nền cho mọi chức năng |
| B2 | Quản lý món: thêm/sửa giá, bật/tắt *còn phục vụ* | NV03 | Gọn: **chỉ quản lý món**; bàn, khu vực, nhân viên lấy từ dữ liệu mẫu |
| B3 | Phân công ca theo khu (form đơn giản); phục vụ thấy khu được giao | NV01 | Gọn: 1 form, không có lịch tuần |
| B4 | Sơ đồ bàn theo khu, màu theo trạng thái, thời gian khách đã ngồi | NV01, NV12 | Màn hình trung tâm của demo |
| B5 | Mở bàn: chọn bàn trống đủ ghế, **chọn được nhiều bàn (gộp khi mở)** | NV02 | Có bảng `LuotPhucVu_Ban` nên làm gộp ở bước mở bàn gần như không tốn thêm công |
| B6 | Menu gọi món: lọc danh mục, tìm, ẩn món hết, ghi chú, màn hình xác nhận | NV03, NV04 | Luồng chính |
| B7 | Gọi thêm nhiều lần, nút **"+1 cốc"** | NV09 | Đặc thù bia hơi |
| B8 | Tự tách order: bia → quầy, món ăn → bếp (theo `DanhMuc.NoiCheBien`) | NV05 | Chỉ là một cột trong DB |
| B9 | Màn hình bếp và quầy dạng thẻ, đồng hồ chờ, đổi trạng thái | NV05 | ⚠ Phần cập nhật thời gian thực: xem M4 |
| B10 | Báo hết món → ẩn khỏi menu, món đang chờ chuyển *Không phục vụ được*, báo phục vụ | NV06 | |
| B11 | Thông báo món sẵn sàng → phục vụ bấm *Đã phục vụ* | NV07 | |
| B12 | Đổi/hủy món theo trạng thái (luật R2), ghi lý do và lịch sử | NV10 | ⚠ Dễ sai luật: viết test case trước |
| B13 | Yêu cầu chăm sóc và phiếu sự cố (tạo → xử lý → đóng) | NV08, NV11 | Gọn: 1 bảng, 1 danh sách, 3 trạng thái |
| B14 | Yêu cầu thanh toán, mở lại nếu khách gọi thêm | NV13 | |
| B15 | Hóa đơn tự tính, tiền mặt (tính tiền thừa) / chuyển khoản, in hóa đơn | NV14 | Gọn: QR là **ảnh tĩnh** kèm số tiền; in bằng `window.print()` |
| B16 | Đóng bàn → *Chờ dọn* → màn hình dọn bàn → *Trống* | NV15, NV16 | |
| B17 | Bàn giao ca: liệt kê lượt/order/hóa đơn còn dở → chọn người nhận → chuyển phụ trách | NV17 | ⚠ Gọn: chỉ đổi `MaNV` phụ trách của lượt và ghi `BanGiaoCa`; bỏ bước người nhận xác nhận |
| B18 | Dashboard ưu tiên bàn cho phục vụ | NV12 | Gọn: sắp xếp theo luật cố định (có món sẵn sàng > có sự cố > món chờ quá 15 phút > còn lại) |

### 🟨 Nên có (chỉ làm sau Mốc 2 – 09/12)
| # | Chức năng | Ghi chú |
|---|---|---|
| N1 | Bia theo cốc / ca 1L / ca 2L / tháp | Chỉ là dữ liệu mẫu (món riêng), **gần như không tốn công** → làm luôn ở M1 |
| N2 | Màn hình quầy gom đồ uống theo loại | 1,5 giờ; demo giờ cao điểm rất ấn tượng |
| N3 | Chuyển bàn | Đóng dòng `LuotPhucVu_Ban` cũ, thêm dòng mới |
| N4 | Chia tiền đều, trả kết hợp tiền mặt + chuyển khoản | Bảng `ThanhToan` đã thiết kế sẵn |
| N5 | Giảm giá có giới hạn theo quyền (thu ngân ≤ 10%) | |
| N7 | Đóng lượt "khách bỏ về" (chỉ quản lý) | 1 giờ |
| N8 | Báo cáo đơn giản: doanh thu hôm nay, top 5 món | Gọn: 2 câu SQL + 1 bảng, **không vẽ biểu đồ** |

### 🟩 Nếu còn thời gian (mặc định **không làm**, đưa vào "hướng phát triển")
Gộp 2 bàn đang có order · chuyển món mang nhầm sang bàn khác · tách bàn, chia hóa đơn theo món · gọi món bằng QR của khách · đặt bàn trước · combo, khuyến mãi giờ vàng · phụ thu vỡ cốc · chạy khi mất mạng · quản lý kho.
**Lý do cắt:** mỗi mục đều đụng tới nhiều bảng và nhiều luật, AI sinh code dễ làm hỏng dữ liệu đã chạy đúng, trong khi điểm cộng khi demo không lớn bằng việc luồng chính chạy trơn tru.

### Mô hình dữ liệu dùng để code
Theo mục 5 của [kế hoạch bản 1](KE_HOACH_BTL_cu.md#5-mô-hình-dữ-liệu-đề-xuất-điểm-xuất-phát-để-vẽ-lại-erd), có 2 thay đổi:
- **bỏ `BienTheMon`** (bia là các món riêng);
- **không làm** `KhachHang`, `DatBan`.

Các bảng sẽ code: KhuVuc, Ban, NhanVien, TaiKhoan, CaLamViec, PhanCong, BanGiaoCa, DanhMuc, MonAn, LuotPhucVu, LuotPhucVu_Ban, PhieuOrder, ChiTietOrder, LichSuTrangThaiMon, YeuCauSuCo, HoaDon, ThanhToan (**17 bảng**).

---

## 2. Đề xuất công nghệ

| Tiêu chí | **A. Express + EJS + Socket.IO + SQLite** ✅ | B. React + Express + SQL Server (bản 1) | C. Flask + Jinja + Flask-SocketIO + SQLite |
|---|---|---|---|
| Số project, lệnh chạy | 1 project, `npm start` | 2 project (frontend + backend), phải cài SQL Server | 1 project, `python app.py` |
| Độ khó với người mới/trung bình | Thấp: HTML + một ít JS | Cao: state React, CORS, build | Thấp, nhưng nhóm quen JS hơn Python |
| AI sinh code có ổn không | Rất ổn: mẫu Express/EJS rất phổ biến, ít "phép thuật" | Hay lỗi ghép nối frontend–backend, lệch phiên bản thư viện | Ổn, nhưng Flask-SocketIO hay lỗi chế độ async |
| Cập nhật thời gian thực (bếp ↔ phục vụ) | Socket.IO chuẩn | Socket.IO chuẩn | Được, nhưng dễ lỗi cấu hình |
| Demo | 1 laptop, điện thoại vào `http://<IP laptop>:3000` | Phải chạy 2 server + SQL Server | Như A |
| CSDL | SQLite: 1 file, reset bằng 1 lệnh; viết SQL thuần, khớp với môn | SQL Server mạnh nhưng nặng | SQLite |

**Chọn phương án A**
| Thành phần | Chọn | Ghi chú |
|---|---|---|
| Runtime | **Node.js LTS**, cả nhóm cùng phiên bản (ghi vào README) | |
| Web | **Express** + **EJS** (render ở server) + JS thuần cho phần giỏ order | Không dùng framework frontend |
| Giao diện | **Bootstrap 5** | Responsive sẵn cho điện thoại |
| Realtime | **Socket.IO** | Phòng theo vai trò: `bep`, `quay`, `thu-ngan`, `don-ban`, `phuc-vu:<MaNV>` |
| CSDL | **SQLite** qua **better-sqlite3**, SQL viết tay | ⚠ Nếu không cài được trên Windows thì dùng `node:sqlite` có sẵn trong Node |
| Đăng nhập | **express-session** + **bcrypt** | Đơn giản hơn JWT khi render ở server |
| Không dùng | ORM, TypeScript, Docker, framework CSS khác, thư viện biểu đồ | Bớt thứ AI có thể làm rối |

**Cấu trúc code gợi ý** (để 4 người và 4 phiên AI ít đụng file của nhau):
- `src/app.js`, layout chung, middleware: **TV1 sở hữu**.
- Mỗi module một file route và một thư mục view: `ban`, `order`, `bep`, `thanh-toan`, `su-co`, `ca`, `quan-ly`.
- `database/schema.sql`, `database/seed.sql`: **chỉ sửa qua Pull Request do TV1 duyệt**.

---

## 3. Các milestone

**Phân công theo kế hoạch bản 1:**
| TV | Phụ trách |
|---|---|
| TV1 | Trưởng nhóm, nền tảng, CSDL, NV01, NV12, NV17, quản lý |
| TV2 | Gọi món: NV02, NV03, NV04, NV09, NV10 |
| TV3 | Bếp/quầy: NV05, NV06, NV07, NV08, NV11 |
| TV4 | Thanh toán: NV13, NV14, NV15, NV16 |

**Định nghĩa "xong" chung cho mọi task code:**
1. Chạy được trên máy mình sau `npm run db:reset && npm start`.
2. Tự bấm thử đúng luồng.
3. Không còn lỗi đỏ trên console.
4. Đã commit và push lên nhánh của mình.
5. **Tự giải thích được code đó làm gì.**

### M0 – Khởi động và nền tảng (02/12)
**Mục tiêu và đầu ra:** cả nhóm chạy được một web trống giống nhau; `CLAUDE.md` đã có quy ước để mọi phiên AI làm theo.
| Task | Ai | Giờ | |
|---|---|---|---|
| - [ ] M0.1 Họp 1 giờ: đọc kế hoạch này, chốt phân công, quy ước Git | Cả nhóm | 1 | |
| - [ ] M0.2 Cài Node LTS, Git, VS Code, draw.io; clone repo | Mỗi người | 0,5 | |
| - [ ] M0.3 Viết `CLAUDE.md`: công nghệ, cấu trúc thư mục, quy ước đặt tên, "không được làm" (đổi schema, thêm thư viện, sửa file của module khác) | TV1 | 1 | |
| - [ ] M0.4 Khởi tạo project Express + EJS + Bootstrap + Socket.IO; trang chủ; `npm start` chạy được | TV1 | 1,5 | |

**DoD:** 4 máy chạy `npm install && npm start`, mở được `localhost:3000`; `CLAUDE.md` đã push.
**Prompt gợi ý (TV1):**
> Đọc CLAUDE.md và docs/00-ke-hoach/KE_HOACH_BTL.md (mục 2). Khởi tạo project Node.js trong thư mục src/ dùng Express + EJS + Bootstrap 5 + Socket.IO + better-sqlite3 + express-session. Chỉ tạo: app.js, layout EJS chung có thanh điều hướng, trang chủ "Hello", script npm start và npm run db:reset (tạm để trống). Chưa viết chức năng nghiệp vụ. Sau khi xong, liệt kê các file đã tạo và lệnh để chạy thử.

### M1 – Đặc tả và CSDL (02–04/12)
**Mục tiêu và đầu ra:**
- Sơ đồ phân tích (Use Case, biểu đồ hoạt động, máy trạng thái), ERD và **CSDL chạy được kèm dữ liệu mẫu ở mọi trạng thái**.
- Nhờ có dữ liệu mẫu này, TV2–TV4 code song song được mà không phải chờ nhau.

| Task | Ai | Giờ | |
|---|---|---|---|
| - [ ] M1.1 Biểu đồ Use Case tổng + phân rã theo tác nhân | TV1 | 2 | |
| - [ ] M1.2a Biểu đồ hoạt động NV01, NV12, NV17 | TV1 | 2 | |
| - [ ] M1.2b Biểu đồ hoạt động NV02, NV03, NV04 (rà lại bản có sẵn), NV09, NV10 | TV2 | 3 | |
| - [ ] M1.2c Biểu đồ hoạt động NV05, NV06, NV07, NV08, NV11 | TV3 | 3 | |
| - [ ] M1.2d Biểu đồ hoạt động NV13, NV14, NV15, NV16 | TV4 | 3 | |
| - [ ] M1.3 Đặc tả Use Case cho phần mình phụ trách (tiền/hậu điều kiện, luồng chính 3–9 bước, luồng thay thế, ngoại lệ) | Mỗi người | 2–3 | |
| - [ ] M1.4 ERD bằng draw.io (17 bảng) | TV1 | 2 | |
| - [ ] M1.5 `schema.sql` + `seed.sql` + lệnh `db:reset`. Dữ liệu mẫu gồm: 30 bàn/3 khu, 6 tài khoản, khoảng 40 món (có cốc/ca/tháp), **vài lượt đang mở với món ở đủ trạng thái** | TV1 | 3 | ⚠ |
| - [ ] M1.6 Biểu đồ trạng thái Bàn, Món (Món có trạng thái `ChoHuy`, xem `CLAUDE.md`) | TV3 | 1,5 | |

**DoD:**
- File `.drawio` và ảnh PNG nằm trong `docs/02-dac-ta/` và `docs/03-thiet-ke/`.
- `npm run db:reset` tạo DB không lỗi.
- **Tên bảng và cột trong ERD trùng với schema.**
- Mốc 1 (tối 04/12): mỗi người soát sơ đồ của 1 người khác.

⚠ **Rủi ro:** AI hay tự đổi tên cột hoặc thêm bảng. **Cách làm:** đưa đúng danh sách 17 bảng và cột cho AI; TV1 đọc lại từng bảng trước khi push.
**Prompt gợi ý (TV1):**
> Đọc docs/00-ke-hoach/KE_HOACH_BTL_cu.md mục 5 và KE_HOACH_BTL.md mục 1 ("Mô hình dữ liệu dùng để code"). Viết database/schema.sql cho SQLite với ĐÚNG 17 bảng và tên cột như tài liệu, có PRIMARY KEY, FOREIGN KEY, CHECK cho các cột trạng thái. Không tự thêm bảng hay cột; nếu thấy thiếu thì liệt kê để tôi quyết. Sau đó viết database/seed.sql: 3 khu, 30 bàn, 6 tài khoản (mỗi vai trò 1 tài khoản, mật khẩu 123456 đã băm), khoảng 40 món chia danh mục có NoiCheBien, và 3 lượt đang mở có món ở các trạng thái khác nhau.

### M2 – Đăng nhập, sơ đồ bàn, mở bàn (05–07/12) · TV1, TV2
**Mục tiêu và đầu ra:** đăng nhập đúng vai trò; phục vụ thấy sơ đồ bàn của khu mình và mở được bàn.
| Task | Ai | Giờ | |
|---|---|---|---|
| - [ ] M2.1 Đăng nhập/đăng xuất bằng session + middleware kiểm tra vai trò + chuyển hướng theo vai trò | TV1 | 3 | |
| - [ ] M2.2 Layout theo vai trò (menu khác nhau), responsive trên điện thoại | TV1 | 1,5 | |
| - [ ] M2.3 Sơ đồ bàn theo khu: màu theo trạng thái, số khách, số phút đã ngồi | TV1 | 3 | |
| - [ ] M2.4 Form phân công ca (nhân viên, ca, ngày, khu); phục vụ chỉ thao tác bàn thuộc khu mình | TV1 | 2 | |
| - [ ] M2.5 Mở bàn: nhập số khách, gợi ý bàn đủ ghế, chọn 1 hoặc nhiều bàn → tạo lượt phục vụ | TV2 | 2,5 | |

**DoD:** đăng nhập được 6 tài khoản; phục vụ mở bàn 5 cho 4 khách thì bàn chuyển màu *Có khách*; phục vụ khu khác không mở được bàn này.
**Prompt gợi ý (TV1):**
> Đọc CLAUDE.md. Làm chức năng đăng nhập: trang /login, kiểm tra TaiKhoan bằng bcrypt, lưu MaNV và VaiTro vào session, middleware requireRole(...roles), sau khi đăng nhập chuyển tới /phuc-vu, /bep, /quay, /thu-ngan, /don-ban hoặc /quan-ly theo vai trò (tạm thời trang trống). Chỉ sửa các file liên quan đến auth và layout. Sau khi xong, ghi cách test bằng 6 tài khoản trong seed.

### M3 – Gọi món (05–09/12) · TV2
**Mục tiêu và đầu ra:** phục vụ gọi món, gọi thêm, đổi/hủy món đúng luật; dữ liệu lưu đúng vào DB.
| Task | Ai | Giờ | |
|---|---|---|---|
| - [ ] M3.1 Màn hình menu: tab danh mục, ô tìm, ẩn món `ConPhucVu = 0`, đánh dấu món đặc biệt | TV2 | 3 | |
| - [ ] M3.2 Giỏ order (JS thuần) + ghi chú + màn hình đọc lại để xác nhận + Gửi → tạo `PhieuOrder` và `ChiTietOrder` (chốt `DonGiaBan`, `NoiCheBien`) | TV2 | 3 | ⚠ |
| - [ ] M3.3 Trang chi tiết bàn: món theo từng phiếu, trạng thái, tạm tính | TV2 | 2,5 | |
| - [ ] M3.4 Gọi thêm (phiếu mới, cùng lượt) + nút **+1 cốc** cho các món bia | TV2 | 2 | |
| - [ ] M3.5 Đổi/hủy món theo luật R2: *Đã đặt* → hủy ngay; *Đang chuẩn bị* → gửi yêu cầu cho bếp; *Sẵn sàng* trở đi → không cho hủy. Ghi `LichSuTrangThaiMon` kèm lý do | TV2 | 3 | ⚠ |

**DoD:**
- Một bàn có 2 phiếu order; DB đúng số dòng và đúng giá.
- 3 test case hủy món (mỗi trạng thái 1 case) cho kết quả đúng.

⚠ **M3.2:** giỏ order bằng JS dễ rối. **Cách đơn giản hơn:** mỗi món có nút +/−, giỏ chỉ là một form HTML ẩn; đừng để AI dựng "mini React".
⚠ **M3.5:** viết 3 test case **trước** rồi mới đưa cho AI.
**Prompt gợi ý (TV2):**
> Đọc CLAUDE.md và docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md (mục 1.2 bước 3–4, mục 3 T1). Làm màn hình gọi món cho phục vụ tại /phuc-vu/luot/:maLuot/goi-mon: menu theo danh mục, nút +/− mỗi món, ô ghi chú, nút "Xem lại" hiện danh sách để xác nhận, nút "Gửi" tạo 1 PhieuOrder và các ChiTietOrder (DonGiaBan lấy từ MonAn.DonGia, NoiCheBien lấy từ DanhMuc, TrangThai = 'DaDat'). Dùng EJS + JS thuần, không dùng framework. Không sửa schema. Chỉ sửa file trong module order.

### M4 – Bếp và quầy theo thời gian thực (05–09/12) · TV3
**Mục tiêu và đầu ra:** bếp/quầy thấy món mới ngay; đổi trạng thái thì phục vụ được báo.
| Task | Ai | Giờ | |
|---|---|---|---|
| - [ ] M4.1 Màn hình bếp và quầy (đọc dữ liệu mẫu): thẻ món, số bàn, ghi chú, đồng hồ chờ, đổi màu khi quá 15 phút | TV3 | 3 | |
| - [ ] M4.2 Nút đổi trạng thái *Đang chuẩn bị* / *Sẵn sàng* + ghi `LichSuTrangThaiMon` | TV3 | 2 | |
| - [ ] M4.3 Socket.IO: phòng theo vai trò; phát `order:new`, `item:status` | TV3 | 3 | ⚠ |
| - [ ] M4.4 Phục vụ nhận thông báo "Bàn X – món sẵn sàng" + nút *Đã phục vụ* | TV3 | 2 | |
| - [ ] M4.5 Nút "Hết món": `ConPhucVu = 0`, món đang chờ chuyển *Không phục vụ được*, báo phục vụ | TV3 | 2,5 | |
| - [ ] M4.6 Bếp xác nhận hoặc từ chối yêu cầu hủy món đang làm (ghép với M3.5) | TV3 | 1,5 | |
| - [ ] N2 Quầy gom đồ uống theo loại | TV3 | 1,5 | 🟨 |

**DoD:** mở 2 trình duyệt (phục vụ, bếp). Phục vụ gửi món thì bếp thấy trong ≤ 2 giây; bếp bấm *Sẵn sàng* thì phục vụ có thông báo; tải lại trang không mất dữ liệu.
⚠ **M4.3 là task rủi ro nhất.** **Phương án B:** trang bếp, quầy và phục vụ **tự tải dữ liệu mỗi 5 giây** (polling). Demo vẫn đạt, báo cáo ghi là phương án tạm. Nếu sau 3 giờ chưa chạy thì chuyển sang phương án B ngay.
**Prompt gợi ý (TV3):**
> Đọc CLAUDE.md và docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md (mục 1.2 bước 5–7, mục 5.3 trạng thái Món). Làm màn hình /bep và /quay: lấy ChiTietOrder có NoiCheBien tương ứng và TrangThai thuộc ('DaDat','DangChuanBi'), hiện dạng thẻ (tên món, số lượng, số bàn, ghi chú, số phút chờ), có nút chuyển trạng thái; mỗi lần chuyển ghi 1 dòng LichSuTrangThaiMon. CHƯA làm Socket.IO ở bước này. Không sửa schema, chỉ sửa file module bep.

### M5 – Thanh toán và kết thúc bàn (05–09/12) · TV4
**Mục tiêu và đầu ra:** một bàn đi trọn vòng: yêu cầu thanh toán → hóa đơn → trả tiền → chờ dọn → trống.
| Task | Ai | Giờ | |
|---|---|---|---|
| - [ ] M5.1 Yêu cầu thanh toán: rà soát món, cảnh báo món chưa xong, bàn → *Chờ thanh toán*; nút mở lại (T18) | TV4 | 2,5 | |
| - [ ] M5.2 Màn hình thu ngân: danh sách bàn chờ thanh toán, lập hóa đơn tự tính (**không tính** món Hủy / Không phục vụ được / Trả lại) | TV4 | 3 | ⚠ |
| - [ ] M5.3 Ghi nhận `ThanhToan`: tiền mặt (tiền thừa) / chuyển khoản (ảnh QR tĩnh + số tiền); nhiều khoản; nút "chia đều N người" | TV4 | 3 | |
| - [ ] M5.4 Trang in hóa đơn (CSS dành cho in + `window.print()`) | TV4 | 1,5 | |
| - [ ] M5.5 Đóng bàn → *Chờ dọn*; màn hình dọn bàn → *Trống* | TV4 | 2 | |
| - [ ] N5 Giảm giá: thu ngân ≤ 10%, cao hơn cần tài khoản quản lý | TV4 | 1,5 | 🟨 |

**DoD:** test case "bàn có 1 món hủy, 1 món trả lại, chia đều 3 người, trả 2 lần" ra tổng tiền đúng; bàn quay về *Trống*.
⚠ **M5.2:** AI hay cộng nhầm cả món đã hủy. Tính tổng bằng **1 câu SQL có điều kiện trạng thái**, rồi kiểm tra bằng tay với test case.
⚠ **QR:** **không** tích hợp cổng thanh toán thật, chỉ hiện ảnh QR của tài khoản mẫu và số tiền.
**Prompt gợi ý (TV4):**
> Đọc CLAUDE.md và docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md (mục 1.2 bước 13–16, mục 3 T13–T14, T18). Làm màn hình /thu-ngan: danh sách LuotPhucVu có TrangThai 'ChoThanhToan'; trang lập hóa đơn tính TamTinh = tổng SoLuong*DonGiaBan của ChiTietOrder có TrangThai KHÔNG thuộc ('DaHuy','KhongPhucVu','TraLai'), cho nhập GiamGia, tạo HoaDon. Viết hàm tính tiền riêng và cho tôi 3 ví dụ số để tự kiểm tra. Không sửa schema, chỉ sửa file module thanh-toan.

**🏁 Mốc 2 – tối 09/12: demo nội bộ luồng chính**, 4 người ngồi cùng nhau, 1 giờ:
Mở bàn → gọi bia và món → bếp/quầy làm → phục vụ mang ra → gọi thêm → hủy 1 món → thanh toán chia đều → dọn bàn.

### M6 – Nghiệp vụ phụ và quản lý (10–11/12)
**Mục tiêu và đầu ra:** phủ đủ 17 nghiệp vụ, thêm các mục 🟨 đã chọn. **Đóng băng tính năng tối 11/12.**
| Task | Ai | Giờ | |
|---|---|---|---|
| - [ ] M6.1 Bàn giao ca (B17): liệt kê việc dở, chọn người nhận, chuyển phụ trách, ghi `BanGiaoCa` | TV1 | 3 | ⚠ |
| - [ ] M6.2 Dashboard ưu tiên bàn (B18) theo luật cố định | TV1 | 2,5 | |
| - [ ] M6.3 Quản lý món (B2): thêm, sửa giá, bật/tắt | TV1 | 2 | |
| - [ ] M6.4 Chặn hai người cùng sửa một bàn (T24): khi UPDATE kiểm tra trạng thái cũ | TV1 | 1 | |
| - [ ] M6.5 Chuyển bàn (N3) | TV2 | 2 | 🟨 |
| - [ ] M6.6 Yêu cầu chăm sóc và phiếu sự cố (B13) | TV3 | 3 | |
| - [ ] M6.7 Khách bỏ về (N7) + báo cáo đơn giản (N8) | TV4 | 3 | 🟨 |
| - [ ] M6.8 Biểu đồ tuần tự cho 2 Use Case của mình, **vẽ theo code thật** | Mỗi người | 2 | |
| - [ ] M6.9 Biểu đồ lớp (lớp phân tích Boundary/Control/Entity + lớp thiết kế) | TV4 | 2 | |

**DoD:** đi được đủ 17 nghiệp vụ trên web; mỗi người có 2 biểu đồ tuần tự khớp với code.
⚠ **M6.1:** nếu không kịp thì chỉ làm trang **liệt kê việc dở** cộng **đổi người phụ trách cho từng lượt**.
**Prompt gợi ý (TV1):**
> Đọc CLAUDE.md và docs/01-khao-sat/KHAO_SAT_NGHIEP_VU.md (mục 1.2 bước 17, mục 3 T21). Làm trang /phuc-vu/ban-giao-ca: liệt kê LuotPhucVu đang mở mà tôi phụ trách, các ChiTietOrder chưa phục vụ và HoaDon chưa thanh toán; chọn nhân viên nhận (phục vụ của ca sau), bấm Bàn giao → cập nhật MaNV của các lượt đó và ghi 1 dòng BanGiaoCa. Không sửa schema. Trước khi code, mô tả các câu SQL sẽ dùng để tôi duyệt.

### M7 – Kiểm thử và ổn định (12/12)
| Task | Ai | Giờ | |
|---|---|---|---|
| - [ ] M7.1 Viết và chạy test case thủ công cho phần mình (≥ 5 case/người: bình thường + ngoại lệ) → `docs/04-kiem-thu/` | Mỗi người | 1,5 | |
| - [ ] M7.2 Sửa lỗi tìm được (chỉ sửa lỗi, **không thêm tính năng**) | Mỗi người | 1 | |
| - [ ] M7.3 Clone repo vào thư mục mới, làm theo README từ đầu, sửa README đến khi chạy được | TV1 | 1 | |
| - [ ] M7.4 Dữ liệu mẫu cho demo (tên món thật, giá hợp lý, 2–3 bàn đang ngồi sẵn) | TV4 | 0,5 | |

**DoD:** mọi test case đạt hoặc lỗi được ghi rõ là "hạn chế"; chạy từ đầu theo README trên máy sạch thành công.

### M8 – Báo cáo, slide, demo (song song suốt dự án, chốt 12–15/12)
Chi tiết ở mục 5.

---

## 4. Lịch theo ngày

Mỗi ô khoảng 3 giờ. **Đậm** = mốc kiểm tra.
| Ngày | TV1 | TV2 | TV3 | TV4 | Mốc |
|---|---|---|---|---|---|
| **T4 02/12** | M0.1, M0.3, M0.4 | M0.1, M0.2, M1.2b (bắt đầu) | M0.1, M0.2, M1.2c (bắt đầu) | M0.1, M0.2, M1.2d (bắt đầu) | Web trống chạy trên 4 máy |
| T5 03/12 | M1.1, M1.2a | M1.2b xong, M1.3 | M1.2c xong, M1.6 | M1.2d xong, báo cáo Ch.1 | |
| T6 04/12 | M1.4, M1.5 | M1.3 xong, báo cáo Ch.3 | M1.3, báo cáo Ch.2 | M1.3, báo cáo Ch.1 xong | **Mốc 1: sơ đồ + DB** |
| T7 05/12 | M2.1 | M3.1 | M4.1 | M5.2 | |
| CN 06/12 | M2.2, M2.3 (bắt đầu) | M2.5 | M4.2, M4.3 (bắt đầu) | M5.1 | |
| T2 07/12 | M2.3 xong, M2.4 | M3.2 | M4.3 | M5.3 | |
| T3 08/12 | Gộp nhánh, hỗ trợ, báo cáo Ch.4–5 | M3.3, M3.4 | M4.4, M4.5 | M5.4, M5.5 | |
| T4 09/12 | Gộp nhánh, sửa lỗi tích hợp | M3.5 | M4.6, N2 | N5, tự test luồng | **Mốc 2: demo nội bộ** |
| T5 10/12 | M6.1, báo cáo Ch.6 | M6.5, M6.8 | M6.6 | M6.7 | |
| T6 11/12 | M6.2, M6.3, M6.4 | M6.8, báo cáo Ch.7 phần mình | M6.8, báo cáo Ch.8 (giao diện) | M6.8, M6.9 | **Đóng băng tính năng** |
| T7 12/12 | M7.1–M7.3 | M7.1–M7.2, báo cáo Ch.9 | M7.1–M7.2, kịch bản demo | M7.1, M7.2, M7.4, khung slide | Bản báo cáo nháp đủ chương |
| CN 13/12 | 🛟 **DỰ PHÒNG** | 🛟 **DỰ PHÒNG** | 🛟 **DỰ PHÒNG** | 🛟 **DỰ PHÒNG** | Nếu đúng tiến độ: gộp báo cáo, slide, quay video demo |
| T2 14/12 | 🛟 **DỰ PHÒNG** (sáng) · tập demo (tối) | như TV1 | như TV1 | như TV1 | **Tập demo 2 lần + hỏi đáp thử** |
| T3 15/12 | Checklist mục 7, nộp | Rà báo cáo | Rà slide | Rà demo | **NỘP** |

**Quy tắc dự phòng:**
- Ngày 13 và 14/12 **không xếp việc mới**, chỉ dùng cho việc bị trễ.
- Nếu tối 09/12 luồng chính chưa chạy: **cắt hết 🟨** (trừ N1), dồn người hỗ trợ phần đang trễ.
- Nếu tối 11/12 vẫn còn task 🟥 dở: làm bản gọn đã ghi ở dấu ⚠ của task đó.

**Họp ngắn 15 phút mỗi tối** (Zalo/Meet): hôm nay xong gì, mai làm gì, đang vướng gì. Ai vướng quá 45 phút thì báo ngay, không ngồi một mình với AI.

---

## 5. Kế hoạch tài liệu, báo cáo và demo

### 5.1. Báo cáo: viết song song với code
| Chương | Nội dung | Người viết | Viết ngày | Nguồn có sẵn |
|---|---|---|---|---|
| 1. Khảo sát và mô tả bài toán | Hiện trạng, các hệ thống tham khảo, quy trình, tác nhân | TV4 | 03–04/12 | 2 file khảo sát |
| 2. Mô hình hóa nghiệp vụ | 17 biểu đồ hoạt động có swimlane | TV3 tổng hợp, mỗi người nộp phần mình | 04/12 | M1.2 |
| 3. Đặc tả yêu cầu | Yêu cầu chức năng/phi chức năng, luật nghiệp vụ, máy trạng thái | TV2 | 04/12 | Khảo sát nghiệp vụ mục 3, 5.3 |
| 4. Mô hình Use Case | Biểu đồ + đặc tả | TV1 tổng hợp, mỗi người viết UC của mình | 05–08/12 | M1.1, M1.3 |
| 5. Mô hình dữ liệu | ERD, chuyển sang mô hình quan hệ, từ điển dữ liệu | TV1 | 08/12 | M1.4, `schema.sql` |
| 6. Phân tích kiến trúc | Client–server, phân tầng, sơ đồ triển khai | TV1 | 10/12 | Mục 2 của kế hoạch này |
| 7. Phân tích Use Case | Lớp Boundary/Control/Entity, biểu đồ tuần tự, biểu đồ lớp | TV4 tổng hợp, mỗi người nộp biểu đồ tuần tự của mình | 11/12 | M6.8, M6.9 |
| 8. Thiết kế | Giao diện (ảnh chụp), kiểm soát (phân quyền, ràng buộc), CSDL vật lý | TV3 (giao diện), TV1 (kiểm soát, CSDL) | 11/12 | Ảnh chụp màn hình |
| 9. Cài đặt và kiểm thử | Công nghệ, bảng test case, kết quả | TV2 | 12/12 | M7.1 |
| 10. Kết luận | Kết quả, hạn chế (các mục 🟩), hướng phát triển, **bảng phân công và đóng góp** | TV4 | 12/12 | |
| Gộp và định dạng Word | Mục lục, đánh số hình và bảng | TV2 | 13/12 (dự phòng) | |

### 5.2. Slide, demo, vấn đáp
- [ ] **12/12** – TV3 viết kịch bản demo (5–7 phút, theo luồng của Mốc 2 cộng 1 tình huống ngoại lệ: hết món hoặc hủy món).
- [ ] **12–13/12** – TV4 làm slide 15–20 trang: bài toán → khảo sát → Use Case → hoạt động → ERD → kiến trúc → demo → kết luận.
- [ ] **13/12** – Quay video demo dự phòng 3–5 phút (OBS hoặc Xbox Game Bar), lưu trong repo `docs/05-bao-cao/` hoặc Drive.
- [ ] **14/12 tối** – Tập demo 2 lần, bấm giờ; người hỏi thử đóng vai thầy.
- [ ] **14/12** – Mỗi người tự viết nửa trang cho **Câu 4 của đề thi thử**:
  - 1 quy trình mình đã mô hình hóa;
  - 1 quyết định thiết kế của mình (gợi ý ở [kế hoạch bản 1, mục 9](KE_HOACH_BTL_cu.md#9-chuẩn-bị-cho-câu-4-đề-thi-mỗi-người-tự-ghi-lại)). Ví dụ:
    - TV3: dùng Socket.IO hay polling;
    - TV2: luật hủy món theo trạng thái;
    - TV4: bảng `ThanhToan` tách khỏi `HoaDon`;
    - TV1: phân công theo khu, chọn SQLite.

---

## 6. Quản lý rủi ro khi vibe code

| # | Rủi ro | Dấu hiệu | Phòng tránh | Phương án B |
|---|---|---|---|---|
| R1 | AI sinh code lỗi hoặc không chạy | Lỗi đỏ, trang trắng | Giao task nhỏ (1 màn hình hoặc 1 chức năng), chạy thử ngay, **commit mỗi khi chạy được** | `git restore` / `git reset` về commit chạy được gần nhất, giao lại cho AI với mô tả hẹp hơn |
| R2 | **Vòng lặp sửa lỗi**: AI sửa chỗ này hỏng chỗ kia | Sửa quá 3 lần cùng một lỗi | **Luật 3 lần / 45 phút**: quá mức thì dừng | Quay về commit tốt, mở phiên AI mới, dán **đúng thông báo lỗi** và file liên quan; hoặc nhờ TV1 / bạn khác xem |
| R3 | 4 người, 4 phiên AI sửa trùng file; AI tự đổi schema | Xung đột khi gộp, lỗi "no such column" | Mỗi module có file riêng; `CLAUDE.md` cấm sửa schema và file chung; `git pull` mỗi sáng | Schema chỉ đổi qua PR do TV1 duyệt; nếu vỡ thì `npm run db:reset` |
| R4 | Hết thời gian | Tối 09/12 luồng chính chưa chạy | Mốc 2 bắt buộc; 🟨 chỉ làm sau Mốc 2; đóng băng tính năng 11/12 | Cắt 🟨, dùng bản gọn ở các dấu ⚠, dùng 2 ngày dự phòng |
| R5 | Mất code (hỏng máy, xóa nhầm, AI ghi đè) | – | **Push lên GitHub mỗi ngày**, mỗi việc một nhánh; không để AI chạy lệnh git nguy hiểm (`reset --hard`, `push --force`) | Lấy lại từ GitHub |
| R6 | Demo lỗi (wifi, Socket.IO, dữ liệu bẩn) | – | `npm run db:reset` trước demo; chạy trên 1 laptop + **điểm phát wifi từ điện thoại** riêng; tập 2 lần | Nút *Làm mới* / polling; **video demo dự phòng** |
| R7 | Không hiểu code AI viết → không trả lời được khi vấn đáp | – | DoD có mục "tự giải thích được"; yêu cầu AI giải thích sau mỗi task; mỗi người ghi chú 1 trang về code của mình | Ôn kỹ phần mình phụ trách và Câu 4 |
| R8 | Sơ đồ không khớp code | Biểu đồ tuần tự có hàm không tồn tại | Vẽ biểu đồ tuần tự và lớp **sau** khi code (M6.8); ERD sinh từ schema | Rà lại ngày 12/12, ưu tiên sửa sơ đồ cho khớp code |
| R9 | Không cài được `better-sqlite3` trên Windows | Lỗi khi `npm install` | Cả nhóm dùng cùng Node LTS | Dùng `node:sqlite` có sẵn trong Node, hoặc gói `sqlite3` |

---

## 7. Checklist trước khi nộp (15/12)

**Code**
- [ ] Clone repo vào thư mục mới → làm đúng theo README → chạy được, không cần sửa gì
- [ ] README ghi: phiên bản Node, lệnh cài, `npm run db:reset`, `npm start`, 6 tài khoản demo
- [ ] Dữ liệu mẫu đẹp: tên món thật, giá hợp lý, 2–3 bàn đang ngồi sẵn
- [ ] Không còn `console.log` rác, không có file `.env`, mật khẩu thật hay `node_modules/` trong repo
- [ ] Đi được đủ 17 nghiệp vụ trên web (đối chiếu bảng B1–B18)
- [ ] Mọi thay đổi đã gộp vào `main` và push

**Báo cáo**
- [ ] Đủ 10 chương (mục 5.1), có mục lục, hình và bảng đánh số
- [ ] 17 biểu đồ hoạt động, Use Case + đặc tả, ERD, máy trạng thái, biểu đồ tuần tự, biểu đồ lớp, kiến trúc
- [ ] Tên bảng/cột trong báo cáo = ERD = `schema.sql`
- [ ] Ảnh chụp màn hình chức năng chính
- [ ] Bảng test case và kết quả
- [ ] Bảng phân công và đóng góp từng người
- [ ] Phần hạn chế ghi rõ các mục không làm
- [ ] Xuất PDF, kiểm tra font tiếng Việt

**Slide và demo**
- [ ] Slide 15–20 trang, có sơ đồ chính và ảnh giao diện
- [ ] Kịch bản demo 5–7 phút đã tập ít nhất 2 lần
- [ ] Trước demo: sạc laptop, chạy `npm run db:reset`, kiểm tra điện thoại vào được `http://<IP>:3000`
- [ ] Video demo dự phòng (lưu offline trên laptop và trên Drive)
- [ ] Mỗi người đã chuẩn bị câu trả lời cho Câu 4 (quy trình + quyết định thiết kế)

**Nộp**
- [ ] File báo cáo, slide, link repo (đặt quyền xem cho thầy nếu thầy yêu cầu) đúng định dạng và tên file theo yêu cầu
- [ ] Nộp trước hạn ít nhất vài giờ
