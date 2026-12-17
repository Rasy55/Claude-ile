/* ---------- Komuta arayüzü ----------
   Birlik sancakları (ekran pikselinde, her ölçekte okunur), ordu şeridi, ordu gücü çubuğu,
   emir okları, saldırı tahmini ve sürükleyerek emir. Taktik savaş oyunlarındaki yerleşik kalıplardan
   (birlik üstü sancak, birlik kartları, güç çubuğu, hedefleri gösterme, saldırı öncesi tahmin)
   esinlenir; çizimler ve simgeler bizimdir. */

/* 16×16'lık çizgi simgeler: hem tuvalde (Path2D) hem kartlarda (SVG) aynı yol */
const GLIF={
 kilic:'M3 13L12 4M9.5 3.5L12.5 6.5M3 11L5 13',
 mizrak:'M8 15V2M5.5 6L8 2L10.5 6',
 yay:'M5 2Q14 8 5 14M5 2V14M2 8H13M10.5 5.5L13 8L10.5 10.5',
 atli:'M5 14.5V10L3 8L6.5 3L8 1.5L9 3.5L12.5 6L13.5 8.5L11.5 9.5L9.5 8.5V14.5M7.5 5L8.6 5.6',
 atliOk:'M6 14.5V11L4.5 9.5L7.5 5L9 3.5L10 5.5L13 7.5L14 10L12 10.8L10.3 10V14.5M1 7L5.5 2.5M3 2.5H5.5V5',
 fil:'M2.5 13V8Q2.5 4 7.5 4Q12.5 4 12.5 9V11Q14.5 12 14 14M5.5 13V10M10 13V10',
 top:'M2 10L12.5 5.5L13.5 8L3 12.5ZM5 14A1.6 1.6 0 1 0 5 10.8A1.6 1.6 0 1 0 5 14',
 tas:'M2 14H14M4 14L8 6L12 14M8 6L13 2',
 deve:'M3 14L4 9Q5 6 7.5 7Q9.5 4.5 11 8L13 5L14.5 6L13 10L12 14',
 araba:'M8 3A5 5 0 1 0 8 13A5 5 0 1 0 8 3M3 8H13M8 3V13',
 tufek:'M1.5 11L14.5 5.5M4 12L5 14.5M12.5 6L13.5 3.5',
 falanks:'M4 15V3M8 15V2M12 15V3M2.5 6L4 3L5.5 6M6.5 5L8 2L9.5 5M10.5 6L12 3L13.5 6'};
