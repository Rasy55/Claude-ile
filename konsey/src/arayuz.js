/* =============== arayüz =============== */
const ICONS=/*ICONS*/{};
const ic=(n,c='ic')=>`<svg class="${c}" viewBox="0 0 512 512" aria-hidden="true">${ICONS[n]||''}</svg>`;
const $=id=>document.getElementById(id);
const U={sekme:'gundem'};

/* konsey masası */
/* konsey salonu çizimi: salon.js */
/* kapalı seçenek: neden kapalı olduğunu söyle (altın yetmiyorsa) */
function secenekNeden(x){if(x.dis){const m=/(\d+) altın\)/.exec(x.t);if(m&&G.ben.altin<+m[1])x.d=(x.d?x.d+' ':'')+`Altının yetmiyor (sende ${Math.floor(G.ben.altin)}).`}return x}
function ustCiz(){const b=G.ben;
  $('kim').innerHTML=`${portreKucuk('ben',17)}<div><b>${esc(b.ad)} ${esc(b.hane)}</b><small>${KOLTUK[b.koltuk]?KOLTUK[b.koltuk].ad:'Konsey dışı'}</small></div>`;
  $('tarih').textContent=`${tarih()} · ${MEVSIM(G.ay)}`;
  const D=[['two-coins','Altın',f0(b.altin)],['public-speaker','Nüfuz',f0(b.nufuz)],['throne-king','Kralın gözü',f0(b.goz)],['laurel-crown','Şöhret',f0(b.sohret)],['hidden','Şüphe',f0(b.suphe),b.suphe>=50]];
  $('deger').innerHTML=D.map(([i,n,v,u])=>`<span class="d${u?' uyari':''}" title="${n}">${ic(i)}<span class="lb">${n}</span> <b>${v}</b></span>`).join('');
  $('bitir').innerHTML=`Ayı bitir <span class="ep" aria-label="${b.ep} eylem puanı kaldı">${Array.from({length:benMuhurdar()?4:3},(_,i)=>`<i class="${i<b.ep?'v':''}"></i>`).join('')}</span>`}

function ozetCiz(){const d=G.diyar,h=hazineAkisi(),k=G.kral;
  $('ozet').innerHTML=`<div class="kart ozet"><div class="satir"><span class="lb">${ic('throne-king')} ${esc(k.ad)}, ${k.yas} yaşında</span> <b>sağlık ${Math.round(k.saglik)}</b></div>${cubuk(k.saglik)}
   <div class="satir"><span class="lb">${ic('two-coins')} Hazine</span><b>${f0(d.hazine)} <small class="alt">(${h.net>=0?'+':''}${f0(h.net)}/ay)</small></b></div>
   <div class="satir"><span class="lb">${ic('pitchfork')} Huzur</span><b>${Math.round(d.huzur)}</b></div>
   ${G.savaslar.map(w=>`<div class="satir"><span class="lb">${ic('crossed-swords')} ${G.komsu[w.dusman].k}</span><b>cephe ${w.cephe>0?'+':''}${Math.round(w.cephe)}</b></div>`).join('')||'<div class="satir"><span class="lb">'+ic('dove')+' Savaş yok</span></div>'}
   ${G.varisler.find(v=>v.sag)?`<div class="satir"><span class="lb">${ic('crown')} Sıradaki varis</span><b>${esc(varis().ad)}</b></div>`:''}</div>`}
function ciz(){if(!G)return;ustCiz();masaCiz();ozetCiz();panoCiz()}
function panoCiz(){
  for(const b of document.querySelectorAll('#sekme button')){b.classList.toggle('on',b.dataset.s===U.sekme);b.setAttribute('aria-selected',b.dataset.s===U.sekme)}
  $('pano').innerHTML=({gundem:gundemHTML,eylem:eylemHTML,diyar:diyarHTML,krallik:krallikHTML,sir:sirHTML,gunluk:gunlukHTML})[U.sekme]();
  baglan()}

/* ---- gündem ---- */
function gundemHTML(){
  if(!G.gundem.length)return`<div class="kart"><h3>${ic('wax-seal')} Gündem boş</h3><p class="alt">Bu ay kimse önerge getirmedi. Sen bir önerge verebilirsin.</p>${onergeDugme()}</div>`;
  return G.gundem.map(onergeHTML).join('')+`<div class="kart">${onergeDugme()}<p class="alt" style="margin:6px 0 0">Oylama ay sonunda yapılır. Çoğunluk geçirir; eşitlikte Mühürdar'ın oyu belirler; azil önergelerinde eşitlik sanığın lehinedir.</p></div>`}
function onergeDugme(){const ok=G.bayrak.onerdi!==G.ay&&G.ben.nufuz>=2;
  return`<button data-onergever ${ok?'':'disabled'}>${ic('quill-ink')} Önerge ver (2 nüfuz)</button>${G.bayrak.onerdi===G.ay?' <span class="alt">Bu ay önerge verdin.</span>':''}`}
