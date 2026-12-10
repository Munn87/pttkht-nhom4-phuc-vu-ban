-- Hệ thống phục vụ bàn nhà hàng bia hơi – CSDL SQLite
-- 17 bảng theo docs/00-ke-hoach/KE_HOACH_BTL.md mục 5; giá trị trạng thái theo CLAUDE.md.
-- Tiền: INTEGER (VNĐ). Thời gian: TEXT 'YYYY-MM-DD HH:MM:SS', giờ máy chủ (giờ Việt Nam).
-- Lưu ý: SQLite chỉ kiểm tra khóa ngoại khi kết nối bật PRAGMA foreign_keys (db.js phải bật).

PRAGMA foreign_keys = ON;

CREATE TABLE KhuVuc (
  MaKV  INTEGER PRIMARY KEY,
  TenKV TEXT NOT NULL UNIQUE,
  MoTa  TEXT
);

CREATE TABLE Ban (
  MaBan     INTEGER PRIMARY KEY,
  SoBan     INTEGER NOT NULL UNIQUE,
  SoGhe     INTEGER NOT NULL CHECK (SoGhe > 0),
  TrangThai TEXT    NOT NULL DEFAULT 'Trong'
            CHECK (TrangThai IN ('Trong', 'CoKhach', 'ChoThanhToan', 'ChoDon')),
  MaKV      INTEGER NOT NULL REFERENCES KhuVuc (MaKV)
);

CREATE TABLE NhanVien (
  MaNV       INTEGER PRIMARY KEY,
  HoTen      TEXT NOT NULL,
  SDT        TEXT,
  VaiTro     TEXT NOT NULL
             CHECK (VaiTro IN ('PhucVu', 'Bep', 'Quay', 'ThuNgan', 'DonBan', 'QuanLy')),
  NgayVaoLam TEXT,
  TrangThai  TEXT NOT NULL DEFAULT 'DangLam'
             CHECK (TrangThai IN ('DangLam', 'NghiViec'))
);

CREATE TABLE TaiKhoan (
  TenDangNhap TEXT    PRIMARY KEY,
  MatKhauHash TEXT    NOT NULL,
  MaNV        INTEGER NOT NULL UNIQUE REFERENCES NhanVien (MaNV)
);

CREATE TABLE CaLamViec (
  MaCa       INTEGER PRIMARY KEY,
  TenCa      TEXT NOT NULL,
  GioBatDau  TEXT NOT NULL,
  GioKetThuc TEXT NOT NULL
);

-- Phân công ca: phục vụ có khu; mỗi nhân viên tối đa một khu trong một ca của một ngày
CREATE TABLE PhanCong (
  MaNV    INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  MaCa    INTEGER NOT NULL REFERENCES CaLamViec (MaCa),
  NgayLam TEXT    NOT NULL,
  MaKV    INTEGER REFERENCES KhuVuc (MaKV),  -- chỉ phục vụ có khu; thu ngân, dọn bàn để trống
  PRIMARY KEY (MaNV, MaCa, NgayLam)
);

CREATE TABLE BanGiaoCa (
  MaBG     INTEGER PRIMARY KEY,
  MaNVGiao INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  MaNVNhan INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  MaCa     INTEGER NOT NULL REFERENCES CaLamViec (MaCa),
  NgayLam  TEXT    NOT NULL,
  ThoiGian TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  GhiChu   TEXT,
  CHECK (MaNVGiao <> MaNVNhan)
);

CREATE TABLE DanhMuc (
  MaDM       INTEGER PRIMARY KEY,
  TenDM      TEXT    NOT NULL UNIQUE,
  ThuTu      INTEGER NOT NULL DEFAULT 0,
  NoiCheBien TEXT    NOT NULL CHECK (NoiCheBien IN ('Bep', 'Quay'))
);

CREATE TABLE MonAn (
  MaMon           INTEGER PRIMARY KEY,
  TenMon          TEXT    NOT NULL,
  MaDM            INTEGER NOT NULL REFERENCES DanhMuc (MaDM),
  DonGia          INTEGER NOT NULL CHECK (DonGia > 0),
  DonViTinh       TEXT    NOT NULL,
  ConPhucVu       INTEGER NOT NULL DEFAULT 1 CHECK (ConPhucVu IN (0, 1)),
  LaMonDacBiet    INTEGER NOT NULL DEFAULT 0 CHECK (LaMonDacBiet IN (0, 1)),
  ThoiGianCheBien INTEGER CHECK (ThoiGianCheBien >= 0)  -- phút, dự kiến
);

-- Một lần một nhóm khách ngồi; MaNV = phục vụ đang phụ trách
CREATE TABLE LuotPhucVu (
  MaLuot    INTEGER PRIMARY KEY,
  MaNV      INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  SoKhach   INTEGER NOT NULL CHECK (SoKhach > 0),
  GioVao    TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  GioRa     TEXT,
  TrangThai TEXT    NOT NULL DEFAULT 'DangPhucVu'
            CHECK (TrangThai IN ('DangPhucVu', 'ChoThanhToan', 'DaThanhToan', 'DaDong', 'BoVe'))
);

CREATE TABLE LuotPhucVu_Ban (
  MaLuot INTEGER NOT NULL REFERENCES LuotPhucVu (MaLuot),
  MaBan  INTEGER NOT NULL REFERENCES Ban (MaBan),
  TuLuc  TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  DenLuc TEXT,
  PRIMARY KEY (MaLuot, MaBan)
);

-- Một bàn chỉ thuộc tối đa 1 lượt đang mở (R1)
CREATE UNIQUE INDEX UX_LuotPhucVu_Ban_DangMo ON LuotPhucVu_Ban (MaBan) WHERE DenLuc IS NULL;

