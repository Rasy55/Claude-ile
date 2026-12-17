/* ---------- Sefer sistemleri ----------
   Zorluk, savaştan savaşa taşınan ordu (güç, kıdem, paralı asker), düşman planları ve izci raporu,
   komutan yetenekleri, savaş sonrası özet, ortam sesi, ordugâh ve tarih kitapçığı pencereleri.
   Var olan işlevleri sarmalayarak ekler; savaş motorunun kuralları değişmez. */

const ZORLUK={
  kolay:{ad:'Tarih meraklısı',acik:'Düşman biraz daha az, ordun daha istekli. İzciler hep doğru söyler.',dus:.85,moral:10,izci:1},
  normal:{ad:'Komutan',acik:'Tarihteki güç dengesi. İzciler çoğu zaman doğru söyler.',dus:1,moral:0,izci:.8},
  zor:{ad:'Cihangir',acik:'Düşman daha kalabalık, izciler sık yanılır.',dus:1.15,moral:-5,izci:.55}};
const zk=()=>ZORLUK[(S&&S.zorluk)||'normal']||ZORLUK.normal;
function orduS(){S.ordu=S.ordu||{guc:1,kidem:{},dinlen:-1,parali:-1};S.ordu.kidem=S.ordu.kidem||{};return S.ordu}
const dk=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
function genPencere(html){$('genOv').innerHTML=`<div class="ov" id="genOvIc"><div class="card">${html}</div></div>`;$('genOvIc').onclick=e=>{if(e.target.id==='genOvIc')$('genOv').innerHTML=''};const k=$('genOv').querySelector('[data-kapat]');if(k)k.onclick=()=>{$('genOv').innerHTML=''}}

/* --- düşman planları --- */
const DPLAN={
  tarihi:{ad:'Tarihteki düzen',izci:'Düşman tarihteki bilinen düzeninde duruyor.'},
  merkez:{ad:'Merkezden yüklenme',izci:'Düşman merkezini kalınlaştırmış; erken ve merkezden yüklenecek.'},
  kanat:{ad:'Kanattan dolanma',izci:'Düşman atlıları kanatlara kaymış; yanlarımızdan dolanmak istiyorlar.'},
  bekle:{ad:'Bekleyip karşılama',izci:'Düşman yerinde bekliyor; önce bizim saldırmamızı istiyor.'}};
