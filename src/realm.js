/* =============== krallık içi siyaset: divan, rakip, hizip, naiplik =============== */
const SEATS={
  maresal:{ad:'Mareşal',i:'crossed-swords',d:'Ordun %10 daha güçlü; savaş katkın iki kat sayılır.'},
  hazinedar:{ad:'Hazinedar',i:'two-coins',d:'Her tur +12 altın maaş; kervan kapasitesi +30.'},
  sansolye:{ad:'Şansölye',i:'scroll-unfurled',d:'Tüm diplomatik tekliflerde +12; krala ödediğin vergi yarıya iner.'}};
const seatOf=()=>{const s=G.court&&G.court.seats;if(!s)return null;return Object.keys(s).find(k=>s[k]==='p')||null};
const regentMe=()=>!!(G.court&&G.court.regency&&G.court.regency.regent==='p'&&G.court.regency.k===G.liege&&!G.indep);
function addOp(lo,v,txt){if(!lo)return;lo.op=clamp(lo.op+v,-100,100);if(txt){lo.mem=lo.mem||[];lo.mem.unshift({t:G.turn,v:Math.round(v),txt});lo.mem.length=Math.min(lo.mem.length,6)}}
function realmLords(k=myK()){return Object.values(G.lords).filter(lo=>!lo.king&&C(lo.city)&&C(lo.city).k===k&&C(lo.city).lord===lo.id)}
const kingLo=(k=G.liege)=>G.lords[G.kings[k]];
const rivalLo=()=>G.court&&G.court.rival&&G.lords[G.court.rival]||null;
function avgLoy(k){const ls=realmLords(k);return ls.length?ls.reduce((s,l)=>s+(l.loy??55),0)/ls.length:60}

/* divanı kur ya da yeni krallığa göre yenile */
function courtSync(){if(!G)return;
  if(!G.court)G.court={realm:null,seats:{maresal:null,hazinedar:null,sansolye:null},rival:null,faction:null,regency:null,loans:[],cd:{},seatAsk:0,peaceAsk:0};
  const ct=G.court,k=G.indep?null:G.liege;
  for(const lo of Object.values(G.lords))if(lo.loy==null)lo.loy=Math.round(45+R()*30);
  if(ct.realm!==k){ct.realm=k;ct.faction=null;ct.regency=ct.regency&&ct.regency.k===k?ct.regency:null;
    ct.seats={maresal:null,hazinedar:null,sansolye:null};
    if(k){const ls=realmLords(k).sort((a,b)=>b.un-a.un);const keys=Object.keys(ct.seats);ls.slice(0,2).forEach((lo,i)=>ct.seats[keys[i]]=lo.id);
      const rv=ls.find(l=>l.tr.includes('hirsli'))||ls[ls.length-1];ct.rival=rv?rv.id:null;if(rv){addOp(rv,-30-Math.max(0,rv.op),'Blackwater’ın yükselişini kıskanıyor');rv.rival=true}}
    else ct.rival=null}
  for(const s in ct.seats){const v=ct.seats[s];if(v&&v!=='p'&&(!G.lords[v]||C(G.lords[v].city).k!==k))ct.seats[s]=null}
  if(ct.rival&&!G.lords[ct.rival])ct.rival=null}

/* her tur */
function realmTick(){courtSync();const ct=G.court;
  /* sadakat (lordların kendi krallarına bağlılığı) */
  for(const lo of Object.values(G.lords)){if(lo.king)continue;const king=G.lords[G.kings[C(lo.city).k]];if(!king){lo.loy=60;continue}
    let b=58;if(king.tr.includes('adil'))b+=10;if(king.tr.includes('cimri'))b-=10;if(king.tr.includes('hirsli'))b-=5;if(lo.tr.includes('hirsli'))b-=12;if(king.age<16)b-=12;if(C(lo.city).k===G.laws?.realm)b+=(G.laws.otorite-1)*6;
    for(const w of G.wars){const s=w.A.includes(C(lo.city).k)?'A':w.D.includes(C(lo.city).k)?'D':null;if(s)b-=Math.min(20,(w.ex?w.ex[s]:0)/3)}
    lo.loy=clamp((lo.loy??55)+(b-(lo.loy??55))*.06+(R()-.5)*2,0,100)}
  if(G.indep)return;
  const king=kingLo();if(!king)return;
  /* divan koltuğu kaybı */
  const s=seatOf();if(s&&king.op<5&&!regentMe()){ct.seats[s]=null;G.flags.seatLost=s}
  /* rakip yoksa zamanla yeni biri çıkar */
  if(!ct.rival&&G.un>=90&&R()<.03){const c=realmLords().filter(l=>!l.married).sort((a,b)=>a.op-b.op)[0];if(c){ct.rival=c.id;c.rival=true;addOp(c,-25,'Ününü çekemiyor');log(`${c.name} (${C(c.city).name}) sarayda sana karşı konuşmaya başladı: yeni bir rakibin var.`,'r')}}
  /* hizip */
  const f=ct.faction;
  if(!f){const ls=realmLords(),unhappy=ls.filter(l=>l.loy<38);
    if(unhappy.length>=1&&(avgLoy(G.liege)<42||king.age<16)&&R()<.06*[1.6,1,.5][law('otorite')]){const goal=G.claims[G.liege]||king.age<16&&G.un>=150?'taht':'vergi';
      ct.faction={goal,members:unhappy.map(l=>l.id),me:false,lead:unhappy.sort((a,b)=>b.un-a.un)[0].id,since:G.turn,invited:false};log(`${KN(G.liege)} içinde hoşnutsuz lordlar bir hizip kurdu (${goal==='taht'?'tahtı değiştirmek':'vergileri düşürmek'} için).`,'r')}}
  else{f.members=f.members.filter(id=>G.lords[id]&&C(G.lords[id].city).k===G.liege);for(const l of realmLords())if(l.loy<32&&!f.members.includes(l.id)&&R()<.15)f.members.push(l.id);
    if(!f.members.length&&!f.me||G.turn-f.since>28)ct.faction=null}}
