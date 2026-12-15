# Taç ve Gölge: değişiklik notları

## 0.9.4: Oy vermeden ay geçmez; çekimserliğin bedeli
Oyuncu: "çekimser kalmanın da bir maliyeti olsun; oy vermediğim zaman tur atlamasın, uyarı gönderip oyumu kullandıktan sonra tur atlayabileyim."
- **Oy kapısı:**
  - Gündemde oy vermediğin önerge varken gece başlamaz, ay ya da mevsim bitmez, sakin aylar geçilmez, akan zaman geceye geçmez.
  - "Oyunu vermedin" penceresi açılır ve önergeleri, çekimserliğin bedeliyle birlikte listeler.
  - "Oylamaya git" seni Gündem'e götürür ve ilk önergeyi parlatır. Akan zamanda saat durur.
  - "Hepsinde çekimser kal" bedelini ödeyerek devam ettirir.
- **Çekimser artık bir oy:**
  - Bedeli kurala bağlı: her çekimser şöhret −1.
  - Kralın önergesinde kralın gözü −3.
  - Bir üyenin önergesinde onunla ilişki −3, ekibindense −5.
  - Önerge kartında "Çekimserliğin bedeli: …" yazar; ay sonu raporunda "Çekimser kaldın: …" satırı çıkar.
- **Sakin ayları geç:**
  - Başlamadan önce o ayın oylarını ister.
  - Yolda seni ilgilendiren bir önerge çıkarsa durur: kralın önergesi, bir azil ya da ekibinin önergesi. Oyunu sen verirsin.
- **Test:** Yeni `tools/tests/oy.js`. Duman, kayıt ve tempo testleri yeni kurala göre önce oy veriyor.

## 0.9.3: Rakip bloklar
Oyuncu: "olur yap" (öneri: üyeler de kendi bloklarını kursun, sen onları bozmaya uğraş).
- **Blok kurma (kurala bağlı, zar yok):**
  - Hırsı 60+ olan, koltuktaki bir üye blok kurar. Ortakları, koltuktaki bloksuz ve senin ekibinde olmayan üyelerden seçilir. Sıra: aynı görüş, yakın görüş (Taht–Barış, Savaş–Varrow), aynı hane ya da aynı krallığa bağlılık.
  - Blok en çok 3 kişi; konseyde en çok 2 blok olur.
  - 6. aydan sonra, en az 4 ayda bir yeni blok kurulur; en hırslı lider önce kurar.
- **Blok ne yapar:** Üyeleri birbirinin önergesine evet, birbirinin azline hayır der; diğer önergelerde liderin yanında oy verir. İkna, söz ya da sırla çevrilen üye buna uymaz.
- **Bloğu kırmak:**
  - Bir üyeyi koparmak 3 nüfuz ister; o üyeyle ilişkin bloğa bağından (25, lideriyle aynı görüşteyse 35) yüksek olmalı. Koparılan üye 12 ay bloğa girmez; lider sana kırılır.
  - Liderin bir sırrı elindeyse bloğu dağıtabilirsin: sır elinden çıkar, lider 18 ay blok kuramaz.
  - Lider koltuğunu kaybeder ya da ölürse blok dağılır.
- **Görünürlük:**
  - Gündem sekmesinde "Konseydeki bloklar" kartı; sıradaki olası lider de yazar.
  - Lobi listesinde "⚑ … bloğu" etiketi.
  - Blok kurulunca önemli haber olarak gelir.
  - Blok üyesi senin ekibine davet edilemez.
- **Ölçüm (60 oyun):**
  - Konseyde ortalama 1,4–1,6 blok; oyun başına yaklaşık 6 blok kuruluyor, 4'ü dağılıyor.
  - Oyuncunun önergelerinin geçme oranı ekiple %53 → %47, ekipsiz %47 → %43.
  - Benzetimde kötü son: temkinli %10, rastgele %23. Hata yok.

## 0.9.2: Yeminli ekip
Oyuncu: "konsey içinde lobi kurarak ekibimizle beraber hareket etme şansı da olmalı." Seçimler: yeminli ekip; kurallı ayrılık.
- **Ekibin (Gündem sekmesinin altında):**
  - En çok 2 üye, 3 nüfuzla ekibe alınır.
  - Şart: ilişki 30+, kin 30'dan az, sana rakip değil, kralın defterinde adın 60'tan az. Davet edilemeyenin yanında nedeni yazar.
- **Ekip ne yapar:**
  - Senin önergene evet, senin azline hayır der.
  - Oy verdiğin önergede senin gibi oy verir; sana delil toplamaz.
  - Lobi listesinde "ekibinde" diye görünür.
- **Ortak sicil:** Senin önergen geçince ekip üyelerinin sicili +1; onların önergesine evet deyip geçince seninki +1.
- **Kurallı ayrılık:**
  - Ekip üyesi şu durumlarda ayrılır: önergesine iki kez hayır dersen, kralın defterinde adın 60'a varırsa, ilişki 0'ın altına düşerse, ya da koltuğunu kaybeder veya ölürse.
  - Sayaçlar ekip kartında görünür; ilk hayırda uyarı gelir.
  - "Yemini çöz" ile sen de bırakabilirsin (ilişki −10).
- **Ölçüm (60 oyun, kralın yanında duran test oyuncusu):**
  - 54 oyunda ekip kuruldu; ilki ortalama 49. ayda.
  - Ekipli ay oranı %47.
  - Oyuncunun önergelerinin geçme oranı %47'den %53'e çıktı.
  - Ayrılıklar: ilişki bozulması 25, koltuk kaybı 24, ölüm 6, iki hayır 4.
  - Temkinli dengeli benzetimde hata yok.

