// Bütün portreleri büyük boyda tek sayfada çizer (görsel denetim). Kullanım: SHOTS=dir node tools/portre-galeri.js
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const OUT=process.env.SHOTS||path.resolve(__dirname,'..','out');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:760},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto('file://'+path.resolve(__dirname,'..','index.html')+'?tohum=7');await p.evaluate(()=>localStorage.clear());await p.reload();
await p.click('[data-basla]');await p.click('#dlgIc [data-t]');
const ms=await p.evaluate(()=>{const G=__K.G;const L=[];const t0=performance.now();
  const kart=(k,ad)=>L.push(`<figure style="margin:0;text-align:center;color:#ddd;font:12px sans-serif">${portreKucuk(k,58)}<figcaption>${ad}</figcaption></figure>`);
  kart('kral','Kral');kart('ben','Oyuncu');for(const v of G.varisler)kart(v,v.ad);
  for(const p of Object.values(G.kisi)){kart(p,p.ad+' '+p.yas);}
  const p0=Object.values(G.kisi)[0];const il=p0.iliski;p0.iliski=60;kart(p0,'dost');p0.iliski=-60;kart(p0,'düşman');p0.iliski=il;
  G.ben.kadin=true;G.ben.sac=3;kart('ben','Oyuncu kadın');G.ben.kadin=false;
  document.body.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:14px;padding:16px;background:#11141d">${L.join('')}</div>`+document.getElementById('pDefs').outerHTML;
  return performance.now()-t0});
await p.screenshot({path:path.join(OUT,'portre-galeri.png')});console.log('ms',ms.toFixed(1),'ERRS',errs.join('|')||'none');await b.close()})();
