/* =============== 0.7 başlangıç: tam ekran sahne + adım adım hane kurulumu ===============
   Başlık ekranı (Devam et / Haneni kur / Hızlı başla) ve altı adımlı kurulum: Hane, Arma, Portre, Köken, Koltuk, Dünya.
   Solda canlı önizleme (arma, portre, ad, söz). Seçimler G.ben'e (armaD, soz, koken, ozellik, ten, sac, stil, sakal, yas)
   ve G.ayar'a (zorluk, kral) yazılır. Eski kayıtlarda bu alanlar yoktur: armaBen() renk/arma'dan türetir. */

const KALKAN=[['Klasik','M6 4H94V52C94 84 72 104 50 116C28 104 6 84 6 52Z'],['Yuvarlak','M6 4H94V68C94 94 74 114 50 116C26 114 6 94 6 68Z'],
  ['Uzun','M10 4H90C92 50 74 92 50 117C26 92 8 50 10 4Z'],['Baklava','M50 2L96 60 50 118 4 60Z']];
const BOLME=[['Düz',''],['Dikey','M50 0H100V120H50Z'],['Yatay','M0 60H100V120H0Z'],['Çapraz','M0 0H100V120Z'],['Kuşak','M0 44H100V76H0Z'],['Ok','M0 120L50 52 100 120Z'],['Dörtlü','M50 0H100V60H50ZM0 60H50V120H0Z']];
const ARMA_RENK=[['Kızıl','#9a2a2a'],['Lacivert','#284a86'],['Yeşil','#2f6a3c'],['Mor','#5d3a78'],['Kara','#23201f'],['Kiremit','#a4552c'],['Altın','#d2a640'],['Gümüş','#dcd8cc']];
const ARMA_MADEN=[['Altın','#ecc75e'],['Gümüş','#eeede6'],['Kara','#1d1a18'],['Kızıl','#a82e2a']];
const FIGUR_AD={lion:'Aslan','eagle-emblem':'Kartal','stag-head':'Geyik','wolf-head':'Kurt','bear-head':'Ayı',boar:'Yaban domuzu',raven:'Kuzgun','fox-head':'Tilki',ram:'Koç',bull:'Boğa','horse-head':'At',swan:'Kuğu',owl:'Baykuş','griffin-symbol':'Grifon',unicorn:'Tek boynuzlu at','dragon-head':'Ejder',rose:'Gül',oak:'Meşe',key:'Anahtar','tower-flag':'Kule',anchor:'Çapa',sun:'Güneş',moon:'Ay',crown:'Taç'};
const ARMA_FIGUR=['lion','eagle-emblem','stag-head','wolf-head','bear-head','boar','raven','fox-head','ram','bull','horse-head','swan','owl','griffin-symbol','unicorn','dragon-head','rose','oak','key','tower-flag','anchor','sun','moon','crown'];
const KOKEN={
  soylu:{ad:'Eski soylu',i:'family-tree',d:'Adın eskidir, kesen incedir.',e:'Şöhret +10, hanelerin desteği +8, altın −60',k:'soyKutugu',
    f:b=>{b.sohret+=10;b.altin-=60;for(const h of Object.values(G.haneler))h.destek=kis(h.destek+8,0,100)}},
  tuccar:{ad:'Tüccar',i:'abacus',d:'Babanın gemileri, senin borç senetlerin.',e:'Altın +180, şöhret −5',k:'borcSenedi',f:b=>{b.altin+=180;b.sohret-=5}},
  asker:{ad:'Asker',i:'visored-helm',d:'Kılıcınla kazandığın bir ün.',e:'Ordunun sadakati +15, hane askerin +15',k:'eskiYoldas',f:b=>{b.orduSad+=15;b.asker+=15}},
  din:{ad:'Din adamı',i:'prayer',d:'Manastırda yetiştin; sırları dinlemeyi bilirsin.',e:'Şüphe −5, din adamlarıyla ilişki +10',k:'itiraf',
    f:b=>{b.suphe=Math.max(0,b.suphe-5);for(const p of Object.values(G.kisi))if(p.din)p.iliski=kis(p.iliski+10,-100,100)}}
};
const OZELLIK={
  hirsli:{ad:'Hırslı',i:'laurel-crown',d:'Elin bir kart büyük; ama şüphe +5 ile başlarsın.',f:b=>{b.suphe+=5}},
  kurnaz:{ad:'Kurnaz',i:'fox-head',d:'Sır arama şansın +%8.'},
  hatip:{ad:'Hatip',i:'public-speaker',d:'İkna şansın +%8.'},
  comert:{ad:'Cömert',i:'gift-of-knowledge',d:'Hediyelerin fazladan ilişki +5 verir; şöhret +3.',f:b=>{b.sohret+=3}},
  sogukkanli:{ad:'Soğukkanlı',i:'hidden',d:'Şüphe artışları %30 daha az.'},
  dindar:{ad:'Dindar',i:'holy-symbol',d:'Din adamlarıyla ilişki +12, diyarın inancı +3.',f:()=>{for(const p of Object.values(G.kisi))if(p.din)p.iliski=kis(p.iliski+12,-100,100);G.diyar.inanc=kis(G.diyar.inanc+3,0,100)}}
};
const ZORLUK={kolay:{ad:'Hoşgörülü',i:'dove',d:'Altın +100, kralın gözü +5, herkes sana biraz daha ılık. Şüphe daha yavaş birikir, ikna biraz kolay; krallıkların hırsı %20 yavaş.',c:.8,s:.85,k:.04,f:b=>{b.altin+=100;b.goz+=5;for(const p of Object.values(G.kisi))p.iliski=kis(p.iliski+6,-100,100)}},
  olagan:{ad:'Olağan',i:'scales',d:'Tasarlandığı gibi.',c:1,s:1,k:0},
  zor:{ad:'Acımasız',i:'skull-crossed-bones',d:'Altın −80, şüphe +5, konsey sana soğuk. Şüphe %40 hızlı birikir, ikna zorlaşır; krallıkların hırsı %30 hızlı.',c:1.3,s:1.4,k:-.1,f:b=>{b.altin-=80;b.suphe+=5;for(const p of Object.values(G.kisi))p.iliski=kis(p.iliski-12,-100,100)}}};
