/* =============== durum =============== */
let G=null;
const C=id=>G.cities[id];
const L=id=>id==='p'?G.P:G.lords[id];
const KN=k=>k==='oyuncu'?(G.realmName||KING.oyuncu.ad):KING[k].ad;
const KS=k=>k==='oyuncu'?(G.realmShort||KING.oyuncu.kisa):KING[k].kisa;
const KC=k=>KING[k].renk;
const myK=()=>G.indep?'oyuncu':G.liege;
const myCities=()=>G.cities.filter(c=>c.lord==='p');
const realmCities=k=>G.cities.filter(c=>c.k===k);
const kingOf=k=>k==='oyuncu'?'p':G.kings[k];
const tot=a=>UT.reduce((s,t)=>s+(a[t]||0),0);
const apow=a=>(a.H||0)*1.1+(a.M||0)*.9+(a.O||0)*.9+(a.A||0)*1.6;
const skillM=k=>(G.P.sk[k]-5);
const hasTr=t=>G.P.tr.includes(t);
function log(txt,c=''){G.lseq=(G.lseq||0)+1;G.log.unshift({t:G.turn,txt,c,s:G.lseq});if(G.log.length>160)G.log.length=160}
function newName(){const used=new Set([...Object.values(G.lords||{}).map(l=>l.name),G.P&&G.P.name]);const f=NAMES.filter(n=>!used.has(n));return pick(f.length?f:NAMES)}
let LID=0;
function mkLord(name,age,city,k,o={}){const id='l'+(++LID);const tr=o.tr||[pick(Object.keys(TRAITS)),pick(['adil','sabirli','hirsli','comert','cimri'])].filter((x,i,a)=>a.indexOf(x)===i);
  G.lords[id]={id,name,age,city,k,tr,sk:o.sk||{yon:3+Math.floor(R()*5),dip:3+Math.floor(R()*5),sav:3+Math.floor(R()*5),tic:3+Math.floor(R()*5)},op:o.op??0,un:o.un??(40+Math.floor(R()*80)),
    kids:o.kids||[{name:newName(),age:12+Math.floor(R()*8),spouse:null}],treaty:false,ally:false,married:false};return id}

/* =============== yeni oyun =============== */
function newGame(opt){
  const seed=opt.seed||Math.floor(Math.random()*1e9);R=rng(seed);LID=0;
  G={v:1,seed,turn:0,cities:[],lords:{},kings:{},rel:{},wars:[],truce:{},armies:{},log:[],flags:{},stats:{won:0,lost:0,traded:0,captured:0},over:false,
    liege:'akdere',indep:false,un:30,claims:{},tribEx:0,tradeLeft:0,nextWar:1,realmName:null,mods:[],kingTitle:false,levyAsk:{}};
  const b=BACK[opt.back]||BACK.yonetici;
  G.P={id:'p',name:(opt.name||'Alaric').slice(0,18),age:30,tr:[b.tr],sk:{yon:5,dip:4,sav:4,tic:5},xp:{yon:0,dip:0,sav:0,tic:0},spouse:{name:'Elinor',age:28},
    kids:[{name:'Edric',age:12,spouse:null},{name:'Maud',age:9,spouse:null}]};
  for(const k in b.sk)G.P.sk[k]+=b.sk[k];
  for(const [id,name,x,y,k,pop,walls,terr,prod,cap] of CITY0){
    const c={id,name,x,y,k,pop,walls,terr,prod,cap:!!cap,stock:{},gar:0,lord:null,siege:null};
    for(const g of GK)c.stock[g]=tgtStock(c,g);c.gar=garMax(c);G.cities.push(c)}
  /* krallar ve lordlar */
  const kingDef={akdere:['Harold',58,{tr:['adil','hastalikli'],kids:[{name:'Henry',age:13,spouse:null,heir:1},{name:'Isolde',age:15,spouse:null}],op:10,un:200}],
    demirkaya:['Bertram',44,{tr:['hirsli','cesur'],kids:[{name:'Brand',age:19,spouse:null,heir:1},{name:'Sybil',age:16,spouse:null}],op:-10,un:220}],
    bozkir:['Ingrid',39,{tr:['cesur','sabirli'],kids:[{name:'Torvald',age:17,spouse:null,heir:1}],op:0,un:190}],
    mavikiyi:['Rosalind',47,{tr:['kurnaz','cimri'],kids:[{name:'Agnes',age:18,spouse:null}],op:5,un:120}],
    tashan:['Osric',52,{tr:['adil','sabirli'],kids:[{name:'Percival',age:15,spouse:null}],op:0,un:90}]};
  for(const c of G.cities){if(c.id===0){c.lord='p';continue}
    if(c.cap||KING[c.k].free){const d=kingDef[c.k];const id=mkLord(d[0],d[1],c.id,c.k,d[2]);c.lord=id;G.kings[c.k]=id;G.lords[id].king=1}
    else c.lord=mkLord(newName(),28+Math.floor(R()*30),c.id,c.k,{op:c.k==='akdere'?10:0})}
  G.lords[G.kings.akdere].op=10+(b.fav||0);
  G.rel={'akdere|demirkaya':-35,'akdere|bozkir':-5,'bozkir|demirkaya':-15};
  for(const k of REALMS)G.armies[k]={u:mixArmy(k,armyBase(k)),loc:capOf(k).id,path:[],siege:null};
  /* oyuncu şehri */
  const pc={pop:{koylu:480,zanaat:25,tuccar:15,din:10,soylu:20},sat:{koylu:62,zanaat:55,tuccar:58,din:65,soylu:50},
    stock:{tahil:110,un:20,ekmek:110,balik:15,odun:70,tas:50,demir:10,silah:35,yun:10,kumas:10,bira:25,sarap:12,tuz:12},
    gold:200+(b.gold||0),tax:1,plots:PLOTS.map(([x,y,slot],i)=>({i,x,y,slot,b:null,lvl:0})),walls:1,lonca:false,meclis:false,autoSell:{},autoBuy:{},keep:60,last:null,unrest:0};
  pc.pop.koylu+=b.pop||0;
  const put=(i,b,l)=>{pc.plots[i].b=b;pc.plots[i].lvl=l};
  put(0,'konak',1);put(8,'ev',2);put(5,'ev',2);put(1,'degirmen',1);put(6,'firin',1);put(2,'kilise',1);put(3,'pazar',1);
  put(12,'tarla',1);put(13,'tarla',1);put(15,'oduncu',1);put(19,'balikci',1);put(21,'agil',1);put(22,'kisla',1);
  G.pc=pc;
  G.army={u:{H:30,M:30,O:20,A:10},loc:0,path:[],siege:null};for(const t in(b.army||{}))G.army.u[t]+=b.army[t];
  courtSync();intSync();G.tradeLeft=tradeCap();
  log(`${G.P.name}, Blackwater lordu oldu. ${KN('akdere')} kralı ${G.lords[G.kings.akdere].name} senin efendin.`,'g');
  return G}
function capOf(k){return G.cities.find(c=>c.k===k&&c.cap)||G.cities.find(c=>c.k===k)}
function armyBase(k){return Math.round(G.cities.filter(c=>c.k===k&&c.lord!=='p').reduce((s,c)=>s+c.pop,0)*.07)}
function mixArmy(k,n){const m=MIX[k]||MIX.akdere,a={};for(const t of UT)a[t]=Math.round(n*m[t]);return a}
function garMax(c){return Math.round(c.pop/16*(.6+.3*c.walls))}

