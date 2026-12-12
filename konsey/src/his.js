/* =============== 0.7.1 his ve ses ===============
   Ses: Web Audio ile anında üretilir, dosya yok, ezgiler özgün. SES.on localStorage 'tg_ses' (oyun kaydından ayrı).
   Ana kazanç .16; sık sesler (tık, kart) kısa ve alçak, nadir sesler (son, ödül) daha dolgun.
   His: oynanan kart kalkıp kaybolur; üst çubukta değişen değer parlar ve uçan bir +/− sayı bırakır. */
const SES={on:(()=>{try{return localStorage.getItem('tg_ses')!=='0'}catch(e){return true}})(),ctx:null,m:null};
function sesBaglam(){if(!SES.on)return null;try{if(!SES.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;SES.ctx=new C();SES.m=SES.ctx.createGain();SES.m.gain.value=.16;SES.m.connect(SES.ctx.destination)}
  if(SES.ctx.state==='suspended'&&SES.ctx.resume)SES.ctx.resume().catch(()=>{});return SES.ctx}catch(e){return null}}
function sfx(k){const c=sesBaglam();if(!c)return;const t0=c.currentTime+.01;
  const ton=(f,b,s,dalga='sine',d=.5,f2)=>{const o=c.createOscillator(),g=c.createGain();o.type=dalga;o.frequency.setValueAtTime(f,t0+b);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+b+s);
    g.gain.setValueAtTime(0,t0+b);g.gain.linearRampToValueAtTime(d,t0+b+.008);g.gain.exponentialRampToValueAtTime(.0008,t0+b+s);o.connect(g);g.connect(SES.m);o.start(t0+b);o.stop(t0+b+s+.02)};
  const gur=(b,s,d=.4,fq=1800,tip='lowpass')=>{const n=Math.floor(c.sampleRate*s),buf=c.createBuffer(1,n,c.sampleRate),a=buf.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);
    const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();src.buffer=buf;f.type=tip;f.frequency.value=fq;g.gain.value=d;src.connect(f);f.connect(g);g.connect(SES.m);src.start(t0+b)};
  const can=(f,b=0,d=.35,s=2.2)=>{ton(f,b,s,'sine',d);ton(f*2.76,b,s*.5,'sine',d*.25);ton(f*5.4,b,s*.25,'sine',d*.12)};
  switch(k){
  case'tik':gur(0,.03,.18,2600,'bandpass');break;
  case'kart':gur(0,.09,.25,3200,'highpass');ton(520,.02,.12,'triangle',.1,380);break;               // parşömen kalkar, masaya iner
  case'cek':for(let i=0;i<3;i++)gur(i*.06,.05,.25,2400,'bandpass');break;                              // kartlar dağıtılır
  case'altin':ton(1568,0,.12,'triangle',.22);ton(2093,.07,.16,'triangle',.2);break;
  case'evet':ton(392,0,.25,'triangle',.25);ton(587,.1,.35,'triangle',.25);break;
  case'hayir':ton(330,0,.3,'triangle',.25,294);ton(220,.08,.35,'sine',.2);break;
  case'odul':[523,659,784,1047].forEach((f,i)=>ton(f,i*.08,.5,'triangle',.28));can(1047,.32,.15,1.2);break;
  case'sayfa':gur(0,.22,.35,1400);break;
  case'gece':can(196,0,.4,2.8);ton(98,0,1.6,'sine',.25);break;                                        // uzak, kalın çan
  case'ay':can(392,0,.3,1.8);can(523,.18,.22,1.6);break;
  case'muhur':ton(140,0,.18,'sine',.5,70);gur(0,.08,.4,600);break;                                     // mumu bastırmak
  case'zafer':[392,523,659,784].forEach((f,i)=>ton(f,i*.14,.9,'sawtooth',.08));[392,523,659,784].forEach((f,i)=>ton(f,i*.14,.9,'triangle',.34));break;
  case'kotu':ton(220,0,1.2,'sawtooth',.08,165);ton(110,0,1.4,'sine',.3,98);break}}
