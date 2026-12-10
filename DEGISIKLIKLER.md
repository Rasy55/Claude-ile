# Değişiklik notları

## Sürüm 1.3.3: Olay denetimi
- Yaralı askerler penceresi saray salonu yerine ordugâh sahnesiyle açılıyor.
- Usta taşçı daha sık geliyor: kasada eserin bedeli kadar altın olması yetiyor (önce bedelin yaklaşık iki katı gerekiyordu; 800 turluk ölçümde yalnız 1 kez çıkmıştı).
- Ölçüm (4 tohum × 200 tur): yeni 20 olay bütün pencerelerin %24'ü; en sık yeni olay 44 turda bir. 20 olayın hepsinin telefon görüntüsüne bakıldı, hepsi kaydırmasız sığıyor.

## Sürüm 1.3.2: Temizlik
- Yeni olay metinleri gözden geçirildi; 13 düzeltme. Örnekler: "Kralın hazinedarı" → "Kralın müfettişleri", "Hoş geldiler" → "Kervanı karşıla", seçenek adları emir kipine çekildi ("Meydana çeşme yaptır", "Oruç ve dua ilan et").
- Hacı kafilesi penceresi saray içi yerine yol sahnesiyle açılıyor.
- Kod: başka dosyada yeniden yazılan dört fonksiyonun ölü asıl gövdeleri boşaltıldı (`bDeal`, `bBest`, `assault`, `hireMerc`); hiç kullanılmayan `armyTxt` ve `simBattle` silindi. Oyun davranışı değişmedi.

## Sürüm 1.3.1: Daha az tekrar
- Aynı saray olayı ya da entrika olayı en sık 5 yılda bir çıkar (önce 3 ve 2,5 yıldı). "Vasalın yardım istiyor" daha seyrek.
- Hata düzeltmesi: savaş kötü giderken düşmanın teslimiyet şartlarını reddedersen pencere artık her tur yeniden açılmıyor; en erken 4 tur sonra gelir. "Beyaz barış önerisi" için de aynısı geçerli. Bir ölçümde bu pencere 200 turda 20 kez açılmıştı.

## Sürüm 1.3.0: Olay havuzu
- 20 yeni olay eklendi; rastgele olay havuzu 22'den 42'ye çıktı. Her biri bir ikilem kurar ve bedelleri şehir büyüdükçe artar:
  - **Doğa:** nehir taşkını (set çek, suyu komşu lordun ovasına ver ya da tarlaları feda et), kurt sürüsü, erken don, kuyruklu yıldız.
  - **Şehir:** değirmenci payı, kalp akçe, şifacı kadın, hacı kafilesi, keşişlerin yazıhanesi, usta taşçı (heykel mi, çeşme mi?).
  - **Ordu ve siyaset:** başıboş paralı bölük, yaralı askerler, komşu lordla ortak kervan, bağımsızlıkta kendi sikkeni bastırmak.
- **Zincir olaylar:** seçimin sonucu birkaç tur sonra gelir.
  - **Kaçakçılar:** göz yumarsan iş sonunda duyulur. Vasalsan kralın hazinedarı hesap sorar; bağımsızsan kaçakçılar liman ister.
  - **Taş köprü:** sağlamı pahalı ama kalıcı ticaret getirir; ucuzu çökebilir.
  - **Kayıp kervan:** arama ekibi ya kervanı bulur ya da bir fidye mektubu getirir; ödersin, baskın yaparsın ya da reddedersin.
- Şifacıyı korursan bundan sonraki salgınlarda kayıp üçte bir azalır.
- **Tekrar azaldı:** aynı sır artık 10 yıl içinde yeniden satılmaya çalışılmıyor ("Fısıltı"). Kralın ziyafeti en sık 6 yılda bir. "Komşu lord yardım istiyor" daha seyrek.
- Olay sahnelerine taşkın, kurt ve köprü çizimleri eklendi.
- Güvence: bir olay penceresinde bütün seçenekler pasif kalırsa sonuncusu her zaman seçilebilir; oyun kilitlenmez.

## Sürüm 1.2.5: Görsel paneller
- Başlangıç ekranında Blackwater'ın ilkbahar manzarası görünüyor.
- Paneller artık durumunu resimle de gösteriyor:
  - **Halk:** meydandaki kalabalık, sınıfların oranında renklenir.
  - **Pazar:** renkli tenteli tezgâhlar.
  - **Ordu:** her 10 asker için bir figür; kalkanlı, mızrakçı, okçu ve atlı ayrı çizilir.
  - **Diplomasi:** kralın taht salonu.
  - **Hanedan:** salonda sen, eşin ve çocukların.
- Diyar haritasında bir şehre dokununca şehrin kendi görünüşü çıkar: ev sayısı nüfusa, sur yüksekliği sur seviyesine, manzara araziye bağlıdır (dağ, orman, tepe, bozkır, kıyı). Sancak sahibinin rengindedir.

