/* Bütün panellerin ve diyardaki 13 şehrin görüntüsü (8 tur oynanmış oyunda): node tools/ekran-turu.js [çıktı klasörü]. Görselsiz kalan yerleri bulmak için. */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const O=(process.argv[2]||'tools/out/tur')+'/';fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'..','index.html'));await p.evaluate(()=>localStorage.clear());await p.reload();
await p.screenshot({path:O+'0-baslangic.png'});
await p.click('#startBtn');await p.waitForTimeout(200);
await p.evaluate(()=>{const $=id=>document.getElementById(id);window.__t=setInterval(()=>{if($('dlg').classList.contains('show')){const bs=[...$('dlgA').querySelectorAll('button:not(:disabled)')];(bs.find(x=>x.classList.contains('pri'))||bs[0])?.click()}if($('battle').classList.contains('show')){const g=$('bgoBtn');if(/Haritaya/.test(g.textContent))g.click();else if(!$('bquickBtn').disabled)$('bquickBtn').click()}},40)});
await p.evaluate(async()=>{__S.G.pc.gold=2000;for(let i=0;i<8;i++)await __S.endTurn()});await p.evaluate(()=>clearInterval(window.__t));await p.waitForTimeout(300);
for(const v of ['sehir','diyar']){await p.evaluate(v=>{document.querySelector(`.views [data-v="${v}"]`).click()},v);await p.waitForTimeout(150);
 for(const t of ['sec','yapi','halk','pazar','ordu','dip','hane','gun']){await p.evaluate(t=>{const b=document.querySelector(`#tabs [data-tab="${t}"]`);b&&b.click()},t);await p.waitForTimeout(120);
  const el=await p.$('#pane');await (el||p).screenshot({path:O+v+'-'+t+'.png'})}}
for(const id of [0,1,2,3,4,5,6,7,8,9,10,11,12]){const ok=await p.evaluate(id=>{const c=__S.G.cities[id];if(!c)return 0;__S.U.view='diyar';__S.U.tab='sec';__S.U.city=c.id;__S.render();return c.name+' '+c.terr+' sur'+c.walls+' '+c.pop},id);if(!ok)break;console.log(id,ok);
 const el=await p.$('#pane');await el.screenshot({path:O+'sehir-'+id+'.png'})}
await p.screenshot({path:O+'tam.png'});console.log('hatalar',er);await b.close()})();