function factionPow(){const f=G.court&&G.court.faction;if(!f)return 0;return f.members.reduce((s,id)=>s+(G.lords[id]?C(G.lords[id].city).gar:0),0)+(f.me?apow(G.army.u)+G.pc.walls*30:0)}
function kingPow(k=G.liege){const A=G.armies[k];return(A?apow(A.u):0)+(capOf(k)?capOf(k).gar:0)}

/* =============== savaş: hedef, yorgunluk, barış şartları, ödül =============== */
function warInit(w){if(w.ex)return w;w.ex={A:0,D:0};w.contrib=w.contrib||0;w.wins=w.wins||0;
  const att=capOf(w.A[0]),d=att?hops(att.id):{};const cs=G.cities.filter(c=>w.D.includes(c.lord==='p'?myK():c.k)&&!c.cap&&(c.id!==0||w.D[0]==='oyuncu'));
  const g=cs.sort((a,b)=>(d[a.id]??9)-(d[b.id]??9))[0]||G.cities.find(c=>w.D.includes(c.k)&&(c.id!==0||w.D[0]==='oyuncu'));w.goal=g?g.id:null;return w}
function myContrib(v,won){for(const w of G.wars){if(!(w.A.includes(myK())||w.D.includes(myK())))continue;warInit(w);w.contrib+=v*(seatOf()==='maresal'?2:1);if(won)w.wins++}}
function warSide(w,k){return w.A.includes(k)?'A':w.D.includes(k)?'D':null}
function peaceForecast(w){warInit(w);const s=w.score,age=G.turn-w.start,g=w.goal!=null?C(w.goal):null;
  const t=[];t.push(`(En erken 5. turda) Skor +45’e çıkarsa ya da +25’in üstündeyken ${KS(w.D[0])} yorgunluğu 40’ı geçerse ${KS(w.D[0])} teslim olur${g?` ve ${g.name} el değiştirir`:''}.`);
  t.push(`Skor −45’e inerse ya da −25’in altındayken ${KS(w.A[0])} yorgunluğu 40’ı geçerse ${KS(w.A[0])} geri çekilir.`);
  t.push(`İki taraf da 60 yorgunluğu geçerse ya da savaş 7 yılı bulursa beyaz barış olur (şimdi ${Math.floor(age/4)} yıl ${age%4} mevsim).`);return t}
async function warTick(){for(const w of [...G.wars]){warInit(w);const age=G.turn-w.start;
    w.ex.A+=1.3;w.ex.D+=1.3;
    for(const c of G.cities){if(!c.siege)continue;const sd=warSide(w,c.lord==='p'?myK():c.k);if(sd)w.ex[sd]+=1.5}
    const g=w.goal!=null?C(w.goal):null;if(g&&w.A.includes(g.lord==='p'?myK():g.k))w.score+=2.5;
    const pl=w.A[0]==='oyuncu'||w.D[0]==='oyuncu';if(pl)continue;
    if(regentMe()&&warSide(w,G.liege)&&w[warSide(w,G.liege)][0]===G.liege)continue; /* naip: barışı sen yaparsın */
    const s=w.score,r=R();let res=null;
    if(age>=5&&(s>=45||(s>=25&&w.ex.D>=40&&r<.6)))res='A';else if(age>=5&&(s<=-45||(s<=-25&&w.ex.A>=40&&r<.6)))res='D';else if((w.ex.A>=60&&w.ex.D>=60&&r<.5)||age>=28)res='W';
    if(res)await settleWar(w,res)}}
function transferCity(c,k){const old=c.lord;if(old&&old!=='p'&&G.lords[old]&&!G.lords[old].king)delete G.lords[old];c.k=k;c.siege=null;c.lord=mkLord(newName(),30,c.id,k,{op:isEnemy(k,myK())?-20:0});G.lords[c.lord].loy=60}
async function settleWar(w,res){const win=res==='A'?w.A[0]:res==='D'?w.D[0]:null,lose=res==='A'?w.D[0]:res==='D'?w.A[0]:null;
  let ceded=null;const g=w.goal!=null?C(w.goal):null;
  if(res==='A'&&g&&w.D.includes(g.lord==='p'?myK():g.k)&&!g.cap&&(g.id!==0||w.D[0]==='oyuncu'))ceded=g;
  const msg=res==='W'?`Beyaz barış: ${w.A.map(KS).join(', ')} ile ${w.D.map(KS).join(', ')} yorgun düştü, kimse toprak kazanmadı.`
    :`Barış: ${KN(lose)}, ${KN(win)} karşısında yenilgiyi kabul etti${ceded?`; ${ceded.name} ${KS(win)} eline geçti`:''}.`;
  endWar(w,msg);
  if(ceded){if(ceded.id===0){G.liege=win;for(const c of myCities())c.k=win;courtSync();addOp(kingLo(win),-10,'Yeni vasal');log(`Barış antlaşmasıyla Blackwater ${KN(win)} topraklarına geçti. Artık ${KN(win)} vasalısın.`,'r')}
    else if(ceded.lord==='p'){ceded.k=win;ceded.lord=mkLord(newName(),30,ceded.id,win);log(`${ceded.name} antlaşmayla elinden alındı.`,'r')}
    else transferCity(ceded,win);if(win)G.rel[rk(win,lose)]=Math.min(rel(win,lose),-30)}
  const ms=warSide(w,myK());if(ms)await warReward(w,res===ms,res==='W',ceded&&ceded.id!==0&&warSide(w,ceded.k)===ms?ceded:null)}
