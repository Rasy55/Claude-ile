/* =============== 0.7 kart elinden entrika ===============
   Eylemler artık bir desteden gelir. Her ay (mevsimde her dönem) elin yenilenir; eylem puanı kaç kart oynayacağını,
   elin ise neyi oynayabileceğini belirler. Bazı kartlar birbirini besler (Ziyafet → Görüş, Söylenti/Fısıltı → ikna,
   Sır ara → Şantaj). Deste oyun boyunca büyür: koltuk kartları terfiyle değişir, altı ayda bir ödül kartı seçilir.
   Durum: G.deste={cek,el,atik,odul,sonOdul}, G.etki (bu ayın kart etkileri), G.ben.koken, G.ben.ozellik. */

const ozellik=k=>!!(G&&G.ben&&(G.ben.ozellik||[]).includes(k));
const etki=()=>G.etki||(G.etki={});

/* yalnız kartla oynanan eylemler */
Object.assign(EYLEM,{
  ziyafet:{ad:'Ziyafet',i:'chalice-drops',kart:1,d:'40 altın. Bu ay oynadığın Görüş ve Hediye kartları fazladan ilişki +6 verir.',uygun:()=>G.ben.altin>=40,
    yap:()=>{ekle('altin',-40);etki().ziyafet=1;return'Konağında ziyafet: şarap, ozan, uzun sofralar. Bu ayki görüşmelerin daha sıcak geçecek.'}},
  fisilti:{ad:'Fısıltı',i:'lips',kart:1,ep:0,d:'Eylem puanı harcamaz. Bu ay ikna şansın +%12 ve destenden bir kart çekersin.',
    yap:()=>{const gece=!!G.gece;if(gece)etki().yarin=1;else etki().fisilti=1;const c=kartCek(1);return`Koridorlarda doğru kulaklara doğru sözler. ${gece?'Gelecek ay':'Bu ay'} ikna şansın +%12${c?'; bir kart çektin':''}.`}},
  soylenti:{ad:'Söylenti',i:'drama-masks',kart:1,hedef:'kisi',d:'Bir üye hakkında söylenti yay: bu ay onu ikna etme şansın +%25. Şüphe +3.',
    yap:p=>{etki().soylenti=p.id;ekle('suphe',3);return`${p.ad} hakkında fısıltılar dolaşıyor. Bu ay kendini savunmakla meşgul; ikna etmesi kolay.`}},
  santaj:{ad:'Şantaj',i:'secret-book',kart:1,hedef:'kisi',d:'Sırrını bildiğin birinden para sızdır: +110 altın. Sır elinde kalır, ama kin ve şüphe doğar.',
    uygun:p=>p?G.ben.sirlar.some(s=>s.kim===p.id):G.ben.sirlar.length>0,
    yap:p=>{ekle('altin',110);p.kin+=15;iliski(p.id,-10);ekle('suphe',4);return`${p.ad} keseyi sessizce uzattı: +110 altın. Bunu unutmayacak.`}},
  gizliMektup:{ad:'Gizli mektup',i:'envelope',kart:1,d:'İzlerini başka kapılara çeken mektuplar. Şüphe −8.',
    yap:()=>{ekle('suphe',-8);return'Mühürsüz mektuplar yanlış kapılara gitti. Şüphe −8.'}},
  katip:{ad:'Kâtip',i:'card-draw',kart:1,d:'Hazırlık: destenden iki kart çek.',
    yap:()=>{const c=kartCek(2);return c?`Kâtibin dosyaları hazırladı: ${c} kart çektin.`:'Destende çekecek kart kalmadı.'}},
  // kökene özgü
  soyKutugu:{ad:'Soy kütüğü',i:'family-tree',kart:1,koken:'soylu',d:'Eski adını hatırlat. Şöhret +4, kralın gözü +3.',
    yap:()=>{ekle('sohret',4);ekle('goz',3);return'Atalarının adı salonda yankılandı. Şöhret +4, kralın gözü +3.'}},
  borcSenedi:{ad:'Alacak senedi',i:'abacus',kart:1,ep:0,koken:'tuccar',d:'Eylem puanı harcamaz. Eski bir alacağını tahsil et: +60 altın.',
    yap:()=>{ekle('altin',60);return'Eski bir borçlu kapını çaldı: +60 altın.'}},
  eskiYoldas:{ad:'Eski yoldaşlar',i:'visored-helm',kart:1,koken:'asker',d:'Silah arkadaşların seni unutmadı. Ordunun sadakati +8, hane askerin +5.',
    yap:()=>{G.ben.orduSad=Math.min(100,G.ben.orduSad+8);ekle('asker',5);return'Eski yoldaşların kadehlerini sana kaldırdı. Ordunun sadakati +8.'}},
  itiraf:{ad:'İtiraf',i:'prayer',kart:1,koken:'din',hedef:'kisi',d:'Bir üyenin günah çıkarmasını dinle. İlişki +6; %40 olasılıkla bir sırrını öğrenirsin.',
    yap:p=>{iliski(p.id,6);if(p.sirAday.length&&R()<.4){const tur=p.sirAday.splice(RI(0,p.sirAday.length-1),1)[0];G.ben.sirlar.push({kim:p.id,tur});return`${p.ad} içini döktü. Bir sır: ${p.ad} ${sirD(p.id,tur)}.`}
      return`${p.ad} günahlarını anlattı, ama işe yarar bir şey yok. İlişki +6.`}}
});
for(const k of['fisilti','soylenti','santaj','gizliMektup'])GOLGE.add(k);
{const _f=eylemler;eylemler=function(){return _f().filter(e=>!e.kart)}}