function onergeHTML(m){if(m.tip==='suclama'&&m.h==='ben')m.oyum='hayir';const say={evet:0,hayır:0,kararsız:0};
  const satirlar=uyeler().filter(id=>id!=='ben'&&id!==m.oneren&&!(m.tip==='suclama'&&m.h===id)).map(id=>{const p=G.kisi[id];const e=egilim(id,m),ea=egilimAd(e);say[ea]++;
    const sozBtn=`<button class="kucuk" data-soz="${m.id}|${id}" title="Oyu sana döner; 3–6 ay sonra 80 altın ister." ${m.oyum?'':'disabled'} aria-label="Söz ver, 80 altın">Söz <span class="bedel">80${ic('two-coins')}</span></button>`;
    const sirBtn=G.ben.sirlar.some(s=>s.kim===id)?`<button class="kucuk" data-sir="${m.id}|${id}" ${m.oyum?'':'disabled'}>${ic('key')} Sır</button>`:'';
    const yanimda=m.oyum&&((m.oyum==='evet'&&ea==='evet')||(m.oyum==='hayir'&&ea==='hayır'));
    const lob=m.sir[id]?'<span class="etiket">baskı altında</span>':m.lobi[id]!=null?`<span class="etiket">${m.lobi[id]?'ikna edildi':'ikna olmadı'}</span>`+(m.lobi[id]?'':sirBtn+sozBtn):
      yanimda&&m.lobi[id]==null?'<span class="etiket">zaten seninle</span>':
      `<button class="kucuk" data-ikna="${m.id}|${id}" ${m.oyum&&G.ben.nufuz>=2?'':'disabled'} title="2 nüfuz harcar">İkna %${Math.round(iknaSans(id)*100)} <span class="bedel" aria-label="2 nüfuz">2${ic('public-speaker')}</span></button>`+
      (G.ben.sirlar.some(s=>s.kim===id)?`<button class="kucuk" data-sir="${m.id}|${id}" ${m.oyum?'':'disabled'}>${ic('key')} Sır</button>`:'')+
      sozBtn;
    return`<div class="uye">${portreKucuk(p)}<div class="ad">${esc(p.ad)}<small>${koltukAd(id)} · ilişki ${Math.round(p.iliski)}${G.ben.koltuk==='gozcu'?` · eğilim ${Math.round(e)}`:''}</small></div><div class="lobi"><span class="egilim ${ea}">${ea==='evet'?'✓ ':ea==='hayır'?'✗ ':'? '}${ea}</span>${lob}</div></div>`}).join('');
  const kimOn=m.oneren==='ben'?'Senin önergen':m.oneren==='kral'?`${G.kral.ad} önerdi`:`${esc(kimAd(m.oneren))} önerdi`;
  const mr=m.oneren==='ben'?G.ben.renk:m.oneren==='kral'?'#7a1f2b':(HANELER[(G.kisi[m.oneren]||{}).hane]||{}).r||'#7a1f2b';
  const karsi=m.tip==='suclama'&&m.h==='ben';
  return`<div class="kart onerge ${m.oneren==='ben'?'benim':''}${karsi?' sanaKarsi':''}">${karsi?'<div class="karsiSerit">⚠ Sana karşı: bu önerge geçerse koltuğunu kaybedersin</div>':''}<span class="onMuhur" style="--r:${mr}" aria-hidden="true"></span><h3>${ic(m.tip==='suclama'?'scales':m.tip.startsWith('savas')||m.tip==='asker'||m.tip==='strateji'?'crossed-swords':'scroll-unfurled')} ${esc(onBaslik(m))}</h3>
    <div class="oneren">${m.oneren==='kral'?portreKucuk('kral',11):m.oneren==='ben'?portreKucuk('ben',11):portreKucuk(G.kisi[m.oneren],11)} ${kimOn}${ONERGE[m.tip].kral===-1?(f=>` · <span class="etiket" title="Kral bu karara karşı. Geçse bile, evet ile hayır arasındaki fark bu kadar ya da azsa veto eder.">${f<0?'kral veto etmez':`fark ${f} ya da azsa kral veto eder`}</span>`)(kralVetoFark(m)):''}${m.tip==='suclama'&&m.h!=='ben'&&G.koltuk.muhurdar===m.h?` · <span class="etiket" title="Kral Mühürdarını korumak için veto edebilir">kral Mühürdarını koruyabilir: %${m.oneren==='ben'&&G.ben.goz>75?25:50}${m.oneren==='ben'&&G.ben.goz<=75?' (kralın gözü 75+ ise %25)':''}</span>`:''}</div>
    <div>${esc(onDetay(m))}</div>
    ${karsi?'<div class="alt ipucuSatir">Kendini savun: evet diyecekleri ikna et, söz ver ya da bir sırla sustur.</div>':`<div class="alt ipucuSatir">${m.oyum?'Oyunu verdin. Kararsızları ikna et, söz ver ya da bir sırla çevir.':'İkna etmek ya da söz vermek için önce aşağıdan oyunu ver.'}</div>`}<div class="uyeler">${satirlar}</div>
    <div class="oy"><b>Senin oyun:</b>${m.tip==='suclama'&&m.h==='ben'?' <span class="alt">Kendi azlinde hayır oyu verirsin.</span>':['evet','hayir','cekimser'].map(o=>`<button class="kucuk ${(m.oyum||'cekimser')===o?'sec':''}" data-oy="${m.id}|${o}">${{evet:'Evet',hayir:'Hayır',cekimser:'Çekimser'}[o]}</button>`).join('')}
    <span class="alt">${(()=>{const t={evet:0,hayır:0,kararsız:0},y={e:0,h:0};for(const id of uyeler()){let a;if(id==='ben')a=m.tip==='suclama'&&m.h==='ben'?'hayır':m.oyum==='evet'?'evet':m.oyum==='hayir'?'hayır':null;else if(m.tip==='suclama'&&m.h===id)a='hayır';else{const e=egilim(id,m);a=egilimAd(e);if(a==='kararsız')y[e>0?'e':'h']++}if(a)t[a]++}const E=t.evet+y.e,H=t.hayır+y.h;return`Tahmin (senin oyun dahil): ${t.evet} evet · ${t.kararsız} kararsız${t.kararsız?` (${y.e} evete, ${y.h} hayıra yakın)`:''} · ${t.hayır} hayır. Bugün oylansa: ${E>H?'geçer':E<H?'düşer':m.tip==='suclama'?'eşitlik, sanık kurtulur':'eşitlik, Mühürdar belirler'}${ONERGE[m.tip].kral===-1&&E>H?' (kral veto edebilir)':''}.`})()}</span></div></div>`}

