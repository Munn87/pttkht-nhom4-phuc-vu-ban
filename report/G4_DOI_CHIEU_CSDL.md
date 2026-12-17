# G4 · Kiểm tra SQLite và truy vấn nghiệp vụ

17 bảng, 106 cột. 14 khóa đơn và 3 khóa ghép. 27 FK với 29 cặp cột. 31 CHECK, 3 chỉ mục riêng. Không coi chỉ mục có điều kiện trên MaBan là khóa ứng viên của cả bảng.

Nguồn là database/schema.sql chạy riêng trong bộ nhớ. Đối chiếu theo thứ tự bảng và cột Phụ lục C. Các mô tả cuối dòng được trích để kiểm tra tiếp về ngữ nghĩa. NN là NOT NULL ghi tường minh. PK là vị trí trong khóa.

## KhuVuc

Khóa khai báo (MaKV) xác định các cột còn lại theo mô hình.
- UNIQUE TenKV

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaKV|INTEGER|1|0|—||Khớp|Mã định danh khu vực tự tăng. |
|TenKV|TEXT|0|1|—||Khớp|Tên khu vực hiển thị (Trong nhà, Tầng 2, Vỉa hè). |
|MoTa|TEXT|0|0|—||Khớp|Mô tả đặc điểm không gian của khu vực. |

```sql
CREATE TABLE KhuVuc (
  MaKV  INTEGER PRIMARY KEY,
  TenKV TEXT NOT NULL UNIQUE,
  MoTa  TEXT
)
```

## Ban

Khóa khai báo (MaBan) xác định các cột còn lại theo mô hình.
- UNIQUE SoBan

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaBan|INTEGER|1|0|—||Khớp|Mã định danh bàn nội bộ. |
|SoBan|INTEGER|0|1|—||Khớp|Số hiệu bàn hiển thị trên sơ đồ (1--30). |
|SoGhe|INTEGER|0|1|—||Khớp|Số ghế ngồi tiêu chuẩn của bàn (dùng kiểm tra luật R1). |
|TrangThai|TEXT|0|1|'Trong'||Khớp|Trạng thái vận hành hiện tại của bàn. |
|MaKV|INTEGER|0|1|—|KhuVuc.MaKV|Khớp|Khu vực bố trí bàn (dùng kiểm tra phân quyền khu R6). |

```sql
CREATE TABLE Ban (
  MaBan     INTEGER PRIMARY KEY,
  SoBan     INTEGER NOT NULL UNIQUE,
  SoGhe     INTEGER NOT NULL CHECK (SoGhe > 0),
  TrangThai TEXT    NOT NULL DEFAULT 'Trong'
            CHECK (TrangThai IN ('Trong', 'CoKhach', 'ChoThanhToan', 'ChoDon')),
  MaKV      INTEGER NOT NULL REFERENCES KhuVuc (MaKV)
)
```

## NhanVien

Khóa khai báo (MaNV) xác định các cột còn lại theo mô hình.

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaNV|INTEGER|1|0|—||Khớp|Mã định danh nhân viên. |
|HoTen|TEXT|0|1|—||Khớp|Họ và tên đầy đủ của nhân viên. |
|SDT|TEXT|0|0|—||Khớp|Số điện thoại liên hệ (8--15 chữ số). |
|VaiTro|TEXT|0|1|—||Khớp|Vai trò tác nghiệp dùng để phân quyền và sinh menu. |
|NgayVaoLam|TEXT|0|0|—||Khớp|Ngày bắt đầu làm việc (YYYY-MM-DD). |
|TrangThai|TEXT|0|1|'DangLam'||Khớp|Trạng thái làm việc (nhân viên NghiViec bị khóa đăng nhập theo D13). |

```sql
CREATE TABLE NhanVien (
  MaNV       INTEGER PRIMARY KEY,
  HoTen      TEXT NOT NULL,
  SDT        TEXT,
  VaiTro     TEXT NOT NULL
             CHECK (VaiTro IN ('PhucVu', 'Bep', 'Quay', 'ThuNgan', 'DonBan', 'QuanLy')),
  NgayVaoLam TEXT,
  TrangThai  TEXT NOT NULL DEFAULT 'DangLam'
             CHECK (TrangThai IN ('DangLam', 'NghiViec'))
)
```

## TaiKhoan

