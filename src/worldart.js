/* =============== diyar haritası sanatı =============== */
const LANDP='M60 300C40 200 70 70 200 45S520 20 640 28 900 18 962 90 992 300 962 420 900 606 760 612 460 632 300 604 80 524 60 420Z';
/* Voronoi hücreleri: her şehrin etki alanı (kenar etiketleri komşu şehri tutar) */
function voronoi(pts){const cells=[];
  for(let i=0;i<pts.length;i++){let poly=[{p:[0,0],l:-1},{p:[1000,0],l:-1},{p:[1000,640],l:-1},{p:[0,640],l:-1}];const [ax,ay]=pts[i];
    for(let j=0;j<pts.length;j++){if(i===j)continue;const [bx,by]=pts[j],mx=(ax+bx)/2,my=(ay+by)/2,nx=bx-ax,ny=by-ay,inside=q=>(q[0]-mx)*nx+(q[1]-my)*ny<=0,
      hit=(P,Q)=>{const dp=(P[0]-mx)*nx+(P[1]-my)*ny,dq=(Q[0]-mx)*nx+(Q[1]-my)*ny,t=dp/(dp-dq);return[P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t]};
      const out=[];for(let k=0;k<poly.length;k++){const A=poly[k],B=poly[(k+1)%poly.length],ai=inside(A.p),bi=inside(B.p);
        if(ai&&bi)out.push(A);else if(ai&&!bi){out.push(A);out.push({p:hit(A.p,B.p),l:j})}else if(!ai&&bi)out.push({p:hit(A.p,B.p),l:A.l})}
      poly=out;if(!poly.length)break}
    cells.push(poly)}return cells}
