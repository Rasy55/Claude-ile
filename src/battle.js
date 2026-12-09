/* =============== kart savaşı (Kale ve Hamle: Krallıklar'dan) =============== */
const SIDE={};const nm=n=>SIDE[n]?SIDE[n].name:n,col=n=>SIDE[n]?SIDE[n].col:'#777';
/* =============== kart savaşı: çekirdek =============== */
const CARD={
  ok:{ad:'Ok Yağmuru',u:'O',atk:1.15,def:.1,d:'Okçular gökyüzünü karartır.',iyi:{mizrak:1.8,genel:1.5},kotu:{kalkan:.25},sc:'okçuları yay geriyor.',rng:1},
  suvari:{ad:'Atlı Hücumu',u:'A',atk:1.6,def:0,d:'Atlılar kanattan dalar.',iyi:{ok:1.9,kalkan:1.5,top:2},kotu:{mizrak:.25,kare:.25},sc:'atlıları kanatta toplanıyor.',cav:1},
  genel:{ad:'Genel Hücum',u:'HM',atk:.62,def:.1,d:'Bütün piyade ileri atılır.',iyi:{kalkan:1.7,top:1.5},kotu:{geri:.3},sc:'piyadesi saf tutup ilerlemeye hazırlanıyor.'},
  kalkan:{ad:'Kalkan Duvarı',u:'H',atk:.4,def:.5,d:'Kalkanlar kenetlenir, oklar işlemez.',iyi:{},kotu:{},sc:'kalkanları ön safta kenetleniyor.'},
  mizrak:{ad:'Mızrak Seddi',u:'M',atk:.45,def:.25,d:'Mızraklar atlıya karşı dikilir.',iyi:{suvari:3.4},kotu:{},sc:'mızrakları yere dikiliyor.'},
  geri:{ad:'Sahte Kaçış',u:'A',atk:.45,def:.2,d:'Kaçar gibi yapıp takipçiyi tuzağa çeker.',iyi:{genel:3.6},kotu:{},sc:'atlıları geride, kaçmaya hazır gibi.',cav:1},
  komutan:{ad:'Komutan Öne',u:'',atk:0,def:.15,d:'Komutan sancakla öne çıkar: +20 moral.',iyi:{},kotu:{},sc:'komutanı sancağıyla öne çıkıyor.',once:1}};
const CK=Object.keys(CARD);
function cpow(k,B){const c=CARD[k];if(k==='komutan')return 0;return [...c.u].reduce((s,t)=>s+B.army[t]*(B.mul||1),0)*c.atk}
function cmult(k,vs,terr){const c=CARD[k];let m=c.iyi[vs]??c.kotu[vs]??1;if(c.cav)m*=TERR[terr].cav;if(c.rng)m*=TERR[terr].rng;return m}
const beats=(a,b)=>(CARD[a].iyi[b]||0)>=1.5;
const weakTo=(k)=>CK.filter(x=>beats(x,k));
function chit(ka,kb,A,B,bt){const def=Math.min(.8,CARD[kb].def+(B.def?TERR[bt.terr].def+(B.wall||0)*.06:0));return cpow(ka,A)*cmult(ka,kb,bt.terr)*(1-def)*.3}
function mloss(cas,start,k,vs){let m=cas*2.2*100/Math.max(60,start);if(beats(vs,k))m+=10;if(beats(k,vs))m-=4;if(k==='komutan')m-=20;return m}
function bAvail(B){const a=CK.filter(k=>{const c=CARD[k];if(c.once&&B.used[k])return false;if(c.mil&&B.mil<c.mil)return false;if(k==='komutan')return true;return cpow(k,B)>=Math.max(3,tot(B.start)*.035)});
  if(!a.some(k=>k!=='komutan')){const best=CK.filter(k=>k!=='komutan'&&!(CARD[k].mil&&B.mil<CARD[k].mil)).reduce((x,y)=>cpow(y,B)>cpow(x,B)?y:x,'genel');a.push(best)}return a}
const ATKC=['ok','suvari','genel','top','tufek'];
function draw3(B){const a=bAvail(B),out=[],pool=[...a];while(out.length<3&&pool.length)out.push(pool.splice(Math.floor(R()*pool.length),1)[0]);
  if(!out.some(k=>ATKC.includes(k))){const x=a.find(k=>ATKC.includes(k));if(x)out[out.length-1]=x}return out}
function aiCard(B,O,hand,bt,lastOpp){const w=hand.map(k=>{let v=1+cpow(k,B)/Math.max(30,tot(B.start)*.3);if(lastOpp&&beats(k,lastOpp))v+=1.3;if(k==='komutan')v=B.mor<60?2.5:.3;if(B.lastAi===k)v*=.45;return v*(.75+R()*.5)});
  let x=R()*w.reduce((a,b)=>a+b,0),i=0;while(i<w.length-1&&x>w[i]){x-=w[i];i++}B.lastAi=hand[i];return hand[i]}
function newBattle(a,d,terr,opts={}){const mk=x=>({...x,army:{...x.army},start:{...x.army},mor:x.mor||100,used:{}});
  const bt={A:mk(a),D:mk(d),terr:TERR[terr]?terr:'ova',round:1,maxR:5,hist:[],log:[],place:opts.place,front:0};bt.A.max=bt.A.mor;bt.D.max=bt.D.mor;SIDE[a.n]=a;SIDE[d.n]=d;return bt}
function bDeal(bt){const me=bt.me;bt.hand=draw3(bt[me]);const O=me==='A'?'D':'A';bt.ohand=draw3(bt[O]);
  const last=bt.hist.length?bt.hist[bt.hist.length-1][me]:null;bt.opick=aiCard(bt[O],bt[me],bt.ohand,bt,last);
  let sk=bt.opick;if(R()>=.66){const o=bAvail(bt[O]).filter(k=>k!==bt.opick);if(o.length)sk=o[Math.floor(R()*o.length)]}bt.scout=sk;bt.sel=null}
