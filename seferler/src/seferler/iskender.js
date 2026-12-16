/* ---------- Sefer: Büyük İskender (MÖ 334–323) ----------
   Ana kaynaklar Arrianos, Plutarkhos, Diodoros ve Curtius'tur; aralarında ayrılan noktalar oyunda belirtilir
   (ör. Granikos'ta saldırının zamanı). Ordu sayıları tartışmalıdır, verilmez. */
SEFERLER.push({
 id:'iskender',ad:'Büyük İskender',adIn:"İskender'in",unvan:'Kral',yillar:'MÖ 334–323',kapak:'saray',sonGorsel:'saray',
 alt:"Çanakkale'den Gaugamela'ya: on bir yılda Pers İmparatorluğu'nu deviren Makedon kral.",
 acilis:'isk_acilis',
 harita:{sinir:[20,48,28,42],baslangic:[22.52,40.76],
  sehirler:[['Pella',22.52,40.76],['Sardes',28.04,38.49],['Gordion',31.99,39.65],['Halikarnas',27.42,37.04],['Tyros',35.19,33.27],['Gazze',34.46,31.5],['İskenderiye',29.9,31.2],['Memphis',31.25,29.85],['Babil',44.42,32.54],['Erbil',44.0,36.19],['Susa',48.25,32.19],['Atina',23.73,37.98]],
  bolgeler:[['MAKEDONYA',22.5,41.6],['PERS İMPARATORLUĞU',41,34.5],['MISIR',30,28.6],['ANADOLU',33,38.6]]},
 sonTarihte:"İskender seferlerini Hindistan'a kadar sürdürdü; MÖ 323'te Babil'de, otuz iki yaşındayken öldü. İmparatorluğu komutanları arasında paylaşıldı. Kurduğu şehirler, en başta İskenderiye, yüzyıllarca Yunan ve Doğu kültürlerinin buluştuğu yerler oldu.",
 bolumler:[
 {id:'granikos',yil:'MÖ 334',yer:'Granikos Irmağı',baslik:'Granikos',harita:[27.2,40.25],yol:[[26.4,40.2]],sahne:'ova',
  ozet:'İskender Asya\'ya geçti. Pers satrapları ordularını Granikos ırmağının dik kıyısına dizdi.',
  adimlar:[
   {tip:'sayfa',metin:`MÖ 334 baharı. Yirmi iki yaşındaki Makedon kralı İskender, Çanakkale Boğazı'nı geçip Asya'ya ayak bastı. Pers satrapları onu Granikos ırmağında karşılıyor.`},
   {tip:'sayfa',metin:`Pers süvarisi ırmağın dik ve çamurlu karşı kıyısında. Arkalarında Rodoslu Memnon'un Yunan paralı hoplitleri bekliyor.`},
   {tip:'karar',soru:'Yaşlı general Parmenion sabahı beklemeyi öneriyor. Ne yaparsın?',
    secenekler:[
     {ad:'Hemen, bu akşam ırmağı geç',acik:'Persler hazır değil ama karşı kıyı dik ve çamurlu.',etki:{moral:10},bayrak:'hemen',sonuc:'"Çanakkale\'yi geçtikten sonra bu dereden mi korkacağız?" Ordu suya girdi.'},
     {ad:'Parmenion\'u dinle, şafakta geç',acik:'Ordu dinlenir, ama Persler de hazırlanır.',etki:{moral:5},bayrak:'safak',sonuc:'Ordu kıyıda geceledi; şafakta suya girdi.'}],
    tarihte:'Kaynaklar burada ayrılır: Arrianos\'a göre İskender Parmenion\'u dinlemeyip hemen saldırdı; Diodoros ise ırmağın ertesi sabah, şafakta geçildiğini yazar. Bu kararın puanı yok.'},
   {tip:'sahne',id:'isk_granikos'},
   {tip:'savas',id:'granikos'}
  ]},
 {id:'issos',yil:'Kasım MÖ 333',yer:'İssos',baslik:'İssos',harita:[36.2,36.85],yol:[[28.04,38.49],[31.99,39.65],[34.9,37.1]],sahne:'ova',
  ozet:'Büyük Kral Dareios bizzat geldi. Savaş, deniz ile dağlar arasındaki dar bir ovada olacak.',
  adimlar:[
   {tip:'sayfa',metin:`III. Dareios kalabalık ordusuyla İskender'in arkasına dolandı. İki ordu, deniz ile Amanos dağları arasındaki dar İssos ovasında, Pinaros deresinin iki yakasında karşılaştı.`},
   {tip:'karar',soru:'Ova dar: Pers kalabalığı burada yayılamıyor. Nereden vuracaksın?',
    secenekler:[
     {ad:'Sağ kanattan, hetairoi süvarisiyle Dareios\'a doğru',acik:'Büyük Kral kaçarsa ordusu çözülür.',etki:{moral:10},bayrak:'sagKanat',tarih:1,sonuc:'İskender sağ kanatta, hetairoinin başında.'},
     {ad:'Falanksla merkezden ilerle',acik:'Sağlam ama yavaş; Yunan paralıları merkezde bekliyor.',etki:{moral:5},sonuc:'Falanks merkezde, kalın bir duvar halinde.'}],
    tarihte:'İskender sağ kanatta hetairoi süvarisiyle Pers sol kanadını yardı ve Dareios\'a yöneldi. Dareios savaş arabasını bırakıp kaçtı.'},
   {tip:'savas',id:'issos'},
   {tip:'karar',soru:'Dareios\'un annesi, eşi ve çocukları ordugâhta esir düştü.',
    secenekler:[
     {ad:'Onlara kraliyet ailesine yakışır şekilde davran',acik:'Persler arasında adın iyi anılır.',etki:{sohret:10,sadakat:10},tarih:1,sonuc:'Kraliçe Sisygambis\'e saygıyla davranıldı.'},
     {ad:'Rehine olarak kullan',acik:'Dareios\'u pazarlığa zorlar.',etki:{hazine:10,sohret:-10},sonuc:'Aile sıkı gözetim altında.'}],
    tarihte:'Kaynaklar, İskender\'in Dareios\'un ailesine saygıyla davrandığını ve kraliçe anne Sisygambis\'le yakınlık kurduğunu anlatır.'}
  ]},
 {id:'tyros',yil:'MÖ 332',yer:'Tyros',baslik:'Ada Şehri',harita:[35.19,33.27],sahne:'kale',
  ozet:'Fenike\'nin en güçlü şehri, kıyıdan uzakta bir adada. Kapılarını İskender\'e kapattı.',
  adimlar:[
   {tip:'sayfa',metin:`Tyros, kıyıdan yaklaşık bir kilometre açıkta, yüksek surlarla çevrili bir ada. Pers donanmasının en önemli limanlarından biri.`},
   {tip:'karar',soru:'Denizle çevrili bir şehri nasıl alacaksın?',
    secenekler:[
     {ad:'Kıyıdan adaya kadar denize toprak bir set yap',acik:'Aylar sürer, ama kuşatma kuleleri surlara ulaşır.',etki:{hazine:-10},bayrak:'set',tarih:1,sonuc:'Askerler taş ve toprak taşıyor; set her gün biraz daha uzuyor.'},
     {ad:'Ablukayla aç bırak',acik:'Kan dökülmez ama Tyros\'un gemileri denizi tutuyor.',etki:{},sonuc:'Şehir kuşatıldı. Ama erzak denizden gelmeye devam ediyor.'}],
    tarihte:'İskender kıyıdan adaya bir set çektirdi. Kuşatma yaklaşık yedi ay sürdü.'},
   {tip:'karar',soru:'Fenike ve Kıbrıs kralları gemileriyle sana katılmak istiyor.',
    secenekler:[
     {ad:'Gemileri al, surları denizden de döv',acik:'İkinci bir cephe açılır.',etki:{},bayrak:'filo',tarih:1,sonuc:'Koçbaşlı gemiler adanın çevresini sardı.'},
     {ad:'Yalnız sete güven',acik:'Müttefiklere borçlanmazsın.',etki:{sohret:5},sonuc:'Bütün yük sette.'}],
    tarihte:'Fenike ve Kıbrıs gemilerinin katılmasıyla İskender denizde üstünlüğü ele geçirdi; koçbaşlı gemiler surlarda gedik açtı.'},
   {tip:'sahne',id:'isk_tyros'},
   {tip:'savas',id:'tyros'}
  ]},
 {id:'gaugamela',yil:'1 Ekim MÖ 331',yer:'Gaugamela',baslik:'Gaugamela',harita:[43.3,36.5],yol:[[31.25,29.85],[29.9,31.2],[35.5,33.5],[38.5,36.5]],sahne:'ova',
  ozet:'Dareios imparatorluğun dört bir yanından ordu topladı ve ovayı tırpanlı arabalar için düzlettirdi.',
  adimlar:[
   {tip:'sayfa',metin:`Mısır'dan sonra İskender Mezopotamya'ya yürüdü. Dareios, Gaugamela ovasını savaş arabaları için düzlettirdi; yanında Hindistan'dan gelmiş filler de var.`},
   {tip:'karar',soru:'Parmenion, Pers ordusuna gece baskını yapmayı öneriyor.',
    secenekler:[
     {ad:'Reddet: "Zaferi çalmam."',acik:'Persler bütün gece saldırı bekleyip yorgun düşer.',etki:{sohret:10},bayrak:'gunduz',tarih:1,sonuc:'Ordu dinlendi. Persler gece boyunca silah başında bekledi.'},
     {ad:'Gece baskını yap',acik:'Karanlıkta sürpriz, ama düzen kurmak zor.',etki:{moral:5},bayrak:'gece',sonuc:'Ordu karanlıkta yola çıktı.'}],
    tarihte:'Arrianos ve Plutarkhos\'a göre İskender gece baskınını "zaferi çalmak" diye reddetti. Dareios ise baskından korkup ordusunu bütün gece ayakta tuttu.'},
   {tip:'karar',soru:'Tırpanlı arabalar ordunu biçmek için hazır bekliyor.',
    secenekler:[
     {ad:'Saflarda koridor açtır, arabalar boşluktan geçsin',acik:'Hafif piyade atları ve sürücüleri vurur.',etki:{},bayrak:'aralik',tarih:1,sonuc:'Falanks açılıp kapanmayı çalıştı.'},
     {ad:'Kalkan duvarıyla karşıla',acik:'Arabalar duvara çarpar; ama tırpanlar ağır yaralar.',etki:{moral:5},sonuc:'Falanks sık saflarla bekliyor.'}],
    tarihte:'Makedon safları arabalar yaklaşınca açıldı; hafif piyade sürücüleri ve atları vurdu, arabaların çoğu zararsız geçti ya da durduruldu.'},
   {tip:'sahne',id:'isk_gaugamela'},
   {tip:'savas',id:'gaugamela'}
  ]},
 {id:'babil',yil:'MÖ 331–323',yer:'Babil',baslik:'Asya\'nın Kralı',harita:[44.42,32.54],sahne:'saray',
  ozet:'Gaugamela\'dan sonra Babil kapılarını açtı.',
  adimlar:[
   {tip:'sayfa',metin:`Gaugamela'dan sonra Babil kapılarını İskender'e açtı. Dareios kaçarken kendi satrapları tarafından öldürüldü.`},
   {tip:'sayfa',metin:`İskender seferini Baktriya'ya, oradan Hindistan'a kadar sürdürdü. Askerleri Hyphasis ırmağında daha ileri gitmeyi reddedince geri döndü.`},
   {tip:'sahne',id:'isk_son'},
   {tip:'sayfa',gorsel:'saray',metin:`MÖ 323 Haziranı. İskender Babil'de, otuz iki yaşında, ağır bir ateşli hastalıktan sonra öldü. Ölüm nedeni bugün de tartışılıyor.`}
  ]}
 ]
});

