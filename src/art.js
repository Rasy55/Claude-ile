/* =============== şehir sanatı: elle çizilmiş binalar (özgün SVG) =============== */
let AS=0;/* mevsim */
const ART_DEFS=`<pattern id="pt-tile" width="8" height="6" patternUnits="userSpaceOnUse"><path d="M0 5.5h8M4 0v6" stroke="#0000003a" stroke-width="1"/></pattern>
 <pattern id="pt-thatch" width="5" height="7" patternUnits="userSpaceOnUse"><path d="M1 0l1.5 7M3.5 0l1 7" stroke="#5a3a1066" stroke-width="1"/></pattern>
 <pattern id="pt-plank" width="6" height="10" patternUnits="userSpaceOnUse"><path d="M0 0v10" stroke="#0000002e" stroke-width="1"/></pattern>
 <pattern id="pt-brick" width="12" height="8" patternUnits="userSpaceOnUse"><path d="M0 .5h12M0 4.5h12M3 .5v4M9 4.5v4" stroke="#00000030" stroke-width=".9" fill="none"/></pattern>
 <linearGradient id="g-cyl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
 <radialGradient id="g-fire" cx=".5" cy=".6" r=".5"><stop offset="0" stop-color="#fff3a0"/><stop offset=".5" stop-color="#ff9a2a"/><stop offset="1" stop-color="#c2361a" stop-opacity="0"/></radialGradient>
 <radialGradient id="g-sel" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#ffe9a8" stop-opacity=".0"/><stop offset=".8" stop-color="#ffe9a8" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
 <filter id="f-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
 <filter id="f-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 <filter id="f-blot" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="3"/><feColorMatrix type="matrix" values="0 0 0 0 .1  0 0 0 0 .14  0 0 0 0 .02  0 0 0 -1.6 1.05"/></filter>`;
const P=(...pts)=>pts.map((v,i)=>(i%2?',':' ')+(Math.round(v*10)/10)).join('').trim();
const poly=(pts,fill,ex='')=>`<polygon points="${P(...pts)}" fill="${fill}" ${ex}/>`;
const shadow=(x,y,rx,ry=rx*.32)=>`<ellipse cx="${x+rx*.15}" cy="${y+2}" rx="${rx}" ry="${ry}" fill="#1a1208" opacity=".32" filter="url(#f-soft)"/>`;
const snowy=()=>AS===3;
const smoke=(x,y,d=0)=>`<circle class="chim" cx="${x}" cy="${y}" r="5" fill="#ece8e0" style="animation-delay:${d}s"/><circle class="chim" cx="${x}" cy="${y}" r="4" fill="#ece8e0" style="animation-delay:${d+1.6}s"/>`;
const win=(x,y,w=5,h=6,lit)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${lit?'#ffd47a':'#2b2014'}" stroke="#4a331a" stroke-width=".8"/>`;
const door=(x,y,w=7,h=11)=>`<path d="M${x} ${y}v-${h-w/2}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w/2}z" fill="#4a2c14" stroke="#2a180a" stroke-width=".8"/>`;
/* 3/4 görünüşte bir ev: önde üçgen alınlık, sağda yan duvar */
function house(x,y,o){const{w=24,h=16,d=16,rh=13,wall='#e9dcbc',side='#c6b48e',roof='#a5452c',tex='pt-tile',tf=0,chim=0,lit=0,doorOn=1,win2=0}=o;const dx=d*.6,dy=d*.38;
  let s=poly([x+w/2,y,x+w/2+dx,y-dy,x+w/2+dx,y-dy-h,x+w/2,y-h],side)+`<rect x="${x+w/2}" y="${y-h-dy}" width="${dx}" height="${h+dy}" fill="url(#pt-plank)" opacity="${tf?1:0}"/>`;
  const L=[x-w/2-2,y-h+1,x,y-h-rh,x+dx,y-h-rh-dy,x-w/2-2+dx,y-h+1-dy],Rr=[x,y-h-rh,x+dx,y-h-rh-dy,x+w/2+2+dx,y-h+1-dy,x+w/2+2,y-h+1];
  s+=poly(L,roof,'opacity=".75"')+poly(Rr,roof)+poly(Rr,`url(#${tex})`)+(snowy()?poly(Rr,'#f4f7f9','opacity=".82"'):'');
  s+=`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" fill="${wall}"/>`+poly([x-w/2,y-h,x,y-h-rh+2,x+w/2,y-h],wall)+`<rect x="${x-w/2}" y="${y-h-rh}" width="${w}" height="${h+rh}" fill="url(#pt-brick)" opacity="${tf?0:.55}" clip-path="none"/>`;
  if(tf)s+=`<path d="M${x-w/2} ${y-h}h${w}M${x-w/2} ${y-h/2}h${w}M${x-w/2+3} ${y-h}l${w/3} ${h/2}M${x+w/2-3} ${y-h}l${-w/3} ${h/2}M${x-w/2} ${y}V${y-h}M${x+w/2} ${y}V${y-h}" stroke="#5a3a1c" stroke-width="1.6" fill="none"/>`;
  s+=`<path d="M${x-w/2-3} ${y-h+2}L${x} ${y-h-rh}L${x+w/2+3} ${y-h+2}" stroke="${roof}" stroke-width="3.2" fill="none" stroke-linejoin="round"/>`+(snowy()?`<path d="M${x-w/2-3} ${y-h+1}L${x} ${y-h-rh-1}L${x+w/2+3} ${y-h+1}" stroke="#f4f7f9" stroke-width="1.6" fill="none"/>`:'');
  if(doorOn)s+=door(x-3.5,y,7,Math.min(11,h-3));if(w>=20)s+=win(x-w/2+3,y-h+4,4.5,5,lit)+win(x+w/2-7.5,y-h+4,4.5,5,lit);if(win2)s+=win(x-2.5,y-h-rh+7,5,5,lit);
  s+=`<path d="M${x+w/2+dx*.3} ${y-dy*.3-h+5}h${dx*.4}v5h${-dx*.4}z" fill="#2b2014" opacity=".8"/>`;
  if(chim){const cx=x+w/4+dx*.5,cy=y-h-rh*.55-dy*.5;s+=`<rect x="${cx-2.5}" y="${cy-9}" width="5" height="11" fill="#7a6a5a" stroke="#3a2a1a" stroke-width=".8"/>`+smoke(cx,cy-11,chim)}
  return s}
