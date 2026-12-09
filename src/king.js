/* =============== kendi krallığın: yasalar, divan, vasallar, tımarlar =============== */
const myVassals=()=>G&&G.indep?realmLords('oyuncu'):[];
const realmSize=()=>myCities().length+myVassals().length;
const KLAWS={
  vergi:{ad:'Vasal vergisi',i:'two-coins',o:[[.05,'%5','sadakat +8'],[.1,'%10','olağan'],[.15,'%15','sadakat −8'],[.2,'%20','sadakat −16']]},
  asker:{ad:'Asker yükümlülüğü',i:'crossed-swords',o:[[.15,'Hafif','sadakat +6, az asker'],[.3,'Olağan','olağan'],[.5,'Ağır','sadakat −8, çok asker']]},
  otorite:{ad:'Taç otoritesi',i:'throne-king',o:[[0,'Gevşek','sadakat +6, gelir ×0,8'],[1,'Dengeli','olağan'],[2,'Sıkı','sadakat −6, gelir ×1,2']]}};
const KSEAT={maresal:'Vasal askerleri %30 fazla gelir.',hazinedar:'Her tur 6 + ticaret becerisi kadar altın getirir.',sansolye:'Bütün diplomatik tekliflerinde +8.'};
function kc(){const ct=G.court;ct.my=ct.my||{maresal:null,hazinedar:null,sansolye:null};ct.myT=ct.myT||{};
  for(const s in ct.my){const id=ct.my[s];if(id&&(!G.lords[id]||C(G.lords[id].city).k!=='oyuncu'||G.lords[id].king))ct.my[s]=null}return ct.my}
const mySeatOf=lo=>{const m=kc();return Object.keys(m).find(s=>m[s]===lo.id)||null};
const omul=()=>[.8,1,1.2][law('otorite')];
/* sadakatin yöneldiği değer */
function vLoyParts(lo){const P=[],add=(v,t)=>{if(Math.round(v))P.push([t,Math.round(v)])};const v=law('vergi'),a=law('asker'),o=law('otorite');
  add(52,'Temel');add((G.trust-55)*.3,'Güvenilirliğin');add(lo.op*.2,'Sana görüşü');add(Math.min(10,G.un/50),'Ünün');
  add(-(v-.1)*160,'Vergi');add(-(a-.3)*40,'Asker yükü');add([6,0,-6][o],'Otorite');
  if(mySeatOf(lo))add(10,'Divanda koltuğu var');else if(lo.amb==='koltuk')add(-6,'Koltuk bekliyor');
  if(lo.amb==='servet'&&v>.1)add(-5,'Vergiden şikâyetçi');if(lo.amb==='huzur'&&atWarAny('oyuncu'))add(-6,'Savaştan bıktı');if(lo.amb==='taht')add(-4,'Gizli hırs');
  if(lo.tr.includes('hirsli'))add(-8,'Hırslı');if(lo.exU>G.turn)add(8,'Vergi muafiyeti');if(lo.grant)add(6,'Tımarını sen verdin');
  for(const w of G.wars){const s=warSide(w,'oyuncu');if(s&&w.ex)add(-Math.min(20,w.ex[s]/3),'Savaş yorgunluğu')}
  return P}
const vLoyTarget=lo=>vLoyParts(lo).reduce((s,x)=>s+x[1],0);
function vLoyTick(lo){lo.loy=clamp((lo.loy??55)+(vLoyTarget(lo)-(lo.loy??55))*.08+(R()-.5)*2,0,100)}
/* gelir */
function vTax(lo){if(lo.exU>G.turn)return 0;return C(lo.city).pop*.025*law('vergi')*10*omul()*(lo.loy<25?.5:1)}
function kingGold(){if(!G.indep)return 0;const m=kc();let g=myVassals().reduce((s,lo)=>s+vTax(lo),0);const h=G.lords[m.hazinedar];if(h)g+=6+h.sk.tic;return g}
/* yasa değiştir */
function setKLaw(k,v){const ct=G.court;ct.klT=ct.klT||{};if((ct.klT[k]||-99)+4>G.turn||law(k)===v)return'';const up=k==='otorite'?v>law(k):v>law(k);
  G.laws[k]=v;ct.klT[k]=G.turn;for(const lo of myVassals())lo.loy=clamp(lo.loy+(up?-4:3),0,100);
  const o=KLAWS[k].o.find(x=>x[0]===v);log(`Ferman: ${KLAWS[k].ad} artık ${o[1]}.`,up?'r':'g');return`${KLAWS[k].ad}: ${o[1]}`}
