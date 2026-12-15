/* =============== 0.9.1: Liyakat — koltuğa özel önergeler, kralın sicili, terfi; azilde kralın koruması =============== */
/* Her koltuk kendi işinin önergelerini getirir (azil her koltuğun hakkıdır).
   Kabul gören önerge, getirenin sicilini yükseltir; kralın istediği işler daha çok yazılır.
   Yıl başında kral sicile bakar: sicili yüksek olanı, sicili düşük oturan birinin üst koltuğuna geçirir.
   Bir koltuk boşalınca da önce sicili yeten alt koltuktaki üye düşünülür. Hepsi kurala bağlı; zar yok. */

/* ---- koltuğa özel önergeler ---- */
const KOLTUK_ONERGE={
  muhurdar:['baris','evlilik','varis_maud','danisman','ic_baris','ozerklik','varrow_hak','savas_ilan'],
  hazinedar:['vergi_art','vergi_az','borc','borc_ode','el_koy','bagli_vergi','muafiyet','armagan'],
  serdar:['asker','kale','savas_ilan','strateji','sefer','baris','toprak_ver'],
  gozcu:['rehine','ag_kur'],
  kadi:['el_koy','varis_maud','varrow_hak','ozerklik','toprak_ver','kanun','ic_baris'],
  basrahip:['kilise','vergi_az','baris','ic_baris','evlilik','armagan']};
const HERKESIN=['suclama'];
ONERGE.kanun={uygun:()=>G.diyar.huzur<65&&G.diyar.hazine>=150&&!((G.bayrak.kanunAy??-99)>G.ay-12),
  b:()=>'Kanunnameyi yenile',d:()=>'150 altın. Kadılar eski hükümleri düzene sokar: huzur +7.',
  eg:p=>(G.diyar.huzur<45?22:6)-(G.diyar.hazine<400?20:0)+(hz(p,'taht')?8:0),kral:1,
  uy:()=>{G.diyar.hazine-=150;G.diyar.huzur+=7;G.bayrak.kanunAy=G.ay}};
ONERGE.ag_kur={hedefli:'krallik',uygun:m=>bagliMi(m.k)&&G.komsu[m.k].ilerleme>=30&&G.diyar.hazine>=200&&!((G.komsu[m.k].agAy??-99)>G.ay-12)&&!savasta(m.k),
  b:m=>`${G.komsu[m.k].k} sarayına gözcü ağı kur`,d:m=>`200 altın. ${ek(G.komsu[m.k].k,'in')} hırsı geriler (−10); ağ sezilirse ilişki biraz bozulur (−3).`,
  eg:(p,m)=>(G.komsu[m.k].ilerleme>50?22:6)-(G.diyar.hazine<500?20:0)+(p.hane===m.k?-50:0)+(p.taraf===m.k?-40:0),kral:1,
  uy:m=>{const kr=G.komsu[m.k];G.diyar.hazine-=200;ilerle(m.k,-10);kr.iliski=kis(kr.iliski-3,-100,100);kr.agAy=G.ay}};
for(const [tip,o] of Object.entries(ONERGE)){if(HERKESIN.includes(tip)){o.yetki=[...KOLTUKLAR];continue}
  const y=KOLTUKLAR.filter(k=>KOLTUK_ONERGE[k].includes(tip));if(y.length)o.yetki=y;else if(!o.yetki)o.yetki=['muhurdar']}

/* ---- sicil ---- */
const RUTBE={muhurdar:3,hazinedar:2,serdar:2,kadi:1,gozcu:1,basrahip:1};
const SICIL_TERFI=12,SICIL_FARK=8;
const sicil=()=>(G.sicil=G.sicil||{});
const sicilP=id=>(G.sicil&&G.sicil[id]?G.sicil[id]:0);
function sicilEkle(id,v){if(!id||id==='kral')return;if(id!=='ben'&&!(G.kisi[id]&&G.kisi[id].sag))return;const s=sicil();s[id]=Math.round(kis((s[id]||0)+v,0,60)*10)/10}
function sicilOy(m){const r=m.sonuc;if(!r||m.oneren==='kral')return;if(m.tip==='suclama'&&m.h==='ben')return;
  const K=(ONERGE[m.tip]||{}).kral||0;
  if(r.gecti)sicilEkle(m.oneren,K===1?4:K===0?3:1);else sicilEkle(m.oneren,r.veto?-2:-1)}
{const _f=oylamalar;oylamalar=function(rapor){const L=[...G.gundem];const r=_f(rapor);for(const m of L)sicilOy(m);return r}}

