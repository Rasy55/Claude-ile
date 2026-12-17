/* ---------- Sefer: Hannibal Barka (MÖ 218–202) ----------
   Ana kaynaklar Polybios ve Livius'tur; ordu sayıları ve bazı ayrıntılar tartışmalıdır, oyunda sayı verilmez.
   Zama tarihte bir yenilgidir: savaş adımı yenilgiyeIzin taşır. */
SEFERLER.push({
 id:'hannibal',ad:'Hannibal',adIn:"Hannibal'ın",unvan:'Komutan',yillar:'MÖ 218–202',kapak:'son',sonGorsel:'son',
 alt:"Fillerle Alpleri aşan, Roma'yı kendi topraklarında on beş yıl sarsan Kartacalı komutan.",
 acilis:'han_acilis',
 harita:{sinir:[-6,20,33.5,47],baslangic:[-0.99,37.6],
  sehirler:[['Yeni Kartaca',-0.99,37.6],['Saguntum',-0.27,39.68],['Kartaca',10.3,36.85],['Roma',12.5,41.9],['Capua',14.25,41.1],['Massilia',5.37,43.3],['Placentia',9.7,45.05],['Tarentum',17.2,40.47],['Syrakusai',15.29,37.07]],
  bolgeler:[['İBERYA',-3.5,40.2],['GALYA',3,45.8],['İTALYA',14,42.6],['AFRİKA',6,35]]},
 sonTarihte:"Zama'dan sonra Kartaca ağır bir barış imzaladı. Hannibal bir süre şehrini yönetti, sonra sürgüne gitti. Rivayete göre Romalılara teslim edilmemek için MÖ 183 civarında, bugünkü Gebze yakınlarındaki Libyssa'da zehir içerek öldü. Cannae'deki çifte kuşatma bugün hâlâ askeri okullarda okutulur.",
 bolumler:[
 {id:'alpler',yil:'MÖ 218',yer:'Alpler',baslik:'Karlı Geçitler',harita:[6.9,45.2],yol:[[-0.27,39.68],[2.5,42.3],[4.8,44]],sahne:'son',
  ozet:'Roma denizlere hâkim. Hannibal karadan, Pireneleri ve Alpleri aşarak İtalya\'ya yürüyor.',
  adimlar:[
   {tip:'sayfa',metin:`MÖ 218. Hannibal İberya'daki Saguntum'u aldı; Roma savaş ilan etti. Roma donanması denizleri tutuyor.`},
   {tip:'karar',soru:'İtalya\'ya nasıl ulaşacaksın?',
    secenekler:[
     {ad:'Karadan: Pireneler, Rhône ve Alpler',acik:'Uzun ve tehlikeli, ama Roma bunu beklemiyor.',etki:{moral:10,sohret:10},tarih:1,sonuc:'Ordu kuzeye, dağlara yürüdü.'},
     {ad:'Denizden çıkarma dene',acik:'Kısa, ama Roma donanması seni bekliyor.',etki:{moral:-10},sonuc:'Donanman yetersiz. Sonunda yine kara yoluna dönmek zorunda kaldın.'}],
    tarihte:'Hannibal ordusu ve fillerle karadan yürüdü; Pireneleri ve Alpleri aşıp İtalya\'ya indi.'},
   {tip:'sahne',id:'han_alpler'},
   {tip:'karar',soru:'Geçidi tutan Galyalı dağlılar yolu kapatıyor. Gündüz tepeleri tutuyorlar, geceleri köylerine dönüyorlar.',
    secenekler:[
     {ad:'Geceleyin boşalan tepeleri ele geçir',acik:'Yukarıdan kollarsan pusuyu bozarsın.',etki:{moral:5},bayrak:'tepeler',tarih:1,sonuc:'Seçme askerler gece tepelere tırmandı.'},
     {ad:'Gündüz, bütün orduyla zorla geç',acik:'Hızlı ama pusuya açık.',etki:{},sonuc:'Ordu geçide girdi. Yamaçlarda kıpırtılar var.'}],
    tarihte:'Polybios\'a göre Hannibal, dağlıların geceleri mevzilerini boşalttığını öğrendi ve bu tepeleri geceleyin ele geçirdi.'},
   {tip:'savas',id:'alpler'},
   {tip:'sayfa',metin:`Ordu karla kaplı geçitlerden Po ovasına indi. Yolda pek çok asker, at ve yük hayvanı kaybedildi; ama filler ve çekirdek ordu İtalya'daydı.`}
  ]},
 {id:'trebia',yil:'Aralık MÖ 218',yer:'Trebia Irmağı',baslik:'Trebia',harita:[9.6,45.05],sahne:'ova',
  ozet:'Kış. Konsül Sempronius savaşmaya hevesli. Arada buz gibi bir ırmak var.',
  adimlar:[
   {tip:'sayfa',metin:`Aralık. Roma ordusu Trebia ırmağının öbür yakasında. Konsül Sempronius bir an önce zafer kazanmak istiyor.`},
   {tip:'karar',soru:'Arazide sazlarla örtülü bir dere yatağı var. Ne yapacaksın?',
    secenekler:[
     {ad:'Kardeşin Mago\'yu seçme askerlerle dere yatağına sakla',acik:'Romalılar önünden geçerken arkadan vurur.',etki:{},bayrak:'mago',tarih:1,sonuc:'Mago gece adamlarıyla sazlığa gizlendi.'},
     {ad:'Bütün orduyu bir arada tut',acik:'Güvenli ama sürpriz yok.',etki:{moral:5},sonuc:'Ordu tek hat halinde bekliyor.'}],
    tarihte:'Hannibal kardeşi Mago\'yu seçme bir kuvvetle dere yatağına gizledi; Romalılar geçerken arkadan saldırdılar.'},
   {tip:'karar',soru:'Sabah nasıl başlayacaksın?',
    secenekler:[
     {ad:'Askerler sabah yemeği yesin, ateş başında yağlansın; Numidyalılar Romalıları kışkırtsın',acik:'Romalılar aç ve üşümüş halde ırmağı geçer.',etki:{moral:5},bayrak:'kahvalti',tarih:1,sonuc:'Numidya atlıları Roma ordugâhına ok attı. Sempronius öfkeyle ordusunu ırmağa sürdü.'},
     {ad:'Erkenden düzen al ve bekle',acik:'Hazırsın, ama Romalılar da öyle.',etki:{},sonuc:'İki ordu da ırmağın iki yakasında bekliyor.'}],
    tarihte:'Polybios\'a göre Kartacalılar karınlarını doyurup ısınırken, Romalılar aç ve buz gibi ırmağı göğüslerine kadar suda geçti.'},
   {tip:'savas',id:'trebia'}
  ]},
 {id:'trasimene',yil:'MÖ 217',yer:'Trasimene Gölü',baslik:'Sisli Göl',harita:[12.1,43.15],sahne:'son',
  ozet:'Konsül Flaminius Hannibal\'ın peşinde. Göl kıyısında dar bir yol, çevresinde tepeler.',
  adimlar:[
   {tip:'sayfa',metin:`Bahar, MÖ 217. Flaminius Hannibal'ı yakalamak için acele ediyor. Yol, Trasimene gölü ile tepeler arasında daralıyor.`},
   {tip:'karar',soru:'Bu dar yol için planın ne?',
    secenekler:[
     {ad:'Ordunu yolun üstündeki tepelere ve korulara gizle',acik:'Romalılar yürüyüş düzenindeyken üstlerine in.',etki:{moral:10},bayrak:'tepePusu',tarih:1,sonuc:'Ordu gece tepelere dağıldı. Sabah sis çöktü.'},
     {ad:'Yolun çıkışında açık savaş düzeni kur',acik:'Romalılar seni görür ve düzen alır.',etki:{},sonuc:'Ordu vadinin çıkışında bekliyor.'}],
    tarihte:'Hannibal ordusunu göl kıyısındaki yolu çevreleyen tepelere gizledi. Sisli sabahta yürüyüş düzenindeki Roma ordusu pusuya düştü; Flaminius öldü.'},
   {tip:'sahne',id:'han_trasimene'},
   {tip:'savas',id:'trasimene'}
  ]},
 {id:'cannae',yil:'2 Ağustos MÖ 216',yer:'Cannae',baslik:'Cannae',harita:[16.13,41.31],yol:[[14.25,41.1]],sahne:'ova',
  ozet:'Roma şimdiye dek kurduğu en büyük orduyla geldi. Hannibal\'ın ordusu daha küçük.',
  adimlar:[
   {tip:'sayfa',metin:`Roma'nın iki konsülü, Varro ve Paullus, devasa bir orduyla Cannae ovasında. Plan basit: kalabalık merkezle Kartaca hattını yarmak.`},
   {tip:'karar',soru:'Merkezini nasıl dizeceksin?',
    secenekler:[
     {ad:'Galya ve İber piyadesini ince, dışa bükük bir yay gibi diz; Libyalıları kanatlarda geride tut',acik:'Merkez ağır ağır geri çekilir, Romalılar torbaya girer.',etki:{},bayrak:'yay',tarih:1,sonuc:'Ordu hilal biçiminde dizildi. Libyalılar kanatlarda sessizce bekliyor.'},
     {ad:'Düz ve kalın bir hat kur',acik:'Sağlam ama Romalılar daha kalabalık.',etki:{moral:5},sonuc:'Ordu düz bir hat halinde.'}],
    tarihte:'Hannibal merkezini dışa bükük ve ince tuttu; Romalılar ilerledikçe merkez geri esnedi, kanatlardaki Libyalılar içe dönüp Roma ordusunu kuşattı.'},
   {tip:'karar',soru:'Süvarini nasıl kullanacaksın?',
    secenekler:[
     {ad:'Ağır süvariyi Hasdrubal\'a ver: Roma süvarisini dağıtsın, sonra arkadan dönsün',acik:'Kuşatmanın son halkası.',etki:{},bayrak:'hasdrubal',tarih:1,sonuc:'Hasdrubal sol kanatta, ağır süvariyle.'},
     {ad:'Süvariyi iki kanada eşit böl',acik:'Dengeli ama belirleyici değil.',etki:{},sonuc:'Süvari iki kanatta eşit.'}],
    tarihte:'Hasdrubal sol kanattaki Roma süvarisini dağıttı, öbür kanattakini Numidyalılarla birlikte kovaladı ve sonra Roma piyadesinin arkasına döndü.'},
   {tip:'savas',id:'cannae'},
   {tip:'sahne',id:'han_cannae'}
  ]},
 {id:'zama',yil:'MÖ 202',yer:'Zama',baslik:'Zama',harita:[9.37,36.08],yol:[[15.5,40.6],[11,37.2]],sahne:'son',
  ozet:'On beş yıl sonra Scipio Afrika\'ya çıktı. Hannibal Kartaca\'yı savunmak için geri çağrıldı.',
  adimlar:[
   {tip:'sayfa',metin:`Hannibal on beş yıl İtalya'da kaldı ama Roma'yı alamadı. Genç Scipio savaşı Afrika'ya taşıdı; Numidya kralı Masinissa onun yanına geçti.`},
   {tip:'karar',soru:'Elinde seksen kadar fil var, çoğu yeni yakalanmış ve eğitimsiz.',
    secenekler:[
     {ad:'Filleri en öne sür',acik:'Roma saflarını dağıtabilir; ama ürkerlerse kendi ordunu ezer.',etki:{},bayrak:'filler',tarih:1,sonuc:'Filler ordunun önünde dizildi.'},
     {ad:'Filleri yedekte tut',acik:'Panik riski az, ama en güçlü kozun beklemede.',etki:{},sonuc:'Filler arkada bekliyor.'}],
    tarihte:'Hannibal savaşı fillerle açtı. Romalılar saflarında koridorlar açtı, borazanlar ve ciritlerle fillerin çoğunu ürküttü; bazıları kendi süvarisine döndü.'},
   {tip:'sahne',id:'han_zama'},
   {tip:'savas',id:'zama',yenilgiyeIzin:true},
   {tip:'sayfa',kosul:S=>S.bayrak.zamaYenilgi,metin:`Roma ve Numidya süvarisi geri dönüp Hannibal'ın gazilerini arkadan vurdu. Zama kaybedildi; Kartaca barış istemek zorunda kaldı.`},
   {tip:'sayfa',kosul:S=>!S.bayrak.zamaYenilgi,metin:`Zama'yı kazandın. Ama gerçek tarihte Hannibal Zama'da yenildi ve Kartaca, Roma'nın şartlarını kabul etmek zorunda kaldı.`},
   {tip:'sahne',id:'han_son'},
   {tip:'sayfa',gorsel:'son',metin:`Hannibal yıllar sonra sürgünde, Bithynia'da yaşadı. Rivayete göre Romalıların eline düşmemek için zehir içti. Mezarının bugünkü Gebze yakınlarında olduğu söylenir.`}
  ]}
 ]
});

