/* =============== 0.5: hikâye, gerilim ve entrika =============== */
/* Bu dosya en son yüklenir ve eski fonksiyonları sarmalar:
   - hükümdarlar yaşlanır ve ölür; yerlerine mizacı farklı bir varis geçer (rehine veliahdı Taç'a yakın büyür)
   - krallıklar kendi aralarında savaşabilir (iç savaş): ikisi de zayıflar, Taç'ın geliri düşer
   - Varrow'un gizli yemini: taht hırsı ilerledikçe Taç'a küskün krallar Varrow'a yemin eder ve ayaklanmaya katılır
   - sana kin duyan hükümdarlar konseyde senin aleyhine para döker
   - entrika eylemleri: iki krallığı kışkırt, bir krallığın sarayına casus yerleştir
   - olay zincirleri: Varrow'un yemini, Saltmere borç krizi, hükümdar cenazesi
   - son ekranında "hikâyen", ilk aylarda ipuçları */

const VARISLER={
  carrow:[{ad:'Prens Cerdic',yas:30,kadin:0,miz:-12,d:'sert'},{ad:'Prenses Wenna',yas:26,kadin:1,miz:14,d:'ılımlı'}],
  thornwick:[{ad:'Prens Ulf',yas:24,kadin:0,miz:-15,d:'sert'},{ad:'Prenses Sigrun',yas:19,kadin:1,miz:10,d:'ılımlı'}],
  saltmere:[{ad:'Prenses Liora',yas:34,kadin:1,miz:10,d:'ılımlı'},{ad:'Prens Davin',yas:29,kadin:0,miz:-6,d:'hesapçı'}],
  varrow:[{ad:'Prens Corvin Varrow',yas:22,kadin:0,miz:-15,d:'hırslı'},{ad:'Leydi Isault Varrow',yas:25,kadin:1,miz:6,d:'temkinli'}],
  dunmere:[{ad:'Prens Bran Dunmere',yas:31,kadin:0,miz:4,d:'savaşçı'},{ad:'Prenses Ebba',yas:27,kadin:1,miz:10,d:'ılımlı'}],
  ashcombe:[{ad:'Prens Edric',yas:28,kadin:0,miz:0,d:'hesapçı'},{ad:'Prenses Rosamund',yas:22,kadin:1,miz:10,d:'ılımlı'}]
};
const unvan=(ad,kadin)=>ad.replace(/^(Prens(es)?|Leydi) /,kadin?'Kraliçe ':'Kral ');

/* ---- hükümdarın ölümü ve veraset ---- */
function hukumdarOlum(k,rapor){const kr=G.komsu[k],eski=kr.huk.ad;
  const L=VARISLER[k]||[];const kullan=kr.varisSira||0;const rehin=rehineMi(kr);
  let v=L[kullan%Math.max(1,L.length)]||{ad:'Prens '+kr.k,yas:25,kadin:0,miz:0,d:'genç'};
  if(rehin){v=L.find(x=>x.miz>0)||v}
  kr.varisSira=kullan+1;
  kr.huk={ad:unvan(v.ad,v.kadin),yas:v.yas,kadin:v.kadin};
  const etki=v.miz+(rehin?25:0);
  kr.iliski=kis(kr.iliski+etki,-100,100);kr.sana=Math.round(kr.sana*.3);kr.ilerleme=Math.round(kr.ilerleme*.6);
  G.bayrak.cenaze={k,ay:G.ay,eski};
  const s=`${eski} öldü. ${kr.ad} tahtına ${v.d} ${kr.huk.ad} geçti${rehin?' (Highmarch\'ta rehine olarak büyüdü; Taç\'a yakın)':''}.`;
  rapor.push('🕯 '+s);gunluk(s);
  if(G.hizmet&&G.hizmet.k===k){G.hizmet.guven=Math.round(G.hizmet.guven*.6);rapor.push(`Yeni hükümdar seni tanımıyor: efendinin güveni azaldı.`)}}

