/* ---------- 7) Arayüz ---------- */
const KAYIT='komutaninYolu1';
let S=null;
// Alparslan eski kayıt anahtarını korur; diğer seferler kendi anahtarında
const kayitAnahtar=id=>id==='alparslan'?KAYIT:KAYIT+'_'+id;
function yeniS(){return {sefer:SEFER.id,bolum:0,adim:0,sohret:10,hazine:20,moral:0,sadakat:0,bayrak:{},secimler:{},tarihUyum:[0,0],savaslar:{},deneme:0,bitti:false}}
function kaydet(){try{localStorage.setItem(kayitAnahtar(S.sefer),JSON.stringify(S))}catch(e){}}
function yukle(id){try{const v=JSON.parse(localStorage.getItem(kayitAnahtar(id))||'null');if(v&&v.sefer===id){v.bayrak=v.bayrak||{};v.savaslar=v.savaslar||{};v.secimler=v.secimler||{};v.tarihUyum=v.tarihUyum||[0,0];v.zorluk=v.zorluk||'normal';if(v.ordu){v.ordu.kidem=v.ordu.kidem||{};v.ordu.guc=v.ordu.guc||1}return v}}catch(e){}return null}

/* başlık sahnesi ve hikâye sahneleri (özgün SVG) */
function atli(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="0" rx="14" ry="6"/><rect x="-11" y="2" width="2.4" height="11"/><rect x="-5" y="3" width="2.4" height="10"/><rect x="5" y="3" width="2.4" height="10"/><rect x="10" y="2" width="2.4" height="11"/><path d="M11 -3 L20 -12 L23 -9 L15 0Z"/><circle cx="-1" cy="-12" r="3.5"/><path d="M-4 -9 L3 -9 L2 -1 L-3 -1Z"/><path d="M2 -12 L10 -28" stroke="${c}" stroke-width="1.4"/></g>`}
function sahne(tur){
  const gok={ordu:['#f2c27a','#8a4a2a'],kale:['#c7d3d0','#6b7a80'],ova:['#f4b46a','#7a2f2a'],saray:['#e9d2a0','#9a6a3a'],son:['#e88a5a','#3a1a2a']}[tur]||['#f2c27a','#8a4a2a'];
  let s=`<svg viewBox="0 0 600 220" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g${tur}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${gok[1]}"/><stop offset="1" stop-color="${gok[0]}"/></linearGradient></defs>
  <rect width="600" height="220" fill="url(#g${tur})"/><circle cx="460" cy="90" r="30" fill="#fff3c8" opacity=".75"/>
  <path d="M0 150 L80 100 L150 135 L240 80 L330 130 L420 95 L520 140 L600 110 L600 220 L0 220Z" fill="#000" opacity=".22"/>
  <path d="M0 175 L120 140 L220 165 L330 135 L460 170 L600 145 L600 220 L0 220Z" fill="#000" opacity=".35"/>`;
  const sil='#1a120b';
  if(tur==='kale'){s+=`<g fill="${sil}"><path d="M150 180 L150 120 L170 120 L170 110 L180 110 L180 120 L420 120 L420 110 L430 110 L430 120 L450 120 L450 180Z"/><rect x="200" y="95" width="26" height="30"/><rect x="370" y="95" width="26" height="30"/><path d="M285 120 A15 15 0 0 1 315 120 L315 125 L285 125Z"/><rect x="290" y="80" width="20" height="45"/><path d="M286 80 L300 62 L314 80Z"/></g>`;for(let i=0;i<6;i++)s+=atli(40+i*20,200,.8,sil)}
  else if(tur==='saray'){s+=`<g fill="${sil}"><rect x="210" y="125" width="180" height="60"/><path d="M250 125 A50 50 0 0 1 350 125Z"/><rect x="190" y="90" width="12" height="95"/><rect x="398" y="90" width="12" height="95"/><path d="M188 90 L196 72 L204 90Z"/><path d="M396 90 L404 72 L412 90Z"/><path d="M285 185 L285 155 A15 15 0 0 1 315 155 L315 185Z" fill="#3a2a18"/></g>`}
  else if(tur==='son'){s+=`<g fill="${sil}"><rect x="265" y="120" width="70" height="70"/><path d="M260 122 L300 78 L340 122Z"/><path d="M290 190 L290 160 A10 10 0 0 1 310 160 L310 190Z" fill="#3a1a1a"/></g>`}
  else if(tur==='ordu'){for(let i=0;i<5;i++){const x=60+i*60;s+=`<path d="M${x-18} 190 L${x} 160 L${x+18} 190Z" fill="${sil}"/><rect x="${x-1}" y="140" width="2" height="22" fill="${sil}"/><path d="M${x+1} 140 L${x+14} 145 L${x+1} 150Z" fill="#1f7a78"/>`}for(let i=0;i<7;i++)s+=atli(380+i*30,195-(i%2)*6,1,sil)}
  else{for(let i=0;i<12;i++)s+=atli(30+i*48,195-(i%3)*7,1.05,sil);s+=`<path d="M0 205 L600 205" stroke="${sil}" stroke-width="10"/>`}
  return s+'</svg>';
}

function kaynaklar(){return `<span>Şöhret <b>${S.sohret}</b></span><span>Hazine <b>${S.hazine}</b></span><span>Moral <b>${S.moral>=0?'+':''}${S.moral}</b></span><span>Bağlılık <b>${S.sadakat}</b></span>`}
function haritaAc(){goster('scr-map');$('mRes').innerHTML=kaynaklar();haritaCiz();bolumBilgi(Math.min(S.bolum,SEFER.bolumler.length-1))}
function bolumBilgi(i){
  const b=SEFER.bolumler[i];const su=i===S.bolum&&!S.bitti;const bitti=i<S.bolum||S.bitti;
  $('mapinfo').innerHTML=`<h3>${i+1}. ${b.baslik} <span style="font-size:14px;color:#cdbb96">· ${b.yer}, ${b.yil}</span></h3><p>${b.ozet}</p>
   ${S.bitti?`<button class="btn" id="mSon">Seferin Sonu</button>`:su?`<button class="btn" id="mBasla">${S.adim>0?'Devam Et':'Bölümü Başlat'}</button>`:bitti?'<p style="color:#8fd1c8">Tamamlandı.</p>':'<p style="color:#a08f6c">Önceki bölümü bitir.</p>'}`;
  if($('mBasla'))$('mBasla').onclick=()=>{hikaye()};
  if($('mSon'))$('mSon').onclick=sonEkrani;
}

/* hikâye akışı */
function etkiYaz(e){const ad={sohret:'Şöhret',hazine:'Hazine',moral:'Moral',sadakat:'Bağlılık'};return Object.entries(e||{}).filter(([k,v])=>v).map(([k,v])=>`<span class="chip ${v>0?'up':'dn'}">${ad[k]} ${v>0?'+':''}${v}</span>`).join('')}
function hikaye(){
  const b=SEFER.bolumler[S.bolum];
  if(!b){S.bitti=true;kaydet();return sonEkrani()}
  let a=b.adimlar[S.adim];
  while(a&&a.kosul&&!a.kosul(S)){S.adim++;a=b.adimlar[S.adim]}
  if(!a){S.bolum++;S.adim=0;if(S.bolum>=SEFER.bolumler.length)S.bitti=true;kaydet();return S.bitti?sonEkrani():haritaAc()}
  goster('scr-story');$('scr-story').scrollTop=0;
  if(a.tip==='sahne'){sinemaOyna(a.id,()=>{S.adim++;kaydet();hikaye()});return}
  const bas=`<div class="sahne">${sahne(a.gorsel||b.sahne)}</div>`;
  const ust=`<div class="yil">${b.yer} · ${b.yil}</div><h2>${b.baslik}</h2>`;
  if(a.tip==='sayfa'){
    $('storyPage').innerHTML=`${bas}<div class="card">${ust}<p>${a.metin}</p><div class="acts"><button class="btn ghost sm" id="sHarita">Harita</button><button class="btn" id="sIleri">Devam</button></div></div>`;
    $('sIleri').onclick=()=>{S.adim++;kaydet();hikaye()};$('sHarita').onclick=haritaAc;
  }else if(a.tip==='karar'){
    $('storyPage').innerHTML=`${bas}<div class="card">${ust}<div class="lbl">Karar</div><p><b>${a.soru}</b></p><div id="secs">${a.secenekler.map((o,i)=>`<button class="secim" data-i="${i}"><b>${o.ad}</b><span>${o.acik}</span><span class="etk">${etkiYaz(o.etki)}</span></button>`).join('')}</div></div>`;
    document.querySelectorAll('.secim').forEach(el=>el.onclick=()=>{
      const o=a.secenekler[+el.dataset.i];
      for(const [k,v] of Object.entries(o.etki||{}))S[k]=(S[k]||0)+v;
      S.moral=cl(S.moral,-20,30);
      if(o.bayrak)S.bayrak[o.bayrak]=true;
      const tarihVar=a.secenekler.some(x=>x.tarih);
      if(tarihVar){S.tarihUyum[1]++;if(o.tarih)S.tarihUyum[0]++}
      S.secimler[b.id+':'+S.adim]=o.ad;
      S.adim++;kaydet();
      $('storyPage').innerHTML=`${bas}<div class="card">${ust}<div class="lbl">Senin kararın</div><p><b>${o.ad}</b></p>
       <div class="sonuc">${o.sonuc}<br>${etkiYaz(o.etki)}</div>
       <div class="tarih"><b>Tarihte</b><br>${a.tarihte}${tarihVar?`<br><i>${o.tarih?'Senin kararın tarihle aynı.':'Tarih başka yönde aktı.'}</i>`:''}</div>
       <div class="acts"><button class="btn" id="sIleri">Devam</button></div></div>`;
      $('sIleri').onclick=hikaye;
    });
  }else if(a.tip==='savas'){
    const sc=SAVAS[a.id];
    $('storyPage').innerHTML=`${bas}<div class="card">${ust}<div class="lbl">Savaş</div><h2 style="margin-top:0">${sc.ad}</h2><p>${sc.hedefMetin}</p>
     <div class="acts"><button class="btn ghost sm" id="sHarita">Harita</button><button class="btn" id="sSavas">Savaş Düzenine Geç</button></div></div>`;
    $('sSavas').onclick=()=>savasAc(a.id);$('sHarita').onclick=haritaAc;
  }
}

/* savaş ekranı */
let son=0,rafId=0,kare=0;
function savasAc(id){
  goster('scr-battle');savasKur(id);boyutla();
  $('bBaslik').innerHTML=`${kisaAd(B.sc.ad)}<small>${B.sc.yil}</small>`;$('bBaslik').title=B.sc.ad;B.bilgi=false;$('bBilgi').classList.remove('on');seritKur();gucGuncelle();yetDugme();
  $('bDur').textContent='▶';$('bHiz').textContent='×1';$('bmsg').innerHTML='';
  dizilisPenceresi();panel();cancelAnimationFrame(rafId);son=performance.now();rafId=requestAnimationFrame(dongu);
}
function etkilerListe(){
  const l=[];if(S.moral)l.push(`Ordunun morali ${S.moral>0?'+':''}${S.moral}`);
  return l.concat(B.sc.etkiler?B.sc.etkiler(S,S.bayrak):[]);
}
function dizilisPenceresi(){
  const et=etkilerListe();
  $('bov').innerHTML=`<div class="ov"><div class="card"><div class="yil">${B.sc.yil}</div><h2>${B.sc.ad}</h2><p>${B.sc.hedefMetin}</p>
   ${et.length?`<div class="lbl">Kararlarının etkisi</div><ul>${et.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
   <div class="lbl">Nasıl oynanır</div><ul><li>Bir <b>savaş planı</b> seç (Plan düğmesi): emir vermediğin birlikler plana göre hareket eder.</li><li>Birliğe ya da alttaki kartına dokun, sonra yere ya da düşmana dokun. İstersen birliği doğrudan hedefe <b>sürükle</b>. O birlik plandan çıkar, sana bağlanır.</li><li>Bir birlik seçiliyken yere basıp parmağını kaydırırsan oraya gider ve <b>kaydırdığın yöne bakar</b>.</li><li>Düşmana sürüklerken saldırının <b>tahmini</b> görünür. ⌖ düğmesi bütün emirleri ve birlik adlarını gösterir.</li><li>Oyun durmuşken de emir verebilirsin.</li>${B.sc.ipucu.map(x=>`<li>${x}</li>`).join('')}</ul>
   <div class="lbl">Arazi</div><ul>${araziListe().map(x=>`<li>${x}</li>`).join('')}</ul>
   <p style="font-size:16px">Birliklerini <b>yeşil alana</b> ya da işaretli <b>pusu yerlerine</b> diz. Önerilen plan: <b>${PLANLAR[B.sc.oneriPlan||'savunma'].ad}</b>.</p>
   <div class="acts"><button class="btn ghost sm" id="oPlan">Planı Seç</button><button class="btn" id="oTamam">Dizilişe Geç</button></div></div></div>`;
  $('oTamam').onclick=()=>{$('bov').innerHTML='';panel()};$('oPlan').onclick=planSecici;
}
function planSecici(){
  if(!B)return;const d=B.durdu;B.durdu=true;
  $('bov').innerHTML=`<div class="ov"><div class="card"><h2>Savaş planı</h2><p style="font-size:16px">Plan, emir vermediğin bütün birlikleri yönetir. Bir birliğe elle emir verirsen o birlik plandan çıkar; "Plana bırak" ile geri döner. Planı savaşın ortasında da değiştirebilirsin.</p>
   ${Object.entries(PLANLAR).map(([k,v])=>`<button class="plan ${B.plan===k?'on':''}" data-p="${k}"><b>${v.ad}</b>${B.sc.oneriPlan===k?'<i>Bu savaş için önerilen</i>':''}${(B.sc.zayifPlan||{})[k]?`<i style="background:#8e2a3c">Bu savaşta zayıf: ${B.sc.zayifPlan[k]}</i>`:''}<span>${v.acik}</span></button>`).join('')}
   <div class="acts"><button class="btn ghost sm" id="pVaz">Kapat</button></div></div></div>`;
  $('bov').querySelectorAll('.plan').forEach(b=>b.onclick=()=>{planSec(b.dataset.p);$('bov').innerHTML='';B.durdu=d;if(!B.dizilis)mesaj('Yeni plan: '+PLANLAR[B.plan].ad);sfx('emir');panel()});
  $('pVaz').onclick=()=>{$('bov').innerHTML='';B.durdu=d};
}
function araziListe(){const t=new Set(B.bolgeler.map(b=>b.tur));if(B.sc.arazi.dere)t.add('dere');const l=[];
  if(t.has('orman'))l.push('<b>Orman:</b> yavaşlatır, okları yarıya indirir. İçindeki birlik düşmana görünmez (çok yaklaşan görür). Ormandan saldıran 6 sn pusu bonusu alır, düşmanın morali sarsılır.');
  if(t.has('tepe'))l.push('<b>Tepe:</b> okçu menzili %20 artar. Tepedekine aşağıdan saldıran zorlanır.');
  if(t.has('bataklik'))l.push('<b>Bataklık:</b> çok yavaşlatır, düzeni bozar, atlı hücumu yapılamaz.');
  if(t.has('dere'))l.push('<b>Dere:</b> açık renkli geçitler dışında yavaşlatır ve düzeni bozar.');
  if(t.has('siper'))l.push('<b>Siper</b> (araba dizisi, hendek, kazık): atlılar ve filler aşamaz, piyade çok yavaş geçer. İçindeki birlik daha az hasar alır.');
  if(B.sc.sis)l.push('<b>Sis:</b> iki taraf da ancak yakınındakini görür. Pusu için ideal.');
  if(B.sc.hava==='kar')l.push('<b>Kar ve soğuk:</b> ordular yorgun başlar; düzen ve moral düşük.');
  if((B.sc.engeller||[]).some(o=>o.w))l.push('<b>Su ve uçurum:</b> geçilmez.');
  if(B.birlikler.some(u=>T[u.t].fil))l.push('<b>Filler:</b> yakındaki düşmanın moralini düşürür, atlar onlardan korkar. Ciritle ve okla paniğe sürüklenebilir; çıldıran fil iki tarafı da ezer.');
  return l}
function dongu(now){
  const dt=Math.min(.05,(now-son)/1000);son=now;
  if(B&&!B.durdu&&!B.dizilis){let k=B.hiz*dt;while(k>0){const h=Math.min(k,1/30);adim(h);k-=h}}
  ciz();
  if(B&&++kare%8===0){panelGuncelle();seritGuncelle();gucGuncelle();ortamSes()}
  rafId=requestAnimationFrame(dongu);
}
function dunyaKoor(e){const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left-olc.ox)/olc.s,y:(e.clientY-r.top-olc.oy)/olc.s}}
function tikla(p){
  if(!B||B.bitti)return;
  const vur=B.birlikler.filter(u=>u.durum==='ok'&&dst(u,p)<u.r+12).sort((a,b)=>dst(a,p)-dst(b,p));
  const benim=vur.find(u=>u.taraf===0),onun=vur.find(u=>u.taraf===1);
  const s=B.sec;
  if(B.dizilis){
    if(benim){B.sec=benim===s?null:benim;panel();return}
    if(s&&dizilisYeri(s,p.x,p.y)){s.x=p.x;s.y=p.y;s.ev={x:p.x,y:p.y};s.yer=araziAt(p.x,p.y);rolAta(s);B.isaret.push({x:p.x,y:p.y,t:1});panel()}
    return}
  if(s&&onun){s.elle=1;s.emir={k:'saldir',h:onun};s.dus=0;B.isaret.push({x:onun.x,y:onun.y,t:1});sfx('emir');panel();return}
  if(benim){B.sec=benim===s?null:benim;panel();return}
  if(!s)return;
  if(B.duvar&&Math.abs(p.y-B.duvar.y)<22){const pr=parca(p.x);if(pr&&pr.hp>0&&s.y>B.duvar.y&&!T[s.t].tas){s.elle=1;s.emir={k:'duvar',p:pr};s.dus=0;B.isaret.push({x:p.x,y:B.duvar.y,t:1});sfx('emir');panel();return}}
  s.elle=1;s.bakis=null;s.emir={k:'git',x:cl(p.x,s.r,W-s.r),y:cl(p.y,s.r,H-s.r)};s.dus=0;B.isaret.push({x:p.x,y:p.y,t:1});sfx('emir');panel();
}
function birlikAt(p,taraf){return B.birlikler.filter(u=>u.durum==='ok'&&u.taraf===taraf&&!(taraf===1&&u.gorulur===false)&&dst(u,p)<u.r+12).sort((a,b)=>dst(a,p)-dst(b,p))[0]||null}
/* sürükleme: birlikten sürükle = oraya git ya da saldır; seçiliyken yerden sürükle = oraya git ve o yöne bak */
let PD=null;
cv.addEventListener('pointerdown',e=>{if(!B||B.bitti)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}
  const p=dunyaKoor(e);PD={p0:p,p,u:birlikAt(p,0),sur:false};B.surukle=null});
