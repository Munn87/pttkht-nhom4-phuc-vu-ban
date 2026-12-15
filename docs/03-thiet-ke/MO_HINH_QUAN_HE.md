# MÔ HÌNH QUAN HỆ (17 bảng)

Sinh từ [`database/schema.sql`](../../database/schema.sql). Sơ đồ mức khái niệm (Peter Chen): [`ERD_KhaiNiem.drawio`](ERD_KhaiNiem.drawio); sơ đồ mức logic / vật lý (Crow's Foot, 17 bảng): [`ERD.drawio`](ERD.drawio).

Ký hiệu: **in đậm** = khóa chính; *in nghiêng* = khóa ngoại; `?` = được để trống.

- **KhuVuc** (**MaKV**, TenKV, MoTa?)
- **Ban** (**MaBan**, SoBan, SoGhe, TrangThai, *MaKV*)
  - (MaKV) → KhuVuc (MaKV)
- **NhanVien** (**MaNV**, HoTen, SDT?, VaiTro, NgayVaoLam?, TrangThai)
- **TaiKhoan** (**TenDangNhap**, MatKhauHash, *MaNV*)
  - (MaNV) → NhanVien (MaNV)
- **CaLamViec** (**MaCa**, TenCa, GioBatDau, GioKetThuc)
- **PhanCong** (***MaNV***, ***MaCa***, **NgayLam**, *MaKV*?)
  - (MaKV) → KhuVuc (MaKV)
  - (MaCa) → CaLamViec (MaCa)
  - (MaNV) → NhanVien (MaNV)
- **BanGiaoCa** (**MaBG**, *MaNVGiao*, *MaNVNhan*, *MaCa*, NgayLam, ThoiGian, GhiChu?)
  - (MaCa) → CaLamViec (MaCa)
  - (MaNVNhan) → NhanVien (MaNV)
  - (MaNVGiao) → NhanVien (MaNV)
- **DanhMuc** (**MaDM**, TenDM, ThuTu, NoiCheBien)
- **MonAn** (**MaMon**, TenMon, *MaDM*, DonGia, DonViTinh, ConPhucVu, LaMonDacBiet, ThoiGianCheBien?)
  - (MaDM) → DanhMuc (MaDM)
- **LuotPhucVu** (**MaLuot**, *MaNV*, SoKhach, GioVao, GioRa?, TrangThai)
  - (MaNV) → NhanVien (MaNV)
- **LuotPhucVu_Ban** (***MaLuot***, ***MaBan***, TuLuc, DenLuc?)
  - (MaBan) → Ban (MaBan)
  - (MaLuot) → LuotPhucVu (MaLuot)
- **PhieuOrder** (**MaOrder**, *MaLuot*, *MaNV*, ThoiGian)
  - (MaNV) → NhanVien (MaNV)
  - (MaLuot) → LuotPhucVu (MaLuot)
- **ChiTietOrder** (***MaOrder***, **STT**, *MaMon*, SoLuong, DonGiaBan, GhiChu?, NoiCheBien, TrangThai, LyDo?)
  - (MaMon) → MonAn (MaMon)
  - (MaOrder) → PhieuOrder (MaOrder)
- **LichSuTrangThaiMon** (**MaLS**, *MaOrder*, *STT*, TrangThaiCu?, TrangThaiMoi, ThoiDiem, *MaNV*, LyDo?)
  - (MaOrder, STT) → ChiTietOrder (MaOrder, STT)
  - (MaNV) → NhanVien (MaNV)
- **YeuCauSuCo** (**MaYC**, *MaLuot*, *MaOrder*?, *STT*?, Loai, NoiDung, TrangThai, *MaNVTao*, *MaNVXuLy*?, TGTao, TGXuLy?, CachXuLy?)
  - (MaOrder, STT) → ChiTietOrder (MaOrder, STT)
  - (MaNVXuLy) → NhanVien (MaNV)
  - (MaNVTao) → NhanVien (MaNV)
  - (MaLuot) → LuotPhucVu (MaLuot)
- **HoaDon** (**MaHD**, *MaLuot*, *MaNVThuNgan*, ThoiGianLap, TamTinh, GiamGia, LyDoGiam?, *MaNVDuyetGiam*?, PhuThu, TongTien, TrangThai)
  - (MaNVDuyetGiam) → NhanVien (MaNV): để trống khi thu ngân tự giảm ≤ 10% (D7); ghi mã quản lý khi áp dụng mức giảm bù sự cố do quản lý tự nhập (1–100%) từ phiếu sự cố (UC17)
  - (MaNVThuNgan) → NhanVien (MaNV)
  - (MaLuot) → LuotPhucVu (MaLuot)
- **ThanhToan** (**MaTT**, *MaHD*, PhuongThuc, SoTien, TienKhachDua?, TienThua?, ThoiGian, *MaNV*)
  - (MaNV) → NhanVien (MaNV)
  - (MaHD) → HoaDon (MaHD)

## Dữ liệu dư thừa có chủ đích

Nhóm chốt ngày 08/12: **giữ nguyên các cột dưới đây, không đổi `schema.sql`**.

| Cột | Vì sao lưu | Cách giữ đúng |
| --- | --- | --- |
| `ChiTietOrder.NoiCheBien` | Chốt nơi chế biến tại thời điểm gọi, giống `DonGiaBan` chốt giá. Sửa danh mục hoặc chuyển món sang danh mục khác không làm món đã gửi đổi nơi làm | Lấy từ `DanhMuc` khi gửi món, sau đó không sửa |
| `ChiTietOrder.TrangThai` | Trạng thái hiện tại để bếp, quầy lọc nhanh và chống ghi đè (`UPDATE ... WHERE TrangThai = <cũ>`); `LichSuTrangThaiMon` là nhật ký | Cập nhật món và ghi lịch sử trong cùng một transaction |
| `ChiTietOrder.LyDo` | Dư thừa: bản sao lý do mới nhất trong lịch sử, giữ để hiển thị cho tiện | Ghi cùng lúc với dòng lịch sử |
| `Ban.TrangThai` | `CoKhach`, `ChoThanhToan` suy ra được từ lượt đang mở, nhưng `ChoDon` và `Trong` thì không: không có dữ liệu nào khác cho biết bàn đã được dọn | Đổi cùng transaction với lượt; mọi bàn của lượt đổi cùng nhau |
| `HoaDon.TamTinh` | Số chốt khi lập hóa đơn. Hóa đơn tạm bị hủy (R11) vẫn giữ lại, tính lại từ chi tiết món sẽ gồm cả món gọi sau | Tính một lần khi lập hóa đơn |
| `HoaDon.TongTien` | Thuộc tính suy diễn (`TamTinh - GiamGia + PhuThu`), giữ làm giá trị chốt | Tính cùng lúc với `TamTinh` |
| `ThanhToan.TienThua` | Thuộc tính suy diễn (`TienKhachDua - SoTien`), giữ để in hóa đơn | Tính khi ghi nhận thanh toán |

`KhuVuc.MoTa` là thuộc tính mô tả không bắt buộc, không gây dư thừa; hiện giao diện chưa dùng.

Nếu cần vẽ ER mức khái niệm: đánh dấu `TongTien`, `TienThua` là thuộc tính suy diễn (ký hiệu Chen: elip nét đứt).
