/* =============== konsey: önergeler, lobi, oylama, atama =============== */
const hz=(p,h)=>p.hizip===h;
const orduOran=k=>G.diyar.ordu/Math.max(1,G.komsu[k].ordu);
const savasta=k=>G.savaslar.find(w=>w.dusman===k);

/* önerge türleri. eg(p,m): bir üyenin eğilimi (+ evet, − hayır) */
const ONERGE={
  vergi_art:{yetki:['hazinedar','muhurdar'],uygun:()=>G.diyar.vergi<.3,
    b:()=>'Vergileri artır',d:()=>`Vergi %${Math.round(G.diyar.vergi*100)} → %${Math.round(G.diyar.vergi*100+5)}. Hazine dolar, halk homurdanır.`,
    eg:p=>(G.diyar.hazine<400?25:G.diyar.hazine>1500?-35:-8)+(hz(p,'taht')?10:0)+(hz(p,'baris')?-5:0)-(G.diyar.huzur<40?25:0)+(p.acgoz>65?-8:0),kral:1,
    uy:()=>{G.diyar.vergi=+(G.diyar.vergi+.05).toFixed(2);G.diyar.huzur-=6}},
  vergi_az:{yetki:['hazinedar','muhurdar','basrahip'],uygun:()=>G.diyar.vergi>.1,
    b:()=>'Vergileri düşür',d:()=>`Vergi %${Math.round(G.diyar.vergi*100)} → %${Math.round(G.diyar.vergi*100-5)}. Halk rahatlar, hazine incelir.`,
    eg:p=>(G.diyar.huzur<45?25:-10)+(hz(p,'baris')?10:0)-(G.diyar.hazine<400?25:0)+(G.diyar.hazine>1500?28:0),kral:0,
    uy:()=>{G.diyar.vergi=+(G.diyar.vergi-.05).toFixed(2);G.diyar.huzur+=5;G.ben.sohret+=0}},
  borc:{yetki:['hazinedar','muhurdar'],uygun:()=>G.diyar.borc<1500,
    b:()=>'Saltmere\'den borç al',d:()=>'Hazineye 500 altın girer; borç 550 artar (ayda %2 faiz).',
    eg:p=>(G.diyar.hazine<300?30:-12)-(G.diyar.borc>800?30:0)+(p.id==='marten'?15:0),kral:0,
    uy:()=>{G.diyar.hazine+=500;G.diyar.borc+=550;G.komsu.saltmere.iliski+=5}},
  borc_ode:{yetki:['hazinedar','muhurdar'],uygun:()=>G.diyar.borc>=200&&G.diyar.hazine>=500,
    b:()=>'Borcun bir kısmını öde',d:()=>'Saltmere\'ye 400 altın ödenir; faiz azalır, Saltmere memnun kalır.',
    eg:p=>(G.diyar.borc>600?15:0)+(G.diyar.hazine>900?15:-15)+(hz(p,'baris')?5:0),kral:0,
    uy:()=>{G.diyar.hazine-=400;G.diyar.borc=Math.max(0,G.diyar.borc-400);G.komsu.saltmere.iliski+=10}},
  asker:{yetki:['serdar','muhurdar'],uygun:()=>G.diyar.hazine>=250&&G.diyar.ordu<150,
    b:()=>'Asker topla',d:()=>'Hazineden 300 altınla ordu +20 güç. Bakımı ayda ~30 altın.',
    eg:p=>(G.savaslar.length?30:0)+(hz(p,'savas')?20:0)+(hz(p,'baris')?-15:0)-(G.diyar.hazine<500?20:0)+(G.komsu.carrow.iliski<-50?10:0),kral:1,
    uy:()=>{G.diyar.hazine-=300;G.diyar.ordu+=20}},
  kale:{yetki:['serdar','muhurdar'],uygun:()=>G.diyar.kale<3&&G.diyar.hazine>=350,
    b:()=>'Sınır kalelerini onar',d:()=>'400 altın. Savunmada cephe kaybı azalır, düşman savaş açmadan önce iki kez düşünür.',
    eg:p=>(hz(p,'savas')?12:4)+(G.komsu.carrow.iliski<-40?15:0)-(G.diyar.hazine<700?25:0),kral:1,
    uy:()=>{G.diyar.hazine-=400;G.diyar.kale++}},
  savas_ilan:{yetki:['serdar','muhurdar'],hedefli:'komsu',uygun:m=>!savasta(m.k)&&G.savaslar.length===0&&!((G.bayrak['bitti_'+m.k]??-99)>G.ay-18)&&(G.komsu[m.k].dis||!G.komsu[m.k].bagli||G.komsu[m.k].iliski<-40),
    b:m=>G.komsu[m.k].bagli?`${ek(G.komsu[m.k].k,'a')} cezalandırma seferi`:`${ek(G.komsu[m.k].k,'a')} savaş ilan et`,d:m=>`Ordumuz ${f0(G.diyar.ordu)}, ${G.komsu[m.k].k} ordusu ≈${f0(G.komsu[m.k].ordu)}. Zafer ganimet ve şan getirir; yenilgi toprak kaybettirir.`,
    eg:(p,m)=>(hz(p,'savas')?30:-10)+(hz(p,'baris')?-30:0)+Math.min(1,orduOran(m.k)-1)*40+(G.komsu[m.k].iliski<-50?10:0)+(p.hane===m.k?-60:0)+(p.taraf===m.k?-40:0)+(m.k==='draskar'&&p.hane==='dunmere'?25:0),kral:0,
    uy:m=>{savasBaslat(m.k,'biz');const w=savasta(m.k);if(w&&G.komsu[m.k].bagli)w.isyan=1}},
  baris:{yetki:['muhurdar','serdar','basrahip','kadi','hazinedar','gozcu'],hedefli:'savas',uygun:m=>{const w=savasta(m.k);return!!w&&!(w.isyan&&w.hirsla&&G.komsu[m.k].hirs==='taht')},
    b:m=>`${G.komsu[m.k].k} ile barış`,d:m=>{const w=savasta(m.k);return w?`Cephe ${w.cephe>0?'+':''}${Math.round(w.cephe)}. ${w.cephe>=20?'Lehimize şartlarla: tazminat alırız.':w.cephe<=-20?'Aleyhimize şartlarla: tazminat öderiz.':'Beyaz barış: herkes yerine.'}`:''},
    eg:(p,m)=>{const w=savasta(m.k)||{cephe:0};return(w.cephe<-20?30:0)+(w.cephe>40?-25:0)+(hz(p,'baris')?25:0)+(hz(p,'savas')?-25:0)+(G.diyar.hazine<200?20:0)},kral:0,
    uy:m=>barisYap(m.k)},
  kilise:{yetki:['basrahip','muhurdar'],uygun:()=>G.diyar.hazine>=300,
    b:()=>'Kandil Kilisesi\'ne bağış',d:()=>'300 altın. İnanç +12, huzur +4.',
    eg:p=>(p.din?40:0)+(G.diyar.inanc<45?15:0)-(G.diyar.hazine<600?20:0)+(hz(p,'taht')?5:0),kral:1,
    uy:()=>{G.diyar.hazine-=300;G.diyar.inanc+=12;G.diyar.huzur+=4}},
  evlilik:{yetki:['muhurdar','basrahip','kadi'],uygun:()=>!G.bayrak.evlilik&&G.varisler.some(v=>v.id==='edmund'&&v.sag)&&!savasta('carrow'),
    b:()=>'Prens Edmund\'u Carrow prensesiyle evlendir',d:()=>'Carrow\'un Taç\'a bağlılığı +40, toprak hırsı −15. Varrow yanlıları ve savaş yanlıları sevmez.',
    eg:p=>(hz(p,'baris')?25:-5)+(hz(p,'varrow')?-15:0)+(hz(p,'savas')?-15:0)+(hz(p,'taht')?10:0),kral:1,
    uy:()=>{G.bayrak.evlilik=1;const c=G.komsu.carrow;c.iliski=kis(c.iliski+40,-100,100);ilerle('carrow',-15)}},
  el_koy:{yetki:['hazinedar','kadi','muhurdar'],uygun:()=>!G.bayrak.elkoy&&bagliMi('varrow')&&G.komsu.varrow.iliski<0&&!savasta('varrow'),
    b:()=>'Varrow\'un Taç\'taki mülklerine el koy',d:()=>'Hazineye 500 altın; Varrow öfkelenir (bağlılığı −35, hırsı +10). Ayaklanma çıkabilir.',
    eg:p=>(hz(p,'taht')?18:0)+(hz(p,'varrow')?-90:0)+(p.acgoz>60?10:0)-8,kral:1,
    uy:()=>{G.bayrak.elkoy=1;G.diyar.hazine+=500;const v=G.komsu.varrow;v.iliski=kis(v.iliski-35,-100,100);ilerle('varrow',10);if(G.kisi.cedric)G.kisi.cedric.kin+=30}},
  varis_maud:{yetki:['muhurdar','kadi','basrahip'],uygun:()=>G.varisler[0].id==='edmund'&&G.varisler[0].sag&&G.varisler[1].sag&&!G.bayrak.varisDegisti,
    b:()=>'Veraset sırasını değiştir: Maud önce',d:()=>'Prenses Maud, Edmund\'un önüne geçer. Kral bu kadar kolay razı olmaz.',
    eg:p=>(hz(p,'baris')?12:0)+(hz(p,'taht')?-12:0)+(hz(p,'savas')?-15:0)+(p.zeka>65?8:0),kral:-1,
    uy:()=>{const [e,m2]=G.varisler;G.varisler[0]=m2;G.varisler[1]=e;G.bayrak.varisDegisti=1;G.varisler.find(v=>v.id==='edmund').iliski-=20}},
  strateji:{yetki:['serdar','muhurdar'],hedefli:'savas',uygun:m=>{const w=savasta(m.k);return!!w&&!(w.isyan&&w.hirsla&&G.komsu[m.k].hirs==='taht')},
    b:m=>`${G.komsu[m.k].k} cephesinde strateji: ${STRAT[m.s].ad}`,d:m=>STRAT[m.s].d,
    eg:(p,m)=>(m.s==='savun'&&hz(p,'baris')?15:0)+((m.s==='meydan'||m.s==='kusatma')&&hz(p,'savas')?15:0),kral:0,
    uy:m=>{const w=savasta(m.k);if(w)w.strat=m.s}},
  suclama:{yetki:['kadi','muhurdar','gozcu','hazinedar','serdar','basrahip'],hedefli:'kisi',uygun:m=>m.h==='ben'?true:!!(G.kisi[m.h]&&G.kisi[m.h].koltuk),
    b:m=>`${kimAd(m.h)} koltuğundan azledilsin`,d:m=>m.kanit?`Kanıt: ${SIR[m.kanit].ad.toLocaleLowerCase('tr')} (${sirD(m.h,m.kanit)}).`:'Kanıt zayıf; söylentiye dayanıyor.',
    eg:(p,m)=>-12+(p.rakip===m.h?28:0)+(m.kanit?SIR[m.kanit].g*16:0)+(m.h==='ben'?-G.ben.sohret*.2:(G.kisi[m.h]&&G.kisi[m.h].hizip===p.hizip?-20:0)),kral:0,
    uy:m=>azlet(m.h,m.oneren)}
};
const STRAT={
  savun:{ad:'Savun',d:'Az kayıp, yavaş ilerleme. Kaleler işe yarar.'},
  akin:{ad:'Akın',d:'Düşman topraklarını yağmala: hazineye ganimet, cephede az ilerleme.'},
  meydan:{ad:'Meydan muharebesi',d:'Büyük çarpışmalar: hızlı karar, büyük kayıp, yüksek risk.'},
  kusatma:{ad:'Kuşatma',d:'Cephe +30\'u geçince zafer hızlanır; altında asker eritir.'}
};

