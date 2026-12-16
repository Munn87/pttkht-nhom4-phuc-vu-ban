// Ví dụ dùng sau khi nạp script, với vung là phần tử chứa sơ đồ bàn:
// theoDoi(['table:status'], () => fetch('/phuc-vu/so-do-ban')
//   .then(r => r.text()).then(h => { vung.innerHTML = h; }));
(() => {
  // Các vùng trên cùng trang dùng chung một kết nối.
  const socket = typeof window.io === 'function' ? window.io() : null;

  window.theoDoi = (tenSuKien, hamTaiLai) => {
    let daKetNoi = Boolean(socket?.connected);
    for (const ten of new Set(tenSuKien)) {
      socket?.on(ten, (duLieu) => hamTaiLai(duLieu, ten));
    }
    socket?.on('connect', () => {
      if (daKetNoi) hamTaiLai(null, 'reconnect');
      daKetNoi = true;
    });

    // Vẫn cập nhật khi thiếu thư viện hoặc mất kết nối.
    setInterval(() => {
      if (!socket?.connected) hamTaiLai(null, 'poll');
    }, 5000);
  };
})();
