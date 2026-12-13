/* ===== JADORA — phần dùng chung cho mọi trang ===== */
var CH = {}, DS = [], GIO = {};
var LOAI = {
  tron:   {ten:'Chuỗi ngọc trơn', ngan:'Chuỗi trơn'},
  chuoi:  {ten:'Chuỗi mix charm',  ngan:'Chuỗi mix'},
  charm:  {ten:'Charm vàng 18K',   ngan:'Charm'},
  nhan:   {ten:'Nhẫn',             ngan:'Nhẫn'},
  khuyen: {ten:'Khuyên tai',       ngan:'Khuyên'},
  matday: {ten:'Mặt dây',          ngan:'Mặt dây'}
};
var THU_TU = ['chuoi','charm','tron','matday','nhan','khuyen'];

/* ---------- tiện ích ---------- */
function $(s,g){return (g||document).querySelector(s)}
function $$(s,g){return [].slice.call((g||document).querySelectorAll(s))}
function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function nd(s){return e(s).replace(/\*(.+?)\*/g,'<em>$1</em>')}
function anh(id,w){return /[\/.]/.test(id)?id:'https://lh3.googleusercontent.com/d/'+id+'=w'+(w||600)}
function gia(n){return n? n.toLocaleString('vi-VN')+'đ' : 'Liên hệ'}
function boDau(s){return String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase()}
function ngaySo(s){var m=/(\d+)\/(\d+)\/(\d+)\s*(\d+)?:?(\d+)?/.exec(s||'');return m?+new Date(+m[3],m[2]-1,+m[1],+(m[4]||0),+(m[5]||0)):0}
function timSp(ma){for(var i=0;i<DS.length;i++) if(DS[i].ma===ma) return DS[i]; return null}
function linkSp(x){return 'chi-tiet.html?ma='+encodeURIComponent(x.ma)}

/* ---------- giỏ hàng (lưu trong máy khách) ---------- */
var KHOA_GIO='jadora_gio';
function docGio(){try{GIO=JSON.parse(localStorage.getItem(KHOA_GIO))||{}}catch(x){GIO={}} return GIO}
function luuGio(){try{localStorage.setItem(KHOA_GIO,JSON.stringify(GIO))}catch(x){} veSoGio()}
function themGio(ma,sl){GIO[ma]=(GIO[ma]||0)+(sl||1);luuGio();bao('Đã thêm vào giỏ')}
function datGio(ma,sl){if(sl<=0) delete GIO[ma]; else GIO[ma]=sl; luuGio()}
function xoaGio(ma){delete GIO[ma];luuGio()}
function demGio(){var n=0;for(var k in GIO) n+=GIO[k];return n}
function monGio(){var r=[];for(var k in GIO){var x=timSp(k); if(x) r.push({x:x,sl:GIO[k]})} return r}
function tienHang(){return monGio().reduce(function(t,m){return t+(m.x.gia||0)*m.sl},0)}
function phiShip(){var t=tienHang(); if(!t) return 0; var v=CH.vanChuyen||{}; return t>=(v.mienPhiTu||0)?0:(v.phi||0)}
function veSoGio(){$$('.gio-so').forEach(function(el){var n=demGio();el.textContent=n;el.style.display=n?'grid':'none'})}

/* ---------- báo nhỏ ---------- */
var hToast;
function bao(chu){
  var t=$('.toast'); if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}
  t.textContent=chu; t.classList.add('hien'); clearTimeout(hToast);
  hToast=setTimeout(function(){t.classList.remove('hien')},2200);
}

