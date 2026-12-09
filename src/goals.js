/* =============== hedefler: hanedan hırsı, dönem görevleri, şan defteri, puan, tarihçe =============== */
const stat=k=>(G.stats&&G.stats[k])||0;
const nWorks=()=>Object.keys(G.pc.works||{}).length;
const friends=v=>Object.values(G.lords).filter(l=>l.op>=v).length;
const TITLES=['Lord','Bey','Kont','Dük','Kral'];
/* ---------- hanedan hırsı: üç aşamalı büyük hedef ---------- */
const AMBS={
  tuccar:{ad:'Tüccar Prensi',i:'scales',d:'Kervanların diyarın her pazarına ulaşsın; hazinen dolup taşsın.',S:[
    [['Satılan/alınan mal',()=>stat('traded'),400],['Hazine',()=>G.pc.gold,700]],
    [['Satılan/alınan mal',()=>stat('traded'),1800],['Pazar seviyeleri',()=>lvlSum('pazar'),3],['Ticaret anlaşması',()=>Object.values(G.lords).filter(l=>l.treaty).length,2]],
    [['Satılan/alınan mal',()=>stat('traded'),5000],['Hazine',()=>G.pc.gold,3500],['Şehir eserleri',nWorks,4]]]},
  fatih:{ad:'Fatih',i:'crossed-swords',d:'Adın savaş meydanlarında anılsın; sancağın yeni surlarda dalgalansın.',S:[
    [['Kazanılan meydan savaşı',()=>stat('won'),2],['Ordu',()=>tot(G.army.u),150]],
    [['Kazanılan meydan savaşı',()=>stat('won'),6],['Fethedilen şehir',()=>stat('captured'),1]],
    [['Elindeki ve vasallarının şehirleri',()=>realmSize(),6],['Fethedilen şehir',()=>stat('captured'),3]]]},
  saray:{ad:'Saray Efendisi',i:'scroll-unfurled',d:'Kılıçla değil, sözle yönet: divan senin sesinle konuşsun.',S:[
    [['Güvenilirlik',()=>G.trust,65],['Görüşü 40+ lord',()=>friends(40),2]],
    [['Divan koltuğu (ya da kendi divanın)',()=>seatOf()||G.indep&&G.court&&G.court.my&&Object.values(G.court.my).some(x=>x)?1:0,1],['Görüşü 50+ lord',()=>friends(50),4],['Evlilik bağı',()=>Object.values(G.lords).filter(l=>l.married).length,1]],
    [['Naip ya da kral ol',()=>regentMe()||G.kingTitle?1:0,1],['Güvenilirlik',()=>G.trust,75]]]},
  tac:{ad:'Taç',i:'crown',d:'Blackwater’ın lordu olarak doğdun; kral olarak öleceksin.',S:[
    [['Unvan: Kont',()=>TITLES.indexOf(title()),2],['Ün',()=>G.un,150]],
    [['Bağımsızlık ya da taht hakkı',()=>G.indep||Object.values(G.claims).some(x=>x)?1:0,1],['Ün',()=>G.un,280]],
    [['Taç giy',()=>G.kingTitle?1:0,1]]]},
  bayindir:{ad:'Bayındır Şehir',i:'family-house',d:'Blackwater diyarın incisi olsun: kalabalık, tok ve mutlu.',S:[
    [['Nüfus',popTot,850],['İstikrar',()=>stability(),60]],
    [['Nüfus',popTot,1250],['Şehir eserleri',nWorks,3],['İstikrar',()=>stability(),65]],
    [['Nüfus',popTot,1750],['Katedral',()=>hasW('katedral')?1:0,1],['İstikrar',()=>stability(),70]]]}};