function dusmanPlanKur(){
  const sc=B.sc;let l=sc.dusmanPlanlar;
  if(!l){const acik=!sc.duvar&&sc.hedef!=='gecis'&&!B.birlikler.some(u=>u.taraf===1&&(u.ai==='yuruyus'||u.ai==='kol'));
    const d0=B.birlikler.filter(u=>u.taraf===1&&!u.komutan),sal=d0.filter(u=>['saldirgan','ilerle'].includes(u.ai)).length/(d0.length||1);
    /* düşman tarihte zaten saldırıyorsa planlar onu hareketsiz bir hatta harcatıyor (ölçüldü): tarihteki düzeniyle gelir */
    l=!acik||sal>=.5?['tarihi']:['tarihi','tarihi','merkez','kanat','bekle']}
  const p=(typeof window!=='undefined'&&window.__DPLAN&&l.includes(window.__DPLAN))?window.__DPLAN:l[Math.floor(R()*l.length)];
  B.dplan=p;B.dplanlar=[...new Set(l)];
  const digerleri=B.dplanlar.filter(x=>x!==p);B.izci=!digerleri.length||R()<zk().izci?p:digerleri[Math.floor(R()*digerleri.length)];
  const dus=B.birlikler.filter(u=>u.taraf===1&&!u.komutan);
  if(p==='merkez'){B.sc.saldiriT=Math.min(sc.saldiriT||40,12);B.sc.ilerleme=Math.max(sc.ilerleme||0,520);
    for(const u of dus)if(Math.abs(u.x-300)<140&&u.ai==='tut'&&!T[u.t].menzil)u.ai='ilerle'}
  if(p==='kanat'){for(const u of dus)if(T[u.t].atli&&Math.abs(u.x-300)>100){const s=u.x<300?-1:1;let ox=265;while(ox>120&&(sc.engeller||[]).some(e=>Math.abs(300+s*ox-(e.x+e.w/2))<e.w/2+30&&640>e.y-30&&640<e.y+e.h+30))ox-=20;u.yol={x:300+s*ox,y:640};u.yolT=45;if(u.ai==='tut'||u.ai==='ilerle')u.ai='saldirgan'}}
  if(p==='bekle'){for(const u of dus)if(['saldirgan','ilerle','firsatci'].includes(u.ai)){u.ai0=u.ai;u.ai='tut';u.bekle=1}B.sc.saldiriT=(sc.saldiriT||40)+40}
}
{const _d=dusun;dusun=function(u){
  /* kol: düzenini bozmadan yürüyen ordu (Arsuf). Yalnız temas edilince karşılık verir, sonra yoluna devam eder */
  if(u.ai==='kol'&&u.durum==='ok'){const t=temasta(u);u.kovala=0;u.kite=0;u.yuruyor=0;
    if(t&&t.taraf!==u.taraf){u.tg=t;u.gx=t.x;u.gy=t.y;return}
    if(T[u.t].atli&&!u.komutan){if(!(u.cikisT>0)&&B.t>(u.cikisSon||0)+12){const y=B.birlikler.filter(e=>e.taraf!==u.taraf&&e.durum==='ok'&&e.gorulur!==false&&dst(e,u)<110)[0];if(y){u.cikisT=6;u.cikisH=y;u.cikisSon=B.t}}
      if(u.cikisT>0&&u.cikisH&&u.cikisH.durum==='ok'){u.cikisT-=.5;u.tg=u.cikisH;u.gx=u.cikisH.x;u.gy=u.cikisH.y;return}}
    u.tg=null;u.gx=u.ev.x;u.gy=H+90;return}
  if(u.taraf===1&&u.bekle&&(B.t>(B.sc.saldiriT||40)||B.birlikler.some(e=>e.taraf===0&&e.durum==='ok'&&dst(e,u)<170))){u.ai=u.ai0;u.bekle=0}
  _d(u);
  if(u.taraf===1&&u.yol&&u.durum==='ok'){if(B.t>u.yolT||dst(u,u.yol)<40||temasta(u))u.yol=null;else{u.gx=u.yol.x;u.gy=u.yol.y;u.tg=null}}}}

/* --- savaş kurulumu: zorluk, ordu gücü, kıdem, düşman planı, yetenekler --- */
{const _k=savasKur;savasKur=function(id){_k(id);
  const z=zk(),o=orduS();B.sc=Object.create(B.sc);
  for(const u of B.birlikler){
    if(u.taraf===1){if(z.dus!==1&&!u.komutan)u.men=u.max=Math.round(u.men*z.dus)}
    else{const k=o.kidem[u.t]||0;u.kidem=k;u.moral+=z.moral+k*6;
      if(o.guc!==1&&!T[u.t].tas&&!u.komutan)u.men=u.max=Math.max(40,Math.round(u.men*o.guc))}}
  dusmanPlanKur();
  B.basta=[0,1].map(k=>B.birlikler.filter(u=>u.taraf===k).reduce((a,u)=>a+u.men,0));
  B.gecmis=[];B.olayLog=[];
  B.yet=yetenekListesi().map(y=>Object.assign({},y,{kalan:y.hak||1}));
}}
{const _m=mesaj;mesaj=function(m){_m(m);if(B&&B.olayLog&&!B.dizilis)B.olayLog.push({t:B.t,m})}}
{const _a=adim;adim=function(dt){_a(dt);if(!B||B.dizilis)return;
  for(const u of B.birlikler){if(u.yetT>0)u.yetT-=dt;if(u.atisT>0)u.atisT-=dt;
    if(u._d!==u.durum){if(u._d==='ok'&&u.durum==='kacis'&&(u.taraf===0||u.gorulur!==false))B.olayLog.push({t:B.t,m:(u.taraf===0?'Bizim ':'Düşman ')+u.kisa+' kaçtı',k:u.taraf});u._d=u.durum}}
  if(B.t-(B._gT==null?-9:B._gT)>=3){B._gT=B.t;B.gecmis.push([B.t,...[0,1].map(k=>B.birlikler.filter(u=>u.taraf===k&&u.durum==='ok').reduce((a,u)=>a+u.men,0))])}}}