let _mid=0;
function onergeYap(tip,oneren,ek={}){const m={id:++_mid+'-'+G.ay,tip,oneren,oyum:oneren==='ben'?'evet':null,lobi:{},sir:{},gurultu:{},...ek};if(tip==='suclama'&&m.h==='ben')m.oyum='hayir';
  for(const id of Object.keys(G.kisi))m.gurultu[id]=Math.round((R()-.5)*20);return m}
const onBaslik=m=>ONERGE[m.tip].b(m),onDetay=m=>ONERGE[m.tip].d(m);

/* bir üyenin bu önergeye eğilim puanı */
function egilim(id,m){const p=G.kisi[id];if(!p)return 0;
  if(m.oneren===id)return 99;if(m.tip==='suclama'&&m.h===id)return -99;
  if(m.sir[id])return m.sir[id];
  let e=ONERGE[m.tip].eg(p,m)+m.gurultu[id]+(m.lobi[id]||0);
  if(m.oneren==='ben'){e+=p.iliski*.35-p.kin*.3;const h=G.hizmet;if(h&&h.tur==='acik'&&(p.hane===h.k||p.taraf===h.k))e+=15}
  else if(m.oneren==='kral')e+=p.sadakat*.3-8;
  else if(G.kisi[m.oneren]){const q=G.kisi[m.oneren];e+=(p.rakip===q.id?-22:0)+(q.rakip===p.id?-12:0)+(q.hizip===p.hizip?14:0)}
  e+=(ONERGE[m.tip].kral||0)*p.sadakat*.15;
  if(m.tip==='suclama'&&m.oneren==='ben'&&G.bayrak.dava===m.h&&G.bayrak.davaAy>=G.ay-1)e+=14;
  if(m.tip==='suclama'&&m.h==='ben')e+=-p.iliski*.4+p.kin*.4+G.ben.suphe*.35;
  return e}
