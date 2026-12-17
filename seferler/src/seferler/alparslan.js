/* ---------- 3) Sefer verisi ----------
   Bir sefer = bölümler. Bölüm = adımlar: sayfa | karar | savas.
   Seçeneklerdeki "tarih:1" gerçekte yapılanı gösterir (puanda kullanılır).
   etki: sohret, hazine, moral (savaşta başlangıç morali), sadakat */
SEFERLER.push({
 id:'alparslan',ad:'Alparslan',adIn:"Alparslan'ın",unvan:'Sultan',yillar:'1063–1072',kapak:'ova',sonGorsel:'son',
 alt:"Taht kavgasından Ani surlarına, oradan Malazgirt ovasına: Anadolu'nun kapılarını açan sefer.",
 acilis:'alp_acilis',
 harita:{sinir:[26,64,30,44],baslangic:[61.8,37.6],
  sehirler:[['Merv',61.8,37.6],['Nişabur',58.8,36.2],['Rey',51.4,35.6],['İsfahan',51.7,32.6],['Hemedan',48.5,34.8],['Tebriz',46.3,38.1],['Ani',43.6,40.5],['Ahlat',42.2,38.75],['Malazgirt',42.53,39.15],['Halep',37.15,36.2],['Bağdat',44.4,33.3],['Konstantinopolis',28.98,41.01],['Kayseri',35.5,38.7],['Antakya',36.2,36.2]],
  bolgeler:[['HORASAN',58.5,35],['BİZANS',32,39.5],['ABBASÎ HALİFELİĞİ',44,32.2],['FÂTIMÎLER ↓',33.8,32.2],['KAFKASYA',45,42]]},
 sonTarihte:"Malazgirt, Anadolu'nun kapılarını Türkmenlere açtı. Alparslan'ın oğlu Melikşah döneminde Büyük Selçuklu Devleti en geniş sınırlarına ulaştı; Anadolu'da ise Kutalmışoğlu Süleyman'ın kurduğu devlet yükseldi.",
 bolumler:[
 {id:'rey',yil:'1063',yer:'Rey',baslik:'Taht Kavgası',harita:[51.4,35.6],yol:[[58.8,36.2]],sahne:'ordu',
  ozet:'Tuğrul Bey öldü. Taht için kardeşin Süleyman ve hanedanın büyüklerinden Kutalmış ile yarışacaksın.',
  adimlar:[
   {tip:'sayfa',metin:`Eylül 1063. Büyük Selçuklu Sultanı Tuğrul Bey, Rey'de çocuksuz öldü. Horasan'ı yıllardır yöneten yeğeni Alparslan, babası Çağrı Bey'in yanında savaşarak yetişmiştir.`},
   {tip:'sayfa',metin:`Ama taht boş kalmaz. Vezir Amîdülmülk Kündürî, Alparslan'ın küçük kardeşi Süleyman'ı tahta çıkarmak istiyor. Daha tehlikelisi Kutalmış'tır: Arslan Yabgu'nun oğlu olan bu tecrübeli bey, tahtın kendi hakkı olduğunu söyleyerek Türkmenleri yanına topladı.`},
   {tip:'karar',soru:'Horasan ordusu emrinde bekliyor. İlk adımın ne olacak?',
    secenekler:[
     {ad:'Vakit kaybetmeden batıya yürü',acik:'Hız, tereddüt edenleri senin safına çeker.',etki:{moral:10,sohret:5},tarih:1,
      sonuc:'Ordunun hızı tereddütleri bitirdi. Kündürî kısa sürede hutbeyi senin adına okuttu.'},
     {ad:'Önce emirlere mektup ve hediye gönder',acik:'Bağlılık toplanır ama Kutalmış da zaman kazanır.',etki:{hazine:-10,sadakat:10},bayrak:'mektup',
      sonuc:'Emirler bağlılık bildirdi. Ama Kutalmış bu sürede yeni Türkmen boylarını yanına çekti.'}],
    tarihte:'Alparslan beklemeden harekete geçti. Süleyman\'ı destekleyenler kısa sürede dağıldı ve Kündürî hutbeyi Alparslan adına okuttu.'},
   {tip:'karar',soru:'Kutalmış\'ın ordusu çoğunlukla atlı okçu Türkmenlerden oluşuyor. Ordunu nasıl hazırlarsın?',
    secenekler:[
     {ad:'Gulam süvarilerini çoğalt',acik:'Ağır zırhlı, hücumda güçlü atlılar.',etki:{hazine:-10},bayrak:'gulamFazla',sonuc:'Hassa ahırlarından yeni gulamlar orduya katıldı.'},
     {ad:'Kılıçlı piyadeleri derenin önüne diz',acik:'Yavaş ama sağlam bir duvar.',etki:{},bayrak:'piyadeOnde',sonuc:'Piyadeler derenin önüne, sağlam bir hat kurdu.'}],
    tarihte:'Kaynaklar savaş düzeni hakkında ayrıntı vermez. Bu kararın tarihî bir karşılığı yok, puanı etkilemez.'},
   {tip:'savas',id:'rey'},
   {tip:'sayfa',metin:`Kutalmış'ın ordusu dağıldı. Kutalmış savaş alanından kaçarken atından düşüp hayatını kaybetti. Rivayete göre Alparslan amcasının oğlunun ölümüne üzüldü ve yas tuttu.`},
   {tip:'karar',soru:'Kutalmış\'ın oğulları yakalandı. Aralarında genç Süleyman da var. Ne yaparsın?',
    secenekler:[
     {ad:'Bağışla, hanedanın parçası olarak kalsınlar',acik:'Merhamet şöhret getirir ama ileride hırs doğurabilir.',etki:{sohret:5,sadakat:5},tarih:1,
      sonuc:'Kutalmışoğulları bağışlandı.'},
     {ad:'Uzak bir kaleye hapset',acik:'Güvenli ama Türkmen boyları bunu hoş karşılamaz.',etki:{sadakat:-5},
      sonuc:'Çocuklar kaleye gönderildi. Bazı Türkmen beyleri bu kararı sessizce kınadı.'}],
    tarihte:'Kutalmış\'ın oğulları bağışlandı. Bunlardan Süleyman, yıllar sonra Anadolu\'da kendi devletini kuracak, Anadolu Selçuklularının kurucusu olacaktı.'}
  ]},
 {id:'ani',yil:'1064',yer:'Ani',baslik:'Ani\'nin Surları',harita:[43.6,40.5],yol:[[46.3,38.1]],sahne:'kale',
  ozet:'Bizans\'ın elindeki eski Ermeni başkenti Ani, derin vadiler ve kalın surlarla korunuyor.',
  adimlar:[
   {tip:'sayfa',metin:`1064 yazı. Taht artık güvende. Alparslan, oğlu Melikşah ve veziri Nizâmülmülk ile birlikte Kafkasya'ya yürüdü; yolu üzerindeki kaleler birer birer düştü.`},
   {tip:'sayfa',metin:`Hedef Ani: Bizans'ın elindeki eski Ermeni başkenti. İki derin vadinin arasında, kalın surların ardında duran şehir, zor alınır diye bilinir. Burada atlı okçular tek başına bir şey yapamaz; surda gedik açmak gerekir.`},
   {tip:'karar',soru:'Kuşatmaya nasıl hazırlanacaksın?',
    secenekler:[
     {ad:'Lağımcılara sur altını kazdır, mancınıklarla destekle',acik:'Pahalı ama surlara karşı en güçlü yol.',etki:{hazine:-10},bayrak:'mancinik',tarih:1,sonuc:'Lağımcılar işe koyuldu, ustalar üçüncü bir mancınık kurdu.'},
     {ad:'Çevreyi kuşat, şehri aç bırak',acik:'Savunanların morali düşer ama mancınık az olur.',etki:{},bayrak:'abluka',sonuc:'Haftalarca süren ablukada surdakilerin morali çöktü.'},
     {ad:'Beklemeden hücum et',acik:'Askerlerin coşkulu ama makine az.',etki:{moral:10},sonuc:'Askerler sabırsız, hücum için bekliyor.'}],
    tarihte:'Kuşatma 25 gün sürdü. Selçuklular surların bir bölümünü altına kazdıkları tünellerle yıktı ve 16 Ağustos 1064\'te şehre girdi.'},
   {tip:'savas',id:'ani'},
   {tip:'karar',soru:'Şehir düştü. Askerler yağma için izin bekliyor.',
    secenekler:[
     {ad:'Yağmayı yasakla, şehri koru',acik:'Halk ve din adamları sana minnet duyar, askerler homurdanır.',etki:{sohret:10,moral:-5},sonuc:'Yağma durduruldu. Şehir büyük ölçüde ayakta kaldı.'},
     {ad:'Askerlere yağma izni ver',acik:'Ordu zenginleşir, şehir harap olur.',etki:{hazine:15,moral:5,sohret:-5},tarih:1,sonuc:'Şehir günlerce yağmalandı.'}],
    tarihte:'Kaynaklar fetihten sonra şehirde ağır bir yağma ve kıyım yaşandığını anlatır. Ani\'nin düşüşü Bizans\'ın doğu sınırını sarstı; Alparslan\'ın ünü Bağdat\'a kadar yayıldı.'}
  ]},
 {id:'halep',yil:'1071',yer:'Halep → Ahlat',baslik:'Halep\'ten Dönüş',harita:[37.15,36.2],yol:[[48.5,34.8],[44.4,33.3]],sahne:'saray',
  ozet:'Mısır seferine çıkmışken Bizans imparatoru büyük bir orduyla doğuya yürüyor.',
  adimlar:[
   {tip:'sayfa',metin:`Bizans'ta yeni imparator Romanos IV. Diogenes, sınırdaki Türkmen akınlarını durdurmaya kararlıdır. Alparslan ise gözünü güneye, Mısır'daki Fâtımîlere dikmişti. 1071 baharında Halep'i kuşattı.`},
   {tip:'sayfa',metin:`Halep emiri Mahmud sonunda Sultan'ın huzuruna çıkıp bağlılık bildirdi. Tam bu sırada kuzeyden haber geldi: Romanos büyük bir orduyla Malazgirt'e doğru yürüyor.`},
   {tip:'karar',soru:'Mısır seferi mi, Bizans ordusu mu?',
    secenekler:[
     {ad:'Mısır\'ı bırak, hemen kuzeye dön',acik:'Ordunun bir kısmı yolda dağılır ama zamanında yetişirsin.',etki:{moral:5},bayrak:'hizli',tarih:1,sonuc:'Ordu zorlu bir yürüyüşle kuzeye döndü. Pek çok asker geride kaldı ama zamanında yetiştin.'},
     {ad:'Önce güneyde işini bitir',acik:'Hazine dolar ama Bizans ordusu hazırlanmış olur.',etki:{hazine:15,moral:-5},sonuc:'Güneyde ganimet topladın ama Romanos kalelerini ve hazırlığını tamamladı.'}],
    tarihte:'Alparslan Mısır seferini bıraktı ve hızla kuzeye döndü. Hızlı yürüyüşte ordusunun bir kısmı dağıldı; yolda yeni birlikler topladı.'},
   {tip:'karar',soru:'Ağırlıklar ve hazine ordunu yavaşlatıyor.',
    secenekler:[
     {ad:'Ağırlıkları geri gönder, hafif orduyla ilerle',acik:'Hız kazanırsın, yanında yalnız savaşçılar kalır.',etki:{moral:5},bayrak:'hafif',sonuc:'Ordu hafifledi, atlılar hızlandı.'},
     {ad:'Bütün orduyu bir arada tut',acik:'Yavaşsın ama piyade de yanında.',etki:{},bayrak:'tumOrdu',sonuc:'Piyadeler ve ağırlıklar da ordunun yanında yürüdü.'}],
    tarihte:'Bazı kaynaklara göre Alparslan ağırlıklarını ve ailesini güvenli bir şehre gönderip hafif bir orduyla ilerledi. Bu kararın puanı yok.'},
   {tip:'sayfa',metin:`Ahlat yakınlarında öncülerin, Bizans'ın ileri süvarileriyle karşılaştı. Başlarında Nikephoros Basilakes var. Onu esir alırsan Bizans ordusu gözünü kaybeder.`},
   {tip:'savas',id:'ahlat'}
  ]},
 {id:'malazgirt',yil:'26 Ağustos 1071',yer:'Malazgirt',baslik:'Malazgirt',harita:[42.53,39.15],yol:[[39.5,37.7],[42.2,38.75]],sahne:'ova',
  ozet:'İki ordu Malazgirt ovasında karşı karşıya. Anadolu\'nun kaderi bu ovada belirlenecek.',
  adimlar:[
   {tip:'sayfa',metin:`Romanos Malazgirt kalesini aldı. Ordusunun büyük bir kısmını Ahlat yönüne yollamıştı. Yanında Bizans tagmaları, ağır zırhlı katafraktlar, Frank paralılar, Peçenek ve Uz atlıları var.`},
   {tip:'sayfa',metin:`Sultan'ın ordusu daha küçük ama hızlı ve çevik. Atlı okçular bozkırın eski taktiğini biliyor: kaçar gibi yapıp düşmanı saflarından koparmak, sonra dönüp vurmak.`},
   {tip:'karar',soru:'Savaştan önce Romanos\'a ne söyleyeceksin?',
    secenekler:[
     {ad:'Barış elçisi gönder',acik:'Kabul ederse kan dökülmez. Reddederse haklılığın orduyu kenetler.',etki:{moral:10,sohret:5},tarih:1,
      sonuc:'Romanos elçini küçümseyerek geri çevirdi. Ordun haklı olanın kendisi olduğuna inanıyor.'},
     {ad:'Hemen saldır, düşman hazırlanmasın',acik:'Bizans saflarını düzene sokmadan yakalarsın.',etki:{},bayrak:'baskin',
      sonuc:'Bizans birlikleri saflarını tam düzenleyemeden savaşa girecek.'}],
    tarihte:'Alparslan savaştan önce Romanos\'a barış önerdi. Romanos bunu zayıflık sayarak reddetti.'},
   {tip:'karar',soru:'Bizans ordusunda Uz ve Peçenek atlıları var: dili, töresi sana yakın insanlar.',
    secenekler:[
     {ad:'Gizlice elçi gönder',acik:'Saf değiştirirlerse Bizans büyük bir darbe yer.',etki:{},bayrak:'uz',tarih:1,sonuc:'Elçin geri döndü: "Vakti gelince gereğini yapacağız" dediler.'},
     {ad:'Güvenme, onlarla uğraşma',acik:'Sürpriz yok, risk de yok.',etki:{},sonuc:'Paralılar Bizans saflarında kalacak.'}],
    tarihte:'Savaştan bir gün önce, Romanos\'un Türk kökenli paralılarının bir kısmı Selçuklu soydaşlarıyla temas kurup saf değiştirdi.'},
   {tip:'karar',soru:'Günlerden Cuma. Askerler Sultan\'a bakıyor.',
    secenekler:[
     {ad:'Cuma namazını kıl, beyaz giyin, askerlere seslen',acik:'"Burada ölürsem bu beyaz elbise kefenim olsun."',etki:{moral:15},tarih:1,sonuc:'Sözlerin ordunun içinde dalga dalga yayıldı.'},
     {ad:'Sabahtan savaş düzenine geç',acik:'Zaman kazanırsın.',etki:{moral:3},sonuc:'Ordu erkenden saflarını aldı.'}],
    tarihte:'Rivayete göre Alparslan Cuma namazından sonra beyaz giyindi, kuyruğunu bağladığı atına bindi ve "Burada ölürsem bu beyaz elbise kefenim olsun" dedi.'},
   {tip:'sahne',id:'alp_beyaz'},
   {tip:'savas',id:'malazgirt'}
  ]},
 {id:'esir',yil:'1071 – 1072',yer:'Malazgirt',baslik:'Esir İmparator',harita:[42.9,39.5],sahne:'saray',
  ozet:'Zaferin ardından: Sultan ve İmparator yüz yüze.',
  adimlar:[
   {tip:'sahne',id:'alp_esir',kosul:S=>S.bayrak.romanosEsir},
   {tip:'sayfa',kosul:S=>S.bayrak.romanosEsir,metin:`Romanos Diogenes yaralı olarak esir düştü ve Sultan'ın huzuruna getirildi. Rivayete göre Alparslan ona sordu: "Ben senin esirin olsaydım ne yapardın?" Romanos "Seni öldürürdüm ya da Konstantinopolis sokaklarında teşhir ederdim" dedi.`},
   {tip:'sayfa',kosul:S=>!S.bayrak.romanosEsir,metin:`Romanos savaş alanından kurtuldu ama ordusu dağıldı. Gerçek tarihte ise Romanos esir düşmüş ve Sultan'ın huzuruna getirilmişti. Hikâyeyi oradan sürdürelim: Alparslan ona "Ben senin esirin olsaydım ne yapardın?" diye sordu.`},
   {tip:'karar',soru:'İmparatorun kaderi senin elinde.',
    secenekler:[
     {ad:'Bağışla, anlaşma yap ve serbest bırak',acik:'"Benim cezam daha ağır: seni bağışlıyorum."',etki:{sohret:15},tarih:1,sonuc:'Romanos fidye ve yıllık vergi sözüyle, onuruyla serbest bırakıldı.'},
     {ad:'Ağır fidye ve sınır kaleleri iste, esareti uzat',acik:'Hazine dolar, ama Bizans\'ta kimse onu kurtarmak için acele etmeyebilir.',etki:{hazine:20,sohret:-5},sonuc:'Pazarlık aylar sürdü. Konstantinopolis\'te yeni bir imparator çoktan tahta çıkmıştı.'},
     {ad:'Halifeye, Bağdat\'a gönder',acik:'İslam dünyasında büyük bir gösteri olur.',etki:{sohret:5,sadakat:5},sonuc:'Esir imparator Bağdat sokaklarından geçirildi.'}],
    tarihte:'Alparslan Romanos\'u yaklaşık bir hafta çadırında misafir etti; fidye ve yıllık vergi karşılığında, bir antlaşmayla serbest bıraktı. Romanos döndüğünde tahtını kaybetmişti.'},
   {tip:'sayfa',metin:`Malazgirt'ten sonra Türkmen beyleri Anadolu'nun içlerine yayıldı. Birkaç yıl içinde Kutalmış'ın oğlu Süleyman, İznik'e kadar uzanan bir devlet kuracaktı.`},
   {tip:'sahne',id:'alp_son'},
   {tip:'sayfa',gorsel:'son',metin:`1072 sonbaharında Alparslan, Maveraünnehir seferinde Berzem kalesinin esir alınan komutanı Yusuf el-Harezmî tarafından hançerlenerek yaralandı ve birkaç gün sonra öldü. Henüz kırklı yaşlarının başındaydı. Merv'e, babası Çağrı Bey'in yanına gömüldü.`}
  ]}
 ]
});