/* ---------- thẻ sản phẩm ---------- */
function theSp(x,i){
  var a2=x.anh&&x.anh[1];
  return '<article class="sp" style="animation-delay:'+((i||0)%12*35)+'ms" data-ma="'+e(x.ma)+'">'+
    '<a class="sp-anh" href="'+linkSp(x)+'">'+
      '<img class="truoc" src="'+anh(x.anh&&x.anh[0],500)+'" alt="'+e(x.ten)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer">'+
      (a2?'<img class="sau" src="'+anh(a2,500)+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">':'')+
      '<span class="the">'+e((LOAI[x.loai]||{}).ngan||'Khác')+'</span>'+
      '<span class="sp-them"><button class="nut toi rong them-gio" type="button" data-ma="'+e(x.ma)+'">Thêm vào giỏ</button></span>'+
    '</a>'+
    '<div class="sp-tt"><h3 class="sp-ten"><a href="'+linkSp(x)+'">'+e(x.ten)+'</a></h3>'+
    '<div class="sp-gia">'+gia(x.gia)+'</div></div></article>';
}
document.addEventListener('click',function(ev){
  var b=ev.target.closest('.them-gio'); if(!b) return;
  ev.preventDefault(); ev.stopPropagation(); themGio(b.dataset.ma,1);
});

/* ---------- logo hình (không chữ): nhành lá, sao mềm, ba sao nhỏ lấp lánh ----------
   Hình sinh từ bản thiết kế trong thư mục logo-jadora; ba sao nhỏ (.sn) đổi chỗ ngẫu nhiên dọc nửa vòm phải mỗi lần tắt. */
function logoTH(){return '<svg class="jd-logo" viewBox="-51 -52 104 104" aria-hidden="true"><g fill="none" stroke="var(--jd-la,#587553)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M-14.24,35.23A38,38 0 0,1 -6.6,-37.42"/><path transform="translate(-27.64 26.08) rotate(354.67)" d="M0,0Q3.28,-4.55 0,-9.1Q-3.28,-4.55 0,0M0,0V-5.64"/><path transform="translate(-36 12.16) rotate(303.33)" d="M0,0Q3.45,-4.79 0,-9.58Q-3.45,-4.79 0,0M0,0V-5.94"/><path transform="translate(-37.79 -3.97) rotate(404)" d="M0,0Q3.62,-5.03 0,-10.06Q-3.62,-5.03 0,0M0,0V-6.24"/><path transform="translate(-32.69 -19.38) rotate(352.67)" d="M0,0Q3.79,-5.27 0,-10.54Q-3.79,-5.27 0,0M0,0V-6.54"/><path transform="translate(-21.61 -31.25) rotate(453.33)" d="M0,0Q3.97,-5.51 0,-11.02Q-3.97,-5.51 0,0M0,0V-6.83"/><path transform="translate(-6.6 -37.42) rotate(440)" d="M0,0Q4.35,-6.04 0,-12.08Q-4.35,-6.04 0,0M0,0V-7.49"/></g><path fill="var(--jd-la,#587553)" stroke="var(--jd-la,#587553)" stroke-width="2.7" stroke-linejoin="round" d="M5,-24.65C7.56,-8.75 14.75,-1.56 30.65,1C14.75,3.56 7.56,10.75 5,26.65C2.44,10.75 -4.75,3.56 -20.65,1C-4.75,-1.56 2.44,-8.75 5,-24.65Z"/><g class="sn" data-g="58" transform="translate(36.47 -22.79)"><path class="ll" fill="var(--jd-la,#587553)" stroke="var(--jd-la,#587553)" stroke-width="0.5" stroke-linejoin="round" d="M0,-4.75C0.48,-1.8 1.8,-0.48 4.75,0C1.8,0.48 0.48,1.8 0,4.75C-0.48,1.8 -1.8,0.48 -4.75,0C-1.8,-0.48 -0.48,-1.8 0,-4.75Z"/></g><g class="sn" data-g="128" transform="translate(33.88 26.47)"><path class="ll ll2" fill="var(--jd-cam,#F59178)" stroke="var(--jd-cam,#F59178)" stroke-width="0.38" stroke-linejoin="round" d="M0,-3.61C0.36,-1.37 1.37,-0.36 3.61,0C1.37,0.36 0.36,1.37 0,3.61C-0.36,1.37 -1.37,0.36 -3.61,0C-1.37,-0.36 -0.36,-1.37 0,-3.61Z"/></g><g class="sn" data-g="26" transform="translate(18.85 -38.65)"><path class="ll ll3" fill="var(--jd-cam,#F59178)" stroke="var(--jd-cam,#F59178)" stroke-width="0.28" stroke-linejoin="round" d="M0,-2.66C0.27,-1.01 1.01,-0.27 2.66,0C1.01,0.27 0.27,1.01 0,2.66C-0.27,1.01 -1.01,0.27 -2.66,0C-1.01,-0.27 -0.27,-1.01 0,-2.66Z"/></g></svg>'}
document.addEventListener('animationiteration',function(ev){
  var p=ev.target, d=p.parentNode; if(!p.classList||!p.classList.contains('ll')||!d||!d.classList.contains('sn')) return;
  var kia=[].filter.call(d.parentNode.querySelectorAll('.sn'),function(x){return x!==d}).map(function(x){return +x.getAttribute('data-g')}), a, lan=0;
  do{ a=30+Math.random()*135; lan++ }while(lan<30 && kia.some(function(x){return Math.abs(x-a)<=24}));
  d.setAttribute('data-g',a.toFixed(0)); var r=41+Math.random()*5, t=a*Math.PI/180;
  d.setAttribute('transform','translate('+(Math.sin(t)*r).toFixed(1)+' '+(-Math.cos(t)*r).toFixed(1)+') scale('+(.8+Math.random()*.5).toFixed(2)+')');
});

/* ---------- chữ thương hiệu: ba kiểu, dùng xen kẽ cho đỡ lặp ----------
   'b' sao nằm trong chữ o (đầu trang) · 'f' sao giữa nét kẻ, chữ hoa (chân trang) · 'a' sao đậu trên chữ (trang phụ).
   Chỉ vẽ kiểu khi tên thương hiệu là "Jadora"; đổi tên trong app thì hiện chữ thường. */
function chuTH(k){
  var ten=(CH.thuongHieu||{}).ten||'Jadora';
  if(ten!=='Jadora') return e(ten);
  var sao='M0,-10Q1,-1 10,0Q1,1 0,10Q-1,1 -10,0Q-1,-1 0,-10Z', mo='<span class="jd jd-'+k+'" role="img" aria-label="Jadora">';
  if(k==='b') return mo+'<span aria-hidden="true">Jad<svg viewBox="-20 -20 40 40"><circle r="17.4" fill="none" stroke="currentColor" stroke-width="4.8"/><path class="jd-sao" d="M0,-12Q1.44,-1.44 12,0Q1.44,1.44 0,12Q-1.44,1.44 -12,0Q-1.44,-1.44 0,-12Z"/></svg>ra</span></span>';
  if(k==='f') return mo+'<svg viewBox="-145 -25 290 50" aria-hidden="true"><path d="M-140 0H-34M34 0H140" stroke="currentColor" stroke-width="1.4" fill="none"/><path class="jd-sao" transform="scale(2.2)" d="'+sao+'"/></svg><span aria-hidden="true">JADORA</span></span>';
  return mo+'<span aria-hidden="true">Jadora</span><svg viewBox="-10 -10 20 20" aria-hidden="true"><path class="jd-sao" d="'+sao+'"/></svg></span>';
}

/* ---------- header + footer ---------- */
function veDau(){
  var el=$('#dau'); if(!el) return;
  var trang=location.pathname.split('/').pop()||'index.html';
  var mn=[['index.html','Trang chủ'],['san-pham.html','Sản phẩm'],['gioi-thieu.html','Câu chuyện'],['lien-he.html','Liên hệ']];
  el.innerHTML=
   '<div class="bao">'+e((CH.vanChuyen||{}).ghiChu||'')+'</div>'+
   '<header class="dau'+(el.dataset.trong?' trong':'')+'"><div class="bb dau-trong">'+
     '<a class="logo" href="index.html">'+logoTH()+chuTH('b')+'</a>'+
     '<nav class="menu">'+mn.map(function(m){return '<a href="'+m[0]+'"'+(m[0]===trang?' class="chon"':'')+'>'+m[1]+'</a>'}).join('')+'</nav>'+
     '<div class="cong-cu">'+
       '<a class="gio-nut" href="gio-hang.html">Giỏ <span class="gio-so">0</span></a>'+
       '<button class="nut-menu" type="button" aria-label="Menu">&#9776;</button>'+
     '</div>'+
   '</div></header>';
  $('.nut-menu').onclick=function(){$('.menu').classList.toggle('mo')};
  $$('.menu a').forEach(function(a){a.onclick=function(){$('.menu').classList.remove('mo')}});
  veSoGio();
  var h=$('.dau');
  if(el.dataset.trong) addEventListener('scroll',function(){h.classList.toggle('trong',scrollY<60)},{passive:true});
}
function veChan(){
  var el=$('#chan'); if(!el) return;
  var L=CH.lienHe||{}, T=CH.thuongHieu||{};
  var xh=[];
  if(L.facebook) xh.push(['Facebook',L.facebook,'<svg viewBox="0 0 24 24"><path d="M13 22v-8h3l1-4h-4V8c0-1.1.3-1.8 1.9-1.8H17V2.6C16.6 2.5 15.4 2.4 14 2.4c-2.9 0-4.9 1.8-4.9 5V10H6v4h3.1v8H13z"/></svg>']);
  if(L.instagram) xh.push(['Instagram',L.instagram,'<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.6 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 4 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.1a6.7 6.7 0 1 0 0 13.4 6.7 6.7 0 0 0 0-13.4zm0 11a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6zm6.9-11.2a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0z"/></svg>']);
  if(L.tiktok) xh.push(['TikTok',L.tiktok,'<svg viewBox="0 0 24 24"><path d="M16.6 5.8a4.8 4.8 0 0 1-1.1-3.1h-3v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.5a5.7 5.7 0 1 0 4.8 5.6V9.4a7.8 7.8 0 0 0 4.5 1.4V7.8a4.8 4.8 0 0 1-3.4-2z"/></svg>']);
  el.innerHTML='<footer class="chan"><div class="bb">'+
    '<div class="chan-moi"><div><h2>Cần hỏi về một món?<br><em>Nhắn cho chúng tôi.</em></h2>'+
      '<div class="kenh"><a class="nut vien" target="_blank" rel="noopener" href="https://zalo.me/'+e(L.zalo||L.sdt)+'">Zalo</a>'+
      (L.messenger?'<a class="nut vien" target="_blank" rel="noopener" href="https://m.me/'+e(L.messenger)+'">Messenger</a>':'')+
      '<a class="nut vien" href="tel:'+e(L.sdt)+'">Gọi '+e(L.sdt)+'</a></div></div></div>'+
    '<div class="chan-luoi">'+
      '<div><a class="logo" href="index.html">'+chuTH('f')+'</a><p>'+e(T.moTaNgan||'')+'</p>'+
        '<div class="xh">'+xh.map(function(s){return '<a href="'+e(s[1])+'" target="_blank" rel="noopener" aria-label="'+s[0]+'">'+s[2]+'</a>'}).join('')+'</div></div>'+
      '<div><h4>Cửa hàng</h4><ul>'+THU_TU.filter(function(k){return DS.some(function(x){return x.loai===k})}).map(function(k){return '<li><a href="bo-suu-tap.html?loai='+k+'">'+LOAI[k].ten+'</a></li>'}).join('')+
        '<li><a href="tu-thiet-ke.html">Tự thiết kế chuỗi</a></li><li><a href="qua-tang.html">Quà tặng</a></li></ul></div>'+
      '<div><h4>Hướng dẫn</h4><ul><li><a href="do-co-tay.html">Đo cỡ tay &amp; cỡ nhẫn</a></li><li><a href="bao-quan.html">Bảo quản ngọc</a></li><li><a href="kien-thuc.html">Kiến thức về ngọc</a></li><li><a href="hoi-dap.html">Hỏi đáp</a></li><li><a href="cam-nhan.html">Cảm nhận khách hàng</a></li></ul></div>'+
      '<div><h4>Hỗ trợ</h4><ul><li><a href="giao-hang.html">Giao hàng &amp; thanh toán</a></li><li><a href="doi-tra.html">Đổi trả &amp; bảo hành</a></li><li><a href="tra-cuu-don.html">Tra cứu đơn hàng</a></li><li><a href="bao-mat.html">Chính sách bảo mật</a></li><li><a href="dieu-khoan.html">Điều khoản sử dụng</a></li></ul></div>'+
      '<div><h4>Liên hệ</h4><ul><li><a href="gioi-thieu.html">Câu chuyện</a></li><li><a href="thu-cong.html">Đồ thủ công</a></li>'+
        '<li><a href="tel:'+e(L.sdt)+'">'+e(L.sdt)+'</a></li>'+
        '<li><a href="'+e(L.banDo||'#')+'" target="_blank" rel="noopener">'+e(L.diaChi||'')+'</a></li>'+
        '<li>'+e(L.gio||'')+'</li></ul></div>'+
    '</div>'+
    '<div class="chan-cuoi"><span>&copy; '+new Date().getFullYear()+' '+e(T.ten||'Jadora')+'. '+e((CH.chanTrang||{}).banQuyen||'')+'</span><span>'+e((CH.chanTrang||{}).ghiChu||'')+'</span></div>'+
  '</div></footer>';
}

/* ---------- hiện dần khi cuộn ---------- */
function theoDoiLen(){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('ra');io.unobserve(x.target)}})},{threshold:.12});
  $$('.len').forEach(function(el){io.observe(el)});
}