const egilimAd=e=>e>15?'evet':e<-15?'hayır':'kararsız';

/* oyuncunun gündeme getirebileceği önergeler */
function verilebilir(){const k=G.ben.koltuk,out=[];
  for(const [tip,o] of Object.entries(ONERGE)){if(!o.yetki.includes(k))continue;
    if(o.hedefli==='komsu'||o.hedefli==='krallik'){for(const kk of o.hedefli==='krallik'?KRALLIKLAR:Object.keys(G.komsu)){const m={tip,k:kk};if(o.uygun(m))out.push(m)}}
    else if(o.hedefli==='savas'){for(const w of G.savaslar){if(tip==='strateji'){for(const s of Object.keys(STRAT))if(s!==w.strat)out.push({tip,k:w.dusman,s})}else out.push({tip,k:w.dusman})}}
    else if(o.hedefli==='kisi'){for(const id of uyeler()){if(id==='ben')continue;const p=G.kisi[id];const sr=G.ben.sirlar.filter(s=>s.kim===id).sort((a,b)=>(SIR[b.tur].g||0)-(SIR[a.tur].g||0))[0];
      if(sr||k==='kadi')out.push({tip,h:id,kanit:sr?sr.tur:null})}}
    else if(o.uygun({}))out.push({tip})}
  return out.filter(m=>!G.gundem.some(x=>x.tip===m.tip&&x.k===m.k&&x.h===m.h&&x.s===m.s))}

