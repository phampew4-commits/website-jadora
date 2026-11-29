/* Bộ hình nét mảnh dùng chung cho các trang phụ (Câu chuyện, Liên hệ, Hỏi đáp, Tài khoản): HINH_NET.ten → chuỗi <svg>.
   Khoá khien / hop / xe / tay trùng với khoá icon trong cau-hinh.json (camKet, hoiDap). Kiểu nét đặt ở css/phu.css (.hn). */
(function(){
  function h(d){return '<svg class="hn" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'}
  window.HINH_NET={
    khien:h('<path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6l7-3z"/><path d="M9 12l2.200 2.200L15.500 10"/>'),
    hop:h('<path d="M4 8l8-4 8 4v8l-8 4-8-4V8z"/><path d="M4 8l8 4 8-4M12 12v8"/>'),
    xe:h('<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7.500" cy="17.500" r="1.800"/><circle cx="17.500" cy="17.500" r="1.800"/>'),
    tay:h('<path d="M4 12l4 4 3-2 3 3 6-6"/><path d="M3 8l5-3 4 2 4-2 5 3"/>'),
    nhan:h('<path d="M4 6h16v10H10l-4 4v-4H4V6z"/><path d="M8 10h8M8 13h5"/>'),
    goi:h('<path d="M6 3h3l2 5-2.500 1.500a11 11 0 006 6L16 13l5 2v3a3 3 0 01-3 3C10 21 3 14 3 6a3 3 0 013-3z"/>'),
    ghim:h('<path d="M12 21s7-6.200 7-11.500a7 7 0 10-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>'),
    gio:h('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>'),
    anh:h('<rect x="3.500" y="5" width="17" height="14" rx="3"/><circle cx="12" cy="12" r="3.500"/><path d="M17 8.200h.010"/>'),
    phim:h('<rect x="3.500" y="4.500" width="17" height="15" rx="3"/><path d="M10 9l5 3-5 3V9z"/>'),
    tim:h('<path d="M12 20s-7-4.300-7-9.500A4 4 0 0112 8a4 4 0 017 2.500C19 15.700 12 20 12 20z"/>'),
    tui:h('<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>'),
    don:h('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>'),
    kinh:h('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>'),
    mui:h('<path d="M6 18L18 6M9 6h9v9"/>')
  };
})();
