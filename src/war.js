/* =============== savaş 2: hava, dizilim, komutan, deneyim, kalıcı el, izci güveni, aşamalı kuşatma =============== */
/* ---------- hava ---------- */
const WEATHER={
  acik:{ad:'Açık hava',i:'sun',d:''},
  yagmur:{ad:'Yağmur',i:'raining',d:'Yağmur: ıslak yay kirişleri, ok kartları %25 zayıf.',rng:.75},
  camur:{ad:'Çamur',i:'raining',d:'Çamur: atlılar batıyor, atlı kartları %20 zayıf.',cav:.8},
  kar:{ad:'Kar',i:'snowflake-1',d:'Kar: atlı kartları %20 zayıf, iki tarafın morali −8.',cav:.8,mor:-8},
  sis:{ad:'Sis',i:'fog',d:'Sis: izciler zor görür (güven −%20), oklar %15 zayıf.',rng:.85,scout:-.2},
  sicak:{ad:'Kavurucu sıcak',i:'thermometer-hot',d:'Sıcak: zırhlı piyade yorulur, Genel Hücum ve Kalkan Duvarı %15 zayıf.',heavy:.85}};
function pickWeather(){const s=seasonOf(G.turn),w=[['acik',3],['yagmur',s===0||s===2?2:.6],['camur',s===0?1.5:s===2?1:0],['kar',s===3?3:0],['sis',s===0||s===2?1.2:.3],['sicak',s===1?1.5:0]];
  let x=R()*w.reduce((a,b)=>a+b[1],0);for(const [k,v] of w){if((x-=v)<0)return k}return'acik'}
/* ---------- dizilim ---------- */
const FORM={
  denge:{ad:'Dengeli saflar',i:'checked-shield',d:'Özel bir avantajı ya da zaafı yok.'},
  okon:{ad:'Okçular önde',i:'bowman',d:'Ok Yağmuru %30 güçlü. Ama düşman atlıları sana %30 fazla vurur.',m:{ok:1.3,surok:1.3},t:{suvari:1.3}},
  pusu:{ad:'Kanatta pusu',i:'mounted-knight',d:'Atlı Hücumu ve Sahte Kaçış %35 güçlü. Genel Hücum %15 zayıf.',m:{suvari:1.35,geri:1.35,genel:.85}},
  derin:{ad:'Derin saflar',i:'pikeman',d:'Moral +15; Kalkan Duvarı ve Mızrak Seddi %15 güçlü. Oklar sana %15 fazla işler.',mor:15,m:{kalkan:1.15,mizrak:1.15},t:{ok:1.15,surok:1.15}}};
function aiForm(B,terr){const a=B.army,n=Math.max(1,tot(a));const w={denge:2,okon:3*a.O/n+(terr==='tepe'?.5:0),pusu:4*a.A/n*(TERR[terr]?TERR[terr].cav:1),derin:2.5*(a.H+a.M)/n};
  let x=R()*Object.values(w).reduce((s,v)=>s+v,0);for(const k in w)if((x-=w[k])<0)return k;return'denge'}