const AMBREW=[{gold:150,un:15},{gold:300,un:30},{gold:500,un:60}];
function ambStage(){return G.amb?G.amb.st:0}
function ambRows(k=G.amb&&G.amb.k,st=ambStage()){const A=AMBS[k];if(!A||st>=3)return[];return A.S[st].map(([t,f,n])=>{const v=f();return{t,v,n,ok:v>=n}})}
/* ---------- dönem görevleri ---------- */
const QT=[
  {k:'nufus',src:'Halk',i:'family-house',w:()=>housing()-popTot()>40?3:1,mk:()=>{const n=Math.round((popTot()+70)/10)*10;return{t:`Nüfusu ${n}’e çıkar`,f:'popTot',n}}},
  {k:'ambar',src:'Kâhya',i:'granary',w:()=>seasonOf(G.turn)<=1?3:1,mk:()=>{const n=Math.round(needsOf().food*6/10)*10+20;return{t:`Ambarda ${n} yiyecek biriktir (ekmek+balık)`,f:'food',n}}},
  {k:'ticaret',src:'Tüccarlar',i:'scales',w:()=>2,mk:()=>{const n=120+Math.round(G.turn*2/10)*10;return{t:`${n} birimlik ticaret yap`,f:'traded',n,base:stat('traded')}}},
  {k:'ordu',src:'Kral',i:'crossed-swords',w:()=>!G.indep&&atWarAny(myK())?5:!G.indep?1.5:1,mk:()=>{const n=Math.round((tot(G.army.u)+40)/10)*10;return{t:`Orduyu ${n} askere çıkar`,f:'army',n}}},
  {k:'istikrar',src:'Halk',i:'heart-plus',w:()=>stability()<62?3:.5,mk:()=>{const n=Math.min(82,Math.round(stability()+8));return{t:`İstikrarı %${n}’e çıkar`,f:'stab',n}}},
  {k:'hazine',src:'Hazinedar',i:'two-coins',w:()=>2,mk:()=>{const n=Math.round((G.pc.gold+220+G.turn*3)/50)*50;return{t:`Hazinede ${n} altın biriktir`,f:'gold',n}}},
  {k:'dost',src:'Saray',i:'shaking-hands',w:()=>2,mk:()=>{const ls=Object.values(G.lords).filter(l=>!isEnemy(myK(),l.k)&&l.op<60);if(!ls.length)return null;const lo=ls.sort((a,b)=>b.op-a.op)[0],n=Math.max(40,Math.round(lo.op+20));return{t:`${lo.name} (${C(lo.city).name}) ile dostluğu ${n}’e çıkar`,f:'op',n,lo:lo.id}}},
  {k:'zafer',src:'Kral',i:'castle',w:()=>atWarAny(myK())?4:0,mk:()=>({t:'Bir meydan savaşı kazan ya da bir şehir al',f:'win',n:1,base:stat('won')+stat('captured')})},
  {k:'bina',src:'Loncalar',i:'hammer-nails',w:()=>2,mk:()=>{const ps=G.pc.plots.filter(p=>p.b&&p.b!=='konak'&&p.lvl<BLD[p.b].max);if(!ps.length)return null;const p=pick(ps);return{t:`${BLD[p.b].ad} binasını ${p.lvl+1}. seviyeye çıkar`,f:'lvl',n:p.lvl+1,b:p.b}}}];
function qVal(q){switch(q.f){case'popTot':return popTot();case'food':return G.pc.stock.ekmek+G.pc.stock.balik;case'traded':return stat('traded')-q.base;case'army':return tot(G.army.u);
  case'stab':return stability();case'gold':return G.pc.gold;case'op':return G.lords[q.lo]?G.lords[q.lo].op:-999;case'win':return stat('won')+stat('captured')-q.base;case'lvl':return Math.max(0,...plotsOf(q.b).map(p=>p.lvl));}return 0}
function qReward(){const g=Math.round(60+G.turn*1.6);return{gold:g,un:5+Math.floor(G.turn/20)}}
function newQuest(){const pool=QT.map(x=>({x,w:G.qlast===x.k?0:x.w()})).filter(a=>a.w>0);let r=R()*pool.reduce((s,a)=>s+a.w,0),i=0;while(i<pool.length-1&&r>pool[i].w){r-=pool[i].w;i++}
  const T=pool[i]&&pool[i].x;if(!T)return;const q=T.mk();if(!q)return;if(qVal(Object.assign({base:0},q))>=q.n)return;Object.assign(q,{k:T.k,src:T.src,i:T.i,t0:G.turn,due:G.turn+8,rew:qReward()});q.base=q.base||0;G.quest=q;G.qlast=T.k}