const KRAL_S={guclu:{ad:'Dinç',i:'heart-plus',d:'Kralın sağlığı +15. Uzun bir saltanat.',f:()=>{G.kral.saglik=kis(G.kral.saglik+15,20,100)}},
  olagan:{ad:'Yaşlı',i:'throne-king',d:'Kral yaşlanıyor; ne zaman öleceği belirsiz.'},
  zayif:{ad:'Hasta',i:'candle-light',d:'Kralın sağlığı −25. Veraset kavgası erken başlar.',f:()=>{G.kral.saglik=kis(G.kral.saglik-25,20,100)}}};
const ADIM=[['Hane','quill-ink','Hanenin adı ve sözü','Konseye küçük ama gururlu bir hanenin reisi olarak giriyorsun.'],
  ['Arma','tower-flag','Arman','Kalkanın biçimi, bölmesi, renkleri ve figürü. Arman sancağında ve masada görünür.'],
  ['Portre','conversation','Yüzün','Konsey seni böyle görecek.'],
  ['Köken','family-tree','Köken ve huy','Nereden geldiğin ve nasıl biri olduğun: başlangıcını ve destendeki kartları değiştirir.'],
  ['Koltuk','throne-king','Koltuğun','Konseydeki yerin: her koltuğun kendi kartları vardır.'],
  ['Dünya','castle','Dünya','Zamanın akışı, diyarın sertliği ve yaşlı kralın sağlığı.']];

Object.assign(GI,{armaD:{kalkan:0,bolme:0,r1:'#284a86',r2:'#d2a640',figur:'stag-head',maden:'#ecc75e'},soz:'Sabır taçtan önce gelir.',
  ten:0,sac:1,stil:1,sakal:true,yas:36,koken:'soylu',ozellik:['kurnaz','hatip'],zorluk:'olagan',kralS:'olagan'});
U.gEkran='baslik';U.gAdim=0;

const armaBen=()=>{const b=G.ben;return b.armaD||{kalkan:0,bolme:0,r1:b.renk,r2:'#2a2115',figur:b.arma,maden:'#ecc75e'}};
let _aN=0;
function armaSvg(d,w=64,cls='arma'){const n=++_aN,K=(KALKAN[d.kalkan]||KALKAN[0])[1],B=(BOLME[d.bolme]||BOLME[0])[1],fy=d.kalkan===3?33:26;
  return`<svg class="${cls}" width="${w}" height="${Math.round(w*1.2)}" viewBox="0 0 100 120" aria-hidden="true"><defs><clipPath id="aK${n}"><path d="${K}"/></clipPath>
  <linearGradient id="aP${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient></defs>
  <g clip-path="url(#aK${n})"><rect width="100" height="120" fill="${d.r1}"/>${B?`<path d="${B}" fill="${d.r2}"/>`:''}
  <svg x="22" y="${fy}" width="56" height="56" viewBox="0 0 512 512"><g fill="${d.maden}" stroke="#000" stroke-opacity=".55" stroke-width="14" paint-order="stroke">${ICONS[d.figur]||''}</g></svg>
  <path d="${K}" fill="url(#aP${n})"/></g><path d="${K}" fill="none" stroke="#1d1408" stroke-width="6"/><path d="${K}" fill="none" stroke="url(#pAltin)" stroke-width="3.2"/></svg>`}

/* önizleme portresi */
{const _f=portreBilgi;portreBilgi=function(kim){if(kim!=='onizleme')return _f(kim);
  return{id:'onizleme',renk:GI.armaD.r1,kadin:GI.kadin,sac:GI.sac,ten:GI.ten,sakal:!GI.kadin&&GI.sakal,yas:GI.yas,ruh:1,kol:GI.koltuk,tac:0,stil:GI.stil}}}

