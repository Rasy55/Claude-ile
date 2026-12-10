// 0.3 görsel cilanın denetim görüntüleri: kişi penceresi, son tablosu, oylama sayımı (canlandırma bitince), telefon harita.
// Kullanım: SHOTS=dir node tools/cila-goruntu.js
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const OUT=process.env.SHOTS||path.resolve(__dirname,'..','out');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const errs=[];
for(const mod of ['masa','telefon']){
const p=await b.newPage(mod==='telefon'?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}:{viewport:{width:1366,height:860},deviceScaleFactor:1});
p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
await p.goto('file://'+path.resolve(__dirname,'..','index.html')+'?tohum=7');await p.evaluate(()=>localStorage.clear());await p.reload();
await p.click('[data-basla]');await p.click('#dlgIc [data-t]');
await p.click('#masa .koltuk[data-kisi="kadi"], #masa .koltuk:nth-of-type(3)').catch(()=>{});
await p.evaluate(()=>{const id=__K.G.koltuk.kadi;kisiGoster(id)});await p.waitForTimeout(400);await p.screenshot({path:path.join(OUT,`${mod}-kisi.png`)});await p.click('#dlgIc [data-t]');
await p.click('[data-oy$="|evet"]');await p.click('#bitir');await p.waitForTimeout(2200);await p.screenshot({path:path.join(OUT,`${mod}-sayim.png`)});
for(let k=0;k<8;k++){const t=await p.$('#dlgIc [data-t], #dlgIc .secenek:not([disabled])');if(!t)break;await t.click();await p.waitForTimeout(80)}
await p.click('[data-s="diyar"]');await p.waitForTimeout(200);await p.screenshot({path:path.join(OUT,`${mod}-diyar.png`)});
await p.evaluate(()=>{__K.G.son={tur:'tac',baslik:'Taç',m:'Varissiz kalan Valdren\'de konsey ve haneler seni seçti.'};sonaBak()});await p.waitForTimeout(500);await p.screenshot({path:path.join(OUT,`${mod}-son.png`)});
await p.close()}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
