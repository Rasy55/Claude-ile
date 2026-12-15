/* =============== 0.6: tempo =============== */
/* Oyunun zamanı üç biçimde akabilir (oyun başında seçilir, G.tempo):
   - ay:     klasik aylık tur. Ay iki evrelidir: gündüz konsey (oy, ikna, önerge, görüşme), gece gölgeler
             (yalnız gizli eylemler, +1 gece puanı). "Sakin ayları geç" bir şey olana kadar ayları kendiliğinden geçirir.
   - akan:   zaman kendiliğinden akar (ay ≈ 24 sn, 1×/2×/3×); ayın yarısında gece çöker, pencere açıkken zaman durur.
             Sessiz ayların raporu pencere yerine küçük bir haber kartıyla geçer. Aylık tempoyla her an değiştirilebilir.
   - mevsim: tur bir mevsimdir (3 ay). Oyunu mevsimde bir kez verirsin (sonraki iki ayın önergeleri sensiz oylanır); eylem puanı mevsimliktir (8, Mühürdar 10).
   Eski kayıtlarda G.tempo yoktur: aylık sayılır. */

const TEMPO={
  ay:{ad:'Aylık',i:'calendar',k:'Her ay bir tur; gündüz konsey, gece gölgeler.',
    d:'Her ay önce gündüz: oy ver, ikna et, görüş. Sonra gece: yalnız gizli işler, ama bir gece hamlesi fazladan. Sakin aylar tek düğmeyle geçilir.',
    ogret:'<li><b>Geceye geç:</b> konsey dağılır, oylar mühürlenir; gece yalnız gizli işler yapılır (+1 gece hamlesi).</li><li><b>Ayı bitir:</b> oylama yapılır, dünya ilerler. <b>⏩</b> sakin ayları bir şey olana dek geçer.</li>'},
  akan:{ad:'Akan zaman',i:'hourglass',k:'Zaman kendiliğinden akar; olaylarda durur.',
    d:'Bir ay yaklaşık 24 saniye sürer (2× ve 3× hızlandırılabilir). Ayın yarısında gece çöker. Bir pencere açıldığında ya da duraklattığında zaman durur.',
    ogret:'<li><b>Zaman akıyor:</b> üstteki çubuk ayın ne kadarının geçtiğini gösterir; ayın yarısında gece çöker. ⏸ ile durdur, 1×/2×/3× ile hızlandır.</li><li><b>Ayı bitir</b> beklemeden ayı kapatır.</li>'},
  mevsim:{ad:'Mevsim',i:'sundial',k:'Her tur bir mevsim; daha az, daha ağır karar. Daha zor.',
    d:'Her tur üç ay sürer. Oyunu mevsimde bir kez verirsin (sonraki iki ayın önergeleri sensiz oylanır); eylem puanın mevsimliktir (8, Mühürdar olunca 10). Dünya tur başına üç ay ilerler; daha zor bir tempo.',
    ogret:'<li><b>Geceye geç:</b> konsey dağılır; gece yalnız gizli işler (+1 gece hamlesi).</li><li><b>Mevsimi bitir:</b> üç ay geçer. Senin oyun ilk ayın oylamasına sayılır; sonraki iki ayın önergeleri sensiz oylanır.</li>'}};
const tempo=()=>(G&&TEMPO[G.tempo])?G.tempo:'ay';
const epTaban=()=>tempo()==='mevsim'?(benMuhurdar()?10:8):(benMuhurdar()?4:3);
function tempoKur(t){G.tempo=TEMPO[t]?t:'ay';G.gece=0;G.ben.ep=epTaban();U.akis={t:0,hiz:1,dur:false}}