/* zorluk: krallık hırsları, şüphe birikimi ve ikna şansı */
function zorAyar(){return G&&G.ayar&&ZORLUK[G.ayar.zorluk]||ZORLUK.olagan}
{const _f=ekle;ekle=function(k,v){if(k==='suphe'&&v>0){const z=zorAyar().s;if(z!==1)v=Math.max(1,Math.round(v*z))}return _f(k,v)}}
{const _f=kartIkna;kartIkna=function(id){return _f(id)+zorAyar().k}}
{const _f=ilerle;ilerle=function(k,v){if(v>0&&G.ayar&&ZORLUK[G.ayar.zorluk])v*=ZORLUK[G.ayar.zorluk].c;return _f(k,v)}}

function kurulum(){const b=G.ben;
  Object.assign(b,{kadin:GI.kadin,sac:GI.sac,ten:GI.ten,stil:GI.stil,sakal:!GI.kadin&&GI.sakal,yas:GI.yas,armaD:{...GI.armaD},soz:GI.soz,koken:GI.koken,ozellik:GI.ozellik.slice(0,2)});
  G.ayar={zorluk:GI.zorluk,kral:GI.kralS};
  KOKEN[GI.koken].f(b);for(const o of b.ozellik)if(OZELLIK[o].f)OZELLIK[o].f(b);
  if(ZORLUK[GI.zorluk].f)ZORLUK[GI.zorluk].f(b);if(KRAL_S[GI.kralS].f)KRAL_S[GI.kralS].f();
  b.altin=Math.max(0,b.altin);b.sohret=kis(b.sohret,0,100);b.suphe=kis(b.suphe,0,100);b.goz=kis(b.goz,0,100);b.orduSad=Math.min(100,b.orduSad);
  desteKur();kartCek(elBoyu())}

/* ---- görünüm ---- */
function girisIskelet(){const g=$('giris');if(g.querySelector('#gIc'))return;
  const toz=Array.from({length:18},(_,i)=>`<i style="left:${(i*37)%100}%;top:${(i*53)%90}%;animation-delay:${-(i*1.7)%14}s;animation-duration:${12+(i%5)*3}s"></i>`).join('');
  g.className='ov on tam';g.innerHTML=`<div class="gSahne">${girisSahne()}</div><div class="gToz" aria-hidden="true">${toz}</div><div class="gPerde"></div><div id="gIc"></div>`}
function onizleHTML(){const d=GI.armaD;
  return`<div class="gOnizle"><div class="gArma">${armaSvg(d,108,'arma buyuk')}</div>
   <div class="gKisi">${portreKucuk('onizleme',40)}<div><b>${esc(GI.ad)} ${esc(GI.hane)}</b><small>${KOLTUK[GI.koltuk].ad} · ${KOKEN[GI.koken].ad}</small></div></div>
   ${GI.soz?`<p class="gSoz">“${esc(GI.soz)}”</p>`:''}
   <div class="gCipler">${GI.ozellik.map(o=>`<span>${ic(OZELLIK[o].i)} ${OZELLIK[o].ad}</span>`).join('')}</div>
   <small class="gDunya">${TEMPO[GI.tempo].ad} · ${ZORLUK[GI.zorluk].ad} · Kral ${KRAL_S[GI.kralS].ad.toLocaleLowerCase('tr')}</small></div>`}
