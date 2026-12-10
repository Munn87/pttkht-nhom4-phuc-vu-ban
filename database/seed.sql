-- Dữ liệu mẫu để chạy thử và demo. Chạy sau schema.sql.
-- Tài khoản (mật khẩu 123456): quanly, phucvu, phucvu2, bep, quay, thungan, donban
-- Thời gian tính lùi từ lúc chạy, nên chạy lại db:reset trước khi demo.

PRAGMA foreign_keys = ON;
BEGIN;

-- 3 khu, 30 bàn
INSERT INTO KhuVuc (MaKV, TenKV, MoTa) VALUES
  (1, 'Trong nhà', 'Tầng 1, có quạt và tivi'),
  (2, 'Tầng 2', 'Phòng thoáng, hợp nhóm đông'),
  (3, 'Vỉa hè', 'Bàn nhựa, hay ghép bàn');
INSERT INTO Ban (MaBan, SoBan, SoGhe, TrangThai, MaKV) VALUES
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
  (11, 11, 4, 'Trong', 1),
  (12, 12, 6, 'Trong', 1),
  (13, 13, 4, 'Trong', 2),
  (14, 14, 4, 'Trong', 2),
  (15, 15, 6, 'Trong', 2),
  (16, 16, 4, 'Trong', 2),
  (17, 17, 4, 'Trong', 2),
  (18, 18, 10, 'Trong', 2),
  (19, 19, 4, 'Trong', 2),
  (20, 20, 4, 'Trong', 2),
  (21, 21, 6, 'Trong', 2),
  (22, 22, 10, 'Trong', 2),
  (23, 23, 4, 'CoKhach', 3),
  (24, 24, 4, 'CoKhach', 3),
  (25, 25, 4, 'Trong', 3),
  (26, 26, 4, 'Trong', 3),
  (27, 27, 4, 'Trong', 3),
  (28, 28, 4, 'Trong', 3),
  (29, 29, 4, 'Trong', 3),
  (30, 30, 4, 'Trong', 3);

-- Nhân viên và tài khoản demo (mật khẩu: 123456). phucvu2 để thử khu khác và bàn giao ca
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
  (13, 'Mai Văn Hải', '0900000013', 'DonBan', '2026-01-05', 'DangLam');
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
  ('donban2', '$2b$10$Rh/Z5MXNPTRrg7A.i13QAOaH9SQVKdfikdRVpKJUA0Bj3s4HJyuZW', 13);

-- Ca làm việc; phân công cho hôm nay (ngày chạy db:reset), mỗi khu một phục vụ
INSERT INTO CaLamViec (MaCa, TenCa, GioBatDau, GioKetThuc) VALUES
  (1, 'Ca chiều', '15:00', '19:00'),
  (2, 'Ca tối', '19:00', '23:00');
INSERT INTO PhanCong (MaNV, MaCa, NgayLam, MaKV) VALUES
  (2, 1, date('now', 'localtime'), 1),
  (2, 2, date('now', 'localtime'), 1),
  (7, 1, date('now', 'localtime'), 3),
  (7, 2, date('now', 'localtime'), 3),
  (9, 1, date('now', 'localtime'), 2),
  (9, 2, date('now', 'localtime'), 2),
  -- Thu ngân, dọn bàn không thuộc khu nào
  (5, 1, date('now', 'localtime'), NULL),
  (5, 2, date('now', 'localtime'), NULL),
  (6, 1, date('now', 'localtime'), NULL),
  (6, 2, date('now', 'localtime'), NULL);

-- Thực đơn: 40 món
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

-- Lượt 1 đã xong (bàn 7 chờ dọn); 3 lượt đang mở: bàn 5, bàn 23+24 (gộp), bàn 2 (chờ thanh toán)
INSERT INTO LuotPhucVu (MaLuot, MaNV, SoKhach, GioVao, GioRa, TrangThai) VALUES
  (1, 2, 3, datetime('now', 'localtime', '-150 minutes'), datetime('now', 'localtime', '-90 minutes'), 'DaDong'),
  (2, 2, 4, datetime('now', 'localtime', '-45 minutes'), NULL, 'DangPhucVu'),
  (3, 7, 8, datetime('now', 'localtime', '-60 minutes'), NULL, 'DangPhucVu'),
  (4, 2, 3, datetime('now', 'localtime', '-80 minutes'), NULL, 'ChoThanhToan');