/* --- komutan yetenekleri --- */
const yH={
  biz:f=>B.birlikler.filter(u=>u.taraf===0&&u.durum==='ok'&&(!f||f(u,T[u.t]))),
  moral(l,n){for(const u of l){u.moral=Math.min(115,u.moral+n);u.duzen=Math.min(1,u.duzen+.25);yuzer(u,'+'+n+' moral','#f0d890')}},
  guc(l,k,s){for(const u of l){u.yetK=k;u.yetT=s;yuzer(u,'×'+k,'#ffd27a')}},
  atis(l,k,s){for(const u of l){u.atisK=k;u.atisT=s;u.cd=Math.min(u.cd,.2)}},
  saldir(u){const e=B.birlikler.filter(e=>e.taraf===1&&e.durum==='ok'&&e.gorulur!==false).sort((a,b)=>dst(a,u)-dst(b,u))[0];if(e){u.elle=1;u.bakis=null;u.emir={k:'saldir',h:e};u.dus=0}},
  komutan:()=>B.birlikler.find(u=>u.taraf===0&&u.komutan&&u.durum==='ok')};
const YETENEK={
  alparslan:[
    {id:'kefen',ad:'Ant ve beyaz giysi',acik:'Rivayete göre Alparslan Malazgirt\'ten önce beyazlar giyip askerlerine seslendi. Bütün ordunun morali +30, düzeni toparlanır.',yap:()=>yH.moral(yH.biz(),30)},
    {id:'boru',ad:'Sahte kaçış borusu',acik:'Bütün atlılar aynı anda geri kaçar, sonra döner. Dönen birlik bir süre ×1.45 vurur.',yap:()=>{for(const u of yH.biz((u,t)=>t.atli&&!u.komutan)){u.elle=1;u.emir={k:'sahte',x:u.x,y:Math.min(H-40,u.y+150)};u.dus=0}}}],
  fatih:[
    {id:'yaylim',ad:'Top yaylımı',acik:'Toplar, tüfekler ve okçular 10 saniye boyunca üç kat hızlı atar.',yap:()=>yH.atis(yH.biz((u,t)=>t.menzil),3,10)},
    {id:'yeniceri',ad:'Yeniçeri hücumu',acik:'Piyade 12 saniye ×1.4 vurur, morali +15.',yap:()=>{const l=yH.biz((u,t)=>!t.atli);yH.guc(l,1.4,12);yH.moral(l,15)}}],
  hannibal:[
    {id:'mago',ad:'Mago\'nun işareti',acik:'Gizlenen bütün birlikler en yakın düşmana pusu bonusuyla atılır. Gizli birlik yoksa ordunun morali +15.',yap:()=>{const l=yH.biz(u=>u.gizli);if(!l.length)return yH.moral(yH.biz(),15);for(const u of l){u.pusuT=6;yH.saldir(u)}}},
    {id:'kapan',ad:'Kanatları kapat',acik:'Bütün atlılar en yakın düşmana yüklenir ve 10 saniye ×1.3 vurur.',yap:()=>{const l=yH.biz((u,t)=>t.atli&&!u.komutan);for(const u of l)yH.saldir(u);yH.guc(l,1.3,10)}}],
  iskender:[
    {id:'kama',ad:'Kama düzeni',acik:'Atlılar kama düzeninde hücuma kalkar: 10 saniye ×1.5 vurur.',yap:()=>{const l=yH.biz((u,t)=>t.atli);yH.guc(l,1.5,10);for(const u of l)u.hucumT=3}},
    {id:'kral',ad:'Kral önde',acik:'Kralın çevresindeki (yakın) birliklerin morali +30, 10 saniye ×1.2 vururlar.',yap:()=>{const k=yH.komutan();const l=k?yH.biz(u=>dst(u,k)<230):yH.biz();yH.moral(l,30);yH.guc(l,1.2,10)}}],
  timur:[
    {id:'ok',ad:'Ok yağmuru',acik:'Okçular ve atlı okçular 10 saniye 2.5 kat hızlı atar.',yap:()=>yH.atis(yH.biz((u,t)=>t.menzil),2.5,10)},
    {id:'kazik',ad:'Kazık çak',acik:'Seçili birliğin (yoksa Timur\'un) önüne atlıların aşamadığı bir kazık hattı çakılır.',yap:()=>{const u=B.sec&&B.sec.taraf===0&&B.sec.durum==='ok'?B.sec:yH.komutan();if(!u)return;B.bolgeler.push({tur:'siper',gorunum:'kazik',x:u.x,y:Math.max(40,u.y-u.r-20),rx:65,ry:9});araziCiz()}}]};
