/* =============== altın harcama alanları: büyük projeler, paralı askerler, şenlik =============== */
const WORKS={
 yol:{ad:'Kral Yolu',i:'stone-path',c:{altin:400,tas:120},d:'Taş döşeli yol: kervan kapasitesi +40, ticaret becerisi kazancı artar.'},
 kemer:{ad:'Su Kemeri',i:'stone-bridge',c:{altin:500,tas:200},d:'Temiz su: konut kapasitesi +%15, veba riski yarıya iner.'},
 lonca:{ad:'Lonca Salonu',i:'scales',c:{altin:450,odun:80,tas:60},d:'Tüccar ve zanaatkâr loncaları: tur başına +14 altın, zanaatkâr memnuniyeti +5.'},
 arena:{ad:'Turnuva Meydanı',i:'crossed-swords',c:{altin:350,odun:120},d:'Her yıl turnuva: yılda +20 ün, soylu memnuniyeti +6.'},
 kutup:{ad:'Kütüphane',i:'book-cover',c:{altin:400,tas:80},d:'Bilginler gelir: bütün becerilerde %25 daha hızlı ustalaşırsın.'},
 liman:{ad:'Nehir Limanı',i:'anchor',c:{altin:300,odun:150},d:'Balıkçılar %25 daha çok tutar, kervan kapasitesi +20.'},
 katedral:{ad:'Katedral',i:'church',c:{altin:900,tas:300},d:'Krallığın gururu: din adamı +10, köylü +5 memnuniyet, hemen +60 ün. 3. seviye kilise ister.',req:()=>Math.max(0,...plotsOf('kilise').map(p=>p.lvl))>=3,rqd:'Önce kiliseyi 3. seviyeye çıkar.'}};
const hasW=k=>!!(G.pc.works&&G.pc.works[k]);
function buildWork(k){const W2=WORKS[k];if(hasW(k)||!canPay(W2.c)||(W2.req&&!W2.req()))return false;pay(W2.c);G.pc.works=G.pc.works||{};G.pc.works[k]=G.turn+1;gainXP('yon',15);addUn(15);
  if(k==='lonca')addMod('sat_zanaat',5,99999);if(k==='arena')addMod('sat_soylu',6,99999);if(k==='katedral'){addMod('sat_din',10,99999);addMod('sat_koylu',5,99999);addUn(60)}
  log(`Büyük proje tamamlandı: ${W2.ad}.`,'g');return true}
const worksGold=()=>(hasW('lonca')?14:0);
/* paralı askerler */
const MERC={n:20,cost:160,up:14,turns:8};
function mercCost(){return Math.round(MERC.cost*(1+tot(G.army.u)/600))}
function hireMerc(){const c=mercCost();if(G.pc.gold<c)return false;G.pc.gold-=c;G.mercs=G.mercs||[];G.mercs.push({n:MERC.n,until:G.turn+MERC.turns});G.army.u.M+=10;G.army.u.O+=6;G.army.u.H+=4;log(`Paralı askerler tutuldu: ${MERC.n} asker, ${MERC.turns} tur.`,'g');return true}
const mercUpkeep=()=>(G.mercs||[]).reduce((s,m)=>s+MERC.up,0);
function mercTick(){if(!G.mercs)return;for(const m of [...G.mercs]){if(G.turn<m.until)continue;G.mercs=G.mercs.filter(x=>x!==m);const take={M:10,O:6,H:4};for(const t in take)G.army.u[t]=Math.max(0,G.army.u[t]-take[t]);log('Paralı askerlerin sözleşmesi bitti; ayrıldılar.','r')}
  if(G.pc.gold<0&&G.mercs.length){G.mercs.pop();for(const [t,n] of [['M',10],['O',6],['H',4]])G.army.u[t]=Math.max(0,G.army.u[t]-n);log('Paralı askerlere ödeme yapılamadı: bir bölük seni terk etti.','r')}}
/* şenlik */
const festCost=()=>Math.round(40+popTot()/8);
function festival(){const c=festCost();if(G.pc.gold<c||(G.pc.fest||-99)+6>G.turn)return false;G.pc.gold-=c;G.pc.fest=G.turn;addMod('sat',8,4);addUn(6);gainXP('yon',4);log('Şenlik düzenlendi: halk dört tur boyunca daha mutlu.','g');return true}
function econExtra(tab){
  if(tab==='halk'){const cd=(G.pc.fest||-99)+6-G.turn;return`<div class="pn"><h3 style="margin-top:0">${ic('party-flags')} Şenlik</h3><p class="sub">Panayır, sokak yemekleri, ozanlar. Bütün sınıfların memnuniyeti 4 tur boyunca +8, ün +6.</p><div class="row"><button class="pri" data-act="fest" ${G.pc.gold<festCost()||cd>0?'disabled':''}>Şenlik düzenle</button><span class="cost">${costHTML({altin:festCost()})}</span>${cd>0?`<span class="sub">${cd} tur sonra yeniden.</span>`:''}</div></div>`}
  if(tab==='ordu'){const ms=G.mercs||[];return`<div class="pn"><h3 style="margin-top:0">${ic('swords-emblem')} Paralı askerler</h3><p class="sub">Köylü nüfusundan yemeden hemen asker: 10 mızrakçı, 6 okçu, 4 piyade. ${MERC.turns} tur kalırlar, tur başına ${MERC.up} altın isterler. Ödeme yapılmazsa giderler.</p>
    ${ms.length?`<p>Bölüklerin: ${ms.map(m=>`${m.n} asker (${m.until-G.turn} tur)`).join(', ')}</p>`:''}<div class="row"><button class="pri" data-act="merc" ${G.pc.gold<mercCost()?'disabled':''}>Bölük tut</button><span class="cost">${costHTML({altin:mercCost()})}</span></div></div>`}
  return''}
function worksHTML(){return`<h3>Büyük projeler</h3><p class="sub">Bir kez yapılır, kalıcı kazanç sağlar. Biriken altını değerlendirmenin en iyi yolu.</p><div class="ygrid">${Object.entries(WORKS).map(([k,W2])=>{const done=hasW(k),rq=W2.req&&!W2.req();
  return`<div class="ycard${done?' done':''}" style="--cat:#c99a2e"><span class="seal s">${ic(W2.i)}</span><b>${W2.ad}</b><small class="sub">${W2.d}</small>${done?'<small class="up">Tamamlandı</small>':`<span class="cost">${costHTML(W2.c)}</span><button class="sm ${canPay(W2.c)&&!rq?'pri':''}" data-act="work" data-k="${k}" ${canPay(W2.c)&&!rq?'':'disabled'}>${rq?'Şart eksik':'İnşa et'}</button>${rq&&W2.rqd?`<small class="dn">${W2.rqd}</small>`:!rq&&!canPay(W2.c)?`<small class="dn">${missTxt(W2.c)}</small>`:''}`}</div>`}).join('')}</div>`}