const secBtn=(attr,v,sec,ic_,ad,alt='')=>`<button data-${attr}="${v}" class="${sec?'sec':''}" aria-pressed="${sec}">${ic_||''}<b>${ad}</b>${alt?`<small>${alt}</small>`:''}</button>`;
const renkBtn=(attr,r,sec,ad)=>`<button data-${attr}="${r}" class="renk ${sec?'sec':''}" style="--r:${r}" aria-label="${ad}" aria-pressed="${sec}" title="${ad}"></button>`;
function adimHTML(){const a=GI.armaD;
  switch(U.gAdim){
  case 0:return`<div class="form"><label>Adın<input id="gAd" maxlength="18" value="${esc(GI.ad)}"></label><label>Hanenin adı<input id="gHane" maxlength="18" value="${esc(GI.hane)}"></label></div>
    <label class="gTam">Hane sözü<input id="gSoz" maxlength="48" value="${esc(GI.soz)}" placeholder="Hanenin düsturu"></label>
    <div class="oy gSozOner">${['Sabır taçtan önce gelir.','Eğilir, kırılmayız.','Gölgede bile parlarız.','Söz verdik, tuttuk.'].map(s=>`<button class="kucuk" data-sozo="${esc(s)}">${esc(s)}</button>`).join('')}</div>`;
  case 1:return`<h4>Kalkan</h4><div class="gSecim gKalkan">${KALKAN.map((k,i)=>`<button data-kalkan="${i}" class="${a.kalkan===i?'sec':''}" aria-label="${k[0]}" title="${k[0]}">${armaSvg({...a,kalkan:i},34)}</button>`).join('')}</div>
    <h4>Bölme</h4><div class="gSecim gKalkan">${BOLME.map((k,i)=>`<button data-bolme="${i}" class="${a.bolme===i?'sec':''}" aria-label="${k[0]}" title="${k[0]}">${armaSvg({...a,bolme:i,figur:''},30)}<small>${k[0]}</small></button>`).join('')}</div>
    <div class="gIkili"><div><h4>Zemin</h4><div class="renkler">${ARMA_RENK.map(([n,r])=>renkBtn('r1',r,a.r1===r,n)).join('')}</div></div>
    <div><h4>İkinci renk</h4><div class="renkler">${ARMA_RENK.map(([n,r])=>renkBtn('r2',r,a.r2===r,n)).join('')}</div></div></div>
    <h4>Figür</h4><div class="gFigur">${ARMA_FIGUR.map(f=>`<button data-figur="${f}" class="${a.figur===f?'sec':''}" aria-label="${FIGUR_AD[f]}" title="${FIGUR_AD[f]}" aria-pressed="${a.figur===f}">${ic(f)}</button>`).join('')}</div>
    <div class="gIkili"><div><h4>Figür rengi</h4><div class="renkler">${ARMA_MADEN.map(([n,r])=>renkBtn('maden',r,a.maden===r,n)).join('')}</div></div>
    <div><h4>&nbsp;</h4><button class="kucuk" data-zar>${ic('card-random')} Rastgele arma</button></div></div>`;
  case 2:return`<div class="gIkili"><div><h4>Portre</h4><div class="oy">${secBtn('cins',0,!GI.kadin,'','Erkek')}${secBtn('cins',1,GI.kadin,'','Kadın')}</div></div>
    <div><h4>Yaş</h4><div class="oy">${[[24,'Genç'],[36,'Olgun'],[56,'Yaşlı']].map(([y,n])=>secBtn('yas',y,GI.yas===y,'',n)).join('')}</div></div></div>
    <div class="gIkili"><div><h4>Ten</h4><div class="renkler">${TEN.map((r,i)=>renkBtn('ten',i,GI.ten===i,'ten '+(i+1)).replace(`--r:${i}`,`--r:${r}`)).join('')}</div></div>
    <div><h4>Saç rengi</h4><div class="renkler">${SAC.map((r,i)=>renkBtn('sac',i,GI.sac===i,'saç '+(i+1)).replace(`--r:${i}`,`--r:${r}`)).join('')}</div></div></div>
    <div class="gIkili"><div><h4>Saç biçimi</h4><div class="oy">${['Kısa','Örgülü','Uzun'].map((n,i)=>secBtn('stil',i,GI.stil===i,'',n)).join('')}</div></div>
    ${GI.kadin?'':`<div><h4>Sakal</h4><div class="oy">${secBtn('sakal',1,GI.sakal,'','Var')}${secBtn('sakal',0,!GI.sakal,'','Yok')}</div></div>`}</div>
    <div class="gPortreBuyuk">${portreKucuk('onizleme',62)}</div>`;
  case 3:return`<h4>Köken</h4><div class="koltukSec gKoken">${Object.entries(KOKEN).map(([k,o])=>secBtn('koken',k,GI.koken===k,ic(o.i),o.ad,`${o.d}<br><i>${o.e}</i><br>Kart: <b>${EYLEM[o.k].ad}</b>`)).join('')}</div>
    <h4>Huy <span class="alt">(iki tane seç: ${GI.ozellik.length}/2)</span></h4><div class="koltukSec gOz">${Object.entries(OZELLIK).map(([k,o])=>secBtn('oz',k,GI.ozellik.includes(k),ic(o.i),o.ad,o.d)).join('')}</div>`;
  case 4:return`<div class="koltukSec">${KOLTUKLAR.slice(1).map(k=>`<button data-koltuk="${k}" class="${GI.koltuk===k?'sec':''}"><b>${ic(KOLTUK[k].i)} ${KOLTUK[k].ad}</b><small>${KOLTUK[k].oyna}</small></button>`).join('')}</div>
    <p class="alt">${KOLTUK[GI.koltuk].d}</p><p class="alt">Koltuk kartların: ${koltukKartlari(GI.koltuk).map(id=>`<b>${EYLEM[id].ad}</b>`).join(', ')}.</p>`;
  case 5:return`<h4>Tempo</h4><div class="koltukSec tempoSec">${Object.entries(TEMPO).map(([k,t])=>`<button data-tempo="${k}" class="${GI.tempo===k?'sec':''}"><b>${ic(t.i)} ${t.ad}</b><small>${t.k}</small></button>`).join('')}</div>
    <p class="alt">${TEMPO[GI.tempo].d}</p>
    <h4>Diyarın sertliği</h4><div class="koltukSec">${Object.entries(ZORLUK).map(([k,o])=>secBtn('zorluk',k,GI.zorluk===k,ic(o.i),o.ad,o.d)).join('')}</div>
    <h4>Yüce Kral</h4><div class="koltukSec">${Object.entries(KRAL_S).map(([k,o])=>secBtn('krals',k,GI.kralS===k,ic(o.i),o.ad,o.d)).join('')}</div>`}}
