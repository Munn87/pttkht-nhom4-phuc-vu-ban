# KẾ HOẠCH BÀI TẬP LỚN – PHÂN TÍCH THIẾT KẾ HỆ THỐNG (MI3120)

**Đề tài:** Hệ thống phục vụ bàn của nhà hàng bia hơi (ứng dụng web)
**Nhóm 4** – 4 thành viên (TV1–TV4)
**Hạn nộp:** 15/12/2026 · **Bắt đầu kế hoạch:** 02/12/2026 → còn **14 ngày**

> Nguồn: [`bt01-mo-hinh-hoa-nghiep-vu.docx`](../05-bao-cao/tai-lieu-tham-khao/bt01-mo-hinh-hoa-nghiep-vu.docx) (17 nghiệp vụ + sơ đồ hoạt động NV04),
> [slide Lesson 1–9](../tai-lieu-mon-hoc/), đề thi thử cuối kỳ, [`KHAO_SAT_HE_THONG.md`](../01-khao-sat/KHAO_SAT_HE_THONG.md) (khảo sát hệ thống hiện có).

---

## 0. Những điểm cần chốt NGAY (ngày 02/12)

1. **Chốt phạm vi**: 17 nghiệp vụ bắt buộc + chọn 3–4 mở rộng (mục 2.3), không ôm hết.
2. **Chốt công nghệ** (mục 6) và tạo repo GitHub chung.
3. **Lưu ý từ đề thi thử – Câu 4 (2 điểm)**: *mỗi người* phải trình bày được (a) một quy trình nghiệp vụ mình đã mô hình hóa và (b) **một quyết định thiết kế kỹ thuật do chính mình đóng góp**. → Phân công theo kiểu **mỗi người sở hữu trọn vẹn một nhóm nghiệp vụ từ phân tích → thiết kế → code** (mục 8), và mỗi người ghi lại 1–2 quyết định thiết kế của mình (mục 9).

---

## 1. Tổng quan bài toán

Quy trình tổng thể:
**Nhận bàn → Đón khách → Gọi món → Gửi bếp/quầy → Theo dõi món → Phục vụ → Gọi thêm/điều chỉnh → Thanh toán → Kết thúc bàn**

### 1.1. Tác nhân (actor)
| Tác nhân | Vai trò trong hệ thống web |
|---|---|
| Nhân viên phục vụ (chạy bàn) | Tác nhân chính – dùng điện thoại/tablet |
| Bếp | Màn hình bếp (KDS): nhận món ăn, cập nhật trạng thái, báo hết món |
| Quầy bia/đồ uống | Màn hình quầy: tương tự bếp cho bia, đồ uống |
| Thu ngân | Lập hóa đơn, nhận thanh toán |
| Nhân viên dọn bàn | Nhận yêu cầu dọn, xác nhận bàn sạch |
| Quản lý | Danh mục (món, bàn, khu vực, nhân viên), ca & phân công, xử lý sự cố, báo cáo |
| Khách hàng | Tác nhân nghiệp vụ (không đăng nhập); *mở rộng*: gọi món qua QR |

