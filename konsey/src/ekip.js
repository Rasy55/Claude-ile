/* =============== 0.9.2: Yeminli ekip — konseyde seninle birlikte hareket edenler =============== */
/* En çok iki üye. Davet kurala bağlıdır: ilişki 30+, kin 30'dan az, sana rakip değil, kralın defterinde 60'tan az.
   Ekip senin önergene evet, senin azline hayır der; oy verdiğin önergede senin gibi oy verir; sana delil toplamaz.
   Senin önergen geçince ekip üyelerinin sicili +1, onların önergesine evet deyip geçince seninki +1.
   Ayrılık da kurala bağlıdır ve kartta sayaçla görünür: onların önergesine iki kez hayır, defterin 60+, ilişki 0'ın altı,
   koltuğunu kaybetmek ya da ölmek. Zar yok. */
const EKIP_MAX=2,EKIP_DAVET=3;
const ekip=()=>(G.ekip=G.ekip||[]);
const ekipte=id=>!!(G.ekip&&G.ekip.some(e=>e.id===id));
function davetEngel(id){const p=G.kisi[id];if(!p||!p.sag||!p.koltuk)return'konseyde değil';
  if(ekipte(id))return'zaten ekibinde';if(ekip().length>=EKIP_MAX)return`ekip dolu (en çok ${EKIP_MAX})`;
  if(p.rakip==='ben')return'sana rakip';if(p.iliski<30)return`ilişki ${Math.round(p.iliski)} (30 gerekir)`;
  if(p.kin>=30)return`kini ${Math.round(p.kin)} (30'dan az olmalı)`;if(defterP('ben')>=60)return`defterin ${Math.round(defterP('ben'))} (60'tan az olmalı)`;
  if(G.ben.nufuz<EKIP_DAVET)return`${EKIP_DAVET} nüfuz gerekir`;return''}
function ekibeAl(id){if(davetEngel(id))return false;const p=G.kisi[id];G.ben.nufuz-=EKIP_DAVET;
  ekip().push({id,ay:G.ay,red:0});p.sirOyuncu=0;p.delilUyari=null;iliski(id,5);gunluk(`${p.ad} ekibine katıldı: konseyde seninle birlikte hareket edecek.`);return true}
function ekiptenCik(id,neden){const i=ekip().findIndex(e=>e.id===id);if(i<0)return;ekip().splice(i,1);const p=G.kisi[id];
  const t=`${p?p.ad:id} ekibinden ayrıldı: ${neden}.`;gunluk(t);return t}
function ekipBirak(id){const t=ekiptenCik(id,'yemini sen çözdün');if(G.kisi[id]){iliski(id,-10);G.kisi[id].kin+=5}return t}

/* ---- oylar ---- */
{const _f=egilim;egilim=function(id,m){if(!ekipte(id)||m.oneren===id)return _f(id,m);
  if(m.tip==='suclama'&&m.h==='ben')return -80;
  if(m.oneren==='ben')return 80;
  if(m.oyum==='evet')return 60;if(m.oyum==='hayir')return -60;
  return _f(id,m)}}
function ekipOy(m,rapor){const r=m.sonuc;if(!r)return;
  if(m.oneren==='ben'&&r.gecti)for(const e of ekip())sicilEkle(e.id,1);
  const e=ekip().find(x=>x.id===m.oneren);if(!e)return;
  if(m.oyum==='evet'&&r.gecti)sicilEkle('ben',1);
  if(m.oyum==='hayir'){e.red++;const p=G.kisi[e.id];
    if(e.red>=2){const t=ekiptenCik(e.id,`önergesine iki kez hayır dedin`);if(p){iliski(e.id,-10);p.kin+=10}if(t)rapor.push(t)}
    else{const t=`${p.ad}, önergesine hayır demene kırıldı (${e.red}/2). Bir kez daha olursa ekibinden ayrılır.`;rapor.push(t);gunluk(t)}}}
{const _f=oylamalar;oylamalar=function(rapor){const L=[...G.gundem];const r=_f(rapor);for(const m of L)ekipOy(m,rapor||[]);return r}}

