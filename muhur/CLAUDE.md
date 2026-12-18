# Beş Mühür: Claude için proje rehberi

Kervan ve Kılıç'tan ve Taç ve Gölge'den ayrı bir oyundur. Kökteki CLAUDE.md'nin genel kuralları (Türkçe konuş, özgünlük, ölç sonra söyle, dürüst rapor, git akışı) burada da geçerli.

Tarayıcıda tek dosyadan (`index.html`) çalışan, üstten bakışlı, piksel sanatlı bir fantastik rol yapma oyunu. Oyuncu üç sınıftan birini seçer, Velmora diyarında 1'den 20. seviyeye çıkar; beş bölgede görev yapar, her bölgenin sonunda tek başına girilen bir zindanda bir boss'u yener.

## Değişmez kurallar
- **Özgünlük:** Tür WoW benzeri ama dünya, ad, sınıf, yetenek adları ve görseller bizim. Var olan bir oyunun adını, ırkını, yeteneğinin adını ya da görünüşünü kopyalama.
- **Görseller kodla çizilir:** Bütün piksel sanat `src/piksel.js`'de prosedürel üretilir. Dışarıdan sprite yüklenmez. Simgeler game-icons.net'ten (CC BY 3.0), yazı tipleri Google Fonts'tan (Cinzel, Alegreya Sans; OFL).
- **Tek dosya:** Oyun dış kaynak yüklemez; yazı tipleri hariç her şey `index.html` içinde gömülüdür.
- **Rastgelelik:** Oyun mantığında yalnız `R()` (tohumlu). `Math.random` yalnız sesin ve yeni oyunun tohumunda kullanılır. Testler tohumla tekrarlanabilir olmalı.
- **Kayıt uyumu:** Kayıt anahtarı `besmuhur1`, sınıf başına bir kayıt. `G`'ye alan eklersen eski kayıtta olmayabileceğini varsay; `kayitTamamla()` içinde varsayılanını ver.

## Kod düzeni (`src/`, `build.py` sırasıyla birleştirir)
| Dosya | İçerik |
|---|---|
| piksel.js | Piksel çizim motoru: insansı, dört ayaklı, örümcek, golem, ruh, kuş üreticileri; zemin karoları; nesneler; simge (`ic`) |
| cekirdek.js | `G`/`W` durumu, `R()`, giriş, kayıt, XP eğrisi, seviye atlama |
| veri.js | Düşmanlar, bölgeler (ilgi noktaları, kamplar, yollar), zindanlar, NPC'ler, 40 görev, eşya üretimi |
| siniflar.js | Üç sınıf, 24 yetenek, 24 yetenek seçimi, kaynaklar (öfke, mana, ısı, nur) |
| savas.js | Hasar/şifa formülleri, etkiler (buff), büyü okuma, mermiler, uyarı alanları, ölüm, ganimet |
| oyuncu.js | Hareket, çarpışma, hedef seçme, otomatik saldırı, yetenek kullanma, iksir, diriliş |
| yz.js | Düşman yapay zekâsı, akış alanı (BFS) ile kovalama, sürü çekme, bağ kopması, düşman yetenekleri, doğurucular |
| boss.js | Beş boss betiği (Grell, Vessa, Demir Bekçi, Ysolde, Malakar), boss odası kapısı |
| harita.js | Bölge ve zindan üretimi, hızlı piksel tamponu, zemin ön çizimi, küçük harita |
| gorev.js | Görev akışı, görev oku hedefi, NPC konuşması, etkileşimler, harita geçişleri, keşif, satıcı |
| cizim.js | Dünyayı çizme, ışık/karanlık, parçacıklar, uyarı alanları, üst katman (uçan sayılar, isimler, balonlar, görev oku) |
| arayuz.js | HTML arayüzü: çerçeveler, eylem çubuğu, paneller, diyalog, bildirimler, dokunmatik çubuk |
| ses.js | Web Audio efektleri ve bölgeye göre ortam müziği |
| giris.js | Başlangıç ekranı, oyun döngüsü, tuşlar, yeni oyuncu ipuçları, test kancaları (`window.__M`) |
| efekt.js | Savaş hissi: vuruş durması, savuruş yayı, geri tepme, pikselle dağılma, şok halkası, anlık ışık, art görüntü, boss girişi, ganimet uçuşu. Var olanları sarmalar, mantığa dokunmaz |
| mobil.js | Dokunmatik: yüzen çubuk, Saldırı + yetenek yayı, otomatik hedef ve yaklaşma, yol bulan dokun-yürü, bağlam düğmesi |
| normal.js | HD-2D için sprite ve zemin normal haritaları (kenar uzaklığından kubbe + parlaklık dokusu); zemin bayrakları: su, lav, boşluk |
| hd2d.js | HD-2D çizici: renk/normal/ışıksız katmanlar, WebGL2 ışık geçişi (güneş + 48 nokta ışık), bloom, alan derinliği, renk ayarı; güneş gölgeleri, rüzgâr, ezilme; Grafik kalitesi ve kendiliğinden düşürme |

