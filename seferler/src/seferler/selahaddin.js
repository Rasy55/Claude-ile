/* ---------- Sefer: Selahaddin Eyyubi (1187–1193) ----------
   Kaynaklar: Hıttin (Ernoul, De Expugnatione, İbnü'l-Esir aktarımları; worldhistory.org, Wikipedia),
   Kudüs 1187 (Wikipedia; Fordham Medieval Sourcebook), Arsuf 1191 (Wikipedia; Ambroise aktarımları).
   Ordu sayıları tartışmalıdır, verilmez. Fidye miktarları kaynaklarda farklıdır, verilmez. */
SEFERLER.push({
 id:'selahaddin',ad:'Selahaddin Eyyubi',adIn:"Selahaddin'in",unvan:'Sultan',yillar:'1187–1193',kapak:'kale',sonGorsel:'saray',
 alt:"Hıttin'den Kudüs'e, oradan Arslan Yürekli Richard'la çetin bir kıyı savaşına.",
 acilis:'sel_acilis',
 harita:{sinir:[30.5,39.5,29.5,36.6],baslangic:[36.29,33.51],
  sehirler:[['Şam',36.29,33.51],['Kahire',31.24,30.04],['Kudüs',35.23,31.78],['Akka',35.07,32.92],['Taberiye',35.53,32.79],['Sur',35.2,33.27],['Yafa',34.75,32.05],['Askalan',34.57,31.67],['Halep',37.16,36.2],['Kerek',35.7,31.18]],
  bolgeler:[['EYYUBİLER',37.6,32.2],['KUDÜS KRALLIĞI',33.6,32.6],['MISIR',31.4,29.9]]},
 sonTarihte:"Selahaddin, Yafa (Remle) Antlaşması'ndan birkaç ay sonra, Mart 1193'te Şam'da öldü ve Emevi Camii'nin yanındaki türbesine gömüldü. Kudüs onun döneminden sonra da yüzyıllarca Müslümanların elinde kaldı; yalnız 1229–1244 arasında antlaşmayla yeniden haçlılara geçti.",
 bolumler:[
 {id:'hittin',yil:'Temmuz 1187',yer:'Hıttin',baslik:'Susuz Tepeler',harita:[35.45,32.8],yol:[[36.0,33.0]],sahne:'ova',
  ozet:'Selahaddin Kudüs Krallığı\'nın ordusunu Celile\'nin kurak tepelerine çekmek istiyor.',
  adimlar:[
   {tip:'sayfa',metin:`1187 yazı. Mısır ve Suriye'yi tek elde birleştiren Sultan Selahaddin, ordusunu Celile'ye soktu. Kudüs Kralı Guy de Lusignan da krallığın bütün ordusunu Saffuriye pınarlarında topladı.`},
   {tip:'karar',soru:'Haçlı ordusu pınarların başında, güvende bekliyor. Onları nasıl yerinden oynatırsın?',
    secenekler:[
     {ad:'Taberiye\'yi kuşat: kale yardım isteyince ordu susuz ovaya çıksın',acik:'Taberiye ile Saffuriye arasında yaz sıcağında su yok.',etki:{moral:5},bayrak:'cek',tarih:1,sonuc:'Taberiye kuşatıldı. Kalede kalan kontesin yardım çağrısı Kral Guy\'a ulaştı; haçlı ordusu yola çıktı.'},
     {ad:'Onlar gelene kadar bekle',acik:'Pınarların başındaki dinlenmiş bir orduyla savaşmak zorunda kalabilirsin.',etki:{},sonuc:'Günler geçiyor. Haçlı ordusu suyun başında dinleniyor.'}],
    tarihte:'Selahaddin Taberiye\'yi kuşattı. Trablus Kontu Raymond beklemeyi öğütlese de Kral Guy, Taberiye\'ye yardım için ordusunu 3 Temmuz\'da susuz araziye sürdü.'},
   {tip:'karar',soru:'Haçlı ordusu yolda. Su kaynaklarına giden yolu nasıl kullanırsın?',
    secenekler:[
     {ad:'Göle ve pınarlara giden yolu kes, gece boyunca taciz et',acik:'Susuz ve uykusuz bir ordu sabaha bitkin çıkar.',etki:{},bayrak:'su',tarih:1,sonuc:'Haçlılar Hıttin\'in kuru sırtlarında susuz geceledi. Bütün gece okçular ve davullar onları uyutmadı.'},
     {ad:'Ordunu dinlendir, sabah meydan savaşına gir',acik:'Senin askerin taze olur.',etki:{moral:10},sonuc:'Ordu geceyi dinlenerek geçirdi.'}],
    tarihte:'Selahaddin haçlıları Taberiye Gölü\'ne ve pınarlara ulaştırmadı. Ordu Hıttin yakınında susuz kamp kurmak zorunda kaldı ve gece boyunca taciz edildi.'},
   {tip:'karar',soru:'Sabah rüzgâr haçlıların üstüne esiyor. Ovada kupkuru otlar var.',
    secenekler:[
     {ad:'Otları tutuştur, duman düşmanın üstüne gitsin',acik:'Duman görüşü kapatır, susuzluğu artırır.',etki:{},bayrak:'yangin',tarih:1,sonuc:'Kuru otlar tutuştu. Rüzgâr dumanı haçlı saflarının üstüne sürdü.'},
     {ad:'Ateşe gerek yok, oklarla vur',acik:'Duman senin okçularının da görüşünü bozabilir.',etki:{},sonuc:'Okçular saf saf dizildi.'}],
    tarihte:'Hem Frank hem Müslüman kaynakları, savaş sırasında kuru otların ateşe verildiğini ve dumanın haçlıları boğduğunu anlatır.'},
   {tip:'sahne',id:'sel_hittin'},
   {tip:'savas',id:'hittin'},
   {tip:'sayfa',metin:`Kral Guy esir alındı. Selahaddin ona su ikram etti. Kudüs Krallığı'nın ordusu artık yoktu; Akka, Yafa ve Askalan birbiri ardına teslim oldu.`}
  ]},
 {id:'kudus',yil:'Eylül–Ekim 1187',yer:'Kudüs',baslik:'Kudüs Kuşatması',harita:[35.23,31.78],yol:[[35.07,32.92],[34.57,31.67]],sahne:'kale',
  ozet:'Kudüs\'ü İbelinli Balian savunuyor. Şehirde asker az, sığınan halk çok.',
  adimlar:[
   {tip:'sayfa',metin:`20 Eylül 1187. Selahaddin Kudüs önüne geldi. Savunmayı, Hıttin'den kurtulan İbelinli Balian üstlenmişti; şehrin surlarında birkaç şövalye, silah verilmiş kasabalılar ve kadın-çocuk binlerce sığınan vardı.`},
   {tip:'karar',soru:'Batı surlarına yaptığın saldırılar, kapılardan çıkan baskınlarla geri püskürtüldü. Ne yaparsın?',
    secenekler:[
     {ad:'Ordugâhı Zeytin Dağı tarafına taşı, lağımcıları surun altına sok',acik:'Orada çıkış yapılacak büyük bir kapı yok.',etki:{},bayrak:'zeytin',tarih:1,sonuc:'Ordu doğuya geçti. Lağımcılar surun temeline girdi.'},
     {ad:'Batıdan saldırmayı sürdür',acik:'Davut Kulesi\'nin önü geniş, ama savunma güçlü.',etki:{moral:5},sonuc:'Saldırı batıda sürüyor.'}],
    tarihte:'Selahaddin altı gün batıdan saldırdıktan sonra ordugâhını, çıkış yapılabilecek büyük bir kapının olmadığı Zeytin Dağı tarafına taşıdı. 29 Eylül\'de lağımlanan surun bir bölümü çöktü.'},
   {tip:'sahne',id:'sel_kudus'},
   {tip:'savas',id:'kudus'},
   {tip:'karar',soru:'Balian şehri teslim etmeyi teklif ediyor. Koşulların ne olacak?',
    secenekler:[
     {ad:'Fidyesini ödeyen herkes serbestçe çıkıp gitsin',acik:'Kan dökülmez; ödeyemeyenler için ayrıca pazarlık edilir.',etki:{sohret:15,hazine:10},tarih:1,sonuc:'Halka şehirden çıkmak için kırk gün süre verildi.'},
     {ad:'Kayıtsız şartsız teslim iste',acik:'Balian, kabul edilmezse şehri yıkmakla tehdit ediyor.',etki:{sohret:-10},sonuc:'Pazarlık uzadı, şehrin içinde gerginlik büyüdü.'}],
    tarihte:'2 Ekim 1187\'de Balian şehri teslim etti. Halkın fidye ödeyerek çıkmasına izin verildi. Balian yoksullar için toplu bir ödeme pazarlığı yaptı; fidyesini ödeyemeyenlerin bir kısmı ise tutsak düştü.'}
  ]},
 {id:'arsuf',yil:'7 Eylül 1191',yer:'Arsuf',baslik:'Arslan Yürekli',harita:[34.81,32.2],yol:[[35.07,32.92]],sahne:'ova',
  ozet:'Avrupa\'dan Üçüncü Haçlı Seferi geldi. İngiltere Kralı Richard, Akka\'yı alıp kıyıdan Yafa\'ya yürüyor.',
  adimlar:[
   {tip:'sayfa',metin:`Kudüs'ün düşüşü Avrupa'yı ayağa kaldırdı. 1191'de Akka haçlıların eline geçti. İngiltere Kralı I. Richard ordusunu kıyı boyunca, sağ kanadını denize dayayarak güneye, Yafa'ya yürütüyor.`},
   {tip:'karar',soru:'Haçlı kolu sıkı düzende yürüyor. Nereye yüklenirsin?',
    secenekler:[
     {ad:'Kolun arkasına, Hastaneci şövalyelerin üstüne',acik:'Arka muhafız yorulursa kol kopar.',etki:{},bayrak:'arka',tarih:1,sonuc:'Atlı okçular kolun arkasına yöneldi.'},
     {ad:'Kolun başına, Tapınakçıların önünü kes',acik:'Kol durursa arkası sıkışır.',etki:{},sonuc:'Ordu kolun önüne doğru akıyor.'}],
    tarihte:'Kaynaklara göre Selahaddin baskısını en çok kolun arkasına, Hastaneci şövalyelere yoğunlaştırdı.'},
   {tip:'savas',id:'arsuf',yenilgiyeIzin:true},
   {tip:'sayfa',metin:`Arsuf'tan sonra Richard Yafa'ya ulaştı ama Kudüs'ü kuşatmayı göze alamadı. Eylül 1192'de iki hükümdar Yafa'da (Remle) barış yaptı: kıyı haçlılarda, Kudüs Selahaddin'de kaldı; Hristiyan hacıların şehre girmesine izin verildi.`},
   {tip:'sahne',id:'sel_son'}
  ]}
 ]
});

