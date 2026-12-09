/* =============== entrika: güvenilirlik, iyilik borçları, sırlar, hırslar, saray haberleri =============== */
const AMB={toprak:{ad:'Toprak',i:'castle',d:'Yeni topraklar ister: savaşları ve fetihleri destekler.'},koltuk:{ad:'Divan koltuğu',i:'scroll-unfurled',d:'Divanda koltuk ister: koltuk sahiplerini kıskanır.'},
  taht:{ad:'Taht',i:'crown',d:'Gizlice tahtı ister: kralı zayıflatan her şeyi destekler.'},servet:{ad:'Servet',i:'two-coins',d:'Altın ister: vergi ve gümrük kararlarında cebine bakar, rüşvete açıktır.'},
  huzur:{ad:'Huzur',i:'dove',d:'Barış ve istikrar ister: savaşlara ve yeni vergilere karşıdır.'}};
const SECRET={zimmet:{ad:'Zimmet',d:'Kraliyet vergisinden para çalıyor.'},ihanet:{ad:'İhanet',d:'Yabancı bir kralla gizlice yazışıyor.'},
  gayri:{ad:'Gayrimeşru varis',d:'Varisi aslında kendi çocuğu değil.'},kafir:{ad:'Sapkınlık',d:'Gizli bir tarikata bağlı.'}};
const TRUST=[[80,'Sözü senettir','up'],[60,'Güvenilir','up'],[40,'Değişken',''],[20,'Sözüne güvenilmez','dn'],[0,'Yalancı','dn']];
const trustTxt=()=>TRUST.find(x=>G.trust>=x[0]);
function addTrust(v,txt){G.trust=clamp((G.trust??60)+v,0,100);if(txt)log(`Güvenilirlik ${sg(v)}: ${txt}`,v>=0?'g':'r')}
function intSync(){if(!G)return;G.trust??=60;G.news=G.news||[];G.icd=G.icd||{};
  for(const lo of Object.values(G.lords)){lo.rel=lo.rel||{};lo.fav=lo.fav||0;
    if(!lo.amb){const t=lo.tr,w={toprak:t.includes('cesur')?3:1,koltuk:t.includes('hirsli')?3:1,taht:t.includes('hirsli')?2:.4,servet:t.includes('cimri')?3:1,huzur:t.includes('sabirli')||t.includes('adil')||t.includes('dindar')?3:1};
      if(lo.king){w.taht=0;w.koltuk=0}let x=R()*Object.values(w).reduce((a,b)=>a+b,0);lo.amb=Object.keys(w).find(k=>(x-=w[k])<0)||'huzur'}
    if(lo.secChk==null){lo.secChk=1;lo.sec=R()<.45?{t:pick(Object.keys(SECRET)),known:false,used:false}:null}}
  for(const lo of Object.values(G.lords))for(const id in lo.rel)if(!G.lords[id])delete lo.rel[id];
  const L=G.laws=G.laws||{};if(!L.r)Object.assign(L,{r:1,vergi:G.tribRate||.1,gumruk:true,asker:.3,otorite:1,realm:G.liege})}
/* yasalar krallığa bağlıdır; biat değişirse sıfırlanır */
function law(k){if(!G.laws||G.trust==null)intSync();const L=G.laws;if(L.realm!==(G.indep?'oyuncu':G.liege)){Object.assign(L,{vergi:.1,gumruk:true,asker:.3,otorite:1,realm:G.indep?'oyuncu':G.liege});G.tribRate=0}return L[k]}
const ambKnown=lo=>lo.ambKnown||G.P.sk.dip>=9;
function relTxt(r){return r==='aile'?'akraba':r==='dost'?'dost':r==='kan'?'kan davalı':''}
function setRel(a,b,r){if(!a||!b||a===b)return;a.rel=a.rel||{};b.rel=b.rel||{};if(r){a.rel[b.id]=r;b.rel[a.id]=r}else{delete a.rel[b.id];delete b.rel[a.id]}}
function news(txt,k,cls){G.news=G.news||[];G.news.unshift({t:G.turn,k,txt});G.news=G.news.slice(0,14);if(k===myK()||k==='*')log(`Saray haberi: ${txt}`,cls||'')}
/* görüşe etkiler: iyilik, hırs, düşmanımın düşmanı, güvenilirlik */
function opIntrigue(lo){let b=(lo.fav||0)*4+((G.trust??60)-60)/5;const same=C(lo.city)&&C(lo.city).k===myK();
  if(same&&lo.amb==='koltuk'&&seatOf())b-=10;if(same&&lo.amb==='taht'&&G.claims[G.liege])b-=8;
  const rv=G.court&&G.court.rival;if(rv&&rv!==lo.id&&lo.rel&&lo.rel[rv])b+=lo.rel[rv]==='kan'?8:-8;return b}