### 1.2. 17 nghiệp vụ → chức năng web
| Mã | Nghiệp vụ | Chức năng trên web | Tác nhân |
|---|---|---|---|
| NV01 | Nhận ca, nhận khu vực/bàn | Đăng nhập → xem phân công ca, khu vực, sơ đồ bàn, ghi chú bàn giao ca trước | Phục vụ |
| NV02 | Đón khách, bố trí bàn | Gợi ý bàn trống đủ ghế → mở lượt phục vụ (Trống → Có khách) | Phục vụ |
| NV03 | Giới thiệu thực đơn | Menu theo danh mục, đánh dấu món đặc biệt / hết / chế biến lâu | Phục vụ |
| NV04 | Tiếp nhận gọi món | Tạo phiếu order: món, SL, ghi chú; màn hình đọc lại để xác nhận | Phục vụ |
| NV05 | Gửi order tới bếp/quầy | Tự tách món ăn → Bếp, bia/đồ uống → Quầy; trạng thái Đã đặt → Đang chuẩn bị → Sẵn sàng (realtime) | Phục vụ, Bếp, Quầy |
| NV06 | Món không thể phục vụ | Bếp/quầy bấm "Hết món" → báo phục vụ → đổi món / hủy; món tự ẩn khỏi menu | Bếp, Quầy, Phục vụ |
| NV07 | Nhận và phục vụ món | Thông báo "món sẵn sàng – bàn X" → xác nhận Đã phục vụ | Phục vụ |
| NV08 | Chăm sóc bàn | Ghi nhận yêu cầu phát sinh (thêm đá, cốc, khăn…), đánh dấu đã xử lý | Phục vụ |
| NV09 | Order bổ sung | Thêm phiếu order mới vào cùng lượt (lặp nhiều lần) | Phục vụ |
| NV10 | Thay đổi/hủy món | Đổi SL/hủy/thay món; **kiểm tra trạng thái chế biến** (luật ở 3.2) | Phục vụ, Bếp/Quầy |
| NV11 | Xử lý sự cố | Tạo phiếu sự cố (sai/thiếu/chậm/chất lượng) → bếp/quầy/quản lý xử lý → làm lại / trả món / giảm giá | Phục vụ, Bếp, Quản lý |
| NV12 | Quản lý nhiều bàn | Dashboard bàn phụ trách: màu theo trạng thái, ưu tiên bàn có món sẵn sàng / chờ lâu / gọi | Phục vụ |
| NV13 | Yêu cầu thanh toán | Rà soát món (đã gọi/hủy/trả/điều chỉnh) → gửi yêu cầu lập hóa đơn | Phục vụ, Thu ngân |
| NV14 | Thực hiện thanh toán | Hóa đơn, giảm giá, tiền mặt (tính tiền thừa) / chuyển khoản QR, in hóa đơn | Thu ngân, Phục vụ |
| NV15 | Kết thúc, giải phóng bàn | Xác nhận hóa đơn đã thanh toán → đóng lượt → bàn Chờ dọn | Phục vụ |
| NV16 | Bàn giao dọn bàn | Danh sách bàn chờ dọn → xác nhận sạch → Trống | Dọn bàn |
| NV17 | Bàn giao, kết thúc ca | Hệ thống liệt kê bàn chưa xong / order đang xử lý / hóa đơn chưa thanh toán → chọn người nhận + ghi chú | Phục vụ, Quản lý |

### 1.3. Mở rộng cho sát thực tế (chọn 3–4, ưu tiên theo thứ tự)
1. **Chuyển bàn / gộp bàn** – rất hay gặp ở quán bia hơi (khách đến thêm, ghép bàn).
2. **Bia hơi theo đơn vị**: cốc / ca 1L / ca 2L / tháp bia (biến thể giá của cùng 1 món).
3. **Báo cáo cho quản lý**: doanh thu theo ca/ngày, món bán chạy, thời gian phục vụ trung bình.
4. **Đặt bàn trước** (bảng `DatBan`, `KhachHang` ở mục 5).
5. Thanh toán chuyển khoản bằng **mã QR** (sinh ảnh QR tĩnh theo số tiền).
6. Khách tự gọi món qua **QR tại bàn** (phục vụ duyệt trước khi gửi bếp) – chỉ làm nếu còn thời gian.

---

## 2. Yêu cầu

### 2.1. Yêu cầu chức năng
Lấy theo bảng 1.2 + mục mở rộng + các chức năng nền: đăng nhập, phân quyền theo vai trò, CRUD danh mục (món, danh mục, bàn, khu vực, nhân viên, ca), phân công ca.

