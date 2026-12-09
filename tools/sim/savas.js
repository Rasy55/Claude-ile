const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.click('#startBtn');
const r=await p.evaluate(()=>{const out={};
 const run=(pol,n,ratio,siege)=>{let w=0,lossMe=0,lossO=0;for(let i=0;i<n;i++){
   const me={H:30,M:30,O:20,A:20},en={H:Math.round(30*ratio),M:Math.round(30*ratio),O:Math.round(25*ratio),A:Math.round(15*ratio)};
   const bt=newBattle(side('me',me),side('demirkaya',en,siege?{def:true,wall:3*(1-siege)}:{}),'ova',siege?{siege:{breach:siege}}:{});bt.me='A';bFormApply(bt,'A','denge');
   let res=null;for(let r=0;r<8&&!res;r++){bDeal(bt);bt.auto=pol==='auto';let k;
     if(pol==='rand')k=bt.hand[Math.floor(Math.random()*bt.hand.length)];else if(pol==='oracle'){bt.scout=bt.opick;bt.sconf=1;bt.auto=false;k=bBest(bt)}else k=bBest(bt);
     res=bResolve(bt,k,bt.opick)}
   if(res==='A')w++;lossMe+=tot(bt.A.start)-tot(bt.A.army);lossO+=tot(bt.D.start)-tot(bt.D.army)}
   return `${Math.round(w/n*100)}% kayıp ${Math.round(lossMe/n)}/${Math.round(lossO/n)}`};
 for(const ratio of [.8,1,1.25])for(const pol of ['rand','auto','manual','oracle'])out[`ova x${ratio} ${pol}`]=run(pol,300,ratio,0);
 for(const br of [0,.5,.9])for(const pol of ['auto','manual'])out[`kuşatma gedik${br} ${pol}`]=run(pol,300,1,br);
 return out});
for(const k in r)console.log(k.padEnd(28),r[k]);console.log('ERRS',errs.join('|')||'none');await b.close()})();
