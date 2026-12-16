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

## Her değişiklikten sonra
1. `node tools/duman.js telefon` ve `node tools/duman.js masa`: ikisi de `ERRS none` demeli. Ekran görüntüleri `tools/out/` altında; değişen ekranlara gerçekten bak.
2. Savaş sayısı, birlik ya da yapay zekâ değiştiyse `node tools/denge.js 6` ile önce ve sonra ölç. Hedefler aşağıda.
3. `DEGISIKLIKLER.md`'ye kısa not.
(Playwright kökteki `tools/node_modules`'tan gelir: `cd ../tools && npm install`. Tarayıcı `/usr/bin/google-chrome`; başkası için `CHROME=` ver.)

## Denge hedefleri (`tools/denge.js`)
Üç bot: **pasif** (hiç emir yok), **saf** (herkes en yakına saldırır), **taktik** (taciz, sahte kaçış, kopmuş birliğe hücum, Sultan'ı koru).
- Pasif hiçbir savaşı kazanmamalı.
- Malazgirt'te saf kaybetmeli, taktik ≥%50 kazanmalı. Ahlat sahte kaçış öğretir: taktik ~%100, saf ≤%50.
- Rey ve Ani erken savaşlar: kararlı saldırı kazanabilir.
Son ölçüm `docs/tasarim.md` içinde.

## Yeni komutan eklemek
`sefer-yazimi` becerisini kullan (`/.claude/skills/sefer-yazimi/`). Kısaca: önce araştırma ve kaynak listesi, sonra bölüm planı onayı, sonra veri (`SEFER`, `SAVAS`), en son test ve denge.
