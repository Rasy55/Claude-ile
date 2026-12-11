/* =============== konsey salonu: mum ışığında tablo =============== */
/* Katmanlar: duvar → sütun ve kemer → pencereler ve ışık huzmesi → sancaklar → kürsü ve taht → zemin ve halı
   → sandalyeler → masa ve üstündekiler → mum ışıkları → portreler ve ad levhaları → kenar karartması.
   Verilere bağlı: mevsim (pencere rengi, kar), konseydeki haneler (sancaklar), gündem (tomar sayısı),
   savaş (masada harita), kralın sağlığı (hekim, solgunluk), boş koltuk, oyuncunun koltuğu (ışık halkası). */
const YER={muhurdar:[392,122],hazinedar:[512,196],serdar:[432,300],gozcu:[168,300],kadi:[88,196],basrahip:[208,122]};
const SALON_MEVSIM={
  'İlkbahar':{gok:['#b9d7c4','#e8e0b8'],cam:['#7fb08a','#d9c46a','#6a8fc0','#b85a5a'],isik:'#f3e3a8',kar:0},
  'Yaz':{gok:['#f6dc96','#fff1c8'],cam:['#e0b04a','#c8533c','#5a86c0','#7fb06a'],isik:'#ffe3a0',kar:0},
  'Güz':{gok:['#d98b4a','#f0c27a'],cam:['#c86a2a','#e0a040','#8a3a2a','#6a7a3a'],isik:'#f5b870',kar:0},
  'Kış':{gok:['#6f8db8','#c7d6ea'],cam:['#5a7ab0','#9ab4d8','#7a5aa0','#c0c8d8'],isik:'#c8d8f0',kar:1}
};

function salonDefs(m){
  return`<defs>
  <linearGradient id="sDuvar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151a27"/><stop offset=".7" stop-color="#23293a"/><stop offset="1" stop-color="#1b2030"/></linearGradient>
  <linearGradient id="sZemin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2620"/><stop offset="1" stop-color="#14120f"/></linearGradient>
  <linearGradient id="sGok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m.gok[0]}"/><stop offset="1" stop-color="${m.gok[1]}"/></linearGradient>
  <linearGradient id="sHuzme" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m.isik}" stop-opacity=".22"/><stop offset="1" stop-color="${m.isik}" stop-opacity="0"/></linearGradient>
  <radialGradient id="sAhsap" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#7a5532"/><stop offset=".6" stop-color="#4e3320"/><stop offset="1" stop-color="#2e1d12"/></radialGradient>
  <radialGradient id="sMum"><stop offset="0" stop-color="#ffd37a" stop-opacity=".55"/><stop offset=".4" stop-color="#ffb84a" stop-opacity=".16"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
  <radialGradient id="sHavuz" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".22"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
  <radialGradient id="sKenar" cx="50%" cy="55%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient>
  <radialGradient id="sBen"><stop offset="0" stop-color="#f0cf7e" stop-opacity=".45"/><stop offset="1" stop-color="#f0cf7e" stop-opacity="0"/></radialGradient>
  <linearGradient id="sKadife" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a1420"/><stop offset=".5" stop-color="#8a2230"/><stop offset="1" stop-color="#5a1420"/></linearGradient>
  <pattern id="sTas" width="40" height="18" patternUnits="userSpaceOnUse"><path d="M0 17.5h40M20 0v9M0 9h40M0 9v9M40 9v9" stroke="#000" stroke-opacity=".22" stroke-width="1" fill="none"/></pattern>
  <pattern id="sKarol" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="scale(1 .45) rotate(45)"><rect width="34" height="34" fill="none" stroke="#000" stroke-opacity=".28"/></pattern>
  </defs>`}

