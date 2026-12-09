const {chromium}=require('playwright');const SH=require('../lib').SHOTS;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.click('#startBtn');
const r=await p.evaluate(()=>{G.pc.gold=3000;const lo=Object.values(G.lords).find(l=>!l.king&&l.kids.length);const out=[];for(let i=0;i<3;i++)out.push(dipAct('treaty',lo));
 charity();tourney();hireMerc();return{out,gold:Math.round(G.pc.gold),xp:G.army.xp,mercs:G.mercs,army:G.army.u,ach:ACH.length}});console.log(JSON.stringify(r));
await p.evaluate(()=>{U.view='sehir';U.tab='halk';render()});const pn=p.locator('.pn',{hasText:'Hayır vakfı'});await pn.screenshot({path:SH+'charity.png'});
console.log('ERRS',errs.join('|')||'none');await b.close()})();