/* ---------- şan defteri ---------- */
const ACH=[
  ['kis','İlk kış','snowflake-1','Bir yılı tamamla.',()=>G.turn>=4,5],
  ['kalabalik','Kalabalık','family-house','Nüfus 1000.',()=>popTot()>=1000,10],
  ['metropol','Diyarın incisi','castle','Nüfus 2000.',()=>popTot()>=2000,25],
  ['tuccar','Kervanbaşı','scales','1000 birim ticaret.',()=>stat('traded')>=1000,10],
  ['altin','Altın dağı','two-coins','Hazinede 3000 altın.',()=>G.pc.gold>=3000,15],
  ['kan','İlk kan','crossed-swords','Bir meydan savaşı kazan.',()=>stat('won')>=1,10],
  ['fatih','Fatih','castle','Bir şehir fethet.',()=>stat('captured')>=1,15],
  ['divan','Divanda bir sandalye','scroll-unfurled','Divan koltuğu edin.',()=>!!seatOf(),10],
  ['naip','Tahtın gölgesi','throne-king','Naip ol.',()=>regentMe(),20],
  ['bagimsiz','Kimsenin kulu','flag-objective','Bağımsızlığını kazan.',()=>G.indep,15],
  ['kral','Taç','crown','Kral ol.',()=>G.kingTitle,40],
  ['evlilik','Kan bağı','shaking-hands','Bir lord ailesiyle evlilik.',()=>Object.values(G.lords).some(l=>l.married),10],
  ['soz','Sözü senettir','shaking-hands','Güvenilirlik 85.',()=>G.trust>=85,15],
  ['sevgi','Halkın sevgilisi','heart-plus','İstikrar %80.',()=>stability()>=80,15],
  ['mimar','Mimar','hammer-nails','Dört şehir eseri.',()=>nWorks()>=4,15],
  ['sur','Taş üstüne taş','stone-wall','Surlar 3. seviye.',()=>G.pc.walls>=3,10],
  ['vasal','Vasalların efendisi','throne-king','Üç vasal.',()=>myVassals().length>=3,20],
  ['varis','Hanedan sürüyor','family-tree','Varisin tahta geçsin.',()=>!!G.flags.succ,15],
  ['yasli','Ak sakal','hourglass','60 yaşını gör.',()=>G.P.age>=60,10],
  ['dost','Sevilen lord','laurel-crown','Beş lordun görüşü 50+.',()=>friends(50)>=5,15],
  ['un','Destan','laurel-crown','Ün 500.',()=>G.un>=500,20],
  ['hirs','Hırsın meyvesi','trophy','Hanedan hırsını tamamla.',()=>ambStage()>=3,40]];
/* ---------- puan ---------- */
function scoreParts(){const P=[],add=(t,v)=>P.push([t,Math.round(v)]);add('Ün',G.un);add('Nüfus',popTot()/5);add('Şehirler ve vasallar',myCities().length*60+myVassals().length*40);
  add('Unvan',[0,40,100,200,400][TITLES.indexOf(title())]||0);add('Hazine',Math.min(300,G.pc.gold/20));add('Şan defteri',Object.keys(G.ach||{}).reduce((s,k)=>s+((ACH.find(a=>a[0]===k)||[])[5]||0),0)*3);
  add('Hanedan hırsı',ambStage()*120);add('Tamamlanan görevler',(G.qdone||0)*15);add('Güvenilirlik',G.trust/2);return P}