cv.addEventListener('pointermove',e=>{if(!B)return;const p=dunyaKoor(e);
  if(!PD){B.fareHedef=e.pointerType==='mouse'&&B.sec?birlikAt(p,1):null;return}
  PD.p=p;if(!PD.sur&&Math.hypot(p.x-PD.p0.x,p.y-PD.p0.y)*olc.s>14)PD.sur=true;if(!PD.sur)return;
  if(PD.u)B.surukle={tip:'birlik',u:PD.u,b:p,hedef:B.dizilis?null:birlikAt(p,1)};
  else if(B.sec&&B.sec.durum==='ok')B.surukle={tip:'yer',u:B.sec,a:PD.p0,b:p}});
function surukleBit(q){
  const yon=(a,b)=>{const L=Math.hypot(b.x-a.x,b.y-a.y)||1;return {x:(b.x-a.x)/L,y:(b.y-a.y)/L}};
  if(q.u){const u=q.u;B.sec=u;
    if(B.dizilis){if(dizilisYeri(u,q.p.x,q.p.y)){u.x=q.p.x;u.y=q.p.y;u.ev={x:q.p.x,y:q.p.y};u.yer=araziAt(q.p.x,q.p.y);rolAta(u);B.isaret.push({x:q.p.x,y:q.p.y,t:1})}panel();return}
    const h=birlikAt(q.p,1);if(h){u.elle=1;u.bakis=null;u.emir={k:'saldir',h};u.dus=0;B.isaret.push({x:h.x,y:h.y,t:1});sfx('emir');panel();return}
    if(B.duvar&&Math.abs(q.p.y-B.duvar.y)<22&&u.y>B.duvar.y&&!T[u.t].tas){const pr=parca(q.p.x);if(pr&&pr.hp>0){u.elle=1;u.emir={k:'duvar',p:pr};u.dus=0;sfx('emir');panel();return}}
    u.elle=1;u.emir={k:'git',x:cl(q.p.x,u.r,W-u.r),y:cl(q.p.y,u.r,H-u.r),yon:yon(u,q.p)};u.dus=0;B.isaret.push({x:q.p.x,y:q.p.y,t:1});sfx('emir');panel();return}
  const u=B.sec;if(!u||u.durum!=='ok')return;const y=yon(q.p0,q.p);
  if(B.dizilis){if(dizilisYeri(u,q.p0.x,q.p0.y)){u.x=q.p0.x;u.y=q.p0.y;u.ev={x:q.p0.x,y:q.p0.y};u.yer=araziAt(q.p0.x,q.p0.y);rolAta(u)}u.fx=y.x;u.fy=y.y;B.isaret.push({x:q.p0.x,y:q.p0.y,t:1});panel();return}
  u.elle=1;u.emir={k:'git',x:cl(q.p0.x,u.r,W-u.r),y:cl(q.p0.y,u.r,H-u.r),yon:y};u.dus=0;B.isaret.push({x:q.p0.x,y:q.p0.y,t:1});sfx('emir');panel()}