// ZzFXMicro v1.4.0, (c) 2019 Frank Force, MIT, github.com/KilledByAPixel/ZzFX. Uyarlama: yalnız örnek üretir; çalma SES.m üzerinden.
const zzfxG=(p=1,k=.05,b=220,e=0,r=0,t=.1,q=0,D=1,u=0,y=0,v=0,z=0,l=0,E=0,A=0,F=0,c=0,w=1,m=0,B=0
,N=0)=>{let M=Math,d=2*M.PI,R=44100,G=u*=500*d/R/R,C=b*=(1-k+2*k*M.random(k=[]))*d/R,
g=0,H=0,a=0,n=1,I=0,J=0,f=0,h=N<0?-1:1,x=d*h*N*2/R,L=M.cos(x),Z=M.sin,K=Z(x)/4,O=1+K,
X=-2*L/O,Y=(1-K)/O,P=(1+h*L)/2/O,Q=-(h+L)/O,S=P,T=0,U=0,V=0,W=0;e=R*e+9;m*=R;r*=R;t*=
R;c*=R;y*=500*d/R**3;A*=d/R;v*=d/R;z*=R;l=R*l|0;p*=1;for(h=e+m+r+t+c|0;a<h;k[a++]
=f*p)++J%(100*F|0)||(f=q?1<q?2<q?3<q?4<q?(g/d%1<D/2)*2-1:Z(g**3):M.max(M.min(M.tan(g)
,1),-1):1-(2*g/d%2+2)%2:1-4*M.abs(M.round(g/d)-g/d):Z(g),f=(l?1-B+B*Z(d*a/l):1)*(4<q?
f:(f<0?-1:1)*M.abs(f)**D)*(a<e?a/e:a<e+m?1-(a-e)/m*(1-w):a<e+m+r?w:a<h-c?(h-a-c)/t*w:
0),f=c?f/2+(c>a?0:(a<h-c?1:(h-a)/c)*k[a-c|0]/2/p):f,N?f=W=S*T+Q*(T=U)+P*(U=f)-Y*V-X*(
V=W):0),x=(b+=u+=y)*M.cos(A*H++),g+=x+x*E*(a*a*d%2-1),n&&++n>z&&(b+=v,C+=v,n=0),!l||++I%l
||(b=C,u=G,n=n||1);return k};
function zzfx(...a){const c=sesBaglam();if(!c)return;try{const k=zzfxG(...a),b=c.createBuffer(1,k.length,44100);b.getChannelData(0).set(k);const s=c.createBufferSource();s.buffer=b;s.connect(SES.m);s.start()}catch(e){}}
function sesDugme(){return`<button id="sesBtn" class="kucuk ince" aria-pressed="${SES.on}" aria-label="Ses ${SES.on?'açık':'kapalı'}" title="Ses">${SES.on?'♪':'♪̸'}</button>`}
function sesBagla(kok=document){const b=kok.querySelector('#sesBtn');if(b)b.onclick=e=>{e.stopPropagation();SES.on=!SES.on;try{localStorage.setItem('tg_ses',SES.on?'1':'0')}catch(_){}b.outerHTML=sesDugme();sesBagla(kok);if(SES.on)sfx('tik')}}

/* her düğmeye yumuşak tık (kartlar ve ses düğmesi kendi sesini çalar) */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||b.id==='sesBtn'||b.dataset.kart!=null||b.id==='bitir')return;sfx('tik')},true);

/* kart: kalkıp kaybolma + ses */
{const _f=kartOyna;kartOyna=function(i,h){const r=_f(i,h);if(r)sfx('kart');return r}}
{const _f=kartCek;kartCek=function(n){const c=_f(n);if(c&&G&&G.ben&&$('pano'))U.cekSes=1;return c}}
{const _f=kartOdulAl;kartOdulAl=function(i){const r=_f(i);if(i>=0)sfx('odul');return r}}
{const _f=geceyeGec;geceyeGec=function(s){const once=G&&!G.gece&&!G.son;const r=_f(s);if(once&&!s)sfx('gece');return r}}
{const _f=ikna;ikna=function(m,id){const r=_f(m,id);if(r!==null&&document.body)sfx(r?'evet':'hayir');return r}}
{const _f=sirKullan;sirKullan=function(...a){const r=_f(...a);sfx('muhur');return r}}
{const _f=sor;sor=function(o){sfx('sayfa');return _f(o)}}
{const _f=ayiBitir;ayiBitir=async function(o){if(G&&!G.son)sfx('ay');const T=$('toast');if(T)T.innerHTML='';return _f(o)}}
{const _f=sonaBak;sonaBak=function(){if(G&&G.son&&!U.sonSes){U.sonSes=1;sfx(['tac','naip','yapici','hizmet','birlik','efendi','ayrilik'].includes(G.son.tur)?'zafer':'kotu')}return _f()}}
/* kartı tıklanınca kaldır: hedef seçimi gerekmiyorsa hemen, gerekiyorsa pencere açılmadan önce hafifçe */
{const _f=baglan;baglan=function(){_f();const P=$('pano');
  P.querySelectorAll('[data-kart]').forEach(b=>{const eski=b.onclick;b.onclick=()=>{const e=EYLEM[b.dataset.id];if(e&&!e.hedef&&!matchMedia('(prefers-reduced-motion: reduce)').matches){b.classList.add('oynandi');setTimeout(eski,170)}else eski()}});
  const el=P.querySelector('.el:not(.odulEl)');if(U.cekSes&&el){U.cekSes=0;el.classList.add('yeni');el.querySelectorAll('.kartEl').forEach((k,i)=>k.style.animationDelay=(i*55)+'ms');sfx('cek')}}}