/* ziyafet ve cömertlik: görüş ve hediyeye ek */
for(const k of['gorus','hediye']){const y=EYLEM[k].yap;EYLEM[k].yap=p=>{let s=y(p);
  if(etki().ziyafet){iliski(p.id,6);s+=' Ziyafetin etkisi: +6.'}
  if(k==='hediye'&&ozellik('comert')){iliski(p.id,5);s+=' Cömertliğin konuşuldu: +5.'}
  return s}}
/* ikna şansına kart ve özellik katkısı (konsey.js ikna içinden çağrılır) */
function kartIkna(id){const e=G.etki||{};return(e.fisilti?.12:0)+(e.soylenti===id?.25:0)+(ozellik('hatip')?.08:0)}
/* soğukkanlı: şüphe artışları %30 az */
{const _f=ekle;ekle=function(k,v){if(k==='suphe'&&v>0&&ozellik('sogukkanli'))v=Math.max(1,Math.round(v*.7));return _f(k,v)}}

/* ---- deste ---- */
const KART_TEMEL=['gorus','gorus','hediye','sirAra','sirAra','kral','kral','halk','hane','varisDestek','fisilti','ziyafet','kiskirt','casus'];
const KART_ODUL=['ziyafet','fisilti','soylenti','santaj','gizliMektup','katip','gorus','sirAra','kral','hediye','hane','halk','kiskirt','casus'];
const KART_TUR={temel:'Temel',koltuk:'Koltuk',golge:'Gölge',koken:'Köken'};
const kartTur=id=>{const e=EYLEM[id]||{};return e.koltuk?'koltuk':e.koken?'koken':GOLGE.has(id)?'golge':'temel'};
const koltukKartlari=k=>Object.keys(EYLEM).filter(id=>k&&EYLEM[id].koltuk===k);
function karistir(L){for(let i=L.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L}
function desteKur(){const b=G.ben;const L=[...KART_TEMEL,...koltukKartlari(b.koltuk)];
  for(const [id,e] of Object.entries(EYLEM))if(e.koken&&e.koken===b.koken)L.push(id);
  G.deste={cek:karistir(L),el:[],atik:[],odul:null,sonOdul:G.ay,s:2};G.etki={}}
const elBoyu=()=>(tempo()==='mevsim'?epTaban()+3:epTaban()+2)+(ozellik('hirsli')?1:0);
function kartCek(n){const D=G.deste;let c=0;
  for(let i=0;i<n&&D.el.length<12;i++){if(!D.cek.length){D.cek=karistir(D.atik);D.atik=[]}if(!D.cek.length)break;D.el.push(D.cek.pop());c++}
  return c}
/* koltuk değişince koltuk kartları da değişir */
function koltukSenk(){const D=G.deste,k=G.ben.koltuk;const iyi=id=>EYLEM[id]&&(!EYLEM[id].koltuk||EYLEM[id].koltuk===k);
  for(const y of['cek','el','atik'])D[y]=D[y].filter(iyi);
  const hepsi=[...D.cek,...D.el,...D.atik];const yeni=koltukKartlari(k).filter(id=>!hepsi.includes(id));
  if(yeni.length){D.cek.push(...yeni);karistir(D.cek)}return yeni}
function yeniEl(){const D=G.deste;if(!D)return;D.atik.push(...D.el);D.el=[];G.etki=G.etki&&G.etki.yarin?{fisilti:1}:{};
  const yeni=koltukSenk();
  if(G.ay-D.sonOdul>=6&&G.ay>0){D.sonOdul=G.ay;const hep=[...D.cek,...D.el,...D.atik],say=id=>hep.filter(x=>x===id).length;const havuz=karistir(KART_ODUL.slice()).sort((a,b)=>say(a)-say(b));D.odul=[...new Set(havuz)].slice(0,3)}
  kartCek(elBoyu());return yeni}
/* gece: bir gölge kartı daha */
function geceKart(){const D=G.deste;if(!D)return;let i=D.cek.findIndex(id=>GOLGE.has(id));
  if(i<0){i=D.atik.findIndex(id=>GOLGE.has(id));if(i>=0){D.el.push(D.atik.splice(i,1)[0]);return}kartCek(1);return}
  D.el.push(D.cek.splice(i,1)[0])}
function kartOyna(i,h){const D=G.deste,id=D&&D.el[i];if(!id)return null;const e=EYLEM[id];
  const bedava=e.ep===0;if(bedava)G.ben.ep++;
  const r=eylemYap(id,h);if(!r){if(bedava)G.ben.ep--;return null}
  D.el.splice(i,1);D.atik.push(id);return r}
function kartOdulAl(i){const D=G.deste;if(!D||!D.odul)return;const id=D.odul[i];if(id){D.el.push(id);gunluk(`Destene yeni bir kart: ${EYLEM[id].ad}.`)}D.odul=null}
const kartOynanir=(id)=>{const e=EYLEM[id];if(!e||G.son)return false;if(G.gece&&!GOLGE.has(id))return false;if(G.ben.ep<1&&e.ep!==0)return false;
  if(!e.uygun)return true;if(e.hedef==='kisi')return konseyKisileri().some(p=>e.uygun(p));return!!e.hedef||!!e.uygun()};
/* eski kayıt: destesi yoksa kur */
/* 0.7.0 destesinde krallık entrikaları (kışkırt, casus) yoktu: s=2 ile eklenir */
function kartGoc(){if(!G||!G.ben)return;if(!G.deste){desteKur();kartCek(elBoyu())}
  if(!G.deste.s){G.deste.s=2;const hep=[...G.deste.cek,...G.deste.el,...G.deste.atik];for(const k of['kiskirt','casus'])if(!hep.includes(k))G.deste.atik.push(k)}
  G.etki=G.etki||{};G.ben.ozellik=G.ben.ozellik||[]}

/* ---- akış kancaları ---- */
{const _f=yeniOyun;yeniOyun=function(...a){const r=_f(...a);desteKur();kartCek(elBoyu());return r}}
{const _f=tempoKur;tempoKur=function(...a){const r=_f(...a);const D=G.deste;if(D&&G.ay===0){D.cek.push(...D.el);D.el=[];karistir(D.cek);kartCek(elBoyu())}return r}}
{const _f=aySonu;aySonu=function(...a){const r=_f(...a);if(!G.son&&G.deste){const y=yeniEl();if(y&&y.length)r.push(`Yeni koltuğunun kartları destene girdi: ${y.map(id=>EYLEM[id].ad).join(', ')}.`)}return r}}
{const _f=geceyeGec;geceyeGec=function(s){const once=G&&!G.gece&&!G.son;if(once)geceKart();return _f(s)}}
{const _f=yukle;yukle=function(...a){const g=_f(...a);if(g){const eski=G;G=g;try{kartGoc()}finally{G=eski}}return g}}

/* ---- el görünümü ---- */
/* kartın üstündeki kısa metin; tam açıklama ipucunda (title) */
const KART_KISA={gorus:'Bir üyeyle baş başa konuş: ilişki +6–12.',hediye:'60 altın: ilişki artar, kin azalır. Açgözlüler daha çok sever.',
  sirAra:'Bir üyenin sırrını ara. Yakalanırsan şüphe +8; gece daha güvenli.',kral:'Kralın huzuruna çık: kralın gözü artar.',halk:'40 altın: şöhret +4–8.',
  hane:'Bir büyük hanenin sana desteği +6–12.',varisDestek:'Bir varisin yanında dur; tahta çıkarsa unutmaz.',
  kiskirt:'60 altın, 2 nüfuz: bir krallığı rakibine kışkırt. İkisinin hırsı yavaşlar. Şüphe +4.',casus:'80 altın: bir saraya bir yıllık casus. Hırsı yavaşlar, sır getirir.',
  ziyafet:'40 altın. Bu ay Görüş ve Hediye fazladan +6 ilişki.',fisilti:'Bedava. Bu ay ikna +%12 (gece oynarsan gelecek ay) ve bir kart çek.',soylenti:'Bu ay o üyeyi ikna şansın +%25. Şüphe +3.',
  santaj:'Sırrını bildiğin üyeden +110 altın. Kin ve şüphe doğar.',gizliMektup:'İzlerini başka kapılara çek. Şüphe −8.',katip:'Destenden iki kart çek.',
  borcSenedi:'Bedava. Eski bir alacak: +60 altın.',itiraf:'Bir üye içini döker: ilişki +6, %40 bir sır.',eskiYoldas:'Ordunun sadakati +8, hane askerin +5.',soyKutugu:'Şöhret +4, kralın gözü +3.',
  aforoz:'Bir üye bu ay her oylamada senin gibi oy verir. Kin doğurur.',dava:'Bir üyeye dosya: bu ayki suçlama önergende oylar sana döner.',
  mektup:'Taç\'a en gevşek bağlı krallığa yaz: bağlılık +8, hırs −2.',odenek:'Savaşta: ödeneği artır (az → olağan → bol). Barışta: hazine +60, sana 20 altın, sadakat −4.',komuta:'Savaşta: cepheyi sen yönet. Barışta: devriye, huzur +3, kralın gözü +2.',ag:'Üç ay boyunca sır arama şansı artar.',
  yabanci:'Düşman sarayına göz: savaşta cephe +8.',hukum:'İki hanenin davasını birinin lehine bitir.',denetim:'Hazineye para kazandır; belki bir zimmet bulursun.'};
// Tohumlu gravür: kart kimliğinden üretilen guilloş halkası (algorithmic-art fikrinden). Oyun R()'sine dokunmaz.
const GRAVUR={};function gravur(id){if(GRAVUR[id])return GRAVUR[id];let h=2166136261;for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619);
  const r=()=>((h=Math.imul(h^h>>>15,2246822507)^Math.imul(h^h>>>13,3266489909))>>>0)/4294967296;
  const k=9+Math.floor(r()*8),dn=r()*6.28,R=29.3,A=1.1+r()*.5;let d='';
  for(let ring=0;ring<3;ring++){let p='';const f=dn+ring*2.094;
    for(let j=0;j<=180;j++){const t=j/180*6.2832,rr=R+A*Math.sin(k*t+f);p+=(j?'L':'M')+(32+rr*Math.cos(t)).toFixed(1)+' '+(32+rr*Math.sin(t)).toFixed(1)}
    d+=p+'Z'}
  return GRAVUR[id]=`<svg class="kGravur" viewBox="0 0 64 64" aria-hidden="true"><path d="${d}"/></svg>`}