/* ---- krallıklar arası savaş ---- */
function icSavasBaslat(a,b,rapor,neden){if(G.icSavas&&G.icSavas.length)return false;if(!bagliMi(a)||!bagliMi(b)||savasta(a)||savasta(b))return false;
  G.icSavas=[{a,b,c:0,ay:0}];const A=G.komsu[a],B=G.komsu[b];
  rapor.push(`⚔ ${A.k} ile ${B.k} birbirine savaş açtı${neden?` (${neden})`:''}. Yollar kesildi; Taç'ın geliri düşüyor.`);gunluk(`${A.k} ile ${B.k} arasında savaş başladı.`);return true}
const icSavasta=k=>(G.icSavas||[]).find(w=>w.a===k||w.b===k);
function icSavasAyi(rapor){const L=G.icSavas||[];for(const w of [...L]){const A=G.komsu[w.a],B=G.komsu[w.b];w.ay++;
  if(!A.bagli||!B.bagli||savasta(w.a)||savasta(w.b)){G.icSavas=L.filter(x=>x!==w);continue}
  const h=G.hizmet,fa=A.ordu*(.85+R()*.3)*(h&&h.k===w.a?1.15:1),fb=B.ordu*(.85+R()*.3)*(h&&h.k===w.b?1.15:1);
  const f=(fa/fb-1)*30+(R()-.5)*16;w.c=kis(w.c+f,-100,100);
  A.ordu=Math.max(8,A.ordu*(f<0?.96:.98));B.ordu=Math.max(8,B.ordu*(f>0?.96:.98));
  G.diyar.hazine-=20;G.diyar.huzur=kis(G.diyar.huzur-1,0,100);
  if(Math.abs(w.c)>=100||w.ay>=10){const [K,Y]=w.c>=0?[w.a,w.b]:[w.b,w.a];const kz=G.komsu[K],yn=G.komsu[Y];
    ilerle(K,12);kz.iliski=kis(kz.iliski+5,-100,100);yn.ordu*=.75;yn.iliski=kis(yn.iliski-12,-100,100);G.icSavas=L.filter(x=>x!==w);
    const s=`${kz.k}, ${ek(yn.k,'a')} karşı savaşı kazandı. ${yn.k}, Taç'ın kendisini korumadığını unutmayacak.`;rapor.push(s);gunluk(s)}
  else if(w.ay%3===1)rapor.push(`${A.k}–${B.k} savaşı sürüyor (${Math.abs(w.c)<10?'güçler denk':(w.c>=0?A.k:B.k)+' üstün'}).`)}}

/* ---- Varrow'un yemini: taht hırsı ilerledikçe küskün krallar Varrow'a bağlanır ---- */
function yeminAyi(rapor){const v=G.komsu.varrow;if(!v||!v.bagli||v.tamam||v.hirs!=='taht')return;
  if(v.ilerleme>=55&&!G.bayrak.vYemin){const L=KRALLIKLAR.filter(k=>k!=='varrow'&&k!==v.rakip&&bagliMi(k)&&G.komsu[k].iliski<5);
    G.bayrak.vYemin=L;G.bayrak.vYeminAy=G.ay;if(G.ben.koltuk==='gozcu'&&L.length)rapor.push(`Casusların fısıldıyor: ${L.map(k=>G.komsu[k].k).join(', ')} Varrow'a gizli yemin etti.`)}
  // yemin listesini güncel tut: bağlılığı yükselen kral yeminden döner
  if(G.bayrak.vYemin)G.bayrak.vYemin=G.bayrak.vYemin.filter(k=>bagliMi(k)&&G.komsu[k].iliski<25);}

/* ---- kin: sana düşman hükümdarlar konseyde aleyhine para döker ---- */
function kinAyi(rapor){for(const k of bagliler()){const kr=G.komsu[k];if(kr.sana>-40||R()>.06)continue;
  const p=pick(konseyKisileri().filter(x=>x.acgoz>40||x.hane===k));if(!p)continue;p.taraf=k;p.tarafAy=G.ay+6;p.sirOyuncu++;p.iliski=kis(p.iliski-6,-100,100);
  if(G.ben.koltuk==='gozcu'||R()<.4)rapor.push(`${ek(kr.huk.ad,'in')} altını senin aleyhine dönüyor: ${p.ad} hakkında söylenti topluyor.`)}}