const R1=s=>{const x=Math.sin(s*12.9898+78.233)*43758.5453;return x-Math.floor(x)};
function inPoly(pt,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i].p,[xj,yj]=poly[j].p;if((yi>pt[1])!==(yj>pt[1])&&pt[0]<(xj-xi)*(pt[1]-yi)/(yj-yi)+xi)c=!c}return c}
/* arazi süsleri */
const W={
 dag:(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 10L-4 -22 4 -12 10 -20 26 10Z" fill="#8a8070"/><path d="M-4 -22L2 10H26L10 -20 4 -12Z" fill="#6a6254"/><path d="M-4 -22L-10 -12-4 -14 0 -9 4 -12Z" fill="#f6f2ea"/><path d="M10 -20L6 -13 10 -14 13 -10Z" fill="#f6f2ea"/></g>`,
 tepe:(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 6Q0 -18 20 6Z" fill="#a89a64"/><path d="M0 -6Q12 -4 20 6H4Z" fill="#8a7c4c"/></g>`,
 orman:(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 6L0 -12 6 6Z" fill="#2f5a30"/><path d="M2 8L9 -8 16 8Z" fill="#3d6a36"/><path d="M-14 9L-8 -6 -2 9Z" fill="#355f32"/><path d="M0 -12L6 6H2Z" fill="#0002"/></g>`,
 agac:(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-.8 6v-6h1.6v6z" fill="#5a3a1c"/><circle cx="0" cy="-3" r="5" fill="#5a7f34"/><circle cx="-2" cy="-4" r="3" fill="#6d9440"/></g>`,
 ova:(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(-12)"><rect x="-14" y="-6" width="14" height="9" fill="#c8b45a"/><rect x="0" y="-6" width="12" height="9" fill="#9bab4c"/><rect x="-12" y="3" width="22" height="7" fill="#b9a64e"/><path d="M-14 -3h14M-14 0h14M0 -3h12" stroke="#0002" stroke-width=".8"/></g>`,
 bozkir:(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 4l-3-8M-3 4l0-9M0 4l3-8M10 6l-2-6M12 6l1-6M14 6l3-5" stroke="#9a8a4a" stroke-width="1.2"/></g>`,
 kiyi:(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="0" r="1.6" fill="#a09a8a"/><path d="M-8 4q4-3 8 0t8 0" stroke="#c9b58a" stroke-width="1.2" fill="none"/></g>`};
const TERRDEC={ova:['ova','agac','ova','agac'],orman:['orman','orman','agac'],tepe:['tepe','tepe','agac'],dag:['dag','dag','tepe'],bozkir:['bozkir','bozkir','tepe'],kiyi:['kiyi','agac','ova']};
const TERRTINT={ova:'#b8c27a',orman:'#6e9450',tepe:'#c8b77e',dag:'#a59b88',bozkir:'#dcc98a',kiyi:'#cfd09a'};
/* şehir resmi: büyüklüğe göre köy, kasaba, kale */
function townArt(c,kc){const x=c.x,y=c.y+8,mine=c.lord==='p',cap=c.cap,big=cap||c.pop>=1500,mid=c.pop>=850,wl=mine&&c.id===0?G.pc.walls:c.walls;let s=`<ellipse cx="${x+3}" cy="${y+4}" rx="${big?36:mid?28:22}" ry="${big?12:9}" fill="#1a1208" opacity=".3" filter="url(#f-soft)"/>`;
  const rf=c.k==='bozkir'?'#b4824a':c.terr==='dag'?ROOFS.slate:c.terr==='kiyi'?ROOFS.blue:ROOFS.red;
  if(c.terr==='kiyi'||c.id===11)s+=`<path d="M${x+18} ${y+2}h16v3h-16z" fill="#7a4a26"/><path d="M${x+38} ${y+8}h14l-3 3h-8z" fill="#6a4020"/><path d="M${x+44} ${y+8}v-10l6 9z" fill="#efe6d2"/>`;
  const wallR=big?32:mid?24:18;
  if(wl>=2||big){s+=`<ellipse cx="${x}" cy="${y}" rx="${wallR}" ry="${wallR*.45}" fill="#cdb88e" stroke="#4d4a45" stroke-width="${3+wl}"/><ellipse cx="${x}" cy="${y}" rx="${wallR}" ry="${wallR*.45}" fill="none" stroke="#9c978c" stroke-width="${1.5+wl*.6}" stroke-dasharray="3 2"/>`}
  else s+=`<ellipse cx="${x}" cy="${y}" rx="${wallR}" ry="${wallR*.45}" fill="#c9b48a" stroke="#6a4524" stroke-width="2.4" stroke-dasharray="2 1.5"/>`;
  const hs=big?[[-18,-2],[16,-4],[-10,8],[12,8],[-24,6],[22,4]]:mid?[[-12,-1],[12,-2],[-4,8],[14,7]]:[[-9,2],[8,0],[0,8]];
  const back=hs.filter(h=>h[1]<=0),front=hs.filter(h=>h[1]>0),H=(dx,dy,i)=>house(x+dx,y+dy,{w:11,h:7,d:7,rh:6,roof:i%3===1?ROOFS.brown:rf,tex:'pt-tile',wall:'#ece0c4',doorOn:0});
  s+=back.map((h,i)=>H(h[0],h[1],i)).join('');
  if(cap){s+=tower(x-12,y+2,6,26,{roof:ROOFS.slate})+tower(x+12,y+2,6,26,{roof:ROOFS.slate,flag:kc})+house(x,y+4,{w:20,h:22,d:12,rh:10,wall:'#d6cfbe',side:'#aaa292',roof:ROOFS.slate,win2:1,lit:1,doorOn:1})}
  else if(KING[c.k].free&&!mine)s+=house(x,y+2,{w:16,h:16,d:10,rh:9,wall:'#e8dcc0',roof:ROOFS.blue,win2:1})+tower(x+12,y,4,22,{roof:ROOFS.blue});
  else if(mid)s+=tower(x,y,5,20,{roof:rf,flag:kc});
  else s+=`<path d="M${x-12} ${y-2}v-18" stroke="#3a2a1a" stroke-width="1.2"/><path class="flag" d="M${x-12} ${y-20}h10l-3 3 3 3h-10z" fill="${kc}"/>`;
  s+=front.map((h,i)=>H(h[0],h[1],i+3)).join('');
  if(wl>=2||big)for(const a of [-1,1])s+=tower(x+a*wallR,y+2,4,12,{col:'#9c978c'});
  return s}
/* şerit şeklinde isim etiketi */
/* k verilirse şeridin solunda krallık amblemi çizilir: renk körü oyuncular krallıkları simgeden de ayırt etsin */
function ribbon(x,y,txt,kc,mine,k){const w=Math.max(56,txt.length*8.4+18),em=k&&KING[k]&&KING[k].em,bx=x-w/2-7,by=y-8;
  const badge=em&&ICONS[em]?`<circle cx="${bx}" cy="${by}" r="10.5" fill="${kc}" stroke="#2b1d10" stroke-width="1.4"/><svg x="${bx-6.5}" y="${by-6.5}" width="13" height="13" viewBox="0 0 512 512" color="#fff8e6">${ICONS[em]}</svg>`:'';
  return`<g pointer-events="none"><path d="M${x-w/2-8} ${y-1}l6 -7-6 -7h10v14z" fill="${kc}" opacity=".85"/><path d="M${x+w/2+8} ${y-1}l-6 -7 6 -7h-10v14z" fill="${kc}" opacity=".85"/>
  <rect x="${x-w/2}" y="${y-17}" width="${w}" height="18" rx="2" fill="${mine?'#f3d27a':'#f3e7c8'}" stroke="#5a3a1c" stroke-width="1.2"/><rect x="${x-w/2}" y="${y-2}" width="${w}" height="3" fill="${kc}"/><text class="mlbl" x="${x}" y="${y-4}" text-anchor="middle">${esc(txt)}</text>${badge}</g>`}
const compass=(x,y)=>`<g transform="translate(${x} ${y})" opacity=".85"><circle r="30" fill="#f3e7c8" stroke="#5a3a1c" stroke-width="1.5"/><circle r="24" fill="none" stroke="#5a3a1c" stroke-width=".6"/><path d="M0 -28L5 0 0 28-5 0Z" fill="#5a3a1c"/><path d="M-28 0L0 5 28 0 0-5Z" fill="#8a6a44"/><path d="M0 -28L5 0H-5Z" fill="#a8443a"/><text y="-33" text-anchor="middle" font-size="11" font-weight="700" fill="#f3e7c8" stroke="#2b1d10" stroke-width="2.5" paint-order="stroke">K</text></g>`;
const ship=(d,dur,b)=>`<g><path d="M-10 0h20l-4 5h-12z" fill="#6a4020"/><path d="M0 0v-16M0 -15l8 12h-8zM-1 -14l-6 11h6z" stroke="#3a2410" stroke-width=".8" fill="#efe6d2"/><animateMotion dur="${dur}s" begin="${b}s" repeatCount="indefinite" path="${d}"/></g>`;
