-- Dữ liệu mẫu mở rộng cho hệ thống quản lý phục vụ bàn nhà hàng bia hơi (bản cập nhật 15/12/2026).
-- Chạy sau schema.sql bằng lệnh `npm run db:reset`.
-- Tài khoản demo (mật khẩu chung: 123456):
--   Quản lý:  quanly
--   Phục vụ:  phucvu (Trong nhà), phucvu6 (Trong nhà), phucvu4 (Tầng 2), phucvu7 (Tầng 2),
--             phucvu2 (Vỉa hè), phucvu5 (chưa phân ca hôm nay), phucvu3 (đã nghỉ việc - không đăng nhập được)
--   Bếp:      bep, bep2
--   Quầy bia: quay, quay2
--   Thu ngân: thungan, thungan2
--   Dọn bàn:  donban, donban2
-- Thời gian tính tương đối từ lúc chạy, nên chạy lại `npm run db:reset` trước khi demo.

PRAGMA foreign_keys = ON;
BEGIN;

-- ============================================================================
-- 1. KHU VỰC VÀ BÀN: 3 khu, 30 bàn (21 bàn đang hoạt động, 9 bàn trống sẵn sàng mở)
--   - Trong nhà (1–12): 5 bàn hoạt động (2, 5, 7, 11, 12), 7 bàn trống (1, 3, 4, 6, 8, 9, 10)
--   - Tầng 2 (13–22):   9 bàn hoạt động (14, 15+16, 17, 18, 19+20, 21, 22), 1 bàn trống (13)
--   - Vỉa hè (23–30):   7 bàn hoạt động (23+24, 26, 27+28, 29, 30), 1 bàn trống (25)
-- ============================================================================
INSERT INTO KhuVuc (MaKV, TenKV, MoTa) VALUES
  (1, 'Trong nhà', 'Tầng 1, có quạt và tivi'),
  (2, 'Tầng 2', 'Phòng thoáng, hợp nhóm đông'),
  (3, 'Vỉa hè', 'Bàn nhựa, hay ghép bàn');

INSERT INTO Ban (MaBan, SoBan, SoGhe, TrangThai, MaKV) VALUES
  -- Khu 1: Trong nhà (12 bàn)
  (1, 1, 4, 'Trong', 1),
  (2, 2, 4, 'ChoThanhToan', 1),
  (3, 3, 6, 'Trong', 1),
  (4, 4, 4, 'Trong', 1),
  (5, 5, 4, 'CoKhach', 1),
  (6, 6, 6, 'Trong', 1),
  (7, 7, 4, 'ChoDon', 1),
  (8, 8, 4, 'Trong', 1),
  (9, 9, 6, 'Trong', 1),
  (10, 10, 4, 'Trong', 1),
  (11, 11, 4, 'CoKhach', 1),
  (12, 12, 6, 'ChoThanhToan', 1),
  -- Khu 2: Tầng 2 (10 bàn)
  (13, 13, 4, 'Trong', 2),
  (14, 14, 4, 'ChoDon', 2),
  (15, 15, 6, 'ChoThanhToan', 2),
  (16, 16, 4, 'ChoThanhToan', 2),
  (17, 17, 4, 'CoKhach', 2),
  (18, 18, 10, 'CoKhach', 2),
  (19, 19, 4, 'ChoDon', 2),
  (20, 20, 4, 'ChoDon', 2),
  (21, 21, 6, 'ChoThanhToan', 2),
  (22, 22, 10, 'ChoThanhToan', 2),
  -- Khu 3: Vỉa hè (8 bàn)
  (23, 23, 4, 'CoKhach', 3),
  (24, 24, 4, 'CoKhach', 3),
  (25, 25, 4, 'Trong', 3),
  (26, 26, 4, 'CoKhach', 3),
  (27, 27, 4, 'CoKhach', 3),
  (28, 28, 4, 'CoKhach', 3),
  (29, 29, 4, 'ChoThanhToan', 3),
  (30, 30, 4, 'ChoDon', 3);

-- ============================================================================
-- 2. NHÂN VIÊN VÀ TÀI KHOẢN (16 nhân viên, đủ 6 vai trò; mật khẩu: 123456)
--   phucvu3 đã nghỉ việc (không đăng nhập được); phucvu5 hôm nay nghỉ ca
-- ============================================================================
INSERT INTO NhanVien (MaNV, HoTen, SDT, VaiTro, NgayVaoLam, TrangThai) VALUES
  (1, 'Nguyễn Thị Lan', '0900000001', 'QuanLy', '2026-01-05', 'DangLam'),
  (2, 'Trần Văn Nam', '0900000002', 'PhucVu', '2026-01-05', 'DangLam'),
  (3, 'Lê Văn Hùng', '0900000003', 'Bep', '2026-01-05', 'DangLam'),
  (4, 'Phạm Thị Mai', '0900000004', 'Quay', '2026-01-05', 'DangLam'),
  (5, 'Hoàng Thị Thu', '0900000005', 'ThuNgan', '2026-01-05', 'DangLam'),
  (6, 'Đỗ Văn Bình', '0900000006', 'DonBan', '2026-01-05', 'DangLam'),
  (7, 'Vũ Minh Đức', '0900000007', 'PhucVu', '2026-01-05', 'DangLam'),
  (8, 'Trịnh Văn Sơn', '0900000008', 'PhucVu', '2026-01-05', 'NghiViec'),
  (9, 'Ngô Thị Hoa', '0900000009', 'PhucVu', '2026-01-05', 'DangLam'),
  (10, 'Bùi Văn Long', '0900000010', 'PhucVu', '2026-01-05', 'DangLam'),
  (11, 'Đặng Văn Tú', '0900000011', 'Bep', '2026-01-05', 'DangLam'),
  (12, 'Lý Thị Ngọc', '0900000012', 'ThuNgan', '2026-01-05', 'DangLam'),
  (13, 'Mai Văn Hải', '0900000013', 'DonBan', '2026-01-05', 'DangLam'),
  (14, 'Phan Anh Tuấn', '0900000014', 'PhucVu', '2026-02-10', 'DangLam'),
  (15, 'Vũ Thị Hạnh', '0900000015', 'Quay', '2026-02-15', 'DangLam'),
  (16, 'Hoàng Minh Quân', '0900000016', 'PhucVu', '2026-03-01', 'DangLam');

INSERT INTO TaiKhoan (TenDangNhap, MatKhauHash, MaNV) VALUES
  ('quanly', '$2b$10$DkG7sn5v8pTQscx22kTvPegNPaskHB8CIKfF6DjrXY6mSyD8BmhKy', 1),
  ('phucvu', '$2b$10$cBYx1tMXt.oTlHpBO3AaC.RN2028monxhJfcGUQ2dRwKL06HGsKpG', 2),
  ('bep', '$2b$10$dnFMSTjwjWTwbvfBLINxY.7RZTWV08bQhEswQ81GPzZGspcs9SrJ.', 3),
  ('quay', '$2b$10$JCpIH3nLAcM8XgbdxRULX.Vj.ZvRH1t1SHaof9Icmxy6Ue6Pp3G1G', 4),
  ('thungan', '$2b$10$3cEE4guN8rgwhYrmzH2IOenjhSyQS4xgqb2RqxfocL3q8DRkjCozu', 5),
  ('donban', '$2b$10$NXEv./qd5xHKDs801W1J2eHAmLhvJjQQg6yv4Ut/DsdLjHhZGT4aG', 6),
  ('phucvu2', '$2b$10$95.0AqJ93RI3qARgk39pt.CSJ4crUGCyHinABBxk.drr2n31GQpqe', 7),
  ('phucvu3', '$2b$10$ka8zcWOJtXOnAuTZWDoZuuq1Tx1C3DgMtWuN85uOPg1MtBQcpejmW', 8),
  ('phucvu4', '$2b$10$pxW7zxLMae/2OOXyYDulee5Hx7cn2AvZWmCayNn2W1LzEyHmQt1VS', 9),
  ('phucvu5', '$2b$10$B/yEVPIqH2jBimAfXEeoHOTjy9KshHqXkcZ8uW7B2UAy9QDppJasW', 10),
  ('bep2', '$2b$10$1Hex4TWD5cz/vpC8g9ovvuorteTVf2nbMB8BQBzSu.ZwLYmKGqnXq', 11),
  ('thungan2', '$2b$10$t8DlpgQUdLo8zHK/ga4xSeNjWUzY1mcjBOS1jczCmaErl2bRTVQRC', 12),
  ('donban2', '$2b$10$Rh/Z5MXNPTRrg7A.i13QAOaH9SQVKdfikdRVpKJUA0Bj3s4HJyuZW', 13),
  ('phucvu6', '$2b$10$fc.oxglEqNxWja3P9etU5uDlCcNfESKobMPChhNJO/i5i1Wi7Iy6y', 14),
  ('quay2', '$2b$10$nujTr4.C14eW./ZeDm.8v.GvHfwd9BDykU.NxsLBdN.YG8Kty.lyC', 15),
  ('phucvu7', '$2b$10$5tYG7mNr8gU9ytATLMk3xu237VT5RqlnJQfLMWqt3nIaQ4oskH7Ci', 16);

-- ============================================================================
-- 3. CA LÀM VIỆC, PHÂN CÔNG TUẦN NÀY & TUẦN TRƯỚC, VÀ BÀN GIAO CA
--   - Hôm nay: phucvu + phucvu6 (Trong nhà), phucvu4 + phucvu7 (Tầng 2), phucvu2 (Vỉa hè);
--     phucvu5 nghỉ hôm nay (thử phân quyền chưa phân ca & R7); thungan/thungan2, donban/donban2.
--   - Các ngày khác trong tuần này và tuần trước: xoay ca (Chiều, Tối, Cả ngày, Nghỉ),
--     riêng Chủ nhật (nếu khác hôm nay) để trống vài ô để quản lý thử nút "+ Thêm".
-- ============================================================================
INSERT INTO CaLamViec (MaCa, TenCa, GioBatDau, GioKetThuc) VALUES
  (1, 'Ca chiều', '15:00', '19:00'),
  (2, 'Ca tối', '19:00', '23:00');

-- Phân công hôm nay (ngày chạy db:reset)
INSERT INTO PhanCong (MaNV, MaCa, NgayLam, MaKV) VALUES
  (2, 1, date('now', 'localtime'), 1),
  (2, 2, date('now', 'localtime'), 1),
  (14, 1, date('now', 'localtime'), 1),
  (14, 2, date('now', 'localtime'), 1),
  (9, 1, date('now', 'localtime'), 2),
  (9, 2, date('now', 'localtime'), 2),
  (16, 1, date('now', 'localtime'), 2),
  (16, 2, date('now', 'localtime'), 2),
  (7, 1, date('now', 'localtime'), 3),
  (7, 2, date('now', 'localtime'), 3),
  -- Thu ngân, dọn bàn không thuộc khu nào
  (5, 1, date('now', 'localtime'), NULL),
  (5, 2, date('now', 'localtime'), NULL),
  (12, 2, date('now', 'localtime'), NULL),
  (6, 1, date('now', 'localtime'), NULL),
  (6, 2, date('now', 'localtime'), NULL),
  (13, 2, date('now', 'localtime'), NULL);