Object.assign(SAVAS,{
 hittin:{ad:'Hıttin Savaşı',yil:'4 Temmuz 1187',hedef:'komutan',renk:['#2a6a4a','#8a2a2a'],deployY:560,
  testS:{moral:10,bayrak:{cek:true,su:true,yangin:true}},
  arazi:{zemin:'#c0a868',tepeler:[[220,170,70],[380,170,70]],bolgeler:[{tur:'orman',x:60,y:640,rx:40,ry:60,pusu:1},{tur:'orman',x:540,y:640,rx:40,ry:60,pusu:1}]},
  engeller:[{x:0,y:870,w:600,h:30,tur:'su'}],
  oneriPlan:'yipratma',
  hedefMetin:'Kral Guy\'ı esir al (birliğini boz). Selahaddin\'in birliği bozulursa kaybedersin.',
  komutanMetin:'Kral Guy esir alındı! Kudüs Krallığı\'nın ordusu dağıldı.',
  ipucu:['Haçlı şövalyeleri hücumda çok güçlü: atlı okçularınla onları yorup kovalamaya çek.','Göl senin arkanda: haçlılar suya ulaşmak için üstüne yürüyecek.','Kral, Hıttin\'in iki tepesinin arasında. Kanatlar çözülünce yalnız kalır.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,790,800,{ad:'Selahaddin ve Halka Muhafızları',kisa:'Selahaddin',komutan:true});
   p('atliOkcu',90,620,800);p('atliOkcu',510,620,800);p('atliOkcu',200,600,700,{ad:'Türkmen Okçuları',kisa:'Türkmen'});p('atliOkcu',400,600,700,{ad:'Türkmen Okçuları',kisa:'Türkmen'});
   p('gulam',160,700,800,{ad:'Takiyüddin\'in Memlükleri',kisa:'Takiyüddin'});p('gulam',440,700,800,{ad:'Gökbörü\'nün Atlıları',kisa:'Gökbörü'});
   p('piyade',300,660,900,{ad:'Piyade',kisa:'Piyade'});p('okcu',300,620,600);
   const su=S.bayrak.su,ya=S.bayrak.yangin,m=15+(su?-18:0)+(ya?-6:0)+(S.bayrak.cek?-6:0);
   e('sovalye',150,300,700,{ad:'Raymond\'un Şövalyeleri',kisa:'Raymond',ai:'saldirgan',moral:m+10});
   e('sovalye',450,300,700,{ad:'Tapınak Şövalyeleri',kisa:'Tapınakçı',ai:'saldirgan',moral:m+20});
   e('sovalye',300,260,600,{ad:'Hastaneci Şövalyeler',kisa:'Hastaneci',ai:'firsatci',moral:m+20});
   e('piyade',220,330,1100,{ad:'Haçlı Piyadesi',kisa:'Piyade',ai:'ilerle',moral:m});e('piyade',380,330,1100,{ad:'Haçlı Piyadesi',kisa:'Piyade',ai:'ilerle',moral:m});
   e('okcu',300,330,600,{ad:'Arbaletçiler',kisa:'Arbalet',ai:'okcu',moral:m});e('piyade',300,380,1000,{ad:'Haçlı Piyadesi',kisa:'Piyade',ai:'ilerle',moral:m});e('sovalye',520,250,600,{ad:'Kudüs Baronları',kisa:'Baronlar',ai:'saldirgan',moral:m+10});e('frank',100,230,500,{ad:'Turkopol Atlıları',kisa:'Turkopol',ai:'firsatci',moral:m});
   e('sovalye',300,160,600,{ad:'Kral Guy ve Muhafızları',kisa:'Kral Guy',komutan:true,ai:'muhafiz',moral:m+20});
   if(ya)B.sc=Object.assign(Object.create(B.sc),{arazi:Object.assign({},B.sc.arazi,{sis:190})});
  },
  saldiriT:30,ilerleme:380,
  etkiler:(S,b)=>[b.cek&&'Haçlılar Saffuriye\'den susuz yola çıktı',b.su?'Göle giden yol kesik: haçlılar susuz ve uykusuz':'Haçlılar sabah suya ulaştı',b.yangin&&'Kuru otlar yanıyor: duman haçlıların üstünde'].filter(Boolean),
  olaylar:[{kos:B=>B.t>4,yap:B=>mesaj('Haçlılar göle ulaşmak için yokuştan iniyor!')},
   {kos:B=>B.t>45,yap:B=>{const r=B.birlikler.find(u=>u.taraf===1&&u.kisa==='Raymond'&&u.durum==='ok');if(r){r.ai='cekil';r.moral=Math.max(r.moral,40);mesaj('Kont Raymond\'un şövalyeleri saflarını yarıp savaş alanından çıkıyor!')}}}],
  tarihte:'Susuzluk, sıcak ve duman haçlı ordusunu çözdü. Kont Raymond\'un birliği safları yarıp kaçtı; geri kalanlar Hıttin tepelerine sıkıştı. Kral Guy esir düştü. Selahaddin Reynald de Châtillon\'u kendi eliyle öldürdü.'},

 kudus:{ad:'Kudüs Kuşatması',yil:'Eylül 1187',hedef:'komutan',renk:['#2a6a4a','#8a2a2a'],deployY:600,
  testS:{moral:10,bayrak:{zeytin:true}},
  arazi:{zemin:'#c9b88c',kale:true,tepeler:[[480,720,70]]},
  duvar:{y:300,parcalar:[[0,120,1300],[120,240,1300],[240,360,950,1],[360,480,1300],[480,600,1300]]},
  oneriPlan:'savunma',
  hedefMetin:'Surda gedik aç ve Balian\'ın birliğini boz. Selahaddin\'in birliği bozulursa kaybedersin.',
  komutanMetin:'Balian teslim olmayı kabul etti. Kudüs açıldı!',
  ipucu:['Mancınıklar menzildeki sur parçasını kendiliğinden döver.','Kapıdan çıkan baskınlar kuşatma makinelerine yönelir: onları koru.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const z=S.bayrak.zeytin;
   if(z){const q=B.duvar.parcalar[3];q.hp=q.max=650}
   p('hassa',300,830,700,{ad:'Selahaddin ve Halka Muhafızları',kisa:'Selahaddin',komutan:true});
   p('mancinik',200,700,150,{ad:'Mancınık',kisa:'Mancınık'});p('mancinik',400,700,150,{ad:'Mancınık',kisa:'Mancınık'});
   p('piyade',250,640,1000,{ad:'Lağımcılar ve Piyade',kisa:'Lağımcı'});p('piyade',400,640,1000);p('okcu',300,680,700);p('gulam',100,720,800);p('gulam',500,720,800);
   const ek=z?0:20;
   e('okcu',120,280,500,{ad:'Surdaki Arbaletçiler',kisa:'Arbalet',ai:'tut',moral:20+ek});e('okcu',420,280,500,{ad:'Surdaki Arbaletçiler',kisa:'Arbalet',ai:'tut',moral:20+ek});
   e('koylu',200,230,900,{ad:'Silahlandırılmış Kasabalılar',kisa:'Kasabalı',ai:'tut',moral:30+ek});e('koylu',400,230,900,{ad:'Silahlandırılmış Kasabalılar',kisa:'Kasabalı',ai:'tut',moral:30+ek});
   e('sovalye',300,200,500,{ad:'Son Şövalyeler',kisa:'Şövalye',ai:'firsatci',moral:30+ek});e('piyade',150,200,800,{ad:'Kentli Piyade',kisa:'Kentli',ai:'tut',moral:30+ek});e('piyade',450,200,800,{ad:'Kentli Piyade',kisa:'Kentli',ai:'tut',moral:30+ek});
   e('piyade',300,140,600,{ad:'İbelinli Balian',kisa:'Balian',komutan:true,ai:'tut',moral:40+ek});
  },
  saldiriT:40,
  etkiler:(S,b)=>[b.zeytin?'Zeytin Dağı tarafı: lağımlanan sur parçası zayıf, çıkış kapısı yok':'Batı surları: savunucular baskın yapıyor'],
  olaylar:[{kos:B=>B.duvar.parcalar.some(s=>s.hp<=0),yap:B=>mesaj('Lağımlanan sur çöktü!')},
   {kos:(B,S)=>!S.bayrak.zeytin&&B.t>30,yap:B=>{takviye(1,'sovalye',300,330,300,{ad:'Kapıdan Baskın',kisa:'Baskın',ai:'saldirgan',moral:40});mesaj('Kapıdan şövalyeler baskına çıktı!')}}],
  tarihte:'29 Eylül\'de lağımlanan sur çöktü. Balian pazarlık için Selahaddin\'e geldi; 2 Ekim 1187\'de şehir teslim edildi.'},

 arsuf:{ad:'Arsuf Savaşı',yil:'7 Eylül 1191',hedef:'komutan',renk:['#2a6a4a','#8a2a2a'],deployY:300,
  testS:{moral:10,bayrak:{arka:true}},
  arazi:{zemin:'#b8ac70',bolgeler:[{tur:'orman',x:520,y:520,rx:70,ry:110,pusu:1}]},
  engeller:[{x:0,y:0,w:70,h:900,tur:'su'}],
  oneriPlan:'yipratma',
  hedefMetin:'Haçlı kolunu Yafa\'ya ulaşmadan dağıt ya da Richard\'ın birliğini boz. Kolun yarısı alanın altından düzenli çıkarsa kaybedersin.',
  komutanMetin:'Arslan Yürekli Richard\'ın birliği dağıldı!',
  ipucu:['Haçlı kolu deniz kıyısında, güneye (aşağı) yürüyor. Piyade kalkanları okları karşılıyor.','Atlı okçularla kolu taciz et ama şövalyelere yakalanma: bir anda dönüp hücum edebilirler.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',500,250,700,{ad:'Selahaddin ve Halka Muhafızları',kisa:'Selahaddin',komutan:true});
   p('atliOkcu',420,180,800);p('atliOkcu',420,420,800);p('atliOkcu',400,620,700,{ad:'Türkmen Okçuları',kisa:'Türkmen'});p('atliOkcu',400,80,700,{ad:'Bedevi Atlıları',kisa:'Bedevi'});
   p('gulam',520,360,800,{ad:'Memlükler',kisa:'Memlük'});p('gulam',520,560,700,{ad:'Memlükler',kisa:'Memlük'});
   p('piyade',460,500,800,{ad:'Sudanlı Okçu-Piyade',kisa:'Piyade'});
   const arka=S.bayrak.arka;
   const kol=[['sovalye','Tapınak Şövalyeleri','Tapınakçı',600],['piyade','Haçlı Piyadesi','Piyade',900],['sovalye','Breton ve Anjou Şövalyeleri','Şövalye',600],['okcu','Arbaletçiler','Arbalet',600],['piyade','Haçlı Piyadesi','Piyade',900],['sovalye','Fransız Şövalyeleri','Fransız',600],['sovalye','Hastaneci Şövalyeler','Hastaneci',700]];
   kol.forEach(([t,ad,k,m],i)=>{const u=e(t,170,380-i*75,m,{ad,kisa:k,ai:'kol',moral:(i===6&&arka?0:25)});u.yavas=.42});
   const r=e('sovalye',170,40,600,{ad:'Kral Richard ve Muhafızları',kisa:'Richard',komutan:true,ai:'kol',moral:40});r.yavas=.42;
  },
  etkiler:(S,b)=>[b.arka?'Baskı kolun arkasında: Hastaneciler yoruluyor':'Baskı kolun başında'],
  olaylar:[{kos:B=>B.t>3,yap:B=>mesaj('Haçlı kolu sıkı düzende kıyıdan güneye yürüyor.')},
   {kos:B=>B.t>60,yap:B=>{let n=0;for(const u of B.birlikler)if(u.taraf===1&&u.durum==='ok'&&T[u.t].atli&&!u.komutan){u.ai='saldirgan';u.yavas=1;u.moral=Math.max(u.moral,60);n++}if(n){mesaj('Hastaneciler emir beklemeden hücuma kalktı! Richard bütün şövalyeleri ardından salıyor!');sfx('boru')}}}],
  tarihte:'Selahaddin\'in atlıları haçlı kolunu saatlerce taciz etti. Hastaneci şövalyeler sonunda emir beklemeden hücuma kalktı; Richard bütün şövalyelerini arkalarından saldı. Eyyubi ordusu geri çekildi ama dağılmadı. Üç gün sonra haçlılar Yafa\'ya ulaştı.'}
});