function hikayeAyi(rapor){
  // hükümdarlar ölür
  for(const k of KRALLIKLAR){const kr=G.komsu[k];if(!kr||!kr.huk)continue;const r=kr.huk.yas>52?(kr.huk.yas-52)*.0012:.0003;if(R()<r)hukumdarOlum(k,rapor)}
  if(G.bayrak.gumruk)G.diyar.hazine-=20;
  icSavasAyi(rapor);yeminAyi(rapor);kinAyi(rapor);
  // çözülmemiş sınır çatışması savaşa dönebilir
  const c=G.bayrak.cekisme;if(c&&c.ay<G.ay-1){G.bayrak.cekisme=null;if(R()<.4)icSavasBaslat(c.a,c.b,rapor,'sınır çatışması çözülmedi')}
  // casuslar: hırsı yavaşlatır, ara sıra sır getirir
  for(const k of KRALLIKLAR){const kr=G.komsu[k];if(!(kr.casus>G.ay))continue;ilerle(k,-.25);
    if(R()<.08){const p=pick(konseyKisileri().filter(x=>(x.hane===k||x.taraf===k)&&x.sirAday.length));if(p){const tur=p.sirAday.splice(0,1)[0];G.ben.sirlar.push({kim:p.id,tur});rapor.push(`${kr.k} sarayındaki casusun bir sır yolladı: ${p.ad} ${sirD(p.id,tur)}.`)}}}
}
{const _f=krallikAyi;krallikAyi=function(rapor){const r=_f(rapor);hikayeAyi(rapor);return r}}

/* Varrow ayaklanırsa yeminli krallar katılır */
{const _f=ayaklanma;ayaklanma=function(k,rapor,neden,hirsla){const r=_f(k,rapor,neden,hirsla);
  if(k==='varrow'&&hirsla&&G.bayrak.vYemin&&G.bayrak.vYemin.length){const kr=G.komsu.varrow;const L=G.bayrak.vYemin.filter(x=>bagliMi(x)&&!savasta(x));
    for(const x of L){kr.ordu+=G.komsu[x].ordu*.6;G.komsu[x].iliski=kis(G.komsu[x].iliski-20,-100,100)}
    if(L.length)rapor.push(`${L.map(x=>G.komsu[x].k).join(' ve ')} yeminini tuttu: askerleri Varrow sancağı altında.`)}
  // iç savaştaki taraf Taç'a ayaklanırsa iç savaş biter
  if(icSavasta(k))G.icSavas=(G.icSavas||[]).filter(w=>w.a!==k&&w.b!==k);
  return r}}

/* ---- konsey: iç savaşa son ---- */
ONERGE.ic_baris={yetki:KOLTUKLAR,uygun:()=>!!(G.icSavas&&G.icSavas.length)&&G.diyar.hazine>=150,
  b:()=>{const w=(G.icSavas||[])[0];return w?`${G.komsu[w.a].k} ile ${G.komsu[w.b].k} arasında Taç barışı`:'Taç barışı (savaş kendiliğinden bitti)'},
  d:()=>'Hazineden 150 altınla iki krallığa barış dayatılır. İkisinin de Taç\'a bağlılığı +8.',
  eg:p=>{const w=(G.icSavas||[])[0];if(!w)return-40;return 10+(hz(p,'baris')?20:0)+(hz(p,'taht')?10:0)+((p.hane===w.a||p.taraf===w.a)&&w.c>20?-30:0)+((p.hane===w.b||p.taraf===w.b)&&w.c<-20?-30:0)},kral:1,
  uy:()=>{const w=(G.icSavas||[])[0];if(!w)return;G.diyar.hazine-=150;for(const k of [w.a,w.b])G.komsu[k].iliski=kis(G.komsu[k].iliski+8,-100,100);G.icSavas=[];gunluk('Taç iki krallığa barış dayattı.')}};