/* ---- eylemler ---- */
function eylemHTML(){const b=G.ben;const s=darbeSartlari();
  const liste=eylemler().map(e=>{const ok=b.ep>0&&(!e.uygun||e.hedef||e.uygun());return`<button class="eylem ${e.koltuk?'koltuk':''}" data-eylem="${e.id}" ${ok?'':'disabled'}>${ic(e.i)}<div><b>${e.ad}${e.koltuk?' <span class="etiket">'+KOLTUK[e.koltuk].ad+'</span>':''}</b><span>${e.d}</span></div></button>`}).join('');
  const bos=KOLTUKLAR.filter(k=>k!==b.koltuk);
  return`${G.deste?elHTML():`<div class="kart"><h3>${ic('hourglass')} Bu ay ${b.ep} eylem puanın var</h3><p class="alt">Her eylem 1 puan. Koltuğuna özgü eylemler altın çerçeveli.</p></div>
  <div class="izgara">${liste}</div>`}
  <div class="kart"><h3>${ic('wax-seal')} Koltuğa göz dik</h3><p class="alt">Bir koltuk boşalırsa kral seni de düşünsün. Mühürdarlık için herkes zaten aday sayılır. Seçim: <b>${G.bayrak.aday?KOLTUK[G.bayrak.aday].ad:'yok'}</b></p>
   <div class="oy">${bos.map(k=>`<button class="kucuk ${G.bayrak.aday===k?'sec':''}" data-aday="${k}">${KOLTUK[k].ad}</button>`).join('')}</div></div>
  <div class="kart"><h3>${ic('crown')} Darbe</h3><p class="alt">Tahtı zorla almak. Başarırsan taç senin; başaramazsan zindan.</p>
   <ul class="sartlar">${[[s.sohret,'Şöhret en az 60'],[s.ordu,'Ordunun sadakati en az 50 (Serdar için 35)'],[s.haneler,`En az iki hane ya da kralın desteği 55+ (${s.hn}/2)`],[s.altin,'300 altın']].map(([v,t])=>`<li>${v?'✓':'✗'} ${t}</li>`).join('')}</ul>
   <button data-darbe ${s.sohret&&s.ordu&&s.haneler&&s.altin?'':'disabled'}>Darbeyi başlat (şans %${Math.round(darbeSans()*100)})</button></div>`}

/* ---- krallık ---- */
const cubuk=(v,m=100,c='')=>`<div class="cubuk ${c}"><i style="width:${kis(v/m*100,0,100)}%"></i></div>`;
function diyarHTML(){const d=G.diyar,h=hazineAkisi(),k=G.kral;
  const st=[['Hazine',`${f0(d.hazine)} (${h.net>=0?'+':''}${f0(h.net)}/ay)`],...(d.hazine>1000?[['Saray masrafı',`${f0((d.hazine-1000)*.1)}/ay`]]:[]),['Saltmere borcu',f0(d.borc)],['Ordu gücü',f0(d.ordu)],['Vergi','%'+Math.round(d.vergi*100)],['Sınır kaleleri',d.kale+'/3']];
  let o=`<div class="kart haritaKart">${haritaCiz()}</div><div class="kart"><h3>${ic('castle')} Yüce Taç</h3><div class="tablo">${st.map(([a,b])=>`<div class="satir"><span class="lb">${a}</span><b>${b}</b></div>`).join('')}
    <div class="satir"><span class="lb">Huzur</span><b>${Math.round(d.huzur)}</b></div>${cubuk(d.huzur)}<div class="satir"><span class="lb">İnanç</span><b>${Math.round(d.inanc)}</b></div>${cubuk(d.inanc)}</div></div>`;
  o+=`<div class="kart"><h3>${ic('throne-king')} Hanedan</h3><div class="uye">${portreKucuk('kral')}<div class="ad">${esc(k.ad)}<small>${k.yas} yaşında · sağlık ${Math.round(k.saglik)}</small></div><div>${cubuk(k.saglik)}</div></div>
    ${G.varisler.map((v,i)=>`<div class="uye">${portreKucuk(v)}<div class="ad">${esc(v.ad)}${v.sag?'':' (öldü)'}<small>${v.yas} yaşında · ${esc(v.huy)} · sana ilişkisi ${Math.round(v.iliski)}</small></div><div>${G.ben.destek===v.id?'<span class="etiket">desteklediğin</span>':''}${v.sag&&i===G.varisler.findIndex(x=>x.sag)?' <span class="etiket">sıradaki</span>':''}</div></div>`).join('')}</div>`;
  if(G.savaslar.length)o+=G.savaslar.map(w=>{const kom=G.komsu[w.dusman];const c=w.cephe;
    return`<div class="kart"><h3>${ic('crossed-swords')} ${kom.ad} ile savaş</h3><div class="satir"><span class="lb">Cephe</span><b>${c>0?'+':''}${Math.round(c)}</b></div>
    <div class="cubuk cephe ${c<0?'kotu':''}"><i style="left:${c<0?50+c/2:50}%;width:${Math.abs(c)/2}%"></i></div>
    <div class="satir"><span class="lb">Strateji</span><b>${STRAT[w.strat].ad}</b></div><div class="satir"><span class="lb">Komutan</span><b>${esc(kimAd(w.komutan||'—'))}</b></div>
    <div class="satir"><span class="lb">Ödenek</span><b>${['az','olağan','bol'][w.odenek]}</b></div><div class="satir"><span class="lb">Düşman ordusu</span><b>≈${f0(kom.ordu)}</b></div>
    <p class="alt">Strateji ve barış konsey önergesiyle değişir. ${G.ben.koltuk==='serdar'?'Serdar olarak ödeneği ve komutayı elindeki koltuk kartlarıyla yönetirsin.':''}</p></div>`}).join('');
  o+=`<div class="kart"><h3>${ic('family-tree')} Taç\'a bağlı haneler</h3>${Object.values(G.haneler).map(hh=>`<div class="satir"><span>${ic(hh.i)} ${hh.ad}</span><span class="alt">tahta sadakat ${Math.round(hh.sadakat)} · sana destek <b>${Math.round(hh.destek)}</b></span></div>`).join('')}</div>`;
  return o}