## Sürüm 1.2.4: Mevsim şeridi
- Tur raporunun üstünde artık Blackwater'ın nehir kıyısını gösteren küçük bir şerit var ve mevsime göre değişiyor. İlkbaharda ağaçlar çiçek açar ve kuşlar uçar, yazın buğday sararır, sonbaharda yapraklar düşer ve tarlada ekin yığınları belirir, kışın kar yağar ve nehir donar.
- Savaştayken uzak tepede bir ordugâh ve duman görünür.
- Başarım ya da görev tamamlanan turlarda bu şeridin yerine kutlama şeridi çıkar.

## Sürüm 1.2.3: Kutlama sahneleri
- Hırs aşaması, zafer (taç, taç giyme, hanedan zaferi), şehir satın alma ve naiplik pencerelerinde artık sahne var. Kutlamalarda krallığının renginde flamalar ve saçılan yapraklar görünür. Taç giyme sahnesinde tahtın üstünde taç ve kırmızı halıda bekleyen kalabalık bulunur.
- Şan defterine bir başarım yazıldığında ya da bir görev tamamlandığında tur raporunun üstünde küçük bir kutlama şeridi çıkar. Yeni bir açılır pencere eklenmedi.

## Sürüm 1.2.2: Sahneler
- Olay pencerelerinin üstünde artık elle çizilmiş küçük bir sahne var. Tarla, maden, kent sokağı, saray salonu, gece, yol ve ordugâh olmak üzere 7 sahne türü bulunur ve olaya göre seçilir. Yangında ev alev alır, vebada kapılar işaretlenir, kuraklıkta güneş yakar.
- Sahneler mevsime uyar: kışın kar yağar, sonbaharda yapraklar sararır. Saray sancakları bağlı olduğun krallığın rengindedir.
- İç düzen: kayıt ve başlangıç ekranının kullanılmayan eski kodları temizlendi. Olay penceresi ses ve sayaç sarmalayıcıları tek parçada birleşti. Oyuncu açısından davranış değişmedi.

## Sürüm 1.2.1: Güvence
- **Kayıtların yedeği:** oyun her kayıtta bir önceki sağlam kaydı yedek olarak saklar. Kayıt bozulursa oyun yedekten açılır ve bunu sana söyler; en fazla birkaç dakikalık ilerleme kaybolur.
- Hem kaydı hem yedeği bozuk olan yuva artık "boş" görünmez. "Kayıt bozuk" diye işaretlenir ve silinebilir. Yeni oyun o yuvaya ancak bunu belirterek yazılır.
- Tarayıcı oyunu kaydedemiyorsa (gizli pencere, dolu depolama) günlükte bir kez uyarı çıkar.
- **Renk körlüğü:** haritadaki şehir adlarının yanında ve göstergede krallık amblemi var (Whitebrook taç, Ironcrag kule, Khanmoor at başı, Bluecoast yelkenli, Flintgate terazi). Renkleri ayırt edemeyen oyuncular krallıkları simgeden tanıyabilir.
- Başlangıç ekranında senaryo kartlarının açıklaması masaüstünde kelime kelime alt alta diziliyordu; düzeltildi.

## Sürüm 1.2: Denge
- Paralı asker daha iyi değerde: 30 asker, 10 tur, bakım 10 altın/tur (önceden 20 asker, 8 tur, 14 altın).
- Reddedilen diplomatik teklif (anlaşma, evlilik, ittifak…) 3 tur boyunca aynı lorda yeniden sorulamaz.
- Sınır beyi: Ironcrag ordusunun büyük kısmı başka cephede, Whitebrook daha güçlü; ilk aylarda kaleni kendin tutmalısın.
- Yeni altın harcama yerleri:
  - **Hayır vakfı** (Halk): bütün sınıflara 8 tur boyunca +6 memnuniyet, ün +15.
  - **Turnuva** (Ordu): ordu deneyimi +30, ün +20, lordların görüşü artar.
- Yeni başarım: Hayırsever.

## Sürüm 1.1: Savaş alanı
**Kart savaşı**
- El artık kalıcı: 4 kart, oynanan kartın yerine yenisi gelir.
- İzci raporu güven yüzdesi verir ve muhtemel emri adıyla söyler.
- Her kartta tahmini kayıp ve gücün hangi birliklerden geldiği yazar.
- Savaşın nasıl bittiği ekranda ve sonuçta yazılı.
- Düşman artık senin elini tartarak oynar. Otomatik savaş izci raporunu iyi kullanamaz, elle oynamak daha iyi sonuç verir. Simülasyonda eşit güçte otomatik %51, iyi oyun %61, izciyi doğru okuyan %99 kazandı.