/* çatısı yatay (sırtı cepheye paralel) uzun ev */
function hall(x,y,o){const{w=34,h=14,d=14,rh=12,wall='#e2d3b0',side='#bfae86',roof='#8a5a2c',tex='pt-thatch',lit=0,chim=0}=o;const dx=d*.6,dy=d*.38;
  let s=poly([x+w/2,y,x+w/2+dx,y-dy,x+w/2+dx,y-dy-h,x+w/2,y-h],side)+poly([x+w/2,y-h,x+w/2+dx,y-h-dy,x+w/2+dx*.5,y-h-rh-dy*.5],side);
  s+=`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" fill="${wall}"/><rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" fill="url(#pt-plank)"/>`;
  const R=[x-w/2-3,y-h+2,x+w/2+3,y-h+2,x+w/2+dx*.5+1,y-h-rh-dy*.5,x-w/2+dx*.5-1,y-h-rh-dy*.5];s+=poly(R,roof)+poly(R,`url(#${tex})`)+(snowy()?poly(R,'#f4f7f9','opacity=".85"'):'');
  s+=door(x-4,y,8,Math.min(12,h-2))+win(x-w/2+4,y-h+4,5,5,lit)+win(x+w/2-9,y-h+4,5,5,lit);
  if(chim){const cx=x-w/4,cy=y-h-rh*.6;s+=`<rect x="${cx-2.5}" y="${cy-8}" width="5" height="10" fill="#7a6a5a" stroke="#3a2a1a" stroke-width=".8"/>`+smoke(cx,cy-10,chim)}return s}
/* yuvarlak kule */
function tower(x,y,r,h,o={}){const{col='#9c978c',roof=null,cren=1,lit=0,flag=null}=o;let s=`<rect x="${x-r}" y="${y-h}" width="${r*2}" height="${h}" fill="${col}"/><rect x="${x-r}" y="${y-h}" width="${r*2}" height="${h}" fill="url(#pt-brick)"/><rect x="${x-r}" y="${y-h}" width="${r*2}" height="${h}" fill="url(#g-cyl)"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.35}" fill="${col}"/>`;
  s+=win(x-2,y-h*.6,4,6,lit);
  if(roof){s+=poly([x-r-3,y-h+1,x,y-h-r*1.9,x+r+3,y-h+1],roof)+poly([x,y-h-r*1.9,x+r+3,y-h+1,x+2,y-h+3],'#0003')+(snowy()?poly([x-r*.5,y-h-r*.9,x,y-h-r*1.9,x+r*.5,y-h-r*.9],'#f4f7f9'):'');if(flag)s+=`<path d="M${x} ${y-h-r*1.9}v-12" stroke="#3a2a1a" stroke-width="1.2"/><path class="flag" d="M${x} ${y-h-r*1.9-12}h11l-3 3.5 3 3.5H${x}z" fill="${flag}"/>`}
  else if(cren){s+=`<ellipse cx="${x}" cy="${y-h}" rx="${r+1.5}" ry="${(r+1.5)*.35}" fill="#7c776d"/>`;for(let i=0;i<4;i++)s+=`<rect x="${x-r-1.5+i*(r*2+3)/4+.5}" y="${y-h-5}" width="${(r*2+3)/4-2}" height="5" fill="${col}" stroke="#5a564e" stroke-width=".6"/>`}
  return s}
