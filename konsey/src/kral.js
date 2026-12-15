/* =============== 0.9: Kralın defteri — kurala bağlı kral =============== */
/* Kral zar atmaz. Kendisine karşı yapılanları kişi kişi deftere yazar; her ay defterdeki en tehlikeli kişiye karşı
   bir basamak ilerler: uyarı (20) → ceza (40) → azil (60) → tutuklama (80). Puan her ay biraz azalır.
   Veto, Mühürdar koruması, atama ve kralın ülke gündemi de aynı defterden ve diyarın durumundan hesaplanır;
   aynı durumda kral hep aynı şeyi yapar. Oyuncu defteri Yüce Taç sekmesinde görür. */
const DEFTER_ESIK=[20,40,60,80];
const DEFTER_ADIM={
  kisi:['Uyarı','Ceza ve gözetim','Azil önergesi','Tutuklama'],
  krallik:['Azar mektubu','Rehine isteği','Sınıra garnizon','Savaş önergesi']};
const defter=()=>(G.defter=G.defter||{});
const defterKayit=id=>defter()[id]||(defter()[id]={p:0,n:[],b:0,s:-99});
const defterP=id=>(G.defter&&G.defter[id]?G.defter[id].p:0);
const defterKrallik=id=>id.startsWith('k:');
function defterAd(id){if(id==='ben')return`${G.ben.ad} (sen)`;if(defterKrallik(id)){const kr=G.komsu[id.slice(2)];return kr?kr.k:id}return G.kisi[id]?G.kisi[id].ad:id}
function defterEkle(id,v,neden){if(!G||G.son||!v)return;if(id!=='ben'&&!defterKrallik(id)&&!(G.kisi[id]&&G.kisi[id].sag))return;
  const d=defterKayit(id);d.p=kis(d.p+v,0,100);if(neden&&v>0){d.n=[`${tarih()}: ${neden}`,...d.n.filter(x=>!x.endsWith(neden))].slice(0,3)}}

/* ---- konsey oylarından deftere ---- */
function defterOy(m){const r=m.sonuc;if(!r||!r.oylar)return;const K=m.oneren==='kral'?1:(ONERGE[m.tip]||{}).kral||0;if(!K)return;const ad=onBaslik(m);
  for(const [id,o] of Object.entries(r.oylar)){if(m.tip==='suclama'&&m.h===id)continue;if(o!=='evet'&&o!=='hayir')continue;
    if(K===-1&&o==='evet')defterEkle(id,7,`kralın istemediği "${ad}" kararına evet dedi`);
    else if(K===1&&o==='hayir')defterEkle(id,5,`${m.oneren==='kral'?'kralın kendi önergesine':`kralın istediği "${ad}" kararına`} hayır dedi`);
    else defterEkle(id,-2)}
  if(K===-1&&m.oneren!=='kral')defterEkle(m.oneren,8,`kralın istemediği "${ad}" kararını önerdi`)}
{const _f=oylamalar;oylamalar=function(rapor){const L=[...G.gundem];const r=_f(rapor);for(const m of L)defterOy(m);return r}}