function kartHTML(id,i,odul){const e=EYLEM[id],t=kartTur(id),ok=odul||kartOynanir(id);const gunduz=!odul&&G.gece&&!GOLGE.has(id);
  return`<button class="kartEl t-${t}${gunduz?' gunduzIsi':''}" ${odul?'data-odul':'data-kart'}="${i}" data-id="${id}" data-golge="${GOLGE.has(id)?1:0}" ${ok?'':'disabled'} title="${gunduz?'Gündüz işi. ':''}${esc(e.d)}">
   <span class="kBas"><span class="kMal" title="Eylem puanı">${e.ep===0?'0':'1'}</span><span class="kTur">${t==='koltuk'?KOLTUK[e.koltuk].ad:KART_TUR[t]}</span></span>
   <span class="kResim">${gravur(id)}${ic(e.i)}</span><b>${e.ad}</b><span class="kMetin">${KART_KISA[id]||e.d}</span></button>`}
function etkiHTML(){const e=G.etki||{},L=[];if(e.ziyafet)L.push(['chalice-drops','Ziyafet: Görüş ve Hediye +6']);if(e.fisilti)L.push(['lips','Fısıltı: ikna +%12']);
  if(e.soylenti&&G.kisi[e.soylenti])L.push(['drama-masks',`Söylenti: ${G.kisi[e.soylenti].ad} ikna +%25`]);
  return L.length?`<div class="etkiler">${L.map(([i,t])=>`<span>${ic(i)} ${esc(t)}</span>`).join('')}</div>`:''}