const tree=(x,y,s=1,k=0)=>{const c=[['#4f7a34','#3d6428'],['#6c8a2e','#56701f'],['#b8782a','#94561c'],['#6d6a5e','#57554b']][AS],sn=AS===3;
  return k?`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="3" cy="2" rx="9" ry="3" fill="#0004"/><path d="M-1 2h2v-6h-2z" fill="#5a3a1c"/><path d="M0 -30L9 -8H4L11 2H-11L-4 -8H-9Z" fill="${sn?'#47604f':'#2f5a30'}"/><path d="M0 -30L9 -8H4L11 2H0Z" fill="#0002"/>${sn?'<path d="M0 -30L5 -18H-5ZM-5 -8L0 -12 4 -8Z" fill="#f2f6f8"/>':''}</g>`
   :`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="3" cy="2" rx="10" ry="3.2" fill="#0004"/><path d="M-1.2 2h2.4v-9h-2.4z" fill="#5a3a1c"/>${AS===3?'<path d="M0 -8l-6 -10M0 -10l5 -9M0 -12v-8" stroke="#5a4a3a" stroke-width="1.4"/>':`<circle cx="0" cy="-14" r="9" fill="${c[1]}"/><circle cx="-4" cy="-16" r="6.5" fill="${c[0]}"/><circle cx="4" cy="-12" r="5.5" fill="${c[0]}"/><circle cx="-2" cy="-19" r="3" fill="#fff" opacity=".12"/>`}</g>`};