/* ---------- kuşatma hücum kartları ---------- */
Object.assign(CARD,{
  merdiven:{ad:'Merdivenler',u:'HM',atk:.8,def:.05,d:'Piyade surlara merdiven dayar.',iyi:{huruc:1.6},kotu:{kaynar:.4,surok:.6},sc:'merdivenlerini omuzluyor.',sg:'A'},
  kocbasi:{ad:'Koçbaşı',u:'H',atk:1.3,def:.25,d:'Kalkanlılar koçbaşını kapıya sürer.',iyi:{surok:1.7},kotu:{kaynar:.3},sc:'koçbaşını kapıya sürüyor.',sg:'A'},
  gedik:{ad:'Gedikten Hücum',u:'HM',atk:1.35,def:.1,d:'Yıkılan surdan içeri dalınır. Gedik en az %50 olmalı.',iyi:{kaynar:1.8,surok:1.6},kotu:{huruc:.5},sc:'gediğin önünde toplanıyor.',sg:'A',breach:.5},
  kaynar:{ad:'Kaynar Yağ',u:'M',atk:1.05,def:.25,d:'Surdan kaynar yağ ve taş dökülür.',iyi:{merdiven:2.2,kocbasi:2.6},kotu:{gedik:.4},sc:'surlara kazanlar taşıyor.',sg:'D'},
  surok:{ad:'Sur Okçuları',u:'O',atk:1.25,def:.3,d:'Mazgallardan ok yağar.',iyi:{merdiven:1.6,genel:1.7,ok:1.5},kotu:{kalkan:.3,kocbasi:.6},sc:'okçularını mazgallara diziyor.',sg:'D',rng:1},
  huruc:{ad:'Huruç',u:'HA',atk:.95,def:.1,d:'Kapı açılır, savunanlar dışarı taşar.',iyi:{ok:1.8,kocbasi:1.7,gedik:1.6},kotu:{mizrak:.4},sc:'kapının ardında toplanıyor.',sg:'D'}});
for(const k of ['merdiven','kocbasi','gedik','kaynar','surok','huruc'])if(!CK.includes(k))CK.push(k);
Object.assign(CARD.ok.iyi,{huruc:1.5});Object.assign(CARD.kalkan.iyi,{});CARD.mizrak.iyi.huruc=1.8;
{const _a=bAvail;bAvail=function(B){let a=_a(B);
  if(B.sgRole){a=a.filter(k=>{const c=CARD[k];if(c.cav)return false;if(c.sg&&c.sg!==B.sgRole)return false;if(c.breach&&(B.breach||0)<c.breach)return false;return true});
    if(!a.some(k=>k!=='komutan'))a.push(B.sgRole==='A'?'merdiven':'surok')}
  else a=a.filter(k=>!CARD[k].sg);return a}}
{const _d=draw3;draw3=function(B){const out=_d(B);if(B.sgRole&&!out.some(k=>CARD[k].sg)){const x=bAvail(B).find(k=>CARD[k].sg);if(x)out[out.length-1]=x}return out}}
/* ---------- hasar çarpanları: hava, dizilim, komutan uzmanlığı ---------- */
{const _c=chit;chit=function(ka,kb,A,B,bt){let v=_c(ka,kb,A,B,bt);if(!bt)return v;const W=WEATHER[bt.wx]||{},c=CARD[ka];
  if(c.rng&&W.rng)v*=W.rng;if(c.cav&&W.cav)v*=W.cav;if(W.heavy&&(ka==='genel'||ka==='kalkan'))v*=W.heavy;
  const fa=FORM[A.form],fb=FORM[B.form];if(fa&&fa.m&&fa.m[ka])v*=fa.m[ka];if(fb&&fb.t&&fb.t[ka])v*=fb.t[ka];
  if(A.fav===ka)v*=1.2;if(bt.siege&&A.sgRole==='D'&&(c.sg==='D'||ka==='ok'))v*=1-.45*bt.siege.breach;if(bt.siege&&B.sgRole==='D'&&ka!=='gedik')v*=1-.08*(B.wall||0);return v}}
/* ---------- savaş kurulumu ---------- */
{const _n=newBattle;newBattle=function(a,d,terr,opts={}){const bt=_n(a,d,terr,opts);bt.wx=opts.wx||pickWeather();const W=WEATHER[bt.wx];
  for(const s of ['A','D']){const B=bt[s];if(W.mor){B.mor=Math.max(30,B.mor+W.mor)}B.mor=Math.round(B.mor);B.max=Math.round(Math.max(B.max,B.mor));if(B.n!=='me'){const f=aiForm(B,bt.terr);bt[s].form=f;bFormApply(bt,s,f)}}
  if(opts.siege){bt.siege=opts.siege;bt.A.sgRole='A';bt.D.sgRole='D';bt.A.breach=bt.D.breach=opts.siege.breach;const dm=Math.round(opts.siege.breach*25);bt.D.mor-=dm;bt.D.max=Math.max(bt.D.mor,bt.D.max-dm)}return bt}}
