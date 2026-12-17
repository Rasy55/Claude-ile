# Değişiklik notları

## Sürüm 0.10: Kanuni, Cengiz Han, Napolyon
- Kanuni Sultan Süleyman: Belgrad, Rodos (lağım, şövalyelerin onurlu çıkışı), Mohaç, Viyana (yağmur, kış), Zigetvar sonsözü; 5 ara sahne.
- Cengiz Han: Çakırmavut (beş ateş), Yehuling, Buhara (Otrar olayı hikâyede), İndus; 4 ara sahne.
- Napolyon: Toulon, Arcole, Austerlitz (sis, Pratzen tuzağı), Waterloo (Prusyalılar); 5 ara sahne.
- Yeni birlikler: hat piyadesi, İmparatorluk Muhafızları, kirasiyer, hussar. Her yeni sefere kitapçık kartları ve iki komutan hamlesi.

## Sürüm 0.9: Sefer sistemleri ve Selahaddin
- Zorluk: Tarih meraklısı / Komutan / Cihangir (düşman sayısı, moral, izcilerin doğruluğu).
- Ordu savaştan savaşa taşınır: kayıplar gücü düşürür, zaferden sağlam çıkan birlik türleri kıdem kazanır (I–III). Haritada Ordugâh: dinlendir, paralı asker tut.
- Düşman planları (merkezden yüklenme, kanattan dolanma, bekleme) ve izci raporu. Yalnız düşmanın tarihte beklediği açık meydan savaşlarında; saldıran düşmanlarda planlar pasif oyuncuya kazandırdığı ölçüldüğü için kapalı.
- Komutan hamleleri: her seferde iki, savaş başına birer kez (⚑ düğmesi).
- Savaş sonrası özet: iki ordunun gidiş grafiği, dönüm noktası, olaylar, düşmanın planı.
- Ortam sesi (dosyasız), tarih kitapçığı (kaynaklı kartlar), dikey ekranda haritanın bölüme yakınlaşması.
- Yeni yapay zekâ türü `kol`: düzenini bozmadan yürüyen ordu (Arsuf).
- Selahaddin Eyyubi seferi: Hıttin, Kudüs, Arsuf; 4 ara sahne.

## Sürüm 0.8: Savaş ekranı elden geçti
Taktik savaş oyunlarının yerleşik kalıplarıyla karşılaştırıldı (birlik üstü sancak, birlik kartları, güç çubuğu, emir hedeflerini gösterme, saldırı öncesi tahmin, sürükleyerek yön). Çizimler ve simgeler bizim.
- Birlik sancakları ekran pikselinde: tür simgesi, asker ve moral çubuğu, son kaybın kırmızı izi, komutan yıldızı, "kaçıyor" durumu. Telefonda artık okunuyor.
- Ordu şeridi: her birliğin kartı (güç, moral, çarpışıyor/kaçıyor/gizli); dokununca seçer. Geniş ekranda sol sütun.
- Ordu gücü çubuğu: iki ordunun kalan askeri.
- Emir okları; ⌖ ile bütün birliklerin emirleri ve adları. Plan emirleri kesik çizgiyle.
- Saldırı tahmini: düşmana sürüklerken ya da fareyle üstüne gelince "Üstün/Dengeli/Zor" ve nedenleri; saldıran birliğin panelinde de.
- Sürükleyerek emir: birliği hedefe sürükle; seçiliyken yere basıp kaydır, oraya gider ve o yöne bakar. Dizilişte de çalışır.
- Mesajlar artık düşmanın üstüne düşmüyor (telefonda panelde tek satır, genişte sağ sütun). Başlık kısaldı.