cv.addEventListener('pointerup',()=>{if(!PD||!B)return;const q=PD;PD=null;B.surukle=null;if(q.sur)surukleBit(q);else tikla(q.p0)});
cv.addEventListener('pointercancel',()=>{PD=null;if(B)B.surukle=null});
cv.addEventListener('pointerleave',()=>{if(B&&!PD)B.fareHedef=null});
function siradaki(){const l=B.birlikler.filter(u=>u.taraf===0&&u.durum==='ok');if(!l.length)return;const i=l.indexOf(B.sec);B.sec=l[(i+1)%l.length];panel()}
function panel(){
  const u=B.sec&&B.sec.durum==='ok'?B.sec:null;
  $('bPlan').textContent=(innerWidth<=430?'':'Plan: ')+PLANLAR[B.plan].kisa;
  if(B.dizilis){
    $('bic').innerHTML=`<div class="hint">${u?`<b>${u.ad}</b> · ${ROL_AD[u.rol]}. Yeşil alana ya da bir <b>pusu yerine</b> dokun. Basıp kaydırırsan o yöne bakar.`:`Birliklerini diz: birliği yeni yerine sürükle ya da dokun-dokun. Seçiliyken yere basıp kaydırırsan yönünü de çevirirsin. Plan: <b>${PLANLAR[B.plan].ad}</b>.`}</div>
     <div class="acts" style="margin-top:8px">${u?'<button id="pRol">Rolünü değiştir</button>':'<button id="pPlan">Planı seç</button>'}<button id="pSira">Sıradaki</button><button id="pBasla" class="on">⚔ Savaşı Başlat</button></div>`;
    if($('pRol'))$('pRol').onclick=()=>{const l=['sol','merkez','sag','yedek'];u.rol=l[(l.indexOf(u.rol)+1)%4];u.rolSabit=1;panel()};
    if($('pPlan'))$('pPlan').onclick=planSecici;
    $('pSira').onclick=siradaki;$('pBasla').onclick=()=>{B.dizilis=false;B.durdu=false;B.sec=null;$('bDur').textContent='II';sfx('boru');panel()};return}
  if(!u){$('bic').innerHTML=`<div class="hint">Plan: <b>${PLANLAR[B.plan].ad}</b>. Birliği hedefe sürükle ya da dokun-dokun: o birlik plandan çıkar, sana bağlanır. ⌖ bütün emirleri gösterir, II durdurur.</div><div class="acts" style="margin-top:8px"><button id="pPlan">Planı değiştir</button><button id="pSira">Sıradaki Birlik</button></div>`;$('pSira').onclick=siradaki;$('pPlan').onclick=planSecici;return}
  const tt=T[u.t];
  $('bic').innerHTML=`<div class="nm">${glifSvg(tt,'#f0d890',18)} ${u.ad} <span style="font-family:'Alegreya Sans';font-size:13px;color:#d8c79f">· ${ROL_AD[u.rol]||''} · ${B.plan==='elle'?'elle':u.elle?'elle (plan dışında)':'planda'}</span></div><div class="st" id="pSt"></div>
   <div class="acts">
    ${u.elle&&B.plan!=='elle'?'<button data-k="plana" class="on">Plana bırak</button>':''}
    <button data-k="tut">Dur</button>
    ${tt.atli?`<button data-k="sahte" title="Kaçar gibi yap, düşmanı peşinden sürükle">Sahte Kaçış</button>`:''}
    ${tt.menzil&&tt.atli?`<button data-k="taciz" class="${u.taciz?'on':''}">Taciz: ${u.taciz?'Açık':'Kapalı'}</button>`:''}
    <button data-k="geri">Geri Çekil</button>
    <button data-k="sira">Sıradaki</button>
   </div>`;
  $('bic').querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;
    if(k==='sira')return siradaki();
    if(k==='plana'){u.elle=0;u.bakis=null;u.emir={k:'tut'};u.dus=0;sfx('emir');panel();return}
    if(k!=='taciz')u.elle=1;
    if(k==='tut')u.emir={k:'tut'};
    if(k==='geri')u.emir={k:'geri'};
    if(k==='taciz')u.taciz=!u.taciz;
    if(k==='sahte')u.emir={k:'sahte',x:u.x,y:Math.min(H-30,u.y+260)};
    u.dus=0;sfx('emir');panel()});
  panelGuncelle();
}
function panelGuncelle(){
  const el=$('pSt');const u=B.sec;if(!el||!u)return;if(u.durum!=='ok'){panel();return}
  const tt=T[u.t];const bar=(v,c)=>`<span class="mbar"><i style="width:${cl(v,0,1)*100}%;background:${c}"></i></span>`;
  const yer=Object.keys(u.yer||{}).map(k=>ARAZI_AD[k]).join(', ');
  const durum=u.ikmal?'İkmalde':u.cekiliyor?'Planla geri çekiliyor':(!u.elle&&B.plan!=='elle'&&u.emir.k==='tut')?(u.gx!=null?(u.tg?'Plana göre saldırıyor':'Plana göre yürüyor'):'Plana göre bekliyor'):{tut:'Bekliyor',git:'Yürüyor',saldir:'Saldırıyor',sahte:'Sahte kaçışta',geri:'Çekiliyor',duvar:'Suru kazıyor'}[u.emir.k];
  el.innerHTML=`<span>${fmt(u.men)} asker</span><span>Moral${bar(u.moral/100,u.moral>50?'#8fd18f':'#e8c877')}</span><span>Düzen${bar(u.duzen,'#9fc9e8')}</span>${tt.cephane?`<span>Ok ${Math.floor(u.cephane)}</span>`:''}<span>${durum}${temasta(u)?' · çarpışmada':''}</span>${yer?`<span>${yer}${u.gizli?' · gizli':''}</span>`:''}${u.emir.k==='saldir'&&u.emir.h&&u.emir.h.durum!=='gitti'?(t=>`<span style="color:${t.renk}">Saldırı: ${t.etiket}${t.notlar.filter(z=>!z.startsWith('Önce')).length?' · '+t.notlar.filter(z=>!z.startsWith('Önce')).slice(0,2).join(', '):''}</span>`)(tahmin(u,u.emir.h)):''}`;
}
$('bDur').onclick=()=>{if(!B||B.dizilis||B.bitti)return;B.durdu=!B.durdu;$('bDur').textContent=B.durdu?'▶':'II'};
$('bHiz').onclick=()=>{if(!B)return;B.hiz=B.hiz===1?2:B.hiz===2?3:1;$('bHiz').textContent='×'+B.hiz};
$('bPlan').onclick=()=>planSecici();
$('bBilgi').onclick=()=>{if(!B)return;B.bilgi=!B.bilgi;$('bBilgi').classList.toggle('on',B.bilgi)};
$('bHedef').onclick=()=>{if(!B)return;const d=B.durdu;B.durdu=true;$('bov').innerHTML=`<div class="ov"><div class="card"><h2>${B.sc.ad}</h2><p>${B.sc.hedefMetin}</p><ul>${B.sc.ipucu.map(x=>`<li>${x}</li>`).join('')}</ul><div class="lbl">Arazi</div><ul>${araziListe().map(x=>`<li>${x}</li>`).join('')}</ul><div class="acts"><button class="btn" id="oK">Tamam</button></div></div></div>`;$('oK').onclick=()=>{$('bov').innerHTML='';B.durdu=d}};
$('bCik').onclick=()=>{if(!B)return;B.durdu=true;$('bDur').textContent='▶';$('bov').innerHTML=`<div class="ov"><div class="card"><h2>Savaştan çık?</h2><p>Savaş baştan başlar.</p><div class="acts"><button class="btn ghost sm" id="oH">Vazgeç</button><button class="btn sm" id="oC">Çık</button></div></div></div>`;
  $('oH').onclick=()=>{$('bov').innerHTML=''};$('oC').onclick=()=>{$('bov').innerHTML='';cancelAnimationFrame(rafId);B=null;hikaye()}};