function glifAd(tt){return tt.fil?'fil':tt.deve?'deve':tt.araba?'araba':tt.top?'top':tt.tas?'tas':tt.tufek?'tufek':tt.falanks?'falanks':tt.atli?(tt.menzil?'atliOk':'atli'):tt.menzil?'yay':tt.atliKarsi?'mizrak':'kilic'}
const _glif={};function glifYol(ad){return _glif[ad]||(_glif[ad]=new Path2D(GLIF[ad]))}
function glifSvg(tt,c,b){return `<svg viewBox="0 0 16 16" width="${b||20}" height="${b||20}" aria-hidden="true"><path d="${GLIF[glifAd(tt)]}" fill="none" stroke="${c||'#fff4d8'}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
function kisaAd(ad){return ad.replace(/ (Meydan )?(Savaşı|Kuşatması|Muharebesi)$/,'')}
const ekX=x=>olc.ox+x*olc.s,ekY=y=>olc.oy+y*olc.s;

/* --- saldırı tahmini: iki birliğin şu anki konumuyla vuruş oranı ve nedenleri --- */
function tahmin(a,b){
  const ta=T[a.t],tb=T[b.t],tem=!!temasta(a),eski=a.hucumT;
  if(ta.hucum&&!tem)a.hucumT=1;
  const [m1,kanat]=vurus(a,b);a.hucumT=eski;const [m2]=vurus(b,a);
  const r=m1/Math.max(1e-6,m2),n=[];
  if(ta.menzil&&!ta.atli&&!ta.tufek)n.push('Önce menzilden ok atar');
  if(kaciyor(b))n.push('Kaçan düşman ×2');else if(kanat===2)n.push('Arkadan ×1.8');else if(kanat===1)n.push('Yandan ×1.3');else n.push('Önden');
  if(ta.hucum&&!tem)n.push(tb.atliKarsi?'Hücum mızraklıya çarpar':'Hücum ×'+ta.hucum);
  if(tb.falanks&&!kanat&&!kaciyor(b))n.push('Falanks önden aşılmaz');
  if(tb.atli&&ta.atliKarsi)n.push('Mızrak atlıya karşı güçlü');
  if(ta.atli&&tb.fil)n.push('Atlar filden korkar');
  if((b.yer||{}).tepe&&!(a.yer||{}).tepe)n.push('Düşman tepede');
  if((b.yer||{}).siper)n.push('Düşman siperde');
  if(b.duzen<.6)n.push('Düşmanın düzeni bozuk');
  if(a.moral<35)n.push('Birliğinin morali düşük');
  const k=r>1.5?0:r>.8?1:2;
  return {r,etiket:['Üstün','Dengeli','Zor'][k],renk:['#8fd18f','#e8c877','#ef7a5a'][k],notlar:n}}

/* --- emrin hedef noktası --- */
function emirHedef(u){const e=u.emir;
  if(e.k==='saldir'&&e.h&&e.h.durum!=='gitti')return {x:e.h.x,y:e.h.y,tur:'saldir'};
  if(e.k==='git'||e.k==='sahte')return {x:e.x,y:e.y,tur:'git',yon:e.yon};
  if(e.k==='geri')return {x:u.x,y:H-45,tur:'git'};
  if(e.k==='duvar'&&u.gx!=null)return {x:u.gx,y:u.gy,tur:'saldir'};
  if(u.gx!=null&&!u.elle)return {x:u.tg?u.tg.x:u.gx,y:u.tg?u.tg.y:u.gy,tur:'plan'};
  return null}
function ok(x0,y0,x1,y1,renk,kalin,kesik){const L=Math.hypot(x1-x0,y1-y0);if(L<8)return;const ux=(x1-x0)/L,uy=(y1-y0)/L;
  cx.strokeStyle=renk;cx.fillStyle=renk;cx.lineWidth=kalin;cx.setLineDash(kesik?[6,5]:[]);cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1-ux*8,y1-uy*8);cx.stroke();cx.setLineDash([]);
  cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x1-ux*11-uy*6,y1-uy*11+ux*6);cx.lineTo(x1-ux*11+uy*6,y1-uy*11-ux*6);cx.fill()}
/* dünya koordinatında: seçili (ya da "Emirler" açıkken bütün) birliklerin okları ve sürükleme önizlemesi */
function emirlerCiz(){
  const l=B.birlikler.filter(u=>u.taraf===0&&u.durum==='ok'&&(u===B.sec||B.bilgi));
  for(const u of l){const h=emirHedef(u);if(!h)continue;
    const sec=u===B.sec,c=h.tur==='saldir'?'rgba(255,125,100,.9)':h.tur==='plan'?'rgba(140,225,215,.75)':'rgba(255,244,214,.9)';
    ok(u.x,u.y,h.x,h.y,c,sec?2.4:1.6,h.tur==='plan');
    if(h.yon){cx.strokeStyle=c;cx.lineWidth=2;cx.beginPath();cx.moveTo(h.x-h.yon.y*12,h.y+h.yon.x*12);cx.lineTo(h.x+h.yon.y*12,h.y-h.yon.x*12);cx.stroke()}}
  if(B.sec&&B.sec.durum==='ok'&&T[B.sec.t].menzil){const u=B.sec;cx.strokeStyle='rgba(255,255,255,.2)';cx.lineWidth=1;cx.setLineDash([3,5]);cx.beginPath();cx.arc(u.x,u.y,T[u.t].menzil*((u.yer||{}).tepe?1.2:1),0,7);cx.stroke();cx.setLineDash([])}
  const s=B.surukle;if(!s)return;
  if(s.tip==='birlik'){ok(s.u.x,s.u.y,s.b.x,s.b.y,s.hedef?'rgba(255,110,90,.95)':'rgba(255,244,214,.95)',3)}
  else{cx.setLineDash([5,5]);cx.strokeStyle='rgba(255,244,214,.6)';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(s.u.x,s.u.y);cx.lineTo(s.a.x,s.a.y);cx.stroke();cx.setLineDash([]);
    cx.fillStyle='rgba(255,244,214,.25)';cx.beginPath();cx.arc(s.a.x,s.a.y,s.u.r,0,7);cx.fill();
    const L=Math.hypot(s.b.x-s.a.x,s.b.y-s.a.y)||1;ok(s.a.x,s.a.y,s.a.x+(s.b.x-s.a.x)/L*Math.max(30,Math.min(L,70)),s.a.y+(s.b.y-s.a.y)/L*Math.max(30,Math.min(L,70)),'rgba(255,244,214,.95)',3)}
}

/* --- sancaklar: ekran pikselinde, birliğin üstünde tür simgesi, asker ve moral çubuğu --- */
function sancakCiz(u,dpr){
  const tt=T[u.t],sx=ekX(u.x),sy=ekY(u.y)-u.r*olc.s-25,kac=u.durum==='kacis',sec=u===B.sec;
  const w=26,h=17,x=Math.round(sx-w/2),y=Math.round(Math.max(sy,olc.oy+3));
  if(u.mg==null||u.mg<u.men)u.mg=u.men;else u.mg=Math.max(u.men,u.mg-(u.mg-u.men)*.035-u.max*.0006);
  cx.globalAlpha=u.taraf===0&&u.gizli?.62:1;
  cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(x+1,y+2,w,h+9);
  cx.fillStyle=kac?'#6d675e':renk(u);cx.beginPath();cx.roundRect?cx.roundRect(x,y,w,h,3):cx.rect(x,y,w,h);cx.fill();
  cx.strokeStyle=sec?'#ffffff':'rgba(20,14,8,.8)';cx.lineWidth=sec?2:1;cx.stroke();
  cx.save();cx.translate(x+w/2-7.5,y+1.2);cx.scale(.92,.92);cx.strokeStyle='#fff4d8';cx.lineWidth=1.8;cx.lineCap='round';cx.lineJoin='round';cx.stroke(glifYol(glifAd(tt)));cx.restore();
  if(u.komutan){cx.fillStyle='#f0cf6a';cx.strokeStyle='#3a2a10';cx.lineWidth=1;cx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?2.2:5;cx.lineTo(x+w+1+Math.cos(a)*r,y+1+Math.sin(a)*r)}cx.closePath();cx.fill();cx.stroke()}
  if(u.kidem){cx.fillStyle='#f0cf6a';for(let i=0;i<u.kidem;i++)cx.fillRect(x+2+i*4,y+h-4,3,2.5)}
  if(u.taraf===0&&!B.dizilis&&u.elle&&B.plan!=='elle'){cx.fillStyle='#f0d890';cx.beginPath();cx.arc(x-1,y+1,2.6,0,7);cx.fill()}
  const by=y+h+2;
  if(kac){cx.font='700 11px Alegreya Sans, sans-serif';cx.textAlign='center';cx.fillStyle='#ffd2a0';cx.fillText('kaçıyor',sx,by+9)}
  else{
    const k=cl(u.men/u.max,0,1),kg=cl(u.mg/u.max,0,1);
    cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(x,by,w,7);
    cx.fillStyle='#d9d2bf';cx.fillRect(x+1,by+1,(w-2)*k,2);
    if(kg>k){cx.fillStyle='#ff5a3c';cx.fillRect(x+1+(w-2)*k,by+1,(w-2)*(kg-k),2)}
    const mo=cl(u.moral/100,0,1);cx.fillStyle=u.moral>50?'#8fd18f':u.moral>25?'#e8c877':'#e06a4a';cx.fillRect(x+1,by+4,(w-2)*mo,2)}
  if(sec||B.bilgi||(B.dizilis&&u.taraf===0)){
    const yz=B.dizilis&&u.taraf===0&&u.rol&&!sec?ROL_AD[u.rol]:u.kisa;
    cx.font='600 11px Alegreya Sans, sans-serif';cx.textAlign='center';const tw=cx.measureText(yz).width+8;
    cx.fillStyle='rgba(0,0,0,.65)';cx.fillRect(sx-tw/2,by+9,tw,14);cx.fillStyle=sec?'#ffffff':'#f6e7c3';cx.fillText(yz,sx,by+20)}
  cx.globalAlpha=1;
}
function sancaklarCiz(){
  const {dpr}=olc;cx.setTransform(dpr,0,0,dpr,0,0);
  const l=B.birlikler.filter(u=>u.durum!=='gitti'&&!(u.taraf===1&&u.gorulur===false)&&u!==B.sec).sort((a,b)=>a.y-b.y);
  for(const u of l)sancakCiz(u,dpr);
  if(B.sec&&B.sec.durum!=='gitti')sancakCiz(B.sec,dpr);
  /* saldırı tahmini: sürüklerken ya da masaüstünde fareyle düşmanın üstündeyken */
  const s=B.surukle,u=s?s.u:B.sec,e=s?s.hedef:(B.fareHedef&&B.sec?B.fareHedef:null);
  if(u&&e&&u.durum==='ok'&&e.durum!=='gitti'){const t=tahmin(u,e);
    const satir=[t.etiket+' saldırı',...t.notlar.slice(0,3)];cx.font='600 13px Alegreya Sans, sans-serif';cx.textAlign='left';
    const w=Math.max(...satir.map(z=>cx.measureText(z).width))+16,hh=satir.length*17+8;
    let x=ekX(e.x)+18,y=ekY(e.y)-hh-10;if(x+w>innerWidth-4)x=ekX(e.x)-w-18;if(y<60)y=ekY(e.y)+20;
    cx.fillStyle='rgba(16,12,8,.92)';cx.fillRect(x,y,w,hh);cx.strokeStyle=t.renk;cx.lineWidth=1.5;cx.strokeRect(x,y,w,hh);
    satir.forEach((z,i)=>{cx.fillStyle=i?'#e8dcc0':t.renk;cx.font=(i?'500 ':'700 ')+'13px Alegreya Sans, sans-serif';cx.fillText(z,x+8,y+18+i*17)})}
}

/* --- ordu şeridi: her birliğin kartı --- */
function seritKur(){
  const l=B.birlikler.filter(u=>u.taraf===0);B.seritL=l;
  $('bserit').innerHTML=l.map((u,i)=>`<button class="kart" data-i="${i}" aria-label="${u.ad}">${u.komutan?'<s>★</s>':''}${u.kidem?`<u class="kd">${['','I','II','III'][u.kidem]}</u>`:''}${glifSvg(T[u.t],null,18)}<b>${u.kisa}</b><span class="cb"><i class="m"></i><i class="o"></i></span><em></em></button>`).join('');
  $('bserit').querySelectorAll('.kart').forEach(k=>k.onclick=()=>{const u=B.seritL[+k.dataset.i];if(!u||u.durum!=='ok')return;B.sec=B.sec===u?null:u;panel()});
  seritGuncelle()}
function seritGuncelle(){
  if(!B)return;const n=B.birlikler.filter(u=>u.taraf===0).length;if(!B.seritL||B.seritL.length!==n||B.seritL.some(u=>u.taraf!==0))return seritKur();
  const kartlar=$('bserit').children;
  B.seritL.forEach((u,i)=>{const k=kartlar[i];if(!k)return;const m=k.querySelector('.m'),o=k.querySelector('.o'),em=k.querySelector('em');
    m.style.width=cl(u.men/u.max,0,1)*100+'%';o.style.width=cl(u.moral/100,0,1)*100+'%';o.style.background=u.moral>50?'#8fd18f':u.moral>25?'#e8c877':'#e06a4a';
    const d=u.durum==='gitti'?'yok':u.durum==='kacis'?'kaçıyor':temasta(u)?'çarpışıyor':u.ikmal?'ikmalde':u.gizli?'gizli':u.elle&&B.plan!=='elle'?'elle':'';
    if(em.textContent!==d)em.textContent=d;k.title=u.ad+(d?' · '+d:'');
    k.className='kart'+(u===B.sec?' sec':'')+(u.durum!=='ok'?' dus':'')+(d==='çarpışıyor'?' sav':'')});
  const sec=kartlar[B.seritL.indexOf(B.sec)];if(sec&&sec.dataset.g!=='1'){for(const k of kartlar)k.dataset.g='';sec.dataset.g='1';sec.scrollIntoView({block:'nearest',inline:'nearest'})}
}
/* --- ordu gücü çubuğu --- */
function gucGuncelle(){if(!B)return;const t=[0,1].map(k=>B.birlikler.filter(u=>u.taraf===k&&u.durum==='ok').reduce((a,u)=>a+u.men,0));const top=t[0]+t[1]||1;
  $('bGuc').innerHTML=`<span>${fmt(t[0])}</span><div><i style="width:${t[0]/top*100}%;background:${B.sc.renk[0]}"></i><i style="width:${t[1]/top*100}%;background:${B.sc.renk[1]}"></i></div><span>${fmt(t[1])}</span>`}