function bBest(bt){const me=bt.me,O=me==='A'?'D':'A';const others=bAvail(bt[O]);let best=null,bv=-1e9;
  for(const k of bt.hand){let v=0;for(const ek of others){const pr=ek===bt.scout?.66:.34/Math.max(1,others.length-1);
      const toO=chit(k,ek,bt[me],bt[O],bt),toM=chit(ek,k,bt[O],bt[me],bt);v+=pr*(mloss(toO,tot(bt[O].start),ek,k)-mloss(toM,tot(bt[me].start),k,ek))}
    if(k==='komutan'&&bt[me].mor>70)v-=8;if(v>bv){bv=v;best=k}}return best}
function spread(army,cas,focus){const out={};UT.forEach(t=>out[t]=0);let left=Math.min(cas,tot(army));
  const take=(t,n)=>{n=Math.max(0,Math.min(n,army[t]-out[t],left));out[t]+=n;left-=n};
  const f=[...focus].filter(t=>army[t]>0);if(f.length){const per=Math.ceil(Math.round(left*.6)/f.length);for(const t of f)take(t,per)}
  let g=0;while(left>0&&g++<200){const ts=UT.filter(t=>army[t]-out[t]>0);if(!ts.length)break;const all=ts.reduce((s,t)=>s+army[t]-out[t],0);for(const t of ts)take(t,Math.max(1,Math.round(left*(army[t]-out[t])/all)))}
  return out}
function bResolve(bt,ka,kd){/* A ve D aynı anda */
  const A=bt.A,D=bt.D;A.used[ka]=1;D.used[kd]=1;const rr=()=>.85+R()*.3;
  const toD=Math.min(tot(D.army),Math.round(chit(ka,kd,A,D,bt)*rr())),toA=Math.min(tot(A.army),Math.round(chit(kd,ka,D,A,bt)*rr()));
  const la=spread(A.army,toA,CARD[ka].u),ld=spread(D.army,toD,CARD[kd].u);
  UT.forEach(t=>{A.army[t]-=la[t];D.army[t]-=ld[t]});
  A.mor=clamp(Math.round(A.mor-mloss(toA,tot(A.start),ka,kd)),0,A.max);D.mor=clamp(Math.round(D.mor-mloss(toD,tot(D.start),kd,ka)),0,D.max);
  bt.front=clamp((A.mor-D.mor)/70,-1,1);bt.hist.push({A:ka,D:kd});bt.last={A:ka,D:kd,toA,toD};
  const out=bEnd(bt);if(!out)bt.round++;return out}
function bEnd(bt){const A=bt.A,D=bt.D;
  const brk=(X)=>X.mor<=0?`${nm(X.n)} ordusunun morali çöktü`:`${nm(X.n)} askerinin %90’ını yitirdi`;
  if(D.mor<=0||tot(D.army)<Math.max(6,tot(D.start)*.1)){bt.endWhy=brk(D);return'A'}if(A.mor<=0||tot(A.army)<Math.max(6,tot(A.start)*.1)){bt.endWhy=brk(A);return'D'}
  if(bt.round>=bt.maxR){bt.endWhy=`${bt.maxR} safha bitti; morali yüksek olan meydanı tuttu (${A.mor}–${D.mor}${A.mor===D.mor?', eşitlikte savunan kazanır':''})`;return A.mor>D.mor?'A':'D'}/* eşitlikte savunan tutar */
  return null}
function simBattle(bt){/* yapay zekâ ↔ yapay zekâ */
  let res=null;for(let i=0;i<8&&!res;i++){const ha=draw3(bt.A),hd=draw3(bt.D),la=bt.hist.length?bt.hist[bt.hist.length-1]:null;
    res=bResolve(bt,aiCard(bt.A,bt.D,ha,bt,la&&la.D),aiCard(bt.D,bt.A,hd,bt,la&&la.A))}
  return res||'D'}
function applyBattle(bt,win){const flee=B=>{for(const t of UT)B.army[t]=Math.round(B.army[t]*.85)};if(win==='A')flee(bt.D);else flee(bt.A);
  const lost=s=>tot(bt[s].start)-tot(bt[s].army);return{lA:lost('A'),lD:lost('D')}}