/* ---------- Ara sahneler ---------- */
Object.assign(SAHNELER,{
 sel_acilis:{sure:15,ses:[[.6,'boru']],
  altyazi:[[0,5,'1187. Kahire\'den Şam\'a, Mısır ve Suriye tek bir sultanın elinde.'],[5,10,'Kürt asıllı bir komutanın oğlu: Yusuf, lakabıyla Selahaddin.'],[10,15,'Hedefi, seksen sekiz yıldır haçlıların elindeki Kudüs.']],
  ciz(g,t,K){K.gok(g,['#e8a868','#f4cc90','#f8e4b8']);K.gunes(g,480,110,30,'#fff4d0',.4);K.sirt(g,230,30,'#c09a60',121);
   K.sehir(g,0,640,250,'#8a6a40',6,{kule:[[140,70],[420,90]]});_kubbe(g,300,200,40,'#3a7a5a');g.fillStyle='#8a6a40';g.fillRect(256,200,88,50);
   K.zemin(g,250,'#c8a868','#9a7a48');
   const x=K.ara(-60,300,t,0,10);for(let i=0;i<5;i++)K.atli(g,x-i*52,320+(i%2)*10,1.5,'#2a6a4a',t*5+i,{bas:'sarik',mizrak:true,kos:t<10,at:'#4a3020'});
   K.sancak(g,x+30,270,'#e8c040',t);
   K.vinyet(g,.45);K.baslik(g,'SELAHADDİN EYYUBİ','Kahire · Şam · 1187',t,10,14.5)}},
 sel_hittin:{sure:13,ses:[[6,'boru']],
  altyazi:[[0,4.5,'Hıttin. Temmuz güneşi, kuru otlar, iki yanık tepe.'],[4.5,9,'Haçlılar bütün gece susuz kaldı. Sabah rüzgâr dumanı üstlerine sürdü.'],[9,13,'Uzakta Taberiye Gölü parlıyor. Ama yolu Selahaddin\'in atlıları tutuyor.']],
  ciz(g,t,K){K.gok(g,['#d89858','#ecbc80','#f4d8a8']);K.gunes(g,320,60,34,'#fff8d0',.5);
   g.fillStyle='#8a6a40';g.beginPath();g.moveTo(120,250);g.quadraticCurveTo(220,120,300,230);g.quadraticCurveTo(380,110,500,250);g.fill();
   K.su(g,250,272,'#4a8aa0','#2a6a80',t);K.zemin(g,272,'#c0a060','#907040');
   K.kalabalik(g,{x0:200,y:240,n:7,dx:30,tur:'piyade',c:'#8a2a2a',s:1,faz:0,o:{dur:true,kalkan:'#ddd',bas:'migfer'}});
   for(let i=0;i<9;i++){const x=40+i*70;K.ates(g,x,330+(i%2)*14,1.6,t+i)}
   for(let i=0;i<5;i++)K.duman(g,80+i*120,300-i%2*20,t*.5+1.5+i*.4,2.8,11+i);
   g.fillStyle=`rgba(120,90,60,${K.ara(.05,.3,t,2,9)})`;g.fillRect(0,0,640,400);
   const x=K.ara(-80,120,t,8,13);for(let i=0;i<3;i++)K.atli(g,x-i*50,350,1.4,'#2a6a4a',t*6+i,{bas:'sarik',kos:true,at:'#4a3020'});
   K.vinyet(g,.5)}},
 sel_kudus:{sure:13,
  altyazi:[[0,4.5,'Kudüs, Eylül 1187. Surların ardında binlerce sığınan.'],[4.5,9,'Lağımcılar Zeytin Dağı tarafında surun temeline girdi.'],[9,13,'29 Eylül\'de sur çöktü. Balian pazarlığa çıktı.']],
  ciz(g,t,K){K.gok(g,['#7a9ac0','#c0d0d8','#eee0c0']);K.sirt(g,240,30,'#a89870',131);
   K.sehir(g,120,560,190,'#c8b890',7,{kule:[[200,40],[470,30]]});_kubbe(g,330,175,34,'#d4a83a');g.fillStyle='#6a8aa0';g.fillRect(296,175,68,26);
   K.sur(g,80,600,240,40,'#c4b08a',{kuleler:[120,260,420,560]});
   if(t>9){g.fillStyle='#4a3a2a';g.beginPath();g.moveTo(380,240);g.lineTo(400,280);g.lineTo(430,280);g.lineTo(440,240);g.fill();K.duman(g,410,250,t-9,1.6,13)}
   K.zemin(g,290,'#b8a070','#8a7450');
   for(const x of [140,470])K.cadir(g,x,300,1,'#2a6a4a');
   K.kalabalik(g,{x0:220,y:330,n:6,dx:36,tur:'piyade',c:'#2a6a4a',s:1.1,faz:t,o:{dur:true,bas:'sarik'}});
   K.vinyet(g,.45)}},
 sel_son:{sure:12,
  altyazi:[[0,5,'Eylül 1192: Yafa\'da barış. Kudüs Selahaddin\'de, kıyı haçlılarda kaldı.'],[5,12,'Mart 1193. Selahaddin Şam\'da öldü. Biyografisini yazan Bahaeddin\'e göre geride neredeyse hiç para bırakmamıştı.']],
  ciz(g,t,K){K.gok(g,['#1a1830','#3a2a48','#8a5a4a']);K.yildizlar(g,90,141);K.hilalAy(g,500,70,14);
   K.sehir(g,0,640,290,'#20182a',8,{kule:[[180,110],[420,100]]});_kubbe(g,320,240,44,'#2a3a40');g.fillStyle='#20182a';g.fillRect(270,240,100,50);
   K.zemin(g,290,'#1a1420','#0c0a10');K.isik(g,320,280,110,'255,180,110',.2);K.ates(g,320,292,.6,t);
   K.vinyet(g,.6)}}
});