/* ---- gece: gölge eylemleri ---- */
const GOLGE=new Set(['sirAra','kiskirt','casus','zimmet','ag','yabanci','dava','supheSil','krallik','aforoz']);
function geceyeGec(sessiz){if(!G||G.son||G.gece)return;G.gece=1;G.ben.ep+=1;
  if(!sessiz)toast('Gece çöktü: konsey dağıldı, oylar mühürlendi. Bir gece hamlesi ve bir gölge kartı kazandın.');ciz()}
{const _f=aySonu;aySonu=function(...a){const r=_f(...a);G.gece=0;return r}}
{const _f=eylemYap;eylemYap=function(id,...a){if(G&&G.gece&&!GOLGE.has(id))return null;return _f(id,...a)}}
{const _f=eylemHTML;eylemHTML=function(){let o=_f();if(!G.gece)return o;
  o=o.replace(/<button class="eylem([^"]*)" data-eylem="([^"]+)"/g,(m,c,id)=>GOLGE.has(id)?m:`<button class="eylem${c} gunduzIsi" data-eylem="${id}" disabled title="Gündüz işi"`);
  return`<div class="kart geceNot"><h3>${ic('moon')} Gece</h3><p class="alt">Konsey dağıldı. Gece yalnız gölge kartları (mor) ve gizli koltuk işleri oynanır: sır aramak, söylenti, şantaj, casus. Gündüz kartları yarın sabah.</p></div>`+o}}
{const _f=gundemHTML;gundemHTML=function(){let o=_f();if(!G.gece)return o;
  o=o.replace(/<button([^>]*?)(data-(?:oy|ikna|soz|sir|onergever)\b)/g,'<button disabled$1$2');
  return`<div class="kart geceNot"><h3>${ic('moon')} Oylar mühürlendi</h3><p class="alt">Gece oldu; oylar ay sonunda sayılacak. Bu saatten sonra kimse ikna edilemez.</p></div>`+o}}

/* ---- dönem sonu: tempoya göre bir ya da birkaç ay ---- */
const ONEMLI_RE=/👑|⚑|öldü|ayaklan|isyan|savaş|tahta|tahtı|kopt|bağımsız|Draskar|yemin|terfi|atadı|sürgün|azled|idam|veliaht|bir şey istiyor|isteğini yerine getirmedin|bağını kopardı|Highmarch|düştü|zafer|yenil/i;
const onemliMi=s=>!/^[✔✘] /.test(s)&&(ONEMLI_RE.test(s)||(typeof HIKAYE_ONEMLI!=='undefined'&&HIKAYE_ONEMLI.test(s)));
function donemSonu(o={}){const T=tempo(),parca=[];let olaylar=[],eskiG=null;
  const max=T==='mevsim'?3:o.hizli?6:1;
  for(let i=0;i<max&&!G.son;i++){
    const r=aySonu();if(i===0)eskiG=G.eskiGundem;parca.push({ay:G.ay,r});if(G.son)break;
    if(T==='mevsim'){if(i<max-1){for(const x of OLAY)if(x.zorunlu&&x.w()&&!olaylar.some(y=>y.id===x.id)){G.bayrak['o_'+x.id]=G.ay;olaylar.push({...x.run(),id:x.id})}continue}
      for(const y of olaySec())if(!olaylar.some(z=>z.id===y.id))olaylar.push(y);break}
    if(o.hizli&&i<max-1&&!r.some(onemliMi)&&!G.bayrak.terfi&&!(typeof oyIlgili==='function'&&G.gundem.some(oyIlgili))&&!OLAY.some(x=>x.zorunlu&&x.w()))continue; // sakin ay: isteğe bağlı olaylar atlanır
    olaylar=olaySec();break}
  if(eskiG)G.eskiGundem=eskiG;
  if(!G.son)G.ben.ep=epTaban();
  const n=parca.length;
  return{parca,olaylar,n,baslik:T==='mevsim'?`${MEVSIM(G.ay)} başladı`:n>1?`${n} ay geçti · ${tarih()}`:`${tarih()} başladı`}}