Khóa khai báo (TenDangNhap) xác định các cột còn lại theo mô hình.
- UNIQUE MaNV

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|TenDangNhap|TEXT|1|0|—||Khớp|Tên đăng nhập duy nhất (chữ thường không dấu, số, ., _). |
|MatKhauHash|TEXT|0|1|—||Khớp|Chuỗi băm mật khẩu một chiều bằng thuật toán bcrypt. |
|MaNV|INTEGER|0|1|—|NhanVien.MaNV|Khớp|Nhân viên sở hữu tài khoản (quan hệ 1--0..1). |

```sql
CREATE TABLE TaiKhoan (
  TenDangNhap TEXT    PRIMARY KEY,
  MatKhauHash TEXT    NOT NULL,
  MaNV        INTEGER NOT NULL UNIQUE REFERENCES NhanVien (MaNV)
)
```

## CaLamViec

Khóa khai báo (MaCa) xác định các cột còn lại theo mô hình.

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaCa|INTEGER|1|0|—||Khớp|Mã định danh ca làm việc. |
|TenCa|TEXT|0|1|—||Khớp|Tên ca (Ca chiều, Ca tối). |
|GioBatDau|TEXT|0|1|—||Khớp|Giờ bắt đầu ca định dạng HH:MM. |
|GioKetThuc|TEXT|0|1|—||Khớp|Giờ kết thúc ca định dạng HH:MM. |

```sql
CREATE TABLE CaLamViec (
  MaCa       INTEGER PRIMARY KEY,
  TenCa      TEXT NOT NULL,
  GioBatDau  TEXT NOT NULL,
  GioKetThuc TEXT NOT NULL
)
```

## PhanCong

Khóa khai báo (MaNV, MaCa, NgayLam) xác định các cột còn lại theo mô hình.

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaNV|INTEGER|1|1|—|NhanVien.MaNV|Khớp|Mã nhân viên được phân ca trực. |
|MaCa|INTEGER|2|1|—|CaLamViec.MaCa|Khớp|Mã ca trực trong ngày. |
|NgayLam|TEXT|3|1|—||Khớp|Ngày trực định dạng YYYY-MM-DD. |
|MaKV|INTEGER|0|0|—|KhuVuc.MaKV|Khớp|Khu vực trực (bắt buộc với PhucVu; để NULL với ThuNgan, DonBan). |

```sql
CREATE TABLE PhanCong (
  MaNV    INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  MaCa    INTEGER NOT NULL REFERENCES CaLamViec (MaCa),
  NgayLam TEXT    NOT NULL,
  MaKV    INTEGER REFERENCES KhuVuc (MaKV),  -- chỉ phục vụ có khu; thu ngân, dọn bàn để trống
  PRIMARY KEY (MaNV, MaCa, NgayLam)
)
```

## BanGiaoCa

Khóa khai báo (MaBG) xác định các cột còn lại theo mô hình.

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaBG|INTEGER|1|0|—||Khớp|Mã biên bản bàn giao ca. |
|MaNVGiao|INTEGER|0|1|—|NhanVien.MaNV|Khớp|Nhân viên phục vụ ca trước chuyển giao lượt đang mở. |
|MaNVNhan|INTEGER|0|1|—|NhanVien.MaNV|Khớp|Nhân viên phục vụ tiếp nhận trách nhiệm các lượt bàn dở. |
|MaCa|INTEGER|0|1|—|CaLamViec.MaCa|Khớp|Mã ca thực hiện bàn giao. |
|NgayLam|TEXT|0|1|—||Khớp|Ngày làm việc của ca bàn giao (YYYY-MM-DD). |
|ThoiGian|TEXT|0|1|datetime('now', 'localtime')||Khớp|Thời điểm chốt biên bản bàn giao. |
|GhiChu|TEXT|0|0|—||Khớp|Lời dặn ca sau kèm danh sách mã lượt và số bàn được chuyển giao (D2). |

```sql
CREATE TABLE BanGiaoCa (
  MaBG     INTEGER PRIMARY KEY,
  MaNVGiao INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  MaNVNhan INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  MaCa     INTEGER NOT NULL REFERENCES CaLamViec (MaCa),
  NgayLam  TEXT    NOT NULL,
  ThoiGian TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  GhiChu   TEXT,
  CHECK (MaNVGiao <> MaNVNhan)
)
```

## DanhMuc

