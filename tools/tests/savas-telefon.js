const {chromium,devices}=require('playwright');const SH=require('../lib').SHOTS;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone 13']});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.click('#startBtn');await p.waitForTimeout(200);
await p.evaluate(()=>{G.turn=11;const bt=newBattle(side('me',G.army.u),side('demirkaya',{H:30,M:30,O:25,A:15}),'ova',{place:'Test',wx:'kar'});bt.me='A';UI.runBattle(bt,false)});
await p.waitForTimeout(400);await p.screenshot({path:SH+'m_form.png'});
await p.click('.card[data-f="derin"]');await p.click('#bgoBtn');await p.waitForTimeout(300);await p.screenshot({path:SH+'m_pick.png',fullPage:false});
await p.evaluate(()=>document.querySelector('#battle .box').scrollTo(0,9999));await p.waitForTimeout(100);await p.screenshot({path:SH+'m_pick2.png'});
console.log('ERRS',errs.join('\n')||'none');await b.close()})();