function baslikHTML(kayit){
  return`<div class="gBaslik"><div class="gTac">${ic('crown')}</div><h1>Taç ve Gölge</h1>
   <p class="slogan">Altı krallığı tek tacın altında tutan Yüce Taç'ın konsey masasında bir koltuk. Gerisi senin elinde.</p>
   <p class="gHikaye">Yüce Kral Aldric III yaşlanıyor. Carrow, Thornwick, Saltmere, Varrow, Dunmere ve Ashcombe krallarının her birinin kendi hırsı var. Kuzey denizinin ötesinde Draskar gemileri bekliyor. Sen konseye giren küçük bir hanenin reisisin: elindeki kartlar rüşvet, söylenti, sır ve sadakat.</p>
   <div class="gDugmeler">${kayit?`<button class="ana" data-devam>${armaSvg(kayit.ben.armaD||{kalkan:0,bolme:0,r1:kayit.ben.renk,r2:'#2a2115',figur:kayit.ben.arma,maden:'#ecc75e'},22,'arma mini')} Devam et: ${esc(kayit.ben.ad)} ${esc(kayit.ben.hane)}, ${tarih(kayit.ay)}</button>`:''}
    <button class="${kayit?'':'ana'}" data-kur>${ic('quill-ink')} Haneni kur</button><button class="ince" data-basla>Hızlı başla</button></div>
   <small class="gSurum">Sürüm ${SURUM}</small></div>`}
function kurHTML(){const son=U.gAdim===ADIM.length-1,A=ADIM[U.gAdim];
  return`<div class="gPanel"><nav class="gAdimlar" aria-label="Kurulum adımları">${ADIM.map((a,i)=>`<button data-adim="${i}" class="${i===U.gAdim?'on':i<U.gAdim?'gecti':''}" ${i===U.gAdim?'aria-current="step"':''}><span>${i+1}</span>${a[0]}</button>`).join('')}</nav>
   <div class="gGovde"><aside>${onizleHTML()}</aside><section class="gIcerik"><h2>${A[2]}</h2><p class="alt gAcik">${A[3]}</p>${adimHTML()}</section></div>
   <footer class="gAlt"><button data-geri>← ${U.gAdim?'Geri':'Başlık'}</button><span class="gBos"></span>${son?'':`<button class="ana" data-ileri>İleri →</button>`}<button class="${son?'ana':'ince'}" data-basla>Konseye gir</button></footer></div>`}