Khóa khai báo (MaDM) xác định các cột còn lại theo mô hình.
- UNIQUE TenDM

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaDM|INTEGER|1|0|—||Khớp|Mã nhóm danh mục thực đơn. |
|TenDM|TEXT|0|1|—||Khớp|Tên danh mục (Bia hơi, Bia chai, lon, Nước uống, Món nguội, Món chiên, Món nướng, Món xào, hấp, Lẩu). |
|ThuTu|INTEGER|0|1|0||Khớp|Thứ tự ưu tiên hiển thị trên thanh cuộn ngang. |
|NoiCheBien|TEXT|0|1|—||Khớp|Bộ phận mặc định tiếp nhận chế biến các món thuộc nhóm. |

```sql
CREATE TABLE DanhMuc (
  MaDM       INTEGER PRIMARY KEY,
  TenDM      TEXT    NOT NULL UNIQUE,
  ThuTu      INTEGER NOT NULL DEFAULT 0,
  NoiCheBien TEXT    NOT NULL CHECK (NoiCheBien IN ('Bep', 'Quay'))
)
```

## MonAn

Khóa khai báo (MaMon) xác định các cột còn lại theo mô hình.

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaMon|INTEGER|1|0|—||Khớp|Mã món (ánh xạ tới tệp ảnh mon-<MaMon>.jpg). |
|TenMon|TEXT|0|1|—||Khớp|Tên món ăn hoặc đồ uống. |
|MaDM|INTEGER|0|1|—|DanhMuc.MaDM|Khớp|Nhóm danh mục chứa món. |
|DonGia|INTEGER|0|1|—||Khớp|Đơn giá niêm yết hiện hành (số nguyên VNĐ). |
|DonViTinh|TEXT|0|1|—||Khớp|Đơn vị bán (cốc, ca, tháp, chai, lon, đĩa, con, bát, nồi). |
|ConPhucVu|INTEGER|0|1|1||Khớp|Cờ mở bán: 1 = đang phục vụ, 0 = tạm hết hàng (R8). |
|LaMonDacBiet|INTEGER|0|1|0||Khớp|Đánh dấu món đặc sản nổi bật của quán (1 = đặc biệt). |
|ThoiGianCheBien|INTEGER|0|0|—||Khớp|Thời gian chế biến dự kiến tính bằng phút. |

```sql
CREATE TABLE MonAn (
  MaMon           INTEGER PRIMARY KEY,
  TenMon          TEXT    NOT NULL,
  MaDM            INTEGER NOT NULL REFERENCES DanhMuc (MaDM),
  DonGia          INTEGER NOT NULL CHECK (DonGia > 0),
  DonViTinh       TEXT    NOT NULL,
  ConPhucVu       INTEGER NOT NULL DEFAULT 1 CHECK (ConPhucVu IN (0, 1)),
  LaMonDacBiet    INTEGER NOT NULL DEFAULT 0 CHECK (LaMonDacBiet IN (0, 1)),
  ThoiGianCheBien INTEGER CHECK (ThoiGianCheBien >= 0)  -- phút, dự kiến
)
```

## LuotPhucVu

Khóa khai báo (MaLuot) xác định các cột còn lại theo mô hình.

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaLuot|INTEGER|1|0|—||Khớp|Mã định danh lượt phục vụ. |
|MaNV|INTEGER|0|1|—|NhanVien.MaNV|Khớp|Nhân viên phục vụ đang chịu trách nhiệm chính (cập nhật khi bàn giao ca R7). |
|SoKhach|INTEGER|0|1|—||Khớp|Số lượng khách của đoàn (kiểm tra ghế R1 và giảm khách đoàn R10). |
|GioVao|TEXT|0|1|datetime('now', 'localtime')||Khớp|Thời điểm mở bàn đón khách. |
|GioRa|TEXT|0|0|—||Khớp|Thời điểm đóng lượt (DaDong hoặc BoVe). |
|TrangThai|TEXT|0|1|'DangPhucVu'||Khớp|Trạng thái vòng đời của lượt phục vụ. |

```sql
CREATE TABLE LuotPhucVu (
  MaLuot    INTEGER PRIMARY KEY,
  MaNV      INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  SoKhach   INTEGER NOT NULL CHECK (SoKhach > 0),
  GioVao    TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  GioRa     TEXT,
  TrangThai TEXT    NOT NULL DEFAULT 'DangPhucVu'
            CHECK (TrangThai IN ('DangPhucVu', 'ChoThanhToan', 'DaThanhToan', 'DaDong', 'BoVe'))
)
```

## LuotPhucVu_Ban

