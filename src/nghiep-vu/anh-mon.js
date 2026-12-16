// Quản lý đường dẫn và lưu ảnh món ăn theo quy ước /images/mon/mon-<MaMon>.jpg.
// Không cần thêm cột vào bảng MonAn (giữ nguyên schema.sql / ERD); món chưa có ảnh dùng mac-dinh.svg.
const fs = require('fs');
const path = require('path');

const THU_MUC_ANH = path.join(__dirname, '..', 'public', 'images', 'mon');
const ANH_MAC_DINH = '/images/mon/mac-dinh.svg';
const GIOI_HAN_BYTE = 100 * 1024;

function anhMon(maMon) {
  const id = Number(maMon);
  if (!Number.isInteger(id) || id <= 0) return ANH_MAC_DINH;
  const duongDan = path.join(THU_MUC_ANH, `mon-${id}.jpg`);
  try {
    const st = fs.statSync(duongDan);
    if (st.isFile() && st.size > 0) return `/images/mon/mon-${id}.jpg?v=${Math.trunc(st.mtimeMs)}`;
  } catch {
    // Chưa có file ảnh riêng -> dùng ảnh mặc định
  }
  return ANH_MAC_DINH;
}

// Lưu ảnh JPEG đã nén ở trình duyệt (data URL) thành mon-<MaMon>.jpg. Trả { ok, loi }.
function luuAnhMon(maMon, dataUrl) {
  if (!dataUrl || typeof dataUrl !== 'string') return { ok: true };
  const chuoi = dataUrl.trim();
  if (!chuoi) return { ok: true };
  const khop = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(chuoi);
  if (!khop) return { ok: false, loi: 'Ảnh không hợp lệ. Chọn file JPG, PNG hoặc WebP.' };
  const buf = Buffer.from(khop[1], 'base64');
  if (buf.length < 256 || buf.length > GIOI_HAN_BYTE) {
    return { ok: false, loi: 'Ảnh quá lớn sau khi nén, hãy chọn ảnh khác.' };
  }
  // Kiểm tra magic bytes JPEG (FF D8 FF)
  if (buf[0] !== 0xFF || buf[1] !== 0xD8 || buf[2] !== 0xFF) {
    return { ok: false, loi: 'Dữ liệu ảnh không phải định dạng JPEG hợp lệ.' };
  }
  fs.mkdirSync(THU_MUC_ANH, { recursive: true });
  fs.writeFileSync(path.join(THU_MUC_ANH, `mon-${Number(maMon)}.jpg`), buf);
  return { ok: true };
}

module.exports = { anhMon, luuAnhMon, ANH_MAC_DINH };