/* koltuktaki kişi (ben ya da üye) ve uygunluk */
const oturan=k=>G.koltuk[k]||null;
const koltugu=id=>id==='ben'?G.ben.koltuk:(G.kisi[id]&&G.kisi[id].koltuk);
const sicilAd=id=>id==='ben'?'sen':(G.kisi[id]?G.kisi[id].ad:id);
function terfiUygun(id){if(defterP(id)>=20)return false;if(id==='ben')return G.ben.suphe<50;const p=G.kisi[id];return!!(p&&p.sag)}
function koltugaUyar(id,k){if(k!=='basrahip')return true;return id!=='ben'&&!!(G.kisi[id]&&G.kisi[id].din)}
/* yerinden edilebilir mi: kral gözdesini indirmez */
const indirilebilir=id=>id==='ben'?!kralKorur():true;

/* yıl başı divanı: en yüksek sicilli kişi, sicili kendisinden en az 8 düşük birinin üst koltuğuna geçer */
function divanAday(){const kisiler=KOLTUKLAR.map(oturan).filter(Boolean);
  const sirali=kisiler.filter(id=>sicilP(id)>=SICIL_TERFI&&terfiUygun(id)).sort((a,b)=>sicilP(b)-sicilP(a)||(a<b?-1:1));
  for(const id of sirali){const k0=koltugu(id);
    const hedef=KOLTUKLAR.filter(k=>RUTBE[k]>RUTBE[k0]&&koltugaUyar(id,k)).map(k=>({k,h:oturan(k)}))
      .filter(x=>!x.h||(sicilP(x.h)<=sicilP(id)-SICIL_FARK&&indirilebilir(x.h)&&koltugaUyar(x.h,k0)))
      .sort((a,b)=>RUTBE[b.k]-RUTBE[a.k]||sicilP(a.h)-sicilP(b.h)||(a.k<b.k?-1:1));
    if(hedef.length)return{id,k0,...hedef[0]}}
  return null}
function koltukKoy(id,k){if(id==='ben'){const b=G.ben;b.koltuk=k;if(!b.gecmis.includes(k))b.gecmis.push(k)}else G.kisi[id].koltuk=k;G.koltuk[k]=id}
function divanUygula(d,rapor){const {id,k0,k,h}=d;
  koltukKoy(id,k);if(h)koltukKoy(h,k0);else G.koltuk[k0]=null;
  const s=sicil();s[id]=Math.max(0,sicilP(id)-SICIL_FARK);
  const neden=`kabul gören önergeleri (sicil ${Math.round(sicilP(id)+SICIL_FARK)}${h?`, ${sicilAd(h)}: ${Math.round(sicilP(h))}`:''})`;
  let t;
  if(id==='ben'){t=`👑 ${G.kral.ad} yıllık divanda seni ${KOLTUK[k].ad} yaptı: ${neden}.${h?` ${G.kisi[h].ad} ${KOLTUK[k0].ad} koltuğuna indi.`:''}`;G.bayrak.terfi=k;if(h){G.kisi[h].kin+=15;iliski(h,-15)}kiskanclik()}
  else if(h==='ben'){t=`👑 ${G.kral.ad} yıllık divanda ${ek(G.kisi[id].ad,'i')} ${KOLTUK[k].ad} yaptı: ${neden}. Sen ${KOLTUK[k0].ad} koltuğuna indin.`;G.bayrak.indirildi=k0}
  else{t=`👑 ${G.kral.ad} yıllık divanda ${ek(G.kisi[id].ad,'i')} ${KOLTUK[k].ad} yaptı: ${neden}.${h?` ${G.kisi[h].ad} ${KOLTUK[k0].ad} koltuğuna indi.`:''}`;if(h)G.kisi[h].kin+=10}
  if(!h)atama(k0);
  rapor.push(t);gunluk(t.replace(/^👑 /,''))}
function divanAyi(rapor){if(G.ay%12!==0)return;const d=divanAday();if(d)divanUygula(d,rapor)}

/* bir koltuk boşalınca: önce sicili yeten alt koltuktaki üye yükselir, onun yeri yeniden atanır */
{const _f=atama;atama=function(k){
  if(!G.koltuk[k]&&RUTBE[k]){const c=KOLTUKLAR.filter(x=>RUTBE[x]<RUTBE[k]).map(oturan).filter(id=>id&&sicilP(id)>=SICIL_TERFI&&terfiUygun(id)&&koltugaUyar(id,k)).sort((a,b)=>sicilP(b)-sicilP(a)||(a<b?-1:1))[0];
    if(c){const k0=koltugu(c);koltukKoy(c,k);G.koltuk[k0]=null;sicil()[c]=Math.max(0,sicilP(c)-SICIL_FARK);
      const t=c==='ben'?`Kral seni ${KOLTUK[k].ad} olarak atadı: sicilin ${Math.round(sicilP(c)+SICIL_FARK)}.`:`${G.kisi[c].ad}, sicili sayesinde ${KOLTUK[k0].ad} koltuğundan ${KOLTUK[k].ad} koltuğuna yükseldi.`;
      gunluk(t);if(c==='ben'){G.bayrak.terfi=k;kiskanclik()}return _f(k0)}}
  return _f(k)}}

