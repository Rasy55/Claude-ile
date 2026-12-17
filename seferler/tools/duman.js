// Duman testi: seçim ekranından her seferi baştan sona arayüzden tıklayarak oynar, ekran görüntüsü alır.
// Ara sahnelerin bir karesini çeker ve "Atla" ile geçer. Savaşlarda önerilen planı seçer, bir atlıyı dokunarak
// koruluğa yerleştirir, birkaç saniye oynatır, sonra zaferi zorlar (savaş dengesi denge.js'in işi).
// Kullanım (seferler/ içinden): node tools/duman.js [telefon|masa] [sefer_id,...]
const path=require('path'),fs=require('fs');
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,path.resolve(__dirname,'../../tools')]}));
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const mod=process.argv[2]||'telefon';
const vp=mod==='masa'?{width:1280,height:800}:{width:390,height:844};
const OUT=path.resolve(__dirname,'out',mod);fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
(async()=>{
  const br=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
  const ctx=await br.newContext({viewport:vp,deviceScaleFactor:2,hasTouch:mod!=='masa'});
  const pg=await ctx.newPage();const hatalar=[];
  pg.on('pageerror',e=>hatalar.push(e.message));
  pg.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_FAILED/.test(m.text()))hatalar.push(m.text())});
  await pg.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  await pg.goto('file://'+path.resolve(__dirname,'../index.html'));
  let n=0;const foto=async ad=>{await pg.waitForTimeout(150);await pg.screenshot({path:path.join(OUT,String(++n).padStart(3,'0')+'-'+ad+'.png')})};
  const ekranAdi=()=>pg.evaluate(()=>document.querySelector('.scr.on').id);
  const tap=async p=>mod==='masa'?pg.mouse.click(p.x,p.y):pg.touchscreen.tap(p.x,p.y);
  await foto('secim');
  const hepsi=await pg.evaluate(()=>__K.SEFERLER.map(s=>s.id));
  const liste=process.argv[3]?process.argv[3].split(','):hepsi;
  const ozet=[];
  for(const sid of liste){
    if(await ekranAdi()!=='scr-title')await pg.evaluate(()=>__K.seferListesi());
    await pg.click(`[data-y="${sid}"]`);
    if(await pg.$('[data-z]')){if(sid===liste[0])await foto('zorluk');await pg.click('[data-z="normal"]')}
    let savas=0,sahne=0,adimSay=0,karar=0;
    while(adimSay++<160){
      const ekran=await ekranAdi();
      if(ekran==='scr-end'){await foto(sid+'-son');break}
      if(ekran==='scr-cine'){sahne++;await pg.waitForTimeout(1600);if(sahne<=2||mod==='masa')await foto(sid+'-sahne-'+sahne);await pg.click('#cineAtla');continue}
      if(ekran==='scr-map'){if(adimSay<3)await foto(sid+'-harita');const b=await pg.$('#mBasla');if(b){await b.click();continue}const s=await pg.$('#mSon');if(s){await s.click();continue}break}
      if(ekran==='scr-story'){
        if(await pg.$('.secim')){karar++;if(karar<=1)await foto(sid+'-karar');const sec=await pg.$$('.secim');await sec[0].click();if(karar<=1)await foto(sid+'-tarihte');await pg.click('#sIleri');continue}
        if(await pg.$('#sSavas')){await pg.click('#sSavas');continue}
        await pg.click('#sIleri');continue}
      if(ekran==='scr-battle'){
        savas++;const ilk=savas<=1||mod==='masa';
        if(ilk)await foto(sid+'-dizilis-penceresi-'+savas);
        await pg.click('#oTamam');
        await pg.click('#pPlan');if(ilk)await foto(sid+'-plan-secici');
        const oneri=await pg.evaluate(()=>__K.B.sc.oneriPlan||'savunma');
        await pg.click(`.plan[data-p="${oneri}"]`);
        if(await pg.evaluate(()=>__K.B.plan)!==oneri)hatalar.push(sid+': plan seçilemedi');
        const yer=await pg.evaluate(()=>{const B=__K.B,o=__K.olc,u=B.birlikler.find(u=>u.taraf===0&&!u.komutan&&__K.T[u.t].atli&&!__K.T[u.t].menzil),f=B.bolgeler.find(b=>b.tur==='orman'&&b.pusu);
          if(!u||!f)return null;let fp=null;for(let i=0;i<40&&!fp;i++){const t=i*2.4,q=Math.sqrt((i+.5)/40)*.8,x=f.x+Math.cos(t)*f.rx*q,y=f.y+Math.sin(t)*f.ry*q;if(__K.icinde(f,x,y)&&!B.birlikler.some(b=>Math.hypot(b.x-x,b.y-y)<36))fp={x:o.ox+x*o.s,y:o.oy+y*o.s}}
          return fp&&{u:{x:o.ox+u.x*o.s,y:o.oy+u.y*o.s},f:fp,id:u.id}});
        if(yer){await tap(yer.u);await tap(yer.f);const ok=await pg.evaluate(id=>{const u=__K.B.birlikler.find(u=>u.id===id);return !!(u.yer&&u.yer.orman)},yer.id);if(!ok)hatalar.push(sid+': koruluğa yerleştirilemedi, savaş '+savas)}
        if(ilk)await foto(sid+'-dizilis-'+savas);
        await pg.click('#pBasla');
        const gizli=await pg.evaluate(()=>{__K.adim(.01);return __K.B.birlikler.some(u=>u.taraf===0&&u.gizli)});if(yer&&!gizli)hatalar.push(sid+': koruluktaki birlik gizli değil');
        await pg.evaluate(()=>{__K.B.hiz=3});await pg.waitForTimeout(3500);
        await pg.click('#bDur');
        const xy=await pg.evaluate(()=>{const B=__K.B,o=__K.olc,u=B.birlikler.find(u=>u.taraf===0&&u.durum==='ok'&&!u.gizli);return u&&{x:o.ox+u.x*o.s,y:o.oy+u.y*o.s,id:u.id}});
        if(xy){await tap(xy);if(!await pg.evaluate(id=>__K.B.sec&&__K.B.sec.id===id,xy.id))hatalar.push(sid+': dokunma ile seçim olmadı, savaş '+savas)}
        await foto(sid+'-savas-'+savas);
        await pg.click('#bDur');
        await pg.evaluate(()=>{for(const u of __K.B.birlikler)if(u.taraf===1)u.moral=-1});
        await pg.waitForSelector('#oD',{timeout:8000});
        if(ilk)await foto(sid+'-zafer-'+savas);
        await pg.click('#oD');continue}
      break;
    }
    const S=await pg.evaluate(()=>__K.S);
    ozet.push(`${sid}: bitti=${S.bitti} savaş=${savas} sahne=${sahne} karar=${karar} tarih=${S.tarihUyum.join('/')}`);
    if(!S.bitti)hatalar.push(sid+': sefer sonuna varılamadı');
  }
  const anahtar=await pg.evaluate(()=>Object.keys(localStorage).sort());
  console.log(ozet.join('\n'));console.log('kayıt anahtarları',anahtar.join(' '));
  console.log('ERRS',hatalar.length?hatalar:'none');
  await br.close();
})();