function savasSonu(){
  const r=B.bitti,id=B.id;
  const kayipOran=[0,1].map(k=>B.kayip[k]/B.basta[k]);
  if(r.zafer){S.savaslar[id]={zafer:1,kayip:+kayipOran[0].toFixed(2),sure:Math.round(B.t)};
    if(B.sc.zaferde)B.sc.zaferde(S,r);
    S.sohret+=5;S.deneme=0}
  else S.deneme=(S.deneme||0)+1;
  kaydet();
  const adimNe=SEFER.bolumler[S.bolum].adimlar[S.adim]||{};
  const cekilBilir=!r.zafer&&adimNe.yenilgiyeIzin;
  $('bov').innerHTML=`<div class="ov"><div class="card"><div class="yil">${B.sc.ad}</div><h2 style="color:${r.zafer?'#1f6b5a':'#8e2a3c'}">${r.zafer?'Zafer':'Yenilgi'}</h2><p>${r.neden}</p>
   <ul><li>Kayıpların: ${fmt(B.kayip[0])} asker (%${Math.round(kayipOran[0]*100)})</li><li>Düşman kaybı: ${fmt(B.kayip[1])} asker (%${Math.round(kayipOran[1]*100)})</li><li>Süre: ${Math.floor(B.t/60)} dk ${Math.round(B.t%60)} sn</li></ul>
   ${r.zafer?`<div class="tarih"><b>Tarihte</b><br>${B.sc.tarihte}</div>`:cekilBilir?`<div class="tarih"><b>Tarihte</b><br>${B.sc.tarihte}</div><p>Yeniden deneyebilir ya da tarihteki gibi geri çekilip sefere devam edebilirsin.</p>`:`<p>Taktiğini değiştirip yeniden dene. Plan seçicideki önerilen plana ve arazi ipuçlarına bak.</p>`}
   <div class="acts">${r.zafer?`<button class="btn" id="oD">Devam</button>`:`<button class="btn ghost sm" id="oH">Haritaya Dön</button>${cekilBilir?'<button class="btn ghost sm" id="oC">Tarihteki gibi çekil</button>':''}<button class="btn" id="oY">Yeniden Dene</button>`}</div></div></div>`;
  if($('oC'))$('oC').onclick=()=>{cancelAnimationFrame(rafId);$('bov').innerHTML='';S.bayrak[id+'Yenilgi']=true;S.savaslar[id]={zafer:0,kayip:+kayipOran[0].toFixed(2),sure:Math.round(B.t)};B=null;S.adim++;S.deneme=0;kaydet();hikaye()};
  if($('oD'))$('oD').onclick=()=>{cancelAnimationFrame(rafId);$('bov').innerHTML='';B=null;S.adim++;kaydet();hikaye()};
  if($('oY'))$('oY').onclick=()=>{$('bov').innerHTML='';savasAc(id)};
  if($('oH'))$('oH').onclick=()=>{cancelAnimationFrame(rafId);$('bov').innerHTML='';B=null;haritaAc()};
}

