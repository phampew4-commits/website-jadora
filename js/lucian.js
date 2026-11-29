/* =========================================================
   HIỆU ỨNG LẤY Ý TỪ lucianlabs.dev/en/uxui-prompt (đợt 28/11/2026) — viết lại cho Jadora, dùng ở mọi trang.
   Số trong ngoặc là số mẫu trong thư viện. Mỗi mục độc lập: mục nào không tìm thấy chỗ gắn thì tự bỏ qua.
     1. (#442) Thêm vào giỏ: ảnh món bay vòng cung vào biểu tượng giỏ, giỏ lắc nhẹ
     2. (#022) Bấm tim yêu thích: tim nảy, vòng + chấm bung ra
     3. (#435) Thông báo: dấu tích tự vẽ + thanh thời gian
     4. (#039) Nhóm nút lọc: viên nền trượt sang nút được chọn
     5. (#002) Nút lớn hút nhẹ theo con trỏ
     6. (#009) Chữ trên nút cuộn lên khi rê chuột
     7. (#258) Ảnh hiện từ mờ sang nét khi tải xong
     8. (#205) Chữ logo gợn sóng khi rê chuột
     9. (#366) Rê ngang trên thẻ sản phẩm để lướt qua các ảnh của món
    10. (#439) Khung xương giữ chỗ trong lúc lưới sản phẩm đang tải
    11. (#356) Kính lúp soi chi tiết trên ảnh lớn trang sản phẩm
    12. (#018) Số lượng cuộn một nấc khi bấm + / −
    13. (#444) Các bước Giỏ hàng → Thông tin → Hoàn tất
    14. (#025) Nhãn ô nhập trồi lên viền khi gõ
    15. (#089) Trang 404: số 0 là la bàn, kim quay theo con trỏ
    16. (#388) Câu nói: từng chữ từ nhoè thành rõ khi đổi câu
    17. (#233) Ô tìm kiếm tự gõ gợi ý mẫu
    18. (#429) Gợi ý tìm kiếm tô đậm phần chữ khớp
   KHÔNG dùng các kiểu anh đã chê: vệt sáng lướt, ảnh vỡ ô vuông, ảnh xoè quạt, danh sách nghiêng khi cuộn, chú thích nổi, dải story.
   ========================================================= */