/* ---- entrika eylemleri ---- */
Object.assign(EYLEM,{
  kiskirt:{ad:'İki krallığı kışkırt',i:'backstab',hedef:'kHedef',d:'Bir krallığı rakibine karşı kışkırt (60 altın, 2 nüfuz). İkisinin de hırsı yavaşlar, belki birbirlerine savaş açarlar. Şüphe +4.',
    uygun:k=>G.ben.altin>=60&&G.ben.nufuz>=2&&(!k||bagliMi(G.komsu[k].rakip)),
    yap:k=>{const kr=G.komsu[k],r=kr.rakip,rk=G.komsu[r];ekle('altin',-60);ekle('nufuz',-2);ekle('suphe',4);ilerle(k,-6);ilerle(r,-6);
      const tmp=[];const sav=R()<.45&&icSavasBaslat(k,r,tmp,'senin mektupların');
      if(G.hizmet&&(G.hizmet.k===k||G.hizmet.k===r)){G.hizmet.guven=kis(G.hizmet.guven-10,0,100)}
      return sav?`Sahte mektuplar işini gördü: ${kr.k} ile ${rk.k} savaşa tutuştu. İkisi de Taç'a dönüp bakacak vakit bulamayacak.`:`${kr.k} ile ${rk.k} arasında kuşku ektin; ikisinin de hırsı yavaşladı (−6).`}},
  casus:{ad:'Saraya casus yerleştir',i:'eye-target',hedef:'kHedef',d:'Bir hükümdarın sarayına bir yıl için casus yerleştir (80 altın). Hırsı yavaşlar, adamlarının sırlarını getirir. Gözcübaşı için daha ucuz.',
    uygun:k=>G.ben.altin>=(G.ben.koltuk==='gozcu'?40:80)&&(!k||!(G.komsu[k].casus>G.ay)),
    yap:k=>{const kr=G.komsu[k];ekle('altin',G.ben.koltuk==='gozcu'?-40:-80);kr.casus=G.ay+12;
      const al=konseyKisileri().filter(p=>p.taraf===k).map(p=>p.ad);
      if(R()<.15){kr.sana=kis(kr.sana-20,-100,100);ekle('suphe',5);return`Casusun yakalandı! ${kr.huk.ad} öfkeli (−20), şüphe +5. Yine de içeride bir adamın kaldı.`}
      return`${kr.k} sarayında artık bir kulağın var.${al.length?` İlk haberi: ${al.join(', ')} ${kr.k} kesesinden besleniyor.`:''}`}}
});
{const _f=eylemBaslat;eylemBaslat=async function(id,kartI){const e=EYLEM[id];
  if(e&&e.hedef==='kHedef'){const k=await secListe(e.ad,bagliler().map(k=>{const kr=G.komsu[k];return{v:k,dis:!e.uygun(k),html:`<b>${esc(kr.ad)}</b><span>${esc(kr.huk.ad)} · hırs: ${HIRS[kr.hirs].ad} %${Math.round(kr.ilerleme)}${id==='kiskirt'?` · rakibi ${G.komsu[kr.rakip].k}`:''}${kr.casus>G.ay?' · casusun var':''}</span>`}}));
    if(!k)return;const r=kartI!=null&&G.deste?kartOyna(kartI,k):eylemYap(id,k);if(r)toast(r);ciz();return}
  return _f(id,kartI)}}

