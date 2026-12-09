/* =============== cila: kayıt yuvaları, sesler =============== */
/* ---------- üç kayıt yuvası (0. yuva eski kayıt anahtarını kullanır) ---------- */
let SLOT=(()=>{try{return+(localStorage.getItem('kk_slot')||0)}catch(e){return 0}})();
const slotKey=i=>i?`${SAVEKEY}_${i}`:SAVEKEY;
/* Kayıt güvencesi: yeni kayıt yazılmadan önce sağlam olan eski kayıt <anahtar>_yedek'e kopyalanır.
   Ana kayıt bozulursa yedek yüklenir; depolama yazamıyorsa oyuncu bir kez uyarılır. */
const yedekKey=i=>slotKey(i)+'_yedek';
const kayitOk=s=>!!(s&&s.G&&s.G.v===1&&s.G.pc&&s.G.P);
const kayitOku=k=>{try{const s=JSON.parse(localStorage.getItem(k)||'null');return kayitOk(s)?s:null}catch(e){return null}};
const KYT={uyarildi:false};
save=function(){try{const k=slotKey(SLOT),eski=localStorage.getItem(k);
    if(eski&&kayitOku(k))localStorage.setItem(yedekKey(SLOT),eski);
    localStorage.setItem(k,JSON.stringify({G,LID,oy:KING.oyuncu}));localStorage.setItem('kk_slot',SLOT)}
  catch(e){if(!KYT.uyarildi&&G){KYT.uyarildi=true;log('Tarayıcı oyunu kaydedemiyor (gizli pencere ya da depolama dolu olabilir). İlerlemen bu oturum kapanınca kaybolur.','r');try{UI.render()}catch(e2){/* yok */}}}};
loadSave=function(i=SLOT){const s=kayitOku(slotKey(i));if(s)return s;const y=kayitOku(yedekKey(i));if(y){y._yedek=true;return y}return null};
/* yuvada kayıt var ama ne kendisi ne yedeği okunabiliyor */
const kayitBozuk=i=>{try{return localStorage.getItem(slotKey(i))!=null&&!loadSave(i)}catch(e){return false}};
function slotsHTML(){const S=[0,1,2].map(i=>loadSave(i)),firstEmpty=S.findIndex((s,i)=>(!s||s.G.over)&&!kayitBozuk(i));
  return`<div class="slots"><h4>Kayıtlar</h4>${S.map((s,i)=>`<div class="slot${i===SLOT?' cur':''}"><span><b>${i+1}. yuva</b> ${s?`<small class="sub">${esc(s.G.P.name)} · ${s.G.kingTitle?'Kral':s.G.indep?'Bağımsız':'Lord'} · ${dateTxt(s.G.turn)}${s.G.over?' · bitti':''}${s._yedek?' · son kayıt bozuk, bir önceki kayıt açılacak':''}</small>`:kayitBozuk(i)?'<small class="sub bad">kayıt bozuk, açılamıyor</small>':'<small class="sub">boş</small>'}</span>
    ${s&&!s.G.over?`<button class="pri sm" data-slot-go="${i}">Devam et</button>`:''}${s||kayitBozuk(i)?`<button class="sm" data-slot-del="${i}" aria-label="${i+1}. yuvayı sil">Sil</button>`:''}</div>`).join('')}
   <label class="sub nslot">Yeni oyunu şu yuvaya kaydet: <select id="newSlot">${[0,1,2].map(i=>`<option value="${i}" ${i===(firstEmpty<0?SLOT:firstEmpty)?'selected':''}>${i+1}. yuva${S[i]&&!S[i].G.over?' (üzerine yazılır)':kayitBozuk(i)?' (bozuk kayıt silinir)':''}</option>`).join('')}</select></label></div>`}
{const _s=showStart;showStart=function(){$('contBox').innerHTML=slotsHTML()+bestHTML();_s();
  const h=document.querySelector('#startOv h2');if(h&&!document.querySelector('#startOv .evscene'))h.insertAdjacentHTML('afterend',evScene('',{tur:'mevsim',bas:1,cls:'hero'}))}}
