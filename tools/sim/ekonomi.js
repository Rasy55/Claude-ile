const {chromium}=require('playwright');
const MODE=process.argv[2]||'active',TURNS=+(process.argv[3]||120),SEED=process.argv[4]||'';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:860}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load/.test(m.text()))errs.push('CE '+m.text())});
await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);
await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});
await p.click('#startBtn');
const out=await p.evaluate(async([MODE,TURNS])=>{const ALL=[];const ol=window.log;window.log=(txt,c)=>{if(/Divan|Saray haberi|Güvenilirlik|Savaş:|arış|tımar|naib|Naip|hizip|Hizip|divan|azled|rakib|tahta|Tahta|Kralı .* öldü|Hizip/.test(txt))ALL.push(__S.G.turn+' '+txt);return ol(txt,c)};const S=__S,$=id=>document.getElementById(id);const dlgs={};
  const tick=setInterval(()=>{const d=$('dlg');if(d.classList.contains('show')){const t=$('dlgT').textContent;dlgs[t]=(dlgs[t]||0)+1;const bs=[...$('dlgA').querySelectorAll('button:not(:disabled)')];
      const pick=MODE==='active'?(bs.find(x=>/Diz çök|Savaş|Otomatik|oto/i.test(x.textContent))||bs[Math.floor(Math.random()*bs.length)]):bs[0];pick&&pick.click()}
    const bt=$('battle');if(bt&&bt.classList.contains('show')){const g=$('bgoBtn');if(/Haritaya/.test(g.textContent))g.click();else if(!$('bquickBtn').disabled)$('bquickBtn').click()}},20);
  const rows=[];const AK=[];const G=()=>S.G;
  const strat=()=>{const g=G(),pc=g.pc;if(MODE!=='active')return;
    for(const k of ['tuz','kumas','sarap','silah','demir','yun','odun','tas','tahil','un'])pc.autoSell[k]=false;
    pc.autoSell.odun=pc.stock.odun>200;pc.autoSell.tahil=pc.stock.tahil>200;pc.keep=60;
    const plots=pc.plots;const free=s=>plots.find(x=>!x.b&&x.slot===s);
    const food=pc.stock.ekmek+pc.stock.balik;
    const tryB=(s,b)=>{const f=free(s);return f&&S.build(f.i,b)};
    const tryU=b=>{const x=plots.filter(x=>x.b===b).sort((a,c)=>a.lvl-c.lvl)[0];return x&&S.upgrade(x.i)};
    if(food<250){tryU('firin')||tryU('degirmen')||tryB('tarla','tarla')||tryB('nehir','balikci')||tryU('tarla')||tryU('balikci')}
    tryU('ev')||tryB('ic','ev');
    if(g.turn%3===0){tryB('ic','biraevi')||tryB('ic','dokumaci')||tryB('dag','maden')||tryB('ic','demirci')||tryB('ic','ambar')||tryU('konak')||tryU('pazar')}
    if(pc.gold>500){for(const k in WORKS)if(buildWork(k))break}
    if(g.turn%7===0)festival();if(g.wars.length&&pc.gold>300&&!(g.mercs||[]).length)hireMerc();
    if(pc.gold>400){for(const t of ['M','H','O'])S.recruit(t,10)}
    for(const k of ['tas','odun'])if(pc.gold>200&&pc.stock[k]<120)S.trade(k,20,null,true);
    if(pc.gold>300&&g.turn%5===0){/* buy needs */for(const k of ['tuz','kumas','sarap'])if(pc.stock[k]<30)S.trade(k,10,null,true)}
  };
  for(let i=0;i<TURNS;i++){const g=G();if(!g||g.over)break;const a0=g.pc.gold;strat();const a1=G().pc.gold,fl=goldFlow();AK.push({t:g.turn,isteg:a0-a1,kaynak:fl.tax+fl.pz+fl.vi+Math.max(0,fl.st),gider:fl.bu+fl.au+fl.tr,g0:a1});try{await S.endTurn()}catch(e){rows.push('ERR '+e.message);break}AK[AK.length-1].g1=G().pc.gold;
    await new Promise(r=>setTimeout(r,5));
    const h=G();if(h.turn%4===0||h.over){const pc=h.pc;rows.push([h.turn,Math.round(pc.gold),Math.round(Object.values(pc.pop).reduce((a,b)=>a+b,0)),Math.round(pc.stock.ekmek+pc.stock.balik),Math.round(CK2.reduce((s,c)=>s+pc.sat[c]*CLS[c].wt,0)),Object.values(h.army.u).reduce((a,b)=>a+b,0)|0,h.wars.map(w=>w.A[0][0]+'v'+w.D[0][0]).join(','),h.cities.filter(c=>c.lord==='p').length,Math.round(h.un),h.indep?'I':h.liege,h.P.name+h.P.age].join(' '))}}
  clearInterval(tick);const g=G();return{AK,rows,dlgs,over:g.over,turn:g.turn,log:g.log.slice(0,8).map(x=>x.t+' '+x.txt),wl:ALL,court:JSON.stringify(g.court&&{works:g.pc.works,mercs:g.mercs,trust:Math.round(g.trust),laws:g.laws,favs:Object.values(g.lords).filter(l=>l.fav).map(l=>l.name+l.fav),seats:g.court.seats,rival:g.court.rival,f:g.court.faction&&g.court.faction.goal,rg:g.court.regency}),kings:Object.entries(g.kings).map(([k,v])=>k+':'+(v&&g.lords[v]?g.lords[v].name:v)),plots:g.pc.plots.filter(x=>x.b).map(x=>x.b+x.lvl).join(' '),stock:JSON.stringify(Object.fromEntries(Object.entries(g.pc.stock).map(([k,v])=>[k,Math.round(v)]))),pop:JSON.stringify(g.pc.pop),sat:JSON.stringify(g.pc.sat),last:JSON.stringify(g.pc.last&&{out:g.pc.last.out,inn:g.pc.last.inn}),own:g.cities.map(c=>c.name+'='+(c.lord==='p'?'P':c.k)).join(' ')}},[MODE,TURNS]);