/* ---------- hiệu ứng vào trang: thêm lớp 'vao' khi nội dung đã vẽ xong; sau 1,8 giây thêm 'vao-xong' để phần vẽ lại về sau không chạy lại hiệu ứng ---------- */
function trangSan(){ var b=document.body; if(window.CH && (CH.tinhNang||{}).hieuUngVaoTrang===false){ b.classList.add('vao','vao-xong'); return } if(b.classList.contains('vao')) return; b.classList.add('vao'); setTimeout(function(){ b.classList.add('vao-xong'); },1800);   /* KHÔNG dùng tên 'xong': trùng lớp .xong của trang xác nhận đơn */ }

/* ---------- khởi động ---------- */
function khoiDong(cb){
  Promise.all([
    fetch('data/cau-hinh.json',{cache:'no-cache'}).then(function(r){return r.json()}),
    fetch('data/san-pham.json',{cache:'no-cache'}).then(function(r){return r.json()})
  ]).then(function(kq){
    CH=kq[0]; var AN=(CH.an||[]).map(String); /* món ẩn riêng trên Jadora: chọn trong app, mục Sản phẩm */
    DS=kq[1].filter(function(x){return x && x.ten && AN.indexOf(String(x.ma))<0});
    docGio(); veDau(); veChan();
    if(cb) cb();
    /* cuộn mượt: Lenis (js/dong.js) lo. Thư viện không tải được sau 4 giây thì quay về bộ cuộn mượt tự viết trong hieu-ung.js */
    window.CUON_MUOT=(CH.tinhNang||{}).cuonMuot!==false;
    setTimeout(function(){ if(window.CUON_MUOT && !window.LENIS && !window.Lenis && window.cuonMuot) cuonMuot() },4000);
    theoDoiLen();
    trangSan();
  }).catch(function(err){
    console.error(err); trangSan();
    document.body.insertAdjacentHTML('afterbegin','<p style="padding:30px;text-align:center">Không đọc được dữ liệu. Hãy mở web qua máy chủ chứ đừng mở thẳng file.</p>');
  });
}

