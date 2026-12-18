// Piksel sanat galerisi: bütün karakter, yaratık ve nesne çizimlerini büyütüp ekran görüntüsü alır.
// Kullanım: node tools/galeri.js [cikti.png]
const {chromium}=require(process.env.PW||'playwright');const fs=require('fs'),path=require('path');
(async()=>{
 const src=['piksel.js','veri.js'].map(f=>path.join(__dirname,'..','src',f)).filter(f=>fs.existsSync(f)).map(f=>fs.readFileSync(f,'utf8')).join('\n');
 const html=`<html><body style="background:#223;margin:0"><canvas id=c width=1400 height=1000></canvas><script>${src}
 const cv=document.getElementById('c'),g=cv.getContext('2d');g.imageSmoothingEnabled=false;
 let x=10,y=10,rowH=0;function put(cnv,lab){const s=3;if(x+cnv.width*s>1390){x=10;y+=rowH+16;rowH=0}g.drawImage(cnv,x,y,cnv.width*s,cnv.height*s);g.fillStyle='#ccd';g.font='10px sans-serif';g.fillText(lab||'',x,y+cnv.height*s+10);x+=cnv.width*s+8;rowH=Math.max(rowH,cnv.height*s)}
 window.GAL=(list)=>{for(const [lab,cnv] of list)put(cnv,lab)};
 </script></body></html>`;
 const f='/tmp/galeri.html';fs.writeFileSync(f,html);
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1400,height:1000}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+f);
 await p.evaluate(()=>{
  const L=[];
  const sav={gen:'insan',p:{ten:'#e8b48a',sac:'#6a3a1a',govde:'#8a8a94',govde2:'#b03a2a',bacak:'#4a4a54',cizme:'#3a2a20',silah:'kilic',kalkan:true,kalkanRenk:'#8a3a2a',baslik:'migfer'}};
  const buy={gen:'insan',p:{ten:'#f0c8a0',sac:'#d8d0c0',sacStil:'uzun',govde:'#3a4a8a',govde2:'#d8b050',desen:'cubbe',bacak:'#2a3060',silah:'asa',asaTas:'#ff8a3a',baslik:'sapka',baslikRenk:'#2a3470'}};
  const pal={gen:'insan',p:{ten:'#d8a07a',sac:'#d8b060',govde:'#d8d0b8',govde2:'#d8b050',desen:'arma',pelerin:'#3a5aa0',bacak:'#8a8070',silah:'cekic',silahRenk:'#d8c890'}};
  for(const [n,o] of [['sav',sav],['buy',buy],['pal',pal]]) for(const yon of [0,1,2,3]) for(const [poz,k] of [['dur',0],['yuru',0],['yuru',1],['vur',0],['vur',1],['vur',2],['buyu',0]]) L.push([n+yon+poz[0]+k,sprite(o,yon,poz,k).c]);
  const isk={gen:'insan',p:{ten:'#ddd8c4',sacStil:'kel',govde:'#ccc6b0',desen:'kaburga',bacak:'#bbb5a0',cizme:'#aaa490',silah:'kilic',silahRenk:'#8a8070',goz:'#ff4030'}};
  const kult={gen:'insan',p:{ten:'#c8a080',govde:'#5a2a2a',govde2:'#c8a040',desen:'cubbe',baslik:'kapuson',baslikRenk:'#3a1a1a',silah:'hancer',bacak:'#3a1a1a'}};
  const hay={gen:'insan',p:{ten:'#d8a880',sac:'#3a2a1a',sakal:'#3a2a1a',govde:'#6a5a3a',govde2:'#8a7a4a',bacak:'#4a3a2a',silah:'balta',baslik:'kapuson',baslikRenk:'#5a4a2a'}};
  for(const [n,o] of [['isk',isk],['kult',kult],['hay',hay]]) for(const yon of [0,2]) L.push([n,sprite(o,yon,'dur',0).c]);
  const kurt={gen:'dort',p:{boy:13,yuk:6,renk:'#8a8a90',renk2:'#c8c8c8',goz:'#ffd040'}};
  const dom={gen:'dort',p:{boy:12,yuk:7,renk:'#6a4a30',renk2:'#8a6a4a',kulak:'yuvarlak',kuyruk:'kisa',disler:true,dikenler:true,burun:2}};
  const sic={gen:'dort',p:{boy:7,yuk:4,renk:'#6a6058',renk2:'#9a9088',kulak:'yuvarlak',kuyruk:'ince',goz:'#ff3030',burun:2}};
  const kral={gen:'dort',p:{boy:16,yuk:9,renk:'#5a5048',renk2:'#8a8078',kulak:'yuvarlak',kuyruk:'ince',goz:'#ff3030',tac:true,burun:3}};
  const tazi={gen:'dort',p:{boy:13,yuk:6,renk:'#2a2222',renk2:'#4a3a3a',goz:'#ff8a2a',catlak:true,yele:true}};
  for(const [n,o] of [['kurt',kurt],['dom',dom],['sic',sic],['kral',kral],['tazi',tazi]]) for(const [poz,k] of [['dur',0],['yuru',0],['yuru',1],['vur',1]]) L.push([n,sprite(o,2,poz,k).c]);
  for(const [n,o] of [['orm',{gen:'orumcek',p:{renk:'#4a3a2a',desen:'#c83030'}}],['vessa',{gen:'orumcek',p:{boy:2,renk:'#4a2a5a',desen:'#e0c040'}}],['golem',{gen:'golem',p:{renk:'#7a7068'}}],['demir',{gen:'golem',p:{boy:1.6,renk:'#5a5a64',cekirdek:'#ff7a2a',boynuz:true}}],['ruh',{gen:'ruh',p:{renk:'#ff6a2a',renk2:'#ffe08a'}}],['sis',{gen:'ruh',p:{renk:'#6a8aa0',renk2:'#c8e0f0'}}],['kus',{gen:'kus',p:{renk:'#8a6a4a'}}]]) for(const k of [0,1]) L.push([n,sprite(o,2,k?'yuru':'dur',k).c]);
  GAL(L);
  const N=[];
  for(const t of ['cayir','orman','tepe','bataklik','kul']) {for(const v of [0,1]) N.push([t,nesneSprite('agac',t,v).c]); N.push(['kaya',nesneSprite('kaya',t,0).c])}
  for(const n of ['ev','cadir','cit','kuyu','ates','mesale','sandik','varil','cuval','sutun','mezar','kemik','yumurta','giris','sunak','kapi','tabela','tas_dikili','kristal','cali','mantar']) N.push([n,nesneSprite(n,'mahzen',1).c]);
  GAL(N);
 });
 await p.screenshot({path:process.argv[2]||path.join(__dirname,'out','galeri.png')});
 console.log('ERRS',errs.length?errs.join(' | '):'none');await b.close();
})();