/* =============== şehir: ekonomi =============== */
const plotsOf=b=>G.pc.plots.filter(p=>p.b===b);
const lvlSum=b=>plotsOf(b).reduce((s,p)=>s+p.lvl,0);
const storeCap=()=>250+150*lvlSum('ambar');
const housing=()=>Math.round((130+120*lvlSum('konak')+90*lvlSum('ev'))*(hasW('kemer')?1.15:1));
const popTot=()=>CK2.reduce((s,c)=>s+G.pc.pop[c],0);
function tradeCap(){return 40+40*lvlSum('pazar')+(hasW('yol')?40:0)+(hasW('liman')?20:0)+5*G.P.sk.tic+(seatOf()==='hazinedar'?30:0)}
function jobs(){const J={koylu:0,zanaat:0,tuccar:0,din:0,soylu:0};for(const p of G.pc.plots)if(p.b)for(const c in BLD[p.b].w)J[c]+=BLD[p.b].w[c]*p.lvl;return J}
function effOf(cl){const s=G.pc.sat[cl];if(cl==='koylu')return .7+.5*s/100;if(s<25)return .45;return .6+.6*s/100}
function modSum(key){return G.mods.filter(m=>m.k===key&&m.until>=G.turn).reduce((s,m)=>s+m.v,0)}
function besiegedHome(){return Object.values(G.armies).some(a=>a.siege&&a.siege.city===0)}
/* üretim tahmini/gerçek: dry=true ise stok değişmez */
function produce(dry){
  const pc=G.pc,s=dry?{...pc.stock}:pc.stock,J=jobs(),seas=seasonOf(G.turn),out={},inn={},sieged=besiegedHome();
  const staff={};for(const c in J)staff[c]=J[c]?Math.min(1,pc.pop[c]/J[c]):1;
  const sk=1+skillM('yon')*.03,harvest=1+modSum('hasat');
  const kOf=p=>{const B=BLD[p.b];let k=p.lvl*sk;for(const c in B.w)k*=staff[c]*effOf(c);if(sieged&&p.slot!=='ic')k=0;if(B.seasonal)k*=SEASON_YIELD[seas]*harvest;if(['demirci','dokumaci','firin','biraevi'].includes(p.b)&&modSum('grev'))k*=.5;return k};
  for(const p of pc.plots){if(!p.b||Object.keys(BLD[p.b].in).length)continue;const B=BLD[p.b],k=kOf(p);for(const g in B.out){const v=B.out[g]*k;s[g]=(s[g]||0)+v;out[g]=(out[g]||0)+v}}
  for(const b of ['degirmen','firin','biraevi','demirci','dokumaci'])for(const p of plotsOf(b)){const B=BLD[b],k=kOf(p);if(k<=0)continue;
    let a=1;for(const g in B.in)a=Math.min(a,(s[g]||0)/(B.in[g]*k));a=Math.max(0,a);
    for(const g in B.in){const v=B.in[g]*k*a;s[g]-=v;inn[g]=(inn[g]||0)+v}
    for(const g in B.out){const v=B.out[g]*k*a;s[g]=(s[g]||0)+v;out[g]=(out[g]||0)+v}}
  return{out,inn,staff,J}}
function needsOf(){const pc=G.pc,n={food:0};for(const c of CK2){n.food+=pc.pop[c]*(CLS[c].food||.8)/10;for(const g in CLS[c].needs){n[g]=(n[g]||0)+pc.pop[c]/10*CLS[c].needs[g][0]}}
  n.food+=tot(G.army.u)/10;if(seasonOf(G.turn)===3)n.odun=(n.odun||0)+popTot()/10*.4;return n}
function taxOf(){const pc=G.pc,J=jobs(),idle=Math.max(0,pc.pop.koylu-J.koylu);const m=[.65,1,1.35][pc.tax]*(1+.08*(lvlSum('konak')-1))*(1+skillM('yon')*.02)*(hasTr('cimri')?1.08:1)*(pc.meclis?.95:1);
  return((pc.pop.koylu-idle)*.05+idle*.025+pc.pop.zanaat*.15*(pc.lonca?.8:1)+pc.pop.tuccar*.4)*m}
function armyUpkeep(){return UT.reduce((s,t)=>s+G.army.u[t]*UNIT[t].up,0)}
function bldUpkeep(){return G.pc.plots.reduce((s,p)=>s+(p.b&&p.b!=='konak'?p.lvl*.5:0),0)}
function vassalIncome(){return myCities().filter(c=>c.id!==0).reduce((s,c)=>s+Math.min(c.cap?70:45,c.pop*.03+Object.entries(c.prod).reduce((a,[g,v])=>a+v*GOODS[g].p*.35,0)),0)}
function tribute(){return G.indep||G.tribEx>G.turn||regentMe()?0:taxOf()*law('vergi')*(seatOf()==='sansolye'?.5:1)}
function goldFlow(){const tax=taxOf(),pz=5*lvlSum('pazar'),vi=vassalIncome(),bu=bldUpkeep(),au=armyUpkeep(),tr=tribute(),st=(seatOf()==='hazinedar'?12:0)+(regentMe()?20:0)+worksGold(),mc=mercUpkeep();return{tax,pz,vi,bu,au:au+mc,tr,st,net:tax+pz+vi+st-bu-au-mc-tr}}
function cityTick(){
  const pc=G.pc,s=pc.stock,cap=storeCap(),r=produce(false),need=needsOf(),rep={};
  /* yiyecek */
  let food=need.food,got=0;for(const g of FOODS){const v=Math.min(s[g]||0,food-got);s[g]-=v;got+=v}
  rep.lapa=0;for(const g of ['un','tahil']){if(got>=food)break;const v=Math.min(s[g]||0,food-got);s[g]-=v;got+=v;rep.lapa+=v}
  const f=need.food?got/need.food:1;rep.food=f;if(rep.lapa>need.food*.25)log(`Ekmek yetmedi: halk ${f0(rep.lapa)} birim un ve buğdayı lapa yapıp yedi.`,'r');
  /* lüks ihtiyaçlar: sınıflar arasında oranla paylaşılır */
  const met={};for(const g of GK){if(!need[g])continue;const v=Math.min(s[g]||0,need[g]);met[g]=v/need[g];s[g]-=v}
  /* bozulma ve depo */
  const spoil=Math.max(.01,.05-.013*lvlSum('ambar'));for(const g of FOODS)s[g]*=1-spoil;
  let lost=0;for(const g of GK){if(s[g]>cap){lost+=s[g]-cap;s[g]=cap}s[g]=Math.max(0,s[g])}
  if(lost>15)log(`Ambarlar doldu: ${f0(lost)} birim mal çürüdü ya da döküldü. Ambar kur ya da fazlayı sat.`,'r');
  /* memnuniyet */
  const J=jobs(),idle=Math.max(0,pc.pop.koylu-J.koylu)/Math.max(1,pc.pop.koylu),war=atWarAny(myK());
  for(const c of CK2){let t=50+(f>=1?10:(f-1)*90)-(rep.lapa>5?8:0);
    for(const g in CLS[c].needs){const w=CLS[c].needs[g][1],m=met[g]??1;t+=m*w-(1-m)*w*.6}
    if(c==='koylu'||c==='zanaat'||c==='tuccar')t+=[12,0,-16][pc.tax];
    if(c==='koylu'){t+=Math.min(9,3*lvlSum('kilise'))-idle*25;if(seasonOf(G.turn)===3&&met.odun<1)t-=10}
    if(c==='din')t+=lvlSum('kilise')?15+lvlSum('kilise')*3:-25;
    if(c==='soylu'){t+=pc.meclis?15:0;if(hasTr('comert'))t+=6;if(hasTr('cimri'))t-=8}
    if(c==='zanaat'&&pc.lonca)t+=15;
    if(hasTr('adil'))t+=3;if(hasTr('dindar')&&(c==='din'||c==='koylu'))t+=5;
    if(war)t-=5;if(besiegedHome())t-=15;
    t+=modSum('sat_'+c)+modSum('sat');
    pc.sat[c]=clamp(pc.sat[c]+(clamp(t,0,100)-pc.sat[c])*.35,0,100)}
  /* nüfus */
  const P=popTot(),room=housing()-P,avg=stability();
  if(f<.85){const d=Math.round(P*(.85-f)*.25);pc.pop.koylu=Math.max(20,pc.pop.koylu-d);if(d>0)log(`Açlık: ${d} kişi öldü ya da şehri terk etti.`,'r')}
  else if(room>0&&avg>=42){const g=Math.min(room,Math.round(P*.025+4+modSum('goc')));pc.pop.koylu+=g;rep.grow=g}
  else if(room<0){const d=Math.min(-room,Math.round(P*.03));pc.pop.koylu-=d;rep.left=d}
  /* sınıf geçişleri */
  for(const c of ['zanaat','tuccar','din']){const need2=J[c]+(c==='zanaat'?5:0);
    if(pc.pop[c]<need2&&pc.pop.koylu>40){const m=Math.min(need2-pc.pop[c],8+Math.round(pc.pop[c]*.15));pc.pop[c]+=m;pc.pop.koylu-=m}
    else if(pc.pop[c]>need2*1.2+6){const m=Math.min(6,pc.pop[c]-need2);pc.pop[c]-=m;pc.pop.koylu+=m}}
  const st=10+10*lvlSum('konak');if(pc.pop.soylu<st){pc.pop.soylu+=2}else if(pc.pop.soylu>st+4)pc.pop.soylu-=2;
  /* altın */
  const gf=goldFlow();pc.gold+=gf.net;rep.gold=gf.net;
  if(pc.gold<0){/* borç: asker dağılır */for(const t of UT)G.army.u[t]=Math.floor(G.army.u[t]*.9);log('Hazine boş: maaş alamayan askerlerin bir kısmı dağıldı.','r');pc.gold=Math.max(pc.gold,-50)}
  pc.last={out:r.out,inn:r.inn,need,met,f,gold:gf};
  gainXP('yon',2+Math.round(P/400));
  return rep}