**Derinlik**
- Savaş öncesi 4 dizilim.
- Mevsime göre 6 hava durumu; yağmur ve karın görsel efektleri var.
- Komutan seçimi (sen ya da çocukların): uzmanlık kartı, beceri gelişimi, yaralanma.
- Ordu deneyimi: 4 kademe.

**Testten sonra**
- Küçük ordunun morali kayıplarda daha yavaş çöker.
- Savaş ilanı penceresi artık ilk çarpışmadan önce çıkar.
- Hücumdan önce gedik ve erzak durumunu gösteren onay penceresi.
- Lağımın sonucu pencereyle bildirilir.
- Orta boy ekranlarda kartlar kesilmez.

**Kuşatma**
- Erzak, gedik, kamp hastalığı ve günlük erzak gideri.
- Mancınık, lağım, teslim çağrısı.
- Altı özel hücum kartı ve sur görseli.
- Kuşatma altın ve odun harcatarak geç oyunda biriken altına bir kullanım alanı açar.


## Sürüm 1.0.1 — doğrulama turu düzeltmeleri
Yapay zekâ oyuncularla iki uzun deneme (Sınır beyi 50 tur, Sürgün varis 55 tur, telefonda) sonrası:
- İlk turda kurulan eserin (ör. Nehir Limanı) kayda geçmemesi ve iki kez ücret alması düzeltildi.
- Pazar arbitrajı daha da kısıldı: mesafe maliyeti %4 → %7/durak, alım-satım fiyatı daha hızlı kayar.
- Deniz ticareti: miktar stoğa kırpılır, tahmin yakın pazar fiyatına göre (taban fiyatın %70–110'u), korsan sonucu açıkça zarar olarak yazılır.
- Tımar satın alma bağımsızken de mümkün (komşu krallıkların vasallarından, kral görüşü −20); düğme pasifse nedeni yazılır.
- Sınır beyi: açılış günlüğü doğru efendiyi yazar, başlangıç altını paralı askere yeter.
- Sürgün varis: "senin efendin" satırı kaldırıldı.
- Barıştan sonra ordu yabancı şehirde kalmışsa da eve döner.
- "Kendi seferimi yapacağım" sözü meydan savaşı kazanmakla da tutulur; koşul metinde yazılı.
- Görev bitimine 2 tur kala uyarı; otomatik alım çok altın yakarsa uyarı.
- Pazar düğmelerinde "birim fiyat" ifadesi, hırs penceresinde "Bir yıl geçti" yerine doğru metin, koltuk mesajında ses uyumu.

## Sürüm 1.0 — "Kervan ve Kılıç" (Aralık 2026)

### Yeni
- **Başlangıç senaryoları:** Nehir lordu, Sınır beyi, Sürgün varis.
- **Deniz ticareti:** limandan iki uzak pazara gemi seferi, fırtına/korsan riski, refakat; "Deniz aslanı" başarımı.
- **Hedef sistemi:** 5 hırs × 3 aşama, süreli görevler, 22+ başarım, puan ve rütbe, oyun sonu tarihçesi, en iyi skorlar.
- **Kral modu:** kendi divanın, yasalar, koltuk atamaları, vasal sadakati, asker toplama, toprak bağışı, vasal olayları, taç sonrası koalisyonlar.
- **İlk adımlar:** 8 ödüllü öğretici görev ve sekme ipuçları.
- **Cila:** 3 kayıt yuvası, otomatik kayıt, ses efektleri, diplomasi hızlı geçiş çipleri, lord şehri satın alma, yeni olaylar.
- Oyunun adı "Kervan ve Kılıç" oldu.

### Denge
- Al–sat arbitrajı kapatıldı (fiyat makası, oyuncu alımı stoğu iki kat oynatır).
- Hediyelerin gücü azaltıldı, aynı lorda sık hediye azalan getiri verir.
- Vasal gelirine şehir başına tavan.
- Erken ölümler azaltıldı; oyuncunun ölüm olasılığı 45 yaş altı yarıya indi.
- Kuşatma, sur ve garnizona göre yavaşladı.
- Turda en fazla iki isteğe bağlı açılır pencere.
- Barış teklifi tekrarına bekleme süresi.

### Düzeltmeler
- Yiyecek göstergesi ile danışman uyarıları artık aynı tahmini kullanıyor.
- Tur raporunda tekrarlayan satırlar giderildi.
- Aynı adlı varise "II" eklenir; kadın–kadın evlilik önerisi giderildi; Türkçe ek uyumu (ör. "Şansölyesi").
- Savaş kartları kısa ekranlarda kesilmiyor; yapay zekâ aynı kartı üst üste oynamıyor.
- Barıştan sonra ordu yürümeye devam etmiyor; şehri kalmamış kral listeden çıkıyor.
- Etiketsiz düğmelere erişilebilir adlar eklendi.
