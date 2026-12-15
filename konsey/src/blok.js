/* =============== 0.9.3: Rakip bloklar — konseyde birlikte oy veren gruplar =============== */
/* Kurala bağlı, zar yok:
   - Hırsı 60+ olan, koltuktaki bir üye blok kurar. Ortakları koltukta, bloksuz, senin ekibinde olmayan, yakın görüşlü üyelerdir:
     önce aynı görüş, sonra yakın görüş (Taht–Barış, Savaş–Varrow), aynı hane ya da aynı krallığa bağlılık. Blok en çok 3 kişi.
   - Konseyde en çok 2 blok olur; 6. aydan sonra ve en az 4 ayda bir yeni blok kurulur. En hırslı lider önce kurar.
   - Blok üyeleri birbirinin önergesine evet, birbirinin azline hayır der; diğer önergelerde liderin yanında oy verir.
   - Bloğu kırmak: bir üyeyi koparırsın (3 nüfuz; ilişkin bağından yüksek olmalı) ya da liderin sırrıyla bloğu dağıtırsın.
     Lider koltuğunu kaybeder ya da ölürse blok dağılır. Koparılan üye 12 ay bloğa giremez. */
const BLOK_MAX=2,BLOK_UYE=3,BLOK_KOPAR=3,BLOK_HIRS=60;
const YAKIN_GORUS={taht:'baris',baris:'taht',savas:'varrow',varrow:'savas'};
const bloklar=()=>(G.bloklar=G.bloklar||[]);
const blokBul=id=>(G.bloklar||[]).find(b=>b.uyeler.includes(id))||null;
const blokAd=b=>{const l=G.kisi[b.lider];return l?`${ek(l.ad,'in')} bloğu`:'blok'};
const blokYasakli=p=>(p.blokYasak??-99)>G.ay;
function blokBagi(id){const b=blokBul(id);if(!b||b.lider===id)return 0;const p=G.kisi[id],l=G.kisi[b.lider];return 25+(p&&l&&p.hizip===l.hizip?10:0)}
function ortakPuan(l,p){if(p.hizip===l.hizip)return 3;if(YAKIN_GORUS[l.hizip]===p.hizip)return 2;if((p.hane&&p.hane===l.hane)||(p.taraf&&p.taraf===l.taraf))return 1;return 0}
const blokAday=p=>p&&p.sag&&p.koltuk&&!blokBul(p.id)&&!(typeof ekipte==='function'&&ekipte(p.id))&&!blokYasakli(p);

function blokKurAyi(rapor){if(G.ay<6||bloklar().length>=BLOK_MAX||(G.bayrak.blokAy??-99)>G.ay-4)return;
  const uy=uyeler().filter(id=>id!=='ben').map(id=>G.kisi[id]);
  const liderler=uy.filter(p=>blokAday(p)&&p.hirs>=BLOK_HIRS).sort((a,b)=>b.hirs-a.hirs||(a.id<b.id?-1:1));
  for(const l of liderler){const ort=uy.filter(p=>p.id!==l.id&&blokAday(p)&&ortakPuan(l,p)>0).sort((a,b)=>ortakPuan(l,b)-ortakPuan(l,a)||b.hirs-a.hirs||(a.id<b.id?-1:1)).slice(0,BLOK_UYE-1);
    if(!ort.length)continue;
    const b={lider:l.id,uyeler:[l.id,...ort.map(p=>p.id)],ay:G.ay};bloklar().push(b);G.bayrak.blokAy=G.ay;
    const t=`⚑ ${l.ad}, ${ort.map(p=>p.ad).join(' ve ')} ile konseyde blok kurdu (${HIZIP[l.hizip]?HIZIP[l.hizip].ad.toLocaleLowerCase('tr'):'kendi görüşü'}). Artık birlikte oy verecekler.`;
    rapor.push(t);gunluk(t.replace(/^⚑ /,''));return}}

function blokDagit(b,neden){const i=bloklar().indexOf(b);if(i<0)return'';bloklar().splice(i,1);const t=`${blokAd(b)} dağıldı: ${neden}.`;gunluk(t);return t}
function blokTemizAyi(rapor){for(const b of [...bloklar()]){const l=G.kisi[b.lider];
  if(!l||!l.sag||!l.koltuk){const t=blokDagit(b,!l||!l.sag?'lideri artık yok':'lideri koltuğunu kaybetti');if(t)rapor.push(t);continue}
  b.uyeler=b.uyeler.filter(id=>{const p=G.kisi[id];return p&&p.sag&&p.koltuk});
  if(b.uyeler.length<2){const t=blokDagit(b,'ortakları kalmadı');if(t)rapor.push(t)}}}
{const _f=aySonu;aySonu=function(...a){const r=_f(...a);if(!r||G.son)return r;blokTemizAyi(r);blokKurAyi(r);return r}}

/* ---- oyuncunun hamleleri ---- */
function koparEngel(id){const b=blokBul(id),p=G.kisi[id];if(!b||!p)return'blokta değil';if(b.lider===id)return'lider koparılamaz';
  const bag=blokBagi(id);if(p.iliski<bag)return`ilişki ${Math.round(p.iliski)} (${bag} gerekir)`;if(G.ben.nufuz<BLOK_KOPAR)return`${BLOK_KOPAR} nüfuz gerekir`;return''}
function blokKopar(id){if(koparEngel(id))return null;const b=blokBul(id),p=G.kisi[id],l=G.kisi[b.lider];G.ben.nufuz-=BLOK_KOPAR;
  b.uyeler=b.uyeler.filter(x=>x!==id);p.blokYasak=G.ay+12;iliski(id,5);if(l){iliski(l.id,-10);l.kin+=10}
  let t=`${p.ad}, ${blokAd(b)}ndan koptu. 12 ay hiçbir bloğa girmeyecek.`;gunluk(t);
  if(b.uyeler.length<2){const t2=blokDagit(b,'ortakları kalmadı');t+=' '+t2}return t}