/* ---- olaylar ---- */
OLAY.push(
  {id:'kuzgunYemin',w:()=>G.bayrak.vYemin&&G.bayrak.vYemin.length&&!G.bayrak.vYeminBilinir&&bagliMi('varrow')?3:0,run:()=>{G.bayrak.vYeminBilinir=1;const L=G.bayrak.vYemin,ad=L.map(k=>G.komsu[k].k).join(', ');const ben=G.hizmet&&G.hizmet.k==='varrow';
    return{b:'Kuzgunun yemini',i:'raven',m:`Bir Varrow kâtibi sarhoşken konuştu: ${ad} hükümdarları gece yarısı Varrow sarayında Kral Aldwin'e yemin etmiş. Kuzgun sancağı kalktığında yanında olacaklar.`,s:[
      {t:'Krala bildir',d:'Kralın gözü +6, Varrow\'un hırsı −12, yeminlilerin yarısı geri çekilir. Varrow sana kin duyar.',f:()=>{ekle('goz',6);ilerle('varrow',-12);G.bayrak.vYemin=L.filter((_,i)=>i%2);G.komsu.varrow.sana=kis(G.komsu.varrow.sana-25,-100,100);if(ben&&G.hizmet.tur==='gizli'){G.hizmet.guven=kis(G.hizmet.guven-30,0,100)}return'Kral yemin edenlere birer mektup yazdırdı; bazıları hemen bağlılık bildirdi.'}},
      ...(ben?[{t:'Yemine tanık ol',d:'Varrow\'un güveni +15, hırsı +5. Şüphe +6.',f:()=>{G.hizmet.guven=kis(G.hizmet.guven+15,0,100);ilerle('varrow',5);ekle('suphe',6);return'Kuzgun yüzüğünü öptün. Artık geri dönüş yok.'}}]:[]),
      {t:'Duymamış ol',d:'',f:()=>'Kâtibin sözleri şarap kokusuyla birlikte dağıldı.'}]}}},
  {id:'borcKrizi',w:()=>G.diyar.borc>=1000&&bagliMi('saltmere')&&son('borcKrizi',18)?2.2:0,run:()=>{const s=G.komsu.saltmere;
    return{b:'Saltmere alacağını istiyor',i:'anchor',m:`${s.huk.ad} borcun faizini artık beklemeyecek. Elçisi konseyin önünde defteri açtı: ya ödeme, ya teminat.`,s:[
      {t:'Hazineden 300 öde',d:'Borç −300, Saltmere bağlılığı +8.',ok:()=>G.diyar.hazine>=300,f:()=>{G.diyar.hazine-=300;G.diyar.borc=Math.max(0,G.diyar.borc-300);s.iliski=kis(s.iliski+8,-100,100);return'Defter kapandı, şimdilik.'}},
      {t:'Limanların gümrüğünü teminat ver',d:'Borç −500, ama Saltmere\'nin ticaret hırsı +20, Taç\'ın geliri ayda −20.',f:()=>{G.diyar.borc=Math.max(0,G.diyar.borc-500);ilerle('saltmere',20);G.bayrak.gumruk=1;return'Saltmere kâtipleri Taç limanlarına yerleşti.'}},
      {t:'Reddet',d:'Saltmere bağlılığı −20, 6 ay ambargo.',f:()=>{s.iliski=kis(s.iliski-20,-100,100);G.bayrak.ambargo=G.ay+6;return'Saltmere gemileri limanlarımıza uğramıyor.'}}]}}},
  {id:'cenaze',w:()=>G.bayrak.cenaze&&G.bayrak.cenaze.ay>=G.ay-1?2.5:0,run:()=>{const c=G.bayrak.cenaze;G.bayrak.cenaze=null;const kr=G.komsu[c.k];
    return{b:`${c.eski} için yas`,i:'candle-light',m:`${kr.ad} karalar bağladı. Yeni hükümdar ${kr.huk.ad} tahtına yeni oturdu; ilk kimin elini sıkacağını herkes merak ediyor.`,s:[
      {t:'Cenazeye bizzat git (60 altın)',d:`${kr.huk.ad} sana ilişkisi +20.`,ok:()=>G.ben.altin>=60,f:()=>{ekle('altin',-60);kr.sana=kis(kr.sana+20,-100,100);return`${kr.huk.ad} seni yanına çağırdı ve uzun uzun konuştu.`}},
      {t:'Taç adına başsağlığı yaz',d:'Bağlılığı +6, kralın gözü +2.',f:()=>{kr.iliski=kis(kr.iliski+6,-100,100);ekle('goz',2);return'Mektup sarayda yüksek sesle okundu.'}},
      {t:'Başka bir hak iddiacısını gizlice destekle (80 altın)',d:'Krallık zayıflar: ordu −20%, hırsı −15, bağlılığı −10. Şüphe +8.',ok:()=>G.ben.altin>=80,f:()=>{ekle('altin',-80);ekle('suphe',8);kr.ordu*=.8;ilerle(c.k,-15);kr.iliski=kis(kr.iliski-10,-100,100);return`${kr.k} sarayında bir kuzen tahtta hak iddia etti; aylarca kendi içleriyle uğraşacaklar.`}}]}}}
);
Object.assign(OLAY_SAHNE,{kuzgunYemin:'kuzgun',borcKrizi:'hazine',cenaze:'gece'});

