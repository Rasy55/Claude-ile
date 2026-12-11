/* =============== 0.8: kızışan dünya — gerilim ve perdeler, zincir olaylar, yükselenler, taht kavgası, Gullhaven =============== */

/* ---- gerilim ve perde ---- */
const PERDE={1:{ad:'Perde I',alt:'Barış',i:'dove'},2:{ad:'Perde II',alt:'Çatlaklar',i:'spider-web'},3:{ad:'Perde III',alt:'Fırtına',i:'crossed-swords'}};
const gerilimAl=()=>{if(G.gerilim==null)G.gerilim=Math.min(60,G.ay*1.4);return G.gerilim};
const perde=()=>{if(!G)return 1;const g=gerilimAl();return G.ay<12?1:g<35?1:g<70?2:3};
function gerilim(v){G.gerilim=kis(gerilimAl()+v,0,100)}
function gerilimAyi(){const d=G.diyar;
  let v=2.1+G.savaslar.length*1.5+(G.kral.saglik<40?1:0)+(d.huzur<40?1:0)-(d.huzur>70?.8:0)+kopanlar().length*.8;
  gerilim(v)}

/* ---- zincir olaylar ---- */
function zincirEkle(id,a,b,v){G.zincir=G.zincir||[];G.zincir.push({id,ay:G.ay+RI(a,b),v:v||null})}
const zincirde=id=>(G.zincir||[]).some(z=>z.id===id);

/* ---- yükselenler: oyun sırasında saraya giren yeni yüzler ---- */
const YUKSELEN=[
  {id:'wystan',ad:'Wystan Mallory',hane:'kestrel',yas:41,hirs:70,sadakat:45,acgoz:75,zeka:70,hizip:'baris',sac:1,yatkin:'hazinedar',tip:'Highmarch tüccar loncasının başı',sir:['zimmet','borc']},
  {id:'ivetta',ad:'Ivetta Crane',hane:'ashcombe',yas:26,hirs:82,sadakat:40,acgoz:45,zeka:85,hizip:'taht',sac:3,kadin:1,yatkin:'gozcu',tip:'Ashcombe\'un parlak genç soylusu',sir:['ihanet','ask']},
  {id:'anselm',ad:'Kardeş Anselm',hane:'pell',yas:44,hirs:66,sadakat:50,acgoz:30,zeka:70,hizip:'baris',sac:4,din:1,yatkin:'basrahip',tip:'Yoksul halkın sevdiği gezgin vaiz',sir:['kafir','zimmet']},
  {id:'roderick',ad:'Roderick Thorne',hane:'dunmere',yas:37,hirs:76,sadakat:55,acgoz:40,zeka:55,hizip:'savas',sac:0,yatkin:'serdar',tip:'Sınırda nam salmış şövalye',sir:['cinayet','borc']},
  {id:'mirelle',ad:'Mirelle Saltash',hane:'saltmere',yas:45,hirs:70,sadakat:30,acgoz:80,zeka:82,hizip:'baris',sac:5,kadin:1,yatkin:'hazinedar',tip:'Saltmere bankasının Highmarch temsilcisi',sir:['ihanet','borc']},
  {id:'jory',ad:'Jory Ashdown',hane:'pell',yas:34,hirs:70,sadakat:60,acgoz:30,zeka:66,hizip:'baris',sac:2,yatkin:'kadi',tip:'Aşağı şehrin halk sözcüsü',sir:['ask','cinayet']},
  {id:'gwenna',ad:'Leydi Gwenna Varrow',hane:'varrow',yas:30,hirs:86,sadakat:25,acgoz:50,zeka:80,hizip:'varrow',sac:1,kadin:1,yatkin:'muhurdar',tip:'Varrow kanının en keskin dili',sir:['ihanet','ask']},
  {id:'halvard',ad:'Halvard Ostby',hane:'thornwick',yas:42,hirs:72,sadakat:35,acgoz:70,zeka:50,hizip:'savas',sac:3,yatkin:'serdar',tip:'Thornwick\'li paralı asker yüzbaşısı',sir:['cinayet','ihanet']},
  {id:'petronel',ad:'Rahibe Petronel',hane:'kestrel',yas:52,hirs:62,sadakat:60,acgoz:35,zeka:76,hizip:'taht',sac:4,kadin:1,din:1,yatkin:'basrahip',tip:'Kandil manastırının sert başrahibesi',sir:['kafir','ask']},
  {id:'edwin',ad:'Edwin Fairleigh',hane:'ashcombe',yas:48,hirs:60,sadakat:65,acgoz:45,zeka:80,hizip:'taht',sac:2,yatkin:'kadi',tip:'Yasa kitaplarını ezbere bilen yazman',sir:['zimmet','ask']},
  {id:'tamsin',ad:'Tamsin Hale',hane:'carrow',yas:31,hirs:76,sadakat:30,acgoz:55,zeka:82,hizip:'savas',sac:0,kadin:1,yatkin:'gozcu',tip:'Carrow sarayından gelen sessiz misafir',sir:['ihanet','cinayet']},
  {id:'aldred',ad:'Aldred Fenn',hane:'dunmere',yas:29,hirs:80,sadakat:45,acgoz:50,zeka:66,hizip:'savas',sac:5,yatkin:'muhurdar',tip:'Yaşlı bir lordun tanınmış piç oğlu',sir:['borc','ask']}
];
Object.assign(SIR_DETAY,{
  wystan_zimmet:'lonca sandığını kendi gemilerinin sigortasına harcıyor',wystan_borc:'Saltmere bankasına gemilerini ipotek etmiş',
  ivetta_ihanet:'Ashcombe kraliçesine konseyden haftalık mektup yazıyor',ivetta_ask:'evli bir Kestrel lorduyla gizlice görüşüyor',
  anselm_kafir:'vaazlarında Kandil\'in kitaplarında olmayan bir peygamberden söz ediyor',anselm_zimmet:'yoksullar için toplanan sadakanın yarısını saklıyor',
  roderick_cinayet:'teslim olmuş Thornwick askerlerini kılıçtan geçirtmiş',roderick_borc:'zırhını ve atını borçla almış, ödeyemiyor',
  mirelle_ihanet:'Taç\'ın borç defterlerini Saltmere kralına kopyalatıyor',mirelle_borc:'bankanın kasasından kendi açığını kapatmış',
  jory_ask:'Kadı\'nın kızıyla gizlice nişanlanmış',jory_cinayet:'bir isyanda bir zabitin öldürülmesini görmezden gelmiş',
  gwenna_ihanet:'Varrow kralına Highmarch kapılarının nöbet saatlerini yolluyor',gwenna_ask:'kralın bir yeğeniyle mektuplaşıyor',
  halvard_cinayet:'eski efendisini savaşta arkadan vurmuş',halvard_ihanet:'Thornwick kraliçesinden hâlâ maaş alıyor',
  petronel_kafir:'manastırın mahzeninde eski tanrıların sunağını saklıyor',petronel_ask:'gençliğinde bir prensten çocuk doğurmuş',
  edwin_zimmet:'dava harçlarından bir payı kendine ayırıyor',edwin_ask:'bir dul tüccarın vasiyetini onun lehine yazmış',
  tamsin_ihanet:'Carrow kralının gözü kulağı olarak gönderilmiş',tamsin_cinayet:'Highmarch\'a gelmeden önce bir elçiyi zehirlemiş',
  aldred_borc:'babasının mirasını beklerken tefecilere borçlanmış',aldred_ask:'üvey kız kardeşinin nişanlısıyla ilişki yaşıyor'});

