/* =============== çekirdek: durum, rastgelelik, ay sonu =============== */
let G=null;
/* tohumlu rastgelelik (mulberry32); durum G.rs'de saklanır, kayıtla birlikte sürer */
function R(){let t=(G.rs=(G.rs+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
const RI=(a,b)=>a+Math.floor(R()*(b-a+1));
const pick=a=>a[Math.floor(R()*a.length)];
const kis=(v,a,b)=>Math.max(a,Math.min(b,v));
const f0=n=>Math.round(n).toLocaleString('tr-TR');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tarih=(t=G.ay)=>`${AYLAR[t%12]} ${YIL0+Math.floor(t/12)}`;

/* Türkçe ek: özel adın son sesine göre (İngilizce yazılışlar için düzeltmelerle). t: 'in' (ilgi), 'a' (yönelme), 'dan' (ayrılma) */
const EK_SES={Varrow:'u',Carrow:'u',Krallığı:'ı+',Ordası:'ı+',Hugh:'u',Isolde:'e'};
function ek(s,t){const w=String(s).trim().split(/\s+/).pop().replace(/[()]/g,'');let o=EK_SES[w],son,iyelik=false;
  if(o){son=o[0];iyelik=o[1]==='+'}else{const m=w.toLowerCase().match(/[aeıioöuü](?=[^aeıioöuü]*$)/);son=m?m[0]:'e'}
  const sesli=!o&&/[aeıioöuü]$/i.test(w),ince='eiöü'.includes(son),yuv='ouöü'.includes(son),sert=/[pçtkfhsşc]$/i.test(w)&&!sesli&&!iyelik;
  const ap=iyelik?'':"'";
  if(t==='in'){const v=yuv?(ince?'ü':'u'):(ince?'i':'ı');return s+ap+(iyelik||sesli?'n':'')+v+'n'}
  if(t==='i'){const v=yuv?(ince?'ü':'u'):(ince?'i':'ı');return s+ap+(iyelik?'n':sesli?'y':'')+v}
  if(t==='a'){const v=ince?'e':'a';return s+ap+(iyelik?'n':sesli?'y':'')+v}
  const v=ince?'e':'a';return s+ap+(iyelik?'n':'')+(sert?'t':'d')+v+'n'}

function yeniOyun(o){
  const tohum=o.tohum??(Date.now()%1e9);
  G={rs:tohum|0};const _g={v:2,surum:SURUM,rs:0,tohum,ay:0,son:null,log:[],bayrak:{},pencere:0,
    ben:{ad:o.ad||'Rowan',hane:o.hane||'Merrow',renk:o.renk||RENKLER[0],arma:o.arma||ARMALAR[0],koltuk:o.koltuk||'hazinedar',
      altin:250,nufuz:6,goz:45,sohret:30,suphe:5,ep:3,sirlar:[],asker:20,orduSad:10,destek:null,sozler:[],gecmis:[]},
    kral:{...SARAY.kral,iliski:40},
    varisler:SARAY.varisler.map(v=>({...v,sag:true,iliski:RI(-5,15)})),
    diyar:{hazine:900,borc:300,ordu:90,huzur:62,inanc:55,vergi:.15,kale:0},
    haneler:Object.fromEntries(TAC_HANELERI.map(k=>[k,{...HANELER[k],destek:RI(0,15)}])),
    komsu:krallikKur(),hizmet:null,
    savaslar:[],gundem:[],kisi:{},koltuk:{}};
  _g.rs=G.rs;G=_g;
  for(const p of KISILER)G.kisi[p.id]={...p,iliski:RI(-15,15),kin:0,sag:true,koltuk:null,sirBilinen:[],sirAday:[...SIR_ADAY[p.id]],sirOyuncu:0,hedef:null};
  // koltuklara atama: oyuncunun koltuğu hariç
  const kul=new Set();
  for(const k of KOLTUKLAR){if(k===G.ben.koltuk){G.koltuk[k]='ben';continue}
    const id=YATKIN[k].find(x=>!kul.has(x));kul.add(id);G.koltuk[k]=id;G.kisi[id].koltuk=k}
  // birkaç başlangıç rekabeti ve dostluğu
  for(const p of Object.values(G.kisi)){p.rakip=pick(Object.keys(G.kisi).filter(x=>x!==p.id));}
  G.kisi.cedric.hedef='muhurdar';
  // oyuncunun koltuğunu bekleyen aday ona diş biler
  const kiskanc=G.kisi[YATKIN[G.ben.koltuk][0]];kiskanc.rakip='ben';kiskanc.iliski=-20;
  gunluk(`${tarih()}: ${G.ben.ad} ${G.ben.hane}, ${KOLTUK[G.ben.koltuk].ad} olarak konseye girdi.`);
  gundemKur();
  return G;
}

const uyeler=()=>KOLTUKLAR.map(k=>G.koltuk[k]).filter(Boolean);
const kisi=id=>id==='ben'?null:G.kisi[id];
const kimAd=id=>id==='ben'?`${G.ben.ad} (sen)`:G.kisi[id]?G.kisi[id].ad:id;
const koltukAd=id=>{for(const k of KOLTUKLAR)if(G.koltuk[k]===id)return KOLTUK[k].ad;return null};
const benMuhurdar=()=>G.ben.koltuk==='muhurdar';
const varis=()=>G.varisler.find(v=>v.sag);
function gunluk(s){G.log.unshift(`${tarih()} · ${s}`);if(G.log.length>200)G.log.length=200}
function ekle(k,v){const b=G.ben;b[k]=k==='altin'||k==='nufuz'||k==='asker'?Math.max(0,b[k]+v):kis(b[k]+v,0,100)}
function iliski(id,v){if(id==='kral'){G.kral.iliski=kis(G.kral.iliski+v,-100,100);return}const p=G.kisi[id];if(p)p.iliski=kis(p.iliski+v,-100,100)}

/* aylık gelir ve gider */
function hazineAkisi(){const d=G.diyar;
  const gelir=100+d.vergi*1300*(0.5+d.huzur/200)-(G.bayrak.ambargo>G.ay?120:0)+tacPayi();
  const gider=d.ordu*1.6+d.borc*.02+G.savaslar.reduce((s,w)=>s+[0,60,140][w.odenek],0)+Math.max(0,(d.hazine-1000)*.1);
  return{gelir,gider,net:gelir-gider}}

function aySonu(){
  if(G.son)return;
  const rapor=[];const d=G.diyar,b=G.ben;
  // oylama
  oylamalar(rapor);
  istekKontrol(rapor);
  // hazine
  const h=hazineAkisi();d.hazine+=h.net;
  if(d.hazine<0){d.huzur=kis(d.huzur-4,0,100);d.ordu=Math.max(10,d.ordu-4);rapor.push('Hazine boş: askerlere ödeme yapılamadı, huzur düşüyor.')}
  // huzur kayması
  const hedef=62-(d.vergi-.15)*150+(d.inanc-55)*.2-(G.savaslar.length?6:0);
  d.huzur=kis(d.huzur+(hedef-d.huzur)*.12+(R()-.5)*3,0,100);
  // savaşlar
  savasAyi(rapor);
  // kral ve varisler
  kralAyi(rapor);
  // yapay zekâ üyeler
  yzAyi(rapor);
  // komşular
  komsuAyi(rapor);
  hizmetAyi(rapor);
  // oyuncu
  b.nufuz=Math.min(30,b.nufuz+nufuzGeliri());
  if(b.koltuk)b.altin+=benMuhurdar()?20:12; // koltuk ödeneği
  b.suphe=kis(b.suphe-1.5,0,100);
  b.goz=kis(b.goz+(50-b.goz)*.02,0,100);
  for(const p of Object.values(G.kisi)){p.iliski*=.98;p.kin=Math.max(0,p.kin-.5)}
  G.ay++;
  b.ep=benMuhurdar()?4:3;
  G.pencere=0;
  sonKontrol(rapor);
  if(!G.son){gundemKur();const e=G.hizmet&&G.hizmet.istek;istekKur();const y=G.hizmet&&G.hizmet.istek;if(y&&y!==e)rapor.push(`📜 ${G.komsu[G.hizmet.k].huk.ad} bir şey istiyor: ${istekMetni(y)}`)}
  return rapor;
}
/* bağlı krallıklardan gelen Taç payı ve kayıplar */
const tacPayi=()=>{let v=0;const d=G.diyar;for(const k of KRALLIKLAR){const kr=G.komsu[k];if(!kr)continue;if(!kr.bagli){v-=30;continue}v+=(kr.vergi||0)*25;if(kr.ozerk)v-=30;if(kr.muaf)v-=40}
  return v-(d.tekel?60:0)-(d.toprakKaybi?40:0)};
const birlikMi=()=>bagliler().length>=6&&KRALLIKLAR.filter(k=>G.komsu[k].tamam).length<=1&&G.ben.goz>=60&&!G.komsu.varrow.tamam&&!G.komsu.thornwick.tamam&&G.ben.goz>=55&&(!G.hizmet||G.hizmet.tur!=='acik');
const nufuzGeliri=()=>2+(benMuhurdar()?3:0)+Math.floor(G.ben.goz/30)+Math.floor(G.ben.sohret/40);

/* kral yaşlanır; ölünce veraset */
function kralAyi(rapor){const k=G.kral;
  if(G.ay%12===11){k.yas++;for(const v of G.varisler)v.yas++}
  const dus=R()<.25?RI(1,4):R()<.5?1:0;k.saglik=kis(k.saglik-dus-(k.yas>65?.4:0)+(R()<.08?3:0),0,100);
  if(k.saglik<=0)verasetAc(rapor,`${k.ad} öldü.`);
}

function verasetAc(rapor,neden){
  gunluk(neden);rapor.push(neden);
  const v=varis();const b=G.ben;
  if(!v){secim(rapor);return}
  // tahta kim çıkar
  if(b.destek&&b.destek!==v.id&&G.bayrak.desteklenen){/* desteklediğin varis sıradaki değil: belki tahtı onun için ele geçirmek gerekir, şimdilik sıradaki çıkar */}
  if(benMuhurdar()&&v.yas<16){G.son={tur:'naip',baslik:'Naip',m:`${v.ad} ${v.yas} yaşında tahta çıktı. Mühürdar olarak krallığı onun adına sen yöneteceksin. Taç onun başında, ama mühür senin elinde.`};return}
  if(benMuhurdar()&&b.destek===v.id){G.son={tur:'yapici',baslik:'Kral yapıcı',m:`Desteklediğin ${v.ad} tahta çıktı ve ilk işi seni Mühürdar olarak onaylamak oldu. Yüce Taç'ın kaderi artık senin öğütlerinle yazılacak.`};return}
  // yeni kral: oyun sürer
  const eski=G.kral;
  G.kral={ad:v.ad.replace(/^Prens(es)? /,'')+(v.id==='maud'?' (Kraliçe)':''),yas:v.yas,saglik:kis(90-Math.max(0,v.yas-40),40,95),iliski:v.iliski,varisId:v.id};
  v.sag=false;v.tahtta=true;
  b.goz=kis(40+v.iliski*.5+(b.destek===v.id?20:0),0,100);
  rapor.push(`${v.ad} tahta çıktı. Yeni hükümdarın sana bakışı: ${b.goz>60?'sıcak':b.goz>35?'temkinli':'soğuk'}.`);
  gunluk(`${v.ad} tahta çıktı.`);
  if(!G.varisler.some(x=>x.sag))G.varisler.push({id:'kuzen',ad:'Lord Hugh Varrow',yas:28,huy:'Varrow kanından uzak bir kuzen.',sag:true,iliski:G.kisi.hugh?G.kisi.hugh.iliski:0});
  void eski;
}

/* varis kalmadıysa konsey ve haneler yeni kralı seçer */
function secim(rapor){
  const b=G.ben;
  const benP=b.sohret*1.2+b.goz*.5+Object.values(G.haneler).reduce((s,h)=>s+h.destek,0)*.6+KRALLIKLAR.reduce((s,k)=>s+Math.max(0,G.komsu[k].sana),0)*.3+(benMuhurdar()?20:0)+uyeler().filter(id=>id!=='ben'&&G.kisi[id].iliski>30).length*8;
  const vr=G.komsu.varrow;const rakipP=50+(vr.bagli?vr.ordu*.5:0)+vr.ilerleme*.3;
  rapor.push(`Taht boş. Konsey, haneler ve krallar yeni hükümdarı seçmek için toplandı. (Senin desteğin ≈${f0(benP)}, en güçlü rakibin ≈${f0(rakipP)})`);
  if(benP>=rakipP)G.son={tur:'tac',baslik:'Taç',m:`Varissiz kalan Yüce Taç'ta konsey ve krallar seni seçti. ${b.ad} ${b.hane}, Highmarch'ta taç giydi.`};
  else G.son={tur:'yenilgi',baslik:'Yeni hanedan',m:`Yüce Taht ${vr.huk.ad} ile yeni bir hanedana geçti. İlk işi eski konseyi dağıtmak oldu; sen de malikânene çekildin.`};
}

function sonKontrol(rapor){const b=G.ben,d=G.diyar;
  if(G.son)return;
  if(b.suphe>=100){G.son={tur:'idam',baslik:'Zindan',m:'Şüpheler kanıta dönüştü. Muhafızlar gece kapını çaldı; davan kısa sürdü.'};return}
  if(!Object.values(G.koltuk).includes('ben')){G.son={tur:'surgun',baslik:'Sürgün',m:'Konseydeki koltuğunu kaybettin. Saray kapıları sana kapandı; haneni de alıp sürgüne gittin.'};return}
  if(G.bayrak.baskentDustu){G.son={tur:'dusus',baslik:'Highmarch düştü',m:'Düşman orduları başkente girdi. Yüce Taç artık yok; konsey de onunla birlikte dağıldı.'};return}
  if(kopanlar().length>=3){G.son={tur:'parcalanma',baslik:'Parçalanma',m:`${kopanlar().map(k=>G.komsu[k].k).join(', ')} Yüce Taç'tan koptu. Highmarch artık birkaç vadinin efendisi; konsey bir gölgeye dönüştü.`};return}
  if(G.ay>=144&&birlikMi()){G.son={tur:'birlik',baslik:'Birliğin bekçisi',m:`On iki yıl boyunca altı krallığı tek tacın altında tuttun. Hiçbir hırs Yüce Taht'ı sarsamadı; tarihçeler ${b.ad} ${ek(b.hane,'i')} birliğin bekçisi diye anacak.`};return}
  if(G.ay>=144){G.son={tur:'hizmet',baslik:'Uzun hizmet',m:`On iki yıl konseyde kaldın. ${benMuhurdar()?'Mühürdar olarak':KOLTUK[b.koltuk].ad+' olarak'} adın tarihçelere yazıldı.`};return}
  void rapor;void d;
}

/* puan: son ekranı için */
function puan(){const b=G.ben;const s={tac:1000,birlik:900,naip:800,efendi:750,yapici:700,ayrilik:600,hizmet:300,parcalanma:0,yenilgi:0,surgun:0,idam:0,dusus:0}[G.son?G.son.tur:'hizmet']||0;
  return Math.round(s+b.sohret*3+b.goz*2+(benMuhurdar()?150:0)+G.ay*2+b.altin/10)}

/* kayıt */
/* kayıt: tarayıcı deposu (varsa) + bellek kopyası; bulut.js bunu claude.ai hesabına da yazar */
let KAYIT_BELLEK=null;
const yerelOku=()=>{try{return localStorage.getItem(KAYIT)}catch(e){return null}};
const yerelYaz=s=>{try{if(s==null)localStorage.removeItem(KAYIT);else localStorage.setItem(KAYIT,s);return true}catch(e){return false}};
function kaydet(){G.kayitT=Date.now();const s=JSON.stringify(G);KAYIT_BELLEK=s;yerelYaz(s)}
function kayitSil(){KAYIT_BELLEK=null;yerelYaz(null)}
function yukle(){try{const s=yerelOku()||KAYIT_BELLEK;if(!s)return null;const g=JSON.parse(s);if(!g)return null;if(g.v===1)gocV2(g);if(g.v!==2)return null;return g}catch(e){return null}}