/* ---- krallıklar ---- */
const bagAd=v=>v>70?'sadık':v>50?'bağlı':v>30?'huzursuz':v>18?'asi':'kopmak üzere';
function krallikHTML(){const h=G.hizmet;let o='';
  if(h){const kr=G.komsu[h.k];o+=`<div class="kart hizmetKart" style="--r:${kr.r}"><h3>${ic(kr.i)} ${h.tur==='gizli'?'Gizli hizmet':'Açık hizmet'}: ${esc(kr.ad)}</h3>
    <div class="uye">${portreKucuk(hukumdar(h.k),20)}<div class="ad">${esc(kr.huk.ad)}<small>Güveni ${Math.round(h.guven)}/100 · ${G.ay>h.bas?f0(G.ay-h.bas)+' aydır hizmetindesin':'hizmete yeni girdin'}${h.tur==='gizli'?' · yakalanırsan ihanet':''}</small></div></div>${cubuk(h.guven)}
    <p class="istek">${h.istek?`${ic('tied-scroll')} <b>İstek:</b> ${esc(istekMetni(h.istek))}`:'<span class="alt">Şu an bir isteği yok.</span>'}</p></div>`}
  else o+=`<div class="kart"><h3>${ic('kneeling')} Yüce Taç'a sadıksın</h3><p class="alt">Hiçbir krala hizmet etmiyorsun. Hırsları frenlemek için krallıkları Taç'a bağlılığa çağırabilir, tekliflerini ihbar edebilir, konseyde rehine ve vergi önergeleri verebilirsin.</p></div>`;
  for(const k of KRALLIKLAR){const kr=G.komsu[k],H=HIRS[kr.hirs],bg=tacaBaglilik(kr),sav=savasta(k),ben=h&&h.k===k;
    const durum=!kr.bagli?'<span class="etiket kotu">bağımsız</span>':sav?'<span class="etiket kotu">ayaklandı</span>':kr.tamam?'<span class="etiket">hırsına ulaştı</span>':'';
    o+=`<div class="kart krallik ${kr.bagli?'':'kopuk'}" style="--r:${kr.r}"><div class="kBas">${portreKucuk(hukumdar(k),22)}<div class="ad"><b>${ic(kr.i)} ${esc(kr.ad)}</b> ${durum}${ben?' <span class="etiket">efendin</span>':''}<small>${esc(kr.huk.ad)}, ${kr.huk.yas} yaşında · sana ${Math.round(kr.sana)}</small></div>
      <button class="kucuk" data-gorus="${k}" ${G.ben.ep>0&&kr.bagli&&!sav?'':'disabled'}>Görüş</button></div>
      <div class="satir"><span class="lb">Hırs: ${H.ad}</span><b>%${Math.round(kr.ilerleme)}</b></div>${cubuk(kr.ilerleme,100,kr.ilerleme>75?'kotu':'')}
      <div class="satir"><span class="lb">Taç'a bağlılık</span><b>${bagAd(bg)} (${bg})</b></div>
      <div class="alt">${esc(H.d)} · Ordu ≈${f0(kr.ordu)}${rehineMi(kr)?` · veliahdı rehine (${kr.rehine-G.ay} ay)`:''}${kr.vergi?` · Taç payı +${kr.vergi*25}`:''}${kr.ozerk?' · özerk':''}${kr.muaf?' · vergiden muaf':''}</div></div>`}
  const dr=G.komsu.draskar;o+=`<div class="kart"><h3>${ic(dr.i)} ${esc(dr.ad)}</h3><div class="satir"><span class="lb">Tutum</span><b>${dr.iliski<-55?'saldırıya hazır':'kıyıları kolluyor'} (${Math.round(dr.iliski)})</b></div><div class="alt">Ordu ≈${f0(dr.ordu)} · ${esc(dr.d)}</div></div>`;
  return o}
async function gorusBaslat(k){if(G.ben.ep<1)return;const o=gorusmeOlay(k,true);
  const s=o.s.map((x,i)=>secenekNeden({...x,dis:x.ok&&!x.ok()}));
  dlg(`<div class="olayBas"><div class="portreBuyuk">${portreKucuk(hukumdar(k),40)}</div><div><h2>${esc(o.b)}</h2><p>${esc(o.m)}</p></div></div>${s.map((x,i)=>`<button class="secenek ${x.vazgec?'vazgec':''}" data-i="${i}" ${x.dis?'disabled':''}><b>${esc(x.t)}</b>${x.d?`<span>${esc(x.d)}</span>`:''}</button>`).join('')}`);
  $('dlgIc').querySelectorAll('[data-i]').forEach(b=>b.onclick=async()=>{const x=s[+b.dataset.i];const r=x.f();if(x.vazgec){kapat();return}gunluk(`${G.komsu[k].k}: ${r}`);await bilgi(esc(G.komsu[k].k),`<p>${esc(r)}</p>`);ciz()})}