function onergeVer(sec){if(G.bayrak.onerdi===G.ay||G.ben.nufuz<2)return false;G.ben.nufuz-=2;G.bayrak.onerdi=G.ay;
  const m=onergeYap(sec.tip,'ben',{k:sec.k,h:sec.h,s:sec.s,kanit:sec.kanit});
  if(sec.kanit){G.ben.sirlar=G.ben.sirlar.filter(s=>!(s.kim===sec.h&&s.tur===sec.kanit))}
  G.gundem.push(m);return m}

/* lobi */
const yon=m=>m.oyum==='hayir'||(m.tip==='suclama'&&m.h==='ben')?-1:1;
function iknaSans(id){const p=G.kisi[id];return kis(.45+p.iliski/200-(p.zeka-50)/250+(benMuhurdar()?.1:0)+(typeof kartIkna==='function'?kartIkna(id):0),.1,.9)}
function ikna(m,id){const p=G.kisi[id];if(!p||m.lobi[id]!=null||m.sir[id]||G.ben.nufuz<2)return null;G.ben.nufuz-=2;
  const sans=iknaSans(id);
  if(R()<sans){m.lobi[id]=32*yon(m);iliski(id,1);return true}m.lobi[id]=0;iliski(id,-3);return false}
function sirKullan(m,id){const i=G.ben.sirlar.findIndex(s=>s.kim===id);if(i<0||m.sir[id])return false;
  G.ben.sirlar.splice(i,1);m.sir[id]=99*yon(m);const p=G.kisi[id];p.kin+=30;iliski(id,-25);return true}
function sozVer(m,id){if((m.lobi[id]!=null&&m.lobi[id]!==0)||m.sir[id])return false;m.lobi[id]=36*yon(m);G.ben.sozler.push({kim:id,ay:G.ay+RI(3,6)});return true}