/* ---- aylık: kendiliğinden birikenler ve azalma ---- */
function defterAyi(){const b=G.ben;
  if(G.hizmet){const kr=G.komsu[G.hizmet.k];if(G.hizmet.tur==='acik')defterEkle('ben',3,`açıkça ${kr?kr.k:'bir kral'} hizmetinde`);else if(b.suphe>=50)defterEkle('ben',(b.suphe-40)/10,'yazışmaları şüpheli; şüphe '+Math.round(b.suphe))}
  else if(b.suphe>=60)defterEkle('ben',(b.suphe-50)/10,'hakkında fısıltılar çok; şüphe '+Math.round(b.suphe));
  for(const p of Object.values(G.kisi)){if(!p.sag||!p.koltuk)continue;
    if(p.hizip==='varrow')defterEkle(p.id,1,'Varrow kanının yanında');
    if(p.sadakat<35)defterEkle(p.id,.5,'kralın gözünde sadakati zayıf')}
  for(const k of bagliler()){const kr=G.komsu[k];if(kr.tamam)continue;
    if(kr.ilerleme>=60)defterEkle('k:'+k,kr.ilerleme>=80?4:2,`${HIRS[kr.hirs].ad.toLocaleLowerCase('tr')} hırsı %${Math.round(kr.ilerleme)}`);
    if(kr.iliski<-40)defterEkle('k:'+k,1.5,`Taç'a bağlılığı düşük (${tacaBaglilik(kr)})`)}
  for(const [id,d] of Object.entries(defter())){
    if(defterKrallik(id)&&!bagliMi(id.slice(2))){delete G.defter[id];continue}
    if(!defterKrallik(id)&&id!=='ben'&&!(G.kisi[id]&&G.kisi[id].sag)){delete G.defter[id];continue}
    const az=id==='ben'?1+Math.max(0,(b.goz-60)/10):1;d.p=kis(d.p-az,0,100);
    // puan bir alt eşiğin 10 altına inerse kral bir basamak geri çekilir
    while(d.b>0&&d.p<DEFTER_ESIK[d.b-1]-10)d.b--}}

/* sıradaki adım: oyuncuya da gösterilir */
function defterSiradaki(id){const d=defterKayit(id);if(d.b>=4)return null;const tur=defterKrallik(id)?'krallik':'kisi';
  let ad=DEFTER_ADIM[tur][d.b];if(tur==='krallik'&&d.b===1&&rehineMi(G.komsu[id.slice(2)]))ad='Rehineye sıkı gözetim';
  return{ad,esik:DEFTER_ESIK[d.b]}}

/* ---- kralın hamlesi: ayda bir, defterde eşiği en çok aşan; eşitlikte önce oyuncu, sonra konsey, sonra krallık ---- */
function kralHamlesi(rapor){if(G.son)return;
  const aday=Object.entries(defter()).filter(([id,d])=>d.b<4&&d.p>=DEFTER_ESIK[d.b]&&G.ay-d.s>=2)
    .map(([id,d])=>({id,d,fark:d.p-DEFTER_ESIK[d.b],sira:id==='ben'?0:defterKrallik(id)?2:1}))
    .sort((a,c)=>c.fark-a.fark||a.sira-c.sira||a.id.localeCompare(c.id));
  if(!aday.length)return;const {id,d}=aday[0];d.b++;d.s=G.ay;const s=kralUygula(id,d.b);
  if(s){const t='👑 '+s;rapor.push(t);gunluk(t)}}
