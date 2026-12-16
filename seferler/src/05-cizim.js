/* ---------- 6) Çizim ---------- */
const cv=$('cv'),cx=cv.getContext('2d');
let olc={s:1,ox:0,oy:0,dpr:1},arazi=null;
function boyutla(){
  const dpr=Math.min(2,window.devicePixelRatio||1);const cw=innerWidth,ch=innerHeight;
  cv.width=cw*dpr;cv.height=ch*dpr;
  const top=50,alt=108,s=Math.min(cw/W,(ch-top-alt)/H);
  olc={s,dpr,ox:(cw-W*s)/2,oy:top+((ch-top-alt)-H*s)/2};
  if(B)araziCiz();
}
function araziCiz(){
  const a=B.sc.arazi,k=olc.s*olc.dpr;let rt=hsh(B.id);const rr=()=>{rt=(rt*1664525+1013904223)>>>0;return rt/4294967296};
  arazi=document.createElement('canvas');arazi.width=Math.ceil(W*k);arazi.height=Math.ceil(H*k);
  const g=arazi.getContext('2d');g.scale(k,k);
  g.fillStyle=a.zemin;g.fillRect(0,0,W,H);
  for(let i=0;i<90;i++){g.fillStyle=rr()<.5?'rgba(255,250,210,.07)':'rgba(60,50,20,.07)';g.beginPath();g.ellipse(rr()*W,rr()*H,20+rr()*70,10+rr()*40,rr()*3,0,7);g.fill()}
  for(const b of B.bolgeler.filter(b=>b.tur==='tepe')){const {x,y}=b,r=b.rx;
    const gr=g.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r*1.05);gr.addColorStop(0,'rgba(255,245,205,.34)');gr.addColorStop(.6,'rgba(150,120,60,.10)');gr.addColorStop(1,'rgba(70,50,20,.16)');
    g.fillStyle=gr;g.beginPath();g.ellipse(x,y,b.rx,b.ry,b.a||0,0,7);g.fill();
    g.strokeStyle='rgba(90,66,30,.32)';g.lineWidth=1;for(let q=.3;q<1.01;q+=.23){g.beginPath();g.ellipse(x+(1-q)*4,y+(1-q)*3,b.rx*q,b.ry*q,b.a||0,0,7);g.stroke()}
    g.strokeStyle='rgba(70,50,20,.22)';for(let i=0;i<26;i++){const t=i/26*Math.PI*2,c=Math.cos(t),sn=Math.sin(t);if(sn<-.2)continue;const x1=x+c*b.rx*.95,y1=y+sn*b.ry*.95;g.beginPath();g.moveTo(x1,y1);g.lineTo(x1+c*6,y1+sn*6);g.stroke()}}
  for(const b of B.bolgeler.filter(b=>b.tur==='bataklik')){g.save();g.translate(b.x,b.y);g.rotate(b.a||0);
    g.fillStyle='rgba(70,95,70,.38)';g.beginPath();g.ellipse(0,0,b.rx,b.ry,0,0,7);g.fill();
    for(let i=0;i<Math.round(b.rx*b.ry/90);i++){const t=rr()*7,k=Math.sqrt(rr());const x=Math.cos(t)*b.rx*k*.9,y=Math.sin(t)*b.ry*k*.9;
      if(rr()<.45){g.fillStyle='rgba(80,125,130,.55)';g.beginPath();g.ellipse(x,y,4+rr()*8,2+rr()*3,0,0,7);g.fill()}
      else{g.strokeStyle='rgba(60,80,35,.8)';g.lineWidth=1;for(let q=-1;q<=1;q++){g.beginPath();g.moveTo(x+q*2,y+3);g.lineTo(x+q*3,y-4-rr()*3);g.stroke()}}}
    g.restore()}
  for(const o of (B.sc.engeller||[]).filter(o=>o.w)){ // su ya da uçurum
    if(o.tur==='ucurum'){g.fillStyle='#5a4a3a';g.fillRect(o.x,o.y,o.w,o.h);g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<o.h;i+=14)g.fillRect(o.x,o.y+i,o.w,5);continue}
    const gr=g.createLinearGradient(o.x,o.y,o.x,o.y+o.h);gr.addColorStop(0,'#5f8fa0');gr.addColorStop(1,'#3f6f84');g.fillStyle=gr;g.fillRect(o.x,o.y,o.w,o.h);
    g.strokeStyle='rgba(230,245,250,.25)';g.lineWidth=1.2;for(let i=0;i<o.w*o.h/1800;i++){const x=o.x+rr()*o.w,y=o.y+rr()*o.h;g.beginPath();g.moveTo(x,y);g.lineTo(x+10,y);g.stroke()}
    g.strokeStyle='rgba(235,225,190,.6)';g.lineWidth=3;g.strokeRect(o.x,o.y,o.w,o.h)}
  for(const b of B.bolgeler.filter(b=>b.tur==='siper')){g.save();g.translate(b.x,b.y);g.rotate(b.a||0);const L=b.rx;
    if(b.gorunum==='hendek'){g.fillStyle='#4a3622';g.fillRect(-L,-b.ry*.5,L*2,b.ry);g.fillStyle='#8a6a42';g.fillRect(-L,-b.ry*.5-4,L*2,4);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-L,-b.ry*.5,L*2,3)}
    else if(b.gorunum==='kazik'){g.strokeStyle='#5a3a1e';g.lineWidth=2.2;for(let x=-L;x<=L;x+=7){g.beginPath();g.moveTo(x,4);g.lineTo(x+3,-7);g.stroke()}}
    else{for(let x=-L+8;x<L;x+=18){g.fillStyle='#6b4a28';g.fillRect(x-7,-5,14,10);g.fillStyle='#4a321a';g.fillRect(x-7,-1,14,2);g.fillStyle='#2a1c10';g.beginPath();g.arc(x-4,6,2.6,0,7);g.arc(x+4,6,2.6,0,7);g.fill();g.strokeStyle='#3a2614';g.lineWidth=1.4;g.beginPath();g.moveTo(x+7,0);g.lineTo(x+11,0);g.stroke()}}
    g.restore()}
  for(const b of B.bolgeler.filter(b=>b.tur==='orman')){g.fillStyle='rgba(40,55,25,.45)';g.beginPath();g.ellipse(b.x+4,b.y+5,b.rx+6,b.ry+6,b.a||0,0,7);g.fill()}
  for(let i=0;i<600;i++){const x=rr()*W,y=rr()*H;g.strokeStyle=rr()<.5?'rgba(70,80,30,.35)':'rgba(140,130,60,.4)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rr()-.5)*3,y-3-rr()*3);g.stroke()}
  if(a.dere){const y=a.dere.y;g.strokeStyle='#4f7f86';g.lineWidth=a.dere.g;g.lineCap='round';g.beginPath();g.moveTo(-10,y);for(let x=0;x<=W+20;x+=40)g.lineTo(x,y+Math.sin(x/70)*10);g.stroke();
    g.strokeStyle='rgba(190,230,230,.35)';g.lineWidth=4;g.beginPath();g.moveTo(-10,y-4);for(let x=0;x<=W+20;x+=40)g.lineTo(x,y-4+Math.sin(x/70)*10);g.stroke();
    for(const [x1,x2] of a.dere.gecit||[]){g.fillStyle='rgba(190,170,120,.85)';g.beginPath();for(let x=x1;x<=x2;x+=5)g.lineTo(x,y+Math.sin(x/70)*10-a.dere.g/2-2);for(let x=x2;x>=x1;x-=5)g.lineTo(x,y+Math.sin(x/70)*10+a.dere.g/2+2);g.fill();
      g.fillStyle='rgba(120,100,70,.6)';for(let i=0;i<10;i++){const x=x1+rr()*(x2-x1);g.beginPath();g.arc(x,y+Math.sin(x/70)*10+(rr()-.5)*a.dere.g,1.6,0,7);g.fill()}}}
  if(a.gol){const o=a.gol;g.fillStyle='#4d7f93';g.beginPath();g.ellipse(o.x,o.y,o.rx,o.ry,0,0,7);g.fill();g.strokeStyle='rgba(230,240,220,.5)';g.lineWidth=3;g.beginPath();g.ellipse(o.x,o.y,o.rx+3,o.ry+3,0,0,7);g.stroke();
    g.strokeStyle='rgba(220,240,250,.25)';g.lineWidth=1.5;for(let i=0;i<14;i++){const x=o.x-o.rx*.8+rr()*o.rx*.7,y=o.y-o.ry*.6+rr()*o.ry*1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+14,y);g.stroke()}}
  if(a.kale){ // vadiler ve şehir
    g.fillStyle='#5a4a35';g.beginPath();g.moveTo(0,0);g.lineTo(70,0);g.quadraticCurveTo(30,180,40,330);g.lineTo(0,330);g.fill();
    g.beginPath();g.moveTo(W,0);g.lineTo(W-70,0);g.quadraticCurveTo(W-30,180,W-40,330);g.lineTo(W,330);g.fill();
    g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,W,30);
    for(let i=0;i<70;i++){const x=80+rr()*440,y=20+rr()*300;if(Math.abs(x-300)<40&&y>120)continue;g.fillStyle=rr()<.5?'#c9b38a':'#b59d74';g.fillRect(x,y,10+rr()*14,8+rr()*10);g.fillStyle='#8a5a3a';g.fillRect(x,y,10+rr()*14,3)}
    g.fillStyle='#d2c19a';g.beginPath();g.arc(300,90,26,Math.PI,0);g.fill();g.fillRect(274,90,52,26);
  }
  if(a.ordugah){for(let i=0;i<14;i++){cadir(g,40+i*40+rr()*10,30+rr()*20,'#e6d9c0','#7a1f3d');cadir(g,40+i*40+rr()*10,H-25-rr()*12,'#e9dfc8','#1f7a78')}}
  else{for(let i=0;i<6;i++)cadir(g,150+i*60,H-22,'#e9dfc8',B.sc.renk[0])}
  // ağaç örtüsü: birliklerin üstüne ayrı katman olarak çizilir
  B.ortu=document.createElement('canvas');B.ortu.width=arazi.width;B.ortu.height=arazi.height;
  const o=B.ortu.getContext('2d');o.scale(k,k);
  for(const b of B.bolgeler.filter(b=>b.tur==='orman')){const n=Math.round(b.rx*b.ry/75),agac=[];
    for(let i=0;i<n;i++){const t=rr()*7,q=Math.sqrt(rr());const c=Math.cos(b.a||0),sn=Math.sin(b.a||0),X=Math.cos(t)*b.rx*q*.95,Y=Math.sin(t)*b.ry*q*.95;agac.push([b.x+X*c-Y*sn,b.y+X*sn+Y*c,6+rr()*6,rr()])}
    agac.sort((p,q)=>p[1]-q[1]);
    for(const [x,y,r,v] of agac){o.fillStyle='rgba(20,30,10,.35)';o.beginPath();o.arc(x+2,y+3,r,0,7);o.fill();
      o.fillStyle=v<.33?'#3b5a29':v<.66?'#486b31':'#2f4b22';o.beginPath();o.arc(x,y,r,0,7);o.fill();
      o.fillStyle='rgba(170,200,110,.28)';o.beginPath();o.arc(x-r*.3,y-r*.35,r*.5,0,7);o.fill()}}
  // kenar gölgesi
  const vg=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.28)');g.fillStyle=vg;g.fillRect(0,0,W,H);
}
function cadir(g,x,y,c,s){g.fillStyle=c;g.beginPath();g.moveTo(x-12,y+8);g.lineTo(x,y-9);g.lineTo(x+12,y+8);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.stroke();g.fillStyle=s;g.fillRect(x-.8,y-17,1.6,9);g.beginPath();g.moveTo(x+.8,y-17);g.lineTo(x+8,y-14);g.lineTo(x+.8,y-11);g.fill()}
function renk(u){return u.renk||B.sc.renk[u.taraf]}
function koyu(h,k){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=r*k|0;g=g*k|0;b=b*k|0;return `rgb(${r},${g},${b})`}
function ciz(){
  const {s,dpr,ox,oy}=olc;cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#0b0906';cx.fillRect(0,0,cv.width,cv.height);
  if(!B)return;
  cx.setTransform(dpr,0,0,dpr,0,0);if(arazi)cx.drawImage(arazi,ox,oy,W*s,H*s);
  cx.setTransform(s*dpr,0,0,s*dpr,ox*dpr,oy*dpr);
  cx.save();cx.beginPath();cx.rect(0,0,W,H);cx.clip();
  if(B.dizilis){cx.fillStyle='rgba(40,160,150,.12)';cx.fillRect(0,B.sc.deployY,W,H-B.sc.deployY);cx.strokeStyle='rgba(120,230,220,.5)';cx.setLineDash([6,6]);cx.beginPath();cx.moveTo(0,B.sc.deployY);cx.lineTo(W,B.sc.deployY);cx.stroke();
    cx.strokeStyle='rgba(120,230,220,.25)';for(const x of [W*.36,W*.64]){cx.beginPath();cx.moveTo(x,B.sc.deployY);cx.lineTo(x,H);cx.stroke()}cx.setLineDash([]);
    cx.font='600 11px Alegreya Sans, sans-serif';cx.textAlign='center';cx.fillStyle='rgba(200,255,245,.75)';
    [['Sol kanat',W*.18],['Merkez',W*.5],['Sağ kanat',W*.82]].forEach(([t,x])=>cx.fillText(t,x,B.sc.deployY+14))}
  if(B.duvar)surCiz();
  for(const p of B.toz){if(p.duman){cx.fillStyle=`rgba(235,232,225,${Math.min(.7,p.t*.45)})`;cx.beginPath();cx.arc(p.x,p.y-(1.6-p.t)*6,p.r*(2.2-p.t),0,7);cx.fill();continue}
    if(p.kivilcim){cx.fillStyle=`rgba(255,240,180,${p.t*2})`;cx.fillRect(p.x,p.y,2,2);continue}cx.fillStyle=p.tas?`rgba(110,95,75,${p.t*.6})`:`rgba(200,180,130,${p.t*.35})`;cx.beginPath();cx.arc(p.x,p.y,p.r*(1.6-p.t),0,7);cx.fill()}
  // seçili birliğin hedef çizgisi
  if(B.sec&&B.sec.durum==='ok'){const u=B.sec;let tx=null,ty=null;if(u.emir.k==='saldir'&&u.emir.h){tx=u.emir.h.x;ty=u.emir.h.y}else if(u.emir.k==='git'||u.emir.k==='sahte'){tx=u.emir.x;ty=u.emir.y}else if(u.emir.k==='duvar'){tx=u.gx;ty=u.gy}
    if(tx!=null){cx.strokeStyle=u.emir.k==='saldir'?'rgba(255,120,100,.8)':'rgba(255,240,200,.7)';cx.lineWidth=1.5;cx.setLineDash([5,5]);cx.beginPath();cx.moveTo(u.x,u.y);cx.lineTo(tx,ty);cx.stroke();cx.setLineDash([])}
    if(T[u.t].menzil){cx.strokeStyle='rgba(255,255,255,.18)';cx.beginPath();cx.arc(u.x,u.y,T[u.t].menzil,0,7);cx.stroke()}}
  for(const i of B.isaret){cx.strokeStyle=`rgba(255,240,200,${i.t})`;cx.lineWidth=2;cx.beginPath();cx.arc(i.x,i.y,8+(1-i.t)*10,0,7);cx.stroke()}
  const sira=B.birlikler.filter(u=>u.durum!=='gitti'&&!(u.taraf===1&&u.gorulur===false)).sort((a,b)=>a.y-b.y);
  const ormanda=[];
  for(const u of sira){if(u.yer&&u.yer.orman)ormanda.push(u);else birlikCiz(u)}
  if(B.ortu){cx.save();cx.setTransform(dpr,0,0,dpr,0,0);cx.globalAlpha=.92;cx.drawImage(B.ortu,ox,oy,W*s,H*s);cx.restore()}
  for(const u of ormanda)birlikCiz(u,u.taraf===0?.62:.85);
  if(B.dizilis){cx.setLineDash([5,4]);cx.strokeStyle='rgba(150,255,200,.85)';cx.lineWidth=2;for(const b of B.bolgeler)if(b.tur==='orman'&&b.pusu){cx.beginPath();cx.ellipse(b.x,b.y,b.rx+4,b.ry+4,b.a||0,0,7);cx.stroke()}cx.setLineDash([]);
    cx.font='600 11px Alegreya Sans, sans-serif';cx.fillStyle='rgba(190,255,215,.95)';for(const b of B.bolgeler)if(b.tur==='orman'&&b.pusu)cx.fillText('Pusu yeri',b.x,b.y-b.ry-8)}
  for(const m of B.mermi){const k=cl(m.t/m.dur,0,1),x=m.x0+(m.x1-m.x0)*k,y=m.y0+(m.y1-m.y0)*k-Math.sin(k*Math.PI)*(m.tas?60:25);
    if(m.tas){cx.fillStyle='#4a4036';cx.beginPath();cx.arc(x,y,4,0,7);cx.fill();continue}
    const ang=Math.atan2(m.y1-m.y0,m.x1-m.x0);cx.strokeStyle='rgba(30,20,10,.8)';cx.lineWidth=1;
    for(let q=-1;q<=1;q++){const ox2=Math.cos(ang+1.57)*q*6,oy2=Math.sin(ang+1.57)*q*6;cx.beginPath();cx.moveTo(x+ox2,y+oy2);cx.lineTo(x+ox2-Math.cos(ang)*7,y+oy2-Math.sin(ang)*7);cx.stroke()}}
  cx.font='bold 13px Alegreya Sans, sans-serif';cx.textAlign='center';
  for(const y of B.yaz){cx.fillStyle='rgba(0,0,0,.6)';cx.fillText(y.m,y.x+1,y.y+1);cx.fillStyle=y.c;cx.globalAlpha=Math.min(1,y.t);cx.fillText(y.m,y.x,y.y);cx.globalAlpha=1}
  if(B.sc.sis){for(let i=0;i<8;i++){const x=((i*170+B.t*9*(1+i%3*.3))%(W+360))-180,y=(i*137)%H;const gr=cx.createRadialGradient(x,y,0,x,y,200);gr.addColorStop(0,'rgba(232,234,230,.42)');gr.addColorStop(1,'rgba(232,234,230,0)');cx.fillStyle=gr;cx.fillRect(x-200,y-200,400,400)}
    cx.fillStyle='rgba(225,228,225,.18)';cx.fillRect(0,0,W,H)}
  if(B.sc.hava==='kar'){cx.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<140;i++){const sx=(i*97)%W,sp=18+(i%7)*6,y=((i*53)+B.t*sp)%H,x=(sx+Math.sin(B.t*.7+i)*10+B.t*12)%W;cx.fillRect(x,y,1.8,1.8)}
    cx.fillStyle='rgba(220,230,240,.10)';cx.fillRect(0,0,W,H)}
  // akşam karartması
  if(B.id==='malazgirt'){const k=cl((B.t-100)/60,0,1)*.28;if(k>0){cx.fillStyle=`rgba(60,30,40,${k})`;cx.fillRect(0,0,W,H)}}
  cx.restore();
  cx.strokeStyle='#3a2e1c';cx.lineWidth=2/s;cx.strokeRect(0,0,W,H);
}
function surCiz(){
  const wy=B.duvar.y;
  for(const p of B.duvar.parcalar){
    if(p.hp<=0){cx.fillStyle='#8a7d66';for(let i=0;i<14;i++){const x=p.x1+((i*37)%(p.x2-p.x1)),y=wy-8+((i*13)%16);cx.beginPath();cx.arc(x,y,3+(i%3),0,7);cx.fill()}continue}
    const k=p.hp/p.max;cx.fillStyle=p.kapi?'#7a6a52':'#9c8c70';cx.fillRect(p.x1,wy-11,p.x2-p.x1,22);
    cx.fillStyle='rgba(0,0,0,.2)';cx.fillRect(p.x1,wy+5,p.x2-p.x1,6);
    cx.fillStyle='#b5a587';for(let x=p.x1+3;x<p.x2-6;x+=12)cx.fillRect(x,wy-15,7,5);
    if(p.kapi){cx.fillStyle='#4a3622';cx.beginPath();cx.arc((p.x1+p.x2)/2,wy+11,16,Math.PI,0);cx.fill()}
    if(k<.7){cx.strokeStyle='rgba(40,30,20,.7)';cx.lineWidth=1.5;cx.beginPath();const mx=(p.x1+p.x2)/2;cx.moveTo(mx-10,wy-10);cx.lineTo(mx,wy);cx.lineTo(mx-6,wy+10);if(k<.4){cx.moveTo(mx+18,wy-10);cx.lineTo(mx+10,wy+4)}cx.stroke()}
    cx.fillStyle='rgba(0,0,0,.45)';cx.fillRect(p.x1+10,wy+14,p.x2-p.x1-20,4);cx.fillStyle=k>.4?'#e8c877':'#e06a4a';cx.fillRect(p.x1+10,wy+14,(p.x2-p.x1-20)*k,4);
  }
  for(const p of B.duvar.parcalar){cx.fillStyle='#8f7f63';cx.beginPath();cx.arc(p.x1,wy,15,0,7);cx.fill();cx.fillStyle='#a99a7c';cx.beginPath();cx.arc(p.x1,wy-2,11,0,7);cx.fill()}
}
const y0=i=>(i%2)*6-3;
function birlikCiz(u,al=1){
  const tt=T[u.t],c=renk(u),kac=u.durum==='kacis';
  const n=Math.max(3,Math.round(u.men/u.max*(tt.atli?16:24)));
  const cols=tt.atli?6:8,sp=tt.atli?7.2:5.6,dp=tt.atli?10:6;
  const a=Math.atan2(u.fy,u.fx)+Math.PI/2;
  cx.save();cx.translate(u.x,u.y);
  if(B.sec===u){cx.strokeStyle='#fff';cx.lineWidth=2;cx.setLineDash([4,3]);cx.beginPath();cx.arc(0,0,u.r+7,0,7);cx.stroke();cx.setLineDash([])}
  cx.fillStyle='rgba(0,0,0,.18)';cx.beginPath();cx.ellipse(2,3,u.r+3,u.r*.8,0,0,7);cx.fill();
  cx.rotate(a);cx.scale(1.2,1.2);cx.globalAlpha=(kac?.55:1)*al;
  if(tt.fil){const k=Math.max(1,Math.round(u.men/u.max*4));for(let i=0;i<k;i++){const x=(i-(k-1)/2)*13+(kac?Math.sin(B.t*6+i)*4:0),y=(i%2)*5;
      cx.fillStyle='#7d7a74';cx.beginPath();cx.ellipse(x,y,6,9,0,0,7);cx.fill();cx.fillStyle='#8d8a84';cx.beginPath();cx.ellipse(x,y-8,4.6,4,0,0,7);cx.fill();
      cx.strokeStyle='#7d7a74';cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y-11);cx.quadraticCurveTo(x+2,y-16,x,y-18);cx.stroke();cx.strokeStyle='#f2ece0';cx.lineWidth=1;cx.beginPath();cx.moveTo(x-2,y-11);cx.lineTo(x-3,y-14);cx.moveTo(x+2,y-11);cx.lineTo(x+3,y-14);cx.stroke();
      cx.fillStyle=c;cx.fillRect(x-3,y-2,6,5)}}
  else if(tt.araba){for(let i=0;i<3;i++){const x=(i-1)*12;cx.fillStyle='#6e4a2a';cx.beginPath();cx.ellipse(x-2,y0(i)-6,2.2,4.4,0,0,7);cx.ellipse(x+2,y0(i)-6,2.2,4.4,0,0,7);cx.fill();cx.fillStyle=c;cx.fillRect(x-4,y0(i),8,6);cx.strokeStyle='#d8d0b8';cx.lineWidth=1;cx.beginPath();cx.moveTo(x-8,y0(i)+5);cx.lineTo(x+8,y0(i)+5);cx.stroke()}}
  else if(tt.deve){for(let i=0;i<4;i++){const x=(i-1.5)*9,y=(i%2)*6;cx.fillStyle='#9a7a4a';cx.beginPath();cx.ellipse(x,y,2.6,5,0,0,7);cx.fill();cx.fillStyle=`rgba(255,${140+(i*30)%80},40,.9)`;cx.beginPath();cx.arc(x,y+Math.sin(B.t*12+i),2.6+Math.sin(B.t*9+i),0,7);cx.fill()}}
  else if(tt.top){for(const x of [-8,8]){cx.fillStyle='#3a2a1a';cx.beginPath();cx.arc(x-3,4,3,0,7);cx.arc(x+3,4,3,0,7);cx.fill();cx.fillStyle='#4b4f53';cx.fillRect(x-2,-10,4,14);cx.fillStyle='#6a6e72';cx.fillRect(x-2.5,-11,5,3)}
    cx.fillStyle=c;for(let i=0;i<3;i++){cx.beginPath();cx.arc(-10+i*10,11,2.2,0,7);cx.fill()}}
  else if(tt.tas){cx.fillStyle='#6b4f2a';cx.fillRect(-10,-6,20,12);cx.strokeStyle='#3a2a14';cx.lineWidth=2;cx.beginPath();cx.moveTo(-8,4);cx.lineTo(6,-14);cx.stroke();cx.fillStyle=c;for(let i=0;i<4;i++){cx.beginPath();cx.arc(-12+i*8,10,2.4,0,7);cx.fill()}}
  else{
    const rows=Math.ceil(n/cols);let k=0;
    for(let r=0;r<rows;r++)for(let q=0;q<cols&&k<n;q++,k++){
      let x=(q-(cols-1)/2)*sp,y=(r-(rows-1)/2)*dp;
      if(kac){x+=Math.sin(k*7.3+B.t*3)*5;y+=Math.cos(k*3.1+B.t*2)*5}
      else if(u.duzen<.85){x+=Math.sin(k*5.7)*(1-u.duzen)*6;y+=Math.cos(k*4.3)*(1-u.duzen)*6}
      if(tt.atli){cx.fillStyle=k%3?'#6e4a2a':'#4d3320';cx.beginPath();cx.ellipse(x,y,2.3,4.6,0,0,7);cx.fill();cx.fillStyle=c;cx.beginPath();cx.arc(x,y+.5,2.1,0,7);cx.fill();
        if(!tt.menzil){cx.strokeStyle='#d8d0b8';cx.lineWidth=.7;cx.beginPath();cx.moveTo(x+1.5,y+2);cx.lineTo(x+1.5,y-7);cx.stroke()}}
      else{cx.fillStyle=koyu(c,.6);cx.beginPath();cx.arc(x,y,2.6,0,7);cx.fill();cx.fillStyle=c;cx.beginPath();cx.arc(x,y,1.9,0,7);cx.fill();
        if(tt.atliKarsi){cx.strokeStyle='#d8d0b8';cx.lineWidth=.6;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y-8);cx.stroke()}}
    }}
  cx.restore();
  if(kac)return;
  // sancak ve bilgi
  const bx=u.x,by=u.y-u.r-6;cx.globalAlpha=Math.max(al,.8);
  cx.fillStyle='#2a2016';cx.fillRect(bx-.7,by-12,1.4,14);
  cx.fillStyle=c;cx.beginPath();cx.moveTo(bx+.7,by-12);cx.lineTo(bx+12,by-9);cx.lineTo(bx+.7,by-5);cx.fill();
  if(u.komutan){cx.fillStyle='#e8c877';cx.beginPath();cx.arc(bx,by-13,2.2,0,7);cx.fill()}
  cx.font='600 10px Alegreya Sans, sans-serif';cx.textAlign='center';
  const yz=u.kisa;cx.fillStyle='rgba(0,0,0,.55)';const w=cx.measureText(yz).width+6;cx.fillRect(bx-w/2,u.y+u.r+3,w,12);
  cx.fillStyle='#fff3d6';cx.fillText(yz,bx,u.y+u.r+12);
  const bw=28;cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(bx-bw/2,u.y+u.r+16,bw,3);
  cx.fillStyle=u.moral>50?'#8fd18f':u.moral>25?'#e8c877':'#e06a4a';cx.fillRect(bx-bw/2,u.y+u.r+16,bw*cl(u.moral/100,0,1),3);
  if(u.hucumT>0||u.donusT>0||u.pusuT>0){cx.strokeStyle=u.pusuT>0?'rgba(170,250,140,.9)':'rgba(255,220,120,.8)';cx.lineWidth=1.5;cx.beginPath();cx.arc(u.x,u.y,u.r+3,0,7);cx.stroke()}
  if(u.taraf===0&&u.gizli){cx.font='600 10px Alegreya Sans, sans-serif';cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(bx-17,by-28,34,12);cx.fillStyle='#c8f5b0';cx.fillText('gizli',bx,by-19)}
  if(u.taraf===0&&B.dizilis&&u.rol){cx.font='600 10px Alegreya Sans, sans-serif';cx.fillStyle='rgba(200,255,245,.9)';cx.fillText(ROL_AD[u.rol],bx,u.y+u.r+30)}
  if(u.taraf===0&&!B.dizilis&&u.elle&&B.plan!=='elle'){cx.fillStyle='#f0d890';cx.beginPath();cx.arc(bx+16,by-9,3,0,7);cx.fill()}
  cx.globalAlpha=1;
}

