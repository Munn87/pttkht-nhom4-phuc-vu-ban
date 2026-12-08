// Trang chủ tạm thời: kiểm tra server và CSDL chạy được (M2.1 sẽ thay bằng đăng nhập)
const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', (req, res) => {
  const khuVuc = db.prepare(`
    SELECT k.TenKV,
           COUNT(b.MaBan) AS SoBan,
           SUM(b.TrangThai <> ?) AS SoBanBan
    FROM KhuVuc k
    JOIN Ban b ON b.MaKV = k.MaKV
    GROUP BY k.MaKV
    ORDER BY k.MaKV
  `).all('Trong');

  res.render('trang-chu/index', { tieuDe: 'Trang chủ', khuVuc });
});

module.exports = router;