- **Durum:** `G` kaydedilen oyuncu durumu (seviye, görevler, eşya, seçimler). `W` çalışma durumu (harita, varlıklar, mermiler, alanlar); kaydedilmez, haritadan yeniden kurulur.
- **Genişletme:** Kervan'daki gibi `function` bildirimleri sonraki bir dosyada sarmalanabilir.
- **Simgeler:** Yeni bir game-icons adı kullanırsan `ICONS_JSON=/yol/icons.json python3 build.py` ile derle; `icons_subset.json` yenilenir. Derleme "EKSİK SİMGE" yazarsa ad yanlıştır.

## Her değişiklikten sonra
1. `python3 build.py`
2. `tools/lint.sh` → "LINT temiz"
3. `tools/run-tests.sh` → her test GEÇTİ (hızlı set ~4 dk: duman, kayıt, boss-ölüm, mobil dokunma, efekt, performans, görsel, düşman dengesi). Büyük değişiklikte `tools/run-tests.sh --uzun` (bot üç sınıfla oyunu baştan sona oynar, ~10 dk).
4. Görüntüyü etkileyen bir değişiklikte `node tools/tests/gorsel.js` çalıştır ve `tools/out/shots/gorsel_*.png`'lere gerçekten bak.
5. Savaş, sınıf, düşman ya da boss sayısı değiştiyse `muhur-olcum` becerisiyle önce/sonra ölç (`node tools/denge.js boss|mob`).
6. `DEGISIKLIKLER.md`'ye not; oyuncuyu ilgilendiriyorsa `KILAVUZ.md`.

## Denge hedefleri (ölçümle kontrol et)
- Sıradan düşman (aynı seviye, tek): 4–15 sn'de ölür; üçlü paketten sağ çıkılır.
- Boss (o seviyede, "seçkin" ekipmanla, bot): Savaşçı ve Işık Muhafızı ≥%80 kazanır; Büyücü (zor sınıf) ≥%50; süre 50–180 sn.
- Tam oyun (bot): üç sınıf da baştan sona bitirir; boss'lara 5, 9, 13, 16–17, 20. seviyelerde varılır.
- Ölçüm sonuçları ve gerekçeleri `docs/tasarim.md`'de.

## Geçmiş kararlar (neden böyle)
- Doğurucular, oyuncu 80 birimden uzaktaysa yeniden doğar (150 iken kampta bekleyen oyuncu için düşman hiç gelmiyordu).
- Düşman bağı 420 birim; 260'ın ötesinde 6 sn hasar almazsa döner. Önceki 230 birim, kaçarak savaşan büyücüde düşmanı sürekli sıfırlıyordu.
- Boss odası kapısı kapanırken oyuncuyu içeri alır (eskiden duvara hapsediyordu). Engelin içinde kalan varlık serbestçe çıkabilir.
- Pencereler açıkken yürünebilir; 5. seviyedeki yetenek seçimi penceresi oyuncuyu kilitliyordu.
- Savaşçının Yarma'sı %20 can çalar: ilk boss'ta (Grell) iyileşme aracı olmayan savaşçı kazanamıyordu.
- Büyücüde Buz Zırhı 8., Işınlanma 10. seviyede: Vessa'da (8) büyücünün hiç savunması yoktu.
- Görev oku önce haritadaki en yakın canlı hedefi gösterir; yoksa oyuncunun dibinde olmayan doğma noktasını.
- Vuruş durması ve ağır çekim yalnız gerçek zamanlı döngüde (`dongu`) uygulanır; bot ve ölçümler `guncelle`'yi doğrudan çağırdığı için etkilenmez.
- Telefonda soldaki dokunuş, parmak 10 pikselden fazla kayınca çubuk olur; kısa dokunuş yine hedef/konuş/yürü sayılır (sol yarıdaki NPC'ye dokunulamıyordu).
- Yetenek yayı sabit yuvalarda (iç halka 108, dış 176 px): eşit aralıklı dizilimde 3 düğme üst üste biniyordu.
- Mobil düzen `(pointer:coarse)` ile açılır; masaüstünde denemek için adrese `#dokun` ekle.
- HD-2D'de dünya üç düşük çözünürlüklü tuvale çizilir: ışık alan şeyler renk tuvaline (`CiftG` aynı anda normal tuvaline de yazar; yalnız `_nm` işaretli sprite'ların normali çizilir), efektler/uyarılar/çubuklar ışıksız tuvale (`UNL`). Yeni bir çizim eklerken hangisine gideceğini seç: ışıktan etkilenmesi gerekmiyorsa ışıksız katman.
- Çizimde `R()` kullanılmaz (tohumlu oyun rastgeleliğini kaydırır); titreme gibi şeyler zamanla (`W.zaman`) yapılır. Süs otları `nesneKoy` yerine doğrudan eklenir, çünkü `nesneKoy` `R()` tüketir.
- Performans testi HD'de işlemci payını ölçer; başsız Chrome'da GPU yazılımla taklit edildiği için GPU süresi ölçülemez. Gerçek cihazda kare arası 26 ms'yi aşarsa kalite kendiliğinden düşer.