function desteSayim(){const D=G.deste,say={};for(const id of[...D.cek,...D.el,...D.atik])say[id]=(say[id]||0)+1;
  return Object.entries(say).sort((a,b)=>b[1]-a[1]).map(([id,n])=>`<span class="dsK t-${kartTur(id)}">${ic(EYLEM[id].i)} ${EYLEM[id].ad}${n>1?' ×'+n:''}</span>`).join('')}
function elHTML(){const D=G.deste,b=G.ben;if(!D)return'';
  const odul=D.odul?`<div class="kart odul"><h3>${ic('card-pickup')} Destene bir kart ekle</h3><p class="alt">Altı ayda bir: aşağıdakilerden birini seç. Seçtiğin kart hemen eline gelir ve sonra destende kalır.</p>
    <div class="el odulEl">${D.odul.map((id,i)=>kartHTML(id,i,1)).join('')}</div><div class="oy"><button class="kucuk" data-odul="-1">Hiçbirini alma</button></div></div>`:'';
  return`${odul}<div class="kart elBas"><h3>${ic('stack')} Elin <span class="alt">· ${b.ep} eylem puanı</span></h3>
   ${ilkEl()?'':`<p class="alt">Her kart 1 eylem puanı (köşedeki sayı). ${tempo()==='mevsim'?'Her mevsim':'Her ay'} elin yenilenir; oynamadığın kartlar atığa gider.</p>`}${etkiHTML()}
   <div class="desteSay"><span>${ic('card-draw')} Deste ${D.cek.length}</span><span>${ic('card-random')} Atık ${D.atik.length}</span></div></div>
  <div class="el">${D.el.map((id,i)=>kartHTML(id,i)).join('')||'<p class="alt">Elinde kart kalmadı.</p>'}</div>
  <details class="kart desteTum"><summary>${ic('card-pickup')} Destendeki bütün kartlar (${D.cek.length+D.el.length+D.atik.length})</summary><div class="dsListe">${desteSayim()}</div></details>`}