/* ---------- lordlar kendi aralarında: evlilik, kan davası, dostluk, koltuk ---------- */
function aiCourt(){intSync();
  const ct=G.court;if(ct){const seen=new Set();for(const k in ct.seats){const v=ct.seats[k];if(v&&seen.has(v))ct.seats[k]=null;else if(v)seen.add(v)}}
  if(ct&&!G.indep&&kingLo()&&R()<.08){const s=Object.keys(ct.seats).find(x=>!ct.seats[x]);const c=s&&realmLords().filter(l=>l.id!==ct.rival&&!Object.values(ct.seats).includes(l.id)).sort((a,b)=>b.loy-a.loy)[0];
    if(c){ct.seats[s]=c.id;news(`Kral ${kingLo().name}, ${c.name} adlı lordu ${SEATS[s].ad} yaptı.`,myK());if(c.amb==='koltuk')c.loy=clamp(c.loy+10,0,100)}}
  const realms=[...new Set(Object.values(G.lords).filter(l=>!l.king).map(l=>C(l.city).k))].filter(k=>KING[k]&&!KING[k].free);
  for(const k of realms){if(R()>(k===myK()?.22:.1))continue;const ls=realmLords(k),king=G.lords[G.kings[k]];if(ls.length<1)continue;
    const a=pick(ls),others=ls.filter(x=>x!==a),b=others.length?pick(others):null,ty=R();
    if(b&&ty<.22&&!a.rel[b.id]){const ka=a.kids.find(x=>!x.spouse&&x.age>=14),kb=b.kids.find(x=>!x.spouse&&x.age>=14);if(ka&&kb){ka.spouse=kb.name;kb.spouse=ka.name;setRel(a,b,'aile');news(`${a.name} (${C(a.city).name}) ile ${b.name} (${C(b.city).name}) çocuklarını evlendirdi; iki hane artık akraba.`,k)}}
    else if(b&&ty<.42&&a.rel[b.id]!=='aile'){setRel(a,b,'kan');a.loy=clamp(a.loy-4,0,100);b.loy=clamp(b.loy-4,0,100);news(`${a.name} ile ${b.name} arasında ${pick(['sınır taşları yüzünden','bir av kazasında','bir düğünde çıkan kavgada','bir köyün vergisi yüzünden'])} kan davası başladı.`,k,'r')}
    else if(b&&ty<.56&&!a.rel[b.id]){setRel(a,b,'dost');news(`${a.name} ile ${b.name} birlikte ava çıktı; dost oldular.`,k)}
    else if(b&&ty<.64&&a.rel[b.id]==='kan'&&R()<.5){setRel(a,b,null);news(`${a.name} ile ${b.name} kan davasını kapattı.`,k)}
    else if(ty<.76&&king){/* koltuk peşindeki lord */if(k===myK()&&G.court){const s=Object.keys(G.court.seats).find(x=>!G.court.seats[x]);if(s&&a.amb==='koltuk'&&!Object.values(G.court.seats).includes(a.id)){G.court.seats[s]=a.id;a.loy=clamp(a.loy+10,0,100);news(`${a.name} kralı pohpohlayıp boş ${SEATS[s].ad} koltuğuna oturdu.`,k)}}
      else{a.loy=clamp(a.loy+6,0,100);news(`${a.name} krala değerli bir hediye gönderdi.`,k)}}
    else if(ty<.88&&a.sec&&!a.sec.known&&a.sec.t==='zimmet'&&king){a.sec=null;a.loy=clamp(a.loy-15,0,100);a.un=Math.max(0,a.un-30);
      if(k===myK()&&G.court){const s=Object.keys(G.court.seats).find(x=>G.court.seats[x]===a.id);if(s)G.court.seats[s]=null}news(`Kralın müfettişleri ${a.name} adlı lordun vergiden para çaldığını ortaya çıkardı. Lord gözden düştü.`,k,'r')}
    else if(a.amb==='taht'&&a.loy<40&&k===myK()&&G.court&&G.court.faction&&!G.court.faction.members.includes(a.id)){G.court.faction.members.push(a.id);news(`${a.name} hoşnutsuzların hizbine katıldı.`,k,'r')}}}

/* ---------- lord eylemleri (oyuncu) ---------- */
const spyCost=()=>Math.max(25,45-G.P.sk.dip*2);
function spyChance(lo){return clamp(Math.round(45+skillM('dip')*4+(hasTr('kurnaz')?10:0)-lo.sk.dip*4),10,90)}
function supCost(lo){return lo.king?140:80}
function medTarget(lo){const id=Object.keys(lo.rel||{}).find(x=>lo.rel[x]==='kan'&&G.lords[x]);return id?G.lords[id]:null}
function medChance(lo){const o=medTarget(lo);if(!o)return 0;return clamp(Math.round(20+skillM('dip')*4+(lo.op+o.op)/4+(G.trust-50)/3),5,90)}
function loanChance(lo){return clamp(Math.round(10+lo.op/1.5+(G.trust-50)/2-(lo.tr.includes('cimri')?20:0)-Math.max(0,-lo.fav)*15),0,90)}
async function intrAct(k,lo,x){intSync();const pc=G.pc;gainXP('dip',4);
  if(k==='spy'){const c=spyCost();if(pc.gold<c)return'Altın yetmiyor.';pc.gold-=c;lo.spyT=G.turn;
    if(R()*100<spyChance(lo)){lo.ambKnown=true;const s=lo.sec;if(s)s.known=true;gainXP('dip',8);
      return`Casusun ${lo.name} hakkında bilgi topladı. Hırsı: ${AMB[lo.amb].ad}. ${s?`Bir sırrı var: ${SECRET[s.t].ad} (${SECRET[s.t].d})`:'Saklayacak bir sırrı yok gibi görünüyor.'}`}
    if(R()<.35){addOp(lo,-20,'Casusunu yakaladı');addTrust(-5,`${lo.name} casusunu yakaladı`);return'Casusun yakalandı! Lord öfkeli, adın lekelendi.'}return'Casusun bir şey öğrenemeden döndü.'}
  if(k==='support'){const c=supCost(lo);if(pc.gold<c)return'Altın yetmiyor.';pc.gold-=c;lo.supT=G.turn;lo.fav++;addOp(lo,5,'Zor gününde destek oldu');return`${lo.name} desteğini unutmayacak: sana bir iyilik borçlu.`}
  if(k==='loan'){lo.loanT=G.turn;if(R()*100<loanChance(lo)){const n=lo.king?160:90;pc.gold+=n;lo.fav--;return`${lo.name} sana ${n} altın verdi. Artık ona bir iyilik borçlusun; bir gün isteyecek.`}addOp(lo,-3,'Borç istedi');return'Borç vermeyi reddetti.'}
  if(k==='favor'){if(lo.fav<1)return'';lo.fav--;
    if(x==='gold'){const n=lo.king?150:80;pc.gold+=n;return`${lo.name} borcunu ödedi: +${n} altın.`}
    if(x==='troops'){const n=lo.king?30:15;G.army.u.H+=Math.round(n*.6);G.army.u.O+=Math.round(n*.4);return`${lo.name} sana ${n} asker gönderdi.`}
    if(x==='praise'){const king=kingLo();if(!king)return'';addOp(king,10,`${lo.name} onu övdü`);return`${lo.name} kralın yanında seni övdü.`}}
  if(k==='blackmail'){const s=lo.sec;if(!s||!s.known||s.used)return'';s.used=true;addOp(lo,-30,'Ona şantaj yaptı');
    const leak=R()<.2;if(leak){addTrust(-15,'Şantajın duyuldu');addUn(-10)}
    if(x==='gold'){const n=lo.king?250:120;pc.gold+=n;return`${lo.name} susman için ${n} altın ödedi.${leak?' Ama şantaj kulaktan kulağa yayıldı.':''}`}
    if(x==='favor'){lo.fav+=3;return`${lo.name} artık sana üç iyilik borçlu.${leak?' Ama şantaj duyuldu.':''}`}
    if(x==='seat'){const ct=G.court;const s2=Object.keys(ct.seats).find(z=>ct.seats[z]===lo.id);if(s2){ct.seats[s2]=null;return`${lo.name} ${SEATS[s2].ad}${hv(SEATS[s2].ad,'lıktan')} çekildi.${leak?' Ama şantaj duyuldu.':''}`}return''}
    if(x==='exempt'){G.tribEx=G.turn+8;return`Kral iki yıl senden vergi almayacak.${leak?' Ama şantaj duyuldu.':''}`}}
  if(k==='expose'){const s=lo.sec;if(!s||!s.known)return'';lo.sec=null;addOp(lo,-50,'Sırrını herkese açtı');addUn(10);lo.un=Math.max(0,lo.un-40);
    if(lo.king){for(const l of realmLords(lo.k))l.loy=clamp(l.loy-15,0,100);news(`${lo.name} hakkındaki skandal (${SECRET[s.t].ad.toLocaleLowerCase('tr-TR')}) bütün krallıkta konuşuluyor.`,'*','r');return`Skandal patladı: ${KN(lo.k)} lordlarının krala güveni sarsıldı.`}
    lo.loy=clamp(lo.loy-20,0,100);const ct=G.court;const s2=ct&&Object.keys(ct.seats).find(z=>ct.seats[z]===lo.id);if(s2)ct.seats[s2]=null;
    const king=G.lords[G.kings[C(lo.city).k]];if(king&&(s.t==='ihanet'||s.t==='zimmet')&&C(lo.city).k===myK())addOp(king,12,`${lo.name} ihanetini ortaya çıkardı`);
    for(const id in lo.rel)if(lo.rel[id]!=='kan'&&G.lords[id])addOp(G.lords[id],-8,`Yakını ${lo.name} rezil etti`);
    news(`${lo.name} (${C(lo.city).name}) hakkında skandal: ${SECRET[s.t].d.toLocaleLowerCase('tr-TR')}${s2?` ${SEATS[s2].ad}${hv(SEATS[s2].ad,'lığını')} kaybetti.`:''}`,C(lo.city).k,'r');return`${lo.name} rezil oldu${s2?` ve ${SEATS[s2].ad}${hv(SEATS[s2].ad,'lığını')} kaybetti`:''}.`}
  if(k==='mediate'){const o=medTarget(lo);if(!o)return'';lo.medT=G.turn;if(R()*100<medChance(lo)){setRel(lo,o,null);lo.fav++;o.fav++;addOp(lo,8,'Kan davasını çözdü');addOp(o,8,'Kan davasını çözdü');addTrust(3);addUn(8);
      return`${lo.name} ile ${o.name} senin aracılığınla barıştı. İkisi de sana bir iyilik borçlu.`}addOp(lo,-4,'Aracılığı beceriksizdi');addOp(o,-4,'Aracılığı beceriksizdi');return'Taraflar uzlaşmadı; ikisi de sana kırgın.'}
  return''}

