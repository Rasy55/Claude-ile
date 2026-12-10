/* =============== arayüz =============== */
const ICONS=/*ICONS*/{};
const ic=(n,c='ic')=>`<svg class="${c}" viewBox="0 0 512 512" aria-hidden="true">${ICONS[n]||''}</svg>`;
const $=id=>document.getElementById(id);
const U={sekme:'gundem'};
const KADIN=new Set(['brenna','ysolde','sabine','odile','maud','isolde']);
const SAC=['#2b1d14','#6b4428','#a8743a','#c9b07a','#8a8a8a','#3b2a20'];
const TEN=['#f0cfae','#d9a77f','#a8724c'];
const hsh=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))|0,7)>>>0;

/* portre: kim = kişi nesnesi | 'ben' | 'kral' | varis */
function portre(kim,r=26,ek=''){
  let id,renk,kadin,din=false,tac=false,sac,ten,sakal;
  if(kim==='ben'){const b=G.ben;id='ben';renk=b.renk;kadin=b.kadin;sac=b.sac??1;ten=b.ten??0;sakal=!kadin&&b.sakal}
  else if(kim==='kral'){id='kral';renk='#7a1f2b';kadin=/Kraliçe/.test(G.kral.ad);tac=true;sac=4;ten=0;sakal=!kadin}
  else{id=kim.id;renk=kim.hane&&HANELER[kim.hane]?HANELER[kim.hane].r:'#7a1f2b';kadin=KADIN.has(id);din=!!kim.din;tac=['edmund','maud','tobin'].includes(id);sac=kim.sac??hsh(id)%6;ten=hsh(id+'t')%3;sakal=!kadin&&hsh(id)%3===0&&(kim.yas||30)>25}
  const s=SAC[sac%6],t=TEN[ten%3],cid='pc'+id+Math.round(r);
  let o=`<defs><clipPath id="${cid}"><circle r="28"/></clipPath></defs><circle r="28" fill="${renk}" opacity=".35"/><g clip-path="url(#${cid})">`;
  o+=`<path d="M-26 34C-24 15-13 11 0 11S24 15 26 34Z" fill="${renk}"/><path d="M-6 11L0 19 6 11" fill="none" stroke="#0005" stroke-width="2"/>`;
  o+=`<rect x="-4" y="4" width="8" height="9" fill="${t}"/>`;
  if(kadin&&!din)o+=`<path d="M-12 -6C-14 6-12 14-9 16L9 16C12 14 14 6 12 -6Z" fill="${s}"/>`;
  o+=`<ellipse cy="-4" rx="9" ry="11" fill="${t}"/>`;
  o+=`<circle cx="-3.4" cy="-5" r="1.1" fill="#2a1d14"/><circle cx="3.4" cy="-5" r="1.1" fill="#2a1d14"/><path d="M-2.5 2.5Q0 4 2.5 2.5" stroke="#8a4b3a" stroke-width="1" fill="none"/>`;
  if(din)o+=`<path d="M-14 16C-15 0-12-16 0-17S15 0 14 16L9 16C10 4 8-8 0-8S-10 4-9 16Z" fill="#4a3f5c"/>`;
  else if(kadin)o+=`<path d="M-10-6C-10-15-5-17 0-17S10-15 10-6C7-12 3-12 0-11-3-12-7-12-10-6Z" fill="${s}"/>`;
  else o+=`<path d="M-9.5-5C-10-14-5-16 0-16S10-14 9.5-5C8-10 4-11 0-11S-8-10-9.5-5Z" fill="${s}"/>`;
  if(sakal)o+=`<path d="M-8 0C-8 9-4 12 0 12S8 9 8 0C6 4 3 5 0 5S-6 4-8 0Z" fill="${s}"/>`;
  if(tac)o+=`<path d="M-9-14L-9-21-5-17 0-23 5-17 9-21 9-14Z" fill="#e3b54a" stroke="#8a6a1c" stroke-width=".6"/>`;
  o+=`</g><circle r="28" fill="none" class="cerceve" stroke="${ek==='ben'?'#f0cf7e':'#00000066'}" stroke-width="${ek==='ben'?3:1.5}"/>`;
  return`<g transform="scale(${r/28})">${o}</g>`}
const portreKucuk=(kim,r=15)=>`<svg width="${r*2+2}" height="${r*2+2}" viewBox="${-r-1} ${-r-1} ${r*2+2} ${r*2+2}" aria-hidden="true">${portre(kim,r,kim==='ben'?'ben':'')}</svg>`;

