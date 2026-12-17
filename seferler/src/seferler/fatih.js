/* ---------- Sefer: Fatih Sultan Mehmed (1451–1481) ----------
   Kaynaklar (PR açıklamasında da): Fall of Constantinople, Rumelihisarı, Siege of Belgrade (1456),
   Battle of Otlukbeli maddeleri (Wikipedia); worldhistory.org "1453: The Fall of Constantinople".
   Belgrad tarihte bir yenilgidir: savaş adımı yenilgiyeIzin taşır. */
SEFERLER.push({
 id:'fatih',ad:'Fatih Sultan Mehmed',adIn:"Fatih'in",unvan:'Sultan',yillar:'1451–1481',kapak:'kale',sonGorsel:'saray',
 alt:"Boğazı kesen hisar, gemilerin karadan yürüdüğü gece, İstanbul'un surları; sonra Belgrad ve Otlukbeli.",
 acilis:'fth_acilis',
 harita:{sinir:[17,43,36,47],baslangic:[26.56,41.68],
  sehirler:[['Edirne',26.56,41.68],['İstanbul',28.98,41.01],['Bursa',29.06,40.18],['Belgrad',20.46,44.82],['Sofya',23.32,42.7],['Erzincan',39.49,39.75],['Sivas',37.02,39.75],['Trabzon',39.72,41.0],['Ankara',32.86,39.93],['Konya',32.48,37.87],['Gebze',29.43,40.8],['Atina',23.73,37.98]],
  bolgeler:[['RUMELİ',24,42.5],['ANADOLU',33,39],['MACARİSTAN',19,46.4],['AKKOYUNLU',41.5,38.4]]},
 sonTarihte:"Fatih 1481'de yeni bir sefere çıkmışken Gebze yakınlarında öldü. İstanbul imparatorluğun başkenti oldu; Fatih'in kurduğu devlet düzeni, kanunnameleri ve İstanbul'u yeniden şenlendirme çabası, ardından gelen yüzyılın temelini attı.",
 bolumler:[
 {id:'hisar',yil:'1451–1452',yer:'Edirne ve Boğaziçi',baslik:'Boğazkesen',harita:[29.06,41.08],sahne:'kale',
  ozet:'Genç sultan tahta yeniden çıktı. İstanbul\'u almak için önce Boğaz\'ı kesmesi gerekiyor.',
  adimlar:[
   {tip:'sayfa',metin:`1451. II. Murad öldü ve oğlu Mehmed on dokuz yaşında Edirne'de tahta çıktı. Avrupa'daki pek çok hükümdar onu tecrübesiz bir genç sanıyor.`},
   {tip:'sayfa',metin:`Mehmed'in aklında tek bir şehir var: Konstantinopolis. Bin yıllık surlar, denizle çevrili bir yarımada, Boğaz'dan gelen yardımla ayakta duran bir imparatorluk başkenti.`},
   {tip:'karar',soru:'Boğaz\'ın Avrupa yakasına, Anadolu Hisarı\'nın karşısına bir kale yapacaksın. Nasıl?',
    secenekler:[
     {ad:'Bütün ustaları topla, birkaç ayda bitir',acik:'Hız, Bizans\'ın yardım istemesine zaman bırakmaz.',etki:{hazine:-10,moral:10},bayrak:'hizliHisar',tarih:1,sonuc:'Kale ağustos sonunda tamamlandı. Boğaz\'dan geçen her gemi artık senin iznine bağlı.'},
     {ad:'Yavaş ve sağlam yap, hazineyi koru',acik:'Daha ucuz ama Bizans yardım toplamaya vakit bulur.',etki:{},bayrak:'yavasHisar',sonuc:'Kale bir yılda bitti. Bu sürede şehre Venedik ve Ceneviz gemileri yardım taşıdı.'}],
    tarihte:'Rumeli Hisarı\'nın inşaatı Nisan 1452\'de başladı ve yaklaşık dört ayda, Ağustos 1452 sonunda tamamlandı. Kaleye "Boğazkesen" de denir.'},
   {tip:'sahne',id:'fth_hisar'},
   {tip:'karar',soru:'Macar bir top ustası, Urban, sana dev bir top yapmayı öneriyor. Önce İmparator\'a gitmiş; parasını ödeyemediği için sana gelmiş.',
    secenekler:[
     {ad:'Urban\'ı işe al, ne isterse ver',acik:'Pahalı ama surları yıkacak bir top.',etki:{hazine:-15},bayrak:'urban',tarih:1,sonuc:'Urban, Edirne\'de dev topu dökmeye başladı.'},
     {ad:'Kendi ustalarınla yetin',acik:'Hazine korunur, toplar daha küçük olur.',etki:{},sonuc:'Ordunun topçuları eldeki toplarla hazırlanıyor.'}],
    tarihte:'Urban gerçekten önce XI. Konstantinos\'a gitmiş, imparator ücretini karşılayamayınca Mehmed\'in hizmetine girmişti. Dökülen dev toplar 1453 kuşatmasında kara surlarını dövdü.'}
  ]},
 {id:'kusatma',yil:'6 Nisan – 29 Mayıs 1453',yer:'İstanbul',baslik:'Kuşatma',harita:[28.98,41.01],yol:[[28.2,41.2]],sahne:'kale',
  ozet:'Ordu kara surlarının önünde. Haliç bir zincirle kapalı. 53 günlük kuşatma başlıyor.',
  adimlar:[
   {tip:'sayfa',metin:`6 Nisan 1453. Osmanlı ordusu Theodosius surlarının önünde. Toplar her gün surları dövüyor, ama savunucular gece yıkılanı yeniden örüyor.`},
   {tip:'sayfa',metin:`Haliç'in ağzına kalın bir zincir gerilmiş. Donanma içeri giremiyor; Haliç tarafındaki surlar boş, savunucular bütün güçlerini kara surlarına yığabiliyor.`},
   {tip:'karar',soru:'Zinciri nasıl aşacaksın?',
    secenekler:[
     {ad:'Gemileri karadan, Galata sırtlarından Haliç\'e indir',acik:'Yağlı kütüklerden bir yol. Duyulmamış bir iş.',etki:{moral:10,sohret:10},bayrak:'gemiler',tarih:1,sonuc:'Bir gecede gemiler tepeden aşıp Haliç\'e indi. Savunucular sabah gözlerine inanamadı.'},
     {ad:'Zinciri donanmayla zorla',acik:'Doğrudan ama çok gemi kaybedebilirsin.',etki:{moral:-5},sonuc:'Zincir dayandı. Gemiler geri çekildi.'}],
    tarihte:'22 Nisan 1453\'te yetmiş kadar gemi, Galata\'nın arkasındaki tepeden kurulan kızaklarla Haliç\'e indirildi. Savunucular Haliç surlarına da asker ayırmak zorunda kaldı.'},
   {tip:'sahne',id:'fth_gemiler',kosul:S=>S.bayrak.gemiler},
   {tip:'karar',soru:'Son hücum için ordunu nasıl süreceksin?',
    secenekler:[
     {ad:'Dalga dalga: önce azaplar, sonra Anadolu askerleri, en son yeniçeriler',acik:'Savunucular dinlenemez, her dalga daha güçlü gelir.',etki:{moral:5},bayrak:'dalga',tarih:1,sonuc:'Ordu üç dalgaya bölündü. Savunucular gece boyunca durmadan savaşacak.'},
     {ad:'Bütün orduyla tek büyük hücum',acik:'Ezici bir darbe, ama sıkışan askerler birbirine engel olabilir.',etki:{moral:10},sonuc:'Bütün ordu aynı anda yüklenmeye hazır.'}],
    tarihte:'29 Mayıs sabahı hücum dalgalar halinde yapıldı: önce düzensiz birlikler, ardından Anadolu askerleri, en son yeniçeriler. Ceneviz komutan Giustiniani\'nin yaralanıp çekilmesi savunmayı çökertti.'},
   {tip:'savas',id:'istanbul'},
   {tip:'sahne',id:'fth_fetih'},
   {tip:'karar',soru:'Şehir senin. Ama yarısı boşalmış, halkı kaçmış ya da esir.',
    secenekler:[
     {ad:'Yağmayı kısa tut, halkı geri çağır, bir patrik ata',acik:'Şehri yeniden şenlendirmek için.',etki:{sohret:15,sadakat:10},tarih:1,sonuc:'Kaçanlar geri dönmeye başladı. Gennadios patrik oldu.'},
     {ad:'Askerlerin ganimetini uzat',acik:'Ordu zenginleşir, şehir harap kalır.',etki:{hazine:20,moral:5,sohret:-10},sonuc:'Şehir günlerce yağmalandı.'}],
    tarihte:'Şehir alındıktan sonra yağmalandı; ardından Fatih yağmayı durdurdu, kaçan halkı geri çağırdı, Gennadios\'u patrik atadı ve İstanbul\'u başkent yaptı.'}
  ]},
 {id:'belgrad',yil:'Temmuz 1456',yer:'Belgrad',baslik:'Belgrad Önünde',harita:[20.46,44.82],yol:[[26.56,41.68],[23.32,42.7]],sahne:'kale',
  ozet:'Tuna ile Sava\'nın birleştiği yerdeki kale, Macaristan\'ın kapısı.',
  adimlar:[
   {tip:'sayfa',metin:`1456 yazı. Ordu ve toplar, Tuna\'dan gelen gemilerle Belgrad\'ın önünde. Kale iki nehrin birleştiği burunda duruyor.`},
   {tip:'sayfa',metin:`Macar komutan Hunyadi Yanoş bir yardım kuvveti topluyor. Yanında sıradan köylülerden oluşan binlerce haçlı gönüllü var.`},
   {tip:'karar',soru:'Donanmayı nasıl kullanacaksın?',
    secenekler:[
     {ad:'Nehri gemilerle kapat, kaleyi dışarıdan kes',acik:'Hunyadi\'nin yardımı geç ve az gelir; ama filo hedef olur.',etki:{},bayrak:'filo',tarih:1,sonuc:'Gemiler Tuna\'yı bir duvar gibi kapattı.'},
     {ad:'Gemileri geride tut, bütün gücü karaya ver',acik:'Kara ordun büyür, ama nehir açık kalır.',etki:{moral:5},sonuc:'Topçular ve askerler karada toplandı.'}],
    tarihte:'Osmanlı donanması Tuna\'yı kapattı, ama Hunyadi\'nin yardım kuvveti 14 Temmuz\'da bu filoyu dağıtıp kaleye girdi.'},
   {tip:'sahne',id:'fth_belgrad'},
   {tip:'savas',id:'belgrad',yenilgiyeIzin:true},
   {tip:'sayfa',kosul:S=>S.bayrak.belgradYenilgi,metin:`21 Temmuz'daki büyük hücum geri püskürtüldü. Ertesi gün haçlıların beklenmedik saldırısı ordugâha ulaştı. Yaralanan Sultan, kuşatmayı kaldırmak zorunda kaldı.`},
   {tip:'sayfa',kosul:S=>!S.bayrak.belgradYenilgi,metin:`Kale düştü. Ama gerçek tarihte Belgrad direndi: Fatih yaralandı ve 22 Temmuz'da kuşatmayı kaldırdı. Kale ancak 1521'de, Kanuni döneminde alınacaktı.`}
  ]},
 {id:'otlukbeli',yil:'11 Ağustos 1473',yer:'Otlukbeli',baslik:'Otlukbeli',harita:[40.02,39.97],yol:[[32.86,39.93],[37.02,39.75]],sahne:'ova',
  ozet:'Doğuda Akkoyunlu hükümdarı Uzun Hasan, Venedik\'le anlaşıp Osmanlı\'ya meydan okuyor.',
  adimlar:[
   {tip:'sayfa',metin:`Uzun Hasan'ın Akkoyunlu ordusu çoğunlukla hızlı Türkmen atlılarından oluşuyor. Venedik ona top ve tüfek göndermeye çalıştı, ama yardım yolda kaldı.`},
   {tip:'sayfa',metin:`Sultan yaşlandı, ama ordusu artık başka: yeniçerilerin elinde tüfek, sahada toplar. Yanında oğulları Şehzade Mustafa ve Şehzade Bayezid de var.`},
   {tip:'karar',soru:'Türkmen atlılarına karşı ordunu nasıl dizeceksin?',
    secenekler:[
     {ad:'Arabaları zincirle, top ve tüfekçileri arkalarına diz',acik:'Atlılar arabaları aşamaz; toplar ve tüfekler onları karşılar.',etki:{moral:5},bayrak:'tabur',tarih:1,sonuc:'Ordunun önünde arabalardan bir duvar yükseldi.'},
     {ad:'Açık sahada sipahilerle karşıla',acik:'Hızlı ve cesur, ama Türkmen atlıları bu oyunun ustası.',etki:{moral:10},sonuc:'Sipahiler açık sahada karşılamaya hazır.'}],
    tarihte:'Osmanlı kaynakları zaferi toplara ve tüfeklere bağlar. Yeniçeriler ve toplar, arabaların arkasından ateş açtı.'},
   {tip:'karar',soru:'Şehzadelere hangi görevi vereceksin?',
    secenekler:[
     {ad:'Kanatları şehzadelere ver',acik:'Şehzadeler kendini göstermek ister; askerler onları izler.',etki:{moral:5},bayrak:'sehzadeler',tarih:1,sonuc:'Mustafa sağ, Bayezid sol kanatta.'},
     {ad:'Şehzadeleri yanında, güvende tut',acik:'Taht varisleri tehlikeye girmez.',etki:{sadakat:5},sonuc:'Şehzadeler Sultan\'ın yanında.'}],
    tarihte:'Otlukbeli\'nde Şehzade Mustafa ve Şehzade Bayezid ordu komutanları arasındaydı.'},
   {tip:'savas',id:'otlukbeli'}
  ]},
 {id:'fatihson',yil:'1473–1481',yer:'İstanbul',baslik:'Son Sefer',harita:[29.43,40.8],sahne:'saray',
  ozet:'Otlukbeli\'nden sonra doğu güvende. Sultan\'ın gözü yine batıda.',
  adimlar:[
   {tip:'sayfa',metin:`Otlukbeli'nden sonra Uzun Hasan bir daha Osmanlı'ya meydan okuyamadı. Gedik Ahmed Paşa 1480'de İtalya'da Otranto'ya çıktı.`},
   {tip:'sahne',id:'fth_son'},
   {tip:'sayfa',gorsel:'saray',metin:`Mayıs 1481. Fatih yeni bir sefer için Üsküdar'dan yola çıktı; ama Gebze yakınlarında, Hünkâr Çayırı'nda öldü. Kırk dokuz yaşındaydı. Naaşı İstanbul'a, yaptırdığı caminin yanına gömüldü.`}
  ]}
 ]
});