CREATE TABLE PhieuOrder (
  MaOrder  INTEGER PRIMARY KEY,
  MaLuot   INTEGER NOT NULL REFERENCES LuotPhucVu (MaLuot),
  MaNV     INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  ThoiGian TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
);

-- DonGiaBan chốt tại thời điểm gọi (R9)
CREATE TABLE ChiTietOrder (
  MaOrder    INTEGER NOT NULL REFERENCES PhieuOrder (MaOrder),
  STT        INTEGER NOT NULL CHECK (STT > 0),
  MaMon      INTEGER NOT NULL REFERENCES MonAn (MaMon),
  SoLuong    INTEGER NOT NULL CHECK (SoLuong > 0),
  DonGiaBan  INTEGER NOT NULL CHECK (DonGiaBan > 0),
  GhiChu     TEXT,
  NoiCheBien TEXT    NOT NULL CHECK (NoiCheBien IN ('Bep', 'Quay')),
  TrangThai  TEXT    NOT NULL DEFAULT 'DaDat'
             CHECK (TrangThai IN ('DaDat', 'DangChuanBi', 'SanSang', 'DaPhucVu',
                                  'ChoHuy', 'DaHuy', 'KhongPhucVu', 'TraLai')),
  LyDo       TEXT,
  PRIMARY KEY (MaOrder, STT)
);

CREATE TABLE LichSuTrangThaiMon (
  MaLS         INTEGER PRIMARY KEY,
  MaOrder      INTEGER NOT NULL,
  STT          INTEGER NOT NULL,
  TrangThaiCu  TEXT    CHECK (TrangThaiCu IN ('DaDat', 'DangChuanBi', 'SanSang', 'DaPhucVu',
                                              'ChoHuy', 'DaHuy', 'KhongPhucVu', 'TraLai')),
  TrangThaiMoi TEXT    NOT NULL
               CHECK (TrangThaiMoi IN ('DaDat', 'DangChuanBi', 'SanSang', 'DaPhucVu',
                                       'ChoHuy', 'DaHuy', 'KhongPhucVu', 'TraLai')),
  ThoiDiem     TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  MaNV         INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  LyDo         TEXT,
  FOREIGN KEY (MaOrder, STT) REFERENCES ChiTietOrder (MaOrder, STT)
);

-- Gộp yêu cầu chăm sóc (NV08) và sự cố (NV11); món liên quan có thể để trống
CREATE TABLE YeuCauSuCo (
  MaYC      INTEGER PRIMARY KEY,
  MaLuot    INTEGER NOT NULL REFERENCES LuotPhucVu (MaLuot),
  MaOrder   INTEGER,
  STT       INTEGER,
  Loai      TEXT    NOT NULL
            CHECK (Loai IN ('ChamSoc', 'SaiMon', 'ThieuMon', 'Cham', 'ChatLuong', 'Khac')),
  NoiDung   TEXT    NOT NULL,
  TrangThai TEXT    NOT NULL DEFAULT 'Moi' CHECK (TrangThai IN ('Moi', 'DangXuLy', 'DaXuLy')),
  MaNVTao   INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  MaNVXuLy  INTEGER REFERENCES NhanVien (MaNV),
  TGTao     TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  TGXuLy    TEXT,
  CachXuLy  TEXT,
  FOREIGN KEY (MaOrder, STT) REFERENCES ChiTietOrder (MaOrder, STT),
  CHECK ((MaOrder IS NULL) = (STT IS NULL))
);

-- Một lượt có thể có hóa đơn DaHuy rồi hóa đơn mới (D8): code kiểm tra "chỉ 1 hóa đơn chưa hủy"
CREATE TABLE HoaDon (
  MaHD           INTEGER PRIMARY KEY,
  MaLuot         INTEGER NOT NULL REFERENCES LuotPhucVu (MaLuot),
  MaNVThuNgan    INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  ThoiGianLap    TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  TamTinh        INTEGER NOT NULL CHECK (TamTinh >= 0),
  GiamGia        INTEGER NOT NULL DEFAULT 0 CHECK (GiamGia >= 0),
  LyDoGiam       TEXT,
  MaNVDuyetGiam  INTEGER REFERENCES NhanVien (MaNV),
  PhuThu         INTEGER NOT NULL DEFAULT 0 CHECK (PhuThu >= 0),
  TongTien       INTEGER NOT NULL CHECK (TongTien >= 0),
  TrangThai      TEXT    NOT NULL DEFAULT 'ChuaThanhToan'
                 CHECK (TrangThai IN ('ChuaThanhToan', 'DaThanhToan', 'DaHuy'))
);

-- Nhiều khoản trên một hóa đơn: chia đều, trả kết hợp.
-- SoTien là số tiền được tính vào hóa đơn (không gồm tiền thừa).
CREATE TABLE ThanhToan (
  MaTT         INTEGER PRIMARY KEY,
  MaHD         INTEGER NOT NULL REFERENCES HoaDon (MaHD),
  PhuongThuc   TEXT    NOT NULL CHECK (PhuongThuc IN ('TienMat', 'ChuyenKhoan')),
  SoTien       INTEGER NOT NULL CHECK (SoTien > 0),
  TienKhachDua INTEGER CHECK (TienKhachDua >= 0),
  TienThua     INTEGER CHECK (TienThua >= 0),
  ThoiGian     TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  MaNV         INTEGER NOT NULL REFERENCES NhanVien (MaNV)
);

CREATE INDEX IX_ChiTietOrder_HangDoi ON ChiTietOrder (NoiCheBien, TrangThai);
CREATE INDEX IX_PhieuOrder_Luot ON PhieuOrder (MaLuot);
