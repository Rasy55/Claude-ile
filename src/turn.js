/* =============== olaylar =============== */
function addMod(k,v,turns){G.mods.push({k,v,until:G.turn+turns-1})}
async function choose(title,icon,text,opts){
  const v=await UI.ask(title,`${evScene(icon)}<div class="evh">${UI.ic(icon,'ic big')}<p>${text}</p></div>`,(B=>{if(B.length&&B.every(b=>b.dis))B[B.length-1].dis=false;return B})(opts.map((o,i)=>({t:o.t,d:o.d,v:i,dis:o.ok&&!o.ok(),pri:i===0}))));/* bütün seçenekler pasifse sonuncusu açık kalır: oyun kilitlenmesin */
  const o=opts[v];const msg=o&&o.f?await o.f():'';if(msg)log(`${title}: ${msg}`,o.c||'');return v}
const hasB=b=>lvlSum(b)>0;
const EV=[
 {id:'kuraklik',w:()=>seasonOf(G.turn)===1?5:0,run:()=>choose('Kuraklık','sun','Aylardır yağmur yok. Tarlalar kavruluyor; bu yıl hasat çok düşük olacak.',[
   {t:'Halka ambar aç',d:'Köylüler sana minnettar olur (memnuniyet +12, 4 tur).',f:()=>{addMod('hasat',-.45,4);addMod('sat_koylu',12,4);return'Hasat düşük ama halk yanında.'}},
   {t:'Dua alayı düzenle',d:'Din adamları memnun (+10).',f:()=>{addMod('hasat',-.4,4);addMod('sat_din',10,4);return'Dualar edildi.'}},
   {t:'Fiyatlar serbest kalsın',d:'Tüccarlar kazanır (+80 altın), köylü öfkelenir (−12).',f:()=>{addMod('hasat',-.45,4);G.pc.gold+=80;addMod('sat_koylu',-12,4);return'Tüccarlar zenginleşti.'}}])},
 {id:'veba',w:()=>(popTot()>650?1.5+popTot()/500:0)*(hasW('kemer')?.5:1),run:()=>choose('Veba','plague-doctor-profile',`Limandan gelen bir gemiyle veba bulaştı. Kalabalık şehirlerde hızla yayılır (nüfus ${f0(popTot())}).`,[
   {t:'Karantina ilan et',d:'Ticaret 2 tur durur, kayıp az (%5).',f:()=>{plague(.05);addMod('trade',-1,2);return'Kapılar kapandı.'}},
   {t:'Hekim getirt (100 altın)',d:'Kayıp %4, ticaret sürer.',ok:()=>G.pc.gold>=100,f:()=>{G.pc.gold-=100;plague(.04);return'Hekimler salgını yavaşlattı.'}},
   {t:'Kiliseler dua etsin',d:'Kayıp %10, din adamları memnun.',f:()=>{plague(.1);addMod('sat_din',10,4);return'Salgın ağır geçti.'},c:'r'}])},
 {id:'yangin',w:()=>2+popTot()/600,run:async()=>{const ps=G.pc.plots.filter(p=>p.b&&p.slot==='ic'&&p.b!=='konak');if(!ps.length)return;const p=pick(ps);
   return choose('Yangın','fire',`Gece ${BLD[p.b].ad} alev aldı. Rüzgâr ateşi büyütüyor.`,[
   {t:'Yeniden inşa et',d:'40 odun, 20 taş harcanır; bina kurtulur.',ok:()=>G.pc.stock.odun>=40&&G.pc.stock.tas>=20,f:()=>{G.pc.stock.odun-=40;G.pc.stock.tas-=20;return`${BLD[p.b].ad} onarıldı.`}},
   {t:'Kaderine bırak',d:'Bina bir seviye kaybeder.',f:()=>{const n=BLD[p.b].ad;p.lvl--;if(!p.lvl)p.b=null;return`${n} hasar gördü.`},c:'r'}])}},
 {id:'haydut',w:()=>Math.max(0,4-lvlSum('kule')*1.5),run:()=>choose('Haydutlar','bandit','Yollarda bir haydut çetesi kervanları soyuyor. Tüccarlar korku içinde.',[
   {t:'Askerlerini gönder',d:'Ordu şehirdeyse çeteyi dağıtır (birkaç kayıp, ün +5).',ok:()=>G.army.loc===0&&tot(G.army.u)>=30,f:()=>{G.army.u.M=Math.max(0,G.army.u.M-4);G.army.u.A=Math.max(0,G.army.u.A-1);addUn(5);gainXP('sav',8);return'Çete dağıtıldı.'},c:'g'},
   {t:'Haraç öde (40 altın)',d:'Bu sefer yolları açar.',ok:()=>G.pc.gold>=40,f:()=>{G.pc.gold-=40;return'Haydutlar parayı alıp gitti.'}},
   {t:'Görmezden gel',d:'4 tur kervan kapasitesi yarıya iner, tüccarlar kızar.',f:()=>{addMod('trade',-.5,4);addMod('sat_tuccar',-10,4);return'Yollar tehlikeli.'},c:'r'}])},
 {id:'lonca',w:()=>G.pc.pop.zanaat>=45&&!G.pc.lonca?4:0,run:()=>choose('Lonca kurulmak isteniyor','hammer-nails','Zanaatkârlar loncalarının tanınmasını istiyor: kendi kurallarını koyacak, vergide indirim alacaklar.',[
   {t:'Loncayı tanı',d:'Zanaatkâr memnuniyeti kalıcı +15, onların vergisi %20 az.',f:()=>{G.pc.lonca=true;return'Lonca tanındı.'},c:'g'},
   {t:'Reddet',d:'Zanaatkârlar kızar (−18, 6 tur) ve grev çıkabilir.',f:()=>{addMod('sat_zanaat',-18,6);if(R()<.5){addMod('grev',1,3);return'Atölyeler greve çıktı!'}return'Lonca reddedildi.'},c:'r'}])},
 {id:'meclis',w:()=>!G.pc.meclis&&(G.pc.sat.soylu<48||popTot()>850)?4:0,run:()=>choose('Soylular söz hakkı istiyor','scroll-unfurled','Soylular şehrin işlerinde söz sahibi olmak için bir meclis kurulmasını istiyor.',[
   {t:'Meclisi kur',d:'Soylular kalıcı +15; vergi geliri %5 az.',f:()=>{G.pc.meclis=true;return'Meclis toplandı.'},c:'g'},
   {t:'Reddet',d:'Soylular öfkelenir (−20, 6 tur). Komplo riski artar.',f:()=>{addMod('sat_soylu',-20,6);return'Soylular homurdanıyor.'},c:'r'}])},
 {id:'tekel',w:()=>G.pc.pop.tuccar>=25?2.5:0,run:()=>choose('Tüccarlar tekel istiyor','coins','Bir tüccar ailesi tuz ve şarap ticaretinin tekelini istiyor; karşılığında hazineye para verecekler.',[
   {t:'Tekeli ver (+150 altın)',d:'3 yıl kervan kapasiten %25 az.',f:()=>{G.pc.gold+=150;addMod('trade',-.25,12);return'Tekel verildi.'}},
   {t:'Reddet',d:'Tüccarlar kırgın (−10, 4 tur).',f:()=>{addMod('sat_tuccar',-10,4);return'Tekel reddedildi.'}}])},
 {id:'bagis',w:()=>hasB('kilise')?2.5:0,run:()=>choose('Kilise bağış istiyor','church','Başrahip yeni bir çan kulesi için bağış istiyor.',[
   {t:'60 altın bağışla',d:'Din adamları +20, köylüler +5 (6 tur).',ok:()=>G.pc.gold>=60,f:()=>{G.pc.gold-=60;addMod('sat_din',20,6);addMod('sat_koylu',5,6);addUn(3);return'Çanlar çalıyor.'},c:'g'},
   {t:'Reddet',d:'Din adamları −20 (6 tur).',f:()=>{addMod('sat_din',-20,6);return'Başrahip vaazında seni eleştirdi.'},c:'r'}])},
 {id:'gocmen',w:()=>housing()-popTot()>50&&G.pc.last&&G.pc.last.f>=1?3:0,run:()=>choose('Göçmenler','person','Savaştan kaçan 60 kişilik bir kafile şehrine sığınmak istiyor.',[
   {t:'Kapıları aç',d:'+60 köylü. Bir süre köylüler biraz huzursuz (−4).',f:()=>{G.pc.pop.koylu+=60;addMod('sat_koylu',-4,4);return'Göçmenler yerleşti.'},c:'g'},
   {t:'Geri çevir',d:'Hiçbir şey değişmez.',f:()=>'Kafile yoluna devam etti.'}])},
 {id:'damar',w:()=>hasB('maden')?2:0,run:()=>choose('Zengin damar','gold-mine','Madenciler dağın derinlerinde zengin bir demir damarı buldu.',[{t:'Harika',d:'+60 demir.',f:()=>{G.pc.stock.demir+=60;return'+60 demir.'},c:'g'}])},
 {id:'sovalye',w:()=>2,run:()=>choose('Gezgin şövalye','mounted-knight','Ünlü bir gezgin şövalye ve adamları hizmet arıyor.',[
   {t:'Hizmetine al (70 altın)',d:'+12 atlı.',ok:()=>G.pc.gold>=70,f:()=>{G.pc.gold-=70;G.army.u.A+=12;return'Şövalye sancağına katıldı.'},c:'g'},
   {t:'Turnuvada dövüştür (20 altın)',d:'Ün +8.',ok:()=>G.pc.gold>=20,f:()=>{G.pc.gold-=20;addUn(8);return'Halk şövalyeyi alkışladı.'}},
   {t:'Gönder',d:'',f:()=>''}])},
 {id:'turnuva',w:()=>seasonOf(G.turn)===1&&G.pc.gold>=150?2:0,run:()=>choose('Turnuva','laurel-crown','Komşu lordlar bir turnuva düzenlemeni bekliyor. Bu ün kazanmanın en parlak yolu.',[
   {t:'Turnuva düzenle (120 altın)',d:'Ün +20, soylular +15, komşu lordlar seni daha çok sever.',ok:()=>G.pc.gold>=120,f:()=>{G.pc.gold-=120;addUn(20);addMod('sat_soylu',15,4);for(const id in G.lords){const lo=G.lords[id];if(hops(0)[lo.city]<=2)lo.op+=6}return'Turnuva dillere destan oldu.'},c:'g'},
   {t:'Bu yıl olmaz',d:'',f:()=>''}])},
 {id:'bayram',w:()=>seasonOf(G.turn)===2&&G.pc.stock.ekmek+G.pc.stock.balik>=130?3:0,run:()=>choose('Hasat bayramı','wheat','Ambarlar dolu. Halk bir hasat şenliği bekliyor.',[
   {t:'Şenlik düzenle',d:'60 ekmek ve 15 bira gider; herkes +10 (3 tur), ün +5.',f:()=>{G.pc.stock.ekmek=Math.max(0,G.pc.stock.ekmek-60);G.pc.stock.bira=Math.max(0,G.pc.stock.bira-15);addMod('sat',10,3);addUn(5);return'Şehir sabaha kadar eğlendi.'},c:'g'},
   {t:'Ambarlar dolu kalsın',d:'',f:()=>''}])},
 {id:'isyan',w:()=>G.pc.sat.koylu<30?25:0,run:async()=>{const n=Math.round(G.pc.pop.koylu*.15);return choose('Köylü isyanı','pitchfork',`Aç ve öfkeli ${n} köylü dirgenleriyle konağın önünde toplandı.`,[
   {t:'Taleplerini kabul et',d:'Vergiler düşük olur, köylüler +20 (4 tur).',f:()=>{G.pc.tax=0;addMod('sat_koylu',20,4);return'İsyancılar dağıldı.'}},
   {t:'Bastır',d:'Ordunla isyancılarla savaş.',ok:()=>G.army.loc===0&&tot(G.army.u)>=20,f:async()=>{const bt=newBattle(side('me',G.army.u),{n:'asi',name:'İsyancılar',col:'#6b6b6b',army:{H:0,M:Math.round(n*.7),O:Math.round(n*.3),A:0},mul:.7,mor:90,def:false},'ova',{place:'Blackwater sokakları'});bt.me='A';
     const w=await UI.runBattle(bt,false);G.army.u={...bt.A.army};G.pc.pop.koylu-=Math.round(n*.3);if(w==='A'){addMod('sat_koylu',-8,4);return'İsyan kanla bastırıldı.'}G.pc.gold=Math.max(0,G.pc.gold-100);addUn(-10);addMod('sat_koylu',10,4);return'İsyancılar kazandı: hazine yağmalandı.'},c:'r'}])}},
 {id:'komplo',w:()=>G.pc.sat.soylu<28?20:0,run:()=>choose('Komplo','hooded-assassin','Sadık bir hizmetkâr, öfkeli soyluların sana suikast hazırladığını fısıldıyor.',[
   {t:'Elebaşlarını tutuklat',d:'Soylular −10, ün −5, tehlike geçer.',f:()=>{addMod('sat_soylu',-10,4);addUn(-5);return'Komplocular zindanda.'}},
   {t:'Gönüllerini al (100 altın)',d:'Soylular +20 (4 tur).',ok:()=>G.pc.gold>=100,f:()=>{G.pc.gold-=100;addMod('sat_soylu',20,4);return'Soylular yatıştı.'}},
   {t:'Önemseme',d:'Belki de dedikodudur…',f:async()=>{if(R()<.35){await playerDies('suikast');return'Suikast!'}return'Bir şey olmadı… bu sefer.'},c:'r'}])},
 {id:'kis',w:()=>seasonOf(G.turn)===3?3:0,run:()=>choose('Sert kış','snowflake-1','Kar dizlere kadar. Yoksul evlerde odun bitti.',[
   {t:'Odun dağıt',d:'40 odun gider, köylüler +6.',ok:()=>G.pc.stock.odun>=40,f:()=>{G.pc.stock.odun-=40;addMod('sat_koylu',6,3);return'Ocaklar yandı.'},c:'g'},
   {t:'Herkes başının çaresine baksın',d:'Nüfusun %3’ü kaybolur, köylüler −10.',f:()=>{G.pc.pop.koylu=Math.round(G.pc.pop.koylu*.97);addMod('sat_koylu',-10,3);return'Soğuk can aldı.'},c:'r'}])},
 {id:'casus',w:()=>atWarAny(myK())?2.5:0,run:()=>choose('Casus yakalandı','spy','Muhafızlar düşman adına çalışan bir casus yakaladı.',[
   {t:'Kullan: yanlış haber yay',d:'Kuşatmadaysan ilerleme +20; değilsen ün +5.',f:()=>{if(G.army.siege){G.army.siege.prog=Math.min(99,G.army.siege.prog+20);return'Kale içinde panik.'}addUn(5);return'Düşman şaşkın.'},c:'g'},
   {t:'İdam et',d:'Ün +4.',f:()=>{addUn(4);return'Casus asıldı.'}}])},
 {id:'teklif',w:()=>marriageOffer()?2.5:0,run:async()=>{const o=marriageOffer();if(!o)return;const{lo,kid,their}=o;return choose('Evlilik teklifi','ring',`${esc(C(lo.city).name)} lordu ${esc(lo.name)}, çocuğu ${esc(their.name)} ile senin ${esc(kid.name)} arasında evlilik öneriyor.`,[
   {t:'Kabul et',d:'Kan bağı: görüşü kalıcı yükselir, ün +12.',f:()=>{their.spouse='*'+G.P.name;kid.spouse=their.name;lo.married=true;lo.op+=20;addUn(lo.king?30:12);if(lo.king&&!KING[lo.k].free)G.claims[lo.k]=true;return`${kid.name} ile ${their.name} evlendi.`},c:'g'},
   {t:'Reddet',d:'Görüşü düşer.',f:()=>{lo.op-=10;return'Teklif reddedildi.'}}])}},
 {id:'lutuf',w:()=>!G.indep&&G.lords[G.kings[G.liege]]&&G.lords[G.kings[G.liege]].op>=55&&G.un>=60?2:0,run:()=>choose('Kralın lütfu','throne-king',`Kral ${esc(G.lords[G.kings[G.liege]].name)} sadakatini ödüllendirmek istiyor.`,[
   {t:'Altın iste',d:'+150 altın.',f:()=>{G.pc.gold+=150;return'Kraliyet hazinesinden 150 altın geldi.'},c:'g'},
   {t:'Vergi muafiyeti iste',d:'2 yıl krala vergi yok.',f:()=>{G.tribEx=G.turn+8;return'İki yıl vergi yok.'},c:'g'},
   {t:'Onur iste',d:'Ün +20.',f:()=>{addUn(20);return'Sarayda onurlandırıldın.'},c:'g'}])},
 {id:'kitlik_dis',w:()=>3,run:async()=>{const c=pick(G.cities.filter(x=>x.id!==0)),g=pick(['tuz','sarap','kumas','silah','demir','bira','ekmek']);c.stock[g]=0;log(`Haber: ${c.name} şehrinde ${GOODS[g].ad.toLowerCase()} kıtlığı var; fiyatlar fırladı.`,'g')}},
 {id:'hastalik',w:()=>G.P.age>=48?2+(G.P.age-48)/5:0,run:()=>choose('Lord hastalandı','heart-plus',`${esc(G.P.name)} ateşler içinde yatıyor.`,[
   {t:'En iyi hekimi getirt (80 altın)',d:'Büyük ihtimalle iyileşirsin.',ok:()=>G.pc.gold>=80,f:async()=>{G.pc.gold-=80;if(R()<.06){await playerDies('hastalık');return''}return'Lord iyileşti.'},c:'g'},
   {t:'Dua et ve bekle',d:'Hayatın tehlikede.',f:async()=>{if(R()<.3){await playerDies('hastalık');return''}return'Ateş düştü.'}}])},
 {id:'egitim',w:()=>G.P.kids.some(k=>k.age>=12&&k.age<=15&&!k.edu)?3:0,run:async()=>{const k=G.P.kids.find(x=>x.age>=12&&x.age<=15&&!x.edu);return choose('Varisin eğitimi','book-cover',`${esc(k.name)} ${k.age} yaşında. Onu kimin yanına vereceksin?`,
   Object.keys(SKN).map(s=>({t:{yon:'Kâhyanın yanına',dip:'Saraya',sav:'Kılıç ustasına',tic:'Tüccar loncasına'}[s],d:`Lord olunca ${SKN[s]} becerisi yüksek olur.`,f:()=>{k.edu=s;return`${k.name} eğitime başladı.`}})))}},
 {id:'ozan',w:()=>1.5,run:()=>choose('Gezgin ozan','lyre','Bir ozan senin adına bir destan yazmayı teklif ediyor.',[
   {t:'Destanı yazdır (30 altın)',d:'Ün +8.',ok:()=>G.pc.gold>=30,f:()=>{G.pc.gold-=30;addUn(8);return'Destan meyhanelerde söyleniyor.'},c:'g'},{t:'Gerek yok',d:'',f:()=>''}])}];