/* =============== kart savaşı: sahne ve arayüz =============== */
const BW=960,BH=430,GY=190;let BT=null,BFAST=false;
const bsleep=ms=>new Promise(r=>setTimeout(r,(RM||BFAST)?0:ms*(BT&&BT.auto?.7:1)));
function shade(hex,amt){const n=parseInt(hex.slice(1),16);const f=x=>Math.max(0,Math.min(255,Math.round(amt<0?x*(1+amt):x+(255-x)*amt)));return'#'+((1<<24)|(f(n>>16)<<16)|(f(n>>8&255)<<8)|f(n&255)).toString(16).slice(1)}
function fig(k,c1,dx,brace){
  const c2=shade(c1,-.45),c3=shade(c1,.55);let o='';
  if(k==='T')return`<ellipse cx="0" cy="0" rx="9" ry="1.6" fill="#0004"/><path d="M${-dx*7} -3L${dx*9} -7" stroke="#2c2c30" stroke-width="3.4" stroke-linecap="round"/><circle cx="${-dx*2}" cy="-3" r="3.6" fill="none" stroke="#5a3d24" stroke-width="1.6"/><path d="M${-dx*2} -3l${-dx*7} 3" stroke="#5a3d24" stroke-width="1.6"/><g transform="translate(${-dx*9} 0)"><path d="M-1.4 0L-1 -3.5M1.4 0L1 -3.5" stroke="#3a2f25" stroke-width="1.2"/><path d="M-2.3 -3L-2 -8Q0 -9.2 2 -8L2.3 -3Z" fill="${c1}"/><circle cx="0" cy="-10" r="1.7" fill="#e8c9a0"/></g>`;
  if(k==='A'||k==='K'){const hc=k==='K'?'#ece6d8':'#5d4130';
    o+=`<path d="M-4 0l.6-4M-1.5 0l.3-4M1.5 0l-.3-4M4 0l-.6-4" stroke="${shade(hc,-.35)}" stroke-width="1.2"/><ellipse cx="0" cy="-5" rx="6.2" ry="3" fill="${hc}"/><path d="M${dx*4} -6L${dx*7.2} -10.6" stroke="${hc}" stroke-width="2.8" stroke-linecap="round"/><ellipse cx="${dx*8.2}" cy="-10.6" rx="2.5" ry="1.4" fill="${hc}"/>
    <path d="M-3.4 -6.5h6.8l-.4 2.2h-6z" fill="${c1}" stroke="#e3ae4a" stroke-width=".4"/><path d="M-2.2 -7L-1.8 -12.6Q0 -13.8 1.8 -12.6L2.2 -7Z" fill="${c1}" stroke="${c2}" stroke-width=".5"/><circle cx="0" cy="-14.7" r="1.8" fill="#e8c9a0"/>`;
    if(k==='K')o+=`<path d="M-2 -16.2l.4-2.4 1 1.2.6-1.6.6 1.6 1-1.2.4 2.4z" fill="#e3ae4a"/>`;
    else o+=`<path d="M-1.9 -14.9Q0 -17.8 1.9 -14.9Z" fill="#8a8f96"/><path d="M${dx} -10L${dx*11} -18" stroke="#7a5530" stroke-width="1"/><path d="M${dx*11} -18l${dx*2.4} -1.7l${-dx*.6} 2.8z" fill="#dfe3e8"/>`;
    return o}
  o+=`<path d="M-1.6 0L-1.2 -4M1.6 0L1.2 -4" stroke="#3a2f25" stroke-width="1.4"/><path d="M-2.7 -3.5L-2.3 -9Q0 -10.5 2.3 -9L2.7 -3.5Z" fill="${c1}" stroke="${c2}" stroke-width=".6"/><circle cx="0" cy="-11.5" r="2" fill="#e8c9a0"/>`;
  o+=k==='F'?`<path d="M-3 -12.6h6l-1-2.2h-4z" fill="#3a2f25"/>`:`<path d="M-2.1 -11.7Q0 -14.8 2.1 -11.7Z" fill="${k==='O'?'#7a5a3a':'#9aa0a8'}"/>`;
  if(k==='M')o+=brace?`<path d="M${-dx*2} -3L${dx*12} -12" stroke="#7a5530" stroke-width="1"/><path d="M${dx*12} -12l${dx*2.6} -1.2l${-dx*1} 2.4z" fill="#e8ecf0"/>`:`<path d="M${dx*2} -4L${dx*4.6} -22" stroke="#7a5530" stroke-width="1"/><path d="M${dx*4.6} -22l${dx*.4} -3.2l${dx*1} 2.8z" fill="#e8ecf0"/>`;
  if(k==='H')o+=`<path d="M${dx*(brace?3.4:2.4)-3} -10.6h6v5.2q0 2.8-3 3.6q-3-.8-3-3.6z" fill="${c3}" stroke="${c2}" stroke-width=".7"/>`;
  if(k==='O')o+=`<path d="M${dx*2.6} -14Q${dx*6.2} -8.5 ${dx*2.6} -3" fill="none" stroke="#6b4a2a" stroke-width="1.1"/><path d="M${dx*2.6} -14V-3" stroke="#e8e0c8" stroke-width=".4"/>`;
  if(k==='F')o+=`<path d="M${-dx*1} -7L${dx*10} -10" stroke="#3a2a1a" stroke-width="1.3"/>`;
  return o}
const LAY={H:{x:-62,y:312,c:5},M:{x:-150,y:312,c:5},O:{x:-240,y:312,c:5},A:{x:-190,y:232,c:7},F:{x:-110,y:392,c:9},T:{x:-280,y:388,c:5}};
/* her birliğin bu safhadaki hareketi: sınıf + yön (px) */
function motion(bt,s,t){const A=bt.anim;if(!A||A.t!==1)return null;const k=A[s],o=A[s==='A'?'D':'A'],g=s===bt.L?1:-1;
  if(k==='suvari'&&t==='A')return{c:'an-go gal',dx:g*245,dy:72};
  if(k==='geri'){if(t==='A')return{c:'an-go gal',dx:g*-95,dy:0};if(t==='H'||t==='M')return{c:'an-go',dx:g*-28,dy:0}}
  if(k==='genel'){const ch=o==='geri'?1.6:1;if(t==='H'||t==='M')return{c:'an-go march',dx:g*72*ch,dy:0};if(t==='O'||t==='F')return{c:'an-go march',dx:g*28*ch,dy:0};if(t==='A')return{c:'an-go gal',dx:g*90*ch,dy:30}}
  if((k==='kalkan'&&t==='H')||(k==='mizrak'&&t==='M')||(k==='kare'&&(t==='M'||t==='F'||t==='H')))return{c:'an-shove',dx:g*16,dy:0};
  if(k==='top'&&t==='T')return{c:'an-recoil',dx:g*-12,dy:0};
  if(k==='tufek'&&t==='F')return{c:'an-recoil',dx:g*-4,dy:0};
  if(k==='ok'&&t==='O')return{c:'an-shove',dx:g*6,dy:0};
  return null}
