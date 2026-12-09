const {chromium}=require('playwright');const SH=require('../lib').SHOTS;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join(' ')));
const dl=[];p.on('dialog',d=>d.accept());await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.click('#startBtn');await p.waitForTimeout(200);
await p.evaluate(()=>{setInterval(()=>{const d=document.getElementById('dlg');if(d.classList.contains('show')){window.T=window.T||{};const t=document.getElementById('dlgT').textContent;window.T[t]=(window.T[t]||0)+1;const b=d.querySelector('#dlgA button:not(:disabled)');b&&b.click()}},60)});const clicker=0;
/* tahtı al: liege kralı ölür, oyuncu seçilir */
await p.evaluate(async()=>{const G=__S.G,k=G.liege,lo=G.lords[G.kings[k]];G.pc.gold=1500;G.un=400;await becomeKing(k,lo);render()});
await p.waitForTimeout(200);
console.log(await p.evaluate(()=>{const G=__S.G;return JSON.stringify({indep:G.indep,kt:G.kingTitle,vas:myVassals().map(l=>l.name+':'+Math.round(l.loy)),my:myCities().length,kg:Math.round(kingGold()),gf:goldFlow()})}));
/* dialog clicker */

await p.evaluate(()=>{__S.U.tab='dip';__S.U.view='sehir';render()});await p.waitForTimeout(100);
/* yasa ve koltuk */
await p.click('[data-ka=law][data-k=vergi][data-v="0.15"]');await p.waitForTimeout(100);
const v0=await p.evaluate(()=>myVassals()[0].id);await p.selectOption('[data-kseat=hazinedar]',v0);await p.waitForTimeout(100);
console.log('law',await p.evaluate(()=>law('vergi')),'seat',await p.evaluate(()=>JSON.stringify(__S.G.court.my)),'kg',await p.evaluate(()=>Math.round(kingGold())));
await p.evaluate(()=>{const e=document.getElementById('pane');e.style.maxHeight='none';e.style.overflow='visible'});
const k=await p.locator('.klaws').boundingBox();await p.screenshot({path:SH+'king1.png',clip:{x:k.x-20,y:k.y-140,width:k.width+40,height:1000},fullPage:true});
/* savaş + sancak */
await p.evaluate(()=>{const G=__S.G;const ek=Object.keys(G.kings).find(x=>!KING[x].free);declareWar('oyuncu',ek,'test');render()});await p.waitForTimeout(100);
console.log('levy ready',await p.evaluate(()=>levyReady()));const u0=await p.evaluate(()=>tot(__S.G.army.u));
await p.click('[data-ka=levy]');await p.waitForTimeout(200);console.log('army',u0,'->',await p.evaluate(()=>tot(__S.G.army.u)));
/* 30 tur oyna */
await p.evaluate(()=>{__S.BFAST=true;for(const w of [...__S.G.wars])if(w.A.includes('oyuncu')||w.D.includes('oyuncu'))endWar(w,'test barış');for(const k in __S.G.kings)__S.G.truce[rk('oyuncu',k)]=999});
for(let i=0;i<40;i++){await p.evaluate(()=>__S.endTurn());await p.waitForTimeout(30);if(i%8==7)console.log(await p.evaluate(()=>myVassals().map(l=>l.name+':'+Math.round(l.loy)+'/'+Math.round(vLoyTarget(l))).join(' ')+' wars '+__S.G.wars.filter(w=>w.A.includes('oyuncu')||w.D.includes('oyuncu')).length))}
console.log('dlgs',await p.evaluate(()=>JSON.stringify(window.T)));
console.log(await p.evaluate(()=>JSON.stringify({t:__S.G.turn,vas:myVassals().map(l=>l.name+':'+Math.round(l.loy)),army:tot(__S.G.army.u),lev:(__S.G.levies||[]).length,gold:Math.round(__S.G.pc.gold)})));
console.log(await p.evaluate(()=>__S.G.log.filter(l=>/vasal|Vasal|tımar|Ferman|sırt|vergisini|Kıtlık|kavga|düğün|Hazinedar|sancağa/i.test(l.t||l.txt||l[0]||JSON.stringify(l))).slice(0,14).map(l=>JSON.stringify(l).slice(0,160)).join('\n')));
/* tımar ver */
await p.evaluate(()=>{const c=__S.G.cities.find(c=>c.lord==='p'&&c.id!==0&&!c.siege);console.log(c&&c.name);if(c)grantFief(c.id);__S.U.tab='dip';render()});
console.log('after fief vassals',await p.evaluate(()=>myVassals().length));
await p.evaluate(()=>{const e=document.getElementById('pane');e.style.maxHeight='none';e.style.overflow='visible'});
await p.setViewportSize({width:1300,height:3000});await p.waitForTimeout(200);const k2=await p.locator('.klaws').boundingBox();await p.screenshot({path:SH+'king2.png',clip:{x:k2.x-20,y:k2.y-200,width:k2.width+40,height:1500}});
clearInterval(clicker);console.log('ERRS',errs.join('\n')||'none');await b.close()})();
