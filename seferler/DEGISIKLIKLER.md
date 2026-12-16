# Değişiklik notları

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
