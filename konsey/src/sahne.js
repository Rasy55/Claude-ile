/* =============== olay ve son sahneleri: gölge oyunu tabloları =============== */
/* Oyunun adı "Taç ve Gölge": sahnelerde insanlar ışığa karşı kara siluettir, yalnız ışık ve birkaç
   değerli ayrıntı (taç, mühür, alev, kadeh) renklidir. Her sahne 600×210'luk bir şeritte çizilir;
   sonlar 600×250. Ortak parçalar: iç mekân (duvar, kemerli pencere), dış mekân (gök, tepe, kale),
   figür (erkek, kadın, pelerinli, kukuletalı), mum, ateş, masa, taht, sancak, karga. */
const S_KARA='#0b0a0e';
const FIG={
  erkek:'M-13 0L-11-38Q-15-60-12-70Q-7-77 0-77Q7-77 12-70Q15-60 11-38L13 0Z',
  kadin:'M-24 0Q-15-28-10-52Q-12-68-8-73Q0-77 8-73Q12-68 10-52Q15-28 24 0Z',
  pelerin:'M-21 0Q-18-40-13-68Q-8-77 0-77Q8-77 13-68Q18-40 21 0Z',
  kukuleta:'M-18 0Q-16-48-12-70Q-9-97 0-98Q9-97 12-70Q16-48 18 0Z'
};
/* figür: x,y ayak; s ölçek; t tip; ek: tac|migfer|mizrak|kilic|fener|dirgen|mesale; yon -1 sola bakar; isik: kenar ışığı rengi */
function fig(x,y,s,t='erkek',ek='',isik='',yon=1){
  const g=FIG[t]||FIG.erkek,bas=t==='kukuleta'?'':`<circle cy="-86" r="8.5"/>`;
  let e='';
  if(ek.includes('tac'))e+=`<path d="M-8-93L-9.5-104-4-98.5 0-106 4-98.5 9.5-104 8-93Z" fill="#e8bd55"/>`;
  if(ek.includes('migfer'))e+=`<path d="M-10-86Q-10-99 0-99Q10-99 10-86L12-84H-12Z"/>`;
  if(ek.includes('mizrak'))e+=`<path d="M17 0V-128" stroke="${S_KARA}" stroke-width="2.4"/><path d="M17-140L13.5-127H20.5Z"/>`;
  if(ek.includes('kilic'))e+=`<path d="M10-46L40-92" stroke="${S_KARA}" stroke-width="2.6"/><path d="M6-48l9 6" stroke="${S_KARA}" stroke-width="3"/>`;
  if(ek.includes('dirgen'))e+=`<path d="M16 0V-120M10-120V-134M16-120V-136M22-120V-134M10-120H22" stroke="${S_KARA}" stroke-width="2.2" fill="none"/>`;
  if(ek.includes('mesale'))e+=`<path d="M15-40L22-112" stroke="${S_KARA}" stroke-width="3"/>${ates(22,-112,.55)}`;
  if(ek.includes('fener'))e+=`<path d="M14-46v10" stroke="${S_KARA}" stroke-width="1.5"/><circle cx="14" cy="-30" r="30" fill="url(#shSicak)"/><rect x="9" y="-37" width="10" height="13" rx="2" fill="#ffcf6a" stroke="${S_KARA}" stroke-width="2"/>`;
  const kenar=isik?`<g fill="${isik}" opacity=".55" transform="translate(${-1.6*yon} -1)"><path d="${g}"/>${bas}</g>`:'';
  return`<g transform="translate(${x} ${y}) scale(${s*yon} ${s})">${kenar}<g fill="${S_KARA}"><path d="${g}"/>${bas}${e}</g></g>`}