function girisGoster(){const kayit=yukle();girisIskelet();const I=$('gIc');
  const yeniEkran=U.gSon!==U.gEkran;U.gSon=U.gEkran;I.className=(U.gEkran==='kur'?'kur':'baslik')+(yeniEkran?' gir':'');I.innerHTML=U.gEkran==='kur'?kurHTML():baslikHTML(kayit);$('giris').classList.add('on');
  const tut=()=>{const v=id=>{const e=$(id);return e?e.value.trim():null};const a=v('gAd'),h=v('gHane'),s=v('gSoz');if(a!=null)GI.ad=a||'Rowan';if(h!=null)GI.hane=h||'Merrow';if(s!=null)GI.soz=s};
  const yenile=()=>{tut();girisGoster()};
  const on=(sel,f)=>I.querySelectorAll(sel).forEach(b=>b.onclick=()=>{tut();f(b);girisGoster()});
  on('[data-kur]',()=>{U.gEkran='kur';U.gAdim=0});
  on('[data-adim]',b=>{U.gAdim=+b.dataset.adim});
  on('[data-ileri]',()=>{U.gAdim=Math.min(ADIM.length-1,U.gAdim+1)});
  on('[data-geri]',()=>{if(U.gAdim)U.gAdim--;else U.gEkran='baslik'});
  on('[data-sozo]',b=>{GI.soz=b.dataset.sozo;const e=$('gSoz');if(e)e.value=GI.soz});
  for(const k of['kalkan','bolme'])on(`[data-${k}]`,b=>{GI.armaD[k]=+b.dataset[k]});
  for(const k of['r1','r2','figur','maden'])on(`[data-${k}]`,b=>{GI.armaD[k]=b.dataset[k]});
  on('[data-zar]',()=>{const p=L=>L[Math.floor(Math.random()*L.length)];const r1=p(ARMA_RENK)[1];let r2=p(ARMA_RENK)[1];if(r2===r1)r2=ARMA_RENK[(ARMA_RENK.findIndex(x=>x[1]===r1)+3)%8][1];
    GI.armaD={kalkan:Math.floor(Math.random()*4),bolme:Math.floor(Math.random()*7),r1,r2,figur:p(ARMA_FIGUR),maden:p(ARMA_MADEN.slice(0,2))[1]}});
  on('[data-cins]',b=>{GI.kadin=b.dataset.cins==='1';if(GI.kadin&&GI.stil===1)GI.stil=0});
  for(const k of['yas','ten','sac','stil'])on(`[data-${k}]`,b=>{GI[k]=+b.dataset[k]});
  on('[data-sakal]',b=>{GI.sakal=b.dataset.sakal==='1'});
  on('[data-koken]',b=>{GI.koken=b.dataset.koken});
  on('[data-oz]',b=>{const k=b.dataset.oz,L=GI.ozellik;if(L.includes(k))GI.ozellik=L.filter(x=>x!==k);else GI.ozellik=[...L,k].slice(-2)});
  on('[data-koltuk]',b=>{GI.koltuk=b.dataset.koltuk});
  on('[data-tempo]',b=>{GI.tempo=b.dataset.tempo});
  on('[data-zorluk]',b=>{GI.zorluk=b.dataset.zorluk});
  on('[data-krals]',b=>{GI.kralS=b.dataset.krals});
  for(const id of['gAd','gHane','gSoz']){const e=$(id);if(e)e.oninput=()=>{tut();const o=I.querySelector('.gOnizle');if(o)o.outerHTML=onizleHTML()}}
  const dv=I.querySelector('[data-devam]');if(dv)dv.onclick=()=>{G=kayit;kartGoc();$('giris').classList.remove('on');U.gSon=null;ciz()};
  I.querySelectorAll('[data-basla]').forEach(b=>b.onclick=()=>{tut();if(GI.ozellik.length<2)GI.ozellik=[...new Set([...GI.ozellik,'kurnaz','hatip'])].slice(0,2);
    const t=new URLSearchParams(location.search).get('tohum');
    yeniOyun({ad:GI.ad,hane:GI.hane,renk:GI.armaD.r1,arma:GI.armaD.figur,koltuk:GI.koltuk,tohum:t?+t:undefined});tempoKur(GI.tempo);kurulum();
    $('giris').classList.remove('on');U.sekme='gundem';U.gEkran='baslik';U.gAdim=0;U.gSon=null;ciz();kaydet();
    bilgi('İlk oturum',`<p>Masanın başında kral, çevresinde altı koltuk. Sen <b>${KOLTUK[G.ben.koltuk].ad}</b> koltuğundasın.</p><ul class="rapor"><li><b>Gündem:</b> önergelere oyunu ver, üyeleri ikna et.</li><li><b>Elin:</b> ${G.tempo==='mevsim'?'her mevsim':'her ay'} destenden ${elBoyu()} kart çekersin ve ${G.ben.ep} tanesini oynayabilirsin. Kartlar birbirini besler: Ziyafet görüşmeleri, Fısıltı ve Söylenti iknayı güçlendirir; bulduğun sırlar Şantaj'a dönüşür.</li>${TEMPO[G.tempo].ogret}</ul><p class="alt">Bir portreye dokunursan o kişiyi tanırsın.</p>`)})}

/* oyun içinde arma: üst çubuk ve kendi kartın */
{const _f=ustCiz;ustCiz=function(){_f();const k=$('kim');if(k&&G.ben)k.insertAdjacentHTML('afterbegin',armaSvg(armaBen(),22,'arma mini'))}}
{const _f=kisiGoster;kisiGoster=function(id){if(id!=='ben')return _f(id);const b=G.ben;
  bilgi(`${esc(b.ad)} ${esc(b.hane)}`,`<div class="olayBas"><div class="portreBuyuk">${armaSvg(armaBen(),70,'arma')}</div><div class="portreBuyuk">${portreKucuk('ben',46)}</div></div>
   ${b.soz?`<p class="gSoz">“${esc(b.soz)}”</p>`:''}<p>${KOLTUK[b.koltuk]?KOLTUK[b.koltuk].ad+'. '+KOLTUK[b.koltuk].d:'Konsey dışı.'}</p>
   <p class="alt">${b.koken&&KOKEN[b.koken]?KOKEN[b.koken].ad+' kökenli':''}${(b.ozellik||[]).length?' · '+b.ozellik.map(o=>OZELLIK[o].ad).join(', '):''}<br>Ordunun sana sadakati ${b.orduSad}. Hane askerin ${b.asker}.</p>`)}}

/* son ekranı: hanenin arması, portresi ve sözü (oyuncunun baştan kurduğu kimlik) */
{const _f=sonaBak;sonaBak=function(){const r=_f();const h=$('dlgIc')&&$('dlgIc').querySelector('.son h2');
  if(h&&G&&G.ben&&!$('dlgIc').querySelector('.sonHane')){const b=G.ben;
    h.insertAdjacentHTML('beforebegin',`<div class="sonHane">${armaSvg(armaBen(),56,'arma')}<div class="sonKim">${portreKucuk('ben',30)}<div><b>${esc(b.ad)} ${esc(b.hane)}</b><small>${KOLTUK[b.koltuk]?KOLTUK[b.koltuk].ad:'Konsey dışı'}${b.koken&&KOKEN[b.koken]?' · '+KOKEN[b.koken].ad:''}</small>${b.soz?`<i>“${esc(b.soz)}”</i>`:''}</div></div></div>`)}
  return r}}
