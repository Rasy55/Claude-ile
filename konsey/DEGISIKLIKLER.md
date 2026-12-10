# Taç ve Gölge: değişiklik notları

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
