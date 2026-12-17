/* ---------- 6b) Coğrafya ve sefer haritası ----------
   Bütün veriler [boylam, enlem]. Her sefer kendi sınırını verir: SEFER.harita.sinir=[lon0,lon1,lat0,lat1].
   Kaba kıyılar yeter: amaç seferin yolunu ve ana yer şekillerini göstermek. */
const DENIZLER={
 akdeniz:[[-5.6,36.1],[-4.4,36.7],[-2,36.8],[-0.5,38.3],[0.2,38.8],[-0.3,39.5],[0.9,41],[3.2,41.9],[3.1,43.1],[4.8,43.4],[6.5,43.1],[7.5,43.8],[8.8,44.4],[10.2,43.9],[10.5,42.9],[11.6,42.3],[12.6,41.4],[14,40.8],[15.6,40.1],[15.8,39],[16.1,38],[15.6,37.9],[16.6,38.4],[17.2,39],[16.6,39.7],[17.2,40.4],[18.5,40.1],[18,40.6],[17,41.1],[16,41.9],[14,42.6],[13.6,43.5],[12.4,44.2],[12.3,45.3],[13.7,45.7],[14.3,45.2],[15.2,44.3],[16,43.5],[17.5,43],[18.6,42.4],[19.4,41.9],[19.4,40.4],[20.2,39.6],[20.7,38.8],[21.1,38.3],[21.6,37.5],[21.7,36.8],[22.5,36.4],[23.1,36.5],[23,37.4],[23.6,38],[24,38.2],[22.9,39.4],[22.6,40.3],[23.7,40.2],[24.5,40.9],[26,40.8],[26.2,40.1],[26.7,39.4],[26.9,38.6],[27.2,37.9],[27.4,37.1],[28.2,36.7],[29.6,36.2],[30.6,36.8],[31.8,36.6],[32.8,36.1],[34,36.3],[34.8,36.8],[36,36.8],[36.1,36.1],[35.8,35.4],[35.9,34.6],[35.5,33.9],[35.1,33],[34.9,32.3],[34.3,31.3],[33,31.1],[32.2,31.3],[31,31.6],[30,31.3],[29,30.9],[27.3,31.4],[25.2,31.6],[23.2,32.2],[21,32.9],[20,32],[19.5,30.4],[18,30.8],[15.6,31.5],[15.2,32.3],[13,32.9],[11.5,33.2],[10.4,34.3],[11.1,35.2],[10.6,36.4],[11.1,37.1],[10.2,37.2],[9.6,37.3],[8,36.9],[6.4,37.1],[4,36.9],[2,36.6],[0,35.9],[-2,35.1],[-4,35.2],[-5.3,35.9]],
 atlas:[[-12,48],[-1.5,46.8],[-1.2,46],[-1.8,43.4],[-4,43.5],[-8,43.7],[-9.3,43],[-8.8,41.5],[-9.5,39],[-8.8,37],[-7.5,37.2],[-6.3,36.6],[-5.6,36],[-5.9,35.8],[-6.9,34],[-9.7,30.5],[-10,27],[-14,27],[-14,48]],
 kara:[[28,41.2],[29,41.1],[31,41.1],[33,41.9],[35,42],[36.5,41.3],[38.5,40.9],[41.5,41.5],[41.7,42.5],[40,43.4],[38,44.5],[36.5,45.2],[35,44.6],[33.5,44.5],[32.5,45.4],[33.5,46],[31,46.6],[30,45.5],[29.6,45],[28.6,44.2],[28,43]],
 azak:[[35,45.4],[36.6,45.4],[38,46.8],[39.2,47.2],[37,46.9],[35.2,46]],
 marmara:[[26.6,40.35],[27.3,40.6],[28,41],[29,41.02],[29.4,40.8],[29.9,40.72],[29,40.38],[27.7,40.32],[26.9,40.2]],
 hazar:[[49.5,46.5],[48,45],[47.5,43.5],[48.5,42],[49.5,40.5],[49.3,39.3],[48.9,38.4],[49.5,37.5],[50.5,37],[52,36.7],[54,37.3],[53.9,38.8],[53,39.5],[53,40.8],[52.7,41.7],[51.3,43.2],[51.3,44.5],[53,45.3],[53.2,46.6]],
 aral:[[58.3,46.4],[60.1,46],[61.4,45.2],[60.8,43.6],[59,43.5],[58.2,44.9]],
 basra:[[47.9,30],[48.9,30.3],[50.1,30.2],[50.8,28.9],[51.4,27.9],[52.6,27.4],[54.7,26.5],[56.3,27.1],[56.4,26.2],[56.3,25.6],[56.1,24.7],[54.6,24.2],[51.6,24.6],[51.2,26.1],[50,26.6],[49.5,27.2],[48.5,28.5]],
 umman:[[56.3,27.1],[57.3,25.7],[58.9,25.5],[61.6,25.2],[64.6,25.2],[66.6,25.4],[67.5,24.8],[68.3,23.7],[70,22.5],[72.7,21],[74,15],[52,15],[56.6,24],[56.4,26.2]],
 kizil:[[32.3,30],[32.6,29.6],[33.5,27.8],[34.5,26.5],[35.5,24],[37,21],[39,21],[36.5,25],[35,28],[34.6,29.5],[34.2,28]],
 van:[[42.3,38.9],[42.9,38.95],[43.4,38.6],[43.1,38.35],[42.5,38.45],[42.2,38.6]],
 urmiye:[[45.3,38],[45.9,37.9],[45.8,37.3],[45.3,37.4]],
 trasimene:[[12,43.2],[12.2,43.2],[12.2,43.08],[12,43.08]]};