### 2.2. Yêu cầu phi chức năng
- **Thời gian thực**: trạng thái món/bàn cập nhật ≤ 2 giây giữa phục vụ ↔ bếp/quầy (WebSocket).
- **Dễ dùng trên điện thoại/tablet** (responsive; nút lớn, ≤ 3 thao tác để gọi 1 món).
- **Bảo mật**: đăng nhập, mật khẩu băm (bcrypt), phân quyền theo vai trò ở cả API.
- **Toàn vẹn dữ liệu**: giá món chốt tại thời điểm gọi; không sửa hóa đơn đã thanh toán; khóa ngoại + ràng buộc trạng thái.
- **Truy vết**: lưu thời gian từng lần đổi trạng thái món (để đo món chậm – NV11, NV12).

### 2.3. Máy trạng thái (rất nên đưa vào báo cáo – State diagram)
**Bàn:** `Trống → Có khách → Chờ thanh toán → Chờ dọn → Trống` (+ `Đã đặt` nếu làm đặt bàn; `Chờ thanh toán → Có khách` khi khách gọi thêm sau khi đã yêu cầu tính tiền)
**Món (chi tiết order):** `Đã đặt → Đang chuẩn bị → Sẵn sàng → Đã phục vụ`; nhánh: `Hết/Không phục vụ được`, `Đã hủy`, `Trả lại` (mỗi lần chuyển ghi 1 dòng vào `LichSuTrangThaiMon`)
**Lượt phục vụ:** `Đang phục vụ → Chờ thanh toán → Đã thanh toán → Đã đóng` (hoặc `Bỏ về` – khách bỏ về không trả tiền, chỉ quản lý thao tác)
**Hóa đơn:** `Chưa thanh toán → Đã thanh toán` (hoặc `Đã hủy`); có thể qua nhiều lần `ThanhToan` trước khi đủ tiền

### 2.4. Luật nghiệp vụ chính
| Mã | Luật |
|---|---|
| R1 | Chỉ mở lượt mới cho bàn `Trống` (hoặc `Đã đặt` đúng khách) và đủ ghế |
| R2 | NV10: món `Đã đặt` → đổi/hủy tự do; `Đang chuẩn bị` → cần bếp/quầy xác nhận; `Sẵn sàng`/`Đã phục vụ` → không hủy, chỉ xử lý qua sự cố NV11 |
| R3 | Món `Đã hủy`, `Hết`, `Trả lại` không tính tiền |
| R4 | Không lập hóa đơn khi còn món `Đang chuẩn bị`/`Sẵn sàng` chưa xử lý (cảnh báo) |
| R5 | Chỉ giải phóng bàn khi hóa đơn `Đã thanh toán` |
| R6 | Phục vụ chỉ thao tác bàn thuộc khu vực được phân công trong ca (quản lý được vượt quyền) |
| R7 | Kết thúc ca: bàn/order/hóa đơn còn dở phải được bàn giao cho người nhận |
| R8 | Món `ConPhucVu = 0` không hiện để gọi |

---

## 3. Sản phẩm phải nộp

### 3.1. Báo cáo (bám theo các Lesson của môn)
| Chương | Nội dung | Lesson liên quan |
|---|---|---|
| 1. Khảo sát & mô tả bài toán | Bối cảnh quán bia hơi, quy trình tổng thể, 17 nghiệp vụ, tác nhân, phạm vi & mở rộng | 1A, 2 |
| 2. Mô hình hóa nghiệp vụ | **Biểu đồ hoạt động có swimlane** cho các nghiệp vụ (bắt buộc NV04, 05, 07, 13, 14 – thầy đã đánh dấu; nên đủ 17 hoặc gộp nhóm) | A2-ActivityDiagram |
| 3. Đặc tả yêu cầu | YC chức năng, phi chức năng, luật nghiệp vụ, máy trạng thái | 2, 7 |
| 4. Mô hình Use Case | Biểu đồ UC tổng + phân rã theo tác nhân; **đặc tả UC** (tiền/hậu điều kiện, luồng chính 3–9 bước, luồng thay thế, ngoại lệ) | A1-UsecaseDiagram, 7 |
| 5. Mô hình dữ liệu | ER hạn chế → chuyển sang mô hình quan hệ (nêu quy tắc chuyển đổi đã áp dụng), từ điển dữ liệu | 4, 6b |
| 6. Phân tích kiến trúc | Kiến trúc client–server, phân tầng (Presentation / Business / Data), sơ đồ thành phần & triển khai | 5, 8 |
| 7. Phân tích Use Case | Lớp phân tích Boundary/Control/Entity, **biểu đồ tuần tự** cho UC chính, biểu đồ lớp | 9 |
| 8. Thiết kế | Thiết kế giao diện (wireframe), thiết kế kiểm soát (phân quyền, ràng buộc), thiết kế CSDL vật lý, API | 6a |
| 9. Cài đặt & kiểm thử | Công nghệ, ảnh chụp màn hình, bảng test case | – |
| 10. Kết luận | Kết quả, hạn chế, hướng phát triển, **bảng phân công + đóng góp từng người** | – |