/* sivri kemerli vitray pencere */
function sPencere(x,y,w,h,m){const r=w/2,ust=y+r*1.1;
  const kemer=`M${x-r} ${y+h}V${ust}Q${x-r} ${y} ${x} ${y-r*.15}Q${x+r} ${y} ${x+r} ${ust}V${y+h}Z`;
  let o=`<path d="${kemer}" fill="#0c0f16" transform="translate(0 2)"/><path d="${kemer}" fill="url(#sGok)"/>`;
  // camlar: ızgara içinde renkli parçalar
  const sut=3,sat=6,cw=w/sut,ch=(h-(ust-y))/sat;let i=0;
  for(let a=0;a<sat;a++)for(let b=0;b<sut;b++){const c=m.cam[(a*2+b+i++)%4];if((a+b)%2===0)o+=`<rect x="${x-r+b*cw+1}" y="${ust+a*ch+1}" width="${cw-2}" height="${ch-2}" fill="${c}" opacity=".55"/>`}
  o+=`<circle cx="${x}" cy="${y+r*.55}" r="${r*.42}" fill="${m.cam[1]}" opacity=".7"/><circle cx="${x}" cy="${y+r*.55}" r="${r*.42}" fill="none" stroke="#1a140c" stroke-width="2"/>`;
  for(let b=1;b<sut;b++)o+=`<path d="M${x-r+b*cw} ${ust}V${y+h}" stroke="#1a140c" stroke-width="2"/>`;
  for(let a=1;a<sat;a++)o+=`<path d="M${x-r} ${ust+a*ch}H${x+r}" stroke="#1a140c" stroke-width="1.4"/>`;
  o+=`<path d="${kemer}" fill="none" stroke="#5c4a2e" stroke-width="3"/>`;
  if(m.kar)o+=`<path d="M${x-r-3} ${y+h}h${w+6}v3h-${w+6}z" fill="#e8eef6"/>`+Array.from({length:7},(_,k)=>`<circle cx="${x-r+4+((k*37)%(w-6))}" cy="${ust+6+((k*23)%(h-30))}" r="1.1" fill="#fff" opacity=".9"/>`).join('');
  o+=`<path d="M${x-r-4} ${y+h}h${w+8}v5h-${w+8}z" fill="#3a3024"/>`;
  return o}

/* hane sancağı */
function sSancak(x,y,w,h,renk,ikon){
  return`<path d="M${x-w/2} ${y}h${w}v${h}l-${w/2} -${w*.38}-${w/2} ${w*.38}z" fill="${renk}"/><path d="M${x-w/2} ${y}h${w}v${h}l-${w/2} -${w*.38}-${w/2} ${w*.38}z" fill="url(#sKenar)" opacity=".5"/>
  <path d="M${x-w/2-3} ${y}h${w+6}" stroke="#8a6a2c" stroke-width="3" stroke-linecap="round"/>
  <g transform="translate(${x-w*.3} ${y+h*.22}) scale(${w*.6/512})" fill="#f0d68a" opacity=".92">${ICONS[ikon]||''}</g>`}

/* yüksek sırtlı sandalye */
function sSandalye(x,y,bos){
  return`<g transform="translate(${x} ${y})"><path d="M-23 14V-30Q-23-46 0-50Q23-46 23-30V14Z" fill="${bos?'#2a1c12':'#3a2516'}" stroke="#7a5a2c" stroke-width="1.5"/>
  <path d="M-16 8V-27Q-16-38 0-41Q16-38 16-27V8Z" fill="url(#sKadife)" opacity="${bos?.9:.6}"/>
  <circle cx="-23" cy="-31" r="3" fill="#c9a24a"/><circle cx="23" cy="-31" r="3" fill="#c9a24a"/><circle cx="0" cy="-51" r="3.2" fill="#c9a24a"/></g>`}

/* mum: alev titrer (hareketi azalt açıksa durur) */
function sMum(x,y,h=14,i=0){
  return`<circle cx="${x}" cy="${y-h-6}" r="34" fill="url(#sMum)" class="sIsik" style="animation-delay:-${(i*.37)%1.5}s"/>
  <rect x="${x-3}" y="${y-h}" width="6" height="${h}" rx="1" fill="#efe3c0"/><path d="M${x-3} ${y-h+2}q1 4 0 7" stroke="#d8c8a0" fill="none"/>
  <path d="M${x} ${y-h-11}q4.5 5.5 0 9q-4.5-3.5 0-9z" fill="#ffd25a" class="sAlev" style="animation-delay:-${(i*.53)%1.2}s"/><path d="M${x} ${y-h-6}q1.8 2.5 0 4q-1.8-1.5 0-4z" fill="#fff6d0"/>`}