function sessizDonem(D,olaylar,oy){return!olaylar.length&&!G.bayrak.terfi&&!G.son&&!D.parca.some(p=>p.r.some(onemliMi))&&!(G.eskiGundem||[]).some(m=>m.sonuc&&(m.oneren==='ben'||m.oyum))&&(akisHaber(D),true)}
function mansetListe(D){const L=[];for(const p of D.parca)for(const s of p.r)if(onemliMi(s)&&L.length<2&&!L.includes(s))L.push(s);return L}
function mansetHTML(D){const L=mansetListe(D);if(!L.length)return'';
  const ik=s=>/öldü|yas/.test(s)?'candle-light':/savaş|ayaklan|isyan|Draskar|Highmarch|zafer|yenil/i.test(s)?'crossed-swords':/yemin/.test(s)?'raven':/istiyor/.test(s)?'tied-scroll':'scroll-unfurled';
  return`<div class="manset">${L.map(s=>`<div class="mansetOge">${ic(ik(s))}<b>${esc(s.replace(/^\S+ (?=[A-ZÇĞİÖŞÜ])/u,m=>/[\p{L}]/u.test(m)?m:''))}</b></div>`).join('')}</div>`}
function raporHTML(D,oyVar){const M=new Set(mansetListe(D)),bos=M.size?'':'<li>Sakin bir ay.</li>';const temiz=r=>(oyVar?r.filter(s=>!/^[✔✘] /.test(s)):r).filter(s=>!M.has(s)); // manşetteki haber listede tekrarlanmaz
  if(D.parca.length===1){const L=temiz(D.parca[0].r);return L.length||bos?`<ul class="rapor">${L.map(s=>`<li>${esc(s)}</li>`).join('')||bos}</ul>`:''}
  return D.parca.map((p,i)=>{const L=temiz(p.r);const son=i===D.parca.length-1;
    return`<details class="ayRapor"${son?' open':''}><summary>${tarih(p.ay)}${L.length?` · ${L.length} haber`:' · sakin'}</summary><ul class="rapor">${L.map(s=>`<li>${esc(s)}</li>`).join('')||'<li>Sakin bir ay.</li>'}</ul></details>`}).join('')}
