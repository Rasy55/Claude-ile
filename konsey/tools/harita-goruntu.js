// Diyar haritasını barışta ve savaşta (cephe, akın, ambargo, isyan) çeker. Kullanım: SHOTS=dir node tools/harita-goruntu.js
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const OUT=process.env.SHOTS||path.resolve(__dirname,'..','out');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto('file://'+path.resolve(__dirname,'..','index.html')+'?tohum=7');await p.evaluate(()=>localStorage.clear());await p.reload();
await p.click('[data-basla]');await p.click('#dlgIc [data-t]');await p.click('[data-s="diyar"]');
await p.locator('.haritaKart').screenshot({path:path.join(OUT,'harita-baris.png')});
const ms=await p.evaluate(()=>{const G=__K.G;savasBaslat('carrow','onlar');G.savaslar[0].cephe=-45;savasBaslat('thornwick','biz');G.savaslar[1].cephe=60;
  G.bayrak.akinAy=G.ay;G.bayrak.ambargo=G.ay+3;G.haneler.varrow.sadakat=12;G.komsu.carrow.iliski=-80;const t=performance.now();__K.ciz();return performance.now()-t});
await p.locator('.haritaKart').screenshot({path:path.join(OUT,'harita-savas.png')});
console.log('ciz ms',ms.toFixed(1),'ERRS',errs.join('|')||'none');await b.close()})();