function bColor(n){return n==='asi'?'#6b6b6b':col(n)}
/* safha ortasında eski sayıları göster (sonuç önceden hesaplanır) */
const bView=(bt,s)=>bt.anim&&bt.anim.t===1&&bt.vis?bt.vis[s]:bt[s];
function renderBattle(){
  if(BFAST||!BT)return;const bt=BT,A=bt.anim,L=bt.L,Rr=L==='A'?'D':'A',t1=A&&A.t===1,t2=A&&A.t===2;
  const front=t1&&bt.vis?bt.vis.front:bt.front,FX=480+(L==='A'?front:-front)*60;
  const per=Math.max(1,Math.ceil(Math.max(...['A','D'].flatMap(s=>UT.map(t=>bt[s].start[t])))/24));
  const tc=TERR[bt.terr].col,l=bt.last;
  let o=`<svg viewBox="0 0 ${BW} ${BH}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Meydan savaşı"><defs>
  <linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2638"/><stop offset=".5" stop-color="#7a6470"/><stop offset=".85" stop-color="#e0a061"/><stop offset="1" stop-color="#f0c27e"/></linearGradient>
  <linearGradient id="bgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(tc,-.15)}"/><stop offset=".4" stop-color="${shade(tc,-.32)}"/><stop offset="1" stop-color="${shade(tc,-.6)}"/></linearGradient>
  <radialGradient id="bsun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff0c4"/><stop offset=".3" stop-color="#ffc874" stop-opacity=".8"/><stop offset="1" stop-color="#ffc874" stop-opacity="0"/></radialGradient>
  <radialGradient id="bvig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  <radialGradient id="bfl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe0"/><stop offset=".4" stop-color="#ffb43a"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
  <radialGradient id="bdst" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d9c49a"/><stop offset="1" stop-color="#d9c49a" stop-opacity="0"/></radialGradient></defs>
  <rect width="${BW}" height="${BH}" fill="url(#bsky)"/><circle cx="${BW/2}" cy="${GY-28}" r="90" fill="url(#bsun)"/>${bt.mtn}<rect y="${GY}" width="${BW}" height="${BH-GY}" fill="url(#bgr)"/>${bt.trees}`;
  /* komutanlar */
  const sx=t2&&bt.vis?(L==='A'?bt.vis.front:-bt.vis.front)*60-(L==='A'?front:-front)*60:0;
  o+=`<g class="${sx?'shift':''}" style="--sx:${sx}px">`;
  for(const s of[L,Rr]){const g=s===L?1:-1,x=FX+g*-340,y=270,c=bColor(bt[s].n),cmd=t1&&A[s]==='komutan';
    o+=`<g class="${cmd?'an-go':''}" style="--dx:${g*200}px;--dy:10px">${cmd?`<circle class="pulse" cx="${x}" cy="${y-20}" r="34" fill="url(#bfl)" opacity=".7"/>`:''}<path d="M${x+g*12} ${y-18}V${y-92}" stroke="#4a3520" stroke-width="2"/><path class="flag" d="M${x+g*12} ${y-92}h${g*38}l${-g*8} 10l${g*8} 10h${-g*38}z" fill="${c}" stroke="#e3ae4a" stroke-width="1.2"/><g transform="translate(${x} ${y}) scale(2.3)"><g class="${cmd?'gal':'idle'}">${fig('K',c,g)}</g></g></g>`}
  /* birlikler: yuva düzeni savaş başındaki sayıya göre sabit; ölenler yerinde yatar */
  const groups=[];
  for(const s of[L,Rr])for(const t of UT){if(!bt[s].start[t])continue;const g=s===L?1:-1,Lt=LAY[t];
    const nNow=Math.ceil(bView(bt,s).army[t]/per),nOld=t2&&bt.vis?Math.ceil(bt.vis[s].army[t]/per):nNow,tot0=Math.max(Math.ceil(bt[s].start[t]/per),nOld);
    const brace=A&&A.t>=1&&((A[s]==='mizrak'&&t==='M')||(A[s]==='kalkan'&&t==='H')||(A[s]==='kare'&&(t==='M'||t==='F')));
    const rows=Math.max(1,Math.ceil(tot0/Lt.c)),dxp=t==='A'?20:t==='T'?24:15,dyp=t==='A'?12:t==='F'||t==='T'?11:15,slots=[];
    for(let i=0;i<tot0;i++){const c=i%Lt.c,r=Math.floor(i/Lt.c);slots.push({i,c,x:FX+g*(Lt.x-c*dxp-(r%2)*6),y:Lt.y+(r-(rows-1)/2)*dyp+((i*37)%5-2),pr:c+((i*7919)%13)/9})}
    const ord=[...slots].sort((a,b)=>a.pr-b.pr);/* önce ön saf düşer */
    ord.forEach((sl,j)=>{sl.st=j<tot0-nOld?'dead':j<tot0-nNow?'dying':'alive'});
    const hit=t1&&l&&(s==='A'?l.toA:l.toD)>0;
    groups.push({s,t,g,brace,m:motion(bt,s,t),hit,slots:slots.sort((a,b)=>a.y-b.y),c:bColor(bt[s].n)})}
  groups.sort((a,b)=>LAY[a.t].y-LAY[b.t].y);
  /* önce cesetler (her şeyin altında) */
  for(const gp of groups){const sc=gp.t==='A'?1.45:gp.t==='T'?1.4:1.55;for(const sl of gp.slots)if(sl.st==='dead')o+=`<g transform="translate(${sl.x.toFixed(1)} ${sl.y.toFixed(1)}) scale(${sc})"><g transform="rotate(${-gp.g*82})" opacity=".42">${fig(gp.t,shade(gp.c,-.35),gp.g)}</g></g>`}
  for(const gp of groups){const sc=gp.t==='A'?1.45:gp.t==='T'?1.4:1.55,m=gp.m;
    o+=`<g class="${m?m.c.split(' ')[0]:''}" style="${m?`--dx:${m.dx}px;--dy:${m.dy}px`:''}"><g class="${gp.hit?'hit':''}">`;
    const inner=m&&m.c.split(' ')[1]||'idle';
    for(const sl of gp.slots){if(sl.st==='dead')continue;const x=sl.x.toFixed(1),y=sl.y.toFixed(1);
      if(sl.st==='dying'){o+=`<g transform="translate(${x} ${y}) scale(${sc})"><g class="die" style="--r:${-gp.g*82}deg;animation-delay:${(sl.i*53)%400}ms">${fig(gp.t,gp.c,gp.g,gp.brace)}</g></g>`;continue}
      o+=`<ellipse cx="${(sl.x+2).toFixed(1)}" cy="${(sl.y+1).toFixed(1)}" rx="${gp.t==='A'?9:5}" ry="2.2" fill="#0004"/><g transform="translate(${x} ${y}) scale(${sc})"><g class="${inner} d${sl.i%4}">${fig(gp.t,gp.c,gp.g,gp.brace)}</g></g>`}
    o+='</g></g>'}
  o+='</g>';
  /* efektler */
  if(t1)for(const s of[L,Rr]){const g=s===L?1:-1,o2=s==='A'?'D':'A',k=A[s];
    if(k==='ok')for(let v=0;v<2;v++)for(let i=0;i<14;i++){const ox=(i%7)*10-30,oy=(i>>1)%4*9-12,x1=FX+g*-240,tx=FX+g*(60+(i*7%50)),block=A[o2]==='kalkan';
      o+=`<path class="arrow" pathLength="100" d="M${x1+ox} ${298+oy}Q${(x1+tx)/2} ${140+oy} ${tx} ${block?292:314+oy}" fill="none" stroke="#1d140a" stroke-width="1.6" style="animation-delay:${80+v*480+i*30}ms"/>`}
    if(k==='tufek')for(let v=0;v<2;v++)for(let i=0;i<9;i++){const x=FX+g*(-96+(i%3)*-14),y=380+(i%5)*6;
      o+=`<circle class="boom" cx="${x+g*10}" cy="${y-8}" r="5" fill="url(#bfl)" style="animation-delay:${250+v*500+i*25}ms"/><circle class="smoke" cx="${x+g*16}" cy="${y-10}" r="9" fill="#efeadd" style="animation-delay:${280+v*500+i*25}ms"/>`}
    if(k==='top')for(let i=0;i<4;i++){const x=FX+g*(-262+i*8),y=376+i*7,tx=FX+g*(70+i*28),ty=300+i*14,d=150+i*170;
      o+=`<circle class="boom" cx="${x+g*16}" cy="${y}" r="10" fill="url(#bfl)" style="animation-delay:${d}ms"/><circle class="smoke" cx="${x+g*22}" cy="${y-4}" r="14" fill="#e8e2d4" style="animation-delay:${d+20}ms"/>
      <g class="cbx" style="--dx:${tx-x-g*16}px;animation-delay:${d}ms"><g class="cby" style="--dy:${ty-y}px;animation-delay:${d}ms"><circle cx="${x+g*16}" cy="${y}" r="3.6" fill="#1a1a1a"/></g></g>
      <circle class="dust" cx="${tx}" cy="${ty}" r="30" fill="url(#bdst)" style="animation-delay:${d+560}ms"/><circle class="boom" cx="${tx}" cy="${ty}" r="9" fill="#5a4636" style="animation-delay:${d+560}ms"/>`}}
  const melee=t1&&[A.A,A.D].some(k=>k==='suvari'||k==='genel'||(k==='geri'&&false));
  if(melee){for(let i=0;i<8;i++){const x=FX+(i-3.5)*20,y=262+((i*53)%90);o+=`<circle class="dust" cx="${x}" cy="${y}" r="${26+i%3*9}" fill="url(#bdst)" style="animation-delay:${420+i*55}ms"/>`}
    for(let i=0;i<10;i++){const x=FX+((i*37)%60-30),y=270+((i*29)%100),a=(i*47)%360;o+=`<path class="spark" d="M${x} ${y}l${(Math.cos(a)*9).toFixed(1)} ${(Math.sin(a)*9).toFixed(1)}" stroke="#ffe38a" stroke-width="2" stroke-linecap="round" style="animation-delay:${600+i*45}ms"/>`}}
  (bt.fx||[]).forEach(f=>{const x=FX+(f.s===L?-150:150);o+=`<text class="float" x="${x}" y="215" text-anchor="middle" font-size="34" font-weight="700" fill="${f.s===bt.me?'#ffd0c4':'#fff0b0'}" stroke="#000" stroke-width="4" paint-order="stroke" font-family="Alegreya SC,serif">${f.t}</text>`});
  if(A)for(const s of[L,Rr]){const lft=s===L,x=lft?16:BW-16;o+=`<g class="${t1?'drop':''}"><rect x="${lft?x:x-260}" y="60" width="260" height="38" rx="9" fill="${shade(bColor(bt[s].n),-.4)}" fill-opacity=".92" stroke="#e3ae4a"/><text x="${lft?x+130:x-130}" y="85" text-anchor="middle" font-size="19" fill="#fff" font-family="Alegreya SC,serif">${nm(bt[s].n)}: ${CARD[A[s]].ad}</text></g>`}
  o+=`${bt.fore||''}<rect width="${BW}" height="${BH}" fill="url(#bvig)" pointer-events="none"/></svg>`;$('bscene').innerHTML=o;bUI()}
