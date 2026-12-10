# Taç ve Gölge: değişiklik notları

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