async function warReward(w,won,white,ceded){const king=kingLo(),c=w.contrib||0;let txt=`<p>${white?'Savaş beyaz barışla bitti.':won?'Tarafın savaşı kazandı!':'Tarafın savaşı kaybetti.'}</p><p>Senin katkın: <b>${f0(c)}</b> puan (${w.wins||0} zafer).</p>`;
  if(G.indep||!king){if(won||white)addUn(won?20:5);await UI.ask('Savaş bitti',txt,[{t:'Tamam',v:1,pri:1}]);return}
  if(!c){addOp(king,-5,'Savaşta yanında görmedi');await UI.ask('Savaş bitti',txt+`<p class="sub">Savaşa katılmadın; kral bunu unutmayacak.</p>`,[{t:'Tamam',v:1,pri:1}]);return}
  if(!won){const op=Math.min(12,c/5);addOp(king,op,'Kaybedilen savaşta yanında durdu');addUn(Math.round(c/10));await UI.ask('Savaş bitti',txt+`<p>Kral yenilgiye rağmen cesaretini gördü: görüşü +${f0(op)}.</p>`,[{t:'Tamam',v:1,pri:1}]);return}
  const gold=Math.round((white?10:30)+c*(white?1:2.2)),un=Math.round((white?3:10)+c/(white?8:4)),op=Math.min(25,c/3);
  G.pc.gold+=gold;addUn(un);addOp(king,op,'Savaştaki hizmetin');
  txt+=`<p>Kral ${esc(king.name)} seni ödüllendirdi: <b>+${gold} altın</b>, ün +${un}, görüşü +${f0(op)}.</p>`;
  if(ceded&&c>=30){const rv=rivalLo();const v=await UI.ask('Zafer ve tımar',txt+`<p>Antlaşmayla alınan <b>${esc(ceded.name)}</b> (${f0(ceded.pop)} nüfus) için bir lord gerekiyor. Katkın en büyüklerden; kral şehri sana tımar olarak vermeyi teklif ediyor.</p><p class="sub">Tımar gelir ve unvan getirir ama diğer lordlar kıskanır${rv?`, özellikle ${esc(rv.name)}`:''}.</p>`,
      [{t:'Tımarı kabul et',d:`${ceded.name} senin olur`,v:1,pri:1},{t:'Yerine altın iste',d:'+150 altın, lordlar memnun',v:0}]);
    if(v){const old=ceded.lord;if(old&&G.lords[old]&&!G.lords[old].king)delete G.lords[old];ceded.lord='p';ceded.k=G.liege;addUn(25);for(const l of realmLords())addOp(l,l.rival?-15:-5,`${ceded.name} tımarını sana verdiler`);log(`Kral ${king.name} ${ceded.name} şehrini sana tımar olarak verdi!`,'g')}
    else{G.pc.gold+=150;for(const l of realmLords())addOp(l,4,'Tımarda gözü yoktu');log('Tımar yerine 150 altın aldın.','g')}return}
  await UI.ask('Savaş bitti',txt,[{t:'Tamam',v:1,pri:1}])}
/* oyuncunun yönettiği (ya da naip olarak yönettiği) savaşlarda barış görüşmeleri */
async function peaceTalks(){for(const w of [...G.wars]){warInit(w);const lead=w.A[0]==='oyuncu'||w.D[0]==='oyuncu'||regentMe()&&(w.A[0]===G.liege||w.D[0]===G.liege);if(!lead)continue;
    const ms=warSide(w,myK()),es=ms==='A'?'D':'A',enemy=w[es][0],s=scoreMine(w),lo=G.lords[G.kings[enemy]];if(!lo)continue;const g=w.goal!=null?C(w.goal):null;
    const gain=g&&warSide(w,g.lord==='p'?myK():g.k)===es&&!g.cap?g:null,repar=Math.round(60+Math.max(0,s)*3);
    if((w.pT||-99)+4<=G.turn&&s>=25&&(w.ex[es]>=30||s>=45)&&R()<.5){w.pT=G.turn;const v=await UI.ask(`${KN(enemy)} barış istiyor`,`<p>Savaş skoru <b class="up">${sg(s)}</b>, düşman yorgunluğu ${f0(w.ex[es])}. ${esc(KN(enemy))} şartlarını kabul etmeye hazır.</p>`,
        [{t:'Savaşa devam',v:0},...(gain?[{t:`${gain.name} şehrini iste`,d:'Şehir senin olur',v:2,pri:1}]:[]),{t:`${repar} altın tazminat iste`,v:1,pri:!gain},...(w.why==='bağımsızlık isyanı'?[{t:'Bağımsızlığımı tanısınlar',d:'Ün +40',v:3}]:[])]);
      if(v===2){endWar(w,`${KN(enemy)} ile barış: ${gain.name} artık senin.`);const old=gain.lord;if(old&&G.lords[old]&&!G.lords[old].king)delete G.lords[old];gain.lord='p';gain.k=myK();addUn(30)}
      if(v===1){endWar(w,`${KN(enemy)} ile barış: ${repar} altın tazminat aldın.`);G.pc.gold+=repar;addUn(12)}
      if(v===3){endWar(w,`${KN(enemy)} bağımsızlığını tanıdı.`);addUn(40)}}
    else if((w.wT||-99)+4<=G.turn&&w.ex[ms]>=55&&w.ex[es]>=55&&s>-25&&s<25&&R()<.4){w.wT=G.turn;const v=await UI.ask('Beyaz barış önerisi',`<p>İki taraf da tükendi (yorgunluk: sen ${f0(w.ex[ms])}, onlar ${f0(w.ex[es])}). ${esc(KN(enemy))} kimsenin bir şey kazanmadığı bir barış öneriyor${w.why==='bağımsızlık isyanı'?' ve bağımsızlığını tanıyor':''}.</p>`,[{t:'Savaşa devam',v:0},{t:'Kabul et',v:1,pri:1}]);
      if(v)endWar(w,`${KN(enemy)} ile beyaz barış yapıldı.`)}
    else if((w.sT||-99)+4<=G.turn&&s<=-35&&R()<.35){w.sT=G.turn;/* reddedilen şartlar en erken 4 tur sonra yeniden gelir */const cede=myCities().filter(c=>c.id!==0);const v=await UI.ask(`${KN(enemy)} teslimiyet istiyor`,`<p>Savaş kötü gidiyor (skor <b class="dn">${sg(s)}</b>). ${esc(KN(enemy))} barış için şartlarını sundu.</p>`,
      [{t:'Reddet, savaş sürsün',v:0},{t:'250 altın öde',v:1,dis:G.pc.gold<250},...(cede.length?[{t:`${cede[0].name} şehrini ver`,v:2}]:[]),...(w.why==='bağımsızlık isyanı'?[{t:'Yeniden biat et',v:3,pri:1}]:[])]);
      if(v===1){G.pc.gold-=250;endWar(w,`${KN(enemy)} ile barış: 250 altın ödendi.`)}
      if(v===2){const c=cede[0];c.lord=mkLord(newName(),30,c.id,enemy);c.k=enemy;endWar(w,`${KN(enemy)} ile barış: ${c.name} verildi.`)}
      if(v===3){endWar(w,`Yeniden ${KN(enemy)} tacına biat ettin.`);G.indep=false;G.liege=enemy;for(const c of myCities())c.k=enemy;addUn(-30);G.pc.gold=Math.max(0,G.pc.gold-100);lo.op=-20;courtSync()}}}}