function ates(x,y,s=1){return`<g transform="translate(${x} ${y}) scale(${s})"><circle r="38" fill="url(#shAtes)"/><path class="sAlev" d="M0 6C-10 0-8-12-3-20C-2-12 2-14 1-26C10-16 12-4 0 6Z" fill="#ff9a2e"/><path class="sAlev" d="M0 6C-5 2-4-6 0-11C3-5 5-2 0 6Z" fill="#ffe08a"/></g>`}
function mum(x,y,s=1){return`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-22" r="46" fill="url(#shSicak)" class="sIsik"/><rect x="-3.2" y="-16" width="6.4" height="16" fill="#e9dcc0"/><rect x="-3.2" y="-16" width="6.4" height="16" fill="url(#shGolgeY)"/><path class="sAlev" d="M0-17C-3-20-2-25 0-29C2-25 3-20 0-17Z" fill="#ffd06a"/></g>`}
function masa(x,y,w,renk='#2a1c12'){return`<path d="M${x} ${y}h${w}v6H${x}Z" fill="${renk}"/><path d="M${x} ${y}h${w}" stroke="#ffcf7a" stroke-opacity=".35"/><path d="M${x+8} ${y+6}v30M${x+w-8} ${y+6}v30" stroke="${S_KARA}" stroke-width="5"/>`}
function sancak(x,y,renk,h=70,ikon=''){return`<g transform="translate(${x} ${y})"><path d="M-2-4h32" stroke="${S_KARA}" stroke-width="3"/><path d="M0 0H28V${h}L14 ${h-12}L0 ${h}Z" fill="${renk}"/><path d="M0 0H28V${h}L14 ${h-12}L0 ${h}Z" fill="url(#shKumas)"/>${ikon?`<svg x="4" y="${h/2-22}" width="20" height="20" viewBox="0 0 512 512" style="color:#00000073"><g fill="#0007">${ICONS[ikon]||''}</g></svg>`:''}</g>`}
function duman(x,y){return[0,1,2,3].map(i=>`<circle cx="${x+i*7-(i%2)*12}" cy="${y-i*24}" r="${12+i*7}" fill="#2a1e22" opacity="${.42-i*.08}"/>`).join('')}
function karga(x,y,s=1){return`<path transform="translate(${x} ${y}) scale(${s})" d="M-9 0Q-4-5 0 0Q4-5 9 0Q4-2 0 2Q-4-2-9 0Z" fill="${S_KARA}"/>`}
function kale(x,y,s=1,renk=S_KARA){const k=(cx,w,h)=>`<rect x="${cx-w/2}" y="${-h}" width="${w}" height="${h}"/>`+[...Array(Math.floor(w/7))].map((_,i)=>`<rect x="${cx-w/2+i*7+1.5}" y="${-h-5}" width="4" height="5.5"/>`).join('');
  return`<g transform="translate(${x} ${y}) scale(${s})" fill="${renk}">${k(0,190,40)}${k(-60,28,74)}${k(60,28,74)}${k(0,34,102)}<path d="M-13-106L0-134 13-106Z"/><path d="M0-134v-12" stroke="${renk}" stroke-width="2"/></g>`}
function tepeler(y,renk,dalga=1){let d=`M0 210V${y}`;for(let i=0;i<=600;i+=50)d+=`Q${i+25} ${y-18*dalga*((i/50)%2?1:-.4)} ${i+50} ${y}`;return`<path d="${d}V210Z" fill="${renk}"/>`}
function kemer(x,y,w,h,isik){const r=w/2;return`<path d="M${x-r} ${y+h}V${y+r}Q${x-r} ${y} ${x} ${y-r*.2}Q${x+r} ${y} ${x+r} ${y+r}V${y+h}Z" fill="${isik}"/><path d="M${x} ${y-r*.2}V${y+h}M${x-r} ${y+h*.55}H${x+r}" stroke="${S_KARA}" stroke-width="3"/>`}
function huzme(x,y,w,renk,uzun=170){return`<path d="M${x-w/2} ${y}L${x+w/2} ${y}L${x+w*1.6} ${y+uzun}L${x-w*.2} ${y+uzun}Z" fill="${renk}" opacity=".13"/>`}
function icMekan(duvar='#2a2433',zemin='#17131a'){return`<rect width="600" height="260" fill="${duvar}"/><rect width="600" height="260" fill="url(#shTas)"/><rect y="182" width="600" height="80" fill="${zemin}"/><path d="M0 182H600" stroke="#000" stroke-opacity=".5" stroke-width="2"/>`}
function tahtCiz(x,y,s=1,renk='#7a1f2b'){return`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0V-70Q-30-112 0-118Q30-112 30-70V0Z" fill="${renk}"/><path d="M-30 0V-70Q-30-112 0-118Q30-112 30-70V0Z" fill="url(#shKumas)"/><path d="M-36 0V-60h10V0M26 0V-60h10V0M-36-24h72v8h-72Z" fill="#3a2614"/><path d="M-6-118L0-128 6-118Z" fill="#e8bd55"/></g>`}

