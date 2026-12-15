/* =============== 0.8.1: bulut kaydı — claude.ai hesabına kişiye özel kayıt (db) =============== */
/* claude.ai görüntüleyicisi sayfayı yalıtılmış bir çerçevede açar; tarayıcı deposu orada kalıcı olmayabilir.
   Bu yüzden kayıt her ay `data/users/<kişi>/tacgolge` belgesine de yazılır (yalnız o kişi okur).
   Açılışta buluttaki kayıt yereldekinden yeniyse giriş ekranına "Devam et" olarak gelir.
   claude.ai dışında (dosyayı doğrudan açınca) claude yoktur; oyun yalnız tarayıcı deposuyla çalışır. */
const BULUT={durum:'bekliyor',ref:null,yaziyor:false,bekleyen:null,sonYazim:0,hata:null};
const bulutVar=()=>BULUT.durum==='hazir';
function bulutDurumMetni(){
  if(BULUT.durum==='hazir')return BULUT.sonYazim?`Hesabına kaydedildi (${new Date(BULUT.sonYazim).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}).`:'Hesabına kaydediliyor: kapatıp açınca ya da başka cihazdan girince kaldığın yerden devam edersin.';
  if(BULUT.durum==='bekliyor')return'Hesap kaydına bağlanılıyor…';
  if(BULUT.durum==='hata')return'Hesap kaydı şu an yazılamıyor; kayıt yalnız bu tarayıcıda. Güvende olmak için kaydı indir.';
  return'Kayıt yalnız bu tarayıcıda duruyor. Başka cihazda devam etmek için indir, orada yükle.'}
function bulutDurumCiz(){for(const e of document.querySelectorAll('.bulutDurum'))e.textContent=bulutDurumMetni()}

function bulutaYaz(s){if(!s)return;
  if(!bulutVar()||BULUT.yaziyor){BULUT.bekleyen=s;return}
  let g;try{g=JSON.parse(s)}catch(e){return}
  BULUT.yaziyor=true;BULUT.bekleyen=null;
  BULUT.ref.set({k:s,t:g.kayitT||Date.now(),ay:g.ay||0,surum:SURUM,ad:String((g.ben&&g.ben.ad)||''),hane:String((g.ben&&g.ben.hane)||''),bitti:g.son?1:0,sonOyun:(typeof SON_OYUN!=='undefined'&&SON_OYUN)||null})
    .then(()=>{BULUT.sonYazim=Date.now();BULUT.hata=null;if(!BULUT.ilkTost&&!g.son){BULUT.ilkTost=1;toast('Oyun hesabına kaydedildi: kapatıp açınca kaldığın yerden devam edersin.')}if(BULUT.durum==='hata')BULUT.durum='hazir'})
    .catch(e=>{BULUT.hata=String(e&&e.message||e);BULUT.durum='hata';BULUT.bekleyen=BULUT.bekleyen||s})
    .finally(()=>{BULUT.yaziyor=false;bulutDurumCiz();if(BULUT.bekleyen&&BULUT.durum==='hazir'){const b=BULUT.bekleyen;bulutaYaz(b)}})}
function bulutSil(){if(!bulutVar())return;
  // 0.9.1: biten oyunun kaydı silinir ama özeti kalır ("neden kaybettim" sorusu için)
  const so=typeof SON_OYUN!=='undefined'?SON_OYUN:null;
  (so?BULUT.ref.set({bitti:1,t:Date.now(),surum:SURUM,ad:String(so.ad||''),hane:String(so.hane||''),ay:so.ay||0,sonOyun:so}):BULUT.ref.delete()).catch(()=>{})}

/* buluttaki kayıt yereldekinden yeniyse onu al (yalnız giriş ekranındayken; oyun sürerken dokunma) */
function bulutKaydiAl(d){if(!d||typeof d.k!=='string'||d.bitti)return false;
  const yerel=yerelOku()||KAYIT_BELLEK;let yT=0;try{yT=yerel?JSON.parse(yerel).kayitT||0:0}catch(e){}
  if(yerel&&yT>=(d.t||0))return false;
  const oyunda=G&&G.ben&&!$('giris').classList.contains('on');if(oyunda)return false;
  KAYIT_BELLEK=d.k;yerelYaz(d.k);if(!yukle()){KAYIT_BELLEK=yerel;yerelYaz(yerel);return false}
  return true}