function kralUygula(id,adim){const kral=G.kral.ad;
  if(id==='ben'){const b=G.ben;
    if(adim===1){G.bayrak.kralUyari=1;return`${kral} seni huzuruna çağırdı. Defterinde adın var.`}
    if(adim===2){G.bayrak.odenekKes=G.ay+6;ekle('suphe',8);ekle('goz',-5);return`${kral} koltuk ödeneğini altı ay kesti ve adamlarını peşine taktı (şüphe +8, kralın gözü −5).`}
    if(adim===3){if(!b.koltuk||G.gundem.some(m=>m.tip==='suclama'&&m.h==='ben'))return`${kral} seni konseyden attırmak istiyor; azil önergesi gündemde.`;
      G.gundem.push(onergeYap('suclama','kral',{h:'ben',kanit:b.suphe>=60?'ihanet':null}));return`${kral} senin azlin için konseye önerge getirdi. Oylamada kendini savun.`}
    if(adim===4){G.bayrak.kralTutuklama=1;return`${kral} tutuklanman için ferman yazdırdı.`}}
  if(defterKrallik(id)){const k=id.slice(2),kr=G.komsu[k];if(!kr)return null;
    if(adim===1){ilerle(k,-4);kr.iliski=kis(kr.iliski-5,-100,100);return`${kral}, ${ek(kr.huk.ad,'a')} sert bir azar mektubu yolladı (${kr.k} hırsı −4).`}
    if(adim===2){if(!rehineMi(kr)){kr.rehine=G.ay+24;ilerle(k,-10);kr.iliski=kis(kr.iliski-8,-100,100);return`${kral}, ${kr.k} sarayından bir rehine istedi; hükümdarın çocuğu Highmarch'a geldi (${kr.k} hırsı −10).`}
      ilerle(k,-6);return`${kral}, ${kr.k} rehinesinin gözetimini sıklaştırdı (${kr.k} hırsı −6).`}
    if(adim===3){G.diyar.hazine-=120;G.diyar.ordu+=4;ilerle(k,-12);return`${kral} ${kr.k} sınırına garnizon gönderdi (hazine −120, ${kr.k} hırsı −12).`}
    if(adim===4){if(ONERGE.savas_ilan.uygun({tip:'savas_ilan',k})&&!G.gundem.some(m=>m.tip==='savas_ilan')){G.gundem.push(onergeYap('savas_ilan','kral',{k}));return`${kral}, ${ek(kr.k,'a')} savaş açılması için konseye önerge getirdi.`}
      ilerle(k,-15);kr.iliski=kis(kr.iliski-10,-100,100);return`${kral} ${kr.k} ile ticareti kesti (hırs −15).`}}
  const p=G.kisi[id];if(!p||!p.sag)return null;
  if(adim===1){p.sadakat=Math.min(100,p.sadakat+5);return`${kral}, ${ek(p.ad,'i')} huzuruna çağırıp uyardı.`}
  if(adim===2){p.sadakat=Math.min(100,p.sadakat+5);if(p.sirAday.length&&!p.kralSir){p.kralSir=p.sirAday[0];return`${kral}, ${ek(p.ad,'in')} peşine adam taktı ve bir sırrını öğrendi.`}return`${kral}, ${ek(p.ad,'in')} peşine adam taktı.`}
  if(adim===3){if(p.koltuk&&!G.gundem.some(m=>m.tip==='suclama'&&m.h===p.id)){G.gundem.push(onergeYap('suclama','kral',{h:p.id,kanit:p.kralSir||null}));return`${kral}, ${ek(p.ad,'in')} azli için konseye önerge getirdi.`}
    p.guc=0;p.azilAy=G.ay;return`${kral}, ${ek(p.ad,'i')} saraydan uzaklaştırdı; bir yıl koltuk alamaz.`}
  if(adim===4){const k=p.koltuk;if(k){p.koltuk=null;G.koltuk[k]=null}p.guc=0;p.azilAy=G.ay+12;p.zindan=G.ay;defterKayit(p.id).p=30;defterKayit(p.id).b=1;
    const s=`${kral}, ${ek(p.ad,'i')} tutuklattı${k?`; ${KOLTUK[k].ad} koltuğu boşaldı`:''}.`;gunluk(s);if(k)atama(k);return s}
  return null}

/* ---- kralın ülke gündemi: ayda en çok bir karar, önceliği belli ---- */
function kralGundem(rapor){if(G.son||G.gundem.some(m=>m.oneren==='kral'))return;const d=G.diyar;
  const onerge=(tip,ek)=>{if(!ONERGE[tip]||!ONERGE[tip].uygun({tip,...(ek||{})}))return false;G.gundem.push(onergeYap(tip,'kral',ek||{}));return true};
  if(d.huzur<35&&d.hazine>=300){d.hazine-=150;d.huzur=kis(d.huzur+8,0,100);const s=`👑 ${G.kral.ad} kraliyet ambarlarını halka açtırdı (hazine −150, huzur +8).`;rapor.push(s);gunluk(s);return}
  if(d.inanc<35&&onerge('kilise'))return;
  if(d.borc>=700&&d.hazine>=1000&&onerge('borc_ode'))return;
  if(G.savaslar.length&&d.ordu<80&&onerge('asker'))return}