Khóa khai báo (MaLuot, MaBan) xác định các cột còn lại theo mô hình.
- CREATE UNIQUE INDEX UX_LuotPhucVu_Ban_DangMo ON LuotPhucVu_Ban (MaBan) WHERE DenLuc IS NULL

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaLuot|INTEGER|1|1|—|LuotPhucVu.MaLuot|Khớp|Mã lượt phục vụ (một lượt có nhiều dòng khi ghép bàn). |
|MaBan|INTEGER|2|1|—|Ban.MaBan|Khớp|Mã bàn gắn với lượt; chỉ mục UX_LuotPhucVu_Ban_DangMo cưỡng chế luật R1. |
|TuLuc|TEXT|0|1|datetime('now', 'localtime')||Khớp|Lần gần nhất bắt đầu dùng bàn này trong lượt. |
|DenLuc|TEXT|0|0|—||Khớp|Thời điểm giải phóng bàn (khi chuyển sang bàn khác hoặc khi đóng lượt; NULL = đang ngồi). |

```sql
CREATE TABLE LuotPhucVu_Ban (
  MaLuot INTEGER NOT NULL REFERENCES LuotPhucVu (MaLuot),
  MaBan  INTEGER NOT NULL REFERENCES Ban (MaBan),
  TuLuc  TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  DenLuc TEXT,
  PRIMARY KEY (MaLuot, MaBan)
)
```

## PhieuOrder

Khóa khai báo (MaOrder) xác định các cột còn lại theo mô hình.
- CREATE INDEX IX_PhieuOrder_Luot ON PhieuOrder (MaLuot)

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaOrder|INTEGER|1|0|—||Khớp|Mã phiếu gọi món (mỗi lần gửi thực đơn hoặc bấm +1 bia sinh 1 phiếu). |
|MaLuot|INTEGER|0|1|—|LuotPhucVu.MaLuot|Khớp|Lượt phục vụ phát sinh đợt gọi món (đánh chỉ mục IX_PhieuOrder_Luot). |
|MaNV|INTEGER|0|1|—|NhanVien.MaNV|Khớp|Nhân viên thao tác gửi phiếu order. |
|ThoiGian|TEXT|0|1|datetime('now', 'localtime')||Khớp|Mốc gốc tính tổng số phút chờ của mọi dòng món trong phiếu. |

```sql
CREATE TABLE PhieuOrder (
  MaOrder  INTEGER PRIMARY KEY,
  MaLuot   INTEGER NOT NULL REFERENCES LuotPhucVu (MaLuot),
  MaNV     INTEGER NOT NULL REFERENCES NhanVien (MaNV),
  ThoiGian TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
)
```

## ChiTietOrder

Khóa khai báo (MaOrder, STT) xác định các cột còn lại theo mô hình.
- CREATE INDEX IX_ChiTietOrder_HangDoi ON ChiTietOrder (NoiCheBien, TrangThai)

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaOrder|INTEGER|1|1|—|PhieuOrder.MaOrder|Khớp|Mã phiếu order chứa dòng món. |
|STT|INTEGER|2|1|—||Khớp|Số thứ tự dòng trong phiếu (1, 2, ), cho phép gọi lặp món khác ghi chú. |
|MaMon|INTEGER|0|1|—|MonAn.MaMon|Khớp|Mã món ăn / đồ uống được gọi. |
|SoLuong|INTEGER|0|1|—||Khớp|Số lượng đơn vị gọi (máy chủ giới hạn 1--99). |
|DonGiaBan|INTEGER|0|1|—||Khớp|Đơn giá chốt tại đúng thời điểm gọi theo quy tắc R9 (VNĐ). |
|GhiChu|TEXT|0|0|—||Khớp|Yêu cầu chế biến riêng (ít cay, không đá, không hành). |
|NoiCheBien|TEXT|0|1|—||Khớp|Bộ phận chế biến chốt lúc gửi phiếu (thuộc chỉ mục IX_ChiTietOrder_HangDoi). |
|TrangThai|TEXT|0|1|'DaDat'||Khớp|Trạng thái hiện hành trong 8 trạng thái vòng đời dòng món. |
|LyDo|TEXT|0|0|—||Khớp|Bản sao lý do hủy, từ chối hủy hoặc trả lại gần nhất. |

```sql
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
)
```

## LichSuTrangThaiMon