Object.assign(SAVAS,{
 istanbul:{ad:'Konstantinopolis Kuşatması',yil:'29 Mayıs 1453',hedef:'komutan',renk:['#9a2a24','#5e2a6a'],deployY:560,
  testS:{moral:20,sadakat:10,bayrak:{urban:true,gemiler:true,dalga:true}},
  arazi:{zemin:'#a6996c',kale:true,tepeler:[[540,760,70],[60,820,60]],
   bolgeler:[{tur:'siper',gorunum:'hendek',x:110,y:405,rx:100,ry:12},{tur:'siper',gorunum:'hendek',x:490,y:405,rx:100,ry:12},{tur:'orman',x:70,y:640,rx:50,ry:60,pusu:1}]},
  duvar:{y:350,parcalar:[[0,120,1100],[120,240,1100],[240,360,650,1],[360,480,1100],[480,600,1100]]},
  oneriPlan:'hucum',planAyar:{},
  hedefMetin:'Surda gedik aç (Topkapı en zayıf yer), içeri gir ve son savunucuları dağıt. Sultan\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Son savunucular da dağıldı. Şehir alındı!',
  ipucu:['Toplar menzildeki en yakın sur parçasını kendiliğinden döver; menzilleri uzun, sabit dururken ateş ederler.','Surun önündeki hendek atlıları durdurur. Atlıları gedik açılana dek geride tut.','Kapının arkasındaki Cenevizliler en güçlü savunucular. Onlar çekilirse savunma çöker.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,860,600,{ad:'Fatih ve Kapıkulu Süvarileri',kisa:'Fatih'});
   p('topcu',160,780,140);p('topcu',440,780,140);if(S.bayrak.urban)p('topcu',300,790,160,{ad:'Urban\'ın Dev Topu',kisa:'Dev Top'});
   p('azab',150,610,1000);p('azab',450,610,1000);p('azab',300,640,900,{ad:'Anadolu Askerleri',kisa:'Anadolu'});
   p('yeniceri',220,690,800);p('yeniceri',380,690,800);
   p('sipahi',70,720,600);p('sipahi',530,720,600);
   const az=(S.bayrak.gemiler?-12:0);
   e('okcu',90,330,600,{ad:'Surdaki Okçular',ai:'tut',moral:20+az});e('okcu',300,330,600,{ad:'Surdaki Yaycılar',kisa:'Yaycı',ai:'tut',moral:20+az});e('okcu',510,330,600,{ad:'Surdaki Okçular',ai:'tut',moral:20+az});
   e('agirPiyade',300,285,1000,{ad:'Giustiniani ve Cenevizliler',kisa:'Giustiniani',ai:'tut',moral:40+az,gius:true});
   e('piyade',170,270,900,{ad:'Rum Savunucular',ai:'tut',moral:30+az});e('piyade',430,270,900,{ad:'Rum Savunucular',ai:'tut',moral:30+az});
   e('agirPiyade',190,200,700,{ad:'Venedikli Gönüllüler',kisa:'Venedikli',ai:'tut',moral:30+az});
   if(!S.bayrak.gemiler)e('mizrakli',300,220,700,{ad:'Haliç\'ten Gelen Takviye',kisa:'Takviye',ai:'tut',moral:20});
   e('agirPiyade',300,150,500,{ad:'XI. Konstantinos ve Muhafızlar',kisa:'İmparator',komutan:true,ai:'tut',moral:40+az});
  },
  etkiler:(S,b)=>[b.urban&&'Urban\'ın dev topu',b.gemiler&&'Haliç\'teki gemiler: savunucular bölündü, morali düşük',!b.gemiler&&'Haliç açık değil: savunucuların takviyesi var',b.dalga&&'Dalga dalga hücum: savunucular dinlenemeyecek'].filter(Boolean),
  olaylar:[
   {kos:B=>B.t>3,yap:B=>mesaj('Toplar ateşe hazır. Topkapı\'daki eski surlar en zayıf yer.')},
   {kos:(B,S)=>S.bayrak.dalga&&B.t>55,yap:B=>{mesaj('İkinci dalga: savunucular yoruluyor.');moralDarbe(1,10)}},
   {kos:(B,S)=>S.bayrak.dalga&&B.t>100,yap:B=>{mesaj('Üçüncü dalga: yeniçeriler yükleniyor!');moralDarbe(1,10);for(const u of B.birlikler)if(u.taraf===0&&u.t==='yeniceri'&&u.durum==='ok')u.moral+=20}},
   {kos:B=>B.birlikler.some(u=>u.gius&&u.durum!=='ok'),yap:B=>{mesaj('Giustiniani yaralandı ve çekildi! Savunma çöküyor.');moralDarbe(1,25);sfx('boru')}},
   {kos:B=>B.duvar.parcalar.some(s=>s.hp<=0),yap:B=>{mesaj('Surda gedik açıldı!');sfx('boru')}}],
  tarihte:'29 Mayıs 1453 sabahı Topkapı (St. Romanos) çevresindeki surlar aşıldı. Giustiniani yaralanıp çekildi; XI. Konstantinos son çarpışmalarda öldü. Mehmed o gün şehre girdi ve "Fatih" unvanını aldı.'},

 belgrad:{ad:'Belgrad Kuşatması',yil:'Temmuz 1456',hedef:'komutan',renk:['#9a2a24','#2f4f7a'],deployY:560,
  testS:{moral:15,sadakat:10,bayrak:{filo:true}},
  arazi:{zemin:'#9fa26e',kale:true,tepeler:[[520,760,70]],bolgeler:[{tur:'orman',x:510,y:620,rx:55,ry:70,pusu:1},{tur:'bataklik',x:200,y:480,rx:60,ry:18}]},
  engeller:[{x:0,y:0,w:70,h:900,tur:'su'}],
  duvar:{y:340,parcalar:[[70,180,800],[180,290,800],[290,400,480,1],[400,510,800],[510,600,800]]},
  oneriPlan:'hucum',
  hedefMetin:'Gediği aç ve kale muhafızlarını boz. Hunyadi\'nin yardımı ve haçlı gönüllüler gelecek. Sultan\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Kale muhafızları dağıldı. Belgrad düştü!',
  ipucu:['Solda Tuna akıyor. Hunyadi\'nin kuvveti nehirden gelip kaleye girecek.','Haçlı gönüllüler ordugâha, topların arkasına saldırabilir. Sipahileri geride hazır tut.','Toplar sabit dururken ateş eder.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',330,860,600,{ad:'Fatih ve Kapıkulu Süvarileri',kisa:'Fatih'});
   p('topcu',200,780,140);p('topcu',450,780,140);
   p('azab',180,620,1000);p('azab',460,620,1000);
   p('yeniceri',260,690,850);p('yeniceri',400,690,850);
   p('sipahi',120,740,700);p('sipahi',540,740,700);
   e('okcu',140,320,500,{ad:'Surdaki Okçular',ai:'tut',moral:20});e('okcu',450,320,500,{ad:'Surdaki Okçular',ai:'tut',moral:20});
   e('piyade',230,270,800,{ad:'Sırp ve Macar Savunucular',kisa:'Savunucu',ai:'tut',moral:25});e('piyade',420,270,800,{ad:'Sırp ve Macar Savunucular',kisa:'Savunucu',ai:'tut',moral:25});
   e('agirPiyade',330,160,600,{ad:'Kale Muhafızları (Szilágyi)',kisa:'Szilágyi',komutan:true,ai:'tut',moral:40});
  },
  etkiler:(S,b)=>[b.filo?'Tuna kapalı: Hunyadi geç ve daha az askerle gelecek':'Tuna açık: Hunyadi erken ve güçlü gelecek'],
  olaylar:[
   {kos:(B,S)=>B.t>(S.bayrak.filo?60:30),yap:(B,S)=>{const m=S.bayrak.filo?600:850;
     takviye(1,'sovalye',160,200,m,{ad:'Hunyadi ve Şövalyeleri',kisa:'Hunyadi',ai:'tut',moral:20});takviye(1,'koylu',260,220,1000,{ad:'Haçlı Gönüllüler',kisa:'Gönüllü',ai:'tut',moral:15});takviye(1,'koylu',420,220,900,{ad:'Haçlı Gönüllüler',kisa:'Gönüllü',ai:'tut',moral:15});
     mesaj('Hunyadi Tuna\'daki gemileri dağıttı ve kaleye girdi!');sfx('boru')}},
   {kos:(B,S)=>B.t>(S.bayrak.filo?120:95),yap:B=>{const a=takviye(1,'koylu',110,880,1000,{ad:'Haçlı Gönüllüler (çıkış)',kisa:'Gönüllü',ai:'saldirgan',moral:25});const b2=takviye(1,'koylu',200,895,800,{ad:'Haçlı Gönüllüler (çıkış)',kisa:'Gönüllü',ai:'saldirgan',moral:25});
     for(const u of [a,b2])u.fy=-1
     mesaj('Haçlı gönüllüler nehir kıyısından ordugâha saldırıyor!');sfx('boru')}},
   {kos:B=>B.duvar.parcalar.some(s=>s.hp<=0),yap:B=>{mesaj('Surda gedik açıldı!')}}],
  tarihte:'21 Temmuz 1456\'daki genel hücum geri püskürtüldü; ertesi gün haçlıların ani çıkışı Osmanlı ordugâhına ulaştı. Yaralanan Fatih 22 Temmuz\'da kuşatmayı kaldırdı.'},

 otlukbeli:{ad:'Otlukbeli Savaşı',yil:'11 Ağustos 1473',hedef:'komutan',renk:['#9a2a24','#cbbf9a'],deployY:600,
  testS:{moral:15,sadakat:10,bayrak:{tabur:true,sehzadeler:true}},
  arazi:{zemin:'#a9a16a',tepeler:[[90,250,90],[510,230,90],[300,80,80],[60,700,60],[545,690,60]],
   bolgeler:[{tur:'bataklik',x:300,y:420,rx:80,ry:18}]},
  oneriPlan:'savunma',zayifPlan:{hucum:'Siperden çıkan yeniçeriler ve toplar Türkmen atlılarına açık kalır.'},
  planAyar:{savunma:{sabir:30}},
  hedefMetin:'Uzun Hasan\'ın birliğini boz ya da Akkoyunlu ordusunu dağıt. Sultan\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Uzun Hasan savaş alanından kaçtı. Akkoyunlu ordusu dağıldı!',
  ipucu:['Araba siperini atlılar aşamaz. Topları ve yeniçerileri arkasında tut.','Tüfek ve top sesleri atları ürkütür: atlılara karşı moral hasarı yüksek.','Uzun Hasan\'ın atlıları hızlı; siperden çıkıp kovalarsan dağılırsın.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   if(S.bayrak.tabur)B.bolgeler.push({tur:'siper',gorunum:'araba',x:300,y:640,rx:170,ry:12});
   p('hassa',300,860,600,{ad:'Fatih ve Kapıkulu Süvarileri',kisa:'Fatih'});
   p('topcu',230,680,130);p('topcu',370,680,130);
   p('yeniceri',300,700,900);p('yeniceri',170,690,800);p('yeniceri',430,690,800);
   p('azab',300,780,900);
   const sz=S.bayrak.sehzadeler;
   p('sipahi',70,700,800,sz?{ad:'Şehzade Bayezid ve Rumeli Sipahileri',kisa:'Bayezid',moral:10}:{});
   p('sipahi',530,700,800,sz?{ad:'Şehzade Mustafa ve Anadolu Sipahileri',kisa:'Mustafa',moral:10}:{});
   p('atliOkcu',150,780,600,{ad:'Akıncılar',kisa:'Akıncı'});
   e('turkmenAtli',300,140,700,{ad:'Uzun Hasan ve Maiyeti',kisa:'Uzun Hasan',komutan:true,ai:'muhafiz',moral:15});
   e('turkmenAtli',160,230,900,{ai:'saldirgan'});e('turkmenAtli',440,230,900,{ai:'saldirgan'});
   e('turkmenAtli',300,250,900,{ai:'firsatci'});
   e('atliOkcu',90,300,800,{ad:'Türkmen Okçuları',ai:'okcu'});e('atliOkcu',510,300,800,{ad:'Türkmen Okçuları',ai:'okcu'});
   e('turkmenAtli',520,170,800,{ad:'Uğurlu Mehmed\'in Atlıları',kisa:'Uğurlu',ai:'firsatci',ugurlu:true});
   e('turkmenAtli',80,170,700,{ad:'Zeynel Mirza\'nın Atlıları',kisa:'Zeynel',ai:'saldirgan'});
  },
  saldiriT:60,
  etkiler:(S,b)=>[b.tabur?'Araba siperi: atlılar aşamaz':'Siper yok: ordu açık sahada',b.sehzadeler&&'Şehzadeler kanatlarda: kanat morali yüksek'].filter(Boolean),
  olaylar:[
   {kos:B=>B.t>4,yap:B=>mesaj('Türkmen atlıları yaklaşıyor. Toplar hazır!')},
   {kos:B=>B.t>55,yap:B=>{const u=B.birlikler.find(u=>u.ugurlu&&u.durum==='ok');if(!u)return;u.ai='cekil';mesaj('Uğurlu Mehmed\'in atlıları savaşmadan alandan çekiliyor!');moralDarbe(1,6)}}],
  tarihte:'Otlukbeli\'nde Osmanlı topları ve yeniçeri tüfekleri Akkoyunlu atlılarını dağıttı. Uzun Hasan\'ın oğlu Zeynel Mirza savaşta öldü, öteki oğlu Uğurlu Mehmed neredeyse hiç savaşmadan alandan çekildi. Uzun Hasan kaçtı.'}
});