const ADALAR={sicilya:[[12.4,38.1],[13.4,38.2],[15.6,38.3],[15.1,37.3],[15.1,36.7],[14.3,37],[12.6,37.6]],sardinya:[[8.2,41],[9.2,41.2],[9.7,40.1],[9.5,39.1],[8.6,38.9],[8.4,40]],
 korsika:[[8.6,42.9],[9.4,43],[9.5,42.1],[9.2,41.4],[8.7,41.7]],girit:[[23.5,35.6],[24.3,35.4],[26.3,35.3],[25.5,35],[24,35.1]],kibris:[[32.3,35.1],[33,35.4],[34.6,35.7],[34,35],[33,34.6],[32.4,34.7]],
 eğriboz:[[22.8,38.8],[23.6,38.6],[24.6,38.1],[24.2,38.0],[23.2,38.5]]};
const NEHIRLER=[
 ['Fırat',[[39.5,39.7],[38.5,39],[38.3,38],[38,37],[38.2,36.3],[39.5,35.9],[40.5,35],[41.5,34.4],[43,33.6],[44.3,32.6],[45.5,31.5],[47.5,30.5]]],
 ['Dicle',[[40.2,38.3],[41,37.9],[42,37.3],[43,36.3],[43.5,35],[44.2,33.6],[44.4,33.3],[45.8,32.2],[47.2,31],[47.8,30.4]]],
 ['Aras',[[43.3,40.1],[44.5,39.9],[45.8,39.4],[47.3,39.6],[48.6,39.7],[49.3,39.4]]],['Kura',[[43.4,41.6],[44.7,41.5],[46,41.2],[47.2,40.8],[48.3,40.2],[49.3,39.5]]],
 ['Kızılırmak',[[39.8,40.2],[38.5,39.6],[36.5,39.1],[35,38.8],[34,39.6],[34.6,40.8],[35.6,41.5],[35.9,41.7]]],
 ['Tuna',[[9,48.2],[12,48.6],[16,48.1],[18.9,47.8],[19,46],[20.3,44.8],[22.6,44.6],[23.3,43.8],[25.4,43.6],[27.9,44.1],[28.2,45.2],[29.7,45.2]]],['Sava',[[14.5,46],[15.9,45.8],[18,45.1],[20.4,44.8]]],
 ['Po',[[7.6,45],[9.6,45.1],[11.4,45],[12.4,44.95]]],['Rhône',[[6.2,46.3],[4.8,45.8],[4.8,44],[4.6,43.4]]],['Ebro',[[-3.9,43],[-1.6,42],[0.5,41],[0.9,40.7]]],
 ['Nil',[[32.8,24],[32.8,25.6],[31.2,26.5],[30.8,28],[31,29.5],[31.2,30.1],[30.4,31.5]]],
 ['İndus',[[73.5,35.2],[72.2,34],[71.6,33],[71,31],[70,29],[68.8,27.5],[68,25.5],[67.5,24.2]]],['Yamuna',[[77.6,30.5],[77.3,28.6],[78,27.2],[79.5,25.8]]],
 ['Amuderya',[[69,37.2],[66.5,37.4],[64,38.8],[62,40.5],[61,41.6],[59.8,43.1]]],['Siriderya',[[72,41],[69,41.5],[66.5,43.5],[64,45],[61.5,46]]]];