/* ---------- saray olayları (bağımsızken de) ---------- */
const IEV=[
 {id:'iyilikiste',w:()=>Object.values(G.lords).some(l=>l.fav<0)?8:0,run:()=>{const lo=pick(Object.values(G.lords).filter(l=>l.fav<0)),ask=pick(['gold','troops']);
   const n=ask==='gold'?(lo.king?150:80):Math.round(tot(G.army.u)*.2);
   return choose('İyilik borcu','shaking-hands',`${esc(lo.name)} (${esc(C(lo.city).name)}) sana olan iyiliğini hatırlatıyor: ${ask==='gold'?`${n} altın`:`${n} askerlik bir birlik`} istiyor.`,[
   {t:ask==='gold'?`${n} altın gönder`:`${n} asker gönder`,d:'Borcun kapanır, güvenilirlik +3.',ok:()=>ask==='gold'?G.pc.gold>=n:tot(G.army.u)>=n&&n>0,f:()=>{if(ask==='gold')G.pc.gold-=n;else for(const t of UT)G.army.u[t]=Math.max(0,G.army.u[t]-Math.round(G.army.u[t]*.2));lo.fav++;addOp(lo,6,'İyiliğini ödedi');addTrust(3);return'Borcunu ödedin.'},c:'g'},
   {t:'Reddet',d:'Güvenilirlik −10, görüşü −20.',f:()=>{lo.fav=0;addOp(lo,-20,'İyilik borcunu ödemedi');addTrust(-10,`${lo.name}’e borcunu ödemedin`);return'Sözünü tutmadın.'},c:'r'}])}},
 {id:'yardim',w:()=>!G.indep&&realmLords().length?2.5:0,run:()=>{const lo=pick(realmLords()),need=pick(['tahil','odun','tas']),n=40;
   return choose('Komşu lord yardım istiyor','wheat',`${esc(lo.name)} (${esc(C(lo.city).name)}) zor bir mevsim geçiriyor ve senden ${n} ${GOODS[need].ad.toLocaleLowerCase('tr-TR')} istiyor. Karşılığında iyilik borçlu kalacak.`,[
   {t:`${n} ${GOODS[need].ad.toLocaleLowerCase('tr-TR')} gönder`,d:'Sana bir iyilik borçlu olur, görüşü +8.',ok:()=>G.pc.stock[need]>=n,f:()=>{G.pc.stock[need]-=n;lo.fav++;addOp(lo,8,'Kıtlıkta yardım etti');return`${lo.name} sana borçlu.`},c:'g'},
   {t:'Kibarca reddet',d:'Görüşü −4.',f:()=>{addOp(lo,-4,'Yardım etmedi');return'Yardım etmedin.'}}])}},
 {id:'sirsat',w:()=>Object.values(G.lords).some(l=>l.sec&&!l.sec.known&&(l.sec.tk||-99)+40<=G.turn)?2:0,run:()=>{const lo=pick(Object.values(G.lords).filter(l=>l.sec&&!l.sec.known&&(l.sec.tk||-99)+40<=G.turn));lo.sec.tk=G.turn;/* aynı sır 10 yıl içinde yeniden satılmaz */
   return choose('Fısıltı','hooded-figure',`Bir uşak, ${esc(lo.name)} (${esc(C(lo.city).name)}) hakkında bir sır bildiğini söylüyor. 30 altına anlatacak.`,[
   {t:'30 altın ver',d:'Sırrı öğrenirsin; şantaj ya da ifşa için kullanabilirsin.',ok:()=>G.pc.gold>=30,f:()=>{G.pc.gold-=30;lo.sec.known=true;lo.ambKnown=true;return`${lo.name}: ${SECRET[lo.sec.t].ad}. ${SECRET[lo.sec.t].d}`},c:'g'},
   {t:'Uşağı kov',d:'Hiçbir şey olmaz.',f:()=>'Dedikoduya kulak asmadın.'}])}},
 {id:'muttefikcagri',w:()=>allyCall()?20:0,run:async()=>{const c=allyCall();if(!c)return;const{lo,w}=c;G.icd['call'+lo.id+'_'+w.id]=1;const ms=warSide(w,lo.k),es=ms==='A'?'D':'A';
   return choose('Müttefik çağrısı','crossed-swords',`Müttefikin ${esc(KN(lo.k))}, ${esc(w[es].map(KS).join(', '))} ile savaşta ve senden yardım istiyor. Antlaşma seni bağlıyor.`,[
   {t:'Sancağımı kaldırıyorum',d:'Savaşa onun tarafında girersin. Güvenilirlik +5, görüşü +15.',f:()=>{w[ms].push('oyuncu');addOp(lo,15,'Çağrısına uydu');addTrust(5);log(`Müttefikin ${KN(lo.k)} yanında savaşa girdin.`,'g');return'Savaştasın.'},c:'g'},
   {t:'Reddet',d:'İttifak bozulur. Güvenilirlik −15, görüşü −25.',f:()=>{lo.ally=false;addOp(lo,-25,'Çağrısına uymadı');addTrust(-15,'Müttefikini yalnız bıraktın');return'İttifak bozuldu.'},c:'r'}])}}];
