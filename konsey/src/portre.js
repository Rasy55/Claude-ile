/* =============== portreler 2.0: mum ışığında küçük yağlı boya =============== */
/* Bir portre r=28'lik bir daire içinde çizilir ve ölçeklenir. Gösterdikleri:
   yaş (ağaran saç, kırışık, çocuk yüzü), koltuğa göre giysi (Serdar zırh, Mühürdar zincir, Hazinedar kürk yaka,
   Gözcübaşı koyu pelerin, Kadı siyah cübbe ve beyaz yaka, din adamı kukuleta ve kandil), kraliyet (taç, ermin),
   sana ilişki (gülümseme / kaş çatma), takı. Ortak süzgeçler ve degradeler body.html'deki #pDefs'te. */
const KADIN=new Set(['brenna','ysolde','sabine','odile','maud','isolde']);
const SAC=['#2b1d14','#6b4428','#a8743a','#c9b07a','#7a3a22','#3b2a20'];
const TEN=['#f0cfae','#d9a77f','#a8724c'];
const P_GRI='#c4beb2';
const hsh=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))|0,7)>>>0;
const koyu=(h,f)=>{const n=parseInt(h.slice(1,7),16);return'#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0')).join('')};

/* kim → çizim bilgisi */
function portreBilgi(kim){
  if(kim==='ben'){const b=G.ben;return{id:'ben',renk:b.renk,kadin:!!b.kadin,sac:b.sac??1,ten:b.ten??0,sakal:!b.kadin&&b.sakal!==false,yas:b.yas??34,ruh:0,kol:b.koltuk,tac:0,stil:b.stil??(b.kadin?0:1)}}
  if(kim==='kral'){const k=G.kral,kad=/Kraliçe/.test(k.ad),g=G.ben?G.ben.goz:50;
    return{id:'kral',renk:'#7a1f2b',kadin:kad,sac:kad?3:2,ten:0,sakal:!kad,yas:k.yas,ruh:g>65?1:g<30?-1:0,kol:'kral',tac:2,stil:kad?0:1}}
  if(kim.huk){const id=kim.id,il=kim.iliski??0;const o={id,renk:kim.renk,kadin:!!kim.kadin,din:false,sac:hsh(id)%6,ten:hsh(id+'t')%3,yas:kim.yas,ruh:il>30?1:il<-20?-1:0,kol:'hukumdar',tac:2,stil:hsh(id+'s')%3};o.sakal=!o.kadin&&hsh(id)%4!==1;return o}
  const id=kim.id,varis=['edmund','maud','tobin'].includes(id),il=kim.iliski??0;
  const o={id,renk:varis?'#7a1f2b':(HANELER[kim.hane]||KRALLIK[kim.hane]||{}).r||'#7a1f2b',kadin:KADIN.has(id)||!!kim.kadin,din:!!kim.din,sac:kim.sac??hsh(id)%6,ten:hsh(id+'t')%3,
    yas:kim.yas||30,ruh:il>30?1:il<-20?-1:0,kol:varis?'varis':(G&&G.koltuk?KOLTUKLAR.find(k=>G.koltuk[k]===id)||null:null),tac:varis?1:0,stil:hsh(id+'s')%3};
  o.sakal=!o.kadin&&!o.din&&o.yas>22&&hsh(id)%3!==1;
  return o}

