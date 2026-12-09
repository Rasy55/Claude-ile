/* =============== entrika arayüzü =============== */
function trustHTML(){const t=trustTxt();return`<div class="rep"><span>${ic('shaking-hands')} <b>Güvenilirlik</b></span><div class="meter"><i style="width:${G.trust}%;background:${G.trust>=60?'var(--good)':G.trust>=40?'var(--gold)':'var(--bad)'}"></i></div><b class="${t[2]}">${f0(G.trust)} · ${t[1]}</b>
  <small class="sub">Sözünü tutmak, borcunu ödemek ve müttefikine yardım etmek güveni artırır; ihanet, şantaj ve sebepsiz savaş düşürür. Bütün kabul şanslarını etkiler.</small></div>`}
function lawsHTML(){return`<h3>Krallığın yasaları</h3><div class="laws">
  <div>${ic('two-coins')}<b>${pct(law('vergi'))}</b><small>vasal vergisi</small></div><div>${ic('scales')}<b>${law('gumruk')?'%4':'yok'}</b><small>iç gümrük</small></div>
  <div>${ic('spears')}<b>${pct(law('asker'))}</b><small>asker yükümlülüğü</small></div><div>${ic('crown')}<b>${['Zayıf','Dengeli','Güçlü'][law('otorite')]}</b><small>taç otoritesi</small></div>
  <div>${ic('scroll-unfurled')}<b>${G.tribEx>G.turn?`${G.tribEx-G.turn} tur`:'yok'}</b><small>vergi imtiyazın</small></div></div>`}
function motionHTML(){const ct=G.court,m=ct.motion;let h='<h3>Divan gündemi</h3>';
  if(!m){h+=`<p class="sub">Şu an oylanacak bir önerge yok.${canPropose()?'':` Önerge sunmak için divanda koltuğun ya da 120 ünün olmalı${(ct.myMot||-99)+8>G.turn?` (bir sonraki önerge: ${ct.myMot+8-G.turn} tur sonra)`:''}.`}</p>${canPropose()?`<div class="row"><button class="sm pri" data-act="propose">Önerge sun</button></div>`:''}`;return h}
  const T=motTxt(m),V=voters(m),r=tally(m,false),tw=V.reduce((s,v)=>s+v.w,0);
  h+=`<div class="mot"><div class="mh">${ic(MOT[m.t].i)}<div><b>${esc(T.ad)}</b><div class="sub">${esc(T.d)}</div><small class="sub">Önergeyi veren: ${esc(T.by)} · oylama ${Math.max(0,m.due-G.turn)===0?'bu tur sonunda':`${m.due-G.turn} tur sonra`}</small></div></div>
   <div class="vbar"><i class="y" style="width:${r.y/tw*100}%"></i><i class="n" style="width:${r.n/tw*100}%"></i><span>${r.y} evet · ${r.n} hayır · ${tw-r.y-r.n} kararsız (geçmesi için evet > hayır)</span></div>
   <div class="row"><span class="sub">Senin oyun:</span><button class="sm ${m.my===1?'pri':''}" data-act="vote" data-x="1">Evet</button><button class="sm ${m.my===-1?'pri':''}" data-act="vote" data-x="-1">Hayır</button><button class="sm ${!m.my?'pri':''}" data-act="vote" data-x="0">Çekimser</button></div>
   <table class="tbl dv vt"><tbody>${V.filter(v=>v.kind!=='p').map(v=>{const st=stance(v,m),x=voteOf(v,m),lk=m.lock[v.id],tried=m.tried[v.id],my=m.my;
     const lo=v.lo,acts=[];if(my&&v.kind!=='king'&&!lk){if(!tried){acts.push(`<button class="sm" data-act="lobby" data-k="pers" data-l="${v.id}">İkna et %${persChance(v)}</button>`);acts.push(`<button class="sm" data-act="lobby" data-k="bribe" data-l="${v.id}" ${G.pc.gold<bribeCost(v)?'disabled':''}>${v.kind==='est'?'Bağış':'Rüşvet'} ${bribeCost(v)}</button>`)}
       if(lo&&lo.fav>0)acts.push(`<button class="sm" data-act="lobby" data-k="favor" data-l="${v.id}">İyiliğini iste</button>`);else if(lo&&!tried)acts.push(`<button class="sm" data-act="lobby" data-k="owe" data-l="${v.id}" title="Sana oy verir, sen ona iyilik borçlanırsın">Söz al %${clamp(loanChance(lo)+15,0,95)}</button>`);
       if(lo&&lo.sec&&lo.sec.known&&!lo.sec.used)acts.push(`<button class="sm warn" data-act="lobby" data-k="bm" data-l="${v.id}">Şantaj</button>`)}
     return`<tr><td><b>${esc(v.name)}</b>${v.seat?` <span class="tag">${SEATS[v.seat].ad}</span>`:''}<br><small class="sub" title="${esc(st.why.map(([t,n])=>`${t} ${sg(n)}`).join(' · '))}">${st.why.slice(0,3).map(([t,n])=>`${esc(t)} ${sg(n)}`).join(' · ')}${lo&&v.kind==='lord'&&!ambKnown(lo)?' · hırsı bilinmiyor':''}</small></td>
       <td>${v.w} oy</td><td class="${x>0?'up':x<0?'dn':''}"><b>${lk?'🔒 ':''}${x>0?'Evet':x<0?'Hayır':'Kararsız'}</b></td><td>${acts.join('')}</td></tr>`}).join('')}</tbody></table>
   ${!m.my?'<p class="sub">Lordları etkilemek için önce kendi oyunu seç.</p>':''}</div>`;return h}