function allyCall(){if(!G.indep)return null;for(const lo of Object.values(G.lords)){if(!lo.ally||!lo.king)continue;const w=G.wars.find(w=>(w.A.includes(lo.k)||w.D.includes(lo.k))&&!w.A.includes('oyuncu')&&!w.D.includes('oyuncu'));
    if(w&&!G.icd['call'+lo.id+'_'+w.id]){const es=warSide(w,lo.k)==='A'?'D':'A';if(w[es].some(k=>G.lords[G.kings[k]]&&G.lords[G.kings[k]].ally))continue;return{lo,w}}}return null}
async function intrigueEvents(){if(G.over)return;intSync();if((G.icd.last||-99)+3>G.turn)return;
  const el=IEV.map(e=>({e,w:(G.icd[e.id]||-99)+20>G.turn?0:e.w()}))/* aynı entrika olayı en sık 5 yılda bir */.filter(x=>x.w>0);if(!el.length)return;
  const forced=el.filter(x=>x.w>=20);if(!forced.length&&R()>.3)return;const pool=forced.length?forced:el;
  let x=R()*pool.reduce((s,a)=>s+a.w,0),i=0;while(i<pool.length-1&&x>pool[i].w){x-=pool[i].w;i++}
  const e=pool[i].e;G.icd[e.id]=G.turn;G.icd.last=G.turn;await e.run()}
function intrigueTick(){intSync();if((G.trust??60)<60)G.trust=Math.min(60,G.trust+.25);aiCourt()}

/* ---------- müttefiki savaşa çağır (oyuncu) ---------- */
function callChance(lo,w){warInit(w);return clamp(Math.round(30+lo.op/2+(G.trust-50)/1.5-(G.armies[lo.k]?0:30)-G.wars.filter(x=>x!==w&&(x.A.includes(lo.k)||x.D.includes(lo.k))).length*25),3,95)}
function callAlly(lo,w){const ch=callChance(lo,w),ms=warSide(w,'oyuncu');lo.callT=G.turn;
  if(R()*100<ch){w[ms].push(lo.k);addOp(lo,-3);log(`${KN(lo.k)} çağrına uyup savaşa katıldı.`,'g');return`${KN(lo.k)} sancağını kaldırdı ve savaşa katıldı!`}
  lo.refused=(lo.refused||0)+1;if(lo.refused>=2){lo.ally=false;log(`${KN(lo.k)} ittifakı bozdu.`,'r');return`${KN(lo.k)} yine reddetti; ittifak bozuldu.`}addOp(lo,-5,'Savaşına çağırdı');return`${KN(lo.k)} “şimdi olmaz” dedi.`}

/* ---------- savaş ilanı: hedef ve haklı sebep ---------- */
function casusBelli(k){const lo=G.lords[G.kings[k]];const tr=(G.truce[rk('oyuncu',k)]||0)>G.turn;
  if(lo&&lo.ally)return{id:'ihanet',ad:'Müttefike ihanet',d:'Bu hükümdarla ittifakın var. Saldırırsan ittifak bozulur ve herkes ihanetini konuşur.',trust:-30,un:-25,op:-15};
  if(tr)return{id:'ateskes',ad:'Ateşkesi bozmak',d:'Ateşkes sürüyor. Bütün hükümdarlar sözünü çiğnediğini görecek.',trust:-30,un:-20,op:-20};
  if(G.claims[k])return{id:'hak',ad:'Taht hakkı',d:'Hanedanının bu tahta meşru hakkı var.',trust:0,un:5,op:0};
  if(lo&&lo.op<=-30||(G.insult&&G.insult[k]||0)>G.turn)return{id:'hakaret',ad:'Hakaret',d:'Sana karşı düşmanca davrandılar; savaş için haklı bir sebebin var.',trust:-2,un:0,op:-3};
  if(G.cities.some(c=>c.k===k&&myCities().some(m=>hops(m.id)[c.id]===1)))return{id:'sinir',ad:'Sınır anlaşmazlığı',d:'Zayıf bir bahane: sınır köyleri tartışmalı.',trust:-6,un:0,op:-5};
  return{id:'yok',ad:'Sebepsiz saldırı',d:'Haklı bir sebebin yok. Hükümdarlar seni saldırgan olarak görecek.',trust:-15,un:-10,op:-12}}