/* ---------- kalıcı el (4 kart) ve izci güveni ---------- */
function refill(B,hand,n){const av=bAvail(B);hand=(hand||[]).filter(k=>av.includes(k));const pool=av.filter(k=>!hand.includes(k));
  while(hand.length<n&&pool.length)hand.push(pool.splice(Math.floor(R()*pool.length),1)[0]);
  if(!hand.some(k=>k!=='komutan'&&cpow(k,B)>0)){const x=av.find(k=>k!=='komutan');if(x){hand[hand.length-1]=x}}
  if(B.sgRole&&!hand.some(k=>CARD[k].sg)){const x=av.filter(k=>CARD[k].sg&&!hand.includes(k));if(x.length){const i=hand.indexOf('komutan')>=0&&hand.length>=4?hand.findIndex(k=>!CARD[k].sg&&k!=='komutan'):hand.length-1;hand[i<0?hand.length-1:i]=pick(x)}}return hand}
function scoutConf(bt){const me=bt[bt.me],W=WEATHER[bt.wx]||{};const cav=(me.army.A||0)/Math.max(1,tot(me.army));
  return clamp(.5+((me.scoutSk||5)-5)*.03+cav*.5+(bt.terr==='tepe'?.08:bt.terr==='orman'?-.08:0)+(W.scout||0)+(bt.siege?.05:0),.3,.92)}
bDeal=function(bt){const me=bt.me,O=me==='A'?'D':'A',lp=bt.hist.length?bt.hist[bt.hist.length-1]:null;
  bt.hand=refill(bt[me],(bt.hand||[]).filter(k=>!lp||k!==lp[me]),4);bt.ohand=refill(bt[O],(bt.ohand||[]).filter(k=>!lp||k!==lp[O]),4);
  bt.opick=aiCard(bt[O],bt[me],bt.ohand,bt,lp?lp[me]:null);bt.sconf=scoutConf(bt);
  let sk=bt.opick;if(R()>=bt.sconf){const o=bt.ohand.filter(k=>k!==bt.opick);if(o.length)sk=o[Math.floor(R()*o.length)]}bt.scout=sk;bt.sel=null};
/* otomatik: komutan izci raporunu tam kullanamaz → elle oynamak daha iyi */
bBest=function(bt){const me=bt.me,O=me==='A'?'D':'A',others=bt.ohand&&bt.ohand.length?bt.ohand:bAvail(bt[O]);const conf=bt.auto?Math.min(.5,bt.sconf||.5):(bt.sconf||.66);
  if(bt.auto&&R()<.25)return bt.hand[Math.floor(R()*bt.hand.length)];let best=bt.hand[0],bv=-1e9;
  for(const k of bt.hand){let v=0;for(const ek of others){const pr=ek===bt.scout?conf:(1-conf)/Math.max(1,others.length-1);
      v+=pr*(mloss(chit(k,ek,bt[me],bt[O],bt),tot(bt[O].start),ek,k)-mloss(chit(ek,k,bt[O],bt[me],bt),tot(bt[me].start),k,ek))}
    if(k==='komutan'&&bt[me].mor>70)v-=8;if(v>bv){bv=v;best=k}}return best};
/* ---------- komutan ve deneyim ---------- */
const FAVC={cesur:'suvari',sabirli:'kalkan',kurnaz:'geri',hirsli:'genel',adil:'mizrak',dindar:'komutan',cimri:'ok',comert:'genel',saglikli:'genel',hastalikli:'ok'};
function gens(){const o=[{id:'p',name:G.P.name,sav:G.P.sk.sav,tr:G.P.tr,rol:'Lord'}];
  for(const k of G.P.kids||[])if(k.age>=16&&!k.dead){if(k.sav==null)k.sav=3+Math.floor(R()*5);if(!k.tr)k.tr=[pick(['cesur','sabirli','kurnaz','hirsli','adil'])];o.push({id:k.name,name:k.name,sav:k.sav,tr:k.tr,kid:k,rol:k.heir||o.length===1?'Varis':'Çocuk',hurt:(k.hurt||0)>G.turn})}
  return o}