UI.showStart=showStart;
$('contBox').addEventListener('click',e=>{const g=e.target.closest('[data-slot-go]'),d=e.target.closest('[data-slot-del]');
  if(g){SLOT=+g.dataset.slotGo;const s=loadSave(SLOT);if(!s)return;const yd=s._yedek;delete s._yedek;applySave(s);U._ck=U._wk=null;hide('startOv');
    if(yd)log('Son kayıt bozuk çıktı; bir önceki kayıt yüklendi. Birkaç dakikalık ilerleme kaybolmuş olabilir.','r');save();render()}
  if(d){const i=+d.dataset.slotDel;if(!confirm(`${i+1}. yuvadaki kayıt silinsin mi?`))return;try{localStorage.removeItem(slotKey(i));localStorage.removeItem(yedekKey(i))}catch(err){/* yok */}showStart()}},true);
{const o=$('startBtn').onclick;$('startBtn').onclick=()=>{const ns=$('newSlot');if(ns){const i=+ns.value,s=loadSave(i);if(s&&!s.G.over&&!confirm(`${i+1}. yuvadaki kayıt (${s.G.P.name}) silinecek. Devam edilsin mi?`))return;SLOT=i;
    /* yeni oyun eski oyunun kaydını yedek olarak devralmasın */try{localStorage.removeItem(slotKey(i));localStorage.removeItem(yedekKey(i))}catch(e){/* yok */}}U._ck=U._wk=null;o()}}