Object.assign(SAVAS,{
 alpler:{ad:'Alp Geçidi',yil:'MÖ 218',hedef:'gecis',gecisOran:.5,renk:['#6a3a7a','#4a6a3a'],deployY:700,hava:'kar',
  testS:{moral:10,bayrak:{tepeler:true}},
  arazi:{zemin:'#d9d9d2',tepeler:[[430,520,55],[180,260,50]],bolgeler:[{tur:'orman',x:165,y:420,rx:45,ry:70},{tur:'orman',x:440,y:300,rx:45,ry:70},{tur:'orman',x:170,y:150,rx:45,ry:60}]},
  engeller:[{x:0,y:0,w:110,h:900,tur:'ucurum'},{x:490,y:0,w:110,h:900,tur:'ucurum'}],
  oneriPlan:'savunma',
  hedefMetin:'Ordunun en az yarısını geçidin kuzey ucundan (üst kenar) çıkar. Hannibal\'ın birliği bozulursa kaybedersin.',
  ipucu:['Bu savaşta planlar orduyu kuzeye yürütür; yakına gelen düşmana karşı kendini savunur.','Yamaçlardaki korularda dağlılar saklanıyor olabilir. Önden bir birlik gönderip pusuyu açığa çıkar.','Filler dağlıları korkutur ama karda yavaştır.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,840,500,{ad:'Hannibal ve Muhafızları',kisa:'Hannibal'});
   p('fil',250,780,300);p('libya',350,760,800);p('iber',230,720,800);p('galya',370,720,700,{ad:'Müttefik Galyalılar'});
   p('numid',300,700,500);p('agirSuvari',300,880,500,{ad:'Kartaca Süvarisi'});
   if(S.bayrak.tepeler)p('iber',430,520,600,{ad:'Tepeleri Tutan Seçmeler',kisa:'Seçmeler',moral:10});
   else e('okcu',430,520,500,{ad:'Dağlı Sapancılar',kisa:'Sapancı',ai:'tut'});
   e('galya',165,420,800,{ad:'Allobrog Dağlıları',kisa:'Dağlı',ai:'tut'});e('galya',440,300,800,{ad:'Allobrog Dağlıları',kisa:'Dağlı',ai:'tut'});
   e('galya',170,150,700,{ad:'Allobrog Dağlıları',kisa:'Dağlı',ai:'tut'});e('galya',300,90,700,{ad:'Geçidi Tutan Dağlılar',kisa:'Dağlı',ai:'tut',komutan:true});
   e('okcu',440,120,400,{ad:'Dağlı Sapancılar',kisa:'Sapancı',ai:'tut'});
  },
  etkiler:(S,b)=>[b.tepeler?'Tepeler senin elinde: yukarıdan pusu yok':'Tepelerde dağlı sapancılar var','Kar: herkes yavaş'],
  olaylar:[{kos:B=>B.t>3,yap:B=>mesaj('Ordu geçide girdi. Yamaçlara dikkat!')}],
  tarihte:'Alpler\'de Allobrog dağlıları Kartaca kolunu yüksek yamaçlardan pusuya düşürdü; Hannibal tepeleri ele geçirerek yolu açtı. Ordu ağır kayıplarla İtalya\'ya indi.'},

 trebia:{ad:'Trebia Savaşı',yil:'Aralık MÖ 218',hedef:'komutan',renk:['#6a3a7a','#b03a2e'],deployY:600,hava:'kar',
  testS:{moral:10,bayrak:{mago:true,kahvalti:true}},
  arazi:{zemin:'#bfc0b0',dere:{y:420,g:40,gecit:[[60,120],[460,520]]},tepeler:[[90,700,60]],
   bolgeler:[{tur:'orman',x:520,y:520,rx:60,ry:45,pusu:1},{tur:'bataklik',x:300,y:470,rx:90,ry:16}]},
  oneriPlan:'pusu',
  hedefMetin:'Roma ordusunu dağıt ya da konsül Sempronius\'un birliğini boz. Hannibal\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Sempronius\'un birliği dağıldı. Roma ordusu ırmağa doğru kaçıyor!',
  ipucu:['Romalılar ırmağı geçerken yavaşlar ve düzenleri bozulur. Geçitlerin önünde karşıla.','Sağdaki sazlık koru bir pusu yeri. Romalılar önünden geçince arkadan vur.','Fil Roma süvarisini korkutur.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,840,500,{ad:'Hannibal ve Muhafızları',kisa:'Hannibal'});
   p('libya',200,680,900);p('galya',300,660,900);p('iber',400,680,900);p('libya',300,740,800);
   p('fil',150,640,300);p('numid',70,700,600);p('agirSuvari',530,700,700,{ad:'Kartaca Süvarisi'});
   if(S.bayrak.mago)p('iber',520,520,700,{ad:'Mago\'nun Pusu Birliği',kisa:'Mago',moral:10});
   const so=S.bayrak.kahvalti?-15:0;
   e('lejyon',150,200,1150,{ai:'ilerle',moral:so});e('lejyon',250,190,1150,{ai:'ilerle',moral:so});e('lejyon',350,190,1150,{ai:'ilerle',moral:so});e('lejyon',450,200,1150,{ai:'ilerle',moral:so});
   e('lejyon',300,140,900,{ai:'ilerle',moral:so,ad:'Müttefik Piyade'});
   e('velit',220,270,600,{ai:'okcu',moral:so});e('velit',380,270,600,{ai:'okcu',moral:so});e('romaSuvari',80,210,700,{ai:'saldirgan',moral:so});e('romaSuvari',520,210,700,{ai:'saldirgan',moral:so});
   e('lejyon',300,120,800,{ad:'Sempronius ve Muhafızları',kisa:'Sempronius',komutan:true,ai:'muhafiz',moral:so});
   if(S.bayrak.kahvalti)for(const u of B.birlikler)if(u.taraf===1)u.duzen=.75;
  },
  ilerleme:420,
  etkiler:(S,b)=>[b.mago&&'Mago dere yatağında gizli',b.kahvalti&&'Romalılar aç ve üşümüş: moral ve düzen düşük'].filter(Boolean),
  olaylar:[{kos:B=>B.t>3,yap:B=>mesaj('Roma ordusu buz gibi ırmağa giriyor.')}],
  tarihte:'Trebia\'da Roma ordusu ırmağı geçip Kartaca hattına saldırdı. Mago\'nun pusudan çıkan kuvveti arkadan vurunca Roma ordusu dağıldı.'},

 trasimene:{ad:'Trasimene Pususu',yil:'MÖ 217',hedef:'komutan',renk:['#6a3a7a','#b03a2e'],deployY:820,sis:150,
  testS:{moral:15,bayrak:{tepePusu:true}},
  arazi:{zemin:'#9fa477',tepeler:[[470,200,80],[470,520,80]],
   bolgeler:[{tur:'orman',x:380,y:330,rx:70,ry:110,pusu:1},{tur:'orman',x:500,y:620,rx:70,ry:90,pusu:1},{tur:'orman',x:470,y:120,rx:80,ry:70,pusu:1},{tur:'tepe',x:430,y:440,rx:60,ry:50,pusu:1}]},
  engeller:[{x:0,y:0,w:150,h:900,tur:'su'}],
  oneriPlan:'hucum',zayifPlan:{savunma:'Romalılar yoldan geçip gider; beklersen kaçarlar.'},
  hedefMetin:'Göl kıyısındaki yoldan geçen Roma ordusunu yakala: konsül Flaminius\'u boz ya da ordusunu dağıt. Romalıların çoğu güney ucundan kaçarsa kazanamazsın.',
  komutanMetin:'Flaminius düştü. Roma ordusu göl ile tepeler arasında sıkıştı!',
  ipucu:['En güçlü pusu, herkesin aynı anda indiği pusudur: "Genel hücum" planında gizlenen bütün birlikler birlikte iner ve pusu bonusunu alır.','Sis var: iki taraf da ancak yakınını görür. Korulara ve tepelere gizlenenler fark edilmez.','Romalılar yürüyüş düzeninde; pusuyu fark edince savaş düzeni almaya çalışırlar.','Yolun güney ucunu kapat ki kaçamasınlar.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const pu=S.bayrak.tepePusu;
   p('hassa',pu?470:300,pu?640:860,500,{ad:'Hannibal ve Muhafızları',kisa:'Hannibal'});
   p('libya',pu?380:220,pu?290:800,900);p('iber',pu?380:300,pu?380:780,800);p('galya',pu?470:380,pu?130:800,900);
   p('agirSuvari',pu?500:200,pu?600:860,700,{ad:'Kartaca Süvarisi'});p('numid',pu?430:400,pu?440:860,600);
   p('libya',220,850,800,{ad:'Yolu Kesen Libyalılar',kisa:'Libya'});
   for(let i=0;i<7;i++){const t=i===3?'lejyon':i%3===1?'velit':'lejyon';e(t,205,60+i*80,t==='velit'?500:900,{ai:'yuruyus'})}
   e('romaSuvari',205,-30,600,{ai:'yuruyus'});
   e('lejyon',205,300,700,{ad:'Flaminius ve Muhafızları',kisa:'Flaminius',komutan:true,ai:'yuruyus'});
   for(const u of B.birlikler)if(u.taraf===1){u.fx=0;u.fy=1}
  },
  etkiler:(S,b)=>[b.tepePusu?'Ordun tepelere ve korulara gizlendi':'Ordun yolun çıkışında açıkta bekliyor','Sabah sisi: görüş çok kısa'],
  olaylar:[{kos:B=>B.t>2,yap:B=>mesaj('Sisin içinden Roma ordusunun ayak sesleri geliyor.')}],
  tarihte:'Trasimene\'de sisli sabahta yürüyüş düzenindeki Roma ordusu, tepelerden inen Kartaca ordusunun pususuna düştü. Konsül Flaminius öldü; ordusunun büyük bölümü yok oldu.'},

 cannae:{ad:'Cannae Savaşı',yil:'2 Ağustos MÖ 216',hedef:'komutan',renk:['#6a3a7a','#b03a2e'],deployY:560,
  testS:{moral:15,bayrak:{yay:true,hasdrubal:true}},
  arazi:{zemin:'#c0b07a',tepeler:[[540,820,50]],bolgeler:[]},
  engeller:[{x:0,y:0,w:36,h:900,tur:'su'}],
  oneriPlan:'hilal',planAyar:{hilal:{}},zayifPlan:{savunma:'Roma merkezi ezici; duran hat yarılır.'},
  hedefMetin:'Roma ordusunu kuşat ve dağıt ya da konsül Varro\'nun birliğini boz. Hannibal\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Varro\'nun birliği dağıldı. Roma ordusu torbanın içinde çözülüyor!',
  ipucu:['"Hilal" planı Cannae için yaratılmış gibi: merkez geri esner, kanatlardaki Libyalılar içe döner.','Ağır süvari önce Roma süvarisini dağıtmalı, sonra lejyonların arkasına dönmeli.','Lejyonlar önden çok güçlü; yandan ve arkadan vur.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const yay=S.bayrak.yay;
   p('hassa',300,yay?700:740,500,{ad:'Hannibal ve Muhafızları',kisa:'Hannibal'});
   p('galya',220,yay?610:640,900);p('iber',300,yay?585:640,900);p('galya',380,yay?610:640,900);
   p('libya',130,yay?690:650,1000);p('libya',470,yay?690:650,1000);
   if(S.bayrak.hasdrubal){p('agirSuvari',60,690,900,{ad:'Hasdrubal ve Ağır Süvari',kisa:'Hasdrubal'});p('agirSuvari',90,760,700);p('numid',540,700,700)}
   else{p('agirSuvari',60,700,800);p('numid',540,700,700);p('agirSuvari',540,780,700)}
   for(let i=0;i<4;i++)e('lejyon',195+i*70,240,1100,{ai:'ilerle'});
   for(let i=0;i<3;i++)e('lejyon',230+i*70,175,1000,{ai:'ilerle'});
   e('velit',220,300,500,{ai:'okcu'});e('velit',380,300,500,{ai:'okcu'});
   e('romaSuvari',70,230,800,{ai:'saldirgan',ad:'Paullus ve Roma Süvarisi',kisa:'Paullus'});e('romaSuvari',530,230,800,{ai:'saldirgan',ad:'Müttefik Süvari'});
   e('lejyon',300,110,700,{ad:'Varro ve Muhafızları',kisa:'Varro',komutan:true,ai:'muhafiz'});
  },
  ilerleme:520,
  etkiler:(S,b)=>[b.yay?'Hilal diziliş: ince merkez, geride Libyalılar':'Düz hat',b.hasdrubal?'Ağır süvari sol kanatta toplu':'Süvari iki kanatta bölük'],
  olaylar:[{kos:B=>B.t>3,yap:B=>mesaj('Lejyonlar sık saflarla ilerliyor.')}],
  tarihte:'Cannae\'de Roma piyadesi esneyen Kartaca merkezine yüklendikçe torbaya girdi; Libyalılar iki yandan, Hasdrubal\'ın süvarisi arkadan kapattı. Roma ordusu neredeyse tamamen yok oldu; konsül Paullus öldü, Varro kaçtı.'},

 zama:{ad:'Zama Savaşı',yil:'MÖ 202',hedef:'komutan',renk:['#6a3a7a','#b03a2e'],deployY:540,
  testS:{moral:10,bayrak:{filler:true}},
  arazi:{zemin:'#c9b27a',tepeler:[[80,830,60],[540,120,70]],bolgeler:[]},
  oneriPlan:'savunma',
  hedefMetin:'Scipio\'nun birliğini boz ya da Roma ordusunu dağıt. Hannibal\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Scipio\'nun birliği dağıldı. Zama Kartaca\'nın!',
  ipucu:['Velitlerin ciritleri filleri hızla ürkütür. Ürken fil iki tarafı da ezer.','Süvarin zayıf: Masinissa\'nın Numidyalıları kanatları kovalayıp arkadan dönebilir.','Gazilerini (üçüncü hat) sona sakla.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,860,500,{ad:'Hannibal ve Muhafızları',kisa:'Hannibal'});
   if(S.bayrak.filler){p('fil',190,570,400,{ad:'Savaş Filleri',moral:-15});p('fil',300,565,400,{moral:-15});p('fil',410,570,400,{moral:-15})}
   else p('fil',300,800,500,{moral:-10});
   p('galya',200,630,900,{ad:'Paralı Askerler',kisa:'Paralı'});p('iber',400,630,900,{ad:'Paralı Askerler',kisa:'Paralı'});
   p('koylu',230,690,900,{ad:'Kartacalı Yurttaşlar',kisa:'Yurttaş'});p('koylu',370,690,900,{ad:'Kartacalı Yurttaşlar',kisa:'Yurttaş'});
   p('agirPiyade',230,770,900,{ad:'İtalya Gazileri',kisa:'Gazi'});p('agirPiyade',370,770,900,{ad:'İtalya Gazileri',kisa:'Gazi'});
   p('numid',60,660,500);p('agirSuvari',540,660,500,{ad:'Kartaca Süvarisi'});
   e('velit',190,290,500,{ai:'okcu'});e('velit',300,290,500,{ai:'okcu'});e('velit',410,290,500,{ai:'okcu'});
   for(let i=0;i<3;i++)e('lejyon',200+i*100,240,1000,{ai:'ilerle',ad:'Hastati'});
   for(let i=0;i<3;i++)e('lejyon',200+i*100,180,900,{ai:'ilerle',ad:'Principes'});
   e('agirPiyade',300,120,800,{ad:'Triarii',kisa:'Triarii',ai:'muhafiz'});
   e('romaSuvari',530,230,700,{ad:'Laelius ve Roma Süvarisi',kisa:'Laelius',ai:'saldirgan'});
   e('numid',70,230,900,{ad:'Masinissa\'nın Numidyalıları',kisa:'Masinissa',ai:'saldirgan'});e('numid',110,170,700,{ad:'Masinissa\'nın Numidyalıları',kisa:'Masinissa',ai:'saldirgan'});
   e('lejyon',300,70,600,{ad:'Scipio ve Muhafızları',kisa:'Scipio',komutan:true,ai:'muhafiz'});
  },
  ilerleme:480,
  etkiler:(S,b)=>[b.filler?'Filler önde: eğitimsizler, kolay ürker':'Filler yedekte'],
  olaylar:[{kos:B=>B.t>4,yap:B=>mesaj('Roma borazanları çalıyor. Velitler fillere cirit atmaya hazır.')}],
  tarihte:'Zama\'da Romalılar saflarında koridorlar açıp fillerin çoğunu zararsız hale getirdi. Laelius ve Masinissa\'nın süvarisi Kartaca süvarisini kovalayıp geri döndü ve Hannibal\'ın gazilerini arkadan vurdu. Hannibal yenildi.'}
});

