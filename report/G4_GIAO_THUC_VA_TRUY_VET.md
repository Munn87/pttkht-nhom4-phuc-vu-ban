# G4 · Chỉ mục kiểm giao thức và bằng chứng

## Đường dẫn và phản hồi

Tiền tố theo src/app.js và router.use của quan-ly.js. Mỗi dòng trích dấu hiệu trả lời trực tiếp trong đoạn giữa hai khai báo router. Cần đọc thêm hàm dùng chung, middleware và điều kiện riêng của Bếp, Quầy. Không phải nhật ký chạy từng HTTP. Không tính trang-tam.js đăng ký động.

|Tuyến|Tệp và dòng|Lời gọi trong đoạn|Mã ghi trực tiếp|
|---|---|---|---|
|GET /|[auth 22](../src/routes/auth.js#L22)|redirect||
|GET /login|[auth 29](../src/routes/auth.js#L29)|redirect||
|POST /login|[auth 36](../src/routes/auth.js#L36)|redirect||
|POST /logout|[auth 70](../src/routes/auth.js#L70)|redirect||
|GET /quan-ly|[quan-ly 20](../src/routes/quan-ly.js#L20)|render||
|GET /quan-ly/phan-cong|[quan-ly 77](../src/routes/quan-ly.js#L77)|redirect, render||
|POST /quan-ly/phan-cong|[quan-ly 139](../src/routes/quan-ly.js#L139)|||
|POST /quan-ly/phan-cong/chep-tuan-truoc|[quan-ly 140](../src/routes/quan-ly.js#L140)|render|404|
|GET /quan-ly/mon|[quan-ly 215](../src/routes/quan-ly.js#L215)|render||
|GET /quan-ly/mon/them|[quan-ly 226](../src/routes/quan-ly.js#L226)|||
|POST /quan-ly/mon/them|[quan-ly 228](../src/routes/quan-ly.js#L228)|redirect||
|GET /quan-ly/mon/:maMon/sua|[quan-ly 239](../src/routes/quan-ly.js#L239)|||
|POST /quan-ly/mon/:maMon/sua|[quan-ly 245](../src/routes/quan-ly.js#L245)|redirect||
|POST /quan-ly/mon/:maMon/het-mon|[quan-ly 257](../src/routes/quan-ly.js#L257)|redirect||
|POST /quan-ly/mon/:maMon/ban-lai|[quan-ly 278](../src/routes/quan-ly.js#L278)|redirect||
|GET /quan-ly/su-co|[quan-ly 313](../src/routes/quan-ly.js#L313)|render||
|GET /quan-ly/su-co/so-moi|[quan-ly 323](../src/routes/quan-ly.js#L323)|json, redirect||
|POST /quan-ly/su-co/:maYC/nhan|[quan-ly 342](../src/routes/quan-ly.js#L342)|||
|POST /quan-ly/su-co/:maYC/dong|[quan-ly 421](../src/routes/quan-ly.js#L421)|||
|POST /quan-ly/luot/:maLuot/bo-ve|[quan-ly 519](../src/routes/quan-ly.js#L519)|json, render|400, 404, 409, 422|
|GET /quan-ly/bao-cao|[quan-ly 552](../src/routes/quan-ly.js#L552)|render||
|GET /quan-ly/bao-cao/xuat.csv|[quan-ly 557](../src/routes/quan-ly.js#L557)|send||
|GET /phuc-vu/ban-giao-ca|[ban-giao-ca 112](../src/routes/ban-giao-ca.js#L112)|render||
|POST /phuc-vu/ban-giao-ca|[ban-giao-ca 165](../src/routes/ban-giao-ca.js#L165)|redirect||
|GET /phuc-vu/mo-ban|[mo-ban 41](../src/routes/mo-ban.js#L41)|render||
|POST /phuc-vu/mo-ban|[mo-ban 68](../src/routes/mo-ban.js#L68)|redirect, render|403|
|GET /phuc-vu|[nhan-ca 201](../src/routes/nhan-ca.js#L201)|render||
|GET /phuc-vu/so-do-ban|[nhan-ca 217](../src/routes/nhan-ca.js#L217)|render||
|GET /phuc-vu/uu-tien|[nhan-ca 223](../src/routes/nhan-ca.js#L223)|render||
|GET /phuc-vu/thong-bao/chua-xem|[nhan-ca 230](../src/routes/nhan-ca.js#L230)|json||
|GET /phuc-vu/ban/:maBan|[order 122](../src/routes/order.js#L122)|redirect, render|404|
|GET /phuc-vu/luot/:maLuot/chi-tiet|[order 135](../src/routes/order.js#L135)|render||
|GET /phuc-vu/luot/:maLuot/goi-mon|[order 139](../src/routes/order.js#L139)|json, redirect, render|404, 409|
|POST /phuc-vu/luot/:maLuot/goi-mon|[order 256](../src/routes/order.js#L256)||400|
|POST /phuc-vu/luot/:maLuot/them-bia|[order 263](../src/routes/order.js#L263)||404|
|POST /phuc-vu/luot/:maLuot/mon/:maOrder/:stt/huy|[order 292](../src/routes/order.js#L292)|json|400, 404, 409|
|POST /phuc-vu/luot/:maLuot/mon/:maOrder/:stt/sua|[order 334](../src/routes/order.js#L334)|json|400, 404, 409|
|POST /phuc-vu/luot/:maLuot/mon/:maOrder/:stt/da-phuc-vu|[order 364](../src/routes/order.js#L364)|json|400, 404, 409|
|POST /phuc-vu/luot/:maLuot/yeu-cau-thanh-toan|[order 403](../src/routes/order.js#L403)|json|409, 422|
|GET /phuc-vu/thong-bao|[order 475](../src/routes/order.js#L475)|render||
|GET /phuc-vu/thong-bao/noi-dung|[order 480](../src/routes/order.js#L480)|render||
|GET /phuc-vu/luot/:maLuot/su-co|[order 507](../src/routes/order.js#L507)|redirect, render|404|
|POST /phuc-vu/luot/:maLuot/su-co|[order 530](../src/routes/order.js#L530)|redirect, render|404|
|POST /phuc-vu/luot/:maLuot/su-co/:maYC/xong|[order 561](../src/routes/order.js#L561)|json|400, 409|
|GET /phuc-vu/luot/:maLuot/chuyen-ban|[order 615](../src/routes/order.js#L615)|redirect, render|404|
|POST /phuc-vu/luot/:maLuot/chuyen-ban|[order 636](../src/routes/order.js#L636)|redirect, render|403|
|GET /thu-ngan|[thu-ngan 158](../src/routes/thu-ngan.js#L158)|render||
|GET /thu-ngan/danh-sach|[thu-ngan 181](../src/routes/thu-ngan.js#L181)|json, render||
|POST /thu-ngan/luot/:maLuot/hoa-don|[thu-ngan 189](../src/routes/thu-ngan.js#L189)|render|409|
|POST /thu-ngan/hoa-don/:maHD/giam-gia|[thu-ngan 202](../src/routes/thu-ngan.js#L202)|json|400, 404, 409, 422|
|POST /thu-ngan/hoa-don/:maHD/thanh-toan|[thu-ngan 260](../src/routes/thu-ngan.js#L260)|json|400, 409, 422|
|POST /thu-ngan/hoa-don/:maHD/mien-phi|[thu-ngan 290](../src/routes/thu-ngan.js#L290)|json|409|
|POST /thu-ngan/hoa-don/:maHD/dong-luot|[thu-ngan 315](../src/routes/thu-ngan.js#L315)|json|409|
|GET /don-ban|[don-ban 59](../src/routes/don-ban.js#L59)|render||
|GET /don-ban/danh-sach|[don-ban 63](../src/routes/don-ban.js#L63)|render||
|POST /don-ban/xong|[don-ban 85](../src/routes/don-ban.js#L85)|json|400, 409|
|GET /bep|[bep-quay 171](../src/routes/bep-quay.js#L171)|render||
|GET /quay|[bep-quay 171](../src/routes/bep-quay.js#L171)|render||
|GET /bep/hang-doi|[bep-quay 181](../src/routes/bep-quay.js#L181)|render||
|GET /quay/hang-doi|[bep-quay 181](../src/routes/bep-quay.js#L181)|render||
|GET /bep/mon-an|[bep-quay 182](../src/routes/bep-quay.js#L182)|json, render||
|GET /quay/mon-an|[bep-quay 182](../src/routes/bep-quay.js#L182)|json, render||
|POST /bep/mon/:hanhDong|[bep-quay 187](../src/routes/bep-quay.js#L187)|json|400, 404, 409|
|POST /quay/mon/:hanhDong|[bep-quay 187](../src/routes/bep-quay.js#L187)|json|400, 404, 409|
|POST /bep/het-mon|[bep-quay 229](../src/routes/bep-quay.js#L229)|json|409|
|POST /quay/het-mon|[bep-quay 229](../src/routes/bep-quay.js#L229)|json|409|
|POST /bep/ban-lai|[bep-quay 239](../src/routes/bep-quay.js#L239)|json|409|
|POST /quay/ban-lai|[bep-quay 239](../src/routes/bep-quay.js#L239)|json|409|
|GET /quan-ly/nhan-vien|[nhan-vien 78](../src/routes/nhan-vien.js#L78)|||
|POST /quan-ly/nhan-vien/them|[nhan-vien 95](../src/routes/nhan-vien.js#L95)|||
|POST /quan-ly/nhan-vien/:maNV/sua|[nhan-vien 118](../src/routes/nhan-vien.js#L118)|||
|POST /quan-ly/nhan-vien/:maNV/mat-khau|[nhan-vien 128](../src/routes/nhan-vien.js#L128)|||
|POST /quan-ly/nhan-vien/:maNV/nghi-viec|[nhan-vien 144](../src/routes/nhan-vien.js#L144)|||
|POST /quan-ly/nhan-vien/:maNV/di-lam-lai|[nhan-vien 154](../src/routes/nhan-vien.js#L154)|||

## Nơi phát sự kiện trong routes

Ở thu-ngan.js, thu một phần trả JSON nhưng không gọi emit khi kq.xong sai. Trang tổng quan lắng nghe năm tên và có chu kỳ 30 giây. Cơ chế mất kết nối 5 giây nằm ở public/js/realtime.js.

- quan-ly 270 · `req.app.get('io').to(phong).emit('item:unavailable', { maMon: mon.MaMon });`
- quan-ly 284 · `req.app.get('io').to(['quan-ly', NoiCheBien === 'Bep' ? 'bep' : 'quay']).emit('item:unavailable', { maMon: mon.MaMon });`
- quan-ly 346 · `req.app.get('io').to(['quan-ly', 'thu-ngan', 'phuc-vu:' + luot.MaNV]).emit('issue:new', { maLuot: luot.MaLuot, maYC });`
- quan-ly 442 · `io.to(['quan-ly', 'thu-ngan', 'phuc-vu:' + y.MaNVPhuTrach]).emit('issue:new', {`
- quan-ly 446 · `io.to(['quan-ly', phongNoi, 'phuc-vu:' + y.MaNVPhuTrach]).emit('item:status', {`
- quan-ly 450 · `if (maOrderMoi) io.to([phongNoi, 'quan-ly']).emit('order:new', { maLuot: y.MaLuot, maOrder: maOrderMoi });`
- quan-ly 535 · `io.to(['bep', 'quay', 'quan-ly', 'phuc-vu:' + kq.luot.MaNV]).emit('item:status', { maLuot });`
- quan-ly 536 · `io.to(['quan-ly', 'thu-ngan', 'don-ban', 'phuc-vu:' + kq.luot.MaNV]).emit('table:status', { maLuot, choDon: true });`
- ban-giao-ca 197 · `.emit('table:status', {});`
- mo-ban 91 · `req.app.get('io').to(['quan-ly', 'phuc-vu:' + nguoiDung.MaNV]).emit('table:status', { maLuot: kq.maLuot, dsBan: dsMaBan });`
- order 246 · `io.to([...kq.phong, 'quan-ly']).emit('order:new', { maLuot, maOrder: kq.maOrder });`
- order 248 · `if (kq.moLai) io.to(['thu-ngan', 'quan-ly', 'phuc-vu:' + luot.MaNVPhuTrach]).emit('table:status', { maLuot });`
- order 311 · `req.app.get('io').to([PHONG_NOI_CHE_BIEN[kq.dong.NoiCheBien], 'quan-ly']).emit('item:status', {`
- order 349 · `req.app.get('io').to([PHONG_NOI_CHE_BIEN[kq.dong.NoiCheBien], 'quan-ly']).emit('item:status', {`
- order 372 · `req.app.get('io').to([PHONG_NOI_CHE_BIEN[kq.dong.NoiCheBien], 'quan-ly', 'phuc-vu:' + luot.MaNVPhuTrach]).emit('item:status', {`
- order 415 · `io.to(['thu-ngan', 'quan-ly']).emit('bill:requested', { maLuot });`
- order 416 · `io.to(['quan-ly', 'phuc-vu:' + luot.MaNVPhuTrach]).emit('table:status', { maLuot });`
- order 553 · `req.app.get('io').to(phong).emit('issue:new', { maLuot: luot.MaLuot, maYC: kq.maYC });`
- order 567 · `req.app.get('io').to(['quan-ly', 'phuc-vu:' + luot.MaNVPhuTrach]).emit('issue:new', { maLuot, maYC });`
- order 656 · `io.to(['quan-ly', 'don-ban', 'phuc-vu:' + kq.maNV]).emit('table:status', { maLuot, dsBan: [maBanCu, maBanMoi], choDon: true });`
- order 657 · `io.to(['bep', 'quay']).emit('item:status', { maLuot });`
- thu-ngan 270 · `if (kq.xong) req.app.get('io').to(['quan-ly', 'phuc-vu:' + kq.maNVPhuTrach]).emit('table:status', { maLuot: kq.maLuot });`
- thu-ngan 293 · `req.app.get('io').to(['quan-ly', 'phuc-vu:' + kq.maNVPhuTrach]).emit('table:status', { maLuot: kq.maLuot });`
- thu-ngan 318 · `req.app.get('io').to(['don-ban', 'quan-ly', 'thu-ngan', 'phuc-vu:' + kq.maNVPhuTrach]).emit('table:status', { dsBan: kq.dsBan, choDon: true });`
- don-ban 103 · `req.app.get('io').to(phong).emit('table:status', { dsBan: daDon.map((d) => d.maBan) });`
- bep-quay 203 · `req.app.get('io').to(phong).emit('item:status', {`
- bep-quay 235 · `req.app.get('io').to(phong).emit('item:unavailable', { maMon: mon.maMon });`
- bep-quay 243 · `req.app.get('io').to(['quan-ly', phongNoi]).emit('item:unavailable', { maMon: mon.maMon });`

## Mã ca trong Phụ lục D và E

Đã kiểm tra sự hiện diện từng mã, chưa xác minh toàn bộ ý nghĩa từng liên kết. Theo liên kết để đọc hàm thử, đặc biệt các kiểm tra bang và dung. Lời gọi vai có thể chỉ là bước chuẩn bị.

|Ca|Dòng trong bộ gốc|Dòng D|Dòng E|
|---|---|---|---|
|TC-R01-01|[227](../tests/chay-test-luat.js#L227)|[40](chapters/pl_c_kiem_thu.tex#L40)|[50](chapters/pl_e_truy_vet.tex#L50)|
|TC-R01-02|[235](../tests/chay-test-luat.js#L235)|[41](chapters/pl_c_kiem_thu.tex#L41)|[50](chapters/pl_e_truy_vet.tex#L50)|
|TC-R01-03|[242](../tests/chay-test-luat.js#L242)|[42](chapters/pl_c_kiem_thu.tex#L42)|[50](chapters/pl_e_truy_vet.tex#L50)|
|TC-R01-04|[252](../tests/chay-test-luat.js#L252)|[43](chapters/pl_c_kiem_thu.tex#L43)|[50](chapters/pl_e_truy_vet.tex#L50), [91](chapters/pl_e_truy_vet.tex#L91)|
|TC-R03-01|[261](../tests/chay-test-luat.js#L261)|[67](chapters/pl_c_kiem_thu.tex#L67)|[55](chapters/pl_e_truy_vet.tex#L55)|
|TC-R03-02|[262](../tests/chay-test-luat.js#L262)|[68](chapters/pl_c_kiem_thu.tex#L68)|[60](chapters/pl_e_truy_vet.tex#L60)|
|TC-R03-03|[263](../tests/chay-test-luat.js#L263)|[69](chapters/pl_c_kiem_thu.tex#L69)|[60](chapters/pl_e_truy_vet.tex#L60)|
|TC-R04-01|[278](../tests/chay-test-luat.js#L278)|[75](chapters/pl_c_kiem_thu.tex#L75)|[61](chapters/pl_e_truy_vet.tex#L61)|
|TC-R04-02|[285](../tests/chay-test-luat.js#L285)|[76](chapters/pl_c_kiem_thu.tex#L76)|[61](chapters/pl_e_truy_vet.tex#L61)|
|TC-R04-03|[291](../tests/chay-test-luat.js#L291)|[77](chapters/pl_c_kiem_thu.tex#L77)|[58](chapters/pl_e_truy_vet.tex#L58), [61](chapters/pl_e_truy_vet.tex#L61)|
|TC-R05-01|[299](../tests/chay-test-luat.js#L299)|[83](chapters/pl_c_kiem_thu.tex#L83)|[63](chapters/pl_e_truy_vet.tex#L63)|
|TC-R05-02|[309](../tests/chay-test-luat.js#L309)|[84](chapters/pl_c_kiem_thu.tex#L84)|[52](chapters/pl_e_truy_vet.tex#L52), [63](chapters/pl_e_truy_vet.tex#L63)|
|TC-R06-01|[320](../tests/chay-test-luat.js#L320)|[90](chapters/pl_c_kiem_thu.tex#L90)|[50](chapters/pl_e_truy_vet.tex#L50), [90](chapters/pl_e_truy_vet.tex#L90)|
|TC-R06-02|[329](../tests/chay-test-luat.js#L329)|[91](chapters/pl_c_kiem_thu.tex#L91)|[50](chapters/pl_e_truy_vet.tex#L50)|
|TC-R06-03|[334](../tests/chay-test-luat.js#L334)|[92](chapters/pl_c_kiem_thu.tex#L92)|[44](chapters/pl_e_truy_vet.tex#L44), [64](chapters/pl_e_truy_vet.tex#L64)|
|TC-R06-04|[338](../tests/chay-test-luat.js#L338)|[93](chapters/pl_c_kiem_thu.tex#L93)|[62](chapters/pl_e_truy_vet.tex#L62), [66](chapters/pl_e_truy_vet.tex#L66), [90](chapters/pl_e_truy_vet.tex#L90)|
|TC-R07-01|[351](../tests/chay-test-luat.js#L351)|[99](chapters/pl_c_kiem_thu.tex#L99)|[46](chapters/pl_e_truy_vet.tex#L46), [48](chapters/pl_e_truy_vet.tex#L48)|
|TC-R07-02|[361](../tests/chay-test-luat.js#L361)|[100](chapters/pl_c_kiem_thu.tex#L100)|[48](chapters/pl_e_truy_vet.tex#L48)|
|TC-R07-03|[371](../tests/chay-test-luat.js#L371)|[101](chapters/pl_c_kiem_thu.tex#L101)|[48](chapters/pl_e_truy_vet.tex#L48)|
|TC-R08-01|[384](../tests/chay-test-luat.js#L384)|[107](chapters/pl_c_kiem_thu.tex#L107)|[57](chapters/pl_e_truy_vet.tex#L57)|
|TC-R08-02|[395](../tests/chay-test-luat.js#L395)|[108](chapters/pl_c_kiem_thu.tex#L108)|[57](chapters/pl_e_truy_vet.tex#L57)|
|TC-R08-03|[406](../tests/chay-test-luat.js#L406)|[109](chapters/pl_c_kiem_thu.tex#L109)|[57](chapters/pl_e_truy_vet.tex#L57)|
|TC-R08-04|[415](../tests/chay-test-luat.js#L415)|[110](chapters/pl_c_kiem_thu.tex#L110)|[57](chapters/pl_e_truy_vet.tex#L57)|
|TC-R09-01|[424](../tests/chay-test-luat.js#L424)|[116](chapters/pl_c_kiem_thu.tex#L116)|[45](chapters/pl_e_truy_vet.tex#L45), [53](chapters/pl_e_truy_vet.tex#L53)|
|TC-R09-02|[434](../tests/chay-test-luat.js#L434)|[117](chapters/pl_c_kiem_thu.tex#L117)|[62](chapters/pl_e_truy_vet.tex#L62)|
|TC-R10-01|[445](../tests/chay-test-luat.js#L445)|[123](chapters/pl_c_kiem_thu.tex#L123)|[62](chapters/pl_e_truy_vet.tex#L62)|
|TC-R10-04|[450](../tests/chay-test-luat.js#L450)|[126](chapters/pl_c_kiem_thu.tex#L126)|[62](chapters/pl_e_truy_vet.tex#L62)|
|TC-R10-05|[458](../tests/chay-test-luat.js#L458)|[127](chapters/pl_c_kiem_thu.tex#L127)|[62](chapters/pl_e_truy_vet.tex#L62)|
|TC-R10-02|[463](../tests/chay-test-luat.js#L463)|[124](chapters/pl_c_kiem_thu.tex#L124)|[62](chapters/pl_e_truy_vet.tex#L62)|
|TC-R10-03|[472](../tests/chay-test-luat.js#L472)|[125](chapters/pl_c_kiem_thu.tex#L125)|[62](chapters/pl_e_truy_vet.tex#L62)|
|TC-R11-01|[486](../tests/chay-test-luat.js#L486)|[133](chapters/pl_c_kiem_thu.tex#L133)|[54](chapters/pl_e_truy_vet.tex#L54)|
|TC-R11-02|[496](../tests/chay-test-luat.js#L496)|[134](chapters/pl_c_kiem_thu.tex#L134)|[54](chapters/pl_e_truy_vet.tex#L54)|
|TC-R11-03|[505](../tests/chay-test-luat.js#L505)|[135](chapters/pl_c_kiem_thu.tex#L135)|[54](chapters/pl_e_truy_vet.tex#L54)|
|TC-HUY-01|[519](../tests/chay-test-luat.js#L519)|[49](chapters/pl_c_kiem_thu.tex#L49)|[55](chapters/pl_e_truy_vet.tex#L55)|
|TC-HUY-02a|[530](../tests/chay-test-luat.js#L530)|[50](chapters/pl_c_kiem_thu.tex#L50)|[55](chapters/pl_e_truy_vet.tex#L55), [56](chapters/pl_e_truy_vet.tex#L56)|
|TC-HUY-02b|[539](../tests/chay-test-luat.js#L539)|[51](chapters/pl_c_kiem_thu.tex#L51)|[55](chapters/pl_e_truy_vet.tex#L55), [56](chapters/pl_e_truy_vet.tex#L56)|
|TC-HUY-03|[551](../tests/chay-test-luat.js#L551)|[52](chapters/pl_c_kiem_thu.tex#L52)|[55](chapters/pl_e_truy_vet.tex#L55)|
|TC-HUY-04|[562](../tests/chay-test-luat.js#L562)|[53](chapters/pl_c_kiem_thu.tex#L53)|[55](chapters/pl_e_truy_vet.tex#L55)|
|TC-HUY-05|[573](../tests/chay-test-luat.js#L573)|[54](chapters/pl_c_kiem_thu.tex#L54)|[55](chapters/pl_e_truy_vet.tex#L55), [91](chapters/pl_e_truy_vet.tex#L91)|
|TC-HUY-06|[583](../tests/chay-test-luat.js#L583)|[55](chapters/pl_c_kiem_thu.tex#L55)|[55](chapters/pl_e_truy_vet.tex#L55)|
|TC-HUY-07|[590](../tests/chay-test-luat.js#L590)|[56](chapters/pl_c_kiem_thu.tex#L56)|[55](chapters/pl_e_truy_vet.tex#L55)|
|TC-SUA-01|[599](../tests/chay-test-luat.js#L599)|[58](chapters/pl_c_kiem_thu.tex#L58)|[55](chapters/pl_e_truy_vet.tex#L55)|
|TC-SUA-02|[612](../tests/chay-test-luat.js#L612)|[59](chapters/pl_c_kiem_thu.tex#L59)|[55](chapters/pl_e_truy_vet.tex#L55)|
|TC-SUA-03|[618](../tests/chay-test-luat.js#L618)|[60](chapters/pl_c_kiem_thu.tex#L60)|[55](chapters/pl_e_truy_vet.tex#L55), [91](chapters/pl_e_truy_vet.tex#L91)|
|TC-SUA-04|[626](../tests/chay-test-luat.js#L626)|[61](chapters/pl_c_kiem_thu.tex#L61)|[55](chapters/pl_e_truy_vet.tex#L55)|
|TC-HUY-08|[634](../tests/chay-test-luat.js#L634)|[57](chapters/pl_c_kiem_thu.tex#L57)|[55](chapters/pl_e_truy_vet.tex#L55), [56](chapters/pl_e_truy_vet.tex#L56), [92](chapters/pl_e_truy_vet.tex#L92)|
|TC-N3-01|[659](../tests/chay-test-luat.js#L659)|[141](chapters/pl_c_kiem_thu.tex#L141)|[51](chapters/pl_e_truy_vet.tex#L51)|
|TC-N3-02|[675](../tests/chay-test-luat.js#L675)|[142](chapters/pl_c_kiem_thu.tex#L142)|[51](chapters/pl_e_truy_vet.tex#L51)|
|TC-N3-03|[687](../tests/chay-test-luat.js#L687)|[143](chapters/pl_c_kiem_thu.tex#L143)|[51](chapters/pl_e_truy_vet.tex#L51)|
|TC-N3-04|[697](../tests/chay-test-luat.js#L697)|[144](chapters/pl_c_kiem_thu.tex#L144)|[51](chapters/pl_e_truy_vet.tex#L51), [91](chapters/pl_e_truy_vet.tex#L91)|
|TC-N3-05|[708](../tests/chay-test-luat.js#L708)|[145](chapters/pl_c_kiem_thu.tex#L145)|[51](chapters/pl_e_truy_vet.tex#L51)|
|TC-N3-06|[717](../tests/chay-test-luat.js#L717)|[146](chapters/pl_c_kiem_thu.tex#L146)|[51](chapters/pl_e_truy_vet.tex#L51)|
|TC-N3-07|[724](../tests/chay-test-luat.js#L724)|[147](chapters/pl_c_kiem_thu.tex#L147)|[51](chapters/pl_e_truy_vet.tex#L51)|
|TC-N7-01|[766](../tests/chay-test-luat.js#L766)|[151](chapters/pl_c_kiem_thu.tex#L151), [153](chapters/pl_c_kiem_thu.tex#L153)|[63](chapters/pl_e_truy_vet.tex#L63)|
|TC-N7-02|[787](../tests/chay-test-luat.js#L787)|[154](chapters/pl_c_kiem_thu.tex#L154)|[63](chapters/pl_e_truy_vet.tex#L63)|
|TC-N7-03|[798](../tests/chay-test-luat.js#L798)|[155](chapters/pl_c_kiem_thu.tex#L155)|[63](chapters/pl_e_truy_vet.tex#L63)|
|TC-N7-04|[805](../tests/chay-test-luat.js#L805)|[156](chapters/pl_c_kiem_thu.tex#L156)|[63](chapters/pl_e_truy_vet.tex#L63)|
|TC-N7-05|[818](../tests/chay-test-luat.js#L818)|[157](chapters/pl_c_kiem_thu.tex#L157)|[63](chapters/pl_e_truy_vet.tex#L63)|
|TC-TB-01|[832](../tests/chay-test-luat.js#L832)|[163](chapters/pl_c_kiem_thu.tex#L163)|[58](chapters/pl_e_truy_vet.tex#L58)|
|TC-ANH-01|[853](../tests/chay-test-luat.js#L853)|[164](chapters/pl_c_kiem_thu.tex#L164)|[53](chapters/pl_e_truy_vet.tex#L53)|
|TC-SC-01|[885](../tests/chay-test-luat.js#L885)|[170](chapters/pl_c_kiem_thu.tex#L170)|[60](chapters/pl_e_truy_vet.tex#L60), [62](chapters/pl_e_truy_vet.tex#L62)|
|TC-SC-02|[945](../tests/chay-test-luat.js#L945)|[171](chapters/pl_c_kiem_thu.tex#L171)|[60](chapters/pl_e_truy_vet.tex#L60), [62](chapters/pl_e_truy_vet.tex#L62)|