Object.assign(SAVAS,{
 granikos:{ad:'Granikos Savaşı',yil:'MÖ 334',hedef:'komutan',renk:['#2f5a8a','#b8862a'],deployY:560,
  testS:{moral:15,bayrak:{hemen:true}},
  arazi:{zemin:'#a7a46c',dere:{y:440,g:46,gecit:[[400,470]]},tepeler:[[90,180,80],[520,160,70]],bolgeler:[{tur:'bataklik',x:200,y:470,rx:90,ry:14},{tur:'orman',x:60,y:640,rx:45,ry:60,pusu:1}]},
  oneriPlan:'hucum',
  hedefMetin:'Irmağı geç, Pers süvarisini dağıt ve satrapın birliğini boz. İskender\'in birliği bozulursa kaybedersin.',
  komutanMetin:'Satrapların birliği dağıldı. Asya\'nın kapısı açıldı!',
  ipucu:['Irmak geçit dışında yavaşlatır ve düzeni bozar; sağdaki geçit en kolay yol.','Falanks önden aşılmaz ama yandan savunmasızdır. Kanatlarını süvariyle koru.','Hetairoi süvarisi hücumda çok güçlü: Pers süvarisini kıyıda yakala.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hetairoi',440,700,600,{ad:'İskender ve Kraliyet Hetairoisi',kisa:'İskender',komutan:true,moral:25});
   p('hetairoi',500,650,700);p('hipaspist',380,620,800);
   p('falanks',300,620,1100);p('falanks',220,620,1100);
   p('agirSuvari',110,650,700,{ad:'Parmenion ve Tesalya Süvarisi',kisa:'Tesalya'});
   p('velit',520,580,500,{ad:'Agrianlı Ciritçiler',kisa:'Agrian'});
   const m=S.bayrak.hemen?-10:0;
   e('persSuvari',150,370,800,{ai:'tut',moral:m});e('persSuvari',270,370,800,{ai:'tut',moral:m});e('persSuvari',390,370,800,{ai:'tut',moral:m});e('persSuvari',500,370,800,{ai:'tut',moral:m});
   e('persSuvari',440,300,600,{ad:'Satraplar ve Muhafızları',kisa:'Satraplar',komutan:true,ai:'muhafiz',moral:m+10});
   e('falanks',300,220,1100,{ad:'Memnon\'un Paralı Hoplitleri',kisa:'Memnon',ai:'tut'});
   e('okcu',180,290,500,{ai:'okcu'});
  },
  etkiler:(S,b)=>[b.hemen?'Akşam saldırısı: Persler henüz düzende değil':'Şafak saldırısı: ordu dinlenmiş'],
  olaylar:[{kos:B=>B.t>3,yap:B=>mesaj('Pers süvarisi kıyıda, ırmağa giren ilk birliği bekliyor.')}],
  tarihte:'Granikos\'ta İskender hetairoi süvarisiyle ırmağı geçip kıyıdaki Pers süvarisiyle göğüs göğüse çarpıştı. Rivayete göre canını Kara Kleitos kurtardı. Pers süvarisi dağıldı, Memnon\'un paralıları kuşatılıp yok edildi.'},

 issos:{ad:'İssos Savaşı',yil:'Kasım MÖ 333',hedef:'komutan',renk:['#2f5a8a','#b8862a'],deployY:580,
  testS:{moral:15,bayrak:{sagKanat:true}},
  arazi:{zemin:'#b4a874',dere:{y:420,g:34,gecit:[[120,200],[390,470]]},tepeler:[[470,640,50]],bolgeler:[{tur:'orman',x:470,y:520,rx:40,ry:50,pusu:1}]},
  engeller:[{x:0,y:0,w:80,h:900,tur:'su'},{x:540,y:0,w:60,h:900,tur:'ucurum'}],
  oneriPlan:'savunma',
  hedefMetin:'Dareios\'u kaçır (birliğini boz) ya da Pers ordusunu dağıt. İskender\'in birliği bozulursa kaybedersin.',
  komutanMetin:'Dareios arabasını bırakıp kaçtı! Pers ordusu çözülüyor.',
  ipucu:['Ova dar: Pers kalabalığı yayılamaz. Deniz solda, dağlar sağda.','Persler dereyi geçerken düzenleri bozulur: falanksla karşıla, sonra hetairoi ile vur.','Dareios merkezde. Sağ kanattan hetairoi ile ona ulaşırsan ordusu dağılır.','Yunan paralı hoplitleri merkezde falanksına zorlu gelir.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const sk=S.bayrak.sagKanat;
   p('hetairoi',sk?440:300,sk?680:760,800,{ad:'İskender ve Kraliyet Hetairoisi',kisa:'İskender',komutan:true,moral:40});
   p('hetairoi',490,640,800);p('hipaspist',390,620,900);
   p('falanks',300,620,1100);p('falanks',210,620,1100);
   p('agirSuvari',120,640,700,{ad:'Parmenion ve Tesalya Süvarisi',kisa:'Tesalya'});
   p('velit',480,580,500,{ad:'Agrianlı Ciritçiler',kisa:'Agrian'});
   e('falanks',260,290,1200,{ad:'Yunan Paralı Hoplitler',kisa:'Paralı',ai:'tut'});e('falanks',360,290,1100,{ad:'Yunan Paralı Hoplitler',kisa:'Paralı',ai:'tut'});
   e('persPiyade',460,300,1000,{ad:'Kardakes Piyadesi',kisa:'Kardakes',ai:'tut'});e('persPiyade',170,300,1000,{ad:'Kardakes Piyadesi',kisa:'Kardakes',ai:'tut'});
   e('persSuvari',120,230,800,{ai:'saldirgan'});e('persSuvari',200,200,700,{ai:'saldirgan'});
   e('okcu',300,340,500,{ai:'okcu'});e('persSuvari',470,220,500,{ai:'firsatci'});
   e('olumsuz',320,170,800,{ad:'Dareios ve Ölümsüzler',kisa:'Dareios',komutan:true,ai:'muhafiz'});
  },
  saldiriT:70,
  etkiler:(S,b)=>[b.sagKanat?'İskender sağ kanatta, hetairoinin başında':'İskender merkezin arkasında'],
  olaylar:[{kos:B=>B.t>3,yap:B=>mesaj('Pers süvarisi deniz kıyısından Tesalyalılara yükleniyor.')}],
  tarihte:'İssos\'ta İskender sağ kanattan Pers sol kanadını yarıp Dareios\'a yöneldi. Dareios kaçtı; sağ kanatta Tesalya süvarisini zorlayan Pers süvarisi de kralının kaçtığını görünce çözüldü.'},

 tyros:{ad:'Tyros Kuşatması',yil:'MÖ 332',hedef:'komutan',renk:['#2f5a8a','#6a2a5a'],deployY:640,
  testS:{moral:15,bayrak:{set:true,filo:true}},
  arazi:{zemin:'#c4b48a',kale:true,tepeler:[]},
  engeller:[{x:0,y:345,w:250,h:555,tur:'su'},{x:350,y:345,w:250,h:555,tur:'su'}],
  duvar:{y:300,parcalar:[[0,120,750],[120,240,750],[240,360,500,1],[360,480,750],[480,600,750]]},
  oneriPlan:'hucum',
  hedefMetin:'Setten surlara ulaş, gedik aç ve şehrin muhafızlarını boz. İskender\'in birliği bozulursa kaybedersin.',
  komutanMetin:'Tyros düştü!',
  ipucu:['Set dar: birliklerini sıraya diz, hepsi aynı anda sığmaz.','Kuşatma kuleleri (mancınık) menzildeki sur parçasını kendiliğinden döver.','Gemiler gelirse surun başka bir yerinden de çıkarma yapılır.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hipaspist',300,860,700,{ad:'İskender ve Hipaspistler',kisa:'İskender',komutan:true,moral:25});
   if(S.bayrak.set){p('mancinik',280,700,150,{ad:'Kuşatma Kulesi',kisa:'Kule'});p('mancinik',320,740,150,{ad:'Kuşatma Kulesi',kisa:'Kule'})}
   p('hipaspist',300,660,800);p('falanks',300,780,1000);p('okcu',300,820,500,{ad:'Giritli Okçular',kisa:'Giritli'});
   const ab=S.bayrak.set?0:15; /* set yoksa erzak denizden gelir, savunucular dinç */
   if(!S.bayrak.set)for(const q of B.duvar.parcalar)q.hp=q.max=Math.round(q.hp*1.6);
   e('okcu',120,280,500,{ad:'Surdaki Okçular',ai:'tut',moral:20+ab});e('okcu',300,280,500,{ad:'Surdaki Okçular',ai:'tut',moral:20+ab});e('okcu',480,280,500,{ad:'Surdaki Okçular',ai:'tut',moral:20+ab});
   e('agirPiyade',300,250,600,{ad:'Tyros Sur Muhafızları',kisa:'Sur',ai:'tut',moral:30+ab});e('piyade',220,230,800,{ad:'Tyros Savunucuları',kisa:'Tyroslu',ai:'tut',moral:30+ab});e('piyade',380,230,800,{ad:'Tyros Savunucuları',kisa:'Tyroslu',ai:'tut',moral:30+ab});
   e('agirPiyade',300,140,700,{ad:'Tyros Muhafızları',kisa:'Muhafız',komutan:true,ai:'tut',moral:40+ab});
  },
  etkiler:(S,b)=>[b.set?'Set surlara ulaştı: iki kuşatma kulesi':'Set yarım kaldı: kule yok, surlar sağlam, Tyroslular denizden erzak alıyor',b.filo&&'Fenike ve Kıbrıs gemileri: denizden ikinci cephe'].filter(Boolean),
  olaylar:[
   {kos:(B,S)=>S.bayrak.filo&&B.t>45,yap:B=>{const q=B.duvar.parcalar[4];q.hp=Math.min(q.hp,60);
     takviye(0,'hipaspist',540,330,600,{ad:'Gemilerden Çıkan Hipaspistler',kisa:'Çıkarma'});mesaj('Koçbaşlı gemiler deniz surunu dövdü! Hipaspistler kıyıya çıkıyor.');sfx('boru')}},
   {kos:B=>B.duvar.parcalar.some(s=>s.hp<=0),yap:B=>mesaj('Surda gedik açıldı!')}],
  tarihte:'Yaklaşık yedi aylık kuşatmanın sonunda koçbaşlı gemiler deniz surlarında gedik açtı; Makedonlar setten ve gemilerden aynı anda saldırıp şehri aldı.'},

 gaugamela:{ad:'Gaugamela Savaşı',yil:'1 Ekim MÖ 331',hedef:'komutan',renk:['#2f5a8a','#b8862a'],deployY:580,
  testS:{moral:20,bayrak:{gunduz:true,aralik:true}},
  arazi:{zemin:'#c2ae76',tepeler:[[40,800,60],[560,820,60]],bolgeler:[]},
  oneriPlan:'hilal',
  hedefMetin:'Dareios\'u kaçır (birliğini boz) ya da Pers ordusunu dağıt. İskender\'in birliği bozulursa kaybedersin.',
  komutanMetin:'Dareios bir kez daha kaçtı! Asya\'nın kralı artık sensin.',
  ipucu:['Tırpanlı arabalar ilk çarpışmada çok yıkıcıdır ama birkaç saniyede dağılır. Okçu ve ciritçilerle önceden vur.','Pers kanatları seninkinden uzun. Kanatlarını koru, Dareios\'a giden boşluğu ara.','Hindistan filleri atları korkutur; ciritle ürküt.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const ar=!!S.bayrak.aralik;
   const op=o=>Object.assign({},o||{},{});
   p('hetairoi',470,700,600,{ad:'İskender ve Kraliyet Hetairoisi',kisa:'İskender',komutan:true,moral:25});
   p('hetairoi',520,650,700);p('hipaspist',400,620,800);
   for(const x of [170,250,330])p('falanks',x,620,1100);
   p('agirSuvari',80,650,700,{ad:'Parmenion ve Tesalya Süvarisi',kisa:'Tesalya'});
   p('velit',480,580,500,{ad:'Agrianlı Ciritçiler',kisa:'Agrian'});p('okcu',300,690,500,{ad:'Giritli Okçular',kisa:'Giritli'});
   p('falanks',300,760,800,{ad:'İkinci Hat',kisa:'2. Hat'});
   if(ar)for(const u of B.birlikler)if(u.taraf===0)u.aralik=1;
   const m=S.bayrak.gunduz?-10:S.bayrak.gece?-15:0;
   e('tirpanli',200,330,300,{ai:'saldirgan',moral:m});e('tirpanli',300,330,300,{ai:'saldirgan',moral:m});e('tirpanli',400,330,300,{ai:'saldirgan',moral:m});
   e('fil',300,280,300,{ad:'Hindistan Filleri',ai:'tut',moral:m});
   e('persPiyade',220,250,1200,{ai:'ilerle',moral:m});e('persPiyade',380,250,1200,{ai:'ilerle',moral:m});e('persPiyade',130,270,1000,{ai:'ilerle',moral:m,ad:'Babil Piyadesi',kisa:'Babil'});e('persPiyade',470,270,1000,{ai:'ilerle',moral:m,ad:'Pers Piyadesi'});
   e('okcu',300,300,700,{ai:'okcu',ad:'Pers Okçuları',moral:m});
   e('falanks',300,220,900,{ad:'Yunan Paralı Hoplitler',kisa:'Paralı',ai:'ilerle',moral:m});
   e('persSuvari',60,240,1000,{ad:'Mazaios\'un Süvarisi',kisa:'Mazaios',ai:'saldirgan',moral:m});e('persSuvari',110,180,900,{ai:'saldirgan',moral:m});e('persSuvari',40,140,800,{ai:'saldirgan',moral:m,ad:'Hazar Süvarisi'});
   e('persSuvari',540,240,1000,{ad:'Bessos\'un Baktriyalıları',kisa:'Bessos',ai:'saldirgan',moral:m});e('persSuvari',490,180,900,{ai:'firsatci',moral:m});e('atliOkcu',560,140,800,{ad:'İskit Atlı Okçuları',kisa:'İskit',ai:'okcu',moral:m});
   e('olumsuz',300,140,1000,{ad:'Dareios ve Ölümsüzler',kisa:'Dareios',komutan:true,ai:'muhafiz',moral:m});
  },
  ilerleme:330,saldiriT:50,
  etkiler:(S,b)=>[b.gunduz&&'Persler bütün gece uykusuz bekledi',b.gece&&'Gece baskını: Persler şaşkın ama senin düzenin de bozuk',b.aralik&&'Saflar arabalara koridor açacak'].filter(Boolean),
  olaylar:[{kos:B=>B.t>2,yap:B=>{mesaj('Tırpanlı arabalar hücuma kalktı!');sfx('boru')}},{kos:(B,S)=>S.bayrak.gece&&B.t<1,yap:B=>{for(const u of B.birlikler)u.duzen=.75}}],
  tarihte:'Gaugamela\'da arabalar Makedon saflarının açtığı koridorlarda etkisiz kaldı. Pers sol kanadı İskender\'i kuşatmak için uzayınca merkezde bir boşluk açıldı; İskender hetairoi ile bu boşluktan Dareios\'a yöneldi ve Dareios kaçtı.'}
});

