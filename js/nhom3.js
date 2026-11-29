/* =========================================================
   NHÓM 3 (28/11/2026) — bốn hiệu ứng kể chuyện, nạp ở mọi trang qua js/chung.js, đi cùng css/nhom3.css.
   Mỗi thứ chỉ chạy ở trang có chỗ của nó; không dùng thư viện ngoài.
     1. HẠT CHẠY THEO SỢI CHỈ : dải sợi chỉ uốn lượn, cuộn tới đâu hạt ngọc trượt vào tới đó như đang xâu chuỗi.
                                Trang Câu chuyện (trên khối "Ba bước, không vội") và trang chi tiết (đầu khối "Món này được làm ra thế nào").
     2. NÉT TỰ VẼ             : hình bàn tay ở trang Đo cỡ tay tự vẽ từng nét khi cuộn tới hoặc khi đổi thẻ Chuỗi / Vòng / Nhẫn.
     3. THẺ XẾP CHỒNG         : ba bước ở trang Câu chuyện thành ba thẻ, cuộn thì thẻ sau trượt lên đè thẻ trước.
     4. THANH KÉO SO SÁNH     : trang Kiến thức, mục "Các nước ngọc và màu": kéo để so ảnh thật của hai sắc ngọc đang bán.
   ========================================================= */
