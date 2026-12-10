/* =============== olay havuzu genişlemesi (1.3.0): 14 tekil olay + 3 zincir (6 olay) =============== */
/* Ölçek: bedeller nüfusla büyür; K=1 başlangıçta (≈650 kişi). Her olay bir ikilem kurar; "hiçbir şey yapma" da bir şey kaybettirir. */
const OK_=()=>Math.max(1,popTot()/650),r10=x=>Math.max(10,Math.round(x/10)*10),bed=b=>r10(b*OK_());
const komsuLord=()=>{const d=hops(0);const L=Object.values(G.lords).filter(l=>!l.king&&l.city!=null&&C(l.city)&&C(l.city).lord!=='p'&&d[l.city]!=null&&d[l.city]<=2);return L.length?pick(L):null};
const lordAd=lo=>`${esc(lo.name)} (${esc(C(lo.city).name)})`;
const evdeOrdu=n=>G.army.loc===0&&tot(G.army.u)>=n;
Object.assign(SAHNE_TUR,{raining:'tarla',sheep:'tarla',windmill:'tarla','falling-leaf':'tarla','monk-face':'yol','open-book':'saray',
  'two-coins':'kent','stone-bridge':'yol',sailboat:'yol',spears:'ordugah','barracks-tent':'ordugah','heart-plus':'saray',key:'gece',hidden:'gece',trade:'yol','light-bulb':'gece'});