/* ---------- hiệu ứng thêm (js/lucian.js + css/lucian.css): nạp ở mọi trang, cùng số phiên bản với file này ---------- */
(function(){
  var s=document.querySelector('script[src*="js/chung.js"]'), v=(s&&s.src.split('?v=')[1])||'1';
  var l=document.createElement('link'); l.rel='stylesheet'; l.href='css/lucian.css?v='+v; document.head.appendChild(l);
  var l2=document.createElement('link'); l2.rel='stylesheet'; l2.href='css/nhom2.css?v='+v; document.head.appendChild(l2);
  var j2=document.createElement('script'); j2.src='js/nhom2.js?v='+v; j2.defer=true; document.head.appendChild(j2);
  var l3=document.createElement('link'); l3.rel='stylesheet'; l3.href='css/nhom3.css?v='+v; document.head.appendChild(l3);
  var j3=document.createElement('script'); j3.src='js/nhom3.js?v='+v; j3.defer=true; document.head.appendChild(j3);
  var l4=document.createElement('link'); l4.rel='stylesheet'; l4.href='css/nhom4.css?v='+v; document.head.appendChild(l4);
  var j4=document.createElement('script'); j4.src='js/nhom4.js?v='+v; j4.defer=true; document.head.appendChild(j4);
  var j=document.createElement('script'); j.src='js/lucian.js?v='+v; j.defer=true; document.head.appendChild(j);
  /* thư viện ngoài (ghim phiên bản) rồi tới js/dong.js — nạp theo đúng thứ tự, không chặn trang */
  var C='https://cdn.jsdelivr.net/npm/', lc=document.createElement('link'); lc.rel='stylesheet'; lc.href=C+'lenis@1.3.29/dist/lenis.css'; document.head.appendChild(lc);
  [C+'lenis@1.3.29/dist/lenis.min.js', C+'gsap@3.13.0/dist/gsap.min.js', C+'gsap@3.13.0/dist/SplitText.min.js', C+'gsap@3.13.0/dist/Flip.min.js', 'js/dong.js?v='+v].forEach(function(u){
    var t=document.createElement('script'); t.src=u; t.async=false; document.head.appendChild(t) });
})();
