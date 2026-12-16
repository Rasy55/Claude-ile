# Komutanın Yolu: Claude için rehber

Kervan ve Kılıç'tan ve Taç ve Gölge'den ayrı üçüncü oyun. Kökteki CLAUDE.md'nin genel kuralları (Türkçe konuş, ölç sonra söyle, dürüst rapor, git akışı) burada da geçerli.

Tarihi bir komutanın hayatını bölüm bölüm oynatan tarayıcı oyunu. Her bölüm: hikâye sayfaları → kararlar (her kararın ardından "Tarihte" kutusu) → oyuncunun yönettiği 2D kuşbakışı savaş. İlk sefer: **Alparslan** (Rey 1063 → Ani 1064 → Halep/Ahlat 1071 → Malazgirt → Esir İmparator).

## Değişmez kurallar
- **Tarihe sadakat.** "Tarihte" kutularındaki her cümle kaynakla doğrulanmış olmalı. Emin olunmayan şey yazılmaz ya da "rivayete göre", "bazı kaynaklara göre" diye işaretlenir. Sayı (ordu büyüklüğü vb.) kaynaklar arasında tartışmalıysa verilmez. Yeni tarihî metin yazarken web araması yap ve kaynakları PR açıklamasına ekle.
- **`tarih:1` işareti** yalnız kaynakların açıkça söylediği kararlara konur. Tarihî karşılığı olmayan kararlarda hiçbir seçenek işaretlenmez ve "Tarihte" kutusu bunu söyler (puanı etkilemez).
- **Ton:** Tarafsız ve saygılı. Kıyım ve yağma gibi olaylar örtülmez ama ayrıntıya girilmez. Hiçbir halk aşağılanmaz.
- **Özgünlük:** Çizimler, haritalar ve mekanikler bizim. Var olan oyunların (Total War, Mount & Blade vb.) adını, arayüzünü ya da görünüşünü kopyalama.
- **Tek dosya:** Oyun `index.html`'dir, derleme yok. Dış kaynak yalnız Google yazı tipleri; yüklenmezse oyun yine çalışmalı.
- **Kayıt uyumu:** Kayıt anahtarı `komutaninYolu1` (`S` nesnesi). Yeni alan eklerken eski kayıtta olmayabileceğini varsay: `S.x||0`, `S.bayrak.x`. `yukle()` eksik alanları tamamlar; yeni bir nesne alanı eklersen orada da varsayılanını ver.
- **Rastgelelik:** Savaşta yalnız `R()` (tohumlu). `Math.random` yok. Tohum savaş adı ve deneme sayısından gelir.

## Kod haritası (`index.html` içindeki `<script>`)
1. Yardımcılar: `R()`, `sfx()` (Web Audio, dosyasız ses)
2. `T`: birlik türleri (hız, menzil, vuruş, zırh, hücum, atlıya karşı, cephane)
3. `SEFER`: bölümler ve adımlar (`sayfa` | `karar` | `savas`). Adımlarda `kosul:S=>…` olabilir.
4. `SAVAS`: savaş senaryoları. `kur(B,S)` birlikleri dizer, `olaylar` zamanla/koşulla tetiklenir, `hedef:'komutan'` düşman komutanı bozulunca kazanılır.
5. Savaş motoru: `dusun` (hedef seçimi, yapay zekâ), `hareket`, `carpisma`, `atis`, `surKaz`, `moralGuncelle`, `sonKontrol`, `adim(dt)`
6. Çizim: `araziCiz` (bir kez, ekran dışı tuvale), `ciz`, `birlikCiz`, `surCiz`
7. Arayüz: harita (`haritaCiz`), hikâye akışı (`hikaye`), savaş ekranı, son ekranı

Konsolda `__K.S` sefer durumu, `__K.B` savaş durumu, `__K.adim(1/30)` bir savaş adımı.

### Yapay zekâ türleri (`ai`)
`saldirgan` en yakına (kaçan varsa onu kovalar) · `firsatci` bekler, zayıflayan ya da düzeni bozulan birliğe dalar, `saldiriT` saniyeden sonra saldırır · `ilerle` hat halinde `ilerleme` kadar yürür, 120 içindekine saldırır · `okcu` menzilde durur, atlıysa kaçar, oku bitince ikmale döner · `tut` yerini korur · `muhafiz` komutan, ordunun arkasında durur · `yedek` olay gelene kadar bekler · `cekil` haritadan çıkar.