function cardArt(k,c){const u=CARD[k].u||'K';let o=`<svg viewBox="0 0 120 56" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="120" height="56" fill="#2a3a2a"/><rect width="120" height="28" fill="#c98f5a" opacity=".55"/><rect y="36" width="120" height="20" fill="#5f7b3a"/>`;
  if(k==='ok')for(let i=0;i<5;i++)o+=`<path d="M${20+i*12} 30Q${55+i*10} -4 ${96+i*4} 16" stroke="#1d140a" stroke-width="1" fill="none"/>`;
  if(k==='tufek'||k==='top')for(let i=0;i<4;i++)o+=`<circle cx="${84+i*7}" cy="${30-i*4}" r="${4+i}" fill="#f4f0e6" opacity=".8"/>`;
  const t=u.length===2?[u[0],u[1],u[0],u[1]]:u==='K'?['K']:[u,u,u],n=t.length;
  t.forEach((x,i)=>{const px=60+(i-(n-1)/2)*(n>3?22:28)-(k==='top'?10:0),py=52-(i%2)*3;o+=`<g transform="translate(${px} ${py}) scale(${x==='A'||x==='K'||x==='T'?1.8:2.1})">${fig(x,c,k==='geri'?-1:1,k==='mizrak'||k==='kalkan'||k==='kare')}</g>`});
  if(k==='komutan')o+=`<path d="M78 46V8" stroke="#4a3520" stroke-width="1.4"/><path d="M78 8h22l-5 6 5 6h-22z" fill="${c}" stroke="#e3ae4a"/>`;
  return o+'</svg>'}