-- Lịch các ngày khác trong tuần này (T2..T7 trừ hôm nay; CN để trống vài vị trí) và tuần trước (T2..CN)
WITH RECURSIVE
  tuan AS (
    SELECT date('now', 'localtime', 'weekday 0', '-13 days') AS d, 0 AS thu
    UNION ALL
    SELECT date(d, '+1 day'), thu + 1 FROM tuan WHERE thu < 13
  ),
  lich_mau(thu, MaNV, MaCa, MaKV) AS (
    -- Tuần trước (thu 0..6: T2..CN)
    SELECT 0, 2, 1, 1 UNION ALL SELECT 0, 2, 2, 1 UNION ALL SELECT 0, 9, 1, 2 UNION ALL SELECT 0, 9, 2, 2
    UNION ALL SELECT 0, 7, 1, 3 UNION ALL SELECT 0, 7, 2, 3 UNION ALL SELECT 0, 5, 1, NULL UNION ALL SELECT 0, 5, 2, NULL
    UNION ALL SELECT 0, 6, 1, NULL UNION ALL SELECT 0, 6, 2, NULL
    UNION ALL SELECT 1, 14, 1, 1 UNION ALL SELECT 1, 14, 2, 1 UNION ALL SELECT 1, 16, 1, 2 UNION ALL SELECT 1, 16, 2, 2
    UNION ALL SELECT 1, 10, 1, 3 UNION ALL SELECT 1, 10, 2, 3 UNION ALL SELECT 1, 12, 1, NULL UNION ALL SELECT 1, 12, 2, NULL
    UNION ALL SELECT 1, 13, 1, NULL UNION ALL SELECT 1, 13, 2, NULL
    UNION ALL SELECT 2, 2, 1, 1 UNION ALL SELECT 2, 14, 2, 1 UNION ALL SELECT 2, 9, 1, 2 UNION ALL SELECT 2, 16, 2, 2
    UNION ALL SELECT 2, 7, 1, 3 UNION ALL SELECT 2, 10, 2, 3 UNION ALL SELECT 2, 5, 1, NULL UNION ALL SELECT 2, 12, 2, NULL
    UNION ALL SELECT 2, 6, 1, NULL UNION ALL SELECT 2, 13, 2, NULL
    UNION ALL SELECT 3, 2, 1, 1 UNION ALL SELECT 3, 2, 2, 1 UNION ALL SELECT 3, 9, 1, 2 UNION ALL SELECT 3, 16, 2, 2
    UNION ALL SELECT 3, 7, 1, 3 UNION ALL SELECT 3, 7, 2, 3 UNION ALL SELECT 3, 5, 1, NULL UNION ALL SELECT 3, 12, 2, NULL
    UNION ALL SELECT 3, 6, 1, NULL UNION ALL SELECT 3, 6, 2, NULL
    UNION ALL SELECT 4, 14, 1, 1 UNION ALL SELECT 4, 2, 2, 1 UNION ALL SELECT 4, 9, 1, 2 UNION ALL SELECT 4, 9, 2, 2
    UNION ALL SELECT 4, 10, 1, 3 UNION ALL SELECT 4, 7, 2, 3 UNION ALL SELECT 4, 5, 1, NULL UNION ALL SELECT 4, 5, 2, NULL
    UNION ALL SELECT 4, 12, 2, NULL UNION ALL SELECT 4, 6, 1, NULL UNION ALL SELECT 4, 13, 2, NULL
    UNION ALL SELECT 5, 2, 1, 1 UNION ALL SELECT 5, 14, 2, 1 UNION ALL SELECT 5, 9, 1, 2 UNION ALL SELECT 5, 16, 2, 2
    UNION ALL SELECT 5, 7, 1, 3 UNION ALL SELECT 5, 10, 2, 3 UNION ALL SELECT 5, 5, 1, NULL UNION ALL SELECT 5, 12, 2, NULL
    UNION ALL SELECT 5, 6, 1, NULL UNION ALL SELECT 5, 13, 2, NULL
    UNION ALL SELECT 6, 2, 1, 1 UNION ALL SELECT 6, 2, 2, 1 UNION ALL SELECT 6, 16, 1, 2 UNION ALL SELECT 6, 9, 2, 2
    UNION ALL SELECT 6, 7, 1, 3 UNION ALL SELECT 6, 7, 2, 3 UNION ALL SELECT 6, 12, 1, NULL UNION ALL SELECT 6, 5, 2, NULL
    UNION ALL SELECT 6, 13, 1, NULL UNION ALL SELECT 6, 6, 2, NULL
    -- Tuần này (thu 7..13: T2..CN, tự động bỏ qua hôm nay để không trùng)
    UNION ALL SELECT 7, 2, 1, 1 UNION ALL SELECT 7, 14, 2, 1 UNION ALL SELECT 7, 9, 1, 2 UNION ALL SELECT 7, 16, 2, 2
    UNION ALL SELECT 7, 10, 1, 3 UNION ALL SELECT 7, 7, 2, 3 UNION ALL SELECT 7, 5, 1, NULL UNION ALL SELECT 7, 12, 2, NULL
    UNION ALL SELECT 7, 6, 1, NULL UNION ALL SELECT 7, 13, 2, NULL
    UNION ALL SELECT 8, 2, 1, 1 UNION ALL SELECT 8, 2, 2, 1 UNION ALL SELECT 8, 16, 1, 2 UNION ALL SELECT 8, 9, 2, 2
    UNION ALL SELECT 8, 7, 1, 3 UNION ALL SELECT 8, 10, 2, 3 UNION ALL SELECT 8, 5, 1, NULL UNION ALL SELECT 8, 5, 2, NULL
    UNION ALL SELECT 8, 6, 1, NULL UNION ALL SELECT 8, 13, 2, NULL
    UNION ALL SELECT 9, 14, 1, 1 UNION ALL SELECT 9, 2, 2, 1 UNION ALL SELECT 9, 9, 1, 2 UNION ALL SELECT 9, 9, 2, 2
    UNION ALL SELECT 9, 10, 1, 3 UNION ALL SELECT 9, 7, 2, 3 UNION ALL SELECT 9, 12, 1, NULL UNION ALL SELECT 9, 5, 2, NULL
    UNION ALL SELECT 9, 13, 1, NULL UNION ALL SELECT 9, 6, 2, NULL
    UNION ALL SELECT 10, 2, 1, 1 UNION ALL SELECT 10, 14, 2, 1 UNION ALL SELECT 10, 9, 1, 2 UNION ALL SELECT 10, 16, 2, 2
    UNION ALL SELECT 10, 7, 1, 3 UNION ALL SELECT 10, 10, 2, 3 UNION ALL SELECT 10, 5, 1, NULL UNION ALL SELECT 10, 12, 2, NULL
    UNION ALL SELECT 10, 6, 1, NULL UNION ALL SELECT 10, 13, 2, NULL
    UNION ALL SELECT 11, 14, 1, 1 UNION ALL SELECT 11, 14, 2, 1 UNION ALL SELECT 11, 16, 1, 2 UNION ALL SELECT 11, 9, 2, 2
    UNION ALL SELECT 11, 7, 1, 3 UNION ALL SELECT 11, 7, 2, 3 UNION ALL SELECT 11, 5, 1, NULL UNION ALL SELECT 11, 12, 2, NULL
    UNION ALL SELECT 11, 6, 1, NULL UNION ALL SELECT 11, 13, 2, NULL
    UNION ALL SELECT 12, 2, 1, 1 UNION ALL SELECT 12, 2, 2, 1 UNION ALL SELECT 12, 14, 2, 1
    UNION ALL SELECT 12, 9, 1, 2 UNION ALL SELECT 12, 16, 2, 2 UNION ALL SELECT 12, 7, 1, 3 UNION ALL SELECT 12, 10, 2, 3
    UNION ALL SELECT 12, 5, 1, NULL UNION ALL SELECT 12, 12, 2, NULL UNION ALL SELECT 12, 6, 1, NULL UNION ALL SELECT 12, 13, 2, NULL
    -- Chủ nhật tuần này (thu 13): cố ý để trống Ca tối Tầng 2 và Dọn bàn Ca chiều để thử cảnh báo thiếu người
    UNION ALL SELECT 13, 2, 1, 1 UNION ALL SELECT 13, 14, 2, 1 UNION ALL SELECT 13, 9, 1, 2
    UNION ALL SELECT 13, 7, 1, 3 UNION ALL SELECT 13, 10, 2, 3 UNION ALL SELECT 13, 5, 1, NULL UNION ALL SELECT 13, 12, 2, NULL
    UNION ALL SELECT 13, 13, 2, NULL
  )
INSERT OR IGNORE INTO PhanCong (MaNV, MaCa, NgayLam, MaKV)
SELECT m.MaNV, m.MaCa, t.d, m.MaKV
FROM tuan t
JOIN lich_mau m ON m.thu = t.thu
WHERE t.d <> date('now', 'localtime');

-- Ghi chú bàn giao ca hôm nay (hiển thị trên màn hình /phuc-vu của người nhận)
INSERT INTO BanGiaoCa (MaBG, MaNVGiao, MaNVNhan, MaCa, NgayLam, ThoiGian, GhiChu) VALUES
  (1, 14, 2, 1, date('now', 'localtime'), datetime('now', 'localtime', '-42 minutes'),
   'Bàn 5 còn mực nướng sa tế đang làm, khách dặn ít cay. Quán tạm hết Ngao hấp sả từ đầu ca.' || char(10) || 'Bàn giao: Lượt 2 (bàn 5), Lượt 4 (bàn 2)'),
  (2, 16, 9, 1, date('now', 'localtime'), datetime('now', 'localtime', '-38 minutes'),
   'Bàn 18 khách đặt tiệc sinh nhật 9 người, dặn ra lẩu ếch sau khi ăn xong đồ nướng. Bàn 15+16 đủ 10 khách đoàn.' || char(10) || 'Bàn giao: Lượt 8 (bàn 15, 16), Lượt 10 (bàn 18)'),
  (3, 16, 7, 1, date('now', 'localtime'), datetime('now', 'localtime', '-34 minutes'),
   'Bàn 23+24 đã xử lý trả 2 đĩa chân gà nướng bị cháy, quản lý duyệt không tính tiền.' || char(10) || 'Bàn giao: Lượt 3 (bàn 23, 24)'),
  (4, 2, 14, 1, date('now', 'localtime'), datetime('now', 'localtime', '-26 minutes'),
   'Bàn 11 khách đã nhận đĩa tai lợn làm lại; bàn 12 đã thu đủ tiền, chờ thu ngân đóng bàn.' || char(10) || 'Bàn giao: Lượt 5 (bàn 11), Lượt 6 (bàn 12)');

-- ============================================================================
-- 4. THỰC ĐƠN: 8 danh mục, 40 món (39 đang bán, 1 hết món = Ngao hấp sả)
-- ============================================================================
INSERT INTO DanhMuc (MaDM, TenDM, ThuTu, NoiCheBien) VALUES
  (1, 'Bia hơi', 1, 'Quay'),
  (2, 'Bia chai, lon', 2, 'Quay'),
  (3, 'Nước uống', 3, 'Quay'),
  (4, 'Món nguội', 4, 'Bep'),
  (5, 'Món chiên', 5, 'Bep'),
  (6, 'Món nướng', 6, 'Bep'),
  (7, 'Món xào, hấp', 7, 'Bep'),
  (8, 'Lẩu', 8, 'Bep');

INSERT INTO MonAn (MaMon, TenMon, MaDM, DonGia, DonViTinh, ThoiGianCheBien, LaMonDacBiet, ConPhucVu) VALUES
  (1, 'Bia hơi cốc 0,5L', 1, 12000, 'cốc', 2, 0, 1),
  (2, 'Bia hơi ca 1L', 1, 24000, 'ca', 2, 0, 1),
  (3, 'Bia hơi ca 2L', 1, 45000, 'ca', 3, 0, 1),
  (4, 'Bia hơi tháp 3L', 1, 70000, 'tháp', 3, 1, 1),
  (5, 'Bia Hà Nội chai', 2, 18000, 'chai', 1, 0, 1),
  (6, 'Bia Trúc Bạch chai', 2, 22000, 'chai', 1, 0, 1),
  (7, 'Bia Tiger lon', 2, 22000, 'lon', 1, 0, 1),
  (8, 'Bia Heineken lon', 2, 25000, 'lon', 1, 0, 1),
  (9, 'Coca-Cola', 3, 15000, 'lon', 1, 0, 1),
  (10, '7Up', 3, 15000, 'lon', 1, 0, 1),
  (11, 'Nước suối', 3, 10000, 'chai', 1, 0, 1),
  (12, 'Trà đá', 3, 10000, 'ca', 1, 0, 1),
  (13, 'Nước chanh', 3, 20000, 'cốc', 3, 0, 1),
  (14, 'Lạc rang húng lìu', 4, 20000, 'đĩa', 5, 0, 1),
  (15, 'Lạc luộc', 4, 20000, 'đĩa', 5, 0, 1),
  (16, 'Nem chua Thanh Hóa', 4, 45000, 'đĩa', 5, 0, 1),
  (17, 'Nộm hoa chuối', 4, 55000, 'đĩa', 8, 0, 1),
  (18, 'Nộm bò khô', 4, 60000, 'đĩa', 8, 0, 1),
  (19, 'Dưa chuột chẻ', 4, 20000, 'đĩa', 3, 0, 1),
  (20, 'Tai lợn trộn thính', 4, 70000, 'đĩa', 8, 0, 1),
  (21, 'Đậu rán tẩm hành', 5, 30000, 'đĩa', 10, 0, 1),
  (22, 'Khoai tây chiên', 5, 40000, 'đĩa', 10, 0, 1),
  (23, 'Nem chua rán', 5, 55000, 'đĩa', 10, 0, 1),
  (24, 'Ngô chiên bơ', 5, 40000, 'đĩa', 12, 0, 1),
  (25, 'Chân gà chiên mắm', 5, 90000, 'đĩa', 15, 1, 1),
  (26, 'Cá chỉ vàng chiên', 5, 65000, 'đĩa', 8, 0, 1),
  (27, 'Mực nướng sa tế', 6, 150000, 'đĩa', 20, 1, 1),
  (28, 'Chân gà nướng', 6, 85000, 'đĩa', 20, 0, 1),
  (29, 'Nầm lợn nướng', 6, 120000, 'đĩa', 20, 0, 1),
  (30, 'Ba chỉ nướng', 6, 110000, 'đĩa', 18, 0, 1),
  (31, 'Mực khô nướng', 6, 130000, 'con', 10, 0, 1),
  (32, 'Rau muống xào tỏi', 7, 35000, 'đĩa', 7, 0, 1),
  (33, 'Ếch xào sả ớt', 7, 110000, 'đĩa', 15, 0, 1),
  (34, 'Ngao hấp sả', 7, 65000, 'bát', 12, 0, 0),
  (35, 'Lòng xào dưa', 7, 85000, 'đĩa', 12, 0, 1),
  (36, 'Bò xào cần tỏi', 7, 120000, 'đĩa', 12, 0, 1),
  (37, 'Mì xào bò', 7, 65000, 'đĩa', 12, 0, 1),
  (38, 'Lẩu riêu cua bắp bò', 8, 300000, 'nồi', 25, 1, 1),
  (39, 'Lẩu ếch măng cay', 8, 280000, 'nồi', 25, 0, 1),
  (40, 'Lẩu gà lá giang', 8, 320000, 'nồi', 25, 0, 1);

