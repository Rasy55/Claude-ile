/* ---------- 5) Savaş motoru ---------- */
const W=600,H=900;
let B=null;
function birlik(taraf,t,x,y,men,o={}){
  const tt=T[t];
  const u={id:B.nid++,taraf,t,x,y,fx:0,fy:taraf?1:-1,men,max:men,moral:100+(o.moral||0)+(taraf===0?(S.moral||0):0),
    duzen:1,cephane:tt.cephane||0,cd:R()*1.5,emir:{k:'tut'},ai:o.ai||(taraf?'saldirgan':null),ev:{x,y},durum:'ok',
    hucumHazir:0,hucumT:0,donusHazir:0,donusT:0,taciz:!!tt.taciz,ad:o.ad||tt.ad,kisa:o.kisa||tt.kisa,
    komutan:!!(o.komutan||tt.komutan),renk:o.renk||null,elle:0,rol:null,yer:{},gorulur:true,acigaT:0,dus:R()*.5,uz:!!o.uz,yedek:!!o.yedek,gx:null,gy:null,tg:null,kovala:0,kite:0,r:tt.r,yavas:1,yuruyor:0};
  if(tt.komutan&&taraf===0)u.moral+=25;
  u.moralMax=u.moral;
  B.birlikler.push(u);return u;
}
const aktif=u=>u&&u.durum==='ok';
const kaciyor=u=>u.durum==='kacis'||u.emir.k==='sahte';
const cekenler=e=>kaciyor(e)||e.kite||e.cekiliyor;
function dusmanlar(u){return B.birlikler.filter(e=>e.taraf!==u.taraf&&e.durum==='ok'&&e.gorulur!==false)}
function enYakin(u,liste,maxD=1e9){let b=null,bd=maxD;for(const e of liste){const d=dst(u,e);if(d<bd){bd=d;b=e}}return b}
function surArasi(a,b){if(!B.duvar)return false;const wy=B.duvar.y;if((a.y-wy)*(b.y-wy)>=0)return false;const p=parca((a.x+b.x)/2);return p&&p.hp>0}
function temasta(u){for(const e of B.birlikler){if(e.taraf===u.taraf||e.durum==='gitti')continue;if(dst(u,e)<u.r+e.r+4&&!surArasi(u,e))return e}return null}
function mesaj(m){const d=document.createElement('div');d.textContent=m;$('bmsg').appendChild(d);setTimeout(()=>d.remove(),5200);while($('bmsg').children.length>(olc&&olc.genis?3:1))$('bmsg').firstChild.remove()}
function yuzer(u,m,c){B.yaz.push({x:u.x,y:u.y-u.r-14,m,c:c||'#ffe9a8',t:1.8})}
function moralDarbe(taraf,v){for(const u of B.birlikler)if(u.taraf===taraf&&u.durum==='ok')u.moral-=v}

function savasKur(id){
  const sc=SAVAS[id];tohum=hsh(id)+(S.deneme||0)*7919;
  B={id,sc,t:0,birlikler:[],mermi:[],toz:[],yaz:[],isaret:[],hiz:1,durdu:true,dizilis:true,bitti:null,sec:null,nid:1,kayip:[0,0],oldu:{}};
  if(sc.duvar)B.duvar={y:sc.duvar.y,parcalar:sc.duvar.parcalar.map(p=>({x1:p[0],x2:p[1],hp:p[2],max:p[2],kapi:!!p[3]}))};
  B.bolgeler=(sc.arazi.bolgeler||[]).concat((sc.arazi.tepeler||[]).map(([x,y,r])=>({tur:'tepe',x,y,rx:r,ry:r*.8})));
  sc.kur(B,S);
  B.plan='savunma';B.planDurum={};
  for(const u of B.birlikler){u.yer=araziAt(u.x,u.y);if(u.taraf===0)rolAta(u)}
  gorusGuncelle(0); // pusudakiler dizilişte de görünmesin
  B.basta=[0,1].map(k=>B.birlikler.filter(u=>u.taraf===k).reduce((a,u)=>a+u.men,0));
  B.bastaSay=[0,1].map(k=>B.birlikler.filter(u=>u.taraf===k).length);
}
// savaş sırasında gelen takviye: başlangıç sayısına da eklenir ki kayıp oranı doğru çıksın
function takviye(taraf,t,x,y,men,o){const u=birlik(taraf,t,x,y,men,o);u.yer=araziAt(x,y);if(taraf===0)rolAta(u);B.basta[taraf]+=men;B.bastaSay[taraf]++;return u}
function parca(x){if(!B.duvar)return null;return B.duvar.parcalar.find(p=>x>=p.x1&&x<p.x2)||null}
function duvarArkasi(u){if(!B.duvar||u.y>B.duvar.y)return false;const p=parca(u.x);return p&&p.hp>0}

