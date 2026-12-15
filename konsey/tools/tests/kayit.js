// Eski sürümlerin kayıtları (tools/kayitlar/*.json) yeni derlemede açılıp oynanabiliyor mu?
// node tools/tests/kayit.js [index.html]
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs'),path=require('path');
(async()=>{const html=path.resolve(process.argv[2]||'index.html');const dir=path.join(__dirname,'..','kayitlar');
const b=await chromium.launch();let kotu=0;const errsAll=[];
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.json')).sort()){
  const errs=[];const p=await b.newPage({viewport:{width:1280,height:800}});p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
  await p.goto('file://'+html);await p.evaluate(s=>{localStorage.clear();localStorage.setItem('tacgolge1',s)},fs.readFileSync(path.join(dir,f),'utf8'));await p.reload();await p.waitForTimeout(250);
  const btn=await p.$('[data-devam]');if(btn)await btn.click();await p.waitForTimeout(200);
  for(const s of ['eylem','gundem','krallik','diyar','kisiler'])if(await p.$(`[data-s="${s}"]`)){await p.click(`[data-s="${s}"]`);await p.waitForTimeout(80)}
  const ay0=await p.evaluate(()=>G.ay);const kart=await p.evaluate(()=>!!(G.deste&&G.deste.el.length));
  for(let tur=0;tur<3;tur++){await p.click('#bitir');await p.waitForTimeout(250);for(let k=0;k<10;k++){const t=await p.$('#dlgIc [data-t], #dlgIc [data-cek], #dlgIc .secenek:not([disabled])');if(!t)break;await t.click();await p.waitForTimeout(80)}
    if(await p.evaluate(()=>!!G.son))break}
  const ay1=await p.evaluate(()=>G.ay);const ok=!!btn&&kart&&ay1>ay0&&!errs.length;if(!ok)kotu++;errsAll.push(...errs.map(e=>f+': '+e));
  console.log(f.padEnd(12),ok?'tamam':'HATA','devam',!!btn,'deste',kart,'ay',ay0,'→',ay1);await p.close()}
console.log(kotu?`HATA ${kotu}`:'HEPSİ TAMAM');console.log('ERRS',errsAll.join(' | ')||'none');await b.close()})();