/* son */
function sonEkrani(){
  goster('scr-end');
  const [u,t]=S.tarihUyum;const yuzde=t?Math.round(u/t*100):0;
  const zaferler=Object.values(S.savaslar).filter(x=>x.zafer).length;
  const ortKayip=Object.values(S.savaslar).length?Object.values(S.savaslar).reduce((a,x)=>a+x.kayip,0)/Object.values(S.savaslar).length:0;
  const unvan=yuzde>=80?'Tarihin İzinde':yuzde>=50?'Kendi Yolunu Çizen '+(SEFER.unvan||'Komutan'):'Tarihi Yeniden Yazan';
  const savasSay=SEFER.bolumler.reduce((a,b)=>a+b.adimlar.filter(x=>x.tip==='savas').length,0);
  const usta=ortKayip<.25?'Usta Komutan':ortKayip<.45?'Yetenekli Komutan':'Cesur Komutan';
  $('endPage').innerHTML=`<div class="sahne">${sahne(SEFER.sonGorsel||'son')}</div><div class="card"><div class="yil">${SEFER.ad} · Seferin sonu</div><h2>${unvan}</h2>
   <p>${SEFER.adIn} yolunu baştan sona yürüdün.</p>
   <ul style="font-size:17px;line-height:1.6"><li>Tarihle aynı kararlar: <b>${u}/${t}</b> (%${yuzde})</li><li>Kazanılan savaşlar: <b>${zaferler}/${savasSay}</b> · ortalama kaybın %${Math.round(ortKayip*100)} (${usta})</li><li>Şöhret ${S.sohret} · Hazine ${S.hazine} · Bağlılık ${S.sadakat}</li><li>Zorluk: ${zk().ad}${S.ordu?` · ordunun son gücü %${Math.round(S.ordu.guc*100)}`:''}</li></ul>
   <div class="tarih"><b>Tarihte</b><br>${SEFER.sonTarihte}</div>
   <div class="acts"><button class="btn ghost sm" id="eH">Harita</button><button class="btn ghost sm" id="eY">Yeniden Başla</button><button class="btn" id="eS">Diğer Seferler</button></div></div>`;
  $('eH').onclick=haritaAc;$('eY').onclick=()=>{S=yeniS();kaydet();haritaAc()};$('eS').onclick=seferListesi;
}