function stability(){return CK2.reduce((s,c)=>s+G.pc.sat[c]*CLS[c].wt,0)}

/* =============== inşaat =============== */
function bCost(b,lvl){const B=BLD[b],m=lvl<=1?1:lvl===2?2:3.2,o={};for(const k in B.c)o[k]=Math.round(B.c[k]*m);return o}
function missTxt(c){const m=[];for(const k in c){const have=k==='altin'?G.pc.gold:(G.pc.stock[k]||0);if(have<c[k])m.push(`${k==='altin'?'altın':GOODS[k].ad.toLocaleLowerCase('tr-TR')} ${f0(c[k]-have)} eksik`)}return m.join(', ')}
function canPay(c){for(const k in c){if(k==='altin'){if(G.pc.gold<c[k])return false}else if((G.pc.stock[k]||0)<c[k])return false}return true}
function pay(c){for(const k in c){if(k==='altin')G.pc.gold-=c[k];else G.pc.stock[k]-=c[k]}}
function canBuild(i,b){const p=G.pc.plots[i],B=BLD[b];if(p.b)return'Arsa dolu.';if(B.slot!==p.slot)return`Bu bina ${SLOTN[B.slot]} arsası ister.`;if(!canPay(bCost(b,1)))return'Kaynak yetmiyor.';if(G.pc.built===G.turn+'|'+i)return'';return''}
function build(i,b){const p=G.pc.plots[i];if(canBuild(i,b))return false;pay(bCost(b,1));p.b=b;p.lvl=1;log(`${BLD[b].ad} kuruldu.`,'g');gainXP('yon',5);return true}
function upgradeCost(i){const p=G.pc.plots[i];if(p.b==='konak')return bCost('konak',p.lvl+1);return bCost(p.b,p.lvl+1)}
function canUpgrade(i){const p=G.pc.plots[i];if(!p.b)return'Boş arsa.';if(p.lvl>=BLD[p.b].max)return'En yüksek seviyede.';if(!canPay(upgradeCost(i)))return'Kaynak yetmiyor.';return''}
function upgrade(i){const p=G.pc.plots[i];if(canUpgrade(i))return false;pay(upgradeCost(i));p.lvl++;log(`${BLD[p.b].ad} ${p.lvl}. seviyeye çıktı.`,'g');gainXP('yon',6);if(p.lvl===3)addUn(5);return true}
function demolish(i){const p=G.pc.plots[i];if(!p.b||p.b==='konak')return;log(`${BLD[p.b].ad} yıkıldı.`);p.b=null;p.lvl=0}
function wallCost(){return bCost('sur',G.pc.walls+1)}
function upgradeWalls(){if(G.pc.walls>=3||!canPay(wallCost()))return false;pay(wallCost());G.pc.walls++;C(0).walls=G.pc.walls;log(`Surlar ${G.pc.walls}. seviyeye yükseldi.`,'g');return true}

/* =============== ticaret =============== */
function cityCons(c,g){return c.pop/100*(CCONS[g]||0)}
function tgtStock(c,g){return cityCons(c,g)*5+(c.prod[g]||0)*2+8}
function price(c,g){const t=tgtStock(c,g);return GOODS[g].p*clamp(Math.pow((t+5)/((c.stock[g]||0)+5),.55),.45,2.8)}
function hops(a){const d={[a]:0},q=[a];while(q.length){const x=q.shift();for(const [u,v] of ROADS){const y=u===x?v:v===x?u:null;if(y!=null&&d[y]==null){d[y]=d[x]+1;q.push(y)}}}return d}
function toll(c){if(c.id===0||c.lord==='p')return null;if(isEnemy(myK(),c.k))return null;
  let t=c.k===myK()?(law('gumruk')?.04:0):KING[c.k].free?.08:.14;const lo=G.lords[c.lord];if(lo&&lo.treaty)t-=.07;t-=skillM('tic')*.01;return Math.max(0,t)}
function markets(){if(besiegedHome())return[];const d=hops(0);return G.cities.filter(c=>c.id!==0&&c.lord!=='p'&&d[c.id]<=3&&toll(c)!=null).map(c=>({c,d:d[c.id],t:toll(c)}))}
const sellP=(m,g)=>price(m.c,g)*(1-m.t-.05)*(1-m.d*.07);
const buyP=(m,g)=>price(m.c,g)*(1+m.t+.05)*(1+m.d*.07);
function bestSell(g){let b=null;for(const m of markets()){const p=sellP(m,g);if(!b||p>b.p)b={m,p}}return b}
function bestBuy(g){let b=null;for(const m of markets()){const p=buyP(m,g);if(!b||p<b.p)b={m,p}}return b}
function trade(g,q,cid,buy){/* q>0; 5'erli adımlarla fiyat değişir */
  const ms=markets(),m=cid!=null?ms.find(x=>x.c.id===cid):(buy?bestBuy(g):bestSell(g))?.m;if(!m)return 0;let done=0,money=0;
  while(done<q&&G.tradeLeft>=1){const n=Math.min(5,q-done,G.tradeLeft);
    if(buy){const p=buyP(m,g);if(G.pc.gold<p*n)break;if(G.pc.stock[g]+n>storeCap())break;G.pc.gold-=p*n;money-=p*n;G.pc.stock[g]+=n;m.c.stock[g]=Math.max(0,m.c.stock[g]-n*3)}
    else{if(G.pc.stock[g]<n)break;const p=sellP(m,g);G.pc.gold+=p*n;money+=p*n;G.pc.stock[g]-=n;m.c.stock[g]+=n*3}
    done+=n;G.tradeLeft-=n}
  if(done){G.stats.traded+=done;gainXP('tic',Math.ceil(done/12));const lo=G.lords[m.c.lord];if(lo)lo.op=Math.min(100,lo.op+done/60)}
  return{done,money,city:m.c}}
