/* =============== 0.9.4: Oy vermeden ay geçmez; çekimserliğin bedeli =============== */
/* Gündemde oy vermediğin önerge varken gece başlamaz, ay bitmez, sakin aylar geçilmez, akan zaman durur.
   Uyarı penceresi oylamaya götürür ya da bedelini göstererek hepsinde çekimser kalmanı sağlar.
   Çekimser kalmak bir oydur ama bedeli vardır (kurala bağlı):
   her çekimser şöhret −1; kralın önergesinde kralın gözü −3; bir üyenin önergesinde onunla ilişki −3 (ekibindense −5). */
const oyGerek=m=>m.oneren!=='ben'&&!(m.tip==='suclama'&&m.h==='ben');
const oyBekleyen=()=>(G&&G.gundem?G.gundem.filter(m=>oyGerek(m)&&m.oyum==null&&!m.cekimser):[]);
/* sakin ayları geçerken seni ilgilendiren yeni önerge çıkarsa durulur */
const oyIlgili=m=>oyGerek(m)&&(m.oneren==='kral'||m.tip==='suclama'||(typeof ekipte==='function'&&ekipte(m.oneren)));
function cekimserBedelMetni(m){const L=['şöhret −1'];
  if(m.oneren==='kral')L.push('kralın gözü −3');
  else if(G.kisi[m.oneren])L.push(`${G.kisi[m.oneren].ad} ile ilişki ${typeof ekipte==='function'&&ekipte(m.oneren)?'−5 (ekibinde)':'−3'}`);
  return L.join(', ')}
function cekimserUygula(m,rapor){ekle('sohret',-1);
  if(m.oneren==='kral')ekle('goz',-3);else if(G.kisi[m.oneren])iliski(m.oneren,typeof ekipte==='function'&&ekipte(m.oneren)?-5:-3);
  rapor.push(`Çekimser kaldın: ${onBaslik(m)} (${cekimserBedelMetni(m)}).`)}
{const _f=oylamalar;oylamalar=function(rapor){const L=G.gundem.filter(m=>m.cekimser&&m.oyum==null&&oyGerek(m));const r=_f(rapor);for(const m of L)cekimserUygula(m,rapor||[]);return r}}
function cekimserNot(m){if(!oyGerek(m))return'';
  if(m.oyum)return'';
  return`<p class="alt cekimserNot">${m.cekimser?'Çekimsersin':'Oyunu vermeden ay geçmez'}. Çekimserliğin bedeli: ${esc(cekimserBedelMetni(m))}.</p>`}

/* uyarı penceresi: 'git' ya da 'cekimser' döner */
function oyUyar(){const L=oyBekleyen();if(!L.length)return Promise.resolve('tamam');
  return new Promise(res=>{dlg(`<h2>${ic('scroll-unfurled')} Oyunu vermedin</h2><p>Gündemde oy vermediğin ${L.length} önerge var. Ay ancak oyunu kullandıktan sonra geçer.</p>
    <ul class="rapor">${L.map(m=>`<li><b>${esc(onBaslik(m))}</b> <span class="alt">· ${esc(m.oneren==='kral'?G.kral.ad:kimAd(m.oneren))} · çekimser: ${esc(cekimserBedelMetni(m))}</span></li>`).join('')}</ul>
    <div class="oy"><button class="ana" data-git>Oylamaya git</button><button data-cek>Hepsinde çekimser kal</button></div>`);
    $('dlgIc').querySelector('[data-git]').onclick=()=>{kapat();oylamayaGit(L[0]);res('git')};
    $('dlgIc').querySelector('[data-cek]').onclick=()=>{kapat();for(const m of L){m.cekimser=true;m.oyum=null}res('cekimser')}})}
function oylamayaGit(m){U.sekme='gundem';ciz();setTimeout(()=>{const b=document.querySelector(`#pano [data-oy^="${m.id}|"]`);const k=b&&b.closest('.kart');if(k){k.scrollIntoView({block:'center',behavior:'smooth'});k.classList.add('oyBekle');setTimeout(()=>k.classList.remove('oyBekle'),2400)}},60)}

let _oyUyariAcik=false;
async function oyKapisi(){if(_oyUyariAcik)return false;if(!oyBekleyen().length)return true;
  _oyUyariAcik=true;try{const k=await oyUyar();if(k==='cekimser'){ciz();return true}
    if(tempo()==='akan'&&U.akis){U.akis.dur=true;ustCiz();toast('Zaman durdu: oyunu ver, sonra ▶ ile devam et.')}return false}finally{_oyUyariAcik=false}}
{const _f=geceyeGec;geceyeGec=function(sessiz){if(!G||G.son||G.gece)return _f(sessiz);
  if(oyBekleyen().length){oyKapisi().then(ok=>{if(ok)_f(sessiz)});return}
  return _f(sessiz)}}
{const _f=ayiBitir;ayiBitir=async function(...a){if(G&&!G.son&&oyBekleyen().length&&!(await oyKapisi()))return;return _f(...a)}}