YETENEK.selahaddin=[
    {id:'duman',ad:'Kuru otları tutuştur',acik:'Rüzgârın önündeki otlar yakılır: görebildiğin bütün düşman birliklerinin morali −12, düzeni bozulur.',yap:()=>{for(const u of B.birlikler)if(u.taraf===1&&u.durum==='ok'&&u.gorulur!==false){u.moral-=12;u.duzen=Math.max(.3,u.duzen-.25);yuzer(u,'duman','#ccc')}}},
    {id:'halka',ad:'Halka muhafızları',acik:'Sultanın çevresindeki (yakın) birlikler 10 saniye ×1.4 vurur, morali +20.',yap:()=>{const k=yH.komutan();const l=k?yH.biz(u=>dst(u,k)<230):yH.biz();yH.guc(l,1.4,10);yH.moral(l,20)}}];
YETENEK.kanuni=[
    {id:'yaylim',ad:'Top ve tüfek yaylımı',acik:'Toplar, tüfekler ve okçular 10 saniye boyunca üç kat hızlı atar.',yap:()=>yH.atis(yH.biz((u,t)=>t.menzil),3,10)},
    {id:'akinci',ad:'Sipahiler kanattan',acik:'Bütün atlılar en yakın düşmana yüklenir ve 10 saniye ×1.3 vurur.',yap:()=>{const l=yH.biz((u,t)=>t.atli&&!u.komutan);for(const u of l)yH.saldir(u);yH.guc(l,1.3,10)}}];
YETENEK.cengiz=[
    {id:'mangudai',ad:'Sahte geri çekilme',acik:'Bütün atlılar aynı anda geri kaçar, sonra döner. Dönen birlik bir süre ×1.45 vurur.',yap:()=>{for(const u of yH.biz((u,t)=>t.atli&&!u.komutan)){u.elle=1;u.emir={k:'sahte',x:u.x,y:Math.min(H-40,u.y+150)};u.dus=0}}},
    {id:'ok',ad:'Ok yağmuru',acik:'Atlı okçular ve okçular 10 saniye 2.5 kat hızlı atar.',yap:()=>yH.atis(yH.biz((u,t)=>t.menzil),2.5,10)}];
YETENEK.napolyon=[
    {id:'batarya',ad:'Büyük batarya',acik:'Toplar ve tüfekliler 10 saniye boyunca üç kat hızlı atar.',yap:()=>yH.atis(yH.biz((u,t)=>t.menzil),3,10)},
    {id:'muhafiz',ad:'Muhafızlar ileri',acik:'Piyade 12 saniye ×1.4 vurur, morali +20.',yap:()=>{const l=yH.biz((u,t)=>!t.atli);yH.guc(l,1.4,12);yH.moral(l,20)}}];