const score=()=>scoreParts().reduce((s,x)=>s+x[1],0);
const RANKS=[[2600,'Efsanevi hanedan'],[1800,'Büyük hanedan'],[1200,'Anılan hanedan'],[700,'Saygın hanedan'],[350,'Taşra hanedanı'],[0,'Unutulmuş hanedan']];
const rankOf=s=>RANKS.find(r=>s>=r[0])[1];
function chron(txt){G.chron=G.chron||[];G.chron.push({t:G.turn,txt});if(G.chron.length>40)G.chron.splice(8,1)}
/* ---------- her tur ---------- */
async function goalsTurn(){if(G.over)return;G.ach=G.ach||{};if(!G.flags.tutOff)for(const q of tutLeft())if(q.ok())tutClaim(q.k);
  {const t=title();if(G.flags.lastTitle&&G.flags.lastTitle!==t&&TITLES.indexOf(t)>TITLES.indexOf(G.flags.lastTitle))chron(`${G.P.name} ${t} unvanını aldı.`);G.flags.lastTitle=t}
  for(const [k,ad,,d,f,pt] of ACH)if(!G.ach[k]&&f()){G.ach[k]=G.turn;addUn(Math.round(pt/2));log(`Şan defterine yazıldı: “${ad}” (${d}) · ün +${Math.round(pt/2)}`,'g');chron(`Şan: ${ad}.`)}
  /* hırs */
  if(G.amb&&G.amb.st<3){const rows=ambRows();if(rows.length&&rows.every(r=>r.ok)){const st=G.amb.st,rw=AMBREW[st],A=AMBS[G.amb.k];G.amb.st++;G.pc.gold+=rw.gold;addUn(rw.un);chron(`${A.ad}: ${st+1}. aşama tamamlandı.`);
      log(`${A.ad} hırsının ${st+1}. aşaması tamamlandı: +${rw.gold} altın, ün +${rw.un}.`,'g');
      if(G.amb.st>=3){G.ach.hirs=G.ach.hirs||G.turn;await victory('Hanedan zaferi',`${esc(G.P.name)} hanedanı “${A.ad}” hırsını gerçekleştirdi. Hanedan puanın: <b>${f0(score())}</b> (${rankOf(score())}).`)}
      else await UI.ask(`${A.ad} · ${st+1}. aşama`,`${evScene(A.i==='scales'?'coins':A.i,{kutla:1})}<div class="evh">${UI.ic(A.i,'ic big')}<p>Hanedanın hırsında bir adım daha attı. Ödül: <b>+${rw.gold} altın</b>, <b>ün +${rw.un}</b>.</p></div><p><b>Sıradaki aşama:</b></p><ul>${ambRows().map(r=>`<li>${esc(r.t)}: ${f0(r.n)}</li>`).join('')}</ul>`,[{t:'Devam',v:1,pri:1}])}}
  /* hırs seçimi */
  if(!G.amb&&G.turn>=3&&(G.flags.ambAsk||0)<=G.turn){await pickAmbition();}
  /* dönem görevi */
  const q=G.quest;if(q){const v=qVal(q);if(v>=q.n){G.quest=null;G.qnext=G.turn+2;G.qdone=(G.qdone||0)+1;G.pc.gold+=q.rew.gold;addUn(q.rew.un);log(`Görev tamamlandı (${q.src}): ${q.t} · +${q.rew.gold} altın, ün +${q.rew.un}`,'g');
      if(q.src==='Kral'&&!G.indep){const kg=kingLo();if(kg)addOp(kg,8,'İsteğini yerine getirdi')}if(q.src==='Halk')addMod('sat',5,3)}
    else if(G.turn>=q.due){G.quest=null;G.qnext=G.turn+2;G.qfail=(G.qfail||0)+1;addUn(-3);log(`Görev kaçtı (${q.src}): ${q.t} · ün −3`,'r');if(q.src==='Kral'&&!G.indep){const kg=kingLo();if(kg)addOp(kg,-6,'İsteğini yerine getirmedi')}}
    else if(q.due-G.turn===2)log(`Görevin bitmesine 2 tur kaldı (${q.src}): ${q.t} · ${f0(qVal(q))}/${q.n}`,'r')}
  else if(G.turn>=4&&(G.qnext||0)<=G.turn)newQuest()}
