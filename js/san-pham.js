/* =========================================================
   LƯỚI SẢN PHẨM CÓ BỘ LỌC — dùng chung cho trang Sản phẩm (san-pham.html) và trang Bộ sưu tập (bo-suu-tap.html).
   Gọi trong khoiDong:  trangLuoi({})                                   → trang Sản phẩm (có hàng ô loại, ô tìm, tiêu đề đổi theo loại)
                        trangLuoi({loai:'chuoi', trang:'bo-suu-tap.html'}) → trang Bộ sưu tập (loại cố định)
   Cần các phần tử: #mo-loc #so-loc #dang-loc #dem #sx #cot #than #bo-loc #nhom-loc #xoa-loc #xem-kq #luoi #trong #khoi-them #da-xem #vach #them
   (trang Sản phẩm thêm: #loc #tim #tieu-de #duong-cuoi #mo-ta). Kiểu ở css/san-pham.css.
   Bộ lọc (giá, chất liệu, cỡ hạt, có video) tính từ tên và giá của từng món trong kho.
   ========================================================= */
var chiThich=false, loc='tat', tu='', sx='moi', soHien=0, MOI_LAN=24, kq=[];
var TRANG_LUOI='san-pham.html', LOAI_CO_DINH=null;   /* trang Bộ sưu tập: loại cố định, không có hàng ô loại */

/* ---------- các nhóm lọc: tính từ tên + giá của từng món trong kho ---------- */
var NHOM=[
  {k:'gia', ten:'Khoảng giá', ds:[['d1','Dưới 1 triệu',0,1e6],['1-3','1 – 3 triệu',1e6,3e6],['3-6','3 – 6 triệu',3e6,6e6],['6-10','6 – 10 triệu',6e6,1e7],['10-20','10 – 20 triệu',1e7,2e7],['t20','Trên 20 triệu',2e7,1e15]],
    khop:function(x,o){return x.gia>=o[2] && x.gia<o[3]}},
  {k:'cl', ten:'Chất liệu', ds:[['phi-thuy','Phỉ thuý',/phỉ thu[ýy]/],['hoa-dien','Hoà điền',/ho[àò]a? điền|hoà điền|hòa điền/],['ngoc-bich','Ngọc bích',/ngọc bích/],['lam-ngoc','Lam ngọc',/lam ngọc/],['thach-anh','Thạch anh tóc',/thạch anh/],['tram','Trầm hương',/trầm/],['18k','Vàng 18K',/18k/],['14k','Vàng 14K',/14k/],['bac','Bạc phủ vàng',/bạc/]],
    khop:function(x,o){return o[2].test(x._ten)}},
  {k:'ly', ten:'Cỡ hạt chuỗi', ds:[['d5','Dưới 5 ly',0,5],['5','5 – 5,9 ly',5,6],['6','6 – 6,9 ly',6,7],['7','7 – 8,9 ly',7,9],['9','Từ 9 ly',9,99]],
    khop:function(x,o){return x._ly!=null && x._ly>=o[2] && x._ly<o[3]}},
  {k:'vd', ten:'Khác', ds:[['co','Có video quay thật']], khop:function(x){return !!VIDEO[x.ma]}}
];
var CHON={gia:{},cl:{},ly:{},vd:{}};
function coChon(k){for(var a in CHON[k]) return true; return false}
function soChon(){var n=0; NHOM.forEach(function(g){for(var a in CHON[g.k]) n++}); return n}

/* một món có qua được các bộ lọc không; boQua = tên nhóm được bỏ qua (để đếm số món cho từng lựa chọn của chính nhóm đó) */
function qua(x,boQua,dsThich,t){
  if(chiThich && !dsThich[x.ma]) return false;
  if(boQua!=='loai' && loc!=='tat' && x.loai!==loc) return false;
  if(t && x._tim.indexOf(t)<0) return false;
  for(var i=0;i<NHOM.length;i++){ var g=NHOM[i]; if(g.k===boQua || !coChon(g.k)) continue;
    var co=false; for(var j=0;j<g.ds.length;j++) if(CHON[g.k][g.ds[j][0]] && g.khop(x,g.ds[j])){co=true;break}
    if(!co) return false }
  return true;
}
function locDs(){
  var t=boDau(tu.trim()), th=chiThich?docThich():{};
  kq=DS.filter(function(x){return qua(x,null,th,t)});
  if(sx==='moi') kq.sort(function(a,b){return ngaySo(b.ngay)-ngaySo(a.ngay)});
  else if(sx==='tang') kq.sort(function(a,b){return (a.gia||0)-(b.gia||0)});
  else kq.sort(function(a,b){return (b.gia||0)-(a.gia||0)});
  return {t:t,th:th};
}