async function bulutBaslat(){
  const C=globalThis.claude;if(!C||typeof C.use!=='function'){BULUT.durum='yok';bulutDurumCiz();return}
  const zaman=new Promise(r=>setTimeout(()=>r('zaman'),15000));
  try{
    const db=await Promise.race([C.use('db'),zaman]);const us=db&&db!=='zaman'?await Promise.race([C.use('user'),zaman]):null;
    if(!db||db==='zaman'||!us||us==='zaman'){BULUT.durum='yok';bulutDurumCiz();return}
    const id=await Promise.race([us.id(),zaman]);if(!id||id==='zaman'){BULUT.durum='yok';bulutDurumCiz();return}
    BULUT.ref=db.doc(`data/users/${id}/tacgolge`);
    const snap=await Promise.race([BULUT.ref.get(),zaman]);
    if(snap==='zaman'){BULUT.durum='hata';bulutDurumCiz();return}
    BULUT.durum='hazir';
    if(snap&&snap.exists){const so=snap.data().sonOyun;if(so&&so.log&&typeof SON_OYUN!=='undefined'&&(!SON_OYUN||(so.tarihT||0)>=(SON_OYUN.tarihT||0))){SON_OYUN=so;const e=document.querySelector('#giris .gSurum');if(e&&!document.querySelector('#giris .sonOyun'))e.insertAdjacentHTML('beforebegin',sonOyunHTML())}}
    if(snap&&snap.exists&&bulutKaydiAl(snap.data())){girisGoster();toast('Hesabındaki kayıt bulundu: devam edebilirsin.')}
    // bağlanmadan önce bekleyen bir kayıt varsa şimdi yaz; yoksa yereldeki kayıt buluttakinden yeniyse yaz
    const yerel=BULUT.bekleyen||yerelOku()||KAYIT_BELLEK;const bT=snap&&snap.exists?(snap.data().t||0):0;
    let yT=0;try{yT=yerel?JSON.parse(yerel).kayitT||0:0}catch(e){}
    if(yerel&&yT>bT)bulutaYaz(yerel);
  }catch(e){BULUT.hata=String(e&&e.message||e);BULUT.durum='hata'}
  bulutDurumCiz()}

/* kayıt fonksiyonlarına bağlan */
{const _f=kaydet;kaydet=function(...a){const r=_f(...a);bulutaYaz(KAYIT_BELLEK);bulutDurumCiz();return r}}
{const _f=kayitSil;kayitSil=function(...a){const r=_f(...a);bulutSil();return r}}
{const _f=kayitAc;kayitAc=function(...a){const r=_f(...a);kaydet();return r}}
/* sayfa kapanırken o ana kadarki hamleler de yerel depoya yazılsın (bulut yazımı yetişmeyebilir) */
addEventListener('pagehide',()=>{if(G&&G.ben&&!G.son&&!$('giris').classList.contains('on'))try{kaydet()}catch(e){}});

/* kayıt kartı ve başlık ekranında durum satırı */
{const _f=gunlukHTML;gunlukHTML=function(){return _f().replace('<p class="alt">Oyun her ay bu tarayıcıya kaydedilir. Başka cihazda devam etmek için indir, orada yükle.</p>',`<p class="alt">Oyun her ay kendiliğinden kaydedilir.</p><p class="alt bulutDurum">${esc(bulutDurumMetni())}</p>`)}}
{const _f=baslikHTML;baslikHTML=function(k){return _f(k).replace('<small class="gSurum">',`<small class="alt bulutDurum">${esc(bulutDurumMetni())}</small><small class="gSurum">`)}}

setTimeout(bulutBaslat,0);
