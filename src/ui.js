/* =============== arayüz =============== */
const ICONS=/*ICONS*/{};
const ic=(n,cls='ic')=>`<svg class="${cls}" viewBox="0 0 512 512" aria-hidden="true">${ICONS[n]||''}</svg>`;
const show=id=>$(id).classList.add('show'),hide=id=>$(id).classList.remove('show');
const U={view:'sehir',tab:'sec',plot:0,city:0,lord:null,back:'yonetici',repT:null};
const costHTML=c=>Object.entries(c).map(([k,v])=>{const have=k==='altin'?G.pc.gold:(G.pc.stock[k]||0);return`<span class="${have<v?'no':''}">${ic(k==='altin'?'two-coins':GOODS[k].i)} ${f0(v)}</span>`}).join('');
const opBar=v=>`<div class="meter" style="grid-column:auto"><i style="width:${clamp((v+100)/2,0,100)}%;background:${v>=30?'var(--good)':v>=-10?'var(--gold)':'var(--bad)'}"></i></div>`;

/* ---------- üst çubuk ---------- */
function renderTop(){const pc=G.pc,gf=goldFlow(),food=pc.stock.ekmek+pc.stock.balik,need=needsOf().food,lf=pc.last;
  const pr0=produce(true),fp=(pr0.out.ekmek||0)+(pr0.out.balik||0)-need;
  $('crest').innerHTML=`<svg class="sh" viewBox="0 0 28 32" aria-hidden="true"><path d="M2 2h24v20l-12 8-12-8z" fill="${KC(myK())}" stroke="#e0ad48" stroke-width="1.5"/><g transform="translate(6 7) scale(.031)" fill="#ffe08a">${ICONS['tower-flag']}</g></svg>
    <div><h1>Blackwater</h1><small>${title()} ${esc(G.P.name)} (${G.P.age}) · ${G.indep?(G.kingTitle?esc(KN('oyuncu')):'Bağımsız'):`${esc(KN(G.liege))} vasalı`}</small></div>`;
  const R1=[['two-coins','Altın',f0(pc.gold),sg(gf.net),gf.net>=0],['bread','Yiyecek',f0(food),sg(fp),fp>=0,`Ekmek ${f0(pc.stock.ekmek)}, balık ${f0(pc.stock.balik)}; tur başına ihtiyaç ${f0(need)}, bu tur tahmini üretim ${f0(fp+need)}`],
    ['wheat','Buğday',f0(pc.stock.tahil)],['wood-pile','Odun',f0(pc.stock.odun)],['stone-block','Taş',f0(pc.stock.tas)],['ancient-sword','Silah',f0(pc.stock.silah)],
    ['person','Halk',`${f0(popTot())}/${f0(housing())}`],['heart-plus','İstikrar',`%${f0(stability())}`],['laurel-crown','Ün',f0(G.un)]];
  $('res').innerHTML=R1.map(([i,n,v,d,ok,t])=>`<span class="r" title="${t||n}">${ic(i)}<span class="lb">${n}</span> <b>${v}</b>${d?` <i class="${ok?'up':'dn'}">${d}</i>`:''}</span>`).join('');
  $('date').innerHTML=`${ic(SEAS_IC[seasonOf(G.turn)])}${dateTxt(G.turn)}`}

/* ---------- şehir sahnesi ---------- */
const SEASON_COL=[['#9db45c','#6f8a3e','#4a6129'],['#b3b058','#83893a','#56602a'],['#b9985a','#86703a','#5a4a26'],['#e4e8ea','#b8c2c8','#8b98a0']];
function plotEst(p){const B=BLD[p.b];if(!B)return null;const pc=G.pc,J=jobs();let k=p.lvl*(1+skillM('yon')*.03),st=1;
  for(const c in B.w){const s=J[c]?Math.min(1,pc.pop[c]/J[c]):1;st=Math.min(st,s);k*=s*effOf(c)}
  if(besiegedHome()&&p.slot!=='ic')k=0;if(B.seasonal)k*=SEASON_YIELD[seasonOf(G.turn)]*(1+modSum('hasat'));
  const o={},i={};for(const g in B.out)o[g]=B.out[g]*k;for(const g in B.in)i[g]=B.in[g]*k;return{o,i,st,k}}