/* ---------- vẽ ---------- */
function veLoai(c){
  if(!$('#loc')) return;
  var ds=[['tat','Tất cả']].concat(THU_TU.filter(function(k){return DS.some(function(x){return x.loai===k})}).map(function(k){return [k,LOAI[k].ngan]}));
  $('#loc').innerHTML=ds.map(function(n){
    var cung=DS.filter(function(x){return (n[0]==='tat'||x.loai===n[0]) && qua(x,'loai',c.th,c.t)});
    var moi=cung.slice().sort(function(a,b){return ngaySo(b.ngay)-ngaySo(a.ngay)}), dai=DS.filter(function(x){return (n[0]==='tat'||x.loai===n[0]) && x.anh && x.anh.length}).sort(function(a,b){return ngaySo(b.ngay)-ngaySo(a.ngay)})[n[0]==='tat'?3:0];
    return '<button type="button" role="tab" data-k="'+n[0]+'" aria-selected="'+(n[0]===loc)+'"'+(n[0]===loc?' class="chon"':'')+(cung.length?'':' disabled')+'>'+
      (dai?'<img src="'+anh(dai.anh[0],160)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'<span class="rong"></span>')+
      '<span><b>'+e(n[1])+'</b><small>'+cung.length+' món</small></span></button>'}).join('');
}
function veNhom(c){
  $('#nhom-loc').innerHTML=NHOM.map(function(g){
    if(g.k==='ly' && loc!=='tat' && loc!=='chuoi' && loc!=='tron') return '';
    var nen=DS.filter(function(x){return qua(x,g.k,c.th,c.t)});
    var hang=g.ds.map(function(o){ var n=0; for(var i=0;i<nen.length;i++) if(g.khop(nen[i],o)) n++; return {o:o,n:n,bat:!!CHON[g.k][o[0]]} }).filter(function(h){return h.n||h.bat});
    if(!hang.length) return '';
    return '<fieldset class="spt-nhom"><legend>'+g.ten+'</legend>'+hang.map(function(h){
      return '<label'+(h.n?'':' class="het"')+'><input type="checkbox" data-g="'+g.k+'" data-o="'+h.o[0]+'"'+(h.bat?' checked':'')+'><i></i><span>'+h.o[1]+'</span><small>'+h.n+'</small></label>'}).join('')+'</fieldset>'}).join('');
}
function veDangLoc(){
  var n=soChon(), the=[];
  if(tu.trim()) the.push('<button type="button" data-bo="tim">“'+e(tu.trim())+'” <b>✕</b></button>');
  NHOM.forEach(function(g){g.ds.forEach(function(o){if(CHON[g.k][o[0]]) the.push('<button type="button" data-g="'+g.k+'" data-o="'+o[0]+'">'+o[1]+' <b>✕</b></button>')})});
  if(the.length>1) the.push('<button type="button" class="het" data-bo="het">Xoá hết</button>');
  $('#dang-loc').innerHTML=the.join('');
  var s=$('#so-loc'); s.hidden=!n; s.textContent=n;
  $('#xoa-loc').disabled=!n && !tu.trim();
}
function ve(lamLai){
  var c;
  if(lamLai){c=locDs(); soHien=0; $('#luoi').innerHTML=''; veLoai(c); veNhom(c); veDangLoc(); ghiUrl()}
  var doan=kq.slice(soHien,soHien+MOI_LAN);
  $('#luoi').insertAdjacentHTML('beforeend',doan.map(theSp).join(''));
  soHien+=doan.length;
  var ten=chiThich?'Yêu thích':(loc==='tat'?'Sản phẩm':LOAI[loc].ten);
  if($('#tieu-de')){ $('#tieu-de').textContent=ten; $('#duong-cuoi').textContent=ten; document.title=ten+' · Jadora';
  $('#mo-ta').textContent=chiThich?'Những món bạn đã bấm tim, lưu trên máy này.':'Mỗi món một mã. Ảnh trên thẻ là ảnh chụp của đúng món đó.'; }
  $('#dem').textContent=kq.length? kq.length+' món' : '';
  $('#xem-kq').textContent='Xem '+kq.length+' món';
  var tr=$('#trong'); tr.hidden=!!kq.length;
  if(!kq.length) tr.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.500 4.500"/></svg><b>'+(chiThich&&!soChon()&&!tu.trim()?'Bạn chưa lưu món nào.':'Không có món nào khớp.')+'</b><p>'+(chiThich&&!soChon()&&!tu.trim()?'Bấm hình tim trên món bạn thích để lưu lại đây.':'Thử bỏ bớt một lựa chọn trong bộ lọc, hoặc tìm bằng từ khác.')+'</p>'+
    (soChon()||tu.trim()?'<button type="button" class="nut vien" data-bo="het">Xoá hết bộ lọc</button>':'<a class="nut vien" href="san-pham.html">Xem tất cả sản phẩm</a>');
  $('#khoi-them').hidden=!kq.length;
  $('#da-xem').textContent='Đang xem '+soHien+' / '+kq.length+' món';
  $('#vach').style.width=(kq.length?soHien/kq.length*100:0)+'%';
  $('#them').style.display=soHien<kq.length?'':'none';
}
function ghiUrl(){
  var q=new URLSearchParams();
  if(chiThich) q.set('thich','1'); if(loc!=='tat') q.set('loai',loc); if(tu.trim()) q.set('tim',tu.trim());
  NHOM.forEach(function(g){var a=Object.keys(CHON[g.k]); if(a.length) q.set(g.k,a.join(','))});
  if(sx!=='moi') q.set('sx',sx);
  var s=q.toString(); history.replaceState(null,'',TRANG_LUOI+(s?'?'+s:''));
}
function xoaHet(){NHOM.forEach(function(g){CHON[g.k]={}}); tu=''; if($('#tim')) $('#tim').value=''; ve(true)}