-- ============================================================================
-- 5. LƯỢT PHỤC VỤ & GÁN BÀN (26 lượt)
--   - Lượt 1–4: giữ nguyên cho kịch bản demo và 62 test tự động
--   - Lượt 5–16: thêm 10 lượt đang mở (tổng 13 lượt đang mở, 77 khách) + 2 lượt vừa đóng/bỏ về chờ dọn
--   - Lượt 17–19: 3 lượt đã đóng hôm nay (bàn đã dọn trống) cho Tổng kết ca & Báo cáo ngày
--   - Lượt 20–26: 7 lượt lịch sử (hôm qua, tuần này, tuần trước, tháng trước, quý trước) cho Báo cáo
-- ============================================================================
INSERT INTO LuotPhucVu (MaLuot, MaNV, SoKhach, GioVao, GioRa, TrangThai) VALUES
  -- 4 lượt gốc
  (1, 2, 3, datetime('now', 'localtime', '-150 minutes'), datetime('now', 'localtime', '-90 minutes'), 'DaDong'),
  (2, 2, 4, datetime('now', 'localtime', '-45 minutes'), NULL, 'DangPhucVu'),
  (3, 7, 8, datetime('now', 'localtime', '-60 minutes'), NULL, 'DangPhucVu'),
  (4, 2, 3, datetime('now', 'localtime', '-80 minutes'), NULL, 'ChoThanhToan'),
  -- Khu 1 thêm (phucvu6 = 14): bàn 11 đang phục vụ, bàn 12 đã thanh toán chờ đóng lượt
  (5, 14, 4, datetime('now', 'localtime', '-38 minutes'), NULL, 'DangPhucVu'),
  (6, 14, 5, datetime('now', 'localtime', '-88 minutes'), NULL, 'DaThanhToan'),
  -- Khu 2 (phucvu4 = 9, phucvu7 = 16): phủ đủ tình huống Tầng 2
  (7, 9, 3, datetime('now', 'localtime', '-68 minutes'), datetime('now', 'localtime', '-10 minutes'), 'BoVe'),
  (8, 9, 10, datetime('now', 'localtime', '-105 minutes'), NULL, 'ChoThanhToan'),
  (9, 9, 4, datetime('now', 'localtime', '-75 minutes'), NULL, 'DangPhucVu'),
  (10, 9, 9, datetime('now', 'localtime', '-50 minutes'), NULL, 'DangPhucVu'),
  (11, 16, 8, datetime('now', 'localtime', '-115 minutes'), datetime('now', 'localtime', '-7 minutes'), 'DaDong'),
  (12, 16, 6, datetime('now', 'localtime', '-90 minutes'), NULL, 'ChoThanhToan'),
  (13, 16, 10, datetime('now', 'localtime', '-95 minutes'), NULL, 'ChoThanhToan'),
  -- Khu 3 thêm (phucvu2 = 7): bàn 26 (vừa chuyển từ 30), bàn 27+28, bàn 29 chờ TT có sự cố mới
  (14, 7, 3, datetime('now', 'localtime', '-11 minutes'), NULL, 'DangPhucVu'),
  (15, 7, 7, datetime('now', 'localtime', '-55 minutes'), NULL, 'DangPhucVu'),
  (16, 7, 4, datetime('now', 'localtime', '-82 minutes'), NULL, 'ChoThanhToan'),
  -- 3 lượt đã đóng & dọn xong hôm nay (bàn 8, 9, 25 hiện Trống)
  (17, 2, 4, datetime('now', 'localtime', '-170 minutes'), datetime('now', 'localtime', '-53 minutes'), 'DaDong'),
  (18, 14, 6, datetime('now', 'localtime', '-145 minutes'), datetime('now', 'localtime', '-38 minutes'), 'DaDong'),
  (19, 7, 4, datetime('now', 'localtime', '-125 minutes'), datetime('now', 'localtime', '-23 minutes'), 'DaDong'),
  -- 7 lượt lịch sử các kỳ trước (hôm qua, 2 ngày, 4 ngày, tuần trước, nửa tháng, tháng trước, quý trước)
  (20, 9, 10, date('now', 'localtime', '-1 day') || ' 18:30:00', date('now', 'localtime', '-1 day') || ' 20:40:00', 'DaDong'),
  (21, 2, 10, date('now', 'localtime', '-2 days') || ' 19:00:00', date('now', 'localtime', '-2 days') || ' 21:20:00', 'DaDong'),
  (22, 14, 4, date('now', 'localtime', '-4 days') || ' 17:30:00', date('now', 'localtime', '-4 days') || ' 19:20:00', 'DaDong'),
  (23, 9, 10, date('now', 'localtime', '-8 days') || ' 18:45:00', date('now', 'localtime', '-8 days') || ' 21:00:00', 'DaDong'),
  (24, 16, 8, date('now', 'localtime', '-15 days') || ' 19:10:00', date('now', 'localtime', '-15 days') || ' 21:15:00', 'DaDong'),
  (25, 14, 6, date('now', 'localtime', '-35 days') || ' 18:40:00', date('now', 'localtime', '-35 days') || ' 20:50:00', 'DaDong'),
  (26, 2, 6, date('now', 'localtime', '-95 days') || ' 18:20:00', date('now', 'localtime', '-95 days') || ' 20:30:00', 'DaDong');

INSERT INTO LuotPhucVu_Ban (MaLuot, MaBan, TuLuc, DenLuc) VALUES
  -- 4 lượt gốc
  (1, 7, datetime('now', 'localtime', '-150 minutes'), datetime('now', 'localtime', '-90 minutes')),
  (2, 5, datetime('now', 'localtime', '-45 minutes'), NULL),
  (3, 23, datetime('now', 'localtime', '-60 minutes'), NULL),
  (3, 24, datetime('now', 'localtime', '-60 minutes'), NULL),
  (4, 2, datetime('now', 'localtime', '-80 minutes'), NULL),
  -- Khu 1 thêm
  (5, 11, datetime('now', 'localtime', '-38 minutes'), NULL),
  (6, 12, datetime('now', 'localtime', '-88 minutes'), NULL),
  -- Khu 2
  (7, 14, datetime('now', 'localtime', '-68 minutes'), datetime('now', 'localtime', '-10 minutes')),
  (8, 15, datetime('now', 'localtime', '-105 minutes'), NULL),
  (8, 16, datetime('now', 'localtime', '-105 minutes'), NULL),
  (9, 17, datetime('now', 'localtime', '-75 minutes'), NULL),
  (10, 18, datetime('now', 'localtime', '-50 minutes'), NULL),
  (11, 19, datetime('now', 'localtime', '-115 minutes'), datetime('now', 'localtime', '-7 minutes')),
  (11, 20, datetime('now', 'localtime', '-115 minutes'), datetime('now', 'localtime', '-7 minutes')),
  (12, 21, datetime('now', 'localtime', '-90 minutes'), NULL),
  (13, 22, datetime('now', 'localtime', '-95 minutes'), NULL),
  -- Khu 3 thêm (lượt 14 chuyển từ bàn 30 sang bàn 26 lúc -8 phút → bàn 30 chờ dọn)
  (14, 30, datetime('now', 'localtime', '-11 minutes'), datetime('now', 'localtime', '-8 minutes')),
  (14, 26, datetime('now', 'localtime', '-8 minutes'), NULL),
  (15, 27, datetime('now', 'localtime', '-55 minutes'), NULL),
  (15, 28, datetime('now', 'localtime', '-55 minutes'), NULL),
  (16, 29, datetime('now', 'localtime', '-82 minutes'), NULL),
  -- Đã đóng hôm nay
  (17, 8, datetime('now', 'localtime', '-170 minutes'), datetime('now', 'localtime', '-53 minutes')),
  (18, 9, datetime('now', 'localtime', '-145 minutes'), datetime('now', 'localtime', '-38 minutes')),
  (19, 25, datetime('now', 'localtime', '-125 minutes'), datetime('now', 'localtime', '-23 minutes')),
  -- Lịch sử các kỳ trước
  (20, 18, date('now', 'localtime', '-1 day') || ' 18:30:00', date('now', 'localtime', '-1 day') || ' 20:40:00'),
  (21, 3, date('now', 'localtime', '-2 days') || ' 19:00:00', date('now', 'localtime', '-2 days') || ' 21:20:00'),
  (21, 6, date('now', 'localtime', '-2 days') || ' 19:00:00', date('now', 'localtime', '-2 days') || ' 21:20:00'),
  (22, 11, date('now', 'localtime', '-4 days') || ' 17:30:00', date('now', 'localtime', '-4 days') || ' 19:20:00'),
  (23, 22, date('now', 'localtime', '-8 days') || ' 18:45:00', date('now', 'localtime', '-8 days') || ' 21:00:00'),
  (24, 15, date('now', 'localtime', '-15 days') || ' 19:10:00', date('now', 'localtime', '-15 days') || ' 21:15:00'),
  (24, 16, date('now', 'localtime', '-15 days') || ' 19:10:00', date('now', 'localtime', '-15 days') || ' 21:15:00'),
  (25, 12, date('now', 'localtime', '-35 days') || ' 18:40:00', date('now', 'localtime', '-35 days') || ' 20:50:00'),
  (26, 9, date('now', 'localtime', '-95 days') || ' 18:20:00', date('now', 'localtime', '-95 days') || ' 20:30:00');

-- ============================================================================
-- 6. PHIẾU ORDER & CHI TIẾT ORDER (DonGiaBan chốt lúc gọi, đủ cả 8 trạng thái)
-- ============================================================================
INSERT INTO PhieuOrder (MaOrder, MaLuot, MaNV, ThoiGian) VALUES
  -- 7 phiếu gốc (giữ nguyên mã 1..7)
  (1, 1, 2, datetime('now', 'localtime', '-148 minutes')),
  (2, 4, 2, datetime('now', 'localtime', '-78 minutes')),
  (3, 3, 7, datetime('now', 'localtime', '-58 minutes')),
  (4, 2, 2, datetime('now', 'localtime', '-43 minutes')),
  (5, 3, 7, datetime('now', 'localtime', '-25 minutes')),
  (6, 2, 2, datetime('now', 'localtime', '-12 minutes')),
  (7, 3, 7, datetime('now', 'localtime', '-3 minutes')),
  -- Lượt 5 (bàn 11): gọi ban đầu, phiếu làm lại từ quản lý, gọi thêm
  (8, 5, 14, datetime('now', 'localtime', '-36 minutes')),
  (9, 5, 1, datetime('now', 'localtime', '-20 minutes')),
  (10, 5, 14, datetime('now', 'localtime', '-14 minutes')),
  -- Lượt 6 (bàn 12, đã thanh toán chờ đóng)
  (11, 6, 14, datetime('now', 'localtime', '-85 minutes')),
  -- Lượt 7 (bàn 14, khách bỏ về)
  (12, 7, 9, datetime('now', 'localtime', '-65 minutes')),
  -- Lượt 8 (bàn 15+16, khách đoàn 10 người)
  (13, 8, 9, datetime('now', 'localtime', '-102 minutes')),
  (14, 8, 9, datetime('now', 'localtime', '-52 minutes')),
  -- Lượt 9 (bàn 17, gọi thêm khiến hủy HĐ tạm R11; phiếu 16 chờ >15p → mức ưu tiên 3)
  (15, 9, 9, datetime('now', 'localtime', '-72 minutes')),
  (16, 9, 9, datetime('now', 'localtime', '-17 minutes')),
  -- Lượt 10 (bàn 18, tiệc sinh nhật 9 người trên Tầng 2)
  (17, 10, 9, datetime('now', 'localtime', '-48 minutes')),
  (18, 10, 9, datetime('now', 'localtime', '-24 minutes')),
  (19, 10, 9, datetime('now', 'localtime', '-5 minutes')),
  -- Lượt 11 (bàn 19+20, đã đóng chờ dọn)
  (20, 11, 16, datetime('now', 'localtime', '-110 minutes')),
  -- Lượt 12 (bàn 21, đã thu 1 phần)
  (21, 12, 16, datetime('now', 'localtime', '-86 minutes')),
  -- Lượt 13 (bàn 22, 10 khách đoàn + quản lý chốt giảm 15%)
  (22, 13, 16, datetime('now', 'localtime', '-92 minutes')),
  -- Lượt 14 (bàn 26, vừa chuyển từ bàn 30, phiếu đầu ở quầy)
  (23, 14, 7, datetime('now', 'localtime', '-5 minutes')),
  -- Lượt 15 (bàn 27+28, ghép Vỉa hè sôi động)
  (24, 15, 7, datetime('now', 'localtime', '-52 minutes')),
  (25, 15, 7, datetime('now', 'localtime', '-22 minutes')),
  -- Lượt 16 (bàn 29, chờ TT có sự cố mới)
  (26, 16, 7, datetime('now', 'localtime', '-79 minutes')),
  -- Lượt 17–19 (đã đóng hôm nay)
  (27, 17, 2, datetime('now', 'localtime', '-167 minutes')),
  (28, 18, 14, datetime('now', 'localtime', '-142 minutes')),
  (29, 19, 7, datetime('now', 'localtime', '-122 minutes')),
  -- Lượt 20–26 (lịch sử các kỳ trước)
  (30, 20, 9, date('now', 'localtime', '-1 day') || ' 18:35:00'),
  (31, 21, 2, date('now', 'localtime', '-2 days') || ' 19:05:00'),
  (32, 22, 14, date('now', 'localtime', '-4 days') || ' 17:35:00'),
  (33, 23, 9, date('now', 'localtime', '-8 days') || ' 18:50:00'),
  (34, 24, 16, date('now', 'localtime', '-15 days') || ' 19:15:00'),
  (35, 25, 14, date('now', 'localtime', '-35 days') || ' 18:45:00'),
  (36, 26, 2, date('now', 'localtime', '-95 days') || ' 18:25:00');