EV.push(
 /* --- doğa ve mevsim --- */
 {id:'sel',w:()=>seasonOf(G.turn)===0?3:0,run:()=>{const o=bed(30),t=bed(20),lo=komsuLord();
   return choose('Nehir taşıyor','raining',`Bahar yağmurlarıyla nehir kabardı; su aşağı tarlalara yürüyor. Bir set çekilebilir${lo?`, ya da yukarıdaki eski kanal açılıp su ${lordAd(lo)} topraklarına verilebilir`:''}.`,[
   {t:`Set çek (${o} odun, ${t} taş)`,d:'Tarlalar kurtulur.',ok:()=>G.pc.stock.odun>=o&&G.pc.stock.tas>=t,f:()=>{G.pc.stock.odun-=o;G.pc.stock.tas-=t;gainXP('yon',6);return'Set tuttu, tarlalar kuru.'},c:'g'},
   ...(lo?[{t:'Kanalı aç',d:`Tarlaların kurtulur ama ${esc(lo.name)} sana kin tutar (görüşü −15).`,f:()=>{addOp(lo,-15,'Selini topraklarıma saldı');return`Su ${esc(C(lo.city).name)} ovasını bastı.`}}]:[]),
   {t:'Suyu tarlalara bırak',d:'3 tur hasat %35 düşük.',f:()=>{addMod('hasat',-.35,3);return'Aşağı tarlalar su altında kaldı.'},c:'r'}])}},
 {id:'kurt',w:()=>seasonOf(G.turn)===3&&hasB('agil')?3:0,run:()=>{const a=bed(30),b=bed(60),y=Math.min(Math.round(G.pc.stock.yun),bed(30));
   return choose('Kurt sürüsü','sheep','Kar dağlardan kurtları indirdi. Her gece ağıllardan koyun kayboluyor; çobanlar yardım istiyor.',[
   {t:`Avcı tut (${a} altın)`,d:'Sürüler korunur.',ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;return'Avcılar sürüyü dağıttı.'}},
   {t:`Soylulara av düzenle (${b} altın)`,d:'Soylular +12 (4 tur), ün +6.',ok:()=>G.pc.gold>=b,f:()=>{G.pc.gold-=b;addMod('sat_soylu',12,4);addUn(6);return'Av, soyluların dilinden düşmüyor.'},c:'g'},
   {t:'Çobanlar baş etsin',d:`${y} yün kaybı, köylüler −5 (3 tur).`,f:()=>{G.pc.stock.yun-=y;addMod('sat_koylu',-5,3);return'Kurtlar ağıllara dadandı.'},c:'r'}])}},
 {id:'don',w:()=>seasonOf(G.turn)===2?2.5:0,run:()=>{const g=bed(40);
   return choose('Erken don','falling-leaf','Gece don bastırdı; ekinin bir kısmı henüz tarlada. Ne kadar el varsa hasada koşmalı.',[
   {t:'Atölyeleri kapat, herkes tarlaya',d:'Hasat kurtulur; zanaatkâr üretimi 1 tur yarıya iner.',f:()=>{addMod('grev',1,1);return'Şehir boşaldı, herkes tarlada.'}},
   {t:`Gündelikçi tut (${g} altın)`,d:'Kayıp küçük: 2 tur hasat %10 düşük.',ok:()=>G.pc.gold>=g,f:()=>{G.pc.gold-=g;addMod('hasat',-.1,2);return'Gündelikçiler ekinin çoğunu kaldırdı.'}},
   {t:'Donmuş ekine katlan',d:'2 tur hasat %30 düşük.',f:()=>{addMod('hasat',-.3,2);return'Ekinin bir kısmı tarlada çürüdü.'},c:'r'}])}},
 {id:'yildiz',w:()=>G.turn>8?.8:0,run:()=>{const g=bed(30);
   return choose('Kuyruklu yıldız','light-bulb','Gökte kuyruklu bir yıldız belirdi. Halk ne anlama geldiğini senden duymak istiyor.',[
   {t:'Oruç ve dua ilan et',d:'Din adamları +12, köylüler −6 (4 tur).',f:()=>{addMod('sat_din',12,4);addMod('sat_koylu',-6,4);return'Kiliseler doldu taştı.'}},
   {t:'Yükseliş alameti ilan et',d:'Ün +10; din adamları −8 (4 tur).',f:()=>{addUn(10);addMod('sat_din',-8,4);return'Halk yıldızı senin adınla anıyor.'},c:'g'},
   {t:`Gökbilimci getirt (${g} altın)`,d:'Tüccarlar +6 (4 tur), Diplomasi deneyimi +10.',ok:()=>G.pc.gold>=g,f:()=>{G.pc.gold-=g;addMod('sat_tuccar',6,4);gainXP('dip',10);return'Gökbilimci yıldızın yolunu hesapladı.'}}])}},
 /* --- şehir ve sınıflar --- */
 {id:'degirmenci',w:()=>hasB('degirmen')?1.8:0,run:()=>{const a=bed(50),b=bed(40);
   return choose('Değirmenci payı','windmill','Köylüler değirmencinin undan giderek daha büyük pay kestiğinden yakınıyor. Değirmenci ise vergisini ödediğini söylüyor.',[
   {t:'Sabit ücret koy',d:'Köylüler +10, zanaatkârlar −10 (4 tur).',f:()=>{addMod('sat_koylu',10,4);addMod('sat_zanaat',-10,4);return'Değirmen ücreti sabitlendi.'}},
   {t:`Değirmenciden pay al (+${a} altın)`,d:'Köylüler −10 (4 tur).',f:()=>{G.pc.gold+=a;addMod('sat_koylu',-10,4);return'Hazineye un parası girdi.'}},
   {t:`Konağın değirmencisini ata (${b} altın)`,d:'Köylüler +6 (4 tur), Yönetim deneyimi +10.',ok:()=>G.pc.gold>=b,f:()=>{G.pc.gold-=b;addMod('sat_koylu',6,4);gainXP('yon',10);return'Değirmen artık konağın.'},c:'g'}])}},
 {id:'kalp',w:()=>G.pc.pop.tuccar>=15?2:0,run:()=>{const k=r10(G.pc.gold*.08),u=bed(30);
   return choose('Kalp akçe','two-coins','Pazarda içi bakır sahte akçeler dolaşıyor. Tüccarlar paraya güvenmez oldu.',[
   {t:`Sahteleri topla, yenisini ver (${k} altın)`,d:'Tüccarlar +10 (6 tur).',ok:()=>G.pc.gold>=k,f:()=>{G.pc.gold-=k;addMod('sat_tuccar',10,6);return'Sahte paralar eritildi.'},c:'g'},
   {t:`Kalpazanı yakalat (${u} altın)`,d:'Yarı yarıya: yakalanırsa ün +6, tüccarlar +8; yakalanmazsa para gider.',ok:()=>G.pc.gold>=u,f:()=>{G.pc.gold-=u;if(R()<.55){addUn(6);addMod('sat_tuccar',8,4);return'Kalpazan meydanda yargılandı.'}return'Kalpazan izini kaybettirdi.'}},
   {t:'Sessiz kal',d:'6 tur kervan kapasitesi %25 az, tüccarlar −8.',f:()=>{addMod('trade',-.25,6);addMod('sat_tuccar',-8,6);return'Pazarda güven sarsıldı.'},c:'r'}])}},
 {id:'sifaci',w:()=>G.pc.pop.din>=8&&G.flags.sifaci==null?1.5:0,run:()=>choose('Şifacı kadın','hooded-figure','Köyde otlarla hastaları iyileştiren yaşlı bir kadın büyücülükle suçlanıyor. Rahipler yargılanmasını istiyor; köylüler onu seviyor.',[
   {t:'Yargılat',d:'Din adamları +15 (6 tur), köylüler −8 (4 tur).',f:()=>{G.flags.sifaci=0;addMod('sat_din',15,6);addMod('sat_koylu',-8,4);return'Şifacı şehirden kovuldu.'}},
   {t:'Koru ve şehre yerleştir',d:'Din adamları −12 (6 tur), köylüler +8. Bundan sonra salgınlarda kayıp üçte bir azalır.',f:()=>{G.flags.sifaci=1;addMod('sat_din',-12,6);addMod('sat_koylu',8,4);return'Şifacı konağın himayesinde.'},c:'g'},
   {t:'Sessizce sürgüne gönder',d:'Din adamları +5, köylüler −3 (3 tur).',f:()=>{G.flags.sifaci=0;addMod('sat_din',5,3);addMod('sat_koylu',-3,3);return'Şifacı bir gece kayboldu.'}}])},
 {id:'hacilar',w:()=>hasB('kilise')?1.4:0,run:()=>{const e=Math.min(Math.round(G.pc.stock.ekmek),bed(30)),g=bed(40);
   return choose('Hacı kafilesi','monk-face','Uzak bir tapınağa giden kalabalık bir hacı kafilesi şehrinden geçiyor.',[
   {t:`Ağırla (${e} ekmek)`,d:'Din adamları +10, köylüler +3 (4 tur), ün +5.',ok:()=>e>=10,f:()=>{G.pc.stock.ekmek-=e;addMod('sat_din',10,4);addMod('sat_koylu',3,4);addUn(5);return'Hacılar Blackwater’ı dualarında anacak.'},c:'g'},
   {t:`Geçiş ücreti al (+${g} altın)`,d:'Din adamları −10 (4 tur).',f:()=>{G.pc.gold+=g;addMod('sat_din',-10,4);return'Hacılar söylenerek ödedi.'}}])}},
 {id:'kutuphane',w:()=>G.pc.pop.din>=8&&G.turn>10?1.5:0,run:()=>{const a=bed(90),b=bed(25);
   return choose('Keşişlerin kitapları','open-book','Keşişler eski kitapları kopyalamak için bir yazıhane kurmak istiyor. Senden kâğıt, mürekkep ve ışık parası bekliyorlar.',[
   {t:`Yazıhane kur (${a} altın)`,d:'Yönetim deneyimi +25, Diplomasi +15, din adamları +8 (6 tur).',ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;gainXP('yon',25);gainXP('dip',15);addMod('sat_din',8,6);return'Yazıhanede kalemler cızırdıyor.'},c:'g'},
   {t:`Tek bir kitap kopyalat (${b} altın)`,d:'Yönetim deneyimi +8.',ok:()=>G.pc.gold>=b,f:()=>{G.pc.gold-=b;gainXP('yon',8);return'Kitap konağın rafında.'}},
   {t:'Reddet',d:'Din adamları −6 (4 tur).',f:()=>{addMod('sat_din',-6,4);return'Keşişler eli boş döndü.'},c:'r'}])}},
 {id:'heykel',w:()=>popTot()>700&&G.pc.gold>=bed(120)?1.5:0,run:()=>{const a=bed(120),b=bed(100);
   return choose('Usta taşçı','hammer-nails','Ünlü bir taş ustası şehrine geldi. Bir eser yapmaya razı, ama yalnızca bir tane.',[
   {t:`Konağa heykelini diktir (${a} altın)`,d:'Ün +15, soylular +10, köylüler −5 (6 tur).',ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;addUn(15);addMod('sat_soylu',10,6);addMod('sat_koylu',-5,6);return'Heykelin konağın avlusunda yükseliyor.'}},
   {t:`Meydana çeşme yaptır (${b} altın)`,d:'Köylüler +12, zanaatkârlar +6 (8 tur).',ok:()=>G.pc.gold>=b,f:()=>{G.pc.gold-=b;addMod('sat_koylu',12,8);addMod('sat_zanaat',6,8);return'Meydandaki çeşme şehrin buluşma yeri oldu.'},c:'g'},
   {t:'Gönder',d:'Usta komşu lorda gider; ün −3.',f:()=>{addUn(-3);return'Usta başka bir sarayın yolunu tuttu.'}}])}},
 /* --- savaş, ordu, siyaset --- */
 {id:'paralilar',w:()=>G.turn>12&&!atWarAny(myK())?1.5:0,run:()=>{const a=bed(80),b=bed(40);
   return choose('Başıboş bölük','spears','Bir savaştan dönen paralı bölük yakınlarda kamp kurdu; köylerden tavuk ve tahıl alıp ödemiyorlar.',[
   {t:`Bölüğü hizmetine al (${a} altın)`,d:'+20 mızrakçı, +10 kalkanlı. Köylüler −6 (4 tur).',ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;G.army.u.M+=20;G.army.u.H+=10;addMod('sat_koylu',-6,4);return'Bölük sancağına girdi.'}},
   {t:`Para verip gönder (${b} altın)`,d:'Sorun biter.',ok:()=>G.pc.gold>=b,f:()=>{G.pc.gold-=b;return'Bölük başka diyarlara yürüdü.'}},
   {t:'Kılıçla kov',d:'Ordu şehirde ve en az 60 asker olmalı. Kayıplar olur; ün +10, köylüler +6.',ok:()=>evdeOrdu(60),f:()=>{G.army.u.H=Math.max(0,G.army.u.H-6);G.army.u.M=Math.max(0,G.army.u.M-6);addUn(10);gainXP('sav',12);addMod('sat_koylu',6,4);return'Bölük dağıtıldı.'},c:'g'}])}},
 {id:'yarali',w:()=>atWarAny(myK())&&tot(G.army.u)>=40?3:0,run:()=>{const a=bed(60),n=Math.max(4,Math.round(tot(G.army.u)*.06));
   return choose('Yaralı askerler','barracks-tent',`Cepheden ${n} kadar yaralı asker döndü. Bakılırlarsa iyileşip sancağa dönebilirler.`,[
   {t:`Şifahane kur (${a} altın)`,d:`${n} mızrakçı geri döner.`,ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;G.army.u.M+=n;return'Yaralılar ayağa kalktı.'},c:'g'},
   {t:'Köylerine gönder',d:`+${n*2} köylü (aileleriyle); köylüler −3 (3 tur).`,f:()=>{G.pc.pop.koylu+=n*2;addMod('sat_koylu',-3,3);return'Yaralılar tarlalarına döndü.'}},
   {t:'Kendi hâllerine bırak',d:'Ün −5.',f:()=>{addUn(-5);return'Yaralılar sokaklarda dileniyor.'},c:'r'}])}},
 {id:'ortakkervan',w:()=>G.turn>6&&komsuLord()?2:0,run:()=>{const lo=komsuLord();if(!lo)return;const a=bed(60);
   return choose('Ortak kervan','trade',`${lordAd(lo)} uzak pazarlara ortak bir kervan çıkarmayı teklif ediyor: masrafı paylaşırsanız ikiniz de kazanırsınız.`,[
   {t:`Ortak ol (${a} altın)`,d:`6 tur kervan kapasitesi %30 fazla; ${esc(lo.name)} görüşü +8.`,ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;addMod('trade',.3,6);addOp(lo,8,'Ortak kervan');return'Ortak kervan yola çıktı.'},c:'g'},
   {t:'Reddet',d:`${esc(lo.name)} görüşü −4.`,f:()=>{addOp(lo,-4,'Ortaklığımı reddetti');return'Teklif geri çevrildi.'}}])}},
 {id:'sikke',w:()=>G.indep&&!G.flags.sikke?3:0,run:()=>{const a=bed(150);
   return choose('Kendi sikken','crown','Artık bir efendin yok. Darphane ustaları, adının ve armanın basılı olduğu bir sikke kesmeyi öneriyor.',[
   {t:`Sikke bastır (${a} altın)`,d:'Ün +20; tüccarlar yeni paraya alışana dek −10 (3 tur).',ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;G.flags.sikke=1;addUn(20);addMod('sat_tuccar',-10,3);return'Sikkelerin pazarlarda dolaşıyor.'},c:'g'},
   {t:'Komşu cumhuriyetin parasını kullan',d:'6 tur kervan kapasitesi %20 fazla; ün −5.',f:()=>{G.flags.sikke=2;addMod('trade',.2,6);addUn(-5);return'Bluecoast akçesi pazarın parası oldu.'}}])}},

 /* --- zincir 1: kaçakçılar → 4–6 tur sonra duyulur --- */
 {id:'kacakci',w:()=>G.pc.pop.tuccar>=15&&!G.flags.kacakT&&((G.evLast||{}).kacakci2||-99)+40<=G.turn?1.5:0,run:()=>{const a=bed(60),b=bed(20);
   return choose('Kaçakçılar','key','Bazı tüccarlar geceleri nehirde gümrüksüz mal taşıyor. Yakalanan biri, sana pay verilirse ağızlarını kapalı tutacaklarını söylüyor.',[
   {t:`Göz yum, payını al (+${a} altın)`,d:'Şimdilik kâr. Ama bu işler eninde sonunda duyulur.',f:()=>{G.pc.gold+=a;G.flags.kacakT=G.turn+4+Math.floor(R()*3);return'Nehir geceleri sessiz değil.'}},
   {t:'Mallara el koy',d:`+${b} tuz, +${b} şarap; tüccarlar −8 (4 tur).`,f:()=>{G.pc.stock.tuz+=b;G.pc.stock.sarap+=b;addMod('sat_tuccar',-8,4);return'Kaçak mallar ambara kaldırıldı.'},c:'g'}])}},
 {id:'kacakci2',w:()=>G.flags.kacakT&&G.turn>=G.flags.kacakT?25:0,run:()=>{G.flags.kacakT=0;const a=bed(100);
   if(!G.indep){const kg=kingLo();return choose('Kaçakçılık duyuldu','scales',`Kralın müfettişleri nehirdeki kaçakçılığı öğrendi ve senin de payın olduğundan şüpheleniyor.`,[
     {t:`Cezayı öde (${a} altın)`,d:'Mesele kapanır.',ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;return'Ceza hazineye ödendi.'}},
     {t:'İnkâr et',d:`Kralın görüşü −15, güvenilirlik −8.`,f:()=>{if(kg)addOp(kg,-15,'Kaçakçılığı örttü');addTrust(-8,'Kaçakçılığı inkâr ettin');return'Müfettişler sana inanmadı.'},c:'r'}])}
   return choose('Kaçakçılar büyüdü','key','Göz yumduğun kaçakçılar artık kendi limanlarını istiyor; karşılığında pazarına mal yağdıracaklar.',[
     {t:'Liman ver',d:'12 tur kervan kapasitesi %20 fazla; ün −8.',f:()=>{addMod('trade',.2,12);addUn(-8);return'Kaçakçılar artık neredeyse tüccar.'}},
     {t:'Çeteyi dağıt',d:'Ordu şehirde ve en az 40 asker olmalı. Ün +8, tüccarlar −10 (4 tur).',ok:()=>evdeOrdu(40),f:()=>{G.army.u.M=Math.max(0,G.army.u.M-4);addUn(8);addMod('sat_tuccar',-10,4);return'Nehir temizlendi.'},c:'g'},
     {t:`Sus payı ver (${a} altın)`,d:'Bir süre ses çıkmaz.',ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;return'Kaçakçılar şimdilik susuyor.'}}])}},

 /* --- zincir 2: taş köprü → 4 tur sonra biter ya da çöker --- */
 {id:'kopru',w:()=>G.turn>8&&!G.flags.kopru?1.5:0,run:()=>{const a=bed(160),t=bed(40),b=bed(70);
   return choose('Taş köprü','stone-bridge','Gezgin bir duvarcı ustası nehre taş bir köprü kurmayı öneriyor. Kervanlar bir gün kazanır. Usta iki fiyat veriyor: sağlamı ve çabuğu.',[
   {t:`Sağlamını yap (${a} altın, ${t} taş)`,d:'4 tur sonra biter.',ok:()=>G.pc.gold>=a&&G.pc.stock.tas>=t,f:()=>{G.pc.gold-=a;G.pc.stock.tas-=t;G.flags.kopru='iyi';G.flags.kopruT=G.turn+4;return'Köprünün temelleri atıldı.'},c:'g'},
   {t:`Ucuzunu yap (${b} altın)`,d:'4 tur sonra biter… umarsın.',ok:()=>G.pc.gold>=b,f:()=>{G.pc.gold-=b;G.flags.kopru='ucuz';G.flags.kopruT=G.turn+4;return'Usta işe hızla girişti.'}},
   {t:'Kayıkçılar yeter',d:'Zanaatkârlar +4 (3 tur); öneri bir daha gelmez.',f:()=>{G.flags.kopru='red';addMod('sat_zanaat',4,3);return'Kayıkçılar sevindi.'}}])}},
 {id:'kopru2',w:()=>G.flags.kopruT&&G.turn>=G.flags.kopruT?25:0,run:()=>{G.flags.kopruT=0;
   if(G.flags.kopru==='iyi'||(G.flags.kopru==='ucuz'&&R()<.45)){const iyi=G.flags.kopru==='iyi';G.flags.kopru='bitti';
     return choose('Köprü tamamlandı','stone-bridge','Taş köprü nehrin iki yakasını birleştirdi; ilk kervanlar alkışlarla geçiyor.',[
     {t:'Açılışı kutla',d:`Ün +10; kervan kapasitesi kalıcı %${iyi?15:8} fazla.`,f:()=>{addUn(10);addMod('trade',iyi?.15:.08,999);return'Köprü kervan yolunu kısalttı.'},c:'g'}])}
   G.flags.kopru='coktu';const a=bed(100);
   return choose('Köprü çöktü','stone-bridge','Ucuz harçla örülen köprü ilk sel suyunda yıkıldı; iki işçi yaralandı. Usta çoktan kaçtı.',[
     {t:`Sağlam ustalarla yeniden kur (${a} altın)`,d:'3 tur sonra biter.',ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;G.flags.kopru='iyi';G.flags.kopruT=G.turn+3;return'Bu kez temeller derin.'}},
     {t:'Vazgeç',d:'Köylüler −6 (3 tur), ün −5.',f:()=>{addMod('sat_koylu',-6,3);addUn(-5);return'Yıkıntı nehrin ortasında duruyor.'},c:'r'}])}},

 /* --- zincir 3: kayıp kervan → 2 tur sonra haber --- */
 {id:'kayip',w:()=>G.turn>6&&!G.flags.kayipT&&((G.evLast||{}).kayip||-99)+40<=G.turn?1.5:0,run:()=>{const a=bed(30);
   return choose('Kayıp kervan','trade','Uzak pazara giden kervanın dönmesi gereken günü çoktan geçti. Ne haber var ne de iz.',[
   {t:`Arama ekibi gönder (${a} altın)`,d:'2 tur içinde haber gelir.',ok:()=>G.pc.gold>=a,f:()=>{G.pc.gold-=a;G.flags.kayipT=G.turn+2;return'Atlılar yollara düştü.'}},
   {t:'Kayıp say',d:'Tüccarlar −6 (4 tur).',f:()=>{addMod('sat_tuccar',-6,4);return'Kervan kayıplara yazıldı.'},c:'r'}])}},
 {id:'kayip2',w:()=>G.flags.kayipT&&G.turn>=G.flags.kayipT?25:0,run:()=>{G.flags.kayipT=0;const g=bed(80),f=bed(70),m=bed(20);
   if(R()<.5)return choose('Kervan bulundu','trade','Arama ekibi kervanı bir dağ köyünde buldu: kar yolu kapatmış, adamlar kış boyu beklemiş.',[
     {t:'Kervanı karşıla',d:`+${g} altın, +${m} kumaş.`,f:()=>{G.pc.gold+=g;G.pc.stock.kumas+=m;return'Kervan yükü eksiksiz döndü.'},c:'g'}]);
   return choose('Fidye mektubu','hidden','Kervanı bir eşkıya beyi tutuyor. Mektubunda fidye istiyor; yoksa malları satıp adamları köle pazarına götürecek.',[
     {t:`Fidyeyi öde (${f} altın)`,d:`Adamlar ve ${m} kumaş döner, tüccarlar +5.`,ok:()=>G.pc.gold>=f,f:()=>{G.pc.gold-=f;G.pc.stock.kumas+=m;addMod('sat_tuccar',5,4);return'Kervancılar evlerine döndü.'}},
     {t:'Baskın yap',d:'Ordu şehirde ve en az 40 asker olmalı. Kayıplar olur; mallar geri gelir, ün +10.',ok:()=>evdeOrdu(40),f:()=>{G.army.u.A=Math.max(0,G.army.u.A-3);G.army.u.M=Math.max(0,G.army.u.M-3);G.pc.stock.kumas+=m;G.pc.gold+=r10(g/2);addUn(10);gainXP('sav',10);return'Eşkıya yuvası basıldı.'},c:'g'},
     {t:'Fidyeyi reddet',d:'Tüccarlar −12 (6 tur), ün −6.',f:()=>{addMod('sat_tuccar',-12,6);addUn(-6);return'Kervancılardan bir daha haber alınamadı.'},c:'r'}])}}
);
/* şifacı korunduysa salgın kaybı üçte bir azalır */
{const _p=plague;plague=function(p){return _p(G.flags.sifaci===1?p*2/3:p)}}
