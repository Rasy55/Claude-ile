// Taç ve Gölge: bulut kaydı testi. claude.ai'ın db/user yeteneklerini taklit eden sahte bir `claude` nesnesiyle:
// 1) tarayıcı deposu hiç çalışmazken oyna, ay bitir → kayıt buluta yazılmalı;
// 2) sayfayı yeniden aç (yine depo yok) → başlıkta "Devam et" çıkmalı ve aynı aydan sürmeli;
// 3) başka bir cihaz (temiz depo, depo çalışıyor) → aynı kayıt gelmeli;
// 4) oyun bitince bulut kaydı silinmeli; 5) claude yokken oyun eskisi gibi açılmalı.
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(process.env.HTML||path.join(__dirname,'..','..','index.html'));
(async()=>{const b=await chromium.launch();const errs=[];const store=new Map();let yazim=0;const sonuc=[];const ok=(ad,v)=>{sonuc.push((v?'✔ ':'✘ ')+ad);return v};
 async function sayfa(depoYok){const ctx=await b.newContext();const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());
  await p.exposeFunction('__dbGet',k=>store.has(k)?store.get(k):null);await p.exposeFunction('__dbSet',(k,v)=>{yazim++;if(v==null)store.delete(k);else store.set(k,v)});
  await p.addInitScript(({depoYok})=>{if(depoYok)Object.defineProperty(window,'localStorage',{get(){throw new Error('SecurityError')}});
    const ref=k=>({get:async()=>{const v=await __dbGet(k);return{exists:v!=null,data:()=>v?JSON.parse(v):undefined}},set:async d=>__dbSet(k,JSON.stringify(d)),delete:async()=>__dbSet(k,null)});
    window.claude={use:async n=>n==='db'?{doc:ref}:n==='user'?{id:async()=>'u1'}:null}},{depoYok});
  await p.goto(URL);await p.waitForTimeout(600);return {p,ctx}}
 // 1
 let {p,ctx}=await sayfa(true);
 ok('depo yokken başlık açıldı',await p.locator('[data-basla]').count()>0);
 await p.click('[data-basla]');await p.waitForTimeout(300);await p.click('#dlgIc [data-t]').catch(()=>{});
 await p.evaluate(async()=>{for(let i=0;i<3;i++){aySonu();kaydet()}});await p.waitForTimeout(500);
 const ay1=await p.evaluate(()=>G.ay);const k=store.get('data/users/u1/tacgolge');
 ok('kayıt buluta yazıldı',!!k&&JSON.parse(k).ay===ay1);
 ok('günlükte durum satırı',await p.evaluate(()=>{U.sekme='gunluk';ciz();return/Hesabına kaydedildi/.test(document.querySelector('.bulutDurum')?.textContent||'')}));
 await ctx.close();
 // 2
 ({p,ctx}=await sayfa(true));
 const dv=await p.locator('[data-devam]').textContent().catch(()=>'');ok('yeniden açınca Devam et: '+dv.trim().slice(0,60),/Devam et/.test(dv));
 await p.click('[data-devam]').catch(()=>{});await p.waitForTimeout(300);ok('aynı aydan sürdü',await p.evaluate(a=>G&&G.ay===a,ay1));await ctx.close();
 // 3
 ({p,ctx}=await sayfa(false));await p.waitForTimeout(800);if(!ok('başka cihazda Devam et',await p.locator('[data-devam]').count()>0)){console.log(sonuc.join('\n'),await p.evaluate(()=>JSON.stringify({d:BULUT.durum,h:BULUT.hata,b:!!KAYIT_BELLEK,l:!!localStorage.getItem(KAYIT)})),[...store.keys()]);process.exit(1)}
 // 4
 await p.click('[data-devam]');await p.waitForTimeout(300);await p.evaluate(()=>{G.son={tur:'surgun',baslik:'x',m:'x'};sonaBak()});await p.waitForTimeout(400);
 {const d=store.get('data/users/u1/tacgolge');const o=d&&(typeof d==='string'?JSON.parse(d):d);ok('oyun bitince kayıt gitti, özet kaldı',!!o&&!o.k&&o.bitti===1&&!!(o.sonOyun&&o.sonOyun.log&&o.sonOyun.log.length))}
 ok('bitiş penceresinde son olaylar',await p.locator('#dlgIc .sonNeden').count()===1);await ctx.close();
 // 5: yeni cihazda giriş ekranı son oyunu gösterir, Devam et göstermez
 ({p,ctx}=await sayfa(false));await p.waitForTimeout(800);ok('özet giriş ekranında, Devam et yok',await p.locator('#giris .sonOyun').count()===1&&await p.locator('[data-devam]').count()===0);await ctx.close();
 // 5
 {const ctx=await b.newContext();const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(500);
  ok('claude yokken açıldı',await p.locator('[data-basla]').count()>0);ok('claude yokken durum metni yerel',/bu tarayıcıda/.test(await p.locator('.bulutDurum').first().textContent()));await ctx.close()}
 console.log(sonuc.join('\n'));console.log('yazım',yazim);console.log('ERRS',errs.join(' | ')||'none');
 const bad=sonuc.some(s=>s.startsWith('✘'))||errs.length;console.log(bad?'BAŞARISIZ':'HEPSİ TAMAM');await b.close();process.exit(bad?1:0)})();
