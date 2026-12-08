// Trang tạm cho các module chưa làm, để đăng nhập xong có chỗ chuyển tới.
// Router này gắn SAU CÙNG trong app.js nên route thật của module sẽ được dùng trước.
// Xóa từng dòng khi module thật đã có.
const express = require('express');
const { requireRole } = require('../middleware/auth');

const router = express.Router();

const TRANG_TAM = [
  { duongDan: '/phuc-vu', vaiTro: ['PhucVu', 'QuanLy'], ten: 'Phục vụ' },
  { duongDan: '/bep', vaiTro: ['Bep'], ten: 'Bếp' },
  { duongDan: '/quay', vaiTro: ['Quay'], ten: 'Quầy bia' },
  { duongDan: '/thu-ngan', vaiTro: ['ThuNgan'], ten: 'Thu ngân' },
  { duongDan: '/don-ban', vaiTro: ['DonBan'], ten: 'Dọn bàn' },
  { duongDan: '/quan-ly', vaiTro: ['QuanLy'], ten: 'Quản lý' },
];

for (const trang of TRANG_TAM) {
  router.get(trang.duongDan, requireRole(...trang.vaiTro), (req, res) => {
    res.render('trang-tam', { tieuDe: trang.ten, tenTrang: trang.ten });
  });
}

module.exports = router;