function yukselenEkle(y,hami){if(!y||G.kisi[y.id])return null;
  const p={...y,iliski:RI(-5,10),kin:0,sag:true,koltuk:null,sirBilinen:[],sirAday:[...y.sir],sirOyuncu:0,hedef:null,yeni:1,guc:RI(25,40),gelisAy:G.ay,hami:hami||null,rakip:null};
  delete p.sir;G.kisi[p.id]=p;gunluk(`${p.ad} (${p.tip}) Highmarch sarayına girdi.`);return p}
const yukselenAday=()=>YUKSELEN.filter(y=>!G.kisi[y.id]);
const yukselenler=()=>Object.values(G.kisi).filter(p=>p.yeni&&p.sag);
/* her ay güç biriktirirler; koltuktakiler biriktirmez */
function yukselenAyi(){for(const p of yukselenler()){if(p.koltuk){p.guc=Math.min(p.guc,60);continue}
  p.guc=kis(p.guc+p.hirs/28+(p.hami==='ben'?1.2:0)+(p.hami&&p.hami!=='ben'&&G.kisi[p.hami]&&G.kisi[p.hami].koltuk?.8:0)+R()*1.5,0,140)}}
/* hedef koltuk: yatkın olduğu koltuk */
const gozdekiKoltuk=p=>p.yatkin;