### 3.2. Các file khác
- File `.drawio` của tất cả sơ đồ (giữ trong repo, thư mục `docs/03-thiet-ke/`)
- Mã nguồn web + script tạo CSDL + dữ liệu mẫu
- Slide thuyết trình (~15–20 slide) + video demo dự phòng 3–5 phút

### 3.3. Danh sách sơ đồ cần vẽ (checklist)
- [ ] Biểu đồ hoạt động tổng thể (quy trình 9 bước)
- [ ] Biểu đồ hoạt động NV01 → NV17 (NV04 đã có – rà lại cho khớp hệ thống web)
- [ ] Biểu đồ Use Case tổng + 4–5 biểu đồ phân rã
- [ ] Đặc tả ~12–15 Use Case chính
- [ ] ER hạn chế (hợp nhất) + mô hình quan hệ
- [ ] Biểu đồ trạng thái: Bàn, Món
- [ ] Sơ đồ kiến trúc + sơ đồ triển khai
- [ ] Biểu đồ tuần tự: Gọi món, Gửi bếp & cập nhật trạng thái, Đổi/hủy món, Thanh toán, Bàn giao ca
- [ ] Biểu đồ lớp (lớp phân tích + lớp thiết kế)
- [ ] Wireframe các màn hình chính

---

## 4. Use Case dự kiến (gom từ 17 nghiệp vụ)
| UC | Tên | NV | Tác nhân |
|---|---|---|---|
| UC01 | Đăng nhập / Nhận ca | NV01 | Tất cả |
| UC02 | Xem sơ đồ & trạng thái bàn | NV01, NV12 | Phục vụ, Quản lý |
| UC03 | Mở bàn (tiếp nhận khách) | NV02 | Phục vụ |
| UC04 | Xem thực đơn | NV03 | Phục vụ |
| UC05 | Gọi món (tạo phiếu order) – *include* xác nhận order | NV04, NV09 | Phục vụ |
| UC06 | Gửi order đến bếp/quầy | NV05 | Phục vụ (hệ thống tự động) |
| UC07 | Cập nhật trạng thái chế biến | NV05 | Bếp, Quầy |
| UC08 | Báo món không thể phục vụ – *extend* đổi món | NV06 | Bếp, Quầy, Phục vụ |
| UC09 | Xác nhận phục vụ món | NV07 | Phục vụ |
| UC10 | Ghi nhận yêu cầu chăm sóc bàn | NV08 | Phục vụ |
| UC11 | Đổi / hủy món | NV10 | Phục vụ, Bếp/Quầy |
| UC12 | Xử lý sự cố phục vụ | NV11 | Phục vụ, Bếp, Quản lý |
| UC13 | Yêu cầu thanh toán | NV13 | Phục vụ |
| UC14 | Thanh toán hóa đơn | NV14 | Thu ngân |
| UC15 | Đóng bàn | NV15 | Phục vụ |
| UC16 | Dọn bàn | NV16 | Dọn bàn |
| UC17 | Bàn giao ca | NV17 | Phục vụ, Quản lý |
| UC18 | Quản lý danh mục (món, bàn, khu vực, NV) | – | Quản lý |
| UC19 | Phân công ca | NV01 | Quản lý |
| UC20 | Xem báo cáo | mở rộng | Quản lý |
| UC21 | Chuyển / gộp bàn | mở rộng | Phục vụ |