function autoTrade(){const pc=G.pc;pc.autoBuy=pc.autoBuy||{};let sold=0,spent=0,sq=0,bq=0;
  for(const g of GK){if(!pc.autoSell[g])continue;const ex=Math.floor((pc.stock[g]-pc.keep)/5)*5;if(ex>=5){const r=trade(g,ex,null,false);if(r&&r.done){sold+=r.money;sq+=r.done}}}
  for(const g of GK){if(!pc.autoBuy[g]||pc.autoSell[g]&&pc.stock[g]>=pc.keep)continue;const want=Math.ceil((pc.keep-pc.stock[g])/5)*5;if(want<5)continue;
    const b=bestBuy(g);if(!b)continue;const afford=Math.floor(Math.max(0,pc.gold-60)/b.p/5)*5;const q=Math.min(want,afford);if(q<5)continue;const r=trade(g,q,null,true);if(r&&r.done){spent-=r.money;bq+=r.done}}
  pc.lastAuto={sold,spent,sq,bq,t:G.turn};if(spent>=150&&spent>sold+100)log(`Dikkat: otomatik alım bu tur ${f0(spent)} altın harcadı. Pazar sekmesinden “Oto al” kutularını gözden geçir.`,'r');
  if(sq||bq)log(`Kervanlar: ${sq?`${sq} birim sattı (+${f0(sold)} altın)`:''}${sq&&bq?', ':''}${bq?`${bq} birim aldı (−${f0(spent)} altın)`:''}.`,'g')}

/* =============== dünya: şehirler, lordlar, karakterler =============== */
function worldEcon(){const seas=seasonOf(G.turn);
  for(const c of G.cities){if(c.id===0)continue;
    for(const g in c.prod)c.stock[g]=(c.stock[g]||0)+c.prod[g]*(g==='tahil'||g==='sarap'?SEASON_YIELD[seas]:1);
    for(const g of GK){const d=cityCons(c,g);if(d){const v=Math.min(c.stock[g],d);c.stock[g]-=v;if(g==='ekmek'&&v<d)c.stock.tahil=Math.max(0,c.stock.tahil-(d-v)*.8);c.stock[g]+=d*(.25+R()*.15)}
      c.stock[g]=clamp(c.stock[g],0,tgtStock(c,g)*4)}
    if(!c.siege)c.gar=Math.min(garMax(c),c.gar+garMax(c)*.08);
    if(!c.siege&&R()<.3)c.pop=Math.round(c.pop*1.004)}}
function opBase(lo){let b=0;if(lo.k===myK())b+=10;if(isEnemy(myK(),lo.k))b-=40;if(lo.treaty)b+=10;if(lo.married)b+=25;if(lo.ally)b+=15;if(lo.king&&lo.k===G.liege&&!G.indep)b+=Math.min(15,G.un/20)-(myCities().length-1)*4;return b+opIntrigue(lo)}
function lordsTick(){for(const id in G.lords){const lo=G.lords[id];lo.op+=(opBase(lo)-lo.op)*.04;lo.op=clamp(lo.op,-100,100)}}
function deathP(age,tr){let p=(age<40?.01:age<50?.03:age<60?.07:age<70?.14:.25)*.65;if(tr.includes('saglikli'))p*=.6;if(tr.includes('hastalikli'))p*=1.6;return p}
async function yearTick(){
  /* yaşlanma */
  G.P.age++;if(G.P.spouse)G.P.spouse.age++;for(const k of G.P.kids)k.age++;
  for(const id in G.lords){const lo=G.lords[id];lo.age++;lo.kids.forEach(k=>k.age++);lo.un+=Math.round(R()*6)}
  /* doğum */
  if(G.P.spouse&&G.P.spouse.age<42&&G.P.kids.length<5&&R()<.22){const n=newName();G.P.kids.push({name:n,age:0,spouse:null});log(`Hanedanına bir çocuk doğdu: ${n}.`,'g')}
  /* AI lordlar ölür */
  for(const id of Object.keys(G.lords)){const lo=G.lords[id];if(R()<deathP(lo.age,lo.tr))await lordDies(lo)}
  /* oyuncu ölür */
  if(R()<deathP(G.P.age,G.P.tr)*(G.P.age<45?.5:1)){await playerDies(G.P.age<50?pick(['ateşli bir hastalık','av kazası','kötü bir yara']):'yaşlılık ve hastalık');}}
async function lordDies(lo){const c=C(lo.city);const heir=lo.kids.filter(k=>k.age>=16).sort((a,b)=>b.age-a.age)[0]||lo.kids.sort((a,b)=>b.age-a.age)[0];
  if(lo.king&&!KING[lo.k].free){await kingDies(lo,heir);return}
  let name=heir?heir.name:newName();if(name===lo.name)name+=' II';log(`${c.name} lordu ${lo.name} öldü. Yerine ${name} geçti.`);
  if(lo.married&&heir&&G.P.kids.some(k=>k.spouse===heir.name)){/* oyuncunun dünürü */}
  lo.name=name;lo.age=heir?Math.max(16,heir.age):25;lo.kids=[{name:newName(),age:Math.floor(R()*10),spouse:null}];lo.op*=.6;lo.tr=[pick(Object.keys(TRAITS))];lo.un=Math.round(lo.un*.6)}
async function kingDies(lo,heir){const k=lo.k,c=C(lo.city);
  const adult=lo.kids.filter(x=>x.age>=16&&x.heir).concat(lo.kids.filter(x=>x.age>=16)).filter(x=>x.spouse!==('*'+G.P.name))[0];
  const iAmIn=(!G.indep&&G.liege===k)||G.claims[k];
  if(!adult&&!KING[k].free){const ch=lo.kids.filter(x=>x.age<16).sort((a,b)=>b.age-a.age)[0];if(ch){await startRegency(k,lo,ch);return}}
  if(adult&&!(G.claims[k]&&R()<.5)){log(`${KN(k)} Kralı ${lo.name} öldü. Tahta ${adult.name} çıktı.`);lo.name=adult.name;lo.age=adult.age;lo.kids=adult.age>=22?[{name:newName(),age:Math.floor(R()*Math.min(10,adult.age-20)),spouse:null,heir:1}]:[];lo.op=lo.op*.65;lo.un=Math.round(lo.un*.7);
    if(G.claims[k]&&iAmIn)log(`Tahta hakkın vardı ama meclis ${adult.name} adına karar verdi. Bir dahaki sefere daha çok ün topla.`,'r');return}
  /* taht boşluğu: meclis */
  const cands=G.cities.filter(x=>x.k===k&&x.lord&&x.lord!==lo.id&&x.lord!=='p').map(x=>G.lords[x.lord]);
  let best=cands.sort((a,b)=>b.un-a.un)[0];const myScore=iAmIn?G.un+(G.claims[k]?140:0)+G.P.sk.dip*6+(G.lords[G.kings[k]]?.op||0)/2:-1;
  log(`${KN(k)} Kralı ${lo.name} öldü ve tahtın yetişkin varisi yok. Meclis toplanıyor.`,'r');
  if(iAmIn&&myScore>(best?best.un+30:0)){await becomeKing(k,lo);return}
  if(iAmIn)log(`Meclis seni değil, ${best?best.name:'bir başkasını'} seçti. Ünün: ${f0(G.un)}${G.claims[k]?'':' · Taht hakkın yoktu (kraliyet ailesiyle evlilik)'}.`,'r');
  const nl=best||{name:newName(),age:30};lo.name=nl.name;lo.age=nl.age;lo.kids=[{name:newName(),age:5,spouse:null,heir:1}];lo.op=0}