/* sahne çerçevesi: gökyüzü/arka degrade, ışık kaynağı, gren, kenar karartması */
function sahneSvg(ic,o={}){const h=o.h||210,g=o.gok||['#2a2433','#4a3a3a'],isik=o.isik||'#ffcf7a';
  return`<svg class="sahne" viewBox="0 0 600 ${h}" role="img" aria-label="${esc(o.ad||'sahne')}" preserveAspectRatio="xMidYMid slice"><defs>
  <linearGradient id="shGok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient>
  <radialGradient id="shSicak"><stop offset="0" stop-color="${isik}" stop-opacity=".55"/><stop offset=".35" stop-color="${isik}" stop-opacity=".16"/><stop offset="1" stop-color="${isik}" stop-opacity="0"/></radialGradient>
  <radialGradient id="shAtes"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset=".4" stop-color="#ff7a1a" stop-opacity=".22"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient>
  <radialGradient id="shKenar" cx="50%" cy="50%" r="72%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
  <linearGradient id="shKumas" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
  <linearGradient id="shGolgeY" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
  <pattern id="shTas" width="46" height="22" patternUnits="userSpaceOnUse"><path d="M0 21.5h46M23 0v11M0 11h46M0 11v11M46 11v11" stroke="#000" stroke-opacity=".25" fill="none"/></pattern>
  <filter id="shGren" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .55 0 0 0 0 .45 0 0 0 0 .3 0 0 0 .14 0"/></filter>
  </defs><rect width="600" height="${h}" fill="url(#shGok)"/>${ic}<rect width="600" height="${h}" filter="url(#shGren)"/><rect width="600" height="${h}" fill="url(#shKenar)"/></svg>`}