---

## 5. Mô hình dữ liệu đề xuất (điểm xuất phát để vẽ lại ERD)
| Bảng | Thuộc tính chính | Ghi chú / lý do |
|---|---|---|
| KhuVuc | **MaKV**, TenKV, MoTa | |
| Ban | **MaBan**, SoBan, SoGhe, TrangThai, MaKV→KhuVuc | |
| NhanVien | **MaNV**, HoTen, SDT, VaiTro, NgayVaoLam, TrangThai | VaiTro: PhucVu/Bep/Quay/ThuNgan/DonBan/QuanLy |
| TaiKhoan | **TenDangNhap**, MatKhauHash, MaNV→NhanVien | đăng nhập web |
| CaLamViec | **MaCa**, TenCa, GioBatDau, GioKetThuc | |
| PhanCong | **MaNV, MaCa, NgayLam**, MaKV→KhuVuc | phân công theo khu vực (NV01) |
| BanGiaoCa | **MaBG**, MaNVGiao, MaNVNhan, MaCa, NgayLam, ThoiGian, GhiChu | mới – NV17 |
| DanhMuc | **MaDM**, TenDM, ThuTu, NoiCheBien (Bep/Quay) | NoiCheBien để tự tách order (NV05) |
| MonAn | **MaMon**, TenMon, MaDM, DonGia, DonViTinh, ConPhucVu, LaMonDacBiet, ThoiGianCheBien | DonGia là giá mặc định khi món không có biến thể |
| **BienTheMon** 🆕 | **MaBienThe**, MaMon→MonAn, TenBienThe, DonGia, ConPhucVu | Bia bán theo cốc 0,5L / ca 1L / ca 2L / tháp 3L |
| KhachHang *(mở rộng)* | **MaKH**, HoTen, SDT (UQ) | |
| DatBan *(mở rộng)* | **MaDB**, MaKH, MaBan, ThoiGianDen, SoKhach, TrangThai | |
| LuotPhucVu | **MaLuot**, MaNV, MaKH?, MaDB? (UQ), SoKhach, GioVao, GioRa, TrangThai | 1 lần một nhóm khách ngồi; **không còn FK MaBan**, bàn nằm ở bảng LuotPhucVu_Ban |
| **LuotPhucVu_Ban** 🆕 | **MaLuot, MaBan**, TuLuc, DenLuc | Một lượt gắn nhiều bàn → **gộp bàn**; chuyển bàn = đóng dòng cũ (DenLuc) + thêm dòng mới; một bàn chỉ thuộc tối đa 1 lượt đang mở (DenLuc rỗng) |
| PhieuOrder | **MaOrder**, MaLuot, MaNV, ThoiGian, TrangThai | nhiều phiếu / lượt (NV04 + NV09) |
| ChiTietOrder | **MaOrder, STT**, MaMon, MaBienThe?, SoLuong, DonGiaBan, GhiChu, NoiCheBien, TrangThai, LyDo | **DonGiaBan chốt giá lúc gọi**; MaBienThe rỗng nếu món không có biến thể |
| **LichSuTrangThaiMon** 🆕 | **MaLS**, (MaOrder, STT)→ChiTietOrder, TrangThaiCu, TrangThaiMoi, ThoiDiem, MaNV, LyDo | Ghi mỗi lần món đổi trạng thái → đo món chậm (NV11, NV12), truy ra khâu gây lỗi, chống hủy món "ảo" |
| YeuCauSuCo | **MaYC**, MaLuot, (MaOrder, STT)?, Loai, NoiDung, TrangThai, MaNVTao, MaNVXuLy, TGTao, TGXuLy, CachXuLy | NV08, NV11 |
| HoaDon | **MaHD**, MaLuot (UQ), MaNVThuNgan, ThoiGianLap, TamTinh, GiamGia, LyDoGiam, MaNVDuyetGiam, PhuThu, TongTien, TrangThai | Phương thức và tiền khách đưa chuyển sang bảng ThanhToan |
| **ThanhToan** 🆕 | **MaTT**, MaHD→HoaDon, PhuongThuc (TienMat/ChuyenKhoan), SoTien, TienKhachDua, TienThua, ThoiGian, MaNV | Một hóa đơn trả nhiều lần → **chia tiền đều** cho nhiều người, **trả kết hợp** tiền mặt + chuyển khoản; hóa đơn chuyển *Đã thanh toán* khi tổng SoTien ≥ TongTien |