/* divana ata */
function appoint(s,id){const m=kc(),ct=G.court;if((ct.myT[s]||-99)+3>G.turn)return'';const lo=G.lords[id]||null,old=G.lords[m[s]];if(old&&old===lo)return'';
  for(const x in m)if(m[x]===id)m[x]=null;
  if(old){addOp(old,-15,`${SEATS[s].ad}${hv(SEATS[s].ad,'lıktan')} aldı`);old.loy=clamp(old.loy-12,0,100)}
  m[s]=lo?lo.id:null;ct.myT[s]=G.turn;
  if(lo){addOp(lo,15,`${SEATS[s].ad} yaptı`);lo.loy=clamp(lo.loy+10,0,100);for(const o of myVassals())if(o!==lo&&o.amb==='koltuk'&&!mySeatOf(o))addOp(o,-4,'Koltuğu başkasına verdi');
    log(`${lo.name} (${C(lo.city).name}) ${SEATS[s].ad} oldu.`,'g')}
  return lo?`${lo.name} ${SEATS[s].ad} oldu.`:`${SEATS[s].ad}${hv(SEATS[s].ad,'lık')} boşaldı.`}
/* vasalları sancağa çağır */
const levyReady=()=>G.indep&&atWarAny('oyuncu')&&myVassals().length&&(G.court.levyT||-99)+8<=G.turn;
function levyChance(lo){return clamp(Math.round((lo.loy-22)*2.2+(mySeatOf(lo)==='maresal'?20:0)+(lo.fav>0?10:0)),5,97)}
function levyN(lo){const m=G.lords[kc().maresal];return Math.round(C(lo.city).gar*law('asker')*omul()*(m?1.3:1))}
function callLevy(){if(!levyReady())return'';G.court.levyT=G.turn;const res=[];let total=0;G.levies=G.levies||[];
  for(const lo of myVassals()){if(R()*100<levyChance(lo)){const n=Math.min(levyN(lo),Math.round(C(lo.city).gar*.7));if(n<4){res.push(`${lo.name}: gönderecek asker yok`);continue}
      const u={M:Math.round(n*.4),O:Math.round(n*.3),H:Math.round(n*.2),A:Math.max(0,n-Math.round(n*.4)-Math.round(n*.3)-Math.round(n*.2))};for(const t in u)G.army.u[t]+=u[t];
      C(lo.city).gar-=n;G.levies.push({u,city:lo.city,until:G.turn+8});total+=n;lo.loy=clamp(lo.loy-(law('asker')>=.5?6:3),0,100);res.push(`${lo.name}: ${n} asker`)}
    else{lo.loy=clamp(lo.loy-4,0,100);addOp(lo,-5,'Sancağa çağırdı');res.push(`${lo.name}: reddetti`)}}
  log(`Vasallar sancağa çağrıldı: ${total} asker geldi.`,total?'g':'r');return res.join(' · ')}
function levyTick(){if(!G.levies)return;for(const l of [...G.levies]){if(G.turn<l.until)continue;G.levies=G.levies.filter(x=>x!==l);let back=0;
  for(const t in l.u){const n=Math.min(G.army.u[t],l.u[t]);G.army.u[t]-=n;back+=n}if(C(l.city))C(l.city).gar+=Math.round(back*.85);log(`Vasal askerleri sürelerini doldurdu ve evlerine döndü (${back}).`)}}