const DAGLAR=[
 ['Kafkas Dağları',[[37.5,44.6],[40,43.7],[42.5,43],[45,42.4],[47.5,41.5],[49.3,40.8]]],['Toros Dağları',[[29.5,37.2],[31.5,37],[33.5,36.9],[35.5,37.3],[37,37.7],[38.8,38.1],[40.5,38.2],[42,38.1],[43.8,37.8]]],
 ['Zagros Dağları',[[44.6,37.2],[45.8,35.8],[46.8,34.5],[47.8,33.4],[49.2,32.2],[50.6,31.1]]],['Elburz Dağları',[[47.8,37.6],[49.5,36.9],[51,36.3],[52.8,36],[54.6,36.6],[56.5,37.2]]],
 ['Karadeniz Dağları',[[33,41.3],[35.5,40.8],[38,40.7],[40.5,40.6],[42,41]]],['Kopetdağ',[[54.5,38.4],[56.5,38],[58.5,37.4],[60.5,36.7]]],
 ['Alpler',[[6.5,44],[7,45.8],[8.5,46.4],[10.5,46.6],[12.5,46.8],[14,46.5]]],['Pireneler',[[-1.6,43.2],[0.5,42.7],[2.8,42.5]]],['Apeninler',[[9,44.4],[11,44],[12.8,43],[14,41.8],[15.6,40.7],[16.2,39.3]]],
 ['Balkan Dağları',[[22.5,43.4],[24.5,42.8],[27,42.7]]],['Atlas Dağları',[[-8,31],[-4,32.5],[0,34],[4,35],[8,35.6]]],['Pindus',[[20.5,40.5],[21.3,39.5],[21.8,38.8]]],
 ['Hindukuş',[[66,35],[68.5,35.3],[71,36],[73.5,36.6]]],['Himalaya',[[74,35],[76,33.5],[78.5,31.5],[80,30.5]]],['Süleyman Dağları',[[69.8,32.5],[69.5,30.5],[68.5,28.5]]],['Tanrı Dağları',[[70,41.5],[73,42],[76,42.3],[79,42.5]]]];
const COLLER=[['Deşt-i Kevir',53,34.7,3.2,1.1],['Suriye Çölü',39.8,33.6,3.2,1.8],['Karakum',59.5,39.8,3.5,1.6],['Kızılkum',64,42.3,2.5,1.2],['Thar Çölü',71.5,27,2.4,1.6],['Libya Çölü',25,29.5,4,1.2]];

