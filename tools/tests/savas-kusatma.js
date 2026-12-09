const {chromium}=require('playwright');const SH=require('../lib').SHOTS;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join(' ')));await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.click('#startBtn');await p.waitForTimeout(200);
/* meydan savaşı */
await p.evaluate(()=>{G.turn=2;G.P.kids[0].age=17;G.army.gen='Edric';const bt=newBattle(side('me',G.army.u),side('demirkaya',{H:30,M:30,O:25,A:15}),'tepe',{place:'Test',wx:'yagmur'});bt.me='A';window.BTP=UI.runBattle(bt,false)});
await p.waitForTimeout(400);await p.screenshot({path:SH+'b_form.png'});
await p.click('.card[data-f="okon"]');await p.click('#bgoBtn');await p.waitForTimeout(300);await p.screenshot({path:SH+'b_pick.png'});
console.log('hand',await p.evaluate(()=>JSON.stringify({h:BT.hand,oh:BT.ohand,sc:BT.scout,conf:BT.sconf,form:[BT.A.form,BT.D.form],fav:BT.A.fav,gen:BT.A.name})));
await p.evaluate(()=>{BFAST=true});
for(let i=0;i<6;i++){const done=await p.evaluate(()=>!!BT.result);if(done)break;await p.evaluate(()=>bPlay(BT.hand.find(k=>k!=='komutan')||BT.hand[0]))}
await p.evaluate(()=>{BFAST=false;renderBattle()});await p.screenshot({path:SH+'b_res.png'});
console.log('res',await p.evaluate(()=>BT.result+' | '+BT.resTxt));await p.click('#bgoBtn');
/* kuşatma */
await p.evaluate(()=>{const c=G.cities.find(x=>x.name==='Wolfrock');c.k='demirkaya';declareWar('oyuncu'===myK()?'oyuncu':G.liege,'demirkaya','test');G.army.loc=c.id;G.army.path=[];G.army.siege={city:c.id,prog:0};c.siege='me';G.pc.gold=2000;G.pc.stock.odun=300;U.view='sehir';U.tab='ordu';render()});
await p.waitForTimeout(200);
await p.evaluate(()=>{const e=document.getElementById('pane');e.style.maxHeight='none'});
const pn=p.locator('#pane');await p.screenshot({path:SH+'siege0.png',fullPage:true});
await p.click('[data-sg="eng"]');await p.click('[data-sg="eng"]');
await p.evaluate(()=>{window._i=setInterval(()=>{const d=document.getElementById('dlg');if(d.classList.contains('show')){const b=d.querySelector('#dlgA button:not(:disabled)');b&&b.click()}},60)});
for(let i=0;i<3;i++)await p.evaluate(()=>__S.endTurn());
console.log('siege',await p.evaluate(()=>JSON.stringify(G.army.siege)),'army',await p.evaluate(()=>tot(G.army.u)),'gold',await p.evaluate(()=>Math.round(G.pc.gold)));
await p.evaluate(()=>{U.tab='ordu';render()});await p.screenshot({path:SH+'siege3.png',fullPage:true});
await p.evaluate(()=>clearInterval(window._i));
if(await p.evaluate(()=>!!G.army.siege)){await p.evaluate(()=>{window.AS=assault()});await p.waitForTimeout(300);await p.screenshot({path:SH+'as_confirm.png'});await p.click('#dlgA button >> nth=0');await p.setViewportSize({width:1280,height:860});await p.waitForTimeout(500);await p.screenshot({path:SH+'b_siege.png'});
 console.log('siegehand',await p.evaluate(()=>JSON.stringify({h:BT.hand,oh:BT.ohand,br:BT.siege})));
 await p.click('#bquickBtn');await p.waitForTimeout(500);console.log('assault',await p.evaluate(()=>BT&&BT.result+' | '+BT.resTxt));await p.click('#bgoBtn')}
console.log('ERRS',errs.join('\n')||'none');await b.close()})();