function warGoals(k){return G.cities.filter(c=>c.k===k&&!c.cap).sort((a,b)=>(hops(0)[a.id]||9)-(hops(0)[b.id]||9))}
async function warDialog(lo){const k=lo.k,cb=casusBelli(k),gs=warGoals(k);let goal=gs[0]?gs[0].id:null;
  const html=`<p>${esc(KN(k))} ile savaşa girmek üzeresin. Onların ordusu ${f0(tot(G.armies[k]?.u||{}))}, seninki ${f0(tot(G.army.u))} asker.</p>
   <div class="kv"><span>Savaş sebebi</span><b class="${cb.trust<0?'dn':'up'}">${cb.ad}</b></div><p class="sub">${cb.d}${cb.trust?` Güvenilirlik ${sg(cb.trust)}.`:''}${cb.un?` Ün ${sg(cb.un)}.`:''}${cb.op?` Bütün hükümdarların görüşü ${sg(cb.op)}.`:''}</p>
   ${gs.length?`<label class="fld">Savaş hedefi (barışta istenecek şehir)<select id="wgoal">${gs.map(c=>`<option value="${c.id}">${esc(c.name)} · ${f0(c.pop)} nüfus · ${hops(0)[c.id]} gün yol</option>`).join('')}</select></label>`:'<p class="sub">Başkent dışında şehirleri yok: hedef yalnızca zafer.</p>'}`;
  const p=ask('Savaş ilan et',html,[{t:'Vazgeç',v:0},{t:'Savaş!',v:1,pri:1}]);setTimeout(()=>{const s=$('wgoal');if(s)s.onchange=()=>goal=+s.value},60);
  if(!await p)return null;const w=declareWar('oyuncu',k,cb.ad.toLocaleLowerCase('tr-TR'));if(!w)return null;w.goal=goal;lo.ally=false;
  if(cb.trust)addTrust(cb.trust,cb.ad);if(cb.un)addUn(cb.un);if(cb.op)for(const l of Object.values(G.lords))if(l.king&&l.k!==k)addOp(l,cb.op,cb.ad);return w}

/* ---------- barış masası ---------- */
function peaceVal(w,T){const es=warSide(w,myK())==='A'?'D':'A',lo=G.lords[G.kings[w[es][0]]];const why=[];let ch=0;const add=(v,t)=>{v=Math.round(v);ch+=v;why.push([t,v])};
  const a=accept('peace',lo);for(const [t,v] of a.why)add(t==='Görüşü'?v/3:v,t==='Görüşü'?'Sana görüşü (barışta az önemli)':t);add(25,'Taslak masaya kondu');
  if(T.city!=null){const c=C(T.city);add(-(28+c.pop/80),`${c.name} isteniyor`);if(w.goal===c.id)add(8,'Savaş hedefi zaten bu')}
  if(T.mine!=null){const c=C(T.mine);add(25+c.pop/90,`${c.name} veriliyor`)}
  if(T.gold>0)add(-T.gold/8,`${T.gold} altın tazminat isteniyor`);if(T.gold<0)add(-T.gold/6,`${-T.gold} altın veriliyor`);
  if(T.truce===24)add(-6,'Uzun ateşkes');if(T.truce===8)add(4,'Kısa ateşkes');return{ch:clamp(ch,0,95),why,lo}}
async function peaceTable(w){warInit(w);const ms=warSide(w,myK()),es=ms==='A'?'D':'A',ek=w[es][0],T={city:null,mine:null,gold:0,truce:16};
  const theirs=G.cities.filter(c=>w[es].includes(c.k)&&!c.cap&&c.lord!=='p'),mine=myCities().filter(c=>c.id!==0);
  const sel=(id,lab,opts)=>`<label class="fld">${lab}<select id="${id}">${opts}</select></label>`;
  const html=`<p>${esc(KN(ek))} ile barış taslağı hazırla. Skor ${sg(scoreMine(w))}, onların yorgunluğu ${f0(w.ex[es])}.</p><div class="ptab">
   ${sel('pt_c','Onlardan şehir',`<option value="">—</option>${theirs.map(c=>`<option value="${c.id}">${esc(c.name)}${w.goal===c.id?' (hedef)':''}</option>`).join('')}`)}
   ${sel('pt_m','Bizden şehir',`<option value="">—</option>${mine.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}`)}
   ${sel('pt_g','Tazminat',[500,250,100,0,-100,-250].map(g=>`<option value="${g}" ${g===0?'selected':''}>${g>0?`Onlar ${g} altın öder`:g<0?`Biz ${-g} altın öderiz`:'Yok'}</option>`).join(''))}
   ${sel('pt_t','Ateşkes',[8,16,24].map(t=>`<option value="${t}" ${t===16?'selected':''}>${t/4} yıl</option>`).join(''))}</div><div id="pt_acc"></div>`;
  const upd=()=>{const a=peaceVal(w,T);const el=$('pt_acc');if(el)el.innerHTML=accHTML(a)};
  const p=ask('Barış masası',html,[{t:'Vazgeç',v:0},{t:'Teklifi gönder',v:1,pri:1}]);
  setTimeout(()=>{const bind=(id,f)=>{const s=$(id);if(s)s.onchange=()=>{f(s.value);upd()}};bind('pt_c',v=>T.city=v===''?null:+v);bind('pt_m',v=>T.mine=v===''?null:+v);bind('pt_g',v=>T.gold=+v);bind('pt_t',v=>T.truce=+v);upd()},60);
  if(!await p)return'';const a=peaceVal(w,T);gainXP('dip',10);
  if(T.gold<0&&G.pc.gold<-T.gold)return'Söz verdiğin tazminatı ödeyecek altının yok.';
  if(R()*100>=a.ch){addOp(a.lo,-3,'Barış teklifini reddetti');return`${KN(ek)} teklifini reddetti.`}
  const parts=[];if(T.city!=null){{const c=C(T.city),o=c.lord;if(o&&G.lords[o]&&!G.lords[o].king)delete G.lords[o];c.k=myK();c.siege=null;c.lord='p'}parts.push(`${C(T.city).name} artık senin`)}
  if(T.mine!=null){const c=C(T.mine);c.k=ek;c.lord=mkLord(newName(),30,c.id,ek);parts.push(`${c.name} onlara geçti`)}
  if(T.gold>0){G.pc.gold+=T.gold;parts.push(`${T.gold} altın tazminat aldın`)}if(T.gold<0){G.pc.gold+=T.gold;parts.push(`${-T.gold} altın tazminat ödedin`)}
  endWar(w,`${KN(ek)} ile barış imzalandı${parts.length?': '+parts.join(', '):''}.`);for(const x of w.A)for(const y of w.D)G.truce[rk(x,y)]=G.turn+T.truce;
  if(T.city!=null)addUn(25);addTrust(2);return`Barış imzalandı${parts.length?': '+parts.join(', '):''}. Ateşkes ${T.truce/4} yıl.`}