const YETENEK_GENEL=[{id:'sancak',ad:'Sancağı kaldır',acik:'Bütün ordunun morali +20.',yap:()=>yH.moral(yH.biz(),20)}];
function yetenekListesi(){return (SEFER&&(SEFER.yetenekler||YETENEK[SEFER.id]))||YETENEK_GENEL}
function yetKullan(i){const y=B&&B.yet&&B.yet[i];if(!y||y.kalan<1||B.dizilis||B.bitti)return;y.kalan--;y.yap();mesaj(y.ad+'!');sfx('boru');yetDugme()}
function yetDugme(){const b=$('bYet');if(!B||!B.yet){b.style.display='none';return}const n=B.yet.reduce((a,y)=>a+y.kalan,0);b.style.display='';b.innerHTML=`⚑<sup>${n}</sup>`;b.disabled=!n;b.classList.toggle('bos',!n)}
function yetPencere(){if(!B||!B.yet)return;const d=B.durdu;B.durdu=true;
  $('bov').innerHTML=`<div class="ov"><div class="card"><h2>Komutan hamlesi</h2><p style="font-size:15px">Her hamle bu savaşta bir kez kullanılır. Savaş durdu; seçince sürer.</p>
   ${B.yet.map((y,i)=>`<button class="secim yet" data-i="${i}" ${y.kalan<1||B.dizilis?'disabled':''}><b>${y.ad}</b>${y.kalan<1?' · kullanıldı':''}<span>${y.acik}</span></button>`).join('')}
   ${B.dizilis?'<p style="color:#a08f6c">Hamleler savaş başlayınca kullanılabilir.</p>':''}<div class="acts"><button class="btn ghost sm" id="yK">Kapat</button></div></div></div>`;
  $('bov').querySelectorAll('.yet').forEach(b=>b.onclick=()=>{$('bov').innerHTML='';B.durdu=d;yetKullan(+b.dataset.i)});$('yK').onclick=()=>{$('bov').innerHTML='';B.durdu=d}}

/* --- izci raporu ve zorluk dizilişte --- */
{const _e=etkilerListe;etkilerListe=function(){const l=_e();
  if(B.dplanlar&&B.dplanlar.length>1)l.unshift(`İzciler: ${DPLAN[B.izci].izci}${zk().izci<1?' (izciler yanılabilir)':''}`);
  const o=S.ordu;if(o&&o.guc!==1)l.push(`Ordunun gücü %${Math.round(o.guc*100)} (önceki savaşlardan)`);
  const kd=o?Object.entries(o.kidem).filter(([t,k])=>k>0&&B.birlikler.some(u=>u.taraf===0&&u.t===t)):[];if(kd.length)l.push('Kıdemli birlikler: '+kd.map(([t,k])=>T[t].ad+' '+['','I','II','III'][k]).join(', '));
  if(S.zorluk&&S.zorluk!=='normal')l.push('Zorluk: '+zk().ad);
  return l}}