/* vasal olarak krala barış tavsiyesi */
function urgePeaceChance(w){warInit(w);const king=kingLo();if(!king)return{ch:0,why:[]};const ms=warSide(w,G.liege),s=ms==='A'?w.score:-w.score,why=[];let ch=0;const add=(v,t)=>{ch+=v;why.push([t,Math.round(v)])};
  add(-12,'Kral savaştan kolay vazgeçmez');add(king.op/2,'Kralın sana görüşü');add(w.ex[ms]/1.5,'Krallığın yorgunluğu');if(s>0)add(s/2,'Kazanıyorsunuz: iyi şartlar');else add(s/3,'Kaybediyorsunuz');
  if(seatOf()==='sansolye')add(15,'Şansölyesin');if(seatOf())add(5,'Divandasın');add(skillM('dip')*3,'Diplomasi becerin');return{ch:clamp(Math.round(ch),2,95),why}}
async function urgePeace(w){const a=urgePeaceChance(w);G.court.peaceAsk=G.turn;gainXP('dip',8);const king=kingLo();
  if(R()*100<a.ch){const ms=warSide(w,G.liege),s=ms==='A'?w.score:-w.score;const res=s>=25?ms:s<=-25?(ms==='A'?'D':'A'):'W';addOp(king,3,'Akıllıca bir barış tavsiyesi');await settleWar(w,res);return'Kral tavsiyeni dinledi ve barış yaptı.'}
  addOp(king,-4,'Barış tavsiyesi hoşuna gitmedi');return'Kral reddetti: “Bu savaşı ben bitiririm.”'}

/* =============== naiplik =============== */
async function startRegency(k,lo,ch){const old=lo.name;lo.name=ch.name;lo.age=ch.age;lo.kids=lo.kids.filter(x=>x!==ch);lo.op=Math.round(lo.op*.6);lo.un=Math.round(lo.un*.6);lo.tr=[pick(['adil','sabirli','cesur','kurnaz'])];
  log(`${KN(k)} Kralı ${old} öldü. Tahtın varisi ${ch.name} henüz ${ch.age} yaşında: krallığı bir naip yönetecek.`,'r');
  const mine=!G.indep&&G.liege===k;let regent=null;
  if(mine){courtSync();const myScore=(lo.op+30)/2+G.un/4+(seatOf()?25:0)+(G.claims[k]?20:0)+G.P.sk.dip*3,ls=realmLords(k),best=ls.sort((a,b)=>(b.un/4+b.loy/3)-(a.un/4+a.loy/3))[0],bs=best?best.un/4+best.loy/3:0;
    if(myScore>bs){const v=await UI.ask('Naiplik teklifi',`${evScene('throne-king')}<div class="evh">${UI.ic('throne-king','ic big')}<p>Kral ${esc(old)} öldü. Genç ${esc(ch.name)} (${ch.age}) yetişkin olana dek divan krallığı yönetecek bir naip arıyor ve gözler sende.</p></div><p>Naip olarak: krala vergi ödemezsin, her tur 20 altın alırsın, krallığın savaşlarında barışa sen karar verirsin. Genç kral büyüyünce sana minnettar olur.</p><p class="sub">Tahtı gasp etmek de mümkün olacak, ama lordlar bunu affetmez.</p>`,
        [{t:'Naipliği kabul et',v:1,pri:1},{t:'Reddet',d:'Başka bir lord naip olur',v:0}]);
      if(v){regent='p';addUn(25);addOp(lo,20,'Naibi oldun');log(`${G.P.name}, genç Kral ${ch.name} adına ${KN(k)} naibi oldu.`,'g')}}
    if(!regent&&best){regent=best.id;log(`${best.name} (${C(best.city).name}) ${KN(k)} naibi oldu.`);for(const l of ls)if(l!==best)l.loy-=8}}
  else{const best=realmLords(k).sort((a,b)=>b.un-a.un)[0];if(best){regent=best.id;log(`${best.name} ${KN(k)} naibi oldu.`)}}
  if(G.court&&!G.indep&&G.liege===k)G.court.regency={k,regent:regent||'?',until:G.turn+Math.max(6,(16-ch.age)*4),king:lo.id}}
function regencyTick(){const rg=G.court&&G.court.regency;if(!rg)return null;const lo=G.lords[rg.king];if(!lo||G.kings[rg.k]!==lo.id){G.court.regency=null;return null}
  if(G.turn>=rg.until||lo.age>=16){G.court.regency=null;const me=rg.regent==='p'&&!G.indep&&G.liege===rg.k;
    if(me){addOp(lo,30,'Tahtını korudun');addUn(35);log(`Genç Kral ${lo.name} tahtına oturdu ve naipliğine teşekkür etti.`,'g');return'end-me'}
    log(`${KN(rg.k)} Kralı ${lo.name} reşit oldu; naiplik sona erdi.`);return'end'}return null}