const fence=(x1,y1,x2,y2,n=6)=>{let s=`<path d="M${x1} ${y1-4}L${x2} ${y2-4}M${x1} ${y1-8}L${x2} ${y2-8}" stroke="#7a5530" stroke-width="1.4"/>`;for(let i=0;i<=n;i++){const t=i/n;s+=`<rect x="${x1+(x2-x1)*t-1}" y="${y1+(y2-y1)*t-10}" width="2" height="10" fill="#6a4524"/>`}return s};
const barrel=(x,y)=>`<rect x="${x-3}" y="${y-8}" width="6" height="8" rx="2" fill="#8a5a2c" stroke="#3a2410" stroke-width=".8"/><path d="M${x-3} ${y-6}h6M${x-3} ${y-2}h6" stroke="#3a2410" stroke-width=".8"/>`;
const crate=(x,y,s=7)=>`<rect x="${x-s/2}" y="${y-s}" width="${s}" height="${s}" fill="#b0834a" stroke="#5a3a1c" stroke-width=".8"/><path d="M${x-s/2} ${y-s}l${s} ${s}" stroke="#5a3a1c" stroke-width=".7"/>`;
const sheep=(x,y,d=0)=>`<g class="sheep" style="animation-delay:${d}s"><ellipse cx="${x}" cy="${y-4}" rx="5" ry="3.6" fill="${AS===3?'#dcd8cf':'#f4efe2'}" stroke="#8a826e" stroke-width=".6"/><circle cx="${x+5}" cy="${y-5}" r="2" fill="#3a3028"/><path d="M${x-3} ${y-1}v2M${x+2} ${y-1}v2" stroke="#3a3028" stroke-width="1"/></g>`;
const person=(x,y,c='#6a3a2a')=>`<g><circle cx="${x}" cy="${y-9}" r="1.8" fill="#e8c49a"/><path d="M${x-2.2} ${y}l.6-7h3.2l.6 7z" fill="${c}"/></g>`;
const flagPole=(x,y,h,col)=>`<path d="M${x} ${y}v-${h}" stroke="#3a2a1a" stroke-width="1.4"/><path class="flag" d="M${x} ${y-h}h14l-4 4.5 4 4.5H${x}z" fill="${col}" stroke="#e0ad48" stroke-width=".6"/>`;
const blade=(x,y,r)=>`<g class="sails" style="transform-origin:${x}px ${y}px">${[0,90,180,270].map(a=>`<g transform="rotate(${a} ${x} ${y})"><path d="M${x} ${y}v-${r}" stroke="#5a3a1c" stroke-width="1.6"/><path d="M${x+1} ${y-4}h6v-${r-6}h-6z" fill="#efe6d2" stroke="#6a4a2a" stroke-width=".7"/><path d="M${x+1} ${y-10}h6M${x+1} ${y-16}h6M${x+1} ${y-22}h6" stroke="#6a4a2a" stroke-width=".5"/></g>`).join('')}<circle cx="${x}" cy="${y}" r="2.4" fill="#3a2410"/></g>`;
const ROOFS={red:'#a5452c',brown:'#7a4a26',slate:'#55606a',blue:'#3c5f86',thatch:'#b48a42',green:'#4b6a3a'};
/* her bina, her seviye için resim — (x,y) zemin merkezi */
const ARTF={
 ev:(x,y,l)=>{const H=l>=3?{roof:ROOFS.red,wall:'#efe4c8',h:20,tf:1}:l===2?{roof:ROOFS.brown,wall:'#e6d6b0',h:16,tf:1}:{roof:ROOFS.thatch,tex:'pt-thatch',wall:'#d9c49a',h:13,tf:0};
   const spots=[[-14,4],[12,-6],[16,12],[-12,-14]].slice(0,l+1);return shadow(x,y+4,30,10)+spots.sort((a,b)=>a[1]-b[1]).map(([dx,dy],i)=>house(x+dx,y+dy,{...H,w:l>=3?22:19,d:13,rh:11,chim:i===0?(1+i*.7):0,win2:l>=3,lit:AS===3})).join('')},
 konak:(x,y,l)=>{let s=shadow(x,y+8,62,18);
   if(l<=1)return s+fence(x-50,y+12,x+50,y+12,14)+hall(x-6,y+4,{w:58,h:22,d:22,rh:20,roof:ROOFS.thatch,wall:'#d8c49a',chim:1})+house(x+30,y+14,{w:20,h:14,d:12,rh:10,roof:ROOFS.thatch,tex:'pt-thatch'})+flagPole(x-38,y+12,40,KC(myK()));
   s+=tower(x-38,y+14,11,l>=3?52:40,{roof:ROOFS.slate,flag:KC(myK())})+tower(x+42,y+12,11,l>=3?52:40,{roof:ROOFS.slate});
   s+=house(x,y+6,{w:50,h:l>=3?46:38,d:26,rh:22,wall:'#cfc8b8',side:'#a39b8a',roof:ROOFS.slate,win2:1,lit:1});
   if(l>=3)s+=tower(x+8,y-30,9,34,{roof:ROOFS.slate,flag:'#e0ad48'});
   s+=`<path d="M${x-50} ${y+18}h100" stroke="#6d6a63" stroke-width="5"/>`+person(x-8,y+22,'#7a2a2a')+person(x+10,y+22,'#2a4a7a');return s},
 degirmen:(x,y,l)=>{const h=l>=3?44:l===2?38:30,base=l>=2?'#bdb5a3':'#c9b48a';return shadow(x,y+4,22,7)+(l>=3?hall(x+22,y+8,{w:20,h:10,d:10,rh:8,roof:ROOFS.thatch}):'')+
   poly([x-12,y,x+12,y,x+8,y-h,x-8,y-h],base)+poly([x+12,y,x+16,y-3,x+11,y-h-2,x+8,y-h],'#0002')+`<rect x="${x-12}" y="${y-h}" width="24" height="${h}" fill="url(#${l>=2?'pt-brick':'pt-plank'})" opacity=".7"/>`+door(x-3,y,6,9)+win(x-2,y-h*.6,4,5)+
   poly([x-11,y-h+1,x,y-h-12,x+11,y-h+1],ROOFS.brown)+(snowy()?poly([x-6,y-h-5,x,y-h-12,x+6,y-h-5],'#f4f7f9'):'')+blade(x,y-h+2,l>=2?27:22)+(l>=2?crate(x-18,y+6)+`<path d="M${x-22} ${y+6}h-6" stroke="#0000"/>`:'')},
 firin:(x,y,l)=>shadow(x,y+4,26,8)+house(x-4,y+2,{w:26,h:16,d:16,rh:12,roof:l>=2?ROOFS.red:ROOFS.brown,wall:'#ecdcbc',chim:.4,lit:1})+`<path d="M${x+16} ${y+8}a9 8 0 0 1 18 0z" fill="#b5866a" stroke="#6a4430" stroke-width="1"/><path d="M${x+22} ${y+8}a3 3 0 0 1 6 0z" fill="url(#g-fire)"/>`+(l>=2?`<rect x="${x-28}" y="${y-2}" width="12" height="9" fill="#9a6a3a"/><circle cx="${x-25}" cy="${y-3}" r="2.4" fill="#d9a35a"/><circle cx="${x-20}" cy="${y-3}" r="2.4" fill="#d9a35a"/>`:'')+(l>=3?house(x+16,y-14,{w:18,h:13,d:11,rh:9,roof:ROOFS.red,chim:2}):''),
 biraevi:(x,y,l)=>shadow(x,y+4,28,8)+house(x,y+2,{w:28,h:l>=2?24:18,d:16,rh:12,roof:l>=3?ROOFS.red:ROOFS.brown,wall:'#e8d6b0',tf:1,win2:l>=2,lit:1,chim:1})+`<path d="M${x-16} ${y-12}h-6" stroke="#3a2410" stroke-width="1.5"/><rect x="${x-26}" y="${y-12}" width="8" height="7" fill="#c99a2e" stroke="#3a2410" stroke-width=".7"/>`+barrel(x-22,y+6)+barrel(x-16,y+8)+(l>=2?barrel(x+22,y+8):'')+(l>=3?barrel(x+28,y+5)+person(x-8,y+10,'#5a6a2a'):''),
 demirci:(x,y,l)=>shadow(x,y+4,26,8)+`<path d="M${x-22} ${y}v-18M${x+14} ${y}v-18" stroke="#5a3a1c" stroke-width="2.4"/>`+poly([x-26,y-16,x+18,y-16,x+26,y-24,x-16,y-30],l>=2?ROOFS.slate:ROOFS.brown)+(snowy()?poly([x-26,y-16,x+18,y-16,x+26,y-24,x-16,y-30],'#f4f7f9','opacity=".8"'):'')+
   `<rect x="${x-18}" y="${y-12}" width="14" height="12" fill="#6a625a" stroke="#3a3430" stroke-width=".8"/><ellipse class="glow" cx="${x-11}" cy="${y-6}" rx="6" ry="4" fill="url(#g-fire)"/><path d="M${x+2} ${y-3}h10l-2 3h-6z" fill="#3a3a3e"/><rect x="${x+5}" y="${y-2}" width="4" height="3" fill="#3a3a3e"/>`+
   `<rect x="${x-16}" y="${y-44}" width="6" height="16" fill="#6a625a" stroke="#3a3430" stroke-width=".8"/>`+smoke(x-13,y-46,.8)+person(x+16,y+2,'#4a3a2a')+(l>=2?`<path d="M${x+20} ${y+6}l6-10M${x+24} ${y+6}l4-10" stroke="#9a9aa0" stroke-width="1.5"/>`:'')+(l>=3?house(x+26,y-10,{w:18,h:12,d:11,rh:9,roof:ROOFS.slate}):''),
 dokumaci:(x,y,l)=>{let s=shadow(x,y+4,28,8)+house(x-6,y+2,{w:26,h:l>=2?20:15,d:15,rh:12,roof:l>=3?ROOFS.blue:ROOFS.brown,wall:'#eadfc6',tf:l>=2,lit:1});
   s+=`<path d="M${x+12} ${y-14}v20M${x+34} ${y-18}v20M${x+12} ${y-12}Q${x+23} ${y-8} ${x+34} ${y-16}" stroke="#5a3a1c" stroke-width="1.2" fill="none"/>`;const cl=['#a8443a','#4f78a8','#c99a2e','#6f9a3a'];for(let i=0;i<l+1;i++)s+=`<rect class="cloth" x="${x+14+i*5}" y="${y-12+i*-1.2}" width="4" height="${9+i%2*2}" fill="${cl[i]}" style="animation-delay:${i*.3}s"/>`;return s},
 pazar:(x,y,l)=>{let s=shadow(x,y+4,34,10);const n=[2,3,5][l-1]||2,cols=['#a8443a','#c99a2e','#4f78a8','#6f9a3a','#8a4a8a'],pos=[[-16,-8],[12,-10],[-2,8],[24,6],[-26,8]];
   pos.slice(0,n).sort((a,b)=>a[1]-b[1]).forEach(([dx,dy],i)=>{const X=x+dx,Y=y+dy,c=cols[i];s+=`<path d="M${X-9} ${Y}v-12M${X+9} ${Y}v-12" stroke="#5a3a1c" stroke-width="1.4"/><rect x="${X-10}" y="${Y-6}" width="20" height="6" fill="#9a6a3a"/>`+crate(X-4,Y-6,5)+`<circle cx="${X+4}" cy="${Y-8}" r="2.4" fill="${['#d9a35a','#a8443a','#6f9a3a'][i%3]}"/>`+
     `<path d="M${X-12} ${Y-11}L${X-8} ${Y-18}H${X+8}L${X+12} ${Y-11}Z" fill="${c}"/><path d="M${X-12} ${Y-11}h24" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>${snowy()?`<path d="M${X-8} ${Y-18}h16" stroke="#f4f7f9" stroke-width="2"/>`:''}`});
   if(l>=2)s+=person(x+2,y-2,'#2a5a6a')+person(x-8,y+14,'#7a3a2a');if(l>=3)s+=`<rect x="${x-2}" y="${y-32}" width="4" height="14" fill="#8a8478"/><circle cx="${x}" cy="${y-34}" r="4" fill="#c99a2e" stroke="#5a3a10"/>`;return s},
 kilise:(x,y,l)=>{let s=shadow(x,y+5,30,9);
   if(l<=1)return s+house(x-4,y+4,{w:24,h:16,d:20,rh:14,roof:ROOFS.brown,wall:'#efe7d4'})+`<rect x="${x-3}" y="${y-36}" width="6" height="8" fill="#efe7d4"/><path d="M${x-6} ${y-36}L${x} ${y-44}L${x+6} ${y-36}Z" fill="${ROOFS.brown}"/><path d="M${x} ${y-44}v-6M${x-2.5} ${y-48}h5" stroke="#c99a2e" stroke-width="1.4"/>`;
   const H=l>=3?26:20;s+=house(x+6,y+6,{w:28,h:H,d:30,rh:16,roof:ROOFS.slate,wall:'#e9e2d2',side:'#c2b9a6',lit:1});
   const tw=(tx,th)=>`<rect x="${tx-7}" y="${y+6-th}" width="14" height="${th}" fill="#e3dccb"/><rect x="${tx-7}" y="${y+6-th}" width="14" height="${th}" fill="url(#pt-brick)"/><rect x="${tx-7}" y="${y+6-th}" width="14" height="${th}" fill="url(#g-cyl)"/><path d="M${tx-3} ${y+6-th+10}a3 3 0 0 1 6 0v6h-6z" fill="#2b2014"/>`+poly([tx-9,y+6-th,tx,y+6-th-24,tx+9,y+6-th],ROOFS.slate)+(snowy()?poly([tx-4,y+6-th-12,tx,y+6-th-24,tx+4,y+6-th-12],'#f4f7f9'):'')+`<path d="M${tx} ${y+6-th-24}v-7M${tx-3} ${y+6-th-28}h6" stroke="#c99a2e" stroke-width="1.5"/>`;
   s=s+(l>=3?tw(x-22,52):tw(x-18,44));if(l>=3)s+=`<circle cx="${x+6}" cy="${y+6-H+8}" r="5" fill="#4f78a8" stroke="#c99a2e" stroke-width="1.4"/><path d="M${x+1} ${y+6-H+8}h10M${x+6} ${y+6-H+3}v10" stroke="#c99a2e" stroke-width=".8"/>`;return s},
 ambar:(x,y,l)=>shadow(x,y+4,28,8)+(l>=2?tower(x+22,y+4,8,l>=3?34:26,{col:'#b48a52',roof:ROOFS.brown}):'')+(l>=3?tower(x-24,y+6,7,26,{col:'#b48a52',roof:ROOFS.brown}):'')+
   hall(x-2,y+8,{w:36,h:18,d:16,rh:14,roof:ROOFS.red,tex:'pt-tile',wall:'#a8643a'})+`<path d="M${x-8} ${y+8}v-12h12v12M${x-8} ${y-4}l12 12M${x+4} ${y-4}l-12 12" stroke="#f0e0c0" stroke-width="1.3" fill="none"/>`+crate(x-20,y+12)+(l>=2?crate(x-14,y+13,6):''),
 kisla:(x,y,l)=>{let s=shadow(x,y+4,34,10);const tent=(X,Y,c)=>`<path d="M${X-10} ${Y}L${X} ${Y-16}L${X+10} ${Y}Z" fill="${c}"/><path d="M${X} ${Y-16}L${X+10} ${Y}L${X+13} ${Y-3}L${X+3} ${Y-17}Z" fill="#0003"/><path d="M${X} ${Y}L${X} ${Y-16}" stroke="#3a2410" stroke-width=".8"/><path d="M${X-3} ${Y}L${X} ${Y-9}L${X+3} ${Y}Z" fill="#2b2014"/>${snowy()?`<path d="M${X-4} ${Y-9}L${X} ${Y-16}L${X+4} ${Y-9}Z" fill="#f4f7f9"/>`:''}`;
   if(l<=1)s+=tent(x-14,y-4,'#d8cdb0')+tent(x+12,y-6,'#c9b98f')+tent(x,y+10,'#d8cdb0');else s+=hall(x-6,y+4,{w:44,h:l>=3?20:15,d:16,rh:12,roof:l>=3?ROOFS.slate:ROOFS.brown,tex:l>=3?'pt-tile':'pt-thatch',wall:l>=3?'#cfc8b8':'#c9a878'})+tent(x+30,y+12,'#d8cdb0');
   s+=`<path d="M${x-30} ${y+14}v-12M${x-34} ${y+6}h8" stroke="#6a4524" stroke-width="2"/><circle cx="${x-30}" cy="${y}" r="3" fill="#c9a878"/>`+flagPole(x+28,y-6,30,KC(myK()));
   if(l>=2)s+=person(x-16,y+18,'#7a2a2a')+person(x-10,y+18,'#7a2a2a');if(l>=3)s+=person(x-4,y+18,'#7a2a2a')+`<path d="M${x+8} ${y+20}l4-14M${x+12} ${y+20}l4-14" stroke="#9a9aa0" stroke-width="1.2"/>`;return s},
 kule:(x,y,l)=>shadow(x,y+4,14,5)+(l<=1?`<path d="M${x-9} ${y}L${x-6} ${y-38}M${x+9} ${y}L${x+6} ${y-38}M${x-8} ${y-10}L${x+8} ${y-24}M${x+8} ${y-10}L${x-8} ${y-24}" stroke="#6a4524" stroke-width="2.4"/><rect x="${x-10}" y="${y-44}" width="20" height="7" fill="#8a5a2c"/>`+poly([x-12,y-44,x,y-56,x+12,y-44],ROOFS.thatch)
   :tower(x,y,10,l>=3?48:40,{cren:1,col:'#a39e93'})+(l>=3?`<ellipse class="glow" cx="${x}" cy="${y-54}" rx="6" ry="8" fill="url(#g-fire)"/>`:'')+flagPole(x+6,y-(l>=3?52:44),12,KC(myK()))),
 tarla:(x,y,l,p)=>{const S=[['#9db54a','#86a03a'],['#e0be5a','#c9a23f'],['#a07a45','#8a6838'],['#f0f2f3','#dde2e5']][AS];let s='';
   for(let i=0;i<5;i++)s+=`<path d="M${x-50+i*4} ${y-18+i*10}l92 -8" stroke="${S[1]}" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
   if(AS===1&&l>=2)s+=`<path d="M${x+20} ${y+12}a8 9 0 0 1 16 0z" fill="#d9b55a" stroke="#9a7a30"/><path d="M${x-36} ${y+18}a7 8 0 0 1 14 0z" fill="#d9b55a" stroke="#9a7a30"/>`;
   if(l>=2)s+=house(x-34,y-6,{w:18,h:12,d:12,rh:10,roof:ROOFS.thatch,tex:'pt-thatch',chim:1.1});if(l>=3)s+=`<path d="M${x+6} ${y+4}v-16M${x} ${y-8}h12" stroke="#5a3a1c" stroke-width="1.6"/><circle cx="${x+6}" cy="${y-14}" r="3" fill="#e8c49a"/><path d="M${x+2} ${y-17}h8" stroke="#8a5a2c" stroke-width="2"/>`;
   if(AS<2)s+=person(x+30,y-6,'#6a5a3a');return s},
 bag:(x,y,l)=>{let s='';const c=AS===3?'#7a6a5a':AS===2?'#a8643a':'#4f7a34';for(let r=0;r<3+l;r++)for(let k=0;k<6;k++){const X=x-40+k*14+r*3,Y=y-14+r*8-k*1.4;s+=`<path d="M${X} ${Y}v-8" stroke="#6a4524" stroke-width="1.2"/><circle cx="${X}" cy="${Y-8}" r="3.6" fill="${c}"/>${AS===1||AS===2?`<circle cx="${X+2}" cy="${Y-6}" r="1.4" fill="#6a2a5a"/>`:''}`}
   if(l>=2)s+=house(x+38,y+12,{w:16,h:12,d:10,rh:9,roof:ROOFS.red});return s},
 agil:(x,y,l)=>{let s=shadow(x,y+4,30,9)+fence(x-30,y+10,x+30,y+10,10)+fence(x-30,y+10,x-24,y-14,4)+fence(x+30,y+10,x+34,y-14,4)+hall(x+14,y-12,{w:20,h:10,d:10,rh:8,roof:ROOFS.thatch});
   const sp=[[-16,0],[-2,4],[8,-2],[-10,-8],[18,2],[0,-10],[-20,-6]];sp.slice(0,2+l*2).forEach(([a,b],i)=>s+=sheep(x+a,y+b+6,i*.7));return s},
 oduncu:(x,y,l)=>{let s=shadow(x,y+4,26,8)+hall(x+8,y-2,{w:22,h:11,d:10,rh:9,roof:ROOFS.brown,chim:l>=2?.6:0});
   const log=(X,Y)=>`<rect x="${X-10}" y="${Y-4}" width="20" height="4" rx="2" fill="#8a5a2c" stroke="#4a2c14" stroke-width=".6"/><circle cx="${X+10}" cy="${Y-2}" r="2" fill="#d9b07a" stroke="#4a2c14" stroke-width=".5"/>`;
   for(let i=0;i<l+1;i++)s+=log(x-16,y+10-i*4)+(i<l?log(x-12,y+10-i*4-2):'');s+=`<ellipse cx="${x+6}" cy="${y+12}" rx="4" ry="2" fill="#a0703a"/><path d="M${x+6} ${y+11}l5-7" stroke="#5a3a1c" stroke-width="1.3"/><path d="M${x+10} ${y+4}l3-1 1 3z" fill="#9a9aa0"/>`+person(x+16,y+14,'#5a6a2a');
   if(l>=3)s+=`<path d="M${x-30} ${y+16}l8-8M${x-22} ${y+16}l-8-8" stroke="#6a4524" stroke-width="2"/>`;return s},
 tasocagi:(x,y,l)=>{let s=shadow(x,y+4,28,8)+poly([x-30,y+6,x-22,y-26,x+2,y-34,x+24,y-18,x+30,y+6],'#8d877c')+poly([x-22,y-26,x+2,y-34,x+4,y-20,x-14,y-14],'#a8a296')+`<path d="M${x-14} ${y-6}l10 -14M${x+6} ${y-8}l8 -10" stroke="#5a554c" stroke-width="1.2"/>`;
   const blk=(X,Y)=>`<rect x="${X-5}" y="${Y-6}" width="10" height="6" fill="#c9c3b5" stroke="#6a645a" stroke-width=".7"/><path d="M${X+5} ${Y-6}l3-2v6l-3 2" fill="#9a9488"/>`;for(let i=0;i<l+1;i++)s+=blk(x-12+i*10,y+14-(i%2)*3);
   if(l>=3)s+=`<path d="M${x+20} ${y+12}V${y-30}l-20 8" stroke="#6a4524" stroke-width="2.2" fill="none"/><path d="M${x+2} ${y-22}v10" stroke="#3a3a3a" stroke-width=".8"/>`+blk(x+2,y-8);return s+person(x+18,y+16,'#6a5a3a')},
 maden:(x,y,l)=>{let s=shadow(x,y+4,28,8)+poly([x-32,y+6,x-18,y-30,x+6,y-38,x+28,y-16,x+32,y+6],'#7d786e')+poly([x-18,y-30,x+6,y-38,x+10,y-22,x-8,y-18],'#958f84');
   const ent=(X,Y)=>`<path d="M${X-9} ${Y}v-14a9 7 0 0 1 18 0v14z" fill="#1e1712"/><path d="M${X-10} ${Y}v-15h20v15M${X-11} ${Y-15}h22" stroke="#6a4524" stroke-width="2.4" fill="none"/>`;
   s+=ent(x-4,y+4);if(l>=3)s+=ent(x+18,y-8);s+=`<path d="M${x-4} ${y+4}l20 10M${x} ${y+3}l20 10" stroke="#5a5048" stroke-width="1"/><rect x="${x+10}" y="${y+4}" width="10" height="6" fill="#5a4a3a" stroke="#2a2018" stroke-width=".7" transform="rotate(26 ${x+15} ${y+7})"/><circle cx="${x+14}" cy="${y+5}" r="2" fill="#6a5a6a"/>`;
   if(l>=2)s+=`<path d="M${x-30} ${y+14}a8 5 0 0 1 16 0z" fill="#5a4a52"/>`;return s},
 balikci:(x,y,l)=>{let s=`<path d="M${x-30} ${y}h40v5h-40z" fill="#8a5a2c" stroke="#4a2c14" stroke-width=".7"/><path d="M${x-26} ${y+5}v6M${x-10} ${y+5}v6M${x+6} ${y+5}v6" stroke="#4a2c14" stroke-width="1.6"/>`;
   const boat=(X,Y,d)=>`<g class="boat" style="animation-delay:${d}s"><path d="M${X-12} ${Y}h24l-5 5h-14z" fill="#7a4a26" stroke="#3a2410" stroke-width=".7"/><path d="M${X} ${Y}v-16" stroke="#3a2410" stroke-width="1"/><path d="M${X+1} ${Y-15}l9 12h-9z" fill="#efe6d2"/></g>`;
   s+=boat(x+18,y+16,0)+(l>=3?boat(x-6,y+24,1.2):'');s+=`<path d="M${x-30} ${y-2}v-12M${x-16} ${y-2}v-12M${x-30} ${y-12}h14" stroke="#5a3a1c" stroke-width="1.3"/><path d="M${x-27} ${y-12}v5M${x-23} ${y-12}v5M${x-19} ${y-12}v5" stroke="#9ab0b8" stroke-width="2"/>`;
   if(l>=2)s+=house(x-38,y-4,{w:16,h:12,d:10,rh:9,roof:ROOFS.blue,chim:.5});return s+person(x-4,y-1,'#2a4a6a')}};
function bldArt(b,lvl,x,y,p){const f=ARTF[b];return f?f(x,y,Math.max(1,lvl),p):''}
/* seviye rozeti */
const lvlBadge=(x,y,l,cat)=>`<g class="lvb"><path d="M${x-9} ${y-10}h18v12l-9 6-9-6z" fill="${CATC[cat]}" stroke="#2b1d10" stroke-width="1.4"/><text x="${x}" y="${y+1}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff8e6">${l}</text></g>`;
/* küçük resim (paneller için) */
function thumb(b,l,cls='thumb'){const big=b==='konak';return`<svg class="${cls}" viewBox="${big?'-75 -110 150 140':'-50 -70 100 90'}" aria-hidden="true">${b==='sur'?tower(-22,10,12,40,{roof:l>=3?ROOFS.slate:null})+`<rect x="-14" y="-22" width="28" height="32" fill="#8d8a82"/><rect x="-14" y="-22" width="28" height="32" fill="url(#pt-brick)"/><path d="M-7 10v-10a7 7 0 0 1 14 0v10" fill="#2a1a0e"/>`+tower(22,10,12,40,{roof:l>=3?ROOFS.slate:null,flag:KC(myK())}):bldArt(b,l,0,big?10:4)}</svg>`}
function artDefsOnce(){if(document.getElementById('artdefs'))return;const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.id='artdefs';d.setAttribute('width','0');d.setAttribute('height','0');d.style.position='absolute';d.innerHTML=`<defs>${ART_DEFS}</defs>`;document.body.appendChild(d)}