(function () {
  var D = document, W = window;
  var it = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var trang = location.pathname.split('/').pop() || 'index.html';
  function q(s, c) { return (c || D).querySelector(s); }
  function qq(s, c) { return [].slice.call((c || D).querySelectorAll(s)); }
  function kep(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function em(t) { return 1 - Math.pow(1 - t, 3); }
  var NS = 'http://www.w3.org/2000/svg', VIEC = [], doi = 0;
  function khung() { doi = 0; for (var i = 0; i < VIEC.length; i++) VIEC[i](); }
  function goi() { if (!doi) doi = requestAnimationFrame(khung); }
  addEventListener('scroll', goi, { passive: true }); addEventListener('resize', goi);

  /* ---------- 1. hạt chạy theo sợi chỉ ---------- */
  var soDay = 0;
  function daySoi(cho, kieu) {
    var hop = D.createElement('div'); hop.className = 'n3-day' + (kieu ? ' ' + kieu : ''); hop.setAttribute('aria-hidden', 'true');
    cho.parentNode.insertBefore(hop, cho);
    var id = 'n3g' + (++soDay), svg, duong, hat = [], dai = 0, rong = 0;
    function dung() {
      rong = hop.clientWidth; if (!rong) return;
      var cao = 150, nho = rong < 700, m = cao / 2, bien = nho ? 26 : 40;
      hop.innerHTML = '<svg viewBox="0 0 ' + rong + ' ' + cao + '" width="' + rong + '" height="' + cao + '">' +
        '<defs><radialGradient id="' + id + 'n" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#EEF8F2"/><stop offset=".45" stop-color="#9FC8B4"/><stop offset="1" stop-color="#5C927B"/></radialGradient>' +
        '<radialGradient id="' + id + 'b" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#D6EAE2"/><stop offset="1" stop-color="#9DC2B6"/></radialGradient>' +
        '<radialGradient id="' + id + 'v" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#FFF6D2"/><stop offset=".5" stop-color="#DDB960"/><stop offset="1" stop-color="#A47F2C"/></radialGradient></defs>' +
        '<path class="n3-soi" d="M-40 ' + m + ' C ' + rong * .18 + ' ' + (m - bien) + ', ' + rong * .32 + ' ' + (m + bien) + ', ' + rong * .5 + ' ' + m + ' S ' + rong * .82 + ' ' + (m - bien) + ', ' + (rong + 40) + ' ' + m + '"/></svg>';
      svg = hop.firstChild; duong = q('.n3-soi', svg); dai = duong.getTotalLength();
      /* đúng kiểu phối thật: hạt ngọc trơn, giữa là một charm chính kẹp giữa hai bi vàng */
      var r = nho ? 10 : 13, mau = nho ? ['n', 'n', 'v', 'b', 'v', 'n', 'n'] : ['n', 'n', 'n', 'v', 'b', 'v', 'n', 'n', 'n'];
      var bk = mau.map(function (k) { return k === 'v' ? r * .42 : k === 'b' ? r * 1.32 : r; }), tong = bk.reduce(function (a, b) { return a + b * 2; }, 0), x = dai / 2 + tong / 2;
      hat = mau.map(function (k, i) { x -= bk[i]; var c = D.createElementNS(NS, 'circle'); c.setAttribute('r', bk[i]); c.setAttribute('fill', 'url(#' + id + k + ')'); c.setAttribute('class', 'n3-hat ' + k);
        svg.appendChild(c); var o = { c: c, dich: x }; x -= bk[i]; return o; });      /* hạt đầu tiên (i = 0) nằm xa nhất bên phải, vào trước */
      duong.style.strokeDasharray = dai; ve();
    }
    function ve() {
      if (!duong) return;
      var r = hop.getBoundingClientRect(), vh = innerHeight; if (r.bottom < -80 || r.top > vh + 80) return;
      var p = it ? 1 : kep((vh - r.top - 40) / (vh * .62), 0, 1), n = hat.length, tre = .075;
      duong.style.strokeDashoffset = dai * (1 - kep(p * 1.6, 0, 1));
      hat.forEach(function (h, i) {
        var t = em(kep((p * (1 + n * tre) - i * tre) / 1, 0, 1)), pt = duong.getPointAtLength(h.dich * t);
        h.c.setAttribute('cx', pt.x); h.c.setAttribute('cy', pt.y); h.c.style.opacity = t < .02 ? 0 : 1;
      });
    }
    dung(); VIEC.push(ve);
    var hR = 0; addEventListener('resize', function () { clearTimeout(hR); hR = setTimeout(function () { if (hop.clientWidth !== rong) dung(); }, 200); });
  }

  /* ---------- 2. nét tự vẽ (trang Đo cỡ tay) ---------- */
  function netVe(svg) {
    if (it || svg._dangVe) return; svg._dangVe = 1;
    var ds = qq('path, line, circle, ellipse, rect', svg).filter(function (el) {
      return !el.hasAttribute('stroke-dasharray') && !el.closest('defs') && getComputedStyle(el).stroke !== 'none' && el.getTotalLength; });
    var chu = qq('text', svg), tre = 0;
    ds.forEach(function (el) {
      var L = 0; try { L = el.getTotalLength(); } catch (er) {} if (!L) return;
      var lau = kep(L / 420, .35, 1.5), coNen = getComputedStyle(el).fill !== 'none';
      el.style.transition = 'none'; el.style.strokeDasharray = L + 1; el.style.strokeDashoffset = L + 1; if (coNen) el.style.fillOpacity = 0;
      void el.getBoundingClientRect();
      el.style.transition = 'stroke-dashoffset ' + lau + 's cubic-bezier(.5,0,.2,1) ' + tre + 's, fill-opacity .5s ease ' + (tre + lau * .7) + 's';
      el.style.strokeDashoffset = 0; if (coNen) el.style.fillOpacity = 1;
      tre += Math.min(.22, lau * .3);
    });
    chu.forEach(function (t) { t.style.transition = 'none'; t.style.opacity = 0; void t.getBoundingClientRect(); t.style.transition = 'opacity .5s ease ' + (tre + .2) + 's'; t.style.opacity = 1; });
    setTimeout(function () { ds.concat(chu).forEach(function (el) { el.style.transition = el.style.strokeDasharray = el.style.strokeDashoffset = el.style.fillOpacity = el.style.opacity = ''; }); svg._dangVe = 0; }, (tre + 2.4) * 1000);
  }
  function batNetVe() {
    var ds = qq('.dc-hinh svg'); if (!ds.length || it) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { io.unobserve(x.target); netVe(x.target); } }); }, { threshold: .3 });
    ds.forEach(function (s) { io.observe(s); });
    /* đổi thẻ Chuỗi / Vòng / Nhẫn: hình của thẻ vừa mở vẽ lại */
    qq('.dc-o').forEach(function (o) { new MutationObserver(function () { if (o.classList.contains('chon')) qq('.dc-hinh svg', o).forEach(function (s) { io.unobserve(s); netVe(s); }); }).observe(o, { attributes: true, attributeFilter: ['class'] }); });
  }

  /* ---------- 3. thẻ xếp chồng (trang Câu chuyện) ---------- */
  function xepChong(ds) {
    var the = qq('.qt-mon', ds); if (the.length < 2) return;
    var khoi = ds.closest('.quy-trinh'); if (khoi) khoi.classList.add('n3-xep');
    the.forEach(function (t, i) { t.style.setProperty('--i', i); t.classList.remove('len'); t.classList.add('n3-the'); });
    function ve() {
      if (it) return;
      for (var i = 0; i < the.length - 1; i++) {
        var a = the[i].getBoundingClientRect(), b = the[the.length - 1 === i ? i : i + 1].getBoundingClientRect();
        var t = kep(1 - (b.top - a.top - 24) / Math.max(1, a.height), 0, 1);      /* thẻ sau đã đè lên thẻ này bao nhiêu */
        the[i].style.scale = (1 - t * .045).toFixed(4); the[i].style.setProperty('--mo', (t * .45).toFixed(3));
      }
    }
    VIEC.push(ve); ve();
  }

  /* ---------- 4. thanh kéo so sánh hai sắc ngọc (trang Kiến thức) ---------- */
  var SAC = [['lam băng', 'Lam băng'], ['hoà điền', 'Hoà điền'], ['ngọc bích', 'Ngọc bích'], ['xanh két', 'Xanh két'], ['xanh táo', 'Xanh táo']];
  function soSanh(muc) {
    var DS = W.DS || [], e = W.e;
    var co = SAC.map(function (s) {
      var ds = DS.filter(function (x) { return (x.loai === 'chuoi' || x.loai === 'tron') && x.anh && x.anh.length && x.ten.toLowerCase().indexOf(s[0]) >= 0; });
      ds.sort(function (a, b) { return (a.loai === 'tron' ? 0 : 1) - (b.loai === 'tron' ? 0 : 1) || W.ngaySo(b.ngay) - W.ngaySo(a.ngay); });
      return ds.length ? { khoa: s[0], ten: s[1], sp: ds[0], so: ds.length } : null; }).filter(Boolean);
    if (co.length < 2) return;
    var hop = D.createElement('div'); hop.className = 'n3-ss';
    function hang(ben, nhan) { return '<div class="n3-ss-hang" data-ben="' + ben + '"><span>' + nhan + '</span>' + co.map(function (c, i) { return '<button type="button" data-i="' + i + '">' + e(c.ten) + '</button>'; }).join('') + '</div>'; }
    hop.innerHTML = '<p class="n3-ss-mo">Kéo thanh ở giữa để đặt hai sắc ngọc cạnh nhau. Ảnh là ảnh chụp thật của chuỗi đang bán.</p>' +
      hang(0, 'Bên trái') + hang(1, 'Bên phải') +
      '<div class="n3-ss-khung" role="slider" tabindex="0" aria-label="Kéo để so hai sắc ngọc" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">' +
        '<img class="a" alt="" referrerpolicy="no-referrer" draggable="false"><img class="b" alt="" referrerpolicy="no-referrer" draggable="false">' +
        '<b class="n3-ss-ten trai"></b><b class="n3-ss-ten phai"></b><i class="n3-ss-tay"><svg viewBox="0 0 24 24"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/></svg></i></div>' +
      '<p class="n3-ss-ghi"></p>';
    var cu = q('.tr-trong', muc); if (cu) cu.remove(); muc.appendChild(hop);
    var kh = q('.n3-ss-khung', hop), chon = [0, 1], v = 50;
    function dat(n) { v = kep(n, 0, 100); kh.style.setProperty('--v', v + '%'); kh.setAttribute('aria-valuenow', Math.round(v)); }
    function ve() {
      var a = co[chon[0]], b = co[chon[1]];
      q('img.a', kh).src = W.anh(a.sp.anh[0], 1200); q('img.b', kh).src = W.anh(b.sp.anh[0], 1200);
      q('img.a', kh).alt = a.sp.ten; q('img.b', kh).alt = b.sp.ten;
      q('.trai', kh).textContent = a.ten; q('.phai', kh).textContent = b.ten;
      qq('.n3-ss-hang', hop).forEach(function (h) { var ben = +h.dataset.ben; qq('button', h).forEach(function (bt) { var i = +bt.dataset.i; bt.classList.toggle('chon', i === chon[ben]); bt.disabled = i === chon[1 - ben]; }); });
      function lk(c) { return '<a href="' + W.linkSp(c.sp) + '">' + e(c.sp.ten) + '</a> (<a href="san-pham.html?tim=' + encodeURIComponent(c.khoa) + '">xem ' + c.so + ' món ' + e(c.ten.toLowerCase()) + '</a>)'; }
      q('.n3-ss-ghi', hop).innerHTML = 'Trái: ' + lk(a) + '. Phải: ' + lk(b) + '. Màu trên màn hình có thể lệch đôi chút so với khi cầm trên tay.';
    }
    hop.addEventListener('click', function (ev) { var b = ev.target.closest('.n3-ss-hang button'); if (!b || b.disabled) return; chon[+b.parentNode.dataset.ben] = +b.dataset.i; ve(); });
    var keo = false;
    function theoTro(ev) { var r = kh.getBoundingClientRect(); dat((ev.clientX - r.left) / r.width * 100); }
    kh.addEventListener('pointerdown', function (ev) { keo = true; kh.classList.add('keo'); try { kh.setPointerCapture(ev.pointerId); } catch (er) {} theoTro(ev); });
    kh.addEventListener('pointermove', function (ev) { if (keo) theoTro(ev); });
    function tha() { keo = false; kh.classList.remove('keo'); }
    kh.addEventListener('pointerup', tha); kh.addEventListener('pointercancel', tha);
    kh.addEventListener('keydown', function (ev) { if (ev.key === 'ArrowLeft') { dat(v - 4); ev.preventDefault(); } else if (ev.key === 'ArrowRight') { dat(v + 4); ev.preventDefault(); } });
    dat(50); ve();
  }

  /* ---------- gắn vào đúng trang ---------- */
  function cho(dk, lam, han) { var n = 0, h = setInterval(function () { var r = dk(); if (r) { clearInterval(h); lam(r); } else if (++n > (han || 60)) clearInterval(h); }, 200); }
  function khoi() {
    if (trang === 'gioi-thieu.html') {
      var qt = q('.quy-trinh'); if (qt) daySoi(qt, '');
      cho(function () { var d = q('#quy-trinh'); return d && d.children.length ? d : null; }, xepChong);
    }
    if (trang === 'chi-tiet.html') cho(function () { return q('#buoc-lam .bb'); }, function (b) { daySoi(b, 'trong'); });
    if (trang === 'do-co-tay.html') batNetVe();
    if (trang === 'kien-thuc.html') cho(function () { return W.DS && W.DS.length ? qq('.tr-than section').filter(function (s) { return /màu/i.test((q('h2', s) || {}).textContent || ''); })[0] : null; }, soSanh);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', khoi); else khoi();
})();