/* tomar ve masa eşyaları */
function sTomar(x,y,a){return`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-22" y="-8" width="44" height="16" rx="2" fill="#e2d3a8"/><path d="M-16-3h30M-16 2h24" stroke="#8a7a58" stroke-width="1.2"/><rect x="-25" y="-9" width="5" height="18" rx="2.5" fill="#c9b78a"/><rect x="20" y="-9" width="5" height="18" rx="2.5" fill="#c9b78a"/><circle cx="12" cy="6" r="3.5" fill="#9c2f2f"/></g>`}
function sKadeh(x,y){return`<path d="M${x-4} ${y-12}h8l-1.5 6q-2.5 2-5 0z" fill="#c9a24a"/><path d="M${x} ${y-6}v5M${x-3.5} ${y}h7" stroke="#c9a24a" stroke-width="1.6"/>`}
function sHarita(x,y,w){const kom=G.savaslar[0]&&G.komsu[G.savaslar[0].dusman];const c=G.savaslar[0]?G.savaslar[0].cephe:0;
  return`<g transform="translate(${x} ${y}) rotate(6)"><rect x="${-w/2}" y="${-w*.32}" width="${w}" height="${w*.64}" fill="#d8c79a"/>
  <path d="M${-w*.42} ${-w*.1}q${w*.2} ${-w*.15} ${w*.38} 0t${w*.42} ${w*.05}" stroke="#6a8a5a" stroke-width="2" fill="none"/><path d="M${-w*.3} ${w*.18}q${w*.3} ${-w*.08} ${w*.6} 0" stroke="#5a7aa0" stroke-width="1.6" fill="none"/>
  <path d="M${c/100*w*.35-4} -4l8 8M${c/100*w*.35+4} -4l-8 8" stroke="#9c2f2f" stroke-width="2.4"/>
  <circle cx="${-w*.32}" cy="${w*.2}" r="3" fill="${kom?kom.r:'#9c2f2f'}"/></g>`}

/* kürsü ve taht */
function sTaht(){const k=G.kral;let o='';
  o+=`<path d="M232 112h136l10 10H222z" fill="#2c241a"/><path d="M244 102h112l8 10H236z" fill="#3a3024"/><path d="M256 94h88l6 8H250z" fill="#4a3d2c"/>`;
  o+=`<path d="M262 96V30Q262 8 300 0Q338 8 338 30V96Z" fill="#3b2617" stroke="#a7843a" stroke-width="2.5"/>`;
  o+=`<path d="M272 92V34Q272 16 300 10Q328 16 328 34V92Z" fill="url(#sKadife)"/>`;
  o+=`<g transform="translate(287 13) scale(.05)" fill="#e3b54a">${ICONS.crown||''}</g>`;
  o+=`<circle cx="262" cy="30" r="5" fill="#c9a24a"/><circle cx="338" cy="30" r="5" fill="#c9a24a"/>`;
  return o}
function sHekim(){return`<g transform="translate(356 70)"><path d="M-10 34Q-12 6 0 2Q12 6 10 34Z" fill="#2e3a2e"/><circle cy="-4" r="6.5" fill="#d9a77f"/><path d="M-7-6q7-10 14 0q-1-7-7-8q-6 1-7 8z" fill="#2e3a2e"/><rect x="6" y="12" width="5" height="9" rx="1.5" fill="#7fb0a0" opacity=".9"/></g>`}