async function pickAmbition(){const ks=Object.keys(AMBS);
  const v=await UI.ask('Hanedanın hırsı',`<p>İlk aylar geride kaldı. Danışmanların soruyor: <b>Blackwater hanedanı tarihe ne olarak geçecek?</b></p><p class="sub">Seçtiğin hırsın üç aşaması var. Her aşama ödül getirir; sonuncusu hanedan zaferidir. Diğer yolları da oynayabilirsin, hırs yalnızca pusulandır. Hanedan sekmesinden bir kez değiştirebilirsin.</p>`,
    [...ks.map((k,i)=>({t:AMBS[k].ad,d:`${AMBS[k].d} Son aşama: ${AMBS[k].S[2].map(([t,,n])=>`${t} ${n===1?'':f0(n)}`.trim()).join(', ')}.`,v:i,pri:i===0})),{t:'Sonra karar vereceğim',d:'8 tur sonra yeniden sorulur.',v:-1}]);
  if(v>=0&&v<ks.length){G.amb={k:ks[v],st:0,since:G.turn};chron(`Hanedanın hırsı: ${AMBS[ks[v]].ad}.`);log(`Hanedanın hırsı: ${AMBS[ks[v]].ad}.`,'g')}else G.flags.ambAsk=G.turn+8}
{const _r=randomEvent;randomEvent=async function(){if(!(typeof askCnt==='function'&&askCnt()>=2))await _r();await goalsTurn()}}
/* ---------- arayüz ---------- */
const bar=(v,n)=>`<div class="meter"><i style="width:${clamp(v/Math.max(1,n)*100,0,100)}%;background:${v>=n?'var(--good)':'var(--gold)'}"></i></div>`;
function goalBar(){if(!G)return'';const q=G.quest,A=G.amb&&AMBS[G.amb.k];if(!q&&!A)return'';let h='<div class="goalbar">';
  if(q){const v=qVal(q),left=q.due-G.turn;h+=`<button class="gq" data-goto="${q.f==='op'?'dip':q.f==='army'||q.f==='win'?'ordu':q.f==='traded'?'pazar':q.f==='lvl'?'yapi':'halk'}"><span class="gsrc">${ic(q.i)} ${esc(q.src)} istiyor · <b class="${left<=2?'dn':''}">${left} tur</b></span><b>${esc(q.t)}</b>${bar(Math.max(0,v),q.n)}<small>${f0(Math.max(0,v))} / ${f0(q.n)} · ödül +${q.rew.gold} altın, ün +${q.rew.un}</small></button>`}
  if(A&&G.amb.st<3){const rows=ambRows(),done=rows.filter(r=>r.ok).length;h+=`<button class="gq amb" data-goto="hane"><span class="gsrc">${ic(A.i)} Hırs: ${esc(A.ad)} · ${G.amb.st+1}/3. aşama</span><b>${rows.map(r=>esc(r.t)).join(' · ')}</b>${bar(rows.reduce((s,r)=>s+Math.min(1,Math.max(0,r.v)/r.n),0),rows.length)}<small>${done}/${rows.length} şart tamam</small></button>`}
  else if(A)h+=`<button class="gq amb" data-goto="hane"><span class="gsrc">${ic('trophy')} ${esc(A.ad)}</span><b>Hırs tamamlandı · puan ${f0(score())}</b></button>`;
  return h+'</div>'}
function goalsHTML(){if(!G.ach)G.ach={};const sc=score(),A=G.amb&&AMBS[G.amb.k];
  let h=`<h3>${ic('trophy')} Hanedan puanı: ${f0(sc)} <small class="sub">· ${rankOf(sc)}</small></h3><div class="why sc">${scoreParts().filter(x=>x[1]).map(([t,v])=>`<span>${esc(t)} ${f0(v)}</span>`).join('')}</div>`;
  h+=`<h3>${ic('flag-objective')} Hanedanın hırsı</h3>`;
  if(A){h+=`<div class="ambc"><div class="bhd"><div class="seal">${ic(A.i)}</div><div><b>${esc(A.ad)}</b><div class="sub">${esc(A.d)}</div></div></div>${A.S.map((S,i)=>`<div class="amst ${i<G.amb.st?'ok':i===G.amb.st?'cur':''}"><b>${i+1}. aşama</b>${i<G.amb.st?' ✓':` <small class="sub">ödül +${AMBREW[i].gold} altın, ün +${AMBREW[i].un}${i===2?' · hanedan zaferi':''}</small>`}
      ${S.map(([t,f,n])=>{const v=f();return`<div class="amr"><span>${esc(t)}</span><span>${f0(Math.min(v,n*9))} / ${f0(n)}</span>${i===G.amb.st?bar(Math.max(0,v),n):''}</div>`}).join('')}</div>`).join('')}
    ${!G.amb.changed&&G.amb.st<3?`<div class="row"><button class="sm" data-ga="change">Hırsı değiştir (ün −20, ilerleme sıfırlanır)</button></div>`:''}</div>`}
  else h+=`<p class="sub">Henüz bir hırs seçmedin.</p><div class="row"><button class="pri" data-ga="pick">Hırsını seç</button></div>`;
  const got=ACH.filter(a=>G.ach[a[0]]).length;
  h+=`<h3>${ic('laurel-crown')} Şan defteri <small class="sub">${got}/${ACH.length}</small></h3><div class="achs">${ACH.map(([k,ad,i,d])=>`<div class="ach ${G.ach[k]!=null?'ok':''}" title="${esc(d)}">${ic(i)}<b>${esc(ad)}</b><small>${G.ach[k]!=null?esc(dateTxt(G.ach[k])):esc(d)}</small></div>`).join('')}</div>`;
  return h}