/* ---- veto ve Mühürdar koruması: kurala bağlı ---- */
function kralVetoSkor(m){return 50+defterP(m.oneren)*.5-(benMuhurdar()&&G.ben.goz>70?35:0)}
/* fark (evet − hayır) en çok kaç olursa kral veto eder; −1: hiç etmez */
function kralVetoFark(m){const s=kralVetoSkor(m);return s<40?-1:1+Math.floor((s-40)/10)}
function kralVetoKarar(m,ev,ha){
  if(m.tip==='suclama'&&m.h!=='ben'&&G.koltuk.muhurdar===m.h){
    if(defterP(m.h)>=40)return{veto:false};
    if(m.oneren==='ben'&&G.ben.goz>75)return{veto:false};
    return{veto:true,neden:`Kral kendi Mühürdarını korudu: defterinde adı temiz (${Math.round(defterP(m.h))}/40).${m.oneren==='ben'?' Kralın gözü 75\'i geçerse Mühürdarı sana bırakır.':''}`}}
  if(ONERGE[m.tip].kral===-1){const f=kralVetoFark(m);if(f>=0&&ev-ha<=f)return{veto:true,neden:`Kral bu karara karşıydı ve fark ${ev-ha} oyda kaldı (fark ${f} ya da azsa veto eder).${benMuhurdar()&&G.ben.goz>70?'':' Mühürdar olup kralın gözünü 70\'in üstüne çıkarırsan veto etmesi zorlaşır.'}`};
    return{veto:false}}
  return{veto:false}}

/* ---- ödenek kesintisi ---- */
{const _f=aySonu;aySonu=function(...a){const odenek=G.ben.koltuk?(benMuhurdar()?20:12):0;const r=_f(...a);if(!r||G.son)return r;
  if((G.bayrak.odenekKes||0)>=G.ay&&odenek)G.ben.altin=Math.max(0,G.ben.altin-odenek);
  defterAyi();kralHamlesi(r);kralGundem(r);return r}}