function newsHTML(){const n=(G.news||[]).slice(0,8);if(!n.length)return'';return`<h3 id="dj-news">Saray haberleri</h3><ul class="news">${n.map(x=>`<li><small class="sub">${esc(dateTxt(x.t))}</small> ${esc(x.txt)}</li>`).join('')}</ul>`}
function intrLordHTML(lo){intSync();const s=lo.sec,a=ambKnown(lo)?AMB[lo.amb]:null,rels=Object.entries(lo.rel||{}).filter(([id])=>G.lords[id]);
  let h=`<div class="kv intr"><span>Hırsı</span><b>${a?`${ic(a.i)} ${a.ad} <small class="sub">${a.d}</small>`:'<i class="sub">bilinmiyor (casus gönder)</i>'}</b>
   <span>Sırrı</span><b>${s&&s.known?`<span class="dn">${SECRET[s.t].ad}</span> <small class="sub">${SECRET[s.t].d}${s.used?' (kullanıldı)':''}</small>`:lo.ambKnown&&!s?'<span class="sub">yok</span>':'<i class="sub">bilinmiyor</i>'}</b>
   <span>İyilik</span><b>${lo.fav>0?`<span class="up">Sana ${lo.fav} iyilik borçlu</span>`:lo.fav<0?`<span class="dn">Ona ${-lo.fav} iyilik borçlusun</span>`:'<span class="sub">borç yok</span>'}</b>
   ${rels.length?`<span>İlişkileri</span><b>${rels.map(([id,r])=>`<span class="${r==='kan'?'dn':'up'}">${esc(G.lords[id].name)} (${relTxt(r)})</span>`).join(', ')}</b>`:''}</div><div class="row">`;
  const cd=(t,n)=>(lo[t]||-99)+n>G.turn,en=isEnemy(myK(),lo.k);
  h+=`<button class="sm" data-act="intr" data-k="spy" data-l="${lo.id}" ${G.pc.gold<spyCost()||cd('spyT',6)?'disabled':''}>Casus gönder (${spyCost()} altın, %${spyChance(lo)})</button>`;
  if(!en)h+=`<button class="sm" data-act="intr" data-k="support" data-l="${lo.id}" ${G.pc.gold<supCost(lo)||cd('supT',8)?'disabled':''} title="Ona bir iyilik borçlandırır">Destek ol (${supCost(lo)} altın)</button>`;
  if(!en)h+=`<button class="sm" data-act="intr" data-k="loan" data-l="${lo.id}" ${cd('loanT',8)?'disabled':''} title="Altın alırsın, ona iyilik borçlanırsın">Borç iste (%${loanChance(lo)})</button>`;
  if(lo.fav>0&&!en)h+=`<button class="sm pri" data-act="intr" data-k="favor" data-l="${lo.id}">İyiliğini iste ▸</button>`;
  if(s&&s.known&&!s.used)h+=`<button class="sm warn" data-act="intr" data-k="blackmail" data-l="${lo.id}">Şantaj ▸</button>`;
  if(s&&s.known)h+=`<button class="sm warn" data-act="intr" data-k="expose" data-l="${lo.id}">İfşa et</button>`;
  const mt=medTarget(lo);if(mt&&!en)h+=`<button class="sm" data-act="intr" data-k="mediate" data-l="${lo.id}" ${cd('medT',8)?'disabled':''}>${esc(mt.name)} ile barıştır (%${medChance(lo)})</button>`;
  return h+'</div>'}