/* ---------- 4) Savaş senaryoları ----------
   kur(B,S): birlikleri dizer. olaylar: zamanla ya da koşulla tetiklenir.
   hedef: 'hepsi' (bütün düşman bozulsun) ya da 'komutan' (düşman komutanı) */
Object.assign(SAVAS,{
 rey:{ad:'Rey Ovası',yil:'1063',testS:{moral:10,sadakat:5,bayrak:{}},hedef:'komutan',renk:['#1f7a78','#a66a28'],deployY:600,saldiriT:140,
  arazi:{zemin:'#a8a26a',dere:{y:450,g:34,gecit:[[270,330],[30,85]]},tepeler:[[90,300,70],[500,170,85],[470,640,60]],
   bolgeler:[{tur:'orman',x:85,y:560,rx:70,ry:80,pusu:1},{tur:'orman',x:530,y:300,rx:60,ry:55,a:.4},{tur:'bataklik',x:440,y:492,rx:110,ry:22},{tur:'bataklik',x:160,y:410,rx:70,ry:18}]},
  oneriPlan:'hilal',planAyar:{savunma:{hatY:515},yipratma:{hatY:560},hilal:{hatY:590},pusu:{pusuSabir:30}},
  zayifPlan:{savunma:'Düşman çoğunlukla atlı okçu: duran hat uzaktan eritilir.',pusu:'Türkmen okçuları korulara yaklaşmaz; pusu geç tetiklenir.'},
  hedefMetin:'Kutalmış\'ın birliğini boz ya da bütün ordusunu dağıt. Sultan\'ın birliği bozulursa kaybedersin.',
  ipucu:['Dere yalnız iki geçitten rahat geçilir; geçit dışında birlikler yavaşlar, düzenleri bozulur.','Batıdaki koruluğa birlik saklayıp dereyi geçen düşmanı pusuya düşürebilirsin.','Atlı okçular kendiliğinden mesafe korur (Taciz).','Gulamlar hücumda çok güçlüdür; kaçan ya da düzeni bozulmuş düşmana sal.'],
  kur(B,S){
   const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,830,600,{ad:'Alparslan ve Hassa'});
   p('gulam',190,740,800);p('gulam',410,740,800);
   if(S.bayrak.gulamFazla)p('gulam',300,760,700,{ad:'Yeni Gulamlar'});
   p('atliOkcu',100,680,900);p('atliOkcu',500,680,900);
   p('piyade',300,S.bayrak.piyadeOnde?500:690,1000,{ad:'Horasan Piyadesi'});
   e('turkmenAtli',300,140,700,{ad:'Kutalmış ve Beyleri',kisa:'Kutalmış',komutan:true,ai:'muhafiz',moral:15});
   e('atliOkcu',140,230,800,{ad:'Türkmen Okçuları',ai:'okcu'});e('atliOkcu',460,230,800,{ad:'Türkmen Okçuları',ai:'okcu'});
   e('atliOkcu',300,260,700,{ad:'Türkmen Okçuları',ai:'okcu'});
   e('turkmenAtli',190,180,900,{ai:'firsatci'});e('turkmenAtli',410,180,900,{ai:'firsatci'});
   if(S.bayrak.mektup)e('turkmenAtli',300,200,800,{ad:'Yeni Katılan Boylar',ai:'firsatci'});
  },
  etkiler:(S,b)=>[b.gulamFazla&&'Fazladan gulam birliği',b.piyadeOnde&&'Piyade derenin önünde',b.mektup&&'Kutalmış\'a yeni boylar katıldı'].filter(Boolean),
  olaylar:[{kos:B=>B.t>3,yap:B=>mesaj('Kutalmış\'ın Türkmenleri dereye doğru ilerliyor.')}],
  tarihte:'Kutalmış\'ın ordusu 1063 sonunda Rey yakınlarında bozuldu. Kutalmış kaçarken atından düşüp öldü.'},

 ani:{ad:'Ani Kuşatması',yil:'1064',testS:{moral:10,sadakat:5,bayrak:{mancinik:true}},hedef:'komutan',renk:['#1f7a78','#3f4f7a'],deployY:560,
  arazi:{zemin:'#a39a6c',kale:true,tepeler:[[300,470,70],[540,760,70]],
   bolgeler:[{tur:'orman',x:75,y:640,rx:60,ry:75,pusu:1},{tur:'orman',x:530,y:520,rx:55,ry:60},{tur:'bataklik',x:150,y:470,rx:70,ry:22}]},
  oneriPlan:'hucum',
  duvar:{y:360,parcalar:[[0,120,700],[120,240,700],[240,360,420,1],[360,480,700],[480,600,700]]},
  hedefMetin:'Surda gedik aç, içeri gir ve kale muhafızlarını boz. Sultan\'ın birliği bozulursa kaybedersin.',
  ipucu:['Ortadaki tepeye çıkan okçunun menzili uzar; surdakileri daha rahat vurur.','Mancınıklar menzildeki en yakın sur parçasını kendiliğinden döver.','Bir birliği seçip sura dokunursan o parçayı kazmaya başlar. Kapı en zayıf yerdir.','Surdaki okçular sura yakın birliklerini vurur; atlı okçularla onları yıprat.'],
  kur(B,S){
   const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,850,600,{ad:'Alparslan ve Hassa'});
   p('mancinik',150,785,120);p('mancinik',450,785,120);
   if(S.bayrak.mancinik)p('mancinik',300,780,120);
   p('piyade',170,650,1000,{ad:'Kazmacılar ve Piyade'});p('piyade',430,650,1000);
   p('piyade',300,680,900,{ad:'Melikşah\'ın Piyadesi'});
   p('atliOkcu',80,600,800);p('atliOkcu',520,600,800);
   p('gulam',300,730,700);
   const mb=S.bayrak.abluka?-30:0;
   e('okcu',90,338,500,{ad:'Surdaki Okçular',ai:'tut',moral:20+mb});
   e('okcu',300,338,500,{ad:'Surdaki Okçular',ai:'tut',moral:20+mb});
   e('okcu',510,338,500,{ad:'Surdaki Okçular',ai:'tut',moral:20+mb});
   e('piyade',190,280,800,{ad:'Şehir Savunucuları',ai:'tut',moral:30+mb});
   e('piyade',410,280,800,{ad:'Şehir Savunucuları',ai:'tut',moral:30+mb});
   e('mizrakli',300,230,800,{ad:'Kale Mızraklıları',ai:'tut',moral:30+mb});
   e('piyade',300,140,600,{ad:'Kale Muhafızları',kisa:'Muhafız',komutan:true,ai:'tut',moral:40+mb});
  },
  etkiler:(S,b)=>[b.mancinik&&'Üçüncü mancınık',b.abluka&&'Savunanların morali düşük (abluka)'].filter(Boolean),
  olaylar:[{kos:B=>B.duvar&&B.duvar.parcalar.some(s=>s.hp<=0),yap:B=>{mesaj('Surda gedik açıldı! İçeri gir!');sfx('boru')}}],
  tarihte:'Ani 25 günlük kuşatmanın ardından 16 Ağustos 1064\'te düştü. Surdaki savunucular bir süre iç kaleye sığındı; şehrin komutanları esir alındı.'},

 ahlat:{ad:'Öncü Çarpışması',yil:'1071',testS:{moral:10,sadakat:5,bayrak:{}},hedef:'komutan',renk:['#1f7a78','#7a1f3d'],deployY:600,
  arazi:{zemin:'#b0a56e',gol:{x:600,y:120,rx:190,ry:170},tepeler:[[300,640,70],[120,760,55]],
   bolgeler:[{tur:'orman',x:85,y:470,rx:75,ry:130,pusu:1},{tur:'orman',x:520,y:640,rx:60,ry:70,pusu:1},{tur:'bataklik',x:420,y:330,rx:80,ry:45,a:-.5}]},
  oneriPlan:'pusu',
  engeller:[{x:600,y:120,rx:190,ry:170}],
  hedefMetin:'Basilakes\'in birliğini boz ve onu esir al.',
  ipucu:['İki koruluğa birlik saklayabilirsin. "Pusu" planında atlı okçular düşmanı korulara doğru çeker.','Göl kıyısındaki bataklık atlıları yavaşlatır, hücumlarını öldürür.','Bizans süvarisi kaçan birliği kovalamayı sever. Bir atlıyı seçip "Sahte Kaçış" de.','Kovalayanların düzeni bozulur. Kaçan birlik geri dönüp vurduğunda çok güçlüdür.'],
  kur(B,S){
   const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,820,500,{ad:'Öncü Beyi ve Adamları',kisa:'Öncü Beyi'});
   p('atliOkcu',120,700,800);p('atliOkcu',300,680,800);p('atliOkcu',480,700,800);
   p('gulam',200,770,700);p('gulam',400,770,700);
   e('bizSuvari',250,200,800,{ad:'Basilakes ve Maiyeti',kisa:'Basilakes',komutan:true,ai:'saldirgan',moral:10});
   e('bizSuvari',130,260,900,{ai:'saldirgan',moral:10});e('bizSuvari',370,280,900,{ai:'saldirgan',moral:10});
   e('katafrakt',250,300,800,{ai:'saldirgan',moral:10});e('okcu',200,150,600,{ai:'okcu'});
  },
  olaylar:[],
  zaferde:S=>{S.bayrak.basilakesEsir=true},
  tarihte:'Savaştan önceki günlerde Selçuklu öncüleri Bizans süvarilerini pusuya düşürdü; komutanları Nikephoros Basilakes esir alındı.'},

 malazgirt:{ad:'Malazgirt Meydan Savaşı',yil:'26 Ağustos 1071',testS:{moral:25,sadakat:5,bayrak:{hizli:true,uz:true,basilakesEsir:true}},hedef:'komutan',renk:['#1f7a78','#7a1f3d'],deployY:590,ilerleme:290,
  arazi:{zemin:'#b3a66c',ordugah:true,tepeler:[[60,420,70],[555,470,80],[300,40,90]],
   bolgeler:[{tur:'orman',x:65,y:640,rx:55,ry:80,pusu:1},{tur:'orman',x:540,y:680,rx:55,ry:75,pusu:1},{tur:'bataklik',x:420,y:360,rx:60,ry:20,a:.3}]},
  oneriPlan:'hilal',planAyar:{savunma:{sabir:25},pusu:{pusuSabir:60}},
  zayifPlan:{savunma:'Bizans daha kalabalık ve ağır; durup beklersen akşam düzenli çekilip kurtulur.'},
  hedefMetin:'Romanos\'u esir al (birliğini boz) ya da Bizans ordusunu dağıt. Sultan\'ın birliği bozulursa kaybedersin.',
  ipucu:['"Hilal" planı: merkez geri çekilip düşmanı içeri çeker, kanatlar iki yandan sarar.','Yanlardaki korulara saklanan birlikler, merkezi kovalayan Bizans birliklerine yandan baskın yapabilir.','Bizans ordusu ağır ama yavaş. Doğrudan çarpışma yerine atlı okçularla yıprat.','"Sahte Kaçış" ile katafraktları saflarından kopar; düzenleri bozulunca gulamlarla vur.','Akşam olunca Bizans ordusu geri çekilmeye başlar. Asıl fırsat o andır.'],
  kur(B,S){
   const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,840,900,{ad:'Alparslan ve Hassa'});
   p('gulam',255,730,900);p('gulam',345,730,900);
   p('atliOkcu',60,650,800);p('atliOkcu',165,640,800);p('atliOkcu',435,640,800);p('atliOkcu',540,650,800);
   if(S.bayrak.tumOrdu)p('piyade',300,700,900,{ad:'Gönüllü Piyade'});
   if((S.sadakat||0)>=10)p('turkmenAtli',300,660,700,{ad:'Türkmen Beyleri'});
   if((S.hazine||0)>=30)p('gulam',300,780,600,{ad:'Hazineyle Tutulan Gulamlar'});
   const mb=(S.bayrak.basilakesEsir?-10:0)+(S.bayrak.baskin?-8:0);
   const ilerle={ai:'ilerle',moral:mb};
   e('imparator',300,170,800,{ad:'Romanos ve Muhafızları',kisa:'Romanos',ai:'muhafiz',moral:mb+10});
   e('tagma',140,270,1100,ilerle);e('tagma',460,270,1100,ilerle);
   e('katafrakt',240,255,900,ilerle);e('katafrakt',360,255,900,ilerle);
   e('bizSuvari',50,240,800,ilerle);e('bizSuvari',550,240,800,ilerle);
   e('frank',300,215,600,Object.assign({},ilerle,{ad:'Frank ve Norman Paralılar'}));
   e('okcu',300,300,700,{ai:'okcu',moral:mb});
   e('atliOkcu',470,320,700,{ad:'Uz ve Peçenek Atlıları',kisa:'Uz',ai:'okcu',uz:true,moral:mb});
   e('tagma',200,75,900,{ad:'Yedekler (Andronikos)',kisa:'Yedek',ai:'yedek',yedek:true});
   e('bizSuvari',400,75,800,{ad:'Yedekler (Andronikos)',kisa:'Yedek',ai:'yedek',yedek:true});
   if(!S.bayrak.hizli)e('katafrakt',300,120,800,{ai:'ilerle'});
  },
  etkiler:(S,b)=>[b.uz&&'Uz ve Peçenek atlılarıyla gizli anlaşma',b.basilakesEsir&&'Basilakes esir: Bizans morali düşük',b.baskin&&'Baskın: Bizans safları hazır değil',!b.hizli&&'Geç kaldın: Bizans\'a fazladan katafrakt',b.tumOrdu&&'Gönüllü piyade yanında',S.sadakat>=10&&'Bağlılık yüksek: Türkmen beyleri yanında',S.hazine>=30&&'Hazine dolu: paralı gulamlar'].filter(Boolean),
  olaylar:[
   {kos:B=>B.t>4,yap:B=>mesaj('Bizans ordusu geniş bir hat halinde ilerliyor.')},
   {kos:(B,S)=>S.bayrak.uz&&B.t>40,yap:B=>{const u=B.birlikler.find(u=>u.uz&&u.durum==='ok');if(!u)return;
     u.taraf=0;u.ai=null;u.renk=null;u.emir={k:'tut'};u.ad='Uz ve Peçenek Atlıları (bize geçti)';
     yuzer(u,'Saf değiştirdi!','#9ff');mesaj('Uz ve Peçenek atlıları saf değiştirdi!');moralDarbe(1,8)}},
   {kos:B=>B.t>130,yap:B=>{mesaj('Akşam çöküyor. Romanos ordugâha dönme emri verdi; saflar karışıyor!');sfx('boru');
     for(const u of B.birlikler)if(u.taraf===1&&u.durum==='ok'&&!u.yedek){u.ai='cekil';u.duzen*=.8;if(u.komutan)u.yavas=.55}
     moralDarbe(1,8)}},
   {kos:B=>B.t>136,yap:B=>{mesaj('Andronikos Dukas yedeklerle savaş alanını terk ediyor! "İmparator öldü" söylentisi yayılıyor.');
     for(const u of B.birlikler)if(u.yedek&&u.durum==='ok')u.ai='cekil';moralDarbe(1,12)}}
  ],
  zaferde:(S,r)=>{S.bayrak.romanosEsir=r.tur==='esir';S.sohret+=10},
  tarihte:'Selçuklu atlıları gün boyu Bizans ordusunu yıprattı. Akşam Romanos geri çekilme emri verince saflar karıştı; Andronikos Dukas yedeklerle alanı terk etti. Romanos savaşmaya devam etti ama yaralanıp esir düştü.'}
});


