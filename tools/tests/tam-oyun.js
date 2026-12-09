const {chromium}=require('playwright');const SH=require('../lib').SHOTS;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join(' ')));await p.route(/fonts\./,r=>r.abort());
await p.goto(require('../lib').GAME);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.click('#startBtn');
const auto=async on=>p.evaluate(on=>{const $=id=>document.getElementById(id);clearInterval(window.__t);window.__titles=window.__titles||[];if(on)window.__t=setInterval(()=>{if($('dlg').classList.contains('show')){window.__titles.push($('dlgT').textContent+': '+$('dlgB').innerText.slice(0,140).replace(/\n/g,' '));const bs=[...$('dlgA').querySelectorAll('button:not(:disabled)')];(bs.find(x=>x.classList.contains('pri'))||bs[0])?.click()}if($('battle').classList.contains('show')){const g=$('bgoBtn');if(/Haritaya/.test(g.textContent))g.click();else if(!$('bquickBtn').disabled)$('bquickBtn').click()}},40)},on);
const r1=await p.evaluate(async()=>{const S=__S,G=S.G,o=[];G.pc.gold=3000;G.un=200;courtSync();intSync();
  const ls=realmLords();ls.forEach((l,i)=>{l.fav=i===0?2:0;if(i===1){l.sec={t:'zimmet',known:true,used:false};l.ambKnown=true}});
  setRel(ls[0],ls[1],'kan');G.court.seats.hazinedar='p';newMotion('vergiUp',null,kingLo().id);
  S.U.tab='dip';S.U.lord=ls[0].id;S.render();o.push('voters '+voters(G.court.motion).map(v=>v.name+':'+v.w).join(','));o.push('tally '+JSON.stringify(tally(G.court.motion,false)));return o});
console.log(r1);
await p.click('[data-act=vote][data-x="-1"]');await p.waitForTimeout(100);
await p.screenshot({path:SH+'i_motion.png',fullPage:true});
await auto(true);
for(const sel of ['[data-act=lobby][data-k=pers]','[data-act=lobby][data-k=bribe]','[data-act=lobby][data-k=favor]','[data-act=lobby][data-k=bm]','[data-act=lobby][data-k=owe]']){const n=await p.$$eval(sel,x=>x.length);console.log(sel,n);if(n){await p.click(sel);await p.waitForTimeout(300)}}
const r2=await p.evaluate(async()=>{const S=__S,G=S.G,o=[];const m=G.court.motion;o.push('lock '+JSON.stringify(m.lock)+' lob '+JSON.stringify(m.lob));o.push('tally '+JSON.stringify(tally(m,false)));
  const v0=law('vergi');await resolveMotion(m);o.push('vergi '+v0+'->'+law('vergi'));
  /* AI motions */for(let i=0;i<8;i++){G.court.motion=null;const nm=aiMotion();o.push('ai '+(nm?nm.t+':'+(nm.x??'')+' by '+(G.lords[nm.by]?.name):'none'))}
  G.court.motion=null;o.push('opts '+motionOpts().map(x=>x.t+(x.x!=null?':'+x.x:'')).join(','));
  /* all motion effects */for(const x of motionOpts()){const m=newMotion(x.t,x.x,'p');m.my=1;for(const v of voters(m))m.lock[v.id]=1;try{await resolveMotion(m)}catch(e){o.push('ERR '+x.t+' '+e.message)}}
  o.push('laws '+JSON.stringify(G.laws)+' tribute '+tribute().toFixed(1)+' wars '+G.wars.map(w=>w.A[0]+'v'+w.D[0]+' '+w.why).join(';'));
  return o});console.log(r2.join('\n'));
/* lord intrigue buttons */
const r3=await p.evaluate(async()=>{const S=__S,G=S.G,o=[];const lo=realmLords()[0];lo.fav=1;lo.sec={t:'ihanet',known:true,used:false};lo.ambKnown=true;const o2=realmLords()[1]||Object.values(G.lords).find(l=>!l.king&&l!==lo);setRel(lo,o2,'kan');S.U.lord=lo.id;S.U.tab='dip';S.render();
  o.push('btns '+[...document.querySelectorAll('[data-act=intr]')].map(b=>b.textContent.trim()).join(' | '));return o});console.log(r3.join('\n'));