🆕 = bảng mới bổ sung sau khảo sát nghiệp vụ (xem [`KHAO_SAT_NGHIEP_VU.md`](../01-khao-sat/KHAO_SAT_NGHIEP_VU.md) mục 5).

Quan hệ chính: KhuVuc 1–n Ban · LuotPhucVu n–n Ban (qua LuotPhucVu_Ban) · LuotPhucVu 1–n PhieuOrder · PhieuOrder 1–n ChiTietOrder · MonAn 1–n ChiTietOrder · MonAn 1–n BienTheMon · BienTheMon 1–n ChiTietOrder · ChiTietOrder 1–n LichSuTrangThaiMon · LuotPhucVu 1–n YeuCauSuCo · LuotPhucVu 1–0..1 HoaDon · HoaDon 1–n ThanhToan · DanhMuc 1–n MonAn · NhanVien n–n CaLamViec qua PhanCong.

---

## 6. Công nghệ đề xuất
| Thành phần | Chọn | Lý do |
|---|---|---|
| Frontend | React + Vite + TailwindCSS (hoặc Ant Design) | Nhanh, nhiều tài liệu, responsive dễ |
| Backend | Node.js + Express (REST API) | Cùng ngôn ngữ JS với frontend, cả nhóm dùng chung |
| Realtime | Socket.IO | Đẩy trạng thái món/bàn tới phục vụ – bếp – quầy |
| CSDL | SQL Server (khớp kiểu NVARCHAR/BIT của ERD) – hoặc MySQL nếu nhóm quen hơn | |
| ORM | Prisma (hoặc Sequelize) | Sinh bảng từ schema, migrate nhanh |
| Xác thực | JWT + bcrypt, middleware phân quyền theo vai trò | |
| Công cụ | GitHub (mỗi người 1 nhánh, PR), draw.io, Figma/Excalidraw cho wireframe | |
| Demo | chạy local; nếu muốn có link: Vercel (FE) + Render/Railway (BE) | |

**Kiến trúc:** Client–Server 3 tầng
- *Presentation*: các ứng dụng web theo vai trò (Phục vụ, Bếp/Quầy, Thu ngân, Dọn bàn, Quản lý)
- *Business*: các module/service: Auth, Ca & Phân công, Bàn, Thực đơn, Order, Chế biến, Sự cố, Thanh toán, Báo cáo
- *Data*: SQL Server

**Màn hình chính:**
1. Đăng nhập
2. Phục vụ: Sơ đồ bàn (dashboard NV12) · Chi tiết bàn (order, trạng thái món, yêu cầu) · Gọi món (menu + giỏ + xác nhận) · Bàn giao ca
3. Bếp / Quầy: hàng đợi món dạng thẻ (KDS) + nút trạng thái + "Hết món"
4. Thu ngân: danh sách yêu cầu thanh toán · Hóa đơn & thanh toán
5. Dọn bàn: danh sách bàn chờ dọn
6. Quản lý: CRUD danh mục · Phân công ca · Sự cố · Báo cáo