function plague(p){for(const c of CK2)G.pc.pop[c]=Math.round(G.pc.pop[c]*(1-p));log(`Veba nüfusun %${Math.round(p*100)}’ünü aldı.`,'r')}
function marriageOffer(){const kid=G.P.kids.find(k=>!k.spouse&&k.age>=14);if(!kid)return null;
  for(const id in G.lords){const lo=G.lords[id];if(lo.op<25||isEnemy(myK(),lo.k))continue;const their=lo.kids.find(k=>!k.spouse&&k.age>=14&&fem(k.name)!==fem(kid.name));if(their)return{lo,kid,their}}return null}
async function randomEvent(){G.evLast=G.evLast||{};
  const el=EV.map(e=>({e,w:(G.evLast[e.id]||-99)+20>G.turn?0:e.w()})).filter(x=>x.w>0);
  const forced=el.filter(x=>x.w>=20);const p=.32+popTot()/6000;
  if(!forced.length&&R()>p)return;const pool=forced.length?forced:el;if(!pool.length)return;
  let x=R()*pool.reduce((s,a)=>s+a.w,0),i=0;while(i<pool.length-1&&x>pool[i].w){x-=pool[i].w;i++}
  const e=pool[i].e;G.evLast[e.id]=G.turn;await e.run()}

