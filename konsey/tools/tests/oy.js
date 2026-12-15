// Taç ve Gölge: oy kapısı ve çekimserlik testi (0.9.4).
// 1) Oy vermediğin önerge varken "Geceye geç" geceye geçmez, uyarı penceresi açılır.
// 2) "Oylamaya git" Gündem sekmesine götürür; oy verince gece başlar.
// 3) "Hepsinde çekimser kal" geceye geçirir; ay sonunda bedel (şöhret −1, kralın gözü −3) uygulanır.
// 4) Sakin ayları geç ve akan zaman da oy vermeden geçmez.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(process.env.HTML||path.join(__dirname,'..','..','index.html'));
(async()=>{const b=await chromium.launch();const errs=[];const sonuc=[];const ok=(ad,v)=>{sonuc.push((v?'✔ ':'✘ ')+ad);return v};
 const p=await b.newPage({viewport:{width:1280,height:800}});p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
 await p.goto(URL);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.waitForTimeout(300);
 await p.click('[data-basla]');await p.waitForTimeout(200);await p.click('#dlgIc [data-t]').catch(()=>{});
 const kur=()=>p.evaluate(()=>{G.gundem=G.gundem.filter(m=>!(m.oneren!=='ben'&&m.oyum==null));G.gundem.push(onergeYap('kale','kral'));G.gece=0;U.sekme='eylem';ciz()});
 // 1
 await kur();await p.click('#bitir');await p.waitForTimeout(200);
 ok('oy yokken uyarı açıldı',await p.locator('#dlgIc [data-git]').count()===1);
 ok('gece başlamadı',await p.evaluate(()=>!G.gece));
 // 2
 await p.click('#dlgIc [data-git]');await p.waitForTimeout(200);
 ok('Gündem sekmesine gitti',await p.evaluate(()=>U.sekme==='gundem'));
 ok('çekimser notu görünüyor',await p.locator('.cekimserNot').count()>0);
 await p.evaluate(()=>{const m=G.gundem.find(m=>m.oneren==='kral'&&m.tip==='kale');document.querySelector(`[data-oy="${m.id}|evet"]`).click()});await p.waitForTimeout(100);
 await p.click('#bitir');await p.waitForTimeout(200);
 ok('oy verince gece başladı',await p.evaluate(()=>G.gece===1)&&await p.locator('#dlgIc [data-git]').count()===0);
 // 3
 await p.evaluate(()=>{G.gece=0;G.gundem=[];G.ben.goz=50;G.ben.sohret=40;ciz()});await kur();
 await p.click('#bitir');await p.waitForTimeout(200);await p.click('#dlgIc [data-cek]');await p.waitForTimeout(200);
 ok('çekimser seçince gece başladı',await p.evaluate(()=>G.gece===1&&G.gundem.some(m=>m.cekimser)));
 const once=await p.evaluate(()=>({goz:G.ben.goz,soh:G.ben.sohret}));
 const r=await p.evaluate(()=>{const r=aySonu();return r.filter(s=>/Çekimser kaldın/.test(s))});
 const sonra=await p.evaluate(()=>({goz:G.ben.goz,soh:G.ben.sohret}));
 ok('bedel raporda: '+(r[0]||'yok').slice(0,70),r.length===1);
 ok(`kralın gözü düştü (${once.goz}→${sonra.goz}) ve şöhret düştü (${once.soh}→${sonra.soh})`,sonra.goz<once.goz&&sonra.soh<once.soh);
 // 4
 await p.evaluate(()=>{G.gece=0;ciz()});await kur();const ay0=await p.evaluate(()=>G.ay);
 await p.evaluate(()=>{hizliGec()});await p.waitForTimeout(150);const e=await p.$('#dlgIc [data-e]');if(e)await e.click();await p.waitForTimeout(200);
 ok('sakin ayları geç oy vermeden geçmedi',await p.evaluate(a=>G.ay===a,ay0)&&await p.locator('#dlgIc [data-git]').count()===1);
 await p.click('#dlgIc [data-git]');await p.waitForTimeout(100);
 await p.evaluate(()=>{G.tempo='akan';U.akis={t:23900,hiz:1,dur:false};G.gece=1;ciz()});await kur();await p.evaluate(()=>{G.gece=0;U.akis.t=11900;ustCiz()});await p.waitForTimeout(700);
 ok('akan zaman oy vermeden geceye geçmedi',await p.evaluate(()=>!G.gece)&&await p.locator('#dlgIc [data-git]').count()===1);
 await p.click('#dlgIc [data-git]');await p.waitForTimeout(200);
 ok('akan zaman durdu',await p.evaluate(()=>U.akis.dur===true));
 console.log(sonuc.join('\n'));console.log('ERRS',errs.join('|')||'none');
 console.log(sonuc.every(s=>s.startsWith('✔'))&&!errs.length?'HEPSİ TAMAM':'BAŞARISIZ');await b.close()})();
