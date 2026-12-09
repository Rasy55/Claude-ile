const {chromium}=require('playwright');const SH=require('../lib').SHOTS;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join(' ')));await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.waitForTimeout(300);
await p.screenshot({path:SH+'start_scen.png',fullPage:true});
for(const sc of ['sinir','surgun','nehir']){
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.waitForTimeout(200);
  await p.click(`[data-scen="${sc}"]`);await p.click('#startBtn');await p.waitForTimeout(200);
  await p.evaluate(()=>{window._i=setInterval(()=>{const d=document.getElementById('dlg');if(d.classList.contains('show')){const b=d.querySelector('#dlgA button:not(:disabled)');b&&b.click()}},60)});
  const s0=await p.evaluate(()=>{const G=__S.G;return {scen:G.scen,liege:G.liege,indep:G.indep,k0:G.cities[0].k,walls:G.pc.walls,army:G.army.u,gold:G.pc.gold,wars:G.wars.map(w=>w.A+'v'+w.D)}});
  for(let i=0;i<25;i++){await p.evaluate(()=>__S.endTurn());if(await p.evaluate(()=>__S.G.over))break}
  const s1=await p.evaluate(()=>{const G=__S.G;return {turn:G.turn,over:G.over,liege:G.liege,indep:G.indep,k0:G.cities[0].k,army:G.army.u,gold:Math.round(G.pc.gold),wars:G.wars.map(w=>w.A+'v'+w.D),mine:G.cities.filter(c=>c.k===G.cities[0].k).length}});
  console.log(sc,JSON.stringify(s0),'\n  ->',JSON.stringify(s1));
  await p.evaluate(()=>clearInterval(window._i));
}
/* deniz ticareti */
await p.evaluate(()=>{const G=__S.G;G.pc.works=G.pc.works||{};G.pc.works.liman=1;G.pc.stock.kumas=120;__S.U.view='sehir';__S.U.tab='pazar';render()});
await p.waitForTimeout(150);
const pn=p.locator('.pn',{hasText:'Deniz ticareti'});await pn.scrollIntoViewIfNeeded();await pn.screenshot({path:SH+'sea.png'});
await p.selectOption('[data-sea="g"]','kumas');await p.click('[data-seaq="60"]');await p.click('[data-sead="dogu"]');
const g0=await p.evaluate(()=>__S.G.pc.gold);await p.click('[data-seago="1"]');
console.log('fleet',await p.evaluate(()=>JSON.stringify(__S.G.fleets)),'gold',g0,'->',await p.evaluate(()=>Math.round(__S.G.pc.gold)));
await p.evaluate(()=>{window._i=setInterval(()=>{const d=document.getElementById('dlg');if(d.classList.contains('show')){const b=d.querySelector('#dlgA button:not(:disabled)');b&&b.click()}},60)});
for(let i=0;i<6;i++)await p.evaluate(()=>__S.endTurn());
console.log('after',await p.evaluate(()=>JSON.stringify({f:__S.G.fleets,sea:__S.G.stats.sea,log:__S.G.log.filter(l=>/Gemi|gemi|Korsan|Fırtına/.test(l.txt)).map(l=>l.txt)})));
console.log('ERRS',errs.join('\n')||'none');await b.close()})();
