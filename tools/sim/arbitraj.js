const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.route(/fonts\./,r=>r.abort());
for(const f of ['oyun']){await p.goto(require('../lib').GAME);await p.evaluate(()=>{localStorage.clear()});await p.click('#startBtn');
 const r=await p.evaluate(()=>{const G=__S.G;G.pc.gold=5000;const out=[];
  for(let t=0;t<6;t++){G.tradeLeft=120;let prof=0;
   for(let k=0;k<20&&G.tradeLeft>=10;k++){let best=null;const ms=__S.markets();
     for(const g of GK)for(const a of ms)for(const c of ms){if(a===c)continue;const pb=buyP(a,g),ps=sellP(c,g);if(ps-pb>0.3&&(!best||ps-pb>best.d))best={g,a,c,d:ps-pb}}
     if(!best)break;const g0=G.pc.gold;__S.trade(best.g,5,best.a.c.id,true);__S.trade(best.g,5,best.c.c.id,false);prof+=G.pc.gold-g0}
   out.push(Math.round(prof));worldEcon()}
  return out});console.log(f,'arbitraj kârı/tur:',r.join(' '))}
await b.close()})();