INSERT INTO ChiTietOrder (MaOrder, STT, MaMon, SoLuong, DonGiaBan, GhiChu, NoiCheBien, TrangThai, LyDo) VALUES
  -- Phiếu 1–7 gốc (18 dòng — giữ nguyên hoàn toàn)
  (1, 1, 1, 6, 12000, NULL, 'Quay', 'DaPhucVu', NULL),
  (1, 2, 14, 1, 20000, NULL, 'Bep', 'DaPhucVu', NULL),
  (2, 1, 1, 4, 12000, NULL, 'Quay', 'DaPhucVu', NULL),
  (2, 2, 18, 1, 60000, 'ít cay', 'Bep', 'DaPhucVu', NULL),
  (2, 3, 36, 1, 120000, NULL, 'Bep', 'DaPhucVu', NULL),
  (3, 1, 4, 1, 70000, NULL, 'Quay', 'DaPhucVu', NULL),
  (3, 2, 28, 2, 85000, NULL, 'Bep', 'TraLai', 'Nướng bị cháy'),
  (4, 1, 1, 6, 12000, NULL, 'Quay', 'DaPhucVu', NULL),
  (4, 2, 14, 1, 20000, NULL, 'Bep', 'DaPhucVu', NULL),
  (4, 3, 27, 1, 150000, 'ít cay', 'Bep', 'DangChuanBi', NULL),
  (5, 1, 2, 2, 24000, NULL, 'Quay', 'DaPhucVu', NULL),
  (5, 2, 38, 1, 300000, NULL, 'Bep', 'DangChuanBi', NULL),
  (6, 1, 3, 1, 45000, NULL, 'Quay', 'SanSang', NULL),
  (6, 2, 21, 1, 30000, NULL, 'Bep', 'DaDat', NULL),
  (6, 3, 23, 1, 55000, NULL, 'Bep', 'ChoHuy', 'Khách đổi ý'),
  (6, 4, 22, 1, 40000, NULL, 'Bep', 'DaHuy', 'Gọi nhầm'),
  (6, 5, 34, 1, 65000, NULL, 'Bep', 'KhongPhucVu', 'Hết ngao'),
  (7, 1, 12, 2, 10000, 'nhiều đá', 'Quay', 'DaDat', NULL),
  -- Lượt 5 (bàn 11, tạm tính 356.000đ)
  (8, 1, 2, 2, 24000, NULL, 'Quay', 'DaPhucVu', NULL),
  (8, 2, 14, 1, 20000, NULL, 'Bep', 'DaPhucVu', NULL),
  (8, 3, 20, 1, 70000, NULL, 'Bep', 'TraLai', 'Sự cố: Tai lợn trộn thính quá mặn'),
  (9, 1, 20, 1, 70000, 'Làm lại do sự cố', 'Bep', 'DaPhucVu', NULL),
  (10, 1, 26, 1, 65000, NULL, 'Bep', 'SanSang', NULL),
  (10, 2, 35, 1, 85000, 'ít mỡ', 'Bep', 'DangChuanBi', NULL),
  (10, 3, 1, 4, 12000, NULL, 'Quay', 'DaDat', NULL),
  (10, 4, 13, 1, 20000, 'không đá', 'Quay', 'DaDat', NULL),
  -- Lượt 6 (bàn 12, đã thanh toán 545.000đ chờ đóng)
  (11, 1, 3, 2, 45000, NULL, 'Quay', 'DaPhucVu', NULL),
  (11, 2, 16, 1, 45000, NULL, 'Bep', 'DaPhucVu', NULL),
  (11, 3, 30, 1, 110000, NULL, 'Bep', 'DaPhucVu', NULL),
  (11, 4, 38, 1, 300000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 7 (bàn 14, khách bỏ về: thất thoát 103.000đ, hủy 1 món)
  (12, 1, 1, 4, 12000, NULL, 'Quay', 'DaPhucVu', NULL),
  (12, 2, 19, 1, 20000, NULL, 'Bep', 'DaPhucVu', NULL),
  (12, 3, 32, 1, 35000, NULL, 'Bep', 'DaPhucVu', NULL),
  (12, 4, 31, 1, 130000, NULL, 'Bep', 'DaHuy', 'Khách bỏ về: Khách say rời quán lúc đông khách'),
  -- Lượt 8 (bàn 15+16, khách đoàn 10 khách, tạm tính 1.210.000đ)
  (13, 1, 4, 2, 70000, NULL, 'Quay', 'DaPhucVu', NULL),
  (13, 2, 16, 2, 45000, NULL, 'Bep', 'DaPhucVu', NULL),
  (13, 3, 30, 2, 110000, NULL, 'Bep', 'DaPhucVu', NULL),
  (13, 4, 40, 2, 320000, NULL, 'Bep', 'DaPhucVu', NULL),
  (14, 1, 9, 4, 15000, NULL, 'Quay', 'DaPhucVu', NULL),
  (14, 2, 21, 2, 30000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 9 (bàn 17, R11 đã hủy HĐ tạm 258.000đ vì gọi thêm; tạm tính mới 317.000đ)
  (15, 1, 2, 2, 24000, NULL, 'Quay', 'DaPhucVu', NULL),
  (15, 2, 17, 1, 55000, NULL, 'Bep', 'DaPhucVu', NULL),
  (15, 3, 25, 1, 90000, NULL, 'Bep', 'DaPhucVu', NULL),
  (15, 4, 37, 1, 65000, NULL, 'Bep', 'DaPhucVu', NULL),
  (16, 1, 2, 1, 24000, NULL, 'Quay', 'DaDat', NULL),
  (16, 2, 32, 1, 35000, 'nhiều tỏi', 'Bep', 'DaDat', NULL),
  -- Lượt 10 (bàn 18, 9 khách, tạm tính 1.310.000đ; bếp từng từ chối hủy lẩu ếch)
  (17, 1, 4, 1, 70000, NULL, 'Quay', 'DaPhucVu', NULL),
  (17, 2, 15, 2, 20000, NULL, 'Bep', 'DaPhucVu', NULL),
  (17, 3, 18, 1, 60000, NULL, 'Bep', 'DaPhucVu', NULL),
  (17, 4, 29, 2, 120000, 'nướng kỹ', 'Bep', 'SanSang', NULL),
  (18, 1, 39, 2, 280000, 'ít cay cho 1 nồi', 'Bep', 'DangChuanBi', NULL),
  (18, 2, 22, 2, 40000, NULL, 'Bep', 'DaDat', NULL),
  (18, 3, 24, 1, 40000, NULL, 'Bep', 'DaDat', NULL),
  (18, 4, 4, 1, 70000, NULL, 'Quay', 'SanSang', NULL),
  (19, 1, 8, 6, 25000, 'ướp lạnh', 'Quay', 'DaDat', NULL),
  -- Lượt 11 (bàn 19+20, đã đóng chờ dọn, 785.000đ)
  (20, 1, 4, 1, 70000, NULL, 'Quay', 'DaPhucVu', NULL),
  (20, 2, 3, 2, 45000, NULL, 'Quay', 'DaPhucVu', NULL),
  (20, 3, 25, 1, 90000, NULL, 'Bep', 'DaPhucVu', NULL),
  (20, 4, 27, 1, 150000, NULL, 'Bep', 'DaPhucVu', NULL),
  (20, 5, 38, 1, 300000, NULL, 'Bep', 'DaPhucVu', NULL),
  (20, 6, 35, 1, 85000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 12 (bàn 21, đã thu một phần 300.000đ / 648.000đ)
  (21, 1, 3, 2, 45000, NULL, 'Quay', 'DaPhucVu', NULL),
  (21, 2, 6, 4, 22000, NULL, 'Quay', 'DaPhucVu', NULL),
  (21, 3, 20, 1, 70000, NULL, 'Bep', 'DaPhucVu', NULL),
  (21, 4, 36, 1, 120000, NULL, 'Bep', 'DaPhucVu', NULL),
  (21, 5, 39, 1, 280000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 13 (bàn 22, 10 khách đoàn + quản lý chốt giảm 15%, tạm tính 1.208.000đ)
  (22, 1, 4, 2, 70000, NULL, 'Quay', 'DaPhucVu', NULL),
  (22, 2, 5, 6, 18000, NULL, 'Quay', 'DaPhucVu', NULL),
  (22, 3, 14, 2, 20000, NULL, 'Bep', 'DaPhucVu', NULL),
  (22, 4, 29, 2, 120000, NULL, 'Bep', 'DaPhucVu', NULL),
  (22, 5, 38, 2, 300000, NULL, 'Bep', 'DaPhucVu', NULL),
  (22, 6, 10, 4, 15000, NULL, 'Quay', 'DaPhucVu', NULL),
  (22, 7, 11, 2, 10000, NULL, 'Quay', 'DaPhucVu', NULL),
  -- Lượt 14 (bàn 26, vừa chuyển từ bàn 30, phiếu đầu ở quầy, tạm tính 143.000đ)
  (23, 1, 1, 4, 12000, NULL, 'Quay', 'DaDat', NULL),
  (23, 2, 9, 2, 15000, 'nhiều đá', 'Quay', 'DaDat', NULL),
  (23, 3, 15, 1, 20000, NULL, 'Bep', 'DaDat', NULL),
  (23, 4, 16, 1, 45000, NULL, 'Bep', 'DaDat', NULL),
  -- Lượt 15 (bàn 27+28, ghép Vỉa hè, tạm tính 658.000đ; có ChoHuy ở cả Bếp và Quầy)
  (24, 1, 3, 2, 45000, NULL, 'Quay', 'DaPhucVu', NULL),
  (24, 2, 19, 2, 20000, NULL, 'Bep', 'DaPhucVu', NULL),
  (24, 3, 30, 1, 110000, NULL, 'Bep', 'DaPhucVu', NULL),
  (24, 4, 31, 1, 130000, NULL, 'Bep', 'DaHuy', 'Khách đổi sang món xào'),
  (25, 1, 25, 1, 90000, NULL, 'Bep', 'SanSang', NULL),
  (25, 2, 7, 4, 22000, NULL, 'Quay', 'SanSang', NULL),
  (25, 3, 36, 2, 120000, 'không hành', 'Bep', 'DangChuanBi', NULL),
  (25, 4, 33, 1, 110000, NULL, 'Bep', 'ChoHuy', 'Chờ lâu quá'),
  (25, 5, 4, 1, 70000, NULL, 'Quay', 'ChoHuy', 'Khách đổi sang ca 2L'),
  -- Lượt 16 (bàn 29, chờ TT có sự cố mới, tạm tính 297.000đ)
  (26, 1, 2, 3, 24000, NULL, 'Quay', 'DaPhucVu', NULL),
  (26, 2, 17, 1, 55000, NULL, 'Bep', 'DaPhucVu', NULL),
  (26, 3, 28, 1, 85000, NULL, 'Bep', 'DaPhucVu', NULL),
  (26, 4, 35, 1, 85000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 17 (bàn 8, đã đóng hôm nay, 476.000đ)
  (27, 1, 1, 8, 12000, NULL, 'Quay', 'DaPhucVu', NULL),
  (27, 2, 14, 1, 20000, NULL, 'Bep', 'DaPhucVu', NULL),
  (27, 3, 23, 1, 55000, NULL, 'Bep', 'DaPhucVu', NULL),
  (27, 4, 31, 1, 130000, NULL, 'Bep', 'DaPhucVu', NULL),
  (27, 5, 33, 1, 110000, NULL, 'Bep', 'DaPhucVu', NULL),
  (27, 6, 37, 1, 65000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 18 (bàn 9, đã đóng hôm nay, 720.000đ giảm 5% = 684.000đ)
  (28, 1, 4, 1, 70000, NULL, 'Quay', 'DaPhucVu', NULL),
  (28, 2, 8, 4, 25000, NULL, 'Quay', 'DaPhucVu', NULL),
  (28, 3, 16, 1, 45000, NULL, 'Bep', 'DaPhucVu', NULL),
  (28, 4, 27, 1, 150000, NULL, 'Bep', 'DaPhucVu', NULL),
  (28, 5, 40, 1, 320000, NULL, 'Bep', 'DaPhucVu', NULL),
  (28, 6, 32, 1, 35000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 19 (bàn 25, đã đóng hôm nay, 364.000đ)
  (29, 1, 2, 3, 24000, NULL, 'Quay', 'DaPhucVu', NULL),
  (29, 2, 5, 4, 18000, NULL, 'Quay', 'DaPhucVu', NULL),
  (29, 3, 20, 1, 70000, NULL, 'Bep', 'DaPhucVu', NULL),
  (29, 4, 26, 1, 65000, NULL, 'Bep', 'DaPhucVu', NULL),
  (29, 5, 28, 1, 85000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 20 (hôm qua, bàn 18, 10 khách, 1.500.000đ giảm 5% = 1.425.000đ)
  (30, 1, 4, 3, 70000, NULL, 'Quay', 'DaPhucVu', NULL),
  (30, 2, 27, 2, 150000, NULL, 'Bep', 'DaPhucVu', NULL),
  (30, 3, 29, 2, 120000, NULL, 'Bep', 'DaPhucVu', NULL),
  (30, 4, 38, 2, 300000, NULL, 'Bep', 'DaPhucVu', NULL),
  (30, 5, 23, 2, 55000, NULL, 'Bep', 'DaPhucVu', NULL),
  (30, 6, 14, 2, 20000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 21 (2 ngày trước, bàn 3+6, 10 khách, 1.200.000đ giảm 5% = 1.140.000đ)
  (31, 1, 1, 10, 12000, NULL, 'Quay', 'DaPhucVu', NULL),
  (31, 2, 3, 2, 45000, NULL, 'Quay', 'DaPhucVu', NULL),
  (31, 3, 25, 2, 90000, NULL, 'Bep', 'DaPhucVu', NULL),
  (31, 4, 30, 2, 110000, NULL, 'Bep', 'DaPhucVu', NULL),
  (31, 5, 39, 2, 280000, NULL, 'Bep', 'DaPhucVu', NULL),
  (31, 6, 22, 1, 40000, NULL, 'Bep', 'DaHuy', 'Khách gọi nhầm'),
  (31, 7, 21, 1, 30000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 22 (4 ngày trước, bàn 11, 4 khách, 411.000đ)
  (32, 1, 2, 4, 24000, NULL, 'Quay', 'DaPhucVu', NULL),
  (32, 2, 8, 4, 25000, NULL, 'Quay', 'DaPhucVu', NULL),
  (32, 3, 18, 1, 60000, NULL, 'Bep', 'DaPhucVu', NULL),
  (32, 4, 36, 1, 120000, NULL, 'Bep', 'DaPhucVu', NULL),
  (32, 5, 28, 1, 85000, NULL, 'Bep', 'TraLai', 'Sự cố: Nướng chưa chín kỹ'),
  (32, 6, 32, 1, 35000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 23 (8 ngày trước - tuần trước, bàn 22, 10 khách, 1.400.000đ giảm 5% = 1.330.000đ)
  (33, 1, 4, 3, 70000, NULL, 'Quay', 'DaPhucVu', NULL),
  (33, 2, 7, 5, 22000, NULL, 'Quay', 'DaPhucVu', NULL),
  (33, 3, 20, 2, 70000, NULL, 'Bep', 'DaPhucVu', NULL),
  (33, 4, 31, 2, 130000, NULL, 'Bep', 'DaPhucVu', NULL),
  (33, 5, 40, 2, 320000, NULL, 'Bep', 'DaPhucVu', NULL),
  (33, 6, 24, 1, 40000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 24 (15 ngày trước, bàn 15+16, 8 khách, 910.000đ)
  (34, 1, 3, 4, 45000, NULL, 'Quay', 'DaPhucVu', NULL),
  (34, 2, 16, 2, 45000, NULL, 'Bep', 'DaPhucVu', NULL),
  (34, 3, 27, 2, 150000, NULL, 'Bep', 'DaPhucVu', NULL),
  (34, 4, 38, 1, 300000, NULL, 'Bep', 'DaPhucVu', NULL),
  (34, 5, 34, 1, 65000, NULL, 'Bep', 'KhongPhucVu', 'Hết ngao'),
  (34, 6, 14, 2, 20000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 25 (35 ngày trước - tháng trước, bàn 12, 6 khách, 820.000đ)
  (35, 1, 1, 10, 12000, NULL, 'Quay', 'DaPhucVu', NULL),
  (35, 2, 6, 5, 22000, NULL, 'Quay', 'DaPhucVu', NULL),
  (35, 3, 25, 1, 90000, NULL, 'Bep', 'DaPhucVu', NULL),
  (35, 4, 33, 2, 110000, NULL, 'Bep', 'DaPhucVu', NULL),
  (35, 5, 39, 1, 280000, NULL, 'Bep', 'DaPhucVu', NULL),
  -- Lượt 26 (95 ngày trước - quý trước, bàn 9, 6 khách, 830.000đ)
  (36, 1, 2, 5, 24000, NULL, 'Quay', 'DaPhucVu', NULL),
  (36, 2, 29, 2, 120000, NULL, 'Bep', 'DaPhucVu', NULL),
  (36, 3, 35, 2, 85000, NULL, 'Bep', 'DaPhucVu', NULL),
  (36, 4, 38, 1, 300000, NULL, 'Bep', 'DaPhucVu', NULL);

-- ============================================================================
-- 7. LỊCH SỬ TRẠNG THÁI MÓN (đầy đủ chuỗi chuyển trạng thái cho mọi dòng ChiTietOrder)
-- ============================================================================
INSERT INTO LichSuTrangThaiMon (MaOrder, STT, TrangThaiCu, TrangThaiMoi, ThoiDiem, MaNV, LyDo) VALUES
  -- Phiếu 1–7 gốc (giữ nguyên hoàn toàn)
  (1, 1, NULL, 'DaDat', datetime('now', 'localtime', '-148 minutes'), 2, NULL),
  (1, 1, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-111 minutes'), 4, NULL),
  (1, 1, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-74 minutes'), 4, NULL),
  (1, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-37 minutes'), 2, NULL),
  (1, 2, NULL, 'DaDat', datetime('now', 'localtime', '-148 minutes'), 2, NULL),
  (1, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-111 minutes'), 3, NULL),
  (1, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-74 minutes'), 3, NULL),
  (1, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-37 minutes'), 2, NULL),
  (2, 1, NULL, 'DaDat', datetime('now', 'localtime', '-78 minutes'), 2, NULL),
  (2, 1, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-59 minutes'), 4, NULL),
  (2, 1, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-39 minutes'), 4, NULL),
  (2, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-20 minutes'), 2, NULL),
  (2, 2, NULL, 'DaDat', datetime('now', 'localtime', '-78 minutes'), 2, NULL),
  (2, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-59 minutes'), 3, NULL),
  (2, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-39 minutes'), 3, NULL),
  (2, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-20 minutes'), 2, NULL),
  (2, 3, NULL, 'DaDat', datetime('now', 'localtime', '-78 minutes'), 2, NULL),
  (2, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-59 minutes'), 3, NULL),
  (2, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-39 minutes'), 3, NULL),
  (2, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-20 minutes'), 2, NULL),
  (3, 1, NULL, 'DaDat', datetime('now', 'localtime', '-58 minutes'), 7, NULL),
  (3, 1, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-44 minutes'), 4, NULL),
  (3, 1, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-29 minutes'), 4, NULL),
  (3, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-15 minutes'), 7, NULL),
  (3, 2, NULL, 'DaDat', datetime('now', 'localtime', '-58 minutes'), 7, NULL),
  (3, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-47 minutes'), 3, NULL),
  (3, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-35 minutes'), 3, NULL),
  (3, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-24 minutes'), 7, NULL),
  (3, 2, 'DaPhucVu', 'TraLai', datetime('now', 'localtime', '-12 minutes'), 1, 'Nướng bị cháy'),
  (4, 1, NULL, 'DaDat', datetime('now', 'localtime', '-43 minutes'), 2, NULL),
  (4, 1, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-33 minutes'), 4, NULL),
  (4, 1, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-22 minutes'), 4, NULL),
  (4, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-11 minutes'), 2, NULL),
  (4, 2, NULL, 'DaDat', datetime('now', 'localtime', '-43 minutes'), 2, NULL),
  (4, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-33 minutes'), 3, NULL),
  (4, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-22 minutes'), 3, NULL),
  (4, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-11 minutes'), 2, NULL),
  (4, 3, NULL, 'DaDat', datetime('now', 'localtime', '-43 minutes'), 2, NULL),
  (4, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-22 minutes'), 3, NULL),
  (5, 1, NULL, 'DaDat', datetime('now', 'localtime', '-25 minutes'), 7, NULL),
  (5, 1, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-19 minutes'), 4, NULL),
  (5, 1, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-13 minutes'), 4, NULL),
  (5, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-7 minutes'), 7, NULL),
  (5, 2, NULL, 'DaDat', datetime('now', 'localtime', '-25 minutes'), 7, NULL),
  (5, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-13 minutes'), 3, NULL),
  (6, 1, NULL, 'DaDat', datetime('now', 'localtime', '-12 minutes'), 2, NULL),
  (6, 1, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-8 minutes'), 4, NULL),
  (6, 1, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-4 minutes'), 4, NULL),
  (6, 2, NULL, 'DaDat', datetime('now', 'localtime', '-12 minutes'), 2, NULL),
  (6, 3, NULL, 'DaDat', datetime('now', 'localtime', '-12 minutes'), 2, NULL),
  (6, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-8 minutes'), 3, NULL),
  (6, 3, 'DangChuanBi', 'ChoHuy', datetime('now', 'localtime', '-4 minutes'), 2, 'Khách đổi ý'),
  (6, 4, NULL, 'DaDat', datetime('now', 'localtime', '-12 minutes'), 2, NULL),
  (6, 4, 'DaDat', 'DaHuy', datetime('now', 'localtime', '-6 minutes'), 2, 'Gọi nhầm'),
  (6, 5, NULL, 'DaDat', datetime('now', 'localtime', '-12 minutes'), 2, NULL),
  (6, 5, 'DaDat', 'KhongPhucVu', datetime('now', 'localtime', '-6 minutes'), 3, 'Hết ngao'),
  (7, 1, NULL, 'DaDat', datetime('now', 'localtime', '-3 minutes'), 7, NULL),
  -- Phiếu 8–10 (Lượt 5, bàn 11)
  (8, 1, NULL, 'DaDat', datetime('now', 'localtime', '-36 minutes'), 14, NULL),
  (8, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-34 minutes'), 15, NULL),
  (8, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-32 minutes'), 14, NULL),
  (8, 2, NULL, 'DaDat', datetime('now', 'localtime', '-36 minutes'), 14, NULL),
  (8, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-35 minutes'), 11, NULL),
  (8, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-31 minutes'), 11, NULL),
  (8, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-30 minutes'), 14, NULL),
  (8, 3, NULL, 'DaDat', datetime('now', 'localtime', '-36 minutes'), 14, NULL),
  (8, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-33 minutes'), 11, NULL),
  (8, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-28 minutes'), 11, NULL),
  (8, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-26 minutes'), 14, NULL),
  (8, 3, 'DaPhucVu', 'TraLai', datetime('now', 'localtime', '-20 minutes'), 1, 'Sự cố: Tai lợn trộn thính quá mặn'),
  (9, 1, NULL, 'DaDat', datetime('now', 'localtime', '-20 minutes'), 1, 'Làm lại do sự cố'),
  (9, 1, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-19 minutes'), 11, NULL),
  (9, 1, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-13 minutes'), 11, NULL),
  (9, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-11 minutes'), 14, NULL),
  (10, 1, NULL, 'DaDat', datetime('now', 'localtime', '-14 minutes'), 14, NULL),
  (10, 1, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-11 minutes'), 11, NULL),
  (10, 1, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-2 minutes'), 11, NULL),
  (10, 2, NULL, 'DaDat', datetime('now', 'localtime', '-14 minutes'), 14, NULL),
  (10, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-8 minutes'), 11, NULL),
  (10, 3, NULL, 'DaDat', datetime('now', 'localtime', '-14 minutes'), 14, NULL),
  (10, 4, NULL, 'DaDat', datetime('now', 'localtime', '-14 minutes'), 14, NULL),
  -- Phiếu 11 (Lượt 6, bàn 12)
  (11, 1, NULL, 'DaDat', datetime('now', 'localtime', '-85 minutes'), 14, NULL),
  (11, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-82 minutes'), 4, NULL),
  (11, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-80 minutes'), 14, NULL),
  (11, 2, NULL, 'DaDat', datetime('now', 'localtime', '-85 minutes'), 14, NULL),
  (11, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-83 minutes'), 3, NULL),
  (11, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-78 minutes'), 3, NULL),
  (11, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-76 minutes'), 14, NULL),
  (11, 3, NULL, 'DaDat', datetime('now', 'localtime', '-85 minutes'), 14, NULL),
  (11, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-80 minutes'), 11, NULL),
  (11, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-64 minutes'), 11, NULL),
  (11, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-62 minutes'), 14, NULL),
  (11, 4, NULL, 'DaDat', datetime('now', 'localtime', '-85 minutes'), 14, NULL),
  (11, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-75 minutes'), 3, NULL),
  (11, 4, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-52 minutes'), 3, NULL),
  (11, 4, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-50 minutes'), 14, NULL),
  -- Phiếu 12 (Lượt 7, bàn 14 - khách bỏ về)
  (12, 1, NULL, 'DaDat', datetime('now', 'localtime', '-65 minutes'), 9, NULL),
  (12, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-62 minutes'), 15, NULL),
  (12, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-60 minutes'), 9, NULL),
  (12, 2, NULL, 'DaDat', datetime('now', 'localtime', '-65 minutes'), 9, NULL),
  (12, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-63 minutes'), 3, NULL),
  (12, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-59 minutes'), 3, NULL),
  (12, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-58 minutes'), 9, NULL),
  (12, 3, NULL, 'DaDat', datetime('now', 'localtime', '-65 minutes'), 9, NULL),
  (12, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-60 minutes'), 11, NULL),
  (12, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-53 minutes'), 11, NULL),
  (12, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-51 minutes'), 9, NULL),
  (12, 4, NULL, 'DaDat', datetime('now', 'localtime', '-65 minutes'), 9, NULL),
  (12, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-20 minutes'), 3, NULL),
  (12, 4, 'DangChuanBi', 'DaHuy', datetime('now', 'localtime', '-10 minutes'), 1, 'Khách bỏ về: Khách say rời quán lúc đông khách'),
  -- Phiếu 13–14 (Lượt 8, bàn 15+16, khách đoàn)
  (13, 1, NULL, 'DaDat', datetime('now', 'localtime', '-102 minutes'), 9, NULL),
  (13, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-99 minutes'), 4, NULL),
  (13, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-97 minutes'), 9, NULL),
  (13, 2, NULL, 'DaDat', datetime('now', 'localtime', '-102 minutes'), 9, NULL),
  (13, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-100 minutes'), 3, NULL),
  (13, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-94 minutes'), 3, NULL),
  (13, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-92 minutes'), 9, NULL),
  (13, 3, NULL, 'DaDat', datetime('now', 'localtime', '-102 minutes'), 9, NULL),
  (13, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-96 minutes'), 11, NULL),
  (13, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-76 minutes'), 11, NULL),
  (13, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-74 minutes'), 9, NULL),
  (13, 4, NULL, 'DaDat', datetime('now', 'localtime', '-102 minutes'), 9, NULL),
  (13, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-90 minutes'), 3, NULL),
  (13, 4, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-62 minutes'), 3, NULL),
  (13, 4, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-60 minutes'), 9, NULL),
  (14, 1, NULL, 'DaDat', datetime('now', 'localtime', '-52 minutes'), 9, NULL),
  (14, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-50 minutes'), 15, NULL),
  (14, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-48 minutes'), 9, NULL),
  (14, 2, NULL, 'DaDat', datetime('now', 'localtime', '-52 minutes'), 9, NULL),
  (14, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-49 minutes'), 11, NULL),
  (14, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-38 minutes'), 11, NULL),
  (14, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-36 minutes'), 9, NULL),
  -- Phiếu 15–16 (Lượt 9, bàn 17 - mở lại bàn sau khi hủy HĐ tạm)
  (15, 1, NULL, 'DaDat', datetime('now', 'localtime', '-72 minutes'), 9, NULL),
  (15, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-70 minutes'), 4, NULL),
  (15, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-68 minutes'), 9, NULL),
  (15, 2, NULL, 'DaDat', datetime('now', 'localtime', '-72 minutes'), 9, NULL),
  (15, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-69 minutes'), 3, NULL),
  (15, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-61 minutes'), 3, NULL),
  (15, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-59 minutes'), 9, NULL),
  (15, 3, NULL, 'DaDat', datetime('now', 'localtime', '-72 minutes'), 9, NULL),
  (15, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-67 minutes'), 11, NULL),
  (15, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-52 minutes'), 11, NULL),
  (15, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-50 minutes'), 9, NULL),
  (15, 4, NULL, 'DaDat', datetime('now', 'localtime', '-72 minutes'), 9, NULL),
  (15, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-65 minutes'), 3, NULL),
  (15, 4, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-54 minutes'), 3, NULL),
  (15, 4, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-52 minutes'), 9, NULL),
  (16, 1, NULL, 'DaDat', datetime('now', 'localtime', '-17 minutes'), 9, NULL),
  (16, 2, NULL, 'DaDat', datetime('now', 'localtime', '-17 minutes'), 9, NULL),
  -- Phiếu 17–19 (Lượt 10, bàn 18: có SanSang, có từ chối hủy ChoHuy->DangChuanBi, có chờ lâu)
  (17, 1, NULL, 'DaDat', datetime('now', 'localtime', '-48 minutes'), 9, NULL),
  (17, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-45 minutes'), 15, NULL),
  (17, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-43 minutes'), 9, NULL),
  (17, 2, NULL, 'DaDat', datetime('now', 'localtime', '-48 minutes'), 9, NULL),
  (17, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-46 minutes'), 3, NULL),
  (17, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-41 minutes'), 3, NULL),
  (17, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-39 minutes'), 9, NULL),
  (17, 3, NULL, 'DaDat', datetime('now', 'localtime', '-48 minutes'), 9, NULL),
  (17, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-45 minutes'), 11, NULL),
  (17, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-36 minutes'), 11, NULL),
  (17, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-34 minutes'), 9, NULL),
  (17, 4, NULL, 'DaDat', datetime('now', 'localtime', '-48 minutes'), 9, NULL),
  (17, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-25 minutes'), 3, NULL),
  (17, 4, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-3 minutes'), 3, NULL),
  (18, 1, NULL, 'DaDat', datetime('now', 'localtime', '-24 minutes'), 9, NULL),
  (18, 1, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-18 minutes'), 11, NULL),
  (18, 1, 'DangChuanBi', 'ChoHuy', datetime('now', 'localtime', '-12 minutes'), 9, 'Khách sợ đợi lâu'),
  (18, 1, 'ChoHuy', 'DangChuanBi', datetime('now', 'localtime', '-10 minutes'), 11, 'Từ chối hủy: Đã làm gần xong'),
  (18, 2, NULL, 'DaDat', datetime('now', 'localtime', '-24 minutes'), 9, NULL),
  (18, 3, NULL, 'DaDat', datetime('now', 'localtime', '-24 minutes'), 9, NULL),
  (18, 4, NULL, 'DaDat', datetime('now', 'localtime', '-24 minutes'), 9, NULL),
  (18, 4, 'DaDat', 'SanSang', datetime('now', 'localtime', '-2 minutes'), 15, NULL),
  (19, 1, NULL, 'DaDat', datetime('now', 'localtime', '-5 minutes'), 9, NULL),
  -- Phiếu 20 (Lượt 11, bàn 19+20, đã đóng chờ dọn)
  (20, 1, NULL, 'DaDat', datetime('now', 'localtime', '-110 minutes'), 16, NULL),
  (20, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-107 minutes'), 4, NULL),
  (20, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-105 minutes'), 16, NULL),
  (20, 2, NULL, 'DaDat', datetime('now', 'localtime', '-110 minutes'), 16, NULL),
  (20, 2, 'DaDat', 'SanSang', datetime('now', 'localtime', '-106 minutes'), 4, NULL),
  (20, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-104 minutes'), 16, NULL),
  (20, 3, NULL, 'DaDat', datetime('now', 'localtime', '-110 minutes'), 16, NULL),
  (20, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-105 minutes'), 3, NULL),
  (20, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-90 minutes'), 3, NULL),
  (20, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-88 minutes'), 16, NULL),
  (20, 4, NULL, 'DaDat', datetime('now', 'localtime', '-110 minutes'), 16, NULL),
  (20, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-102 minutes'), 11, NULL),
  (20, 4, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-82 minutes'), 11, NULL),
  (20, 4, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-80 minutes'), 16, NULL),
  (20, 5, NULL, 'DaDat', datetime('now', 'localtime', '-110 minutes'), 16, NULL),
  (20, 5, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-98 minutes'), 3, NULL),
  (20, 5, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-72 minutes'), 3, NULL),
  (20, 5, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-70 minutes'), 16, NULL),
  (20, 6, NULL, 'DaDat', datetime('now', 'localtime', '-110 minutes'), 16, NULL),
  (20, 6, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-96 minutes'), 11, NULL),
  (20, 6, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-84 minutes'), 11, NULL),
  (20, 6, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-82 minutes'), 16, NULL),
  -- Phiếu 21 (Lượt 12, bàn 21 - đã thu một phần)
  (21, 1, NULL, 'DaDat', datetime('now', 'localtime', '-86 minutes'), 16, NULL),
  (21, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-83 minutes'), 15, NULL),
  (21, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-81 minutes'), 16, NULL),
  (21, 2, NULL, 'DaDat', datetime('now', 'localtime', '-86 minutes'), 16, NULL),
  (21, 2, 'DaDat', 'SanSang', datetime('now', 'localtime', '-84 minutes'), 15, NULL),
  (21, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-82 minutes'), 16, NULL),
  (21, 3, NULL, 'DaDat', datetime('now', 'localtime', '-86 minutes'), 16, NULL),
  (21, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-82 minutes'), 3, NULL),
  (21, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-74 minutes'), 3, NULL),
  (21, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-72 minutes'), 16, NULL),
  (21, 4, NULL, 'DaDat', datetime('now', 'localtime', '-86 minutes'), 16, NULL),
  (21, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-80 minutes'), 11, NULL),
  (21, 4, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-68 minutes'), 11, NULL),
  (21, 4, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-66 minutes'), 16, NULL),
  (21, 5, NULL, 'DaDat', datetime('now', 'localtime', '-86 minutes'), 16, NULL),
  (21, 5, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-75 minutes'), 3, NULL),
  (21, 5, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-50 minutes'), 3, NULL),
  (21, 5, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-48 minutes'), 16, NULL),
  -- Phiếu 22 (Lượt 13, bàn 22 - 10 khách + giảm bù sự cố 15%)
  (22, 1, NULL, 'DaDat', datetime('now', 'localtime', '-92 minutes'), 16, NULL),
  (22, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-89 minutes'), 4, NULL),
  (22, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-87 minutes'), 16, NULL),
  (22, 2, NULL, 'DaDat', datetime('now', 'localtime', '-92 minutes'), 16, NULL),
  (22, 2, 'DaDat', 'SanSang', datetime('now', 'localtime', '-90 minutes'), 4, NULL),
  (22, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-88 minutes'), 16, NULL),
  (22, 3, NULL, 'DaDat', datetime('now', 'localtime', '-92 minutes'), 16, NULL),
  (22, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-90 minutes'), 11, NULL),
  (22, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-85 minutes'), 11, NULL),
  (22, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-83 minutes'), 16, NULL),
  (22, 4, NULL, 'DaDat', datetime('now', 'localtime', '-92 minutes'), 16, NULL),
  (22, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-84 minutes'), 3, NULL),
  (22, 4, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-64 minutes'), 3, NULL),
  (22, 4, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-62 minutes'), 16, NULL),
  (22, 5, NULL, 'DaDat', datetime('now', 'localtime', '-92 minutes'), 16, NULL),
  (22, 5, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-76 minutes'), 11, NULL),
  (22, 5, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-42 minutes'), 11, NULL),
  (22, 5, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-40 minutes'), 16, NULL),
  (22, 6, NULL, 'DaDat', datetime('now', 'localtime', '-92 minutes'), 16, NULL),
  (22, 6, 'DaDat', 'SanSang', datetime('now', 'localtime', '-89 minutes'), 4, NULL),
  (22, 6, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-87 minutes'), 16, NULL),
  (22, 7, NULL, 'DaDat', datetime('now', 'localtime', '-92 minutes'), 16, NULL),
  (22, 7, 'DaDat', 'SanSang', datetime('now', 'localtime', '-90 minutes'), 4, NULL),
  (22, 7, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-88 minutes'), 16, NULL),
  -- Phiếu 23 (Lượt 14, bàn 26 - bàn mới)
  (23, 1, NULL, 'DaDat', datetime('now', 'localtime', '-5 minutes'), 7, NULL),
  (23, 2, NULL, 'DaDat', datetime('now', 'localtime', '-5 minutes'), 7, NULL),
  (23, 3, NULL, 'DaDat', datetime('now', 'localtime', '-5 minutes'), 7, NULL),
  (23, 4, NULL, 'DaDat', datetime('now', 'localtime', '-5 minutes'), 7, NULL),
  -- Phiếu 24–25 (Lượt 15, bàn 27+28: có đồng ý hủy ChoHuy->DaHuy, có SanSang, có ChoHuy ở Bếp & Quầy)
  (24, 1, NULL, 'DaDat', datetime('now', 'localtime', '-52 minutes'), 7, NULL),
  (24, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-49 minutes'), 4, NULL),
  (24, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-47 minutes'), 7, NULL),
  (24, 2, NULL, 'DaDat', datetime('now', 'localtime', '-52 minutes'), 7, NULL),
  (24, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-50 minutes'), 3, NULL),
  (24, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-47 minutes'), 3, NULL),
  (24, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-45 minutes'), 7, NULL),
  (24, 3, NULL, 'DaDat', datetime('now', 'localtime', '-52 minutes'), 7, NULL),
  (24, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-48 minutes'), 11, NULL),
  (24, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-30 minutes'), 11, NULL),
  (24, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-28 minutes'), 7, NULL),
  (24, 4, NULL, 'DaDat', datetime('now', 'localtime', '-52 minutes'), 7, NULL),
  (24, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-45 minutes'), 3, NULL),
  (24, 4, 'DangChuanBi', 'ChoHuy', datetime('now', 'localtime', '-41 minutes'), 7, 'Khách đổi sang món xào'),
  (24, 4, 'ChoHuy', 'DaHuy', datetime('now', 'localtime', '-39 minutes'), 3, 'Khách đổi sang món xào'),
  (25, 1, NULL, 'DaDat', datetime('now', 'localtime', '-22 minutes'), 7, NULL),
  (25, 1, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-19 minutes'), 11, NULL),
  (25, 1, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-3 minutes'), 11, NULL),
  (25, 2, NULL, 'DaDat', datetime('now', 'localtime', '-22 minutes'), 7, NULL),
  (25, 2, 'DaDat', 'SanSang', datetime('now', 'localtime', '-2 minutes'), 4, NULL),
  (25, 3, NULL, 'DaDat', datetime('now', 'localtime', '-22 minutes'), 7, NULL),
  (25, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-16 minutes'), 3, NULL),
  (25, 4, NULL, 'DaDat', datetime('now', 'localtime', '-22 minutes'), 7, NULL),
  (25, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-17 minutes'), 3, NULL),
  (25, 4, 'DangChuanBi', 'ChoHuy', datetime('now', 'localtime', '-4 minutes'), 7, 'Chờ lâu quá'),
  (25, 5, NULL, 'DaDat', datetime('now', 'localtime', '-22 minutes'), 7, NULL),
  (25, 5, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-18 minutes'), 15, NULL),
  (25, 5, 'DangChuanBi', 'ChoHuy', datetime('now', 'localtime', '-3 minutes'), 7, 'Khách đổi sang ca 2L'),
  -- Phiếu 26 (Lượt 16, bàn 29)
  (26, 1, NULL, 'DaDat', datetime('now', 'localtime', '-79 minutes'), 7, NULL),
  (26, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-76 minutes'), 15, NULL),
  (26, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-74 minutes'), 7, NULL),
  (26, 2, NULL, 'DaDat', datetime('now', 'localtime', '-79 minutes'), 7, NULL),
  (26, 2, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-75 minutes'), 3, NULL),
  (26, 2, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-67 minutes'), 3, NULL),
  (26, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-65 minutes'), 7, NULL),
  (26, 3, NULL, 'DaDat', datetime('now', 'localtime', '-79 minutes'), 7, NULL),
  (26, 3, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-73 minutes'), 11, NULL),
  (26, 3, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-53 minutes'), 11, NULL),
  (26, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-51 minutes'), 7, NULL),
  (26, 4, NULL, 'DaDat', datetime('now', 'localtime', '-79 minutes'), 7, NULL),
  (26, 4, 'DaDat', 'DangChuanBi', datetime('now', 'localtime', '-71 minutes'), 3, NULL),
  (26, 4, 'DangChuanBi', 'SanSang', datetime('now', 'localtime', '-58 minutes'), 3, NULL),
  (26, 4, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-56 minutes'), 7, NULL),
  -- Phiếu 27–29 (Lượt 17–19, đã đóng hôm nay)
  (27, 1, NULL, 'DaDat', datetime('now', 'localtime', '-167 minutes'), 2, NULL),
  (27, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-164 minutes'), 4, NULL),
  (27, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-162 minutes'), 2, NULL),
  (27, 2, NULL, 'DaDat', datetime('now', 'localtime', '-167 minutes'), 2, NULL),
  (27, 2, 'DaDat', 'SanSang', datetime('now', 'localtime', '-160 minutes'), 3, NULL),
  (27, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-158 minutes'), 2, NULL),
  (27, 3, NULL, 'DaDat', datetime('now', 'localtime', '-167 minutes'), 2, NULL),
  (27, 3, 'DaDat', 'SanSang', datetime('now', 'localtime', '-154 minutes'), 11, NULL),
  (27, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-152 minutes'), 2, NULL),
  (27, 4, NULL, 'DaDat', datetime('now', 'localtime', '-167 minutes'), 2, NULL),
  (27, 4, 'DaDat', 'SanSang', datetime('now', 'localtime', '-150 minutes'), 3, NULL),
  (27, 4, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-148 minutes'), 2, NULL),
  (27, 5, NULL, 'DaDat', datetime('now', 'localtime', '-167 minutes'), 2, NULL),
  (27, 5, 'DaDat', 'SanSang', datetime('now', 'localtime', '-146 minutes'), 11, NULL),
  (27, 5, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-144 minutes'), 2, NULL),
  (27, 6, NULL, 'DaDat', datetime('now', 'localtime', '-167 minutes'), 2, NULL),
  (27, 6, 'DaDat', 'SanSang', datetime('now', 'localtime', '-142 minutes'), 3, NULL),
  (27, 6, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-140 minutes'), 2, NULL),
  (28, 1, NULL, 'DaDat', datetime('now', 'localtime', '-142 minutes'), 14, NULL),
  (28, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-139 minutes'), 15, NULL),
  (28, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-137 minutes'), 14, NULL),
  (28, 2, NULL, 'DaDat', datetime('now', 'localtime', '-142 minutes'), 14, NULL),
  (28, 2, 'DaDat', 'SanSang', datetime('now', 'localtime', '-140 minutes'), 15, NULL),
  (28, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-138 minutes'), 14, NULL),
  (28, 3, NULL, 'DaDat', datetime('now', 'localtime', '-142 minutes'), 14, NULL),
  (28, 3, 'DaDat', 'SanSang', datetime('now', 'localtime', '-134 minutes'), 3, NULL),
  (28, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-132 minutes'), 14, NULL),
  (28, 4, NULL, 'DaDat', datetime('now', 'localtime', '-142 minutes'), 14, NULL),
  (28, 4, 'DaDat', 'SanSang', datetime('now', 'localtime', '-116 minutes'), 11, NULL),
  (28, 4, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-114 minutes'), 14, NULL),
  (28, 5, NULL, 'DaDat', datetime('now', 'localtime', '-142 minutes'), 14, NULL),
  (28, 5, 'DaDat', 'SanSang', datetime('now', 'localtime', '-110 minutes'), 3, NULL),
  (28, 5, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-108 minutes'), 14, NULL),
  (28, 6, NULL, 'DaDat', datetime('now', 'localtime', '-142 minutes'), 14, NULL),
  (28, 6, 'DaDat', 'SanSang', datetime('now', 'localtime', '-128 minutes'), 11, NULL),
  (28, 6, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-126 minutes'), 14, NULL),
  (29, 1, NULL, 'DaDat', datetime('now', 'localtime', '-122 minutes'), 7, NULL),
  (29, 1, 'DaDat', 'SanSang', datetime('now', 'localtime', '-119 minutes'), 4, NULL),
  (29, 1, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-117 minutes'), 7, NULL),
  (29, 2, NULL, 'DaDat', datetime('now', 'localtime', '-122 minutes'), 7, NULL),
  (29, 2, 'DaDat', 'SanSang', datetime('now', 'localtime', '-120 minutes'), 4, NULL),
  (29, 2, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-118 minutes'), 7, NULL),
  (29, 3, NULL, 'DaDat', datetime('now', 'localtime', '-122 minutes'), 7, NULL),
  (29, 3, 'DaDat', 'SanSang', datetime('now', 'localtime', '-112 minutes'), 3, NULL),
  (29, 3, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-110 minutes'), 7, NULL),
  (29, 4, NULL, 'DaDat', datetime('now', 'localtime', '-122 minutes'), 7, NULL),
  (29, 4, 'DaDat', 'SanSang', datetime('now', 'localtime', '-108 minutes'), 11, NULL),
  (29, 4, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-106 minutes'), 7, NULL),
  (29, 5, NULL, 'DaDat', datetime('now', 'localtime', '-122 minutes'), 7, NULL),
  (29, 5, 'DaDat', 'SanSang', datetime('now', 'localtime', '-100 minutes'), 3, NULL),
  (29, 5, 'SanSang', 'DaPhucVu', datetime('now', 'localtime', '-98 minutes'), 7, NULL),
  -- Phiếu 30–36 (lịch sử các kỳ trước: hôm qua, 2 ngày, 4 ngày, 8 ngày, 15 ngày, 35 ngày, 95 ngày)
  (30, 1, NULL, 'DaDat', date('now', 'localtime', '-1 day') || ' 18:35:00', 9, NULL),
  (30, 1, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-1 day') || ' 18:40:00', 9, NULL),
  (30, 2, NULL, 'DaDat', date('now', 'localtime', '-1 day') || ' 18:35:00', 9, NULL),
  (30, 2, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-1 day') || ' 18:55:00', 9, NULL),
  (30, 3, NULL, 'DaDat', date('now', 'localtime', '-1 day') || ' 18:35:00', 9, NULL),
  (30, 3, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-1 day') || ' 18:58:00', 9, NULL),
  (30, 4, NULL, 'DaDat', date('now', 'localtime', '-1 day') || ' 18:35:00', 9, NULL),
  (30, 4, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-1 day') || ' 19:05:00', 9, NULL),
  (30, 5, NULL, 'DaDat', date('now', 'localtime', '-1 day') || ' 18:35:00', 9, NULL),
  (30, 5, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-1 day') || ' 18:48:00', 9, NULL),
  (30, 6, NULL, 'DaDat', date('now', 'localtime', '-1 day') || ' 18:35:00', 9, NULL),
  (30, 6, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-1 day') || ' 18:42:00', 9, NULL),
  (31, 1, NULL, 'DaDat', date('now', 'localtime', '-2 days') || ' 19:05:00', 2, NULL),
  (31, 1, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-2 days') || ' 19:10:00', 2, NULL),
  (31, 2, NULL, 'DaDat', date('now', 'localtime', '-2 days') || ' 19:05:00', 2, NULL),
  (31, 2, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-2 days') || ' 19:12:00', 2, NULL),
  (31, 3, NULL, 'DaDat', date('now', 'localtime', '-2 days') || ' 19:05:00', 2, NULL),
  (31, 3, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-2 days') || ' 19:24:00', 2, NULL),
  (31, 4, NULL, 'DaDat', date('now', 'localtime', '-2 days') || ' 19:05:00', 2, NULL),
  (31, 4, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-2 days') || ' 19:28:00', 2, NULL),
  (31, 5, NULL, 'DaDat', date('now', 'localtime', '-2 days') || ' 19:05:00', 2, NULL),
  (31, 5, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-2 days') || ' 19:35:00', 2, NULL),
  (31, 6, NULL, 'DaDat', date('now', 'localtime', '-2 days') || ' 19:05:00', 2, NULL),
  (31, 6, 'DaDat', 'DaHuy', date('now', 'localtime', '-2 days') || ' 19:08:00', 2, 'Khách gọi nhầm'),
  (31, 7, NULL, 'DaDat', date('now', 'localtime', '-2 days') || ' 19:05:00', 2, NULL),
  (31, 7, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-2 days') || ' 19:18:00', 2, NULL),
  (32, 1, NULL, 'DaDat', date('now', 'localtime', '-4 days') || ' 17:35:00', 14, NULL),
  (32, 1, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-4 days') || ' 17:40:00', 14, NULL),
  (32, 2, NULL, 'DaDat', date('now', 'localtime', '-4 days') || ' 17:35:00', 14, NULL),
  (32, 2, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-4 days') || ' 17:39:00', 14, NULL),
  (32, 3, NULL, 'DaDat', date('now', 'localtime', '-4 days') || ' 17:35:00', 14, NULL),
  (32, 3, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-4 days') || ' 17:46:00', 14, NULL),
  (32, 4, NULL, 'DaDat', date('now', 'localtime', '-4 days') || ' 17:35:00', 14, NULL),
  (32, 4, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-4 days') || ' 17:52:00', 14, NULL),
  (32, 5, NULL, 'DaDat', date('now', 'localtime', '-4 days') || ' 17:35:00', 14, NULL),
  (32, 5, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-4 days') || ' 17:58:00', 14, NULL),
  (32, 5, 'DaPhucVu', 'TraLai', date('now', 'localtime', '-4 days') || ' 18:08:00', 1, 'Sự cố: Nướng chưa chín kỹ'),
  (32, 6, NULL, 'DaDat', date('now', 'localtime', '-4 days') || ' 17:35:00', 14, NULL),
  (32, 6, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-4 days') || ' 17:45:00', 14, NULL),
  (33, 1, NULL, 'DaDat', date('now', 'localtime', '-8 days') || ' 18:50:00', 9, NULL),
  (33, 1, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-8 days') || ' 18:55:00', 9, NULL),
  (33, 2, NULL, 'DaDat', date('now', 'localtime', '-8 days') || ' 18:50:00', 9, NULL),
  (33, 2, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-8 days') || ' 18:54:00', 9, NULL),
  (33, 3, NULL, 'DaDat', date('now', 'localtime', '-8 days') || ' 18:50:00', 9, NULL),
  (33, 3, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-8 days') || ' 19:02:00', 9, NULL),
  (33, 4, NULL, 'DaDat', date('now', 'localtime', '-8 days') || ' 18:50:00', 9, NULL),
  (33, 4, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-8 days') || ' 19:06:00', 9, NULL),
  (33, 5, NULL, 'DaDat', date('now', 'localtime', '-8 days') || ' 18:50:00', 9, NULL),
  (33, 5, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-8 days') || ' 19:20:00', 9, NULL),
  (33, 6, NULL, 'DaDat', date('now', 'localtime', '-8 days') || ' 18:50:00', 9, NULL),
  (33, 6, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-8 days') || ' 19:05:00', 9, NULL),
  (34, 1, NULL, 'DaDat', date('now', 'localtime', '-15 days') || ' 19:15:00', 16, NULL),
  (34, 1, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-15 days') || ' 19:20:00', 16, NULL),
  (34, 2, NULL, 'DaDat', date('now', 'localtime', '-15 days') || ' 19:15:00', 16, NULL),
  (34, 2, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-15 days') || ' 19:24:00', 16, NULL),
  (34, 3, NULL, 'DaDat', date('now', 'localtime', '-15 days') || ' 19:15:00', 16, NULL),
  (34, 3, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-15 days') || ' 19:38:00', 16, NULL),
  (34, 4, NULL, 'DaDat', date('now', 'localtime', '-15 days') || ' 19:15:00', 16, NULL),
  (34, 4, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-15 days') || ' 19:42:00', 16, NULL),
  (34, 5, NULL, 'DaDat', date('now', 'localtime', '-15 days') || ' 19:15:00', 16, NULL),
  (34, 5, 'DaDat', 'KhongPhucVu', date('now', 'localtime', '-15 days') || ' 19:19:00', 3, 'Hết ngao'),
  (34, 6, NULL, 'DaDat', date('now', 'localtime', '-15 days') || ' 19:15:00', 16, NULL),
  (34, 6, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-15 days') || ' 19:22:00', 16, NULL),
  (35, 1, NULL, 'DaDat', date('now', 'localtime', '-35 days') || ' 18:45:00', 14, NULL),
  (35, 1, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-35 days') || ' 18:50:00', 14, NULL),
  (35, 2, NULL, 'DaDat', date('now', 'localtime', '-35 days') || ' 18:45:00', 14, NULL),
  (35, 2, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-35 days') || ' 18:49:00', 14, NULL),
  (35, 3, NULL, 'DaDat', date('now', 'localtime', '-35 days') || ' 18:45:00', 14, NULL),
  (35, 3, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-35 days') || ' 19:04:00', 14, NULL),
  (35, 4, NULL, 'DaDat', date('now', 'localtime', '-35 days') || ' 18:45:00', 14, NULL),
  (35, 4, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-35 days') || ' 19:06:00', 14, NULL),
  (35, 5, NULL, 'DaDat', date('now', 'localtime', '-35 days') || ' 18:45:00', 14, NULL),
  (35, 5, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-35 days') || ' 19:15:00', 14, NULL),
  (36, 1, NULL, 'DaDat', date('now', 'localtime', '-95 days') || ' 18:25:00', 2, NULL),
  (36, 1, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-95 days') || ' 18:30:00', 2, NULL),
  (36, 2, NULL, 'DaDat', date('now', 'localtime', '-95 days') || ' 18:25:00', 2, NULL),
  (36, 2, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-95 days') || ' 18:46:00', 2, NULL),
  (36, 3, NULL, 'DaDat', date('now', 'localtime', '-95 days') || ' 18:25:00', 2, NULL),
  (36, 3, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-95 days') || ' 18:42:00', 2, NULL),
  (36, 4, NULL, 'DaDat', date('now', 'localtime', '-95 days') || ' 18:25:00', 2, NULL),
  (36, 4, 'DaDat', 'DaPhucVu', date('now', 'localtime', '-95 days') || ' 18:55:00', 2, NULL);

-- ============================================================================
-- 8. YÊU CẦU CHĂM SÓC VÀ SỰ CỐ (đủ 6 loại, 3 trạng thái, mọi cách xử lý)
--   Quản lý có ngay 3 phiếu Mới (badge đỏ = 3): SaiMon (bàn 18), ThieuMon (bàn 27+28),
--   ChatLuong (bàn 29 đang chờ thanh toán); 1 phiếu DangXuLy (bàn 5); 6 phiếu DaXuLy.
-- ============================================================================
INSERT INTO YeuCauSuCo (MaYC, MaLuot, MaOrder, STT, Loai, NoiDung, TrangThai, MaNVTao, MaNVXuLy, TGTao, TGXuLy, CachXuLy) VALUES
  -- 3 phiếu gốc (giữ nguyên)
  (1, 3, 3, 2, 'ChatLuong', 'Chân gà bị cháy', 'DaXuLy', 7, 1, datetime('now', 'localtime', '-30 minutes'), datetime('now', 'localtime', '-25 minutes'), 'Trả món'),
  (2, 3, NULL, NULL, 'ChamSoc', 'Xin thêm đá và 2 cốc', 'Moi', 7, NULL, datetime('now', 'localtime', '-4 minutes'), NULL, NULL),
  (3, 2, 4, 3, 'Cham', 'Mực nướng lâu quá, nhờ bếp ưu tiên', 'DangXuLy', 2, 3, datetime('now', 'localtime', '-6 minutes'), NULL, NULL),
  -- Bàn 11 (lượt 5): làm lại món + chăm sóc mới
  (4, 5, 8, 3, 'ChatLuong', 'Tai lợn trộn thính quá mặn', 'DaXuLy', 14, 1, datetime('now', 'localtime', '-24 minutes'), datetime('now', 'localtime', '-20 minutes'), 'Làm lại món'),
  (5, 5, NULL, NULL, 'ChamSoc', 'Xin thêm bát đũa và giấy ăn', 'Moi', 14, NULL, datetime('now', 'localtime', '-3 minutes'), NULL, NULL),
  -- Bàn 14 (lượt 7): khách bỏ về
  (6, 7, NULL, NULL, 'Khac', 'Khách bỏ về: Khách say rời quán lúc đông khách · thất thoát 103.000đ', 'DaXuLy', 1, 1, datetime('now', 'localtime', '-10 minutes'), datetime('now', 'localtime', '-10 minutes'), 'Khách bỏ về'),
  -- Bàn 15+16 (lượt 8): xử lý tại chỗ (không bù trừ) → khóa nút Bù sự cố ở Thu ngân
  (7, 8, 13, 3, 'Cham', 'Khách hỏi thêm rau sống và nước chấm cho ba chỉ nướng', 'DaXuLy', 9, 1, datetime('now', 'localtime', '-70 minutes'), datetime('now', 'localtime', '-64 minutes'), 'Đã xử lý tại chỗ (không bù trừ)'),
  -- Bàn 18 (lượt 10): sự cố Mới #1 (SaiMon, bàn đang phục vụ) + chăm sóc đã xong
  (8, 10, 17, 3, 'SaiMon', 'Khách gọi nộm hoa chuối nhưng mang nhầm nộm bò khô', 'Moi', 9, NULL, datetime('now', 'localtime', '-7 minutes'), NULL, NULL),
  (13, 10, NULL, NULL, 'ChamSoc', 'Xin thêm 1 xô đá và 4 cốc sạch', 'DaXuLy', 9, 9, datetime('now', 'localtime', '-32 minutes'), datetime('now', 'localtime', '-25 minutes'), NULL),
  -- Bàn 22 (lượt 13): quản lý chốt giảm 15% bù sự cố → tự áp dụng + ghi chú ở Thu ngân & Phục vụ
  (9, 13, 22, 5, 'Cham', 'Hai nồi lẩu lên chậm gần 35 phút khi khách gọi đông', 'DaXuLy', 16, 1, datetime('now', 'localtime', '-40 minutes'), datetime('now', 'localtime', '-30 minutes'), 'Giảm giá cho bàn (15%)'),
  -- Bàn 27+28 (lượt 15): sự cố Mới #2 (ThieuMon)
  (10, 15, 24, 2, 'ThieuMon', 'Gọi 2 đĩa dưa chuột chẻ nhưng mới ra 1 đĩa', 'Moi', 7, NULL, datetime('now', 'localtime', '-5 minutes'), NULL, NULL),
  -- Bàn 29 (lượt 16): sự cố Mới #3 trên bàn đang chờ thanh toán → hiện cảnh báo ở Thu ngân
  (11, 16, 26, 4, 'ChatLuong', 'Lòng xào dưa bị dai, khách góp ý lúc tính tiền', 'Moi', 7, NULL, datetime('now', 'localtime', '-6 minutes'), NULL, NULL),
  -- Bàn 9 (lượt 18, đã đóng hôm nay): đã giảm 5% bù sự cố
  (12, 18, 28, 4, 'Cham', 'Mực nướng lên hơi chậm', 'DaXuLy', 14, 1, datetime('now', 'localtime', '-90 minutes'), datetime('now', 'localtime', '-85 minutes'), 'Giảm giá cho bàn (5%)');

-- ============================================================================
-- 9. HÓA ĐƠN VÀ THANH TOÁN (đủ trạng thái: ChuaThanhToan, thu 1 phần, DaThanhToan, DaHuy)
-- ============================================================================
INSERT INTO HoaDon (MaHD, MaLuot, MaNVThuNgan, ThoiGianLap, TamTinh, GiamGia, LyDoGiam, MaNVDuyetGiam, PhuThu, TongTien, TrangThai) VALUES
  -- Hóa đơn 1 gốc (lượt 1, bàn 7 đã đóng chờ dọn)
  (1, 1, 5, datetime('now', 'localtime', '-95 minutes'), 92000, 0, NULL, NULL, 0, 92000, 'DaThanhToan'),
  -- Hóa đơn 2 (lượt 6, bàn 12: đã thu đủ kết hợp TM+CK, chờ bấm Đóng lượt & In hóa đơn)
  (2, 6, 5, datetime('now', 'localtime', '-12 minutes'), 545000, 0, NULL, NULL, 0, 545000, 'DaThanhToan'),
  -- Hóa đơn 3 (lượt 9, bàn 17: đã hủy vì khách gọi thêm món R11)
  (3, 9, 5, datetime('now', 'localtime', '-22 minutes'), 258000, 0, NULL, NULL, 0, 258000, 'DaHuy'),
  -- Hóa đơn 4 (lượt 11, bàn 19+20: đã đóng, chờ dọn bàn ghép)
  (4, 11, 12, datetime('now', 'localtime', '-11 minutes'), 785000, 0, NULL, NULL, 0, 785000, 'DaThanhToan'),
  -- Hóa đơn 5 (lượt 12, bàn 21: đã thu 1 phần 300.000đ, còn lại 348.000đ)
  (5, 12, 12, datetime('now', 'localtime', '-8 minutes'), 648000, 0, NULL, NULL, 0, 648000, 'ChuaThanhToan'),
  -- Hóa đơn 6 (lượt 16, bàn 29: chưa thu, đang có 1 sự cố mới chưa xử lý)
  (6, 16, 5, datetime('now', 'localtime', '-9 minutes'), 297000, 0, NULL, NULL, 0, 297000, 'ChuaThanhToan'),
  -- Hóa đơn 7–9 (3 lượt đã đóng hôm nay cho Tổng kết ca & Báo cáo ngày)
  (7, 17, 5, datetime('now', 'localtime', '-58 minutes'), 476000, 0, NULL, NULL, 0, 476000, 'DaThanhToan'),
  (8, 18, 12, datetime('now', 'localtime', '-43 minutes'), 720000, 36000, 'Bù sự cố', 1, 0, 684000, 'DaThanhToan'),
  (9, 19, 5, datetime('now', 'localtime', '-28 minutes'), 364000, 0, NULL, NULL, 0, 364000, 'DaThanhToan'),
  -- Hóa đơn 10–16 (lịch sử các kỳ trước cho Báo cáo Tuần / Tháng / Quý / Năm)
  (10, 20, 5, date('now', 'localtime', '-1 day') || ' 20:30:00', 1500000, 75000, 'Khách đoàn', NULL, 0, 1425000, 'DaThanhToan'),
  (11, 21, 12, date('now', 'localtime', '-2 days') || ' 21:10:00', 1200000, 60000, 'Khách đoàn', NULL, 0, 1140000, 'DaThanhToan'),
  (12, 22, 5, date('now', 'localtime', '-4 days') || ' 19:10:00', 411000, 0, NULL, NULL, 0, 411000, 'DaThanhToan'),
  (13, 23, 12, date('now', 'localtime', '-8 days') || ' 20:50:00', 1400000, 70000, 'Khách đoàn', NULL, 0, 1330000, 'DaThanhToan'),
  (14, 24, 5, date('now', 'localtime', '-15 days') || ' 21:05:00', 910000, 0, NULL, NULL, 0, 910000, 'DaThanhToan'),
  (15, 25, 5, date('now', 'localtime', '-35 days') || ' 20:40:00', 820000, 0, NULL, NULL, 0, 820000, 'DaThanhToan'),
  (16, 26, 12, date('now', 'localtime', '-95 days') || ' 20:20:00', 830000, 0, NULL, NULL, 0, 830000, 'DaThanhToan');

INSERT INTO ThanhToan (MaTT, MaHD, PhuongThuc, SoTien, TienKhachDua, TienThua, ThoiGian, MaNV) VALUES
  -- Khoản thu 1 gốc (bàn 7)
  (1, 1, 'TienMat', 92000, 100000, 8000, datetime('now', 'localtime', '-92 minutes'), 5),
  -- Bàn 12 (lượt 6, trả kết hợp TM + CK bởi thungan)
  (2, 2, 'TienMat', 300000, 300000, 0, datetime('now', 'localtime', '-7 minutes'), 5),
  (3, 2, 'ChuyenKhoan', 245000, NULL, NULL, datetime('now', 'localtime', '-6 minutes'), 5),
  -- Bàn 19+20 (lượt 11, trả kết hợp TM + CK bởi thungan2)
  (4, 4, 'TienMat', 400000, 400000, 0, datetime('now', 'localtime', '-9 minutes'), 12),
  (5, 4, 'ChuyenKhoan', 385000, NULL, NULL, datetime('now', 'localtime', '-8 minutes'), 12),
  -- Bàn 21 (lượt 12, thu 1 phần bởi thungan2)
  (6, 5, 'TienMat', 300000, 300000, 0, datetime('now', 'localtime', '-5 minutes'), 12),
  -- Các bàn đã đóng hôm nay (bàn 8, 9, 25)
  (7, 7, 'ChuyenKhoan', 476000, NULL, NULL, datetime('now', 'localtime', '-55 minutes'), 5),
  (8, 8, 'ChuyenKhoan', 684000, NULL, NULL, datetime('now', 'localtime', '-40 minutes'), 12),
  (9, 9, 'TienMat', 200000, 200000, 0, datetime('now', 'localtime', '-25 minutes'), 5),
  (10, 9, 'ChuyenKhoan', 164000, NULL, NULL, datetime('now', 'localtime', '-24 minutes'), 5),
  -- Lịch sử các kỳ trước
  (11, 10, 'TienMat', 500000, 500000, 0, date('now', 'localtime', '-1 day') || ' 20:34:00', 5),
  (12, 10, 'ChuyenKhoan', 925000, NULL, NULL, date('now', 'localtime', '-1 day') || ' 20:35:00', 5),
  (13, 11, 'ChuyenKhoan', 1140000, NULL, NULL, date('now', 'localtime', '-2 days') || ' 21:15:00', 12),
  (14, 12, 'TienMat', 411000, 500000, 89000, date('now', 'localtime', '-4 days') || ' 19:15:00', 5),
  (15, 13, 'TienMat', 600000, 600000, 0, date('now', 'localtime', '-8 days') || ' 20:54:00', 12),
  (16, 13, 'ChuyenKhoan', 730000, NULL, NULL, date('now', 'localtime', '-8 days') || ' 20:55:00', 12),
  (17, 14, 'ChuyenKhoan', 910000, NULL, NULL, date('now', 'localtime', '-15 days') || ' 21:10:00', 5),
  (18, 15, 'TienMat', 320000, 350000, 30000, date('now', 'localtime', '-35 days') || ' 20:44:00', 5),
  (19, 15, 'ChuyenKhoan', 500000, NULL, NULL, date('now', 'localtime', '-35 days') || ' 20:45:00', 5),
  (20, 16, 'ChuyenKhoan', 830000, NULL, NULL, date('now', 'localtime', '-95 days') || ' 20:25:00', 12);

COMMIT;