function genOf(){const g=gens().find(x=>x.id===(G.army.gen||'p')&&!x.hurt);if(!g){G.army.gen='p';return gens()[0]}return g}
const favOf=g=>FAVC[(g.tr||[]).find(t=>FAVC[t])]||'genel';
const vetLvl=()=>Math.min(3,Math.floor((G.army.xp||0)/50));
const VETN=['Acemi','Tecrübeli','Kıdemli','Seçkin'];
{const _s=side;side=function(key,army,o={}){const S=_s(key,army,o);if(key!=='me')return S;const g=genOf(),v=vetLvl();
  if(g.id!=='p')S.mul=S.mul-skillM('sav')*.04+(g.sav-5)*.04;S.mul*=1+v*.05;S.mor+=v*5+(g.id!=='p'&&(g.tr||[]).includes('cesur')?10:0);S.scoutSk=g.sav;S.fav=favOf(g);S.gen=g;S.name=g.name;return S}}
{const _ab=afterBattle;afterBattle=function(won,k,kingArmy){_ab(won,k,kingArmy);const a=G.army,lv=vetLvl();a.xp=Math.min(200,(a.xp||0)+(won?25:10));
  if(vetLvl()>lv)log(`Ordun savaşta pişti: artık “${VETN[vetLvl()]}” (güç +%${vetLvl()*5}, moral +${vetLvl()*5}).`,'g');
  const g=genOf();if(g.kid){if(won&&R()<.5){g.kid.sav=Math.min(12,g.kid.sav+1);log(`${g.name} savaşta kendini gösterdi: savaş becerisi ${g.kid.sav}.`,'g')}
    if(!won&&R()<.15){g.kid.hurt=G.turn+4;G.army.gen='p';log(`${g.name} savaşta yaralandı; 4 tur komuta edemeyecek.`,'r')}}}}
{const _r=recruit;recruit=function(t,n){const old=tot(G.army.u);const ok=_r(t,n);if(ok&&old+n>0)G.army.xp=Math.round((G.army.xp||0)*old/(old+n));return ok}}
function genHTML(){const a=G.army,gs=gens(),g=genOf(),v=vetLvl();
  return`<h3>Komutan ve deneyim</h3><div class="kseg gens">${gs.map(x=>`<button class="sm" data-gen="${esc(x.id)}" aria-pressed="${g.id===x.id}" ${x.hurt?'disabled':''}>${esc(x.name)}<small>${x.rol} · savaş ${x.sav} · uzmanlık: ${CARD[favOf(x)].ad}${x.hurt?' · yaralı':''}</small></button>`).join('')}</div>
   <p class="sub">Komutanın uzmanlık kartı %20 güçlü vurur; savaş becerisi gücü ve izci güvenini artırır. Çocukların savaşta pişer ama yenilgide yaralanabilir.</p>
   <div class="kv"><span>Deneyim</span><b>${'★'.repeat(v)}${'☆'.repeat(3-v)} ${VETN[v]} <small class="sub">(${f0(a.xp||0)}/150 · güç +%${v*5}, moral +${v*5})</small></b></div><p class="sub">Her savaş orduyu pişirir. Yeni asker yazmak deneyimi seyreltir.</p>`}