/* düşünme: hedef noktası (gx,gy) ve hedef birlik (tg) seçer */
function dusun(u){
  const tt=T[u.t];u.kovala=0;u.kite=0;u.yuruyor=0;
  if(u.durum==='kacis'){u.gx=u.x;u.gy=u.taraf===0?H+80:-80;u.tg=null;return}
  const dus=dusmanlar(u);
  // atlı okçu: yaklaşan yakın dövüşçüden uzaklaş
  const tacizEt=()=>{if(!(tt.atli&&tt.menzil&&(u.taciz||u.taraf===1)))return false;
    const tehdit=enYakin(u,dus.filter(e=>!T[e.t].menzil||T[e.t].atli&&!T[e.t].menzil),85);
    if(!tehdit)return false;const dx=u.x-tehdit.x,dy=u.y-tehdit.y,L=Math.hypot(dx,dy)||1;
    const yon=u.taraf===0?1:-1;u.gx=cl(u.x+dx/L*90,25,W-25);u.gy=cl(u.y+dy/L*90+yon*25,25,H-25);u.kite=1;return true};
  if(u.taraf===0&&u.ai==null){ // oyuncu birliği
    const e=u.emir;u.tg=null;
    if(tt.cephane&&tt.atli&&u.taciz&&e.k!=='sahte'){if(u.cephane<1&&!u.ikmal){u.ikmal=1;yuzer(u,'Ok bitti, ikmale','#cfe')}
      if(u.ikmal&&u.cephane>=tt.cephane*.9){u.ikmal=0;u.emir={k:'tut'}}
      if(u.ikmal){if(tacizEt())return;u.gx=u.x;u.gy=H-50;return}}
    u.cekiliyor=0;u.atesKes=0;
    if(!u.elle&&B.plan!=='elle'&&e.k==='tut'){planDusun(u,dus,tacizEt);return}
    if(e.k==='sahte'){u.gx=e.x;u.gy=e.y;if(Math.hypot(u.x-e.x,u.y-e.y)<8){u.emir={k:'tut'};u.donusHazir=1;yuzer(u,'Döndü!','#9fe8d8')}return}
    if(e.k==='geri'){u.gx=u.x;u.gy=H-45;if(u.y>H-55)u.emir={k:'tut'};return}
    if(e.k==='git'){if(tacizEt())return;u.gx=e.x;u.gy=e.y;if(Math.hypot(u.x-e.x,u.y-e.y)<6){u.bakis=e.yon?{x:e.x+e.yon.x*300,y:e.y+e.yon.y*300}:null;u.emir={k:'tut'}}return}
    if(e.k==='duvar'){const p=e.p;if(!p||p.hp<=0){u.emir={k:'tut'};u.gx=null;return}u.gx=cl((p.x1+p.x2)/2,p.x1+u.r,p.x2-u.r);u.gy=B.duvar.y+u.r+1;return}
    if(e.k==='saldir'){const t=e.h;if(!t||t.durum==='gitti'||(t.durum==='kacis'&&dst(u,t)>200)){u.emir={k:'tut'};u.gx=null;return}
      u.tg=t;if(tt.menzil&&!tt.tas){if(tacizEt())return;if(dst(u,t)<=tt.menzil*.92&&u.cephane>0){u.gx=null;return}}
      u.gx=t.x;u.gy=t.y;return}
    // tut: yakına gelen düşmana kendiliğinden karşılık ver
    u.gx=null;if(tacizEt())return;
    if(!tt.menzil){const y=enYakin(u,dus,70);if(y&&!temasta(u)){u.gx=y.x;u.gy=y.y;u.tg=y}}
    return;
  }
  // yapay zekâ
  const kacan=enYakin(u,B.birlikler.filter(e=>e.taraf!==u.taraf&&e.durum!=='gitti'&&cekenler(e)&&e.durum!=='kacis'&&e.gorulur!==false),260);
  const ai=u.ai;
  if(ai==='cekil'){u.gx=u.x;u.gy=-90;u.tg=null;return}
  if(ai==='yuruyus'){ // yürüyüş düzeni: düşmanı fark edene dek yolda ilerler
    const y=enYakin(u,dus,140);
    if(y||u.moral<u.moralMax-12){u.ai='saldirgan';if(!B.planDurum.fark){B.planDurum.fark=1;mesaj('Düşman pusuyu fark etti ve savaş düzeni almaya çalışıyor!')}if(y){u.gx=y.x;u.gy=y.y;u.tg=y}return}
    u.gx=u.ev.x;u.gy=H+90;u.tg=null;return}
  if(ai==='yedek'){const y=enYakin(u,dus,90);if(y){u.gx=y.x;u.gy=y.y;u.tg=y}else{u.gx=u.ev.x;u.gy=u.ev.y}return}
  if(ai==='okcu'||(tt.menzil&&ai!=='tut')){
    if(u.cephane<1)u.ikmal=1;if(u.ikmal&&u.cephane>=tt.cephane*.9)u.ikmal=0;
    if(u.ikmal){if(tacizEt())return;u.gx=u.x;u.gy=u.taraf?45:H-45;u.tg=null;return}
    if(tacizEt())return;
    const y=enYakin(u,dus);if(!y){u.gx=null;return}u.tg=y;
    if(dst(u,y)>tt.menzil*.88){u.gx=y.x;u.gy=y.y}else u.gx=null;return}
  if(ai==='tut'){u.tg=null;
    if(tt.menzil){u.gx=null;return}
    const y=enYakin({x:u.ev.x,y:u.ev.y},dus,170);
    if(y){u.gx=y.x;u.gy=y.y;u.tg=y}else{u.gx=u.ev.x;u.gy=u.ev.y}return}
  if(ai==='muhafiz'){const y=enYakin(u,dus,u.taraf===1&&B.sc.hedef==='komutan'&&B.id==='malazgirt'?85:130);if(y){u.gx=y.x;u.gy=y.y;u.tg=y}else{
      // kendi ordusunun arkasında dur
      const dost=B.birlikler.filter(d=>d.taraf===u.taraf&&d.durum==='ok'&&d!==u&&!d.yedek);
      if(dost.length){const my=dost.reduce((a,d)=>a+d.y,0)/dost.length,mx=dost.reduce((a,d)=>a+d.x,0)/dost.length;
        u.gx=cl(mx,60,W-60);u.gy=cl(my+(u.taraf?-90:90),40,H-40)}else{u.gx=u.ev.x;u.gy=u.ev.y}}return}
  if(ai==='firsatci'){
    const f=B.birlikler.filter(e=>e.taraf!==u.taraf&&e.durum==='ok'&&dst(u,e)<280&&(e.moral<60||e.duzen<.75||kaciyor(e)));
    const y=enYakin(u,f);
    if(y||B.t>(B.sc.saldiriT||90)){const h=y||enYakin(u,dus);if(h){u.gx=h.x;u.gy=h.y;u.tg=h;u.kovala=kaciyor(h)?1:0}return}
    const tehdit=enYakin(u,dus,110);if(tehdit){u.gx=tehdit.x;u.gy=tehdit.y;u.tg=tehdit;return}
    u.gx=u.ev.x;u.gy=u.ev.y;u.tg=null;return}
  if(ai==='ilerle'){
    if(kacan){u.gx=kacan.x;u.gy=kacan.y;u.tg=kacan;u.kovala=1;return}
    const y=enYakin(u,dus,120);if(y){u.gx=y.x;u.gy=y.y;u.tg=y;return}
    u.gx=u.ev.x;u.gy=Math.min(u.ev.y+(B.sc.ilerleme||520),650);u.yuruyor=1;return}
  // saldırgan
  if(kacan){u.gx=kacan.x;u.gy=kacan.y;u.tg=kacan;u.kovala=1;return}
  const y=enYakin(u,dus);if(y){u.gx=y.x;u.gy=y.y;u.tg=y}else u.gx=null;
}

