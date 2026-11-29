/* =========================================================
   NHÓM 4 (28/11/2026) — bốn thứ trang trí, nạp ở mọi trang qua js/chung.js, đi cùng css/nhom4.css. Không dùng thư viện ngoài.
     1. HUY HIỆU CHỮ CHẠY VÒNG : ở lời mời cuối trang ("Cần hỏi về một món?") — vòng chữ quay chậm, bấm mở Zalo.
     2. VÒNG ẢNH 3D            : trang Bộ sưu tập — 12 món mới nhất của bộ xếp thành vòng xoay chậm, kéo để quay, bấm để mở món.
     3. CHÂN TRANG LỘ DẦN      : cuộn tới cuối, nội dung trôi lên để lộ chân trang nằm sẵn bên dưới (chỉ khi chân trang thấp hơn màn hình).
     4. HẠT NGỌC RƠI           : đặt hàng xong (trang Đặt hàng hiện "Cảm ơn …") thì một loạt hạt ngọc rơi xuống rồi tan.
   ========================================================= */
(function () {
  var D = document, W = window;
  var it = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var trang = location.pathname.split('/').pop() || 'index.html';
  function q(s, c) { return (c || D).querySelector(s); }
  function qq(s, c) { return [].slice.call((c || D).querySelectorAll(s)); }
  function kep(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function cho(dk, lam, han) { var n = 0, h = setInterval(function () { var r = dk(); if (r) { clearInterval(h); lam(r); } else if (++n > (han || 75)) clearInterval(h); }, 200); }

  /* ---------- 1. huy hiệu chữ chạy vòng ---------- */
  function huyHieu(moi) {
    if (q('.n4-huy', moi)) return;
    var zalo = q('.kenh a[href*="zalo.me"]', moi); if (!zalo) return;
    var a = D.createElement('a'); a.className = 'n4-huy'; a.href = zalo.href; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', 'Nhắn Zalo cho Jadora');
    var chu = 'NHẮN ZALO  ·  CÓ NGƯỜI THẬT TRẢ LỜI  ·  ';
    a.innerHTML = '<svg class="n4-chu" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="n4-duong" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0"/></defs>' +
      '<text><textPath href="#n4-duong" textLength="484" lengthAdjust="spacing">' + chu + '</textPath></text></svg>' +
      '<span class="n4-tam"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg></span>';
    moi.appendChild(a);
  }

  /* ---------- 2. vòng ảnh 3D (trang Bộ sưu tập) ---------- */
  function vongAnh() {
    var bia = q('#bst-bia'), DS = W.DS || [];
    var co = (W.THU_TU || []).filter(function (k) { return DS.some(function (x) { return x.loai === k; }); }), k = new URLSearchParams(location.search).get('loai'); if (co.indexOf(k) < 0) k = co[0];
    var ds = DS.filter(function (x) { return x.loai === k && x.anh && x.anh.length; }).sort(function (a, b) { return W.ngaySo(b.ngay) - W.ngaySo(a.ngay); }).slice(0, 12);
    if (!bia || ds.length < 8) return;
    var n = ds.length, buoc = 360 / n, e = W.e;
    var khoi = D.createElement('section'); khoi.className = 'n4-vong';
    khoi.innerHTML = '<div class="bb n4-dau"><p class="nhan">Mới lên kệ</p><p class="n4-goi">Kéo để xoay · bấm để xem</p></div>' +
      '<div class="n4-san"><div class="n4-truc">' + ds.map(function (x, i) {
        return '<a class="n4-o" href="' + W.linkSp(x) + '" data-i="' + i + '" draggable="false"><img src="' + W.anh(x.anh[0], 500) + '" alt="' + e(x.ten) + '" loading="lazy" draggable="false" referrerpolicy="no-referrer"></a>'; }).join('') + '</div></div>' +
      '<p class="n4-ten"><a href="#"></a><span></span></p>';
    bia.parentNode.insertBefore(khoi, bia.nextSibling);
    var san = q('.n4-san', khoi), truc = q('.n4-truc', khoi), o = qq('.n4-o', khoi), ten = q('.n4-ten a', khoi), giaEl = q('.n4-ten span', khoi);
    var goc = 0, R = 0, vt = 0, keo = false, x0 = 0, g0 = 0, lanX = 0, lanT = 0, daKeo = false, re = false, thay = false, truocMat = -1, tLuc = 0;
    function do_() { var w = o[0].offsetWidth; R = Math.round(w * n / (2 * Math.PI) * 1.16); o.forEach(function (el, i) { el.style.transform = 'rotateY(' + (i * buoc) + 'deg) translateZ(' + R + 'px)'; }); ve(); }
    function ve() {
      truc.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + goc + 'deg)';
      var gan = 0, nho = 999;
      o.forEach(function (el, i) { var d = ((i * buoc + goc) % 360 + 540) % 360 - 180, a = Math.abs(d);     /* lệch bao nhiêu độ so với chính diện */
        el.style.opacity = a > 95 ? 0 : kep(1.15 - a / 110, .12, 1); el.style.pointerEvents = a > 70 ? 'none' : ''; if (a < nho) { nho = a; gan = i; } });
      if (gan !== truocMat) { truocMat = gan; o.forEach(function (el, i) { el.classList.toggle('giua', i === gan); });
        ten.textContent = ds[gan].ten; ten.href = W.linkSp(ds[gan]); giaEl.textContent = W.gia(ds[gan].gia); }
    }
    function vong(t) {
      var dt = Math.min(50, t - (tLuc || t)); tLuc = t;
      if (thay && !keo) {
        if (Math.abs(vt) > .002) { goc += vt * dt; vt *= Math.pow(.94, dt / 16); ve(); }
        else if (!re && !it) { goc -= dt * .0045; ve(); }                   /* tự xoay chậm: khoảng 4,5 độ mỗi giây */
      }
      requestAnimationFrame(vong);
    }
    san.addEventListener('pointerdown', function (ev) { keo = true; daKeo = false; x0 = lanX = ev.clientX; g0 = goc; lanT = performance.now(); vt = 0; san.classList.add('keo'); });
    addEventListener('pointermove', function (ev) { if (!keo) return; var dx = ev.clientX - x0; if (Math.abs(dx) > 6) daKeo = true;
      goc = g0 + dx * .22; var t = performance.now(); if (t > lanT) vt = (ev.clientX - lanX) * .22 / (t - lanT); lanX = ev.clientX; lanT = t; ve(); });
    function tha() { if (!keo) return; keo = false; san.classList.remove('keo'); if (performance.now() - lanT > 120) vt = 0; vt = kep(vt, -.9, .9); }
    addEventListener('pointerup', tha); addEventListener('pointercancel', tha);
    san.addEventListener('click', function (ev) { if (daKeo) { ev.preventDefault(); ev.stopPropagation(); daKeo = false; } }, true);
    san.addEventListener('dragstart', function (ev) { ev.preventDefault(); });
    san.addEventListener('pointerenter', function () { re = true; }); san.addEventListener('pointerleave', function () { re = false; });
    new IntersectionObserver(function (es) { thay = es[0].isIntersecting; }).observe(khoi);
    addEventListener('resize', do_); do_(); requestAnimationFrame(vong);
  }

  /* ---------- 3. chân trang lộ dần ---------- */
  function chanLo(bao) {
    var chan = q('footer', bao); if (!chan || it) return;
    bao.classList.add('n4-lo'); var doi = 0;
    function ve() { doi = 0;
      var h = chan.offsetHeight, vh = innerHeight, r = bao.getBoundingClientRect();
      if (h > vh) { chan.style.transform = ''; chan.style.setProperty('--n4-toi', 0); return; }      /* chân trang cao hơn màn hình (điện thoại): để nguyên */
      if (r.top > vh || r.bottom < 0) return;
      var hien = kep(vh - r.top, 0, h), an = h - hien;
      chan.style.transform = 'translate3d(0,' + (-an * .72).toFixed(1) + 'px,0)'; chan.style.setProperty('--n4-toi', (an / h * .55).toFixed(3));
    }
    function goi() { if (!doi) doi = requestAnimationFrame(ve); }
    addEventListener('scroll', goi, { passive: true }); addEventListener('resize', goi); ve();
  }

  /* ---------- 4. hạt ngọc rơi khi đặt hàng xong ---------- */
  function hatRoi() {
    if (it || q('.n4-roi')) return;
    var c = D.createElement('canvas'); c.className = 'n4-roi'; D.body.appendChild(c);
    var x = c.getContext('2d'), ti = Math.min(2, W.devicePixelRatio || 1), w = innerWidth, h = innerHeight; c.width = w * ti; c.height = h * ti; x.scale(ti, ti);
    var MAU = [['#EEF8F2', '#9FC8B4', '#5C927B'], ['#FFFFFF', '#D6EAE2', '#9DC2B6'], ['#E3F1D8', '#A9C98A', '#6F9A55'], ['#FFF6D2', '#DDB960', '#A47F2C']];
    var so = w < 700 ? 46 : 84, hat = [], t0 = performance.now(), lan = t0, DAI = 4200;
    for (var i = 0; i < so; i++) { var vang = i % 6 === 0; hat.push({ x: Math.random() * w, y: -20 - Math.random() * h * .7, vx: (Math.random() - .5) * 90, vy: 60 + Math.random() * 160, r: vang ? 3.5 + Math.random() * 2 : 7 + Math.random() * 7, m: vang ? 3 : (Math.random() * 3) | 0, nay: 0 }); }
    (function ve(t) {
      var dt = Math.min(.04, (t - lan) / 1000), qua = t - t0; lan = t; x.clearRect(0, 0, w, h);
      x.globalAlpha = qua > DAI - 900 ? kep((DAI - qua) / 900, 0, 1) : 1;
      hat.forEach(function (p) {
        p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.y > h - p.r && p.vy > 0) { p.y = h - p.r; if (p.nay < 3) { p.vy *= -.42; p.vx *= .8; p.nay++; } else { p.vy = 0; p.vx *= .9; } }
        if (p.x < p.r) { p.x = p.r; p.vx *= -.6; } else if (p.x > w - p.r) { p.x = w - p.r; p.vx *= -.6; }
        var g = x.createRadialGradient(p.x - p.r * .32, p.y - p.r * .38, p.r * .08, p.x, p.y, p.r), m = MAU[p.m];
        g.addColorStop(0, m[0]); g.addColorStop(.5, m[1]); g.addColorStop(1, m[2]);
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832); x.fillStyle = g; x.fill();
      });
      if (qua < DAI) requestAnimationFrame(ve); else c.remove();
    })(t0);
  }

  /* ---------- gắn ---------- */
  function khoi() {
    cho(function () { return q('#chan .chan-moi'); }, function (m) { huyHieu(m); chanLo(q('#chan')); });
    if (trang === 'bo-suu-tap.html') cho(function () { return W.DS && W.DS.length && q('#bst-bia') && q('#bst-bia').children.length; }, vongAnh);
    if (trang === 'dat-hang.html') { var tr = q('#trang'); if (tr) { var da = !!q('.xong', tr);
      new MutationObserver(function () { var co = !!q('.xong', tr); if (co && !da) hatRoi(); da = co; }).observe(tr, { childList: true }); } }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', khoi); else khoi();
})();