async function becomeKing(k,oldKing){
  const cap=C(oldKing.city);log(`Meclis seni seçti! ${G.P.name}, ${KN(k)} tahtına çıktı.`,'g');
  for(const c of G.cities)if(c.k===k||c.lord==='p')c.k='oyuncu';cap.lord='p';delete G.lords[oldKing.id];delete G.kings[k];
  G.realmName=KING[k].ad;G.realmShort=KING[k].kisa;KING.oyuncu.renk=KING[k].renk;G.indep=true;G.kingTitle=true;
  const a=G.armies[k];if(a){for(const t of UT)G.army.u[t]+=Math.round(a.u[t]*.5);delete G.armies[k]}
  for(const w of G.wars){for(const s of['A','D'])w[s]=w[s].map(x=>x===k?'oyuncu':x)}
  G.wars=G.wars.filter(w=>!(w.A.includes('oyuncu')&&w.D.includes('oyuncu')));
  addUn(150);await victory('Taç senin',`Meclis seni seçti ve ${KING[k].ad} tahtına oturdun. Lordların artık sana bağlı.`,{tur:'saray'})}
async function playerDies(why){
  const heir=G.P.kids.filter(k=>k.age>=14).sort((a,b)=>b.age-a.age)[0]||G.P.kids.sort((a,b)=>b.age-a.age)[0];
  if(!heir){G.over=true;await UI.ask('Hanedan söndü',`<p>${esc(G.P.name)} ${why} yüzünden öldü ve geride varis kalmadı. Blackwater başka ellere geçti.</p>`+chronicleHTML(),[{t:'Yeni oyun',v:1,pri:1}]);UI.showStart();return}
  const old=G.P.name;G.P.kids=G.P.kids.filter(k=>k!==heir);G.flags.succ=1;chron(`${old} öldü; ${heir.name} hanedanın başına geçti.`);
  const sk={};for(const k in G.P.sk)sk[k]=clamp(Math.round(G.P.sk[k]*.5+2+R()*3),1,10);
  G.P.name=heir.name;G.P.age=heir.age;G.P.sk=sk;G.P.xp={yon:0,dip:0,sav:0,tic:0};G.P.tr=[pick(Object.keys(TRAITS))];G.P.spouse=heir.spouse?{name:heir.spouse.replace(/^\*/,''),age:heir.age}:null;
  for(const c of CK2)G.pc.sat[c]=Math.max(0,G.pc.sat[c]-8);G.un=Math.round(G.un*.75);
  log(`${old} öldü (${why}). Varisi ${heir.name} (${heir.age} yaşında) Blackwater’ın yeni lordu.`,'r');
  await UI.ask('Lord öldü',`<p><b>${esc(old)}</b> ${why} yüzünden öldü.</p><p>Varisin <b>${esc(heir.name)}</b> (${heir.age} yaşında) yerine geçti. Halk yeni lordu tartıyor; memnuniyet biraz düştü.</p>${heir.age<16?'<p class="sub">Varis genç; bir süre naipler yönetecek.</p>':''}`,[{t:'Devam',v:1,pri:1}])}
function addUn(v){const m=hasTr('hirsli')?1.25:1;G.un=Math.max(0,G.un+Math.round(v*m))}
function gainXP(k,v){G.P.xp[k]+=v*(hasW('kutup')?1.25:1);while(G.P.xp[k]>=100&&G.P.sk[k]<10){G.P.xp[k]-=100;G.P.sk[k]++;log(`${G.P.name} ustalaştı: ${SKN[k]} ${G.P.sk[k]} oldu.`,'g')}if(G.P.sk[k]>=10)G.P.xp[k]=Math.min(G.P.xp[k],99)}
function title(){if(G.kingTitle)return'Kral';const n=myCities().length;if(G.un>=300&&n>=3)return'Dük';if(G.un>=150&&n>=2)return'Kont';return G.indep?'Bey':'Lord'}

/* =============== savaşlar =============== */
const rk=(a,b)=>[a,b].sort().join('|');
const rel=(a,b)=>G.rel[rk(a,b)]||0;
function isEnemy(a,b){if(!a||!b||a===b)return false;return G.wars.some(w=>(w.A.includes(a)&&w.D.includes(b))||(w.D.includes(a)&&w.A.includes(b)))}
function atWarAny(k){return G.wars.some(w=>w.A.includes(k)||w.D.includes(k))}
function enemiesOf(k){const s=new Set();for(const w of G.wars){if(w.A.includes(k))w.D.forEach(x=>s.add(x));if(w.D.includes(k))w.A.forEach(x=>s.add(x))}return s}
function warOf(a,b){return G.wars.find(w=>(w.A.includes(a)&&w.D.includes(b))||(w.D.includes(a)&&w.A.includes(b)))}
function declareWar(a,b,why){if(isEnemy(a,b)||a===b)return null;const w={id:G.nextWar++,A:[a],D:[b],start:G.turn,score:0,why};
  /* müttefikler: oyuncunun müttefik lordları (kral/serbest) */
  for(const id in G.lords){const lo=G.lords[id];if(!lo.ally||!lo.king)continue;if(b===myK()&&!w.D.includes(lo.k)&&lo.k!==a){w.D.push(lo.k);log(`${KN(lo.k)} müttefikin olarak savaşa katıldı.`,'g')}}
  G.wars.push(w);warInit(w);G.rel[rk(a,b)]=Math.min(rel(a,b),-50);
  const mine=w.A.includes(myK())||w.D.includes(myK());log(`Savaş: ${KN(a)}, ${KN(b)} ile savaşa girdi${why?' ('+why+')':''}.`,mine?'r':'');
  if(mine)G.flags.warMsg=w.id;return w}
function endWar(w,msg){G.wars=G.wars.filter(x=>x!==w);for(const a of w.A)for(const b of w.D){G.truce[rk(a,b)]=G.turn+16;G.rel[rk(a,b)]=Math.max(rel(a,b),-20)}
  for(const a of Object.values(G.armies))if(a.siege&&!isEnemy(Object.keys(G.armies).find(k=>G.armies[k]===a),C(a.siege.city).k)){C(a.siege.city).siege=null;a.siege=null}
  if(G.army.siege&&!isEnemy(myK(),C(G.army.siege.city).k)){C(G.army.siege.city).siege=null;G.army.siege=null}
  log(msg,(w.A.includes(myK())||w.D.includes(myK()))?'g':'')}
function scoreMine(w){return w.A.includes(myK())?w.score:-w.score}
function addScore(k,v){for(const w of G.wars){warInit(w);if(w.A.includes(k)){w.score+=v;w.ex.D+=v*.5}else if(w.D.includes(k)){w.score-=v;w.ex.A+=v*.5}}}
function capture(c,k,byLord){const old=c.k,oldLord=c.lord,wasMine=c.lord==='p';
  c.siege=null;c.gar=Math.round(garMax(c)*.25);
  if(byLord==='p'){myContrib(30);c.lord='p';c.k=myK();G.stats.captured++;addUn(25);addScore(myK(),30);if(oldLord&&G.lords[oldLord]){const lo=G.lords[oldLord];if(lo.king){/* kral şehri düştü: krallık yeni başkente geçer */}else delete G.lords[oldLord]}
    log(`${c.name} düştü! Şehir artık senin.`,'g')}
  else{c.k=k;if(wasMine){addScore(k,30)}else addScore(k,25);
    if(!wasMine&&oldLord&&G.lords[oldLord]&&!G.lords[oldLord].king)delete G.lords[oldLord];
    if(!wasMine&&oldLord&&G.lords[oldLord]&&G.lords[oldLord].king){/* başkent düştü: kral sürgün */const lo=G.lords[oldLord];const nc=G.cities.find(x=>x.k===old&&x!==c);if(nc){const nl=nc.lord;if(G.lords[nl]&&!G.lords[nl].king)delete G.lords[nl];nc.lord=lo.id;lo.city=nc.id;nc.cap=true}else{delete G.kings[old];delete G.lords[oldLord]}c.cap=false}
    c.lord=mkLord(newName(),30,c.id,k,{op:isEnemy(k,myK())?-30:0});
    log(`${c.name} ${KS(k)} eline geçti.`,wasMine||c.k!==myK()&&old===myK()?'r':'')}
  if(old!==k&&!G.cities.some(x=>x.k===old)&&old!=='oyuncu'){log(`${KN(old)} haritadan silindi.`);for(const w of [...G.wars])if(w.A.includes(old)||w.D.includes(old)){w.A=w.A.filter(x=>x!==old);w.D=w.D.filter(x=>x!==old);if(!w.A.length||!w.D.length)endWar(w,'Savaş sona erdi.')}delete G.armies[old]}}