function hareket(u,dt){
  const tt=T[u.t];
  if(u.hucumT>0)u.hucumT-=dt;if(u.donusT>0)u.donusT-=dt;
  if(u.gx==null){u.hizNow=0;if(!temasta(u))u.duzen=Math.min(1,u.duzen+.07*dt);donmeYuz(u,dt,u.bakis&&!(u.tg&&u.tg.durum!=='gitti')?u.bakis:undefined);return}
  const kosu=u.durum==='kacis'||u.emir.k==='sahte'||u.kite;
  const tem=temasta(u);
  if(tem&&u.durum==='ok'&&!(kosu&&tt.atli)&&!u.cekiliyor){u.hizNow=0;donmeYuz(u,dt,tem);return}
  let sp=tt.hiz*(kosu?1.12:1)*(u.cekiliyor?.75:1)*(.7+.3*u.duzen)*(u.yuruyor&&!u.tg?.4:1)*u.yavas*araziHiz(u);
  const yr=u.yer||{};
  if(yr.dere)u.duzen=Math.max(.35,u.duzen-.06*dt);
  if(yr.bataklik)u.duzen=Math.max(.3,u.duzen-.08*dt);
  if(yr.orman&&tt.atli)u.duzen=Math.max(.4,u.duzen-.04*dt);
  let GX=u.gx,GY=u.gy;
  if(u.dolasT>0){u.dolasT-=dt;GX=cl(u.dolasX,u.r,W-u.r);GY=u.y;if(Math.abs(u.x-GX)<8)u.dolasT=0}
  if(B.duvar){const wy=B.duvar.y;
    if((u.y-wy)*(GY-wy)<0&&GY!==u.y){const xc=u.x+(GX-u.x)*(wy-u.y)/(GY-u.y),q=parca(xc);
      if(q&&q.hp>0){const g=B.duvar.parcalar.filter(z=>z.hp<=0);
        if(g.length){const z=g.reduce((a,b)=>Math.abs((b.x1+b.x2)/2-xc)<Math.abs((a.x1+a.x2)/2-xc)?b:a),bx=(z.x1+z.x2)/2,yon=u.y>wy?1:-1;
          const icinde=Math.abs(u.x-bx)<(z.x2-z.x1)/2-u.r*.5;
          GX=bx;GY=icinde&&Math.abs(u.y-wy)<u.r+14?wy-yon*(u.r+40):wy+yon*(u.r+6)}}}}
  const dx=GX-u.x,dy=GY-u.y,L=Math.hypot(dx,dy);
  if(L<1.5){u.hizNow=0;return}
  const st=Math.min(sp*dt,L);let nx=u.x+dx/L*st,ny=u.y+dy/L*st;
  // sur
  u.duvarda=null;
  if(B.duvar){const p=parca(nx),wy=B.duvar.y;
    if(p&&p.hp>0){if(u.y>=wy&&ny<wy+u.r){ny=wy+u.r;u.duvarda=p}else if(u.y<wy&&ny>wy-u.r){ny=wy-u.r;u.duvarda=p}}}
  // engeller (göl)
  for(const o of (B.sc.engeller||[])){if(o.w){ // dikdörtgen (su, uçurum)
      const x0=o.x-u.r,x1=o.x+o.w+u.r,y0=o.y-u.r,y1=o.y+o.h+u.r;if(nx>x0&&nx<x1&&ny>y0&&ny<y1){const d=[nx-x0,x1-nx,ny-y0,y1-ny],m=Math.min(...d);if(m===d[0])nx=x0;else if(m===d[1])nx=x1;else if(m===d[2])ny=y0;else ny=y1}continue}
    const ex=(nx-o.x)/(o.rx+u.r),ey=(ny-o.y)/(o.ry+u.r),k=Math.hypot(ex,ey);if(k<1){nx=o.x+ex/k*(o.rx+u.r);ny=o.y+ey/k*(o.ry+u.r)}}
  if(tt.atli||tt.fil)for(const o of B.bolgeler)if(o.tur==='siper'&&!icinde(o,u.x,u.y)&&icinde(o,nx,ny,u.r*.6)){nx=u.x;ny=u.y; // atlı ve fil siperi aşamaz: ucundan dolaşır
    if(!(u.dolasT>0)){const sol=o.x-Math.abs(Math.cos(o.a||0))*o.rx-u.r-30,sag=o.x+Math.abs(Math.cos(o.a||0))*o.rx+u.r+30;u.dolasX=Math.abs(u.x-sol)<Math.abs(u.x-sag)?sol:sag;u.dolasT=4}}
  // düşmanla temas mesafesi
  if(u.durum==='ok'&&!(kosu&&tt.atli))for(const e of B.birlikler){if(e.taraf===u.taraf||e.durum==='gitti')continue;
    const ddx=nx-e.x,ddy=ny-e.y,d=Math.hypot(ddx,ddy),m=u.r+e.r+2;
    if(d<m&&d>0&&!surArasi(u,e)){nx=e.x+ddx/d*m;ny=e.y+ddy/d*m}}
  // dost ayrışması
  for(const f of B.birlikler){if(f===u||f.taraf!==u.taraf||f.durum==='gitti'||T[f.t].tas||tt.tas)continue; /* kuşatma makineleri yolu tıkamaz */
    const ddx=nx-f.x,ddy=ny-f.y,d=Math.hypot(ddx,ddy),m=(u.r+f.r)*.85;
    if(d<m&&d>0){const k=(m-d)*.5;nx+=ddx/d*k;ny+=ddy/d*k}}
  const kenar=u.durum==='kacis'||u.ai==='cekil'||u.ai==='yuruyus'||u.ai==='kol'||(B.sc.hedef==='gecis'&&u.taraf===0);
  nx=cl(nx,u.r,W-u.r);if(!kenar)ny=cl(ny,u.r,H-u.r);
  const mv=Math.hypot(nx-u.x,ny-u.y);u.hizNow=mv/dt;
  if(mv>.01){const ax=(nx-u.x)/mv,ay=(ny-u.y)/mv;
    if(u.kite||u.emir.k==='sahte'||u.durum==='kacis'){u.fx=ax;u.fy=ay}else if(u.cekiliyor){}else donmeYuz(u,dt,{x:u.x+ax*50,y:u.y+ay*50})}
  u.x=nx;u.y=ny;
  if(u.kovala)u.duzen=Math.max(.3,u.duzen-.10*dt);
  else if(u.durum==='kacis'||u.emir.k==='sahte')u.duzen=Math.max(.5,u.duzen-.02*dt);
  if(tt.atli&&u.tg&&!u.kite&&dst(u,u.tg)>55&&u.hizNow>tt.hiz*.5&&!yr.orman&&!yr.bataklik)u.hucumHazir=1;
  if(yr.orman||yr.bataklik)u.hucumHazir=0;
  if(tt.atli&&u.hizNow>20&&R()<.25)B.toz.push({x:u.x-u.fx*u.r,y:u.y-u.fy*u.r,t:.8,r:3+R()*4});
  if(u.durum==='kacis'&&(u.y>H+40||u.y<-40)){u.durum='gitti'}
  if(B.sc.hedef==='gecis'&&u.taraf===0&&u.durum==='ok'&&u.y<-15){u.durum='gitti';u.gecti=1;yuzer(u,'Geçti!','#9fe8d8')}
  if(tt.fil&&u.durum==='kacis')for(const o of B.birlikler)if(o!==u&&o.durum!=='gitti'&&!T[o.t].fil&&dst(o,u)<u.r+o.r+6){kayipVer(o,22*dt);if(o.durum==='ok')o.moral-=6*dt}
  if(u.ai==='cekil'&&u.y<-30){u.durum='gitti';u.cekildi=1;if(u.komutan)B.komutanKacti=1}
  if((u.ai==='yuruyus'||u.ai==='kol')&&u.y>H+30){u.durum='gitti';u.cekildi=1;if(u.komutan)B.komutanKacti=1}
}
function donmeYuz(u,dt,hedef){
  if(!hedef){const t=u.tg&&u.tg.durum!=='gitti'?u.tg:null;if(!t)return;hedef=t}
  const dx=hedef.x-u.x,dy=hedef.y-u.y,L=Math.hypot(dx,dy);if(L<1)return;
  let a=Math.atan2(u.fy,u.fx),b=Math.atan2(dy/L,dx/L),d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
  const mx=(T[u.t].atli?2.4:1.1)*dt;a+=cl(d,-mx,mx);u.fx=Math.cos(a);u.fy=Math.sin(a);
}
function vurus(a,b){
  const ta=T[a.t],tb=T[b.t];
  let m=.016*a.men*ta.vurus;
  if(a.yetT>0)m*=a.yetK||1;if(a.kidem)m*=1+a.kidem*.07;
  if(a.hucumT>0&&ta.hucum)m*=ta.hucum*(tb.atliKarsi?.6:1);
  if(a.donusT>0)m*=1.45;
  if(a.pusuT>0)m*=1.5;
  const ya=a.yer||{},yb=b.yer||{};
  if(yb.tepe&&!ya.tepe)m*=.8;else if(ya.tepe&&!yb.tepe)m*=1.15;
  if(ta.atli&&(ya.orman||ya.bataklik))m*=.8;
  if(tb.atli&&ta.atliKarsi)m*=ta.atliKarsi;
  if(tb.fil&&ta.atliKarsi)m*=1.3;if(tb.fil&&ta.atli)m*=.6;if(ta.fil&&tb.atli)m*=1.3; // atlar filden korkar
  if(yb.siper)m*=.65;
  if(ta.araba&&b.aralik)m*=.35; // falanks safları açıp arabaları geçirdi
  const vx=a.x-b.x,vy=a.y-b.y,L=Math.hypot(vx,vy)||1,dot=(vx*b.fx+vy*b.fy)/L;
  let kanat=0;
  if(kaciyor(b))m*=2;else if(b.cekiliyor)m*=1.3;else if(dot<-.35){m*=1.8;kanat=2}else if(dot<.35){m*=1.3;kanat=1}
  if(tb.falanks&&!kaciyor(b))m*=kanat?1.25:.65; // falanks önden aşılmaz, yandan savunmasız
  m*=(.6+.4*a.duzen)*(.55+.45*cl(a.moral/100,0,1.2));
  m/=tb.zirh*(.5+.5*b.duzen);
  return [m,kanat];
}
function carpisma(dt){
  const ak=B.birlikler.filter(u=>u.durum!=='gitti');
  for(const u of ak)u.hasar=0;
  for(let i=0;i<ak.length;i++)for(let j=i+1;j<ak.length;j++){const a=ak[i],b=ak[j];if(a.taraf===b.taraf)continue;
    if(dst(a,b)>=a.r+b.r+5||surArasi(a,b))continue;
    a.acigaT=4;b.acigaT=4;B.sonOlay=B.t;
    for(const [x,y] of [[a,b],[b,a]]){if(x.durum!=='ok'||x.emir.k==='sahte'||x.cekiliyor||(x.kite&&T[x.t].menzil))continue;
      if(T[x.t].tas)continue;
      if(x.pusuSon!=null&&B.t-x.pusuSon<6){x.pusuSon=null;x.pusuT=6;if(y.durum==='ok')y.moral-=15;yuzer(x,'Pusu!','#b8f0a0');if(x.taraf===0)mesaj(x.ad+' pusudan baskın yaptı!')}
      if(x.hucumHazir){x.hucumHazir=0;x.hucumT=2.5;yuzer(x,'Hücum!');}
      if(x.donusHazir){x.donusHazir=0;x.donusT=6;yuzer(x,'Dönüp vurdu!','#9fe8d8')}
      if(T[x.t].deve){ // ateşli deve: fili paniğe sürükler, kendisi tükenir
        for(const f of B.birlikler)if(f.taraf!==x.taraf&&T[f.t].fil&&f.durum==='ok'&&dst(f,x)<110){f.moral=-1;yuzer(f,'Panik!','#ff9c5a')}
        if(y.durum==='ok')y.moral-=15;x.durum='gitti';mesaj('Ateşli develer düşman saflarına daldı!');continue}
      if(T[x.t].araba){x.arabaT=(x.arabaT||0)+dt;if(x.arabaT>4&&x.durum==='ok'){bozul(x)}}
      const [m,k]=vurus(x,y);y.hasar+=m*dt;if(k===2&&y.durum==='ok')y.moral-=4*dt;
      if(R()<.3)B.toz.push({x:(x.x+y.x)/2+(R()-.5)*20,y:(x.y+y.y)/2+(R()-.5)*20,t:.4,r:2,kivilcim:1});}
  }
  for(const u of ak)if(u.hasar>0)kayipVer(u,u.hasar);
}
function topDuman(u,k=1){for(let i=0;i<(k>.6?6:2);i++)B.toz.push({x:u.x+u.fx*u.r+(R()-.5)*10,y:u.y+u.fy*u.r+(R()-.5)*10,t:1.6*k,r:5*k+R()*5,duman:1})}
function kayipVer(u,d){d=Math.min(d,u.men);if(d>.5)B.sonOlay=B.t;u.men-=d;u.vT=3;B.kayip[u.taraf]+=d;if(u.durum==='ok')u.moral-=d/u.max*130}
function atis(u,dt){
  const tt=T[u.t];if(!tt.menzil||u.durum!=='ok'||u.emir.k==='sahte')return;
  u.cd-=dt*(u.atisT>0?(u.atisK||1):1);
  // ikmal
  if(tt.cephane&&u.cephane<tt.cephane&&((u.taraf===0&&u.y>H-90)||(u.taraf===1&&u.y<90)))u.cephane=Math.min(tt.cephane,u.cephane+3*dt);
  if(u.cd>0)return;
  if(tt.top&&u.hizNow>1)return; // top yürürken ateş etmez
  if(tt.tas){ // mancınık ve top: önce sur
    const cdS=tt.top?5.5:4.2,surD=tt.top?40:24;
    if(B.duvar){let best=null,bd=tt.menzil;for(const p of B.duvar.parcalar){if(p.hp<=0)continue;const c={x:(p.x1+p.x2)/2,y:B.duvar.y};const d=dst(u,c);if(d<bd){bd=d;best=p}}
      if(best){u.cd=cdS;const hx=cl(u.x,best.x1+10,best.x2-10);B.mermi.push({x0:u.x,y0:u.y,x1:hx,y1:B.duvar.y,t:0,dur:bd/(tt.top?420:180),tas:1,top:tt.top,p:best,d:surD});if(tt.top)topDuman(u);return}}
    const y=enYakin(u,dusmanlar(u),tt.menzil);if(y){u.cd=cdS;B.mermi.push({x0:u.x,y0:u.y,x1:y.x,y1:y.y,t:0,dur:dst(u,y)/(tt.top?420:180),tas:1,top:tt.top,h:y,d:tt.top?30:.04*u.men});if(tt.top)topDuman(u)}
    return}
  if(u.cephane<=0||u.atesKes)return;
  if(temasta(u)&&!tt.atli)return;
  const mz=tt.menzil*(u.yer&&u.yer.tepe?1.2:1);
  let t=u.tg&&u.tg.durum!=='gitti'&&u.tg.gorulur!==false&&dst(u,u.tg)<=mz?u.tg:enYakin(u,B.birlikler.filter(e=>e.taraf!==u.taraf&&e.durum!=='gitti'&&e.gorulur!==false),mz);
  if(!t)return;
  u.cd=tt.tufek?2.4:tt.atli?1.5:1.8;u.cephane--;u.acigaT=4;if(tt.tufek)topDuman(u,.5);
  let d=.022*u.men*tt.ok/T[t.t].zirh;if(duvarArkasi(t))d*=.4;if(duvarArkasi(u))d*=1.15;if(t.hizNow>25)d*=.8;
  if(t.yer&&t.yer.orman)d*=.5;if(u.yer&&u.yer.tepe)d*=1.1;
  if(u.pusuSon!=null&&B.t-u.pusuSon<6){u.pusuSon=null;if(t.durum==='ok')t.moral-=6;yuzer(u,'Pusudan ok!','#b8f0a0')}
  const sure=dst(u,t)/320;
  B.mermi.push({x0:u.x,y0:u.y,x1:t.x,y1:t.y,t:0,dur:tt.tufek?sure*.4:sure,h:t,d,tufek:tt.tufek,cirit:tt.cirit});
  if(!u.kite&&!u.hizNow)donmeYuz(u,1,t);
}
function mermiler(dt){
  for(const m of B.mermi){m.t+=dt;if(m.t>=m.dur&&!m.bitti){m.bitti=1;
    if(m.p){m.p.hp-=m.d;if(m.p.hp<=0)m.p.hp=0;for(let i=0;i<6;i++)B.toz.push({x:m.x1+(R()-.5)*30,y:m.y1+(R()-.5)*10,t:1,r:5+R()*5,tas:1})}
    else if(m.h&&m.h.durum!=='gitti'){kayipVer(m.h,m.d);const th=T[m.h.t];
      if(m.top&&m.h.durum==='ok'){m.h.moral-=8;for(const o of B.birlikler)if(o!==m.h&&o.durum!=='gitti'&&dst(o,{x:m.x1,y:m.y1})<40)kayipVer(o,12);for(let i=0;i<5;i++)B.toz.push({x:m.x1+(R()-.5)*24,y:m.y1+(R()-.5)*14,t:.9,r:4+R()*4,tas:1})}
      if(m.tufek&&m.h.durum==='ok')m.h.moral-=th.atli||th.fil?5:3;
      if(th.fil&&m.h.durum==='ok')m.h.moral-=m.cirit?5:1.5;
      if(th.araba&&m.h.durum==='ok')kayipVer(m.h,m.d*.6)}}}
  B.mermi=B.mermi.filter(m=>!m.bitti||m.t<m.dur+.05);
}
function surKaz(u,dt){
  if(!B.duvar||u.durum!=='ok'||u.taraf!==0||T[u.t].tas)return;
  const p=u.duvarda||(u.emir.k==='duvar'?u.emir.p:null);if(!p||p.hp<=0)return;
  if(Math.abs(u.y-B.duvar.y)>u.r+4||u.x<p.x1-4||u.x>p.x2+4)return;
  p.hp=Math.max(0,p.hp-.016*u.men*T[u.t].vurus*(T[u.t].atli?.25:1.3)*dt);
  if(R()<.15)B.toz.push({x:u.x+(R()-.5)*20,y:B.duvar.y,t:.6,r:3,tas:1});
}
function moralGuncelle(u,dt){
  if(u.durum!=='ok')return;
  if(!T[u.t].fil)for(const f of B.birlikler)if(T[f.t].fil&&f.taraf!==u.taraf&&f.durum==='ok'&&dst(f,u)<80){u.moral-=(T[u.t].atli?3.5:2.2)*dt;break} // fil korkusu
  const tem=temasta(u);u.vT=(u.vT||0)-dt;
  if(!tem&&u.vT<=0){let kz=1;for(const k of B.birlikler)if(k.komutan&&k.taraf===u.taraf&&k.durum==='ok'&&k!==u&&dst(u,k)<170){kz+=1.5;break}
    u.moral=Math.min(u.moralMax,u.moral+kz*dt)}
  if(u.moral<=0||u.men<u.max*.22)bozul(u);
}
function bozul(u){
  u.durum='kacis';u.emir={k:'tut'};yuzer(u,u.komutan?'Komutan bozuldu!':'Bozuldu!','#ff9c8a');
  for(const f of B.birlikler)if(f.taraf===u.taraf&&f.durum==='ok'&&dst(f,u)<130)f.moral-=f.komutan?4:7;
  if(u.komutan)moralDarbe(u.taraf,25);
  if(T[u.t].fil){yuzer(u,'Filler çıldırdı!','#ff9c5a');u.emir={k:'tut'}}
  if(T[u.t].araba)yuzer(u,'Araba dağıldı','#ffcf9a');
  if(B.sec===u)B.sec=null;
}
function sonKontrol(){
  if(B.bitti)return;
  const dusAktif=B.birlikler.filter(u=>u.taraf===1&&u.durum==='ok');
  const bizAktif=B.birlikler.filter(u=>u.taraf===0&&u.durum==='ok');
  const bizKomutan=B.birlikler.find(u=>u.taraf===0&&u.komutan&&!u.uz);
  const onlarKomutan=B.birlikler.find(u=>u.taraf===1&&u.komutan);
  if(bizKomutan&&bizKomutan.durum==='kacis')return bitir(false,bizKomutan.ad+' bozuldu.');
  if(B.sc.hedef==='gecis'&&!dusAktif.length)return bitir(true,'Geçidi tutanlar dağıldı, yol açık!','dagildi');
  if(B.sc.hedef==='gecis'){const gecen=B.birlikler.filter(u=>u.taraf===0&&u.gecti).reduce((a,u)=>a+u.men,0);
    if(gecen>=B.basta[0]*(B.sc.gecisOran||.5))return bitir(true,'Ordun geçidi aştı!','gecti');
    if(!bizAktif.length)return bitir(gecen>=B.basta[0]*.3,gecen>=B.basta[0]*.3?'Ordunun bir kısmı geçidi aştı.':'Ordun geçitte dağıldı.','gecti');return}
  if(!bizAktif.length&&!(B.sc.hedef==='gecis'))return bitir(false,'Ordun dağıldı.');
  if(B.sc.hedef==='komutan'&&onlarKomutan&&onlarKomutan.durum==='kacis'&&!B.komutanKacti)return bitir(true,B.sc.komutanMetin||`${onlarKomutan.kisa} bozuldu ve esir alındı!`,'esir');
  if(!dusAktif.length){const hepsi=B.birlikler.filter(u=>u.taraf===1);
    if(hepsi.filter(u=>u.cekildi).length>hepsi.length/2)return bitir(false,'Düşman ordusunun çoğu düzenli biçimde çekilip kurtuldu. Savaş kazanılamadı.');}
  if(!dusAktif.length)return bitir(true,B.komutanKacti?'Düşman ordusu dağıldı, ama komutanları kaçtı.':'Düşman ordusu dağıldı!',B.komutanKacti?'kacti':'dagildi');
}
function bitir(zafer,neden,tur){B.bitti={zafer,neden,tur};B.durdu=true;sfx(zafer?'zafer':'yenilgi');setTimeout(savasSonu,900)}
function adim(dt){
  if(B.bitti)return;
  B.t+=dt;
  (B.sc.olaylar||[]).forEach((e,i)=>{if(!B.oldu[i]&&e.kos(B,S)){B.oldu[i]=1;e.yap(B,S)}});
  gorusGuncelle(dt);
  for(const k of [0,1]){const a=B.birlikler.filter(u=>u.taraf===k&&u.durum==='ok');if(a.length&&a.length<B.bastaSay[k]*.3&&B.t>20)for(const u of a)u.moral-=2.5*dt} // ordu çözülüyor
  const ak=B.birlikler.filter(u=>u.durum!=='gitti');
  for(const u of ak){if(u.pusuT>0)u.pusuT-=dt;u.dus-=dt;if(u.dus<=0){u.dus=.4+R()*.2;dusun(u)}}
  for(const u of ak)hareket(u,dt);
  carpisma(dt);
  for(const u of ak){atis(u,dt);surKaz(u,dt)}
  mermiler(dt);
  for(const u of ak)moralGuncelle(u,dt);
  for(const p of B.toz)p.t-=dt;B.toz=B.toz.filter(p=>p.t>0);if(B.toz.length>300)B.toz.splice(0,B.toz.length-300);
  for(const y of B.yaz){y.t-=dt;y.y-=12*dt}B.yaz=B.yaz.filter(y=>y.t>0);
  for(const i of B.isaret)i.t-=dt;B.isaret=B.isaret.filter(i=>i.t>0);
  sonKontrol();
}