async function usurp(){const rg=G.court.regency;if(!rg||rg.regent!=='p')return;const lo=G.lords[rg.king];
  const ok=await UI.ask('Tahtı gasp et',`<p>Genç Kral ${esc(lo.name)} senin elinde. Onu bir manastıra gönderip tacı kendi başına koyabilirsin.</p><p class="dn">Krallığın bütün lordları bunu ihanet sayar (görüşleri −35); komşu krallıklar da tetikte olur.</p>`,[{t:'Vazgeç',v:0},{t:'Tacı al',v:1,pri:1}]);
  if(!ok)return;const k=rg.k;G.court.regency=null;for(const l of realmLords(k))addOp(l,-35,'Tahtı gasp ettin');for(const r of REALMS)if(r!==k&&G.kings[r])G.rel[rk(r,k)]=Math.min(rel(r,k),-30);
  addUn(-20);await becomeKing(k,lo)}

/* =============== saray olayları =============== */
const CEV=[
 {id:'ziyafet',w:()=>seasonOf(G.turn)===1&&(G.court.cd.ziyafet||-99)+24<=G.turn?4:0,/* en sık 6 yılda bir */run:()=>{const king=kingLo();return choose('Kralın ziyafeti','wine-bottle',`Kral ${esc(king.name)} yaz ziyafeti veriyor. Krallığın bütün lordları sarayda olacak.`,[
   {t:'Değerli bir hediyeyle git (40 altın)',d:'Kral +8, tüm lordlar +4.',ok:()=>G.pc.gold>=40,f:()=>{G.pc.gold-=40;addOp(king,8,'Ziyafete hediyeyle geldi');for(const l of realmLords())addOp(l,4,'Ziyafette sohbet ettiniz');gainXP('dip',10);const rv=rivalLo();if(rv&&R()<.4){addOp(king,-5,`${rv.name} seninle alay etti`);return`Ziyafet güzel geçti ama ${rv.name} herkesin önünde seninle alay etti.`}return'Sarayda parladın.'},c:'g'},
   {t:'Sade bir hediyeyle git',d:'Kral +3.',f:()=>{addOp(king,3,'Ziyafete katıldı');return'Ziyafete katıldın.'}},
   {t:'Gitme',d:'Kral −6.',f:()=>{addOp(king,-6,'Ziyafetine gelmedi');return'Yokluğun fark edildi.'},c:'r'}])}},
 {id:'koltuk',w:()=>{const ct=G.court,k=kingLo();return !seatOf()&&k&&k.op>=35&&G.un>=70&&Object.values(ct.seats).some(v=>!v)?6:0},run:()=>{const ct=G.court,king=kingLo(),s=Object.keys(ct.seats).find(x=>!ct.seats[x]);return choose('Divanda boş koltuk','scroll-unfurled',`Kral ${esc(king.name)} seni divanına ${SEATS[s].ad} olarak çağırıyor. ${SEATS[s].d}`,[
   {t:`${SEATS[s].ad} ol`,d:'Lordlar biraz kıskanır.',f:()=>{ct.seats[s]='p';addUn(15);for(const l of realmLords())addOp(l,l.rival?-10:-3,`${SEATS[s].ad} oldun`);return`${SEATS[s].ad} koltuğu artık senin.`},c:'g'},
   {t:'Teşekkür edip reddet',d:'Kral −3.',f:()=>{addOp(king,-3,'Divan koltuğunu reddetti');return'Teklifi geri çevirdin.'}}])}},
 {id:'iftira',w:()=>rivalLo()?4:0,run:()=>{const rv=rivalLo(),king=kingLo();return choose('Sarayda iftira','hooded-assassin',`Rakibin ${esc(rv.name)} sarayda senin vergileri sakladığını fısıldıyor. Kral ${esc(king.name)} kuşkulu.`,[
   {t:'Hesap defterlerini gönder',d:`Diplomasi denemesi (%${f0(clamp(40+skillM('dip')*6+(seatOf()==='sansolye'?15:0),5,95))}).`,f:()=>{if(R()*100<40+skillM('dip')*6+(seatOf()==='sansolye'?15:0)){addOp(king,4,'İftirayı çürüttü');rv.un=Math.max(0,rv.un-15);gainXP('dip',10);return`İftira çürütüldü; ${rv.name} mahcup oldu.`}addOp(king,-12,`${rv.name}’in iftirasına inandı`);return'Kral sana inanmadı.'}},
   {t:'Krala altın gönder (60)',d:'Kral +2, iftira söner.',ok:()=>G.pc.gold>=60,f:()=>{G.pc.gold-=60;addOp(king,2,'Sadakatini altınla gösterdi');return'Kral yatıştı.'}},
   {t:'Aldırma',d:'Kral −10.',f:()=>{addOp(king,-10,`${rv.name}’in iftirasına kulak verdi`);return'İftira yayıldı.'},c:'r'}])}},
 {id:'sinir',w:()=>rivalLo()&&plotsOf('tarla').length?3:0,run:()=>{const rv=rivalLo(),king=kingLo(),p=plotsOf('tarla').sort((a,b)=>b.lvl-a.lvl)[0];return choose('Sınır anlaşmazlığı','scales',`${esc(rv.name)}, Blackwater’ın ${BLD.tarla.ad.toLowerCase()} arazisinin kendi atalarına ait olduğunu iddia ediyor. Kral davayı dinleyecek.`,[
   {t:'Davayı savun',d:`Kanıt ve hitabet (%${f0(clamp(45+skillM('dip')*6+king.op/4,5,95))}).`,f:()=>{if(R()*100<45+skillM('dip')*6+king.op/4){addUn(8);gainXP('dip',12);addOp(rv,-8,'Davayı kaybetti');return'Kral lehine karar verdi.'}p.lvl--;if(p.lvl<=0){p.b=null;p.lvl=0}return'Kral rakibin lehine karar verdi: tarla küçüldü.'}},
   {t:'Hâkimlere altın (90)',d:'Kesin kazanırsın, kral −3.',ok:()=>G.pc.gold>=90,f:()=>{G.pc.gold-=90;addOp(king,-3,'Mahkemeye para yedirdi');addOp(rv,-10,'Davayı satın aldı');return'Dava senin lehine kapandı.'}},
   {t:'Kılıçla çöz: düello',d:`Savaş becerisi (%${f0(clamp(45+skillM('sav')*6+(hasTr('cesur')?10:0),5,95))}). Kaybedersen ün −10.`,f:()=>{if(R()*100<45+skillM('sav')*6+(hasTr('cesur')?10:0)){addUn(15);rv.un=Math.max(0,rv.un-20);gainXP('sav',15);return'Düelloyu kazandın; arazi senin kaldı.'}addUn(-10);p.lvl--;if(p.lvl<=0){p.b=null;p.lvl=0}return'Düelloyu kaybettin; arazi gitti.'},c:'r'}])}},
 {id:'borc',w:()=>realmLords().length&&G.pc.gold>=200?2.5:0,run:()=>{const l=pick(realmLords()),n=100;return choose('Borç isteği','two-coins',`${esc(l.name)} (${esc(C(l.city).name)}) kötü bir hasattan sonra ${n} altın borç istiyor; iki yıl içinde faiziyle ödeyeceğine yemin ediyor.`,[
   {t:`${n} altın ver`,d:`${l.name} +15; geri ödeme ${l.tr.includes('cimri')||l.tr.includes('hirsli')?'şüpheli':'muhtemel'}.`,f:()=>{G.pc.gold-=n;addOp(l,15,'Zor gününde borç verdi');G.court.loans.push({l:l.id,n:Math.round(n*1.3),due:G.turn+8});return'Borç verildi.'},c:'g'},
   {t:'Reddet',d:`${l.name} −6.`,f:()=>{addOp(l,-6,'Borç vermedi');return'Kesesini açmadın.'}}])}},
 {id:'asilord',w:()=>realmLords().some(l=>l.loy<25&&!l.rival)&&!G.flags.rebelDone?4:0,run:async()=>{const l=realmLords().filter(x=>x.loy<25).sort((a,b)=>a.loy-b.loy)[0],c=C(l.city),king=kingLo();
   return choose('Asi lord','crossed-swords',`${esc(l.name)}, ${esc(c.name)} kapılarını krala kapattı ve vergi göndermeyi reddetti. Kral ${esc(king.name)} sadık vasallarından yardım bekliyor.`,[
   {t:'İsyanı ben bastırırım',d:`Kart savaşı: ${f0(c.gar)} asker, sur ${c.walls}. Kazanırsan şehir sana tımar olabilir.`,ok:()=>tot(G.army.u)>=40,f:async()=>{const army=mixArmy(G.liege,Math.round(c.gar*.8));const bt=newBattle(side('me',G.army.u),{n:'asi2',name:l.name,col:'#6b6b6b',army,mul:1,mor:95,def:true,wall:c.walls},TERR[c.terr]?c.terr:'ova',{place:c.name+' önleri'});bt.me='A';
     const w=await UI.runBattle(bt,false);G.army.u={...bt.A.army};G.flags.rebelDone=G.turn;
     if(w==='A'){afterBattle(true,G.liege,false);delete G.lords[l.id];addOp(king,20,`${c.name} isyanını bastırdı`);
       const v=await UI.ask('İsyan bastırıldı',`<p>${esc(c.name)} kapılarını açtı. Kral ${esc(king.name)} şehri sana tımar olarak vermek istiyor.</p>`,[{t:'Tımarı kabul et',v:1,pri:1},{t:'Kral yeni lord atasın',d:'+120 altın',v:0}]);
       if(v){c.lord='p';c.k=G.liege;addUn(25);for(const x of realmLords())addOp(x,x.rival?-12:-4,`${c.name} tımarını aldın`);return`${c.name} artık senin tımarın.`}
       c.lord=mkLord(newName(),30,c.id,G.liege,{op:10});G.pc.gold+=120;return'İsyan bastırıldı; 120 altın ödül aldın.'}
     afterBattle(false,G.liege,false);addOp(king,-5,'İsyanı bastıramadı');return'Ordun geri püskürtüldü.'},c:'g'},
   {t:'Kralın işi, karışmam',d:'Kral −5.',f:()=>{addOp(king,-5,'İsyanda yardım etmedi');l.loy=45;G.flags.rebelDone=G.turn;return'Kral isyanı kendi ordusuyla bastırdı.'}}])}},
 {id:'savasvergisi',w:()=>atWarAny(G.liege)&&!regentMe()?2.5:0,run:()=>{const king=kingLo(),n=Math.round(40+taxOf()*1.5);return choose('Savaş vergisi','coins',`Kral ${esc(king.name)} savaş masrafları için vasallarından bir kerelik ${n} altın istiyor.`,[
   {t:`${n} altın öde`,d:'Kral +10; savaş katkısı +10.',ok:()=>G.pc.gold>=n,f:()=>{G.pc.gold-=n;addOp(king,10,'Savaş vergisini ödedi');myContrib(10);return'Hazine kralın sandığına aktı.'},c:'g'},
   {t:'Pazarlık et (yarısı)',d:`Diplomasi (%${f0(clamp(40+skillM('dip')*6,5,95))}).`,ok:()=>G.pc.gold>=n/2,f:()=>{G.pc.gold-=Math.round(n/2);if(R()*100<40+skillM('dip')*6){addOp(king,4,'Pazarlıkla vergi ödedi');return'Kral yarısına razı oldu.'}addOp(king,-6,'Vergiyi eksik ödedi');return'Kral eksik ödemeye kızdı.'}},
   {t:'Ödeme',d:'Kral −15.',f:()=>{addOp(king,-15,'Savaş vergisini reddetti');return'Ödemeyi reddettin.'},c:'r'}])}},
 {id:'hizipdavet',w:()=>{const f=G.court.faction;return f&&!f.me&&!f.invited&&(kingLo().op<35||f.goal==='taht')?7:0},run:()=>{const f=G.court.faction,ld=G.lords[f.lead];f.invited=true;return choose('Gizli toplantı','hooded-assassin',`${esc(ld?ld.name:'Bir lord')} seni gece yarısı bir toplantıya çağırıyor. ${f.members.length} lord ${f.goal==='taht'?(G.claims[G.liege]?'tahtı sana vermek':'kralı tahttan indirmek'):'kralı vergileri düşürmeye zorlamak'} istiyor.`,[
   {t:'Hizbe katıl',d:'Güçlenirlerse krala ültimatom verirsiniz.',f:()=>{f.me=true;for(const id of f.members)addOp(G.lords[id],10,'Hizbe katıldı');return'Hizbe katıldın.'},c:'g'},
   {t:'Krala ihbar et',d:'Kral +15; hizip lordları −25.',f:()=>{const king=kingLo();addOp(king,15,'Hizbi ihbar etti');for(const id of f.members){addOp(G.lords[id],-25,'Hizbi ihbar etti');G.lords[id].loy=50}G.court.faction=null;return'Hizip dağıtıldı.'}},
   {t:'Uzak dur',d:'',f:()=>'Sessiz kaldın.'}])}},
 {id:'ultimatom',w:()=>{const f=G.court.faction;return f&&G.turn-f.since>=4&&factionPow()>=kingPow()*.75?25:0},run:async()=>{const f=G.court.faction,king=kingLo(),fp=factionPow(),kp=kingPow(),ch=clamp(Math.round((fp/Math.max(1,kp)-.5)*90+(king.age<16?20:0)),5,90);
   const yield1=R()*100<ch;G.court.faction=null;
   if(yield1){for(const id of f.members)if(G.lords[id])G.lords[id].loy+=15;
     if(f.goal==='vergi'){G.laws.vergi=.05;if(f.me)addUn(15);log(`Hizip kazandı: Kral ${king.name} vergileri yarıya indirdi.`,'g');if(f.me)addOp(king,-15,'Hizipte yer aldı');return}
     if(f.me&&G.claims[G.liege]&&G.un>=120){await UI.ask('Taht değişiyor','<p>Kral hizbin gücü karşısında tahttan çekildi. Lordlar tacı taht hakkı olan sana uzatıyor.</p>',[{t:'Tacı kabul et',v:1,pri:1}]);await becomeKing(G.liege,king);return}
     const heir=king.kids.filter(x=>x.age>=16)[0];const nm=heir?heir.name:newName();log(`Hizip kazandı: Kral ${king.name} tahttan çekildi, yerine ${nm} geçti.`,'g');king.name=nm;king.age=heir?heir.age:30;king.kids=king.kids.filter(x=>x!==heir);king.op=f.me?35:king.op*.5;return}
   if(!f.me){for(const id of f.members){const l=G.lords[id];if(l){l.loy=45;l.un=Math.round(l.un*.7)}}log(`Kral ${king.name} hizbi ezdi; asi lordlar cezalandırıldı.`);return}
   const v=await UI.ask('Kral boyun eğmedi',`<p>Kral ${esc(king.name)} ültimatomu reddetti ve ordusunu topladı. Hizip ya savaşacak ya dağılacak.</p>`,[{t:'Savaş!',d:'Kart savaşı: kralın ordusuna karşı (hizip lordları yanında)',v:1,pri:1},{t:'Diz çök',d:'Altın −150, kral −40, ün −20',v:0}]);
   const pay=()=>{G.pc.gold=Math.max(0,G.pc.gold-150);addOp(king,-40,'İsyan etti');addUn(-20);const s=seatOf();if(s)G.court.seats[s]=null};
   if(!v){pay();return}
   const A=G.armies[G.liege]||{u:mixArmy(G.liege,200)},extra=mixArmy(G.liege,Math.round(f.members.reduce((s,id)=>s+(G.lords[id]?C(G.lords[id].city).gar*.6:0),0)));const mine={};for(const t of UT)mine[t]=G.army.u[t]+extra[t];
   const bt=newBattle(side('me',mine),side(G.liege,A.u),'ova',{place:'Kral yolu'});bt.me='A';const w=await UI.runBattle(bt,false);
   for(const t of UT)G.army.u[t]=Math.max(0,Math.round(G.army.u[t]*bt.A.army[t]/Math.max(1,mine[t])));if(A.u)for(const t of UT)A.u[t]=bt.D.army[t];
   if(w==='A'){afterBattle(true,G.liege,true);if(G.claims[G.liege]||G.un>=150){await becomeKing(G.liege,king);return}const heir=king.kids[0];log(`İç savaşı kazandın: Kral ${king.name} tahttan indirildi${heir?`, yerine ${heir.name} geçti`:''}.`,'g');if(heir){king.name=heir.name;king.age=Math.max(16,heir.age);king.kids=king.kids.slice(1)}king.op=40;addUn(40);return}
   afterBattle(false,G.liege,true);pay();log('İç savaş kaybedildi; diz çökmek zorunda kaldın.','r')}},
 {id:'elci',w:()=>seatOf()==='sansolye'?4:0,run:()=>{const others=REALMS.filter(r=>r!==G.liege&&G.kings[r]),r=pick(others),lo=G.lords[G.kings[r]],king=kingLo();if(!lo)return;const war=isEnemy(r,G.liege);return choose('Şansölye görevi','scroll-unfurled',`Kral seni ${esc(KN(r))} sarayına elçi olarak gönderiyor${war?': barış şartlarını yoklaman gerekiyor':': ilişkileri düzeltmen gerekiyor'}.`,[
   {t:'Görevi üstlen',d:`Diplomasi (%${f0(clamp(45+skillM('dip')*7,5,95))}).`,f:async()=>{gainXP('dip',15);if(R()*100<45+skillM('dip')*7){addOp(king,8,'Elçilikte başarılı oldu');addOp(lo,10,'Saygın bir elçi');G.rel[rk(r,G.liege)]=Math.min(60,rel(r,G.liege)+20);if(war){const w=warOf(r,G.liege);if(w){w.ex[warSide(w,r)]+=15}}return'Elçilik başarılı oldu.'}addOp(king,-4,'Elçilik başarısız');return'Elçilik sonuçsuz kaldı.'}},
   {t:'Mazeret bildir',d:'Kral −5.',f:()=>{addOp(king,-5,'Görevden kaçtı');return'Görevi reddettin.'}}])}}];