await p.evaluate(()=>{const e=document.querySelector('.kv.intr');e&&e.scrollIntoView()});await p.screenshot({path:SH+'i_lord.png'});
for(const k of ['spy','support','loan','favor','mediate','blackmail','expose']){const e=await p.$(`[data-act=intr][data-k=${k}]:not(:disabled)`);if(e){await e.click();await p.waitForTimeout(300)}else console.log('nobtn',k)}
/* events */
const r4=await p.evaluate(async()=>{const S=__S,G=S.G,o=[];const ls=Object.values(G.lords);ls[3].fav=-1;ls[4].sec={t:'kafir',known:false,used:false};
  for(const e of IEV){try{if(e.id==='muttefikcagri'){o.push('skip call (not indep)');continue}if(e.w()>0){await e.run();o.push('ok '+e.id)}else o.push('w0 '+e.id)}catch(x){o.push('ERR '+e.id+' '+x.message)}}
  for(let i=0;i<30;i++)aiCourt();o.push('news '+G.news.length+': '+G.news.slice(0,4).map(n=>n.txt).join(' / '));
  o.push('trust '+G.trust);return o});console.log(r4.join('\n'));
/* independent: peace table, war dialog, ally call */
await auto(false);
const r5=await p.evaluate(async()=>{const S=__S,G=S.G,o=[];S.declareIndependence();const w=G.wars.find(w=>w.D.includes('oyuncu'));w.score=-40;warInit(w);w.ex.A=60;w.start=G.turn-6;
  const al=Object.values(G.lords).find(l=>l.king&&l.k!==G.liege&&l.k!=='oyuncu');al.ally=true;al.op=60;S.U.tab='ordu';S.U.lord=null;S.render();o.push('warcards '+document.querySelectorAll('.war').length+' ptable '+!!document.querySelector('[data-act=ptable]')+' callally '+!!document.querySelector('[data-act=callally]'));return o});
console.log(r5.join('\n'));
await p.evaluate(()=>document.querySelector('.war')?.scrollIntoView());await p.screenshot({path:SH+'i_war.png'});
await p.click('[data-act=ptable]');await p.waitForTimeout(200);
await p.selectOption('#pt_c',{index:1}).catch(e=>console.log('no city opt'));await p.selectOption('#pt_g','100');await p.waitForTimeout(150);
await p.screenshot({path:SH+'i_peace.png'});console.log('acc',await p.$eval('#pt_acc',e=>e.innerText.replace(/\n/g,' ')));
await p.click('#dlgA button.pri');await p.waitForTimeout(200);console.log('result',await p.$eval('#dlgB',e=>e.innerText));await p.click('#dlgA button');
await auto(true);
const ca=await p.$('[data-act=callally]');if(ca){await ca.click();await p.waitForTimeout(300)}
const r6=await p.evaluate(async()=>{const S=__S,G=S.G,o=[];o.push('wars '+G.wars.map(w=>w.A.join('+')+' v '+w.D.join('+')).join('; '));
  const k=Object.keys(G.kings).find(k=>k!=='oyuncu'&&!isEnemy('oyuncu',k)&&G.kings[k]);const lo=G.lords[G.kings[k]];o.push('cb '+JSON.stringify(casusBelli(k)));const w=await warDialog(lo);o.push('declared goal '+(w&&C(w.goal)?.name)+' trust '+G.trust);
  /* AI ally call to player */const al=Object.values(G.lords).find(l=>l.king&&l.k!=='oyuncu'&&!isEnemy('oyuncu',l.k));if(al){al.ally=true;const en=Object.keys(G.kings).find(x=>x!=='oyuncu'&&x!==al.k&&!isEnemy('oyuncu',x)&&G.kings[x]);if(en){declareWar(en,al.k,'test');const ev=IEV.find(e=>e.id==='muttefikcagri');o.push('callw '+ev.w());if(ev.w())await ev.run();o.push('joined '+G.wars.some(w=>(w.A.includes('oyuncu')||w.D.includes('oyuncu'))&&(w.A.includes(en)||w.D.includes(en))))}}
  for(let i=0;i<6;i++)await S.endTurn();for(const t of ['sec','halk','pazar','ordu','dip','hane'])S.U.tab=t,S.render();o.push('turn '+G.turn);return o});console.log(r6.join('\n'));
const T=await p.evaluate(()=>window.__titles);console.log('DLG\n'+T.join('\n'));
console.log('ERRS',errs.join('\n')||'none');await b.close()})();
