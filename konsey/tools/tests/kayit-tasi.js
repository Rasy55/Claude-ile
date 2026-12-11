// Kaydı indir / yükle: indir, başka tarayıcıda dosyadan ve metinden yükle, bozuk dosya, eski sürüm kaydı.
// Kullanım: node tools/tests/kayit-tasi.js
const {chromium,devices}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const S={};const errs=[];const url='file://'+path.resolve(__dirname,'..','..','index.html');const SP=path.join(__dirname,'..','..','out','kayit-tasi')+'/';fs.mkdirSync(SP,{recursive:true});
// 1) eski tarayıcı: oyna, kaydet, indir
let c1=await b.newContext({acceptDownloads:true,viewport:{width:1280,height:800}});let p=await c1.newPage();p.on('pageerror',e=>errs.push('1:'+e.message));
await p.goto(url);await p.evaluate(()=>{localStorage.clear();yeniOyun({ad:'Ada',hane:'Merrow',koltuk:'kadi',tohum:9});for(let i=0;i<5;i++)aySonu();kaydet()});
const ay0=await p.evaluate(()=>G.ay);await p.reload();await p.waitForTimeout(400);
S.baslikDugmesi=!!await p.$('#gIc [data-kayit]');await p.click('#gIc [data-kayit]');await p.waitForTimeout(200);
await p.screenshot({path:SP+'kayit_masa.png'});
const [dl]=await Promise.all([p.waitForEvent('download'),p.click('[data-kindir]')]);const yol=SP+'indirilen.json';await dl.saveAs(yol);S.dosyaAdi=dl.suggestedFilename();
const metin=await p.$eval('[data-kmetin]',t=>t.value);S.metinUzunluk=metin.length;await c1.close();
// 2) yeni tarayıcı (telefon): dosyadan yükle
let c2=await b.newContext({...devices['iPhone 13']});p=await c2.newPage();p.on('pageerror',e=>errs.push('2:'+e.message));
await p.goto(url);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(400);
S.yeniDevamYok=!await p.$('#gIc [data-devam]');await p.click('#gIc [data-kayit]');await p.waitForTimeout(200);
S.indirYok=!await p.$('[data-kindir]');await p.screenshot({path:SP+'kayit_tel.png'});
await p.setInputFiles('[data-kdosya]',yol);await p.waitForTimeout(400);
S.dosyadanYuklendi=await p.evaluate(a=>G&&G.ben&&G.ben.ad==='Ada'&&G.ay===a&&!$('giris').classList.contains('on'),ay0);
S.yenidenAcilinca=await p.evaluate(()=>{const y=yukle();return!!y&&y.ben.ad==='Ada'});
// 3) oyun ortasında metinden yükle (önce uyarı, sonra yükle) + bozuk metin
await p.evaluate(()=>{yeniOyun({ad:'Bora',hane:'Vane',koltuk:'serdar',tohum:3});document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));U.sekme='gunluk';ciz()});
S.gunlukDugmesi=!!await p.$('#pano [data-kayit]');await p.click('#pano [data-kayit]');await p.waitForTimeout(150);
await p.click('.kayitMetin summary');await p.fill('[data-kyapistir]','{bozuk');await p.click('[data-kmetinyukle]');S.bozuk=await p.$eval('.kayitDurum',e=>e.textContent);
await p.fill('[data-kyapistir]',metin);await p.click('[data-kmetinyukle]');await p.waitForTimeout(100);S.uyari=await p.$eval('.kayitDurum',e=>e.textContent.slice(0,40));S.halaBora=await p.evaluate(()=>G.ben.ad);
await p.click('[data-kevet]');await p.waitForTimeout(300);S.metindenYuklendi=await p.evaluate(()=>G.ben.ad);
// 4) eski sürüm kaydı (0.6.1) çıplak G olarak
const eski=fs.readFileSync(path.join(__dirname,'..','kayitlar','k061.json'),'utf8');const ej=JSON.parse(eski);const ham=JSON.stringify(ej.G||ej.kayit||ej);
const r4=await p.evaluate(s=>{const r=kayitCoz(s);return r.hata||('tamam '+r.g.ben.ad+' deste:'+!!r.g.deste)},ham);S.eskiSurum=r4;
await c2.close();await b.close();console.log(JSON.stringify(S,null,1));
const ok=S.baslikDugmesi&&/^tac-ve-golge_.*\.json$/.test(S.dosyaAdi)&&S.metinUzunluk>1000&&S.yeniDevamYok&&S.indirYok&&S.dosyadanYuklendi&&S.yenidenAcilinca&&S.gunlukDugmesi&&/okunamadı/.test(S.bozuk)&&/Ada/.test(S.uyari)&&S.halaBora==='Bora'&&S.metindenYuklendi==='Ada'&&/^tamam/.test(S.eskiSurum);
console.log(ok?'HEPSİ TAMAM':'HATA');console.log('ERRS',errs.length?errs:'none');process.exit(ok&&!errs.length?0:1)})();
