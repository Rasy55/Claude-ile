// Bütün ara sahnelerden kare alır: her sahne için başta, ortada ve sonda.
// Kullanım (seferler/ içinden): node tools/sahneler.js [sahne_önek]  → tools/out/sahneler/*.png
const path=require('path'),fs=require('fs');
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,path.resolve(__dirname,'../../tools')]}));
const OUT=path.resolve(__dirname,'out','sahneler');fs.mkdirSync(OUT,{recursive:true});
(async()=>{
  const br=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
  const pg=await br.newPage({viewport:{width:1300,height:900}});const hata=[];pg.on('pageerror',e=>hata.push(e.message));
  await pg.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  await pg.goto('file://'+path.resolve(__dirname,'../index.html'));
  const on=process.argv[2]||'';
  const ids=await pg.evaluate(on=>Object.keys(__K.SAHNELER).filter(k=>k.startsWith(on)),on);
  for(const id of ids){
    const png=await pg.evaluate(id=>{const sc=__K.SAHNELER[id],c=document.createElement('canvas');c.width=1920;c.height=400;const g=c.getContext('2d');
      [.25,.5,.85].forEach((k,i)=>{const t=document.createElement('canvas');t.width=640;t.height=400;__K.sahneKare(id,sc.sure*k,t);g.drawImage(t,i*640,0)});return c.toDataURL('image/png')},id);
    fs.writeFileSync(path.join(OUT,id+'.png'),Buffer.from(png.split(',')[1],'base64'));
  }
  console.log('sahne',ids.length,'HATALAR',hata.length?hata:'yok');await br.close();
})();
