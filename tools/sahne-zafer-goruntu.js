/* Zafer, hırs aşaması, şehir alma ve naiplik sahnelerinin görüntüsü: node tools/sahne-zafer-goruntu.js [çıktı klasörü] */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const O=(process.argv[2]||'tools/out/sahne')+'/';fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch();
for(const [ad,vp] of [['masa',{width:1280,height:800}],['tel',{width:390,height:844}]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:ad==='masa'?1:2});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'..','index.html'));await p.evaluate(()=>localStorage.clear());await p.reload();await p.click('#startBtn');await p.waitForTimeout(200);
const L=ad==='masa'?['zafer','tac','h-coins','h-crossed-swords','h-scroll-unfurled','h-crown','h-family-house','castle','naip']:['zafer','h-crown'];
for(const k of L){
 await p.evaluate(([k,s])=>{__S.G.turn=__S.G.turn-(__S.G.turn%4)+s;
  if(k==='zafer')victory('Hanedan zaferi','Hanedan “Fatih” hırsını gerçekleştirdi.');
  else if(k==='tac')victory('Taç giyme','Başına tacı koydu.',{tur:'saray'});
  else if(k.startsWith('h-'))UI.ask('Hırs · 2. aşama',evScene(k.slice(2),{kutla:1})+'<div class="evh"><p>Hanedanın hırsında bir adım daha attı.</p></div>',[{t:'Devam',v:1,pri:1}]);
  else if(k==='castle')UI.ask('Anlaşma tamam',evScene('castle',{kutla:1})+'<div class="evh"><p>Şehir artık senin.</p></div>',[{t:'Harika',v:1,pri:1}]);
  else UI.ask('Naiplik teklifi',evScene('throne-king')+'<div class="evh"><p>Kral öldü.</p></div>',[{t:'Kabul',v:1,pri:1}]);
 },[k,['zafer','castle'].includes(k)?1:k==='h-crown'?3:2]);
 await p.waitForTimeout(150);const box=await p.$('.ov.show .box');await (box||p).screenshot({path:O+'z-'+ad+'-'+k+'.png'});
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('.ov.show button')].pop();bt&&bt.click()});await p.waitForTimeout(100)}
console.log(ad,'hatalar:',er.length?er:'yok')}
await b.close()})();