let HB={lon0:26,lon1:64,lat0:30,lat1:44,kx:20,ky:25,w:760,h:420};
function haritaSinir(b){const [lon0,lon1,lat0,lat1]=b;const kx=760/(lon1-lon0),ky=kx/Math.cos((lat0+lat1)/2*Math.PI/180);HB={lon0,lon1,lat0,lat1,kx,ky,w:760,h:Math.round((lat1-lat0)*ky)}}
const MX=lon=>(lon-HB.lon0)*HB.kx,MY=lat=>(HB.lat1-lat)*HB.ky;
const P=a=>a.map(([lo,la])=>`${MX(lo).toFixed(1)},${MY(la).toFixed(1)}`).join(' ');
const icerde=(lo,la,pay=0)=>lo>HB.lon0-pay&&lo<HB.lon1+pay&&la>HB.lat0-pay&&la<HB.lat1+pay;
function haritaCiz(){
  const H=SEFER.harita;haritaSinir(H.sinir);const w=HB.w,h=HB.h;
  let s=`<defs><linearGradient id="kara" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dcc99c"/><stop offset="1" stop-color="#c8b07c"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#kara)"/>`;
  for(let i=0;i<50;i++){const x=(i*97)%w,y=(i*53)%h;s+=`<circle cx="${x}" cy="${y}" r="${18+(i*7)%30}" fill="#8a6a3a" opacity=".06"/>`}
  for(const k of Object.keys(DENIZLER))if(DENIZLER[k].some(([lo,la])=>icerde(lo,la,8)))s+=`<polygon points="${P(DENIZLER[k])}" fill="#6f98a3" stroke="#4d6f78" stroke-width="1.3" stroke-linejoin="round"/>`;
  for(const k of Object.keys(ADALAR))if(ADALAR[k].some(([lo,la])=>icerde(lo,la,1)))s+=`<polygon points="${P(ADALAR[k])}" fill="#d8c597" stroke="#4d6f78" stroke-width="1"/>`;
  for(const [ad,lo,la,rx,ry] of COLLER){if(!icerde(lo,la))continue;const cx2=MX(lo),cy2=MY(la),RX=rx*HB.kx,RY=ry*HB.ky;s+=`<ellipse cx="${cx2}" cy="${cy2}" rx="${RX}" ry="${RY}" fill="#e3cf9a" opacity=".55"/>`;
    for(let i=0;i<60;i++){const t=i*2.39996,q=Math.sqrt((i+.5)/60);s+=`<circle cx="${(cx2+Math.cos(t)*RX*q*.95).toFixed(1)}" cy="${(cy2+Math.sin(t)*RY*q*.95).toFixed(1)}" r=".9" fill="#a8864a" opacity=".55"/>`}
    s+=`<text x="${cx2}" y="${cy2+4}" text-anchor="middle" font-size="10" font-style="italic" fill="#7a5a2a" font-family="Alegreya Sans">${ad}</text>`}
  const ad=Math.max(7,Math.min(11,HB.kx*.55));
  for(const [ad2,yol] of DAGLAR){if(!yol.some(([lo,la])=>icerde(lo,la)))continue;const pts=yol.map(([lo,la])=>[MX(lo),MY(la)]);let iz=0;
    for(let i=0;i<pts.length-1;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1],L=Math.hypot(x2-x1,y2-y1);
      for(let d=0;d<L;d+=ad*1.6){iz++;const x=x1+(x2-x1)*d/L,y=y1+(y2-y1)*d/L+((iz*7)%5-2),hh=ad*.9+(iz*13)%4,ww=ad*.85;
        s+=`<path d="M${(x-ww).toFixed(1)} ${(y+3).toFixed(1)} L${x.toFixed(1)} ${(y-hh).toFixed(1)} L${(x+ww).toFixed(1)} ${(y+3).toFixed(1)}" fill="#a88a5c" stroke="#6d5531" stroke-width=".8" opacity=".75"/><path d="M${x.toFixed(1)} ${(y-hh).toFixed(1)} L${(x+ww).toFixed(1)} ${(y+3).toFixed(1)} L${(x+1).toFixed(1)} ${(y+3).toFixed(1)}Z" fill="#6d5531" opacity=".35"/>`}}
    const m=pts[Math.floor(pts.length/2)];s+=`<text x="${m[0]}" y="${m[1]+16}" text-anchor="middle" font-size="9.5" font-style="italic" fill="#5a4426" font-family="Alegreya Sans" opacity=".85">${ad2}</text>`}
  for(const [ad2,n] of NEHIRLER){if(!n.some(([lo,la])=>icerde(lo,la)))continue;s+=`<polyline points="${P(n)}" fill="none" stroke="#5e8b96" stroke-width="2" opacity=".85" stroke-linejoin="round"/>`;
    const m=n[Math.floor(n.length/2)];if(icerde(m[0],m[1]))s+=`<text x="${MX(m[0])+4}" y="${MY(m[1])+12}" font-size="9.5" font-style="italic" fill="#3d6a75" font-family="Alegreya Sans">${ad2}</text>`}
  for(const [n,lo,la] of H.bolgeler||[])s+=`<text x="${MX(lo)}" y="${MY(la)}" text-anchor="middle" font-family="Alegreya SC,serif" font-size="15" fill="#6d5531" opacity=".6" letter-spacing="3">${n}</text>`;
  for(const [n,lo,la] of H.sehirler||[])s+=`<circle cx="${MX(lo)}" cy="${MY(la)}" r="2.6" fill="#3a2a18"/><text x="${MX(lo)+5}" y="${MY(la)-4}" font-size="10.5" fill="#3a2a18" font-family="Alegreya Sans">${n}</text>`;
  // sefer yolu: başlangıç + her bölümün ara noktaları ve kendi noktası
  const yol=[H.baslangic],sinir=[];
  SEFER.bolumler.forEach(b=>{for(const p of b.yol||[])yol.push(p);yol.push(b.harita);sinir.push(yol.length-1)});
  const tamam=S.bitti?yol.length-1:sinir[S.bolum]??yol.length-1;
  s+=`<polyline points="${P(yol)}" fill="none" stroke="#7a2f2a" stroke-width="1.6" stroke-dasharray="4 5" opacity=".35"/>`;
  s+=`<polyline points="${P(yol.slice(0,tamam+1))}" fill="none" stroke="#8e2a3c" stroke-width="3" stroke-dasharray="7 4"/>`;
  const yerler=[];
  SEFER.bolumler.forEach((b,i)=>{let x=MX(b.harita[0]),y=MY(b.harita[1]);while(yerler.some(p=>Math.hypot(p[0]-x,p[1]-y)<24))y+=24;yerler.push([x,y]);/* üst üste binen bölümler alt alta */const acik=i<=S.bolum||S.bitti;const bitti=i<S.bolum||S.bitti;const su=i===S.bolum&&!S.bitti;
    s+=`<g class="node" data-i="${i}" style="${acik?'':'opacity:.45'}">${su?`<circle class="pulse" cx="${x}" cy="${y}" r="16" fill="#e8c877"/>`:''}
    <circle cx="${x}" cy="${y}" r="12" fill="${bitti?'#1f7a78':su?'#c9a14a':'#7d6b4e'}" stroke="#1a120b" stroke-width="2"/>
    <text x="${x}" y="${y+4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Alegreya SC,serif">${bitti?'✓':i+1}</text></g>`});
  // dikey ekranda seferin geçtiği bölgeye yakınlaş
  let vb=`0 0 ${w} ${h}`;
  if(innerWidth<innerHeight&&!(typeof haritaTum!=='undefined'&&haritaTum)&&S&&!S.bitti){const i=Math.min(S.bolum,SEFER.bolumler.length-1),b=SEFER.bolumler[i],o=SEFER.bolumler[Math.max(0,i-1)].harita;const xs=[MX(b.harita[0]),MX(o[0])],ys=[MY(b.harita[1]),MY(o[1])];let x0=Math.min(...xs)-90,x1=Math.max(...xs)+90,y0=Math.min(...ys)-80,y1=Math.max(...ys)+80;
    if(x1-x0<300){const c=(x0+x1)/2;x0=c-150;x1=c+150}if(y1-y0<260){const c=(y0+y1)/2;y0=c-130;y1=c+130}
    x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(w,x1);y1=Math.min(h,y1);vb=`${x0|0} ${y0|0} ${(x1-x0)|0} ${(y1-y0)|0}`}
  else if(innerWidth<innerHeight){const xs=yol.map(p=>MX(p[0])),ys=yol.map(p=>MY(p[1]));let x0=Math.min(...xs)-70,x1=Math.max(...xs)+70,y0=Math.min(...ys)-60,y1=Math.max(...ys)+60;
    if(x1-x0<380){const c=(x0+x1)/2;x0=c-190;x1=c+190}if(y1-y0<300){const c=(y0+y1)/2;y0=c-150;y1=c+150}
    x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(w,x1);y1=Math.min(h,y1);vb=`${x0|0} ${y0|0} ${(x1-x0)|0} ${(y1-y0)|0}`}
  $('mapsvg').setAttribute('viewBox',vb);
  $('mapsvg').innerHTML=s;
  $('mapsvg').querySelectorAll('.node').forEach(n=>n.onclick=()=>bolumBilgi(+n.dataset.i));
}