### Temel mekanikler
- **Moral** kayıpla düşer; ok yiyen birlik 3 sn toparlanamaz; komutan yakınsa hızlı toparlanır. 0'a inince ya da asker %22'nin altına düşünce birlik bozulur.
- **Düzen** kovalama, dere geçişi ve kaçışta düşer; zırhı zayıflatır. Bozkır taktiği bunun üstüne kurulu: atlı okçu taciz eder, "Sahte Kaçış" düşmanı peşinden sürükler, dönen birlik 6 sn ×1.45 vurur.
- **Kanat/arka** saldırı ×1.3 / ×1.8. Atlı hücumu ×1.4–1.8, mızraklıya karşı yarıya iner.
- **Sur**: parçaların canı var; mancınık kendiliğinden döver, piyade kazar. Sağlam surun iki yanındaki birlikler çarpışmaz.
- **Arazi** (`SAVAS.x.arazi.bolgeler`, `tepeler`, `dere.gecit`): `orman` yavaşlatır, oku yarıya indirir, içindekini gizler (75 birimden yakına gelen görür); gizliyken saldıran ya da ok atan 6 sn pusu bonusu alır (×1.5, hedefe moral −15). `tepe` okçu menzili +%20, aşağıdan saldırana ×0.8. `bataklik` çok yavaş, düzen bozar, atlı hücumu yok. `dere` geçit dışında yavaş. `pusu:1` olan korulara dizilişte birlik konabilir.
- **Görünürlük**: `u.gorulur` düşman tarafı görüyor mu. Yapay zekâ ve okçular yalnız görüneni hedefler; oyuncu görünmeyen düşmanı çizmez.

### Savaş planları (`PLANLAR`, `planDusun`)
Oyuncunun elle emir vermediği her birlik (`u.elle=0`) plana göre düşünür. Elle emir verilen birlik plandan çıkar; "Plana bırak" geri alır. Plan değişince bütün birlikler plana döner.
Roller (`u.rol`): `sol`, `merkez`, `sag` dizilişte konuma göre (x'in üçte biri), komutan `yedek`; oyuncu dizilişte "Rolünü değiştir" ile sabitleyebilir.
`savunma` yerini koru, atlılar dostuyla çarpışanı yandan vurur · `yipratma` atlı okçular taciz, ağırlar zayıflayana dalar · `hilal` merkeze hücum gelince merkez kontrollü çekilir (`cekiliyor`, düşmanı kovalamaya çeker), kanatlar yandan sarar, merkez dönüp vurur · `pusu` korudakiler gizli bekler (yakına gelen ya da dostumuzla çarpışan düşmana baskın), atlı okçular düşmanı korulara çeker · `hucum` herkes saldırır, kuşatmada piyade kapıya · `elle` plan yok.
Komutan her planda sağlam düşman yaklaşınca kenara çekilir, yalnız çözülen ve çevresi boş düşmana dalar.
Savaşa uyum (`SAVAS.x.planAyar[plan]`): `hatY` ön hattın kayacağı y, `sabir` hareketsizlikten sonra ileri kayma süresi (vars. 18 sn, adım 110, en çok `maxIleri` 440), `pusuSabir`. `zayifPlan[plan]` seçicide uyarı metni. Kuşatmada her planın ortak bir sur aşaması var (mancınık menzile, piyade gediği bekler, gedikten geçiş `hareket` içinde). Bir plan "donuyorsa" önce `planAyar` ile çöz, planın kendisini değiştirmeden önce bütün savaşlarda ölç.

## Her değişiklikten sonra
1. `node tools/duman.js telefon` ve `node tools/duman.js masa`: ikisi de `ERRS none` demeli. Ekran görüntüleri `tools/out/` altında; değişen ekranlara gerçekten bak.
2. Savaş sayısı, birlik ya da yapay zekâ değiştiyse `node tools/denge.js 6` ile önce ve sonra ölç. Hedefler aşağıda.
3. `DEGISIKLIKLER.md`'ye kısa not.
(Playwright kökteki `tools/node_modules`'tan gelir: `cd ../tools && npm install`. Tarayıcı `/usr/bin/google-chrome`; başkası için `CHROME=` ver.)

## Denge hedefleri (`tools/denge.js`)
Bot tarzları: **pasif** (hiç emir yok), **saf** (herkes en yakına saldırır), **taktik** (elle taciz, sahte kaçış, kopmuş birliğe hücum, Sultan'ı koru); bu üçü "Tam elle" planla oynar. Ayrıca **plan:X**: hiç elle emir vermeden yalnız X planı (pusu botu ağır atlıları korulara saklar). `TARZ=…` ve `SADECE=…` ile daraltılır, `IZ=plan:hilal` bir koşunun gidişini yazdırır.
- Pasif hiçbir savaşı kazanmamalı.
- Malazgirt'te saf ve "Savunma hattı" kaybetmeli; taktik ve hareketli planlar (Hilal, Yıpratma, Pusu) ≥%50 kazanmalı. Ahlat sahte kaçış öğretir: taktik ~%100, saf ≤%50.
- Rey ve Ani erken savaşlar: kararlı saldırı kazanabilir.
Son ölçüm `docs/tasarim.md` içinde.

## Yeni komutan eklemek
`sefer-yazimi` becerisini kullan (`/.claude/skills/sefer-yazimi/`). Kısaca: önce araştırma ve kaynak listesi, sonra bölüm planı onayı, sonra veri (`SEFER`, `SAVAS`), en son test ve denge.