/* yapay zekâ krallıkları */
async function aiRealms(){
  /* savaş ilanı */
  const ks=[...REALMS.filter(k=>G.kings[k]),...(G.indep?['oyuncu']:[])];
  if(!G.flags.firstWar&&G.turn>=10&&R()<.3&&G.kings.demirkaya&&G.kings.akdere){G.flags.firstWar=1;declareWar('demirkaya','akdere','sınır kaleleri yüzünden')}
  for(const a of ks)for(const b of ks){if(a>=b||a==='oyuncu'&&b==='oyuncu')continue;if(isEnemy(a,b)||(G.truce[rk(a,b)]||0)>G.turn)continue;
    const sa=realmPow(a),sb=realmPow(b),r=rel(a,b);if(r>-20)continue;
    const [att,def]=sa>=sb?[a,b]:[b,a];if(att==='oyuncu')continue;
    if(R()<.012*(Math.max(sa,sb)/Math.max(1,Math.min(sa,sb)))+(-r-20)/4000)declareWar(att,def,'eski düşmanlık')}
  for(const a of ks)for(const b of ks)if(a<b&&!isEnemy(a,b))G.rel[rk(a,b)]=Math.max(-60,rel(a,b)-.4+R()*.5);
  /* ordular */
  for(const k of Object.keys(G.armies)){const A=G.armies[k];if(!G.kings[k]){delete G.armies[k];continue}
    const base=armyBase(k),home=capOf(k);if(!home){delete G.armies[k];continue}
    const enemies=enemiesOf(k);
    if(!enemies.size){A.siege&&(C(A.siege.city).siege=null);A.siege=null;A.path=pathTo(A.loc,home.id);step(A);regen(A,k,base);continue}
    if(tot(A.u)<base*.4){if(A.siege){C(A.siege.city).siege=null;A.siege=null}A.path=pathTo(A.loc,home.id);step(A);regen(A,k,base);continue}
    if(A.siege){await siegeTick(k,A);continue}
    const rl=reliefTarget(k,A);if(rl&&tot(A.u)>=base*.55){A.path=pathTo(A.loc,rl.id);step(A);continue}
    const tg=nearestEnemyCity(A.loc,enemies);if(!tg){regen(A,k,base);continue}
    A.target=tg.id;A.path=pathTo(A.loc,tg.id);step(A);
    if(A.loc===tg.id)await arrive(k,A,tg)}
  aiClash()}
function reliefTarget(k,A){const d=hops(A.loc);let best=null;for(const c of G.cities){if(!c.siege||c.siege==='me'||c.k!==k||!isEnemy(k,c.siege))continue;if(d[c.id]>4)continue;if(!best||d[c.id]<d[best.id])best=c}return best}
function aiClash(){const ks=Object.keys(G.armies);for(const a of ks)for(const b of ks){if(a>=b)continue;const A=G.armies[a],B=G.armies[b];if(!A||!B||A.loc!==B.loc||!isEnemy(a,b)||!tot(A.u)||!tot(B.u))continue;
  const pa=apow(A.u)*(.8+R()*.4),pb=apow(B.u)*(.8+R()*.4),[W,L,wk,lk]=pa>=pb?[A,B,a,b]:[B,A,b,a],r=Math.min(pa,pb)/Math.max(pa,pb);
  for(const t of UT){W.u[t]=Math.round(W.u[t]*(.88-.2*r));L.u[t]=Math.round(L.u[t]*.45)}
  if(L.siege){C(L.siege.city).siege=null;L.siege=null}const h=capOf(lk);L.path=h?pathTo(L.loc,h.id):[];addScore(wk,15);
  const c=C(A.loc),mine=wk===myK()?'g':lk===myK()?'r':'';log(`${c.name} önünde meydan savaşı: ${KS(wk)} ordusu ${KS(lk)} ordusunu bozguna uğrattı.`,mine)}}
function regen(A,k,base){if(A.loc===capOf(k).id&&tot(A.u)<base){const m=MIX[k];for(const t of UT)A.u[t]+=Math.round(base*.07*m[t])}}
function realmPow(k){if(k==='oyuncu')return apow(G.army.u)+myCities().length*30;return apow(G.armies[k]?.u||{})+realmCities(k).reduce((s,c)=>s+c.gar,0)*.5}
function pathTo(a,b){if(a===b)return[];const prev={[a]:null},q=[a];while(q.length){const x=q.shift();if(x===b)break;for(const [u,v] of ROADS){const y=u===x?v:v===x?u:null;if(y!=null&&!(y in prev)){prev[y]=x;q.push(y)}}}
  const p=[];let x=b;while(x!=null&&x!==a){p.unshift(x);x=prev[x]}return p}
function step(A){if(A.path&&A.path.length)A.loc=A.path.shift()}
function nearestEnemyCity(from,enemies){const d=hops(from);let best=null;for(const c of G.cities){if(!enemies.has(c.k))continue;const v=d[c.id]+(c.walls*.6)+(c.id===0?.3:0);if(best==null||v<best.v)best={c,v}}return best&&best.c}
async function arrive(k,A,c){
  /* oyuncu ordusu oradaysa meydan savaşı */
  if(G.army.loc===c.id&&isEnemy(k,myK())&&tot(G.army.u)>=10){const win=await fieldBattle(k,A,c,false);if(win!=="me"){A.siege={city:c.id,prog:0};c.siege=k}return}
  A.siege={city:c.id,prog:0};c.siege=k;
  if(c.lord==='p'){log(`${KN(k)} ordusu ${c.name} önüne dayandı ve kuşatma başladı!`,'r');if(c.id===0)G.flags.siegeMsg=k}}
async function siegeTick(k,A){const c=C(A.siege.city);if(!isEnemy(k,c.k)){c.siege=null;A.siege=null;return}
  if(G.army.loc===c.id&&tot(G.army.u)>=10&&c.lord==='p'){/* kuşatılan şehirde ordu var: düşman hücum edebilir */
    if(apow(A.u)>apow(G.army.u)*1.4&&R()<.45){const win=await fieldBattle(k,A,c,true);if(win==='me'){A.siege=null;c.siege=null}return}}
  const wall=c.id===0?G.pc.walls+lvlSum('kule')*.5:c.walls,att=apow(A.u),def=c.id===0?(G.army.loc===0?apow(G.army.u):0)+40:c.gar;
  let pr=6+18*att/(att+def*(1+wall*.4))-wall*2.5;
  if(c.id===0){const food=G.pc.stock.ekmek+G.pc.stock.balik+G.pc.stock.tahil*.5;if(food<5)pr+=12}
  A.siege.prog=Math.min(100,A.siege.prog+Math.max(4,pr));
  if(c.lord!=='p')c.gar=Math.max(0,c.gar-att*.02);
  for(const t of UT)A.u[t]=Math.max(0,Math.round(A.u[t]*.985));
  if(A.siege.prog>=100){if(c.id===0){await homeFalls(k);return}A.siege=null;capture(c,k,null)}}
