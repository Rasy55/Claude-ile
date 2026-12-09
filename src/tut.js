/* =============== öğretici: ilk adımlar ve sekme ipuçları =============== */
const TUT=[
  {k:'upg',i:'upgrade',t:'Bir binayı geliştir',d:'Haritada bir binaya dokun, “Geliştir” düğmesine bas.',tab:'sec',ok:()=>G.flags.tUpg,r:{gold:40}},
  {k:'build',i:'hammer-nails',t:'Boş arsaya bina kur',d:'Artı işaretli bir arsaya dokun ve listeden bir yapı seç.',tab:'yapi',ok:()=>G.flags.tBuild,r:{odun:30,tas:20}},
  {k:'turn',i:'hourglass',t:'Üç mevsim geçir',d:'Üstteki “Turu bitir” ile zamanı ilerlet; her tur bir mevsim.',tab:'gun',ok:()=>G.turn>=3,r:{gold:30}},
  {k:'trade',i:'scales',t:'Pazarda alışveriş yap',d:'Pazar sekmesinde fazla malını sat ya da eksiğini al.',tab:'pazar',ok:()=>G.stats.traded>0,r:{gold:40}},
  {k:'rec',i:'crossed-swords',t:'Asker yaz',d:'Ordu sekmesinden birkaç asker topla; düşman er geç gelir.',tab:'ordu',ok:()=>G.flags.tRec,r:{ekmek:30}},
  {k:'gift',i:'shaking-hands',t:'Bir lorda hediye gönder',d:'Diplomasi sekmesinde bir lorda dokun ve hediye gönder.',tab:'dip',ok:()=>G.flags.tGift,r:{gold:50}},
  {k:'fest',i:'party-flags',t:'Şenlik ya da eser',d:'Halk sekmesinden şenlik düzenle ya da Yapılar’dan bir şehir eseri kur.',tab:'halk',ok:()=>G.flags.tFest||Object.keys(G.pc.works||{}).length,r:{gold:60}},
  {k:'pop',i:'family-house',t:'Nüfusu 700’e çıkar',d:'Ev kur, halkı doyur ve memnun tut.',tab:'halk',ok:()=>popTot()>=700,r:{gold:80,tas:30}}];
const rewTxt=r=>Object.entries(r).map(([g,v])=>`+${v} ${g==='gold'?'altın':GOODS[g].ad.toLocaleLowerCase('tr-TR')}`).join(', ');
function tutLeft(){const c=G.flags.tutC||{};return TUT.filter(q=>!c[q.k])}
function tutHTML(){if(G.flags.tutOff)return'';const c=G.flags.tutC||{},left=tutLeft();if(!left.length)return'';const done=TUT.length-left.length;
  const vis=left.slice().sort((a,b)=>(b.ok()?1:0)-(a.ok()?1:0)).slice(0,3);
  return`<div class="tut"><div class="advh"><h3>${ic('open-book')} İlk adımlar</h3><span><b class="mid">${done}/${TUT.length}</b> <button class="sm ghost" data-tutoff="1" title="Görev listesini gizle">Gizle</button></span></div>
  <div class="meter"><i style="width:${done/TUT.length*100}%;background:var(--gold)"></i></div>
  <ul class="tq">${vis.map(q=>{const ok=!!q.ok();return`<li class="${ok?'ok':''}"><span class="tqi">${ic(ok?'check-mark':q.i)}</span><span class="tqt" data-goto="${q.tab}" role="button" tabindex="0"><b>${esc(q.t)}</b><small>${esc(q.d)}</small></span>
    ${ok?`<button class="sm pri" data-tq="${q.k}">Ödülü al <small>${rewTxt(q.r)}</small></button>`:`<span class="tqr">${rewTxt(q.r)}</span>`}</li>`}).join('')}</ul></div>`}
function tutClaim(k){const q=TUT.find(x=>x.k===k);G.flags.tutC=G.flags.tutC||{};if(!q||G.flags.tutC[k]||!q.ok())return;G.flags.tutC[k]=1;
  for(const [g,v] of Object.entries(q.r)){if(g==='gold')G.pc.gold+=v;else G.pc.stock[g]=(G.pc.stock[g]||0)+v}
  log(`İlk adım tamamlandı: ${q.t} (${rewTxt(q.r)}).`,'g');if(!tutLeft().length){addUn(5);log('İlk adımları tamamladın. Artık şehrin senin ellerinde.','g')}}
/* eylem kancaları: başarılı olunca bayrak kaldır */
{const hook=(f,flag,cond)=>function(...a){const r=f.apply(this,a);if(r&&G&&(!cond||cond(a,r)))G.flags[flag]=1;return r};
  build=hook(build,'tBuild');upgrade=hook(upgrade,'tUpg');recruit=hook(recruit,'tRec');festival=hook(festival,'tFest');
  dipAct=hook(dipAct,'tGift',(a,r)=>a[0]==='gift'&&!/yetmiyor/.test(r))}
/* sekme ipuçları: her sekmeye ilk girişte bir kez */
const TIPS={
  sec:'Haritada bir binaya ya da boş arsaya dokun; burada ayrıntısı, geliştirme maliyeti ve üretimi çıkar.',
  yapi:'Bütün binaların tek listede. Seviye noktaları ne kadar yükselebileceğini gösterir; aşağıda kalıcı şehir eserleri var.',
  halk:'Beş sınıfın memnuniyeti vergi, yiyecek ve lüks mallara bağlı. %35’in altı isyan ya da komplo demektir.',
  pazar:'Kervan kapasiten tur başına sınırlı. “Oto sat” kutusu fazla malı her tur kendiliğinden satar.',
  ordu:'Asker yazmak köylüyü tarladan alır. Paralı asker hızlıdır ama her tur parası ödenir.',
  dip:'Lordların görüşü, güvenilirliğin ve divandaki oylar burada. Sözünü tutmak her anlaşmayı kolaylaştırır.',
  hane:'Hanedanın sürmeli: varisin yoksa ölünce oyun biter. Becerilerin tecrübeyle artar.',
  gun:'Olan biten her şeyin kaydı. Yeşil iyi, kırmızı kötü haber.'};
function tipSeen(){try{return JSON.parse(localStorage.getItem('kh_tips')||'{}')}catch(e){return{}}}
function tipHTML(tab){if(!TIPS[tab]||tipSeen()[tab])return'';return`<div class="tip">${ic('light-bulb')}<span>${esc(TIPS[tab])}</span><button class="x" data-tipx="${tab}" aria-label="İpucunu kapat">×</button></div>`}
function tipClose(tab){const s=tipSeen();s[tab]=1;try{localStorage.setItem('kh_tips',JSON.stringify(s))}catch(e){/* yok */}}
$('vsehir').addEventListener('click',e=>{const b=e.target.closest('[data-tq],[data-tutoff]');if(!b||!G)return;e.stopPropagation();
  if(b.dataset.tq)tutClaim(b.dataset.tq);else G.flags.tutOff=1;save();U._ck=null;render()},true);
$('pane').addEventListener('click',e=>{const b=e.target.closest('[data-tipx]');if(!b)return;e.stopPropagation();tipClose(b.dataset.tipx);b.parentNode.remove()},true);