/* ---------- sesler: tarayıcıda üretilen kısa efektler ---------- */
const SND={on:(()=>{try{return localStorage.getItem('kk_snd')!=='0'}catch(e){return true}})(),ctx:null};
function sfx(kind){if(!SND.on)return;try{SND.ctx=SND.ctx||new(window.AudioContext||window.webkitAudioContext)();const A=SND.ctx;if(A.state==='suspended')A.resume();
  const t=A.currentTime,M=A.createGain();M.gain.value=.18;M.connect(A.destination);
  const tone=(f,s,d,type='triangle',v=.5,f2)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t+s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+s+d);
    g.gain.setValueAtTime(0,t+s);g.gain.linearRampToValueAtTime(v,t+s+.01);g.gain.exponentialRampToValueAtTime(.001,t+s+d);o.connect(g);g.connect(M);o.start(t+s);o.stop(t+s+d+.05)};
  const noise=(s,d,v=.4,fc=800)=>{const b=A.createBuffer(1,A.sampleRate*d,A.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*(1-i/c.length);
    const n=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();f.type='lowpass';f.frequency.value=fc;g.gain.value=v;n.buffer=b;n.connect(f);f.connect(g);g.connect(M);n.start(t+s)};
  if(kind==='tik')tone(660,0,.06,'sine',.25);
  else if(kind==='tur'){tone(392,0,.5,'sine',.35);tone(523,.12,.6,'sine',.3)}
  else if(kind==='sayfa')noise(0,.18,.25,2400);
  else if(kind==='zafer'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.45,'triangle',.4))}
  else if(kind==='kotu'){tone(220,0,.5,'sawtooth',.15,160);tone(207,.15,.6,'sawtooth',.12,150)}
  else if(kind==='davul'){for(let i=0;i<4;i++){tone(90,i*.22,.25,'sine',.8,50);noise(i*.22,.12,.3,400)}}}catch(e){/* ses yok */}}
{const b=document.createElement('button');b.id='sndBtn';const lab=()=>{b.textContent=SND.on?'♪':'♪̸';b.title=SND.on?'Sesi kapat':'Sesi aç';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',SND.on)};lab();
  b.onclick=()=>{SND.on=!SND.on;try{localStorage.setItem('kk_snd',SND.on?'1':'0')}catch(e){/* yok */}lab();sfx('tik')};$('helpBtn').before(b)}
document.addEventListener('click',e=>{const b=e.target.closest('button,[role=button]');if(b&&b.id!=='sndBtn'&&b.id!=='turnBtn')sfx('tik')},true);
{const _rep=UI.report;UI.report=function(t0,...a){_rep(t0,...a);const L=G.log.filter(x=>x.s!=null&&G.seq0!=null?x.s>G.seq0:x.t>=t0);{const h=$('turnRep').querySelector('h3'),sn=L.some(x=>/^(Şan defterine|Görev tamamlandı)/.test(x.txt));/* başarım turunda kutlama, diğer turlarda mevsim şeridi */
   if(h)h.insertAdjacentHTML('afterend',(sn?evScene('castle',{kutla:1}):evScene('',{tur:'mevsim'})).replace('class="evscene"','class="evscene mini"'))}
  if(L.some(x=>/^(Şan defterine|Görev tamamlandı)|aşaması tamamlandı/.test(x.txt)))sfx('zafer');else if(L.filter(x=>x.c==='r').length>=2)sfx('kotu');else sfx('tur')}}
{const _b=runBattle;runBattle=function(...a){sfx('davul');return _b(...a)}}
/* diplomasi içi atlama */
$('pane').addEventListener('click',e=>{const b=e.target.closest('[data-jump]');if(!b)return;e.stopPropagation();const t=document.getElementById(b.dataset.jump);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})},true);
/* telefonda kaynak çubuğuna dokununca adlar görünür */
$('res').addEventListener('click',()=>document.body.classList.toggle('showlb'));
/* ---------- tımar satın al: savaşsız ikinci şehir yolu ve altın harcama yeri ---------- */
const fiefCost=lo=>{const c=C(lo.city);return Math.round((c.pop*2.2+c.gar*3+250)/10)*10};
function fiefBuyChance(lo){const why=[],add=(v,t)=>{if(Math.round(v))why.push([t,Math.round(v)])};add(-15,'Temel');add(lo.op*.5,'Sana görüşü');add((G.trust-50)*.3,'Güvenilirliğin');
  if(lo.amb==='servet')add(25,'Altına düşkün');if(lo.amb==='toprak'||lo.amb==='koltuk')add(-15,'Toprağına bağlı');if(lo.age>=60)add(12,'Yaşlı, huzur istiyor');if(lo.kids.some(k=>k.age>=16))add(-12,'Yetişkin varisi var');
  if(lo.fav>0)add(10,'Sana borçlu');if(G.indep&&C(lo.city).k!=='oyuncu'&&!KING[C(lo.city).k]?.free)add(-12,'Kralını satmak istemiyor');if(!G.indep&&C(lo.city).k===G.liege){const kg=kingLo();if(kg)add((kg.op-20)*.25,'Kralın onayı')}
  return{ch:clamp(why.reduce((s,x)=>s+x[1],0),0,90),why}}