/* ---- olay sahneleri ---- */
const SAHNE={
  mahkeme:()=>sahneSvg(icMekan('#231f2c')+kemer(150,40,54,110,'#5a6f9a')+kemer(450,40,54,110,'#5a6f9a')+huzme(150,60,54,'#9ab4e0')+huzme(450,60,54,'#9ab4e0')+
    fig(250,150,.62,'pelerin')+fig(300,150,.66,'pelerin','','#ffcf7a')+fig(350,150,.62,'pelerin')+masa(200,148,200,'#1c1410')+mum(230,148,.8)+mum(372,148,.8)+
    `<path d="M300 116v32M284 124h32M284 124l-6 12h12zM316 124l-6 12h12z" stroke="#e8bd55" stroke-width="2" fill="#e8bd55" fill-opacity=".25"/>`+fig(120,200,.9,'erkek','','#ffcf7a',-1),{gok:['#1a1622','#2b2533'],ad:'Mahkeme'}),
  el:()=>sahneSvg(icMekan()+kemer(300,30,70,130,'#d9a65a')+huzme(300,50,70,'#ffd48a',150)+fig(262,196,1,'pelerin','','#ffcf7a')+fig(338,196,1,'erkek','','#ffcf7a',-1)+
    `<path d="M276 140Q300 130 324 140" stroke="${S_KARA}" stroke-width="7" fill="none" stroke-linecap="round"/>`+mum(120,182,1.1)+mum(480,182,1.1),{ad:'Söz'}),
  yatak:()=>sahneSvg(icMekan('#1e1b26')+kemer(470,40,50,100,'#3a4a70')+`<circle cx="478" cy="70" r="9" fill="#e6e8f0" opacity=".8"/>`+
    `<path d="M140 190V60h10v130M420 190V60h-10v130M130 60Q280 30 430 60V75Q280 50 130 75Z" fill="#3a1520"/><path d="M150 75Q160 140 175 150M410 75Q400 140 385 150" stroke="#5a2030" stroke-width="10" fill="none"/>`+
    `<path d="M160 150h240v20H160Z" fill="#4a1c26"/><path d="M190 150Q230 128 300 136Q340 128 380 150Z" fill="#e8e0d0" opacity=".85"/><circle cx="200" cy="140" r="9" fill="#e8e0d0"/>`+
    fig(420,196,.9,'kukuleta','','#ffcf7a',-1)+mum(110,182,1.1)+mum(440,182,.7),{gok:['#141220','#241e2c'],ad:'Hasta kral'}),
  ziyafet:()=>sahneSvg(icMekan('#2a2028')+kemer(300,26,50,90,'#a85a3a')+[150,210,270,330,390,450].map((x,i)=>fig(x,170,.62,i%2?'kadin':'erkek','','#ffcf7a',i<3?1:-1)).join('')+
    masa(110,150,380,'#2a1a10')+`<path d="M110 150h380v40H110Z" fill="#5a1a22"/><path d="M110 150h380v40H110Z" fill="url(#shKumas)"/>`+mum(200,150,.8)+mum(300,150,.9)+mum(400,150,.8)+
    [170,240,360,430].map(x=>`<path d="M${x-4} 150h8l-2-4v-6h4l2-8h-16l2 8h4v6Z" fill="#c9a24a"/>`).join('')+`<path d="M326 150l10-12 6 2-8 12Z" fill="#c9a24a"/><path d="M340 151q14 2 30 14q-16-4-30-7Z" fill="#6aa04a" opacity=".85"/>`,{ad:'Ziyafet'}),
  yangin:()=>sahneSvg(`<circle cx="430" cy="60" r="20" fill="#f0c890" opacity=".35"/>`+tepeler(150,'#2a1418',1.2)+
    [[140,150],[200,156],[330,150],[400,158]].map(([x,y],i)=>`<path d="M${x-22} ${y}v-22l22-18 22 18v22Z" fill="${S_KARA}"/>${i%2?'':ates(x,y-28,1.1)}`).join('')+
    duman(140,104)+duman(330,104)+tepeler(178,'#120a0c',.6)+
    fig(470,200,.95,'erkek','migfer mizrak','#ff9a3a',-1)+fig(520,204,.9,'erkek','migfer mizrak','#ff9a3a',-1),{gok:['#2a0f14','#7a2e1c'],isik:'#ff9a3a',ad:'Yanan köy'}),
  kitlik:()=>sahneSvg(tepeler(150,'#4a4a50',.8)+`<path d="M0 170Q300 150 600 172V210H0Z" fill="#2a2826"/>`+[0,1,2,3,4,5,6].map(i=>`<path d="M${i*90} 210L${300+i*4} 160" stroke="#1a1816" stroke-width="2" opacity=".6"/>`).join('')+
    `<path d="M470 176V110M470 140l-20-22M470 128l24-26M470 118l-10-20M494 102l8-10" stroke="${S_KARA}" stroke-width="4" fill="none" stroke-linecap="round"/>`+karga(200,60)+karga(232,72,.8)+karga(330,48,1.2)+karga(470,100,.7)+
    fig(160,196,.85,'pelerin')+fig(196,198,.6,'kadin')+`<path d="M260 192h70l8-14h-86Z" fill="${S_KARA}"/><circle cx="272" cy="194" r="9" fill="none" stroke="${S_KARA}" stroke-width="3"/><circle cx="320" cy="194" r="9" fill="none" stroke="${S_KARA}" stroke-width="3"/>`,{gok:['#6a7280','#b0b0a8'],isik:'#e0e4ea',ad:'Kıtlık'}),
  dugun:()=>sahneSvg(icMekan('#2a2630','#1a161c')+`<circle cx="300" cy="78" r="44" fill="#d9a65a" opacity=".8"/><circle cx="300" cy="78" r="44" fill="none" stroke="${S_KARA}" stroke-width="4"/>`+
    [0,45,90,135].map(a=>`<path d="M300 78l${Math.cos(a*Math.PI/180)*44} ${Math.sin(a*Math.PI/180)*44}M300 78l${-Math.cos(a*Math.PI/180)*44} ${-Math.sin(a*Math.PI/180)*44}" stroke="${S_KARA}" stroke-width="3"/>`).join('')+
    `<circle cx="300" cy="78" r="12" fill="#f0d080" stroke="${S_KARA}" stroke-width="3"/>`+huzme(300,110,70,'#ffd48a',100)+
    `<path d="M120 40Q200 70 280 40M320 40Q400 70 480 40" stroke="#6a8a4a" stroke-width="5" fill="none" stroke-dasharray="3 4"/>`+fig(278,196,1,'erkek','','#ffd48a')+fig(322,196,1,'kadin','','#ffd48a',-1)+fig(300,196,.8,'kukuleta')+
    mum(160,182,1)+mum(440,182,1),{ad:'Düğün'}),
  gece:()=>sahneSvg(`<circle cx="480" cy="50" r="18" fill="#e9ecf4"/><circle cx="480" cy="50" r="60" fill="#e9ecf4" opacity=".06"/>`+
    `<path d="M0 210V90h40v-20l20-16 20 16v20h50V60l25-20 25 20v40h40v40h30V80h60v-20h20v40h50v-30l30-24 30 24v50h50V210Z" fill="#14121c"/>`+
    `<rect x="150" y="80" width="8" height="10" fill="#ffcf6a" opacity=".8"/><rect x="360" y="96" width="7" height="9" fill="#ffcf6a" opacity=".6"/>`+
    `<path d="M0 182H600V210H0Z" fill="#0c0b10"/>`+fig(300,196,1.05,'kukuleta','fener','#ffcf7a'),{gok:['#0c1020','#243050'],isik:'#ffcf6a',ad:'Gece'}),
  kuzgun:()=>sahneSvg(icMekan('#1e1a24')+sancak(120,30,'#6a3a90',110,'raven')+sancak(452,30,'#6a3a90',110,'raven')+masa(200,150,200,'#20140e')+
    `<path d="M262 138l64-6 6 16-66 4Z" fill="#e8dcc0"/><circle cx="300" cy="144" r="7" fill="#7a2a8a"/>`+mum(240,150,1)+fig(360,196,1,'pelerin','','#c9a0e0',-1),{gok:['#14101c','#2a2034'],isik:'#e0b0ff',ad:'Varrow teklifi'}),
  isyan:()=>sahneSvg(kale(300,150,1.2,'#231a20')+`<path d="M0 160H600V210H0Z" fill="#140e12"/>`+
    [60,105,150,200,250,350,400,450,500,545].map((x,i)=>fig(x,204+(i%3)*3,.78+(i%3)*.06,i%4===1?'kadin':'erkek',['dirgen','mesale','','dirgen','mesale'][i%5],'#ff9a3a',i<5?1:-1)).join(''),{gok:['#2a1420','#6a3a2a'],isik:'#ff9a3a',ad:'İsyan'}),
  bahce:()=>sahneSvg(tepeler(140,'#6a8a6a',.6)+`<circle cx="120" cy="50" r="22" fill="#fff4d0" opacity=".85"/>`+[90,170,520].map(x=>`<circle cx="${x}" cy="128" r="26" fill="#3a5a3a"/><rect x="${x-3}" y="140" width="6" height="30" fill="#2a2a22"/>`).join('')+
    `<path d="M0 168H600V210H0Z" fill="#2a2622"/>`+[...Array(13)].map((_,i)=>`<path d="M${20+i*46} 168v-26h8v26" fill="#3a3530"/>`).join('')+`<path d="M0 140h600v6H0Z" fill="#3a3530"/>`+
    fig(330,196,1.05,'kadin','','#fff0c0',-1)+karga(400,60,.7)+karga(420,70,.6),{gok:['#a8c8d8','#f0e0b0'],isik:'#fff0c0',ad:'Bahçe'}),
  avlu:()=>sahneSvg(kale(300,150,1,'#3a3236')+`<path d="M0 150H600V210H0Z" fill="#5a4a38"/>`+sancak(80,40,'#7a1f2b',80)+sancak(492,40,'#7a1f2b',80)+
    `<path d="M120 200v-60h10v60M118 150h14" stroke="${S_KARA}" stroke-width="4"/>`+fig(260,200,1,'erkek','kilic','#ffe0a0')+fig(360,200,1,'erkek','kilic','#ffe0a0',-1),{gok:['#d0b080','#f0d8a8'],isik:'#ffe0a0',ad:'Eğitim avlusu'}),
  turnuva:()=>sahneSvg(`<path d="M0 150H600V210H0Z" fill="#6a7a3a"/>`+[[110,'#b0412f'],[230,'#2f6fb0'],[370,'#c08a2a'],[490,'#3f8f55']].map(([x,r])=>`<path d="M${x-34} 150L${x} 92L${x+34} 150Z" fill="${r}"/><path d="M${x-34} 150L${x} 92L${x+34} 150Z" fill="url(#shKumas)"/><path d="M${x-10} 150L${x} 118L${x+10} 150Z" fill="#00000066"/><path d="M${x} 92V74" stroke="${S_KARA}" stroke-width="2"/><path d="M${x} 74h16l-5 4 5 4H${x}Z" fill="${r}"/>`).join('')+
    `<path d="M40 176H560" stroke="#3a2614" stroke-width="6"/>`+[...Array(14)].map((_,i)=>`<path d="M${50+i*37} 176v12" stroke="#3a2614" stroke-width="4"/>`).join('')+
    fig(300,198,1,'erkek','migfer mizrak','#fff0c0'),{gok:['#8ab8e0','#e8f0f0'],isik:'#fff0c0',ad:'Turnuva'}),
  mektup:()=>sahneSvg(`<rect width="600" height="210" fill="#1a1410"/><path d="M0 120H600V210H0Z" fill="#3a2616"/><path d="M0 120H600" stroke="#ffcf7a" stroke-opacity=".3"/>`+mum(170,140,2)+
    `<path d="M240 150l150-14 12 46-152 12Z" fill="#e8dcc0"/><path d="M256 158l120-11M258 168l122-11M260 178l90-8" stroke="#5a4a30" stroke-width="1.6"/><circle cx="380" cy="176" r="10" fill="#9c2f2f"/>`+
    `<path d="M470 150v-26h24v26Z" fill="${S_KARA}"/><path d="M482 124L520 40Q516 70 486 124Z" fill="#e8e0d0"/>`,{gok:['#1a1410','#1a1410'],ad:'Mektup'}),
  elci:()=>sahneSvg(icMekan('#26222e')+tahtCiz(300,182,1)+sancak(170,30,'#3aa0a8',90,'anchor')+sancak(402,30,'#3aa0a8',90,'anchor')+fig(300,174,.62,'pelerin','tac')+
    fig(200,198,1,'pelerin','','#ffcf7a')+mum(110,182,1)+mum(490,182,1),{ad:'Elçi'}),
  hazine:()=>sahneSvg(icMekan('#241e1a')+masa(150,140,300,'#2a1c10')+[200,226,252,330,356].map((x,i)=>[...Array(3+i%3)].map((_,j)=>`<ellipse cx="${x}" cy="${138-j*4}" rx="10" ry="3" fill="#e8bd55" stroke="#8a6a1c" stroke-width=".6"/>`).join('')).join('')+
    `<path d="M400 140v-30h40v30Z" fill="#3a2614"/><path d="M400 110q20-14 40 0Z" fill="#4a3018"/>`+mum(170,140,.9)+sancak(480,30,'#3aa0a8',80,'anchor')+fig(110,196,1,'pelerin','','#ffcf7a'),{ad:'Hazine'})
};
/* bir krallığın elçisi: o krallığın sancakları arasında hükümdarın mührü (krallık G.bayrak.elciK'den) */
SAHNE.elciK=()=>{const kr=G.komsu[G.bayrak.elciK]||G.komsu.carrow;return sahneSvg(icMekan('#231e2a')+sancak(120,30,kr.r,110,kr.i)+sancak(452,30,kr.r,110,kr.i)+masa(200,150,200,'#20140e')+
  fig(250,176,.9,'pelerin','','#ffcf7a')+fig(352,176,.9,'erkek','','#ffcf7a',-1)+`<path d="M290 146h22l-2 6h-18Z" fill="${kr.r}"/>`+mum(214,150,1)+mum(386,150,1),{ad:kr.k})};
