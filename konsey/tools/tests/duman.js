// Taç ve Gölge duman testi: giriş, eylem, oy, 8 ay boyunca ayı bitir, kayıt/devam. Görüntüler SHOTS klasörüne.
// Kullanım: node tools/tests/duman.js [telefon|masa]
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const MOD=process.argv[2]||'telefon';const OUT=process.env.SHOTS||path.resolve(__dirname,'..','..','out');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();
const p=await b.newPage(MOD==='telefon'?{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}:{viewport:{width:1366,height:860}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|Failed to load resource/.test(m.text()))errs.push(m.text())});
await p.route(/fonts\./,r=>r.abort());await p.emulateMedia({reducedMotion:'reduce'});
await p.goto('file://'+path.resolve(__dirname,'..','..','index.html')+'?tohum=7');await p.evaluate(()=>localStorage.clear());await p.reload();
const shot=async n=>p.screenshot({path:path.join(OUT,`${MOD}-${n}.png`)});
await shot('1-giris');
await p.click('[data-kur]');await p.fill('#gAd','Rowan');await shot('1b-hane');
for(const a of [1,2,3,5]){await p.click(`[data-adim="${a}"]`);await shot(`1c-adim${a}`)}
await p.click('[data-adim="1"]');await p.click('[data-figur="owl"]');await p.click('[data-bolme="3"]');
await p.click('[data-adim="4"]');await p.click('[data-koltuk="gozcu"]');await p.click('[data-basla]');await p.waitForTimeout(150);
await shot('2-ilk');await p.click('#dlgIc [data-t]');
await shot('3-gundem');
// oy ver ve lobi
const oy=await p.$('[data-oy$="|evet"]');if(oy){await oy.click();const ik=await p.$('[data-ikna]:not([disabled])');if(ik)await ik.click()}
// eylemler
await p.click('[data-s="eylem"]');await shot('4-eylem');
const hk=await p.$('[data-kart]:not([disabled])[data-id="sirAra"],[data-kart]:not([disabled])[data-id="gorus"],[data-kart]:not([disabled])[data-id="hediye"]');
if(hk)await hk.click();else{await p.click('[data-kart]:not([disabled])');await p.waitForTimeout(80);await p.click('[data-kart]:not([disabled])[data-id="sirAra"],[data-kart]:not([disabled])[data-id="gorus"],[data-kart]:not([disabled])[data-id="hediye"]').catch(()=>{})}await p.waitForTimeout(100);await shot('5-hedef');
{const sc=await p.$('#dlgIc .secenek:not([disabled])');if(sc)await sc.click()}
await p.click('[data-s="diyar"]');await shot('6-diyar');
await p.click('#masa .koltuk[data-kisi="kral"]');await p.waitForTimeout(80);await p.click('#dlgIc [data-t]');
let olay=0;
for(let ay=0;ay<8;ay++){await p.click('#bitir');await p.waitForTimeout(80);
  for(let k=0;k<12;k++){const ac=await p.evaluate(()=>document.getElementById('dlgOv').classList.contains('on'));if(!ac)break;
    const sec=await p.$('#dlgIc .secenek:not([disabled])');if(sec){olay++;if(olay===1)await shot('7-olay');await sec.click()}else{if(ay===0&&k===0)await shot('8-rapor');const t=await p.$('#dlgIc [data-t], #dlgIc [data-cek]');if(!t)break;await t.click()}await p.waitForTimeout(60)}}
await p.click('[data-s="gundem"]');await shot('9-sonra');
const g=await p.evaluate(()=>({ay:__K.G.ay,log:__K.G.log.length,son:__K.G.son}));
// kayıt ve devam
await p.reload();const dv=await p.$('[data-devam]');const devam=!!dv;if(dv)await dv.click();
const g2=await p.evaluate(()=>__K.G&&__K.G.ay);
console.log(JSON.stringify({mod:MOD,ay:g.ay,olay,log:g.log,son:g.son&&g.son.tur,devam,devamAy:g2}));
console.log('ERRS',errs.join(' | ')||'none');await b.close();process.exit(errs.length||!devam||g2!==g.ay?1:0)})();