**API chính (gợi ý):**
`POST /auth/login` · `GET /tables` · `POST /visits` (mở bàn) · `POST /visits/:id/orders` · `PATCH /order-items/:id/status` · `PATCH /order-items/:id` (đổi/hủy) · `POST /issues` · `POST /visits/:id/bill-request` · `POST /invoices/:id/pay` · `POST /visits/:id/close` · `PATCH /tables/:id/cleaned` · `POST /shift-handovers` · CRUD `/menu`, `/categories`, `/areas`, `/staff`, `/shifts`
Sự kiện socket: `order:new`, `item:status`, `item:unavailable`, `table:status`, `bill:requested`, `issue:new`

---

## 7. Lịch trình 14 ngày (02/12 → 15/12)

| Giai đoạn | Ngày | Công việc | Đầu ra |
|---|---|---|---|
| **G0 – Khởi động** | 02/12 | Họp chốt phạm vi, mở rộng, công nghệ, phân công; hợp nhất ERD; tạo repo + khung báo cáo (Google Docs/Word chung) | Biên bản họp, repo, ERD hợp nhất v1 |
| **G1 – Phân tích** | 03–05/12 | Mỗi người vẽ biểu đồ hoạt động cho nghiệp vụ mình phụ trách; UC tổng (TV1) + đặc tả UC của mình; máy trạng thái; luật nghiệp vụ. *Song song:* TV1 dựng khung project (FE+BE+DB, auth, seed) | Ch.1–4 bản nháp, ERD + schema SQL chốt, project chạy được "Hello" |
| **Mốc 1** | 05/12 tối | Review chéo sơ đồ (mỗi người soát 1 người khác) | Sơ đồ phân tích v1 |
| **G2 – Thiết kế + Code vòng 1** | 06–09/12 | Wireframe màn hình mình phụ trách; API + UI luồng chính: mở bàn → gọi món → bếp/quầy → phục vụ → thanh toán → dọn bàn | Luồng chính chạy end-to-end |
| **Mốc 2** | 09/12 tối | **Demo nội bộ luồng chính** | |
| **G3 – Code vòng 2 + Phân tích UC** | 10–12/12 | Luồng phụ: NV06, NV08, NV10, NV11, NV17; mở rộng đã chọn; biểu đồ tuần tự & biểu đồ lớp **vẽ theo code thực tế**; viết Ch.5–8 | Đủ 17 NV, Ch.5–8 nháp |
| **Mốc 3** | 12/12 tối | Đóng băng tính năng (feature freeze) | |
| **G4 – Kiểm thử & hoàn thiện** | 13–14/12 | Test theo bảng test case, sửa lỗi, dữ liệu mẫu đẹp (≥ 20 bàn, 3 khu vực, ~40 món); chụp màn hình; Ch.9–10; slide; quay video demo; tập thuyết trình | Bản báo cáo hoàn chỉnh |
| **Nộp** | 15/12 | Rà lần cuối (mục lục, đánh số hình, chính tả, sơ đồ khớp code) → nộp | ✅ |

> Họp ngắn 15 phút mỗi tối (Meet/Zalo): hôm nay làm gì – mai làm gì – đang vướng gì.

---

## 8. Phân công (mỗi người làm trọn: sơ đồ hoạt động → use case → tuần tự → API → giao diện)