/* ---- oyuncuya karşı zorunlu pencereler ---- */
OLAY.push(
  {id:'kralUyari',zorunlu:1,w:()=>!!(G.bayrak&&G.bayrak.kralUyari),run:()=>{G.bayrak.kralUyari=0;const d=defterKayit('ben');
    return{b:'Kralın huzurunda',i:'throne-king',kim:null,m:`${G.kral.ad} seni yalnız kabul etti. Önünde açık bir defter var; adının yanına yazılanları tek tek okudu: ${d.n.map(x=>x.replace(/^[^:]+: /,'')).join('; ')||'bir sürü şey'}. "Bir daha olursa," dedi, "ödeneğini keserim."`,s:[
      {t:'Bağlılık yemini et (2 nüfuz)',d:'Defterdeki puanın −12.',ok:()=>G.ben.nufuz>=2,f:()=>{ekle('nufuz',-2);d.p=kis(d.p-12,0,100);return'Diz çöktün ve yeminini tazeledin. Kral defteri kapattı, ama kalemi elinde.'}},
      {t:'Kendini savun',d:G.ben.sohret>=45?'Şöhretin 45 ve üstü: kral seni dinler, puanın −8.':'Şöhretin 45\'in altında: kral dinlemez, puanın +3 ve kralın gözü −3.',f:()=>{if(G.ben.sohret>=45){d.p=kis(d.p-8,0,100);return'Kral sözlerini tarttı ve başını salladı.'}d.p=kis(d.p+3,0,100);ekle('goz',-3);return'Kral sözünü kesti. "Seni dinleyenler halk değil, ben olmalıyım."'}},
      {t:'Sessiz kal',d:'Kralın gözü −3.',f:()=>{ekle('goz',-3);return'Sessizliğin bir itiraf gibi durdu.'}}]}}},
  {id:'kralTutuklama',zorunlu:1,w:()=>!!(G.bayrak&&G.bayrak.kralTutuklama),run:()=>{G.bayrak.kralTutuklama=0;const d=defterKayit('ben');
    return{b:'Muhafızlar kapında',i:'castle',m:`Gece yarısı kapın çalındı. Kralın muhafız komutanı elinde mühürlü bir fermanla bekliyor: "${G.kral.ad} adına, ${G.ben.ad} ${G.ben.hane} tutuklanacak."`,s:[
      {t:'Kefalet öde ve diz çök (300 altın, 5 nüfuz)',d:'Tutuklanmazsın; defterdeki puanın 45\'e iner. Kralın gözü −10.',ok:()=>G.ben.altin>=300&&G.ben.nufuz>=5,f:()=>{ekle('altin',-300);ekle('nufuz',-5);ekle('goz',-10);d.p=45;d.b=2;return'Kesen ve gururun boşaldı, ama özgürsün. Kral bir daha affetmeyecek.'}},
      {t:'Gece kaç',d:'Oyun biter: hanenle birlikte sürgüne gidersin.',f:()=>{G.son={tur:'surgun',baslik:'Kaçak',m:`${G.kral.ad} tutuklama fermanını imzaladığında sen çoktan yoldaydın. Hanen de seninle sürgüne çıktı; Highmarch'ta adın artık hain diye anılıyor.`};return'Arka kapıdan, atınla, karanlığa.'}},
      {t:'Teslim ol',d:'Oyun biter: kralın zindanına girersin.',f:()=>{G.son={tur:'zindan',baslik:'Kralın zindanı',m:`${G.kral.ad} defterindeki her satırı mahkemede okuttu. ${G.ben.ad} ${G.ben.hane}, kuzey kulesinin zindanında, kralın affını ya da ölümünü bekliyor.`};return'Kılıcını muhafıza uzattın.'}}]}}}
);
{const _f=sonSahne;sonSahne=function(tur){return _f(tur==='zindan'?'surgun':tur)}}

/* ---- Yüce Taç sekmesinde defter ---- */
function defterHTML(){const L=Object.entries(defter()).filter(([id,d])=>d.p>=5||id==='ben').sort((a,c)=>c[1].p-a[1].p).slice(0,8);
  const satir=([id,d])=>{const sir=defterSiradaki(id);const kim=id==='ben'?portreKucuk('ben',12):defterKrallik(id)?ic(G.komsu[id.slice(2)].i):portreKucuk(G.kisi[id],12);
    return`<div class="defterSatir${id==='ben'?' ben':''}"><div class="satir"><span class="lb">${kim} ${esc(defterAd(id))}</span><b>${Math.round(d.p)}</b></div>
      <div class="defterCubuk">${cubuk(d.p,100,d.p>=60?'kotu':'')}${DEFTER_ESIK.map(e=>`<i class="esik${d.p>=e?' gecti':''}" style="left:${e}%"></i>`).join('')}</div>
      <small class="alt">${d.n[0]?esc(d.n[0].replace(/^[^:]+: /,'')):'Henüz bir şey yazılmadı.'}${sir?` · Sıradaki: <b>${sir.ad}</b> (${sir.esik})`:' · Son basamak'}</small></div>`};
  return`<div class="kart defter"><h3>${ic('open-book')} Kralın defteri</h3><p class="alt">${esc(G.kral.ad)} kendisine karşı yapılanları buraya yazar. Her ay defterdeki en tehlikeli kişiye karşı bir basamak ilerler: uyarı (20), ceza (40), azil (60), tutuklama (80). Kralın istediğine oy vermek ve kralın gözünü yüksek tutmak puanını düşürür.</p>${L.map(satir).join('')}</div>`}
{const _f=diyarHTML;diyarHTML=function(...a){const o=_f(...a);const j=o.indexOf('</p></div>');const i=j<0?0:j+10;return o.slice(0,i)+defterHTML()+o.slice(i)}}