(function () {
  var D = document, W = window;
  var it = matchMedia('(prefers-reduced-motion: reduce)').matches, chuot = matchMedia('(hover:hover) and (pointer:fine)').matches;
  function q(s, c) { return (c || D).querySelector(s); }
  function qq(s, c) { return [].slice.call((c || D).querySelectorAll(s)); }
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function khong(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
  function bo(s) { return W.boDau ? W.boDau(s) : String(s).toLowerCase(); }

  /* ---------- 1. ảnh bay vào giỏ ---------- */
  D.addEventListener('click', function (ev) {
    var nut = ev.target.closest && ev.target.closest('.them-gio, #them'); if (!nut || it) return;
    var gio = q('.d-gio'); if (!gio) return;
    var the = nut.closest('.sp, .sp2, .tim-mon, .ct2, main'), im = (the && q('img', the)) || q('#anh-lon'); if (!im || !im.getBoundingClientRect().width) return;
    var a = im.getBoundingClientRect(), b = gio.getBoundingClientRect(), co = Math.min(120, a.width), bay = D.createElement('img');
    bay.src = im.currentSrc || im.src; bay.alt = ''; bay.className = 'lc-bay'; bay.referrerPolicy = 'no-referrer';
    var x0 = a.left + a.width / 2 - co / 2, y0 = a.top + a.height / 2 - co / 2, dx = b.left + b.width / 2 - co / 2 - x0, dy = b.top + b.height / 2 - co / 2 - y0;
    bay.style.cssText = 'left:' + x0 + 'px;top:' + y0 + 'px;width:' + co + 'px;height:' + co + 'px';
    D.body.appendChild(bay);
    if (!bay.animate) return khong(bay);
    bay.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + dx * .55 + 'px,' + (dy * .5 - 90) + 'px) scale(.62)', opacity: 1, offset: .55 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.16)', opacity: .2 }], { duration: 780, easing: 'cubic-bezier(.3,.6,.3,1)' }).onfinish = function () {
      khong(bay); gio.classList.remove('lc-lac'); void gio.offsetWidth; gio.classList.add('lc-lac'); };
  }, true);

  /* ---------- 2. tim bung ---------- */
  D.addEventListener('click', function (ev) {
    var t = ev.target.closest && ev.target.closest('[data-thich]'); if (!t || it) return;
    setTimeout(function () { if (!t.classList.contains('bat')) return;
      var no = D.createElement('span'); no.className = 'lc-no'; no.innerHTML = '<i></i><i></i><i></i><i></i><i></i><i></i><i></i>'; t.appendChild(no);
      t.classList.remove('lc-nay'); void t.offsetWidth; t.classList.add('lc-nay'); setTimeout(function () { khong(no); }, 750); }, 30);
  });

  /* ---------- 3. thông báo có dấu tích tự vẽ + thanh thời gian ---------- */
  var hBao = 0;
  W.bao = function (chu) {
    var t = q('.toast'); if (!t) { t = D.createElement('div'); t.className = 'toast'; D.body.appendChild(t); }
    t.classList.add('lc-bao'); t.setAttribute('role', 'status');
    t.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.4l3 3 6-6.6"/></svg><span>' + e(chu) + '</span><i></i>';
    t.classList.remove('hien'); void t.offsetWidth; t.classList.add('hien'); clearTimeout(hBao);
    hBao = setTimeout(function () { t.classList.remove('hien'); }, 2600);
  };

  /* ---------- 4. viên nền trượt trong nhóm nút lọc ---------- */
  function truot(c) {
    if (c._lc) return c._lc(); var v = D.createElement('i'); v.className = 'lc-vien'; v.setAttribute('aria-hidden', 'true'); c.classList.add('lc-truot'); c.insertBefore(v, c.firstChild);
    c._lc = function () { if (v.parentNode !== c) c.insertBefore(v, c.firstChild);
      var d = q('.chon', c); if (!d) { v.style.opacity = 0; return; }
      v.style.cssText = 'opacity:1;left:' + d.offsetLeft + 'px;top:' + d.offsetTop + 'px;width:' + d.offsetWidth + 'px;height:' + d.offsetHeight + 'px'; };
    c.addEventListener('click', function () { setTimeout(c._lc, 20); }); c._lc();
  }

  /* ---------- 5. nút lớn hút theo con trỏ · 6. chữ trên nút cuộn lên ---------- */
  if (chuot && !it) {
    D.addEventListener('pointermove', function (ev) {
      var n = ev.target.closest && ev.target.closest('.nut'); if (W._lcNut && W._lcNut !== n) { W._lcNut.style.translate = ''; W._lcNut = null; }
      if (!n || n.disabled || n.classList.contains('rong')) return;
      var r = n.getBoundingClientRect(); n.style.translate = ((ev.clientX - r.left - r.width / 2) / r.width * 8).toFixed(1) + 'px ' + ((ev.clientY - r.top - r.height / 2) / r.height * 6).toFixed(1) + 'px'; W._lcNut = n;
    }, { passive: true });
    D.addEventListener('pointerover', function (ev) {
      var n = ev.target.closest && ev.target.closest('.nut'); if (!n || n.childNodes.length !== 1 || n.firstChild.nodeType !== 3) return;
      var chu = n.textContent; if (!chu.trim()) return;
      n.innerHTML = '<span class="lc-lan"><span>' + e(chu) + '</span><span aria-hidden="true">' + e(chu) + '</span></span>';
    });
  }

  /* ---------- 7. ảnh từ mờ sang nét khi tải xong ---------- */
  if (!it) D.addEventListener('load', function (ev) {
    var im = ev.target; if (!im || im.tagName !== 'IMG' || im._lc || im.closest('.lc-bay, .lc-kinh, .xq3, .xuong')) return;
    if (!/googleusercontent/.test(im.src)) return; im._lc = 1; im.classList.add('lc-ro'); setTimeout(function () { im.classList.remove('lc-ro'); }, 700);
  }, true);

  /* ---------- 8. chữ logo gợn sóng ---------- */
  function logo() { var l = q('.d-logo'); if (!l || l.querySelector('i') || l.children.length) return;
    l.setAttribute('aria-label', l.textContent); l.innerHTML = l.textContent.split('').map(function (c, i) { return '<i style="--i:' + i + '" aria-hidden="true">' + e(c) + '</i>'; }).join(''); l.classList.add('lc-logo'); }

  /* ---------- 9. rê ngang trên thẻ để lướt qua các ảnh của món ---------- */
  if (chuot) D.addEventListener('pointermove', function (ev) {
    var k = ev.target.closest && ev.target.closest('.sp .sp-anh'); if (!k || !W.timSp || !W.anh) return;
    var the = k.closest('.sp'); if (the.classList.contains('co-video') || (W.VIDEO && W.VIDEO[the.dataset.ma])) return;
    var x = W.timSp(the.dataset.ma), ds = x && x.anh ? x.anh.slice(0, 5) : []; if (ds.length < 3) return;
    var sau = q('img.sau', k); if (!sau) return;
    if (!k._lc) { k._lc = 1; ds.forEach(function (id) { var t = new Image(); t.referrerPolicy = 'no-referrer'; t.src = W.anh(id, 480); });
      var v = D.createElement('span'); v.className = 'lc-vach'; v.innerHTML = ds.map(function () { return '<i></i>'; }).join(''); k.appendChild(v); }
    var r = k.getBoundingClientRect(), i = Math.max(0, Math.min(ds.length - 1, Math.floor((ev.clientX - r.left) / r.width * ds.length)));
    if (k._i === i) return; k._i = i; sau.src = W.anh(ds[i], 480); qq('.lc-vach i', k).forEach(function (b, n) { b.classList.toggle('bat', n === i); });
  }, { passive: true });

  /* ---------- 10. khung xương giữ chỗ khi lưới sản phẩm chưa có dữ liệu ---------- */
  ['luoi', 'bst-luoi', 'qt-luoi'].forEach(function (id) { var l = D.getElementById(id); if (!l || l.children.length) return;
    var s = ''; for (var i = 0; i < 8; i++) s += '<div class="lc-xuong" aria-hidden="true"><i></i><b></b><b></b></div>'; l.innerHTML = s; });
  function boXuong() { qq('.lc-xuong').forEach(function (x) { if (q('.sp', x.parentNode)) khong(x); }); }

  /* ---------- 11. kính lúp trên ảnh lớn trang sản phẩm ---------- */
  if (chuot) (function () {
    var kinh = null;
    D.addEventListener('pointermove', function (ev) {
      var k = ev.target.closest && ev.target.closest('#khung'), im = k && q('#anh-lon', k);
      if (!k || !im || ev.target.closest('.mt, video') || !im.naturalWidth) { if (kinh) kinh.classList.remove('hien'); return; }
      if (!kinh) { kinh = D.createElement('span'); kinh.className = 'lc-kinh'; kinh.setAttribute('aria-hidden', 'true'); D.body.appendChild(kinh); }
      var r = im.getBoundingClientRect(), Z = 2.4, C = kinh.offsetWidth || 200, x = ev.clientX - r.left, y = ev.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return kinh.classList.remove('hien');
      kinh.style.backgroundImage = 'url("' + (im.currentSrc || im.src) + '")'; kinh.style.backgroundSize = (r.width * Z) + 'px ' + (r.height * Z) + 'px';
      kinh.style.backgroundPosition = (C / 2 - x * Z) + 'px ' + (C / 2 - y * Z) + 'px'; kinh.style.left = (ev.clientX - C / 2) + 'px'; kinh.style.top = (ev.clientY - C / 2) + 'px'; kinh.classList.add('hien');
    }, { passive: true });
    D.addEventListener('scroll', function () { if (kinh) kinh.classList.remove('hien'); }, { passive: true });
  })();

  /* ---------- 12. số lượng cuộn một nấc ---------- */
  D.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('.so-luong button'); if (!b || it) return;
    var ds = qq('.so-luong'), i = ds.indexOf(b.closest('.so-luong')), len = b.dataset.d === '1' || /\+/.test(b.textContent) || b.id === 'cong';
    setTimeout(function () { var s = q('span, b, input', qq('.so-luong')[i]); if (!s) return; s.classList.remove('lc-len', 'lc-xuong2'); void s.offsetWidth; s.classList.add(len ? 'lc-len' : 'lc-xuong2'); }, 30);
  });

  /* ---------- 13. các bước mua hàng ---------- */
  function buoc() {
    var trang = /gio-hang\.html/.test(location.pathname) ? 1 : /dat-hang\.html/.test(location.pathname) ? 2 : 0; if (!trang) return;
    var dau = q('.trang-dau'); if (!dau || q('.trong-rong')) { khong(q('.lc-buoc')); return; }
    var n = q('.xong, .ma-don') ? 3 : trang, cu = q('.lc-buoc'); if (cu && +cu.dataset.n === n && cu.previousElementSibling === dau) return; khong(cu);
    var o = D.createElement('ol'); o.className = 'lc-buoc'; o.dataset.n = n;
    o.innerHTML = [['Giỏ hàng', 'gio-hang.html'], ['Thông tin', 'dat-hang.html'], ['Hoàn tất', '']].map(function (t, i) { var k = i + 1 < n ? 'xong2' : i + 1 === n ? 'dang' : '';
      return '<li class="' + k + '"><span>' + (i + 1 < n ? '<svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg>' : i + 1) + '</span>' + (i + 1 < n && t[1] && n < 3 ? '<a href="' + t[1] + '">' + t[0] + '</a>' : '<b>' + t[0] + '</b>') + '</li>'; }).join('');
    dau.parentNode.insertBefore(o, dau.nextSibling);
  }

  /* ---------- 14. nhãn ô nhập trồi lên viền ---------- */
  function nhan() { qq('.o').forEach(function (o) { if (o._lc) return; var l = q('label', o), i = q('input:not([type=radio]):not([type=checkbox]), textarea', o);
    if (!l || !i || q('.chon-tt, select', o) || l.nextElementSibling !== i) return; o._lc = 1; o.classList.add('lc-o'); if (i.tagName === 'TEXTAREA') o.classList.add('lc-dai'); capNhan(o); }); }
  function capNhan(o) { var i = q('input, textarea', o); o.classList.toggle('lc-tieu', D.activeElement === i || !!i.value); }
  ['focusin', 'focusout', 'input', 'change'].forEach(function (k) { D.addEventListener(k, function (ev) { var o = ev.target.closest && ev.target.closest('.lc-o'); if (o) capNhan(o); }); });

  /* ---------- 15. la bàn ở trang 404 ---------- */
  (function () { var b = q('.tr-404 > b'); if (!b || b.textContent.trim() !== '404') return;
    b.innerHTML = '4<svg class="lc-laban" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><g class="kim"><path d="M50 14L58 50H42Z" class="bac"/><path d="M50 86L42 50H58Z"/></g><circle cx="50" cy="50" r="4" class="tam"/></svg>4'; b.setAttribute('aria-label', '404');
    var kim = q('.kim', b); if (it) return;
    D.addEventListener('pointermove', function (ev) { var r = b.querySelector('svg').getBoundingClientRect(); kim.style.rotate = (Math.atan2(ev.clientX - r.left - r.width / 2, -(ev.clientY - r.top - r.height / 2)) * 180 / Math.PI).toFixed(1) + 'deg'; }, { passive: true });
  })();

  /* ---------- 16. câu nói: từng chữ từ nhoè thành rõ ---------- */
  (function () { var ds = q('#cau-ds'); if (!ds || it) return;
    function tach(f) { if (f._lc) return; f._lc = 1; var n = 0;
      (function di(nut) { [].slice.call(nut.childNodes).forEach(function (c) { if (c.nodeType === 3) { var kh = D.createDocumentFragment();
        c.nodeValue.split(/(\s+)/).forEach(function (t) { if (!t) return; if (/^\s+$/.test(t)) return kh.appendChild(D.createTextNode(t)); var s = D.createElement('span'); s.className = 'lc-tu'; s.style.setProperty('--w', n++); s.textContent = t; kh.appendChild(s); });
        nut.replaceChild(kh, c); } else if (c.nodeType === 1 && c.tagName !== 'FIGCAPTION') di(c); }); })(q('blockquote, p', f) || f); }
    /* chỉ chạy khi CÂU ĐANG HIỆN đổi sang câu khác (tự mình đổi lớp cũng làm bộ theo dõi gọi lại — không chặn thì lặp vô hạn, treo trang) */
    var cu = null;
    function chay() { var f = q('figure.hien', ds); if (!f || f === cu) return; cu = f; tach(f); f.classList.remove('lc-doc'); void f.offsetWidth; f.classList.add('lc-doc'); }
    new MutationObserver(chay).observe(ds, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true }); setTimeout(chay, 600);
  })();

  /* ---------- 17. ô tìm kiếm tự gõ gợi ý mẫu · 18. tô đậm phần chữ khớp ---------- */
  var MAU_TIM = ['chuỗi lam băng', 'charm hồ lô', 'mặt dây', 'nhẫn phỉ thuý', 'hoa mai'], hGo = 0;
  function goTim() { var o = q('.d-timo input'); if (!o || o._lc) return; o._lc = 1; var goc = o.placeholder, m = 0, c = 0, lui = false;
    if (it) return; clearInterval(hGo);
    hGo = setInterval(function () { if (!o.isConnected) return clearInterval(hGo); if (!o.offsetParent || o.value) { o.placeholder = goc; return; }
      var t = MAU_TIM[m]; c += lui ? -1 : 1; o.placeholder = 'Tìm “' + t.slice(0, Math.max(0, c)) + '”';
      if (!lui && c > t.length + 10) lui = true; else if (lui && c <= 0) { lui = false; m = (m + 1) % MAU_TIM.length; } }, 95);
    var goi = q('.d-goi'); if (goi) new MutationObserver(function () { var t = bo(o.value.trim()); if (t.length < 2) return;
      qq('a b', goi).forEach(function (b) { if (b._lc || b.children.length) return; b._lc = 1; var chu = b.textContent, khong_dau = chu.split('').map(function (k) { return bo(k).charAt(0) || ' '; }).join(''), i = khong_dau.indexOf(t);
        if (i >= 0) b.innerHTML = e(chu.slice(0, i)) + '<mark>' + e(chu.slice(i, i + t.length)) + '</mark>' + e(chu.slice(i + t.length)); }); }).observe(goi, { childList: true }); }

  /* ---------- gắn lại mỗi khi trang vẽ thêm nội dung ---------- */
  var hen = 0;
  function gan() { hen = 0; qq('.loc-nhom, .bst-dong').forEach(truot); logo(); boXuong(); buoc(); nhan(); goTim(); }
  new MutationObserver(function () { if (!hen) hen = setTimeout(gan, 80); }).observe(D.body, { childList: true, subtree: true });
  addEventListener('resize', function () { qq('.lc-truot').forEach(function (c) { if (c._lc) c._lc(); }); });
  addEventListener('load', function () { setTimeout(gan, 60); });
  gan();
})();
