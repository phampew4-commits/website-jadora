/* =========================================================
   NHÓM 2 (28/11/2026) — bốn thứ giúp mua hàng dễ hơn, nạp ở mọi trang qua js/chung.js, đi cùng css/nhom2.css:
     1. SỐ TIỀN CHẠY      : tiền hàng / tổng tiền đổi thì con số đếm dần tới giá mới thay vì nhảy cụt.
     2. XEM NHANH         : nút con mắt trên thẻ sản phẩm (máy có chuột) mở hộp xem ảnh, giá, thêm giỏ mà không rời lưới.
                            Tắt trong app: Web Jadora › Cài đặt › Tính năng bật / tắt › Xem nhanh.
     3. CHỤM ĐỂ PHÓNG TO  : ảnh phóng lớn ở trang chi tiết — chụm hai ngón, chạm đúp, lăn chuột để phóng; kéo để xem quanh.
     4. GIỎ DẠNG TẤM KÉO  : trên điện thoại giỏ trồi lên từ đáy, kéo phần đầu xuống để đóng.
   Không dùng thư viện ngoài.
   ========================================================= */
(function () {
  var D = document, W = window;
  var it = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function q(s, c) { return (c || D).querySelector(s); }
  function qq(s, c) { return [].slice.call((c || D).querySelectorAll(s)); }
  function kep(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function tien(n) { return n.toLocaleString('vi-VN') + 'đ'; }
  function bat(k) { return ((W.CH || {}).tinhNang || {})[k] !== false; }

  /* ---------- 1. số tiền chạy ---------- */
  var NHO = {}, O_TIEN = '.ng-tong span, .tom-tat .dong span:last-child';
  function soTu(t) { var m = /^\s*([\d.]+)\s*đ\s*$/.exec(t || ''); return m ? +m[1].replace(/\./g, '') : null; }
  function khoa(el) { if (el.closest('.ng-tong')) return 'ngan'; var a = el.parentNode && el.parentNode.firstElementChild; return 'dong:' + (a && a !== el ? a.textContent.trim() : ''); }
  function chay(el, a, b) {
    var lan = el._lan = (el._lan || 0) + 1, t0 = performance.now(), T = 520, buoc = Math.abs(b - a) >= 20000 ? 1000 : 1;
    el.classList.add('n2-so');
    (function ve(t) {
      if (el._lan !== lan) return;
      var p = kep((t - t0) / T, 0, 1), e = 1 - Math.pow(1 - p, 3);
      el._hien = p < 1 ? Math.round((a + (b - a) * e) / buoc) * buoc : b;
      el._viet = el.textContent = tien(el._hien);
      if (p < 1) requestAnimationFrame(ve); else el._lan = 0;
    })(t0);
  }
  function quetTien() {
    qq(O_TIEN).forEach(function (el) {
      if (el._lan && el.textContent === el._viet) return;               /* đang chạy, chữ là do mình viết */
      var k = khoa(el), n = soTu(el.textContent), cu = el._lan ? el._hien : NHO[k];
      if (n == null) { delete NHO[k]; el._lan = 0; return; }
      NHO[k] = n;
      if (cu == null || cu === n || it) { el._lan = 0; return; }
      chay(el, cu, n);
    });
  }

  /* ---------- 2. xem nhanh ---------- */
  var MAT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.800"/></svg>';
  var hop = null, mon = null, iA = 0, truocDo = null;
  function ganNut() {
    var co = bat('xemNhanh') && typeof W.timSp === 'function';
    if (!co) { qq('.n2-xn').forEach(function (b) { b.remove(); }); return; }
    qq('.sp[data-ma]').forEach(function (a) {
      if (a._xn || !q('.sp-anh', a)) return; a._xn = 1;
      var b = D.createElement('button'); b.type = 'button'; b.className = 'n2-xn'; b.dataset.xn = a.dataset.ma;
      b.setAttribute('aria-label', 'Xem nhanh'); b.innerHTML = MAT + '<span>Xem nhanh</span>'; a.appendChild(b);
    });
  }
  function dungHop() {
    if (hop) return hop;
    hop = D.createElement('div'); hop.className = 'n2-xem'; hop.setAttribute('role', 'dialog'); hop.setAttribute('aria-modal', 'true'); hop.setAttribute('aria-label', 'Xem nhanh sản phẩm');
    hop.innerHTML = '<div class="n2-hop" data-lenis-prevent>' +
      '<button type="button" class="n2-dong" aria-label="Đóng">✕</button>' +
      '<div class="n2-anh"><img alt="" referrerpolicy="no-referrer"><button type="button" class="n2-mt" data-d="-1" aria-label="Ảnh trước">←</button><button type="button" class="n2-mt sau" data-d="1" aria-label="Ảnh sau">→</button><div class="n2-cham"></div></div>' +
      '<div class="n2-tt"></div></div>';
    D.body.appendChild(hop);
    hop.addEventListener('click', function (ev) {
      var t = ev.target;
      if (t === hop || t.closest('.n2-dong')) return dongHop();
      var m = t.closest('.n2-mt'); if (m) return doiAnh(iA + +m.dataset.d);
      var c = t.closest('.n2-cham button'); if (c) return doiAnh(+c.dataset.i);
      if (t.closest('.them-gio')) dongHop(true);                        /* thêm giỏ xong thì nhường chỗ cho ngăn giỏ */
    });
    return hop;
  }
  function doiAnh(i) {
    if (!mon) return; var n = mon.anh.length; iA = (i % n + n) % n;
    var im = q('.n2-anh img', hop); im.classList.remove('n2-vao'); void im.offsetWidth; im.classList.add('n2-vao');
    im.src = W.anh(mon.anh[iA], 1000); im.alt = mon.ten;
    qq('.n2-cham button', hop).forEach(function (b, k) { b.classList.toggle('bat', k === iA); });
  }
  function moHop(ma) {
    var x = W.timSp(ma); if (!x || !x.anh || !x.anh.length) return;
    var e = W.e, loai = (W.LOAI || {})[x.loai] || { ten: 'Sản phẩm' }, tp = (x.tp || []).slice(0, 6);
    dungHop(); mon = x; truocDo = D.activeElement;
    q('.n2-cham', hop).innerHTML = x.anh.length > 1 ? x.anh.map(function (a, i) { return '<button type="button" data-i="' + i + '" aria-label="Ảnh ' + (i + 1) + '"></button>'; }).join('') : '';
    hop.classList.toggle('mot-anh', x.anh.length < 2);
    q('.n2-tt', hop).innerHTML =
      '<p class="n2-loai">' + e(loai.ten) + '</p>' +
      '<h3>' + e(x.ten) + '</h3>' +
      '<div class="n2-gia">' + W.gia(x.gia) + '</div>' +
      '<p class="n2-hang"><i></i>' + e(x.tt || 'Còn hàng') + ' · Mã ' + e(x.ma) + '</p>' +
      (tp.length ? '<p class="n2-td">Trên món này có</p><div class="n2-vien">' + tp.map(function (t) { return '<span>' + e(t) + '</span>'; }).join('') +
        (x.tp.length > tp.length ? '<span>+' + (x.tp.length - tp.length) + '</span>' : '') + '</div>' : '') +
      '<div class="n2-mua"><button class="nut dac rong them-gio" type="button" data-ma="' + e(x.ma) + '">Thêm vào giỏ</button>' +
      '<a class="nut vien rong" href="' + W.linkSp(x) + '">Xem chi tiết</a></div>' +
      '<p class="n2-ghi">Ảnh chụp thật của đúng món này.</p>';
    doiAnh(0);
    hop.classList.add('mo'); D.documentElement.classList.add('khoa-cuon');
    setTimeout(function () { var d = q('.n2-dong', hop); d && d.focus({ preventScroll: true }); }, 60);
  }
  function dongHop(giuKhoa) {
    if (!hop || !hop.classList.contains('mo')) return;
    hop.classList.remove('mo'); mon = null;
    if (giuKhoa !== true) D.documentElement.classList.remove('khoa-cuon');
    if (truocDo && truocDo.focus) try { truocDo.focus({ preventScroll: true }); } catch (x) {}
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('.n2-xn'); if (!b) return;
    ev.preventDefault(); ev.stopPropagation(); moHop(b.dataset.xn);
  });
  D.addEventListener('keydown', function (ev) {
    if (!hop || !hop.classList.contains('mo')) return;
    if (ev.key === 'Escape') { ev.stopPropagation(); dongHop(); }
    else if (ev.key === 'ArrowRight') doiAnh(iA + 1);
    else if (ev.key === 'ArrowLeft') doiAnh(iA - 1);
  }, true);

  /* ---------- 3. chụm để phóng to (ảnh phóng lớn ở trang chi tiết) ---------- */
  (function () {
    var P = q('#phong-to'), im = P && q('img', P); if (!im) return;
    var s = 1, x = 0, y = 0, tro = {}, d0 = 0, s0 = 1, x0 = 0, y0 = 0, g0 = null, daKeo = false, lanCham = 0, TOI_DA = 5;
    var goi = D.createElement('p'); goi.className = 'n2-goi';
    goi.textContent = matchMedia('(hover:none)').matches ? 'Chụm hai ngón hoặc chạm đúp để phóng to' : 'Lăn chuột hoặc bấm đúp để phóng to';
    P.appendChild(goi); im.draggable = false; P.classList.add('n2-phong');
    function tam() { var r = P.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    function gioiHan() { var mx = Math.max(0, (im.offsetWidth * s - innerWidth) / 2), my = Math.max(0, (im.offsetHeight * s - innerHeight) / 2); x = kep(x, -mx, mx); y = kep(y, -my, my); }
    function dat(muot) { im.style.transition = muot && !it ? 'transform .32s cubic-bezier(.2,.7,.2,1)' : 'none'; im.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')'; P.classList.toggle('n2-to', s > 1.01); }
    function ve0(muot) { s = 1; x = 0; y = 0; dat(muot); }
    function phongQuanh(px, py, sMoi, muot) {       /* giữ nguyên điểm đang trỏ khi đổi độ phóng */
      var c = tam(), k; sMoi = kep(sMoi, 1, TOI_DA); k = sMoi / s;
      x = (px - c.x) - ((px - c.x) - x) * k; y = (py - c.y) - ((py - c.y) - y) * k; s = sMoi;
      if (s <= 1.01) { s = 1; x = 0; y = 0; } gioiHan(); dat(muot);
    }
    function ds() { return Object.keys(tro).map(function (k) { return tro[k]; }); }
    function moc() { var a = ds(); s0 = s; x0 = x; y0 = y;
      if (a.length > 1) { d0 = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1; g0 = { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 }; }
      else if (a.length) g0 = { x: a[0].x, y: a[0].y }; }
    im.addEventListener('pointerdown', function (ev) {
      try { im.setPointerCapture(ev.pointerId); } catch (er) {}
      tro[ev.pointerId] = { x: ev.clientX, y: ev.clientY }; if (ds().length === 1) daKeo = false; moc();
    });
    im.addEventListener('pointermove', function (ev) {
      if (!tro[ev.pointerId]) return; tro[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      var a = ds();
      if (a.length > 1) {
        var d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), g = { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 }, c = tam(), sM = kep(s0 * d / d0, 1, TOI_DA), k = sM / s0;
        x = (g.x - c.x) - ((g0.x - c.x) - x0) * k; y = (g.y - c.y) - ((g0.y - c.y) - y0) * k; s = sM; daKeo = true; gioiHan(); dat(false);
      } else if (a.length === 1) {
        var dx = a[0].x - g0.x, dy = a[0].y - g0.y; if (Math.abs(dx) + Math.abs(dy) > 6) daKeo = true;
        if (s > 1.01) { x = x0 + dx; y = y0 + dy; gioiHan(); dat(false); }
      }
    });
    function tha(ev) {
      if (!tro[ev.pointerId]) return; delete tro[ev.pointerId];
      if (ds().length) { moc(); return; }
      if (s < 1.05) ve0(true);
      if (!daKeo && ev.type === 'pointerup') {
        var gio = Date.now();
        if (gio - lanCham < 320) { lanCham = 0; if (s > 1.01) ve0(true); else phongQuanh(ev.clientX, ev.clientY, 2.6, true); }
        else lanCham = gio;
      }
    }
    im.addEventListener('pointerup', tha); im.addEventListener('pointercancel', tha);
    P.addEventListener('wheel', function (ev) { if (!P.classList.contains('mo')) return; ev.preventDefault(); phongQuanh(ev.clientX, ev.clientY, s * Math.exp(-ev.deltaY * .0022), false); }, { passive: false });
    /* chạm vào ảnh không còn đóng hộp (để còn chạm đúp, kéo) — đóng bằng nút ✕, phím Esc hoặc bấm ra nền tối */
    P.addEventListener('click', function (ev) { if (ev.target === im) ev.stopPropagation(); }, true);
    new MutationObserver(function () { if (!P.classList.contains('mo')) { tro = {}; ve0(false); } }).observe(P, { attributes: true, attributeFilter: ['class'] });
    im.addEventListener('load', function () { ve0(false); });
  })();

  /* ---------- 4. giỏ dạng tấm kéo trên điện thoại ---------- */
  var NHO_MAY = matchMedia('(max-width:700px)'), tam2 = null;
  D.addEventListener('pointerdown', function (ev) {
    if (!NHO_MAY.matches || !ev.target.closest) return;
    var dau = ev.target.closest('.ng-dau'); if (!dau || ev.target.closest('button,a')) return;
    var h = dau.closest('.ng-hop'); if (!h) return;
    tam2 = { h: h, y: ev.clientY, t: performance.now(), dy: 0, id: ev.pointerId };
    try { dau.setPointerCapture(ev.pointerId); } catch (er) {}
  });
  D.addEventListener('pointermove', function (ev) {
    if (!tam2 || ev.pointerId !== tam2.id) return;
    tam2.dy = Math.max(0, ev.clientY - tam2.y);
    tam2.h.style.transition = 'none'; tam2.h.style.translate = '0 ' + tam2.dy + 'px';
  });
  function thaTam(ev) {
    if (!tam2 || ev.pointerId !== tam2.id) return;
    var k = tam2, nhanh = k.dy / Math.max(1, performance.now() - k.t); tam2 = null;
    k.h.style.transition = ''; k.h.style.translate = '';
    if ((k.dy > 110 || (k.dy > 40 && nhanh > .55)) && typeof W.dongGio === 'function') W.dongGio();
  }
  D.addEventListener('pointerup', thaTam); D.addEventListener('pointercancel', thaTam);

  /* ---------- 4b. vuốt sang trái để xoá món trong ngăn giỏ (màn cảm ứng) ---------- */
  var vuot = null;
  D.addEventListener('pointerdown', function (ev) {
    if (ev.pointerType === 'mouse' || !ev.target.closest) return;
    var m = ev.target.closest('.ng-mon'); if (!m || ev.target.closest('button')) return;
    vuot = { m: m, x: ev.clientX, y: ev.clientY, dx: 0, bat: false, id: ev.pointerId };
  });
  D.addEventListener('pointermove', function (ev) {
    if (!vuot || ev.pointerId !== vuot.id) return;
    var dx = ev.clientX - vuot.x, dy = ev.clientY - vuot.y;
    if (!vuot.bat) { if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { vuot = null; return; } if (dx > -10) return; vuot.bat = true; vuot.m.classList.add('n2-vuot'); }
    vuot.dx = Math.min(0, dx); vuot.m.style.translate = vuot.dx + 'px 0'; vuot.m.style.opacity = 1 - Math.min(.7, -vuot.dx / 260);
    vuot.m.classList.toggle('n2-du', vuot.dx < -96);
  });
  function thaVuot(ev) {
    if (!vuot || ev.pointerId !== vuot.id) return; var k = vuot; vuot = null; if (!k.bat) return;
    k.m.classList.remove('n2-vuot');
    if (k.dx < -96 && ev.type === 'pointerup' && typeof W.xoaGio === 'function') {
      k.m.style.translate = '-110% 0'; k.m.style.opacity = 0;
      setTimeout(function () { W.xoaGio(k.m.dataset.ma); if (W.veNganGio) W.veNganGio(); }, 220);
    } else { k.m.style.translate = ''; k.m.style.opacity = ''; k.m.classList.remove('n2-du'); }
    /* chặn cú bấm sinh ra ngay sau khi vuốt (nếu có); quá 350ms thì gỡ để không nuốt nhầm cú bấm thật */
    function chan(e2) { e2.preventDefault(); e2.stopPropagation(); }
    D.addEventListener('click', chan, { capture: true, once: true });
    setTimeout(function () { D.removeEventListener('click', chan, true); }, 350);
  }
  D.addEventListener('pointerup', thaVuot); D.addEventListener('pointercancel', thaVuot);

  /* ---------- theo dõi trang vẽ lại ---------- */
  var hen = 0;
  function lam() { hen = 0; quetTien(); ganNut(); }
  new MutationObserver(function () { if (!hen) hen = requestAnimationFrame(lam); }).observe(D.body, { childList: true, subtree: true, characterData: true });
  addEventListener('load', function () { setTimeout(lam, 300); });
  lam();
})();