function bUI(){const bt=BT,me=bt.me,O=me==='A'?'D':'A',L=bt.L,Rr=L==='A'?'D':'A',mid=bt.anim&&bt.anim.t===1;
  const side=s=>`<div class="bside ${s===L?'p':'e'}"><span class="lbl">${nm(bt[s].n)} <small>${s===me?'(sen)':''} moral ${bView(bt,s).mor}</small></span><div class="mor"><i style="width:${bView(bt,s).mor/bt[s].max*100}%;background:${bColor(bt[s].n)};${s!==L?'margin-left:auto':''}"></i></div></div>`;
  $('bhead').innerHTML=side(L)+`<div class="rnd">${bt.result?bt.result:`${Math.min(mid?bt.vis.round:bt.round,bt.maxR)}/${bt.maxR}. safha`}<small>${TERR[bt.terr].ad}${bt.wx&&bt.wx!=='acik'?' · '+WEATHER[bt.wx].ad:''}${bt.place?' · '+esc(bt.place):''}</small></div>`+side(Rr);
  const tr=s=>UT.filter(t=>bt[s].start[t]).map(t=>`<span>${UNIT[t].ad} <b>${bView(bt,s).army[t]}</b></span>`).join('');
  $('btroops').innerHTML=`<div>${tr(L)}</div><div class="e">${tr(Rr)}</div>`;
  const l=bt.last;
  $('bres').innerHTML=mid?`<span class="big">⚔ Çarpışma!</span>Sen: ${CARD[bt.anim[me]].ad} – ${nm(bt[O].n)}: ${CARD[bt.anim[O]].ad}`:!l?`<span class="big">${bt.phase==='form'?'Ordunu diz':'Ordular karşı karşıya'}</span>${TERR[bt.terr].ad}: ${TERR[bt.terr].cav>1?'atlı kartları güçlü':TERR[bt.terr].cav<1?'atlı kartları zayıf':'özel etkisi yok'}${TERR[bt.terr].def?', savunan daha az kayıp verir':''}.${bt.wx&&WEATHER[bt.wx].d?' '+WEATHER[bt.wx].d:''}${bt.siege?` Gedik: %${f0(bt.siege.breach*100)}.`:''}<br><small class="sub">Kural: ${bt.maxR} safha sonunda morali yüksek taraf kazanır. Morali sıfırlanan ya da askerinin %90’ını yitiren hemen bozulur.</small>`
    :`<span class="big">${bt.why}</span>Sen: ${CARD[l[me]].ad} – ${nm(bt[O].n)}: ${CARD[l[O]].ad}. ${nm(bt[O].n)} <b class="up">−${me==='A'?l.toD:l.toA}</b>, sen <b class="dn">−${me==='A'?l.toA:l.toD}</b>.${bt.scoutMiss?' <span style="color:var(--muted)">İzciler yanıldı.</span>':''}`;
  $('bscout').innerHTML=bt.result?`<span>⚑</span><div><b>${bt.result}</b><small>${bt.resTxt||''}</small></div>`:bt.phase==='form'?`<span>👁</span><div><b>İzci raporu:</b> ${nm(bt[O].n)} ordusu ${FORM[bt[O].form]?FORM[bt[O].form].ad.toLocaleLowerCase('tr-TR'):'dengeli'} düzende.<small>Dizilim bütün savaş boyunca geçerlidir.</small></div>`:`<span>👁</span><div><b>İzci raporu</b> <span class="conf">%${f0((bt.sconf||.66)*100)} emin</span>: ${nm(bt[O].n)} ${CARD[bt.scout].sc} Muhtemel emir: <b>${CARD[bt.scout].ad}</b>.<small>Bu safhada düşmanın vereceği emir. Güven; komutanın savaş becerisi, atlı oranın, arazi ve havaya göre değişir.</small></div>`;
  const dis=bt.phase!=='pick'||bt.auto||!!bt.result;
  const ctx=x=>bt.siege?!CARD[x].cav:!CARD[x].sg;
  if(bt.phase==='form'&&!bt.result){$('bhand').innerHTML=Object.entries(FORM).map(([k,f])=>`<button class="card form${bt.sel===k?' sel':''}" role="radio" aria-checked="${bt.sel===k}" data-f="${k}">${UI.ic(f.i,'ic')}<h4>${f.ad}</h4><p>${f.d}</p></button>`).join('');$('bpre').innerHTML=bt.sel?`Dizilim: <b>${FORM[bt.sel].ad}</b>`:'Bir dizilim seç.';
    $('bgoBtn').disabled=!bt.sel;$('bgoBtn').textContent=bt.sel?`Savaşa başla: ${FORM[bt.sel].ad}`:'Dizilim seç';$('bautoBtn').textContent='Otomatik';$('bautoBtn').classList.remove('on');$('bautoBtn').disabled=$('bquickBtn').disabled=false;return}
  $('bhand').innerHTML=bt.result?'':bt.hand.map(k=>{const c=CARD[k];const good=CK.filter(x=>ctx(x)&&(beats(k,x)||(CARD[x].kotu[k]??1)<=.3)).map(x=>`<span class="chip g">▲ ${CARD[x].ad}</span>`).join(''),bad=weakTo(k).filter(ctx).map(x=>`<span class="chip r">▼ ${CARD[x].ad}</span>`).join('');
    const us=[...(c.u||'')].filter(t=>bt[me].army[t]>0).map(t=>`${bt[me].army[t]} ${UNIT[t].ad.toLocaleLowerCase('tr-TR')}`).join(' + ');
    const pv=k==='komutan'||!bt.scout?'':`<span class="pv">Tahmin: düşman <b class="g">−${f0(chit(k,bt.scout,bt[me],bt[O],bt))}</b> · sen <b class="r">−${f0(chit(bt.scout,k,bt[O],bt[me],bt))}</b></span>`;
    return`<button class="card${bt.sel===k?' sel':''}" role="radio" aria-checked="${bt.sel===k}" data-k="${k}"${dis?' aria-disabled="true"':''}>${cardArt(k,bColor(bt[me].n))}<h4>${c.ad}${bt[me].fav===k?' <span class="fav" title="Komutanın uzmanlığı: +%20">★</span>':''}</h4><p>${c.d}</p><span class="pw">${k==='komutan'?'+20 moral, bir kez':`Güç ${Math.round(cpow(k,bt[me])*.3)} <small>· ${us||'birlik kalmadı'}</small>`}</span>${pv}<div class="chips">${good}${bad}</div></button>`}).join('');
  let pre='';if(bt.sel&&!dis){const toO=Math.round(chit(bt.sel,bt.scout,bt[me],bt[O],bt)),toM=Math.round(chit(bt.scout,bt.sel,bt[O],bt[me],bt));pre=`İzci haklıysa: ${nm(bt[O].n)} <b class="g">~${toO}</b>, sen <b class="r">~${toM}</b> kayıp${beats(bt.sel,bt.scout)?' · <b class="g">üstün emir</b>':beats(bt.scout,bt.sel)?' · <b class="r">bu emir yenilir</b>':''}`}
  else if(!dis)pre='Bir kart seç.';
  $('bpre').innerHTML=pre;
  $('bgoBtn').disabled=bt.result?false:(!bt.sel||dis);$('bgoBtn').textContent=bt.result?'Haritaya dön':bt.sel&&!dis?`Emri ver: ${CARD[bt.sel].ad}`:'Emri ver';
  $('bautoBtn').textContent=bt.auto?'Otomatik: açık':'Otomatik';$('bautoBtn').classList.toggle('on',!!bt.auto);$('bautoBtn').disabled=$('bquickBtn').disabled=!!bt.result}
