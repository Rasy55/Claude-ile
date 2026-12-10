// Bütün olay ve son sahnelerini tek sayfada çizer (görsel denetim). Kullanım: SHOTS=dir node tools/sahne-galeri.js
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const OUT=process.env.SHOTS||path.resolve(__dirname,'..','out');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1240,height:900},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto('file://'+path.resolve(__dirname,'..','index.html')+'?tohum=7');await p.evaluate(()=>localStorage.clear());await p.reload();
await p.click('[data-basla]');await p.click('#dlgIc [data-t]');
const r=await p.evaluate(()=>{const t0=performance.now();const ol=Object.keys(OLAY_SAHNE).map(k=>[k,olaySahne(k)]);
  const sn=['tac','naip','yapici','hizmet','idam','surgun','dusus','yenilgi'].map(k=>[k,sonSahne(k)]);const ms=performance.now()-t0;
  const kart=([k,h])=>`<figure style="margin:0;width:400px;color:#ddd;font:12px sans-serif">${h}<figcaption>${k} · ${h.length} bayt</figcaption></figure>`;
  const defs=document.getElementById('pDefs').outerHTML;
  return{ms,ol:ol.map(kart).join(''),sn:sn.map(kart).join(''),defs,bos:[...ol,...sn].filter(x=>!x[1]).map(x=>x[0])}});
for(const [n,h] of [['sahne-olay',r.ol],['sahne-son',r.sn]]){await p.evaluate(([h,d])=>{document.body.innerHTML=`<style>.sahne{width:100%;display:block}</style><div style="display:flex;flex-wrap:wrap;gap:10px;padding:10px;background:#11141d">${h}</div>`+d},[h,r.defs]);await p.waitForTimeout(100);
  await p.screenshot({path:path.join(OUT,n+'.png'),fullPage:true})}
console.log('ms',r.ms.toFixed(1),'boş',r.bos.join(',')||'yok','ERRS',errs.join('|')||'none');await b.close()})();
