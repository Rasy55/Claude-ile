const {chromium}=require('playwright');const SH=require('../lib').SHOTS;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join(' ')));await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.click('#startBtn');await p.waitForTimeout(200);
await p.evaluate(()=>{window.T={};setInterval(()=>{const d=document.getElementById('dlg');if(d.classList.contains('show')){const t=document.getElementById('dlgT').textContent;window.T[t]=(window.T[t]||0)+1;if(t==='Hanedanın hırsı'&&!window.SH){window.SH=1;return}const b=d.querySelector('#dlgA button:not(:disabled)');b&&b.click()}},80)});
let shot=false;
for(let i=0;i<40;i++){const pr=p.evaluate(()=>__S.endTurn());
  if(!shot){await p.waitForTimeout(400);if(await p.evaluate(()=>window.SH===1)){await p.screenshot({path:SH+'amb_dlg.png'});shot=true;await p.evaluate(()=>{window.SH=2})}}
  await pr;await p.waitForTimeout(20);if(i==8){await p.evaluate(()=>{__S.U.view='sehir';render()});await p.screenshot({path:SH+'goalbar.png'})}}
console.log(await p.evaluate(()=>JSON.stringify({amb:__S.G.amb,q:__S.G.quest&&__S.G.quest.t,qd:__S.G.qdone,qf:__S.G.qfail,ach:__S.G.ach,score:score(),chron:__S.G.chron})));
console.log('dlgs',await p.evaluate(()=>JSON.stringify(window.T)));
await p.evaluate(()=>{__S.U.tab='hane';render();const e=document.getElementById('pane');e.style.maxHeight='none';e.style.overflow='visible'});await p.setViewportSize({width:1366,height:2600});await p.waitForTimeout(200);
const bb=await p.locator('#pane').boundingBox();await p.screenshot({path:SH+'hane_goals.png',clip:{x:bb.x,y:bb.y+Math.max(0,bb.height-1500),width:bb.width,height:Math.min(1500,bb.height)}});
await p.setViewportSize({width:1366,height:900});
/* çağ sonu */
await p.evaluate(()=>{window.SH=5;__S.G.turn=(1399-1312)*4+3});await p.evaluate(()=>{const d=document.getElementById('dlg');window._o=setInterval(()=>{},1000)});
const pr=p.evaluate(()=>{window.STOP=1;return __S.endTurn()});
await p.evaluate(()=>{window.T2=0});
for(let k=0;k<60;k++){await p.waitForTimeout(100);const t=await p.evaluate(()=>document.getElementById('dlg').classList.contains('show')&&document.getElementById('dlgT').textContent);if(t==='Çağ kapandı'){await p.screenshot({path:SH+'chron.png'});break}}
console.log('ERRS',errs.join('\n')||'none');await b.close()})();