/* =============== divan oylamaları ve yasalar =============== */
const pct=v=>`%${Math.round(v*100)}`;
const ESTN={kilise:{ad:'Başpiskopos',i:'church'},lonca:{ad:'Loncalar reisi',i:'scales'}};
const MOT={
 vergiUp:{ad:'Vasal vergisini artır',i:'two-coins',d:()=>`Vasal vergisi ${pct(law('vergi'))} → ${pct(law('vergi')+.05)}`,ok:()=>law('vergi')<.149,f:()=>{G.laws.vergi=Math.round((G.laws.vergi+.05)*100)/100}},
 vergiDown:{ad:'Vasal vergisini düşür',i:'two-coins',d:()=>`Vasal vergisi ${pct(law('vergi'))} → ${pct(law('vergi')-.05)}`,ok:()=>law('vergi')>.051,f:()=>{G.laws.vergi=Math.round((G.laws.vergi-.05)*100)/100}},
 gumruk:{ad:'İç gümrükleri kaldır',i:'scales',d:()=>'Krallık içi ticarette gümrük %4 → %0. Lordlar gümrük gelirini kaybeder.',ok:()=>law('gumruk'),f:()=>{G.laws.gumruk=false}},
 gumrukKoy:{ad:'İç gümrükleri geri getir',i:'scales',d:()=>'Krallık içi ticarette gümrük %0 → %4.',ok:()=>!law('gumruk'),f:()=>{G.laws.gumruk=true}},
 askerUp:{ad:'Asker yükümlülüğünü artır',i:'spears',d:()=>`Savaşta kral, vasal ordusunun ${pct(law('asker'))} → ${pct(law('asker')+.1)} kadarını isteyebilir.`,ok:()=>law('asker')<.39,f:()=>{G.laws.asker=Math.round((G.laws.asker+.1)*10)/10}},
 askerDown:{ad:'Asker yükümlülüğünü azalt',i:'spears',d:()=>`Vasal ordusundan istenen pay ${pct(law('asker'))} → ${pct(law('asker')-.1)}.`,ok:()=>law('asker')>.21,f:()=>{G.laws.asker=Math.round((G.laws.asker-.1)*10)/10}},
 otoriteUp:{ad:'Taç otoritesini güçlendir',i:'crown',d:()=>`Taç otoritesi ${law('otorite')} → ${law('otorite')+1}: lordlar krala daha sadık, hizip kurmak zorlaşır.`,ok:()=>law('otorite')<2,f:()=>{G.laws.otorite++}},
 otoriteDown:{ad:'Lordların haklarını genişlet',i:'scroll-unfurled',d:()=>`Taç otoritesi ${law('otorite')} → ${law('otorite')-1}: lordlar özgürleşir, kral zayıflar.`,ok:()=>law('otorite')>0,f:()=>{G.laws.otorite--}},
 savas:{ad:'Savaş ilanı',i:'crossed-swords',d:x=>`${KN(x)} ile savaşa girilsin.`,ok:x=>x&&!isEnemy(G.liege,x)&&(G.truce[rk(G.liege,x)]||0)<=G.turn&&!G.wars.some(w=>w.A.includes(G.liege)||w.D.includes(G.liege)),f:x=>{const w=declareWar(G.liege,x,'divan kararı');if(w)warInit(w)}},
 baris:{ad:'Barış yapılsın',i:'dove',d:x=>{const w=G.wars.find(y=>y.id===x);return w?`${w.A.concat(w.D).filter(k=>k!==G.liege&&k!==myK()).map(KS).join(', ')} ile savaş beyaz barışla bitsin.`:'Savaş bitti.'},ok:x=>G.wars.some(y=>y.id===x),f:async x=>{const w=G.wars.find(y=>y.id===x);if(w)await settleWar(w,'W')}},
 imtiyaz:{ad:'Blackwater’a vergi imtiyazı',i:'scroll-unfurled',d:()=>'Blackwater iki yıl krala vergi ödemesin.',ok:()=>G.tribEx<=G.turn,f:()=>{G.tribEx=G.turn+8}}};
function estSync(){const ct=G.court;if(!ct.est||ct.est.realm!==ct.realm)ct.est={realm:ct.realm,kilise:{name:'Bishop '+newName(),op:10},lonca:{name:'Guildmaster '+newName(),op:5}};return ct.est}
function voters(m){const ct=G.court,king=kingLo(),V=[],seatOfLo=id=>Object.keys(ct.seats).find(s=>ct.seats[s]===id);estSync();
  if(king&&!regentMe())V.push({id:king.id,name:`Kral ${king.name}`,w:3,kind:'king',lo:king});
  for(const lo of realmLords())V.push({id:lo.id,name:lo.name,w:1+(seatOfLo(lo.id)?1:0)+(lo.un>=120?1:0),kind:'lord',lo,seat:seatOfLo(lo.id)});
  for(const e of ['kilise','lonca'])V.push({id:e,name:`${ESTN[e].ad} ${ct.est[e].name.split(' ').pop()}`,w:1,kind:'est',e});
  V.push({id:'p',name:`Sen (${G.P.name})`,w:1+(seatOf()?1:0)+(G.un>=150?1:0)+(regentMe()?3:0),kind:'p'});return V}