function trangLuoi(opt){
  opt=opt||{};
  DS.forEach(function(x){ x._ten=x.ten.toLowerCase(); x._tim=boDau(x.ten+' '+x.ma);
    var m=(x.loai==='chuoi'||x.loai==='tron')&&/(\d+(?:[.,]\d+)?)\s*ly/.exec(x._ten); x._ly=m?parseFloat(m[1].replace(',','.')):null });
  var q=new URLSearchParams(location.search);
  if(opt.loai){ LOAI_CO_DINH=loc=opt.loai; TRANG_LUOI=opt.trang||TRANG_LUOI }
  else { chiThich=q.get('thich')==='1'; if(LOAI[q.get('loai')]) loc=q.get('loai') }
  if(q.get('tim') && $('#tim')){tu=q.get('tim');$('#tim').value=tu}
  if(/^(tang|giam)$/.test(q.get('sx'))){sx=q.get('sx'); $('#sx').value=sx}
  NHOM.forEach(function(g){(q.get(g.k)||'').split(',').forEach(function(o){if(g.ds.some(function(d){return d[0]===o})) CHON[g.k][o]=1})});

  if($('#loc')) $('#loc').onclick=function(ev){ var b=ev.target.closest('button'); if(!b||b.disabled) return; loc=b.dataset.k; ve(true) };
  $('#nhom-loc').onchange=function(ev){ var i=ev.target; if(!i.dataset.g) return; if(i.checked) CHON[i.dataset.g][i.dataset.o]=1; else delete CHON[i.dataset.g][i.dataset.o]; ve(true) };
  function bo(ev){ var b=ev.target.closest('button'); if(!b) return;
    if(b.dataset.bo==='het') return xoaHet();
    if(b.dataset.bo==='tim'){tu=''; if($('#tim')) $('#tim').value=''} else if(b.dataset.g) delete CHON[b.dataset.g][b.dataset.o]; else return;
    ve(true) }
  $('#dang-loc').onclick=bo; $('#trong').onclick=bo; $('#xoa-loc').onclick=xoaHet;
  var h; if($('#tim')) $('#tim').oninput=function(){tu=this.value; clearTimeout(h); h=setTimeout(function(){ve(true)},180)};
  $('#sx').onchange=function(){sx=this.value; ve(true)};
  $('#them').onclick=function(){ve(false)};

  /* cột lọc: máy tính thì ẩn / hiện tại chỗ; điện thoại thì mở thành tấm trượt từ đáy */
  var than=$('#than'), nho=matchMedia('(max-width:980px)'), nutLoc=$('#mo-loc');
  function nho_(){try{return localStorage.getItem('jadora_sp_loc')}catch(x){return null}}
  function datLoc(mo){ if(nho.matches){ than.classList.toggle('mo-loc',mo); document.documentElement.classList.toggle('khoa-cuon',mo) } else { than.classList.toggle('an-loc',!mo); try{localStorage.setItem('jadora_sp_loc',mo?'1':'0')}catch(x){} } nutLoc.setAttribute('aria-expanded',mo) }
  if(!nho.matches && nho_()==='0') datLoc(false);
  nutLoc.onclick=function(){ datLoc(nho.matches? !than.classList.contains('mo-loc') : than.classList.contains('an-loc')) };
  $('#bo-loc').addEventListener('click',function(ev){ if(ev.target===this || ev.target.closest('.spt-loc-dong') || ev.target.closest('#xem-kq')) datLoc(false) });
  document.addEventListener('keydown',function(ev){ if(ev.key==='Escape' && than.classList.contains('mo-loc')) datLoc(false) });
  nho.addEventListener('change',function(){ than.classList.remove('mo-loc'); document.documentElement.classList.remove('khoa-cuon') });

  /* cỡ ô lưới: nhớ trên máy khách */
  var matDau=matchMedia('(max-width:620px)').matches?'day':'thua', mat=matDau; try{mat=localStorage.getItem('jadora_sp_mat')||matDau}catch(x){}   /* điện thoại mặc định 2 cột */
  function datMat(m){ mat=m; than.dataset.mat=m; $$('#cot button').forEach(function(b){b.classList.toggle('chon',b.dataset.mat===m)}); try{localStorage.setItem('jadora_sp_mat',m)}catch(x){} }
  $('#cot').onclick=function(ev){var b=ev.target.closest('button'); if(b) datMat(b.dataset.mat)}; datMat(mat);

  ve(true);
  VIDEO_SAN.then(function(){ if(Object.keys(VIDEO).length){ var c=locDs(); veNhom(c); if(coChon('vd')) ve(true) } });
}