/* --- savaş sonrası: ordu güncellemesi ve özet --- */
function ozetHTML(){const g=B.gecmis||[];if(g.length<4)return'';
  const T0=g[g.length-1][0]||1,M=Math.max(...g.map(x=>Math.max(x[1],x[2])))||1,w=300,h=70;
  const yol=k=>g.map(x=>`${(x[0]/T0*w).toFixed(1)},${(h-x[k]/M*h+2).toFixed(1)}`).join(' ');
  const pay=g.map(x=>x[1]/((x[1]+x[2])||1)),z=B.bitti.zafer?1:-1;let en=0,ti=0;
  for(let i=3;i<g.length;i++){const d=(pay[i]-pay[i-3])*z;if(d>en){en=d;ti=i}}
  let ac='',band='';
  if(ti&&en>.015){const t0=g[ti-3][0],t=g[ti][0];const ol=(B.olayLog||[]).filter(o=>o.t>=t0-5&&o.t<=t+3);const o=ol.find(o=>o.k===(z>0?1:0))||ol[0];
    band=`<rect x="${(t0/T0*w).toFixed(1)}" y="0" width="${Math.max(4,(t-t0)/T0*w).toFixed(1)}" height="${h+4}" fill="#c9a14a" opacity=".25"/>`;
    ac=`<p class="donum"><b>Dönüm noktası ${dk(t0)}–${dk(t)}</b>${o?': '+o.m:''}</p>`}
  const olaylar=(B.olayLog||[]).filter(o=>o.k!==undefined).slice(0,6).map(o=>`<li>${dk(o.t)} · ${o.m}</li>`).join('');
  return `<div class="ozet"><div class="lbl">Savaşın gidişi</div><svg viewBox="0 0 ${w} ${h+16}" width="100%" role="img" aria-label="İki ordunun asker sayısının zamanla değişimi">${band}
   <polyline points="${yol(1)}" fill="none" stroke="${B.sc.renk[0]}" stroke-width="2.5"/><polyline points="${yol(2)}" fill="none" stroke="${B.sc.renk[1]}" stroke-width="2.5"/>
   <text x="0" y="${h+15}" font-size="10" fill="#8a7a5a">0:00</text><text x="${w}" y="${h+15}" font-size="10" fill="#8a7a5a" text-anchor="end">${dk(T0)}</text></svg>
   <div class="lej"><span><i style="background:${B.sc.renk[0]}"></i>Ordun</span><span><i style="background:${B.sc.renk[1]}"></i>Düşman</span>${B.dplanlar&&B.dplanlar.length>1?`<span>Düşmanın planı: <b>${DPLAN[B.dplan].ad}</b></span>`:''}</div>${ac}${olaylar?`<details><summary>Olaylar</summary><ul>${olaylar}</ul></details>`:''}</div>`}
{const _s=savasSonu;savasSonu=function(){const r=B.bitti;_s();
  let ordu='';
  if(r&&r.zafer&&!B._ordu&&S.sefer!=='test'){B._ordu=1;const o=orduS(),ko=B.kayip[0]/(B.basta[0]||1);
    o.guc=+cl(o.guc-ko*.45+.08,.5,1.2).toFixed(2);const yeni=[];
    for(const u of B.birlikler)if(u.taraf===0&&u.durum==='ok'&&!T[u.t].tas&&u.men/u.max>.45&&!yeni.includes(u.t)&&(o.kidem[u.t]||0)<3){o.kidem[u.t]=(o.kidem[u.t]||0)+1;yeni.push(u.t)}
    kaydet();ordu=`<li>Ordunun gücü artık %${Math.round(o.guc*100)}${yeni.length?` · Kıdem kazanan: ${yeni.map(t=>T[t].ad).join(', ')}`:''}</li>`}
  const ul=$('bov').querySelector('.card ul');if(ul){if(ordu)ul.insertAdjacentHTML('beforeend',ordu);ul.insertAdjacentHTML('afterend',ozetHTML())}}}

/* --- ortam sesi: çarpışma yoğunluğuna göre uğultu ve ara ara metal sesi (dosyasız) --- */
let _ses=null,_sr=12345;
function ortamSes(){
  if(!AC&&!sesAcik)return;
  try{const sessiz=!sesAcik||!B||B.durdu||B.dizilis||B.bitti;
    if(sessiz){if(_ses)_ses.g.gain.setTargetAtTime(0,AC.currentTime,.25);return}
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    if(!_ses){const n=AC.sampleRate*2,buf=AC.createBuffer(1,n,AC.sampleRate),d=buf.getChannelData(0);let x=0;for(let i=0;i<n;i++){_sr=(_sr*1103515245+12345)>>>0;x=x*.97+(_sr/4294967296*2-1)*.3;d[i]=x}
      const src=AC.createBufferSource();src.buffer=buf;src.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=.6;const g=AC.createGain();g.gain.value=0;src.connect(f);f.connect(g);g.connect(AC.destination);src.start();_ses={g,f}}
    const tem=B.birlikler.filter(u=>u.durum==='ok'&&temasta(u)).length;
    _ses.g.gain.setTargetAtTime(Math.min(.09,tem*.009)+(B.mermi.length?.006:0),AC.currentTime,.4);
    _sr=(_sr*1103515245+12345)>>>0;if(tem&&_sr/4294967296<Math.min(.6,tem*.05)){const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=1800+(_sr%900);g.gain.setValueAtTime(.012,t);g.gain.exponentialRampToValueAtTime(.0001,t+.07);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.08)}
  }catch(e){}}
{const _g=goster;goster=function(id){_g(id);if(id!=='scr-battle'&&_ses&&AC)_ses.g.gain.setTargetAtTime(0,AC.currentTime,.15)}}