const OLAY_SAHNE={elciKrallik:'elciK',ayrilik:'elciK',ifsa:'mektup',hakem:'mahkeme',sorusturma:'mahkeme',soz:'el',kralHasta:'yatak',zehir:'ziyafet',sinir:'yangin',kitlik:'kitlik',dugun:'dugun',muhbir:'gece',varrowTeklif:'kuzgun',isyanci:'isyan',maud:'bahce',edmund:'avlu',turnuva:'turnuva',mektup:'mektup',elci:'elci',borcOde:'hazine'};
function olaySahne(id){const f=SAHNE[OLAY_SAHNE[id]];try{return f?f():''}catch(e){return''}}

/* ---- son tabloları (600×250) ---- */
function sonSahne(tur){const b=G.ben,R0=b.renk||'#2f6fb0',H=250;
  const ic=icMekan('#241f2c');try{
  switch(tur){
  case'tac':return sahneSvg(ic+huzme(300,0,120,'#ffe0a0',250)+sancak(110,20,R0,120)+sancak(462,20,R0,120)+tahtCiz(300,220,1.3,R0)+fig(300,206,.85,'pelerin','tac','#ffe0a0')+
    [140,190,410,460].map((x,i)=>fig(x,244,.9,i%2?'kadin':'erkek','',`#ffcf7a`,x<300?1:-1)).join(''),{h:H,gok:['#2a2030','#4a3428'],ad:'Taç'});
  case'naip':return sahneSvg(ic+huzme(300,0,100,'#ffe0a0',250)+sancak(120,20,'#7a1f2b',110)+sancak(452,20,'#7a1f2b',110)+tahtCiz(300,220,1.2)+fig(300,206,.55,'erkek','tac','#ffe0a0')+fig(372,236,1.05,'pelerin','','#ffcf7a',-1),{h:H,ad:'Naip'});
  case'yapici':return sahneSvg(ic+huzme(300,0,120,'#ffe0a0',250)+tahtCiz(300,200,1)+`<g transform="translate(300 232) scale(.95)"><path d="M-18 0Q-16-26-12-40Q-8-48 0-48Q8-48 12-40Q16-26 18 0Z" fill="${S_KARA}"/><circle cy="-56" r="8.5" fill="${S_KARA}"/></g>`+
    fig(360,238,1.05,'pelerin','','#ffcf7a',-1)+`<path d="M318 152l12-6 12 6-2 8h-20Z" fill="#e8bd55"/>`+mum(140,226,1.2)+mum(460,226,1.2),{h:H,ad:'Kral yapıcı'});
  case'hizmet':return sahneSvg(ic+kemer(300,30,120,180,'#e0904a')+huzme(300,60,120,'#ffb070',200)+`<circle cx="300" cy="120" r="26" fill="#ffd090" opacity=".8"/>`+
    fig(300,236,1.1,'pelerin','','#ffb070')+masa(80,200,120,'#20140e')+`<circle cx="140" cy="194" r="7" fill="#9c2f2f"/>`+mum(100,200,1),{h:H,gok:['#241f2c','#241f2c'],isik:'#ffb070',ad:'Uzun hizmet'});
  case'idam':return sahneSvg(`<rect width="600" height="250" fill="#14121a"/><rect width="600" height="250" fill="url(#shTas)"/><path d="M250 40h100v80H250Z" fill="#8090b0" opacity=".7"/>`+
    [270,290,310,330].map(x=>`<path d="M${x} 40v80" stroke="${S_KARA}" stroke-width="6"/>`).join('')+`<path d="M250 120L200 250H420L350 120Z" fill="#a0b0d0" opacity=".1"/>`+
    `<path d="M120 60v60q0 14 14 14M480 60v60q0 14-14 14" stroke="#3a3a44" stroke-width="3" fill="none" stroke-dasharray="6 3"/>`+fig(300,238,.95,'pelerin','','#a0b0d0'),{h:H,gok:['#14121a','#14121a'],isik:'#a0b0d0',ad:'Zindan'});
  case'surgun':return sahneSvg(`<circle cx="470" cy="120" r="30" fill="#ffb070" opacity=".8"/>`+kale(470,150,.9,'#2a1a1e')+tepeler(160,'#3a2224',.8)+`<path d="M0 250L260 170H340L600 250Z" fill="#5a3a2a"/>`+
    fig(250,214,.8,'pelerin','mizrak','#ffb070')+fig(212,226,.9,'pelerin','','#ffb070')+karga(120,70)+karga(150,82,.7),{h:H,gok:['#3a2030','#d07a4a'],isik:'#ffb070',ad:'Sürgün'});
  case'dusus':return sahneSvg(`<path d="M0 250V150h40v-30h30v30h40v-50h30v50h50V110l30-30 30 30v40h60v-40h30v40h50v-60h30v60h40v-30h30v30h50V250Z" fill="${S_KARA}"/>`+
    [80,190,300,420,520].map((x,i)=>ates(x,150-(i%2)*30,1.3)).join('')+duman(80,110)+duman(300,90)+duman(520,110)+
    sancak(300,40,'#c8533c',70,'lion'),{h:H,gok:['#2a0c10','#8a3a1c'],isik:'#ff9a3a',ad:'Başkent düştü'});
  case'birlik':return sahneSvg(ic+huzme(300,0,130,'#ffe0a0',250)+KRALLIKLAR.map((k,i)=>sancak([40,120,200,372,452,532][i],18,KRALLIK[k].r,112,KRALLIK[k].i)).join('')+tahtCiz(300,220,1.2)+fig(300,206,.6,'erkek','tac','#ffe0a0')+
    fig(380,240,1,'pelerin','','#ffcf7a',-1)+mum(250,226,1.1)+mum(452,236,1.1),{h:H,gok:['#2a2030','#4a3428'],ad:'Birlik'});
  case'efendi':return sahneSvg(ic+huzme(300,0,110,'#c9a0e0',250)+sancak(120,20,'#6a3a90',110,'raven')+sancak(452,20,'#6a3a90',110,'raven')+tahtCiz(300,220,1.2,'#6a3a90')+fig(300,206,.8,'pelerin','tac','#c9a0e0')+
    fig(380,240,1.02,'pelerin','','#c9a0e0',-1)+`<circle cx="380" cy="186" r="5" fill="#e8bd55"/>`+karga(200,60)+karga(230,72,.7),{h:H,isik:'#c9a0e0',ad:'Kuzgun taht'});
  case'ayrilik':{const kr=G.komsu[Object.keys(G.komsu).find(k=>KRALLIK[k]&&!G.komsu[k].bagli)]||G.komsu.thornwick;return sahneSvg(`<circle cx="300" cy="130" r="40" fill="#ffd090" opacity=".7"/>`+tepeler(150,'#3a3040',1)+kale(300,170,1.1,'#2a2030')+sancak(286,52,kr.r,80,kr.i)+
    `<path d="M0 250L240 180H360L600 250Z" fill="#4a3a2e"/>`+fig(300,226,.9,'pelerin','','#ffd090')+karga(150,70)+karga(470,62,.8),{h:H,gok:['#2a2440','#e09a5a'],isik:'#ffd090',ad:kr.k})}
  case'parcalanma':return sahneSvg(ic+tahtCiz(300,220,1.2)+KRALLIKLAR.map((k,i)=>`<g transform="rotate(${[-14,9,-6,12,-10,7][i]} ${[60,140,220,380,460,540][i]} 230)">${sancak([60,140,220,380,460,540][i],120,KRALLIK[k].r,60,KRALLIK[k].i)}</g>`).join('')+
    ates(150,236,1.2)+ates(450,236,1.2)+karga(240,50)+karga(270,62,.7)+karga(380,44,.8),{h:H,gok:['#1e1820','#3a2420'],isik:'#ff9a3a',ad:'Parçalanma'});
  default:return sahneSvg(ic+tahtCiz(300,220,1.2,'#6a3a90')+sancak(120,20,'#6a3a90',110,'raven')+sancak(452,20,'#6a3a90',110,'raven')+fig(300,206,.8,'pelerin','tac','#c9a0e0')+
    `<g transform="translate(220 236)"><path d="M-18 0Q-16-26-12-40Q-8-48 0-48Q8-48 12-40Q16-26 18 0Z" fill="${S_KARA}"/><circle cy="-56" r="8.5" fill="${S_KARA}"/></g>`,{h:H,ad:'Yeni hanedan'})}
  }catch(e){return''}}