$('pane').addEventListener('click',e=>{const b=e.target.closest('[data-gen]');if(!b||b.disabled||BUSY||!G)return;e.stopPropagation();G.army.gen=b.dataset.gen;save();render()},true);
/* ---------- aşamalı kuşatma ---------- */
function sInit(s,c){if(s.wmax==null){s.wmax=Math.max(1,c.walls)*100;s.wall=c.walls?s.wmax:0;s.food=100;s.eng=0;s.engQ=0;s.t=0;s.cd={};s.dis=0}return s}
const breachOf=(s,c)=>c.walls?clamp(1-s.wall/s.wmax,0,1):1;
const ENG={altin:120,odun:60},MINE={altin:80};
function siegeCost(s){return Math.round(4+tot(G.army.u)*.05+s.eng*6)}
function surrChance(s,c){const a=apow(G.army.u),g=Math.max(1,c.gar);return clamp(Math.round((100-s.food)*.45+breachOf(s,c)*30+Math.min(25,a/g*4)-c.walls*4-12+(G.P.sk.dip-5)*2),0,85)}
async function mySiegeTick(){const a=G.army,c=C(a.siege.city),s=sInit(a.siege,c);s.t++;
  if(s.engQ){s.eng+=s.engQ;s.engQ=0;log(`${c.name} önünde ${s.eng} mancınık kuruldu.`)}
  const fd=c.terr==='kiyi'||c.cap?7:11;s.food=Math.max(0,s.food-fd-(s.food<50?2:0));
  if(c.walls)s.wall=Math.max(0,s.wall-(s.eng*22*(1+(genOf().sav-5)*.03)+4));
  if(s.food<=0)c.gar=Math.max(0,Math.round(c.gar*.9));c.gar=Math.max(0,c.gar-apow(a.u)*.01);
  const dis=.008+Math.max(0,s.t-4)*.006;if(s.t===5)log(`${c.name} kampında hastalık başladı: kuşatma uzadıkça ordun erir.`,'r');
  for(const t of UT)a.u[t]=Math.max(0,Math.round(a.u[t]*(1-dis)));s.dis=dis;
  const cost=siegeCost(s);if(G.pc.gold>=cost){G.pc.gold-=cost;s.paid=cost}else{s.paid=0;for(const t of UT)a.u[t]=Math.round(a.u[t]*.96);log('Kuşatma ordusuna erzak parası ödenemedi; askerler kaçıyor.','r')}
  a.siege.prog=clamp(Math.round((100-s.food)*.6+breachOf(s,c)*40),0,100);
  if(c.gar<8||(s.food<=0&&R()<.35)){log(`${c.name} açlık ve çaresizlikle kapılarını açtı!`,'g');chron(`${c.name} kuşatma sonunda teslim oldu.`);capture(c,myK(),'p');a.siege=null;afterBattle(true,c.k,false)}}
{const _m=myArmyTick;myArmyTick=async function(){const a=G.army;if(a.siege&&tot(a.u)){const c=C(a.siege.city);if(!isEnemy(myK(),c.k)){c.siege=null;a.siege=null;return}return mySiegeTick()}return _m()}}
assault=async function(){const a=G.army;if(!a.siege)return;const c=C(a.siege.city),s=sInit(a.siege,c),br=breachOf(s,c);
  const ok=await UI.ask(`${c.name}’${hv(c.name,'a')} hücum`,`<p>Ordun (${f0(tot(a.u))} asker) ${f0(c.gar)} kişilik garnizona hücum edecek.</p><ul class="why"><li class="${br>=.5?'up':'dn'}">Gedik %${f0(br*100)}${br>=.5?': Gedikten Hücum kartı açık':': surlar hâlâ sağlam, savunma güçlü'}</li><li class="${s.food<35?'up':'dn'}">Şehrin erzakı %${f0(s.food)}${s.food<35?': savunanlar aç, morali düşük':''}</li><li>Atlılar sur önünde savaşamaz.</li></ul><p class="sub">Hücum püskürtülürse ordun kayıp verir ama kuşatma sürer.</p>`,[{t:'Hücum!',v:1,pri:1},{t:'Biraz daha bekle',v:0}]);if(!ok)return;
  const gar=mixArmy(c.k,Math.max(8,Math.round(c.gar)));const D=side(c.k,gar,{def:true,wall:Math.round(c.walls*(1-br)*10)/10});D.mor=Math.max(30,D.mor-(s.food<=0?30:s.food<35?12:0));
  const bt=newBattle(side('me',a.u),D,c.terr,{place:c.name,siege:{breach:br}});bt.me='A';
  const win=await UI.runBattle(bt,false);a.u={...bt.A.army};c.gar=tot(bt.D.army);afterBattle(win==='A',c.k,false);
  if(win==='A'){capture(c,myK(),'p');a.siege=null;chron(`${c.name} hücumla alındı.`)}else{s.food=Math.min(100,s.food+5);log(`${c.name} hücumu püskürtüldü. Savunanlar nefes aldı.`,'r')}
  UI.render()};