function renderCity(){artDefsOnce();
  {const sg2=Object.keys(G.armies).find(k=>G.armies[k].siege&&G.armies[k].siege.city===0),key=[G.turn,G.pc.walls,U.plot,G.army.loc,tot(G.army.u),sg2&&G.armies[sg2].siege.prog,G.pc.plots.map(p=>(p.b||'')+p.lvl).join(),Math.floor(popTot()/160),myK()].join('|'),old=$('vsehir').querySelector('.adv');
   if(key===U._ck&&old&&$('vsehir').querySelector('svg')){old.outerHTML=advHTML();const gt=$('vsehir').querySelector('.gtop');if(gt)gt.outerHTML=gtopHTML();return}U._ck=key}
  const pc=G.pc,seas=seasonOf(G.turn),[c0,c1,c2]=SEASON_COL[seas],sieger=Object.keys(G.armies).find(k=>G.armies[k].siege&&G.armies[k].siege.city===0),wl=pc.walls;AS=seas;
  const fA=['#a9b54f','#d9b85a','#9a7a45','#e8ecee'][seas],fB=['#8f9c3e','#c49d3f','#7c5f33','#cfd6da'][seas];
  let o=`<svg viewBox="0 0 1000 640" role="img" aria-label="Blackwater şehri, ${MEVSIM[seas]}"><defs>
  <radialGradient id="gm" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="${c0}"/><stop offset=".7" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>
  <pattern id="fld" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width="14" height="14" fill="${fA}"/><rect width="14" height="5" fill="${fB}"/></pattern>
  <pattern id="cob" width="16" height="11" patternUnits="userSpaceOnUse"><rect width="16" height="11" fill="${seas===3?'#dcd8d0':'#cdb88e'}"/><path d="M0 5.5h16M8 0v5.5M0 11V5.5M16 11V5.5" stroke="${seas===3?'#bdb8ae':'#ad9670'}" stroke-width="1"/></pattern>
  <linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a958c"/><stop offset="1" stop-color="#6d695f"/></linearGradient></defs>
  <rect width="1000" height="640" fill="url(#gm)"/><rect width="1000" height="640" filter="url(#f-blot)" opacity=".55"/>`;
  /* tarla zeminleri */
  for(const [x,y] of [[150,470],[150,330],[290,572]])o+=`<path d="M${x-95} ${y-60}l180-14 14 128-190 22z" fill="url(#fld)" stroke="#6e5a2a" stroke-width="2" opacity=".85"/><path d="M${x-95} ${y-60}l180-14 14 128-190 22z" fill="none" stroke="#8a6a3a" stroke-width="5" stroke-dasharray="2 9" opacity=".7"/>`;
  /* dağ */
  o+=`<path d="M690 150L760 60 800 95 850 25 905 85 945 30 1000 80V250H690Z" fill="url(#mtn)"/><path d="M760 60l18 70 22-35zM850 25l12 90 43-30zM945 30l8 60 47-10z" fill="#5a564e" opacity=".55"/><path d="M700 170q60-30 120 0t120 -10 60 0" stroke="#5a564e" stroke-width="2" fill="none" opacity=".5"/>
   <path d="M760 60l-10 22 12-4 6 10 10-14zM850 25l-12 26 12-6 8 10 8-16zM945 30l-8 18 10-4 8 6 4-12z" fill="#f2f0ea"/>${seas===3?'<path d="M700 160l60-100 40 35 50-70 55 60 40-55 55 50v30l-55-40-40 45-55-50-50 60-40-35-60 80z" fill="#eef2f4" opacity=".85"/>':''}
   <path d="M690 250L720 200 760 230 800 190 850 235 900 200 1000 230V260H690Z" fill="#6d695f" opacity=".7"/>`;
  /* nehir */
  const rv='M985 640C930 520 900 470 940 400S990 300 960 210 870 120 900 0';
  o+=`<path d="${rv}" fill="none" stroke="${seas===3?'#cfd4d0':'#b9a774'}" stroke-width="62" stroke-linecap="round"/><path d="${rv}" fill="none" stroke="#2f5f7f" stroke-width="44" stroke-linecap="round"/><path d="${rv}" fill="none" stroke="${seas===3?'#a9c9da':'#4f8db0'}" stroke-width="32"/><path class="shimmer" d="${rv}" fill="none" stroke="#d6edf7" stroke-width="2" stroke-dasharray="14 46" opacity=".75"/><path class="shimmer" d="${rv}" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="4 70" stroke-dashoffset="30" opacity=".6"/>`;
  for(const [x,y] of [[918,470],[905,300],[875,180],[960,560],[948,120]])o+=`<path d="M${x} ${y}v-10M${x+3} ${y}v-13M${x+6} ${y}v-9" stroke="${seas===3?'#9aa':'#5a7a3a'}" stroke-width="1.4"/>`;
  /* yollar */
  const road='M500 300L500 640M500 300L930 330M500 300L0 330M500 300L120 120';
  o+=`<path d="${road}" stroke="#8a6e44" stroke-width="20" fill="none" stroke-linecap="round" opacity=".6"/><path d="${road}" stroke="${seas===3?'#d8d0c4':'#c4a874'}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="${road}" stroke="#a88a5a" stroke-width="1.5" fill="none" stroke-dasharray="3 7" opacity=".7"/>`;
  o+=`<path d="M924 316h60v30h-60z" fill="#8a6a44" stroke="#4a3520" stroke-width="2"/><path d="M924 316h60M924 346h60" stroke="#5a4028" stroke-width="3"/><path d="M932 316v30M946 316v30M960 316v30M974 316v30" stroke="#5a4028" stroke-width="1"/>`;
  /* orman ve ağaçlar */
  const busy=(x,y,r)=>pc.plots.some(p=>Math.hypot(p.x-x,p.y-y)<r);const T=[];
  for(let i=0;i<70;i++){const x=12+((i*73)%250),y=26+((i*41)%200)+(i%3)*6;if(!busy(x,y,42))T.push([x,y,.8+(i%4)*.14,i%3!==0])}
  for(const [x,y,k] of [[300,90,0],[330,70,1],[60,560,0],[40,420,1],[830,600,0],[860,470,1],[780,300,0],[250,250,1],[420,90,0],[620,40,1],[690,580,0],[560,625,1],[400,620,0]])if(!busy(x,y,40))T.push([x,y,1,k]);
  /* sur dışı köy evleri ve sur içi dolgu evleri (nüfusla artar) */
  const FILL=[[455,215],[545,238],[285,385],[722,352],[580,108],[360,118],[800,440],[420,520],[200,215],[650,600]],nf=clamp(Math.floor(popTot()/160),1,FILL.length);
  const deco=FILL.slice(0,nf).map(([x,y],i)=>({y,s:house(x,y,{w:16,h:11,d:10,rh:9,roof:[ROOFS.thatch,ROOFS.brown,ROOFS.red][i%3],tex:i%3?'pt-tile':'pt-thatch',wall:'#e2d3b0',doorOn:1,chim:i%2?0:i*.4})}));
  const backT=T.filter(t=>t[1]<300).sort((a,b)=>a[1]-b[1]);o+=backT.map(([x,y,s,k])=>tree(x,y,s,k)).join('');
  /* surlar */
  const V=[[500,120],[655,155],[760,255],[770,375],[690,490],[500,530],[315,495],[235,385],[240,250],[335,150]],wall='M'+V.map(v=>v.join(' ')).join('L')+'Z';
  o+=`<path d="${wall}" fill="url(#cob)"/><path d="${wall}" fill="#000" opacity=".06"/>`;
  if(wl<=1)o+=`<path d="${wall}" fill="none" stroke="#5a3a1c" stroke-width="10" stroke-linejoin="round"/><path d="${wall}" fill="none" stroke="#9a6a3a" stroke-width="8" stroke-dasharray="4 2" stroke-linejoin="round"/><path d="${wall}" fill="none" stroke="#c99a5a" stroke-width="2" stroke-dasharray="4 2" transform="translate(0 -3)"/>`;
  else{const ww=8+wl*4;o+=`<path d="${wall}" fill="none" stroke="#3e3b36" stroke-width="${ww+6}" stroke-linejoin="round" transform="translate(0 4)"/><path d="${wall}" fill="none" stroke="#8d8a82" stroke-width="${ww}" stroke-linejoin="round"/><path d="${wall}" fill="none" stroke="url(#pt-brick)" stroke-width="${ww}" stroke-linejoin="round"/><path d="${wall}" fill="none" stroke="#b9b5aa" stroke-width="5" stroke-dasharray="6 5" stroke-linejoin="round" transform="translate(0 -${ww/2})"/>`}
  const towers=V.filter((v,i)=>i!==5).map(([x,y])=>({y:y+10,s:wl<=1?`<path d="M${x-8} ${y+6}v-26M${x+8} ${y+6}v-26" stroke="#5a3a1c" stroke-width="2.5"/><rect x="${x-11}" y="${y-26}" width="22" height="8" fill="#8a5a2c"/>`+poly([x-13,y-26,x,y-38,x+13,y-26],ROOFS.thatch):tower(x,y+8,9+wl*2,22+wl*8,{roof:wl>=3?ROOFS.slate:null,col:'#9c978c'})}));
  /* kapı */
  const gate={y:548,s:(wl<=1?`<path d="M478 548v-34M522 548v-34" stroke="#5a3a1c" stroke-width="4"/><rect x="474" y="510" width="52" height="8" fill="#8a5a2c"/>`:tower(476,548,11,26+wl*6,{roof:wl>=3?ROOFS.slate:null})+tower(524,548,11,26+wl*6,{roof:wl>=3?ROOFS.slate:null,flag:KC(myK())})+`<rect x="484" y="${548-18-wl*4}" width="32" height="${18+wl*4}" fill="#8d8a82"/><rect x="484" y="${548-18-wl*4}" width="32" height="${18+wl*4}" fill="url(#pt-brick)"/>`)+`<path d="M488 548v-12a12 12 0 0 1 24 0v12" fill="#2a1a0e"/><path d="M490 548v-12M495 548v-15M500 548v-16M505 548v-15M510 548v-12" stroke="#5a4a3a" stroke-width="1"/>`};
  /* arsalar ve binalar: y'ye göre sırala */
  const items=[...deco,...towers,gate,...T.filter(t=>t[1]>=300).map(([x,y,s,k])=>({y,s:tree(x,y,s,k)}))];
  pc.plots.forEach(p=>{const big=p.b==='konak',x=p.x,y=p.y,gy=y+(big?22:14),sel=U.plot===p.i;
    if(!p.b){items.push({y:gy,s:`<g class="plot${sel?' sel':''}" data-p="${p.i}" tabindex="0" role="button" aria-label="Boş ${SLOTN[p.slot]} arsası"><ellipse class="ring" cx="${x}" cy="${y+6}" rx="30" ry="15"/><ellipse cx="${x}" cy="${y+6}" rx="24" ry="11" fill="${seas===3?'#e6e2da':'#a88a5a'}" opacity=".55"/><path d="M${x-22} ${y+6}v-7M${x+22} ${y+6}v-7M${x} ${y-5}v-7M${x} ${y+17}v-7" stroke="#6a4524" stroke-width="2"/><path d="M${x-22} ${y}L${x} ${y-11}L${x+22} ${y}L${x} ${y+11}Z" fill="none" stroke="#e8d8b0" stroke-width="1" stroke-dasharray="3 2"/><g class="plus"><circle cx="${x}" cy="${y+2}" r="9" fill="#2b1d10cc" stroke="#f1e3bf" stroke-width="1.5"/><path d="M${x-4.5} ${y+2}h9M${x} ${y-2.5}v9" stroke="#f1e3bf" stroke-width="2.2" stroke-linecap="round"/></g><text class="lbl s" x="${x}" y="${y+32}" text-anchor="middle">${p.slot==='ic'?'Boş arsa':'Boş '+SLOTN[p.slot]}</text></g>`});return}
    const B=BLD[p.b],est=plotEst(p),idle=est&&est.st<.5&&Object.keys(B.w).length,rx=big?78:48;
    let s=`<g class="plot${sel?' sel':''}" data-p="${p.i}" tabindex="0" role="button" aria-label="${B.ad}, seviye ${p.lvl}"><ellipse class="ring" cx="${x}" cy="${gy+2}" rx="${rx}" ry="${rx*.36}"/><g class="lift"><g transform="translate(${x} ${gy}) scale(${big?1.25:p.b==="kule"?1.12:1.38}) translate(${-x} ${-gy})">${bldArt(p.b,p.lvl,x,gy,p)}</g></g>`+lvlBadge(x+(big?66:38),gy-(big?84:56),p.lvl,B.cat);
    if(idle)s+=`<g><circle cx="${x-(big?66:38)}" cy="${gy-(big?80:52)}" r="9" fill="#c0392b" stroke="#fff3c4" stroke-width="2"/><text x="${x-(big?66:38)}" y="${gy-(big?80:52)+4.5}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">!</text></g>`;
    items.push({y:gy,s:s+`<text class="lbl" x="${x}" y="${gy+(big?28:22)}" text-anchor="middle">${B.ad}</text></g>`})});
  items.push({y:560,s:`<g class="plot${U.plot==='sur'?' sel':''}" data-p="sur" tabindex="0" role="button" aria-label="Surlar ve kapı, seviye ${wl}"><ellipse class="ring" cx="500" cy="550" rx="44" ry="14"/><rect x="460" y="500" width="80" height="54" fill="#0000"/></g>`});
  o+=items.sort((a,b)=>a.y-b.y).map(i=>i.s).join('');
  o+=`<text class="lbl s" x="500" y="582" text-anchor="middle" pointer-events="none">Surlar ${'I'.repeat(wl)}</text>`;
  /* canlılık: yürüyen köylüler, kuşlar */
  const walk=(d,dur,c,b)=>`<g>${person(0,0,c)}<animateMotion dur="${dur}s" begin="${b}s" repeatCount="indefinite" path="${d}" rotate="0"/></g>`;
  if(!sieger)o+=walk('M500 640L500 560',14,'#6a3a2a',0)+walk('M930 334L640 318',22,'#2a4a6a',3)+walk('M120 126L380 238',20,'#5a6a2a',1)+walk('M10 336L230 322',18,'#7a5a2a',5)+walk('M500 560L500 640',16,'#4a3a5a',8);
  if(seas<3)o+=`<g class="birds"><path d="M0 0q5-5 10 0q5-5 10 0M18 10q4-4 8 0q4-4 8 0" stroke="#2b1d10" stroke-width="1.4" fill="none"/></g>`;
  if(G.army.loc===0&&tot(G.army.u))o+=`<g transform="translate(372 618)">${flagPole(0,0,46,KC(myK()))}<text class="lbl s" x="12" y="14" text-anchor="middle">${f0(tot(G.army.u))} asker</text></g>`;
  if(sieger){const kc=KC(sieger);for(let i=0;i<16;i++){const a=i/16*Math.PI*2,x=500+Math.cos(a)*330,y=330+Math.sin(a)*250;if(x<20||x>980||y<20||y>620)continue;o+=`<path d="M${x-12} ${y+10}L${x} ${y-10}L${x+12} ${y+10}Z" fill="${kc}" stroke="#2b1d10" stroke-width="1.5"/><path d="M${x} ${y-10}v-8" stroke="#2b1d10"/><ellipse class="glow" cx="${x+16}" cy="${y+8}" rx="4" ry="5" fill="url(#g-fire)"/>`}
    o+=`<rect x="330" y="20" width="340" height="40" rx="10" fill="#5a1f1a" stroke="#ffb3a3"/><text x="500" y="46" text-anchor="middle" fill="#fff" font-weight="700" font-size="18">Kuşatma: ${esc(KS(sieger))} · %${f0(G.armies[sieger].siege.prog)}</text>`}
  if(seas===3)for(let i=0;i<90;i++)o+=`<circle class="snow" cx="${(i*137)%1000}" cy="${(i*89)%640}" r="${1+i%3}" fill="#fff" opacity=".75" style="animation-delay:${-(i%9)}s"/>`;
  o+=`<rect width="1000" height="640" filter="url(#f-grain)" opacity=".5" pointer-events="none"/><rect width="1000" height="640" fill="none" stroke="#2b1d10" stroke-width="10" opacity=".5" pointer-events="none"/>`;
  $('vsehir').innerHTML=gtopHTML()+'<div class="mapw">'+o+`</svg></div><div class="legend">${Object.keys(CATN).map(k=>`<span><i style="background:${CATC[k]}"></i>${CATN[k]}</span>`).join('')}<span class="sub">Rozetteki sayı binanın seviyesi</span></div>`+advHTML()}