/* başlangıç */
function seferAc(id,yeni,zorluk){SEFER=SEFERLER.find(s=>s.id===id);$('seferListe').innerHTML='';S=(!yeni&&yukle(id))||yeniS();if(yeni)S.zorluk=zorluk||'normal';kaydet();
  if(yeni&&SEFER.acilis)sinemaOyna(SEFER.acilis,haritaAc);else haritaAc()}
function seferListesi(){
  goster('scr-title');
  $('seferListe').innerHTML=SEFERLER.map(sf=>{const k=yukle(sf.id),n=sf.bolumler.length,i=k?(k.bitti?n:k.bolum):0;
    return `<div class="sk"><div class="gor">${sahne(sf.kapak||'ova')}</div><div class="ic"><h3>${sf.ad}</h3><div class="yl">${sf.yillar} · ${n} bölüm</div><p>${sf.alt}</p>
     <div class="ilr" title="${i}/${n} bölüm"><i style="width:${i/n*100}%"></i></div>
     <div class="row">${k&&(k.bolum>0||k.adim>0||k.bitti)?`<button class="btn sm" data-d="${sf.id}">${k.bitti?'Haritaya bak':'Devam et'}</button><button class="btn ghost sm" data-y="${sf.id}">Baştan başla</button>`:`<button class="btn sm" data-y="${sf.id}">Sefere başla</button>`}</div></div></div>`}).join('');
  $('seferListe').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>seferAc(b.dataset.d,false));
  $('seferListe').querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{const k=yukle(b.dataset.y);if(k&&(k.bolum>0||k.adim>0)&&!b.dataset.onay){b.dataset.onay=1;b.textContent='Emin misin? Kayıt silinir';return}zorlukSec(b.dataset.y)});
}
function zorlukSec(id){const sf=SEFERLER.find(s=>s.id===id);
  $('seferListe').innerHTML=`<div class="sk zs"><div class="ic"><h3>${sf.ad}: zorluk</h3><p>Sonradan değiştirilemez.</p>${Object.entries(ZORLUK).map(([k,z])=>`<button class="secim" data-z="${k}"><b>${z.ad}</b>${k==='normal'?' (önerilen)':''}<span>${z.acik}</span></button>`).join('')}<div class="row"><button class="btn ghost sm" id="zGeri">Geri</button></div></div></div>`;
  $('seferListe').querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>seferAc(id,true,b.dataset.z));$('zGeri').onclick=seferListesi}
$('bYet').onclick=()=>yetPencere();
$('sesKutu').onchange=e=>{sesAcik=e.target.checked};
seferListesi();
$('mGeri').onclick=seferListesi;
addEventListener('resize',boyutla);boyutla();
/* test ve hata ayıklama için */
window.__K={sahneKare,seferAc,seferListesi,ozetHTML,ordugah,kitapcik,yetKullan,DPLAN,zorlukSec,sinemaOyna,get SAHNELER(){return SAHNELER},SEFERLER,get SEFER(){return SEFER},icinde,planSec,PLANLAR,araziAt,get olc(){return olc},get S(){return S},set S(v){S=v},get B(){return B},adim,savasKur,savasAc,dusun,SAVAS,T,hikaye,haritaAc};