/* ---------- Ara sahneler ---------- */
Object.assign(SAHNELER,{
 alp_acilis:{sure:17,ses:[[.5,'boru']],
  altyazi:[[0,4,'1063. Büyük Selçuklu Sultanı <b>Tuğrul Bey</b> öldü.'],[4,8.5,'Horasan\'dan, Çağrı Bey\'in oğlu yola çıkıyor.'],[8.5,13,'Adı Muhammed. Ordu ona <b>Alparslan</b> diyor: yiğit aslan.'],[13,17,'Önce taht. Sonra Anadolu\'nun kapıları.']],
  ciz(g,t,K){K.gok(g,['#3a2a4a','#b4603a','#f2b56a']);K.gunes(g,470,250,30,'#ffe2a0',.45);
   K.sirt(g,250,70,'#6d4a4a',11,t*2);K.sirt(g,290,50,'#4f3433',23,t*5);K.sirt(g,330,26,'#33211e',5,t*9,.6);
   K.zemin(g,325,'#3a2618','#1c120b');
   const x0=-300+t*30;
   K.kalabalik(g,{x0:x0,y:338,n:9,dx:44,tur:'atli',c:'#22524f',s:1.2,faz:t*7,satir:3,ara:13,o:{mizrak:'dik',bas:'bork',flama:'#c9a14a',at:'#4a3424'}});
   K.sancak(g,x0+300,350,100,'#1f7a78',t,{isaret:'#e8c877'});K.sancak(g,x0+120,350,92,'#1f7a78',t+1,{tug:true});
   K.atli(g,x0+430,372,2.1,'#f0e8d6',t*7,{bas:'bork',mizrak:'dik',flama:'#1f7a78',at:'#5a3a24'});
   K.vinyet(g,.6);K.baslik(g,'ALPARSLAN','Horasan · 1063',t,.8,4.2)}},
 alp_beyaz:{sure:16,ses:[[1,'boru']],
  altyazi:[[0,4,'26 Ağustos 1071, Cuma. Malazgirt ovası.'],[4,8.5,'Rivayete göre Sultan namazdan sonra beyazlar giydi.'],[8.5,13,'"Burada ölürsem, bu beyaz elbise kefenim olsun."'],[13,16,'Atının kuyruğunu kendi eliyle bağladı. Ordu saflarını aldı.']],
  ciz(g,t,K){K.gok(g,['#7fa6c4','#d8c9a0','#efd9a8']);K.gunes(g,140,70,22,'#fff6d8',.3);
   K.sirt(g,215,40,'#9a8a6c',31);K.sirt(g,245,22,'#806e50',8,0,.7);K.zemin(g,240,'#b39a62','#7c6538');
   g.save();K.kamera(g,0,16,t,1,1.18,320,300);
   K.kalabalik(g,{x0:20,y:290,n:21,dx:30,tur:'atli',c:'#22524f',s:.95,faz:0,satir:4,ara:10,o:{mizrak:'dik',bas:'bork',flama:'#c9a14a'}});
   for(const x of [90,250,410,560])K.sancak(g,x,290,90,'#1f7a78',t+x,{isaret:'#e8c877'});
   K.sancak(g,330,330,110,'#1f7a78',t,{tug:true});
   K.atli(g,300,360,2.3,'#f6f1e4',Math.sin(t*.8)*.4,{bas:'kavuk',beyaz:true,yon:1,at:'#e9e2d2'});
   K.isik(g,300,300,140,'255,250,230',.18);g.restore();K.vinyet(g,.5)}},
 alp_esir:{sure:15,
  altyazi:[[0,4.5,'Yaralı İmparator Romanos, Sultan\'ın çadırına getirildi.'],[4.5,9,'Rivayete göre Sultan sordu: "Ben senin esirin olsaydım ne yapardın?"'],[9,12,'"Seni öldürür ya da sokaklarda teşhir ederdim."'],[12,15,'"Benim cezam daha ağır," dedi Sultan. "Seni bağışlıyorum."']],
  ciz(g,t,K){ // çadırın içi: kumaş duvarlar, direkler, kandil ışığı
   g.fillStyle='#3a2216';g.fillRect(0,0,CW,CH);
   for(let i=0;i<9;i++){const x=i*80-20;g.fillStyle=i%2?'#c9a874':'#b8925c';g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+40,30,x+80,0);g.lineTo(x+80,320);g.lineTo(x,320);g.fill()}
   g.fillStyle='#1f7a78';for(let i=0;i<9;i++){const x=i*80-20;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+40,30,x+80,0);g.lineTo(x+80,14);g.quadraticCurveTo(x+40,44,x,14);g.fill()}
   g.fillStyle='#5a3a22';g.fillRect(150,0,7,320);g.fillRect(483,0,7,320);
   K.zemin(g,300,'#6b2a22','#3a160f');g.strokeStyle='rgba(232,200,119,.35)';g.lineWidth=2;g.strokeRect(120,312,400,60);
   K.isik(g,320,250,220,'255,190,110',.35);
   g.fillStyle='#6b3b2a';g.fillRect(180,300,90,18);
   K.kisi(g,225,300,2.1,'#f2ecde',{bas:'kavuk',sorguc:'#1f7a78',t,sakal:'#2a1c12',kusak:'#1f7a78'});
   const k=K.ara(0,1,t,9,12.5);
   K.kisi(g,420,318,2.1,'#6e1f3a',{bas:'tac',yon:-1,t,sakal:'#4a3426',kol:k*.3});
   K.kisi(g,505,318,1.9,'#22524f',{bas:'bork',yon:-1,t});K.kisi(g,350,318,1.9,'#22524f',{bas:'bork',yon:-1,t:t+1});
   K.vinyet(g,.6)}},
 alp_son:{sure:15,
  altyazi:[[0,4.5,'1072 sonbaharı. Maveraünnehir seferi.'],[4.5,9.5,'Sultan, esir alınan bir kale komutanının hançeriyle yaralandı ve birkaç gün sonra öldü.'],[9.5,15,'Merv\'de, babası Çağrı Bey\'in yanına gömüldü. Açtığı yol Anadolu\'ya uzanıyordu.']],
  ciz(g,t,K){K.gok(g,['#2a1a3a','#a0503a','#f0a060']);K.gunes(g,320,268,46,'#ffcf88',.5);K.yildizlar(g,40,9,.5);
   K.sirt(g,280,26,'#5a3a3a',4);K.zemin(g,285,'#3a2216','#150c06');
   // kümbet: sekizgen gövde, konik külah
   g.fillStyle='#1a0f0a';g.fillRect(286,170,68,115);g.beginPath();g.moveTo(280,172);g.lineTo(320,112);g.lineTo(360,172);g.fill();
   g.fillStyle='rgba(255,180,110,.12)';g.fillRect(286,170,14,115);g.fillRect(340,170,14,115);
   g.strokeStyle='rgba(255,200,140,.18)';g.lineWidth=1;for(let y=184;y<284;y+=14){g.beginPath();g.moveTo(286,y);g.lineTo(354,y);g.stroke()}
   g.fillStyle='rgba(255,190,110,.55)';g.beginPath();g.moveTo(312,285);g.lineTo(312,250);g.arc(320,250,8,Math.PI,0);g.lineTo(328,285);g.fill();
   K.sancak(g,410,288,80,'#1f7a78',t*.6,{tug:true});
   const x=K.ara(-60,180,t,0,15);K.atli(g,x,300,1.1,'#22524f',t*4,{bas:'bork',mizrak:'dik',at:'#2a1a10'});
   K.vinyet(g,.65)}}
});