/* ---- sadakat davetinin etkisi aynı krallıkta 6 ay içinde yarıya iner ---- */
{const _f=sadakatDavet;sadakatDavet=function(k){const kr=G.komsu[k];const yakin=(kr.davetAy??-99)>G.ay-6;const i0=kr.iliski,p0=kr.ilerleme;const r=_f(k);
  if(kr.hirs==='taht'){kr.ilerleme=p0;}
  if(yakin){kr.iliski=i0+(kr.iliski-i0)/2;kr.ilerleme=p0+(kr.ilerleme-p0)/2;kr.davetAy=G.ay;return r.replace('+6','+3').replace('−5','−2,5')+' (Kısa süre önce de davet etmiştin; etkisi yarıya indi.)'}
  kr.davetAy=G.ay;return kr.hirs==='taht'?r.replace(/, hırsı −5\./,'. Ama kan iddiası davetle silinmez.'):r}}

/* ---- son ekranı: hikâyen ---- */
const HIKAYE_ONEMLI=/⚑|kurtuldun|konseye girdi|atadı|Mühürdar|tahta çıktı|öldü|ayaklan|bastırıldı|bağımsız|hırsına ulaştı|zafer|yenilgi|hizmet|anlaşma|ilan etti|azledildi|azletti|Highmarch|barış dayattı|savaş başladı/;
function hikayeHTML(){const gor=new Set();const L=G.log.filter(s=>HIKAYE_ONEMLI.test(s)&&!/halkı adını anıyor/.test(s)).reverse().filter(s=>{const g=s.replace(/^[^·]*· /,'').replace(/(ayaklandı|savaş ilan etti).*$/,'$1');if(gor.has(g))return false;gor.add(g);return true});if(!L.length)return'';
  const sec=L.length<=8?L:[...L.slice(0,3),...L.slice(-5)];
  return`<div class="hikaye"><h3>Hikâyen</h3><ol>${sec.map(s=>`<li>${esc(s.replace(/^(.+?) · \1: /,'$1 · '))}</li>`).join('')}</ol></div>`}
{const _f=sonaBak;sonaBak=function(){const r=_f();const s=$('dlgIc')&&$('dlgIc').querySelector('.son .puan');if(s&&G&&G.son)s.insertAdjacentHTML('beforebegin',hikayeHTML());return r}}

