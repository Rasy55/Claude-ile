/* =============== temel =============== */
const START=1312,END=1400,SAVEKEY='kale-sehir-v2';
const rng=seed=>{let s=Math.floor(seed)%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647};
let R=Math.random;
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const f0=v=>(Math.round(v)||0).toLocaleString('tr-TR'),f1=v=>((Math.round(v*10)/10)||0).toLocaleString('tr-TR');
const sg=v=>(v>=0?'+':'−')+f0(Math.abs(v));
const pick=a=>a[Math.floor(R()*a.length)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MEVSIM=['İlkbahar','Yaz','Sonbahar','Kış'];
const SEAS_IC=['sprout','sun','falling-leaf','snowflake-1'];
const yearOf=t=>START+Math.floor(t/4),seasonOf=t=>t%4;
const dateTxt=t=>`${MEVSIM[seasonOf(t)]} ${yearOf(t)}`;

/* =============== mallar =============== */
const GOODS={
  tahil:{ad:'Buğday',i:'wheat',p:2},un:{ad:'Un',i:'flour',p:3},ekmek:{ad:'Ekmek',i:'bread',p:4,food:1},balik:{ad:'Balık',i:'fish-cooked',p:3,food:1},
  odun:{ad:'Odun',i:'wood-pile',p:2},tas:{ad:'Taş',i:'stone-block',p:3},demir:{ad:'Demir',i:'ore',p:5},silah:{ad:'Silah',i:'ancient-sword',p:14},
  yun:{ad:'Yün',i:'wool',p:3},kumas:{ad:'Kumaş',i:'rolled-cloth',p:10},bira:{ad:'Bira',i:'beer-stein',p:5},sarap:{ad:'Şarap',i:'wine-bottle',p:9},tuz:{ad:'Tuz',i:'salt-shaker',p:7}};
const GK=Object.keys(GOODS);
const FOODS=['ekmek','balik'];

/* =============== halk sınıfları =============== */
/* ihtiyaç: 10 kişi başına tur başına tüketim; w: memnuniyete etkisi */
const CLS={
  koylu:{ad:'Köylü',i:'farmer',tax:.05,needs:{bira:[.25,10],tuz:[.05,6]},wt:.35,d:'Tarlada, ormanda, madende çalışır. Ekmek, bira ve tuz ister.'},
  zanaat:{ad:'Zanaatkâr',i:'hammer-nails',tax:.15,needs:{bira:[.4,8],kumas:[.3,10],tuz:[.1,5]},wt:.2,d:'Fırın, demirci, dokuma ve bira evinde çalışır. Kumaş ve bira ister.'},
  tuccar:{ad:'Tüccar',i:'coins',tax:.4,needs:{kumas:[.5,10],sarap:[.4,12]},wt:.15,d:'Pazarı işletir, en çok vergiyi verir. Kumaş ve şarap ister.'},
  din:{ad:'Din adamı',i:'monk-face',tax:0,needs:{sarap:[.3,6]},wt:.1,d:'Kiliseye hizmet eder, halkı yatıştırır. Kilise ve biraz şarap ister.'},
  soylu:{ad:'Soylu',i:'crown',tax:0,needs:{sarap:[1,14],kumas:[.8,10]},wt:.2,food:1.5,d:'Sarayın çevresi. Şarap, kumaş ve söz hakkı ister. Kızarlarsa komplo kurarlar.'}};
const CK2=Object.keys(CLS);

/* =============== binalar =============== */
/* slot: ic (sur içi), tarla, orman, dag, nehir, dis (sur dışı)
   w: seviye başına işçi; in/out: seviye başına tur başına; c: yapım maliyeti (seviye ile katlanır) */
const BLD={
  konak:{ad:'Lord Konağı',i:'castle',cat:'mil',slot:'-',w:{},in:{},out:{},c:{altin:150,tas:60,odun:30},d:'Şehrin kalbi. Her seviye vergiyi %8 artırır, 10 soylu ve 120 kişilik yer ekler.',max:3},
  ev:{ad:'Evler',i:'family-house',cat:'home',slot:'ic',w:{},in:{},out:{},c:{altin:20,odun:30,tas:10},d:'Her seviye 90 kişilik yer.',house:90,max:3},
  tarla:{ad:'Buğday Tarlası',i:'wheat',cat:'food',slot:'tarla',w:{koylu:80},in:{},out:{tahil:32},c:{altin:20,odun:15},d:'Buğday yetiştirir. Yazın bol, kışın az verir.',seasonal:1,max:3},
  bag:{ad:'Bağ',i:'grapes',cat:'food',slot:'tarla',w:{koylu:50},in:{},out:{sarap:7},c:{altin:60,odun:20},d:'Üzümden şarap yapar. Soylular ve tüccarlar şarap ister.',seasonal:1,max:3},
  agil:{ad:'Koyun Ağılı',i:'sheep',cat:'food',slot:'dis',w:{koylu:25},in:{},out:{yun:9},c:{altin:30,odun:20},d:'Yün verir; dokumacı yünü kumaşa çevirir.',max:3},
  oduncu:{ad:'Oduncu',i:'wood-axe',cat:'ind',slot:'orman',w:{koylu:30},in:{},out:{odun:16},c:{altin:20},d:'Ormandan odun keser.',max:3},
  tasocagi:{ad:'Taş Ocağı',i:'stone-pile',cat:'ind',slot:'dag',w:{koylu:30},in:{},out:{tas:16},c:{altin:30,odun:20},d:'Sur ve bina için taş çıkarır.',max:3},
  maden:{ad:'Demir Madeni',i:'mining',cat:'ind',slot:'dag',w:{koylu:40},in:{},out:{demir:9},c:{altin:60,odun:30},d:'Dağdan demir cevheri çıkarır.',max:3},
  balikci:{ad:'Balıkçı',i:'fishing-net',cat:'food',slot:'nehir',w:{koylu:25},in:{},out:{balik:15},c:{altin:25,odun:20},d:'Nehirden balık tutar. Balık ekmek gibi karın doyurur.',max:3},
  degirmen:{ad:'Değirmen',i:'windmill',cat:'food',slot:'ic',w:{koylu:10},in:{tahil:24},out:{un:24},c:{altin:40,odun:30,tas:10},d:'Buğdayı una çevirir.',max:3},
  firin:{ad:'Fırın',i:'bread',cat:'food',slot:'ic',w:{zanaat:10},in:{un:16},out:{ekmek:40},c:{altin:40,odun:20,tas:15},d:'Unu ekmeğe çevirir. Halkın temel yiyeceği.',max:3},
  biraevi:{ad:'Bira Evi',i:'beer-stein',cat:'food',slot:'ic',w:{zanaat:10},in:{tahil:10},out:{bira:10},c:{altin:45,odun:25},d:'Buğdaydan bira yapar. Köylü ve zanaatkâr bira ister.',max:3},
  demirci:{ad:'Demirci',i:'anvil',cat:'ind',slot:'ic',w:{zanaat:10},in:{demir:4,odun:2},out:{silah:4},c:{altin:60,odun:20,tas:20},d:'Demirden silah döver. Asker yazmak için silah gerekir; silah iyi de satar.',max:3},
  dokumaci:{ad:'Dokumacı',i:'spinning-wheel',cat:'ind',slot:'ic',w:{zanaat:10},in:{yun:6},out:{kumas:4},c:{altin:55,odun:25},d:'Yünü kumaşa çevirir. Kumaş pahalı bir maldır.',max:3},
  pazar:{ad:'Pazar Yeri',i:'shop',cat:'trade',slot:'ic',w:{tuccar:15},in:{},out:{},c:{altin:70,odun:30,tas:20},d:'Her seviye kervan kapasitesini 40 artırır ve tur başına 5 altın getirir.',max:3},
  kilise:{ad:'Kilise',i:'church',cat:'faith',slot:'ic',w:{din:10},in:{},out:{},c:{altin:80,tas:40},d:'Din adamlarını tutar; köylüleri yatıştırır, isyan riskini azaltır.',max:3},
  ambar:{ad:'Ambar',i:'granary',cat:'home',slot:'ic',w:{},in:{},out:{},c:{altin:40,odun:40},d:'Her seviye depo sınırını 150 artırır ve yiyeceğin bozulmasını azaltır.',max:3},
  kisla:{ad:'Kışla',i:'barracks-tent',cat:'mil',slot:'dis',w:{},in:{},out:{},c:{altin:60,odun:30,tas:20},d:'Asker yazar. Seviye 2 atlı birlikleri açar; her seviye tur başına 40 asker yazma hakkı.',max:3},
  kule:{ad:'Gözcü Kulesi',i:'watchtower',cat:'mil',slot:'dis',w:{},in:{},out:{},c:{altin:50,tas:40},d:'Haydutları uzak tutar, kuşatmada savunmayı artırır.',max:3},
  sur:{ad:'Surlar',i:'stone-wall',cat:'mil',slot:'-',w:{},in:{},out:{},c:{altin:120,tas:120},d:'Kuşatmaya dayanma gücü. Her seviye düşmanın kuşatmasını yavaşlatır.',max:3}};
const CATC={food:'#6f9a3a',ind:'#7d7f86',trade:'#c99a2e',faith:'#4f78a8',mil:'#a8443a',home:'#9a6a3c'};
const CATN={food:'Yiyecek',ind:'Zanaat',trade:'Ticaret',faith:'İnanç',mil:'Askerî',home:'Konut'};
const SEASON_YIELD=[.8,1.35,1.15,.25];
const SLOTN={ic:'sur içi',tarla:'tarla',orman:'orman',dag:'dağ',nehir:'nehir kıyısı',dis:'sur dışı'};
/* şehir arsaları: [x,y,slot] — 0 konak, son: sur kapısı */
const PLOTS=[[500,300,'konak'],[400,230,'ic'],[600,215,'ic'],[395,375,'ic'],[610,380,'ic'],[500,445,'ic'],[300,300,'ic'],[700,300,'ic'],[500,165,'ic'],[640,470,'ic'],[355,460,'ic'],[690,240,'ic'],
  [150,470,'tarla'],[150,330,'tarla'],[290,572,'tarla'],[90,175,'orman'],[205,85,'orman'],[880,150,'dag'],[780,95,'dag'],[868,525,'nehir'],[880,345,'nehir'],[445,580,'dis'],[610,580,'dis'],[745,585,'dis'],[655,70,'dis']];

/* =============== ordu =============== */
const UNIT={
  H:{ad:'Kalkanlı',i:'checked-shield',cost:{altin:25,silah:5},up:.12,d:'Kalkan Duvarı ve Genel Hücum. Okçuya karşı sağlam.'},
  M:{ad:'Mızrakçı',i:'pikeman',cost:{altin:15,silah:3},up:.08,d:'Mızrak Seddi: atlıyı durdurur. Ucuz ve sayılı.'},
  O:{ad:'Okçu',i:'bowman',cost:{altin:18,silah:2,odun:2},up:.1,d:'Ok Yağmuru: piyadeyi biçer, kalkana işlemez.'},
  A:{ad:'Atlı',i:'mounted-knight',cost:{altin:45,silah:5},up:.25,kisla:2,d:'Atlı Hücumu ve Sahte Kaçış. Okçuyu ezer, mızrağa çarpar.'}};
const UT=['H','M','O','A'];
const TERR={ova:{ad:'Ova',cav:1.15,rng:1,def:0,col:'#a9b862'},orman:{ad:'Orman',cav:.75,rng:.85,def:.05,col:'#5f8a4a'},tepe:{ad:'Tepe',cav:.85,rng:1.05,def:.1,col:'#b4a46c'},
  dag:{ad:'Dağ',cav:.7,rng:.9,def:.18,col:'#9a8f7c'},bozkir:{ad:'Bozkır',cav:1.25,rng:1,def:0,col:'#cdbb78'},kiyi:{ad:'Kıyı',cav:1,rng:1,def:0,col:'#b9c58a'}};

/* =============== dünya =============== */
const KING={
  akdere:{ad:'Kingdom of Whitebrook',kisa:'Whitebrook',renk:'#3f6fb0',em:'crown'},
  demirkaya:{ad:'Kingdom of Ironcrag',kisa:'Ironcrag',renk:'#a8443a',em:'stone-tower'},
  bozkir:{ad:'Khanate of Khanmoor',kisa:'Khanmoor',renk:'#c99a2e',em:'horse-head'},
  mavikiyi:{ad:'Republic of Bluecoast',kisa:'Bluecoast',renk:'#2a8a9a',em:'sailboat',free:1},
  tashan:{ad:'Free City of Flintgate',kisa:'Flintgate',renk:'#7a6a9a',em:'scales',free:1},
  oyuncu:{ad:'Lordship of Blackwater',kisa:'Blackwater',renk:'#2f7a6a',em:'tower-flag'}};
/* id, ad, x, y, krallık, nüfus, sur, arazi, üretim, başkent */
const CITY0=[
  [0,'Blackwater',480,330,'akdere',550,1,'ova',{}],
  [1,'Whitebrook',300,245,'akdere',2200,3,'ova',{kumas:14,sarap:6,ekmek:40},1],
  [2,'Warmspring',190,395,'akdere',900,1,'tepe',{sarap:22,tahil:20}],
  [3,'Goldsand',380,490,'akdere',1000,1,'ova',{tahil:50,bira:10}],
  [4,'Ironcrag',720,200,'demirkaya',2000,3,'dag',{demir:24,silah:12},1],
  [5,'Wolfrock',640,330,'demirkaya',900,2,'tepe',{demir:14,odun:20}],
  [6,'Frosthelm',860,110,'demirkaya',700,1,'orman',{odun:30,yun:8}],
  [7,'Stonefell',560,80,'demirkaya',800,2,'dag',{tas:30,demir:8}],
  [8,'Khanmoor',780,470,'bozkir',1800,2,'bozkir',{yun:30,kumas:8},1],
  [9,'Dustvale',900,370,'bozkir',700,1,'bozkir',{tuz:24}],
  [10,'Meadowford',610,545,'bozkir',900,1,'bozkir',{tahil:40,yun:12}],
  [11,'Bluecoast',120,180,'mavikiyi',1600,2,'kiyi',{tuz:20,balik:40,kumas:12,sarap:6}],
  [12,'Flintgate',470,150,'tashan',1000,2,'tepe',{tas:20,silah:8,bira:10}]];
const ROADS=[[0,1],[1,2],[1,11],[1,12],[2,3],[2,11],[3,0],[3,10],[0,5],[0,12],[12,4],[12,7],[7,4],[4,6],[4,5],[5,8],[5,10],[8,9],[8,10],[6,9]];
/* 100 kişi başına tur başına şehir tüketimi */
const CCONS={ekmek:.7,tahil:.5,balik:.3,bira:.3,kumas:.2,sarap:.15,tuz:.12,odun:.3,demir:.05,silah:.05,tas:.1,yun:.05};
const NAMES=['Aldric','Cedric','Edmund','Godwin','Hugh','Roland','Walter','Geoffrey','Baldwin','Conrad','Gilbert','Ralph','Simon','Tristan','Leofric','Wulfric','Ansel','Drogo','Gareth','Oswin','Rowena','Matilda','Edith','Beatrice','Cecily','Alys','Joan','Margery','Gwen','Avice','Emma','Hilda','Elena','Adela','Bryony','Ysolde','Mabel','Petra','Wynne','Lettice'];
const FEMN=new Set([...NAMES.slice(20),'Maud','Elinor','Isolde','Ysolde','Agnes','Rosalind']);const hv=(w,suf)=>/[eiöü][^aeıioöuü]*$/.test(w)?suf.replace(/ı/g,'i').replace(/a/g,'e').replace(/u/g,'ü').replace(/o/g,'ö'):suf;const fem=n=>FEMN.has(String(n).replace(/ II$/,''));
const TRAITS={
  cesur:{ad:'Cesur',d:'Savaşta moral +10.'},kurnaz:{ad:'Kurnaz',d:'Diplomasi kabul şansı +10.'},comert:{ad:'Cömert',d:'Hediyeler daha etkili; soylular sever.'},
  cimri:{ad:'Cimri',d:'Vergi +%8, soylular hoşlanmaz.'},dindar:{ad:'Dindar',d:'Din adamları ve köylüler daha memnun.'},hirsli:{ad:'Hırslı',d:'Ün kazancı +%25, kral şüphelenir.'},
  sabirli:{ad:'Sabırlı',d:'Kuşatmalar daha hızlı ilerler.'},saglikli:{ad:'Sağlıklı',d:'Daha uzun yaşar.'},hastalikli:{ad:'Hastalıklı',d:'Ölüm riski yüksek.'},adil:{ad:'Adil',d:'Halk memnuniyeti +3.'}};
const BACK={
  tuccar:{ad:'Tüccar soyundan',i:'coins',d:'Ticaret +3. Pazarı iyi bilirsin.',sk:{tic:3},tr:'kurnaz',gold:100},
  sovalye:{ad:'Şövalye',i:'mounted-knight',d:'Savaş +3. Ordun 20 atlıyla başlar.',sk:{sav:3},tr:'cesur',army:{A:20}},
  diplomat:{ad:'Saray çocuğu',i:'scroll-unfurled',d:'Diplomasi +3. Kral seni tanır, gözünde başlarsın.',sk:{dip:3},tr:'comert',fav:20},
  yonetici:{ad:'Kâhya',i:'quill-ink',d:'Yönetim +3. Şehrin daha verimli işler.',sk:{yon:3},tr:'adil',pop:40}};
const SKN={yon:'Yönetim',dip:'Diplomasi',sav:'Savaş',tic:'Ticaret'};
const SKI={yon:'quill-ink',dip:'scroll-unfurled',sav:'crossed-swords',tic:'two-coins'};
const MIX={akdere:{H:.3,M:.3,O:.25,A:.15},demirkaya:{H:.4,M:.3,O:.18,A:.12},bozkir:{H:.15,M:.2,O:.25,A:.4},mavikiyi:{H:.35,M:.3,O:.3,A:.05},tashan:{H:.4,M:.3,O:.25,A:.05},oyuncu:{H:.3,M:.3,O:.25,A:.15}};
const REALMS=['akdere','demirkaya','bozkir'];