/* giysi: koltuğa göre */
function pGiysi(b){const R=b.renk,G0='url(#pAltin)';
  const govde=(f)=>`<path d="M-27 36C-26 18-15 12 0 12S26 18 27 36Z" fill="${f}"/>`;
  const golge=`<path d="M-27 36C-26 18-15 12 0 12S26 18 27 36Z" fill="url(#pKumas)"/>`;
  const din=b.din||b.kol==='basrahip';
  if(din)return govde('#4a3f5c')+golge+`<path d="M-9 13L-6 36M9 13L6 36" stroke="#c9a24a" stroke-width="3"/><path d="M-2.6 23.5h5.2l-1.1 3.2h-3z" fill="${G0}"/><circle cy="22.2" r="1.2" fill="#ffd37a"/>`;
  switch(b.kol){
  case'kral':return govde('#6a1420')+golge+`<path d="M-21 15C-12 22 12 22 21 15L23 21C12 29-12 29-23 21Z" fill="url(#pErmin)"/><path d="M-6 21L0 30 6 21" fill="none" stroke="${G0}" stroke-width="1.4"/>`;
  case'hukumdar':return govde(koyu(R,.75))+golge+`<path d="M-21 15C-12 22 12 22 21 15L23 21C12 29-12 29-23 21Z" fill="url(#pErmin)"/><path d="M-5 22L0 29 5 22" fill="none" stroke="${G0}" stroke-width="1.3"/><circle cy="31" r="1.6" fill="${R}" stroke="${G0}" stroke-width=".6"/>`;
  case'varis':return govde('#7a1f2b')+golge+`<path d="M-7 12.5L0 19 7 12.5" fill="none" stroke="${G0}" stroke-width="1.6"/><circle cy="24" r="1.4" fill="${G0}"/><circle cy="29" r="1.4" fill="${G0}"/>`;
  case'serdar':return govde('#3a3f48')+`<path d="M-27 36C-26 18-15 12 0 12S26 18 27 36Z" fill="url(#pHalka)" opacity=".5"/><path d="M-9 14L9 14 10.5 36-10.5 36Z" fill="${R}"/>`+golge+
    `<ellipse cx="-19" cy="19.5" rx="9.5" ry="6.5" fill="url(#pCelik)" stroke="#262a31" stroke-width=".8"/><ellipse cx="19" cy="19.5" rx="9.5" ry="6.5" fill="url(#pCelik)" stroke="#262a31" stroke-width=".8"/>`+
    `<path d="M-8 11.5Q0 17 8 11.5L8.5 15Q0 20.5-8.5 15Z" fill="url(#pCelik)" stroke="#262a31" stroke-width=".6"/>`;
  case'muhurdar':return govde(R)+golge+`<path d="M-7 12.5L0 18 7 12.5" fill="none" stroke="#0005" stroke-width="1.6"/><path d="M-14 15Q0 32 14 15" fill="none" stroke="${G0}" stroke-width="2" stroke-dasharray="1.8 .8"/><circle cy="26.5" r="3.4" fill="${G0}" stroke="#6a4c14" stroke-width=".5"/><circle cy="26.5" r="1.7" fill="#9c2f2f"/>`;
  case'hazinedar':return govde(R)+golge+`<path d="M-18 14C-10 9.5 10 9.5 18 14C15 21 8 22 0 22S-15 21-18 14Z" fill="#6b4a2e"/><path d="M-18 14C-10 9.5 10 9.5 18 14C15 21 8 22 0 22S-15 21-18 14Z" fill="none" stroke="#3a2617" stroke-width="1.6" stroke-dasharray=".6 1.4"/><circle cy="25" r="1.8" fill="${G0}"/>`;
  case'gozcu':return govde('#1d2029')+`<path d="M-7 12L0 27 7 12Z" fill="${R}"/>`+golge+`<path d="M-13 12.5L-8.5 3.5-2.5 11.5Z" fill="#2a2e3b"/><path d="M13 12.5L8.5 3.5 2.5 11.5Z" fill="#2a2e3b"/><circle cx="-6" cy="16" r="1.3" fill="#b8bec8"/>`;
  case'kadi':return govde('#17191f')+`<path d="M-3.5 18V36M3.5 18V36" stroke="${R}" stroke-width="2.2"/>`+golge+`<path d="M-3 12.2h6l-.7 7.4h-4.6z" fill="#efebe0"/><path d="M0 12.2v7.4" stroke="#b9b2a2" stroke-width=".6"/>`;
  default:return govde(R)+golge+`<path d="M-7 12.5L0 18 7 12.5" fill="none" stroke="#0005" stroke-width="1.6"/><circle cy="24" r="1.1" fill="${G0}"/><circle cy="29" r="1.1" fill="${G0}"/>`}}

/* saç: arka katman (omuz üstüne düşen) ve ön katman */
function pSacArka(b,s){if(b.din)return'';
  if(b.kadin&&!(b.yas>=45&&b.stil!==1))return`<path d="M-12-6C-14.5 6-12.5 17-8 19L8 19C12.5 17 14.5 6 12-6Z" fill="${s}"/>`;
  if(!b.kadin&&b.stil===2&&!b.kel)return`<path d="M-10.5-6C-11.5 5-11 11-9.5 13.5L-6.5 13C-8 6-7.5-1-7.5-1ZM10.5-6C11.5 5 11 11 9.5 13.5L6.5 13C8 6 7.5-1 7.5-1Z" fill="${s}"/>`;
  return''}