/* ---------- Ara sahneler ---------- */
Object.assign(SAHNELER,{
 isk_acilis:{sure:16,ses:[[.6,'boru']],
  altyazi:[[0,4.5,'MÖ 334. Çanakkale Boğazı.'],[4.5,10,'Rivayete göre genç kral gemiden kıyıya mızrağını fırlattı: "Asya mızrakla kazanılmış topraktır."'],[10,16,'Yirmi iki yaşında. Adı: <b>İskender</b>.']],
  ciz(g,t,K){K.gok(g,['#6a9ac4','#bcd2de','#f0e6c8']);K.gunes(g,500,90,24,'#fffbe8',.25);K.sirt(g,170,40,'#8a9a78',3);
   K.su(g,190,400,'#3f7f98','#1f5f78',t);
   g.fillStyle='#c9b47c';g.beginPath();g.moveTo(380,400);g.quadraticCurveTo(470,300,640,290);g.lineTo(640,400);g.fill();
   for(const [x,y,s] of [[100,300,1.6],[220,330,1.4],[40,350,1.2]])K.gemi(g,x,y,s,'#e8dcc0',t,{flama:'#2f5a8a'});
   const k=K.ara(0,1,t,5,7.5);const mx=345+k*190,my=225-Math.sin(k*Math.PI)*90+k*70;
   g.strokeStyle='#e8dcc0';g.lineWidth=2.2;g.beginPath();g.moveTo(mx-16,my+5);g.lineTo(mx+16,my-5);g.stroke();
   K.gemi(g,270,330,2.6,'#e8dcc0',t,{flama:'#2f5a8a'});
   K.kisi(g,330,300,1.7,'#2f5a8a',{bas:'migfer',t,kol:K.ara(1,0,t,5,6)});
   K.vinyet(g,.45);K.baslik(g,'BÜYÜK İSKENDER','Makedonya · MÖ 334',t,10,15.5)}},
 isk_granikos:{sure:13,
  altyazi:[[0,4.5,'Granikos ırmağı. Karşı kıyı dik ve kaygan.'],[4.5,9,'Hetairoi süvarisi suya giriyor; önde, beyaz sorguçlu miğferiyle kral.'],[9,13,'Kıyıda Pers süvarisi bekliyor. Asya\'daki ilk savaş başlıyor.']],
  ciz(g,t,K){K.gok(g,['#c88a5a','#e8b87a','#f4d8a0']);K.gunes(g,120,100,26,'#fff0c8',.35);
   K.sirt(g,170,40,'#8a7a5a',8);g.fillStyle='#7a6a48';g.beginPath();g.moveTo(0,220);g.quadraticCurveTo(320,180,640,215);g.lineTo(640,250);g.lineTo(0,250);g.fill();
   K.kalabalik(g,{x0:60,y:210,n:12,dx:46,tur:'atli',c:'#b8862a',s:.9,faz:0,satir:2,o:{yon:-1,bas:'sapka',mizrak:'dik',at:'#5a3a24'}});
   K.su(g,250,330,'#5a7a78','#3a5a5a',t,'rgba(255,240,200,.4)');K.zemin(g,330,'#8a7a50','#5a4a30');
   const x=K.ara(-40,260,t,1,12);
   for(let i=0;i<6;i++)K.atli(g,x-i*48,i%2?318:328,1.4,'#2f5a8a',t*7+i,{bas:'migfer',mizrak:true,kos:true,at:'#3a2a1c'});
   K.atli(g,x+40,322,1.7,'#2f5a8a',t*7,{bas:'sorguc',mizrak:true,kos:true,at:'#f0ece2'});
   K.vinyet(g,.5)}},
 isk_tyros:{sure:14,
  altyazi:[[0,4.5,'Tyros. Kıyıdan adaya doğru, aylar süren bir set.'],[4.5,9.5,'Setin ucunda kuşatma kuleleri, denizde koçbaşlı gemiler.'],[9.5,14,'Yedi ay sonra surlar ilk kez sarsıldı.']],
  ciz(g,t,K){K.gok(g,['#7aa8c8','#c8dce4','#ece4cc']);K.su(g,200,400,'#3f8aa0','#1f6a80',t);
   g.fillStyle='#c4b48a';g.fillRect(380,170,260,40);K.sur(g,380,640,210,60,'#c8b48c',{kuleler:[410,500,600]});K.sehir(g,400,640,150,'#a89a78',5,{kule:[[480,30],[560,40]]});
   g.fillStyle='#a89468';g.beginPath();g.moveTo(0,330);g.lineTo(0,260);g.lineTo(K.ara(200,360,t,0,10),225);g.lineTo(K.ara(200,360,t,0,10),260);g.lineTo(220,400);g.lineTo(0,400);g.fill();
   const kx=K.ara(160,320,t,0,10);g.fillStyle='#6a4a2a';g.fillRect(kx,150,34,80);g.fillStyle='#5a3a1a';for(let y=158;y<230;y+=14)g.fillRect(kx,y,34,3);g.fillStyle='#8a6a3a';g.fillRect(kx-4,146,42,8);
   for(const [x,y] of [[300,320],[470,300],[560,340]])K.gemi(g,x,y,1.4,'#e0d4b8',t,{flama:'#2f5a8a'});
   if(t>9.5){K.duman(g,500,200,t-9.5,1.4,7)}
   K.vinyet(g,.45)}},
 isk_gaugamela:{sure:13,ses:[[1.5,'boru']],
  altyazi:[[0,4.5,'Gaugamela. Dareios ovayı arabaları için düzlettirmiş.'],[4.5,9,'Tırpanlı arabalar toz bulutu içinde Makedon saflarına koşuyor.'],[9,13,'Saflar açılıyor. Arabalar boşluğa dalıyor.']],
  ciz(g,t,K){K.gok(g,['#c89a5a','#e8c088','#f6dcaa']);K.gunes(g,480,70,24,'#fff4d0',.3);K.sirt(g,190,26,'#b8986a',51);K.zemin(g,200,'#d0b07a','#a88a58');
   const ac=K.ara(0,1,t,7,10);
   for(let i=0;i<8;i++){const sx=360+i*34+(i<4?-ac*20:ac*20);K.piyade(g,sx,320,1.3,'#2f5a8a',0,{dur:true,mizrak:'ileri',kalkan:'#d9b45c',bas:'migfer',yon:-1})}
   for(let i=0;i<3;i++){const x=K.ara(-60,520,t,1,12.5)-i*70,y=300+i*14;K.duman(g,x-50,y,1.5,1.2,i+2);
     K.atli(g,x,y,1.3,'#b8862a',t*9+i,{kos:true,at:'#5a3a24',eyer:false});g.fillStyle='#6a4a2a';g.fillRect(x-36,y-14,16,10);g.strokeStyle='#ddd';g.lineWidth=1.4;g.beginPath();g.moveTo(x-40,y-2);g.lineTo(x-56,y+2);g.stroke();g.beginPath();g.arc(x-28,y-2,6,0,7);g.stroke()}
   K.vinyet(g,.45)}},
 isk_son:{sure:12,
  altyazi:[[0,5,'Babil. Dünyanın en büyük şehirlerinden biri.'],[5,12,'İskender burada, otuz iki yaşında öldü. Kurduğu imparatorluk komutanları arasında paylaşıldı.']],
  ciz(g,t,K){K.gok(g,['#140e24','#3a2448','#8a4a4a']);K.yildizlar(g,100,21);K.hilalAy(g,500,70,14);
   K.sehir(g,0,640,300,'#22182e',8,{kule:[[160,90],[320,140],[480,80]]});
   g.fillStyle='#2a1e36';g.beginPath();g.moveTo(260,300);g.lineTo(260,170);g.lineTo(300,150);g.lineTo(340,150);g.lineTo(380,170);g.lineTo(380,300);g.fill();
   for(let i=0;i<5;i++){g.fillStyle='rgba(60,90,60,.8)';g.fillRect(262+i*24,140,14,8)}
   K.zemin(g,300,'#1a1220','#0c0810');K.isik(g,320,280,120,'255,170,90',.25);
   for(const x of [200,320,440])K.ates(g,x,300,.8,t+x);
   K.vinyet(g,.6)}}
});