Khóa khai báo (MaLS) xác định các cột còn lại theo mô hình.

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaLS|INTEGER|1|0|—||Khớp|Mã bản ghi nhật ký tự tăng (dùng làm mốc đếm thông báo chưa đọc của Phục vụ). |
|MaOrder|INTEGER|0|1|—|ChiTietOrder.MaOrder|Khớp|Mã phiếu của dòng món thay đổi trạng thái. |
|STT|INTEGER|0|1|—|ChiTietOrder.STT|Khớp|Số thứ tự dòng món trong phiếu. |
|TrangThaiCu|TEXT|0|0|—||Khớp|Trạng thái trước khi đổi (NULL khi mới khởi tạo dòng DaDat). |
|TrangThaiMoi|TEXT|0|1|—||Khớp|Trạng thái mới sau thao tác. |
|ThoiDiem|TEXT|0|1|datetime('now', 'localtime')||Khớp|Thời điểm ghi nhận chuyển trạng thái (dùng đo đồng hồ nấu và báo cáo sản lượng bia). |
|MaNV|INTEGER|0|1|—|NhanVien.MaNV|Khớp|Nhân viên thực hiện thao tác chuyển trạng thái. |
|LyDo|TEXT|0|0|—||Khớp|Lý do đi kèm thao tác hủy, từ chối hủy, trả món hoặc khách bỏ về. |

```sql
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
)
```

## YeuCauSuCo

Khóa khai báo (MaYC) xác định các cột còn lại theo mô hình.

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaYC|INTEGER|1|0|—||Khớp|Mã yêu cầu chăm sóc hoặc phiếu sự cố. |
|MaLuot|INTEGER|0|1|—|LuotPhucVu.MaLuot|Khớp|Lượt phục vụ phát sinh yêu cầu / sự cố. |
|MaOrder|INTEGER|0|0|—|ChiTietOrder.MaOrder|Khớp|Mã phiếu chứa dòng món bị sự cố (để NULL với chăm sóc hoặc sự cố chung cả bàn). |
|STT|INTEGER|0|0|—|ChiTietOrder.STT|Khớp|Số thứ tự dòng món bị sự cố (đi kèm MaOrder). |
|Loai|TEXT|0|1|—||Khớp|Nhóm phân loại yêu cầu chăm sóc hoặc loại sự cố phục vụ. |
|NoiDung|TEXT|0|1|—||Khớp|Mô tả chi tiết yêu cầu hoặc hiện trạng sự cố (kèm tiền thất thoát nếu khách bỏ về). |
|TrangThai|TEXT|0|1|'Moi'||Khớp|Trạng thái tiến độ xử lý phiếu. |
|MaNVTao|INTEGER|0|1|—|NhanVien.MaNV|Khớp|Nhân viên lập phiếu. |
|MaNVXuLy|INTEGER|0|0|—|NhanVien.MaNV|Khớp|Nhân viên tiếp nhận / đóng phiếu (Phục vụ với ChamSoc; Quản lý với sự cố). |
|TGTao|TEXT|0|1|datetime('now', 'localtime')||Khớp|Thời điểm lập phiếu. |
|TGXuLy|TEXT|0|0|—||Khớp|Thời điểm hoàn tất / đóng phiếu. |
|CachXuLy|TEXT|0|0|—||Khớp|Phương án Quản lý chốt đóng sự cố (làm lại, trả món, 'Giảm giá cho bàn (X\%)', xử lý tại chỗ, hoặc 'Khách bỏ về'). |

```sql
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
)
```

## HoaDon

Khóa khai báo (MaHD) xác định các cột còn lại theo mô hình.

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaHD|INTEGER|1|0|—||Khớp|Mã hóa đơn (hiển thị dạng HD-0001). |
|MaLuot|INTEGER|0|1|—|LuotPhucVu.MaLuot|Khớp|Lượt phục vụ được tính tiền (mỗi lượt tối đa 01 hóa đơn khác DaHuy theo D8). |
|MaNVThuNgan|INTEGER|0|1|—|NhanVien.MaNV|Khớp|Nhân viên Thu ngân (hoặc Quản lý) khởi tạo hóa đơn. |
|ThoiGianLap|TEXT|0|1|datetime('now', 'localtime')||Khớp|Thời điểm lập hóa đơn. |
|TamTinh|INTEGER|0|1|—||Khớp|Tổng tiền các dòng món tính tiền theo quy tắc R3 và R9 (VNĐ). |
|GiamGia|INTEGER|0|1|0||Khớp|Số tiền giảm giá tính bằng đồng (VNĐ). |
|LyDoGiam|TEXT|0|0|—||Khớp|Lý do giảm giá cố định (Bù sự cố, Khách đoàn; NULL khi không giảm). |
|MaNVDuyetGiam|INTEGER|0|0|—|NhanVien.MaNV|Khớp|Mã Quản lý duyệt mức giảm bù sự cố 1\%--100\% (NULL khi Thu ngân tự giảm 10\%). |
|PhuThu|INTEGER|0|1|0||Khớp|Dự phòng, chưa dùng khi thu. |
|TongTien|INTEGER|0|1|—||Khớp|Tổng tiền khách phải thanh toán (TamTinh - GiamGia). |
|TrangThai|TEXT|0|1|'ChuaThanhToan'||Khớp|Ứng dụng chặn thu tiếp sau tất toán. CHECK chỉ giới hạn giá trị trạng thái. |