function stance(v,m){const t=m.t,why=[];let s=0;const add=(x,txt)=>{x=Math.round(x);if(!x)return;s+=x;why.push([txt,x])};
  const ex=G.wars.filter(w=>w.A.includes(G.liege)||w.D.includes(G.liege)),exh=ex.reduce((a,w)=>a+(w.ex?w.ex[warSide(w,G.liege)]:0),0);
  if(v.kind==='king'){const lo=v.lo;if(m.by===lo.id)return{s:100,why:[['Önergeyi o verdi',100]]};
    add({vergiUp:40,vergiDown:-45,gumruk:-10,gumrukKoy:10,askerUp:25,askerDown:-30,otoriteUp:60,otoriteDown:-70,savas:-10+(lo.tr.includes('cesur')?25:0)-ex.length*30,baris:-20+exh/2,imtiyaz:-30}[t]||0,'Tacın çıkarı');
    if(m.by==='p')add(lo.op/2,'Sana görüşü');return{s,why}}
  if(v.kind==='est'){const e=v.e,eo=G.court.est[e].op;
    add((e==='kilise'?{savas:-35,baris:40,vergiUp:-10,otoriteUp:10,otoriteDown:-10,imtiyaz:0}:{gumruk:45,gumrukKoy:-45,vergiUp:-30,vergiDown:20,savas:-20,baris:25,askerUp:-10,imtiyaz:-5})[t]||0,e==='kilise'?'Kilisenin tutumu':'Tüccarların çıkarı');
    if(m.by===G.kings[G.liege])add(12,'Taca bağlılık');if(m.by==='p'||m.my)add(eo/3*(m.my===-1?-1:1),'Sana yakınlığı');if(m.lob[v.id])add(m.lob[v.id],'İkna ve bağış');return{s,why}}
  if(v.kind==='lord'){const lo=v.lo,loy=(lo.loy??55)-55,a=lo.amb;
    const base={vergiUp:-22-(a==='servet'?25:0)+loy/2,vergiDown:30+(a==='servet'?20:0)-loy/2,gumruk:-10-(a==='servet'?20:0),gumrukKoy:10+(a==='servet'?15:0),
      askerUp:-20+(a==='toprak'?20:0)-(a==='huzur'?15:0)+loy/3,askerDown:15-(a==='toprak'?20:0)-loy/3,otoriteUp:-35+loy-(a==='taht'?30:0),otoriteDown:30-loy+(a==='taht'?25:0),
      savas:-5+(a==='toprak'?40:0)-(a==='huzur'?40:0)+(lo.tr.includes('cesur')?15:0)-ex.length*20,baris:-10+(a==='huzur'?40:0)-(a==='toprak'?30:0)+exh/2+(100-(lo.loy??55))/10,
      imtiyaz:-20-(a==='koltuk'?10:0)+lo.op/2}[t]||0;add(base,a&&ambKnown(lo)?`Hırsı: ${AMB[a].ad.toLocaleLowerCase('tr-TR')}`:'Kendi çıkarı');
    if(m.by==='p')add(lo.op/3,'Sana görüşü');else if(m.by&&G.lords[m.by]){const r=lo.rel[m.by];if(m.by===G.kings[G.liege])add(((lo.loy??55)-38)*.9,'Krala sadakati');if(r)add(r==='kan'?-35:25,`Önergeyi veren ${relTxt(r)}`)}
    if(m.lob[v.id])add(m.lob[v.id],'Senin lobin');return{s,why}}
  return{s,why}}
function voteOf(v,m){if(v.kind==='p')return m.my||0;if(m.lock[v.id])return m.lock[v.id];const s=stance(v,m).s;return s>12?1:s<-12?-1:0}
function tally(m,final){let y=0,n=0;const res={};for(const v of voters(m)){let x=voteOf(v,m);if(final&&!x&&v.kind!=='p')x=stance(v,m).s+(R()-.5)*30>0?1:-1;res[v.id]=x;if(x>0)y+=v.w;else if(x<0)n+=v.w}return{y,n,res}}
function canPropose(){if(G.indep||!kingLo())return false;const ct=G.court;return !ct.motion&&(ct.myMot||-99)+8<=G.turn&&(seatOf()||G.un>=120||regentMe())}
function motionOpts(){const o=[];for(const t of ['vergiDown','gumruk','gumrukKoy','askerDown','otoriteDown','imtiyaz','vergiUp','askerUp','otoriteUp'])if(MOT[t].ok())o.push({t});
  for(const w of G.wars)if((w.A.includes(G.liege)||w.D.includes(G.liege))&&w.A[0]!=='oyuncu'&&w.D[0]!=='oyuncu')o.push({t:'baris',x:w.id});
  for(const k of Object.keys(KING))if(k!==G.liege&&k!=='oyuncu'&&G.kings[k]&&MOT.savas.ok(k)&&G.cities.some(c=>c.k===k&&G.cities.some(d=>d.k===G.liege&&hops(d.id)[c.id]===1)))o.push({t:'savas',x:k});return o}
function newMotion(t,x,by){const ct=G.court;ct.motion={t,x,by,due:G.turn+2,my:by==='p'?1:0,lob:{},lock:{},tried:{},since:G.turn};if(by==='p')ct.myMot=G.turn;else ct.mcd=G.turn;ct.mlast=ct.mlast||{};ct.mlast[t]=G.turn;return ct.motion}
function motTxt(m){const M=MOT[m.t];return{ad:M.ad,d:M.d(m.x),by:m.by==='p'?'Sen':G.lords[m.by]?G.lords[m.by].name:'—'}}
function aiMotion(){const ct=G.court,king=kingLo();if(!king)return null;const L=law,ml=ct.mlast||{},cand=[],add=(w,t,x,by)=>{if(w>0&&MOT[t].ok(x)&&(ml[t]||-99)+16<=G.turn)cand.push({w,t,x,by})};
  const ex=G.wars.filter(w=>w.A.includes(G.liege)||w.D.includes(G.liege));
  add((ex.length?3:.6)+(king.tr.includes('cimri')?2:0),'vergiUp',null,king.id);add(ex.length?3:.4,'askerUp',null,king.id);add(.4,'gumruk',null,king.id);add(avgLoy(G.liege)<50?2:.5,'otoriteUp',null,king.id);
  for(const w of ex){warInit(w);const exh=w.ex[warSide(w,G.liege)];if(w.A[0]===G.liege||w.D[0]===G.liege){add(exh>=40?3:0,'baris',w.id,king.id);const hz=realmLords().find(l=>l.amb==='huzur');if(hz)add(exh>=25?2:0,'baris',w.id,hz.id)}}
  if(!ex.length){const tl=realmLords().find(l=>l.amb==='toprak');const tg=Object.keys(KING).filter(k=>k!==G.liege&&k!=='oyuncu'&&G.kings[k]&&MOT.savas.ok(k)&&G.cities.some(c=>c.k===k&&G.cities.some(d=>d.k===G.liege&&hops(d.id)[c.id]===1)));
    const mp=G.armies[G.liege]?apow(G.armies[G.liege].u):0,weak=tg.filter(k=>G.armies[k]&&apow(G.armies[k].u)<mp*.9);if(weak.length){const x=pick(weak);add(king.tr.includes('cesur')||king.tr.includes('hirsli')?1:.5,'savas',x,king.id);if(tl)add(1,'savas',x,tl.id)}}
  const sv=realmLords().find(l=>l.amb==='servet');if(sv){add(L('vergi')>.1?2:.8,'vergiDown',null,sv.id);add(L('gumruk')?0:1.5,'gumrukKoy',null,sv.id)}
  const tt=realmLords().find(l=>l.amb==='taht'||l.loy<35);if(tt)add(1,'otoriteDown',null,tt.id);
  if(ct.faction&&G.lords[ct.faction.lead])add(2,ct.faction.goal==='vergi'?'vergiDown':'otoriteDown',null,ct.faction.lead);
  if(!cand.length)return null;let r=R()*cand.reduce((s,c)=>s+c.w,0);const c=cand.find(c=>(r-=c.w)<0)||cand[0];return newMotion(c.t,c.x,c.by)}
