/* ---------- 7) Ara sahneler (sinema) ----------
   Her sahne SAHNELER[id]={sure, baslik?, altyazi:[[t0,t1,'metin'],…], ses?:[[t,'boru']], ciz(g,t,SN)}.
   Çizim 640×400 mantıksal alanda yapılır; ekran ölçeği motorun işi.
   "Hareketi azalt" açıksa sahne altyazı altyazı, durağan karelerle ilerler. */
const SAHNELER={};
const CW=640,CH=400;
let CN=null;

const SN={
  koyult(h,k){if(h[0]!=='#')return h;const n=parseInt(h.slice(1),16);return `rgb(${(n>>16)*k|0},${(n>>8&255)*k|0},${(n&255)*k|0})`},
  rr(seed){let s=(seed>>>0)||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}},
  gok(g,renk){const gr=g.createLinearGradient(0,0,0,CH);renk.forEach((c,i)=>gr.addColorStop(i/(renk.length-1),c));g.fillStyle=gr;g.fillRect(0,0,CW,CH)},
  gunes(g,x,y,r,c='#fff1c4',hale=.35){const gr=g.createRadialGradient(x,y,0,x,y,r*5);gr.addColorStop(0,`rgba(255,236,190,${hale})`);gr.addColorStop(1,'rgba(255,236,190,0)');g.fillStyle=gr;g.fillRect(x-r*5,y-r*5,r*10,r*10);g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},
  hilalAy(g,x,y,r,c='#f4ecd0'){g.save();g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(x+r*.45,y-r*.15,r*.9,0,7);g.fill();g.restore()},
  yildizlar(g,n,seed,a=1){const r=SN.rr(seed);for(let i=0;i<n;i++){g.fillStyle=`rgba(255,250,230,${(.3+r()*.7)*a})`;g.fillRect(r()*CW,r()*CH*.55,1.2,1.2)}},
  sirt(g,y,gen,renk,seed,kay=0,puruz=1){ // dağ ya da tepe silsilesi
    const r=SN.rr(seed),f=[r()*6,r()*6,r()*6,r()*6];g.fillStyle=renk;g.beginPath();g.moveTo(0,CH);
    for(let x=0;x<=CW+8;x+=6){const X=x+kay;const h=Math.sin(X*.006+f[0])*.5+Math.sin(X*.017+f[1])*.3*puruz+Math.sin(X*.041+f[2])*.12*puruz+Math.sin(X*.09+f[3])*.05*puruz;g.lineTo(x,y-h*gen-gen*.4)}
    g.lineTo(CW,CH);g.closePath();g.fill()},
  zemin(g,y,c1,c2){const gr=g.createLinearGradient(0,y,0,CH);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,y,CW,CH-y)},
  bulut(g,x,y,s,a=.5,c='255,240,220'){g.fillStyle=`rgba(${c},${a})`;for(const [dx,dy,r] of [[0,0,22],[24,-8,18],[46,2,20],[-22,4,16],[22,8,20]]){g.beginPath();g.ellipse(x+dx*s,y+dy*s,r*s*1.4,r*s*.7,0,0,7);g.fill()}},
  su(g,y0,y1,c1,c2,t,isik='rgba(255,240,210,.35)'){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,y0,CW,y1-y0);
    g.strokeStyle=isik;g.lineWidth=1;for(let i=0;i<26;i++){const y=y0+((i*37)%(y1-y0)),x=((i*113+t*(10+i%5*4))%(CW+80))-40,w=14+(i%4)*10;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.stroke()}},
  sis(g,t,a=.35,y0=200){for(let i=0;i<7;i++){const x=((i*170+t*12*(1+i%3*.4))%(CW+400))-200,y=y0+(i%4)*40;const gr=g.createRadialGradient(x,y,0,x,y,180);gr.addColorStop(0,`rgba(225,228,224,${a})`);gr.addColorStop(1,'rgba(225,228,224,0)');g.fillStyle=gr;g.fillRect(x-180,y-180,360,360)}},
  kar(g,t,n=120,seed=3){const r=SN.rr(seed);g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<n;i++){const sx=r()*CW,sp=20+r()*40,ph=r()*CH,s=.8+r()*1.8;const y=(ph+t*sp)%CH,x=(sx+Math.sin(t*.8+i)*14+t*18)%CW;g.beginPath();g.arc(x,y,s,0,7);g.fill()}},
  isik(g,x,y,r,c='255,200,120',a=.5){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${c},${a})`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)},
  vinyet(g,a=.55){const gr=g.createRadialGradient(CW/2,CH/2,CH*.35,CW/2,CH/2,CH*.95);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,`rgba(0,0,0,${a})`);g.fillStyle=gr;g.fillRect(0,0,CW,CH)},
  ort(g,c,a){g.fillStyle=c;g.globalAlpha=a;g.fillRect(0,0,CW,CH);g.globalAlpha=1},
  kamera(g,t0,t1,t,z0,z1,cx=CW/2,cy=CH/2){const k=Math.min(1,Math.max(0,(t-t0)/(t1-t0))),e=k*k*(3-2*k),z=z0+(z1-z0)*e;g.translate(cx,cy);g.scale(z,z);g.translate(-cx,-cy)},
  ara(a,b,t,t0,t1){const k=Math.min(1,Math.max(0,(t-t0)/(t1-t0)));const e=k*k*(3-2*k);return a+(b-a)*e},

  // ---- figürler (yandan) ----
  atli(g,x,y,s,c,faz,o={}){const yon=o.yon||1,at=o.at||'#3b2a1d',kos=o.kos?1:.45;g.save();g.translate(x,y);g.scale(s*yon,s);
    const b=Math.sin(faz*2)*1.2*kos;g.translate(0,-b);
    g.strokeStyle=at;g.lineCap='round';g.lineJoin='round';
    [[-9,0,1],[-6,1.6,.8],[7,.8,1],[10,2.4,.8]].forEach(([lx,ph,k])=>{const a=Math.sin(faz+ph)*.55*kos;const kx=lx+Math.sin(a)*6,ky=-6.5,ax=lx+Math.sin(a)*8-(lx<0?1.5:-.5);
      g.lineWidth=3.2*k+.4;g.beginPath();g.moveTo(lx,-13);g.lineTo(kx,ky);g.stroke();g.lineWidth=2.2*k+.3;g.beginPath();g.moveTo(kx,ky);g.lineTo(ax,b+.5);g.stroke();
      g.fillStyle='#1a120c';g.fillRect(ax-1.4,b-.6,2.8,1.6)});
    const gr=g.createLinearGradient(0,-22,0,-8);gr.addColorStop(0,at);gr.addColorStop(1,SN.koyult(at,.6));g.fillStyle=gr;
    g.beginPath();g.ellipse(0,-15,13.5,6.6,0,0,7);g.fill();
    g.fillStyle=at;g.beginPath();g.moveTo(8,-19);g.quadraticCurveTo(13,-31,18,-31.5);g.lineTo(23.5,-26.5);g.quadraticCurveTo(24,-24.5,21.5,-24);g.quadraticCurveTo(16,-22,12.5,-12.5);g.fill();
    g.strokeStyle=SN.koyult(at,.5);g.lineWidth=2;g.beginPath();g.moveTo(9,-21);g.quadraticCurveTo(13,-30,17.5,-31.5);g.stroke();
    g.fillStyle=SN.koyult(at,.5);g.beginPath();g.moveTo(16,-31);g.lineTo(17,-34.5);g.lineTo(18.6,-31);g.fill();
    g.strokeStyle=SN.koyult(at,.7);g.lineWidth=3;g.beginPath();g.moveTo(-12.5,-17);g.quadraticCurveTo(-20,-14+Math.sin(faz)*2,-17.5,-3.5);g.stroke();
    if(o.zirh){g.fillStyle=o.zirh;g.beginPath();g.ellipse(0,-15,12.5,5,0,0,3.2);g.fill()}
    if(o.eyer!==false){g.fillStyle=o.eyer||'#7a2a22';g.beginPath();g.ellipse(-1,-20.5,5.5,2.2,0,0,7);g.fill()}
    // binici
    g.fillStyle=c;g.beginPath();g.moveTo(-3,-19);g.lineTo(3,-19);g.lineTo(2.4,-33);g.lineTo(-2.6,-33);g.fill();
    g.fillStyle=o.ten||'#c99a72';g.beginPath();g.arc(0,-36,3.2,0,7);g.fill();
    SN.basBezi(g,0,-36,o.bas,c);
    if(o.mizrak){g.strokeStyle='#d9ccb0';g.lineWidth=1.2;g.beginPath();g.moveTo(3,-24);g.lineTo(o.mizrak==='dik'?6:26,o.mizrak==='dik'?-62:-42);g.stroke();
      if(o.flama){g.fillStyle=o.flama;g.beginPath();const tx=o.mizrak==='dik'?6:26,ty=o.mizrak==='dik'?-62:-42;g.moveTo(tx,ty);g.lineTo(tx-10,ty+3+Math.sin(faz*3)*2);g.lineTo(tx-1,ty+6);g.fill()}}
    if(o.yay){g.strokeStyle='#6b4a28';g.lineWidth=1.4;g.beginPath();g.arc(6,-27,7,-1.2,1.2);g.stroke()}
    if(o.beyaz){g.fillStyle='#f6f1e4';g.beginPath();g.moveTo(-3.4,-19);g.lineTo(3.4,-19);g.lineTo(2.6,-33);g.lineTo(-2.8,-33);g.fill()}
    g.restore()},
  basBezi(g,x,y,tur,c){if(!tur)return;g.save();
    if(tur==='kavuk'){g.fillStyle='#efe6d2';g.beginPath();g.ellipse(x,y-3,4.4,3.4,0,0,7);g.fill()}
    else if(tur==='bork'){g.fillStyle='#eae0c8';g.beginPath();g.moveTo(x-3.5,y-2);g.lineTo(x,y-13);g.lineTo(x+3.5,y-2);g.fill()}
    else if(tur==='migfer'){g.fillStyle='#8d8f8e';g.beginPath();g.moveTo(x-3.6,y-1);g.quadraticCurveTo(x,y-10,x+3.6,y-1);g.fill()}
    else if(tur==='sorguc'){g.fillStyle='#9a9b98';g.beginPath();g.arc(x,y-1.6,3.6,Math.PI,0);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(x-1,y-5);g.quadraticCurveTo(x-6,y-12,x-9,y-6);g.lineTo(x+1,y-4);g.fill()}
    else if(tur==='tac'){g.fillStyle='#d9b45c';g.fillRect(x-3.4,y-6,6.8,3);for(const d of [-3,0,3]){g.beginPath();g.moveTo(x+d-1.2,y-6);g.lineTo(x+d,y-9);g.lineTo(x+d+1.2,y-6);g.fill()}}
    else if(tur==='sapka'){g.fillStyle='#3a2a1d';g.beginPath();g.ellipse(x,y-2.5,5.6,1.4,0,0,7);g.fill();g.beginPath();g.arc(x,y-3,3,Math.PI,0);g.fill()}
    g.restore()},
  piyade(g,x,y,s,c,faz,o={}){const yon=o.yon||1,yur=o.dur?0:1;g.save();g.translate(x,y);g.scale(s*yon,s);
    g.strokeStyle=o.koyu||'#2a1f16';g.lineWidth=2.2;g.lineCap='round';
    for(const ph of [0,Math.PI]){const a=Math.sin(faz+ph)*.45*yur;g.beginPath();g.moveTo(0,-11);g.lineTo(Math.sin(a)*6,0);g.stroke()}
    g.fillStyle=c;g.beginPath();g.moveTo(-3.2,-11);g.lineTo(3.2,-11);g.lineTo(2.6,-23);g.lineTo(-2.6,-23);g.fill();
    g.fillStyle=o.ten||'#c99a72';g.beginPath();g.arc(0,-26,3,0,7);g.fill();SN.basBezi(g,0,-26,o.bas,c);
    if(o.mizrak){g.strokeStyle='#d6c8a8';g.lineWidth=1.1;g.beginPath();g.moveTo(3,-6);g.lineTo(o.mizrak==='ileri'?18:4,o.mizrak==='ileri'?-24:-44);g.stroke()}
    if(o.tufek){g.strokeStyle='#4a3420';g.lineWidth=1.6;g.beginPath();g.moveTo(1,-14);g.lineTo(4,-36);g.stroke()}
    if(o.kalkan){g.fillStyle=o.kalkan;g.beginPath();g.ellipse(4,-17,3.6,6,0,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.8;g.stroke()}
    if(o.yay){g.strokeStyle='#6b4a28';g.lineWidth=1.3;g.beginPath();g.arc(4,-18,7,-1.3,1.3);g.stroke()}
    g.restore()},
  // derinlikli kalabalık: n kişi, art arda satırlar; tur: 'atli'|'piyade'
  kalabalik(g,o){const r=SN.rr(o.seed||7),satir=o.satir||3;
    for(let k=satir-1;k>=0;k--){const y=o.y-k*(o.ara||9),s=(o.s||1)*(1-k*.08),koyu=1-k*.18;
      for(let i=0;i<o.n;i++){const x=o.x0+i*(o.dx||18)+(r()-.5)*6+(k%2)*(o.dx||18)/2;if(x<-40||x>CW+40)continue;const faz=(o.faz||0)+i*1.3+k;
        g.globalAlpha=koyu;if(o.tur==='atli')SN.atli(g,x,y+(r()-.5)*3,s,o.c,faz,o.o||{});else SN.piyade(g,x,y+(r()-.5)*3,s,o.c,faz,o.o||{});}}
    g.globalAlpha=1},
  sancak(g,x,y,h,c,t,o={}){g.strokeStyle='#3a2a18';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.stroke();
    if(o.tug){g.fillStyle='#e9e0c8';for(let i=0;i<5;i++){g.beginPath();g.ellipse(x+Math.sin(t*2+i)*1.5,y-h+6+i*3,3.2-i*.3,4,0,0,7);g.fill()}g.fillStyle='#d9b45c';g.beginPath();g.arc(x,y-h-2,3,0,7);g.fill();return}
    const w=o.w||h*.55,hh=o.yuk||h*.32;g.fillStyle=c;g.beginPath();g.moveTo(x,y-h);
    for(let i=0;i<=10;i++){const k=i/10;g.lineTo(x+k*w,y-h+Math.sin(t*4-k*5)*hh*.18*k)}
    for(let i=10;i>=0;i--){const k=i/10;g.lineTo(x+k*w,y-h+hh+Math.sin(t*4-k*5)*hh*.18*k)}g.fill();
    if(o.isaret){g.fillStyle=o.isaret;g.beginPath();g.arc(x+w*.45,y-h+hh*.5+Math.sin(t*4-2.2)*hh*.08,hh*.22,0,7);g.fill()}},
  cadir(g,x,y,s,c,serit){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.moveTo(-22,0);g.quadraticCurveTo(-8,-16,0,-28);g.quadraticCurveTo(8,-16,22,0);g.fill();
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(0,-28);g.quadraticCurveTo(8,-16,22,0);g.lineTo(4,0);g.fill();
    if(serit){g.strokeStyle=serit;g.lineWidth=2;g.beginPath();g.moveTo(-16,-6);g.quadraticCurveTo(0,-12,16,-6);g.stroke()}
    g.fillStyle='rgba(30,15,5,.75)';g.beginPath();g.moveTo(-4,0);g.lineTo(0,-10);g.lineTo(4,0);g.fill();g.restore()},
  sur(g,x0,x1,y,h,c,o={}){g.fillStyle=c;const gd=o.gedik;
    const parca=(a,b)=>{g.fillRect(a,y-h,b-a,h);for(let x=a;x<b-4;x+=9)g.fillRect(x,y-h-5,5,5)};
    if(gd){parca(x0,gd[0]);parca(gd[1],x1);g.fillStyle=c;g.beginPath();g.moveTo(gd[0],y-h*.3);for(let x=gd[0];x<=gd[1];x+=6)g.lineTo(x,y-h*(.15+.25*Math.abs(Math.sin(x*.7))));g.lineTo(gd[1],y);g.lineTo(gd[0],y);g.fill()}else parca(x0,x1);
    g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;for(let yy=y-h+8;yy<y;yy+=8){g.beginPath();g.moveTo(x0,yy);g.lineTo(x1,yy);g.stroke()}
    for(const k of o.kuleler||[]){if(gd&&k>gd[0]-10&&k<gd[1]+10)continue;g.fillStyle=c;g.fillRect(k-11,y-h-18,22,h+18);for(let x=k-11;x<k+11;x+=7)g.fillRect(x,y-h-23,4,5);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(k-2,y-h-8,4,7)}
    if(o.kapi){g.fillStyle='rgba(20,10,5,.8)';g.beginPath();g.moveTo(o.kapi-9,y);g.lineTo(o.kapi-9,y-14);g.arc(o.kapi,y-14,9,Math.PI,0);g.lineTo(o.kapi+9,y);g.fill()}},
  sehir(g,x0,x1,y,c,seed,o={}){const r=SN.rr(seed);g.fillStyle=c;for(let x=x0;x<x1;){const w=10+r()*18,h=8+r()*22;g.fillRect(x,y-h,w,h);x+=w-2}
    for(const k of o.kubbe||[]){g.beginPath();g.arc(k[0],y-k[1],k[2],Math.PI,0);g.fill();g.fillRect(k[0]-k[2],y-k[1],k[2]*2,k[1])}
    for(const m of o.minare||[]){g.fillRect(m[0]-2,y-m[1],4,m[1]);g.beginPath();g.moveTo(m[0]-3,y-m[1]);g.lineTo(m[0],y-m[1]-9);g.lineTo(m[0]+3,y-m[1]);g.fill()}
    for(const k of o.kule||[]){g.fillRect(k[0]-6,y-k[1],12,k[1]);for(let x=k[0]-6;x<k[0]+6;x+=5)g.fillRect(x,y-k[1]-4,3,4)}},
  gemi(g,x,y,s,c,t,o={}){g.save();g.translate(x,y+Math.sin(t*1.6+x)*1.2);g.scale(s*(o.yon||1),s);
    g.fillStyle=o.govde||'#3a2616';g.beginPath();g.moveTo(-34,-6);g.quadraticCurveTo(-30,4,-20,6);g.lineTo(22,6);g.quadraticCurveTo(32,2,38,-9);g.lineTo(30,-6);g.lineTo(-34,-6);g.fill();
    if(o.kurek!==false){g.strokeStyle='#5a3e24';g.lineWidth=1;for(let i=0;i<9;i++){const a=Math.sin(t*3+i*.2)*.35;const xx=-24+i*6;g.beginPath();g.moveTo(xx,0);g.lineTo(xx-3+Math.sin(a)*6,10);g.stroke()}}
    g.strokeStyle='#2a1c10';g.lineWidth=1.6;g.beginPath();g.moveTo(2,-6);g.lineTo(2,-44);g.stroke();
    if(o.yelken!==false){g.fillStyle=c;g.beginPath();g.moveTo(2,-44);g.quadraticCurveTo(22+Math.sin(t)*2,-30,4,-12);g.lineTo(2,-12);g.fill()}
    if(o.fener){SN.isik(g,-30,-10,26,'255,190,90',.7);g.fillStyle='#ffd27a';g.beginPath();g.arc(-30,-10,2,0,7);g.fill()}
    if(o.flama){g.fillStyle=o.flama;g.beginPath();g.moveTo(2,-44);g.lineTo(12,-42+Math.sin(t*4)*1.5);g.lineTo(2,-39);g.fill()}
    g.restore()},
  top(g,x,y,s,yon=1,patla=0){g.save();g.translate(x,y);g.scale(s*yon,s);g.fillStyle='#3a2a1a';g.beginPath();g.arc(-6,0,7,0,7);g.fill();g.fillStyle='#5a4a3a';g.beginPath();g.arc(-6,0,2.4,0,7);g.fill();
    g.fillStyle='#4b4f53';g.save();g.rotate(-.18);g.fillRect(-14,-10,34,9);g.fillStyle='#6a6e72';g.fillRect(18,-11,4,11);g.restore();
    if(patla>0){SN.isik(g,26,-9,30*patla,'255,210,120',.9*patla);g.fillStyle=`rgba(255,240,180,${patla})`;g.beginPath();g.arc(26,-9,6*patla,0,7);g.fill()}g.restore()},
  duman(g,x,y,t,s=1,seed=1){const r=SN.rr(seed);if(t<0)return;for(let i=0;i<10;i++){const a=r()*6.28,sp=8+r()*22,k=Math.min(1,t/3);const xx=x+Math.cos(a)*sp*k*s+t*6*s,yy=y-t*10*s*r()+Math.sin(a)*sp*k*.5*s;
      g.fillStyle=`rgba(210,205,195,${Math.max(0,.55-t*.12)})`;g.beginPath();g.arc(xx,yy,(6+t*7)*s*(.6+r()*.6),0,7);g.fill()}},
  ates(g,x,y,s,t){for(let i=0;i<6;i++){const ph=t*7+i*1.7,h=(14+Math.sin(ph)*5)*s,w=(5-i*.5)*s;g.fillStyle=i<2?'rgba(255,90,30,.8)':i<4?'rgba(255,160,40,.85)':'rgba(255,235,150,.9)';
      g.beginPath();g.moveTo(x-w+Math.sin(ph)*s,y);g.quadraticCurveTo(x-w*.6,y-h*.6,x+Math.sin(ph*1.3)*2*s,y-h);g.quadraticCurveTo(x+w*.6,y-h*.6,x+w+Math.sin(ph)*s,y);g.fill()}
    SN.isik(g,x,y-8*s,40*s,'255,150,60',.45)},
  fil(g,x,y,s,c,faz,o={}){const yon=o.yon||1;g.save();g.translate(x,y);g.scale(s*yon,s);g.fillStyle=c;
    for(const [lx,ph] of [[-14,0],[-7,2],[9,1],[15,3]]){const a=Math.sin(faz+ph)*.25;g.save();g.translate(lx,-14);g.rotate(a);g.fillRect(-3.4,0,6.8,15);g.restore()}
    g.beginPath();g.ellipse(0,-24,22,13,0,0,7);g.fill();g.beginPath();g.ellipse(20,-26,9,9,0,0,7);g.fill();
    g.strokeStyle=c;g.lineWidth=4.5;g.lineCap='round';g.beginPath();g.moveTo(27,-24);g.quadraticCurveTo(31+Math.sin(faz)*2,-10,27+Math.sin(faz*1.3)*3,-4);g.stroke();
    g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(15,-25,6,8,0,0,7);g.fill();
    g.strokeStyle='#efe9dc';g.lineWidth=1.6;g.beginPath();g.moveTo(25,-19);g.quadraticCurveTo(31,-16,32,-20);g.stroke();
    if(o.kule){g.fillStyle=o.kule;g.fillRect(-11,-46,18,12);g.fillStyle='#6b4a28';g.fillRect(-12,-35,20,3);if(o.kisi){g.fillStyle=o.kisi;g.fillRect(-4,-54,4,8);g.beginPath();g.arc(-2,-56,2.4,0,7);g.fill()}}
    if(o.ortu){g.fillStyle=o.ortu;g.beginPath();g.ellipse(-2,-30,13,8,0,0,7);g.fill()}
    g.restore()},
  deve(g,x,y,s,faz,ates,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#8a6a42';g.strokeStyle='#8a6a42';g.lineWidth=2.4;g.lineCap='round';
    for(const [lx,ph] of [[-9,0],[-5,2],[7,1],[11,3]]){const a=Math.sin(faz+ph)*.5;g.beginPath();g.moveTo(lx,-14);g.lineTo(lx+Math.sin(a)*8,0);g.stroke()}
    g.beginPath();g.ellipse(0,-18,13,6,0,0,7);g.fill();g.beginPath();g.ellipse(-2,-25,6,5,0,0,7);g.fill();
    g.beginPath();g.moveTo(10,-20);g.quadraticCurveTo(16,-24,15,-32);g.lineTo(20,-33);g.lineTo(18,-29);g.quadraticCurveTo(18,-22,12,-16);g.fill();
    if(ates){g.fillStyle='#a08050';g.fillRect(-9,-33,14,7);SN.ates(g,-2,-32,.8,t)}g.restore()},
  kisi(g,x,y,s,c,o={}){const yon=o.yon||1;g.save();g.translate(x,y);g.scale(s*yon,s);const nefes=Math.sin((o.t||0)*1.6)*.6;
    g.fillStyle=c;g.beginPath();g.moveTo(-9,0);g.lineTo(-7,-34);g.quadraticCurveTo(0,-40-nefes,7,-34);g.lineTo(9,0);g.fill();
    if(o.kusak){g.fillStyle=o.kusak;g.fillRect(-7.5,-22,15,3)}
    g.strokeStyle=c;g.lineWidth=4;g.lineCap='round';const kol=o.kol||0;g.beginPath();g.moveTo(5,-32);g.lineTo(9+kol*4,-22-kol*16);g.stroke();
    g.fillStyle=o.ten||'#c99a72';g.beginPath();g.arc(0,-43-nefes,5.4,0,7);g.fill();
    if(o.sakal){g.fillStyle=o.sakal;g.beginPath();g.moveTo(-4,-41);g.quadraticCurveTo(2,-30,5,-41);g.fill()}
    if(o.bas==='kavuk'){g.fillStyle='#f1e9d6';g.beginPath();g.ellipse(0,-49-nefes,7,5.5,0,0,7);g.fill();if(o.sorguc){g.fillStyle=o.sorguc;g.fillRect(-1,-58-nefes,2,6)}}
    if(o.bas==='tac'){g.fillStyle='#d9b45c';g.fillRect(-5.5,-52-nefes,11,4);for(const d of [-4,0,4]){g.beginPath();g.moveTo(d-1.6,-52-nefes);g.lineTo(d,-57-nefes);g.lineTo(d+1.6,-52-nefes);g.fill()}}
    if(o.bas==='migfer'){g.fillStyle='#8d8f8e';g.beginPath();g.arc(0,-45-nefes,6,Math.PI,0);g.fill();g.fillRect(-1,-55-nefes,2,5)}
    if(o.bas==='bork'){g.fillStyle='#efe6d2';g.beginPath();g.moveTo(-5.5,-46-nefes);g.lineTo(0,-62-nefes);g.lineTo(5.5,-46-nefes);g.fill()}
    g.restore()},
  baslik(g,metin,alt,t,t0,t1){const a=Math.min(1,Math.max(0,Math.min((t-t0)/.8,(t1-t)/.8)));if(a<=0)return;g.save();g.globalAlpha=a;g.textAlign='center';
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,CH/2-46,CW,82);g.fillStyle='#f3e2b8';g.font='700 40px "Alegreya SC", Georgia, serif';g.fillText(metin,CW/2,CH/2+2);
    if(alt){g.font='500 16px "Alegreya Sans", sans-serif';g.fillStyle='#e0cfa6';g.fillText(alt,CW/2,CH/2+26)}g.restore()}
};

function sinemaOyna(id,bitince){
  const sc=SAHNELER[id];if(!sc){bitince();return}
  goster('scr-cine');
  const cvs=$('cineCv'),g=cvs.getContext('2d');
  const az=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(CN&&CN.raf)cancelAnimationFrame(CN.raf);
  CN={id,sc,t:az?0:0,bitince,son:performance.now(),az,yazi:null,raf:0,bitti:false,adim:0};
  const boy=()=>{const r=cvs.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cvs.width=Math.max(2,r.width*d);cvs.height=Math.max(2,r.height*d)};boy();
  CN.boy=boy;addEventListener('resize',boy);
  const sesler=(sc.ses||[]).map(s=>({t:s[0],tur:s[1],c:0}));
  const yaziGoster=()=>{const y=(sc.altyazi||[]).find(a=>CN.t>=a[0]&&CN.t<a[1]);const m=y?y[2]:'';if(m!==CN.yazi){CN.yazi=m;$('cineYazi').innerHTML=m}};
  const ciz=()=>{g.setTransform(cvs.width/CW,0,0,cvs.height/CH,0,0);g.save();sc.ciz(g,CN.t,SN);g.restore();
    const k=Math.min(1,CN.t/.7,(sc.sure-CN.t)/.7);if(k<1&&!az)SN.ort(g,'#000',1-Math.max(0,k));
    $('cineIlerleme').firstChild.style.width=(CN.t/sc.sure*100)+'%';yaziGoster()};
  const bitir=()=>{if(CN.bitti)return;CN.bitti=true;cancelAnimationFrame(CN.raf);removeEventListener('resize',boy);removeEventListener('keydown',tus);$('cineYazi').innerHTML='';bitince()};
  const tus=e=>{if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();if(az&&e.key!=='Escape')ileri();else bitir()}};
  addEventListener('keydown',tus);
  $('cineAtla').onclick=bitir;
  // hareketi azalt: her altyazıda durağan kare
  const ileri=()=>{const l=sc.altyazi||[];if(CN.adim>=l.length){bitir();return}const a=l[CN.adim++];CN.t=Math.min(sc.sure-.01,(a[0]+a[1])/2);ciz()};
  $('cineDevam').style.display=az?'':'none';$('cineDevam').onclick=ileri;
  if(az){ileri();return}
  const dongu=now=>{const dt=Math.min(.05,(now-CN.son)/1000);CN.son=now;CN.t+=dt;
    for(const s of sesler)if(!s.c&&CN.t>=s.t){s.c=1;sfx(s.tur)}
    if(CN.t>=sc.sure){bitir();return}ciz();CN.raf=requestAnimationFrame(dongu)};
  CN.raf=requestAnimationFrame(dongu);
}

// test ve önizleme: bir sahnenin t anındaki karesini verilen tuvale çizer
function sahneKare(id,t,cvs){const sc=SAHNELER[id],g=cvs.getContext('2d');g.setTransform(cvs.width/CW,0,0,cvs.height/CH,0,0);g.save();sc.ciz(g,t,SN);g.restore()}