async function intrUI(k,lo){let x=null;
  if(k==='favor'){x=await ask('İyiliğini iste',`<p>${esc(lo.name)} sana ${lo.fav} iyilik borçlu. Ne isteyeceksin?</p>`,[{t:`Altın (${lo.king?150:80})`,v:'gold'},{t:`Asker (${lo.king?30:15})`,v:'troops'},{t:'Kralın yanında beni övsün',v:'praise',dis:G.indep||!kingLo()||lo.king},{t:'Vazgeç',v:null,pri:1}]);if(!x)return}
  if(k==='blackmail'){const ct=G.court,seat=ct&&Object.keys(ct.seats).find(z=>ct.seats[z]===lo.id);
    x=await ask('Şantaj',`<p>${esc(lo.name)} sırrının (${SECRET[lo.sec.t].ad.toLocaleLowerCase('tr-TR')}) açılmasından korkuyor. Karşılığında ne isteyeceksin? Şantajın duyulma ihtimali %20.</p>`,[{t:`Altın (${lo.king?250:120})`,v:'gold'},{t:'Üç iyilik',v:'favor'},...(seat?[{t:`${SEATS[seat].ad}${hv(SEATS[seat].ad,'lığı')} bıraksın`,v:'seat'}]:[]),...(lo.king&&lo.k===G.liege&&!G.indep?[{t:'İki yıl vergi muafiyeti',v:'exempt'}]:[]),{t:'Vazgeç',v:null,pri:1}]);if(!x)return}
  if(k==='expose'){const ok=await ask('İfşa et',`<p>${esc(lo.name)} hakkındaki sırrı (${SECRET[lo.sec.t].ad.toLocaleLowerCase('tr-TR')}) herkese açarsan o lord rezil olur ve sana düşman olur. Yakınları da sana kırılır.</p>`,[{t:'Vazgeç',v:0},{t:'İfşa et',v:1,pri:1}]);if(!ok)return}
  const m=await intrAct(k,lo,x);if(m)await ask('Entrika',`<p>${esc(m)}</p>`,[{t:'Tamam',v:1,pri:1}])}
async function proposeUI(){const o=motionOpts();if(!o.length)return;
  const t=await ask('Önerge sun',`<p>Divana hangi önergeyi sunacaksın? Oylama 2 tur sonra yapılır; o zamana kadar lordları ikna etmeye çalışabilirsin.</p>`,[...o.map((x,i)=>({t:MOT[x.t].ad+(x.x!=null?`: ${x.t==='savas'?KS(x.x):'mevcut savaş'}`:''),d:MOT[x.t].d(x.x),v:i})),{t:'Vazgeç',v:-1,pri:1}]);
  if(t<0||t==null)return;newMotion(o[t].t,o[t].x,'p')}