/* =============== kral ve barış =============== */
async function liegeTick(){if(G.indep||G.over)return;const kid=G.kings[G.liege];const king=G.lords[kid];if(!king)return;
  /* asker isteği */
  const w=G.wars.find(w=>w.A.includes(G.liege)||w.D.includes(G.liege));
  if(w&&!regentMe()&&(G.levyAsk[w.id]||-99)+6<=G.turn&&tot(G.army.u)>=40&&R()<.5){G.levyAsk[w.id]=G.turn;const lv=law('asker'),n=Math.round(tot(G.army.u)*lv);
    await choose('Kral asker istiyor','throne-king',`Kral ${esc(king.name)} savaş için ordunun bir kısmını (${n} asker) istiyor.`,[
      {t:'Askerleri gönder',d:'Kralın görüşü +15, ün +5. Askerler kralın ordusuna katılır.',f:()=>{const A=G.armies[G.liege];for(const t of UT){const m=Math.round(G.army.u[t]*lv);G.army.u[t]-=m;if(A)A.u[t]+=m}addOp(king,15,'Savaşına asker gönderdi');myContrib(10);addUn(5);return'Askerlerin kralın sancağı altında.'},c:'g'},
      {t:'Kendi seferimi yapacağım',d:'6 tur içinde düşman şehri kuşatır ya da bir meydan savaşı kazanırsan kral memnun olur; yapmazsan görüşü ve güvenilirliğin düşer.',f:()=>{G.flags.promise=G.turn+6;G.flags.capAtPromise=G.stats.captured;G.flags.wonAtPromise=G.stats.won;return'Kral sözünü tutmanı bekliyor.'}},
      {t:'Reddet',d:'Kralın görüşü −20, güvenilirlik −5.',f:()=>{addOp(king,-20,'Asker isteğini reddetti');addTrust(-5);return'Kral öfkeli.'},c:'r'}])}
  if(G.flags.promise&&G.turn>=G.flags.promise){if(!G.army.siege&&G.stats.captured===(G.flags.capAtPromise||0)&&G.stats.won<=(G.flags.wonAtPromise??G.stats.won)){addOp(king,-15,'Sefer sözünü tutmadı');addTrust(-10,'Krala verdiğin sefer sözünü tutmadın')}else{addOp(king,8,'Sefer sözünü tuttu');addTrust(4)}G.flags.promise=0}
  /* ihanet */
  if(king.op<-50&&!isEnemy(G.liege,'oyuncu')&&R()<.1){await UI.ask('Hain ilan edildin',`<p>Kral ${esc(king.name)} seni hain ilan etti ve ordusunu üstüne yürüttü. Artık bağımsızsın, ister istemez.</p>`,[{t:'Savaşa hazırlan',v:1,pri:1}]);declareIndependence()}}