async function courtEvents(){if(G.indep||G.over)return;courtSync();const ct=G.court;
  /* koltuk kaybı ve naiplik sonu bildirimleri */
  if(G.flags.seatLost){const s=G.flags.seatLost;G.flags.seatLost=0;await UI.ask('Divandan azledildin',`<p>Kralın sana güveni kalmadı (görüşü ${f0(kingLo().op)}). ${SEATS[s].ad}${hv(SEATS[s].ad,'lık')} koltuğun elinden alındı.</p>`,[{t:'Tamam',v:1,pri:1}])}
  const re=regencyTick();if(re==='end-me')await UI.ask('Naiplik bitti',`<p>Genç kral tahtına oturdu. Krallığı sağ salim teslim ettin; sana minnettar (görüşü +30, ün +35).</p>`,[{t:'Tamam',v:1,pri:1}]);
  /* borç geri ödemeleri */
  for(const L of [...ct.loans]){if(G.turn<L.due)continue;ct.loans=ct.loans.filter(x=>x!==L);const l=G.lords[L.l];if(!l)continue;if(R()<(l.tr.includes('cimri')||l.tr.includes('hirsli')?.45:.85)){G.pc.gold+=L.n;addOp(l,5,'Borcunu ödedi');log(`${l.name} borcunu faiziyle ödedi: +${L.n} altın.`,'g')}else{addOp(l,-5,'Borcunu ödemedi');log(`${l.name} borcunu ödemedi.`,'r')}}
  if((ct.cd.last||-99)+4>G.turn)return;
  const el=CEV.map(e=>({e,w:(ct.cd[e.id]||-99)+20>G.turn?0:e.w()}))/* aynı saray olayı en sık 5 yılda bir */.filter(x=>x.w>0);if(!el.length)return;
  const forced=el.filter(x=>x.w>=20);if(!forced.length&&R()>.35)return;const pool=forced.length?forced:el;
  let x=R()*pool.reduce((s,a)=>s+a.w,0),i=0;while(i<pool.length-1&&x>pool[i].w){x-=pool[i].w;i++}
  const e=pool[i].e;ct.cd[e.id]=G.turn;ct.cd.last=G.turn;await e.run()}