async function homeFalls(k){const pc=G.pc;log(`Blackwater düştü. ${KN(k)} ordusu şehre girdi.`,'r');
  const loot=Math.round(pc.gold*.5);pc.gold-=loot;for(const g of GK)pc.stock[g]=Math.round(pc.stock[g]*.6);pc.pop.koylu=Math.round(pc.pop.koylu*.88);pc.walls=Math.max(1,pc.walls-1);
  for(const t of UT)G.army.u[t]=Math.round(G.army.u[t]*.4);G.army.siege=null;G.army.path=[];G.army.loc=0;
  const can=!!G.kings[k]&&!KING[k].free;
  const v=await UI.ask('Blackwater düştü',`<p>${esc(KN(k))} ordusu surları aştı. Askerler ${f0(loot)} altını ve ambarların bir kısmını yağmaladı; ordunun çoğu dağıldı.</p>${can?`<p>Komutanları seni zincire vurmadan önce bir seçenek sunuyor: ${esc(KN(k))} tacına diz çök ve şehrini onların vasalı olarak yönet. Yoksa sürgün yolu var.</p>`:''}<p class="sub">Ün: ${f0(G.un)} · Yıl ${yearOf(G.turn)}</p>`,
    can?[{t:'Diz çök',d:'Şehir senin kalır; yeni efendin '+KN(k),v:1,pri:1},{t:'Sürgüne git',d:'Oyun biter',v:0}]:[{t:'Oyunu bitir',v:0,pri:1}]);
  if(!v){G.over=true;await UI.ask('Sürgün',`<p>${esc(G.P.name)} hanedanı Blackwater’ı kaybetti. Ün: ${f0(G.un)}.</p>`+chronicleHTML(),[{t:'Yeni oyun',v:1,pri:1}]);UI.showStart();return}
  const old=myK();for(const w of [...G.wars])if(w.A[0]==='oyuncu'||w.D[0]==='oyuncu')endWar(w,'Savaş, Blackwater’ın teslimiyle bitti.');
  for(const c of myCities()){if(c.id===0){c.k=k;c.siege=null;continue}capture(c,k,null)}
  if(G.kings[old]&&G.lords[G.kings[old]])G.lords[G.kings[old]].op-=30;
  G.indep=false;G.kingTitle=false;G.liege=k;C(0).k=k;C(0).siege=null;
  for(const a of Object.values(G.armies))if(a.siege&&a.siege.city===0)a.siege=null;
  const nk=G.lords[G.kings[k]];if(nk)nk.op=Math.max(nk.op,-5);addUn(-30);G.tribEx=0;
  log(`${KN(k)} tacına diz çöktün. Blackwater artık onların vasalı.`,'r')}
/* meydan savaşı: düşman ordusu ↔ oyuncu ordusu */
async function fieldBattle(k,A,c,assault){
  const me=G.army;const v=await UI.ask(`${KN(k)} ordusu saldırıyor!`,`<p>${esc(KN(k))} ordusu (${f0(tot(A.u))} asker) ${esc(c.name)} önünde ordunla karşılaştı. Ordun: ${f0(tot(me.u))} asker.</p>${c.id===0?`<p>Surların savunmana yardım ediyor (seviye ${G.pc.walls}).</p>`:''}`,
    [{t:'Geri çekil',v:'flee'},{t:'Otomatik savaş',d:'Komutanın kendi yönetir; izci raporunu iyi kullanamaz.',v:'auto'},{t:'Savaşı yönet',v:'play',pri:1}]);
  if(v==='flee'){if(c.id!==0){me.path=pathTo(me.loc,0);step(me)}for(const t of UT)me.u[t]=Math.round(me.u[t]*.9);log(`Ordun savaşmadan çekildi ve biraz asker kaybetti.`,'r');return'flee'}
  const wallB=c.lord==='p'?(c.id===0?G.pc.walls:c.walls):0;
  const bt=newBattle(side(k,A.u),side('me',me.u,{def:true,wall:wallB}),C(c.id).terr||'ova',{place:c.name});bt.me='D';
  const win=await UI.runBattle(bt,v==='auto');A.u={...bt.A.army};me.u={...bt.D.army};
  afterBattle(win==='D',k,true);return win==='D'?'me':'them'}
function afterBattle(won,k,kingArmy){myContrib(won?(kingArmy?20:12):3,won);if(won){G.stats.won++;addUn(kingArmy?20:10);addScore(myK(),kingArmy?20:12);gainXP('sav',25)}else{G.stats.lost++;addScore(k,15);gainXP('sav',10);if(R()<.04)G.flags.wounded=1}}
function side(key,army,o={}){const isMe=key==='me';const n=isMe?'me':key;
  return{n,name:isMe?G.P.name:KS(key),col:isMe?KC(myK()):(KING[key]?KC(key):'#6b6b6b'),army,mul:isMe?1+skillM('sav')*.04+(seatOf()==='maresal'?.1:0):1,mor:100+(isMe?skillM('sav')*3+(hasTr('cesur')?10:0):0)+(o.wall||0)*8,def:!!o.def,wall:o.wall||0}}

/* =============== oyuncu ordusu =============== */
const recruitLeft=()=>Math.max(0,40*lvlSum('kisla')-(G.recruited&&G.recruited.t===G.turn?G.recruited.n:0));
function idleKoylu(){return Math.max(0,G.pc.pop.koylu-jobs().koylu)}
function canRecruit(t,n){const U=UNIT[t];if(!lvlSum('kisla'))return'Önce kışla kur.';if(U.kisla&&Math.max(0,...plotsOf('kisla').map(p=>p.lvl))<U.kisla)return'Kışla 2. seviye olmalı.';
  if(recruitLeft()<n)return'Bu tur kışla daha fazla asker yazamaz.';if(G.army.loc!==0)return'Ordun şehirde değil.';if(G.pc.pop.koylu<n+60)return'Yeterli köylü yok.';
  const c={};for(const k in U.cost)c[k]=U.cost[k]*n/10;if(!canPay(c))return'Altın ya da silah yetmiyor.';return''}
function recruit(t,n){if(canRecruit(t,n))return false;const U=UNIT[t],c={};for(const k in U.cost)c[k]=U.cost[k]*n/10;pay(c);G.army.u[t]+=n;G.pc.pop.koylu-=n;
  G.recruited={t:G.turn,n:(G.recruited&&G.recruited.t===G.turn?G.recruited.n:0)+n};return true}
function disband(t,n){n=Math.min(n,G.army.u[t]);G.army.u[t]-=n;if(G.army.loc===0)G.pc.pop.koylu+=n}
function orderMarch(cid){const a=G.army;if(a.siege){C(a.siege.city).siege=null;a.siege=null}a.path=pathTo(a.loc,cid);a.dest=cid}
async function myArmyTick(){const a=G.army;if(!tot(a.u))return;
  if(a.siege){const c=C(a.siege.city);if(!isEnemy(myK(),c.k)){c.siege=null;a.siege=null;return}
    const att=apow(a.u)*(1+skillM('sav')*.04);let pr=4+17*att/(att+c.gar*(1+c.walls*.4))-c.walls*3+(hasTr('sabirli')?4:0)+G.P.sk.sav*.4;
    a.siege.prog=Math.min(100,a.siege.prog+Math.max(3,pr));c.gar=Math.max(0,c.gar-att*.02);for(const t of UT)a.u[t]=Math.max(0,Math.round(a.u[t]*.99));
    if(a.siege.prog>=100){capture(c,myK(),'p');a.siege=null}return}
  if(a.path&&a.path.length){step(a);const c=C(a.loc);
    /* düşman ordusu burada mı? */
    for(const k in G.armies){const A=G.armies[k];if(A.loc===a.loc&&isEnemy(k,myK())&&tot(A.u)>0){const w=await fieldBattle(k,A,c,false);if(w!=='me')return}}
    if(isEnemy(myK(),c.k)&&!a.path.length){a.siege={city:c.id,prog:0};c.siege='me';log(`Ordun ${c.name} kuşatmasına başladı.`)}}}
