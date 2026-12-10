// 0.5 denetim görüntüleri: ipucu kartı, iç savaş (Krallıklar sekmesi ve harita), yeni olaylar, kışkırtma listesi, "Hikâyen" son ekranı.
// Kullanım: SHOTS=dir node tools/hikaye-goruntu.js
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const OUT=process.env.SHOTS||path.resolve(__dirname,'..','out');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const errs=[];
for(const mod of ['masa','telefon']){
const p=await b.newPage(mod==='telefon'?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'}:{viewport:{width:1366,height:860},deviceScaleFactor:1,reducedMotion:'reduce'});
p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto('file://'+path.resolve(__dirname,'..','index.html')+'?tohum=7');await p.evaluate(()=>localStorage.clear());await p.reload();
await p.click('[data-basla]');await p.click('#dlgIc [data-t]');await p.waitForTimeout(200);
await p.screenshot({path:path.join(OUT,`${mod}-ipucu.png`)});
await p.evaluate(()=>{const G=__K.G;G.bayrak.vYemin=['carrow'];icSavasBaslat('thornwick','dunmere',[],'sınır');G.komsu.saltmere.casus=G.ay+12;ciz()});
await p.click('[data-s="krallik"]');await p.waitForTimeout(200);await p.screenshot({path:path.join(OUT,`${mod}-icsavas.png`),fullPage:mod==='masa'});
await p.click('[data-s="diyar"]');await p.waitForTimeout(200);const h=await p.$('.harita');if(h)await h.screenshot({path:path.join(OUT,`${mod}-harita-icsavas.png`)});
for(const id of ['kuzgunYemin','borcKrizi','cenaze']){await p.evaluate(id=>{kapat();const G=__K.G;G.diyar.borc=1200;G.bayrak.cenaze={k:'ashcombe',ay:G.ay,eski:'Kral Aldous'};const o=OLAY.find(x=>x.id===id);sor({...o.run(),id:o.id})},id);await p.waitForTimeout(250);await p.screenshot({path:path.join(OUT,`${mod}-olay-${id}.png`)})}
await p.evaluate(()=>{kapat();__K.G.ben.ep=3;__K.G.ben.nufuz=10;__K.G.ben.altin=500;eylemBaslat('kiskirt')});await p.waitForTimeout(250);await p.screenshot({path:path.join(OUT,`${mod}-kiskirt.png`)});
await p.evaluate(()=>{kapat();const G=__K.G;G.son={tur:'birlik',baslik:'Birlik',m:'Deneme metni.'};sonaBak()});await p.waitForTimeout(300);await p.screenshot({path:path.join(OUT,`${mod}-son-hikaye.png`)});
await p.close()}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
