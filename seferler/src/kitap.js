/* ---------- Tarih kitapçığı ----------
   Her sefer için kısa kartlar. bolum: kartın açıldığı bölüm (0'dan). Yalnız kaynaklarda yerleşik bilgiler;
   tartışmalı olanlar "rivayete göre / kaynaklar ayrılır" diye yazılır. Yeni sefer eklerken buraya da kart ekle. */
const KITAP={
 alparslan:[
  {ad:'Alparslan',tur:'kişi',bolum:0,metin:'Büyük Selçuklu sultanı (1063–1072). Çağrı Bey\'in oğlu, Tuğrul Bey\'in yeğeni. 1072\'de Maveraünnehir seferinde, huzuruna getirilen bir esirin saldırısıyla yaralanıp öldü; Merv\'e gömüldü.'},
  {ad:'Nizâmülmülk',tur:'kişi',bolum:0,metin:'Alparslan\'ın ve oğlu Melikşah\'ın veziri. Kendi adıyla anılan Nizamiye medreselerini kurdurdu; devlet yönetimi üzerine Siyasetnâme\'yi yazdı. 1092\'de öldürüldü.'},
  {ad:'Atlı okçu',tur:'silah',bolum:0,metin:'Bozkır ordularının belkemiği. Kısa, güçlü kompozit yayla at sırtından ok atar; düşmanı yıpratır, sahte kaçışla peşinden sürükler, düzeni bozulunca döner.'},
  {ad:'Ani',tur:'yer',bolum:1,metin:'Bagratlı Ermeni krallığının eski başkenti; "bin bir kiliseli şehir" diye anılırdı. Alparslan 1064\'te aldı. Harabeleri bugün Kars yakınındadır ve UNESCO Dünya Mirası listesindedir.'},
  {ad:'IV. Romanos Diogenes',tur:'kişi',bolum:3,metin:'Bizans imparatoru (1068–1071). Malazgirt\'te esir düştü; Alparslan onu bir antlaşmayla serbest bıraktı. Dönüşünde tahtı kaybetti, gözlerine mil çekildi ve 1072\'de öldü.'},
  {ad:'Malazgirt Savaşı',tur:'olay',bolum:3,metin:'26 Ağustos 1071. Bizans ordusunun bir kısmı savaşa hiç girmedi; Andronikos Dukas\'ın arka saflarla çekilmesi ordunun çözülmesini hızlandırdı. Savaştan sonraki yıllarda Türkmenler Anadolu\'ya yayıldı.'}],
 fatih:[
  {ad:'II. Mehmed (Fatih)',tur:'kişi',bolum:0,metin:'1432\'de Edirne\'de doğdu, 1451\'de ikinci kez tahta çıktı. 1453\'te İstanbul\'u aldı. 1481\'de bir sefer sırasında öldü.'},
  {ad:'Rumeli Hisarı',tur:'yer',bolum:0,metin:'1452\'de Boğaz\'ın en dar yerine birkaç ayda yapıldı. Karşı kıyıdaki Anadolu Hisarı ile birlikte Karadeniz\'den gelen gemileri denetledi; o yüzden "Boğazkesen" diye de anıldı.'},
  {ad:'Büyük toplar',tur:'silah',bolum:1,metin:'Kuşatmada surları döven dev bombardların bir kısmını Orban adlı bir dökümcü yaptı; kaynaklarda Macar ya da Transilvanyalı diye geçer. Bu toplar ağırdı ve günde ancak birkaç atış yapabiliyordu.'},
  {ad:'XI. Konstantinos',tur:'kişi',bolum:1,metin:'Son Bizans imparatoru. 29 Mayıs 1453\'te şehir düşerken çarpışarak öldü.'},
  {ad:'Hunyadi Yanoş',tur:'kişi',bolum:2,metin:'Macar komutanı. 1456\'da Belgrad\'ı savunmak için gelen orduya ve haçlı gönüllülerine önderlik etti. Kuşatmadan birkaç hafta sonra ordugâhta yayılan salgında öldü.'},
  {ad:'Uzun Hasan',tur:'kişi',bolum:3,metin:'Akkoyunlu hükümdarı. 1473\'te Otlukbeli\'de Osmanlı ordusuna yenildi; bu savaşta Osmanlı topları ve tüfekleri etkili oldu.'}],
 hannibal:[
  {ad:'Hannibal Barka',tur:'kişi',bolum:0,metin:'Kartacalı komutan (MÖ 247 – MÖ 183/181). Hamilkar Barka\'nın oğlu. İkinci Pön Savaşı\'nda İtalya\'da on beş yıl kaldı. Yıllar sonra Romalılara teslim edilmemek için zehir içerek öldü.'},
  {ad:'Kartaca',tur:'yer',bolum:0,metin:'Bugünkü Tunus kenti yakınında, Fenikelilerin kurduğu deniz şehri. Batı Akdeniz\'in ticaretini Roma ile paylaşamadı; MÖ 146\'da Roma tarafından yıkıldı.'},
  {ad:'Savaş filleri',tur:'silah',bolum:0,metin:'Hannibal Alpler\'i filleriyle aştı. Fillerin çoğu yolda ve İtalya\'daki ilk kışta öldü; kaynaklar Trebia\'dan sonra çok azının kaldığını yazar.'},
  {ad:'Fabius Maximus',tur:'kişi',bolum:2,metin:'Trasimene yenilgisinden sonra Roma\'nın diktatörü oldu. Hannibal\'le meydan savaşına girmeyip onu yıpratmayı seçti; bu yüzden "Cunctator", yani "Oyalayan" lakabını aldı.'},
  {ad:'Cannae',tur:'olay',bolum:3,metin:'MÖ 216. Hannibal merkezini bilerek ince tuttu, kanatlarındaki ağır piyade ve süvariyle Roma ordusunu çevirdi. Çifte kuşatmanın en çok incelenen örneklerinden biridir.'},
  {ad:'Scipio Africanus',tur:'kişi',bolum:4,metin:'Romalı komutan. MÖ 202\'de Zama\'da saflarında koridorlar açarak Hannibal\'in fillerini boşluklardan geçirdi ve savaşı kazandı.'}],
 iskender:[
  {ad:'Büyük İskender',tur:'kişi',bolum:0,metin:'Makedonya kralı (MÖ 356–323). II. Filip\'in oğlu; gençliğinde Aristoteles\'ten ders aldı. Yirmi yaşında tahta çıktı, on bir yılda Pers İmparatorluğu\'nu yıktı.'},
  {ad:'Falanks ve sarissa',tur:'silah',bolum:0,metin:'Makedon piyadesi birkaç metre uzunluğundaki sarissa mızraklarıyla sık saflar halinde savaşırdı. Önden neredeyse aşılmazdı ama yandan ve arkadan savunmasızdı.'},
  {ad:'Hetairoi',tur:'silah',bolum:0,metin:'"Yoldaşlar" diye anılan Makedon ağır süvarisi. İskender çoğu savaşta onların başında, kama düzeninde düşman saflarındaki bir açıklığa yüklenirdi.'},
  {ad:'Bukephalas',tur:'kişi',bolum:0,metin:'İskender\'in ünlü atı. Hindistan\'daki Hydaspes savaşından sonra öldü; İskender onun adına Bukephala adlı bir şehir kurdurdu.'},
  {ad:'III. Dareios',tur:'kişi',bolum:1,metin:'Son Ahameniş Pers kralı. İssos ve Gaugamela\'da yenildi. MÖ 330\'da kaçarken kendi satrapı Bessos ve adamları tarafından öldürüldü.'},
  {ad:'İskenderiye',tur:'yer',bolum:3,metin:'İskender MÖ 331\'de Mısır kıyısında kurdu. Sonraki yüzyıllarda büyük kütüphanesi ve deniz feneriyle Akdeniz\'in en önemli bilim ve ticaret şehirlerinden biri oldu.'}],
 timur:[
  {ad:'Timur',tur:'kişi',bolum:0,metin:'1336\'da Keş yakınında doğdu, Barlas boyundandı. Bir yarası yüzünden "Aksak Timur" diye anıldı. Semerkant\'ı başkent yaptı; 1405\'te Otrar\'da öldü.'},
  {ad:'Semerkant',tur:'yer',bolum:0,metin:'Timur\'un başkenti. Bibi Hanım Camii\'ni yaptırdı; kendisi Gur-i Emir türbesine gömüldü. Seferlerinden getirdiği ustalar şehri süsledi.'},
  {ad:'Savaş filleri',tur:'silah',bolum:0,metin:'Delhi Sultanlığı\'nın ordusunda zırhlı filler vardı. Timur Hindistan\'dan dönerken fillerin bir kısmını yanında getirdi; Ankara\'da da filler kullandığı yazılır.'},
  {ad:'Yıldırım Bayezid',tur:'kişi',bolum:1,metin:'Osmanlı sultanı (1389–1402). 1396\'da Niğbolu\'da haçlı ordusunu yendi. Ankara\'da esir düştü ve 1403\'te Akşehir\'de öldü.'},
  {ad:'Stefan Lazareviç',tur:'kişi',bolum:2,metin:'Sırp prensi, Osmanlı\'nın vasalı. Ankara\'da Bayezid\'in yanında, zırhlı şövalyeleriyle sonuna dek savaştı. Aynı yıl Bizans imparatorundan despot unvanını aldı.'},
  {ad:'Fetret Devri',tur:'olay',bolum:3,metin:'Ankara\'dan sonra Bayezid\'in oğulları arasında on bir yıl süren taht kavgası (1402–1413). Sonunda Çelebi Mehmed devleti yeniden birleştirdi.'}],
 selahaddin:[
  {ad:'Selahaddin Eyyubi',tur:'kişi',bolum:0,metin:'Asıl adı Yusuf. Kürt asıllı bir komutan ailesinden geldi; Mısır\'da Fatımi devletine son verip Eyyubi hanedanını kurdu, Suriye\'yi de birleştirdi. Mart 1193\'te Şam\'da öldü.'},
  {ad:'Memlükler',tur:'silah',bolum:0,metin:'Küçük yaşta satın alınıp asker olarak yetiştirilen atlılar. Selahaddin\'in ordusunun çekirdeğini oluşturdular; zırhlı, hem ok hem mızrak kullanan bir süvariydiler.'},
  {ad:'Guy de Lusignan',tur:'kişi',bolum:0,metin:'Kraliçe Sibylla ile evliliği sayesinde Kudüs kralı oldu. Hıttin\'de esir düştü, ertesi yıl serbest bırakıldı. Daha sonra Kıbrıs\'ın efendisi oldu.'},
  {ad:'Hıttin Boynuzları',tur:'yer',bolum:0,metin:'Taberiye Gölü\'nün batısında, iki tepesi olan sönmüş bir yanardağ. Savaş bu tepelerin adıyla anılır; haçlı ordusunun son direnişi burada oldu.'},
  {ad:'İbelinli Balian',tur:'kişi',bolum:1,metin:'Hıttin\'den kurtulan Kudüs baronu. Şehrin savunmasını üstlendi; 1187\'de teslim koşullarını Selahaddin\'le pazarlık ederek belirledi.'},
  {ad:'Kudüs',tur:'yer',bolum:1,metin:'Yahudiler, Hristiyanlar ve Müslümanlar için kutsal şehir. Kubbetüs-Sahra 7. yüzyılın sonunda Emevi halifesi Abdülmelik döneminde yapıldı. 1099\'dan 1187\'ye dek haçlıların elindeydi.'},
  {ad:'I. Richard (Arslan Yürekli)',tur:'kişi',bolum:2,metin:'İngiltere kralı (1189–1199). Üçüncü Haçlı Seferi\'nin en ünlü komutanı. Dönüş yolunda Avusturya\'da tutsak edildi; 1199\'da bir kuşatmada aldığı ok yarasından öldü.'}],
 kanuni:[
  {ad:'Kanuni Sultan Süleyman',tur:'kişi',bolum:0,metin:'Yavuz Sultan Selim\'in oğlu. 1520\'de tahta çıktı, 1566\'da Zigetvar önünde öldü. Yaptırdığı kanunnameler yüzünden "Kanuni", Avrupa\'da ise "Muhteşem" diye anıldı.'},
  {ad:'Yeniçeriler',tur:'silah',bolum:0,metin:'Padişaha bağlı, maaşlı ve sürekli piyade ocağı. 16. yüzyılda tüfekleriyle Avrupa\'nın en disiplinli piyadeleri arasında sayılıyorlardı.'},
  {ad:'Hastaneci Şövalyeler',tur:'silah',bolum:1,metin:'Haçlı seferleri döneminde kurulan bir tarikat. 1310\'dan 1522\'ye kadar Rodos\'u yönettiler. Adadan ayrıldıktan sonra 1530\'da Malta\'ya yerleştiler.'},
  {ad:'Pargalı İbrahim Paşa',tur:'kişi',bolum:2,metin:'Kanuni\'nin şehzadeliğinden beri yakını ve 1523–1536 arasında sadrazamı. Mohaç seferinde ordunun komutanlarındandı. 1536\'da padişahın emriyle öldürüldü.'},
  {ad:'II. Lajos',tur:'kişi',bolum:2,metin:'Macaristan ve Bohemya kralı. Mohaç\'ta yirmi yaşındayken, savaştan kaçarken Csele deresinde boğuldu. Ölümüyle iki tahtın da Habsburglara geçmesinin yolu açıldı.'},
  {ad:'Viyana',tur:'yer',bolum:3,metin:'Habsburgların merkezi. 1529\'da Niklas Salm\'ın komutasında savunuldu. Osmanlı ordusu ikinci kez 1683\'te kuşattı, o kuşatma da başarısız oldu.'},
  {ad:'Mimar Sinan',tur:'kişi',bolum:4,metin:'Kanuni döneminin baş mimarı. İstanbul\'daki Süleymaniye Camii\'ni 1550–1557 arasında yaptı. Kanuni\'nin türbesi de bu külliyededir.'},
  {ad:'Sokollu Mehmed Paşa',tur:'kişi',bolum:4,metin:'Kanuni, II. Selim ve III. Murad dönemlerinde sadrazamlık yaptı. Kanuni\'nin Zigetvar\'daki ölümünü yeni padişah tahta çıkana dek ordudan gizledi.'}],
 cengiz:[
  {ad:'Cengiz Han (Temüçin)',tur:'kişi',bolum:0,metin:'1160\'larda Onon ırmağı yakınında doğdu; doğum yılı kaynaklarda farklıdır. 1206 kurultayında bütün Moğolların hanı ilan edildi ve Cengiz Han unvanını aldı. 1227\'de öldü.'},
  {ad:'Moğolların Gizli Tarihi',tur:'olay',bolum:0,metin:'Cengiz Han\'ın hayatını anlatan, 13. yüzyılda yazılmış Moğolca kaynak. Cengiz\'i her zaman övmez; bu yüzden tarihçiler onu değerli sayar, ama bazı bölümlerinin destansı olduğu da kabul edilir.'},
  {ad:'Atlı okçu ve tümen',tur:'silah',bolum:0,metin:'Moğol ordusu onlu düzende örgütlenirdi: on, yüz, bin ve on bin (tümen). Her asker birkaç yedek atla sefere çıkar, uzun yolları hızla aşabilirdi.'},
  {ad:'Mukali',tur:'kişi',bolum:1,metin:'Cengiz Han\'ın en güvendiği komutanlarından. Han batıya yöneldiğinde Kuzey Çin\'deki savaşı yıllarca o yürüttü.'},
  {ad:'Buhara',tur:'yer',bolum:2,metin:'Maveraünnehir\'in medreseleri ve pazarlarıyla ünlü şehri. 1220\'de Moğollar tarafından alındı ve yakıldı; sonraki yıllarda yeniden kuruldu.'},
  {ad:'Celaleddin Harzemşah',tur:'kişi',bolum:3,metin:'Harezmşah Muhammed\'in oğlu. Moğollara karşı yıllarca direndi; İndus\'tan kurtulduktan sonra İran\'da yeniden güç topladı. 1231\'de Anadolu\'da öldürüldü.'}],
 napolyon:[
  {ad:'Napolyon Bonapart',tur:'kişi',bolum:0,metin:'1769\'da Korsika\'nın Ajaccio kentinde doğdu. Topçu subayı olarak yetişti. 1799\'da yönetimi ele geçirdi, 1804\'te Fransızların imparatoru oldu. 1821\'de Saint Helena\'da öldü.'},
  {ad:'Sahra topçusu',tur:'silah',bolum:0,metin:'Bu dönemde toplar daha hafif ve hareketli hâle geldi. Napolyon topları büyük bataryalarda toplayıp düşman hattının tek bir noktasını dövmeyi severdi.'},
  {ad:'Hat piyadesi ve kare düzeni',tur:'silah',bolum:1,metin:'Tüfekli piyade uzun hatlar hâlinde yaylım ateşi açardı. Süvari saldırısına karşı süngülerini öne uzatıp içi boş bir kare kurarlardı; atlar bu süngü duvarına çarpmaktan kaçınırdı.'},
  {ad:'Mareşal Soult',tur:'kişi',bolum:2,metin:'Napolyon\'un mareşallerinden. Austerlitz\'te kolordusuyla sisin içinden Pratzen tepelerine çıkıp müttefik merkezini böldü.'},
  {ad:'Wellington Dükü',tur:'kişi',bolum:3,metin:'İngiliz komutan Arthur Wellesley. İspanya\'da Fransızlara karşı savaştı; Waterloo\'da İngiliz-müttefik ordusunu yönetti. Sonradan İngiltere başbakanı oldu.'},
  {ad:'Blücher',tur:'kişi',bolum:3,metin:'Prusya mareşali. Waterloo\'dan iki gün önce Ligny\'de yenilmesine rağmen ordusunu toparlayıp 18 Haziran öğleden sonra Wellington\'ın yardımına yetişti.'},
  {ad:'Saint Helena',tur:'yer',bolum:3,metin:'Güney Atlas Okyanusu\'nda, en yakın karaya yaklaşık iki bin kilometre uzaklıkta küçük bir ada. Napolyon hayatının son altı yılını burada sürgünde geçirdi.'}]
};