function pSacOn(b,s){
  if(b.din)return`<path d="M-14.5 16C-15.5 0-12.5-17 0-18S15.5 0 14.5 16L9.5 16C10.5 4 8.5-8 0-8.5S-10.5 4-9.5 16Z" fill="#4a3f5c"/><path d="M-9.5 16C-10.5 4-8.5-8.5 0-8.5S10.5 4 9.5 16" fill="none" stroke="#6a5c80" stroke-width="1"/>`;
  if(b.kadin){
    if(b.yas>=45&&b.stil!==1)return`<path d="M-11.5 9C-12.5-4-10-16.5 0-17.5S12.5-4 11.5 9L8.2 10.5C8.5 0 7-8.6 0-9.4S-8.5 0-8.2 10.5Z" fill="#e8e2d4"/><path d="M-10.5-12Q0-21 10.5-12L9.6-9Q0-16.4-9.6-9Z" fill="${b.renk}"/><path d="M-10.5-12Q0-21 10.5-12" fill="none" stroke="url(#pAltin)" stroke-width=".9"/>`;
    let o=`<path d="M-10-6C-10-15-5-17.2 0-17.2S10-15 10-6C7-12 3-12.2 0-11-3-12.2-7-12-10-6Z" fill="${s}"/>`;
    if(b.stil===1)o+=`<path d="M-9.6-9.5Q0-20 9.6-9.5" fill="none" stroke="${koyu(s,.78)}" stroke-width="2.3" stroke-dasharray="1.5 1.1" stroke-linecap="round"/>`;
    return o}
  if(b.kel)return`<path d="M-9.7-1.5C-10.2-7-9-9.5-7.6-10.5L-7-3.5ZM9.7-1.5C10.2-7 9-9.5 7.6-10.5L7-3.5Z" fill="${s}"/><ellipse cx="-2.5" cy="-12.5" rx="3" ry="1.4" fill="#fff" opacity=".18"/>`;
  if(b.stil===1)return`<path d="M-10-3C-11.5-14-4-17.8 1-16.8S11-12 10-3C9.5-8 7-10.6 3-11.2-1-9.2-7-11-10-3Z" fill="${s}"/>`;
  return`<path d="M-9.6-4C-10-13.5-5-16.2 0-16.2S10-13.5 9.6-4C8.6-9.2 5-11.2 0-11.2S-8.6-9.2-9.6-4Z" fill="${s}"/>`}

/* yüz çizgileri: kaş, göz, burun, ağız, yanak, kırışık */
function pYuzHatlari(b,t,s){const ten=koyu(t,.72),kas=koyu(b.yas>=60?P_GRI:s,.8);
  const kasD=b.ruh<0?'M-5.6-9.2Q-3.4-9.1-1.3-7.3':b.ruh>0?'M-5.6-8.3Q-3.4-9.9-1.3-8.7':'M-5.6-8.3Q-3.4-9.3-1.3-8.4';
  let o=`<g stroke="${kas}" stroke-width="1.1" fill="none" stroke-linecap="round"><path d="${kasD}"/><path d="${kasD}" transform="scale(-1 1)"/></g>`;
  const goz='M-5.2-5Q-3.4-6.5-1.6-5Q-3.4-4-5.2-5Z';
  o+=`<path d="${goz}" fill="#2a1d14"/><path d="${goz}" fill="#2a1d14" transform="scale(-1 1)"/><circle cx="-3.1" cy="-5.3" r=".4" fill="#fff" opacity=".7"/><circle cx="3.7" cy="-5.3" r=".4" fill="#fff" opacity=".7"/>`;
  o+=`<path d="M.4-4.4Q1.5-.6.3.5Q-.7.7-1.4.2" stroke="${ten}" stroke-width=".75" fill="none" stroke-linecap="round"/>`;
  o+=`<circle cx="-5" cy="-.3" r="2.2" fill="#c85a50" opacity=".16"/><circle cx="5" cy="-.3" r="2.2" fill="#c85a50" opacity=".16"/>`;
  if(b.yas>=50){o+=`<g stroke="#000" stroke-opacity=".22" stroke-width=".55" fill="none" stroke-linecap="round"><path d="M-4-11.6Q0-12.4 4-11.6"/><path d="M-6.5-4.4l-1.2.8M6.5-4.4l1.2.8"/><path d="M-2.9.8Q-3.9 2.7-3.1 4.3M2.9.8Q3.9 2.7 3.1 4.3"/>${b.yas>=60?'<path d="M-3.4-10.3Q0-11 3.4-10.3"/><path d="M-6.5-5.6l-1.1.2M6.5-5.6l1.1.2"/>':''}</g>`}
  const ag=b.ruh>0?'M-2.7 2.8Q0 5 2.7 2.8':b.ruh<0?'M-2.6 4.3Q0 2.6 2.6 4.3':'M-2.4 3.4Q0 3.9 2.4 3.4';
  if(b.kadin)o+=`<path d="M-1.8 3.9Q0 5.4 1.8 3.9Q0 4.4-1.8 3.9Z" fill="#a8504a" opacity=".8"/>`;
  o+=`<path d="${ag}" stroke="#6e342b" stroke-width="1" fill="none" stroke-linecap="round"/>`;
  return o}