/* akan zamanda sessiz ayın küçük haberi */
function akisHaber(D){let el=$('akisHaber');if(!el){el=document.createElement('div');el.id='akisHaber';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el)}
  const L=D.parca.flatMap(p=>p.r).filter(s=>!/^[✔✘] /.test(s)).slice(0,3);
  el.innerHTML=`<b>${esc(tarih())}</b>${L.length?`<ul>${L.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:'<p>Sakin bir ay.</p>'}`;
  el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(akisHaber.t);akisHaber.t=setTimeout(()=>el.classList.remove('on'),7000)}

/* ---- düğmeler ---- */
function bitirTikla(){if(!G||G.son)return;const T=tempo();
  if(T!=='akan'&&!G.gece){geceyeGec();return}
  if(T==='akan'&&U.akis)U.akis.t=0;
  ayiBitir({akan:T==='akan'})}
async function hizliGec(){if(!G||G.son||tempo()!=='ay')return;
  if(G.ben.ep>0&&!(await onay('Sakin ayları geç',`Bir olay, önemli bir haber ya da yeni bir istek çıkana dek (en çok 6 ay) aylar kendiliğinden geçer. Bu aylarda oy kullanmazsın, eylem puanların harcanmaz. Kralın önergesi, bir azil ya da ekibinin önergesi çıkarsa durur: oyunu sen verirsin. ${G.ben.ep} eylem puanın duruyor.`)))return;
  ayiBitir({hizli:1})}
{const _f=ustCiz;ustCiz=function(){_f();const b=G.ben,T=tempo(),gece=!!G.gece;
  const etiket=T==='akan'?'Ayı bitir':!gece?'Geceye geç':T==='mevsim'?'Mevsimi bitir':'Ayı bitir';
  const top=epTaban()+(gece?1:0);
  $('bitir').innerHTML=`${ic(gece||T==='akan'?'moon':'sun')} ${etiket} <span class="ep" aria-label="${b.ep} eylem puanı kaldı">${Array.from({length:Math.max(top,b.ep)},(_,i)=>`<i class="${i<b.ep?'v':''}${gece&&i===top-1?' g':''}"></i>`).join('')}</span>`;
  $('bitir').title=T==='akan'?'Ayı beklemeden kapat':gece?'Oylama yapılır, dünya ilerler':'Konsey dağılır, gece başlar';
  let k=$('akis');if(!k){k=document.createElement('div');k.id='akis';$('bitir').before(k)}
  if(T==='mevsim'){k.innerHTML='';k.className='';return}
  const a=U.akis||(U.akis={t:0,hiz:1,dur:false});
  if(T==='ay')k.innerHTML=`<button class="kucuk" data-akit title="Zamanı akıt (akan zaman)" aria-label="Zamanı akıt">${ic('play-button')}</button><button class="kucuk" data-hizli title="Sakin ayları geç" aria-label="Sakin ayları geç">${ic('fast-forward-button')}</button>`;
  else k.innerHTML=`<button class="kucuk" data-dur aria-label="${a.dur?'Devam':'Duraklat'}" title="${a.dur?'Devam':'Duraklat'}">${ic(a.dur?'play-button':'pause-button')}</button><button class="kucuk hiz" data-hiz aria-label="Hız">${a.hiz}×</button><div class="akisCubuk${gece?' gece':''}" role="progressbar" aria-label="Ayın ilerleyişi" aria-valuemin="0" aria-valuemax="100"><i></i></div><button class="kucuk" data-aylik title="Aylık tempoya dön" aria-label="Aylık tempoya dön">${ic('calendar')}</button>`;
  k.className=T;
  const q=s=>k.querySelector(s);
  if(q('[data-akit]'))q('[data-akit]').onclick=async()=>{if(!(await onay('Zamanı akıt',`Aylar kendiliğinden geçer: her ay yaklaşık ${AY_MS/1000} saniye, yarısında gece başlar. Pencere açıkken saat durur. ⏸ ile durdurabilir, aylık tempoya dönebilirsin.`)))return;G.tempo='akan';a.dur=false;a.t=G.gece?AY_MS/2:0;ustCiz();toast('Zaman akıyor. Pencere açıkken durur.')};
  if(q('[data-hizli]'))q('[data-hizli]').onclick=hizliGec;
  if(q('[data-dur]'))q('[data-dur]').onclick=()=>{a.dur=!a.dur;ustCiz()};
  if(q('[data-hiz]'))q('[data-hiz]').onclick=()=>{a.hiz=a.hiz>=3?1:a.hiz+1;ustCiz()};
  if(q('[data-aylik]'))q('[data-aylik]').onclick=()=>{G.tempo='ay';ustCiz();toast('Aylık tempo: ayı sen bitirirsin.')};
  akisCiz()}}
{const _f=masaCiz;masaCiz=function(...a){const r=_f(...a);const m=$('masaKutu');if(m)m.classList.toggle('gece',!!(G&&G.gece));return r}}

/* ---- akan zaman saati ---- */
const AY_MS=24000;
function akisCiz(){const c=document.querySelector('#akis .akisCubuk');if(!c||!U.akis)return;const p=Math.min(100,U.akis.t/AY_MS*100);c.firstChild.style.width=p+'%';c.setAttribute('aria-valuenow',Math.round(p))}
function akisAdim(dt){const a=U.akis;if(!G||G.son||tempo()!=='akan'||!a||a.dur||_mesgul)return;
  if($('dlgOv').classList.contains('on')||$('giris').classList.contains('on')||document.hidden)return;
  a.t+=dt*a.hiz;
  if(a.t>=AY_MS/2&&!G.gece)geceyeGec(true);
  if(a.t>=AY_MS){a.t=0;ayiBitir({akan:1})}
  akisCiz()}
setInterval(()=>akisAdim(250),250);

/* kayıt uyumu: eski kayıtta tempo yok → aylık */
{const _f=yukle;yukle=function(...a){const g=_f(...a);if(g){g.tempo=g.tempo||'ay';g.gece=g.gece||0}return g}}