const fiefOk=lo=>!lo.king&&!isEnemy(myK(),lo.k)&&!C(lo.city).siege&&C(lo.city).lord===lo.id&&(lo.buyT||-99)+8<=G.turn&&(G.indep?true:C(lo.city).k===G.liege);
const fiefWhy=lo=>{const c=C(lo.city);if((lo.buyT||-99)+8>G.turn)return`${(lo.buyT||-99)+8-G.turn} tur sonra yeniden sorabilirsin`;if(c.siege)return'Şehir kuşatma altında';if(c.lord!==lo.id)return'Şehir bu lordun değil';if(!G.indep&&c.k!==G.liege)return'Yalnızca kendi krallığının lordlarından satın alabilirsin';return'Şu an mümkün değil'};
async function buyFief(lo){const c=C(lo.city),cost=fiefCost(lo),a=fiefBuyChance(lo);if(G.pc.gold<cost)return;
  const v=await UI.ask('Tımarını satın al',`<p>${esc(lo.name)}’e ${esc(c.name)} için <b>${f0(cost)} altın</b> teklif ediyorsun. Kabul ederse şehir senin olur; o da altınıyla sarayda emekliye ayrılır.</p><p>Kabul şansı: <b>%${a.ch}</b></p><ul class="why">${a.why.map(([t,x])=>`<li class="${x>=0?'up':'dn'}">${sg(x)} ${esc(t)}</li>`).join('')}</ul><p class="sub">Reddederse görüşü −8 olur ve 8 tur yeniden soramazsın.</p>`,[{t:`Teklif et (${f0(cost)} altın)`,v:1,pri:1},{t:'Vazgeç',v:0}]);
  if(!v)return;lo.buyT=G.turn;
  if(R()*100<a.ch){G.pc.gold-=cost;c.k0=c.k;c.lord='p';c.k=myK();delete G.lords[lo.id];for(const s in (G.court&&G.court.seats)||{})if(G.court.seats[s]===lo.id)G.court.seats[s]=null;
    {const kg=G.lords[G.kings[c.k0]];if(kg&&kg.king)addOp(kg,G.indep&&c.k0!==G.liege?-20:-4,`${c.name} tımarını satın aldı`)}addUn(15);gainXP('tic',10);chron(`${c.name} satın alındı.`);log(`${lo.name}, ${c.name} tımarını ${f0(cost)} altına sana sattı. Şehir artık senin!`,'g');
    await UI.ask('Anlaşma tamam',`${evScene('castle',{kutla:1})}<div class="evh">${UI.ic('castle','ic big')}<p>${esc(c.name)} artık Blackwater hanedanının. Geliri her tur hazinene akacak.</p></div>`,[{t:'Harika',v:1,pri:1}])}
  else{addOp(lo,-8,'Toprağına göz dikti');log(`${lo.name}, ${c.name} için teklifini reddetti.`,'r')}}
{const _la=lordActs;lordActs=function(lo){let h=_la(lo);if(lo.king||isEnemy(myK(),lo.k))return h;const ok=fiefOk(lo),cost=fiefCost(lo);
  const btn=`<div class="row"><button class="sm" data-fief="${lo.id}" ${ok&&G.pc.gold>=cost?'':'disabled'}>Tımarını satın al · ${f0(cost)} altın${ok?` · %${fiefBuyChance(lo).ch}`:''}</button>${!ok?`<small class="sub">${fiefWhy(lo)}</small>`:G.pc.gold<cost?`<small class="sub">${f0(cost-G.pc.gold)} altın eksik</small>`:''}</div>`;
  return h.replace(/<\/div>$/,btn+'</div>')}}
$('pane').addEventListener('click',async e=>{const b=e.target.closest('[data-fief]');if(!b||b.disabled||BUSY||!G)return;e.stopPropagation();const lo=G.lords[b.dataset.fief];if(lo)await buyFief(lo);U._ck=U._wk=null;save();render()},true);
$('vsehir').addEventListener('click',e=>{const b=e.target.closest('.advmore');if(!b)return;e.stopPropagation();const a=b.closest('.adv');a.classList.toggle('open');U.advOpen=a.classList.contains('open')},true);
{const _ah=advHTML;advHTML=function(){const h=_ah();return U.advOpen?h.replace('<div class="adv">','<div class="adv open">'):h}}
/* telefonda sekmeye dokununca panel görünür alana gelsin */
$('tabs').addEventListener('click',()=>{if(innerWidth<=700)setTimeout(()=>$('tabs').scrollIntoView({behavior:'smooth',block:'start'}),30)});
/* ---------- bir turda en çok iki isteğe bağlı olay penceresi ---------- */
const ASKC={t:-1,n:0};const askCnt=()=>ASKC.t===G.turn?ASKC.n:0;
/* ask1: ses ve tur başına pencere sayacı tek sarmalayıcıda */
{const _a=ask1;ask1=function(t,...a){if(G){if(ASKC.t!==G.turn){ASKC.t=G.turn;ASKC.n=0}ASKC.n++}sfx(/zafer|Taç|kral oldun/i.test(t)?'zafer':'sayfa');return _a(t,...a)}}
{const _i=intrigueEvents;intrigueEvents=async function(){if(askCnt()>=2)return;return _i()}}
/* ---------- sık otomatik kayıt ---------- */
{let tm=0;document.addEventListener('click',()=>{if(!G||G.over)return;clearTimeout(tm);tm=setTimeout(()=>{if(!BUSY)save()},400)});
 addEventListener('pagehide',()=>{if(G&&!BUSY&&!G.over)save()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!BUSY&&!G.over)save()})}