function pSakal(b,s){if(!b.sakal)return'';
  if(hsh(b.id+'b')%2===0||b.yas>=55)return`<path d="M-8.6-1C-8.6 9-4 13.4 0 13.4S8.6 9 8.6-1C7.2 3 4 4.6 0 4.6S-7.2 3-8.6-1Z" fill="${s}"/><path d="M-3.6 2.3Q0 1 3.6 2.3Q2 3.1 0 2.7Q-2 3.1-3.6 2.3Z" fill="${s}"/>`;
  return`<path d="M-3.8 2.3Q0 .9 3.8 2.3Q2 3.1 0 2.7Q-2 3.1-3.8 2.3Z" fill="${s}"/><path d="M-2 5.2Q0 10 2 5.2Q0 6-2 5.2Z" fill="${s}"/>`}

function pTac(b){
  if(b.tac===2)return`<path d="M-9.6-12.5L-10.2-21-5.6-16.6 0-23.4 5.6-16.6 10.2-21 9.6-12.5Z" fill="url(#pAltin)" stroke="#5e430f" stroke-width=".6"/><rect x="-9.8" y="-14.4" width="19.6" height="2.6" fill="url(#pAltin)" stroke="#5e430f" stroke-width=".5"/><circle cy="-13.1" r="1" fill="#b0283a"/><circle cx="-5.6" cy="-13.1" r=".8" fill="#2f6fb0"/><circle cx="5.6" cy="-13.1" r=".8" fill="#2f6fb0"/><circle cy="-23" r=".9" fill="#f6e7b0"/>`;
  if(b.tac===1)return`<path d="M-9.8-11.2Q0-15.8 9.8-11.2L9.8-9.6Q0-14.2-9.8-9.6Z" fill="url(#pAltin)" stroke="#5e430f" stroke-width=".4"/><circle cy="-13.1" r="1" fill="#b0283a"/>`;
  return''}

function portre(kim,r=26,ek=''){
  const b=portreBilgi(kim);
  b.kel=!b.kadin&&!b.din&&b.yas>=55&&hsh(b.id+'k')%2===0;
  let s=SAC[b.sac%6];if(b.yas>=60)s=P_GRI;
  const t=TEN[b.ten%3],cocuk=b.yas<14;
  let bas=pSacArka(b,s);
  if(b.yas>=48&&b.yas<60&&bas)bas+=pSacArka(b,P_GRI).replace('<path','<path opacity=".4"');
  let yuz=`<rect x="-4" y="3" width="8" height="10" fill="${t}"/><path d="M-4 5h8v4Q0 6.4-4 9Z" fill="#000" opacity=".2"/>`;
  const rx=8.5+hsh(b.id+'y')%3*.4,ry=cocuk?10.4:11;
  if(!b.din&&!(b.kadin&&b.yas>=45&&b.stil!==1))yuz+=`<ellipse cx="${-rx}" cy="-3" rx="1.9" ry="3" fill="${koyu(t,.9)}"/><ellipse cx="${rx}" cy="-3" rx="1.9" ry="3" fill="${koyu(t,.9)}"/>`;
  yuz+=`<ellipse cy="-4" rx="${rx}" ry="${ry}" fill="${t}"/><ellipse cy="-4" rx="${rx}" ry="${ry}" fill="url(#pYuz)"/>`;
  yuz+=pYuzHatlari(b,t,s);
  if(b.sakal){let sk=pSakal(b,s);if(b.yas>=48&&b.yas<60)sk+=pSakal(b,P_GRI).replace(/<path/g,'<path opacity=".4"');yuz+=sk}
  let on=pSacOn(b,s);if(b.yas>=48&&b.yas<60&&!b.din&&!(b.kadin&&b.yas>=45))on+=pSacOn(b,P_GRI).replace(/<path/g,'<path opacity=".38"');
  if(b.kadin&&!b.din)on+=`<circle cx="-9.4" cy=".2" r=".95" fill="url(#pAltin)"/><circle cx="9.4" cy=".2" r=".95" fill="url(#pAltin)"/>`;
  on+=pTac(b);
  const kafa=cocuk?`<g transform="translate(0 3) scale(.88)">${bas}${yuz}${on}</g>`:bas+yuz+on;
  const ben=ek==='ben';
  const o=`<circle r="28" fill="#1a1510"/><circle r="28" fill="${b.renk}" opacity=".42"/><circle r="28" fill="url(#pZemin)"/>`+
    `<g clip-path="url(#pKes)">${pGiysi(b)}${kafa}</g>`+
    `<circle r="27" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="1.2"/><circle r="28" fill="none" class="cerceve" stroke="${ben?'#f0cf7e':'url(#pAltin)'}" stroke-width="${ben?3:1.9}"/>`;
  return`<g transform="scale(${r/28})">${o}</g>`}

const portreKucuk=(kim,r=15)=>`<svg width="${r*2+2}" height="${r*2+2}" viewBox="${-r-1} ${-r-1} ${r*2+2} ${r*2+2}" aria-hidden="true">${portre(kim,r,kim==='ben'?'ben':'')}</svg>`;
