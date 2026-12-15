// 0.6 tempo denetimi: giriş tempo seçimi, gece, sakin ayları geç, akan zaman, mevsim. İşleyişi doğrular ve görüntü alır.
// Kullanım: SHOTS=dir node tools/tempo-goruntu.js
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const OUT=process.env.SHOTS||path.resolve(__dirname,'..','out');fs.mkdirSync(OUT,{recursive:true});
const sonuc={};const bekle=(c,m)=>{if(!c)throw new Error('BAŞARISIZ: '+m);sonuc[m]='tamam'};
(async()=>{const b=await chromium.launch();const errs=[];
for(const mod of ['masa','telefon']){
const p=await b.newPage(mod==='telefon'?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce'}:{viewport:{width:1366,height:860},deviceScaleFactor:1,reducedMotion:'reduce'});
p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
const kapatHepsi=async()=>{for(let i=0;i<12&&await p.$('#dlgOv.on');i++){const x=await p.$('#dlgIc [data-t]')||await p.$('#dlgIc button');await x.click();await p.waitForTimeout(150)}};
const ac=async t=>{await p.goto('file://'+path.resolve(__dirname,'..','index.html')+'?tohum=7');await p.evaluate(()=>localStorage.clear());await p.reload();
  await p.click('[data-kur]');await p.click('[data-adim="5"]');await p.click(`[data-tempo="${t}"]`);if(t==='ay'&&mod==='masa')await p.screenshot({path:path.join(OUT,'masa-giris-tempo.png'),fullPage:true});
  await p.click('[data-basla]');await p.click('#dlgIc [data-t]');await p.waitForTimeout(150)};
const g=f=>p.evaluate(f);
const oyla=()=>p.evaluate(()=>{if(typeof oyBekleyen==='function')for(const m of oyBekleyen())m.oyum='evet'});
// --- aylık: gündüz → gece → ay
await ac('ay');
const ay0=await g(()=>__K.G.ay),ep0=await g(()=>__K.G.ben.ep);
await oyla();await p.click('#bitir');await p.waitForTimeout(200);
bekle(await g(()=>__K.G.gece===1)&&await g(()=>__K.G.ben.ep)===ep0+1,`${mod}: gece +1 hamle`);
bekle(await p.$$eval('#pano [data-oy]',L=>L.length>0&&L.every(x=>x.disabled)),`${mod}: gece oylar kilitli`);
await p.screenshot({path:path.join(OUT,`${mod}-gece-gundem.png`)});
await p.click('[data-s="eylem"]');await p.waitForTimeout(150);
bekle(await p.$$eval('#pano [data-kart]',L=>L.every(x=>x.dataset.golge==='1'||x.disabled)&&L.some(x=>x.dataset.golge==='1'&&!x.disabled)),`${mod}: gece yalnız gölge kartları`);
await p.screenshot({path:path.join(OUT,`${mod}-gece-eylem.png`)});
await oyla();await p.click('#bitir');await p.waitForTimeout(300);
bekle(await g(()=>__K.G.ay)===ay0+1&&await g(()=>!__K.G.gece),`${mod}: ay bitti, sabah oldu`);
await p.screenshot({path:path.join(OUT,`${mod}-ay-rapor.png`)});
await kapatHepsi();
// --- sakin ayları geç
const ay1=await g(()=>__K.G.ay);
await oyla();await p.click('[data-hizli]');await p.waitForTimeout(150);
await p.click('#dlgIc [data-e]');
await p.waitForTimeout(400);const ay2=await g(()=>__K.G.ay);
bekle(ay2>ay1&&ay2<=ay1+6,`${mod}: sakin aylar geçti (${ay2-ay1} ay)`);
if(mod==='masa')await p.screenshot({path:path.join(OUT,'masa-hizli-rapor.png')});
await kapatHepsi();
// --- akan zaman: ▶, yarıda gece, sonunda ay
await p.click('[data-akit]');await p.waitForTimeout(150);await p.click('#dlgIc [data-e]');await p.waitForTimeout(100);
await oyla();await g(()=>{U.akis.t=11900});await p.waitForTimeout(400);
bekle(await g(()=>__K.G.gece===1),`${mod}: akan zamanda yarıda gece`);
await p.screenshot({path:path.join(OUT,`${mod}-akan.png`)});
const ay3=await g(()=>__K.G.ay);await oyla();await g(()=>{U.akis.t=23900});await p.waitForTimeout(600);
await kapatHepsi();
bekle(await g(()=>__K.G.ay)===ay3+1,`${mod}: akan zamanda ay kendiliğinden bitti`);
await p.waitForTimeout(200);if(await p.$('#akisHaber.on'))await p.screenshot({path:path.join(OUT,`${mod}-akan-haber.png`)});
// pencere açıkken durur
await g(()=>{U.akis.t=1000;bilgi('Deneme','<p>durak</p>')});await p.waitForTimeout(800);
bekle(await g(()=>U.akis.t)===1000,`${mod}: pencere açıkken zaman durur`);await p.click('#dlgIc [data-t]');
await g(()=>{U.akis.dur=true});
// --- mevsim
await ac('mevsim');
const m0=await g(()=>__K.G.ay);bekle(await g(()=>__K.G.ben.ep)===8,`${mod}: mevsimde 8 hamle`);
await oyla();await p.click('#bitir');await p.waitForTimeout(150);await oyla();await p.click('#bitir');await p.waitForTimeout(400);
bekle(await g(()=>__K.G.ay)===m0+3,`${mod}: mevsim 3 ay`);
await p.screenshot({path:path.join(OUT,`${mod}-mevsim-rapor.png`)});
await kapatHepsi();
bekle(await g(()=>__K.G.ben.ep)===8||await g(()=>!!__K.G.son),`${mod}: yeni mevsimde yine 8 hamle`);
await p.close()}
console.log(JSON.stringify(sonuc,null,1));console.log('ERRS',errs.join('|')||'none');await b.close()})().catch(e=>{console.log(e.message);process.exit(1)});