/* ---------- geç oyun baskısı: zenginlik dikkat çeker ---------- */
EV.push(
 {id:'savasvergisi',w:()=>!G.indep&&G.pc.gold>900?2+G.pc.gold/1500:0,run:()=>{const kg=kingLo();if(!kg)return;const n=Math.round(G.pc.gold*.18/10)*10;
   return choose('Kraliyet savaş hazinesi','two-coins',`Kral ${esc(kg.name)} Blackwater’ın zenginliğini duydu. Krallığın hazinesi için senden <b>${n} altın</b> “gönüllü katkı” bekliyor.`,[
   {t:`${n} altın gönder`,d:'Kralın görüşü +12, ün +5.',f:()=>{G.pc.gold-=n;addOp(kg,12,'Hazineye cömertçe katkı verdi');addUn(5);return'Kral memnun.'},c:'g'},
   {t:`Yarısını gönder (${Math.round(n/2)})`,d:'Kralın görüşü +3.',f:()=>{G.pc.gold-=Math.round(n/2);addOp(kg,3,'Hazineye katkı verdi');return'Kral idare etti.'}},
   {t:'Hazinem boş, de',d:'Kralın görüşü −14, güvenilirlik −4.',f:()=>{addOp(kg,-14,'Hazineye katkıdan kaçtı');addTrust(-4,'Krala yalan söyledin');return'Kral sana inanmadı.'},c:'r'}])}},
 {id:'esirtuccar',w:()=>G.pc.gold>1200?1.5+G.pc.gold/2000:0,run:()=>{const n=Math.round(G.pc.gold*.12/10)*10;
   return choose('Kervan baskını','bandit',`Zenginliğinin şöhreti yollara yayıldı: paralı bir çete en büyük kervanını bastı, tüccarlarını rehin aldı. Fidye: <b>${n} altın</b>.`,[
   {t:`Fidyeyi öde (${n})`,d:'Tüccarlar kurtulur.',f:()=>{G.pc.gold-=n;return'Tüccarlar döndü.'}},
   {t:'Kurtarma seferi',d:'Ordu şehirdeyse ve 60+ askerin varsa: kayıp az, ün +8.',ok:()=>G.army.loc===0&&tot(G.army.u)>=60,f:()=>{G.army.u.M=Math.max(0,G.army.u.M-6);G.army.u.O=Math.max(0,G.army.u.O-3);addUn(8);gainXP('sav',10);return'Rehineler kurtarıldı.'},c:'g'},
   {t:'Pazarlık etme',d:'Tüccarlar ölür: tüccar memnuniyeti −20, 4 tur kervan yarıya iner.',f:()=>{addMod('sat_tuccar',-20,6);addMod('trade',-.5,4);return'Tüccar loncası yasta.'},c:'r'}])}});