/* ---------- danışman: öneri, ihtiyaç ve uyarılar ---------- */
function advisor(){const pc=G.pc,s=pc.stock,A=[],add=(lv,i,k,v,d,tab,plot)=>A.push({lv,i,k,v,d,tab,plot});
  const pr=produce(true),need=needsOf(),cap=storeCap(),seas=seasonOf(G.turn),nextW=seasonOf(G.turn+1)===3,gf=goldFlow();
  const ad=g=>GOODS[g].ad.toLowerCase(),has=b=>plotsOf(b).length>0,lowest=b=>{const x=plotsOf(b).sort((a,c)=>a.lvl-c.lvl)[0];return x&&x.lvl<BLD[b].max?x.i:null};
  /* yiyecek */
  const food=s.ekmek+s.balik,fprod=(pr.out.ekmek||0)+(pr.out.balik||0),fnet=fprod-need.food,grain=s.tahil+s.un;
  if(food+fprod<need.food)add('r','bread','Yiyecek',`${f0(food)} stok, bu tur ${sg(fnet)}`,`Bu tur ekmek yetmeyecek; halk buğday yiyecek (${f0(grain)} var). Pazardan ekmek al, fırını ve değirmeni geliştir.`,'pazar');
  else if(fnet<0){const t=Math.floor(food/-fnet);add(t<4?'r':'y','bread','Yiyecek',`${f0(food)} stok · ${sg(fnet)}/tur · ~${t} tur yeter`,`Üretim ihtiyacın gerisinde. ${has('firin')?'Fırını':'Fırın kur, '}${lowest('firin')!=null?' geliştir':''}; balıkçı ya da tarla ekle.`,'sec',lowest('firin'))}
  else add('g','bread','Yiyecek',`${f0(food)} stok · ${sg(fnet)}/tur`,'Halk doyuyor.','halk');
  if(nextW&&s.tahil+s.un<need.food*1.5)add('y','snowflake-1','Kış hazırlığı',`buğday+un ${f0(s.tahil+s.un)}`,'Kışın tarlalar çeyrek verir. Buğday ve un biriktir ya da pazardan al.','pazar');
  /* zincir darboğazları */
  for(const b of ['degirmen','firin','biraevi','demirci','dokumaci']){const ps=plotsOf(b);if(!ps.length)continue;const B=BLD[b],lv=ps.reduce((a,p)=>a+p.lvl,0);
    for(const g in B.in){const want=B.in[g]*lv,got=(pr.inn[g]||0);if(got<want*.6)add(b==='firin'||b==='degirmen'?'r':'y',GOODS[g].i,`${B.ad}: ${ad(g)} eksik`,`${f0(got)}/${f0(want)} işleniyor`,`${B.ad} yarım çalışıyor. ${g==='un'?'Değirmeni geliştir ya da un al.':g==='tahil'?'Tarla aç ya da buğday al.':`${GOODS[g].ad} üret ya da pazardan al.`}${pc.autoSell[g]?` Dikkat: Pazar’da ${GOODS[g].ad.toLocaleLowerCase('tr-TR')} oto satışı açık, zincirini aç bırakıyor.`:''}`,'sec',ps[0].i)}
    for(const c in B.w)if(pr.staff[c]<.7)add('y',CLS[c].i,`${B.ad}: işçi az`,`${CLS[c].ad} %${f0(pr.staff[c]*100)}`,c==='koylu'?'Nüfusu artır: ev kur ve halkı doyur.':`${CLS[c].ad} sınıfı yavaş büyür; memnuniyetlerini yüksek tut.`,'halk')}
  /* depo */
  const full=GK.filter(g=>s[g]+(pr.out[g]||0)-(pr.inn[g]||0)>cap*.9);
  if(full.length)add('y','granary','Ambar dolmak üzere',full.map(g=>`${ad(g)} ${f0(s[g])}→${f0(s[g]+(pr.out[g]||0)-(pr.inn[g]||0))}`).join(', '),`Bu turun üretimiyle depo sınırına (${f0(cap)}) yaklaşacak; fazlası çürür. Pazar’da “Oto sat” kutusunu işaretle ya da ambar kur.`,'pazar');
  /* konut ve iş */
  const room=housing()-popTot();if(room<20)add('y','family-house','Konut',`${f0(popTot())}/${f0(housing())}`,'Şehir dolu, nüfus artmıyor. Ev kur ya da evleri geliştir.','sec',lowest('ev'));
  const idle=idleKoylu();if(idle>60)add('g','farmer','İşsiz köylü',`${f0(idle)} kişi`,'Yeni tarla, oduncu, maden ya da balıkçı aç; ya da asker yaz.','sec');
  /* lüks ihtiyaçlar */
  for(const g of ['bira','tuz','kumas','sarap']){if(!need[g])continue;const net=s[g]+(pr.out[g]||0)-(pr.inn[g]||0);if(net<need[g]){const who=CK2.filter(c=>CLS[c].needs[g]).map(c=>CLS[c].ad.toLowerCase()).join(', ');
    add(net<need[g]*.5?'y':'g',GOODS[g].i,`${GOODS[g].ad} ihtiyacı`,`${f0(s[g])} stok · ihtiyaç ${f1(need[g])}/tur`,`${who} memnuniyeti düşer. ${g==='bira'?'Bira evi kur ya da':g==='kumas'?'Dokumacı kur ya da':''} pazardan al.`,'pazar')}}
  if(seasonOf(G.turn)===3||nextW){const w=popTot()/10*.4;if(s.odun<w*1.2)add('y','wood-pile','Kış odunu',`${f0(s.odun)} / ${f0(w)} gerek`,'Kışın halk ısınmak için odun yakar; yoksa köylüler kızar.','pazar')}
  /* memnuniyet */
  for(const c of CK2){const v=pc.sat[c];if(v<35)add('r',CLS[c].i,`${CLS[c].ad} huzursuz`,`memnuniyet %${f0(v)}`,c==='soylu'?'Komplo riski: şarap, kumaş ver ya da meclise söz hakkı tanı.':c==='koylu'?'İsyan riski: vergiyi düşür, yiyecek ve bira sağla.':'Vergiyi düşür, ihtiyaçlarını karşıla.','halk');else if(v<45)add('y',CLS[c].i,`${CLS[c].ad} memnuniyetsiz`,`%${f0(v)}`,'İhtiyaç satırlarına bak (Halk sekmesi).','halk')}
  /* altın */
  if(gf.net<0&&pc.gold<-gf.net*5)add('r','two-coins','Hazine',`${f0(pc.gold)} · ${sg(gf.net)}/tur`,'Hazine eriyor: vergiyi artır, mal sat ya da askerin bir kısmını terhis et.','halk');
  else if(gf.net<0)add('y','two-coins','Hazine',`${sg(gf.net)}/tur`,'Gider gelirden fazla.','ordu');
  /* savaş */
  const sieger=Object.keys(G.armies).find(k=>G.armies[k].siege&&G.armies[k].siege.city===0);
  if(sieger)add('r','castle','Kuşatma!',`${KS(sieger)} %${f0(G.armies[sieger].siege.prog)}`,G.army.loc===0?'Ordunla kuşatmayı kırmayı dene (Ordu sekmesi).':'Ordunu hemen eve döndür.','ordu');
  else{const d=hops(0);for(const k in G.armies){const a=G.armies[k];if(!isEnemy(k,myK()))continue;const n=d[a.loc];if(n<=2)add('r','crossed-swords','Düşman yakında',`${KS(k)} ordusu ${C(a.loc).name}’de · ${f0(tot(a.u))} asker`,`${n} tur uzakta. Ordunu eve çek, yiyecek biriktir, surları güçlendir.`,'ordu')}}
  if(atWarAny(myK())&&G.army.loc!==0&&!sieger)add('y','castle','Blackwater savunmasız',`ordu ${C(G.army.loc).name}’de`,`Şehirde yalnız muhafızlar var. Düşman ordusu yaklaşırsa kuşatma başlar; ordunu zamanında geri çek ya da surları güçlendir.`,'ordu');
  if(atWarAny(myK())&&pc.walls<2)add('y','stone-wall','Surlar zayıf',`seviye ${pc.walls}`,'Savaştasın: surları yükseltmek kuşatmayı yavaşlatır.','sec','sur');
  /* saray */
  if(!G.indep&&G.court){const kg=kingLo(),f=G.court.faction;if(seatOf()&&kg&&kg.op<15)add('y','scroll-unfurled','Koltuğun tehlikede',`kralın görüşü ${f0(kg.op)}`,'Görüş 5’in altına düşerse divandan azledilirsin. Hediye gönder, isteklerini kabul et.','dip');
    if(f&&f.me){const r=factionPow()/Math.max(1,kingPow())*100;add('y','hooded-assassin','Hizip',`güç %${f0(r)} / gereken %75`,r>=75?'Hizip ültimatoma hazır: kral boyun eğmezse iç savaş çıkar.':'Ordunu büyüt ve hoşnutsuz lordları kazan.','dip')}
    for(const w of G.wars){const ms=warSide(w,myK());if(!ms||w[ms][0]==='oyuncu')continue;warInit(w);if(!w.contrib&&G.turn-w.start>=3)add('y','crossed-swords','Savaşa katkın yok',`${KS(w[ms==='A'?'D':'A'][0])} savaşı`,'Kral zaferde payını katkına göre dağıtır: düşman ordusunu yen ya da bir şehir kuşat.','ordu')}}
  if(!G.indep&&G.court&&G.court.motion){const m=G.court.motion,T=motTxt(m),r=tally(m,false);add(m.my?'y':'r','scroll-unfurled','Divanda oylama',`${T.ad} · ${r.y} evet / ${r.n} hayır`,`${m.due-G.turn<=0?'Bu tur sonunda':`${m.due-G.turn} tur sonra`} oylanacak.${m.my?'':' Henüz oyunu vermedin.'} Lordları ikna et, iyilik ya da sırları kullan.`,'dip')}
  if(G.trust<40)add('r','shaking-hands','Güvenilirlik düşük',`${f0(G.trust)} / 100`,'Lordlar sana güvenmiyor: bütün anlaşma şansların düştü. Sözlerini tut, borçlarını öde.','dip');
  {const ow=Object.values(G.lords).filter(l=>l.fav<0);if(ow.length)add('y','shaking-hands','İyilik borcun',`${ow.length} lorda`,`${ow.map(l=>l.name).join(', ')} bir gün iyiliğini isteyecek; reddedersen güvenilirliğin düşer.`,'dip')}
  /* efendi ve hanedan */
  const king=!G.indep&&G.lords[G.kings[G.liege]];if(king&&king.op<-20)add(king.op<-45?'r':'y','throne-king','Kralın gözü üstünde',`görüşü ${f0(king.op)}`,'Görüş −50’nin altına düşerse hain ilan edilirsin. Hediye gönder, asker isteğini kabul et.','dip');
  if(!G.P.kids.length)add('r','family-tree','Varis yok','—','Ölürsen hanedan söner. Evlilik ve çocuk için olaylara açık ol.','hane');
  if(G.P.age>=60)add('y','hourglass','Yaşlılık',`${G.P.age} yaşında`,'Varisinin hazır olduğundan emin ol.','hane');
  /* ticaret fırsatı */
  if(G.tradeLeft>40&&!besiegedHome()){const sur=GK.filter(g=>s[g]>cap*.6&&!pc.autoSell[g]);if(sur.length)add('g','scales','Kervan boşta',`${f0(G.tradeLeft)} birim kapasite`,`${sur.map(ad).join(', ')} fazlasını satabilirsin.`,'pazar')}
  const o={r:0,y:1,g:2};return A.sort((a,b)=>o[a.lv]-o[b.lv])}
function advHTML(){const A=advisor(),r=A.filter(x=>x.lv==='r').length,y=A.filter(x=>x.lv==='y').length;
  return`<div class="adv"><div class="advh"><h3>${ic('scroll-unfurled')} Kâhyanın raporu</h3><span>${r?`<b class="bad">${r} acil</b>`:''}${y?` <b class="mid">${y} uyarı</b>`:''}${!r&&!y?'<b class="ok">Her şey yolunda</b>':''}</span></div>
  <table class="advt"><thead><tr><th></th><th>Konu</th><th>Durum</th><th>Öneri</th></tr></thead><tbody>${A.slice(0,10).map(x=>`<tr class="lv-${x.lv}" data-goto="${x.tab}"${x.plot!=null?` data-gp="${x.plot}"`:''} tabindex="0" role="button" title="İlgili ekrana git"><td><span class="dotl"></span></td><td><span class="ak">${ic(x.i)}<b>${esc(x.k)}</b></span></td><td>${esc(x.v)}</td><td>${esc(x.d.charAt(0).toLocaleUpperCase('tr')+x.d.slice(1))}</td></tr>`).join('')}</tbody></table>${Math.min(10,A.length)>3?`<button class="sm advmore">Kâhyanın bütün notları (${Math.min(10,A.length)})</button>`:''}${A.length>10?`<p class="sub">+${A.length-10} küçük not daha.</p>`:''}</div>`}

