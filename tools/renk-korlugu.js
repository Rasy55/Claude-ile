// Ana ekranların renk körlüğü öykünmeli ekran görüntülerini alır (Chromium, başsız).
// Kullanım: node tools/renk-korlugu.js   → tools/out/shots/renk_<görünüm>_<tür>.png
const {chromium}=require('playwright');const L=require('./lib');
const TURLER=['protanopia','deuteranopia','tritanopia','achromatopsia'];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});await p.route(/fonts\./,r=>r.abort());
await p.goto(L.GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.click('#startBtn');await p.waitForTimeout(200);
const cdp=await p.context().newCDPSession(p);
for(const v of ['sehir','diyar']){await p.evaluate(v=>{__S.U.view=v;render()},v);await p.waitForTimeout(300);
  for(const t of TURLER){await cdp.send('Emulation.setEmulatedVisionDeficiency',{type:t});await p.screenshot({path:`${L.SHOTS}renk_${v}_${t}.png`})}
  await cdp.send('Emulation.setEmulatedVisionDeficiency',{type:'none'});await p.screenshot({path:`${L.SHOTS}renk_${v}_normal.png`})}
console.log('Görüntüler:',L.SHOTS+'renk_*.png');await b.close()})();