## Sürüm 0.7: Timur seferi ve belgeler
- Timur: Delhi (filler, hendek, rivayete göre ateşli develer), Sivas'tan dolanma, Çubuk'un suyu, Tatarlarla gizli anlaşma, Ankara (saf değiştirme olayı, Sırp şövalyeleri), Esir Sultan. 4 ara sahne.
- Yeni birlik: Yeniçeri okçuları (1402'de yeniçeriler henüz tüfekli değildi). Ateşli develer planda kendiliğinden ilk file salınır.
- Belgeler yeni yapıya göre güncellendi; Alparslan savaşları yeni mekaniklerle yeniden ölçüldü.

## Sürüm 0.6: Büyük İskender seferi
- Granikos, İssos, Tyros (denize set, kuşatma kuleleri, gemiden çıkarma), Gaugamela (tırpanlı arabalar, saflarda koridor). 5 ara sahne.
- Kuşatma makineleri artık dost birliklerin yolunu tıkamıyor (Tyros'un dar setinde bütün ordu kilitleniyordu).

## Sürüm 0.5: Hannibal seferi
- Alpler (karla geçiş hedefi), Trebia, Trasimene (sis, yürüyüş kolu, pusu), Cannae, Zama (tarihte yenilgi). 6 ara sahne.
- Kar, sis, göl ve uçurum engelleri; fil, cirit, falanks ve Roma birlikleri.

## Sürüm 0.4: Sefer seçimi, ara sahneler, Fatih seferi
- Açılışta sefer seçimi; kayıtlar sefer başına ayrı. Kaynak `src/` altına bölündü, `build.py` derliyor.
- Hareketli çizim ara sahneler (atlanabilir, hareket azaltmaya uygun); Alparslan'a 4 sahne.
- Fatih: Rumeli Hisarı, İstanbul kuşatması (toplar, gemiler karadan), Belgrad (Hunyadi takviyesi, tarihte yenilgi), Otlukbeli (araba siperi). 6 ara sahne.
- Siper, takviye, ordu çözülmesi, top ve tüfek, oku biten birliğin göğüs göğüse geçmesi.

## Sürüm 0.3: Planlar savaş alanına uyuyor
- Hiçbir plan artık donup kalmıyor: uzun süre çarpışma olmazsa plan ileri kayıyor; kuşatmada her plan mancınıkları menzile sürüyor, gedik açılınca içeri giriyor. Ani'de Savunma, Yıpratma, Hilal ve Pusu süre dolduruyordu, şimdi kazanıyor.
- Birlikler gediği kendileri buluyor, sağlam sura takılmıyor.
- Savaşa özel hatlar (Rey'de dere kıyısı), ağır atlıların okçulara karşı kısa yüklenmesi, pusuda sabır süresi.
- Hilal'de atlı okçular tetiklenmeden önce de taciz ediyor; Malazgirt'te Hilal 6/6, Rey'de 4/4.
- Plan seçicide, o savaşta zayıf kalan planlar nedeniyle işaretli.

## Sürüm 0.2: Arazi ve savaş planları
- Savaş alanlarına orman, tepe, bataklık ve geçitli dere geldi; her birinin etkisi var (hız, düzen, ok, menzil, savunma). Dört savaşın arazisi yeniden çizildi.
- Ormandaki birlik düşmana görünmez, pusudan saldırınca 6 sn bonus alır ve düşmanın moralini sarsar. Dizilişte "pusu yerlerine" birlik konabiliyor.
- Hazır savaş planları: Savunma hattı, Yıpratma, Hilal, Pusu, Genel hücum, Tam elle. Sol/merkez/sağ/yedek rolleri. Elle emir verilen birlik plandan çıkar, "Plana bırak" ile döner.
- Planda Sultan sağlam düşmandan kenara çekiliyor, yalnız çözülen düşmana dalıyor.
- Malazgirt: tarihe uygun diziliş (merkezde gulamlar, kanatlarda atlı okçular); Bizans tagma ve katafraktları %10 güçlendi; Romanos daha temkinli.
- Sefer haritası: Kafkas, Toros, Zagros, Elburz, Karadeniz dağları ve Kopetdağ; Deşt-i Kevir, Suriye Çölü, Karakum; Aras, Kura, Kızılırmak; nehir adları.
- Ölçüm tablosu `docs/tasarim.md` içinde. Duman testi artık plan seçmeyi ve koruluğa yerleştirmeyi de dokunarak sınıyor.

## Sürüm 0.1: I. Sefer, Alparslan
- İlk sürüm. 5 bölüm, 13 karar (9'unun tarihî karşılığı var), 4 oynanabilir savaş: Rey, Ani kuşatması, Ahlat öncü çarpışması, Malazgirt.
- Savaş: durdurulabilir gerçek zamanlı 2D; moral, düzen, kanat saldırısı, atlı hücumu, taciz, sahte kaçış, ok ikmali, sur ve mancınık.
- Sefer haritası, kayıt (tarayıcıda), son ekranında tarihe uygunluk ve komutanlık puanı.
- Testler: `tools/duman.js` (telefon ve masaüstünde hatasız baştan sona), `tools/denge.js` (ölçüm `docs/tasarim.md`).