function bScenery(bt){const r=rng(G.turn*31+(bt.place||'').length*7+3),T=bt.terr,se=seasonOf(G.turn),win=se===3,f=v=>v.toFixed(0);
  /* uzak dağlar, yakın tepeler, bulutlar */
  let far='',near='';for(let x=-60;x<=BW+80;x+=70){const h=(T==='dag'?95:T==='tepe'?60:40)+r()*50;far+=` L${x} ${GY-h} L${x+35} ${GY-h*.62}`}
  for(let x=-40;x<=BW+60;x+=45){const h=12+r()*(T==='tepe'||T==='dag'?34:18);near+=` Q${x+22} ${GY-h-8} ${x+45} ${GY-h*.5}`}
  let m=`<g class="clouds">${[0,1,2,3].map(i=>{const x=r()*BW,y=20+r()*60,s=.7+r()*.8;return`<g transform="translate(${f(x)} ${f(y)}) scale(${s.toFixed(2)})" opacity=".55"><ellipse rx="40" ry="10" fill="#f4e6d8"/><ellipse cx="-14" cy="-7" rx="18" ry="10" fill="#f4e6d8"/><ellipse cx="12" cy="-9" rx="20" ry="12" fill="#f8efe4"/></g>`}).join('')}</g>`;
  m+=`<path d="M-60 ${GY}${far} L${BW+80} ${GY}Z" fill="#5a6a80" opacity=".75"/>`;
  if(T==='dag'||win)m+=`<path d="M-60 ${GY}${far} L${BW+80} ${GY}Z" fill="#f4f6f8" opacity=".35" clip-path="inset(0 0 70% 0)"/>`;
  if(T==='kiyi')m+=`<rect x="0" y="${GY-14}" width="${BW}" height="14" fill="#4f7f9a"/><path d="M0 ${GY-8}h${BW}" stroke="#bfe0ee" stroke-dasharray="10 24" opacity=".6"/>`;
  if(bt.place&&r()<.85){const cx=f(120+r()*(BW-240)),cy=GY-18;m+=`<g opacity=".7" fill="#3e4656"><rect x="${cx-26}" y="${cy-14}" width="52" height="18"/><rect x="${cx-30}" y="${cy-30}" width="12" height="34"/><rect x="${cx+18}" y="${cy-30}" width="12" height="34"/><rect x="${cx-7}" y="${cy-42}" width="14" height="46"/><path d="M${cx-7} ${cy-42}l7-10 7 10z"/></g>`}
  const nearC=T==='bozkir'?'#9a8a52':T==='dag'?'#6a6a5e':win?'#9aa4a2':'#4e6a3a';
  m+=`<path d="M-40 ${GY+4}${near} L${BW+60} ${GY+4}Z" fill="${nearC}"/>`;
  bt.mtn=m;
  /* ufuk ağaçları ve zemin süsleri */
  let t='';const tree=(x,y,s,k)=>k?`<g transform="translate(${f(x)} ${f(y)}) scale(${s.toFixed(2)})"><path d="M-1.5 0h3v-6h-3z" fill="#4a3020"/><path d="M0 -30L10 -6H-10Z" fill="${win?'#4a6252':'#24442a'}"/><path d="M0 -30L10 -6H0Z" fill="#0002"/>${win?'<path d="M0 -30L5 -19H-5Z" fill="#eef2f4"/>':''}</g>`
    :`<g transform="translate(${f(x)} ${f(y)}) scale(${s.toFixed(2)})"><path d="M-1.5 0h3v-9h-3z" fill="#4a3020"/>${win?'<path d="M0 -8l-6-9M0 -10l5-8" stroke="#4a3a2a" stroke-width="1.6"/>':`<circle cy="-15" r="10" fill="${se===2?'#9a5a24':'#3a5a2a'}"/><circle cx="-5" cy="-17" r="7" fill="${se===2?'#c07a2e':'#4f7434'}"/><circle cx="5" cy="-12" r="6" fill="${se===2?'#b06a28':'#4a6a30'}"/>`}</g>`;
  const nT=T==='orman'?30:T==='bozkir'?3:T==='dag'?6:12;for(let i=0;i<nT;i++){const x=r()*BW,y=GY+4+r()*12;if(Math.abs(x-BW/2)<110&&T!=='orman')continue;t+=tree(x,y,.6+r()*.5,r()<.55)}
  if(T==='orman')for(let i=0;i<12;i++){const x=i<6?10+r()*120:BW-130+r()*120,y=GY+70+r()*200;t+=tree(x,y,1.1+r()*.5,r()<.6)}
  t+=`<rect y="${GY}" width="${BW}" height="${BH-GY}" filter="url(#f-grain)" opacity=".6"/>`;
  for(let i=0;i<4;i++)t+=`<ellipse cx="${f(r()*BW)}" cy="${f(GY+40+r()*180)}" rx="${f(60+r()*90)}" ry="${f(8+r()*10)}" fill="${win?'#f4f6f8':T==='bozkir'?'#c9b06a':'#000'}" opacity="${win?.35:.08}"/>`;
  const tuft=T==='bozkir'?'#a89048':win?'#c8ccc4':'#5d7a34';for(let i=0;i<70;i++){const x=r()*BW,y=GY+14+r()*(BH-GY-20),s=.6+(y-GY)/(BH-GY);t+=`<path d="M${f(x)} ${f(y)}l${f(-3*s)} ${f(-7*s)}M${f(x)} ${f(y)}l0 ${f(-9*s)}M${f(x)} ${f(y)}l${f(3*s)} ${f(-7*s)}" stroke="${tuft}" stroke-width="1.2" opacity=".75"/>`}
  if(T==='dag'||T==='tepe')for(let i=0;i<10;i++){const x=r()*BW,y=GY+20+r()*(BH-GY-30);t+=`<path d="M${f(x-8)} ${f(y)}q3-9 9-8t7 8z" fill="#8a857a" opacity=".85"/>`}
  if(se===1&&!win&&T!=='bozkir')for(let i=0;i<24;i++){const x=r()*BW,y=GY+20+r()*(BH-GY-30);t+=`<circle cx="${f(x)}" cy="${f(y)}" r="1.6" fill="${['#e8d24a','#f4f0e8','#c8504a'][i%3]}"/>`}
  bt.fore=`<path d="M0 ${BH}V${BH-14}${Array.from({length:48},(_,i)=>` l${f(BW/96)} ${-(4+((i*7)%9))} l${f(BW/96)} ${4+((i*7)%9)}`).join('')}V${BH}Z" fill="${win?'#d8dcd8':T==='bozkir'?'#8a7a42':'#2f4a22'}" opacity=".9"/>`;
  bt.trees=t}