async function assault(){const a=G.army;if(!a.siege)return;const c=C(a.siege.city);
  const gar=mixArmy(c.k,Math.max(8,Math.round(c.gar)));
  const bt=newBattle(side('me',a.u),side(c.k,gar,{def:true,wall:c.walls}),c.terr,{place:c.name});bt.me='A';
  const win=await UI.runBattle(bt,false);a.u={...bt.A.army};c.gar=tot(bt.D.army);
  afterBattle(win==='A',c.k,false);
  if(win==='A'){capture(c,myK(),'p');a.siege=null}else{a.siege.prog=Math.max(0,a.siege.prog-10);log(`${c.name} hücumu püskürtüldü.`,'r')}
  UI.render()}
async function sallyHome(){/* evde kuşatmayı kır */const k=Object.keys(G.armies).find(x=>G.armies[x].siege&&G.armies[x].siege.city===0);if(!k||G.army.loc!==0)return;
  const A=G.armies[k];const bt=newBattle(side('me',G.army.u,{wall:0}),side(k,A.u),'ova',{place:'Blackwater önleri'});bt.me='A';
  const win=await UI.runBattle(bt,false);G.army.u={...bt.A.army};A.u={...bt.D.army};afterBattle(win==='A',k,true);
  if(win==='A'){A.siege=null;C(0).siege=null;A.path=pathTo(A.loc,capOf(k).id);step(A);log('Kuşatma kırıldı! Düşman geri çekiliyor.','g')}UI.render()}

/* =============== diplomasi =============== */
function accept(kind,lo){const d=skillM('dip')*4+(hasTr('kurnaz')?10:0)+(seatOf()==='sansolye'?12:0);let ch=0,why=[];const add=(v,t)=>{ch+=v;why.push([t,v])};
  add(Math.round(lo.op),'Görüşü');add(d,'Diplomasi becerin');if(Math.abs(G.trust-60)>=3)add(Math.round((G.trust-60)/2),'Güvenilirliğin');
  if(kind==='treaty'){add(30,'Temel');if(isEnemy(myK(),lo.k))add(-200,'Savaştasınız')}
  if(kind==='marry'){add(-10,'Temel');add(Math.round(G.un/15),'Ünün');if(lo.king)add(-25,'Kraliyet ailesi');if(isEnemy(myK(),lo.k))add(-200,'Savaştasınız')}
  if(kind==='ally'){add(-25,'Temel');if(!G.indep)add(-200,'Bir krala bağlıyken ittifak kuramazsın');if(isEnemy(myK(),lo.k))add(-200,'Savaştasınız');add(Math.round(G.un/20),'Ünün')}
  if(kind==='tribute'){const r=realmPowOfLord(lo)?apow(G.army.u)/realmPowOfLord(lo):2;add(Math.round((r-1.5)*40),'Güç farkı');add(-Math.round(lo.op/2),'Seni sevmesi utandırır')}
  if(kind==='exempt'){add(-20,'Temel');add(Math.round(G.un/20),'Ünün')}
  if(kind==='peace'){const w=warOf(myK(),lo.k);const s=w?scoreMine(w):0;add(Math.round(s),'Savaş skoru');if(w){warInit(w);add(Math.min(40,w.ex[warSide(w,lo.k)]/1.3),'Onların yorgunluğu')};add(-20,'Temel')}
  if(kind==='switch'){add(-15,'Temel');add(Math.round(G.un/15),'Ünün');if(!hops(0)||!G.cities.some(c=>c.k===lo.k&&hops(0)[c.id]===1))add(-200,'Krallığı Blackwater’a komşu değil')}
  return{ch:clamp(ch,0,95),why}}
function realmPowOfLord(lo){return lo.king&&G.armies[lo.k]?apow(G.armies[lo.k].u)+C(lo.city).gar:C(lo.city).gar*1.2}
function giftCost(lo){return lo.king?100:50}
function dipAct(kind,lo,extra){const pc=G.pc;
  if(kind==='gift'){const c=giftCost(lo);if(pc.gold<c)return'Altın yetmiyor.';pc.gold-=c;const g=(6+G.P.sk.dip*.8+(hasTr('comert')?3:0))*(1-Math.max(0,lo.op)/110)*(lo.giftT!=null&&G.turn-lo.giftT<4?.4:1);lo.giftT=G.turn;lo.op=Math.min(100,lo.op+g);gainXP('dip',6);return`${lo.name} hediyeni aldı: görüşü +${f0(g)}.`}
  const a=accept(kind,lo),ok=R()*100<a.ch;gainXP('dip',8);
  if(kind==='treaty'){if(ok){lo.treaty=true;lo.op+=5;log(`${C(lo.city).name} ile ticaret anlaşması imzalandı.`,'g');return'Kabul etti: gümrük vergisi düştü.'}lo.op-=4;return'Reddetti.'}
  if(kind==='marry'){const kid=extra;if(ok){const their=lo.kids.find(k=>!k.spouse&&k.age>=14&&fem(k.name)!==fem(kid.name))||lo.kids.find(k=>!k.spouse&&k.age>=14);their.spouse='*'+G.P.name;kid.spouse=their.name;lo.married=true;lo.op+=20;addUn(lo.king?30:12);
      if(lo.king&&!KING[lo.k].free){G.claims[lo.k]=true;log(`${kid.name}, ${KN(lo.k)} kraliyet ailesinden ${their.name} ile evlendi. Hanedanın artık tahta hak iddia edebilir!`,'g')}
      else log(`${kid.name}, ${their.name} ile evlendi: ${C(lo.city).name} ile kan bağı kuruldu.`,'g');return'Evlilik kabul edildi!'}lo.op-=6;return'Teklifini reddetti.'}
  if(kind==='ally'){if(ok){lo.ally=true;lo.op+=10;log(`${KN(lo.k)} ile ittifak kuruldu.`,'g');return'İttifak kuruldu.'}lo.op-=5;return'Reddetti.'}
  if(kind==='tribute'){if(ok){const g=Math.round(C(lo.city).pop*.06);pc.gold+=g;lo.op-=30;addUn(5);log(`${C(lo.city).name} sana ${g} altın haraç ödedi.`,'g');return`${g} altın haraç ödediler.`}lo.op-=20;if(R()<.4&&G.indep)declareWar(lo.k,'oyuncu','haraç hakareti');return'Reddettiler ve öfkelendiler.'}
  if(kind==='exempt'){if(ok){G.tribEx=G.turn+8;lo.op-=5;return'Kral iki yıl vergi almayacak.'}lo.op-=8;return'Kral reddetti.'}
  if(kind==='peace'){const w=warOf(myK(),lo.k);if(!w)return'';if(ok){endWar(w,`${KN(lo.k)} ile barış yapıldı.`);return'Barış!'}return'Barışı reddettiler.'}
  if(kind==='switch'){if(ok){addTrust(-20,'Efendini terk ettin');const old=G.liege;const ol=G.lords[G.kings[old]];G.liege=lo.k;for(const c of myCities())c.k=lo.k;if(ol){ol.op=-60}
      log(`Sadakat yemini değişti: artık ${KN(lo.k)} tacına bağlısın.`,'g');if(G.kings[old]&&R()<.6)declareWar(old,lo.k,'hain bir vasal yüzünden');return'Yeni kralın seni kabul etti.'}lo.op-=10;return'Reddetti.'}}
function declareIndependence(){const old=G.liege;G.indep=true;for(const c of myCities())c.k='oyuncu';const lo=G.lords[G.kings[old]];if(lo)lo.op=-80;
  KING.oyuncu.renk='#2f7a6a';addUn(20);log('Bağımsızlık ilan ettin! Blackwater artık kimsenin vasalı değil.','g');declareWar(old,'oyuncu','bağımsızlık isyanı')}
function crownSelf(){if(G.kingTitle||!G.indep||realmSize()<5||G.un<350||G.pc.gold<300)return false;G.pc.gold-=300;G.kingTitle=true;G.realmName=`Kingdom of ${G.P.name}`;addUn(60);log('Taç giyme töreni yapıldı: artık bir kralsın!','g');return true}