async function siegeAct(k){const a=G.army;if(!a.siege)return;const c=C(a.siege.city),s=sInit(a.siege,c);
  if(k==='eng'){if(s.eng+s.engQ>=3||!canPay(ENG))return;pay(ENG);s.engQ++;log('Mancınık yapımı başladı; gelecek tur ateşe hazır.')}
  if(k==='mine'){if((s.cd.mine||0)>G.turn||!canPay(MINE)||!c.walls)return;pay(MINE);s.cd.mine=G.turn+3;const ch=.45+(genOf().sav-5)*.04;
    if(R()<ch){s.wall=Math.max(0,s.wall-s.wmax*.35);log('Lağımcılar surun altını oydu: bir burç çöktü!','g');await UI.ask('Lağım',`<p>Lağımcılar surun altını oydu; bir burç çöktü! Gedik şimdi <b>%${f0(breachOf(s,c)*100)}</b>.</p>`,[{t:'Güzel',v:1,pri:1}])}else{a.u.H=Math.round(a.u.H*.95);a.u.M=Math.round(a.u.M*.95);log('Lağım fark edildi; savunanlar tüneli su ile doldurdu. Kayıplar var.','r');await UI.ask('Lağım',`<p>Savunanlar tüneli fark edip suyla doldurdu. Kalkanlı ve mızrakçılarından birkaçını kaybettin.</p>`,[{t:'Tamam',v:1,pri:1}])}}
  if(k==='parley'){if((s.cd.parley||0)>G.turn)return;s.cd.parley=G.turn+2;const ch=surrChance(s,c);
    const v=await UI.ask('Teslim çağrısı',`<p>${esc(c.name)} komutanına haber gönderiyorsun: kapıları açarsa kimseye dokunulmayacak.</p><p>Kabul şansı: <b>%${ch}</b> <small class="sub">(açlık, gedik, ordu üstünlüğü ve diplomasi becerine göre)</small></p>`,[{t:'Haberciyi gönder',v:1,pri:1},{t:'Vazgeç',v:0}]);
    if(!v){s.cd.parley=0;return}
    if(R()*100<ch){log(`${c.name} teslim oldu; şehir yağmasız alındı.`,'g');chron(`${c.name} teslim çağrısıyla kansız alındı.`);addUn(10);gainXP('dip',10);capture(c,myK(),'p');a.siege=null;afterBattle(true,c.k,false)}
    else log(`${c.name} komutanı teslim çağrını reddetti.`,'r')}
  save();UI.render()}