/* ---- sırlar ---- */
function sirHTML(){const b=G.ben;
  const ben=b.sirlar.length?b.sirlar.map(s=>{const p=G.kisi[s.kim];return`<div class="uye">${portreKucuk(p)}<div class="ad">${esc(p.ad)}: ${SIR[s.tur].ad}<small>${esc(p.ad)} ${sirD(s.kim,s.tur)}. Güç ${SIR[s.tur].g}/3</small></div><div></div></div>`}).join(''):'<p class="alt">Henüz kimsenin sırrını bilmiyorsun. Elindeki “Sır ara” kartını dene.</p>';
  const avci=Object.values(G.kisi).filter(p=>p.sag&&p.sirOyuncu>0);
  const tehdit=b.koltuk==='gozcu'?(avci.length?avci.map(p=>`<li>${esc(p.ad)}: hakkında ${p.sirOyuncu} şey biliyor.</li>`).join(''):`<li>Şu an kimse senin hakkında sır toplamıyor.${G.ben.suphe>=30?' Ama şüphe yüksek: adın saray koridorlarında fısıldanıyor.':''}</li>`):(avci.length?`<li>Sarayda biri senin hakkında bilgi topluyor${b.suphe>40?'; şüpheler artıyor':''}.</li>`:'<li>Bildiğin kadarıyla kimse seni kurcalamıyor.</li>');
  return`<div class="kart"><h3>${ic('key')} Bildiğin sırlar</h3><p class="alt">Bir sır oylamada kesin oy kazandırır ya da azil önergesinde kanıt olur. Kullanınca biter ve kin doğurur.</p><div class="uyeler">${ben}</div></div>
  <div class="kart"><h3>${ic('hidden')} Sana karşı</h3><ul>${tehdit}</ul><p class="alt">Şüphe ${Math.round(b.suphe)}/100. 60'ı geçerse soruşturma açılır, 100'de tutuklanırsın.</p></div>`}
function gunlukHTML(){return`<div class="kart"><h3>${ic('open-book')} Günlük</h3><ul class="gunluk">${G.log.slice(0,80).map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`}

/* ---- bağlama ---- */
const mbul=id=>G.gundem.find(m=>m.id===id);
function baglan(){const P=$('pano');
  P.querySelectorAll('[data-oy]').forEach(b=>b.onclick=()=>{const [id,o]=b.dataset.oy.split('|');const m=mbul(id);m.oyum=o==='cekimser'?null:o;panoCiz()});
  P.querySelectorAll('[data-ikna]').forEach(b=>b.onclick=()=>{const [id,k]=b.dataset.ikna.split('|');const m=mbul(id),once=egilimAd(egilim(k,m));const r=ikna(m,k);const sonra=egilimAd(egilim(k,m));const benY=m.oyum==='hayir'?-1:1,yanda=egilim(k,m)*benY>0;toast(r?(yanda?`${G.kisi[k].ad} ikna oldu: oyu sana döndü.`:`${G.kisi[k].ad} yumuşadı ama hâlâ karşı tarafa yakın (${sonra}). Bir söz ya da sır onu çevirebilir.`):`${G.kisi[k].ad} ikna olmadı; ısrarın canını sıktı (ilişki −3)${sonra!==once?`, artık ${sonra}`:`, hâlâ ${sonra}`}.`);ciz()});
  P.querySelectorAll('[data-sir]').forEach(b=>b.onclick=async()=>{const [id,k]=b.dataset.sir.split('|');const ok=await onay('Sırrı kullan',`${G.kisi[k].ad} bu oylamada senin gibi oy verecek; ama sır elinden çıkar, ilişki −25 ve kin doğar.`);if(ok){sirKullan(mbul(id),k);toast(`${G.kisi[k].ad} baskı altında.`);ciz()}});
  P.querySelectorAll('[data-soz]').forEach(b=>b.onclick=()=>{const [id,k]=b.dataset.soz.split('|');sozVer(mbul(id),k);toast(`${G.kisi[k].ad} sözünü aldı; 3–6 ay içinde 80 altın isteyecek.`);panoCiz()});
  const ov=P.querySelector('[data-onergever]');if(ov)ov.onclick=onergeSec;
  P.querySelectorAll('[data-eylem]').forEach(b=>b.onclick=()=>eylemBaslat(b.dataset.eylem));
  P.querySelectorAll('[data-gorus]').forEach(b=>b.onclick=()=>gorusBaslat(b.dataset.gorus));
  P.querySelectorAll('[data-aday]').forEach(b=>b.onclick=()=>{G.bayrak.aday=G.bayrak.aday===b.dataset.aday?null:b.dataset.aday;panoCiz()});
  const db=P.querySelector('[data-darbe]');if(db)db.onclick=async()=>{if(await onay('Darbe','Geri dönüşü yok. Başarısız olursan oyun biter.')){darbe();sonaBak()}};
}

/* ---- pencereler ---- */
let _dlgCoz=null;
function dlg(html){$('dlgIc').innerHTML=html;const sk=$('dlgIc').querySelector('.sahneKutu');if(sk&&sk!==$('dlgIc').firstElementChild)$('dlgIc').prepend(sk);$('dlgOv').classList.add('on');const f=$('dlgIc').querySelector('button:not(:disabled)');if(f)f.focus()}
function kapat(){$('dlgOv').classList.remove('on');$('dlgIc').innerHTML=''}
function onay(b,m){return new Promise(res=>{dlg(`<h2>${esc(b)}</h2><p>${esc(m)}</p><div class="oy"><button class="ana" data-e>Evet</button><button data-h>Vazgeç</button></div>`);
  $('dlgIc').querySelector('[data-e]').onclick=()=>{kapat();res(true)};$('dlgIc').querySelector('[data-h]').onclick=()=>{kapat();res(false)}})}
function bilgi(b,html,dugme='Tamam'){return new Promise(res=>{dlg(`<h2>${b}</h2>${html}<div class="oy"><button class="ana" data-t>${dugme}</button></div>`);$('dlgIc').querySelector('[data-t]').onclick=()=>{kapat();res()}})}
/* olay penceresi: o={b,i,m,s:[{t,d,ok,f}]} */
function sor(o){return new Promise(res=>{
  const s=o.s.map((x,i)=>secenekNeden({...x,dis:x.ok&&!x.ok()}));if(s.every(x=>x.dis))s[s.length-1].dis=false;
  const sh=o.id?olaySahne(o.id):'';
  dlg(`${sh?`<div class="sahneKutu">${sh}</div>`:''}<h2>${esc(o.b)}</h2><div class="olayBas">${sh?'':o.kim&&G.kisi[o.kim]?`<div class="portreBuyuk">${portreKucuk(G.kisi[o.kim],46)}</div>`:ic(o.i,'ic buyuk')}<p>${esc(o.m)}</p></div>${s.map((x,i)=>`<button class="secenek" data-i="${i}" ${x.dis?'disabled':''}><b>${esc(x.t)}</b>${x.d?`<span>${esc(x.d)}</span>`:''}</button>`).join('')}`);
  $('dlgIc').querySelectorAll('[data-i]').forEach(b=>b.onclick=async()=>{const r=supheMetin(s[+b.dataset.i].f());gunluk(`${o.b}: ${r}`);await bilgi(esc(o.b),`<p>${esc(r)}</p>`);res(r)})})}