{const _f=baglan;baglan=function(){_f();const P=$('pano');
  P.querySelectorAll('[data-kart]').forEach(b=>b.onclick=()=>eylemBaslat(b.dataset.id,+b.dataset.kart));
  P.querySelectorAll('[data-odul]').forEach(b=>b.onclick=()=>{const i=+b.dataset.odul;kartOdulAl(i);if(i>=0)toast('Kart destene eklendi.');ciz()})}}
{const _f=ustCiz;ustCiz=function(){_f();const t=document.querySelector('#sekme [data-s="eylem"]');if(t){t.classList.toggle('rozet',!!(G.deste&&G.deste.odul))}}}

/* ilk-kez ipucu: Elin sekmesi ilk açıldığında; ilk kart oynanınca kaybolur (kayıttan ayrı: tg_ilkEl) */
const ilkEl=()=>{try{return!localStorage.getItem('tg_ilkEl')}catch(e){return false}};
{const _f=elHTML;elHTML=function(){const o=_f();if(!ilkEl()||!G.deste)return o;
  return`<div class="kart ipucu ilkEl"><h3>${ic('open-book')} İlk elin</h3><ul class="rapor">
   <li>Bir kart oynamak 1 eylem puanı ister (sol üst köşedeki sayı). <b>0</b> yazanlar bedavadır.</li>
   <li>Bazı kartlar ötekini güçlendirir: önce <b>Ziyafet</b>, sonra <b>Görüş</b>; önce <b>Fısıltı</b> ya da <b>Söylenti</b>, sonra Gündem'de <b>İkna</b>.</li>
   <li>Ay bitince oynamadığın kartlar atığa gider ve yeni bir el çekersin. Gece yalnız <b>mor</b> gölge kartları oynanır.</li></ul>
   <p class="alt">Bir kart oynayınca bu not kaybolur.</p></div>`+o}}
{const _f=kartOyna;kartOyna=function(i,h){const r=_f(i,h);if(r)try{localStorage.setItem('tg_ilkEl','1')}catch(e){}return r}}