function siegeHTML(){const a=G.army,c=C(a.siege.city),s=sInit(a.siege,c),br=breachOf(s,c),ch=surrChance(s,c);
  const bar=(v,cls)=>`<div class="prog ${cls||''}"><i style="width:${clamp(v,0,100)}%"></i></div>`;
  return`<h3>${esc(c.name)} kuşatması <small class="sub">${s.t}. tur</small></h3>
   <div class="sgrid"><div><b>${UI.ic('sickle','ic')} Şehrin erzakı</b>${bar(s.food,'food')}<small>%${f0(s.food)} · ${s.food<=0?'şehir açlıkta, garnizon eriyor':`~${Math.ceil(s.food/(c.terr==='kiyi'||c.cap?7:11))} tur içinde biter`}</small></div>
   <div><b>${UI.ic('stone-wall','ic')} Gedik</b>${bar(br*100,'brch')}<small>${c.walls?`%${f0(br*100)} · surlar ${c.walls}. seviye`:'şehrin suru yok'}${br>=.5?' · Gedikten Hücum açık':''}</small></div>
   <div><b>${UI.ic('camping-tent','ic')} Kamp</b><small>Garnizon ${f0(c.gar)} · ordun ${f0(tot(a.u))}<br>Hastalık %${f1(s.dis*100||0.8)}/tur · erzak ${siegeCost(s)} altın/tur</small></div></div>
   <div class="row sacts"><button data-sg="eng" ${s.eng+s.engQ>=3||!canPay(ENG)||!c.walls?'disabled':''}>${UI.ic('trebuchet','ic')} Mancınık kur <small>${s.eng}${s.engQ?'+1':''}/3 · 120 altın, 60 odun</small></button>
   <button data-sg="mine" ${(s.cd.mine||0)>G.turn||!canPay(MINE)||!c.walls?'disabled':''}>${UI.ic('mining','ic')} Lağım kaz <small>${(s.cd.mine||0)>G.turn?`${s.cd.mine-G.turn} tur sonra`:`80 altın · %${f0((.45+(genOf().sav-5)*.04)*100)} şans`}</small></button>
   <button data-sg="parley" ${(s.cd.parley||0)>G.turn?'disabled':''}>${UI.ic('scroll-unfurled','ic')} Teslim çağrısı <small>${(s.cd.parley||0)>G.turn?`${s.cd.parley-G.turn} tur sonra`:`%${ch} şans`}</small></button></div>
   <div class="row"><button class="pri" data-act="assault">Hücum et (kart savaşı)</button><button class="sm" data-act="lift">Kuşatmayı kaldır</button></div>
   <p class="sub">Bekledikçe şehrin erzakı biter, ama kampta hastalık artar ve her tur erzak parası ödersin. Mancınık ve lağım surda gedik açar; gedik büyüdükçe hücum kolaylaşır.</p>`}
