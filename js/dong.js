/* =========================================================
   NHÓM 1 (28/11/2026) — ba thứ nền tảng dùng thư viện ngoài, nạp ở mọi trang qua js/chung.js:
     1. LENIS  (lenis.dev, MIT)      : cuộn mượt cho chuột, bàn rê và cảm ứng — thay bộ cuộn mượt tự viết (chỉ chạy với chuột).
     2. GSAP SplitText (gsap.com)    : tiêu đề hiện TỪNG DÒNG trồi lên sau mặt nạ khi cuộn tới.
     3. GSAP Flip      (gsap.com)    : đổi bộ lọc / sắp xếp thì các thẻ sản phẩm TRƯỢT về chỗ mới thay vì nháy.
   Thư viện nạp từ cdn.jsdelivr.net, ghim phiên bản (gsap 3.13.0, lenis 1.3.29). Thư viện nào không tải được thì phần đó tự bỏ qua,
   web vẫn chạy như cũ (cuộn mượt quay về bộ tự viết sau 4 giây — xem js/chung.js).
   Tắt cuộn mượt trong app: Web Jadora › Cài đặt › Tính năng bật / tắt.
   ========================================================= */
(function () {
  var D = document, W = window;
  var it = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function qq(s, c) { return [].slice.call((c || D).querySelectorAll(s)); }

  /* ---------- 1. Lenis ---------- */
  function cuon() {
    if (W.LENIS || !W.Lenis || W.CUON_MUOT === undefined) return;
    if (W.CUON_MUOT === false || it || W.__cuonMuot) return;
    try {
      W.LENIS = new W.Lenis({
        autoRaf: true,              // tự chạy vòng lặp
        anchors: true,              // bấm link #mục thì cuộn mượt tới đó
        allowNestedScroll: true,    // vùng cuộn riêng (ngăn giỏ, thẻ chọn ở trang Tự thiết kế) cuộn bình thường
        autoToggle: true,           // tự dừng khi trang bị khoá cuộn (mở giỏ, hộp gửi thiết kế)
        stopInertiaOnNavigate: true,
        lerp: .11, wheelMultiplier: 1
      });
      D.documentElement.classList.add('lc-lenis');
    } catch (er) { console.warn('lenis', er); }
  }
  var hCuon = setInterval(function () { cuon(); if (W.LENIS || W.CUON_MUOT === false || it) clearInterval(hCuon); }, 150);
  setTimeout(function () { clearInterval(hCuon); }, 12000);

  /* ---------- 2. tiêu đề hiện từng dòng ---------- */
  var TIEU_DE = '.dau-khoi h2, .tg2-trai h2, .look2 h2, .cau2 h2, .cl2 h2, .xg-tieu h2, .chan-moi h2, .tr-than h2, .tr-sap h2, .ct2-xep h2, .the-toi h2';
  var io = null;
  function tieuDe() {
    if (it || !W.gsap || !W.SplitText) return;
    if (!io) { W.gsap.registerPlugin(W.SplitText);
      io = new IntersectionObserver(function (es) { es.forEach(function (x) {
        if (!x.isIntersecting) return; io.unobserve(x.target);
        try { W.SplitText.create(x.target, { type: 'lines', mask: 'lines', linesClass: 'lc-dong', autoSplit: true,   /* autoSplit: tự tách lại khi đổi cỡ màn hình hoặc font tải xong */
          onSplit: function (self) { return W.gsap.from(self.lines, { yPercent: 118, duration: .95, stagger: .1, ease: 'power3.out' }); } });
        } catch (er) { console.warn('splittext', er); } }); }, { threshold: .35 }); }
    qq(TIEU_DE).forEach(function (el) { if (el._lcDong) return; el._lcDong = 1;
      if (el.getBoundingClientRect().top < innerHeight * .92) return;      /* đang nằm sẵn trong màn hình lúc mở trang → để nguyên, khỏi chớp */
      io.observe(el); });
  }

  /* ---------- 3. lưới sản phẩm trượt về chỗ mới khi lọc / sắp xếp ---------- */
  var chupTruoc = null, luoi = null, theo = null;
  function chup(ev) {
    if (it || !W.gsap || !W.Flip) return;
    if (!ev.target.closest || !ev.target.closest('.loc-thanh, .bst-thanh, .qt-muc, .spt-loai, .spt-thanh, .spt-loc, .spt-trong')) return;
    luoi = D.querySelector('#luoi, #bst-luoi, #qt-luoi'); if (!luoi) return;
    var ds = qq('.sp', luoi); if (!ds.length) return;
    W.gsap.registerPlugin(W.Flip); luoi.classList.add('lc-flip');
    ds.forEach(function (el) { el.setAttribute('data-flip-id', 'sp-' + el.dataset.ma); });
    chupTruoc = W.Flip.getState(ds);
    if (!theo) { theo = new MutationObserver(function () { if (chupTruoc) requestAnimationFrame(bay); }); theo.observe(luoi, { childList: true }); }
  }
  function bay() {
    var st = chupTruoc; chupTruoc = null; if (!st || !luoi) return;
    var moi = qq('.sp', luoi); if (!moi.length) return;
    moi.forEach(function (el) { el.setAttribute('data-flip-id', 'sp-' + el.dataset.ma); });
    try { W.Flip.from(st, { targets: moi, duration: .6, ease: 'power2.inOut', scale: false, absolute: false, prune: true,
      onEnter: function (els) { return W.gsap.fromTo(els, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, stagger: .025, ease: 'power2.out', clearProps: 'opacity,transform' }); } });
    } catch (er) { console.warn('flip', er); }
  }
  ['click', 'change', 'input'].forEach(function (k) { D.addEventListener(k, chup, true); });

  /* ---------- gắn lại khi trang vẽ thêm nội dung ---------- */
  var hen = 0;
  new MutationObserver(function () { if (!hen) hen = setTimeout(function () { hen = 0; tieuDe(); }, 200); }).observe(D.body, { childList: true, subtree: true });
  addEventListener('load', function () { setTimeout(tieuDe, 100); });
  tieuDe();
})();