/* ---------- Ara sahneler ---------- */
Object.assign(SAHNELER,{
 han_acilis:{sure:16,ses:[[.6,'boru']],
  altyazi:[[0,4.5,'Kartaca. Dokuz yaşında bir çocuk babasıyla tapınakta.'],[4.5,9.5,'Rivayete göre babası Hamilkar ona, Roma\'ya asla dost olmayacağına dair yemin ettirdi.'],[9.5,16,'Yıllar sonra o çocuk ordusuyla İberya\'dan yola çıkacak: <b>Hannibal</b>.']],
  ciz(g,t,K){K.gok(g,['#1a0f20','#4a2a3a','#7a3a3a']);
   g.fillStyle='#2a1820';g.fillRect(0,0,CW,CH);for(const x of [80,200,440,560]){g.fillStyle='#3a2430';g.fillRect(x-18,40,36,320);g.fillStyle='#4a2e3a';g.fillRect(x-24,40,48,14);g.fillRect(x-24,346,48,14)}
   K.zemin(g,330,'#3a2420','#1a0e0c');
   g.fillStyle='#5a3a30';g.fillRect(270,280,100,50);g.fillStyle='#6a4a3a';g.fillRect(262,272,116,10);
   K.ates(g,320,272,1.6,t);
   K.kisi(g,230,330,2.5,'#5a3a6a',{t,sakal:'#2a1a12',bas:'migfer',kusak:'#c9a14a'});
   K.kisi(g,410,330,1.4,'#7a5a8a',{t:t+1,yon:-1,kol:K.ara(0,1,t,4,6)});
   K.vinyet(g,.7);K.baslik(g,'HANNİBAL','Kartaca · MÖ 237',t,9.8,15)}},
 han_alpler:{sure:15,
  altyazi:[[0,4.5,'Sonbahar, MÖ 218. Alpler\'de ilk kar düştü.'],[4.5,10,'Askerler, atlar ve filler buzlu patikalarda tek sıra ilerliyor.'],[10,15,'Her adım bir kayıp. Ama geçidin öbür yanında İtalya var.']],
  ciz(g,t,K){K.gok(g,['#7a8aa0','#c6ccd4','#e6e8ea']);
   K.sirt(g,150,110,'#a8b0bc',3,t*2);K.sirt(g,200,90,'#d8dde2',8,t*3);
   g.fillStyle='rgba(255,255,255,.75)';K.sirt(g,215,60,'#eef1f3',13,t*4);
   K.sirt(g,300,40,'#8a8f98',17,t*6,.6);K.zemin(g,300,'#e9ecee','#c4c9cf');
   const x0=-120+t*22;
   for(let i=0;i<5;i++)K.piyade(g,x0+i*34,330,1.2,'#6a3a7a',t*5+i,{mizrak:true,kalkan:'#c9a14a'});
   K.fil(g,x0+220,338,1.3,'#7d7a74',t*3,{ortu:'#6a3a7a',kule:'#5a3a2a',kisi:'#6a3a7a'});
   for(let i=0;i<4;i++)K.piyade(g,x0+300+i*34,334,1.2,'#6a3a7a',t*5+i+2,{mizrak:true,kalkan:'#c9a14a'});
   K.fil(g,x0+470,340,1.2,'#827f78',t*3+1,{ortu:'#6a3a7a'});
   K.kar(g,t,150,4);K.vinyet(g,.45)}},
 han_trasimene:{sure:14,
  altyazi:[[0,4.5,'Trasimene gölü, sabah. Göl kıyısındaki yolu kalın bir sis örtüyor.'],[4.5,9.5,'Roma lejyonları yürüyüş düzeninde, kalkanlar sırtta ilerliyor.'],[9.5,14,'Tepelerde, sisin içinde, binlerce göz onları izliyor.']],
  ciz(g,t,K){K.gok(g,['#b8bcc0','#d4d6d4','#e2e2dc']);K.sirt(g,170,60,'#9aa0a0',5);K.su(g,250,400,'#8aa0a6','#6a8288',t,'rgba(255,255,255,.3)');
   g.fillStyle='#6a7360';g.beginPath();g.moveTo(0,250);g.quadraticCurveTo(320,150,640,230);g.lineTo(640,0);g.lineTo(0,0);g.globalAlpha=0;g.fill();g.globalAlpha=1;
   K.sirt(g,215,70,'#7a8470',23);
   g.fillStyle='#a09a80';g.fillRect(0,244,CW,12);
   const x0=-200+t*20;K.kalabalik(g,{x0,y:252,n:12,dx:30,tur:'piyade',c:'#b03a2e',s:1,faz:t*5,satir:2,ara:5,o:{mizrak:true,kalkan:'#d9b45c',bas:'migfer'}});
   for(let i=0;i<9;i++){const x=40+i*70,y=170+(i%3)*10;g.fillStyle='rgba(60,40,70,.5)';K.piyade(g,x,y,.8,'#6a3a7a',0,{dur:true,mizrak:true})}
   K.sis(g,t,.55,190);K.sis(g,t+5,.45,260);K.vinyet(g,.35)}},
 han_cannae:{sure:14,
  altyazi:[[0,4.5,'Gün batarken Cannae ovası.'],[4.5,9.5,'Roma\'nın en büyük ordusu tek günde yok oldu.'],[9.5,14,'Ama Roma teslim olmadı. Savaş on dört yıl daha sürecekti.']],
  ciz(g,t,K){K.gok(g,['#3a1e2a','#a04a3a','#e89a5a']);K.gunes(g,420,250,36,'#ffc888',.5);K.sirt(g,265,24,'#5a3a30',29);K.zemin(g,270,'#6a4a2a','#2a1a10');
   for(let i=0;i<26;i++){const x=(i*61)%640,y=290+(i*37)%90;g.strokeStyle='#2a1a10';g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+10,y-14);g.stroke()}
   for(const x of [120,260,500])K.sancak(g,x,330,60,'#b03a2e',t*.3,{});
   const x=K.ara(-60,300,t,1,13);K.atli(g,x,340,1.6,'#6a3a7a',t*3,{bas:'migfer',at:'#3a2416'});
   K.vinyet(g,.6)}},
 han_zama:{sure:13,ses:[[2,'boru']],
  altyazi:[[0,4.5,'Zama, MÖ 202. Hannibal ve Scipio karşı karşıya.'],[4.5,9,'Filler toz bulutu içinde Roma saflarına koşuyor.'],[9,13,'Romalılar saflarında koridor açıyor; borazanlar ve ciritler fillere yöneliyor.']],
  ciz(g,t,K){K.gok(g,['#d8a868','#e8c890','#f2dcae']);K.gunes(g,520,80,26,'#fff2d0',.3);K.sirt(g,220,30,'#b89a68',41);K.zemin(g,230,'#c8a868','#9a7a48');
   for(let i=0;i<5;i++){const x=K.ara(-40,360,t,2,12)+i*30,y=300+(i%2)*18;K.duman(g,x-40,y,1.4,1,i);K.fil(g,x,y,1.3,'#7d7a74',t*6+i,{ortu:'#6a3a7a'})}
   for(const gx of [420,500,580]){K.kalabalik(g,{x0:gx,y:300,n:2,dx:22,tur:'piyade',c:'#b03a2e',s:1.1,faz:0,satir:3,o:{dur:true,kalkan:'#d9b45c',bas:'migfer',yon:-1}})}
   K.vinyet(g,.45)}},
 han_son:{sure:12,
  altyazi:[[0,5,'Sürgün yılları. Hannibal Bithynia kralının yanında, Marmara kıyısında.'],[5,12,'Roma onu istediğinde, rivayete göre teslim olmak yerine zehir içti.']],
  ciz(g,t,K){K.gok(g,['#1e1830','#5a3a5a','#c07a5a']);K.gunes(g,180,240,30,'#ffcf90',.45);K.sirt(g,232,24,'#2a2030',11);K.su(g,250,400,'#4a4060','#1e1830',t,'rgba(255,200,140,.3)');
   g.fillStyle='#241c2a';g.beginPath();g.moveTo(330,255);g.quadraticCurveTo(470,236,640,246);g.lineTo(640,400);g.lineTo(300,400);g.fill();
   g.fillStyle='#1a1420';g.fillRect(400,190,140,60);g.beginPath();g.moveTo(392,192);g.lineTo(470,160);g.lineTo(548,192);g.fill();for(let x=410;x<540;x+=22)g.fillRect(x,198,8,52);
   K.kisi(g,350,250,1.8,'#3a2440',{t,sakal:'#cfc6b4',yon:1});
   K.vinyet(g,.65)}}
});