/* tımar ver */
function grantFief(cid){const c=C(cid);if(!G.indep||!c||c.id===0||c.cap||c.lord!=="p"||c.siege)return'';const id=mkLord(newName(),24+Math.floor(R()*16),c.id,'oyuncu',{op:45});
  const lo=G.lords[id];c.lord=id;c.k='oyuncu';lo.loy=82;lo.grant=1;intSync();addUn(6);addTrust(2);log(`${c.name} tımar olarak Sir ${lo.name}’e verildi. Artık sana bağlı bir vasal.`,'g');return`${lo.name} artık ${c.name} lordu ve senin vasalın.`}
/* her tur: isyan ve kopma */
function kingTick(){if(!G.indep)return;kc();for(const lo of myVassals()){
  if(lo.loy<18&&R()<.1){const c=C(lo.city),d=hops(c.id),k2=REALMS.find(k=>G.kings[k]&&!KING[k].free&&G.cities.some(x=>x.k===k&&d[x.id]===1));
    if(k2&&lo.amb!=='huzur'){c.k=k2;lo.loy=60;for(const s in G.court.my)if(G.court.my[s]===lo.id)G.court.my[s]=null;addOp(lo,-30,'Ondan koptu');addUn(-10);
      log(`${lo.name} sana sırt çevirdi: ${c.name}, ${KN(k2)} krallığına katıldı!`,'r');news(`${lo.name}, ${c.name} ile birlikte ${KN(k2)} tarafına geçti.`,'oyuncu','r')}
    else if(!(lo.exU>G.turn)){lo.exU=G.turn+4;log(`${lo.name} (${C(lo.city).name}) vergisini ödemeyi reddetti.`,'r')}}}}
/* kancalar */
{const _r=realmTick;realmTick=function(){const ls=myVassals(),keep=ls.map(l=>l.loy);_r();ls.forEach((l,i)=>{l.loy=keep[i];vLoyTick(l)})}}
{const _m=mercTick;mercTick=function(){_m();levyTick()}}
{const _i=intrigueTick;intrigueTick=function(){_i();kingTick()}}
{const _g=goldFlow;goldFlow=function(){const r=_g(),k=kingGold();r.vi+=k;r.net+=k;return r}}
{const _a=accept;accept=function(kind,lo){const r=_a(kind,lo);if(G.indep&&G.court&&G.court.my&&G.lords[G.court.my.sansolye]&&kind!=='switch'){r.ch=clamp(r.ch+8,0,95);r.why.push(['Şansölyen',8])}return r}}
{const _a=advisor;advisor=function(){const A=_a();if(!G.indep)return A;const vs=myVassals();
  for(const lo of vs)if(lo.loy<30)A.push({lv:lo.loy<18?'r':'y',i:'hooded-assassin',k:'Vasal huzursuz',v:`${lo.name} · sadakat %${f0(lo.loy)}`,d:lo.loy<18?'Kopmak üzere: vergiyi düşür, ona koltuk ya da hediye ver.':'Sadakati düşüyor. Diplomasi > Krallığın bölümüne bak.',tab:'dip'});
  if(levyReady())A.push({lv:'y',i:'crossed-swords',k:'Vasallar hazır',v:`${vs.length} vasal`,d:'Savaştasın: vasallarını sancağa çağırabilirsin (Diplomasi).',tab:'dip'});
  const o={r:0,y:1,g:2};return A.sort((a,b)=>o[a.lv]-o[b.lv])}}