/* ---- aylık: ayrılık şartları; ekip sana delil toplamaz ---- */
function ekipAyi(rapor){for(const e of [...ekip()]){const p=G.kisi[e.id];let n='';
  if(!p||!p.sag)n='artık aramızda değil';else if(!p.koltuk)n='konseydeki koltuğunu kaybetti';
  else if(defterP('ben')>=60)n=`kralın defterinde adın ${Math.round(defterP('ben'))}; seninle görünmek istemiyor`;
  else if(p.iliski<0)n=`ilişkiniz ${Math.round(p.iliski)}`;
  if(n){const t=ekiptenCik(e.id,n);if(t)rapor.push(t);continue}
  p.sirOyuncu=0;p.delilUyari=null;if(p.rakip==='ben')p.rakip=null}}
{const _f=aySonu;aySonu=function(...a){const r=_f(...a);if(!r||G.son)return r;ekipAyi(r);return r}}

/* ---- arayüz ---- */
function ekipHTML(){if(!G.ben.koltuk)return'';const E=ekip();
  const uye=E.map(e=>{const p=G.kisi[e.id];if(!p)return'';
    return`<div class="ekipSatir"><div class="satir"><span class="lb">${portreKucuk(p,12)} <b>${esc(p.ad)}</b> · ${esc(KOLTUK[p.koltuk].ad)}</span><button class="kucuk" data-ekipbirak="${e.id}">Yemini çöz</button></div>
      <small class="alt">Kalması için: önergesine hayır <b>${e.red}/2</b> · ilişki <b>${Math.round(p.iliski)}</b> (0'ın altına düşmesin) · defterin <b>${Math.round(defterP('ben'))}</b> (60'a varmasın) · sicil ${Math.round(sicilP(e.id))}</small></div>`}).join('');
  const aday=uyeler().filter(id=>id!=='ben'&&!ekipte(id)).map(id=>{const p=G.kisi[id];const en=davetEngel(id);
    return`<div class="satir ekipAday"><span class="lb">${portreKucuk(p,12)} ${esc(p.ad)} <span class="alt">· ilişki ${Math.round(p.iliski)}</span></span>${en?`<span class="alt">${esc(en)}</span>`:`<button class="kucuk" data-ekipal="${id}">Ekibe al (${EKIP_DAVET} nüfuz)</button>`}</div>`}).join('');
  return`<div class="kart ekip"><h3>${ic('kneeling')} Ekibin</h3><p class="alt">Yeminli ekip (en çok ${EKIP_MAX}) senin önergene evet, azline hayır der; oy verdiğin önergede senin gibi oy verir; sana delil toplamaz. Önergen geçince ekip üyelerinin sicili +1; onların önergesine evet deyip geçince seninki +1. İlişkisi 30+, kini 30'dan az, sana rakip olmayan üyeyi alabilirsin.</p>
    ${uye||'<p class="alt">Henüz ekibin yok.</p>'}${ekip().length<EKIP_MAX?`<details class="ekipDavet"${E.length?'':' open'}><summary>Davet edilebilecekler</summary>${aday}</details>`:''}</div>`}
{const _f=gundemHTML;gundemHTML=function(...a){return _f(...a)+ekipHTML()}}
{const _f=baglan;baglan=function(...a){const r=_f(...a);const P=$('pano');
  P.querySelectorAll('[data-ekipal]').forEach(b=>b.onclick=()=>{const id=b.dataset.ekipal;if(ekibeAl(id))toast(`${G.kisi[id].ad} ekibine katıldı.`);panoCiz()});
  P.querySelectorAll('[data-ekipbirak]').forEach(b=>b.onclick=async()=>{const id=b.dataset.ekipbirak;if(await onay('Yemini çöz',`${G.kisi[id].ad} ekibinden çıkar; ilişki −10, biraz kin duyar.`)){const t=ekipBirak(id);if(t)toast(t)}panoCiz()});
  return r}}