$('pane').addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(!b||b.disabled||BUSY||!G)return;e.stopPropagation();siegeAct(b.dataset.sg)},true);
/* ---------- kart çizimleri ve kuşatma sahnesi ---------- */
{const _ca=cardArt;cardArt=function(k,c){let s=_ca(k,c);const x={
  merdiven:'<path d="M88 54L100 6M98 54L110 6" stroke="#7a5530" stroke-width="1.6"/>'+[0,1,2,3,4].map(i=>`<path d="M${89+i*2.4} ${48-i*10}h10" stroke="#7a5530" stroke-width="1.2"/>`).join(''),
  kocbasi:'<path d="M18 40L70 36" stroke="#5a3d24" stroke-width="6" stroke-linecap="round"/><path d="M70 33l8 3-8 4z" fill="#8a8f96"/><path d="M24 30l40-4v-6l-40 4z" fill="#6b4a2a"/>',
  gedik:'<path d="M84 56V18h8v-6h6v6h6v-6h6v6h10v38z" fill="#8a857a"/><path d="M96 56l4-22 6 10 4-12 4 24z" fill="#2a3a2a"/>',
  kaynar:'<path d="M0 22h120v6H0z" fill="#8a857a"/><path d="M50 18q10-10 20 0v6H50z" fill="#3a3a3a"/><path d="M56 26q2 14-2 26M62 26q3 12 0 24" stroke="#e8a040" stroke-width="2" fill="none" opacity=".8"/>',
  surok:'<path d="M0 34h120v22H0z" fill="#8a857a"/>'+[0,1,2,3,4,5].map(i=>`<rect x="${i*22}" y="27" width="12" height="8" fill="#8a857a"/>`).join(''),
  huruc:'<path d="M0 56V14h36v42z" fill="#8a857a"/><path d="M10 56V30q8-10 16 0v26z" fill="#2a1a10"/>'}[k];
  return x?s.replace('</svg>',x+'</svg>'):s}}
{const _sc=bScenery;bScenery=function(bt){_sc(bt);if(!bt.siege)return;const d=bt.L==='A'?1:-1,x=BW/2+d*36,br=bt.siege.breach;
  let w=`<g opacity=".95"><rect x="${x-14}" y="214" width="28" height="150" fill="#7d776b" stroke="#4a463e"/>`;for(let y=214;y<360;y+=16)w+=`<path d="M${x-14} ${y}h28" stroke="#5e594f" stroke-width=".8"/>`;
  for(let y=206;y<=350;y+=24)w+=`<rect x="${x-14+(d>0?0:20)}" y="${y}" width="8" height="10" fill="#7d776b"/>`;
  if(br>=.5)w+=`<path d="M${x-15} ${262}l10 6-4 12 12 8-6 14 12 6v24h-26z" fill="#3a4a32"/><g fill="#8a857a">${[0,1,2,3,4].map(i=>`<circle cx="${x-24+i*10}" cy="${352+i%2*4}" r="${4+i%3}"/>`).join('')}</g>`;
  bt.trees+=w+'</g>'}}
{const _rb=renderBattle;renderBattle=function(){_rb();if(BFAST||!BT||!BT.wx||BT.wx==='acik'||RM)return;const sv=$('bscene').querySelector('svg');if(!sv||sv.querySelector('.wx'))return;const k=BT.wx;let o='<g class="wx" pointer-events="none">';
  if(k==='yagmur'||k==='camur')for(let i=0;i<70;i++){const x=(i*137)%BW,y=(i*71)%BH;o+=`<path class="rain" d="M${x} ${y}l-6 16" stroke="#cfe0f0" stroke-width="1" opacity=".45" style="animation-delay:${(i*37)%900}ms"/>`}
  if(k==='kar')for(let i=0;i<60;i++){const x=(i*137)%BW,y=(i*71)%BH;o+=`<circle class="snow" cx="${x}" cy="${y}" r="${1.4+i%3*.6}" fill="#fff" opacity=".8" style="animation-delay:${(i*53)%3000}ms"/>`}
  if(k==='sis')o+=`<rect width="${BW}" height="${BH}" fill="#d8dde0" opacity=".28"/><ellipse cx="${BW/2}" cy="300" rx="${BW*.6}" ry="70" fill="#e8ecee" opacity=".3"/>`;
  if(k==='sicak')o+=`<rect width="${BW}" height="${BH}" fill="#ffb060" opacity=".12"/>`;
  sv.insertAdjacentHTML('beforeend',o+'</g>')}}
/* ---------- daha akıllı düşman: rakibin elini tartar, olasılıkla seçer ---------- */
{const _ai=aiCard;aiCard=function(B,O,hand,bt,lastOpp){if(!bt||!bt.A||!hand||!hand.length)return _ai(B,O,hand,bt,lastOpp);
  const oh=(bt.me&&O===bt[bt.me]&&bt.hand&&bt.hand.length?bt.hand:bAvail(O)).filter(k=>k!=='komutan'||O.mor<60);const opp=oh.length?oh:bAvail(O);
  const T=AI_T*(B.smart||1),w=hand.map(k=>{let v=0;for(const ek of opp)v+=(mloss(chit(k,ek,B,O,bt),tot(O.start),ek,k)-mloss(chit(ek,k,O,B,bt),tot(B.start),k,ek))/opp.length;
    if(k==='komutan')v=B.mor<55?6:-6;if(B.lastAi===k)v-=2;return v});
  const mx=Math.max(...w),e=w.map(v=>Math.exp((v-mx)/T));let x=R()*e.reduce((a,b)=>a+b,0),i=0;while(i<e.length-1&&x>e[i]){x-=e[i];i++}B.lastAi=hand[i];return hand[i]}}
let AI_T=4;