/* oyuncunun saray eylemleri */
function courtAccept(kind){const king=kingLo(),rv=rivalLo(),why=[];let ch=0;const add=(v,t)=>{ch+=v;why.push([t,Math.round(v)])};
  if(kind==='seat'){add(-18,'Temel');add(king.op/1.5,'Kralın görüşü');add(G.un/8,'Ünün');add(skillM('dip')*3,'Diplomasi becerin');add((G.trust-60)/2,'Güvenilirliğin')}
  if(kind==='scheme'){add(35,'Temel');add(skillM('dip')*5,'Diplomasi becerin');add(-(rv?rv.sk.dip:5)*3,'Rakibin kurnazlığı');if(hasTr('kurnaz'))add(10,'Kurnazsın')}
  if(kind==='reconcile'){add(-5,'Temel');add((rv?rv.op:0)/1.5,'Rakibin görüşü');add(skillM('dip')*4,'Diplomasi becerin')}
  if(kind==='faction'){add(-10,'Temel');add(realmLords().filter(l=>l.loy<45).length*12,'Hoşnutsuz lordlar');add(-king.op/3,'Kralın sana görüşü (yüksekse lordlar güvenmez)');add(G.un/10,'Ünün')}
  return{ch:clamp(Math.round(ch),2,95),why}}