/* ---- konsey kendiliğinden değişir: yaşlılar çekilir ---- */
function emekliAyi(rapor){for(const k of KOLTUKLAR){const id=G.koltuk[k];if(!id||id==='ben'||k==='muhurdar')continue;const p=G.kisi[id];
  if(p.yas>=64&&R()<.012){p.koltuk=null;G.koltuk[k]=null;const s=`${p.ad} yaşlılığını gerekçe gösterip ${KOLTUK[k].ad} koltuğundan çekildi.`;rapor.push(s);gunluk(s);atama(k)}}}

/* ---- taht kavgası: bir krallıkta gaspçı ---- */
const GASPCI={carrow:[{ad:'Lord Wulfric Brand',kadin:0,yas:44},{ad:'Leydi Aveline Carrow',kadin:1,yas:36}],
  thornwick:[{ad:'Jarl Eskil',kadin:0,yas:39},{ad:'Leydi Sigrun',kadin:1,yas:33}],
  saltmere:[{ad:'Amiral Cassian Rook',kadin:0,yas:48},{ad:'Leydi Merewyn Saltash',kadin:1,yas:41}],
  varrow:[{ad:'Lord Garrick Varrow',kadin:0,yas:50},{ad:'Leydi Rowena Varrow',kadin:1,yas:35}],
  dunmere:[{ad:'Lord Osgar Hale',kadin:0,yas:46},{ad:'Leydi Thyra Dunmere',kadin:1,yas:32}],
  ashcombe:[{ad:'Lord Percival Ashcombe',kadin:0,yas:42},{ad:'Leydi Clemence Grey',kadin:1,yas:38}]};
const darbeAday=()=>bagliler().filter(k=>!savasta(k)&&!G.komsu[k].tamam&&!((G.bayrak.darbe||{})[k]>G.ay-24));

/* ---- Gullhaven Özgür Limanı ---- */
const LIMAN={ad:'Gullhaven Özgür Limanı',k:'Gullhaven',i:'anchor',r:'#4f8f86',d:'Saltmere\'den kopan kayalık bir ada limanı. Kralı yok; tüccar konseyi yönetir.'};
const limanVar=()=>G.liman&&G.liman.durum===1;

/* ---- aylık işler ---- */
{const _f=aySonu;aySonu=function(...a){const r=_f(...a);if(!r||G.son)return r;
  const once=perde();gerilimAyi();yukselenAyi();emekliAyi(r);
  if(limanVar()&&G.liman.pay){G.ben.altin+=15}
  const sonra=perde();if(sonra!==once){G.bayrak.perdeYeni=sonra}
  return r}}

/* ---- arayüz: gerilim özet kartında, Gullhaven krallıklar sekmesinde ---- */
{const _f=ozetCiz;ozetCiz=function(...a){_f(...a);const P=perde(),g=Math.round(gerilimAl()),o=$('ozet');if(!o)return;const k=o.querySelector('.ozet');if(!k)return;
  k.insertAdjacentHTML('beforeend',gerilimSatir())}}
const gerilimSatir=()=>{const P=perde(),g=Math.round(gerilimAl());return`<div class="satir gerilim" title="Diyarın gerilimi. Yükseldikçe olaylar sertleşir: savaşlar, hasta kral ve öfkeli halk onu besler."><span class="lb">${ic(PERDE[P].i)} ${PERDE[P].ad} · ${PERDE[P].alt}</span><b>gerilim ${g}</b></div>${cubuk(g,100,P===3?'kotu':'')}`};
{const _f=diyarHTML;diyarHTML=function(...a){return`<div class="kart">${gerilimSatir()}<p class="alt">${['','Diyar sakin; ama her savaş, her hastalık ve her öfkeli kalabalık gerilimi artırır.','Barış çatlıyor: olaylar sertleşiyor, darbeler ve salgınlar çıkabilir.','Fırtına: suikastlar, isyanlar ve akınlar her ay kapıda.'][perde()]}</p></div>`+_f(...a)}}
{const _f=krallikHTML;krallikHTML=function(...a){let o=_f(...a);
  if(G.liman&&G.liman.durum){const L=G.liman;o+=`<div class="kart"><h3>${ic(LIMAN.i)} ${LIMAN.ad}</h3><p class="alt">${LIMAN.d}</p><div class="satir"><span class="lb">Durum</span><b>${L.durum===1?(L.tanindi?'Taç tarafından tanındı':'Tanınmadı'):'Saltmere\'ye geri döndü'}</b></div>${L.pay&&L.durum===1?`<div class="satir"><span class="lb">Gizli payın</span><b>+15 altın/ay</b></div>`:''}</div>`}
  return o}}