/* bildirimde şüphe: huy ve zorluk artışı değiştirdiyse metindeki sayı gerçekte eklenenle değişir */
{const _f=ekle;ekle=function(k,v){if(k!=='suphe'||!G||!G.ben)return _f(k,v);const o=G.ben.suphe;const r=_f(k,v);
  if(v>0){U.supheSon=U.supheSon||[];U.supheSon.push([v,Math.round(G.ben.suphe-o)]);if(U.supheSon.length>6)U.supheSon.shift()}return r}}
function supheMetin(s){const L=U.supheSon;
  if(L&&L.length&&typeof s==='string')s=s.replace(/([Şş]üphe) \+(\d+)/g,(t,w,n)=>{const i=L.findIndex(x=>x[0]===+n);if(i<0)return t;const g=L.splice(i,1)[0][1];return g===+n?t:`${w} +${g}`});
  if(U.supheSon)U.supheSon.length=0;return s}
/* seçmeden önce: metindeki şüphe artışını huy ve zorlukla çarpıp göster */
function supheCarpan(n){let v=n;const z=zorAyar().s;if(z!==1)v=Math.max(1,Math.round(v*z));if(typeof ozellik==='function'&&ozellik('sogukkanli'))v=Math.max(1,Math.round(v*.7));return v}
const supheTahmin=s=>typeof s==='string'&&G&&G.ben?s.replace(/([Şş]üphe) \+(\d+)/g,(t,w,n)=>`${w} +${supheCarpan(+n)}`):s;
{const _f=toast;toast=function(s){return _f(supheMetin(s))}}
{const _f=secenekNeden;secenekNeden=function(x){const r=_f(x);if(r.d)r.d=supheTahmin(r.d);return r}}
{const _f=kartHTML;kartHTML=function(...a){return supheTahmin(_f(...a))}}

/* ---- kaydı indir / yükle: tarayıcılar ve cihazlar arasında taşımak için ---- */
function kayitSimdi(){return G&&G.ben?G:yukle()}
function kayitMetni(){const g=kayitSimdi();return g?JSON.stringify({oyun:'tacgolge',surum:SURUM,tarih:new Date().toISOString().slice(0,10),kayit:g}):''}
function kayitDosyaAdi(){const g=kayitSimdi();const t=s=>String(s||'').toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'})[c]).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  return`tac-ve-golge_${t(g.ben.hane)||'kayit'}_${t(tarih(g.ay))}.json`}
/* claude.ai görüntüleyicisinde 'downloads' izniyle, dosyadan açılınca bağlantıyla iner */
let _indirNS;const indirNS=()=>_indirNS||(_indirNS=(window.claude&&typeof window.claude.use==='function'?window.claude.use('downloads').catch(()=>null):Promise.resolve(null)));
async function kayitIndir(){const m=kayitMetni();if(!m)return'yok';const ad=kayitDosyaAdi();
  const ns=await Promise.race([indirNS(),new Promise(r=>setTimeout(()=>r(null),4000))]);
  if(ns){try{await ns.save({filename:ad,data:m});return'tamam'}catch(e){const c=e&&e.code;return c==='declined'?'vazgecti':c==='rate_limited'?'bekle':'engel'}}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([m],{type:'application/json'}));a.download=ad;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);return'tamam'}catch(e){return'engel'}}
/* metinden kayıt: sarılı paket ya da çıplak G kabul edilir; eski sürüm göçleri yukle() içinden geçer */
function kayitKontrol(s){let o;try{o=JSON.parse(String(s).trim())}catch(e){return{hata:'Bu bir kayıt dosyası değil (okunamadı).'}}
  const g=o&&o.oyun==='tacgolge'&&o.kayit?o.kayit:o;
  if(!g||typeof g!=='object'||!g.ben||typeof g.ay!=='number')return{hata:'Bu bir Taç ve Gölge kaydı değil.'};return{o,g}}
function kayitCoz(s){const k=kayitKontrol(s);if(k.hata)return k;const {o,g}=k;
  const eski=localStorage.getItem(KAYIT);
  try{localStorage.setItem(KAYIT,JSON.stringify(g));const y=yukle();if(!y)throw 0;return{g:y,surum:o.surum||'?'}}
  catch(e){try{if(eski!=null)localStorage.setItem(KAYIT,eski);else localStorage.removeItem(KAYIT)}catch(_){}return{hata:'Kayıt açılamadı: bu sürümle uyumsuz ya da bozuk.'}}}
