/* =============== diyar haritası: elle mürekkeplenmiş parşömen =============== */
/* Yüce Taç'ın toprakları: ortada taç toprakları ve Highmarch, iç bölgelerde Ashcombe, Dunmere ve Varrow krallıkları,
   Taç'a doğrudan bağlı Pell ve Kestrel haneleri; kuzeyde Thornwick dağları, güneyde Carrow, doğu kıyısında Saltmere adaları,
   kuzeydoğu denizinde Draskar gemileri. Gösterdikleri: krallıkların Taç'a bağlılığı ve hırs ilerlemesi, bağımsızlık ve
   ayaklanma (tarama, alev), sana hizmet ettiğin krallık (altın çerçeve), savaş cepheleri, akın, ambargo, sınır kaleleri. */
const HP={A:[60,110],B:[180,82],C:[300,72],D:[420,86],E:[500,122],F:[522,200],G:[506,290],H:[470,352],I:[340,372],J:[200,362],K:[80,332],L:[42,220],M:[190,198],N:[300,176],O:[412,190],P:[310,292],Q:[200,282]};
const H_BOLGE={ashcombe:'ABMQKL',dunmere:'BCDONM',varrow:'DEFO',kestrel:'OFGHIP',pell:'QPIJK',tac:'MNOPQ'};
const H_MERKEZ={ashcombe:[118,212],dunmere:[300,124],varrow:[462,148],kestrel:[438,272],pell:[252,326],tac:[300,236]};
const H_DIS={thornwick:[[0,0],[540,0],[528,60],'E','D','C','B','A',[0,96]],deniz:[[540,0],[600,0],[600,420],[450,420],'H','G','F','E',[528,60]],
  carrow:[[0,420],[450,420],'H','I','J','K',[0,350]],bati:[[0,96],'A','L','K',[0,350]]};
const H_CEPHE={carrow:{p:[270,367],y:[0,1]},thornwick:{p:[214,84],y:[0,-1]},saltmere:{p:[516,246],y:[1,0]},varrow:{p:[440,150],y:[1,-.3]},dunmere:{p:[300,140],y:[0,-1]},ashcombe:{p:[140,212],y:[-1,0]},draskar:{p:[540,96],y:[1,-1]}};
const MUREKKEP='#3b2a17';
const hNok=p=>typeof p==='string'?HP[p]:p;
const hJit=(x,y)=>{const h=hsh(Math.round(x)+','+Math.round(y));return[(h%97)/97-.5,((h>>9)%89)/89-.5]};
/* noktalar arasında titrek (elle çizilmiş) yol; komşu bölgelerin ortak kenarı aynı titremeyi alır */
function hYol(pts,kapali=true,j=5){const P=pts.map(hNok);if(kapali)P.push(P[0]);let d='';
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(2,Math.round(L/13));
    for(let k=i?1:0;k<=n;k++){const t=k/n;let x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;
      const kenar=x<=0||x>=600||y<=0||y>=420;if(k>0&&k<n&&!kenar){const q=hJit(x,y);x+=q[0]*j;y+=q[1]*j}
      d+=(d?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}}
  return d+(kapali?'Z':'')}
const hIkon=(n,x,y,s,renk=MUREKKEP)=>`<svg x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" viewBox="0 0 512 512" style="color:${renk}"><g fill="${renk}">${ICONS[n]||''}</g></svg>`;
function hDag(x,y,s=1){return`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 0L-1-15 9 0Z" fill="#efe2c0" stroke="${MUREKKEP}" stroke-width="1.1" stroke-linejoin="round"/><path d="M-1-15L2-6M1-12l4 6M3-9l4 7" stroke="${MUREKKEP}" stroke-width=".8"/></g>`}
function hAgac(x,y){return`<g transform="translate(${x} ${y})"><path d="M0 0v-4" stroke="${MUREKKEP}" stroke-width="1"/><circle cy="-7.5" r="4.2" fill="#b9b07a" stroke="${MUREKKEP}" stroke-width=".9"/></g>`}
function hKale(x,y,s=1,renk='#efe2c0'){return`<g transform="translate(${x} ${y}) scale(${s})" stroke="${MUREKKEP}" stroke-width="1.1" fill="${renk}" stroke-linejoin="round"><path d="M-10 0V-11h3v-3h3v3h2v-8l2-2 2 2v8h2v-3h3v3h3V0Z"/><path d="M-2 0v-4h4v4"/></g>`}
function hAlev(x,y,s=1){return`<g transform="translate(${x} ${y}) scale(${s})"><circle r="11" fill="#e0602a" opacity=".22"/><path class="sAlev" d="M0 5C-7 1-6-6-2-11C-1-6 2-7 1-14C7-8 8-2 0 5Z" fill="#d0501e" stroke="${MUREKKEP}" stroke-width=".7"/></g>`}

