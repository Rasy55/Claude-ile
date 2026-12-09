/* Olay sahnelerinin ekran görüntüsü: node tools/sahne-goruntu.js [çıktı klasörü]. "onceki" görüntüsü sahnesiz pencereyi gösterir. */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const O=(process.argv[2]||'tools/out/sahne')+'/';fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch();
for(const [ad,vp] of [['masa',{width:1280,height:800}],['tel',{width:390,height:844}]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:ad==='masa'?1:2});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'..','index.html'));await p.evaluate(()=>localStorage.clear());await p.reload();await p.click('#startBtn');await p.waitForTimeout(200);
const L=ad==='masa'?[['wheat',1],['sun',1],['snowflake-1',3],['gold-mine',2],['fire',0],['church',2],['plague-doctor-profile',1],['coins',1],['throne-king',0],['party-flags',1],['hooded-figure',2],['bandit',2],['mounted-knight',0],['laurel-crown',1],['crossed-swords',3],['onceki',1]]:[['fire',0],['onceki',0]];
for(const [ic,s] of L){
 await p.evaluate(([ic,s])=>{__S.G.turn=__S.G.turn-(__S.G.turn%4)+s;if(ic==='onceki'){window._es=window._es||evScene;evScene=()=>''}else if(window._es)evScene=window._es;
   choose('Örnek olay',ic==='onceki'?'fire':ic,'Gece bir ambar alev aldı. Rüzgâr ateşi büyütüyor; halk kova zinciri kurmuş, senden karar bekliyor.',[{t:'Muhafızları gönder',d:'-40 altın'},{t:'Kendi hâline bırak'}])},[ic,s]);
 await p.waitForTimeout(150);const box=await p.$('#askOv .box')||await p.$('.ov.show .box');
 await (box||p).screenshot({path:O+ad+'-'+ic+'.png'});
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('.ov.show button')].pop();bt&&bt.click()});await p.waitForTimeout(100)}
console.log(ad,'hatalar:',er.length?er:'yok');
// süre ölçümü
console.log(ad,'evScene ms:',await p.evaluate(()=>{const f=window._es||evScene;const t=performance.now();for(const k of ['wheat','fire','throne-king','hooded-figure','bandit','crossed-swords','gold-mine'])for(let i=0;i<20;i++)f(k);return ((performance.now()-t)/140).toFixed(3)}));
}
await b.close()})();
