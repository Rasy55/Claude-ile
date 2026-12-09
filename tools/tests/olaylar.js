// Yeni olay havuzu (src/olaylar.js): her olayın her seçeneği hatasız çalışmalı, günlüğe yazmalı;
// zincirler (kaçakçı, köprü, kayıp kervan) bayrakla ikinci olayı tetiklemeli; bedeller nüfusla büyümeli.
const {chromium}=require('playwright');const L=require('../lib');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];
p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));await p.route(/fonts\./,r=>r.abort());
await p.goto(L.GAME);await p.evaluate(()=>localStorage.clear());await p.reload();await p.click('#startBtn');await p.waitForTimeout(150);
const r=await p.evaluate(async()=>{const S=__S,out=[],bad=[];const askAsil=UI.ask;let SEC=0,SON=null;
  UI.ask=async(t,html,btns)=>{SON={t,btns};const i=Math.min(SEC,btns.length-1);return btns[i].dis?btns.findIndex(x=>!x.dis):i};
  const zengin=()=>{const G=S.G;G.pc.gold=6000;for(const k in G.pc.stock)G.pc.stock[k]=500;G.army.loc=0;G.army.u={H:60,M:60,O:40,A:30};G.pc.pop.din=Math.max(G.pc.pop.din,12);G.pc.pop.tuccar=Math.max(G.pc.pop.tuccar,20)};
  const IDS=['sel','kurt','don','yildiz','degirmenci','kalp','sifaci','hacilar','kutuphane','heykel','paralilar','yarali','ortakkervan','sikke','kacakci','kayip','kopru'];
  for(const id of IDS){const e=EV.find(x=>x.id===id);if(!e){bad.push('yok: '+id);continue}
    for(SEC=0;SEC<3;SEC++){zengin();S.G.flags.sifaci=null;S.G.flags.sikke=0;S.G.flags.kacakT=0;S.G.flags.kayipT=0;S.G.flags.kopru=0;const n0=S.G.log.length;SON=null;
      try{await e.run()}catch(x){bad.push(id+'#'+SEC+' çöktü: '+x.message);continue}
      if(!SON){out.push(id+' koşul yok (pencere açılmadı)');break}
      if(SEC>=SON.btns.length)break;
      if(S.G.log.length<=n0&&SEC<SON.btns.length)bad.push(id+'#'+SEC+' günlüğe yazmadı');
      out.push(id+'#'+SEC+' '+SON.t+' → '+(S.G.log[0]||{}).txt)}}
  /* zincirler */
  const zincir=async(ilk,sec,ikinci,ileri)=>{zengin();SEC=sec;await EV.find(x=>x.id===ilk).run();S.G.turn+=ileri;const e2=EV.find(x=>x.id===ikinci);const w=e2.w();
    if(w<20){bad.push(ikinci+' tetiklenmedi (w='+w+')');return}SEC=0;SON=null;await e2.run();out.push('ZİNCİR '+ilk+' → '+(SON&&SON.t)+' → '+(S.G.log[0]||{}).txt);if(e2.w()!==0)bad.push(ikinci+' bayrağı sıfırlanmadı')};
  S.G.flags.kacakT=0;await zincir('kacakci',0,'kacakci2',7);
  {const i0=S.G.indep;S.G.indep=true;for(const sec of [0,1,2]){S.G.flags.kacakT=0;zengin();SEC=0;await EV.find(x=>x.id==='kacakci').run();S.G.turn+=7;SEC=sec;SON=null;await EV.find(x=>x.id==='kacakci2').run();out.push('ZİNCİR bağımsız kacakci → '+(SON&&SON.t)+' #'+sec+' → '+(S.G.log[0]||{}).txt)}S.G.indep=i0}
  S.G.flags.kopru=0;await zincir('kopru',0,'kopru2',4);if(!/kalıcı|Köprü/.test(JSON.stringify(S.G.mods.filter(m=>m.k==='trade'&&m.until>S.G.turn+500)))&&!S.G.mods.some(m=>m.k==='trade'&&m.v===.15))bad.push('sağlam köprü kalıcı ticaret vermedi');
  S.G.flags.kopru=0;S.G.flags.kopruT=0;for(let i=0;i<6;i++){S.G.flags.kopru=0;await zincir('kopru',1,'kopru2',4)}
  for(let i=0;i<4;i++){S.G.flags.kayipT=0;await zincir('kayip',0,'kayip2',2)}
  /* şifacı salgını azaltır */
  zengin();const P0=Object.values(S.G.pc.pop).reduce((a,b)=>a+b,0);S.G.flags.sifaci=1;plague(.09);const P1=Object.values(S.G.pc.pop).reduce((a,b)=>a+b,0);
  const kay=(P0-P1)/P0;out.push('şifacıyla veba %9 → %'+(kay*100).toFixed(1));if(kay>.07)bad.push('şifacı salgını azaltmadı');S.G.flags.sifaci=null;
  /* ölçek: büyük şehirde bedel artar */
  const c1=bed(100);S.G.pc.pop.koylu+=1300;const c2=bed(100);out.push('bedel 100 → '+c1+' / büyük şehirde '+c2);if(!(c2>c1))bad.push('bedel ölçeklenmiyor');
  /* savaşta reddedilen teslimiyet şartı her tur geri gelmemeli */
  {const G=S.G;G.indep=true;G.wars.push({A:['demirkaya'],D:['oyuncu'],why:'test',ex:{A:0,D:0},contrib:0,wins:0});const w=G.wars[G.wars.length-1];
   const sm=window.scoreMine;window.scoreMine=()=>-60;let n=0;const R0=R;R=()=>0;SEC=0;
   for(let i=0;i<8;i++){SON=null;await peaceTalks();if(SON&&/teslimiyet/.test(SON.t))n++;G.turn++}
   R=R0;window.scoreMine=sm;G.wars=G.wars.filter(x=>x!==w);G.indep=false;out.push('8 turda teslimiyet penceresi: '+n);if(n>2||n<1)bad.push('teslimiyet penceresi '+n+' kez açıldı (beklenen 2)')}
  /* kilitlenme güvencesi: bütün seçenekler pasifse biri açık kalmalı */
  SON=null;await choose('Deneme','coins','x',[{t:'A',ok:()=>false,f:()=>''},{t:'B',ok:()=>false,f:()=>''}]);if(!SON||SON.btns.every(b=>b.dis))bad.push('bütün seçenekler pasif kaldı');
  UI.ask=askAsil;return{out,bad}});
console.log(r.out.join('\n'));if(r.bad.length)console.log('SORUN\n'+r.bad.join('\n'));
await p.screenshot({path:L.SHOTS+'olaylar.png'});
console.log('ERRS',[...errs,...r.bad].join('\n')||'none');await b.close()})();