/* =============== yapılar: bütün binalara genel bakış =============== */
function paneYapi(){const pc=G.pc,ps=pc.plots.filter(p=>p.b),free={};for(const p of pc.plots)if(!p.b)free[p.slot]=(free[p.slot]||0)+1;
  const lv=ps.reduce((s,p)=>s+p.lvl,0)+pc.walls,mx=ps.reduce((s,p)=>s+BLD[p.b].max,0)+3,gl=g=>GOODS[g].ad.toLocaleLowerCase('tr-TR');
  let h=`<div class="pn"><h2>Yapılar</h2><div class="ychips"><span><b>${ps.length}</b>/${pc.plots.length} arsa dolu</span><span><b>${lv}</b>/${mx} toplam seviye</span>${Object.keys(SLOTN).map(k=>free[k]?`<span>${free[k]} boş ${SLOTN[k]}</span>`:'').join('')}</div><div class="ylist">`;
  const row=(i,b,l,max,cost,why,prod,act)=>`<div class="yrow" style="--cat:${CATC[BLD[b].cat]}">${thumb(b,l,'thumb s')}<div class="yi"><div><b>${BLD[b].ad}</b> <span class="pips">${Array.from({length:max},(_,k)=>`<i class="${k<l?'on':''}"></i>`).join('')}</span></div><small>${prod}</small>
     <div class="yc">${cost?`<span class="cost">${costHTML(cost)}</span>`:'<small class="up">En yüksek seviye</small>'}<span class="yb">${cost?`<button class="sm ${why?'':'pri'}" data-act="${act}" data-p="${i}" ${why?`disabled title="${why}"`:''}>Geliştir</button>`:''}${cost&&why?`<small class="dn ywhy">${esc(why)}</small>`:''}<button class="sm" data-act="ygo" data-p="${i}">Göster</button></span></div></div></div>`;
  const rows=[...ps].sort((a,b)=>Object.keys(CATN).indexOf(BLD[a.b].cat)-Object.keys(CATN).indexOf(BLD[b.b].cat)||(a.b===b.b?a.i-b.i:BLD[a.b].ad.localeCompare(BLD[b.b].ad,'tr')));
  for(const p of rows){const B=BLD[p.b],e=plotEst(p),io=e?[...Object.entries(e.o).map(([g,v])=>`+${f1(v)} ${gl(g)}`),...Object.entries(e.i).map(([g,v])=>`<span class="dn">−${f1(v)} ${gl(g)}</span>`)]:[];
    const prod=io.length?io.join(', ')+(e.st<.5&&Object.keys(B.w).length?' <span class="dn">(işçi yok)</span>':''):`<span class="sub">${B.d.split('.')[0]}.</span>`;
    h+=row(p.i,p.b,p.lvl,B.max,p.lvl<B.max?upgradeCost(p.i):null,p.lvl<B.max?canUpgrade(p.i):'',prod,'yupg')}
  h+=row('sur','sur',pc.walls,3,pc.walls<3?wallCost():null,pc.walls<3&&!canPay(wallCost())?'Kaynak yetmiyor.':'','<span class="sub">Kuşatmayı yavaşlatır.</span>','ywall');
  h+='</div>'+worksHTML();h+=`<h3>Yeni bina kur</h3><div class="ygrid">${Object.keys(BLD).filter(b=>b!=='konak'&&b!=='sur').map(b=>{const B=BLD[b],c=bCost(b,1),n=free[B.slot]||0,ok=n&&canPay(c),cnt=ps.filter(p=>p.b===b).length;
    return`<div class="ycard" style="--cat:${CATC[B.cat]}">${thumb(b,1,'thumb m')}<b>${B.ad}</b><small class="sub">${SLOTN[B.slot]} · ${cnt?`${cnt} adet var`:'yok'}</small><span class="cost">${costHTML(c)}</span>${n&&!ok?`<small class="dn">${missTxt(c)}</small>`:''}<button class="sm ${ok?'pri':''}" data-act="ybuild" data-b="${b}" aria-label="${B.ad}: ${n?'inşa et':`boş ${SLOTN[B.slot]} yok`}" ${ok?'':'disabled'}>${n?'İnşa et':`Boş ${SLOTN[B.slot]} yok`}</button></div>`}).join('')}</div></div>`;return h}