/* üst çubuk: değişen değer parlar, uçan sayı */
{const _f=ustCiz;ustCiz=function(){_f();if(!G||!G.ben)return;const b=G.ben,yeni={altin:b.altin,nufuz:b.nufuz,goz:b.goz,sohret:b.sohret,suphe:b.suphe};
  const eski=U.ustOnce;U.ustOnce=yeni;if(!eski||eski._id!==G.tohum+':'+b.ad){yeni._id=G.tohum+':'+b.ad;return}yeni._id=eski._id;
  const sira=['altin','nufuz','goz','sohret','suphe'],D=$('deger').querySelectorAll('.d');let altin=false;
  sira.forEach((k,i)=>{const fark=Math.round(yeni[k])-Math.round(eski[k]);if(!fark||!D[i])return;const iyi=k==='suphe'?fark<0:fark>0;
    D[i].classList.add('degisti',iyi?'artti':'azaldi');const s=document.createElement('span');s.className='ucan '+(iyi?'iyi':'kotu');s.textContent=(fark>0?'+':'−')+Math.abs(fark);s.setAttribute('aria-hidden','true');D[i].appendChild(s);
    setTimeout(()=>s.remove(),1300);if(k==='altin'&&fark>0)altin=true});
  if(altin)sfx('altin')}}
{const _f=ustCiz;ustCiz=function(){_f();const u=$('ust');if(u&&!u.querySelector('#sesBtn')){$('bitir').insertAdjacentHTML('beforebegin',sesDugme());sesBagla(u)}}}
{const _f=girisGoster;girisGoster=function(){_f();const g=$('gIc');if(g&&!g.querySelector('#sesBtn')){g.insertAdjacentHTML('beforeend',`<div class="gSes">${sesDugme()}</div>`);sesBagla(g)}}}
/* ZzFX ile anlık sesler: sır bulma, şüphe artışı, kral vetosu */
const ZZ={tokmak:[.45,.05,120,0,.02,.1,1,1,-1,0,0,0,0,2,0,0,0,.5,.02,0,0],kalp:[.45,0,60,.005,.03,.15,0,1,0,0,0,0,0,0,0,0,0,.6,.04,0,0],
  sir:[.5,.05,880,.05,.15,.4,0,1,0,0,320,.08,0,0,0,0,.12,.7,.1,.3,-2000]};
function zz(k){const p=ZZ[k];if(!p)return;zzfx(...p);if(k==='tokmak')setTimeout(()=>zzfx(...p),150);if(k==='kalp')setTimeout(()=>zzfx(...p.map((v,i)=>i?v:v*.6)),190)}
{const _f=kartOyna;kartOyna=function(...a){const b=G&&G.ben,s0=b?b.sirlar.length:0,u0=b?b.suphe:0;const r=_f(...a);
  if(r&&b&&document.body){if(b.sirlar.length>s0)setTimeout(()=>zz('sir'),260);else if(b.suphe-u0>=3)setTimeout(()=>zz('kalp'),260)}return r}}
{const _f=ayiBitir;ayiBitir=async function(...a){const r=await _f(...a);if(G&&!G.son&&(G.eskiGundem||[]).some(m=>m.sonuc&&m.sonuc.veto))setTimeout(()=>zz('tokmak'),500);return r}}
/* üst çubuğun gerçek yüksekliği: telefonda bildirim balonu onun altına iner */
if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(e=>{const h=e[0]&&e[0].target.getBoundingClientRect().height;if(h)document.documentElement.style.setProperty('--ustH',Math.round(h)+'px')});const bak=()=>{const u=$('ust');if(u){ro.observe(u)}else setTimeout(bak,500)};bak()}
/* Zimmet büyük şüphe getirir: onay iste */
{const geri=()=>document.querySelectorAll('.kartEl.oynandi').forEach(x=>x.classList.remove('oynandi'));
 const _f=eylemBaslat;eylemBaslat=async function(id,kartI){  if(id==='zimmet'&&!(await onay('Zimmete geçir',`Hazineden kendi kesene 120 altın. ${supheTahmin('Şüphe +12')} olur ve hazine açığı fark edilebilir.`))){geri();return}
  return _f(id,kartI)}}