/* ---------- Ara sahneler ---------- */
Object.assign(SAHNELER,{
 fth_acilis:{sure:17,ses:[[.6,'boru']],
  altyazi:[[0,4.5,'Edirne, 1451. II. Murad öldü.'],[4.5,9,'Tahta on dokuz yaşındaki oğlu çıktı: <b>Mehmed</b>.'],[9,13.5,'Gece yarısı haritaların başında tek bir şehre bakıyor.'],[13.5,17,'Bin yıllık surlar. Denizle çevrili bir başkent. <b>Konstantinopolis.</b>']],
  ciz(g,t,K){K.gok(g,['#0b1026','#24264a','#4a3a5a']);K.yildizlar(g,120,7);K.hilalAy(g,520,70,18);
   K.isik(g,330,280,260,'120,110,170',.25);K.sirt(g,300,30,'#2a2846',5);K.sehir(g,0,640,330,'#34305a',12,{kubbe:[[150,40,22],[330,30,16]],minare:[[120,70],[180,70],[360,62]]});
   // saray balkonu
   g.fillStyle='#2a1c2a';g.fillRect(0,300,640,100);g.fillStyle='#3a2838';for(let x=20;x<640;x+=60){g.fillRect(x,300,10,100)}
   g.fillStyle='#4a3446';g.fillRect(0,296,640,8);
   K.isik(g,250,290,160,'255,190,110',.35);
   g.fillStyle='#6b4a2a';g.fillRect(180,300,140,10);g.fillStyle='#e8dcc0';g.save();g.translate(250,298);g.rotate(-.02);g.fillRect(-55,-6,110,8);g.restore();
   g.strokeStyle='#7a5a3a';g.lineWidth=1;g.beginPath();g.moveTo(205,296);g.quadraticCurveTo(250,288,295,296);g.stroke();
   const z=K.ara(1,1.25,t,0,17);g.save();K.kamera(g,0,17,t,1,1.12,330,300);
   K.kisi(g,360,300,2.4,'#8e2a2a',{bas:'kavuk',sorguc:'#e8c877',t,sakal:'#2a1a10',kusak:'#e8c877',yon:-1});
   g.restore();K.vinyet(g,.6);K.baslik(g,'FATİH SULTAN MEHMED','Edirne · 1451',t,.8,4.3)}},
 fth_hisar:{sure:13,
  altyazi:[[0,4.5,'Nisan 1452. Boğaz\'ın Avrupa yakasında binlerce usta çalışıyor.'],[4.5,9,'Dört ayda üç büyük kule yükseldi.'],[9,13,'Rumeli Hisarı. Bizans ona <b>Boğazkesen</b> dedi.']],
  ciz(g,t,K){K.gok(g,['#6f9cc0','#c9d6d6','#e8dcb8']);K.gunes(g,110,80,22,'#fff7e0',.25);
   K.sirt(g,170,40,'#7f8f6a',3);K.su(g,210,400,'#4f7f90','#2f5f74',t);
   K.sirt(g,215,18,'#6a7a58',8,0,.5);
   const yuk=K.ara(20,95,t,1,10);
   g.fillStyle='#8a7a5e';g.beginPath();g.moveTo(160,330);g.lineTo(220,260);g.lineTo(470,250);g.lineTo(560,330);g.fill();
   for(const [x,k] of [[250,1],[380,1.15],[470,.9]]){const h=yuk*k;g.fillStyle='#c8b892';g.fillRect(x-24,260-h,48,h+10);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(x+8,260-h,16,h+10);
     for(let xx=x-24;xx<x+24;xx+=9)g.fillRect(xx,260-h-6,5,6);if(t>10){g.fillStyle='#7a3a2a';g.beginPath();g.moveTo(x-26,260-h-6);g.lineTo(x,260-h-34);g.lineTo(x+26,260-h-6);g.fill()}}
   g.fillStyle='#b8a882';g.fillRect(250,250,220,16);
   for(let i=0;i<14;i++)K.piyade(g,180+i*26,330,.9,'#7a5a3a',t*4+i,{dur:i%3===0});
   K.gemi(g,K.ara(700,520,t,0,13),330,1,'#e8e0cc',t,{flama:'#9a2a24'});
   K.vinyet(g,.45)}},
 fth_gemiler:{sure:16,
  altyazi:[[0,4,'22 Nisan 1453 gecesi. Galata\'nın arkasındaki tepeler.'],[4,9,'Yağlanmış kütüklerden bir yol. Öküzler ve yüzlerce asker halatlara asılıyor.'],[9,13,'Yelkenleri açık gemiler tepeyi aşıp aşağı kayıyor.'],[13,16,'Sabah savunucular, zincirin içinde, Haliç\'te Osmanlı donanmasını gördü.']],
  ciz(g,t,K){K.gok(g,['#070a1a','#141a36','#2a2a44']);K.yildizlar(g,90,4);K.hilalAy(g,90,60,14);
   K.sirt(g,360,10,'#0e1222',2);
   // tepe
   g.fillStyle='#1c1a26';g.beginPath();g.moveTo(0,400);g.lineTo(0,300);g.quadraticCurveTo(300,90,640,330);g.lineTo(640,400);g.fill();
   g.strokeStyle='#5a4028';g.lineWidth=3;g.beginPath();g.moveTo(-10,312);g.quadraticCurveTo(300,104,650,342);g.stroke();
   for(let i=0;i<22;i++){const k=i/21,x=k*640,y=(1-k)*(1-k)*312+2*(1-k)*k*104+k*k*342;g.fillStyle='#4a321e';g.fillRect(x-2,y-1,4,4)}
   const yol=k=>({x:-10+k*660,y:(1-k)*(1-k)*312+2*(1-k)*k*104+k*k*342});
   for(let j=0;j<2;j++){const k=((t*.045)+j*.42)%1.05;if(k>1)continue;const p=yol(k),p2=yol(Math.min(1,k+.01));const a=Math.atan2(p2.y-p.y,p2.x-p.x);
     g.save();g.translate(p.x,p.y-8);g.rotate(a);K.gemi(g,0,0,2.1,'#e6dcc2',t,{kurek:false,fener:true,flama:'#9a2a24'});g.restore();
     for(let q=1;q<=4;q++){const pp=yol(Math.min(1,k+q*.03));K.isik(g,pp.x,pp.y-14,30,'255,170,80',.35);K.piyade(g,pp.x,pp.y,.9,'#5a3a2a',t*6+q,{});}}
   for(let i=0;i<9;i++){const k=(i/9+t*.01)%1,p=yol(k);g.fillStyle='#ffb35a';g.beginPath();g.arc(p.x,p.y-24,2.2,0,7);g.fill();K.isik(g,p.x,p.y-24,26,'255,170,80',.4)}
   K.vinyet(g,.7)}},
 fth_fetih:{sure:16,ses:[[1,'boru'],[11,'zafer']],
  altyazi:[[0,4.5,'29 Mayıs 1453, şafak. Topkapı\'da surlar aşıldı.'],[4.5,9,'Sancaklar surlara dikildi. Şehrin direnişi sona erdi.'],[9,13,'Öğleden sonra yirmi bir yaşındaki Sultan şehre girdi.'],[13,16,'Artık ona <b>Fatih</b> diyorlar.']],
  ciz(g,t,K){K.gok(g,['#4a3a5a','#d07a5a','#f4c48a']);K.gunes(g,500,250,34,'#ffe0a8',.5);
   K.sehir(g,200,640,250,'#5a3a4a',21,{kubbe:[[420,60,36]],minare:[]});
   K.sur(g,-10,650,300,70,'#8a7a6a',{kuleler:[60,200,460,600],gedik:[290,380]});
   K.duman(g,330,240,(t%6)+1,1.4,3);K.duman(g,180,230,((t+3)%6)+1,1,5);
   const h=K.ara(0,1,t,3,6);if(h>0)K.sancak(g,330,250,90*h,'#9a2a24',t,{});K.sancak(g,210,232,70,'#9a2a24',t+1,{});
   K.zemin(g,300,'#5a4632','#2a1e12');
   const x=K.ara(-80,240,t,8.5,15);K.atli(g,x,360,2,'#f4efe2',t*5,{bas:'kavuk',beyaz:true,at:'#e9e2d2'});
   K.kalabalik(g,{x0:x-260,y:352,n:7,dx:34,tur:'piyade',c:'#9a2a24',s:1.2,faz:t*6,satir:2,o:{bas:'bork',tufek:true}});
   K.vinyet(g,.55)}},
 fth_belgrad:{sure:13,
  altyazi:[[0,4.5,'Temmuz 1456. Tuna üzerinde gece.'],[4.5,9,'Hunyadi\'nin gemileri nehri kapatan Osmanlı filosuna saldırdı.'],[9,13,'Yanan gemilerin ışığında yardım kuvveti kaleye giriyor.']],
  ciz(g,t,K){K.gok(g,['#06080f','#141c2c','#2a2430']);K.yildizlar(g,60,13,.6);
   K.sirt(g,170,40,'#121620',9);g.fillStyle='#1a1a24';g.fillRect(380,120,200,90);K.sur(g,380,580,210,60,'#24222c',{kuleler:[400,480,560]});
   K.su(g,210,400,'#1a2a38','#0a141e',t,'rgba(255,170,90,.25)');
   for(const [x,y,s] of [[150,300,1.3],[300,330,1.5],[460,290,1.1]]){K.gemi(g,x,y,s,'#3a2a20',t,{kurek:false,yelken:true,flama:'#9a2a24'});K.ates(g,x,y-20*s,1.6*s,t+x);K.isik(g,x,y,120,'255,120,40',.35)}
   K.gemi(g,K.ara(-80,260,t,2,12),370,1.3,'#d8d2c0',t,{flama:'#2f4f7a'});
   K.vinyet(g,.7)}},
 fth_son:{sure:13,
  altyazi:[[0,4.5,'Mayıs 1481. Sultan yine sefere çıktı.'],[4.5,9,'Gebze yakınlarında, Hünkâr Çayırı\'nda hastalandı ve öldü.'],[9,13,'Fethettiği şehre döndü; yaptırdığı caminin yanında yatıyor.']],
  ciz(g,t,K){K.gok(g,['#1e1430','#8a3a4a','#f09a5a']);K.gunes(g,320,260,40,'#ffd090',.5);K.su(g,250,400,'#3a3048','#1a1424',t,'rgba(255,190,120,.3)');
   K.sehir(g,60,600,250,'#1a1220',33,{kubbe:[[320,58,44],[170,34,22],[480,34,22]],minare:[[262,110],[378,110],[130,70],[520,70]]});
   K.gemi(g,K.ara(100,180,t,0,13),320,1,'#2a1e20',t,{kurek:false,flama:'#9a2a24'});
   K.vinyet(g,.65)}}
});