function haritaCiz(){const d=G.diyar,b=G.ben;
    let o=`<defs><radialGradient id="hEski" cx="50%" cy="48%" r="70%"><stop offset=".55" stop-color="#6a4a1c" stop-opacity="0"/><stop offset="1" stop-color="#4a2e0e" stop-opacity=".55"/></radialGradient>
  <linearGradient id="hParsomen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eadbb4"/><stop offset=".5" stop-color="#e2cf9f"/><stop offset="1" stop-color="#d4bb86"/></linearGradient>
  <pattern id="hTarama" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v6" stroke="#8a2a1a" stroke-width="1.2" stroke-opacity=".35"/></pattern>
  <filter id="hDoku" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="8"/><feColorMatrix values="0 0 0 0 .45 0 0 0 0 .32 0 0 0 0 .15 0 0 0 .32 -.08"/></filter></defs>
  <rect width="600" height="420" fill="url(#hParsomen)"/><rect width="600" height="420" filter="url(#hDoku)"/>`;
  // deniz
  o+=`<path d="${hYol(H_DIS.deniz)}" fill="#a9bcae" opacity=".75"/><path d="${hYol(['E','F','G','H'],false)}" fill="none" stroke="${MUREKKEP}" stroke-width="5" stroke-opacity=".12"/>`;
  for(let i=0;i<14;i++){const x=548+(i*37)%46,y=30+i*28;o+=`<path d="M${x} ${y}q4-4 8 0t8 0" fill="none" stroke="${MUREKKEP}" stroke-width=".8" opacity=".5"/>`}
  // Saltmere adaları
  const sm=G.komsu.saltmere;
  o+=[[556,232,16,10],[578,262,10,7],[548,276,8,5]].map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#e6d4a6" stroke="${MUREKKEP}" stroke-width="1"/>`).join('')+hKale(556,236,.8);
  // dış krallıklar ve batı ormanı
  const kDurum=k=>{const kr=G.komsu[k];return kr&&(!kr.bagli||savasta(k)||kr.iliski<-55)};
  o+=`<path d="${hYol(H_DIS.thornwick)}" fill="${KRALLIK.thornwick.r}" opacity=".24"/><path d="${hYol(H_DIS.carrow)}" fill="${KRALLIK.carrow.r}" opacity=".18"/>`;
  for(const k of ['thornwick','carrow'])if(kDurum(k))o+=`<path d="${hYol(H_DIS[k])}" fill="url(#hTarama)"/>`;
  for(let i=0;i<22;i++)o+=hDag(30+i*23+(i%2)*6,32+(i%3)*14+(i%2)*6,.9+(i%3)*.15);
  for(let i=0;i<14;i++)o+=hAgac(12+(i*13)%34,120+i*16);
  // iç krallıklar, Taç haneleri ve taç toprakları
  const efendi=G.hizmet&&G.hizmet.k;
  for(const [k,harf] of Object.entries(H_BOLGE)){const renk=k==='tac'?'#7a1f2b':(KRALLIK[k]||HANELER[k]).r,yol=hYol(harf.split('')),kr=KRALLIK[k];
    o+=`<path d="${yol}" fill="${renk}" fill-opacity="${k==='tac'?.18:kr?.3:.2}" stroke="${MUREKKEP}" stroke-width="${kr?1.6:1.1}" stroke-dasharray="${k==='tac'||kr?'':'5 2.5'}" stroke-linejoin="round"/>`;
    if(kr&&kDurum(k)||!kr&&G.haneler[k]&&G.haneler[k].sadakat<25)o+=`<path d="${yol}" fill="url(#hTarama)" stroke="#8a2a1a" stroke-width="2"/>`;
    if(k===efendi)o+=`<path d="${yol}" fill="none" stroke="#c8962e" stroke-width="2.4" stroke-dasharray="2 3"/>`}
  // ormanlar, tarlalar
  for(const [x,y] of [[88,170],[100,180],[76,186],[150,262],[140,250],[110,290]])o+=hAgac(x,y);
  for(let i=0;i<5;i++)o+=`<path d="M${222+i*9} ${344}l12-12" stroke="${MUREKKEP}" stroke-width=".7" opacity=".55"/>`;
  // nehir
  o+=`<path d="M300 74Q284 116 306 156T300 214Q290 252 318 296T392 334T470 352" fill="none" stroke="#5f8a96" stroke-width="3.2" stroke-linecap="round"/><path d="M300 74Q284 116 306 156T300 214Q290 252 318 296T392 334T470 352" fill="none" stroke="#e8f0e8" stroke-width=".8" stroke-dasharray="3 5"/>`;
  // sınır kaleleri (güney)
  for(let i=0;i<3;i++)o+=i<d.kale?hKale(212+i*60,360-(i%2)*4,.85):`<g opacity=".3">${hKale(212+i*60,360-(i%2)*4,.85,'none')}</g>`;
  // kuzey akını
  if((G.bayrak.akinAy??-9)>=G.ay-1)o+=hAlev(250,100,1.1)+hAlev(352,96,.9);
  for(const k of ['varrow','dunmere','ashcombe'])if(savasta(k)){const [x,y]=H_MERKEZ[k];o+=hAlev(x-24,y-14,1.1)+hAlev(x+22,y+16,.9)}
  // Draskar gemileri
  const dr=G.komsu.draskar;o+=hIkon('drakkar',566,52,30,savasta('draskar')?'#8a2a1a':MUREKKEP)+hIkon('drakkar',582,96,20,MUREKKEP)+`<text x="594" y="128" class="hAd komsu" text-anchor="end">Draskar</text><text x="594" y="140" class="hNot ${dr.iliski<-55?'kotu':''}" text-anchor="end">ordu ≈${f0(dr.ordu)}</text>`;
  // ambargo
  if(G.bayrak.ambargo>G.ay)o+=`<path d="M512 248L540 240" stroke="${MUREKKEP}" stroke-width="2.4" stroke-dasharray="4 2"/><text x="534" y="210" class="hNot kotu" text-anchor="middle">ambargo</text>`;
  // armalar ve adlar
  const kNot=kr=>kr.bagli?`bağlılık ${tacaBaglilik(kr)} · ${HIRS[kr.hirs].kisa} %${Math.round(kr.ilerleme)}`:'bağımsız';
  for(const [k,[x,y]] of Object.entries(H_MERKEZ)){if(k==='tac')continue;const kr=G.komsu[k]&&KRALLIK[k]?G.komsu[k]:null,ha=kr||HANELER[k],h=G.haneler[k];
    const not=kr?kNot(kr):h?`sadakat ${Math.round(h.sadakat)} · destek ${Math.round(h.destek)}`:'';
    o+=`<g class="hHane"><path d="M${x-9} ${y-30}h18v13l-9 7-9-7Z" fill="${ha.r}" stroke="${k===efendi?'#c8962e':MUREKKEP}" stroke-width="${k===efendi?2:1}"/>${hIkon(ha.i,x,y-22,12,'#f6ecd2')}${kr?`<path d="M${x-6} ${y-33}l1.5-4 2.2 2.4 2.3-3.4 2.3 3.4 2.2-2.4 1.5 4Z" fill="#c8962e" stroke="${MUREKKEP}" stroke-width=".6"/>`:''}
    <text x="${x}" y="${y+2}" class="hAd" text-anchor="middle">${kr?kr.k:ha.ad}</text><text x="${x}" y="${y+14}" class="hNot ${kr&&kDurum(k)?'kotu':''}" text-anchor="middle">${not}</text></g>`}
  // başkent
  o+=hKale(300,248,1.5)+`<path d="M293 222l2-6 3 3 2-5 2 5 3-3 2 6Z" fill="#c8962e" stroke="${MUREKKEP}" stroke-width=".7"/><text x="300" y="266" class="hAd buyuk" text-anchor="middle">Highmarch</text>`;
  // dış krallıkların adları
  const kAd=(k,x,y,a)=>{const kk=G.komsu[k];if(!kk)return'';return`<text x="${x}" y="${y}" class="hAd komsu" text-anchor="${a||'middle'}">${k===efendi?'★ ':''}${kk.ad}</text><text x="${x}" y="${y+12}" class="hNot ${kDurum(k)?'kotu':''}" text-anchor="${a||'middle'}">${kNot(kk)} · ordu ≈${f0(kk.ordu)}</text>`};
  o+=kAd('thornwick',300,22)+kAd('carrow',330,398)+kAd('saltmere',588,312,'end');
  // savaş cepheleri
  for(const w of G.savaslar){const c=H_CEPHE[w.dusman];if(!c)continue;const t=w.cephe/100*30,x=c.p[0]+c.y[0]*t,y=c.p[1]+c.y[1]*t,iyi=w.cephe>=0;
    o+=`<path d="M300 236Q${(300+x)/2+30} ${(236+y)/2} ${x} ${y}" fill="none" stroke="${iyi?'#2f5a8a':'#8a2a1a'}" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#hOk)"/>`;
    o+=`<g class="hCephe"><circle cx="${x}" cy="${y}" r="13" fill="${iyi?'#e6dcc0':'#f0c8b0'}" stroke="${iyi?'#2f5a8a':'#8a2a1a'}" stroke-width="2"/>${hIkon('crossed-swords',x,y,16,iyi?'#2f5a8a':'#8a2a1a')}<text x="${x+17}" y="${y+4}" class="hNot ${iyi?'':'kotu'}">cephe ${w.cephe>0?'+':''}${Math.round(w.cephe)}</text></g>`}
  o=o.replace('</defs>',`<marker id="hOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5 0 10Z" fill="${MUREKKEP}"/></marker></defs>`);
  // pusula ve kartuş
  o+=`<g transform="translate(560 382)" stroke="${MUREKKEP}" stroke-width=".9"><circle r="15" fill="none"/><path d="M0-22L4 0 0 22-4 0Z" fill="#efe2c0"/><path d="M0-22L4 0H-4Z" fill="${MUREKKEP}"/><path d="M-22 0L0 3 22 0 0-3Z" fill="#efe2c0"/></g><text x="560" y="355" class="hNot" text-anchor="middle">K</text>`;
  o+=`<g transform="translate(16 360)"><rect width="150" height="46" rx="3" fill="#efe2c0" stroke="${MUREKKEP}" stroke-width="1.2"/><rect x="3" y="3" width="144" height="40" rx="2" fill="none" stroke="${MUREKKEP}" stroke-width=".6"/>
    <text x="75" y="21" class="hAd buyuk" text-anchor="middle">Yüce Taç</text><text x="75" y="35" class="hNot" text-anchor="middle">${tarih()}</text></g>`;
  o+=`<rect width="600" height="420" fill="url(#hEski)"/><rect x="1.5" y="1.5" width="597" height="417" fill="none" stroke="#5a3a18" stroke-width="3"/>`;
  return`<svg class="harita" viewBox="0 0 600 420" role="img" aria-label="Yüce Taç haritası">${o}</svg>`}