INSERT INTO LuotPhucVu_Ban (MaLuot, MaBan, TuLuc, DenLuc) VALUES
  (1, 7, datetime('now', 'localtime', '-150 minutes'), datetime('now', 'localtime', '-90 minutes')),
  (2, 5, datetime('now', 'localtime', '-45 minutes'), NULL),
  (3, 23, datetime('now', 'localtime', '-60 minutes'), NULL),
  (3, 24, datetime('now', 'localtime', '-60 minutes'), NULL),
  (4, 2, datetime('now', 'localtime', '-80 minutes'), NULL);

-- Phiếu gọi món; món ở đủ 8 trạng thái. DonGiaBan chốt lúc gọi
INSERT INTO PhieuOrder (MaOrder, MaLuot, MaNV, ThoiGian) VALUES
  (1, 1, 2, datetime('now', 'localtime', '-148 minutes')),
  (2, 4, 2, datetime('now', 'localtime', '-78 minutes')),
  (3, 3, 7, datetime('now', 'localtime', '-58 minutes')),
  (4, 2, 2, datetime('now', 'localtime', '-43 minutes')),
  (5, 3, 7, datetime('now', 'localtime', '-25 minutes')),
  (6, 2, 2, datetime('now', 'localtime', '-12 minutes')),
  (7, 3, 7, datetime('now', 'localtime', '-3 minutes'));
INSERT INTO ChiTietOrder (MaOrder, STT, MaMon, SoLuong, DonGiaBan, GhiChu, NoiCheBien, TrangThai, LyDo) VALUES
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
  (7, 1, 12, 2, 10000, 'nhiều đá', 'Quay', 'DaDat', NULL);
INSERT INTO LichSuTrangThaiMon (MaOrder, STT, TrangThaiCu, TrangThaiMoi, ThoiDiem, MaNV, LyDo) VALUES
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
  (7, 1, NULL, 'DaDat', datetime('now', 'localtime', '-3 minutes'), 7, NULL);

-- Yêu cầu chăm sóc và sự cố
INSERT INTO YeuCauSuCo (MaYC, MaLuot, MaOrder, STT, Loai, NoiDung, TrangThai, MaNVTao, MaNVXuLy, TGTao, TGXuLy, CachXuLy) VALUES
  (1, 3, 3, 2, 'ChatLuong', 'Chân gà bị cháy', 'DaXuLy', 7, 1, datetime('now', 'localtime', '-30 minutes'), datetime('now', 'localtime', '-25 minutes'), 'Trả món'),
  (2, 3, NULL, NULL, 'ChamSoc', 'Xin thêm đá và 2 cốc', 'Moi', 7, NULL, datetime('now', 'localtime', '-4 minutes'), NULL, NULL),
  (3, 2, 4, 3, 'Cham', 'Mực nướng lâu quá, nhờ bếp ưu tiên', 'DangXuLy', 2, 3, datetime('now', 'localtime', '-6 minutes'), NULL, NULL);

-- Hóa đơn của lượt đã xong (để thử báo cáo)
INSERT INTO HoaDon (MaHD, MaLuot, MaNVThuNgan, ThoiGianLap, TamTinh, GiamGia, PhuThu, TongTien, TrangThai) VALUES
  (1, 1, 5, datetime('now', 'localtime', '-95 minutes'), 92000, 0, 0, 92000, 'DaThanhToan');
INSERT INTO ThanhToan (MaTT, MaHD, PhuongThuc, SoTien, TienKhachDua, TienThua, ThoiGian, MaNV) VALUES
  (1, 1, 'TienMat', 92000, 100000, 8000, datetime('now', 'localtime', '-92 minutes'), 5);

COMMIT;