function courtAct(kind,x){const ct=G.court,king=kingLo(),rv=rivalLo(),a=courtAccept(kind),ok=R()*100<a.ch;gainXP('dip',6);
  if(kind==='seat'){ct.seatAsk=G.turn;const s=x;if(!ok){addOp(king,-4,'Divan koltuğu istedi');return'Kral “Henüz değil” dedi.'}const old=ct.seats[s];if(old&&G.lords[old])addOp(G.lords[old],-25,`${SEATS[s].ad}${hv(SEATS[s].ad,'lığını')} elinden aldın`);ct.seats[s]='p';addUn(10);return`Artık ${SEATS[s].ad}${/[eiöü][^aeıioöuü]*$/.test(SEATS[s].ad)?'sin':'sın'}!`}
  if(kind==='scheme'){if(G.pc.gold<60)return'60 altın gerek.';G.pc.gold-=60;if(ok){rv.un=Math.max(0,rv.un-25);const s=Object.keys(ct.seats).find(k=>ct.seats[k]===rv.id);if(s)ct.seats[s]=null;return`Entrika işledi: ${rv.name} gözden düştü${s?` ve ${SEATS[s].ad}${hv(SEATS[s].ad,'lığını')} kaybetti`:''}.`}addOp(king,-12,'Entrikası ortaya çıktı');addOp(rv,-15,'Ona entrika çevirdi');return'Entrikan ortaya çıktı!'}
  if(kind==='reconcile'){if(ok){rv.rival=false;ct.rival=null;addOp(rv,20,'Uzlaştınız');return`${rv.name} ile uzlaştın: artık rakibin değil.`}addOp(rv,-3,'Uzlaşmayı reddetti');return'Uzlaşma teklifin geri çevrildi.'}
  if(kind==='faction'){if(!ok){addOp(king,-5,'Hizip kurmaya çalıştığı duyuldu');return'Lordlar sana güvenmedi; kral kulak kabarttı.'}const mem=realmLords().filter(l=>l.loy<55).map(l=>l.id);ct.faction={goal:x,members:mem,me:true,lead:'p',since:G.turn,invited:true};for(const id of mem)addOp(G.lords[id],6,'Hizbine katıldı');return`Hizip kuruldu: ${mem.length} lord yanında.`}
  if(kind==='leave'){const f=ct.faction;if(f){f.me=false;if(f.lead==='p')ct.faction=null}return'Hizipten ayrıldın.'}}
