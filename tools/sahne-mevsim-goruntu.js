/* Tur raporu mevsim şeridinin dört mevsim ve savaş görüntüsü: node tools/sahne-mevsim-goruntu.js [çıktı klasörü] */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const O=(process.argv[2]||'tools/out/sahne')+'/';fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch();
for(const [ad,vp] of [['masa',{width:1280,height:800}],['tel',{width:390,height:844}]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:ad==='masa'?1:2});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'..','index.html'));await p.evaluate(()=>localStorage.clear());await p.reload();await p.click('#startBtn');await p.waitForTimeout(200);
for(const s of (ad==='masa'?[0,1,2,3,'savas']:[2])){
 await p.evaluate(s=>{const G=__S.G;if(s==='savas'){window.atWarAny=()=>true;s=1}G.turn=G.turn-(G.turn%4)+s;UI.report(G.turn,G.pc.gold,0)},s);
 await p.waitForTimeout(150);await (await p.$('#turnRep')).screenshot({path:O+'mevsim-'+ad+'-'+s+'.png'})}
console.log(ad,'hatalar:',er.length?er:'yok')}
await b.close()})();