/* =============== tur =============== */
let BUSY=false;
async function warMsgShow(){if(G.flags.warMsg){const w=G.wars.find(x=>x.id===G.flags.warMsg);G.flags.warMsg=0;if(w){const mine=w.A.includes(myK())?'A':'D';
      await UI.ask('Savaş!',`<p>${esc(KN(w.A[0]))} ile ${esc(KN(w.D[0]))} arasında savaş başladı.</p><p>Senin tarafın: ${w[mine].map(x=>esc(KS(x))).join(', ')}. Karşı taraf: ${w[mine==='A'?'D':'A'].map(x=>esc(KS(x))).join(', ')}.</p><p class="sub">Diyar haritasında düşman şehrine tıklayıp ordunu yürütebilir, kuşatabilirsin. Blackwater kuşatılırsa surların ve ambarların seni korur.</p>`,[{t:'Anlaşıldı',v:1,pri:1}])}}}
async function endTurn(){if(!G||G.over||BUSY)return;BUSY=true;UI.busy(true);G.seq0=G.lseq||0;const t0=G.turn,g0=G.pc.gold,p0=popTot();
  try{
    cityTick();mercTick();autoTrade();worldEcon();lordsTick();realmTick();intrigueTick();
    await aiRealms();if(G.over)return;
    await warMsgShow();
    await warTick();if(G.over)return;
    await myArmyTick();if(G.over)return;
    G.turn++;G.tradeLeft=Math.round(tradeCap()*Math.max(0,1+modSum('trade')));
    if(G.turn%4===0){await yearTick();if(G.over)return}
    await warMsgShow();
    if(G.flags.siegeMsg){const k=G.flags.siegeMsg;G.flags.siegeMsg=0;await UI.ask('Blackwater kuşatıldı!',`<p>${esc(KN(k))} ordusu Blackwater’ı kuşattı. Sur dışındaki tarlalar, ormanlar ve madenler çalışmıyor; ticaret kesildi.</p><p>Ordun şehirdeyse <b>Ordu</b> sekmesinden kuşatmayı kırmayı deneyebilirsin. Yiyecek biterse şehir hızla düşer.</p>`,[{t:'Anlaşıldı',v:1,pri:1}])}
    await liegeTick();await peaceTalks();if(G.over)return;
    await councilTick();if(G.over)return;
    await courtEvents();if(G.over)return;
    await intrigueEvents();if(G.over)return;
    await randomEvent();if(G.over)return;
    if(G.pc.sat.koylu<20&&R()<.3){G.pc.gold=Math.max(0,G.pc.gold-40);log('Sokaklarda yağma: öfkeli halk dükkânları talan etti (−40 altın).','r')}
    if(yearOf(G.turn)>=END){G.over=true;await UI.ask('Çağ kapandı',`<p>${END} yılı geldi. ${esc(G.P.name)} hanedanı tarihe şöyle geçti:</p></p>`+chronicleHTML(),[{t:'Yeni oyun',v:1,pri:1}]);UI.showStart();return}
    save();
  }finally{BUSY=false;UI.busy(false)}
  UI.render();if(!G.over)UI.report(t0,g0,p0)}
async function victory(t,txt,sc={tur:'zafer'}){G.won=true;await UI.ask(t,`${evScene('crown',{...sc,kutla:1})}<div class="evh">${UI.ic('crown','ic big')}<p>${txt}</p></div><p class="sub">Oyun bitmedi: krallığını yönetmeye devam edebilirsin.</p>`,[{t:'Devam et',v:1,pri:1}])}
/* save ve loadSave asıl hâliyle polish.js'te (yuvalı kayıt ve yedek) yeniden tanımlanır */
function save(){}
function loadSave(){return null}
function applySave(s){G=s.G;LID=s.LID||200;Object.assign(KING.oyuncu,s.oy||{});R=rng(G.seed+G.turn*7919);intSync()}