/* ay sonu oylama */
function oylamalar(rapor){
  for(const m of G.gundem){let ev=0,ha=0;const oylar={};
    for(const id of uyeler()){let o;
      if(id==='ben')o=m.oyum;else o=egilim(id,m)>0?'evet':'hayir';
      if(m.tip==='suclama'&&m.h===id)o=id==='ben'?'hayir':'hayir';
      oylar[id]=o;if(o==='evet')ev++;else if(o==='hayir')ha++}
    let gecti=ev>ha;
    if(ev===ha){const mh=G.koltuk.muhurdar;gecti=m.tip==='suclama'?false:oylar[mh]==='evet'} // azilde eşitlik sanığın lehine
    let veto=false,vetoNeden='';
    if(gecti&&m.tip==='suclama'&&m.h!=='ben'&&G.koltuk.muhurdar===m.h&&R()<(m.oneren==='ben'&&G.ben.goz>75?.25:.5)){veto=true;gecti=false;vetoNeden='Kral kendi Mühürdarını korudu.'+(m.oneren==='ben'&&G.ben.goz<=75?' Kralın gözü 75\'i geçseydi şansın daha yüksekti.':'')}
    if(gecti&&ONERGE[m.tip].kral===-1){const vs=benMuhurdar()&&G.ben.goz>70?.3:.7;if(R()<vs){veto=true;gecti=false;vetoNeden='Kral bu karara baştan karşıydı.'+(benMuhurdar()&&G.ben.goz>70?'':' Mühürdar olup kralın gözünü 70\'in üstüne çıkarırsan veto şansı %70\'ten %30\'a düşer.')}}
    const esit=ev===ha&&!veto?(m.tip==='suclama'?'Eşitlik: azilde eşitlik sanığın lehinedir.':`Eşitlik: Mühürdar ${oylar[G.koltuk.muhurdar]==='evet'?'evet':'hayır'} dediği için ${gecti?'geçti':'düştü'}.`):'';
    m.sonuc={gecti,ev,ha,veto,vetoNeden,esit,oylar};if(!gecti){G.bayrak.red=G.bayrak.red||{};G.bayrak.red[m.tip+'|'+(m.k||m.h||'')]=G.ay}
    const ad=onBaslik(m);
    if(gecti){ONERGE[m.tip].uy(m,rapor);rapor.push(`✔ ${ad}: kabul (${ev}–${ha}).`);gunluk(`Konsey kabul etti: ${ad} (${ev}–${ha}).`)}
    else{rapor.push(`✘ ${ad}: ${veto?`kral veto etti (${ev}–${ha} geçmişti). ${vetoNeden}`:`ret (${ev}–${ha}).`}`);gunluk(`Konsey reddetti: ${ad}${veto?' (kral vetosu)':''}.`);if(m.tip==='suclama'&&m.h==='ben')gunluk(`Azil önergesinden kurtuldun (${ev}–${ha}).`)}
    if(m.oneren==='ben'&&m.tip==='suclama'&&!gecti&&G.kisi[m.h]){iliski(m.h,-10);G.kisi[m.h].kin+=10;rapor.push(`${G.kisi[m.h].ad} azil girişimini unutmayacak (ilişki −10).`)}
    if(m.oneren==='ben'){if(gecti){ekle('nufuz',2);ekle('goz',ONERGE[m.tip].kral===-1?-4:3);ekle('sohret',1)}else ekle('goz',-2)}
    else if(m.oyum&&G.kisi[m.oneren]){iliski(m.oneren,m.oyum==='evet'?4:-4)}
    else if(m.oneren==='kral'&&m.oyum){ekle('goz',m.oyum==='evet'?2:-4)}
  }
  G.eskiGundem=G.gundem;G.gundem=[];
  for(const k of ['hazine','huzur','inanc'])if(k!=='hazine')G.diyar[k]=kis(G.diyar[k],0,100);
}