/* ---------- diyar haritası ---------- */
function renderWorld(){artDefsOnce();
  {const key=[G.turn,U.city,U.view,G.cities.map(c=>c.k+c.lord+(c.siege?'s':'')+(c.siege?Math.round((Object.values(G.armies).find(a=>a.siege&&a.siege.city===c.id)?.siege?.prog)||(G.army.siege&&G.army.siege.city===c.id?G.army.siege.prog:0)):'')).join(),Object.entries(G.armies).map(([k,a])=>k+a.loc+tot(a.u)).join(),G.army.loc,tot(G.army.u),(G.army.path||[]).join('-'),G.wars.map(w=>w.A.join('+')+w.D.join('+')).join(),myK()].join('|');
   if(key===U._wk&&$('vdiyar').querySelector('svg'))return;U._wk=key}AS=seasonOf(G.turn);const own=c=>c.lord==='p'?myK():c.k,cells=voronoi(G.cities.map(c=>[c.x,c.y]));
  let o=`<svg viewBox="0 0 1000 640" role="img" aria-label="Diyar haritası"><defs><radialGradient id="sea" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#4a83a0"/><stop offset=".7" stop-color="#2c5a76"/><stop offset="1" stop-color="#1a3a50"/></radialGradient>
   <radialGradient id="par" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#efe2bc"/><stop offset="1" stop-color="#d2b983"/></radialGradient>
   <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0f05" stop-opacity=".45"/></radialGradient>
   <clipPath id="land"><path d="${LANDP}"/></clipPath><filter id="f-terr" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14"/></filter></defs>
   <rect width="1000" height="640" fill="url(#sea)"/><rect width="1000" height="640" filter="url(#f-blot)" opacity=".25"/>
   ${Array.from({length:40},(_,i)=>`<path class="wave" d="M${(i*97)%1000} ${(i*53)%640}q6-5 12 0t12 0" stroke="#bfe0ee" stroke-width="1.3" fill="none" opacity=".4" style="animation-delay:${-(i%7)}s"/>`).join('')}
   <path d="${LANDP}" fill="none" stroke="#8cc3d6" stroke-width="26" opacity=".35"/><path d="${LANDP}" fill="none" stroke="#e6d6a6" stroke-width="10"/>
   <path d="${LANDP}" fill="url(#par)"/><g clip-path="url(#land)">`;
  /* arazi renkleri */
  o+=`<g filter="url(#f-terr)" opacity=".75">${G.cities.map((c,i)=>`<polygon points="${cells[i].map(v=>v.p.join(',')).join(' ')}" fill="${TERRTINT[c.terr]||'#c8bb84'}"/>`).join('')}</g><rect width="1000" height="640" filter="url(#f-blot)" opacity=".35"/>`;
  /* krallık dolgusu */
  o+=G.cities.map((c,i)=>`<polygon points="${cells[i].map(v=>v.p.join(',')).join(' ')}" fill="${KC(own(c))}" opacity=".2"/>`).join('');
  /* arazi süsleri */
  const dec=[];G.cities.forEach((c,i)=>{const L=TERRDEC[c.terr]||['agac'];for(let k=0;k<26;k++){const x=c.x+(R1(i*131+k*7)-.5)*240,y=c.y+(R1(i*71+k*13)-.5)*200;
      if(Math.hypot(x-c.x,y-c.y)<44||!inPoly([x,y],cells[i]))continue;if(ROADS.some(([a,b])=>{const A=C(a),B=C(b),dx=B.x-A.x,dy=B.y-A.y,t=clamp(((x-A.x)*dx+(y-A.y)*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(A.x+dx*t-x,A.y+dy*t-y)<12}))continue;
      dec.push({y,s:W[L[k%L.length]](x,y,.8+R1(i+k)*.5)})}});
  /* nehir */
  const rvp='M470 40C480 120 440 200 480 300S420 420 390 520 330 600 320 630';
  o+=`<path d="${rvp}" fill="none" stroke="#2f5f7f" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="${rvp}" fill="none" stroke="#6aa6c4" stroke-width="6.5" stroke-linecap="round"/><path class="shimmer" d="${rvp}" fill="none" stroke="#d6edf7" stroke-width="1.2" stroke-dasharray="8 30"/>`;
  /* sınırlar */
  for(let i=0;i<cells.length;i++){const cl=cells[i];for(let k=0;k<cl.length;k++){const e=cl[k],j=e.l;if(j<0||j<i)continue;if(own(G.cities[i])===own(G.cities[j]))continue;const a=e.p,b=cl[(k+1)%cl.length].p;
    o+=`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#3a2410" stroke-width="4" opacity=".45" stroke-linecap="round"/><path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${KC(own(G.cities[i]))}" stroke-width="2" stroke-dasharray="6 4" transform="translate(0 0)"/>`}}
  o+=dec.sort((a,b)=>a.y-b.y).map(d=>d.s).join('');
  /* krallık adları */
  const rk2={};for(const c of G.cities){const k=own(c);(rk2[k]=rk2[k]||[]).push(c)}
  for(const k in rk2){const cs=rk2[k];if(cs.length<2)continue;const x=cs.reduce((s,c)=>s+c.x,0)/cs.length,y=cs.reduce((s,c)=>s+c.y,0)/cs.length;let best=[x,y],bd=-1;for(let t=0;t<40;t++){const px=x+(R1(t*3+1)-.5)*220,py=y+(R1(t*5+2)-.5)*180;if(!cs.some(c=>{const i=G.cities.indexOf(c);return inPoly([px,py],cells[i])}))continue;const md=Math.min(...G.cities.map(c=>Math.hypot((c.x-px)*.8,(c.y+30-py)*1.6)))-Math.hypot(px-x,py-y)*.15;if(md>bd){bd=md;best=[px,py]}}
    o+=`<text x="${best[0]}" y="${best[1]}" text-anchor="middle" class="realmn" fill="${KC(k)}">${esc(KS(k)).toUpperCase()}</text>`}
  o+='</g>';
  /* yollar */
  for(const [a,b] of ROADS){const A=C(a),B=C(b),war=isEnemy(own(A),own(B))&&(own(A)===myK()||own(B)===myK()),mx=(A.x+B.x)/2+(B.y-A.y)*.08,my=(A.y+B.y)/2-(B.x-A.x)*.08,d=`M${A.x} ${A.y+8}Q${mx} ${my+8} ${B.x} ${B.y+8}`;
    o+=`<path d="${d}" stroke="#6a4a26" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/><path d="${d}" stroke="${war?'#c0392b':'#d9bf88'}" stroke-width="${war?3:2.4}" fill="none" stroke-dasharray="${war?'7 5':'0'}" stroke-linecap="round"/>`}
  if(G.army.path&&G.army.path.length){let p=`M${C(G.army.loc).x} ${C(G.army.loc).y}`;for(const id of G.army.path)p+=`L${C(id).x} ${C(id).y}`;o+=`<path class="mpath" d="${p}" stroke="#fff3c4" stroke-width="4" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/>`}
  /* şehirler */
  for(const c of G.cities){const mine=c.lord==='p',kc=KC(own(c)),sel=U.view==='diyar'&&U.city===c.id,r=c.cap||c.pop>=1500?40:c.pop>=850?32:26;
    o+=`<g class="wc${sel?' sel':''}" data-c="${c.id}" tabindex="0" role="button" aria-label="${esc(c.name)}, ${esc(KS(c.k))}"><ellipse class="ring" cx="${c.x}" cy="${c.y+10}" rx="${r+6}" ry="${(r+6)*.5}"/><g class="lift">${townArt(c,kc)}</g>${ribbon(c.x,c.y+r*.5+30,c.name,kc,mine,own(c))}`;
    if(c.siege){const A=c.siege==='me'?G.army.siege:Object.values(G.armies).find(a=>a.siege&&a.siege.city===c.id)?.siege;const pr=A?A.prog/100:0,R0=r+10,ang=pr*Math.PI*2;
      o+=`<ellipse class="glow" cx="${c.x+r*.6}" cy="${c.y-4}" rx="6" ry="8" fill="url(#g-fire)"/><circle cx="${c.x}" cy="${c.y}" r="${R0}" fill="none" stroke="#0006" stroke-width="5"/><path d="M${c.x} ${c.y-R0}A${R0} ${R0} 0 ${ang>Math.PI?1:0} 1 ${c.x+R0*Math.sin(ang)} ${c.y-R0*Math.cos(ang)}" fill="none" stroke="#ff6a4a" stroke-width="5"/>`}
    o+='</g>'}
  /* ordular */
  const army=(x,y,col,n,me)=>`<g class="march-a" pointer-events="none">${[-7,0,7].map((dx,i)=>`<g transform="translate(${x+dx} ${y+(i%2)*3})"><circle cy="-11" r="2.4" fill="#e8c49a"/><path d="M-3 0l.8-9h4.4l.8 9z" fill="${col}" stroke="#2b1d10" stroke-width=".6"/><path d="M4 2V-18" stroke="#5a4a3a" stroke-width="1"/><path d="M4 -18l-1.5 3h3z" fill="#bbb"/></g>`).join('')}
   <path d="M${x-12} ${y+2}V${y-36}" stroke="#2b1d10" stroke-width="2"/><path class="flag" d="M${x-12} ${y-36}h${me?24:20}l-5 6 5 6h-${me?24:20}z" fill="${col}" stroke="${me?'#fff3c4':'#2b1d10'}" stroke-width="${me?1.8:1}"/><rect x="${x-17}" y="${y+5}" width="34" height="15" rx="4" fill="#1d1708" opacity=".88"/><text x="${x}" y="${y+16}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">${f0(n)}</text></g>`;
  for(const k in G.armies){const A=G.armies[k];const c=C(A.loc);o+=army(c.x-44,c.y-10,KC(k),tot(A.u),false)}
  if(tot(G.army.u)){const c=C(G.army.loc);o+=army(c.x+46,c.y-10,KC(myK()),tot(G.army.u),true)}
  o+=ship('M28 600V60',70,0)+ship('M140 14H960',90,-30)+ship('M990 620Q1000 560 996 470',40,-10);
  o+=compass(62,580)+`<g transform="translate(205 616)"><rect x="-80" y="-20" width="160" height="27" rx="4" fill="#f3e7c8" stroke="#5a3a1c" stroke-width="1.5"/><text y="-1" text-anchor="middle" class="mlbl">Diyar · ${yearOf(G.turn)}</text></g>`;
  o+=`<rect width="1000" height="640" fill="url(#vig)" pointer-events="none"/><rect width="1000" height="640" filter="url(#f-grain)" opacity=".5" pointer-events="none"/><rect x="4" y="4" width="992" height="632" fill="none" stroke="#5a3a1c" stroke-width="6" pointer-events="none"/><rect x="11" y="11" width="978" height="618" fill="none" stroke="#e0c88a" stroke-width="1.2" pointer-events="none"/>`;
  $('vdiyar').innerHTML='<div class="mapw">'+o+`</svg></div><div class="legend">${[...REALMS.filter(k=>G.kings[k]),'mavikiyi','tashan',...(G.indep?['oyuncu']:[])].map(k=>`<span><b class="lgem" style="background:${KC(k)}">${ic(KING[k].em)}</b>${esc(KS(k))}</span>`).join('')}<span>— kesik kırmızı: savaştaki yol</span></div>`}

/* ---------- paneller ---------- */
const TABS=[['sec','Seçim'],['yapi','Yapılar'],['halk','Halk'],['pazar','Pazar'],['ordu','Ordu'],['dip','Diplomasi'],['hane','Hanedan'],['gun','Günlük']];
function renderTabs(){$('tabs').innerHTML=TABS.map(([k,n])=>`<button role="tab" aria-selected="${U.tab===k}" data-tab="${k}">${k==='sec'?(U.view==='sehir'?'Bina':'Şehir'):n}${k==='ordu'&&(G.army.siege||besiegedHome())?' ⚔':''}${k==='dip'&&!G.indep&&G.court&&G.court.motion&&!G.court.motion.my?' <span class="badge" title="Divanda oy bekleniyor">!</span>':''}</button>`).join('')}
function renderPane(){const f={sec:U.view==='sehir'?paneBina:paneCity,yapi:paneYapi,halk:paneHalk,pazar:panePazar,ordu:paneOrdu,dip:paneDip,hane:paneHane,gun:paneGun}[U.tab];$('pane').innerHTML=tipHTML(U.tab)+f()+econExtra(U.tab)}
function paneBina(){const pc=G.pc;
  if(U.plot==='sur'){const wl=pc.walls;return`<div class="pn" style="--cat:${CATC.mil}"><div class="bhd"><div class="seal">${ic('stone-wall')}</div><div><h2>Surlar · ${wl}. seviye</h2><div class="sub">${BLD.sur.d}</div></div></div>
    <div class="kv" style="margin-top:10px"><span>Kuşatmada</span><b>Düşman ilerlemesi her tur ~${f0(wl*2.5+wl*4)} puan yavaşlar</b><span>Gözcü kulesi</span><b>${lvlSum('kule')?'var: savunma artar':'yok'}</b></div>
    ${wl<3?`<div class="row"><button class="pri" data-act="wall" ${canPay(wallCost())?'':'disabled'}>Surları yükselt</button><span class="cost">${costHTML(wallCost())}</span></div>`:'<p class="sub">Surlar en yüksek seviyede.</p>'}</div>`}
  const p=pc.plots[U.plot];if(!p)return'';
  if(!p.b){const opts=Object.keys(BLD).filter(b=>BLD[b].slot===p.slot);
    return`<div class="pn"><h2>Boş ${p.slot==='ic'?'arsa':SLOTN[p.slot]}</h2><div class="sub">Buraya ne kurulsun? ${p.slot!=='ic'?'Sur dışındaki işler kuşatmada durur.':''}</div><div class="bl" style="margin-top:10px">${opts.map(b=>{const B=BLD[b],c=bCost(b,1),why=canBuild(p.i,b);
      return`<button data-act="build" data-b="${b}" ${why?'disabled':''} style="--cat:${CATC[B.cat]}" title="${why||''}">${thumb(b,1,"thumb s")}<span><b>${B.ad}</b><small>${B.d}</small><small>${wkTxt(B)}${ioTxt(B)}</small></span><span class="cost">${costHTML(c)}</span></button>`}).join('')}</div></div>`}
  const B=BLD[p.b],est=plotEst(p),uc=p.lvl<B.max?upgradeCost(p.i):null;let h=`<div class="pn" style="--cat:${CATC[B.cat]}"><div class="bhd">${thumb(p.b,p.lvl,"thumb l")}<div><h2>${B.ad} · ${p.lvl}. seviye</h2><div class="sub">${B.d}</div></div></div>`;
  const chain={degirmen:['wheat','windmill','flour'],firin:['flour','bread','person'],biraevi:['wheat','beer-stein','farmer'],demirci:['ore','anvil','ancient-sword'],dokumaci:['wool','spinning-wheel','rolled-cloth'],tarla:['wheat','windmill','bread'],agil:['sheep','spinning-wheel','rolled-cloth'],maden:['mining','anvil','ancient-sword']}[p.b];
  if(chain)h+=`<h3>Üretim zinciri</h3><div class="chain">${chain.map((x,j)=>`${j?'<span class="ar">➜</span>':''}<span class="seal s" style="--cat:${CATC[B.cat]}">${ic(x)}</span>`).join('')}</div>`;
  if(p.b==='konak')h+=`<h3>Konak</h3><div class="kv"><span>Vergi geliri</span><b class="up">+${f0(taxOf())} / tur</b><span>Yer</span><b>${f0(housing())} kişi</b><span>Soylular</span><b>${f0(pc.pop.soylu)}</b></div><p class="sub">Vergi oranını Halk sekmesinden değiştirebilirsin.</p>`;
  if(est&&(Object.keys(B.out).length||Object.keys(B.in).length)){h+=`<h3>Bu tur (${MEVSIM[seasonOf(G.turn)]})</h3><div class="kv">${Object.keys(est.i).length?`<span>Tüketir</span><b>${Object.entries(est.i).map(([g,v])=>`${ic(GOODS[g].i)} ${f0(v)} ${GOODS[g].ad.toLowerCase()}`).join(' · ')}</b>`:''}<span>Üretir</span><b class="up">${Object.entries(est.o).map(([g,v])=>`${ic(GOODS[g].i)} +${f0(v)} ${GOODS[g].ad.toLowerCase()}`).join(' · ')}</b>`;
    for(const c in B.w)h+=`<span>Çalışan</span><b class="${est.st<.7?'dn':''}">${f0(Math.min(pc.pop[c],B.w[c]*p.lvl))} / ${f0(B.w[c]*p.lvl)} ${CLS[c].ad.toLowerCase()} (%${f0(est.st*100)})</b>`;
    h+='</div>';if(est.st<.7)h+=`<div class="warn-line">İşçi yetmiyor: ${Object.keys(B.w).map(c=>CLS[c].ad.toLowerCase()).join(', ')} az. ${Object.keys(B.w)[0]==='koylu'?'Nüfusu artır (ev, yiyecek).':'Köylüler zamanla bu işe geçer; memnuniyetleri yüksek olmalı.'}</div>`}
  h+=`<div class="row">${uc?`<button class="pri" data-act="upg" ${canUpgrade(p.i)?'disabled':''}>Geliştir → ${p.lvl+1}</button><span class="cost">${costHTML(uc)}</span>`:'<span class="sub">En yüksek seviye.</span>'}${p.b!=='konak'?'<button class="sm" data-act="demo">Yık</button>':''}</div></div>`;return h}
const wkTxt=B=>Object.entries(B.w).map(([c,n])=>`${n} ${CLS[c].ad.toLowerCase()} · `).join('');
const ioTxt=B=>`${Object.entries(B.in).map(([g,v])=>`${v} ${GOODS[g].ad.toLowerCase()}`).join(' + ')}${Object.keys(B.in).length?' → ':''}${Object.entries(B.out).map(([g,v])=>`${v} ${GOODS[g].ad.toLowerCase()}`).join(', ')}`;
function paneHalk(){const pc=G.pc,J=jobs(),lf=pc.last,need=needsOf(),food=pc.stock.ekmek+pc.stock.balik;
  let h=`<div class="pn"><h2>Halk</h2><div class="sub">Nüfus ${f0(popTot())} / ${f0(housing())} yer · İstikrar %${f0(stability())}</div>`;
  h+=CK2.map(c=>{const C2=CLS[c],s=pc.sat[c];const needs=[['bread','Yemek',lf?lf.f:1],...Object.keys(C2.needs).map(g=>[GOODS[g].i,GOODS[g].ad,lf?(lf.met[g]??1):1])];if(c==='din')needs.push(['church','Kilise',lvlSum('kilise')?1:0]);if(c==='soylu')needs.push(['scroll-unfurled','Meclis',pc.meclis?1:0]);if(c==='zanaat'&&pc.lonca)needs.push(['hammer-nails','Lonca',1]);
    return`<div class="cls" title="${C2.d}">${ic(C2.i)}<span><b>${C2.ad}</b> · ${f0(pc.pop[c])}${J[c]?` <span class="sub">(iş ${f0(J[c])})</span>`:''}</span><span class="need">${needs.map(([i,n,m])=>`<span class="${m>=.95?'ok':m>=.5?'mid':'no'}">${ic(i)} ${n}</span>`).join('')}</span><span></span><div class="meter"><i style="width:${s}%;background:${s>=60?'var(--good)':s>=40?'var(--gold)':'var(--bad)'}"></i></div></div>`}).join('');
  const idle=idleKoylu();
  h+=`<h3>Vergi</h3><div class="seg" role="group" aria-label="Vergi oranı">${['Düşük','Orta','Yüksek'].map((n,i)=>`<button data-act="tax" data-v="${i}" aria-pressed="${pc.tax===i}">${n}</button>`).join('')}</div><p class="sub">Düşük: köylü, zanaatkâr ve tüccar +12, gelir −%35. Yüksek: onlar −16, gelir +%35. Şu an vergi ${f0(taxOf())}/tur.</p>`;
  h+=`<h3>Yiyecek</h3><div class="kv"><span>Stok</span><b>${f0(food)} (ekmek ${f0(pc.stock.ekmek)}, balık ${f0(pc.stock.balik)})</b><span>İhtiyaç</span><b>${f0(need.food)} / tur (ordu dahil)</b>${lf?`<span>Son tur üretim</span><b>${f0((lf.out.ekmek||0)+(lf.out.balik||0))}</b>`:''}<span>Depo sınırı</span><b>${f0(storeCap())} her mal için</b></div>`;
  {const pr1=produce(true),fn=(pr1.out.ekmek||0)+(pr1.out.balik||0)-need.food;if(fn<0&&food+fn*2<0)h+=`<div class="warn-line">Bu gidişle yiyecek iki turdan az yetiyor (${sg(fn)}/tur). Fırın ve değirmeni büyüt, tarla ya da balıkçı ekle, ya da Pazar’dan ekmek al.</div>`}
  if(idle>60)h+=`<div class="good-line">${f0(idle)} köylü işsiz: yeni tarla, maden, oduncu açabilir ya da asker yazabilirsin.</div>`;
  if(housing()-popTot()<20)h+=`<div class="warn-line">Şehir dolu: nüfus artmıyor. Evleri geliştir ya da yeni ev kur.</div>`;
  return h+'</div>'}
function panePazar(){const ms=markets(),pc=G.pc;const lf=pc.last;
  let h=`<div class="pn"><h2>Pazar</h2><div class="sub">Kervan kapasitesi bu tur: <b>${f0(G.tradeLeft)}</b> / ${f0(tradeCap())} birim · ${ms.length} şehre ulaşıyorsun.${besiegedHome()?' <b class="dn">Kuşatma altındasın: ticaret yok.</b>':''}</div>`;
  h+=`<div class="scroll"><table class="tbl"><thead><tr><th>Mal</th><th>Stok</th><th>Sat</th><th>Al</th><th title="Her tur sonunda kervanlar bu hedef stoğa göre alıp satar">Otomatik <small class="sub">(hedef ${pc.keep})</small></th></tr></thead><tbody>`;
  for(const g of GK){const s=bestSell(g),b=bestBuy(g),st=pc.stock[g],d=lf?((lf.out[g]||0)-(lf.inn[g]||0)-(g in(lf.need||{})?lf.need[g]*(lf.met[g]??1):0)-(FOODS.includes(g)?0:0)):0;
    h+=`<tr><td>${ic(GOODS[g].i)} ${GOODS[g].ad}</td><td class="n">${f0(st)}${lf&&Math.abs(d)>=1?` <span class="${d>=0?'up':'dn'}" style="font-size:12px">${sg(d)}</span>`:''}</td>
      <td>${s?`<button class="sm" data-act="sell" data-g="${g}" data-q="10" ${st<5||G.tradeLeft<5?'disabled':''} title="${esc(s.m.c.name)}" aria-label="10 ${GOODS[g].ad} sat, birimi ${f1(s.p)} altın, ${esc(s.m.c.name)}">Sat ${f1(s.p)}<small>${esc(s.m.c.name)}</small></button>`:'—'}</td>
      <td>${b?`<button class="sm" data-act="buy" data-g="${g}" data-q="10" ${pc.gold<b.p*10||G.tradeLeft<5?'disabled':''} title="${esc(b.m.c.name)}" aria-label="10 ${GOODS[g].ad} al, birimi ${f1(b.p)} altın, ${esc(b.m.c.name)}">Al ${f1(b.p)}<small>${esc(b.m.c.name)}</small></button>`:'—'}</td>
      <td class="autoc"><label title="Hedef stoğun üstünü her tur sat"><input type="checkbox" data-act="auto" data-g="${g}" ${pc.autoSell[g]?'checked':''}>sat</label><label title="Hedef stoğa kadar her tur al"><input type="checkbox" data-act="autob" data-g="${g}" ${(pc.autoBuy||{})[g]?'checked':''}>al</label></td></tr>`}
  h+=`</tbody></table></div><p class="sub">Düğmeler 10 birim alır ya da satar; her işlemde fiyat biraz değişir. Gümrük: kendi krallığında %4, serbest şehirlerde %8, yabancı krallıkta %14; ticaret anlaşması %7 düşürür. Uzak şehirler her yol için %4 daha az öder.</p>
    ${pc.lastAuto&&pc.lastAuto.t===G.turn-1&&(pc.lastAuto.sq||pc.lastAuto.bq)?`<div class="good-line">Geçen tur kervanlar: ${pc.lastAuto.sq} birim sattı (+${f0(pc.lastAuto.sold)}), ${pc.lastAuto.bq} birim aldı (−${f0(pc.lastAuto.spent)}).</div>`:''}<p class="sub">Otomatik işlemler tur sonunda, o turda kullanmadığın kervan kapasitesiyle yapılır. Alımda hazinede en az 60 altın bırakılır.</p><div class="row"><span class="sub">Hedef stok (bunun üstü satılır, altı alınır):</span><div class="seg">${[30,60,120].map(v=>`<button data-act="keep" data-v="${v}" aria-pressed="${pc.keep===v}">${v}</button>`).join('')}</div></div></div>`;
  return h}
function armyTxt(u){return UT.filter(t=>u[t]).map(t=>`${f0(u[t])} ${UNIT[t].ad.toLowerCase()}`).join(', ')||'yok'}
function paneOrdu(){const a=G.army,pc=G.pc,sieger=Object.keys(G.armies).find(k=>G.armies[k].siege&&G.armies[k].siege.city===0);
  let h=`<div class="pn"><h2>Ordu</h2><div class="kv"><span>Asker</span><b>${f0(tot(a.u))} · güç ${f0(apow(a.u))}</b><span>Konum</span><b>${esc(C(a.loc).name)}${a.path&&a.path.length?` → ${esc(C(a.path[a.path.length-1]).name)} (${a.path.length} tur)`:''}</b><span>Bakım</span><b class="dn">−${f1(armyUpkeep())} altın, ${f0(tot(a.u)/10)} yiyecek / tur</b><span>Savaş becerisi</span><b>${G.P.sk.sav} (güç %${sg(skillM('sav')*4)})</b></div>`;
  if(sieger){h+=`<div class="warn-line">Blackwater ${esc(KS(sieger))} kuşatmasında (%${f0(G.armies[sieger].siege.prog)}). Düşman: ${f0(tot(G.armies[sieger].u))} asker.</div>${a.loc===0?`<div class="row"><button class="pri" data-act="sally">Kuşatmayı kırmak için saldır</button></div>`:'<p class="sub">Ordunu eve döndür!</p>'}`}
  if(a.siege)h+=siegeHTML();
  h+=genHTML();
  h+=`<h3>Birlikler</h3>${UT.map(t=>{const U2=UNIT[t],why10=canRecruit(t,10);return`<div class="ucard">${ic(U2.i)}<span><b>${U2.ad}</b> · ${f0(a.u[t])}<br><small class="sub">${U2.d}</small></span><span class="row" style="margin:0;gap:4px;justify-content:flex-end"><button class="sm" data-act="rec" data-t="${t}" data-n="10" ${why10?'disabled':''} title="${why10||''}">+10</button><button class="sm" data-act="dis" data-t="${t}" data-n="10" ${a.u[t]<10?'disabled':''}>−10</button></span><span></span>${why10?`<small class="dn" style="grid-column:2/4">${esc(why10)}</small>`:''}<span class="cost" style="justify-content:flex-start">10 asker: ${costHTML(Object.fromEntries(Object.entries(U2.cost)))} · bakım ${f1(U2.up*10)}/tur</span></div>`}).join('')}
    <p class="sub">Bu tur yazılabilecek: ${f0(recruitLeft())} asker · İşsiz köylü: ${f0(idleKoylu())}. Asker yazmak köylü nüfusunu azaltır.</p>`;
  if(a.loc!==0||a.path.length)h+=`<div class="row"><button data-act="march" data-c="0">Ordu eve dönsün</button></div>`;
  h+=`<p class="sub">Ordunu yürütmek için Diyar haritasında bir şehre tıkla.</p></div>`;
  const ws=G.wars.filter(w=>w.A.includes(myK())||w.D.includes(myK()));
  h+=`<div class="pn"><h2>Savaşlar</h2>${ws.length?ws.map(warCard).join(''):'<p class="sub">Barış içindesin.</p>'}</div>`;
  return h}
function warCard(w){warInit(w);const ms=warSide(w,myK()),es=ms==='A'?'D':'A',s=scoreMine(w),lead=w[ms][0]==='oyuncu',g=w.goal!=null?C(w.goal):null,age=G.turn-w.start,rgn=regentMe()&&w[ms][0]===G.liege;
  const gk=g?(g.lord==='p'?myK():g.k):null,gHeld=g?(warSide(w,gk)===ms?'bizde':'düşmanda'):'';
  const ex=(v,c)=>`<span><div class="meter"><i style="width:${clamp(v,0,100)}%;background:${c}"></i></div><small class="sub">${f0(v)} / 100</small></span>`;
  let h=`<div class="war"><div class="wh"><b>${w[es].map(x=>esc(KS(x))).join(', ')}</b> ile savaş<span class="sub"> · ${Math.floor(age/4)} yıl ${age%4} mevsim · ${esc(w.why||'')}</span></div>
   <div class="sbar" title="Savaş skoru"><span class="l">${esc(KS(w[es][0]))}</span><div class="trk"><i style="${s>=0?`left:50%;width:${Math.min(50,s/2)}%;background:var(--good)`:`right:50%;width:${Math.min(50,-s/2)}%;background:var(--bad)`}"></i><b style="left:${clamp(50+s/2,3,97)}%">${sg(s)}</b></div><span class="r">Sen</span></div>
   <div class="kv"><span>Savaş hedefi</span><b>${g?`${esc(g.name)} (${gHeld})`:'—'}</b><span>Bizim yorgunluk</span>${ex(w.ex[ms],'var(--gold)')}<span>Onların yorgunluğu</span>${ex(w.ex[es],'var(--bad)')}<span>Senin katkın</span><b>${f0(w.contrib||0)} puan · ${w.wins||0} zafer</b></div>
   <details><summary>Barış ne zaman olur?</summary><ul>${peaceForecast(w).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="sub">Zaferler, kuşatmalar ve ele geçen şehirler skoru yükseltir; kaybeden taraf yorulur. Hedef şehri tutan taraf her tur skor kazanır.</p></details>`;
  if(lead||rgn){const lo=G.lords[G.kings[w[es][0]]];if(lo)h+=`<div class="row"><button class="sm pri" data-act="ptable" data-w="${w.id}">Barış masası (temel şans %${f0(peaceVal(w,{city:null,mine:null,gold:0,truce:16}).ch)})</button>${lead&&G.indep?Object.values(G.lords).filter(a=>a.king&&a.ally&&!w.A.includes(a.k)&&!w.D.includes(a.k)).map(a=>`<button class="sm" data-act="callally" data-l="${a.id}" data-w="${w.id}" ${(a.callT||-99)+4>G.turn?'disabled':''}>${esc(KS(a.k))} müttefikini çağır %${callChance(a,w)}</button>`).join(''):''}${rgn?'<span class="sub">Naip olarak barışa sen karar verirsin.</span>':''}</div>`}
  else if(!G.indep&&kingLo()){const a=urgePeaceChance(w),cd=(G.court.peaceAsk||-99)+4>G.turn;h+=`<p class="sub">Bu savaşı Kral ${esc(kingLo().name)} yönetiyor. Katkın büyüdükçe zaferden payın (altın, ün, tımar) artar.</p><div class="row"><button class="sm" data-act="urge" data-w="${w.id}" ${cd?'disabled':''}>Krala barış tavsiye et (%${a.ch})</button>${cd?'<span class="sub">Kral yakın zamanda dinledi.</span>':''}</div>`}
  return h+'</div>'}
function lordFlags(lo){const ct=G.court||{seats:{}},seat=Object.keys(ct.seats||{}).find(k=>ct.seats[k]===lo.id);
  return[lo.king?`<span class="tag">Kral${lo.age<16?' (çocuk)':''}</span>`:'',seat?`<span class="tag">${SEATS[seat].ad}</span>`:'',ct.rival===lo.id?'<span class="tag" style="background:#6a2a5a">Rakip</span>':'',lo.treaty?'<span class="tag">Anlaşma</span>':'',lo.married?'<span class="tag">Akraba</span>':'',lo.ally?'<span class="tag">Müttefik</span>':'',isEnemy(myK(),lo.k)?'<span class="tag" style="background:#5a2418">Düşman</span>':'',G.court&&G.court.faction&&G.court.faction.members.includes(lo.id)?'<span class="tag" style="background:#4a3a14">Hizip</span>':''].join('')}
function accHTML(a){return`<div class="acc">${a.why.map(([t,v])=>`<div><span>${t}</span><span class="${v>=0?'up':'dn'}">${sg(v)}</span></div>`).join('')}<div class="t"><span>Kabul şansı</span><span>%${f0(a.ch)}</span></div></div>`}
function lordRow(lo,loy){return`<button class="lord${U.lord===lo.id?' sel':''}" data-act="sell2" data-l="${lo.id}"><span class="dot" style="background:${KC(C(lo.city).k)};width:18px;height:18px"></span><span><b>${esc(lo.name)}</b> <small class="sub">${esc(C(lo.city).name)} · ${lo.age} yaş${loy?` · krala sadakat %${f0(lo.loy??55)}`:''}</small>${lordFlags(lo)}</span><span class="${lo.op>=0?'up':'dn'}" title="Sana görüşü">${f0(lo.op)}</span></button>${U.lord===lo.id?lordActs(lo):''}`}
function paneDip(){courtSync();const ct=G.court,king=!G.indep&&kingLo();let h='<div class="pn"><h2>Diplomasi</h2><nav class="jump">'+[['dj-realm',G.indep?'Krallığın':'Krallık lordları'],['dj-lord','Yabancı lordlar'],['dj-news','Haberler']].map(([i,t])=>`<button class="sm" data-jump="${i}">${t} ↓</button>`).join('')+'</nav>'+trustHTML();
  if(king){const heir=king.kids.find(k=>k.heir)||king.kids.slice().sort((a,b)=>b.age-a.age)[0],rg=ct.regency,al=avgLoy(G.liege);
    h+=`<div class="bhd"><div class="seal" style="--cat:${KC(G.liege)}">${ic('throne-king')}</div><div><h3 style="margin:0">Kral ${esc(king.name)} <span class="sub">(${king.age})</span></h3><div class="sub">${esc(KN(G.liege))} · ${king.tr.map(t=>TRAITS[t]?TRAITS[t].ad:t).join(', ')}${heir?` · varis ${esc(heir.name)} (${heir.age})`:''}</div></div></div>
     <div class="kv" style="margin-top:8px"><span>Sana görüşü</span><span>${opBar(king.op)} <b class="${king.op>=0?'up':'dn'}">${f0(king.op)}</b></span><span>Krallığın istikrarı</span><span><div class="meter"><i style="width:${al}%;background:${al>=50?'var(--good)':al>=38?'var(--gold)':'var(--bad)'}"></i></div><small class="sub">lordların ortalama sadakati %${f0(al)}</small></span>
     <span>Vergin</span><b>${tribute()?`${f1(tribute())}/tur`:'yok'}${law('vergi')!==.1?` (yasa: ${pct(law('vergi'))})`:''}${G.tribEx>G.turn?' (imtiyaz)':''}${seatOf()==='sansolye'?' (şansölye: yarı)':''}</b><span>Taht hakkın</span><b>${G.claims[G.liege]?'var':'yok'}</b>${rg?`<span>Naip</span><b>${rg.regent==='p'?'Sen':esc(G.lords[rg.regent]?.name||'—')} · ${Math.max(0,rg.until-G.turn)} tur kaldı</b>`:''}</div>
     ${king.mem&&king.mem.length?`<div class="mem">${king.mem.slice(0,4).map(m=>`<span class="${m.v>=0?'up':'dn'}">${sg(m.v)} ${esc(m.txt)}</span>`).join('')}</div>`:''}
     <div class="row"><button class="sm" data-act="dip" data-k="exempt" data-l="${king.id}">Vergi muafiyeti iste (%${f0(accept('exempt',king).ch)})</button><button class="sm warn" data-act="indep">Bağımsızlık ilan et</button>${regentMe()?'<button class="sm warn" data-act="usurp">Tahtı gasp et</button>':''}</div>`;
    /* divan */
    const canAsk=!seatOf()&&(ct.seatAsk||-99)+6<=G.turn,sa=courtAccept('seat');
    h+=`<h3>Kralın divanı</h3><table class="tbl dv"><tbody>${Object.keys(SEATS).map(s=>{const v=ct.seats[s],who=v==='p'?'<b class="up">Sen</b>':v&&G.lords[v]?esc(G.lords[v].name):'<i class="sub">boş</i>';
      return`<tr><td>${ic(SEATS[s].i)} <b>${SEATS[s].ad}</b><br><small class="sub">${SEATS[s].d}</small></td><td>${who}</td><td>${canAsk&&v!=='p'?`<button class="sm" data-act="court" data-k="seat" data-x="${s}">İste %${sa.ch}</button>`:v==='p'?'':`<small class="sub">${seatOf()?'Zaten bir koltuğun var':`${(ct.seatAsk||-99)+6-G.turn} tur sonra isteyebilirsin`}</small>`}</td></tr>`}).join('')}</tbody></table>
     ${seatOf()?`<p class="good-line">${SEATS[seatOf()].ad}sın. Kralın görüşü 5’in altına düşerse koltuğu kaybedersin.</p>`:`<p class="sub">Divan koltuğu: ün, kralın görüşü ve diplomasiyle kazanılır. Boş koltuk için kral da seni çağırabilir.</p>`}`;
    h+=motionHTML()+lawsHTML();
    /* rakip */
    const rv=rivalLo();if(rv){const sc=courtAccept('scheme'),rc=courtAccept('reconcile');h+=`<h3>Rakibin</h3><div class="kv"><span>${esc(rv.name)}</span><b>${esc(C(rv.city).name)} · sana görüşü <span class="dn">${f0(rv.op)}</span> · ün ${f0(rv.un)}</b></div><p class="sub">Rakibin sarayda iftira atar, arazine göz diker, düelloya çağırır.</p>
      <div class="row"><button class="sm" data-act="court" data-k="scheme" ${G.pc.gold<60?'disabled':''}>Entrika çevir (60 altın, %${sc.ch})</button><button class="sm" data-act="court" data-k="reconcile">Uzlaşma öner (%${rc.ch})</button></div>`}
    /* hizip */
    const f=ct.faction;h+=`<h3>Hizipler</h3>`;
    if(f){const fp=factionPow(),kp=kingPow(),r=clamp(fp/Math.max(1,kp)*100,0,150);h+=`<div class="kv"><span>Amaç</span><b>${f.goal==='taht'?'Kralı tahttan indirmek':'Vergileri düşürmek'}</b><span>Üyeler</span><b>${f.members.map(id=>esc(G.lords[id]?.name||'')).join(', ')||'—'}${f.me?' + sen':''}</b><span>Güç / kral</span><span><div class="meter"><i style="width:${Math.min(100,r/1.5*1)}%;background:${r>=75?'var(--good)':'var(--gold)'}"></i></div><small class="sub">%${f0(r)} · %75’e ulaşınca ültimatom verilir</small></span></div>
      <div class="row">${f.me?`<button class="sm" data-act="court" data-k="leave">Hizipten ayrıl</button>`:`<button class="sm warn" data-act="join">Hizbe katıl</button>`}</div>`}
    else{const fa=courtAccept('faction');h+=`<p class="sub">Krallıkta örgütlü bir hizip yok. Lordların sadakati düşükse sen bir hizip kurabilirsin.</p><div class="row"><button class="sm" data-act="court" data-k="faction" data-x="vergi">Vergi hizbi kur (%${fa.ch})</button>${G.claims[G.liege]?`<button class="sm warn" data-act="court" data-k="faction" data-x="taht">Taht hizbi kur (%${fa.ch})</button>`:''}</div>`}
    h+=`<h3 id="dj-realm">${esc(KS(G.liege))} lordları</h3>${realmLords().map(lo=>lordRow(lo,true)).join('')||'<p class="sub">Başka lord yok.</p>'}`}
  else h+=`<p>${G.kingTitle?`Sen ${esc(KN('oyuncu'))} hükümdarısın.`:'Bağımsızsın; kimseye vergi ödemiyorsun.'}</p>${kingHTML()}${realmLords('oyuncu').length?`<h3>Vasallarınla diplomasi</h3>${realmLords('oyuncu').map(lo=>lordRow(lo,false)).join('')}`:''}`;
  const others=Object.values(G.lords).filter(lo=>lo.king||(C(lo.city).k!==myK())).sort((a,b)=>(b.king?1:0)-(a.king?1:0)||b.op-a.op);
  h+=`<h3 id="dj-lord">Yabancı hükümdarlar ve lordlar</h3>${others.map(lo=>lordRow(lo,!lo.king)).join('')}`+newsHTML()+'</div>';return h}
function lordActs(lo){const kid=G.P.kids.find(k=>!k.spouse&&k.age>=14),their=kid&&lo.kids.find(k=>!k.spouse&&k.age>=14&&fem(k.name)!==fem(kid.name)),gc=giftCost(lo),en=isEnemy(myK(),lo.k);
  let h=`<div style="padding:4px 8px 10px">${lo.mem&&lo.mem.length?`<div class="mem"><small class="sub">Hatırladıkları:</small>${lo.mem.map(m=>`<span class="${m.v>=0?'up':'dn'}">${sg(m.v)} ${esc(m.txt)}</span>`).join('')}</div>`:''}<div class="sub">${lo.tr.map(t=>TRAITS[t]?TRAITS[t].ad:t).join(', ')} · Ün ${f0(lo.un)} · ${esc(KN(lo.k))}${their?` · Evlenebilir çocuğu: ${esc(their.name)} (${their.age})`:''}</div><div class="row">`;
  h+=`<button class="sm" data-act="dip" data-k="gift" data-l="${lo.id}" ${G.pc.gold<gc||en?'disabled':''}>Hediye (${gc} altın)</button>`;
  if(!lo.treaty)h+=`<button class="sm" data-act="dip" data-k="treaty" data-l="${lo.id}" ${en?'disabled':''}>Ticaret anlaşması %${f0(accept('treaty',lo).ch)}</button>`;
  if(kid&&their)h+=`<button class="sm" data-act="dip" data-k="marry" data-l="${lo.id}" ${en?'disabled':''}>${esc(kid.name)} için evlilik %${f0(accept('marry',lo).ch)}</button>`;
  if(lo.king&&G.indep&&!lo.ally)h+=`<button class="sm" data-act="dip" data-k="ally" data-l="${lo.id}">İttifak %${f0(accept('ally',lo).ch)}</button>`;
  if(!lo.king&&G.indep&&!en)h+=`<button class="sm" data-act="dip" data-k="tribute" data-l="${lo.id}">Haraç iste %${f0(accept('tribute',lo).ch)}</button>`;
  if(lo.king&&!G.indep&&lo.k!==G.liege&&!KING[lo.k].free)h+=`<button class="sm" data-act="dip" data-k="switch" data-l="${lo.id}">Bu krala biat et %${f0(accept('switch',lo).ch)}</button>`;
  if(G.indep&&lo.king&&!en)h+=`<button class="sm warn" data-act="war" data-l="${lo.id}">Savaş ilan et</button>`;
  if(en&&lo.king&&G.wars.some(w=>(w.A[0]==='oyuncu'||w.D[0]==='oyuncu')&&(w.A.includes(lo.k)||w.D.includes(lo.k))))h+=`<button class="sm" data-act="peace" data-l="${lo.id}">Barış öner %${f0(accept('peace',lo).ch)}</button>`;
  h+=`</div>${intrLordHTML(lo)}${accHTML(accept(kid&&their?'marry':'treaty',lo))}</div>`;return h}
function paneHane(){const P=G.P,n=myCities().length;
  let h=`<div class="pn"><div class="bhd"><div class="seal" style="--cat:${KC(myK())}">${ic(G.kingTitle?'crown':'throne-king')}</div><div><h2>${title()} ${esc(P.name)}</h2><div class="sub">${P.age} yaşında · ${P.tr.map(t=>`<span title="${TRAITS[t].d}">${TRAITS[t].ad}</span>`).join(', ')} · Ün ${f0(G.un)}</div></div></div><h3>Beceriler</h3>`;
  h+=Object.keys(SKN).map(k=>`<div class="sk">${ic(SKI[k])}<span><b>${SKN[k]}</b> ${P.sk[k]}</span><span class="sub">${P.xp[k]}/100</span><span></span><div class="meter" style="grid-column:2/4"><i style="width:${P.xp[k]}%;background:var(--gold)"></i></div></div>`).join('');
  h+=`<p class="sub">Yönetim üretimi ve vergiyi, Diplomasi anlaşmaları, Savaş ordunu, Ticaret kervanları ve fiyatları iyileştirir. Yaptıkça gelişirler.</p>`;
  h+=`<h3>Aile</h3><div class="kv"><span>Eş</span><b>${P.spouse?`${esc(P.spouse.name)} (${P.spouse.age})`:'yok'}</b>${P.kids.map((k,i)=>`<span>${i===0?'Varis':'Çocuk'}</span><b>${esc(k.name)} (${k.age})${k.edu?` · ${SKN[k.edu]} eğitimi`:''}${k.spouse?` · eşi ${esc(k.spouse)}`:k.age<14?` · ${14-k.age} yıl sonra evlendirilebilir`:' · evlenebilir: Diplomasi’de evlenebilir çocuğu olan bir lorda dokun'}</b>`).join('')}</div>`;
  if(!P.kids.length)h+=`<div class="warn-line">Varisin yok! Ölürsen hanedan söner.</div>`;
  const cl=Object.keys(G.claims).filter(k=>G.claims[k]);if(cl.length)h+=`<div class="good-line">Taht hakkın var: ${cl.map(k=>esc(KN(k))).join(', ')}. Kral yetişkin varis bırakmadan ölürse meclis seni seçebilir.</div>`;
  h+=`<h3>Unvan yolu</h3><div class="kv"><span>Şimdi</span><b>${title()}</b><span>Kont</span><b>${G.un>=150&&n>=2?'✓':`ün 150 ve 2 şehir (şimdi ${f0(G.un)}, ${n}) · ikinci şehri fetihle ya da bir lordun tımarını satın alarak edinebilirsin`}</b><span>Dük</span><b>${G.un>=300&&n>=3?'✓':'ün 300 ve 3 şehir'}</b><span>Kral</span><b>${G.kingTitle?'✓':`meclis seçimi ya da bağımsızken 5 şehir (vasallar dahil, şimdi ${realmSize()}), ün 350, 300 altın`}</b></div>`;
  if(!G.kingTitle&&G.indep)h+=`<div class="row"><button class="pri" data-act="crown" ${realmSize()>=5&&G.un>=350&&G.pc.gold>=300?'':'disabled'}>Taç giy</button></div>`;
  h+=`<h3>Şehirlerin</h3>${myCities().map(c=>`<div>${esc(c.name)} <span class="sub">· ${f0(c.id===0?popTot():c.pop)} nüfus${c.id?` · gelir ~${f0(c.pop*.03+Object.entries(c.prod).reduce((a,[g,v])=>a+v*GOODS[g].p*.35,0))}/tur`:''}</span></div>`).join('')}`;
  return h+goalsHTML()+'</div>'}
function paneGun(){return`<div class="pn"><h2>Günlük</h2><div class="log">${G.log.map(x=>`<div class="${x.c==='r'?'dn':x.c==='g'?'up':''}"><small>${dateTxt(x.t)}</small>${esc(x.txt)}</div>`).join('')}</div></div>`}
function paneCity(){const c=C(U.city);if(!c)return'';const mine=c.lord==='p',lo=G.lords[c.lord],d=hops(0)[c.id],m=markets().find(x=>x.c.id===c.id),en=isEnemy(myK(),c.k);
  let h=`<div class="pn"><div class="bhd"><div class="seal" style="--cat:${KC(mine?myK():c.k)}">${ic(c.cap?'castle':KING[c.k].free?'scales':'tower-flag')}</div><div><h2>${esc(c.name)}</h2><div class="sub">${esc(KN(mine?myK():c.k))}${en?' · <b class="dn">düşman</b>':''}</div></div></div>
   <div class="kv" style="margin-top:10px"><span>Hükümdar</span><b>${mine?`${esc(G.P.name)} (sen)`:lo?`${lo.king?'Kral ':''}${esc(lo.name)} · görüşü ${f0(lo.op)}`:'—'}</b><span>Nüfus</span><b>${f0(c.id===0?popTot():c.pop)}</b><span>Sur</span><b>${c.id===0?G.pc.walls:c.walls}</b>${c.id?`<span>Garnizon</span><b>${f0(c.gar)}</b>`:''}<span>Arazi</span><b>${TERR[c.terr].ad}</b><span>Uzaklık</span><b>${d===0?'—':d+' yol'}</b>${Object.keys(c.prod).length?`<span>Üretir</span><b>${Object.keys(c.prod).map(g=>`${ic(GOODS[g].i)} ${GOODS[g].ad}`).join(' · ')}</b>`:''}</div>`;
  if(c.id===0)h+=`<div class="row"><button class="pri" data-act="view" data-v="sehir">Şehre dön</button></div>`;
  for(const k in G.armies){const A=G.armies[k];if(A.loc===c.id)h+=`<p><span class="dot" style="background:${KC(k)}"></span>${esc(KS(k))} ordusu burada: ${f0(tot(A.u))} asker${A.siege?' (kuşatıyor)':''}.</p>`}
  if(c.id!==0){const busy=G.army.siege;h+=`<div class="row"><button class="pri" data-act="march" data-c="${c.id}" ${!tot(G.army.u)?'disabled':''}>${en?'Ordunu yürüt ve kuşat':'Ordunu buraya yürüt'} (${pathTo(G.army.loc,c.id).length} tur)</button>${lo?`<button class="sm" data-act="tolord" data-l="${lo.id}">Diplomasi</button>`:''}</div>${busy?'<p class="sub">Yürürsen mevcut kuşatma kalkar.</p>':''}`}
  if(m){h+=`<h3>Bu pazarın fiyatları</h3><div class="scroll"><table class="tbl"><thead><tr><th>Mal</th><th>Satarsan</th><th>Alırsan</th><th></th></tr></thead><tbody>${GK.map(g=>`<tr><td>${ic(GOODS[g].i)} ${GOODS[g].ad}</td><td class="n">${f1(sellP(m,g))}</td><td class="n">${f1(buyP(m,g))}</td><td><button class="sm" data-act="sell" data-g="${g}" data-q="10" data-c="${c.id}" ${G.pc.stock[g]<5||G.tradeLeft<5?'disabled':''}>Sat</button> <button class="sm" data-act="buy" data-g="${g}" data-q="10" data-c="${c.id}" ${G.tradeLeft<5?'disabled':''}>Al</button></td></tr>`).join('')}</tbody></table></div><p class="sub">Gümrük %${f0(m.t*100)} · ${m.d} yol.</p>`}
  else if(c.id&&!mine)h+=`<p class="sub">${en?'Savaştığın devletle ticaret yapamazsın.':'Bu şehir kervanlarının menzilinde değil (en fazla 3 yol).'}</p>`;
  return h+'</div>'}

/* ---------- tümü ---------- */
function render(){if(!G)return;renderTop();const vw=U.view==='sehir'?'vsehir':'vdiyar',ow=$(vw).querySelector('.mapw'),sl=ow&&ow.dataset.c?ow.scrollLeft:null;if(U.view==='sehir')renderCity();else renderWorld();{const mw=$(vw).querySelector('.mapw');if(mw&&!mw.dataset.c&&mw.scrollWidth>mw.clientWidth){mw.dataset.c=1;mw.scrollLeft=sl!=null?sl:(mw.scrollWidth-mw.clientWidth)/2}}renderTabs();renderPane();
  $('vsehir').hidden=U.view!=='sehir';$('vdiyar').hidden=U.view!=='diyar';document.querySelectorAll('.views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===U.view));
  {const rr=advisor().filter(x=>x.lv==='r').length,b=document.querySelector('.views [data-v=sehir]');b.innerHTML=`Şehir${rr?` <span class="badge">${rr}</span>`:''}`}
  $('vinfo').textContent=U.view==='sehir'?`${MEVSIM[seasonOf(G.turn)]}: tarlalar %${f0(SEASON_YIELD[seasonOf(G.turn)]*(1+modSum('hasat'))*100)} verir${modSum('hasat')<0?' (kuraklık)':''}`:`${G.wars.length?G.wars.length+' savaş sürüyor':'Diyar barış içinde'}`;
  $('turnBtn').disabled=BUSY||G.over}
function report(t0,g0,p0){const items=G.log.filter(x=>x.s!=null&&G.seq0!=null?x.s>G.seq0:x.t>=t0).slice(0,7),dg=G.pc.gold-g0,dp=popTot()-p0;
  $('turnRep').innerHTML=`<button class="x" aria-label="Kapat">×</button><h3>${dateTxt(G.turn)}</h3><p>Hazine <b class="${dg>=0?'up':'dn'}">${sg(dg)}</b> · Nüfus <b class="${dp>=0?'up':'dn'}">${sg(dp)}</b>${atWarAny(myK())?' · <b class="dn">Savaştasın</b>':''}</p>${items.length?`<ul>${items.map(x=>`<li class="${x.c==='r'?'dn':x.c==='g'?'up':''}">${esc(x.txt)}</li>`).join('')}</ul>`:'<p class="sub">Sakin bir mevsim geçti.</p>'}${(()=>{const rr=advisor().filter(x=>x.lv==='r');return rr.length?`<div class="warn-line">${ic('scroll-unfurled')} Kâhya uyarıyor: ${rr.map(x=>esc(x.k)).join(' · ')}</div>`:''})()}`;show('turnRep')}
let ASKRES=null,ASKQ=Promise.resolve();
function ask(t,html,btns){const p=ASKQ.then(()=>ask1(t,html,btns));ASKQ=p.catch(()=>{});return p}
function ask1(t,html,btns){return new Promise(res=>{$('dlgT').textContent=t;$('dlgB').innerHTML=html;
  $('dlgA').innerHTML=btns.map((b,i)=>`<button data-i="${i}" class="${b.pri?'pri':''}" ${b.dis?'disabled':''}>${esc(b.t)}${b.d?`<small>${esc(b.d)}</small>`:''}</button>`).join('');
  ASKRES=v=>{hide('dlg');ASKRES=null;res(v)};$('dlgA').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;ASKRES(btns[+b.dataset.i].v)};show('dlg');setTimeout(()=>{const f=$('dlgA').querySelector('button.pri:not(:disabled)')||$('dlgA').querySelector('button:not(:disabled)');f&&f.focus()},30)})}
function showStart(){const s=loadSave();$('contBox').innerHTML=s&&!s.G.over?`<div class="row"><button class="pri" id="contBtn">Kayıtlı oyuna devam et</button><span class="sub">${esc(s.G.P.name)} · ${dateTxt(s.G.turn)}</span></div>`:'';$('contBox').innerHTML+=bestHTML();
  $('backs').innerHTML=Object.entries(BACK).map(([k,b])=>`<button class="back" data-b="${k}" aria-pressed="${U.back===k}">${ic(b.i)}<h4>${b.ad}</h4><p>${b.d}</p></button>`).join('');show('startOv')}
const UI={ask,runBattle:(bt,auto)=>runBattle(bt,auto),render,showStart,report,busy:b=>{$('turnBtn').disabled=b;$('turnBtn').textContent=b?'Tur işleniyor…':'Turu bitir'},ic};

/* ---------- olaylar ---------- */
function selPlot(i){U.plot=i==='sur'?'sur':+i;U.tab='sec';render()}
$('vsehir').addEventListener('click',e=>{const g=e.target.closest('.plot');if(g){selPlot(g.dataset.p);return}const r=e.target.closest('[data-goto]');if(r){if(r.dataset.gp!=null)U.plot=r.dataset.gp==='sur'?'sur':+r.dataset.gp;U.tab=r.dataset.goto;render();const pn=$('pane');pn&&pn.scrollIntoView({behavior:'smooth',block:'nearest'})}});
$('vdiyar').addEventListener('click',e=>{const g=e.target.closest('.wc');if(g){U.city=+g.dataset.c;U.tab='sec';render()}});
for(const v of ['vsehir','vdiyar'])$(v).addEventListener('keydown',e=>{const rw=e.target.closest('[data-goto]');if(rw&&(e.key==='Enter'||e.key===' ')){e.preventDefault();rw.click();return}const g=e.target.closest('.plot,.wc');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();const sel=g.classList.contains('plot')?`.plot[data-p="${g.dataset.p}"]`:`.wc[data-c="${g.dataset.c}"]`;g.click();const n=document.querySelector(sel);n&&n.focus()}});
document.querySelector('.views').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;U.view=b.dataset.v;if(U.view==='diyar'&&U.tab==='sec'&&U.city==null)U.city=0;render()});
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){U.tab=b.dataset.tab;render()}});
$('pane').addEventListener('change',e=>{const x=e.target;if(x.dataset.act==='auto'){G.pc.autoSell[x.dataset.g]=x.checked;save();render()}if(x.dataset.act==='autob'){G.pc.autoBuy=G.pc.autoBuy||{};G.pc.autoBuy[x.dataset.g]=x.checked;save();render()}});
$('pane').addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled||BUSY||!G||b.tagName==='INPUT')return;const a=b.dataset.act,d=b.dataset;
  const flash=m=>{if(m)log(m)};
  if(a==='build'){build(U.plot,d.b)}
  else if(a==='upg')upgrade(U.plot);
  else if(a==='demo'){const ok=await ask('Binayı yık',`<p>${BLD[G.pc.plots[U.plot].b].ad} yıkılsın mı? Harcanan kaynaklar geri gelmez.</p>`,[{t:'Vazgeç',v:0},{t:'Yık',v:1,pri:1}]);if(ok)demolish(U.plot)}
  else if(a==='wall')upgradeWalls();
  else if(a==='tax')G.pc.tax=+d.v;
  else if(a==='keep')G.pc.keep=+d.v;
  else if(a==='sell'||a==='buy'){const r=trade(d.g,+d.q,d.c!=null?+d.c:null,a==='buy');if(r&&r.done)log(`${a==='sell'?'Satıldı':'Alındı'}: ${r.done} ${GOODS[d.g].ad.toLowerCase()} · ${esc(r.city.name)} · ${sg(r.money)} altın.`,'')}
  else if(a==='rec')recruit(d.t,+d.n);
  else if(a==='dis')disband(d.t,+d.n);
  else if(a==='march'){orderMarch(+d.c);log(`Ordu ${C(+d.c).name} yönüne yürüyor.`)}
  else if(a==='assault'){await assault()}
  else if(a==='lift'){const c=C(G.army.siege.city);c.siege=null;G.army.siege=null;log(`${c.name} kuşatması kaldırıldı.`)}
  else if(a==='sally'){await sallyHome()}
  else if(a==='sell2'){U.lord=U.lord===d.l?null:d.l}
  else if(a==='tolord'){U.lord=d.l;U.tab='dip'}
  else if(a==='view'){U.view=d.v}
  else if(a==='dip'){const lo=G.lords[d.l];if(!lo)return;let extra;if(d.k==='marry')extra=G.P.kids.find(k=>!k.spouse&&k.age>=14);
    if(d.k==='switch'){const ok=await ask('Biat değiştir',`<p>${esc(KN(G.liege))} tacını bırakıp ${esc(KN(lo.k))} tacına bağlanmak istiyorsun. Eski kralın bunu ihanet sayabilir ve savaş açabilir.</p>${accHTML(accept('switch',lo))}`,[{t:'Vazgeç',v:0},{t:'Elçi gönder',v:1,pri:1}]);if(!ok)return}
    const m=dipAct(d.k,lo,extra);await ask('Diplomasi',`<p>${esc(m)}</p>`,[{t:'Tamam',v:1,pri:1}])}
  else if(a==='court'){const m=courtAct(d.k,d.x);await ask('Saray',`<p>${esc(m)}</p>`,[{t:'Tamam',v:1,pri:1}])}
  else if(a==='join'){const f=G.court.faction;if(f){f.me=true;for(const id of f.members)addOp(G.lords[id],10,'Hizbe katıldı');log('Hizbe katıldın.')}}
  else if(a==='urge'){const w=G.wars.find(x=>x.id===+d.w);if(w){const m=await urgePeace(w);await ask('Krala tavsiye',`<p>${esc(m)}</p>`,[{t:'Tamam',v:1,pri:1}])}}
  else if(a==='usurp'){await usurp()}
  else if(a==='peace'){const lo=G.lords[d.l];if(!lo)return;const m=dipAct('peace',lo);await ask('Barış',`<p>${esc(m)}</p>`,[{t:'Tamam',v:1,pri:1}])}
  else if(a==='yupg'){upgrade(+d.p)}
  else if(a==='work'){buildWork(d.k)}
  else if(a==='merc'){hireMerc()}
  else if(a==='fest'){festival()}
  else if(a==='ywall'){upgradeWalls()}
  else if(a==='ygo'){U.plot=d.p==='sur'?'sur':+d.p;U.tab='sec';U.view='sehir';document.getElementById('vsehir')?.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(a==='ybuild'){const p=G.pc.plots.find(x=>!x.b&&x.slot===BLD[d.b].slot);if(p&&build(p.i,d.b)){U.plot=p.i}}
  else if(a==='war'){const lo=G.lords[d.l];if(lo)await warDialog(lo)}
  else if(a==='intr'){const lo=G.lords[d.l];if(lo)await intrUI(d.k,lo)}
  else if(a==='lobby'){const m=lobby(d.k,d.l);if(m)await ask('Divan',`<p>${esc(m)}</p>`,[{t:'Tamam',v:1,pri:1}])}
  else if(a==='vote'){const m=G.court.motion;if(m)m.my=+d.x}
  else if(a==='propose'){await proposeUI()}
  else if(a==='ptable'){const w=G.wars.find(x=>x.id===+d.w);if(w){const m=await peaceTable(w);if(m)await ask('Barış',`<p>${esc(m)}</p>`,[{t:'Tamam',v:1,pri:1}])}}
  else if(a==='callally'){const lo=G.lords[d.l],w=G.wars.find(x=>x.id===+d.w);if(lo&&w){const m=callAlly(lo,w);await ask('Müttefik çağrısı',`<p>${esc(m)}</p>`,[{t:'Tamam',v:1,pri:1}])}}
  else if(a==='indep'){const k=G.armies[G.liege];const ok=await ask('Bağımsızlık',`<p>Bağımsızlık ilan edersen ${esc(KN(G.liege))} ordusu (${f0(tot(k?.u||{}))} asker) üstüne yürür. Senin ordun: ${f0(tot(G.army.u))} asker, surların ${G.pc.walls}. seviye, yiyeceğin ${f0(G.pc.stock.ekmek+G.pc.stock.balik)}.</p><p>Kazanırsan kimseye vergi ödemezsin, savaş ilan edebilir, ittifak kurabilir ve kendini taçlandırabilirsin.</p>`,[{t:'Vazgeç',v:0},{t:'Bağımsızlık ilan et',v:1,pri:1}]);if(ok)declareIndependence()}
  else if(a==='crown'){if(crownSelf())await victory('Taç giyme',`${esc(G.P.name)} başına tacı koydu. ${esc(KN('oyuncu'))} artık bir krallık.`)}
  void flash;render()});