function chronicleHTML(){if(G.over)save();const sc=score(),y0=START,y1=yearOf(G.turn),A=G.amb&&AMBS[G.amb.k];const got=ACH.filter(a=>G.ach&&G.ach[a[0]]!=null);
  try{const L=JSON.parse(localStorage.getItem('kk_best')||'[]');if(!G.flags.saved){L.push({n:G.P.name,s:sc,r:rankOf(sc),y:y1,t:title()});L.sort((a,b)=>b.s-a.s);localStorage.setItem('kk_best',JSON.stringify(L.slice(0,5)));G.flags.saved=1}}catch(e){/* yok */}
  return`<div class="chron"><div class="chs"><span>Hanedan puanı</span><b>${f0(sc)}</b><em>${rankOf(sc)}</em></div>
   <div class="kv"><span>Yıllar</span><b>${y0}–${y1}</b><span>Son unvan</span><b>${title()}</b><span>Şehirler / vasallar</span><b>${myCities().length} / ${myVassals().length}</b><span>Nüfus</span><b>${f0(popTot())}</b><span>Ün</span><b>${f0(G.un)}</b><span>Hırs</span><b>${A?`${esc(A.ad)} · ${G.amb.st}/3`:'seçilmedi'}</b><span>Görevler</span><b>${G.qdone||0} tamam · ${G.qfail||0} kaçtı</b><span>Şan defteri</span><b>${got.length}/${ACH.length}</b></div>
   ${(G.chron||[]).length?`<h4>Tarihçe</h4><ul class="chl">${G.chron.slice(-14).map(c=>`<li><small>${yearOf(c.t)}</small> ${esc(c.txt)}</li>`).join('')}</ul>`:''}</div>`}
function bestHTML(){let L=[];try{L=JSON.parse(localStorage.getItem('kk_best')||'[]')}catch(e){/* yok */}if(!L.length)return'';
  return`<div class="best"><h4>${ic('trophy')} Önceki hanedanlar</h4>${L.map((x,i)=>`<div><span>${i+1}. ${esc(x.n)} <small class="sub">· ${esc(x.t)} · ${x.y}</small></span><b>${f0(x.s)}</b></div>`).join('')}</div>`}
$('pane').addEventListener('click',async e=>{const b=e.target.closest('[data-ga]');if(!b||BUSY||!G)return;e.stopPropagation();
  if(b.dataset.ga==='pick'){await pickAmbition()}
  else if(b.dataset.ga==='change'){if(await UI.ask('Hırsı değiştir',`<p>Hırsını değiştirirsen ilerlemen sıfırlanır ve ün −20 kaybedersin. Bunu yalnızca bir kez yapabilirsin.</p>`,[{t:'Değiştir',v:1,pri:1},{t:'Vazgeç',v:0}])){G.amb=null;addUn(-20);await pickAmbition();if(G.amb)G.amb.changed=1}}
  save();render()},true);
function gtopHTML(){return`<div class="gtop">${tutHTML()}${goalBar()}</div>`}
