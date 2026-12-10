// Taç ve Gölge erişilebilirlik denetimi: axe-core (WCAG 2.1 AA), etiketsiz düğmeler, klavyeyle başlama.
// Kullanım: AXE=/yol/axe.min.js node tools/tests/erisim.js   (AXE yoksa require.resolve('axe-core') denenir)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const AXE=process.env.AXE||(()=>{try{return require.resolve('axe-core/axe.min.js')}catch(e){return null}})();
if(!AXE){console.log('axe-core bulunamadı: AXE=/yol/axe.min.js verin');process.exit(1)}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:860},reducedMotion:'reduce'});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+path.resolve(__dirname,'..','..','index.html')+'?tohum=3');await p.evaluate(()=>localStorage.clear());await p.reload();
const kaynak=fs.readFileSync(AXE,'utf8');const bulgu={};
const tara=async ad=>{await p.addScriptTag({content:kaynak}).catch(()=>{});
  const r=await p.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']},resultTypes:['violations']});
    return r.violations.filter(v=>v.impact==='serious'||v.impact==='critical').map(v=>({id:v.id,etki:v.impact,n:v.nodes.length,ornek:v.nodes.slice(0,3).map(x=>x.target.join(' ')+' | '+(x.failureSummary||'').split('\n')[1])}))});
  const etiketsiz=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&!b.textContent.trim()&&!b.getAttribute('aria-label')).map(b=>b.outerHTML.slice(0,80)));
  bulgu[ad]={axe:r,etiketsiz}};
await tara('başlık');
await p.click('[data-kur]');for(let a=0;a<6;a++){await p.click(`[data-adim="${a}"]`);await tara('kurulum '+a)}
await p.click('[data-basla]');await tara('ilk pencere');await p.click('#dlgIc [data-t]');
for(const s of['gundem','eylem','diyar','krallik','sir','gunluk']){await p.click(`[data-s="${s}"]`);await tara('sekme '+s)}
// klavye: yeniden başla, yalnız Tab/Enter ile oyuna gir
await p.evaluate(()=>localStorage.clear());await p.reload();let klavye='olmadı';
for(let i=0;i<12;i++){await p.keyboard.press('Tab');const t=await p.evaluate(()=>document.activeElement&&document.activeElement.textContent.trim());if(/Hızlı başla/.test(t||'')){await p.keyboard.press('Enter');await p.waitForTimeout(100);klavye=(await p.evaluate(()=>!!(__K.G&&__K.G.ben)))?'tamam (Tab '+(i+1)+')':'Enter işlemedi';break}}
const ozet={};for(const[k,v]of Object.entries(bulgu))if(v.axe.length||v.etiketsiz.length)ozet[k]=v;
console.log(JSON.stringify({klavye,bulgu:ozet},null,1));console.log('ERRS',errs.join('|')||'none');await b.close()})();