/* ---------- savaş açma yolu: yabancı şehir panelinde ipucu ---------- */
{const _pc=paneCity;paneCity=function(){let h=_pc();const c=C(U.city);if(!c||c.id===0||c.lord==='p'||c.k===myK()||isEnemy(myK(),c.k))return h;
  const tip=G.indep?`Bu şehirle barıştasın. Savaş açmak için Diplomasi sekmesinde ${esc(KN(c.k))} hükümdarına dokun ve “Savaş ilan et”i seç; haklı bir gerekçe (casus belli) bulursan güvenilirliğin zarar görmez.`
    :`Bu şehirle barıştasın; ordun buraya yürüse de kuşatamaz. Vasal olarak savaşı sen açamazsın: Diplomasi > Divan’da “savaş” önergesi sun ya da kralın bir savaşını bekle. Bağımsız olursan savaşı kendin ilan edebilirsin.`;
  return h.replace(/<\/div>$/,`<div class="tip">${ic('crossed-swords')}<span>${tip}</span></div></div>`)}}
/* ---------- barış olunca eski düşmana giden ordu geri döner ---------- */
{const _e=endWar;endWar=function(w,...a){const r=_e(w,...a);try{const a=G.army,d=a.path&&a.path.length?a.dest:a.loc;if(d!=null&&d!==0&&!G.wars.some(x=>x!==w&&(x.A.includes(myK())||x.D.includes(myK())))){const c=C(d);if(c&&!isEnemy(myK(),c.k)){orderMarch(0);if(a.path&&a.path.length)log('Barış yapıldı: ordun eve dönüyor.')}}}catch(e){/* yok */}return r}}
/* ---------- yok olan krallıkların hükümdarlarını temizle; taç sonrası koalisyon ---------- */
function realmCleanup(){for(const k of Object.keys(G.kings)){if(k===G.liege&&!G.indep)continue;if(!G.cities.some(c=>c.k===k)){const id=G.kings[k];delete G.kings[k];if(G.lords[id])delete G.lords[id];for(const w of [...G.wars])if(w.A.includes(k)||w.D.includes(k)){w.A=w.A.filter(x=>x!==k);w.D=w.D.filter(x=>x!==k);if(!w.A.length||!w.D.length)G.wars=G.wars.filter(x=>x!==w)}}}}
function coalitionTick(){if(!G.kingTitle||atWarAny('oyuncu')||(G.coalT||-99)+20>G.turn||realmSize()<5||R()>.06)return;
  const ks=REALMS.filter(k=>G.kings[k]&&!KING[k].free&&!(G.lords[G.kings[k]]||{}).ally&&(G.truce[rk('oyuncu',k)]||0)<=G.turn).sort((a,b)=>realmPow(b)-realmPow(a));if(!ks.length)return;
  const w=declareWar(ks[0],'oyuncu','yükselen tahtından korkuyorlar');if(!w)return;G.coalT=G.turn;if(ks[1])w.A.push(ks[1]);
  log(`Koalisyon! ${ks.slice(0,2).map(KN).join(' ve ')} yükselen krallığından korkup birlikte sana savaş açtı.`,'r');chron('Komşu krallar koalisyon kurdu.')}
{const _i=intrigueTick;intrigueTick=function(){_i();realmCleanup();coalitionTick()}}

/* ---------- panel şeritleri: Halk, Pazar, Ordu, Diplomasi, Hanedan ve diyardaki şehir için verilere bağlı küçük sahne (src/sahne.js) ---------- */
{const _r=renderPane;renderPane=function(){_r();const pn=$('pane').querySelector('.pn');if(!pn)return;
  const t=U.tab,op=t==='sec'&&U.view==='diyar'&&C(U.city)?{tur:'sehirgor',c:C(U.city)}:{halk:{tur:'halk'},pazar:{tur:'pazar'},ordu:{tur:'ordu'},dip:{tur:'saray'},hane:{tur:'hane'}}[t];if(!op)return;
  const at=t==='dip'?pn.querySelector(':scope>h2'):pn.querySelector(':scope>.bhd')||pn.querySelector(':scope>h2');if(at)at.insertAdjacentHTML('afterend',evScene(t==='dip'?'throne-king':'',{...op,cls:'pane'}))}}