const liderSirri=b=>G.ben.sirlar.find(s=>s.kim===b.lider);
function blokSirla(b){const s=liderSirri(b);if(!s)return null;const l=G.kisi[b.lider];
  G.ben.sirlar=G.ben.sirlar.filter(x=>x!==s);l.kin+=30;iliski(l.id,-25);l.blokYasak=G.ay+18;for(const id of b.uyeler)if(id!==l.id)G.kisi[id].blokYasak=G.ay+6;
  return blokDagit(b,`${l.ad} ${sirD(l.id,s.tur)}; ortakları ondan uzaklaştı`)}

/* ---- oylar ---- */
{const _f=egilim;egilim=function(id,m){const b=blokBul(id);if(!b||m.oneren===id)return _f(id,m);
  if(b.uyeler.includes(m.oneren))return 70;
  if(m.tip==='suclama'&&b.uyeler.includes(m.h))return -70;
  if(b.lider!==id&&!m.sir[id]&&!(m.lobi[id]>0||m.lobi[id]<0)){const e=egilim(b.lider,m);if(Math.abs(e)>5)return e>0?45:-45}
  return _f(id,m)}}

/* ---- ekiple çakışma ---- */
{const _f=davetEngel;davetEngel=function(id){const b=blokBul(id);if(b)return`${blokAd(b)}nda`;return _f(id)}}

/* ---- arayüz ---- */
function blokEtiket(id,m){const b=blokBul(id);if(!b)return'';return` · ⚑ ${esc(blokAd(b))}${b.lider===id?' (lider)':''}`}
function blokHTML(){if(!G.ben.koltuk)return'';const B=bloklar();
  const kart=b=>{const l=G.kisi[b.lider];const s=liderSirri(b);
    const satir=id=>{const p=G.kisi[id];const lider=id===b.lider;const en=lider?'':koparEngel(id);
      return`<div class="satir ekipAday"><span class="lb">${portreKucuk(p,12)} <b>${esc(p.ad)}</b> <span class="alt">· ${esc(KOLTUK[p.koltuk].ad)}${lider?' · lider':` · ilişki ${Math.round(p.iliski)}/${blokBagi(id)}`}</span></span>${lider?(s?`<button class="kucuk" data-bloksir="${b.lider}">${ic('key')} Sırrıyla dağıt</button>`:'<span class="alt">dağıtmak için liderin bir sırrı gerekir</span>'):en?`<span class="alt">${esc(en)}</span>`:`<button class="kucuk" data-blokkopar="${id}">Kopar (${BLOK_KOPAR} nüfuz)</button>`}</div>`};
    return`<div class="ekipSatir"><div class="satir"><span class="lb"><b>⚑ ${esc(blokAd(b))}</b> <span class="alt">· ${esc(HIZIP[l.hizip]?HIZIP[l.hizip].ad:'')} · ${tarih(b.ay)}'dan beri</span></span></div>${b.uyeler.map(satir).join('')}</div>`};
  const sonraki=B.length>=BLOK_MAX?`Konsey dolu: en çok ${BLOK_MAX} blok.`:(()=>{const kalan=Math.max(0,(G.bayrak.blokAy??-99)+4-G.ay,6-G.ay);
    const l=uyeler().filter(id=>id!=='ben').map(id=>G.kisi[id]).filter(p=>blokAday(p)&&p.hirs>=BLOK_HIRS).sort((a,b)=>b.hirs-a.hirs||(a.id<b.id?-1:1))[0];
    return l?`Sıradaki olası lider: <b>${esc(l.ad)}</b> (hırs ${l.hirs})${kalan?`; en erken ${kalan} ay sonra`:''}. Yakın görüşlü bir ortak bulursa blok kurar.`:'Şu an blok kurabilecek hırslı (60+) ve bloksuz bir üye yok.'})();
  return`<div class="kart blok"><h3>${ic('crossed-swords')} Konseydeki bloklar</h3><p class="alt">Hırsı ${BLOK_HIRS}+ olan bir üye, aynı ya da yakın görüşlülerle (Taht–Barış, Savaş–Varrow) blok kurar. Blok birbirinin önergesine evet, azline hayır der; diğer önergelerde liderle oy verir. Bir üyeyi, ilişkin bloğa bağından yüksekse koparabilirsin; liderin bir sırrı varsa bloğu dağıtabilirsin.</p>
    ${B.length?B.map(kart).join(''):'<p class="alt">Henüz blok yok.</p>'}<p class="alt">${sonraki}</p></div>`}
{const _f=gundemHTML;gundemHTML=function(...a){const o=_f(...a);const i=o.indexOf('<div class="kart ekip">');const h=blokHTML();return i<0?o+h:o.slice(0,i)+h+o.slice(i)}}
{const _f=baglan;baglan=function(...a){const r=_f(...a);const P=$('pano');
  P.querySelectorAll('[data-blokkopar]').forEach(b=>b.onclick=()=>{const t=blokKopar(b.dataset.blokkopar);if(t)toast(t);panoCiz()});
  P.querySelectorAll('[data-bloksir]').forEach(x=>x.onclick=async()=>{const b=blokBul(x.dataset.bloksir);if(!b)return;const l=G.kisi[b.lider];
    if(await onay('Sırrıyla dağıt',`${l.ad} hakkındaki sırrı ortaklarına sızdırırsın. Blok dağılır; sır elinden çıkar; ${l.ad} sana kin duyar (ilişki −25) ve 18 ay blok kuramaz.`)){const t=blokSirla(b);if(t)toast(t)}panoCiz()});
  return r}}