if(process.env.AKIS){/* altın akışı: her 10 turluk dilimde düzenli kaynak, düzenli gider, isteğe bağlı harcama ve olay/ticaret kalanı */
  console.log('AKIS dilim | vergi+pazar+vasal/tur | satis+olay (net)/tur | duzenli gider/tur | istege bagli harcama/tur | oran gelir/harcama | altin sonu');
  for(let i=0;i<out.AK.length;i+=10){const d=out.AK.slice(i,i+10),n=d.length,sm=k=>d.reduce((s,x)=>s+(x[k]||0),0)/n;
    const kalan=d.reduce((s,x)=>s+((x.g1??x.g0)-x.g0-(x.kaynak-x.gider)),0)/n,k=sm('kaynak'),gd=sm('gider'),is=sm('isteg');
    console.log(`AKIS ${d[0].t}-${d[n-1].t} | ${k.toFixed(0)} | ${kalan.toFixed(0)} | ${gd.toFixed(0)} | ${is.toFixed(0)} | ${((k+Math.max(0,kalan))/Math.max(1,gd+is+Math.max(0,-kalan))).toFixed(2)} | ${Math.round(d[n-1].g1??d[n-1].g0)}`)}}
console.log(out.rows.join('\n'));console.log(JSON.stringify(out.dlgs));console.log('over',out.over,'turn',out.turn,out.kings.join(' '));console.log(out.own);console.log(out.plots);console.log(out.stock);console.log(out.pop,out.sat);console.log(out.last);console.log(out.log.join('\n'));console.log('--- WARS/COURT');console.log(out.wl.join('\n'));console.log(out.court);
await p.screenshot({path:require('../lib').SHOTS+'ekonomi_'+MODE+'.png'});
console.log('ERRS',errs.slice(0,15).join('\n')||'none');await b.close()})();
