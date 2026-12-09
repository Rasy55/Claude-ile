// Kayıt güvencesi ve harita amblemleri:
// 1) ikinci kayıtta yedek oluşur, 2) ana kayıt bozulursa yedek açılır ve oyuncuya söylenir,
// 3) ikisi de bozuksa yuva "bozuk" görünür ve silinebilir, 4) depolama yazamazsa bir kez uyarılır,
// 5) yeni oyun eski oyunun yedeğini devralmaz, 6) haritada her şehrin krallık amblemi var.
const {chromium}=require('playwright');const L=require('../lib');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];const bad=m=>errs.push(m);
p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.route(/fonts\./,r=>r.abort());
const K='kale-sehir-v2',Y=K+'_yedek';
await p.goto(L.GAME);await p.evaluate(()=>localStorage.clear());await p.reload();await p.click('#startBtn');await p.waitForTimeout(150);
await p.evaluate(()=>setInterval(()=>{const d=document.getElementById('dlg');if(d&&d.classList.contains('show')){const x=d.querySelector('#dlgA button:not(:disabled)');x&&x.click()}},50));
for(let i=0;i<3;i++)await p.evaluate(()=>__S.endTurn());
let st=await p.evaluate(([K,Y])=>({m:JSON.parse(localStorage.getItem(K)).G.turn,y:localStorage.getItem(Y)&&JSON.parse(localStorage.getItem(Y)).G.turn}),[K,Y]);
if(st.y==null)bad('yedek oluşmadı');else if(st.y>st.m)bad('yedek ana kayıttan yeni');console.log('1) ana tur',st.m,'yedek tur',st.y);
/* 6) amblemler */
const em=await p.evaluate(()=>{__S.U.view='diyar';render();return{rozet:document.querySelectorAll('#vdiyar svg circle[r="10.5"]').length,sehir:__S.G.cities.length,lg:document.querySelectorAll('.legend .lgem svg').length}});
if(em.rozet!==em.sehir)bad(`amblem sayısı ${em.rozet}, şehir ${em.sehir}`);if(em.lg<5)bad('göstergede amblem yok');console.log('6) amblem',JSON.stringify(em));
/* 2) ana kayıt bozuk → yedek */
const yTur=st.y;await p.evaluate(K=>{save=()=>{};localStorage.setItem(K,'{bozuk kayıt')},K);/* sayfa kapanırken otomatik kayıt bozuk kaydın üstüne yazmasın */await p.reload();await p.waitForTimeout(150);
let t=await p.textContent('.slots');if(!/bir önceki kayıt açılacak/.test(t))bad('yedek uyarısı başlangıç ekranında yok: '+t.slice(0,120));
await p.click('[data-slot-go="0"]');await p.waitForTimeout(150);
st=await p.evaluate(()=>({tur:__S.G.turn,log:__S.G.log.slice(0,3).map(x=>x.txt).join(' | '),ana:(()=>{try{return JSON.parse(localStorage.getItem('kale-sehir-v2')).G.turn}catch(e){return'bozuk'}})()}));
if(st.tur!==yTur)bad(`yedekten açılan tur ${st.tur}, beklenen ${yTur}`);if(!/Son kayıt bozuk/.test(st.log))bad('oyuncuya bildirilmedi');if(st.ana==='bozuk')bad('açıldıktan sonra ana kayıt onarılmadı');
console.log('2) yedekten açıldı, tur',st.tur,'| ana kayıt şimdi',st.ana);
/* 3) ikisi de bozuk */
await p.evaluate(([K,Y])=>{save=()=>{};localStorage.setItem(K,'xx');localStorage.setItem(Y,'yy')},[K,Y]);await p.reload();await p.waitForTimeout(150);
t=await p.textContent('.slots');if(!/kayıt bozuk, açılamıyor/.test(t))bad('bozuk yuva gösterilmedi');
if(await p.$('[data-slot-go="0"]'))bad('bozuk yuvada Devam düğmesi var');if(!await p.$('[data-slot-del="0"]'))bad('bozuk yuva silinemiyor');
const opt=await p.textContent('#newSlot');if(!/bozuk kayıt silinir/.test(opt))bad('yeni oyun seçeneğinde bozuk uyarısı yok');
await p.screenshot({path:L.SHOTS+'kayit_bozuk_yuva.png'});console.log('3) bozuk yuva:',t.replace(/\s+/g,' ').slice(0,140));
await p.click('[data-slot-del="0"]');await p.waitForTimeout(100);
const kalan=await p.evaluate(([K,Y])=>[localStorage.getItem(K),localStorage.getItem(Y)],[K,Y]);if(kalan[0]||kalan[1])bad('silme yedeği bırakti');
/* 5) yeni oyun eski yedeği devralmaz */
await p.evaluate(([K,Y])=>{localStorage.setItem(Y,JSON.stringify({G:{v:1,pc:{},P:{name:'Eski'},turn:77}}))},[K,Y]);await p.reload();await p.waitForTimeout(100);
await p.evaluate(()=>{document.getElementById('newSlot').value='0'});await p.click('#startBtn');await p.waitForTimeout(150);
const yd=await p.evaluate(Y=>localStorage.getItem(Y),Y);if(yd&&/Eski/.test(yd))bad('yeni oyun eski yedeği devraldı');console.log('5) yeni oyunda eski yedek:',yd?'var (yeni oyunun)':'yok');
/* 4) depolama hatası */
const n=await p.evaluate(()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('QuotaExceededError')};save();save();Storage.prototype.setItem=o;
  return __S.G.log.filter(x=>/kaydedemiyor/.test(x.txt)).length});if(n!==1)bad('depolama uyarısı sayısı '+n);console.log('4) depolama uyarısı',n,'kez');
console.log('ERRS',errs.join('\n')||'none');await b.close()})();