function masaCiz(){try{
  const m=SALON_MEVSIM[MEVSIM(G.ay)]||SALON_MEVSIM['İlkbahar'];const k=G.kral;
  let o=`<svg viewBox="0 0 600 ${typeof innerWidth==="number"&&innerWidth<=640?374:368}" role="group" aria-label="Konsey salonu: ${esc(k.ad)} tahtta; ${KOLTUKLAR.map(x=>KOLTUK[x].ad+' '+kimAd(G.koltuk[x]||'boş')).join(', ')}">`+salonDefs(m);
  // duvar ve zemin
  o+=`<rect width="600" height="160" fill="url(#sDuvar)"/><rect width="600" height="160" fill="url(#sTas)"/>`;
  o+=`<path d="M0 150H600V368H0Z" fill="url(#sZemin)"/><path d="M0 150H600V368H0Z" fill="url(#sKarol)"/>`;
  o+=`<path d="M0 148H600" stroke="#3a3024" stroke-width="5"/><path d="M0 151H600" stroke="#000" stroke-opacity=".4" stroke-width="2"/>`;
  // pencereler ve ışık huzmeleri
  for(const x of [104,496]){o+=sPencere(x,16,56,118,m)}
  o+=`<path d="M78 40L130 40L262 330L150 330Z" fill="url(#sHuzme)"/><path d="M470 40L522 40L450 330L338 330Z" fill="url(#sHuzme)"/>`;
  // huzmelerde süzülen toz zerreleri
  o+=Array.from({length:14},(_,i)=>{const sag=i%2,t=(i*0.137)%1,x=sag?496-40*t-60*((i*7)%5)/5:104+60*t+40*((i*3)%5)/5,y=60+t*230;return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.8+(i%3)*.4).toFixed(1)}" fill="${m.isik}" class="sToz" style="animation-delay:-${(i*1.7)%9}s"/>`}).join('');
  // sütunlar
  for(const x of [10,176,424,590]){o+=`<rect x="${x-10}" y="0" width="20" height="150" fill="#2a3042"/><rect x="${x-10}" y="0" width="5" height="150" fill="#ffffff" opacity=".05"/><rect x="${x-14}" y="138" width="28" height="12" fill="#353c52"/><rect x="${x-13}" y="0" width="26" height="9" fill="#353c52"/>`}
  // kraliyet sancakları ve konseydeki hanelerin sancakları
  o+=sSancak(226,0,34,96,'#7a1f2b','crown')+sSancak(374,0,34,96,'#7a1f2b','crown');
  const haneler=[...new Set(uyeler().filter(id=>id!=='ben').map(id=>G.kisi[id].hane))].slice(0,4);
  const hx=[44,150,450,556];
  haneler.forEach((h,i)=>{o+=sSancak(hx[i],0,26,64,HANELER[h].r,HANELER[h].i)});
  // oyuncunun sancağı: kendi renginde, en sağda değilse boş yere
  if(haneler.length<4)o+=sSancak(hx[haneler.length],0,26,64,G.ben.renk,G.ben.arma);
  // taht
  o+=sTaht();
  // halı
  o+=`<path d="M272 122H328L352 160H248Z" fill="#6a1a24"/><path d="M278 122H322L342 160H258Z" fill="none" stroke="#c9a24a" stroke-width="1.5" opacity=".7"/>`;
  // kral ve hekim
  o+=`<g class="koltuk" tabindex="0" role="button" aria-label="${esc(k.ad)}" data-kisi="kral" transform="translate(300 60)">${portre('kral',30)}${k.saglik<40?'<circle r="28" fill="#7a9a6a" opacity=".22"/>':''}</g>`;
  if(k.saglik<40)o+=sHekim();
  o+=`<rect x="256" y="98" width="88" height="15" rx="3" fill="#0d1017cc" stroke="#6c5a2c"/><text x="300" y="109" text-anchor="middle" fill="#f0cf7e" font-size="11.5" font-family="Cormorant SC,serif">${esc(k.ad)}${k.saglik<40?' · hasta':''}</text>`;
  // sandalyeler (masanın arkasındakiler önce)
  for(const kk of ['basrahip','muhurdar','kadi','hazinedar'])o+=sSandalye(...YER[kk],!G.koltuk[kk]);
  // masa
  o+=`<ellipse cx="300" cy="222" rx="194" ry="76" fill="#000" opacity=".45"/>`;
  o+=`<ellipse cx="300" cy="214" rx="188" ry="72" fill="#24180e"/><ellipse cx="300" cy="206" rx="184" ry="68" fill="url(#sAhsap)" stroke="#a7843a" stroke-width="2.5"/>`;
  o+=`<ellipse cx="300" cy="206" rx="152" ry="51" fill="none" stroke="#c9a24a" stroke-opacity=".35" stroke-width="1.5"/><ellipse cx="300" cy="206" rx="146" ry="47" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1"/>`;
  o+=Array.from({length:5},(_,i)=>`<path d="M${150+i*10} ${190+i*7}q150 ${-10+i*3} 300 0" stroke="#000" stroke-opacity=".08" fill="none"/>`).join('');
  o+=`<ellipse cx="300" cy="206" rx="170" ry="62" fill="url(#sHavuz)"/>`;
  // masa üstü: gündem tomarları, savaş haritası, kadehler, mühür
  const T=[[300,200,-4],[258,218,8],[342,220,-10]];
  for(let i=0;i<Math.min(3,G.gundem.length);i++)o+=sTomar(...T[i]);
  if(G.savaslar.length)o+=sHarita(232,198,58);
  o+=sKadeh(372,206)+sKadeh(222,228)+`<circle cx="330" cy="236" r="6" fill="#9c2f2f"/><circle cx="330" cy="236" r="3" fill="#c84a4a"/>`;
  // mumlar
  [[206,196],[394,196],[262,250],[338,250],[300,176]].forEach(([x,y],i)=>{o+=sMum(x,y,i===4?18:14,i)});
  // öndeki sandalyeler
  for(const kk of ['gozcu','serdar'])o+=sSandalye(...YER[kk],!G.koltuk[kk]);
  // portreler ve ad levhaları
  for(const kk of KOLTUKLAR){const [x,y]=YER[kk];const id=G.koltuk[kk];const kim=id==='ben'?'ben':id?G.kisi[id]:null;
    if(id==='ben')o+=`<circle cx="${x}" cy="${y}" r="46" fill="url(#sBen)"/>`;
    o+=`<g class="koltuk" tabindex="0" role="button" aria-label="${KOLTUK[kk].ad}: ${esc(kimAd(id||'boş'))}" data-kisi="${id||''}" transform="translate(${x} ${y})">`;
    o+=kim?portre(kim,27,id==='ben'?'ben':''):`<circle r="24" fill="#00000055" stroke="#c9a24a" stroke-opacity=".5" stroke-dasharray="4 3"/><text y="5" text-anchor="middle" font-size="13" fill="#c9a24a" opacity=".8">boş</text>`;
    o+=`<circle cx="21" cy="-20" r="10" fill="#141824" stroke="#a7843a"/><g transform="translate(14 -27) scale(.027)" fill="#e3b54a">${ICONS[KOLTUK[kk].i]||''}</g></g>`;
    const ad=id==='ben'?G.ben.ad+' (sen)':kim?kim.ad:'boş';const tel=typeof innerWidth==='number'&&innerWidth<=640,f1=tel?16:10.5,f2=tel?16:11.5,ph=tel?39:29;const w=Math.max(tel?86:70,ad.length*(tel?9:6.4)+14);
    o+=`<rect x="${x-w/2}" y="${y+31}" width="${w}" height="${ph}" rx="4" fill="#0d1017d9" stroke="${id==='ben'?'#f0cf7e':'#6c5a2c'}"/>`;
    o+=`<text x="${x}" y="${y+(tel?47:43)}" text-anchor="middle" fill="#d9b25c" font-size="${f1}" font-family="Cormorant SC,serif">${KOLTUK[kk].ad}</text>`;
    o+=`<text x="${x}" y="${y+(tel?64:55)}" text-anchor="middle" fill="${id==='ben'?'#f0cf7e':'#ece3cf'}" font-size="${f2}" font-weight="${id==='ben'?700:400}">${esc(ad)}</text>`}
  // kenar karartması
  o+=`<rect width="600" height="368" fill="url(#sKenar)" pointer-events="none"/>`;
  $('masa').innerHTML=o+'</svg>';
  for(const g of document.querySelectorAll('#masa .koltuk')){const f=()=>{const kk=g.dataset.kisi;if(kk)kisiGoster(kk)};g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}}
}catch(e){console.warn('salon',e)}}