/* gündem: kral ve yapay zekâ üyeler önerge getirir */
function gundemKur(){const d=G.diyar;G.gundem=[];
  // kralın önergesi
  if(d.hazine<250&&ONERGE.vergi_art.uygun({}))G.gundem.push(onergeYap('vergi_art','kral'));
  else if(G.savaslar.some(w=>w.cephe<-30)&&ONERGE.asker.uygun({}))G.gundem.push(onergeYap('asker','kral'));
  // üyeler
  const say=G.gundem.length?1:RI(1,2);
  const uy=uyeler().filter(id=>id!=='ben');
  for(let i=0;i<say;i++){const id=pick(uy);const p=G.kisi[id];if(R()>.35+p.hirs/150)continue;
    const sec=yzSecenek(id);if(sec&&!G.gundem.some(x=>x.tip===sec.tip&&x.k===sec.k&&x.h===sec.h)&&!(G.ay-((G.bayrak.red||{})[sec.tip+'|'+(sec.k||sec.h||'')]??-99)<5)&&!(G.ay-((G.bayrak.onSon||{})[sec.tip+'|'+(sec.k||sec.h||'')]??-99)<4)){(G.bayrak.onSon=G.bayrak.onSon||{})[sec.tip+'|'+(sec.k||sec.h||'')]=G.ay;const os=G.bayrak.onSay=G.bayrak.onSay||{};os[sec.tip]=(os[sec.tip]||0)+1;G.gundem.push(onergeYap(sec.tip,id,sec))}}
  // oyuncuya karşı suçlama
  for(const id of uy){const p=G.kisi[id];if(p.sirOyuncu>=2&&(p.iliski<-20||p.hirs>75)&&R()<.4&&!G.gundem.some(m=>m.tip==='suclama'&&m.h==='ben')){
    G.gundem.push(onergeYap('suclama',id,{h:'ben',kanit:G.ben.suphe>50?'zimmet':null}));p.sirOyuncu=0;break}}
}
function yzSecenek(id){const p=G.kisi[id];const k=p.koltuk;let en=null,ep=-1e9;
  for(const [tip,o] of Object.entries(ONERGE)){if(!o.yetki.includes(k))continue;
    const adaylar=o.hedefli==='komsu'?Object.keys(G.komsu).map(kk=>({tip,k:kk})):o.hedefli==='krallik'?KRALLIKLAR.map(kk=>({tip,k:kk})):o.hedefli==='savas'?G.savaslar.map(w=>tip==='strateji'?{tip,k:w.dusman,s:pick(Object.keys(STRAT))}:{tip,k:w.dusman}):o.hedefli==='kisi'?(p.rakip&&(p.rakip==='ben'||G.kisi[p.rakip]?.koltuk)&&R()<.25?[{tip,h:p.rakip,kanit:R()<.4?pick(SIR_ADAY[p.rakip]||['zimmet']):null}]:[]):[{tip}];
    for(const a of adaylar){if(!o.uygun(a))continue;const m=onergeYap(tip,id,a);const e=o.eg(p,m)+R()*15-((G.bayrak.onSay||{})[tip]||0)*10;if(e>ep){ep=e;en=a}}}
  return ep>8?en:null}

/* azil ve atama */
function azlet(h,oneren){
  if(h==='ben'){for(const k of KOLTUKLAR)if(G.koltuk[k]==='ben')G.koltuk[k]=null;gunluk('Konsey seni azletti.');return}
  const p=G.kisi[h];if(!p||!p.koltuk)return;const k=p.koltuk;p.koltuk=null;p.azilAy=G.ay;p.kin+=oneren==='ben'?60:20;if(oneren==='ben')p.iliski=-80;
  G.koltuk[k]=null;gunluk(`${p.ad} ${KOLTUK[k].ad} koltuğundan azledildi.`);
  atama(k)}
function atama(k){
  const b=G.ben;const adaylar=Object.values(G.kisi).filter(p=>p.sag&&!p.koltuk&&(k!=='basrahip'||p.din)&&!(p.azilAy!=null&&G.ay-p.azilAy<12));
  let en=null,ep=-1e9;
  for(const p of adaylar){const s=p.sadakat*.4+p.zeka*.3+(YATKIN[k].includes(p.id)||p.yatkin===k?15:0)+(p.guc?Math.min(15,p.guc*.15):0)+R()*20;if(s>ep){ep=s;en=p.id}}
  // oyuncu Mühürdarlığa doğal aday; başka koltuğa ancak aday olduysa
  if(k==='muhurdar'||G.bayrak.aday===k){const s=b.goz*.75+b.sohret*.3+G.kral.iliski*.25+(G.bayrak.aday===k?10:0)-(G.ay<12?30:0)-(k==='muhurdar'&&b.gecmis.length===0&&G.ay<24?10:0);
    if(s>ep||!en){const eski=b.koltuk;G.koltuk[eski]=null;G.koltuk[k]='ben';b.koltuk=k;b.gecmis.push(k);gunluk(`Kral seni ${KOLTUK[k].ad} olarak atadı!`);G.bayrak.terfi=k;kiskanclik();atama(eski);return}}
  if(!en){G.koltuk[k]=null;return}
  G.koltuk[k]=en;G.kisi[en].koltuk=k;gunluk(`${G.kisi[en].ad} ${KOLTUK[k].ad} oldu.`)}

/* oyuncu yükselince hırslılar kıskanır; en hırslısı rakip olur */
function kiskanclik(){let en=null;
  for(const p of Object.values(G.kisi)){if(!p.sag||p.hirs<=60)continue;iliski(p.id,-12);p.kin+=10;if(p.koltuk&&(!en||p.hirs>en.hirs))en=p}
  if(en)en.rakip='ben'}
