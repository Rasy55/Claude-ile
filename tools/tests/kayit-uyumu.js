// tools/kayitlar/ altındaki her örnek kaydı derlenmiş oyunda açar, birkaç tur oynatır
// ve bütün sekmeleri çizer. Eski bir kayıt yeni sürümde hata veriyorsa burada yakalanır.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const L=require('../lib');
const dir=path.join(__dirname,'..','kayitlar');const files=fs.readdirSync(dir).filter(f=>f.endsWith('.json'));
(async()=>{const b=await chromium.launch();const allErr=[];
for(const f of files){const K=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));
  const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route(/fonts\./,r=>r.abort());await p.goto(L.GAME);
  await p.evaluate(([k,v])=>{localStorage.clear();localStorage.setItem(k,v);localStorage.setItem('kk_slot','0')},[K.anahtar,JSON.stringify(K.kayit)]);
  await p.reload();await p.waitForTimeout(150);
  try{const go=await p.$('[data-slot-go="0"]');if(!go){errs.push('kayıt başlangıç ekranında görünmedi (loadSave reddetti)');}
  else{await go.click();await p.waitForTimeout(150);
    await p.evaluate(()=>setInterval(()=>{const d=document.getElementById('dlg');if(d&&d.classList.contains('show')){const x=d.querySelector('#dlgA button:not(:disabled)');x&&x.click()}},60));
    const t0=await p.evaluate(()=>__S.G.turn);
    for(let i=0;i<6;i++){await p.evaluate(()=>__S.endTurn());await p.waitForTimeout(10)}
    const tabs=await p.evaluate(()=>[...document.querySelectorAll('#tabs [data-tab]')].map(x=>x.dataset.tab));
    for(const t of tabs)await p.evaluate(t=>{__S.U.tab=t;render()},t);
    for(const v of ['sehir','diyar'])await p.evaluate(v=>{try{__S.U.view=v;render()}catch(e){throw e}},v);
    const t1=await p.evaluate(()=>__S.G.turn);if(t1-t0<6&&!(await p.evaluate(()=>__S.G.over)))errs.push(`tur ilerlemedi (${t0}→${t1})`);
    await p.screenshot({path:L.SHOTS+'kayit_'+f.replace('.json','')+'.png'})}}catch(e){errs.push('çöktü: '+e.message.split('\n')[0])}
  console.log(`${errs.length?'HATA ':'tamam'} ${f} (tur ${K.tur}, ${K.oyun})`);errs.forEach(e=>{console.log('   ',e);allErr.push(f+': '+e)});await p.close()}
console.log('ERRS',allErr.join('\n')||'none');await b.close()})();
