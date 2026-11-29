/* GREEN CEEL: efek interaktif. Dimuat setelah app.js dan memakai data dari window.GC. */
(function(){
  var G = window.GC;
  if(!G) return;
  var $ = function(s,r){ return (r||document).querySelector(s); };
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Baris produk diskon */
  function promoCard(p){
    var disc = Math.round((1 - p.p/p.o) * 100);
    return '<article class="card">'+
      '<button class="thumb" data-open="'+p.id+'" aria-label="Lihat detail '+G.esc(p.n)+'">'+G.pic(p)+'<span class="tag">-'+disc+'%</span></button>'+
      '<div class="cb"><span class="k">'+G.esc(G.catName(p.c))+'</span>'+
      '<h3><button data-open="'+p.id+'">'+G.esc(p.n)+'</button></h3>'+
      '<div class="price num">'+G.rp(p.p)+'<span class="old">'+G.rp(p.o)+'</span></div>'+
      '<button class="btn primary" data-add="'+p.id+'">Tambah ke keranjang</button></div></article>';
  }
  var strip = $('#strip');
  var onSale = G.PRODUCTS.filter(function(p){ return p.o; });
  if(strip && onSale.length){ strip.innerHTML = onSale.map(promoCard).join(''); }
  else if($('#promo')){ $('#promo').hidden = true; }

  /* Header: bayangan dan bar progres scroll */
  var hdr = $('.hdr'), prog = null, ticking = false;
  if(hdr){ prog = document.createElement('div'); prog.className = 'prog'; hdr.appendChild(prog); }

  /* Tombol kembali ke atas */
  var top = document.createElement('button');
  top.className = 'totop'; top.hidden = true; top.setAttribute('aria-label','Kembali ke atas');
  top.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  top.addEventListener('click', function(){ window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}); });
  document.body.appendChild(top);

  function onScroll(){
    ticking = false;
    var y = window.scrollY || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if(hdr) hdr.classList.toggle('sc', y > 8);
    if(prog) prog.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y/max) : 0) + ')';
    top.hidden = y < 700;
  }
  window.addEventListener('scroll', function(){
    if(!ticking){ ticking = true; requestAnimationFrame(onScroll); }
  }, {passive:true});
  onScroll();

  /* Kata yang berganti di judul utama */
  var rot = $('#rot');
  if(rot && !reduce){
    var words = ['gadget','aksesoris','elektronik','servis'], wi = 0;
    setInterval(function(){
      rot.classList.add('out');
      setTimeout(function(){ wi = (wi+1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 260);
    }, 2600);
  }

  /* Lencana keranjang membesar sebentar saat jumlah berubah */
  var badge = $('#cartCount');
  if(badge){
    new MutationObserver(function(){
      badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump');
    }).observe(badge, {childList:true, characterData:true, subtree:true});
  }

  /* Tombol tambah ke keranjang memberi umpan balik */
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-add]');
    if(!b || b.dataset.busy) return;
    var before = badge ? badge.textContent : '';
    setTimeout(function(){
      if(!badge || badge.textContent === before || !document.contains(b)) return;
      var label = b.textContent;
      b.dataset.busy = '1'; b.classList.add('added'); b.textContent = 'Ditambahkan ✓';
      setTimeout(function(){ b.classList.remove('added'); b.textContent = label; delete b.dataset.busy; }, 1100);
    }, 0);
  }, true);

  /* Kartu produk muncul bertahap setelah filter, pencarian, atau urutan berubah */
  var grid = $('#grid');
  function animateCards(){
    if(reduce || !grid) return;
    Array.prototype.forEach.call(grid.querySelectorAll('.card'), function(c,i){
      c.style.animationDelay = Math.min(i,12)*35 + 'ms';
      c.classList.remove('rise'); void c.offsetWidth; c.classList.add('rise');
    });
  }
  if(grid){ new MutationObserver(animateCards).observe(grid, {childList:true}); animateCards(); }

  /* Bagian halaman bergerak halus saat masuk layar */
  if('IntersectionObserver' in window && !reduce){
    var io = new IntersectionObserver(function(list){
      list.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {threshold:.15});
    Array.prototype.forEach.call(document.querySelectorAll('.sh, .sc, .steps li, footer'), function(el){
      el.classList.add('rv'); io.observe(el);
    });
  }

  /* Konfeti saat pesanan atau permintaan layanan berhasil */
  function confetti(host){
    if(reduce) return;
    var cols = ['var(--brand)','var(--accent)','var(--ink)'];
    for(var i=0;i<26;i++){
      var p = document.createElement('i'); p.className = 'cf';
      var a = (Math.random()-.5)*2;
      p.style.cssText = '--dx:'+(a*150)+'px;--dy:'+(60+Math.random()*120)+'px;--r:'+(Math.random()*720-360)+'deg;background:'+cols[i%3]+';animation-delay:'+(Math.random()*120)+'ms';
      host.appendChild(p);
    }
    setTimeout(function(){
      Array.prototype.forEach.call(host.querySelectorAll('.cf'), function(n){ n.remove(); });
    }, 1800);
  }
  var layer = $('#layer');
  if(layer){
    new MutationObserver(function(){
      var ok = layer.querySelector('.ok:not([data-cf])');
      if(ok){ ok.setAttribute('data-cf','1'); confetti(ok); }
    }).observe(layer, {childList:true, subtree:true});
  }

  /* Salin nomor telepon toko */
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-copy]');
    if(!b) return;
    var text = b.getAttribute('data-copy'), label = b.textContent;
    function done(){ b.textContent = 'Tersalin ✓'; setTimeout(function(){ b.textContent = label; }, 1400); }
    function pick(){
      var n = $('#shopPhone');
      if(n){ var r = document.createRange(); r.selectNodeContents(n); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    }
    try{ navigator.clipboard.writeText(text).then(done, pick); }catch(x){ pick(); }
  });
})();