/* --- harita: ordugâh, kitapçık, yakınlaşma --- */
let haritaTum=false;
function ordugah(){const o=orduS(),i=S.bolum;
  const kd=Object.entries(o.kidem).filter(([t,k])=>k>0);
  genPencere(`<h2>Ordugâh</h2><p>Kayıplar ve kazanılan deneyim bir savaştan ötekine taşınır. Her bölümde bir kez dinlenebilir ve bir kez paralı asker tutabilirsin.</p>
   <div class="lbl">Ordunun gücü</div><div class="gucbar"><i style="width:${Math.min(100,o.guc/1.2*100)}%"></i></div><p style="font-size:15px">%${Math.round(o.guc*100)} · %100 tam kadro, %120'ye kadar güçlenebilir.</p>
   <div class="lbl">Kıdemli birlikler</div><p style="font-size:15px">${kd.length?kd.map(([t,k])=>`${T[t].ad} <b>${['','I','II','III'][k]}</b>`).join(' · '):'Henüz yok. Zaferden sağ ve güçlü çıkan birlik türleri kıdem kazanır (her kademe ×1.07 vuruş, +6 moral).'}</p>
   <div class="acts" style="flex-wrap:wrap">
    <button class="btn ghost sm" id="oDin" ${o.dinlen===i||o.guc>=1?'disabled':''}>Dinlendir (güç +%12)</button>
    <button class="btn ghost sm" id="oPar" ${o.parali===i||S.hazine<15||o.guc>=1.2?'disabled':''}>Paralı asker tut (hazine −15, güç +%20)</button>
    <button class="btn sm" data-kapat>Tamam</button></div>`);
  $('oDin').onclick=()=>{o.guc=+Math.min(1,o.guc+.12).toFixed(2);o.dinlen=i;kaydet();ordugah()};
  $('oPar').onclick=()=>{o.guc=+Math.min(1.2,o.guc+.2).toFixed(2);o.parali=i;S.hazine-=15;kaydet();$('mRes').innerHTML=kaynaklar();ordugah()}}
function kitapcik(){const l=(typeof KITAP!=='undefined'&&KITAP[SEFER.id])||[];
  const acik=k=>S.bitti||k.bolum<=S.bolum;
  genPencere(`<h2>${SEFER.adIn} Kitapçığı</h2><p style="font-size:15px">Kişiler, yerler ve silahlar. Yeni kartlar bölümlerle açılır.</p>
   ${['kişi','yer','silah','olay'].map(tur=>{const kl=l.filter(k=>k.tur===tur);if(!kl.length)return'';return `<div class="lbl">${{kişi:'Kişiler',yer:'Yerler',silah:'Silahlar ve birlikler',olay:'Olaylar'}[tur]}</div>`+kl.map(k=>acik(k)?`<details class="kk"><summary>${k.ad}</summary><p>${k.metin}</p></details>`:`<div class="kk kilit">? · ${k.bolum+1}. bölümde açılır</div>`).join('')}).join('')}
   <div class="acts"><button class="btn sm" data-kapat>Kapat</button></div>`)}
{const _h=haritaAc;haritaAc=function(){_h();$('mOrdu').onclick=ordugah;$('mKitap').onclick=kitapcik;
  $('mZoom').style.display=innerWidth<innerHeight?'':'none';$('mZoom').textContent=haritaTum?'Yakın':'Tümü';$('mZoom').onclick=()=>{haritaTum=!haritaTum;haritaAc()}}}