/* ---- A: kral gözdesini azilden korur ---- */
const kralKorur=()=>defterP('ben')<20&&G.ben.goz>=60;
{const _f=kralVetoKarar;kralVetoKarar=function(m,ev,ha){
  if(m.tip==='suclama'&&m.h==='ben'&&kralKorur())return{veto:true,neden:`Kral seni korudu: defterinde adın temiz (${Math.round(defterP('ben'))}/20) ve gözü sende (${Math.round(G.ben.goz)}/60).`};
  return _f(m,ev,ha)}}
function korumaEtiket(m){if(m.tip!=='suclama')return'';
  if(m.h==='ben'){const d=Math.round(defterP('ben')),g=Math.round(G.ben.goz);
    return kralKorur()?` · <span class="etiket iyi" title="Kralın defterinde adın 20'nin altında ve kralın gözü 60 ya da üstünde: geçse bile kral veto eder.">kral seni korur</span>`
      :` · <span class="etiket" title="Kral seni ancak defterin 20'nin altında ve gözü 60 ya da üstündeyken korur.">kral korumaz: ${d>=20?`defter ${d} (20'den az olmalı)`:''}${d>=20&&g<60?', ':''}${g<60?`göz ${g} (60 gerekir)`:''}</span>`}
  if(G.koltuk.muhurdar===m.h){const d=Math.round(defterP(m.h));return d>=40?` · <span class="etiket">kral Mühürdarını korumaz: defteri ${d}</span>`:` · <span class="etiket" title="Kral, defteri 40'ın altındaki Mühürdarını korur${m.oneren==='ben'?'; kralın gözü 75\'i geçerse sana bırakır':''}.">kral Mühürdarını korur${m.oneren==='ben'?(G.ben.goz>75?' · ama gözün 75+: bırakır':' (gözün 75+ olursa bırakır)'):''}</span>`}
  return''}

/* ---- B: itibar oylamaya girer ---- */
{const _f=egilim;egilim=function(id,m){let e=_f(id,m);
  if(m.tip==='suclama'&&m.h==='ben'&&id!=='ben'&&m.oneren!==id&&!m.sir[id])e-=Math.max(0,G.ben.goz-50)*.25+Math.max(0,G.ben.sohret-50)*.15+sicilP('ben')*.4;
  return e}}

/* ---- C: delil uyarısı ---- */
function delilAyi(rapor){for(const id of uyeler()){if(id==='ben')continue;const p=G.kisi[id];if(!p)continue;
  if((p.sirOyuncu||0)>=2){if(p.delilUyari==null){p.delilUyari=G.ay;const t=`⚠ ${p.ad} aleyhine delil topluyor. Gelecek aydan itibaren azil önergesi getirebilir.`;rapor.push(t);gunluk(t)}}
  else p.delilUyari=null}}
const delilHazir=p=>p.delilUyari!=null&&G.ay-p.delilUyari>=1;
const delilciler=()=>uyeler().filter(id=>id!=='ben'&&G.kisi[id]&&(G.kisi[id].sirOyuncu||0)>=2).map(id=>G.kisi[id]);

/* ---- yeni kral, eski kralın gözdesini tümden unutmaz ---- */
{const _f=verasetAc;verasetAc=function(rapor,neden){const g=G.ben.goz,k=G.kral;const r=_f(rapor,neden);
  if(!G.son&&G.kral!==k&&G.ben.goz<Math.round(g*.65)){G.ben.goz=Math.round(g*.65);rapor.push(`Eski kralın sana güveni yeni hükümdara da ulaştı: kralın gözü ${G.ben.goz}.`)}
  return r}}

{const _f=azlet;azlet=function(h,oneren){if(h==='ben')gunluk(`Azil önergesini ${oneren==='kral'?G.kral.ad:kimAd(oneren)} getirmişti.`);return _f(h,oneren)}}

{const _f=aySonu;aySonu=function(...a){const r=_f(...a);if(!r||G.son)return r;delilAyi(r);divanAyi(r);return r}}

/* ---- D: biten oyunun özeti ---- */
function sonOzet(){const s=G.son;if(!s)return null;
  return{baslik:s.baslik,tur:s.tur,m:s.m,tarih:tarih(),ay:G.ay,ad:G.ben.ad,hane:G.ben.hane,koltuk:G.ben.koltuk?KOLTUK[G.ben.koltuk].ad:'',surum:SURUM,tarihT:Date.now(),log:G.log.slice(0,25)}}
const sonOkuYerel=()=>{try{return JSON.parse(localStorage.getItem('tacgolge_son')||'null')}catch(e){return null}};
let SON_OYUN=sonOkuYerel();
function sonOyunHTML(){const s=SON_OYUN;if(!s||!s.log)return'';
  return`<details class="sonOyun"><summary>Son biten oyun: ${esc(s.ad)} ${esc(s.hane)} · ${esc(s.baslik)} (${esc(s.tarih)})</summary><p class="alt">${esc(s.m)}</p><ul class="gunluk">${s.log.slice(0,15).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`}
{const _f=sonaBak;sonaBak=function(...a){if(G.son){SON_OYUN=sonOzet();try{localStorage.setItem('tacgolge_son',JSON.stringify(SON_OYUN))}catch(e){}}
  const r=_f(...a);
  const ic2=$('dlgIc');const L=G.log.slice(0,8);
  if(ic2&&L.length){const d=document.createElement('details');d.className='sonNeden';d.innerHTML=`<summary>Nasıl buraya gelindi? Son olaylar</summary><ul class="gunluk">${L.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;const p=ic2.querySelector('.puan');if(p)p.after(d);else ic2.appendChild(d)}
  return r}}

/* ---- arayüz: sicil kartı, defter kartına delil uyarısı ---- */
function sicilHTML(){const d=divanAday();const kalan=12-(G.ay%12);
  const satir=k=>{const id=oturan(k);if(!id)return`<div class="satir"><span class="lb">${esc(KOLTUK[k].ad)}</span><span class="alt">boş</span></div>`;
    const p=sicilP(id);const kim=id==='ben'?portreKucuk('ben',12):portreKucuk(G.kisi[id],12);
    return`<div class="defterSatir${id==='ben'?' ben':''}"><div class="satir"><span class="lb">${kim} ${esc(KOLTUK[k].ad)}: ${esc(id==='ben'?`${G.ben.ad} (sen)`:G.kisi[id].ad)}</span><b>${Math.round(p)}</b></div><div class="defterCubuk">${cubuk(p,40,'')}<i class="esik${p>=SICIL_TERFI?' gecti':''}" style="left:${SICIL_TERFI/40*100}%"></i></div></div>`};
  const not=d?`Yıl başı divanında (${kalan} ay sonra) <b>${esc(sicilAd(d.id))}</b> ${esc(KOLTUK[d.k].ad)} olacak${d.h?`; ${esc(sicilAd(d.h))} ${esc(KOLTUK[d.k0].ad)} koltuğuna inecek`:''}.`
    :`Yıl başı divanında (${kalan} ay sonra) terfi yok: ${SICIL_TERFI} sicil ve üst koltuktakinden ${SICIL_FARK} fazlası gerekir.`;
  return`<div class="kart sicil"><h3>${ic('wax-seal')} Kralın sicili</h3><p class="alt">Kabul gören her önerge getirenin siciline yazılır (kralın istediği işler +4, diğerleri +3, kralın istemediği +1; reddedilen −1, veto −2). Yılda bir kral sicile bakar: sicili ${SICIL_TERFI}+ olanı, sicili en az ${SICIL_FARK} düşük birinin üst koltuğuna geçirir. Kralın defterinde 20'yi aşan terfi alamaz. Rütbe: Mühürdar › Hazinedar, Serdar › Kadı, Gözcübaşı, Başrahip.</p>${KOLTUKLAR.map(satir).join('')}<p class="alt">${not}</p></div>`}
{const _f=defterHTML;defterHTML=function(){const o=_f();const L=delilciler();if(!L.length)return o;
  const u=`<p class="uyari">⚠ Aleyhine delil toplayan: ${L.map(p=>`<b>${esc(p.ad)}</b>${delilHazir(p)?' (azil önergesi getirebilir)':' (gelecek ay önerge getirebilir)'}`).join(', ')}. ${kralKorur()?'Kral şu an seni korur.':'Kral şu an seni korumaz: defterin 20\'nin altında, kralın gözü 60 ya da üstünde olmalı.'}</p>`;
  return o.replace(/<\/div>$/,u+'</div>')}}
{const _f=diyarHTML;diyarHTML=function(...a){const o=_f(...a);const j=o.indexOf('<div class="kart defter">');if(j<0)return o+sicilHTML();
  let d=0,i=j;for(;i<o.length;i++){if(o.startsWith('<div',i))d++;else if(o.startsWith('</div>',i)){d--;if(d===0){i+=6;break}}}return o.slice(0,i)+sicilHTML()+o.slice(i)}}
{const _f=baslikHTML;baslikHTML=function(k){return _f(k).replace('<small class="gSurum">',sonOyunHTML()+'<small class="gSurum">')}}
