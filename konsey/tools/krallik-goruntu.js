// 0.4 Yüce Taç denetim görüntüleri: Krallıklar sekmesi, görüşme penceresi, elçi olayı, harita (hizmet ve isyan durumu), yeni son tabloları.
// Kullanım: SHOTS=dir node tools/krallik-goruntu.js
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const OUT=process.env.SHOTS||path.resolve(__dirname,'..','out');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const errs=[];
for(const mod of ['masa','telefon']){
const p=await b.newPage(mod==='telefon'?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'}:{viewport:{width:1366,height:860},deviceScaleFactor:1,reducedMotion:'reduce'});
p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto('file://'+path.resolve(__dirname,'..','index.html')+'?tohum=7');await p.evaluate(()=>localStorage.clear());await p.reload();
if(mod==='masa')await p.screenshot({path:path.join(OUT,`${mod}-giris.png`)});
await p.click('[data-basla]');await p.click('#dlgIc [data-t]');
// hizmet + istek + bir ayaklanma kur
await p.evaluate(()=>{const G=__K.G;hizmeteGir('varrow','gizli');G.hizmet.istek={tip:'sir',son:G.ay+3};G.komsu.thornwick.ilerleme=99.9;G.komsu.carrow.ilerleme=82;krallikAyi([]);ciz()});
await p.click('[data-s="krallik"]');await p.waitForTimeout(200);await p.screenshot({path:path.join(OUT,`${mod}-krallik.png`),fullPage:mod==='masa'});
await p.click('[data-gorus="saltmere"]');await p.waitForTimeout(250);await p.screenshot({path:path.join(OUT,`${mod}-gorusme.png`)});
await p.click('#dlgIc .vazgec');
await p.click('[data-s="diyar"]');await p.waitForTimeout(200);
const h=await p.$('.harita');await h.screenshot({path:path.join(OUT,`${mod}-harita.png`)});
await p.evaluate(()=>{const G=__K.G;G.hizmet=null;G.bayrak.o_elciKrallik=-99;const o=OLAY.find(x=>x.id==='elciKrallik');sor({...o.run(),id:o.id})});await p.waitForTimeout(250);await p.screenshot({path:path.join(OUT,`${mod}-elci.png`)});
if(mod==='masa')for(const t of ['birlik','efendi','ayrilik','parcalanma']){await p.evaluate(t=>{kapat();const G=__K.G;if(t==='ayrilik')G.komsu.thornwick.bagli=0;G.son={tur:t,baslik:t,m:'Deneme metni.'};sonaBak()},t);await p.waitForTimeout(300);const d=await p.$('#dlgIc');await d.screenshot({path:path.join(OUT,`son-${t}.png`)})}
await p.close()}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
