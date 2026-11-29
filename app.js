(function(){
  // wa: nomor WhatsApp toko format 62812xxxxxxx (mengaktifkan tombol kirim pesanan)
  // logo: nama file logo, contoh "img/logo.png" (kosong = tanda daun bawaan)
  var CONFIG = { wa: "6285640667607", logo: "" };
  var ICON = {
    hp:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
    audio:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
    daya:'<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
    komputer:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    wearable:'<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l1-3h4l1 3M9 18l1 3h4l1-3"/>',
    keamanan:'<path d="M3 8h13v8H3z"/><path d="M16 11l5-3v8l-5-3"/>',
    simpan:'<path d="M7 3h8l3 3v15H7z"/><path d="M10 3v4M13 3v4"/>',
    printer:'<path d="M6 9V3h12v6"/><path d="M6 18H4v-7h16v7h-2"/><path d="M7 14h10v7H7z"/>',
    wifi:'<path d="M2 9a15 15 0 0 1 20 0"/><path d="M5 13a10 10 0 0 1 14 0"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M12 20h.01"/>',
    wrench:'<path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>',
    data:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    heart:'<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/>',
    check:'<path d="M5 12l5 5 9-10"/>'
  };
  function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[n]+'</svg>';}

  function pic(p){var u=IMAGES[p.id];return u?'<img class="pimg" src="'+esc(u)+'" alt="'+esc(p.n)+'" data-c="'+p.c+'" loading="lazy">':ic(p.c);}

  var CATS = [
    {id:'hp',n:'Aksesoris HP'},{id:'audio',n:'Audio'},{id:'daya',n:'Charger & Daya'},{id:'komputer',n:'Komputer'},
    {id:'wearable',n:'Smartwatch'},{id:'keamanan',n:'CCTV & Smart Home'},{id:'simpan',n:'Penyimpanan'}
  ];
  var PRODUCTS = [
    {id:1,n:'Tempered Glass Anti-Gores 9H',c:'hp',p:25000,o:35000,s:80,d:'Pelindung layar anti-gores dengan lapisan anti-sidik jari. Tersedia untuk berbagai tipe HP, sebutkan tipe HP Anda di catatan pesanan.'},
    {id:2,n:'Casing Silikon Anti-Shock',c:'hp',p:45000,s:50,d:'Casing silikon lentur dengan sudut diperkuat untuk meredam benturan. Tepi depan sedikit menonjol melindungi layar.'},
    {id:3,n:'Holder HP Magnetik Mobil',c:'hp',p:59000,s:30,d:'Dudukan HP magnetik untuk dashboard atau kisi AC mobil. Bisa diputar 360 derajat.'},
    {id:4,n:'TWS Earbuds Bluetooth 5.3',c:'audio',p:189000,o:249000,s:25,d:'Earbuds nirkabel dengan casing pengisi daya, kontrol sentuh, dan mikrofon untuk panggilan.'},
    {id:5,n:'Headphone Over-Ear Wireless',c:'audio',p:279000,s:12,d:'Headphone lipat dengan bantalan telinga empuk, bisa nirkabel atau memakai kabel audio 3,5 mm.'},
    {id:6,n:'Speaker Bluetooth Portabel',c:'audio',p:159000,s:18,d:'Speaker ringkas dengan bodi tahan cipratan air, cocok untuk dibawa bepergian.'},
    {id:7,n:'Charger Fast 33W USB-C',c:'daya',p:99000,s:60,d:'Adaptor charger cepat 33W dengan satu port USB-C. Kompatibel dengan banyak HP dan tablet.'},
    {id:8,n:'Kabel Data USB-C 1 Meter',c:'daya',p:29000,s:200,d:'Kabel data dan pengisi daya berbahan nilon anyaman, panjang 1 meter.'},
    {id:9,n:'Powerbank 10.000 mAh',c:'daya',p:175000,o:210000,s:35,d:'Powerbank slim dengan dua port keluaran dan indikator daya digital.'},
    {id:10,n:'Mouse Wireless Silent',c:'komputer',p:85000,s:40,d:'Mouse nirkabel 2,4 GHz dengan klik senyap dan penerima USB mini.'},
    {id:11,n:'Keyboard Mekanikal Kompak',c:'komputer',p:349000,s:9,d:'Keyboard mekanikal layout 75% dengan lampu latar dan kabel USB-C yang bisa dilepas.'},
    {id:12,n:'Stand Laptop Aluminium Lipat',c:'komputer',p:129000,s:22,d:'Dudukan laptop aluminium dengan ketinggian bisa diatur dan bisa dilipat saat dibawa.'},
    {id:13,n:'Smartwatch Layar AMOLED',c:'wearable',p:599000,o:749000,s:7,d:'Smartwatch dengan layar AMOLED, pemantau langkah dan detak jantung, serta notifikasi dari HP.'},
    {id:14,n:'Strap Silikon Smartwatch',c:'wearable',p:39000,s:70,d:'Tali pengganti silikon lembut dengan pengunci logam. Pilih ukuran lebar tali di catatan pesanan.'},
    {id:15,n:'Kamera CCTV Wi-Fi Indoor 2MP',c:'keamanan',p:219000,s:20,d:'Kamera dalam ruangan resolusi 2MP dengan penglihatan malam dan pantauan lewat aplikasi di HP.'},
    {id:16,n:'Smart Plug Wi-Fi 16A',c:'keamanan',p:79000,s:45,d:'Stopkontak pintar yang bisa dijadwalkan dan dinyalakan dari HP lewat Wi-Fi 2,4 GHz.'},
    {id:17,n:'Flashdisk 64GB USB 3.2',c:'simpan',p:69000,s:90,d:'Flashdisk kapasitas 64GB dengan antarmuka USB 3.2 dan bodi logam.'},
    {id:18,n:'MicroSD 128GB Class 10',c:'simpan',p:109000,s:55,d:'Kartu memori microSD 128GB untuk HP, kamera aksi, dan kamera CCTV.'}
  ];
  // Gambar produk: isi nama file untuk tiap id produk, contoh 1:'img/tempered-glass.jpg'.
  // Kosong atau gagal dimuat = tampil ikon kategori.
  var IMAGES = {1:'img/p1.jpg',2:'img/p2.jpg',3:'img/p3.jpg',4:'img/p4.jpg',5:'img/p5.jpg',6:'img/p6.jpg',7:'img/p7.jpg',8:'img/p8.jpg',9:'img/p9.jpg',10:'img/p10.jpg',11:'img/p11.jpg',12:'img/p12.jpg',13:'img/p13.jpg',14:'img/p14.jpg',15:'img/p15.jpg',16:'img/p16.jpg',17:'img/p17.jpg',18:'img/p18.jpg'};
  var SERVICES = [
    {id:'s1',n:'Servis HP',i:'hp',p:75000,e:'1–3 hari',d:'Ganti layar, baterai, port charger, dan perbaikan masalah umum lainnya.'},
    {id:'s2',n:'Servis Laptop & Instal Ulang',i:'komputer',p:100000,e:'1–2 hari',d:'Instal ulang sistem, bersih-bersih, ganti pasta termal, dan upgrade RAM atau SSD.'},
    {id:'s3',n:'Servis Printer',i:'printer',p:90000,e:'1–3 hari',d:'Perbaikan printer macet, hasil cetak bergaris, dan penggantian komponen.'},
    {id:'s4',n:'Pasang CCTV & Smart Home',i:'keamanan',p:150000,e:'Sesuai jadwal survei',d:'Survei lokasi, pemasangan kamera, dan pengaturan aplikasi pemantauan.'},
    {id:'s5',n:'Setup Wi-Fi & Jaringan',i:'wifi',p:120000,e:'Hari yang sama',d:'Pemasangan router atau access point dan pengaturan jaringan rumah atau kantor kecil.'},
    {id:'s6',n:'Backup & Pemulihan Data',i:'data',p:150000,e:'1–3 hari',d:'Salin data penting dan upaya pemulihan dari perangkat yang bermasalah.'}
  ];
  var SHIP = [
    {id:'ambil',n:'Ambil di toko',c:0},{id:'reguler',n:'Kurir reguler (2–4 hari)',c:15000},{id:'instan',n:'Kurir instan (hari ini)',c:30000}
  ];
  var PAY = [
    {id:'tf',n:'Transfer bank'},{id:'qris',n:'QRIS'},{id:'cod',n:'Bayar di tempat (COD)'},{id:'toko',n:'Bayar di toko'}
  ];
  var VOUCHERS = { GREENBARU:{pct:10,max:50000} };
  var FREE_SHIP_MIN = 300000;

  var $ = function(s){return document.querySelector(s);};
  var layer = $('#layer');
  var state = {cat:'all',q:'',sort:'rec',cart:{},wish:{},voucher:null,view:'cart',lastOrder:null};

  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  var fmt = new Intl.NumberFormat('id-ID');
  function rp(n){return 'Rp'+fmt.format(n);}
  function byId(id){for(var i=0;i<PRODUCTS.length;i++){if(PRODUCTS[i].id===id)return PRODUCTS[i];}return null;}
  function catName(id){for(var i=0;i<CATS.length;i++){if(CATS[i].id===id)return CATS[i].n;}return '';}
  function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
  function load(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
  function toast(m){var t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){t.hidden=true;},2200);}

  state.cart = load('gc-cart',{});
  state.wish = load('gc-wish',{});
  Object.keys(state.cart).forEach(function(k){if(!byId(+k))delete state.cart[k];});

  /* ---------- katalog ---------- */
  function renderCats(){
    $('#heroCats').innerHTML = CATS.map(function(c){
      return '<button class="cat" data-cat="'+c.id+'">'+ic(c.id)+'<span>'+esc(c.n)+'</span></button>';
    }).join('');
    var all = [{id:'all',n:'Semua'}].concat(CATS);
    $('#chips').innerHTML = all.map(function(c){
      return '<button class="chip" data-chip="'+c.id+'" aria-pressed="'+(state.cat===c.id)+'">'+esc(c.n)+'</button>';
    }).join('');
  }
  function filtered(){
    var q = state.q.trim().toLowerCase();
    var l = PRODUCTS.filter(function(p){
      return (state.cat==='all'||p.c===state.cat) && (!q || (p.n+' '+catName(p.c)).toLowerCase().indexOf(q)>-1);
    });
    if(state.sort==='low') l.sort(function(a,b){return a.p-b.p;});
    if(state.sort==='high') l.sort(function(a,b){return b.p-a.p;});
    if(state.sort==='name') l.sort(function(a,b){return a.n.localeCompare(b.n,'id');});
    return l;
  }
  function renderGrid(){
    var l = filtered();
    $('#count').textContent = l.length+' produk ditemukan';
    if(!l.length){$('#grid').innerHTML='<div class="empty" style="grid-column:1/-1">Tidak ada produk yang cocok. Coba kata kunci lain atau pilih kategori Semua.</div>';return;}
    $('#grid').innerHTML = l.map(function(p){
      var disc = p.o ? Math.round((1-p.p/p.o)*100) : 0;
      var low = p.s<=10;
      return '<article class="card">'+
        '<button class="thumb" data-open="'+p.id+'" aria-label="Lihat detail '+esc(p.n)+'">'+pic(p)+(disc?'<span class="tag">-'+disc+'%</span>':'')+'</button>'+
        '<button class="wish" data-wish="'+p.id+'" aria-pressed="'+(!!state.wish[p.id])+'" aria-label="Simpan ke favorit">'+ic('heart')+'</button>'+
        '<div class="cb"><span class="k">'+esc(catName(p.c))+'</span>'+
        '<h3><button data-open="'+p.id+'">'+esc(p.n)+'</button></h3>'+
        '<div class="price num">'+rp(p.p)+(p.o?'<span class="old">'+rp(p.o)+'</span>':'')+'</div>'+
        '<div class="stock'+(low?' low':'')+'">'+(low?'Sisa '+p.s+' unit':'Stok tersedia')+'</div>'+
        '<button class="btn primary" data-add="'+p.id+'">Tambah ke keranjang</button></div></article>';
    }).join('');
  }
  function renderServices(){
    $('#svc').innerHTML = SERVICES.map(function(s){
      return '<div class="sc"><div class="ic">'+ic(s.i)+'</div><div style="min-width:0"><h3>'+esc(s.n)+'</h3><p>'+esc(s.d)+'</p>'+
        '<div class="meta"><span>Mulai <b class="num">'+rp(s.p)+'</b></span><span>Estimasi <b>'+esc(s.e)+'</b></span></div>'+
        '<button class="btn" data-svc="'+s.id+'">Pesan layanan</button></div></div>';
    }).join('');
  }

  /* ---------- keranjang ---------- */
  function cartCount(){var n=0;for(var k in state.cart)n+=state.cart[k];return n;}
  function syncCount(){$('#cartCount').textContent=cartCount();}
  function addToCart(id,q){
    var p=byId(id); if(!p)return;
    var cur=state.cart[id]||0, next=Math.min(p.s,cur+(q||1));
    if(next===cur){toast('Stok '+p.n+' hanya '+p.s+' unit.');return;}
    state.cart[id]=next; store('gc-cart',state.cart); syncCount(); toast('Masuk keranjang: '+p.n);
    if(!$('#drawer'))return; renderDrawer();
  }
  function totals(){
    var sub=0; for(var k in state.cart){sub+=byId(+k).p*state.cart[k];}
    var disc=0; if(state.voucher){var v=VOUCHERS[state.voucher];disc=Math.min(v.max,Math.round(sub*v.pct/100));}
    return {sub:sub,disc:disc};
  }
  function shipCost(id,sub){var s=SHIP.filter(function(x){return x.id===id;})[0]||SHIP[0];if(s.id==='reguler'&&sub>=FREE_SHIP_MIN)return 0;return s.c;}

  function openDrawer(view){
    state.view = view||'cart';
    layer.innerHTML='<div class="ov" id="ov"></div><aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Keranjang belanja"></aside>';
    $('#ov').addEventListener('click',closeLayer);
    renderDrawer();
    var f=$('#drawer .x'); if(f)f.focus();
  }
  function closeLayer(){layer.innerHTML='';}
  function head(t){return '<div class="dh"><h2>'+t+'</h2><button class="x" data-close aria-label="Tutup">&times;</button></div>';}

  function renderDrawer(){
    var d=$('#drawer'); if(!d)return;
    if(state.view==='done'){d.innerHTML=doneView();return;}
    var ids=Object.keys(state.cart);
    if(!ids.length && state.view!=='done'){
      d.innerHTML=head('Keranjang')+'<div class="db"><div class="empty">Keranjang masih kosong.<br>Pilih produk dulu, lalu kembali ke sini.</div></div><div class="df"><button class="btn primary block" data-close>Mulai belanja</button></div>';
      return;
    }
    if(state.view==='checkout'){d.innerHTML=checkoutView();updateCheckoutTotals();return;}
    var t=totals();
    var items=ids.map(function(k){var p=byId(+k),q=state.cart[k];
      return '<div class="li"><div class="t">'+pic(p)+'</div><div style="min-width:0"><b>'+esc(p.n)+'</b><small class="num">'+rp(p.p)+'</small><br>'+
        '<div class="qty"><button data-dec="'+p.id+'" aria-label="Kurangi">&minus;</button><span class="num">'+q+'</span><button data-inc="'+p.id+'" aria-label="Tambah">+</button></div></div>'+
        '<div style="text-align:right"><b class="num">'+rp(p.p*q)+'</b><br><button class="rm" data-rm="'+p.id+'">Hapus</button></div></div>';
    }).join('');
    var ship = t.sub>=FREE_SHIP_MIN ? 'Ongkir kurir reguler gratis untuk pesanan ini.' : 'Belanja '+rp(FREE_SHIP_MIN-t.sub)+' lagi untuk gratis ongkir kurir reguler.';
    d.innerHTML=head('Keranjang')+'<div class="db">'+items+
      '<div class="vc"><input class="sel" id="vcode" placeholder="Kode voucher" aria-label="Kode voucher" value="'+esc(state.voucher||'')+'"><button class="btn" id="vapply">Pakai</button></div>'+
      '<div class="err" id="verr"></div><div class="stock" style="margin-top:6px">'+ship+'</div></div>'+
      '<div class="df"><div class="row"><span>Subtotal</span><span class="num">'+rp(t.sub)+'</span></div>'+
      (t.disc?'<div class="row"><span>Diskon '+esc(state.voucher)+'</span><span class="num">-'+rp(t.disc)+'</span></div>':'')+
      '<div class="row total"><span>Total barang</span><span class="num">'+rp(t.sub-t.disc)+'</span></div>'+
      '<button class="btn primary block" data-go="checkout">Lanjut ke checkout</button></div>';
  }

  function checkoutView(){
    var saved = load('gc-cust',{});
    return head('Checkout')+'<form class="db" id="co" novalidate>'+
      '<div class="fld"><label for="cn">Nama lengkap</label><input id="cn" autocomplete="name" value="'+esc(saved.n||'')+'"></div>'+
      '<div class="fld"><label for="cp">Nomor WhatsApp</label><input id="cp" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx" value="'+esc(saved.p||'')+'"></div>'+
      '<fieldset class="fld"><legend>Pengiriman</legend>'+SHIP.map(function(s,i){
        return '<label class="opt"><input type="radio" name="ship" value="'+s.id+'"'+(i===1?' checked':'')+'><span>'+esc(s.n)+'</span><b class="num" data-shipc="'+s.id+'"></b></label>';}).join('')+'</fieldset>'+
      '<div class="fld" id="addrBox"><label for="ca">Alamat lengkap</label><textarea id="ca" rows="3" autocomplete="street-address" placeholder="Jalan, nomor, kelurahan, kota, kode pos">'+esc(saved.a||'')+'</textarea></div>'+
      '<fieldset class="fld"><legend>Pembayaran</legend>'+PAY.map(function(s,i){
        return '<label class="opt"><input type="radio" name="pay" value="'+s.id+'"'+(i===0?' checked':'')+'><span>'+esc(s.n)+'</span></label>';}).join('')+'</fieldset>'+
      '<div class="fld"><label for="cx">Catatan (tipe HP, ukuran, dll.)</label><input id="cx" placeholder="Opsional"></div>'+
      '<div class="err" id="cerr"></div></form>'+
      '<div class="df"><div class="row"><span>Subtotal</span><span class="num" id="tsub"></span></div><div class="row" id="tdiscRow"><span>Diskon</span><span class="num" id="tdisc"></span></div>'+
      '<div class="row"><span>Ongkir</span><span class="num" id="tship"></span></div><div class="row total"><span>Total bayar</span><span class="num" id="ttot"></span></div>'+
      '<button class="btn primary block" id="place">Buat pesanan</button><button class="btn block" data-go="cart">Kembali ke keranjang</button></div>';
  }
  function curShip(){var r=document.querySelector('input[name="ship"]:checked');return r?r.value:'reguler';}
  function updateCheckoutTotals(){
    var t=totals(), sid=curShip(), sc=shipCost(sid,t.sub);
    SHIP.forEach(function(s){var el=document.querySelector('[data-shipc="'+s.id+'"]');if(el){var c=shipCost(s.id,t.sub);el.textContent=c?rp(c):'Gratis';}});
    $('#tsub').textContent=rp(t.sub);
    $('#tdiscRow').hidden=!t.disc; $('#tdisc').textContent='-'+rp(t.disc);
    $('#tship').textContent=sc?rp(sc):'Gratis';
    $('#ttot').textContent=rp(t.sub-t.disc+sc);
    $('#addrBox').hidden = sid==='ambil';
  }
  function placeOrder(){
    var n=$('#cn').value.trim(), p=$('#cp').value.replace(/[\s-]/g,''), a=$('#ca').value.trim(), sid=curShip();
    var err=$('#cerr');
    if(n.length<2){err.textContent='Isi nama lengkap Anda.';$('#cn').focus();return;}
    if(!/^(\+?62|0)8\d{7,12}$/.test(p)){err.textContent='Nomor WhatsApp belum benar. Contoh: 081234567890.';$('#cp').focus();return;}
    if(sid!=='ambil' && a.length<10){err.textContent='Isi alamat lengkap untuk pengiriman.';$('#ca').focus();return;}
    var t=totals(), sc=shipCost(sid,t.sub), total=t.sub-t.disc+sc;
    var pay=PAY.filter(function(x){return x.id===document.querySelector('input[name="pay"]:checked').value;})[0];
    var ship=SHIP.filter(function(x){return x.id===sid;})[0];
    var no='GC-'+new Date().toISOString().slice(2,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
    var lines=Object.keys(state.cart).map(function(k){var pr=byId(+k),q=state.cart[k];return '- '+pr.n+' x'+q+' = '+rp(pr.p*q);});
    var txt='Pesanan GREEN CEEL '+no+'\nNama: '+n+'\nWhatsApp: '+p+'\n\n'+lines.join('\n')+'\n\nSubtotal: '+rp(t.sub)+(t.disc?'\nDiskon '+state.voucher+': -'+rp(t.disc):'')+
      '\nPengiriman: '+ship.n+(sc?' ('+rp(sc)+')':' (gratis)')+(sid!=='ambil'?'\nAlamat: '+a:'')+'\nPembayaran: '+pay.n+'\nTotal: '+rp(total)+($('#cx').value.trim()?'\nCatatan: '+$('#cx').value.trim():'');
    store('gc-cust',{n:n,p:p,a:a});
    state.lastOrder={no:no,txt:txt,total:total};
    state.cart={};state.voucher=null;store('gc-cart',state.cart);syncCount();
    state.view='done';renderDrawer();
  }
  function doneView(){
    var o=state.lastOrder; if(!o)return head('Pesanan')+'<div class="db"></div>';
    var wa=CONFIG.wa?'<a class="btn primary block" target="_blank" rel="noopener" href="https://wa.me/'+CONFIG.wa+'?text='+encodeURIComponent(o.txt)+'">Kirim pesanan via WhatsApp</a>':'';
    return head('Pesanan dibuat')+'<div class="db"><div class="ok"><div class="tick">'+ic('check')+'</div><b>Terima kasih!</b><br><span class="code">'+esc(o.no)+'</span></div>'+
      '<p style="color:var(--muted);margin-top:0">Kirim ringkasan ini ke WhatsApp toko agar pesanan dikonfirmasi. Tagihan sebesar <b class="num" style="color:var(--ink)">'+rp(o.total)+'</b> dibayar setelah stok dan ongkir dikonfirmasi.</p>'+
      '<pre class="sum" id="sum">'+esc(o.txt)+'</pre></div>'+
      '<div class="df">'+wa+'<button class="btn'+(wa?'':' primary')+' block" id="copySum">Salin ringkasan pesanan</button><button class="btn block" data-close>Belanja lagi</button></div>';
  }

  /* ---------- detail produk & booking ---------- */
  function openModal(html){
    layer.innerHTML='<div class="ov" id="ov"></div><div class="modal" role="dialog" aria-modal="true">'+html+'</div>';
    $('#ov').addEventListener('click',closeLayer);
    var f=layer.querySelector('input,select,textarea,button.x,.btn'); if(f)f.focus();
  }
  function openProduct(id){
    var p=byId(id); if(!p)return;
    var disc=p.o?Math.round((1-p.p/p.o)*100):0;
    openModal('<div class="mh"><h2 style="font-size:20px">Detail produk</h2><button class="x" data-close aria-label="Tutup">&times;</button></div>'+
      '<div class="mb"><div class="big">'+pic(p)+'</div><span class="eyebrow">'+esc(catName(p.c))+'</span><h3 style="font-size:22px;margin:4px 0 8px">'+esc(p.n)+'</h3>'+
      '<div class="price num" style="font-size:24px">'+rp(p.p)+(p.o?'<span class="old">'+rp(p.o)+'</span> <span class="tag" style="position:static;display:inline-block;margin-left:6px">-'+disc+'%</span>':'')+'</div>'+
      '<p style="color:var(--muted)">'+esc(p.d)+'</p><p class="stock'+(p.s<=10?' low':'')+'">Stok: '+p.s+' unit</p>'+
      '<div class="cta"><button class="btn primary" data-add="'+p.id+'" data-and-close>Tambah ke keranjang</button><button class="btn" data-wish="'+p.id+'">'+(state.wish[p.id]?'Hapus dari favorit':'Simpan ke favorit')+'</button></div></div>');
  }
  function openService(id){
    var s=SERVICES.filter(function(x){return x.id===id;})[0]; if(!s)return;
    var saved=load('gc-cust',{});
    var today=new Date(); today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
    openModal('<div class="mh"><h2 style="font-size:20px">Pesan layanan</h2><button class="x" data-close aria-label="Tutup">&times;</button></div>'+
      '<form class="mb" id="bk" novalidate><p style="margin-top:0"><b>'+esc(s.n)+'</b><br><span style="color:var(--muted)">Mulai '+rp(s.p)+', estimasi '+esc(s.e)+'. Biaya final dikonfirmasi setelah pengecekan.</span></p>'+
      '<div class="fld"><label for="bn">Nama lengkap</label><input id="bn" autocomplete="name" value="'+esc(saved.n||'')+'"></div>'+
      '<div class="fld"><label for="bp">Nomor WhatsApp</label><input id="bp" type="tel" inputmode="tel" placeholder="08xxxxxxxxxx" value="'+esc(saved.p||'')+'"></div>'+
      '<div class="fld"><label for="bd">Perangkat dan keluhan</label><textarea id="bd" rows="3" placeholder="Contoh: Samsung A12, layar retak dan sentuhan tidak responsif"></textarea></div>'+
      '<div class="fld"><label for="bt">Tanggal kunjungan</label><input id="bt" type="date" min="'+today.toISOString().slice(0,10)+'"></div>'+
      '<div class="fld"><label for="bm">Cara layanan</label><select id="bm"><option>Antar perangkat ke toko</option><option>Teknisi datang ke lokasi</option></select></div>'+
      '<div class="err" id="berr"></div><button class="btn primary block" type="submit">Kirim permintaan</button></form>');
    $('#bk').addEventListener('submit',function(e){
      e.preventDefault();
      var n=$('#bn').value.trim(),p=$('#bp').value.replace(/[\s-]/g,''),d=$('#bd').value.trim(),err=$('#berr');
      if(n.length<2){err.textContent='Isi nama lengkap Anda.';return;}
      if(!/^(\+?62|0)8\d{7,12}$/.test(p)){err.textContent='Nomor WhatsApp belum benar. Contoh: 081234567890.';return;}
      if(d.length<5){err.textContent='Ceritakan perangkat dan keluhannya secara singkat.';return;}
      var no='SV-'+Math.random().toString(36).slice(2,7).toUpperCase();
      var txt='Permintaan layanan GREEN CEEL '+no+'\nLayanan: '+s.n+'\nNama: '+n+'\nWhatsApp: '+p+'\nKeluhan: '+d+'\nCara: '+$('#bm').value+($('#bt').value?'\nTanggal: '+$('#bt').value:'');
      var cust=load('gc-cust',{});cust.n=n;cust.p=p;store('gc-cust',cust);
      state.lastOrder={no:no,txt:txt,total:0};
      var wa=CONFIG.wa?'<a class="btn primary block" target="_blank" rel="noopener" href="https://wa.me/'+CONFIG.wa+'?text='+encodeURIComponent(txt)+'" style="margin-bottom:8px">Kirim via WhatsApp</a>':'';
      $('.modal').innerHTML='<div class="mh"><h2 style="font-size:20px">Permintaan terkirim</h2><button class="x" data-close aria-label="Tutup">&times;</button></div>'+
        '<div class="mb"><div class="ok"><div class="tick">'+ic('check')+'</div><b>Kode layanan Anda</b><br><span class="code">'+esc(no)+'</span></div>'+
        '<p style="color:var(--muted);margin-top:0">Kirim ringkasan ini ke WhatsApp toko agar jadwal dan biaya dikonfirmasi.</p><pre class="sum">'+esc(txt)+'</pre>'+wa+
        '<button class="btn block'+(wa?'':' primary')+'" id="copySum">Salin ringkasan</button></div>';
    });
  }

  /* ---------- events ---------- */
  document.addEventListener('click',function(e){
    var t=e.target.closest('button,a,[data-cat]'); if(!t)return;
    if(t.hasAttribute('data-close')){closeLayer();return;}
    if(t.dataset.cat){state.cat=t.dataset.cat;renderCats();renderGrid();$('#produk').scrollIntoView({behavior:'smooth'});return;}
    if(t.dataset.chip){state.cat=t.dataset.chip;renderCats();renderGrid();return;}
    if(t.dataset.open){openProduct(+t.dataset.open);return;}
    if(t.dataset.add){addToCart(+t.dataset.add);if(t.hasAttribute('data-and-close'))closeLayer();return;}
    if(t.dataset.wish){var id=+t.dataset.wish;if(state.wish[id])delete state.wish[id];else state.wish[id]=1;store('gc-wish',state.wish);renderGrid();if(t.classList.contains('btn'))openProduct(id);return;}
    if(t.dataset.svc){openService(t.dataset.svc);return;}
    if(t.dataset.inc){addToCart(+t.dataset.inc);return;}
    if(t.dataset.dec){var i=+t.dataset.dec;state.cart[i]=(state.cart[i]||1)-1;if(state.cart[i]<=0)delete state.cart[i];store('gc-cart',state.cart);syncCount();renderDrawer();return;}
    if(t.dataset.rm){delete state.cart[+t.dataset.rm];store('gc-cart',state.cart);syncCount();renderDrawer();return;}
    if(t.dataset.go){state.view=t.dataset.go;renderDrawer();return;}
    if(t.id==='vapply'){var c=$('#vcode').value.trim().toUpperCase();if(!c){state.voucher=null;renderDrawer();return;}
      if(VOUCHERS[c]){state.voucher=c;toast('Voucher '+c+' dipakai.');renderDrawer();}else{$('#verr').textContent='Kode voucher tidak dikenal.';}return;}
    if(t.id==='place'){placeOrder();return;}
    if(t.id==='copySum'){var txt=state.lastOrder&&state.lastOrder.txt||'';
      var fb=function(){var r=document.createRange();r.selectNodeContents(layer.querySelector('pre.sum'));var s=getSelection();s.removeAllRanges();s.addRange(r);toast('Teks terpilih, tekan salin.');};
      try{navigator.clipboard.writeText(txt).then(function(){toast('Ringkasan disalin.');},fb);}catch(x){fb();}return;}
  });
  document.addEventListener('change',function(e){if(e.target.name==='ship'&&$('#tsub'))updateCheckoutTotals();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLayer();});
  $('#cartBtn').addEventListener('click',function(){openDrawer('cart');});
  $('#q').addEventListener('input',function(e){state.q=e.target.value;renderGrid();});
  $('#sort').addEventListener('change',function(e){state.sort=e.target.value;renderGrid();});
  $('#themeBtn').addEventListener('click',function(){
    var r=document.documentElement,dark=r.getAttribute('data-theme')==='dark'||(!r.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme:dark)').matches);
    r.setAttribute('data-theme',dark?'light':'dark');
  });

  renderCats();renderGrid();renderServices();syncCount();
  window.GC={PRODUCTS:PRODUCTS,rp:rp,ic:ic,pic:pic,esc:esc,catName:catName};
  document.addEventListener('error',function(e){var im=e.target;if(im&&im.classList&&im.classList.contains('pimg')){im.insertAdjacentHTML('afterend',ic(im.getAttribute('data-c')));im.remove();}},true);
  if(CONFIG.logo){var lg=document.querySelector('.logo svg');if(lg){var li=document.createElement('img');li.src=CONFIG.logo;li.alt='';li.className='logo-img';lg.replaceWith(li);}}
})();