```sql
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
)
```

## ThanhToan

Khóa khai báo (MaTT) xác định các cột còn lại theo mô hình.

|Cột|Kiểu|PK|NN|Mặc định|Đích FK|Cột, kiểu, PK, NN, mặc định|Mô tả C|
|---|---|---|---|---|---|---|---|
|MaTT|INTEGER|1|0|—||Khớp|Mã giao dịch thu tiền (một hóa đơn có thể có nhiều khoản thu kết hợp theo D15). |
|MaHD|INTEGER|0|1|—|HoaDon.MaHD|Khớp|Hóa đơn được thanh toán. |
|PhuongThuc|TEXT|0|1|—||Khớp|Phương thức thanh toán (tiền mặt hoặc chuyển khoản QR). |
|SoTien|INTEGER|0|1|—||Khớp|Khoản thực thu, không gồm tiền thừa. Miễn phí không tạo dòng này. |
|TienKhachDua|INTEGER|0|0|—||Khớp|Tổng tiền mặt khách đưa (chỉ ghi khi PhuongThuc = 'TienMat'). |
|TienThua|INTEGER|0|0|—||Khớp|Chỉ với tiền mặt (TienKhachDua - SoTien). |
|ThoiGian|TEXT|0|1|datetime('now', 'localtime')||Khớp|Thời điểm thu tiền (dùng lọc tổng kết ca và chốt kỳ báo cáo doanh thu). |
|MaNV|INTEGER|0|1|—|NhanVien.MaNV|Khớp|Nhân viên trực tiếp thu khoản tiền này (dùng đối soát két cá nhân). |

```sql
CREATE TABLE ThanhToan (
  MaTT         INTEGER PRIMARY KEY,
  MaHD         INTEGER NOT NULL REFERENCES HoaDon (MaHD),
  PhuongThuc   TEXT    NOT NULL CHECK (PhuongThuc IN ('TienMat', 'ChuyenKhoan')),
  SoTien       INTEGER NOT NULL CHECK (SoTien > 0),
  TienKhachDua INTEGER CHECK (TienKhachDua >= 0),
  TienThua     INTEGER CHECK (TienThua >= 0),
  ThoiGian     TEXT    NOT NULL DEFAULT (datetime('now', 'localtime')),
  MaNV         INTEGER NOT NULL REFERENCES NhanVien (MaNV)
)
```

## Điểm cần lưu ý

Tên đăng nhập kiểu TEXT cần điều kiện khác NULL ở tầng ứng dụng. DDL không chứng minh các luật chuyển trạng thái. Giá và nơi chế biến phản ánh lúc gửi. Để suy ra MaMon quyết định NoiCheBien trên toàn bộ lịch sử cần thêm giả thiết món không đổi nhóm và nhóm không đổi nơi chế biến. Hai trường tiền mặt có thể để trống khi chuyển khoản. Phụ thu chưa có luồng nhập. Phân tích này không chứng nhận 3NF cho toàn bộ 17 bảng.

Trong src/routes/order.js, giaoDichGuiPhieu hủy hóa đơn tạm trước khi xét changes của UPDATE lượt. Nếu UPDATE trả 0, nhánh trả đối tượng lỗi không tự hoàn tác. Đây là điểm phòng vệ, chưa tái hiện được với trạng thái vừa đọc trong IMMEDIATE. giaoDichChuyenBan ném ngoại lệ khi đóng dòng bàn cũ thất bại. Trong bep-quay.js, giaoDichDoi kiểm tra cả nhóm trước vòng ghi nhưng không đối chiếu changes cho từng dòng. Không suy diễn lỗi ghi đồng thời từ việc thiếu kiểm tra này.