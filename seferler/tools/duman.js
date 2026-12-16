// Duman testi: seferi baştan sona arayüzden tıklayarak oynar, ekran görüntüsü alır.
// Savaşlarda dizilişi geçer, birkaç saniye oynatır, sonra zaferi zorlar (savaş dengesi denge.js'in işi).
// Kullanım (seferler/ içinden): node tools/duman.js [telefon|masa]
const path=require('path');
// playwright: depo kökündeki tools/node_modules'tan (cd tools && npm install)
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,path.resolve(__dirname,'../../tools')]})),fs=require('fs');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const mod=process.argv[2]||'telefon';
const vp=mod==='masa'?{width:1280,height:800}:{width:390,height:844};
const OUT=path.resolve(__dirname,'out',mod);fs.mkdirSync(OUT,{recursive:true});
(async()=>{
  const br=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
  const ctx=await br.newContext({viewport:vp,deviceScaleFactor:2,hasTouch:mod!=='masa'});
  const pg=await ctx.newPage();const hatalar=[];
  pg.on('pageerror',e=>hatalar.push(e.message));
  pg.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_FAILED/.test(m.text()))hatalar.push(m.text())});
  await pg.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  await pg.goto('file://'+path.resolve(__dirname,'../index.html'));
  let n=0;const foto=async ad=>{await pg.waitForTimeout(150);await pg.screenshot({path:path.join(OUT,String(++n).padStart(2,'0')+'-'+ad+'.png')})};
  await foto('baslik');
  await pg.click('#bYeni');await foto('harita');
  await pg.click('#mBasla');
  let savas=0,adimSay=0;
  while(adimSay++<80){
    const ekran=await pg.evaluate(()=>document.querySelector('.scr.on').id);
    if(ekran==='scr-end'){await foto('son');break}
    if(ekran==='scr-map'){const b=await pg.$('#mBasla');if(b){await b.click();continue}const s=await pg.$('#mSon');if(s){await s.click();continue}break}
    if(ekran==='scr-story'){
      if(await pg.$('.secim')){if(adimSay<6)await foto('karar');const sec=await pg.$$('.secim');await sec[0].click();if(adimSay<6)await foto('tarihte');await pg.click('#sIleri');continue}
      if(await pg.$('#sSavas')){await pg.click('#sSavas');continue}
      if(adimSay<3)await foto('sayfa');await pg.click('#sIleri');continue}
    if(ekran==='scr-battle'){
      savas++;
      if(savas<=4)await foto('dizilis-penceresi-'+savas);
      await pg.click('#oTamam');
      // plan seçici: dokunarak aç, Hilal'i seç
      await pg.click('#pPlan');if(savas===1)await foto('plan-secici');
      await pg.click('.plan[data-p="hilal"]');
      const plan=await pg.evaluate(()=>__K.B.plan);if(plan!=='hilal')hatalar.push('plan seçilemedi: '+plan);
      // dokunarak bir ağır atlıyı pusu yerine (koruluğa) yerleştir
      const yer=await pg.evaluate(()=>{const B=__K.B,o=__K.olc,u=B.birlikler.find(u=>u.taraf===0&&!u.komutan&&__K.T[u.t].atli&&!__K.T[u.t].menzil),f=B.bolgeler.find(b=>b.tur==='orman'&&b.pusu);
        if(!u||!f)return null;return {u:{x:o.ox+u.x*o.s,y:o.oy+u.y*o.s},f:(()=>{for(let i=0;i<40;i++){const t=i*2.4,q=Math.sqrt((i+.5)/40)*.8,x=f.x+Math.cos(t)*f.rx*q,y=f.y+Math.sin(t)*f.ry*q;if(__K.icinde(f,x,y)&&!B.birlikler.some(b=>Math.hypot(b.x-x,b.y-y)<36))return {x:o.ox+x*o.s,y:o.oy+y*o.s}}return {x:o.ox+f.x*o.s,y:o.oy+f.y*o.s}})(),id:u.id}});
      if(yer){const tap=async p=>mod==='masa'?pg.mouse.click(p.x,p.y):pg.touchscreen.tap(p.x,p.y);await tap(yer.u);await tap(yer.f);
        const ok=await pg.evaluate(id=>{const u=__K.B.birlikler.find(u=>u.id===id);return !!(u.yer&&u.yer.orman)},yer.id);if(!ok)hatalar.push('koruluğa yerleştirilemedi: savaş '+savas)}
      if(savas<=4)await foto('dizilis-'+savas);
      await pg.click('#pBasla');
      await pg.evaluate(()=>{__K.B.hiz=3});
      const gizli=await pg.evaluate(()=>{__K.adim(.01);return __K.B.birlikler.some(u=>u.taraf===0&&u.gizli)});if(yer&&!gizli)hatalar.push('koruluktaki birlik gizli değil: savaş '+savas);
      await pg.waitForTimeout(4000);
      await pg.click('#bDur'); // durdur
      // dokunarak bir atlı birlik seç (giriş katmanını sınar)
      const xy=await pg.evaluate(()=>{const B=__K.B,o=__K.olc,u=B.birlikler.find(u=>u.taraf===0&&u.durum==='ok'&&__K.T[u.t].atli)||B.birlikler.find(u=>u.taraf===0&&u.durum==='ok');return {x:o.ox+u.x*o.s,y:o.oy+u.y*o.s,id:u.id}});
      if(mod==='masa')await pg.mouse.click(xy.x,xy.y);else await pg.touchscreen.tap(xy.x,xy.y);
      const secildi=await pg.evaluate(id=>__K.B.sec&&__K.B.sec.id===id,xy.id);
      if(!secildi)hatalar.push('dokunma ile seçim olmadı: savaş '+savas);
      if(savas<=4)await foto('savas-'+savas);
      await pg.click('#bDur');
      await pg.evaluate(()=>{const B=__K.B;for(const u of B.birlikler)if(u.taraf===1&&u.komutan){u.moral=-1}});
      await pg.waitForSelector('#oD',{timeout:8000});
      if(savas<=4)await foto('zafer-'+savas);
      await pg.click('#oD');continue}
    break;
  }
  const S=await pg.evaluate(()=>__K.S);
  console.log('ekran sayısı',n,'savaş',savas,'bitti',S.bitti,'tarih',S.tarihUyum.join('/'));
  console.log('ERRS',hatalar.length?hatalar:'none');
  await br.close();
})();