function kayitAc(g){G=g;kartGoc();kapat();$('giris').classList.remove('on');U.gSon=null;U.sekme='gundem';ciz();toast(`Kayıt yüklendi: ${G.ben.ad} ${G.ben.hane}, ${tarih(G.ay)}.`)}
function kayitPencere(){const var_=!!kayitSimdi(),oyunda=!!(G&&G.ben&&!$('giris').classList.contains('on'));
  dlg(`<h2>${ic('scroll-unfurled')} Kayıt</h2>
   <p class="alt">Kayıt yalnız bu tarayıcıda durur. Başka bir cihazda ya da tarayıcıda devam etmek için indir, orada yükle.</p>
   <div class="oy kayitDug">${var_?`<button class="ana" data-kindir>${ic('scroll-unfurled')} Kaydı indir</button>`:''}<label class="dugme" tabindex="0">${ic('open-book')} Kayıt dosyası yükle<input type="file" accept=".json,application/json,text/plain" data-kdosya hidden></label></div>
   <p class="kayitDurum alt" role="status" aria-live="polite"></p>
   <details class="kayitMetin"><summary>Dosya inmiyor ya da yüklenmiyorsa: kayıt metni</summary>
    ${var_?`<p class="alt">Bu metni kopyala, kendine gönder; öbür cihazda aşağıdaki kutuya yapıştır.</p><textarea readonly rows="3" data-kmetin aria-label="Kayıt metni">${esc(kayitMetni())}</textarea><button class="kucuk" data-kkopya>Kopyala</button>`:''}
    <p class="alt">Kayıt metnini buraya yapıştır:</p><textarea rows="3" data-kyapistir aria-label="Kayıt metnini yapıştır" placeholder='{"oyun":"tacgolge",…}'></textarea><button class="kucuk" data-kmetinyukle>Metinden yükle</button></details>
   <div class="oy"><button data-kkapat>Kapat</button></div>`);
  const D=$('dlgIc'),q=s=>D.querySelector(s),durum=t=>{q('.kayitDurum').textContent=t};
  let bekleyen=null;const uygula=s=>{const k=kayitKontrol(s);if(k.hata){durum(k.hata);return}if(oyunda&&bekleyen!==s){bekleyen=s;q('.kayitDurum').innerHTML='Şu anki oyunun yerine bu kayıt geçer; şu anki oyunu indirmediysen kaybolur. <button class="kucuk ana" data-kevet>Yine de yükle</button>'.replace('Şu anki oyunun yerine bu kayıt',`Şu anki oyunun yerine ${esc(k.g.ben.ad)} (${tarih(k.g.ay)})`);q('[data-kevet]').onclick=()=>uygula(s);return}
    const r=kayitCoz(s);if(r.hata){durum(r.hata);return}kayitAc(r.g)};
  if(q('[data-kindir]'))q('[data-kindir]').onclick=async()=>{durum('Hazırlanıyor…');const r=await kayitIndir();durum(r==='tamam'?`İndirildi: ${kayitDosyaAdi()}. İnmediyse aşağıdaki kayıt metnini kullan.`:r==='vazgecti'?'İndirmekten vazgeçtin.':r==='bekle'?'Bir indirme onayı zaten açık; biraz sonra yeniden dene.':'İndirme bu ortamda yapılamıyor; aşağıdaki kayıt metnini kopyala.')};
  const lab=q('label.dugme');if(lab)lab.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();q('[data-kdosya]').click()}};
  q('[data-kdosya]').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;if(f.size>2e6){durum('Dosya çok büyük; bu bir kayıt değil.');return}const fr=new FileReader();fr.onload=()=>uygula(fr.result);fr.onerror=()=>durum('Dosya okunamadı.');fr.readAsText(f)};
  if(q('[data-kkopya]'))q('[data-kkopya]').onclick=async()=>{const t=q('[data-kmetin]');t.select();let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true}catch(e){try{ok=document.execCommand('copy')}catch(_){}}durum(ok?'Kopyalandı.':'Kopyalanamadı; metni seçip elle kopyala.')};
  q('[data-kmetinyukle]').onclick=()=>{const v=q('[data-kyapistir]').value;if(!v.trim()){durum('Önce kayıt metnini yapıştır.');return}uygula(v)};
  q('[data-kkapat]').onclick=kapat}
/* başlık ekranında ve Günlük sekmesinde giriş noktası */
{const _f=baslikHTML;baslikHTML=function(k){return _f(k).replace('<small class="gSurum">','<button class="ince kayitAcBtn" data-kayit>'+ic('scroll-unfurled')+' Kaydı indir / yükle</button><small class="gSurum">')}}
{const _f=girisGoster;girisGoster=function(...a){const r=_f(...a);const b=document.querySelector('#gIc [data-kayit]');if(b)b.onclick=kayitPencere;return r}}
{const _f=gunlukHTML;gunlukHTML=function(){return`<div class="kart kayitKart"><h3>${ic('scroll-unfurled')} Kayıt</h3><p class="alt">Oyun her ay bu tarayıcıya kaydedilir. Başka cihazda devam etmek için indir, orada yükle.</p><button data-kayit>${ic('scroll-unfurled')} Kaydı indir / yükle</button></div>`+_f()}}
{const _f=baglan;baglan=function(...a){const r=_f(...a);const b=document.querySelector('#pano [data-kayit]');if(b)b.onclick=kayitPencere;return r}}
