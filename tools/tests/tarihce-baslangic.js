const {chromium}=require('playwright');const SH=require('../lib').SHOTS;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.setItem('kk_best',JSON.stringify([{n:'Edric',s:1240,r:'Anılan hanedan',y:1398,t:'Dük'}]))}catch(e){}});
await p.evaluate(()=>{setInterval(()=>{const d=document.getElementById('dlg');if(d.classList.contains('show')){const t=document.getElementById('dlgT').textContent;if(t==='Çağ kapandı')return;const b=d.querySelector('#dlgA button:not(:disabled)');b&&b.click()}},80)});
await p.click('#startBtn');await p.waitForTimeout(200);
for(let i=0;i<10;i++)await p.evaluate(()=>__S.endTurn());
await p.screenshot({path:SH+'goalbar.png'});
await p.evaluate(()=>{__S.G.turn=(1399-1312)*4+3;__S.G.ach.kral=1;__S.G.amb={k:'tac',st:2};chron('Test: büyük bir zafer.')});p.evaluate(()=>__S.endTurn());
for(let k=0;k<80;k++){await p.waitForTimeout(100);const t=await p.evaluate(()=>document.getElementById('dlg').classList.contains('show')&&document.getElementById('dlgT').textContent);if(t==='Çağ kapandı'){await p.waitForTimeout(300);await p.screenshot({path:SH+'chron.png'});await p.click('#dlgA button');break}}
await p.waitForTimeout(300);await p.screenshot({path:SH+'start_best.png'});
console.log('ERRS',errs.join('\n')||'none');await b.close()})();