/* konsey masası */
const YER={muhurdar:[392,122],hazinedar:[512,196],serdar:[432,300],gozcu:[168,300],kadi:[88,196],basrahip:[208,122]};
function masaCiz(){
  let o=`<svg viewBox="0 0 600 368" role="img" aria-label="Konsey masası: ${KOLTUKLAR.map(k=>KOLTUK[k].ad+' '+kimAd(G.koltuk[k]||'boş')).join(', ')}">
  <defs><radialGradient id="ah" cx="50%" cy="40%"><stop offset="0" stop-color="#6b4a2c"/><stop offset="1" stop-color="#3a2616"/></radialGradient>
  <linearGradient id="duvar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2232"/><stop offset="1" stop-color="#121621"/></linearGradient></defs>
  <rect width="600" height="368" fill="url(#duvar)"/>
  ${[150,450].map(x=>`<path d="M${x-26} 0h52v86l-26-14-26 14z" fill="#6e1c26"/><g transform="translate(${x-14} 22) scale(.055)" fill="#e3b54a">${ICONS.crown||''}</g>`).join('')}
  <path d="M262 98V26q38-26 76 0v72z" fill="#3b2a1c" stroke="#8a6a1c" stroke-width="2"/>
  <ellipse cx="300" cy="212" rx="186" ry="72" fill="#24180e"/><ellipse cx="300" cy="206" rx="182" ry="68" fill="url(#ah)" stroke="#a7843a" stroke-width="2.5"/>
  <ellipse cx="300" cy="206" rx="150" ry="50" fill="none" stroke="#00000040" stroke-width="2"/>
  <rect x="262" y="186" width="76" height="40" rx="3" fill="#d8c79a" transform="rotate(-4 300 206)"/><path d="M272 196h50M272 204h44M272 212h52" stroke="#7a6a48" stroke-width="1.4" transform="rotate(-4 300 206)"/>
  <circle cx="330" cy="222" r="6" fill="#9c2f2f"/>
  ${[[200,190],[400,190],[300,250]].map(([x,y])=>`<rect x="${x-3}" y="${y-14}" width="6" height="14" fill="#efe3c0"/><path d="M${x} ${y-22}q4 5 0 8q-4-3 0-8z" fill="#ffcf5a"/><circle cx="${x}" cy="${y-17}" r="10" fill="#ffcf5a" opacity=".12"/>`).join('')}`;
  o+=`<g class="koltuk" tabindex="0" data-kisi="kral" transform="translate(300 60)">${portre('kral',30)}</g><text x="300" y="106" text-anchor="middle" fill="#f0cf7e" font-size="13" font-family="Cormorant SC,serif">${esc(G.kral.ad)}</text>`;
  for(const k of KOLTUKLAR){const [x,y]=YER[k];const id=G.koltuk[k];
    const kim=id==='ben'?'ben':id?G.kisi[id]:null;
    o+=`<g class="koltuk" tabindex="0" data-kisi="${id||''}" transform="translate(${x} ${y})">`;
    o+=kim?portre(kim,27,id==='ben'?'ben':''):`<circle r="27" fill="#ffffff10" stroke="#ffffff30" stroke-dasharray="4 3"/>`;
    o+=`<circle cx="21" cy="-20" r="10" fill="#141824" stroke="#a7843a"/><g transform="translate(14 -27) scale(.027)" fill="#e3b54a">${ICONS[KOLTUK[k].i]||''}</g></g>`;
    o+=`<text x="${x}" y="${y+42}" text-anchor="middle" fill="#d9b25c" font-size="11.5" font-family="Cormorant SC,serif">${KOLTUK[k].ad}</text>`;
    o+=`<text x="${x}" y="${y+56}" text-anchor="middle" fill="${id==='ben'?'#f0cf7e':'#ece3cf'}" font-size="12.5" font-weight="${id==='ben'?700:400}">${esc(id==='ben'?G.ben.ad+' (sen)':kim?kim.ad:'boş')}</text>`}
  $('masa').innerHTML=o+'</svg>';
  for(const g of document.querySelectorAll('#masa .koltuk')){const f=()=>{const k=g.dataset.kisi;if(k)kisiGoster(k)};g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')f()}}
}

function ustCiz(){const b=G.ben;
  $('kim').innerHTML=`${portreKucuk('ben',17)}<div><b>${esc(b.ad)} ${esc(b.hane)}</b><small>${KOLTUK[b.koltuk]?KOLTUK[b.koltuk].ad:'Konsey dışı'}</small></div>`;
  $('tarih').textContent=`${tarih()} · ${MEVSIM(G.ay)}`;
  const D=[['two-coins','Altın',f0(b.altin)],['public-speaker','Nüfuz',f0(b.nufuz)],['throne-king','Kralın gözü',f0(b.goz)],['laurel-crown','Şöhret',f0(b.sohret)],['hidden','Şüphe',f0(b.suphe),b.suphe>=50]];
  $('deger').innerHTML=D.map(([i,n,v,u])=>`<span class="d${u?' uyari':''}" title="${n}">${ic(i)}<span class="lb">${n}</span> <b>${v}</b></span>`).join('');
  $('bitir').innerHTML=`Ayı bitir <span class="ep" aria-label="${b.ep} eylem puanı kaldı">${Array.from({length:benMuhurdar()?4:3},(_,i)=>`<i class="${i<b.ep?'v':''}"></i>`).join('')}</span>`}

function ozetCiz(){const d=G.diyar,h=hazineAkisi(),k=G.kral;
  $('ozet').innerHTML=`<div class="kart ozet"><div class="satir"><span class="lb">${ic('throne-king')} ${esc(k.ad)}, ${k.yas}</span><b>sağlık ${Math.round(k.saglik)}</b></div>${cubuk(k.saglik)}
   <div class="satir"><span class="lb">${ic('two-coins')} Hazine</span><b>${f0(d.hazine)} <small class="alt">(${h.net>=0?'+':''}${f0(h.net)}/ay)</small></b></div>
   <div class="satir"><span class="lb">${ic('pitchfork')} Huzur</span><b>${Math.round(d.huzur)}</b></div>
   ${G.savaslar.map(w=>`<div class="satir"><span class="lb">${ic('crossed-swords')} ${G.komsu[w.dusman].k}</span><b>cephe ${w.cephe>0?'+':''}${Math.round(w.cephe)}</b></div>`).join('')||'<div class="satir"><span class="lb">'+ic('dove')+' Savaş yok</span></div>'}
   ${G.varisler.find(v=>v.sag)?`<div class="satir"><span class="lb">${ic('crown')} Sıradaki varis</span><b>${esc(varis().ad)}</b></div>`:''}</div>`}
function ciz(){if(!G)return;ustCiz();masaCiz();ozetCiz();panoCiz()}
function panoCiz(){
  for(const b of document.querySelectorAll('#sekme button')){b.classList.toggle('on',b.dataset.s===U.sekme);b.setAttribute('aria-selected',b.dataset.s===U.sekme)}
  $('pano').innerHTML=({gundem:gundemHTML,eylem:eylemHTML,diyar:diyarHTML,sir:sirHTML,gunluk:gunlukHTML})[U.sekme]();
  baglan()}

/* ---- gündem ---- */
function gundemHTML(){
  if(!G.gundem.length)return`<div class="kart"><h3>${ic('wax-seal')} Gündem boş</h3><p class="alt">Bu ay kimse önerge getirmedi. Sen bir önerge verebilirsin.</p>${onergeDugme()}</div>`;
  return G.gundem.map(onergeHTML).join('')+`<div class="kart">${onergeDugme()}<p class="alt" style="margin:6px 0 0">Oylama ay sonunda yapılır. Çoğunluk geçirir; eşitlikte Mühürdar'ın oyu belirler.</p></div>`}
function onergeDugme(){const ok=G.bayrak.onerdi!==G.ay&&G.ben.nufuz>=2;
  return`<button data-onergever ${ok?'':'disabled'}>${ic('quill-ink')} Önerge ver (2 nüfuz)</button>${G.bayrak.onerdi===G.ay?' <span class="alt">Bu ay önerge verdin.</span>':''}`}
function onergeHTML(m){const say={evet:0,hayır:0,kararsız:0};
  const satirlar=uyeler().filter(id=>id!=='ben'&&id!==m.oneren&&!(m.tip==='suclama'&&m.h===id)).map(id=>{const p=G.kisi[id];const e=egilim(id,m),ea=egilimAd(e);say[ea]++;
    const lob=m.sir[id]?'<span class="etiket">baskı altında</span>':m.lobi[id]!=null?`<span class="etiket">${m.lobi[id]?'ikna edildi':'ikna olmadı'}</span>`:
      `<button class="kucuk" data-ikna="${m.id}|${id}" ${m.oyum&&G.ben.nufuz>=2?'':'disabled'} title="2 nüfuz">İkna %${Math.round(kis(.45+p.iliski/200-(p.zeka-50)/250+(benMuhurdar()?.1:0),.1,.9)*100)}</button>`+
      (G.ben.sirlar.some(s=>s.kim===id)?`<button class="kucuk" data-sir="${m.id}|${id}" ${m.oyum?'':'disabled'}>${ic('key')} Sır</button>`:'')+
      `<button class="kucuk" data-soz="${m.id}|${id}" ${m.oyum?'':'disabled'}>Söz ver</button>`;
    return`<div class="uye">${portreKucuk(p)}<div class="ad">${esc(p.ad)}<small>${koltukAd(id)} · ilişki ${Math.round(p.iliski)}${G.ben.koltuk==='gozcu'?` · eğilim ${Math.round(e)}`:''}</small></div><div class="lobi"><span class="egilim ${ea}">${ea==='evet'?'✓ ':ea==='hayır'?'✗ ':'? '}${ea}</span>${lob}</div></div>`}).join('');
  const kimOn=m.oneren==='ben'?'Senin önergen':m.oneren==='kral'?`${G.kral.ad} önerdi`:`${esc(kimAd(m.oneren))} önerdi`;
  return`<div class="kart onerge ${m.oneren==='ben'?'benim':''}"><h3>${ic(m.tip==='suclama'?'scales':m.tip.startsWith('savas')||m.tip==='asker'||m.tip==='strateji'?'crossed-swords':'scroll-unfurled')} ${esc(onBaslik(m))}</h3>
    <div class="oneren">${m.oneren==='kral'?portreKucuk('kral',11):m.oneren==='ben'?portreKucuk('ben',11):portreKucuk(G.kisi[m.oneren],11)} ${kimOn}${ONERGE[m.tip].kral===-1?' · <span class="etiket">kral karşı çıkabilir</span>':''}</div>
    <div>${esc(onDetay(m))}</div>
    <div class="uyeler">${satirlar}</div>
    <div class="oy"><b>Senin oyun:</b>${m.tip==='suclama'&&m.h==='ben'?' <span class="alt">Kendi azlinde hayır oyu verirsin.</span>':['evet','hayir','cekimser'].map(o=>`<button class="kucuk ${(m.oyum||'cekimser')===o?'sec':''}" data-oy="${m.id}|${o}">${{evet:'Evet',hayir:'Hayır',cekimser:'Çekimser'}[o]}</button>`).join('')}
    <span class="alt">Tahmin: ${say.evet} evet · ${say.kararsız} kararsız · ${say.hayır} hayır</span></div></div>`}

/* ---- eylemler ---- */
function eylemHTML(){const b=G.ben;const s=darbeSartlari();
  const liste=eylemler().map(e=>{const ok=b.ep>0&&(!e.uygun||e.hedef||e.uygun());return`<button class="eylem ${e.koltuk?'koltuk':''}" data-eylem="${e.id}" ${ok?'':'disabled'}>${ic(e.i)}<div><b>${e.ad}${e.koltuk?' <span class="etiket">'+KOLTUK[e.koltuk].ad+'</span>':''}</b><span>${e.d}</span></div></button>`}).join('');
  const bos=KOLTUKLAR.filter(k=>k!==b.koltuk);
  return`<div class="kart"><h3>${ic('hourglass')} Bu ay ${b.ep} eylem puanın var</h3><p class="alt">Her eylem 1 puan. Koltuğuna özgü eylemler altın çerçeveli.</p></div>
  <div class="izgara">${liste}</div>
  <div class="kart"><h3>${ic('wax-seal')} Koltuğa göz dik</h3><p class="alt">Bir koltuk boşalırsa kral seni de düşünsün. Mühürdarlık için herkes zaten aday sayılır. Seçim: <b>${G.bayrak.aday?KOLTUK[G.bayrak.aday].ad:'yok'}</b></p>
   <div class="oy">${bos.map(k=>`<button class="kucuk ${G.bayrak.aday===k?'sec':''}" data-aday="${k}">${KOLTUK[k].ad}</button>`).join('')}</div></div>
  <div class="kart"><h3>${ic('crown')} Darbe</h3><p class="alt">Tahtı zorla almak. Başarırsan taç senin; başaramazsan zindan.</p>
   <ul class="sartlar">${[[s.sohret,'Şöhret en az 60'],[s.ordu,'Ordunun sadakati en az 50 (Serdar için 35)'],[s.haneler,`En az iki hanenin desteği 55+ (${s.hn}/2)`],[s.altin,'300 altın']].map(([v,t])=>`<li>${v?'✓':'✗'} ${t}</li>`).join('')}</ul>
   <button data-darbe ${s.sohret&&s.ordu&&s.haneler&&s.altin?'':'disabled'}>Darbeyi başlat (şans %${Math.round(darbeSans()*100)})</button></div>`}

/* ---- krallık ---- */
const cubuk=(v,m=100,c='')=>`<div class="cubuk ${c}"><i style="width:${kis(v/m*100,0,100)}%"></i></div>`;
function diyarHTML(){const d=G.diyar,h=hazineAkisi(),k=G.kral;
  const st=[['Hazine',`${f0(d.hazine)} (${h.net>=0?'+':''}${f0(h.net)}/ay)`],...(d.hazine>1000?[['Saray masrafı',`${f0((d.hazine-1000)*.1)}/ay`]]:[]),['Saltmere borcu',f0(d.borc)],['Ordu gücü',f0(d.ordu)],['Vergi','%'+Math.round(d.vergi*100)],['Sınır kaleleri',d.kale+'/3']];
  let o=`<div class="kart"><h3>${ic('castle')} Valdren</h3><div class="tablo">${st.map(([a,b])=>`<div class="satir"><span class="lb">${a}</span><b>${b}</b></div>`).join('')}
    <div class="satir"><span class="lb">Huzur</span><b>${Math.round(d.huzur)}</b></div>${cubuk(d.huzur)}<div class="satir"><span class="lb">İnanç</span><b>${Math.round(d.inanc)}</b></div>${cubuk(d.inanc)}</div></div>`;
  o+=`<div class="kart"><h3>${ic('throne-king')} Hanedan</h3><div class="uye">${portreKucuk('kral')}<div class="ad">${esc(k.ad)}<small>${k.yas} yaşında · sağlık ${Math.round(k.saglik)}</small></div><div>${cubuk(k.saglik)}</div></div>
    ${G.varisler.map((v,i)=>`<div class="uye">${portreKucuk(v)}<div class="ad">${esc(v.ad)}${v.sag?'':' (öldü)'}<small>${v.yas} yaşında · ${esc(v.huy)} · sana ilişkisi ${Math.round(v.iliski)}</small></div><div>${G.ben.destek===v.id?'<span class="etiket">desteklediğin</span>':''}${v.sag&&i===G.varisler.findIndex(x=>x.sag)?' <span class="etiket">sıradaki</span>':''}</div></div>`).join('')}</div>`;
  if(G.savaslar.length)o+=G.savaslar.map(w=>{const kom=G.komsu[w.dusman];const c=w.cephe;
    return`<div class="kart"><h3>${ic('crossed-swords')} ${kom.ad} ile savaş</h3><div class="satir"><span class="lb">Cephe</span><b>${c>0?'+':''}${Math.round(c)}</b></div>
    <div class="cubuk cephe ${c<0?'kotu':''}"><i style="left:${c<0?50+c/2:50}%;width:${Math.abs(c)/2}%"></i></div>
    <div class="satir"><span class="lb">Strateji</span><b>${STRAT[w.strat].ad}</b></div><div class="satir"><span class="lb">Komutan</span><b>${esc(kimAd(w.komutan||'—'))}</b></div>
    <div class="satir"><span class="lb">Ödenek</span><b>${['az','olağan','bol'][w.odenek]}</b></div><div class="satir"><span class="lb">Düşman ordusu</span><b>≈${f0(kom.ordu)}</b></div>
    <p class="alt">Strateji ve barış konsey önergesiyle değişir. ${G.ben.koltuk==='serdar'?'Serdar olarak ödeneği ve komutayı Eylemler\'den yönetirsin.':''}</p></div>`}).join('');
  o+=`<div class="kart"><h3>${ic('world')} Komşular</h3>${Object.values(G.komsu).map(kk=>`<div class="satir"><span>${ic(kk.i)} ${kk.ad}</span><b>${kk.iliski>20?'dost':kk.iliski>-20?'soğuk':kk.iliski>-55?'düşmanca':'savaşa hazır'} (${Math.round(kk.iliski)})</b></div><div class="alt">Ordu ≈${f0(kk.ordu)} · ${kk.d}</div>`).join('')}</div>`;
  o+=`<div class="kart"><h3>${ic('family-tree')} Büyük haneler</h3>${Object.values(G.haneler).map(hh=>`<div class="satir"><span>${ic(hh.i)} ${hh.ad}</span><span class="alt">tahta sadakat ${Math.round(hh.sadakat)} · sana destek <b>${Math.round(hh.destek)}</b></span></div>`).join('')}</div>`;
  return o}

/* ---- sırlar ---- */
function sirHTML(){const b=G.ben;
  const ben=b.sirlar.length?b.sirlar.map(s=>{const p=G.kisi[s.kim];return`<div class="uye">${portreKucuk(p)}<div class="ad">${esc(p.ad)}: ${SIR[s.tur].ad}<small>${esc(p.ad)} ${SIR[s.tur].d}. Güç ${SIR[s.tur].g}/3</small></div><div></div></div>`}).join(''):'<p class="alt">Henüz kimsenin sırrını bilmiyorsun. Eylemler\'den “Sır ara”yı dene.</p>';
  const avci=Object.values(G.kisi).filter(p=>p.sag&&p.sirOyuncu>0);
  const tehdit=b.koltuk==='gozcu'?(avci.length?avci.map(p=>`<li>${esc(p.ad)}: hakkında ${p.sirOyuncu} şey biliyor.</li>`).join(''):'<li>Kimse seni kurcalamıyor.</li>'):(avci.length?`<li>Sarayda biri senin hakkında bilgi topluyor${b.suphe>40?'; şüpheler artıyor':''}.</li>`:'<li>Bildiğin kadarıyla kimse seni kurcalamıyor.</li>');
  return`<div class="kart"><h3>${ic('key')} Bildiğin sırlar</h3><p class="alt">Bir sır oylamada kesin oy kazandırır ya da azil önergesinde kanıt olur. Kullanınca biter ve kin doğurur.</p><div class="uyeler">${ben}</div></div>
  <div class="kart"><h3>${ic('hidden')} Sana karşı</h3><ul>${tehdit}</ul><p class="alt">Şüphe ${Math.round(b.suphe)}/100. 60'ı geçerse soruşturma açılır, 100'de tutuklanırsın.</p></div>`}
function gunlukHTML(){return`<div class="kart"><h3>${ic('open-book')} Günlük</h3><ul class="gunluk">${G.log.slice(0,80).map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`}

/* ---- bağlama ---- */
const mbul=id=>G.gundem.find(m=>m.id===id);
function baglan(){const P=$('pano');
  P.querySelectorAll('[data-oy]').forEach(b=>b.onclick=()=>{const [id,o]=b.dataset.oy.split('|');const m=mbul(id);m.oyum=o==='cekimser'?null:o;panoCiz()});
  P.querySelectorAll('[data-ikna]').forEach(b=>b.onclick=()=>{const [id,k]=b.dataset.ikna.split('|');const r=ikna(mbul(id),k);toast(r?`${G.kisi[k].ad} ikna oldu.`:`${G.kisi[k].ad} ikna olmadı.`);ciz()});
  P.querySelectorAll('[data-sir]').forEach(b=>b.onclick=async()=>{const [id,k]=b.dataset.sir.split('|');const ok=await onay('Sırrı kullan',`${G.kisi[k].ad} bu oylamada senin gibi oy verecek; ama sır elinden çıkar, ilişki −25 ve kin doğar.`);if(ok){sirKullan(mbul(id),k);toast(`${G.kisi[k].ad} baskı altında.`);ciz()}});
  P.querySelectorAll('[data-soz]').forEach(b=>b.onclick=()=>{const [id,k]=b.dataset.soz.split('|');sozVer(mbul(id),k);toast(`${G.kisi[k].ad} sözünü aldı; birkaç ay içinde karşılığını isteyecek.`);panoCiz()});
  const ov=P.querySelector('[data-onergever]');if(ov)ov.onclick=onergeSec;
  P.querySelectorAll('[data-eylem]').forEach(b=>b.onclick=()=>eylemBaslat(b.dataset.eylem));
  P.querySelectorAll('[data-aday]').forEach(b=>b.onclick=()=>{G.bayrak.aday=G.bayrak.aday===b.dataset.aday?null:b.dataset.aday;panoCiz()});
  const db=P.querySelector('[data-darbe]');if(db)db.onclick=async()=>{if(await onay('Darbe','Geri dönüşü yok. Başarısız olursan oyun biter.')){darbe();sonaBak()}};
}

/* ---- pencereler ---- */
let _dlgCoz=null;
function dlg(html){$('dlgIc').innerHTML=html;$('dlgOv').classList.add('on');const f=$('dlgIc').querySelector('button:not(:disabled)');if(f)f.focus()}
function kapat(){$('dlgOv').classList.remove('on');$('dlgIc').innerHTML=''}
function onay(b,m){return new Promise(res=>{dlg(`<h2>${esc(b)}</h2><p>${esc(m)}</p><div class="oy"><button class="ana" data-e>Evet</button><button data-h>Vazgeç</button></div>`);
  $('dlgIc').querySelector('[data-e]').onclick=()=>{kapat();res(true)};$('dlgIc').querySelector('[data-h]').onclick=()=>{kapat();res(false)}})}
function bilgi(b,html,dugme='Tamam'){return new Promise(res=>{dlg(`<h2>${b}</h2>${html}<div class="oy"><button class="ana" data-t>${dugme}</button></div>`);$('dlgIc').querySelector('[data-t]').onclick=()=>{kapat();res()}})}
/* olay penceresi: o={b,i,m,s:[{t,d,ok,f}]} */
function sor(o){return new Promise(res=>{
  const s=o.s.map((x,i)=>({...x,dis:x.ok&&!x.ok()}));if(s.every(x=>x.dis))s[s.length-1].dis=false;
  dlg(`<h2>${esc(o.b)}</h2><div class="olayBas">${ic(o.i,'ic buyuk')}<p>${esc(o.m)}</p></div>${s.map((x,i)=>`<button class="secenek" data-i="${i}" ${x.dis?'disabled':''}><b>${esc(x.t)}</b>${x.d?`<span>${esc(x.d)}</span>`:''}</button>`).join('')}`);
  $('dlgIc').querySelectorAll('[data-i]').forEach(b=>b.onclick=async()=>{const r=s[+b.dataset.i].f();gunluk(`${o.b}: ${r}`);await bilgi(esc(o.b),`<p>${esc(r)}</p>`);res(r)})})}
function toast(s){const T=$('toast');while(T.children.length>=2)T.firstChild.remove();const d=document.createElement('div');d.textContent=s;T.appendChild(d);setTimeout(()=>d.remove(),3000)}

function secListe(baslik,ogeler){return new Promise(res=>{
  dlg(`<h2>${esc(baslik)}</h2>${ogeler.map((x,i)=>`<button class="secenek" data-i="${i}" ${x.dis?'disabled':''}>${x.html}</button>`).join('')}<div class="oy"><button data-v>Vazgeç</button></div>`);
  $('dlgIc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{kapat();res(ogeler[+b.dataset.i].v)});$('dlgIc').querySelector('[data-v]').onclick=()=>{kapat();res(null)}})}

async function onergeSec(){const L=verilebilir();
  if(!L.length){toast('Koltuğunun yetkisiyle şu an verebileceğin bir önerge yok.');return}
  const v=await secListe('Önerge ver',L.map(m=>({v:m,html:`<b>${esc(ONERGE[m.tip].b(m))}</b><span>${esc(ONERGE[m.tip].d(m))}${m.tip==='suclama'&&!m.kanit?' (Kanıtsız; Kadı davası hazırladıysa güçlenir.)':''}</span>`})));
  if(v){const m=onergeVer(v);if(m){toast('Önergen gündemde.');ciz()}}}

async function eylemBaslat(id){const e=EYLEM[id];let h=null;
  if(e.hedef==='kisi'){const L=konseyKisileri();h=await secListe(e.ad,L.map(p=>({v:p.id,dis:e.uygun&&!e.uygun(p),html:`<b>${esc(p.ad)}</b><span>${koltukAd(p.id)} · ilişki ${Math.round(p.iliski)}${e.sans?` · başarı %${Math.round(e.sans(p)*100)}`:''}${id==='sirAra'&&!p.sirAday.length?' · bulunacak sır kalmadı':''}</span>`})));if(!h)return}
  if(e.hedef==='hane'){h=await secListe(e.ad,Object.entries(G.haneler).map(([k,x])=>({v:k,html:`<b>${x.ad}</b><span>${x.d} Sana destek ${Math.round(x.destek)}</span>`})));if(!h)return}
  if(e.hedef==='varis'){h=await secListe(e.ad,G.varisler.filter(v=>v.sag).map(v=>({v:v.id,html:`<b>${esc(v.ad)}</b><span>${v.yas} yaşında · ${esc(v.huy)}</span>`})));if(!h)return}
  const r=eylemYap(id,h);if(r)toast(r);ciz()}

function kisiGoster(id){
  if(id==='kral'){bilgi(esc(G.kral.ad),`<div class="olayBas">${portreKucuk('kral',30)}<p>${G.kral.yas} yaşında. Sağlığı ${Math.round(G.kral.saglik)}/100. Sana bakışı: kralın gözü ${Math.round(G.ben.goz)}.</p></div>`);return}
  if(id==='ben'){const b=G.ben;bilgi(`${esc(b.ad)} ${esc(b.hane)}`,`<div class="olayBas">${portreKucuk('ben',30)}<p>${KOLTUK[b.koltuk].ad}. ${KOLTUK[b.koltuk].d}<br>Ordunun sana sadakati ${b.orduSad}. Hane askerin ${b.asker}.</p></div>`);return}
  const p=G.kisi[id];if(!p)return;const sz=v=>v>70?'çok yüksek':v>55?'yüksek':v>40?'orta':'düşük';
  const sr=G.ben.sirlar.filter(s=>s.kim===id).map(s=>SIR[s.tur].ad).join(', ');
  bilgi(esc(p.ad),`<div class="olayBas">${portreKucuk(p,30)}<div><b>${koltukAd(id)||'Konsey dışı'}</b> · ${HANELER[p.hane].ad} hanesi · ${p.yas} yaşında<br>${HIZIP[p.hizip].ad}<br><span class="alt">Hırs ${sz(p.hirs)} · krala sadakat ${sz(p.sadakat)} · açgözlülük ${sz(p.acgoz)} · zekâ ${sz(p.zeka)}</span></div></div>
   <div class="satir"><span class="lb">Sana ilişkisi</span><b>${Math.round(p.iliski)}</b></div>${p.kin>10?`<div class="satir"><span class="lb">Kin</span><b>${Math.round(p.kin)}</b></div>`:''}
   <div class="satir"><span class="lb">Rakibi</span><b>${p.rakip?esc(kimAd(p.rakip)):'—'}</b></div>${sr?`<div class="satir"><span class="lb">Bildiğin sırlar</span><b>${sr}</b></div>`:''}`)}

/* ---- ay sonu ---- */
let _mesgul=false;
async function ayiBitir(){if(_mesgul||!G||G.son)return;_mesgul=true;
  try{const rapor=aySonu();const olaylar=G.son?[]:olaySec();
    ciz();
    await bilgi(`${tarih()} başladı`,`<ul class="rapor">${rapor.map(s=>`<li>${esc(s)}</li>`).join('')||'<li>Sakin bir ay.</li>'}</ul>`);
    if(G.bayrak.terfi){const k=G.bayrak.terfi;G.bayrak.terfi=null;await bilgi('Yükseliş!',`<div class="olayBas">${ic(KOLTUK[k].i,'ic buyuk')}<p>Kral seni <b>${KOLTUK[k].ad}</b> olarak atadı. ${KOLTUK[k].d}</p></div>`)}
    for(const o of olaylar){if(G.son)break;await sor(o)}
    sonKontrol([]);kaydet();ciz();sonaBak()}finally{_mesgul=false}}
function sonaBak(){if(!G.son)return;const s=G.son;const iyi=['tac','naip','yapici','hizmet'].includes(s.tur);
  try{localStorage.removeItem(KAYIT)}catch(e){}
  dlg(`<div class="son"><h2>${esc(s.baslik)}</h2>${ic(iyi?'crown':'skull-crossed-bones','ic buyuk')}<p>${esc(s.m)}</p><p class="alt">${tarih()} · ${G.ay} ay sürdü</p><div class="puan">${f0(puan())} puan</div><div class="oy" style="justify-content:center"><button class="ana" data-yeni>Yeni oyun</button></div></div>`);
  $('dlgIc').querySelector('[data-yeni]').onclick=()=>{kapat();girisGoster()}}

/* ---- giriş ---- */
const GI={ad:'Rowan',hane:'Merrow',renk:RENKLER[0],arma:ARMALAR[0],koltuk:'hazinedar',kadin:false};
function girisGoster(){const kayit=yukle();
  $('girisIc').innerHTML=`<div class="giris"><h1>Taç ve Gölge</h1><p class="slogan">Valdren Krallığı'nın konsey masasında bir koltuk. Gerisi senin elinde.</p>
  <p>Yaşlı Kral Aldric III'ün sağlığı bozuluyor, varisler birbirine benzemiyor, güneyde Carrow ordusu bekliyor. Konseye giren küçük bir hanenin reisisin. Oylar, sırlar ve savaşlarla yüksel. Belki Mühürdar, belki naip, belki de kral olursun.</p>
  ${kayit?`<div class="oy" style="margin:10px 0"><button class="ana" data-devam>Devam et: ${esc(kayit.ben.ad)}, ${tarih(kayit.ay)}</button></div>`:''}
  <h3 style="margin-top:12px">Hanen</h3>
  <div class="form"><label>Adın<input id="gAd" maxlength="18" value="${esc(GI.ad)}"></label><label>Hanenin adı<input id="gHane" maxlength="18" value="${esc(GI.hane)}"></label>
   <label>Portre<span class="oy" style="margin:0"><button class="kucuk ${GI.kadin?'':'sec'}" data-cins="0">Erkek</button><button class="kucuk ${GI.kadin?'sec':''}" data-cins="1">Kadın</button></span></label></div>
  <div class="satir" style="margin-top:8px"><span class="lb">Renk</span><div class="renkler">${RENKLER.map(r=>`<button aria-label="renk ${r}" style="background:${r}" class="${GI.renk===r?'sec':''}" data-renk="${r}"></button>`).join('')}</div></div>
  <h3 style="margin-top:12px">Koltuğun</h3><div class="koltukSec">${KOLTUKLAR.slice(1).map(k=>`<button data-koltuk="${k}" class="${GI.koltuk===k?'sec':''}"><b>${ic(KOLTUK[k].i)} ${KOLTUK[k].ad}</b><small>${KOLTUK[k].oyna}</small></button>`).join('')}</div>
  <p class="alt">${KOLTUK[GI.koltuk].d}</p>
  <div class="oy" style="justify-content:center;margin-top:12px"><button class="ana" data-basla>Konseye gir</button></div></div>`;
  $('giris').classList.add('on');
  const I=$('girisIc');const tut=()=>{GI.ad=$('gAd').value.trim()||'Rowan';GI.hane=$('gHane').value.trim()||'Merrow'};
  I.querySelectorAll('[data-koltuk]').forEach(b=>b.onclick=()=>{tut();GI.koltuk=b.dataset.koltuk;girisGoster()});
  I.querySelectorAll('[data-renk]').forEach(b=>b.onclick=()=>{tut();GI.renk=b.dataset.renk;girisGoster()});
  I.querySelectorAll('[data-cins]').forEach(b=>b.onclick=()=>{tut();GI.kadin=b.dataset.cins==='1';girisGoster()});
  const dv=I.querySelector('[data-devam]');if(dv)dv.onclick=()=>{G=kayit;$('giris').classList.remove('on');ciz()};
  I.querySelector('[data-basla]').onclick=()=>{tut();const t=new URLSearchParams(location.search).get('tohum');
    yeniOyun({...GI,tohum:t?+t:undefined});G.ben.kadin=GI.kadin;G.ben.sac=GI.kadin?3:1;G.ben.sakal=!GI.kadin;$('giris').classList.remove('on');U.sekme='gundem';ciz();kaydet();
    bilgi('İlk oturum',`<p>Masanın başında kral, çevresinde altı koltuk. Sen <b>${KOLTUK[G.ben.koltuk].ad}</b> koltuğundasın.</p><ul class="rapor"><li><b>Gündem:</b> önergelere oyunu ver, üyeleri ikna et.</li><li><b>Eylemler:</b> her ay ${G.ben.ep} eylem puanın var: görüş, sır ara, kralla konuş.</li><li><b>Ayı bitir:</b> oylama yapılır, dünya ilerler.</li></ul><p class="alt">Bir portreye dokunursan o kişiyi tanırsın.</p>`)}}

document.querySelectorAll('#sekme button').forEach(b=>b.onclick=()=>{U.sekme=b.dataset.s;panoCiz()});
$('bitir').onclick=ayiBitir;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('dlgOv').classList.contains('on')){const v=$('dlgIc').querySelector('[data-v],[data-h]');if(v)v.click()}});
globalThis.__K={get G(){return G},set G(g){G=g},ayiBitir,aySonu,olaySec,ciz};
girisGoster();