/* vasal olayları */
const vpick=f=>{const l=myVassals().filter(f||(()=>1));return l.length?pick(l):null};
IEV.push(
 {id:'vkitlik',w:()=>myVassals().length?5:0,run:()=>{const lo=vpick();if(!lo)return;const n=Math.round(40+C(lo.city).pop/25);
   return choose('Vasalın yardım istiyor','wheat',`${esc(lo.name)} (${esc(C(lo.city).name)}): “Efendim, hasat yandı. Halkım aç. ${n} altın yardım isterim.”`,[
   {t:`${n} altın gönder`,d:'Sadakati +12, görüşü +10, güvenilirlik +2.',ok:()=>G.pc.gold>=n,f:()=>{G.pc.gold-=n;lo.loy=clamp(lo.loy+12,0,100);addOp(lo,10,'Kıtlıkta yardım etti');addTrust(2);return`${lo.name} minnettar.`},c:'g'},
   {t:'Bu yıl vergisini affet',d:'4 tur vergi almazsın; sadakati +8.',f:()=>{lo.exU=G.turn+4;lo.loy=clamp(lo.loy+8,0,100);return'Vergi affedildi.'}},
   {t:'Reddet',d:'Sadakati −8, görüşü −6.',f:()=>{lo.loy=clamp(lo.loy-8,0,100);addOp(lo,-6,'Kıtlıkta yardım etmedi');return'Yardım gitmedi.'},c:'r'}])}},
 {id:'vkavga',w:()=>myVassals().length>=2?4:0,run:()=>{const a=vpick();if(!a)return;const b=vpick(x=>x!==a);if(!b)return;
   return choose('Vasallar arasında sınır kavgası','crossed-swords',`${esc(a.name)} (${esc(C(a.city).name)}) ile ${esc(b.name)} (${esc(C(b.city).name)}) bir orman ve değirmen yüzünden kavgalı. ${esc(a.name)} senden hakkı kendisine vermeni istiyor.`,[
   {t:`${a.name} haklı`,d:`${a.name}: sadakat +10. ${b.name}: sadakat −14, görüşü −15.`,f:()=>{a.loy=clamp(a.loy+10,0,100);b.loy=clamp(b.loy-14,0,100);addOp(a,8,'Kavgada yanını tuttu');addOp(b,-15,'Kavgada karşısında durdu');setRel(a,b,'kan');return`${a.name} kazandı.`}},
   {t:`${b.name} haklı`,d:`${b.name}: sadakat +10. ${a.name}: sadakat −14.`,f:()=>{b.loy=clamp(b.loy+10,0,100);a.loy=clamp(a.loy-14,0,100);addOp(b,8,'Kavgada yanını tuttu');addOp(a,-15,'Kavgada karşısında durdu');setRel(a,b,'kan');return`${b.name} kazandı.`}},
   {t:'Hakem ol (40 altın)',d:'Değirmeni sen alırsın, ikisine tazminat. İkisi de +3, ün +4.',ok:()=>G.pc.gold>=40,f:()=>{G.pc.gold-=40;a.loy=clamp(a.loy+3,0,100);b.loy=clamp(b.loy+3,0,100);addUn(4);return'Adil bir hüküm verdin.'},c:'g'}])}},
 {id:'vkoltuk',w:()=>myVassals().some(l=>l.amb==='koltuk'&&!mySeatOf(l))?4:0,run:()=>{const lo=vpick(l=>l.amb==='koltuk'&&!mySeatOf(l));if(!lo)return;const m=kc(),free=Object.keys(m).find(s=>!m[s]),s=free||pick(Object.keys(m)),old=G.lords[m[s]];
   return choose('Divanda koltuk isteği','scroll-unfurled',`${esc(lo.name)} (${esc(C(lo.city).name)}) yıllardır sadakatle hizmet ettiğini söylüyor ve ${SEATS[s].ad}${hv(SEATS[s].ad,'lık')} istiyor.${old?` Koltuk şu an ${esc(old.name)}’de.`:''}`,[
   {t:`${SEATS[s].ad} yap`,d:old?`${old.name} küser (sadakat −12).`:'Boş koltuğu doldurursun.',f:()=>{G.court.myT[s]=-99;return appoint(s,lo.id)},c:'g'},
   {t:'Sabretmesini söyle',d:'Sadakati −8.',f:()=>{lo.loy=clamp(lo.loy-8,0,100);addOp(lo,-6,'Koltuk vermedi');return'Beklemesini söyledin.'},c:'r'}])}},
 {id:'vdugun',w:()=>myVassals().length?2:0,run:()=>{const lo=vpick();if(!lo)return;
   return choose('Vasalının düğünü','party-flags',`${esc(lo.name)} kızını evlendiriyor ve seni şölene çağırıyor. Hükümdarın gelmesi aileye büyük şeref.`,[
   {t:'Değerli bir hediyeyle git (50 altın)',d:'Görüşü +12, sadakati +8, ün +3.',ok:()=>G.pc.gold>=50,f:()=>{G.pc.gold-=50;addOp(lo,12,'Düğününe geldi');lo.loy=clamp(lo.loy+8,0,100);addUn(3);return'Şölen unutulmazdı.'},c:'g'},
   {t:'Mektup gönder',d:'Görüşü −3.',f:()=>{addOp(lo,-3,'Düğününe gelmedi');return'Gitmedin.'}}])}},
 {id:'vihanet',w:()=>myVassals().some(l=>l.loy<35)?3:0,run:()=>{const lo=vpick(l=>l.loy<35);if(!lo)return;
   return choose('Casusların uyarıyor','hooded-figure',`${esc(lo.name)} (${esc(C(lo.city).name)}) komşu krallarla gizlice yazışıyor. Sadakati %${f0(lo.loy)}.`,[
   {t:'Rehine iste: oğlu sarayda yaşasın',d:'Kopamaz hale gelir: sadakat +15, görüşü −15.',f:()=>{lo.loy=clamp(lo.loy+15,0,100);addOp(lo,-15,'Oğlunu rehin aldı');return'Rehine saraya geldi.'}},
   {t:'Gönlünü al (60 altın, 4 tur vergi affı)',d:'Sadakat +12, görüşü +8.',ok:()=>G.pc.gold>=60,f:()=>{G.pc.gold-=60;lo.exU=G.turn+4;lo.loy=clamp(lo.loy+12,0,100);addOp(lo,8,'Gönlünü aldı');return'Şimdilik sakinleşti.'},c:'g'},
   {t:'Görmezden gel',d:'Kopma riski sürer.',f:()=>'Bekliyorsun.',c:'r'}])}});