/* ---- ay raporu başlığı: mevsimlik küçük şerit ---- */
function aySerit(){const m=MEVSIM(G.ay),M=SALON_MEVSIM[m]||SALON_MEVSIM['İlkbahar'];
  const kar=M.kar?[...Array(26)].map((_,i)=>`<circle cx="${(i*53)%600}" cy="${(i*37)%70}" r="${1+i%2}" fill="#fff" opacity=".7"/>`).join(''):'';
  const savas=G.savaslar.length?ates(480,62,.7)+ates(520,66,.5):'';
  return`<svg class="sahne serit" viewBox="0 0 600 80" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="shSerit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${M.gok[0]}"/><stop offset="1" stop-color="${M.gok[1]}"/></linearGradient>
  <radialGradient id="shAtes"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset=".4" stop-color="#ff7a1a" stop-opacity=".22"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient></defs>
  <rect width="600" height="80" fill="url(#shSerit)"/><circle cx="110" cy="30" r="14" fill="${M.isik}" opacity=".9"/>${kar}${kale(300,74,.62,'#1a1620')}<path d="M0 80V66Q150 54 300 70T600 62V80Z" fill="#14121a"/>${savas}</svg>`}

/* ---- giriş: boş taht ---- */
function girisSahne(){const hs=Object.values(HANELER);
  return sahneSvg(icMekan('#221e2a')+huzme(300,0,110,'#ffe0a0',210)+hs.map((h,i)=>sancak([60,150,420,510,0][i]||0,18,h.r,96,h.i)).slice(0,4).join('')+
    tahtCiz(300,186,1.25)+`<path d="M286 116l2-9 6 5 6-9 6 9 6-5 2 9Z" fill="#e8bd55" stroke="#6a4c14" stroke-width=".8"/>`+mum(200,182,1.2)+mum(400,182,1.2)+mum(120,182,.8)+mum(480,182,.8),{ad:'Boş taht'})}

/* ---- mühür: oylama sonucu damgası ---- */
function muhurSvg(metin,renk){let d='';for(let i=0;i<=16;i++){const a=i/16*Math.PI*2,r=27+(hsh('m'+i)%5)-2;d+=(i?'L':'M')+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1)}
  return`<svg class="muhur" viewBox="-32 -32 64 64" aria-hidden="true"><path d="${d}Z" fill="${renk}"/><path d="${d}Z" fill="url(#pYuz)" opacity=".8"/><circle r="19" fill="none" stroke="#0005" stroke-width="2"/><circle r="19" fill="none" stroke="#fff3" stroke-width=".8" transform="translate(-.6 -.6)"/><text y="4.5" text-anchor="middle" font-size="12" font-family="Cormorant SC,serif" font-weight="700" fill="#f6e7c8" fill-opacity=".9">${metin}</text></svg>`}
