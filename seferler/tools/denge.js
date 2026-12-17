// Savaş dengesi ölçümü: her savaşı üç oyuncu tarzıyla, birkaç tohumla oynatır.
// Kullanım (seferler/ içinden): node tools/denge.js [tekrar]
// Hedef: "pasif" kaybetmeli, "saf" (hepsi saldırsın) zorlanmalı, "taktik" çoğunlukla kazanmalı.
const path=require('path');
// playwright: depo kökündeki tools/node_modules'tan (cd tools && npm install)
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,path.resolve(__dirname,'../../tools')]}));
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const TEKRAR=+process.argv[2]||4;
(async()=>{
  const br=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
  const pg=await br.newPage();const hatalar=[];
  pg.on('pageerror',e=>hatalar.push(e.message));
  if(process.env.IZ)await pg.addInitScript(t=>{window.__IZ=1;window.__IZTARZ=t},process.env.IZ);
  if(process.env.TARZ)await pg.addInitScript(s=>{window.__TARZ=s.split(',')},process.env.TARZ);
  if(process.env.DPLAN)await pg.addInitScript(s=>{window.__DPLAN=s},process.env.DPLAN);
  if(process.env.SADECE)await pg.addInitScript(s=>{window.__SADECE=s.split(',')},process.env.SADECE);
  await pg.goto('file://'+path.resolve(__dirname,'../index.html'));
  const sonuc=await pg.evaluate(({TEKRAR})=>{
    const K=window.__K;const out={};
    function oynat(id,tarz,den){
      const ts=K.SAVAS[id].testS||{};
      K.S=Object.assign({sefer:'test',bolum:0,adim:0,sohret:10,hazine:20,moral:10,sadakat:5,secimler:{},tarihUyum:[0,0],savaslar:{},deneme:den},ts,{bayrak:Object.assign({},ts.bayrak||{}),deneme:den});
      K.savasKur(id);const B=K.B;
      if(tarz.startsWith('plan:')){const pl=tarz.slice(5);
        if(pl==='pusu'){ // ağır atlıları pusu korularına sakla
          const ormanlar=B.bolgeler.filter(b=>b.tur==='orman'&&b.pusu);let i=0;
          for(const u of B.birlikler.filter(u=>u.taraf===0&&!u.komutan&&K.T[u.t].atli&&!K.T[u.t].menzil)){const o=ormanlar[i++%ormanlar.length];if(!o)break;u.x=o.x+(i%2?-12:12);u.y=o.y+(i>2?20:-10);u.ev={x:u.x,y:u.y}}}
        K.planSec(pl)}else K.planSec('elle');
      B.dizilis=false;B.durdu=false;
      const biz=()=>B.birlikler.filter(u=>u.taraf===0&&u.durum==='ok');
      const onlar=()=>B.birlikler.filter(u=>u.taraf===1&&u.durum==='ok');
      const yakin=(u,l)=>l.reduce((b,e)=>!b||Math.hypot(u.x-e.x,u.y-e.y)<Math.hypot(u.x-b.x,u.y-b.y)?e:b,null);
      let t=0;
      while(!B.bitti&&B.t<600){
        if(t%30===0&&tarz!=='pasif'&&!tarz.startsWith('plan:')){
          const dus=onlar();
          for(const u of biz()){const tt=K.T[u.t];
            if(tarz==='saf'){if(tt.tas){if(u.y>600)u.emir={k:'git',x:u.x,y:590}}else{const y=yakin(u,dus);if(y)u.emir={k:'saldir',h:y}}continue}
            // taktik
            if(tt.tas){if(u.y>600&&u.emir.k!=='git')u.emir={k:'git',x:u.x,y:590};continue}
            if(u.komutan&&u.t==='hassa'){ // sultan tehlikeden uzak durur, zayıf düşmana dalar
              const tehlike=dus.filter(e=>!K.T[e.t].menzil&&e.duzen>.6&&e.moral>40&&Math.hypot(u.x-e.x,u.y-e.y)<170);
              if(tehlike.length){const mx=tehlike.reduce((a,e)=>a+e.x,0)/tehlike.length;u.emir={k:'git',x:mx<300?Math.min(560,u.x+160):Math.max(40,u.x-160),y:Math.min(860,u.y+40)};continue}
              const yalniz=e=>!dus.some(o=>o!==e&&o.moral>50&&!K.T[o.t].menzil&&Math.hypot(o.x-e.x,o.y-e.y)<110);
              const zayif=dus.filter(e=>(e.duzen<.6||e.moral<35||e.ai==='cekil')&&yalniz(e)&&Math.hypot(u.x-e.x,u.y-e.y)<260);
              if(zayif.length&&u.moral>90)u.emir={k:'saldir',h:zayif[0]};continue}
            if(B.duvar){ // kuşatma: gedik yoksa piyade kapıya
              const gedik=B.duvar.parcalar.find(p=>p.hp<=0);
              if(!tt.atli&&!gedik&&u.emir.k!=='duvar'){u.emir={k:'duvar',p:B.duvar.parcalar[2]};continue}
              if(gedik&&!tt.menzil){const k=dus.find(e=>e.komutan)||yakin(u,dus);if(k)u.emir={k:'saldir',h:k};continue}
              if(tt.menzil){const y=yakin(u,dus);if(y)u.emir={k:'saldir',h:y}}continue}
            if(tt.menzil){const y=yakin(u,dus);if(y&&u.emir.k!=='saldir')u.emir={k:'saldir',h:y};continue}
            // gulam: yaklaşan ağır atlıya sahte kaçış, düzeni bozulmuşa hücum
            const tehdit=dus.find(e=>K.T[e.t].atli&&Math.hypot(u.x-e.x,u.y-e.y)<110&&e.duzen>.75);
            const yalniz2=e=>dus.filter(o=>o!==e&&o.moral>50&&!K.T[o.t].menzil&&Math.hypot(o.x-e.x,o.y-e.y)<100).length<2;
            const firsat=dus.filter(e=>(e.duzen<.7||e.moral<40||e.ai==='cekil')&&yalniz2(e)).sort((a,b)=>Math.hypot(u.x-a.x,u.y-a.y)-Math.hypot(u.x-b.x,u.y-b.y))[0];
            if(u.emir.k==='sahte')continue;
            if(tehdit&&u.duzen>.7&&u.y<780&&!firsat){u.emir={k:'sahte',x:u.x,y:Math.min(870,u.y+240)};continue}
            if(firsat&&u.moral>45)u.emir={k:'saldir',h:firsat};
            else if(u.moral<35)u.emir={k:'geri'};
          }
        }
        K.adim(1/30);t++;
        if(window.__IZ&&den===0&&tarz===(window.__IZTARZ||'taktik')&&t%300===0){const su=B.birlikler.find(u=>u.komutan&&u.taraf===0);window.__log=(window.__log||[]);window.__log.push(Math.round(B.t)+'s S '+Math.round(su.men)+'/'+Math.round(su.moral)+' '+su.emir.k+' @'+Math.round(su.x)+','+Math.round(su.y)+' | '+B.birlikler.filter(u=>u.durum!=='gitti').map(u=>u.kisa+u.taraf+u.durum[0]+Math.round(u.men)+'/'+Math.round(u.moral)+'d'+u.duzen.toFixed(1)+'@'+Math.round(u.x)+','+Math.round(u.y)).join(' '))}
      }
      return {z:B.bitti?B.bitti.zafer:null,tur:B.bitti&&(B.bitti.tur||B.bitti.neden.slice(0,22)),t:Math.round(B.t),k0:Math.round(B.kayip[0]/B.basta[0]*100),k1:Math.round(B.kayip[1]/B.basta[1]*100)};
    }
    for(const id of (window.__SADECE||Object.keys(K.SAVAS))){out[id]={};
      for(const tarz of (window.__TARZ||['pasif','saf','taktik','plan:savunma','plan:yipratma','plan:hilal','plan:pusu','plan:hucum'])){const r=[];for(let d=0;d<TEKRAR;d++)r.push(oynat(id,tarz,d));
        out[id][tarz]={kazanma:r.filter(x=>x.z).length+'/'+r.length,sure:Math.round(r.reduce((a,x)=>a+x.t,0)/r.length),kayip:Math.round(r.reduce((a,x)=>a+x.k0,0)/r.length),dusKayip:Math.round(r.reduce((a,x)=>a+x.k1,0)/r.length),turler:r.map(x=>x.tur||(x.z===null?'süre':'-')).join(',')}}}
    out.__log=window.__log;return out;
  },{TEKRAR});
  if(sonuc.__log)console.log(sonuc.__log.join('\n'));delete sonuc.__log;
  for(const [id,v] of Object.entries(sonuc)){console.log(id);for(const [tz,r] of Object.entries(v))console.log('  ',tz.padEnd(14),r.kazanma.padEnd(4),'süre',String(r.sure).padStart(3),'kayıp%',String(r.kayip).padStart(3),'düşman%',String(r.dusKayip).padStart(3),' ',r.turler)}
  console.log('HATALAR',hatalar.length?hatalar:'yok');
  await br.close();
})();