/* ---------- arayüz ---------- */
function kingHTML(){if(!G.indep)return'';const vs=myVassals(),m=kc(),fief=myCities().filter(c=>c.id!==0&&!c.siege&&!c.cap);if(!vs.length&&!fief.length)return'';
  const al=vs.length?vs.reduce((s,l)=>s+l.loy,0)/vs.length:0,kg=kingGold(),ct=G.court;ct.klT=ct.klT||{};
  let h=`<h3 id="dj-realm">${ic('crown')} Krallığın</h3>${U.kmsg?`<div class="good-line">${esc(U.kmsg)}</div>`:''}<div class="kv"><span>Vasallar</span><b>${vs.length}</b>${vs.length?`<span>Ortalama sadakat</span><span><div class="meter"><i style="width:${al}%;background:${al>=50?'var(--good)':al>=30?'var(--gold)':'var(--bad)'}"></i></div><small class="sub">%${f0(al)}</small></span><span>Vasal vergisi</span><b>${f0(kg)} altın/tur</b>`:''}</div>`;
  if(vs.length){h+=`<h4>Fermanlar</h4><div class="klaws">${Object.entries(KLAWS).map(([k,L])=>{const cd=(ct.klT[k]||-99)+4-G.turn;return`<div class="klaw"><span>${ic(L.i)} <b>${L.ad}</b>${cd>0?` <small class="sub">· ${cd} tur sonra değişebilir</small>`:''}</span><div class="kseg">${L.o.map(([v,n,d])=>`<button class="sm" data-ka="law" data-k="${k}" data-v="${v}" aria-pressed="${law(k)===v}" title="${esc(d)}" ${cd>0&&law(k)!==v?'disabled':''}>${n}<small>${esc(d)}</small></button>`).join('')}</div></div>`}).join('')}</div>`;
    h+=`<h4>Divanın</h4><div class="kseats">${Object.keys(SEATS).map(s=>{const lo=G.lords[m[s]],cd=(ct.myT[s]||-99)+3-G.turn;return`<div class="kseat"><div>${ic(SEATS[s].i)} <b>${SEATS[s].ad}</b><small class="sub">${KSEAT[s]}</small></div>
      <select data-kseat="${s}" ${cd>0?'disabled':''} aria-label="${SEATS[s].ad}"><option value="">— boş —</option>${vs.map(l=>`<option value="${l.id}" ${lo===l?'selected':''}>${esc(l.name)} · ${esc(C(l.city).name)} · %${f0(l.loy)}${l.amb==='koltuk'&&l.ambKnown?' ★':''}</option>`).join('')}</select>${cd>0?`<small class="sub">${cd} tur sonra değişebilir</small>`:''}</div>`}).join('')}</div><p class="sub">Koltuk sahibinin sadakati +10. Görevden alınan küser. Koltuk bekleyen vasallar başkası atanınca kırılır.</p>`;
    if(atWarAny('oyuncu')){const rd=levyReady();h+=`<div class="row"><button class="pri" data-ka="levy" ${rd?'':'disabled'}>Vasalları sancağa çağır</button><span class="sub">${rd?`beklenen ~${f0(vs.reduce((s,l)=>s+levyN(l)*levyChance(l)/100,0))} asker, 8 tur kalır`:`${(G.court.levyT||-99)+8-G.turn} tur sonra yeniden`}</span></div>`}
    h+=`<h4>Vasalların</h4>${vs.sort((a,b)=>a.loy-b.loy).map(lo=>{const P=vLoyParts(lo),tg=P.reduce((s,x)=>s+x[1],0),st=mySeatOf(lo);
      return`<div class="vas"><div class="vh"><b>${esc(lo.name)}</b> <small class="sub">${esc(C(lo.city).name)} · ${f0(C(lo.city).pop)} nüfus · ${f0(C(lo.city).gar)} asker${st?` · ${SEATS[st].ad}`:''}${lo.exU>G.turn?' · vergiden muaf':''}</small><span class="${lo.loy>=50?'up':lo.loy>=30?'':'dn'}">%${f0(lo.loy)}${tg>lo.loy+2?' ↑':tg<lo.loy-2?' ↓':''}</span></div>
      <div class="meter"><i style="width:${lo.loy}%;background:${lo.loy>=50?'var(--good)':lo.loy>=30?'var(--gold)':'var(--bad)'}"></i></div><div class="why">${P.map(([t,v])=>`<span class="${v>=0?'up':'dn'}">${sg(v)} ${esc(t)}</span>`).join('')}</div>
      <small class="sub">Vergi ${f1(vTax(lo))} altın/tur</small></div>`}).join('')}`}
  if(fief.length)h+=`<h4>Tımar ver</h4><p class="sub">Elindeki bir şehri sadık bir şövalyene ver: doğrudan gelirini kaybedersin ama vergi ödeyen, sancağına gelen ve divanda oturabilecek bir vasal kazanırsın.</p>${fief.map(c=>`<div class="row"><span>${esc(c.name)} <small class="sub">· ${f0(c.pop)} nüfus · gelir ~${f0(c.pop*.03+Object.entries(c.prod).reduce((a,[g,v])=>a+v*GOODS[g].p*.35,0))}/tur</small></span><button class="sm" data-ka="fief" data-c="${c.id}">Tımar ver</button></div>`).join('')}`;
  return h}
$('pane').addEventListener('click',async e=>{const b=e.target.closest('[data-ka]');if(!b||b.disabled||BUSY||!G)return;e.stopPropagation();const d=b.dataset;let msg='';
  if(d.ka==='law')msg=setKLaw(d.k,+d.v);else if(d.ka==='levy')msg=callLevy();
  else if(d.ka==='fief'){const c=C(+d.c);if(await UI.ask('Tımar ver',`<p>${esc(c.name)} şehrini bir şövalyene tımar olarak vermek istiyor musun? Doğrudan gelirini kaybedersin; yeni lord sana bağlı bir vasal olur.</p>`,[{t:'Ver',v:1,pri:true},{t:'Vazgeç',v:0}]))msg=grantFief(+d.c)}
  U.kmsg=msg;save();render();U.kmsg=''},true);
$('pane').addEventListener('change',e=>{const s=e.target.closest('[data-kseat]');if(!s||!G)return;const msg=appoint(s.dataset.kseat,s.value);U.kmsg=msg;save();render();U.kmsg=''});