function toast(s){const T=$('toast');while(T.children.length>=2)T.lastChild.remove();for(const c of T.children)c.classList.add('eski');const d=document.createElement('div');d.textContent=s;T.prepend(d);setTimeout(()=>d.remove(),3500)}

function secListe(baslik,ogeler){return new Promise(res=>{
  dlg(`<h2>${esc(baslik)}</h2>${ogeler.map((x,i)=>`<button class="secenek" data-i="${i}" ${x.dis?'disabled':''}>${x.html}</button>`).join('')}<div class="oy"><button data-v>Vazgeç</button></div>`);
  $('dlgIc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{kapat();res(ogeler[+b.dataset.i].v)});$('dlgIc').querySelector('[data-v]').onclick=()=>{kapat();res(null)}})}

async function onergeSec(){const L=verilebilir();
  if(!L.length){toast('Koltuğunun yetkisiyle şu an verebileceğin bir önerge yok.');return}
  const v=await secListe('Önerge ver',L.map(m=>({v:m,html:`<b>${esc(ONERGE[m.tip].b(m))}</b><span>${esc(ONERGE[m.tip].d(m))}${m.tip==='suclama'&&!m.kanit?' (Kanıtsız; Kadı davası hazırladıysa güçlenir.)':''}</span>`})));
  if(v&&v.tip==='suclama'){const p=G.kisi[v.h];const dost=p&&p.iliski>=20;
    const t={evet:1,hayır:1,kararsız:0};for(const id of uyeler()){if(id==='ben'||id===v.h)continue;t[egilimAd(egilim(id,{...v,oneren:'ben',lobi:{},sir:{},gurultu:Object.fromEntries(Object.keys(G.kisi).map(k=>[k,0]))}))]++}
    const mh=G.koltuk.muhurdar===v.h,vr=mh?(G.ben.goz>75?25:50):0;
    if(!await onay('Azil önergesi',`${p?p.ad:'Bu üye'} için azil önergesi vereceksin (2 nüfuz). Kanıt: ${v.kanit?SIR[v.kanit].ad+' (sır elinde kalır)':'yok'}. Tahmin: ${t.evet} evet · ${t.kararsız} kararsız · ${t.hayır} hayır (senin evet ve sanığın hayır oyu dahil).${mh?` Mühürdar azlinde kral %${vr} ihtimalle veto eder.`:''} Önerge geri çekilemez; düşerse ${p?p.ad:'o'} sana kin tutar (ilişki −10).${dost?' Dikkat: aranız iyi (ilişki '+Math.round(p.iliski)+').':''}`))return}
  if(v){const m=onergeVer(v);if(m){toast('Önergen gündemde.');ciz()}}}

async function eylemBaslat(id,kartI){const e=EYLEM[id];let h=null;
  if(e.hedef==='kisi'){const L=konseyKisileri();h=await secListe(e.ad,L.map(p=>({v:p.id,dis:e.uygun&&!e.uygun(p),html:`<b>${esc(p.ad)}</b><span>${koltukAd(p.id)} · ilişki ${Math.round(p.iliski)}${e.sans?` · ${id==='sirAra'?'bulma':'başarı'} şansı %${Math.round(e.sans(p)*100)}`:''}${id==='sirAra'&&!p.sirAday.length?' · bulunacak sır kalmadı':''}</span>`})));if(!h)return}
  if(e.hedef==='hane'){h=await secListe(e.ad,Object.entries(G.haneler).map(([k,x])=>({v:k,html:`<b>${x.ad}</b><span>${x.d} Sana destek ${Math.round(x.destek)}</span>`})));if(!h)return}
  if(e.hedef==='krallik'){const k=await secListe(e.ad,bagliler().map(k=>{const kr=G.komsu[k];return{v:k,dis:!!savasta(k),html:`<b>${esc(kr.huk.ad)}, ${esc(kr.ad)}</b><span>Hırs: ${HIRS[kr.hirs].ad} %${Math.round(kr.ilerleme)} · sana ${Math.round(kr.sana)}${G.hizmet&&G.hizmet.k===k?' · efendin':''}</span>`}}));if(k)gorusBaslat(k);return}
  if(e.hedef==='varis'){h=await secListe(e.ad,G.varisler.filter(v=>v.sag).map(v=>({v:v.id,html:`<b>${esc(v.ad)}</b><span>${v.yas} yaşında · ${esc(v.huy)}</span>`})));if(!h)return}
  const r=kartI!=null&&G.deste?kartOyna(kartI,h):eylemYap(id,h);if(r)toast(r);ciz()}

function kisiGoster(id){
  if(id==='kral'){bilgi(esc(G.kral.ad),`<div class="olayBas">${`<div class="portreBuyuk">${portreKucuk('kral',46)}</div>`}<p>${G.kral.yas} yaşında. Sağlığı ${Math.round(G.kral.saglik)}/100. Sana bakışı: kralın gözü ${Math.round(G.ben.goz)}.</p></div>`);return}
  if(id==='ben'){const b=G.ben;bilgi(`${esc(b.ad)} ${esc(b.hane)}`,`<div class="olayBas">${`<div class="portreBuyuk">${portreKucuk('ben',46)}</div>`}<p>${KOLTUK[b.koltuk].ad}. ${KOLTUK[b.koltuk].d}<br>Ordunun sana sadakati ${b.orduSad}. Hane askerin ${b.asker}.</p></div>`);return}
  const p=G.kisi[id];if(!p)return;const sz=v=>v>70?'çok yüksek':v>55?'yüksek':v>40?'orta':'düşük';
  const sr=G.ben.sirlar.filter(s=>s.kim===id).map(s=>SIR[s.tur].ad).join(', ');
  bilgi(esc(p.ad),`<div class="olayBas">${`<div class="portreBuyuk">${portreKucuk(p,46)}</div>`}<div><b>${koltukAd(id)||'Konsey dışı'}</b> · ${(HANELER[p.hane]||{ad:(KRALLIK[p.hane]||{}).k||p.hane}).ad} hanesi · ${p.yas} yaşında<br>${HIZIP[p.hizip].ad}<br><span class="alt">Hırs ${sz(p.hirs)} · krala sadakat ${sz(p.sadakat)} · açgözlülük ${sz(p.acgoz)} · zekâ ${sz(p.zeka)}</span></div></div>
   <div class="satir"><span class="lb">Sana ilişkisi</span><b>${Math.round(p.iliski)}</b></div>${p.kin>10?`<div class="satir"><span class="lb">Kin</span><b>${Math.round(p.kin)}</b></div>`:''}
   <div class="satir"><span class="lb">Rakibi</span><b>${p.rakip?esc(kimAd(p.rakip)):'—'}</b></div>${sr?`<div class="satir"><span class="lb">Bildiğin sırlar</span><b>${sr}</b></div>`:''}`)}

/* ---- ay sonu ---- */
let _mesgul=false;
async function ayiBitir(o={}){if(_mesgul||!G||G.son)return;_mesgul=true;
  try{const D=donemSonu(o);const olaylar=G.son?[]:D.olaylar;
    ciz();
    const oy=oySayimHTML();
    if(!(o.akan&&sessizDonem(D,olaylar,oy)))await bilgi(D.baslik,`<div class="sahneKutu ince">${aySerit()}</div>${mansetHTML(D)}${oy}${raporHTML(D,!!oy)}`);
    if(G.bayrak.terfi){const k=G.bayrak.terfi;G.bayrak.terfi=null;await bilgi('Yükseliş!',`<div class="olayBas">${ic(KOLTUK[k].i,'ic buyuk')}<p>Kral seni <b>${KOLTUK[k].ad}</b> olarak atadı. ${KOLTUK[k].d}</p></div>`)}
    for(const x of olaylar){if(G.son)break;await sor(x)}
    sonKontrol([]);kaydet();ciz();sonaBak()}finally{_mesgul=false}}
/* ay sonu oylama sayımı: oylar tek tek düşer, sonunda mühür basılır */
function oySayimHTML(){const L=(G.eskiGundem||[]).filter(m=>m.sonuc);if(!L.length)return'';
  return`<div class="sayim">${L.map(m=>{const r=m.sonuc,ids=Object.keys(r.oylar);
    const pip=ids.map((id,i)=>{const o=r.oylar[id],kim=id==='ben'?'ben':G.kisi[id];if(!kim)return'';
      return`<span class="oyPip ${o==='evet'?'e':o==='hayir'?'h':'c'}" style="--i:${i}" title="${esc(kimAd(id))}: ${o==='evet'?'evet':o==='hayir'?'hayır':'çekimser'}">${portreKucuk(kim,11)}<i>${o==='evet'?'✓':o==='hayir'?'✗':'–'}</i></span>`}).join('');
    const [mt,rk]=r.veto?['Veto','#5a2a6a']:r.gecti?['Kabul','#2f6a3a']:['Ret','#8a2a24'];
    return`<div class="sayimSatir"><div class="sayimSol"><b>${esc(onBaslik(m))}</b><div class="pipler">${pip}</div><small class="alt">${r.ev} evet · ${r.ha} hayır · ${r.veto?ic('gavel')+' kral veto etti':r.gecti?'kabul edildi':'reddedildi'}</small>${r.veto&&r.vetoNeden?`<small class="alt oyAdlar">${esc(r.vetoNeden)}</small>`:''}${r.esit?`<small class="alt oyAdlar">${esc(r.esit)}</small>`:''}<small class="alt oyAdlar">${['evet','hayir'].map(o=>{const a=ids.filter(id=>r.oylar[id]===o).map(id=>id==='ben'?'sen':(G.kisi[id]?G.kisi[id].ad.split(' ').find(w=>!/^(Rahip|Rahibe|Ser|Leydi|Lord|Usta|Dame)$/.test(w))||G.kisi[id].ad:'')).filter(Boolean);return a.length?`${o==='evet'?'Evet':'Hayır'}: ${esc(a.join(', '))}`:''}).filter(Boolean).join(' · ')}</small></div><div class="damga" style="--g:${ids.length*110+150}ms">${muhurSvg(mt,rk)}</div></div>`}).join('')}</div>`}
function sonaBak(){if(!G.son)return;const s=G.son;const iyi=['tac','naip','yapici','hizmet','birlik','efendi','ayrilik'].includes(s.tur);
  kayitSil();
  const sh=sonSahne(s.tur);
  dlg(`<div class="son">${sh?`<div class="sahneKutu">${sh}</div>`:ic(iyi?'crown':'skull-crossed-bones','ic buyuk')}<h2>${esc(s.baslik)}</h2><p>${esc(s.m)}</p><p class="alt">${tarih()} · ${G.ay} ay sürdü</p><div class="puan">${f0(puan())} puan</div><div class="oy" style="justify-content:center"><button class="ana" data-yeni>Yeni oyun</button></div></div>`);
  $('dlgIc').querySelector('[data-yeni]').onclick=()=>{kapat();girisGoster()}}

/* ---- giriş ---- */
const GI={ad:'Rowan',hane:'Merrow',renk:RENKLER[0],arma:ARMALAR[0],koltuk:'hazinedar',kadin:false,tempo:'ay'};
function girisGoster(){const kayit=yukle();
  $('girisIc').innerHTML=`<div class="giris"><div class="sahneKutu">${girisSahne()}</div><h1>Taç ve Gölge</h1><p class="slogan">Altı krallığı tek tacın altında tutan Yüce Taç'ın konsey masasında bir koltuk. Gerisi senin elinde.</p>
  <p>Yüce Kral Aldric III yaşlanıyor. Carrow, Thornwick, Saltmere, Varrow, Dunmere ve Ashcombe krallarının her birinin kendi hırsı var: biri tahtı, biri bağımsızlığı, biri ticaret tekelini istiyor. Kuzey denizinin ötesinde Draskar gemileri bekliyor. Konseye giren küçük bir hanenin reisisin. Krallara gizlice ya da açıkça hizmet edebilir, ya da Taç'a sadık kalıp birliği koruyabilirsin.</p>
  ${kayit?`<div class="oy" style="margin:10px 0"><button class="ana" data-devam>Devam et: ${esc(kayit.ben.ad)}, ${tarih(kayit.ay)}</button></div>`:''}
  <h3 style="margin-top:12px">Hanen</h3>
  <div class="form"><label>Adın<input id="gAd" maxlength="18" value="${esc(GI.ad)}"></label><label>Hanenin adı<input id="gHane" maxlength="18" value="${esc(GI.hane)}"></label>
   <label>Portre<span class="oy" style="margin:0"><button class="kucuk ${GI.kadin?'':'sec'}" data-cins="0">Erkek</button><button class="kucuk ${GI.kadin?'sec':''}" data-cins="1">Kadın</button></span></label></div>
  <div class="satir" style="margin-top:8px"><span class="lb">Renk</span><div class="renkler">${RENKLER.map(r=>`<button aria-label="renk ${r}" style="background:${r}" class="${GI.renk===r?'sec':''}" data-renk="${r}"></button>`).join('')}</div></div>
  <h3 style="margin-top:12px">Koltuğun</h3><div class="koltukSec">${KOLTUKLAR.slice(1).map(k=>`<button data-koltuk="${k}" class="${GI.koltuk===k?'sec':''}"><b>${ic(KOLTUK[k].i)} ${KOLTUK[k].ad}</b><small>${KOLTUK[k].oyna}</small></button>`).join('')}</div>
  <p class="alt">${KOLTUK[GI.koltuk].d}</p>
  <h3 style="margin-top:12px">Tempo</h3><div class="koltukSec tempoSec">${Object.entries(TEMPO).map(([k,t])=>`<button data-tempo="${k}" class="${GI.tempo===k?'sec':''}"><b>${ic(t.i)} ${t.ad}</b><small>${t.k}</small></button>`).join('')}</div>
  <p class="alt">${TEMPO[GI.tempo].d}</p>
  <div class="oy" style="justify-content:center;margin-top:12px"><button class="ana" data-basla>Konseye gir</button></div></div>`;
  $('giris').classList.add('on');
  const I=$('girisIc');const tut=()=>{GI.ad=$('gAd').value.trim()||'Rowan';GI.hane=$('gHane').value.trim()||'Merrow'};
  I.querySelectorAll('[data-koltuk]').forEach(b=>b.onclick=()=>{tut();GI.koltuk=b.dataset.koltuk;girisGoster()});
  I.querySelectorAll('[data-renk]').forEach(b=>b.onclick=()=>{tut();GI.renk=b.dataset.renk;girisGoster()});
  I.querySelectorAll('[data-tempo]').forEach(b=>b.onclick=()=>{tut();GI.tempo=b.dataset.tempo;girisGoster()});
  I.querySelectorAll('[data-cins]').forEach(b=>b.onclick=()=>{tut();GI.kadin=b.dataset.cins==='1';girisGoster()});
  const dv=I.querySelector('[data-devam]');if(dv)dv.onclick=()=>{G=kayit;$('giris').classList.remove('on');ciz()};
  I.querySelector('[data-basla]').onclick=()=>{tut();const t=new URLSearchParams(location.search).get('tohum');
    yeniOyun({...GI,tohum:t?+t:undefined});tempoKur(GI.tempo);G.ben.kadin=GI.kadin;G.ben.sac=GI.kadin?3:1;G.ben.sakal=!GI.kadin;$('giris').classList.remove('on');U.sekme='gundem';ciz();kaydet();
    bilgi('İlk oturum',`<p>Masanın başında kral, çevresinde altı koltuk. Sen <b>${KOLTUK[G.ben.koltuk].ad}</b> koltuğundasın.</p><ul class="rapor"><li><b>Gündem:</b> önergelere oyunu ver, üyeleri ikna et.</li><li><b>Elin:</b> ${G.tempo==='mevsim'?'her mevsim':'her ay'} destenden kart çekersin; ${G.ben.ep} eylem puanınla oynarsın.</li>${TEMPO[G.tempo].ogret}</ul><p class="alt">Bir portreye dokunursan o kişiyi tanırsın.</p>`)}}

document.querySelectorAll('#sekme button').forEach(b=>b.onclick=()=>{U.sekme=b.dataset.s;panoCiz()});
$('bitir').onclick=()=>bitirTikla();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('dlgOv').classList.contains('on')){const v=$('dlgIc').querySelector('[data-v],[data-h]');if(v)v.click()}});
globalThis.__K={get G(){return G},set G(g){G=g},ayiBitir,aySonu,olaySec,ciz};
queueMicrotask(()=>girisGoster()); // sonraki dosyalar (hikaye, tempo) yüklendikten sonra