$('turnBtn').onclick=()=>{hide('turnRep');endTurn()};
$('turnRep').addEventListener('click',e=>{if(e.target.closest('.x'))hide('turnRep')});
$('helpBtn').onclick=()=>show('help');$('helpClose').onclick=()=>hide('help');
$('backs').addEventListener('click',e=>{const b=e.target.closest('.back');if(!b)return;U.back=b.dataset.b;document.querySelectorAll('.back').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('startBtn').onclick=()=>{newGame({name:$('lname').value.trim()||'Alaric',back:U.back});hide('startOv');U.view='sehir';U.tab='sec';U.plot=0;save();render()};
$('contBox').addEventListener('click',e=>{if(e.target.closest('#contBtn')){applySave(loadSave());hide('startOv');render()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hide('help');hide('turnRep')}
  if(e.key==='Enter'&&G&&!G.over&&!BUSY&&(e.target===document.body||e.target.id==='turnBtn')&&!document.querySelector('.ov.show')){e.preventDefault();hide('turnRep');endTurn()}});
globalThis.__S={get G(){return G},endTurn,newGame,trade,build,upgrade,recruit,orderMarch,assault,dipAct,accept,markets,produce,render,U,set BFAST(v){BFAST=v},get BT(){return BT},declareIndependence,save};
showStart();
