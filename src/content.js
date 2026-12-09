/* =============== yeni içerik: başlangıç senaryoları, deniz ticareti =============== */
/* ---------- senaryolar ---------- */
const SCEN={
  nehir:{ad:'Nehir lordu',i:'castle',d:'Whitebrook’a bağlı sakin bir nehir kenti. Dengeli başlangıç; önce şehrini kur.',z:'Kolay'},
  sinir:{ad:'Sınır beyi',i:'crossed-swords',d:'Ironcrag krallığının en uç kalesi. Daha güçlü ordu ve surlar, ama Whitebrook ile savaş daha ilk gün başlıyor.',z:'Zor'},
  surgun:{ad:'Sürgün varis',i:'crown',d:'Kimseye bağlı değilsin ve Whitebrook tahtında hakkın var. Ünlü ama yalnızsın; eski kral seni sevmiyor.',z:'Orta'}};
function applyScen(k){U.scen=k;G.scen=k;const pc=G.pc;
  if(k==='sinir'){G.log=G.log.filter(l=>!/senin efendin/.test(l.txt||''));log(`${G.P.name}, Blackwater lordu oldu. ${KN('demirkaya')} kralı ${kingLo('demirkaya').name} senin efendin.`,'g');C(0).k='demirkaya';G.liege='demirkaya';G.court=null;courtSync();G.laws=null;intSync();
    const kg=kingLo('demirkaya'),old=G.lords[G.kings.akdere];if(kg)kg.op=25;if(old)old.op=-15;
    G.army.u.M+=30;G.army.u.O+=20;G.army.u.H+=10;pc.walls=2;C(0).walls=2;pc.gold+=20;G.un+=10;
    declareWar('demirkaya','akdere','sınır anlaşmazlığı');log('Ironcrag ile Whitebrook arasında savaş başladı: kalen cephenin tam ortasında.','r')}
  if(k==='surgun'){G.log=G.log.filter(l=>!/senin efendin/.test(l.txt||''));G.indep=true;C(0).k='oyuncu';KING.oyuncu.renk='#2f7a6a';G.claims.akdere=true;G.un=120;pc.gold=420;G.truce[rk('oyuncu','akdere')]=G.turn+12;
    const old=G.lords[G.kings.akdere];if(old)old.op=-35;G.laws=null;intSync();log('Sürgündesin: Whitebrook tahtında hakkın var. Eski kral 12 tur sonra sana saldırabilir.','r')}
  if(k!=='nehir')chron(`Senaryo: ${SCEN[k].ad}.`)}
{const _n=newGame;newGame=function(opt){_n(opt);applyScen(opt.scen||U.scen||'nehir')}}
function scenHTML(){U.scen=U.scen||'nehir';return`<h3>Senaryo</h3><div class="backs scens">${Object.entries(SCEN).map(([k,s])=>`<button class="back" data-scen="${k}" aria-pressed="${U.scen===k}">${ic(s.i)}<h4>${s.ad}</h4><small class="scz">${s.z}</small><p>${s.d}</p></button>`).join('')}</div>`}
{const _s=showStart;showStart=function(){_s();let el=document.getElementById('scenBox');if(!el){el=document.createElement('div');el.id='scenBox';const h=[...document.querySelectorAll('#startOv h3')].find(x=>/Geçmişi/.test(x.textContent));(h||$('backs')).before(el)}el.innerHTML=scenHTML()};UI.showStart=showStart}
document.addEventListener('click',e=>{const b=e.target.closest('[data-scen]');if(!b)return;U.scen=b.dataset.scen;document.querySelectorAll('[data-scen]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
/* ---------- deniz ticareti: limandan uzak pazarlara gemi seferi ---------- */
const SEA=[{k:'guney',ad:'Güney limanları',t:3,risk:.12,m:[1.25,1.6]},{k:'dogu',ad:'Doğu adaları',t:5,risk:.2,m:[1.45,2.05]}];
const fleetMax=()=>hasW('liman')?1+(lvlSum('pazar')>=3?1:0):0;
const seaBase=g=>{const b=bestSell(g);return clamp(b?b.p:GOODS[g].p,GOODS[g].p*.7,GOODS[g].p*1.1)},escCost=q=>Math.round(30+q*.6);
const fleetsOut=()=>(G.fleets||[]).length;
function sendFleet(g,q,dest,conv){const D=SEA.find(x=>x.k===dest);q=Math.min(q,Math.floor((G.pc.stock[g]||0)/10)*10);if(q<20)return'';if(!D||fleetsOut()>=fleetMax()||G.pc.stock[g]<q)return'';const cc=conv?escCost(q):0;if(G.pc.gold<cc)return'';
  G.pc.stock[g]-=q;G.pc.gold-=cc;G.fleets=G.fleets||[];const m=D.m[0]+R()*(D.m[1]-D.m[0]);G.fleets.push({g,q,dest,conv:!!conv,p:seaBase(g),back:G.turn+D.t,m,risk:D.risk*(conv?.35:1)});
  log(`Gemi yola çıktı: ${q} ${GOODS[g].ad.toLocaleLowerCase('tr-TR')} → ${D.ad}${conv?' (refakatli)':''}.`);return`Gemi ${D.ad} yolunda; ${D.t} tur sonra döner.`}
function fleetTick(){if(!G.fleets)return;for(const f of [...G.fleets]){if(G.turn<f.back)continue;G.fleets=G.fleets.filter(x=>x!==f);const D=SEA.find(x=>x.k===f.dest),r=R();
  const val=Math.round(f.q*(f.p||GOODS[f.g].p)*f.m);
  if(r<f.risk*.5){log(`Fırtına! ${D.ad} dönüşünde gemin battı; ${f.q} ${GOODS[f.g].ad.toLocaleLowerCase('tr-TR')} denizin dibinde.`,'r');chron('Bir ticaret gemisi fırtınada battı.')}
  else if(r<f.risk){const v=Math.round(val*.45);G.pc.gold+=v;log(`Korsanlar gemini bastı! Yükün yarısından çoğu gitti; kurtarılan maldan yalnızca ${v} altın kaldı (beklenen ~${val}).`,'r')}
  else{G.pc.gold+=val;G.stats.traded+=f.q;G.stats.sea=(G.stats.sea||0)+1;addUn(3);gainXP('tic',8);log(`Gemin ${D.ad}’ndan döndü: ${f.q} ${GOODS[f.g].ad.toLocaleLowerCase('tr-TR')} ${val} altına satıldı (×${f1(f.m)}).`,'g');if(G.stats.sea===1)chron('İlk deniz seferi kârla döndü.')}}}
{const _m=mercTick;mercTick=function(){_m();fleetTick()}}
function seaHTML(){const mx=fleetMax();if(!mx)return`<div class="pn"><h3 style="margin-top:0">${ic('sailboat')} Deniz ticareti</h3><p class="sub">Uzak limanlara gemi göndermek için önce Yapılar sekmesinden <b>Nehir Limanı</b> eserini kur.</p></div>`;
  U.seaG=U.seaG&&G.pc.stock[U.seaG]>=20?U.seaG:GK.filter(g=>G.pc.stock[g]>=20).sort((a,b)=>GOODS[b].p*G.pc.stock[b]-GOODS[a].p*G.pc.stock[a])[0];U.seaQ=U.seaQ||40;U.seaD=U.seaD||'guney';
  const out=(G.fleets||[]).map(f=>`<li>${GOODS[f.g].ad} ×${f.q} → ${SEA.find(x=>x.k===f.dest).ad} · ${f.back-G.turn} tur${f.conv?' · refakatli':''}</li>`).join('');
  const g=U.seaG,q=g?Math.min(U.seaQ,Math.floor(G.pc.stock[g]/10)*10):0,D=SEA.find(x=>x.k===U.seaD),cc=escCost(q),bp=g?seaBase(g):0;
  return`<div class="pn"><h3 style="margin-top:0">${ic('sailboat')} Deniz ticareti <small class="sub">${fleetsOut()}/${mx} gemi</small></h3><p class="sub">Malı kervan kapasitesinden bağımsız olarak uzak limanlara gönder. Uzak pazarlar yüksek öder ama fırtına ve korsan riski var.</p>${out?`<ul class="sub">${out}</ul>`:''}
   ${fleetsOut()<mx&&g?`<div class="sea"><label>Yük <select data-sea="g">${GK.filter(x=>G.pc.stock[x]>=20).map(x=>`<option value="${x}" ${x===g?'selected':''}>${GOODS[x].ad} (${f0(G.pc.stock[x])})</option>`).join('')}</select></label>
   <div class="kseg">${[20,40,60].map(n=>`<button class="sm" data-seaq="${n}" aria-pressed="${U.seaQ===n}" ${G.pc.stock[g]<n?'disabled':''}>${n}</button>`).join('')}</div>
   <div class="kseg">${SEA.map(s=>`<button class="sm" data-sead="${s.k}" aria-pressed="${U.seaD===s.k}">${s.ad}<small>${s.t} tur · ×${s.m[0]}–${s.m[1]} · risk %${f0(s.risk*100)}</small></button>`).join('')}</div>
   <div class="row"><button class="pri" data-seago="0" ${q<20?'disabled':''}>Gemiyi gönder</button><button data-seago="1" ${q<20||G.pc.gold<cc?'disabled':''}>Refakatle gönder (${cc} altın, risk %${f0(D.risk*35)})</button></div>
   <p class="sub">${q} birim · tahmini dönüş ${f0(q*bp*D.m[0])}–${f0(q*bp*D.m[1])} altın; yakın pazarda bugün ~${f0(q*bp)}. Değerli mallar (şarap, silah, kumaş) denizde daha çok kazandırır.</p></div>`:fleetsOut()<mx?'<p class="sub">Göndermek için en az 20 birimlik bir malın olmalı.</p>':''}</div>`}
{const _x=econExtra;econExtra=function(tab){return _x(tab)+(tab==='pazar'?seaHTML():'')}}
$('pane').addEventListener('click',e=>{const b=e.target.closest('[data-seaq],[data-sead],[data-seago]');if(!b||b.disabled||BUSY||!G)return;e.stopPropagation();
  if(b.dataset.seaq)U.seaQ=+b.dataset.seaq;else if(b.dataset.sead)U.seaD=b.dataset.sead;else{const g=U.seaG,q=Math.min(U.seaQ,Math.floor(G.pc.stock[g]/10)*10);sendFleet(g,q,U.seaD,b.dataset.seago==='1')}save();render()},true);
$('pane').addEventListener('change',e=>{const s=e.target.closest('[data-sea]');if(!s)return;U.seaG=s.value;render()});
ACH.push(['deniz','Deniz aslanı','sailboat','Üç deniz seferi kârla dönsün.',()=>(G.stats.sea||0)>=3,15]);
if(document.getElementById('startOv').classList.contains('show'))showStart();