| Thành viên | Nghiệp vụ phụ trách | Phần kỹ thuật | Phần báo cáo |
|---|---|---|---|
| **TV1 – Trưởng nhóm / kiến trúc** | NV01, NV12, NV17 (+ UC18, UC19 quản lý) | Khung project, CSDL, đăng nhập & phân quyền, Socket.IO, dashboard sơ đồ bàn, bàn giao ca, CRUD quản lý | Ch.1, Ch.5 (ERD hợp nhất), Ch.6 kiến trúc; ghép báo cáo cuối |
| **TV2 – Gọi món** | NV02, NV03, NV04, NV09, NV10 | Mở bàn, thực đơn, giỏ order + xác nhận, gọi thêm, đổi/hủy món (luật R2); mở rộng chuyển/gộp bàn | Ch.3 yêu cầu & luật nghiệp vụ, đặc tả UC luồng order |
| **TV3 – Bếp/Quầy & phục vụ** | NV05, NV06, NV07, NV08, NV11 | Màn hình Bếp & Quầy (KDS), tách order theo nơi chế biến, báo hết món, thông báo món sẵn sàng, yêu cầu/sự cố | Ch.2 (gom toàn bộ biểu đồ hoạt động), biểu đồ trạng thái |
| **TV4 – Thanh toán & kết thúc** | NV13, NV14, NV15, NV16 | Yêu cầu thanh toán, hóa đơn, giảm giá, tiền thừa, QR, đóng bàn, màn hình dọn bàn; mở rộng báo cáo doanh thu | Ch.7 (lớp phân tích, tuần tự, biểu đồ lớp), Ch.9 test case, slide |

Đều phải: vẽ biểu đồ hoạt động + đặc tả UC + biểu đồ tuần tự cho **nghiệp vụ của chính mình**.
Phân bổ 5 nghiệp vụ thầy đánh dấu: NV04 (TV2), NV05 + NV07 (TV3), NV13 + NV14 (TV4).

---

## 9. Chuẩn bị cho Câu 4 đề thi (mỗi người tự ghi lại)
Mỗi người viết ½ trang:
1. **Quy trình mình mô hình hóa**: tác nhân, luồng chính, dữ liệu vào/ra, ngoại lệ, mô hình dùng (activity/sequence/state) và vì sao phù hợp.
2. **Quyết định thiết kế mình đóng góp** – gợi ý theo người:
   - TV1: phân công theo *khu vực* thay vì theo bàn; dùng WebSocket thay vì polling; phân quyền theo vai trò ở middleware.
   - TV2: tách `LuotPhucVu` → nhiều `PhieuOrder` để hỗ trợ gọi thêm; PK (MaOrder, STT) thay vì (MaOrder, MaMon); luật đổi/hủy theo trạng thái chế biến.
   - TV3: tự động định tuyến món theo `DanhMuc.NoiCheBien`; máy trạng thái món; lưu thời điểm đổi trạng thái để phát hiện món chậm.
   - TV4: chốt `DonGiaBan` tại thời điểm gọi; HoaDon 1–1 LuotPhucVu (UQ); không cho sửa hóa đơn đã thanh toán.
   Nêu: vấn đề ban đầu → phương án → lý do → ưu/nhược → phần mình làm.

---

## 10. Quy ước làm việc
- **Sơ đồ**: draw.io, đặt tên `NVxx_TenNghiepVu.drawio`, `UCxx_...`, `SD_...`; tên bảng/thuộc tính thống nhất với mục 5.
- **Code**: nhánh `feature/<ten-chuc-nang>`, merge vào `main` qua PR, người khác review.
- **Báo cáo**: 1 file chung; mỗi hình có số thứ tự + chú thích; thuật ngữ thống nhất (Lượt phục vụ, Phiếu order, Chi tiết order…).
- **Định nghĩa "xong"** cho mỗi nghiệp vụ: có biểu đồ hoạt động + đặc tả UC + biểu đồ tuần tự + chức năng chạy được trên web + 2–3 test case.

## 11. Rủi ro & phương án
| Rủi ro | Phương án |
|---|---|
| Thời gian chỉ 2 tuần | Ưu tiên luồng chính (Mốc 2); mở rộng chỉ làm sau Mốc 2 |
| Sơ đồ không khớp code | Vẽ biểu đồ tuần tự/lớp **sau** khi code xong vòng 1; rà lại ở G4 |
| Thành viên chưa quen React/Node | TV1 dựng sẵn khung + 1 màn hình mẫu (CRUD món) để mọi người copy theo |
| Realtime lỗi khi demo | Có nút "Làm mới"; chuẩn bị video demo dự phòng |
| Xung đột code | Chia theo module/thư mục riêng; merge hằng ngày |
