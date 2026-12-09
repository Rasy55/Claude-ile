// Örnek kayıt üretir: oyunu açar, senaryoyu seçer, N tur otomatik oynar ve
// kaydı tools/kayitlar/<ad>.json dosyasına yazar. Eski sürümlerden kayıt almak için:
//   git show <commit>:index.html > /tmp/eski.html && GAME=/tmp/eski.html node tools/kayit-al.js <ad> <tur> [senaryo] "<açıklama>"
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const L=require('./lib');
const [ad,turS,scen,aciklama]=process.argv.slice(2);if(!ad){console.error('kullanım: node kayit-al.js <ad> <tur> [senaryo] [açıklama]');process.exit(1)}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.route(/fonts\./,r=>r.abort());
await p.goto(L.GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();
if(scen)await p.evaluate(s=>{const x=document.querySelector(`[data-scen="${s}"]`);x&&x.click()},scen);
await p.click('#startBtn');await p.waitForTimeout(200);
await p.evaluate(()=>setInterval(()=>{const d=document.getElementById('dlg');if(d&&d.classList.contains('show')){const x=d.querySelector('#dlgA button:not(:disabled)');x&&x.click()}},60));
for(let i=0;i<(+turS||0);i++){await p.evaluate(()=>__S.endTurn());await p.waitForTimeout(10)}
await p.waitForTimeout(300);await p.evaluate(()=>save());
const s=await p.evaluate(()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('kale-sehir'));return{key:k,val:localStorage.getItem(k)}});
const G=JSON.parse(s.val).G;
const out={ad,aciklama:aciklama||'',uretildi:new Date().toISOString().slice(0,10),oyun:path.basename(L.gamePath),tur:G.turn,senaryo:scen||'nehir',anahtar:s.key,kayit:JSON.parse(s.val)};
fs.writeFileSync(path.join(__dirname,'kayitlar',ad+'.json'),JSON.stringify(out));
console.log(`${ad}: tur ${G.turn}, ${(s.val.length/1024).toFixed(0)} KB`);console.log('ERRS',errs.join('\n')||'none');await b.close()})();