async function councilTick(){if(G.indep||G.over)return;courtSync();intSync();const ct=G.court,king=kingLo();if(!king)return;
  const m=ct.motion;
  if(m){if(!MOT[m.t].ok(m.x)){ct.motion=null;return}if(G.turn>=m.due)await resolveMotion(m);return}
  if(ct.mcd==null)ct.mcd=G.turn;if(ct.mcd+7<=G.turn&&R()<.3){const nm=aiMotion();if(!nm)return;const T=motTxt(nm);
    log(`Divan toplanıyor: ${T.by} “${T.ad}” önergesini sundu (${T.d}). Oylama 2 tur sonra; Diplomasi sekmesinden oy ver ve lobi yap.`,'')}}
async function resolveMotion(m){const ct=G.court,king=kingLo(),T=motTxt(m),r=tally(m,true),pass=r.y>r.n,V=voters(m);ct.motion=null;
  if(pass)await MOT[m.t].f(m.x);
  const my=m.my;
  for(const v of V){const x=r.res[v.id];if(v.kind==='lord'&&my&&x){if(x===my)addOp(v.lo,3,'Divanda aynı safta durdunuz');else if(m.by===v.id&&pass!==(my===1))addOp(v.lo,-8,'Önergesini düşürdün')}
    if(v.kind==='est'&&my&&x===my)ct.est[v.e].op=clamp(ct.est[v.e].op+3,-100,100)}
  if(king&&m.by===king.id&&my){if(my===1)addOp(king,4,'Divanda onu destekledi');else addOp(king,pass?-4:-12,pass?'Divanda ona karşı çıktı':'Önergesini divanda düşürdü')}
  if(m.by==='p'){if(pass){addUn(8);gainXP('dip',12)}else addUn(-5)}
  log(`Divan: “${T.ad}” ${pass?'kabul edildi':'reddedildi'} (${r.y} evet, ${r.n} hayır).`,pass===(my!==-1)?'g':'r');
  if(my||m.by==='p')await UI.ask('Divan kararı',`<p><b>${esc(T.ad)}</b> — ${esc(T.d)}</p><p class="${pass?'up':'dn'}" style="font-size:1.1em"><b>${pass?'KABUL EDİLDİ':'REDDEDİLDİ'}</b> · ${r.y} evet / ${r.n} hayır</p>
   <table class="tbl dv"><tbody>${V.map(v=>`<tr><td>${esc(v.name)}</td><td>${v.w} oy</td><td class="${r.res[v.id]>0?'up':r.res[v.id]<0?'dn':''}">${r.res[v.id]>0?'Evet':r.res[v.id]<0?'Hayır':'Çekimser'}</td></tr>`).join('')}</tbody></table>`,[{t:'Tamam',v:1,pri:1}])}
/* lobicilik */
const bribeCost=v=>v.kind==='est'?60:v.lo&&v.lo.un>=120?70:45;
function persChance(v){const o=v.kind==='est'?G.court.est[v.e].op:v.lo.op;return clamp(Math.round(35+skillM('dip')*4+(G.trust-50)/2+o/4+(hasTr('kurnaz')?8:0)),5,90)}
function lobby(k,id){const m=G.court.motion;if(!m||!m.my)return'Önce kendi oyunu seç.';const v=voters(m).find(x=>x.id===id);if(!v||m.tried[id]&&(k==='pers'||k==='owe'))return'';const dir=m.my;gainXP('dip',3);
  if(k==='pers'){m.tried[id]=1;if(R()*100<persChance(v)){m.lob[id]=(m.lob[id]||0)+30*dir;return`${v.name} söylediklerini tarttı ve fikri değişmeye başladı.`}m.lob[id]=(m.lob[id]||0)-5*dir;return`${v.name} ikna olmadı.`}
  if(k==='bribe'){const c=bribeCost(v);if(G.pc.gold<c)return'Altın yetmiyor.';G.pc.gold-=c;m.tried[id]=1;
    if(v.kind==='est'){G.court.est[v.e].op=clamp(G.court.est[v.e].op+15,-100,100);m.lob[id]=(m.lob[id]||0)+30*dir;return`${v.name} bağışını kabul etti.`}
    if(v.lo.tr.includes('adil')){addOp(v.lo,-10,'Ona rüşvet teklif etti');addTrust(-5,'Rüşvet teklifin geri çevrildi');G.pc.gold+=c;return`${v.lo.name} rüşveti reddetti ve bunu herkese anlattı.`}
    m.lob[id]=(m.lob[id]||0)+(v.lo.amb==='servet'?55:35)*dir;return`${v.lo.name} keseyi aldı.`}
  if(k==='favor'){if(v.lo.fav<1)return'';v.lo.fav--;m.lock[id]=dir;return`${v.lo.name} borcunu oyuyla ödeyecek.`}
  if(k==='owe'){m.tried[id]=1;if(R()*100<loanChance(v.lo)+15){v.lo.fav--;m.lock[id]=dir;return`${v.lo.name} seninle oy verecek; karşılığında ona bir iyilik borçlusun.`}addOp(v.lo,-2);return`${v.lo.name} söz vermedi.`}
  if(k==='bm'){const s=v.lo.sec;if(!s||!s.known||s.used)return'';s.used=true;m.lock[id]=dir;addOp(v.lo,-30,'Ona şantaj yaptı');if(R()<.2){addTrust(-15,'Şantajın duyuldu');addUn(-10)}return`${v.lo.name} yüzü bembeyaz, seninle oy verecek.`}
  return''}