/* ---- ilk aylarda ipuçları ---- */
const IPUCU=[
  'Gündemdeki önergelere oy ver. Bir üye kararsızsa "İkna et" ya da bildiğin bir sırla oyunu çevirebilirsin. Oylama ay sonunda.',
  'Elin sekmesinde her ay destenden kartlar çekersin; 3 eylem puanınla (Mühürdar 4) bunlardan birkaçını oynarsın. Kartlar birbirini besler: önce Ziyafet, sonra Görüş; önce Söylenti, sonra İkna. Köşesinde 0 yazan kartlar bedavadır.',
  'Gündüz işin bitince "Geceye geç": oylar mühürlenir, gece yalnız mor gölge kartları oynanır ama bir hamle ve bir gölge kartı fazladan kazanırsın. Gece sır ararken daha zor yakalanırsın.',
  'Krallıklar sekmesine bak: her krallığın bir hırsı var. Birine gizlice hizmet edip altın kazanabilir ya da Taç\'a sadık kalıp hırslarını frenleyebilirsin.',
  'Mühürdarlık en büyük koltuk. Kral, koltuk boşalınca kralın gözü, şöhret ve ilişkiye bakarak atar.',
  'Şüphe 60\'ı geçerse soruşturma açılır, 100 olursa sonun gelir. Gözcübaşı izleri silebilir.',
  'Yüce Taç sekmesindeki harita krallıkların bağlılığını ve hırsını gösterir. Taranmış toprak ayaklanan ya da kopan krallıktır.'
];
function ipucuHTML(){if(!G||G.ay>=IPUCU.length||G.bayrak.ipucuYok)return'';
  return`<div class="kart ipucu"><h3>${ic('open-book')} İpucu</h3><p>${IPUCU[G.ay]}</p><button class="kucuk" data-ipucu-kapat>İpuçlarını kapat</button></div>`}
{const _f=gundemHTML;gundemHTML=function(){return ipucuHTML()+_f()}}
{const _f=baglan;baglan=function(){_f();const b=$('pano').querySelector('[data-ipucu-kapat]');if(b)b.onclick=()=>{G.bayrak.ipucuYok=1;panoCiz()}}}

/* ---- harita ve Krallıklar sekmesi: iç savaş, casus, yemin ---- */
const K_KONUM={thornwick:[300,48],carrow:[330,382],saltmere:[540,250]};
{const _f=haritaCiz;haritaCiz=function(){let s=_f();const ek2=(G.icSavas||[]).map(w=>{const p=k=>K_KONUM[k]||H_MERKEZ[k];const [x1,y1]=p(w.a),[x2,y2]=p(w.b),mx=(x1+x2)/2,my=(y1+y2)/2;
    return`<path d="M${x1} ${y1}Q${mx} ${my-30} ${x2} ${y2}" fill="none" stroke="#8a2a1a" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${mx}" cy="${my-15}" r="11" fill="#f0c8b0" stroke="#8a2a1a" stroke-width="1.6"/>${hIkon('crossed-swords',mx,my-15,14,'#8a2a1a')}`}).join('');
  return ek2?s.replace(/<\/svg>$/,ek2+'</svg>'):s}}
{const _f=krallikHTML;krallikHTML=function(){let o=_f();
  const w=(G.icSavas||[])[0];if(w){const A=G.komsu[w.a],B=G.komsu[w.b];o=`<div class="kart icSavasKart"><h3>${ic('crossed-swords')} ${esc(A.k)} – ${esc(B.k)} savaşı</h3><p class="alt">${w.ay?w.ay+'. ay · ':'Yeni başladı · '}${Math.abs(w.c)<10?'güçler denk':(w.c>=0?A.k:B.k)+' üstün ('+Math.abs(Math.round(w.c))+')'}. Taç her ay 20 altın ve huzur kaybediyor. Konseyde "Taç barışı" önergesiyle durdurulabilir.</p></div>`+o}
  return o}}
{const _f=krallikHTML;krallikHTML=function(){let o=_f();for(const k of KRALLIKLAR){const kr=G.komsu[k];const ekler=[];if(kr.casus>G.ay)ekler.push('casusun var');if(G.bayrak.vYeminBilinir&&(G.bayrak.vYemin||[]).includes(k))ekler.push('Varrow\'a yeminli');if(icSavasta(k))ekler.push('savaşta');
  if(ekler.length)o=o.replace(`<button class="kucuk" data-gorus="${k}"`,`<span class="etiket">${ekler.join(' · ')}</span> <button class="kucuk" data-gorus="${k}"`)}return o}}

/* büyük olaylar (sahneli) hikâyeye girer */
{const _f=sor;sor=function(o){if(o&&o.id&&typeof OLAY_SAHNE!=='undefined'&&OLAY_SAHNE[o.id]&&o.b&&G&&!G.son)gunluk(`⚑ ${o.b}`);return _f(o)}}
