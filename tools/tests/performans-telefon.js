const {chromium,devices}=require('playwright');const SH=require('../lib').SHOTS;
(async()=>{const b=await chromium.launch();
/* masaüstü performans */
let p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.click('#startBtn');
const cdp=await p.context().newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
const perf=await p.evaluate(async()=>{const S=__S,o={};const tm=async(k,f)=>{const t0=performance.now();f();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));o[k]=Math.round(performance.now()-t0)};
  S.U.view='sehir';await tm('city',()=>S.render());await tm('city2',()=>S.render());S.U.view='diyar';await tm('world',()=>S.render());await tm('world2',()=>S.render());S.U.view='sehir';S.U.tab='dip';await tm('dip',()=>S.render());S.U.tab='yapi';await tm('yapi',()=>S.render());
  o.nodesCity=document.querySelectorAll('#vsehir *').length;return o});console.log('perf x4 cpu',JSON.stringify(perf));await p.close();
/* telefon */
const ctx=await b.newContext({...devices['iPhone 13']});p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.click('#startBtn');await p.waitForTimeout(300);
await p.screenshot({path:SH+'m_city.png'});
for(const t of ['yapi','dip','sec']){await p.evaluate(t=>{__S.U.tab=t;__S.render();document.getElementById('pane').scrollIntoView()},t);await p.waitForTimeout(200);await p.screenshot({path:SH+'m_'+t+'.png'})}
await p.evaluate(()=>{__S.U.view='diyar';__S.render();window.scrollTo(0,0)});await p.waitForTimeout(200);await p.screenshot({path:SH+'m_world.png'});
const ov=await p.evaluate(()=>document.documentElement.scrollWidth);console.log('scrollWidth',ov);
console.log('ERRS',errs.join('\n')||'none');await b.close()})();
