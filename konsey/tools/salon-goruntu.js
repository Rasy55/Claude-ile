// Konsey salonunu dört mevsimde ve özel durumlarda (savaş, hasta kral, boş koltuk) görüntüler; çizim süresini ölçer.
// Kullanım: SHOTS=klasör node tools/salon-goruntu.js
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const OUT=process.env.SHOTS||path.resolve(__dirname,'..','out','salon');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const errs=[];
for(const [mod,vp] of [['masa',{viewport:{width:1366,height:860},deviceScaleFactor:2}],['telefon',{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}]]){
  const p=await b.newPage(vp);p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='warning'&&/salon/.test(m.text()))errs.push(m.text())});
  await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+path.resolve(__dirname,'..','index.html')+'?tohum=3');await p.evaluate(()=>localStorage.clear());await p.reload();
  await p.click('[data-basla]');await p.click('#dlgIc [data-t]');
  const durum=[['ilkbahar',3,{}],['yaz',6,{savas:1}],['guz',9,{hasta:1}],['kis',0,{bos:1,savas:1,hasta:1}]];
  for(const [ad,ay,d] of durum){
    await p.evaluate(({ay,d})=>{const G=__K.G;G.ay=12+ay;G.savaslar=[];G.kral.saglik=70;
      if(d.savas)savasBaslat('carrow','onlar'),G.savaslar[0].cephe=-25;if(d.hasta)G.kral.saglik=30;
      if(d.bos){G.kisi[G.koltuk.kadi].koltuk=null;G.koltuk.kadi=null}__K.ciz()},{ay,d});
    const el=await p.$('#masa');await el.screenshot({path:path.join(OUT,`${mod}-${ad}.png`)})}
  if(mod==='masa'){const ms=await p.evaluate(()=>{const t=performance.now();for(let i=0;i<50;i++)masaCiz();return(performance.now()-t)/50});console.log('çizim ms',ms.toFixed(2));
    await p.screenshot({path:path.join(OUT,'masa-tam.png')})}
  else await p.screenshot({path:path.join(OUT,'telefon-tam.png')});
  await p.close()}
console.log('ERRS',errs.join(' | ')||'none');await b.close()})();