let BRES=null;
function runBattle(bt,auto,rebels){
  return new Promise(res=>{BFAST=false;BT=bt;BRES=res;bt.L=bt.me;bt.auto=!!auto;bt.phase='pick';bt.fx=[];bt.rebels=rebels;bScenery(bt);if(!bt.auto&&!bt.siege&&!bt.noForm){bt.phase='form';bt.sel=null}else{bFormApply(bt,bt.me,bt[bt.me].form||'denge');bDeal(bt)}show('battle');renderBattle();
    if(bt.auto)setTimeout(()=>bPlay(bBest(bt)),500)})}
function bFormApply(bt,s,f){const B=bt[s];if(B.formSet)return;B.formSet=1;B.form=f;const F=FORM[f];if(F&&F.mor){B.mor+=F.mor;B.max+=F.mor}}
function bForm(bt,f){bFormApply(bt,bt.me,f);bt.phase='pick';bDeal(bt);renderBattle()}
async function bPlay(k){const bt=BT;if(!bt||bt.phase!=='pick'||bt.result)return;bt.phase='anim';const me=bt.me,O=me==='A'?'D':'A',ok=bt.opick;
  bt.vis={front:bt.front,round:bt.round,A:{army:{...bt.A.army},mor:bt.A.mor},D:{army:{...bt.D.army},mor:bt.D.mor}};
  bt.anim={A:me==='A'?k:ok,D:me==='D'?k:ok,t:0};bt.scoutMiss=bt.scout!==ok;
  const res=bResolve(bt,bt.anim.A,bt.anim.D);
  bt.why=beats(k,ok)?'Emrin üstün geldi!':beats(ok,k)?`${nm(bt[O].n)} emri üstün geldi.`:'Emirler denk; farkı asker sayısı ve güç belirledi.';
  if(!BFAST){const bx=document.querySelector('#battle .box');if(bx.scrollTop>4)bx.scrollTo({top:0,behavior:RM?'auto':'smooth'})}
  bt.anim.t=1;renderBattle();await bsleep(1650);
  bt.anim.t=2;const l=bt.last;bt.fx=BFAST?[]:[{s:'A',t:l.toA?'−'+l.toA:'Kayıp yok'},{s:'D',t:l.toD?'−'+l.toD:'Kayıp yok'}];
  renderBattle();await bsleep(1350);bt.anim=null;bt.vis=null;bt.fx=[];
  if(res){bt.winner=res;const won=res===me;bt.result=won?'Zafer':'Yenilgi';
    const {lA,lD}=applyBattle(bt,res);
    bt.resTxt=`${bt.endWhy?bt.endWhy+'. ':''}Kayıplar: sen ${f0(me==='A'?lA:lD)}, ${nm(bt[O].n)} ${f0(me==='A'?lD:lA)}.`;
    
    BFAST=false;bt.auto=false;bt.phase='done';renderBattle();return}
  bDeal(bt);bt.phase='pick';renderBattle();if(bt.auto){await bsleep(500);if(bt.auto&&!bt.result)await bPlay(bBest(bt))}}
$('bhand').addEventListener('click',e=>{const b=e.target.closest('.card');const bt=BT;if(b&&bt&&bt.phase==='form'&&b.dataset.f){if(bt.sel===b.dataset.f){bForm(bt,bt.sel);return}bt.sel=b.dataset.f;renderBattle();return}if(!b||!bt||bt.phase!=='pick'||bt.auto||bt.result)return;const k=b.dataset.k;if(bt.sel===k){bPlay(k);return}bt.sel=k;renderBattle()});
$('bgoBtn').onclick=()=>{const bt=BT;if(!bt)return;if(bt.phase==='form'){if(bt.sel)bForm(bt,bt.sel);return}if(bt.result){hide('battle');const r=bt.winner;BT=null;BRES&&BRES(r);BRES=null;UI.render();return}if(bt.sel)bPlay(bt.sel)};
$('bautoBtn').onclick=()=>{const bt=BT;if(!bt||bt.result)return;if(bt.phase==='form'){bForm(bt,'denge');bt.auto=true;renderBattle();bPlay(bBest(bt));return}bt.auto=!bt.auto;renderBattle();if(bt.auto&&bt.phase==='pick')bPlay(bBest(bt))};
$('bquickBtn').onclick=async()=>{const bt=BT;if(!bt||bt.result)return;if(bt.phase==='form')bForm(bt,'denge');if(bt.phase!=='pick')return;BFAST=true;bt.auto=true;await bPlay(bBest(bt));BFAST=false;renderBattle()};