## 0.9.1: Liyakat ve haklı kayıp
Oyuncu: "kral ölene kadar hep doğru işler yaptım, sonra bir anda anlamadığım sebeple sürgün edildim." İsteği: her koltuğun kendi önergeleri olsun; iyi önerge getirene kral yeni rütbe versin.
- **Neden oluyordu:** 120 oyunluk ölçümde sürgünlerin hepsi bir konsey üyesinin azil önergesinden geliyordu. Kralın gözü 80–100, şöhreti 93–100, şüphesi 0–8 olan oyuncu bile azledilebiliyordu. Kral gözdesini korumuyordu; üyeler oyunda yalnız kinlerine bakıyordu; delil toplayan görünmüyordu.
- **Kral seni korur:** Defterin 20'nin altında ve kralın gözü 60 ya da üstündeyse, aleyhine gelen azil önergesi geçse bile kral veto eder. Önerge kartında "kral seni korur" ya da "kral korumaz: defter …, göz …" yazar.
- **İtibar oylamaya girer:** Kralın gözü, şöhret ve sicil, üyelerin azil oyunu senin lehine çeker.
- **Önceden uyarı:** Bir üye aleyhine delil toplamaya başlayınca günlükte ve kralın defterinde "⚠ … aleyhine delil topluyor" çıkar. Azil önergesini ancak bir ay sonra getirebilir.
- **Yeni kral:** Eski kralın sana güveninin bir kısmını devralır (kralın gözü en az eskinin %65'i).
- **Koltuğa özel önergeler:**
  - Mühürdar: diplomasi ve hanedan (barış, evlilik, veraset, danışman, iç barış, özerklik, savaş ilanı).
  - Hazinedar: vergi, borç, el koyma, Taç payı, muafiyet, armağan.
  - Serdar: asker, kale, savaş, strateji, sefer, barış, toprak.
  - Gözcübaşı: rehine ve yeni "gözcü ağı kur" önergesi.
  - Kadı: el koyma, veraset, özerklik, toprak ve yeni "kanunnameyi yenile" önergesi.
  - Başrahip: kilise, vergi indirimi, barış, iç barış, evlilik, armağan.
  - Azil her koltuğun hakkıdır.
- **Kralın sicili:** Kabul gören önerge getirenin siciline yazılır (kralın istediği +4, diğerleri +3, istemediği +1; reddedilen −1, veto −2).
- **Terfi:**
  - Her yıl başında kral sicile bakar. Sicili 12 ve üstü olan, sicili kendisinden en az 8 düşük birinin üst koltuğuna geçer; o kişi alt koltuğa iner.
  - Bir koltuk boşalınca önce sicili yeten alt koltuktaki üye yükselir.
  - Kralın defterinde 20'yi aşan terfi alamaz. Kralın koruduğu oyuncu koltuğundan indirilmez.
  - Rütbe: Mühürdar › Hazinedar, Serdar › Kadı, Gözcübaşı, Başrahip.
  - Diyar sekmesindeki "Kralın sicili" kartı yıl başında kimin yükseleceğini önceden yazar.
- **Biten oyunun özeti:**
  - Oyun bitince bitiş penceresinde "Nasıl buraya gelindi?" bölümü son olayları gösterir; azil önergesini kimin getirdiği de yazar.
  - Özet hem tarayıcıda hem hesapta kalır ve giriş ekranında "Son biten oyun" olarak açılır.
- **Düzeltme:** Mühürdar korumasının etiketi hâlâ eski yüzdeyi ("%50") yazıyordu; artık kuralı yazar.
- **Ölçüm (120 oyun, kötü son):**
  - Temkinli dengeli: %50,8 → %5,8.
  - Temkinli hırslı: %57,5 → %7,5.
  - Rastgele: %55,8 → %27,5.
  - Kralın yanında duran, düzgün önerge getiren test oyuncusu: 20 oyunda 6 sürgün → 60 oyunda 2 sürgün. Oyun başına ortalama 1,2 terfi.
  - Temkinli oyun artık hedefin (%20–40 kayıp) altında: kurala uyan neredeyse hiç kaybetmiyor.

## 0.9.0: Kralın defteri
Oyuncu: "kral da kendine karşı hareket edenlere karşı hamle yapabilmeli, ülkede ve konseyde hamle yapsın, ama tutarlı olsun, rastgelelik olmasın." Seçimler: yalnız kral kurala bağlı; kral önce uyarır, sonra düşürür; defter görünür.
- **Kralın defteri:**
  - Kral, kendisine karşı yapılanları kişi kişi yazar: senin, konsey üyelerinin ve bağlı krallıkların.
  - Puan şunlardan gelir:
    - kralın istemediği bir karara evet demek (+7) ya da onu önermek (+8);
    - kralın istediği bir karara hayır demek (+5);
    - bir krallığın hizmetinde olmak ya da yüksek şüphe;
    - Varrow yanlılığı;
    - krallıkların büyüyen hırsı ve düşen bağlılığı.
  - Kralın yanında oy vermek puanı 2 düşürür. Puan her ay da 1 azalır; kralın gözü 60'ın üstündeyse daha hızlı.
  - Yüce Taç sekmesinde, gerilim kartının altında: herkesin puanı, son nedeni ve kralın sıradaki hamlesi.
- **Basamaklar:**
  - Kral her ay, defterde eşiği en çok aşan kişiye karşı bir basamak ilerler. Kimseye iki ayda bir defadan sık dokunmaz. Puan düşünce geri çekilir.
  - Kişilere karşı:
    - Uyarı (20): seni huzuruna çağırır; yemin edebilir, kendini savunabilir ya da susabilirsin.
    - Ceza ve gözetim (40): ödenek altı ay kesilir; şüphe +8, kralın gözü −5.
    - Azil önergesi (60): kral seni ya da üyeyi azletmek için konseye önerge getirir.
    - Tutuklama (80): ya kefalet ödersin, ya kaçarsın, ya da teslim olup zindana girersin. Kaçmak ve teslim olmak oyunu bitirir.
  - Krallıklara karşı: azar mektubu, rehine isteği, sınıra garnizon, savaş önergesi.
- **Ülke gündemi:** Kral sırasıyla şunlara bakar:
  - huzur 35'in altındaysa ambarları açar;
  - inanç düşükse kilise bağışını önerir;
  - hazine doluysa borç ödemeyi önerir;
  - savaşta ordu azsa asker toplamayı önerir.
- **Veto artık zarla değil:**
  - Kral karşı olduğu bir karar geçerse, evet ile hayır arasındaki fark küçükse veto eder.
  - Fark eşiği, önerenin defterdeki puanına ve senin Mühürdar olup olmadığına bağlıdır. Önergenin üstünde "fark N ya da azsa kral veto eder" yazar.
  - Kral Mühürdarını, defterinde adı 40'ın altında kaldıkça korur.
- **Atama:** Kral koltuklara zar atmadan atar. Sadakat, zekâ ve yatkınlık sayılır; defterdeki puan eksi yazar.
- **Ölçüm:**
  - 30 oyun × 60 ay: kral oyun başına ortalama 7 hamle yaptı; 3.5'i konsey üyelerine, 3.5'i krallıklara.
  - Aynı durumdan iki kez çalıştırıldığında hamlesi aynı.
  - Kötü son oranı (yapay oyuncu, 120 oyun): sadık %43 → %44, hırslı %58 → %52. Fark gürültü sınırında.

## 0.8.1: Hesaba kayıt
Oyuncu: "oyun kayıt sistemi yok". Kayıt yalnız tarayıcı deposuna yazılıyordu. claude.ai oyunu yalıtılmış bir çerçevede açtığı için bu depo orada kalıcı olmayabiliyordu; sayfa kapanınca kayıt gidiyordu.
- **Hesaba kayıt:**
  - Oyun her ay claude.ai hesabına da kaydedilir; kayıt kişiye özeldir, yalnız sen okursun.
  - Sayfayı kapatıp açınca ya da başka bir cihazdan girince başlıkta "Devam et" çıkar.
  - İki kayıt varsa yeni olan seçilir.
- **Kayıt durumu görünür:** İlk kayıtta bir bildirim çıkar. Başlık ekranında ve Günlük sekmesindeki Kayıt kartında kaydın nerede durduğu yazar.
- **Sayfa kapanırken:** O aya kadarki hamleler de tarayıcıya yazılır.
- **Oyun bitince** hesaptaki kayıt da silinir.
- **Düzeltme:** Tarayıcı deposu tamamen kapalı bir ortamda oyun açılışta ses ayarını okurken çöküyordu.

## 0.8.0: Kızışan dünya
Oyuncu yorumu: "çok tekrar ediyor, aynı kararlar hızlı geri geliyor; alttan başka krallıklar ve karakterler çıkmalı, ortalık kızışmalı." Üç yön birlikte yapıldı; olay sayısı 22'den 71'e çıktı.
- **Tekrar sınırı:**
  - İsteğe bağlı bir olay bir oyunda en çok 2 kez çıkar (muhbir ve elçi 3 kez).
  - İkinci kez çıkan düğün ve muhbir olaylarının metni farklı.
  - Yapay zekâ üyeler aynı önergeyi tekrar tekrar getirmez; her tekrar o önergeyi biraz daha az çekici kılar.
- **Zincir olaylar:** Bazı kararların devamı 1–9 ay sonra gelir. Örnekler: şifreli mektup çözülür, hekimin iksiri tutar ya da tutmaz, yeminin bedeli istenir, saklanan kayıp prens koz olur, darbenin sonucu belli olur.
- **Perdeler:**
  - Diyarın bir gerilimi var: savaşlar, hasta kral, öfkeli halk ve kopan krallıklar onu artırır.
  - Perde I (Barış), Perde II (Çatlaklar), Perde III (Fırtına). Her perdenin kendi olayları var; Fırtına'da olay daha sık çıkar.
  - Perde değişince bir pencere bunu duyurur.
  - Gerilim masaüstünde özet kartında, telefonda Yüce Taç sekmesinin başında görünür.
- **Yükselenler:**
  - 12 yeni karakter oyun sırasında saraya girer: lonca başı, bankacı, paralı asker, vaiz ve başkaları.
  - Onları himayene alabilir ya da önlerini kesebilirsin. Güçlendikçe bir koltuğa göz dikerler; bu senin koltuğun da olabilir.
  - Yaşlı üyeler çekilir, üyeler yeğenlerini sokar. Konsey artık kendiliğinden değişiyor.
- **Taht kavgası:** Perde II'den sonra bir krallıkta gaspçı çıkabilir. Gizlice ona yardım edebilir, hükümdara asker gönderebilir ya da uzak durabilirsin. Gaspçı kazanırsa hükümdar değişir ve sana bakışı senin seçimine göre belirlenir.
- **Gullhaven Özgür Limanı:** Saltmere'den kopan bir liman kenti doğar. Onu tanıyabilir, ondan gizli pay alabilir, korsanlarıyla uğraşabilirsin. Saltmere kuşatmaya gelince hangi tarafta duracağını seçersin. Krallıklar sekmesinde kendi kartı var.
- **Yeni olaylar:**
  - Kral ve saray: av partisi, ozanın hicvi, şövalyenin yetimi, sahte kalıntı, düello.
  - Şehir: taşçılar grevi, gezgin hekim, panayır, yangın, soyulan vergi arabası, salgın, gizli yemin, sahte sikke, kıyamet vaizi.
  - Diplomasi ve Taç: ölü elçi, kralın vasiyeti, sınır kalesi, Gözcübaşı'nın listesi, Saltmere'nin alacağı, kışla isyanı, "kral öldü" söylentisi.
  - Fırtına: suikast, ekmek isyanı, Draskar akını, hazineyle kaçan üye, kaçırılan varis, kayıp prens, Büyük Meclis.
- **Ölçüm** (20 oyun × 40 ay, 0.7.9 → 0.8.0):
  - Oyun başına farklı olay 13.1 → 28.8.
  - Bir olayın bir oyunda en çok tekrarı ortalama 4.7 → 2.4.
  - Muhbir oyun başına 4.7 → 1.3; kilise bağışı önergesi 4.8 → 3.5.
  - Oyun başına saraya giren yeni kişi 0 → 2.5.
- **Düzeltme:** Koltuğunu az önce kaybetmiş biri için gelen azil önergesi hata veriyordu.

## 0.7.9: Kaydı indir / yükle
Kayıt yalnız oynanan tarayıcıda duruyordu; başka bilgisayarda ya da telefonda devam edilemiyordu.
- **Kayıt penceresi:** Başlık ekranında ("Kaydı indir / yükle") ve Günlük sekmesinin başında açılır.
- **Kaydı indir:** Kayıt `tac-ve-golge_<hane>_<tarih>.json` dosyası olarak iner. claude.ai görüntüleyicisinde bunun için sayfaya `downloads` izni tanımlandı; görüntüleyici önce bir onay gösterir.
- **Kayıt dosyası yükle:** Seçilen dosya açılır ve oyun hemen kaldığı aydan sürer.
- **Kayıt metni:** Dosya inmiyorsa kayıt metin olarak kopyalanır ve öbür cihazda yapıştırılarak yüklenir.
- **Oyun ortasında yükleme:** Önce kaydın kime ve hangi aya ait olduğunu söyler, "Yine de yükle" onayı ister.
- **Bozuk dosya:** Bozuk ya da başka oyuna ait dosya reddedilir; var olan kayıt bozulmaz.
- **Eski kayıtlar:** Eski sürüm kayıtları (0.6.1 ile sınandı) aynı göçten geçer.
- **Düzeltme:** Pencereler başlık ekranının arkasında kalabiliyordu, artık önde.

## 0.7.8: Telefon oyun testinden (39 ay) düzeltmeler
Bir yapay zekâ oyuncu 0.7.7'yi telefonda, Olağan zorlukta, Hazinedar olarak oyunun sonuna kadar 39 ay oynadı (`docs/oyun-testleri/rapor_077_telefon.md`). Oyun "Yeni efendi" sonuyla bitti, JS hatası çıkmadı.
- **Azilde savunma:** Sana karşı açılan azil önergesinde ikna, söz ve sır düğmeleri artık açık. Oyun "hayır" sayılır, ikna oyları hayıra çeker. Önceden düğmelerin hepsi kilitliydi.
- **Başkent düşünce oyun o ay biter:** Varrow aynı ay içinde yeniden "ayaklanmıyor", yeniden savaş ilan etmiyor.
- **Yenilgi sonu metni** ayaklanan krallığın adını yazar; önceden hep "Varrow ordusu" diyordu.
- **Hikâyen:**
  - Aynı satır iki kez çıkmaz.
  - Sahneli büyük olaylar (yemin, suikast teklifi gibi) ve azilden kurtuluş listeye girer.
- **"Merrow'i" → "Merrow'u":** Türkçe belirtme durumu eki eklendi (`ek(ad,'i')`).
- **İkna bildirimi dürüst:** Hayır diyen üye yalnız kararsıza dönerse "yumuşadı ama hâlâ karşı tarafa yakın" der.
- **Tahmin satırı:**
  - Kararsızların hangi yana yakın olduğunu gösterir.
  - "Bugün oylansa: geçer/düşer/eşitlik" sonucunu verir; kral veto edebilecekse bunu da yazar.
- **Tekrar sınırı:**
  - Bir üye aynı önergeyi (aynı tür ve hedef) 4 ay içinde yeniden getirmez. Testte kilise bağışı 7 kez gelmişti.
  - Efendinin istekleri art arda aynı önerge olmaz.
- **▶ Zamanı akıt onay ister.** Gece akan zamana geçilince saat ayın ortasından başlar; önceden tam bir ay daha sayıyordu.
- **Telefon:**
  - Bildirim balonu üst çubuğun altına iner, sayıları örtmez.
  - Salonda unvan ve adlar büyüdü (unvan 10,5 → 16).
  - Alt levhalar kesilmez.
  - Altı sekme tek satıra sığar.
- **Gizli anlaşma** metni şüphe artışını yazar.
- **Zimmete geçir** onay ister.
- **Denge** (4×100, 0.7.7 → 0.7.8): dengeli kötü son %49.5 → %49.0, hırslı %55.8 → %55.0. Değişmedi.
- **Çözülmeyen:** Kart oynanınca kalan kartlar sola kayıyor. Zaman bekleme ile denenen önlem testleri bozduğu için geri alındı.

## 0.7.7: Ekran incelemesi, gravürlü kartlar, ZzFX sesleri
Ekranlar UI Design Review ve frontend-design becerileriyle telefon (390), tablet (768) ve masaüstünde (1440) gözden geçirildi.
- **Telefon üst çubuğu 192 px'ten 148 px'e indi:** ad, tarih ve ses bir satırda; oynat ve Geceye geç düğmeleri ikinci satırda; değerler altta.
- **Tablet:** salon sahnesi ekranın en çok %44'ünü kaplar; sekmeler ilk bakışta görünür.
- **Geniş ekran:** 5 kartlık el tek satıra sığar, son kart artık alt satırda tek kalmıyor.
- **Başlangıç ekranı:**
  - İleri ana düğme oldu.
  - Köşe süsü "Konseye gir" düğmesinin üstüne binmiyor.
  - Telefonda kayan sekmelerin kenarı soluyor.
  - Bölme seçenekleri 4 sütunlu.
- **İlk el:** "Her kart 1 eylem puanı" bilgisi iki kez yazılmıyor.
- **Oy verirken düğmeler kaymıyor.** Ölçüm: önce masaüstünde 27 px, telefonda 36 px; şimdi 0. İpucu satırı yerinde kalır, yalnız metni değişir; "zaten seninle" satırı düğmeli satırla aynı yükseklikte.
- **Kart madalyonlarında tohumlu gravür halkası:**
  - Her kartın deseni kendi kimliğinden üretilir, her açılışta aynıdır.
  - Fikir anthropics/skills `algorithmic-art` becerisinden alındı; kod alınmadı.
- **Yeni sesler (ZzFX, MIT):**
  - Sır bulunca ışıltı.
  - Bir kart şüpheni 3+ artırınca kalp atışı.
  - Ay sonunda kral veto ettiyse tokmak.
  - Seviyeler eski seslerle aynı bantta (tepe 0.05–0.08). Ses kapalıysa çalmaz.
- **Oy sayımında veto satırında tokmak simgesi.**
- **Düşen azilde kin −15 → −10.** Sim (5×100):
  - Dengeli: kötü son %54.6 → %47.0 (hedef %20–40'a yaklaştı).
  - Hırslı (3×100): %54.0 → %54.3, değişmedi.

## 0.7.6: Telefon ve Acımasız oyun testinden düzeltmeler
Bir yapay zekâ oyuncu 0.7.5'i telefonda, Acımasız zorlukta, Gözcübaşı olarak 12 ay oynadı (`docs/oyun-testleri/rapor_075_telefon.md`, puan 7/10, "devam ederdim"). Konseye 7 dokunuşta girdi, ilk kartını 11. dokunuşta oynadı, ilk "vay" anı 3. ayda geldi.
- **Veto kuralı baştan görünür:** Önergede "kral veto edebilir: %70" ya da "kral Mühürdarını koruyabilir: %50 (kralın gözü 75+ ise %25)" yazar. Oyuncunun bırakmak istediği tek an, 5–1 kazandığı azlin sürpriz vetosuydu.
- **Şüphe sayıları zorluğa ve huya göre:**
  - Seçmeden önce kart ve seçenek metinleri tahmini gerçek sayıyı gösterir.
  - Seçtikten sonra sonuç metni gerçekte ekleneni yazar.
- **Azil onayı ayrıntılı:** Bedel (2 nüfuz), kanıt, oy tahmini, Mühürdar vetosu ihtimali ve düşerse kin.
- **Düşen azilde sanık kin tutar** (ilişki −15). Onaydaki "unutmaz" uyarısı artık gerçek.
  - Sim (dengeli, 3×100): kötü son %51 (önceki ortalama ~%45).
  - Hırslı: %59 (önceki aralık 51–65).
- "Sır ara"da yüzde artık "bulma şansı" diye yazar.
- Sırlar sekmesi şüphe yüksekken "kimse kurcalamıyor" demez.
- **Telefon:**
  - Üst çubukta değerlerin altında etiketler var (Altın, Nüfuz, Kralın gözü, Şöhret, Şüphe).
  - Bildirim üstte ve tek; kart metnini kapatmaz.
  - Masa özetinde "63 yaşında · sağlık".
- Altın yetmeyince Hediye gibi hedefli kartlar elde kapalı görünür.
- Başarısız iknadan sonra da söz verilebilir.

## 0.7.5: Onay, gerçek şüphe, kişiye özel sırlar, Acımasız
- **Azil önergesi onay ister.** Önerge geri alınamaz; arası iyi olan bir üyeyse uyarır. 0.7.3 testinde oyuncu yanlış satıra basıp bir dostuna azil önergesi vermişti.
- **Şüphe bildirimi gerçek sayıyı yazar.** Soğukkanlı ya da zorluk artışı değiştirdiyse bildirimdeki "+8" gerçekte eklenen "+6" olur.
- **Başarısız ikna ne olduğunu söyler:** "ısrarın canını sıktı (ilişki −3), artık hayır / hâlâ kararsız".
- **Sırlar kişiye özel:** 20 sırrın her biri kendi cümlesiyle anlatılır; artık üç kişide aynı "gizli ilişki" cümlesi yok.
- **Ordu bütçesi:** "Savaş ödeneği" kartının adı değişti. Barışta artık Serdar'a 20 altın pay da verir (sadakat −4).
- Efendi krallık, son ay zaten verdiğin türden bir önergeyi istemez.
- **Acımasız daha sert:** şüphe ×1,4, ikna −%10, ilişkiler −12, krallık hırsı ×1,3. Sim (dengeli, 2×100): kötü son Olağan %45,5, Acımasız %52 (önceden fark 2 puandı).
- **İkna şansı ölçüldü:** 3000 denemede gösterilen ortalama %39,5, gerçekleşen %40,9. Ekrandaki yüzde doğru; 0.7.3 testindeki fark şanstı.

## 0.7.4: 0.7.3 oyun testinden düzeltmeler
Bir yapay zekâ oyuncu 0.7.3'ü Serdar olarak 12 ay oynadı (`docs/oyun-testleri/rapor_073.md`, puan 7/10, "devam ederdim"). Veto gerekçesi, oy adları ve tahmin satırı iyi bulundu.
- İkna ve Söz düğmeleri bedelini simgeyle gösteriyor (2 nüfuz, 80 altın); telefonda tek satıra sığıyor.
- Eşit oyda sonuç penceresi nedeni yazıyor (azilde sanık lehine, diğerlerinde Mühürdar'ın oyu).
- Savaş ödeneği değişince bildirim aylık maliyeti ve ordu gücünü söylüyor.
- Türkçe ekler yazılışa göre: Saltmere'nin, Saltmere'ye, Dunmere'nin, Ashcombe'ye, Vane'nin.
- Altıncı ayın adı "Hazan" (sonbahar demek) yaz mevsimine düşüyordu; "Kiraz" oldu.
- **Açık kalanlar:**
  - Soğukkanlı ve zorluk şüpheyi değiştirse de bildirim ham sayıyı yazıyor.
  - Başarısız iknanın oyu bazen hayıra çevirmesi açıklanmıyor.
  - Sırların bir kısmı aynı cümleyle tekrar ediyor.
  - Düğmeler kaybolunca sıranın kayması onaysız azil önergesine yol açabiliyor.

## 0.7.3: Serdar barışta, veto gerekçesi, bildirim sırası, tahmin
- **Serdar kartları barışta da oynanır:** Komutayı al barışta sınır devriyesi olur (huzur +3, kralın gözü +2, ordu sadakati +4). Savaş ödeneği barışta kışla giderlerini kısar (hazine +60, sadakat −3). Savaşta eskisi gibi; ödeneğin bir basamak arttığı artık metinde yazıyor.
- **Veto gerekçesi:** Kral bir önergeyi veto edince sonuç penceresi ve ay raporu nedenini ve vetoyu nasıl azaltacağını söylüyor.
- **Bildirim sırası:** Yeni bildirim en üstte, önceki soluk. Oyuncu "sonuç bir adım geriden geliyor" sanıyordu; aslında üstte eski bildirim duruyordu.
- **Tahmin:** Gündemdeki tahmin senin oyunu, önerenin ve sanığın oyunu da sayıyor.
- Sim (100 oyun, iki tekrar): hırslı kötü son 0.7.2'de 52–61, 0.7.3'te 51–65; dengeli 42 → 44. Fark gürültü içinde.

## 0.7.2: Oyun testi düzeltmeleri, zorluk, kart cilası
Üç yapay zekâ oyuncu (yeni başlayan, kart ustası, telefonda Acımasız) 0.7.1'i oynadı. Ajanlar kullanım sınırına takılıp raporları bitiremeden durdu; notları (`out/oyun07_*_notlar.md`) kullanıldı.
- **Oyun testinden:**
  - Gösterilen ikna yüzdesi artık kart etkilerini (Fısıltı, Söylenti, Hatip, zorluk) içeriyor; gerçek şansla aynı.
  - Zaten senin yönünde oy verecek üyede "İkna" yerine "zaten seninle" yazıyor; boşa nüfuz yanmıyor.
  - Başarısız iknadan sonra "Sır" düğmesi kaybolmuyor.
  - Azil önergesinde kanıt olarak eldeki en ağır sır seçiliyor (önceden ilk bulunan).
  - "Kanıt: i̇hanet" yazım hatası (Türkçe küçük harf) düzeldi.
  - Sır ara biraz daha güvenilir (taban %28 → %36, en düşük %8 → %15).
  - Gece oynanan Fısıltı'nın ikna bonusu gelecek aya kalır.
  - Altı aylık kart ödülü destede az olan kartları öne çıkarır.
  - Oylama sonucunda kimin evet, kimin hayır dediği adlarıyla yazıyor.
  - Söz verirken bedeli söyleniyor (3–6 ay sonra 80 altın); altını yetmeyen seçenek nedenini yazıyor.
  - Düğün daveti en az 9 ay arayla gelir. Ödenmeyen bankacı borcunda bankacı eldeki altına el koyar.
  - Dava hazırla'nın oy etkisi +25 → +14.
- **Zorluk:** Hoşgörülü ve Acımasız artık şüphe birikimini, ikna şansını ve başlangıç ilişkilerini de değiştirir. 100 oyunluk sim (dengeli): kötü son kolay %39, olağan %47, zor %49. Zor ile olağan arasındaki fark botta küçük.
- **Görünüş:** Kart köşe süsleri ve başlık çizgisi; kartta kısa metin, tam açıklama ipucunda. Son ekranında hane kimliği (arma, portre, söz). İlk el ipucu. Telefon cilası.
- **Kayıt:** `tools/kayitlar/` altında 0.3, 0.5, 0.6.1, 0.7.0 örnek kayıtları ve `tools/tests/kayit.js`.

## 0.7.1: Kart düzeltmesi, ses ve his, erişilebilirlik
- **Hata (0.7.0):**
  - Eski bir sarmalayıcı (`hikaye.js` → `eylemBaslat`) kartın sıra numarasını düşürüyordu. Arayüzden oynanan kart elden çıkmıyor, 0 maliyetli kartlar da eylem puanı yiyordu.
  - Krallık entrikaları (Kışkırt, Casus) desteye girmemişti.
  - İkisi de düzeltildi. 0.7.0 kayıtlarına bu iki kart göçle eklenir (`G.deste.s=2`).
  - `tools/tests/kart.js` artık kartları arayüzden de oynar (25 kontrol).
- **Ses** (`src/his.js`, Web Audio, dosyasız, özgün):
  - Kart oynama, kart dağıtma, ödül, gece çanı, ay sonu çanı.
  - İkna evet/hayır, sır mührü, olay sayfası, iyi ve kötü son.
  - Düğme tıkı yumuşak. Üst çubukta ve başlık ekranında ♪ düğmesi; tercih kayıttan ayrı saklanır (`tg_ses`).
  - Tepe düzeyleri OfflineAudioContext ile ölçüldü: en yüksek 0,12, kırpılma yok. Sık sesler nadir seslerden alçak.
- **His:**
  - Oynanan kart kalkıp kaybolur; yeni el sırayla dağıtılır.
  - Üst çubukta değişen değer parlar ve uçan bir +/− sayı bırakır.
  - Hareketi azalt ayarında bunlar kapanır.
- **Erişilebilirlik:**
  - axe-core taraması (`tools/tests/erisim.js`): başlık, 6 kurulum adımı, 6 sekme ve ilk pencere.
  - Sekmelere `role="tab"`, panoya `tabpanel` eklendi. Masa SVG'si "resim" yerine "grup" oldu, içindeki tıklanabilir koltuklar artık doğru okunuyor.
  - Ciddi ya da kritik bulgu kalmadı. Yalnız klavyeyle oyuna 9 Tab ile girilebiliyor.
- **Ölçüm** (30 oyun):
  - dengeli: yapıcı 14, birlik 5, sürgün 11.
  - hırslı: taç 2, yapıcı 5, birlik 4, hizmet 3, sürgün 15, yenilgi 1.

## 0.7: Kart elinden entrika ve hane kurulumu
**Mekanik: eylemler artık bir desteden gelir** (`src/kart.js`, `G.deste`, `G.etki`).
- Her ay 5 kart çekilir (Mühürdar 6, mevsimde eylem puanı + 3). Eylem puanı kaç kart oynanacağını belirler. Oynanmayan kartlar atığa gider; deste bitince atık karılır.
- Başlangıç destesi 12 temel kart, koltuğun kartları ve kökenin kartından oluşur. Terfide eski koltuğun kartları çıkar, yenileri girer.
- Yeni kartlar: Ziyafet, Fısıltı, Söylenti, Şantaj, Gizli mektup, Kâtip ve dört köken kartı (Soy kütüğü, Alacak senedi, Eski yoldaşlar, İtiraf).
- Kartlar birbirini besler:
  - Ziyafet sonrası Görüş ve Hediye daha çok ilişki getirir.
  - Fısıltı ve Söylenti ikna şansını artırır.
  - Sır ara ile bulunan sır, sırrı harcamadan Şantaj'a dönüşür.
- 0 maliyetli kartlar eylem puanı harcamaz.
- Gece fazladan bir gölge kartı (mor) çekilir; gece yalnız gölge kartları oynanır.
- Altı ayda bir "Destene bir kart ekle" teklifi gelir: üç karttan biri seçilir. Pencere açılmaz; sekmede bir işaret yanar.
- "Krallıkla görüş" artık kart değil; Krallıklar sekmesinden yapılır.

**Başlangıç: tam ekran sahne ve altı adımlı hane kurulumu** (`src/giris.js`).
- Başlık ekranı: canlı taht salonu, Devam et, Haneni kur, Hızlı başla.
- Kurulumda solda canlı önizleme (arma, portre, ad, hane sözü, huylar) var. Adımlar:
  - **Hane:** ad, hane adı, hane sözü.
  - **Arma:** 4 kalkan, 7 bölme, 8 renk, 24 figür, 4 figür rengi, rastgele arma. Arma üst çubukta ve kendi kartında görünür.
  - **Portre:** cinsiyet, yaş, ten, saç rengi ve biçimi, sakal.
  - **Köken ve huy:** 4 köken (eski soylu, tüccar, asker, din adamı); her birinin başlangıç etkisi ve kendi kartı var. 6 huydan 2'si seçilir (hırslı, kurnaz, hatip, cömert, soğukkanlı, dindar).
  - **Koltuk:** koltuk seçimi, koltuğun kartları listelenir.
  - **Dünya:** tempo; diyarın sertliği (Hoşgörülü, Olağan, Acımasız: altın ve krallık hırslarının hızı ±%20); kralın sağlığı (Dinç, Yaşlı, Hasta).

**Ölçüm** (30 oyun, `tools/sim.js`, simülasyon da artık yalnız elindeki kartları oynar):
- dengeli:
  - 0.6.1: birlik 16, yapıcı 3, sürgün 9, yenilgi 2.
  - 0.7: yapıcı 14, birlik 3, sürgün 12, yenilgi 1.
  - İyi son 19'dan 17'ye indi. Kısıtlı el oyunu biraz zorlaştırıyor. Yapıcı sonunun artması, "Varisi destekle" kartının her çekilişte yeniden oynanabilmesinden.
- hırslı: iyi sonlar (efendi, taç, birlik, hizmet) 0.6.1'de 7, 0.7'de 12.
- Hiçbir politikada çalışma hatası yok.

**Kayıt uyumu:**
- Destesi olmayan eski kayıtlar açılırken deste kurulur.
- Armasız kayıtlarda arma eski renk ve figürden türetilir.
- 0.3 ve 0.5 kayıtlarıyla denendi.

**Test:**
- Yeni: `tools/tests/kart.js` (19 kontrol).
- Duman ve tempo testleri yeni başlangıç ekranına ve kartlara uyarlandı.

## 0.6.1: Oyun testi düzeltmeleri
Üç yapay zekâ test oyuncusunun bulguları (özet: `docs/oyun-testleri/ozet_0_6.md`):
- Hata: iç savaş bitince gündemde kalan "Taç barışı" önergesi konsol hatası veriyordu.
- Hata: azledilen üye aynı ay aynı koltuğa yeniden atanabiliyordu; artık 12 ay atanamaz.
- Hata: gizli hizmetin "sırrını ver" isteği arayüzden yerine getirilemiyordu; efendiyle görüşmede "Sır ver" seçenekleri eklendi.
- Kural: azil önergelerinde eşitlik sanığın lehine (önceden Mühürdar'ın oyu belirliyordu). Oyuncuya karşı önerge kırmızı şeritle vurgulanır.
- Denge: koltuk ödeneği ayda 12 altın (Mühürdar 20); Taç'a sadık oyuncunun başka kişisel geliri yoktu.
- Reddedilen önerge 5 ay yeniden verilmez (aynı önerge üst üste geliyordu).
- Arayüz: ikna/söz için "önce oyunu ver" satırı, telefonda harita kaydırma ipucu, gece sır aramanın daha güvenli olduğu açıklamada, kaçırılan istek manşette, kendi azlin "Hikâyen"de.
- Metin: Saltmere ve Dunmere ekleri birleştirildi (okunuşa göre Saltmere'e, Saltmere'in); "cumhuriyet" kalıntısı silindi.
- Araç: `tools/harness/` (Taç ve Gölge için test oyuncusu kumandası ve ortak talimat).

## 0.6: Tempo
Oyunun başında üç tempodan biri seçilir (`src/tempo.js`, `G.tempo`):
- **Aylık (varsayılan):** her ay iki evreli.
  - **Gündüz:** oy, ikna, önerge, görüşme.
  - **"Geceye geç":** konsey dağılır, oylar mühürlenir, sahne kararır. Gece yalnız gizli işler yapılır (sır ara, casus, kışkırt, gizli görüşme, zimmet…), ama bir gece hamlesi fazladan gelir. Gece sır ararken yakalanma olasılığı %35 yerine %20.
  - **⏩ "Sakin ayları geç":** bir olay, önemli bir haber ya da terfi çıkana dek (en çok 6 ay) ayları kendiliğinden geçirir. Bu aylarda oy kullanılmaz, isteğe bağlı olaylar çıkmaz. 10 oyunda ölçülen ortalama 3,7 ay.
- **Akan zaman:**
  - Bir ay yaklaşık 24 saniye sürer; 1×, 2× ve 3× hız seçilebilir. Ayın yarısında gece kendiliğinden çöker.
  - Bir pencere açıkken, oyun duraklatılmışken ya da sekme gizliyken zaman durur.
  - Sessiz ayların raporu pencere yerine köşede küçük bir haber kartıyla geçer.
  - Aylık tempoyla oyun içinde ▶ ve takvim düğmeleriyle karşılıklı geçilebilir.
- **Mevsim:**
  - Her tur üç ay sürer; eylem puanı mevsimliktir (8, Mühürdar 10).
  - Oyun ilk ayın oylamasına sayılır; sonraki iki ayın önergeleri oyuncusuz oylanır.
  - Zorunlu olaylar ara aylarda da gelir, isteğe bağlı olaylar mevsim sonunda en çok 2 tanedir.
  - Daha zor bir tempodur.
- **Ay sonu raporu:** en önemli bir iki gelişme simgeli "manşet" olarak en üstte durur. Birden çok ay geçtiyse her ay açılır bir başlık altında listelenir.
- **Kayıt uyumu:** eski kayıtlar aylık tempoyla açılır. 0.3 kaydı (göçle) ve 0.5 kaydı (14 ay oynanmış) arayüzden "Devam et" ile açılıp gece ve ay geçişiyle denendi.
- **Ölçüm** (`TEMPO=eski|ay|mevsim node tools/sim.js 30 …`; hiçbirinde hata yok, ayda en çok 2 isteğe bağlı pencere):

  | Tempo, politika | Sonlar | Gerçekleşen hırs |
  |---|---|---|
  | eski (gece yok), dengeli | birlik 12–17, sürgün 5–10, kral yapıcı 3–7 | 4–5 |
  | aylık, gece hamlesi boş, dengeli | birlik 14–18, sürgün 7–8 | 6–7 |
  | aylık, her gece sır arayan, dengeli | birlik 3–11, sürgün 12–23 | 3–7 |
  | mevsim, dengeli | birlik 10, sürgün 9, yenilgi 5, uzun hizmet 3, kral yapıcı 3 | 16 |
  | mevsim, hirsli | sürgün 23, yeni efendi 2, yenilgi 1… | 18 |

  Tempo kendi başına dengeyi değiştirmiyor. Simülasyondaki yapay oyuncu her gece körlemesine sır arayıp bulduğu sırları kullanmayınca düşman kazanıyor ve sürgün artıyor; gerçek oyuncu için gece hamlesi bir fırsat ve bir risk. Mevsim temposu belirgin biçimde zor (Varrow'un tahtı alması 5/30); eylem puanı 6 iken 12/30 idi, 8'e çıkarıldı.
- Dosya 315,6 KB'tan 334,6 KB'a çıktı (yeni kod ve 7 yeni simge).

## 0.5: Hikâye, gerilim ve entrika
- **Hükümdarlar yaşlanır ve ölür** (`src/hikaye.js`): 52 yaşından sonra her ay ölüm riski. Yerine mizacı farklı bir varis geçer (sert ya da ılımlı); hırs ilerlemesi %60'a, sana ilişkisi %30'a iner. Veliahdı Highmarch'ta rehine olan krallıkta Taç'a yakın büyümüş varis geçer (+25 bağlılık). Ardından "… için yas" olayı: cenazeye git, başsağlığı yaz ya da başka bir hak iddiacısını gizlice destekle.
- **Krallıklar arası savaş:** çözülmeyen sınır çekişmesi ya da senin kışkırtman iki krallığı savaşa sokabilir (en çok 10 ay). İkisi de zayıflar, Taç her ay 20 altın ve huzur kaybeder; kazananın hırsı ilerler. Konseyde "Taç barışı" önergesi (150 altın) savaşı bitirir. Krallıklar sekmesinde savaş kartı, haritada kırmızı kesik çizgi ve çapraz kılıç.
- **Varrow'un gizli yemini:** taht hırsı %55'i geçince Taç'a küskün krallar Varrow'a yemin eder. Varrow ayaklanınca yeminliler ordularının bir kısmıyla katılır ve Taç'a yardım etmez. "Kuzgunun yemini" olayı: krala bildir, (Varrow'a hizmet ediyorsan) yemine tanık ol, ya da duymamış ol. Gözcübaşı yeminleri raporlarda görür.
- **Varrow artık gerçek tehdit:** taht ayaklanmasında Varrow ordusu en az Taç ordusunun %95'i olur; konsey bu savaşta barış yapamaz ("taht davası barışla bitmez"); cephe −60'a inerse Highmarch düşer; uzayan savaşta soylular üstün tarafa geçer. Hırslar biraz daha hızlı ilerler, rehine ve bağlılık vergisi önergeleri daha zor geçer, armağan ve Mühürdar mektubu zayıfladı, aynı krallığı 6 ay içinde ikinci kez bağlılığa davet etmek yarım etki eder.
- **Saltmere borç krizi:** borç 1000'i geçince Saltmere ödeme ister: 300 öde, gümrüğü rehin ver (her ay −20 hazine, Saltmere memnun) ya da reddet (ambargo).
- **Kin:** sana ilişkisi −40'ın altına düşen hükümdar konseyde senin aleyhine para döker.
- **Yeni entrika eylemleri:** "İki krallığı kışkırt" (60 altın, 2 nüfuz; ikisinin de hırsı yavaşlar, %45 savaş çıkar, şüphe +4) ve "Saraya casus yerleştir" (80 altın, Gözcübaşı'na 40; 12 ay boyunca o krallığın satın aldığı üyeleri görürsün, hırsı yavaşlar, ara sıra sır gelir; %15 yakalanma).
- **Sunum:** son ekranında "Hikâyen" (oyunun önemli anları), ilk aylarda Gündem'in başında kapatılabilir ipuçları. Sınır olayı 10 ay arayla gelir (önceden her ay çıkabiliyordu).
- **Kayıt uyumu:** yeni alanların hepsi isteğe bağlı; 0.3 kaydı göçle, 0.4 kaydı doğrudan açılır (arayüzden "Devam et" ile denendi).
- **Ölçüm:** zorla tetiklenen 40 Varrow taht ayaklanmasında (oyuncu edilgin) önce 0 Varrow zaferi / 39 yenilgi, şimdi 18 zafer / 8 yenilgi / 14'ü 24 ayda bitmedi. 30'ar oyunluk simler (hata yok, ayda en çok 2 isteğe bağlı pencere):

  | Politika | Sonlar | Gerçekleşen hırs |
  |---|---|---|
  | dengeli | birlik 16, sürgün 8, kral yapıcı 4, yenilgi 2 | 4 |
  | hirsli | sürgün 13, idam 4, yeni efendi 4, birlik 4, kral yapıcı 3, taç 2 | 18 |
  | rastgele | sürgün 24, kral yapıcı 5, yenilgi 1 | 14 |
  | hizmetkar | sürgün 12, uzun hizmet 7, birlik 6, kral yapıcı 2, yeni efendi 2, ayrılık 1 | 24 |

  Simler her çalıştırmada biraz değişir (bir önceki hizmetkar koşusu: yeni efendi 5, birlik 2). Varrow'un tahtı alması artık sadık oyunda da görülüyor (dengeli: yenilgi 2).

## 0.4: Yüce Taç ve altı krallık
- **Dünya:** Aldric III artık Yüce Kral. Carrow, Thornwick, Saltmere, Varrow, Dunmere ve Ashcombe Yüce Taç'a bağlı krallıklar; her birinin bir hükümdarı (taçlı portre), ordusu, serveti, Taç'a bağlılığı ve sana ilişkisi var. Pell ve Kestrel Taç'a doğrudan bağlı haneler olarak kaldı. Dışarıdan yeni bir tehdit geldi: kuzey denizinin ötesinden **Draskar Ordası**.
- **Hırslar** (`src/krallik.js`): her krallık kendi hedefini kovalar; ilerleme her ay artar (bağlılığı düşük olan daha hızlı) ve 100 olunca gerçekleşir:
  - Varrow, **yüce taht**: Highmarch'a yürür. Kazanırsa Varrow tahta oturur (sen ona hizmet ettiysen "Yeni efendi" sonu, etmediysen yenilgi).
  - Thornwick, **bağımsızlık**: ayaklanır; kazanırsa kopar.
  - Carrow, **toprak**: Pell'in nehir kalelerini ister; ordumuz zayıfsa verilir (gelir −40), güçlüyse savaş.
  - Saltmere, **ticaret tekeli**: gelir −60.
  - Dunmere, **büyük sefer**: diyarı Draskar'a karşı savaşa sürükler (ordu +30).
  - Ashcombe, **konseye hâkim olmak**: Mühürdarlık bir Ashcombe adamına geçer. Sen Ashcombe'a hizmet ediyorsan o adam sensin; Mühürdar sensen koltuğun elinden gider.
- **Krallıkların davranışı:** ayda bir hırs ilerlemesi; zengin krallıklar açgözlü üyeleri satın alır; rakip krallıklar sınırda çatışır (Taç'ın hakemliği olayı); bağlılığı dibe vuran krallık ayaklanır, Taç'a küskün krallıklar asilere asker gönderir, Taç'a sadık krallıklar bize yardım eder. Bastırılan krallığın veliahdı üç yıl Highmarch'ta rehine kalır.
- **Hizmet:** Krallıklar sekmesinde ya da "Krallıkla görüş" eylemiyle bir hükümdarla görüşürsün (eylem puanı yalnız bir seçenek seçersen harcanır):
  - **Gizlice hizmet:** ayda maaş, ara sıra istekler (bir önerge ver, bir oylamada belli yönde oy ver, bir sır ver). İstek yerine gelirse güven, altın ve hırs ilerlemesi; gelmezse güven düşer, sıfırlanınca efendi seni bırakır ve mektuplarını sızdırabilir. Şüphe artar ve mektupların ele geçebilir ("Ele geçen mektup" olayı).
  - **Açık hizmet:** daha yüksek maaş, o krallığın adamları önergelerine destek verir, ama kralın gözü her ay düşer.
  - **Taç'a sadık:** teklifi krala bildir (kralın gözü +6, hırs −7), hükümdarı bağlılığa davet et (4 nüfuz), armağan gönder. Konseyde rehine, Taç payı ve armağan önergeleri.
  - Krallık elçileri kendiliğinden de gelir ("… elçisi" olayı).
- **Yeni önergeler:** her krallığın hırsını ilerleten bir önerge (Varrow'un veraset hakkı, Thornwick'e özerklik, Carrow'a nehir kalesi, Saltmere'e muafiyet, Draskar seferi, Ashcombe'a danışman sandalyesi) ve Taç'ı koruyanlar (Taç payını artır, veliahdı rehine al, Taç'tan armağan). Bağlı bir krallığa "cezalandırma seferi" açılabilir. Thornwick'e haraç önergesi kalktı; yerine özerklik geldi. Asker toplama ordu 150'yi geçince durur.
- **Yeni sonlar:** Birliğin bekçisi (12 yıl boyunca altı krallık bağlı, en çok bir hırs gerçekleşmiş, kralın gözü 60+), Yeni efendi, Bağımsız krallığın Mühürdarı (hizmet ettiğin krallık koparsa daveti kabul edersin), Parçalanma (üç krallık koparsa). Her birinin son tablosu var.
- **Arayüz:** yeni "Krallıklar" sekmesi (hükümdar portreleri, hırs çubuğu, Taç'a bağlılık, hizmet kartı ve güncel istek), "Krallık" sekmesi "Yüce Taç" oldu. Harita krallıkları, bağlılığı ve hırs yüzdesini, kopan ya da ayaklanan krallığı (tarama, alev), efendinin toprağını (altın kesik çizgi) ve Draskar gemilerini gösterir.
- **Türkçe ekler:** özel adlara ek getiren `ek()` yardımcısı (Carrow'un, Thornwick'ten, Kral Leofric'in, Carrow Krallığının). Eski metinlerdeki "Prens Edmund'in" gibi hatalar da düzeldi.
- **Kayıt uyumu:** 0.1–0.3 kayıtları (`v:1`) açılınca `gocV2` ile dönüştürülür: komşular ve Varrow, Dunmere, Ashcombe haneleri krallığa çevrilir (hane desteği hükümdarın sana ilişkisi olur), süren Varrow isyanı Varrow krallığının ayaklanması olur, ödenen haraç Thornwick özerkliğine döner.
- **Ölçüm** (`node tools/sim.js 30 …`, her biri 30 oyun, hata yok, ayda en çok 2 isteğe bağlı pencere):

  | Politika | Sonlar | Gerçekleşen hırs (30 oyunda) |
  |---|---|---|
  | dengeli (Taç'a sadık) | birlik 16, kral yapıcı 6, sürgün 8 | 0 |
  | hirsli (gizli hizmete açık) | sürgün 13, kral yapıcı 5, idam 5, taç 4, birlik 2, uzun hizmet 1 | 11 |
  | rastgele | sürgün 22, kral yapıcı 6, idam 1, birlik 1 | 4 |
  | hizmetkar (yeni: baştan bir krallığa hizmet) | sürgün 13, uzun hizmet 6, birlik 6, kral yapıcı 3, ayrılık 2 | 13 |

  Varrow'un tahtı simülasyonlarda hiç düşmedi; "Yeni efendi" sonu yalnız zorlanmış bir durumla denendi (`efendi` ve `yenilgi` yolları çalışıyor).

## 0.3: Elit görünüm
- **Portreler 2.0** (`src/portre.js`):
  - Yaş görünür: 48'den sonra saç ağarır, 50'den sonra kırışıklar, 55'ten sonra bazı erkeklerde kel; çocuk varisin yüzü daha küçük.
  - Giysi koltuğu gösterir: Serdar zırh ve omuzluk, Mühürdar altın zincir ve mühür, Hazinedar kürk yaka, Gözcübaşı koyu pelerin, Kadı siyah cübbe ve beyaz yaka, din adamları kukuleta ve kandil. Kralda taç ve ermin, varislerde taç bandı.
  - Yüz ifadesi sana ilişkiyi gösterir: dostlar gülümser, düşmanlar kaşlarını çatar.
  - Işık gölgesi, altın çerçeve; kişi penceresinde büyük portre.
- **Olay sahneleri** (`src/sahne.js`): her olayın başında bir gölge oyunu tablosu (mahkeme, yanan köy, ziyafet, gece, kıtlık, düğün, turnuva, mektup...). Ay raporunun başında mevsim şeridi (kış karı, savaşta ufukta ateş).
- **Son tabloları:** sekiz sonun her biri için büyük bir sahne (taç, naip, kral yapıcı, uzun hizmet, zindan, sürgün, başkentin düşüşü, yeni hanedan).
- **Diyar haritası** (`src/harita.js`), Krallık sekmesinde: hane toprakları ve renkleri, sadakat ve sana destek, Highmarch, nehir, Thornwick dağları, Carrow, Saltmere adaları. Durumu gösterir: savaş cepheleri cephe değerine göre ilerler ya da geriler, kuzey akını ve Varrow isyanı alev olarak, ambargo, sadakati düşen hanenin toprağı taralı, yapılan sınır kaleleri. Telefonda kaydırılabilir.
- **Ay sonu oylama sayımı:** her önergede üyelerin oyları portreleriyle tek tek düşer, sonunda "Kabul", "Ret" ya da "Veto" mührü basılır.
- **Arayüz cilası:** süslü köşeli çift yaldız çerçeveli paneller, pencerelerde süs çizgisi ve açılış geçişi, önergelerde önerenin hane renginde mühür, sekme ve düğme cilası, giriş ekranında boş taht tablosu.
- Hareketi azalt ayarında bütün canlandırmalar durur; sonuçlar yazıyla da verilir.
- Ölçüm: salon çizimi ~1,7 ms (portreler daha ayrıntılı), harita ~6 ms (yalnız Krallık sekmesinde), bütün sahneler toplam ~1,4 ms; `index.html` 195 KB → 250 KB.

## 0.2: Konsey salonu
- Ana ekrandaki masa, mum ışığında bir taht salonuna dönüştü:
  - **Vitraylar:** iki sivri kemerli vitray pencere. Camın ve içeri düşen ışığın rengi mevsime göre değişir; kışın pervazda kar olur, dışarıda kar yağar. Işık huzmelerinde toz zerreleri süzülür.
  - **Taht:** kürsü üstünde kadife ve altın taht, önünde halı.
  - **Sancaklar:** iki kraliyet sancağı, yanlarında konseydeki hanelerin ve senin hanenin sancakları.
  - **Sandalyeler:** her koltuğun yüksek sırtlı kadife sandalyesi; boş koltuk boş sandalye olarak görünür.
  - **Masa:** cilalı ahşap masa, beş titreyen mum.
- **Masadaki durum göstergeleri:**
  - Gündemdeki önerge sayısı kadar tomar.
  - Savaş varken cephe işaretli harita.
  - Kral hastalanınca (sağlık 40'ın altı) tahtın yanında bir hekim belirir, kralın yüzü solar, levhada "hasta" yazar.
- Oyuncunun koltuğunun altında altın ışık halkası.
- Masaüstünde salon daha geniş (560 px).
- Mum alevi ve toz zerreleri "hareketi azalt" ayarında durur.
- Ölçüm: çizim ~0,9 ms; `index.html` 183 KB → 195 KB.

## 0.1: İlk oynanabilir sürüm
- Koltuk seçimi, önerge ve oylama, lobi, eylemler, sırlar, konseyden yönetilen savaş, veraset, yükseliş ve 8 son.
