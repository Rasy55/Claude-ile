# Kervan ve Kılıç: Claude için proje rehberi

> Depoda ikinci bir oyun var: `konsey/` (Taç ve Gölge). Orada çalışırken `konsey/CLAUDE.md`'yi de oku.
> Üçüncü oyun: `seferler/` (Komutanın Yolu, tarihi komutan seferleri). Orada çalışırken `seferler/CLAUDE.md`'yi oku; yeni komutan için `sefer-yazimi` becerisi.

Tarayıcıda tek dosyadan (`index.html`) çalışan, tur bazlı bir orta çağ şehir ve krallık oyunu. Oyuncu Blackwater adlı nehir kentinin lordu olarak başlar. Oyunun ana konuları şehir kurmak, ticaret (kervan ve gemi), divan entrikası, bağımsızlık ve taç, kart savaşı ve kuşatma.

## Değişmez kurallar
- **Dil:** Kullanıcıyla Türkçe konuş. Oyunun arayüz metni Türkçedir. Özel adlar (şehir, krallık, kişi) İngilizcedir: Blackwater, Kingdom of Whitebrook, Harold.
- **Özgünlük:** Görseller ve mekanikler bizimdir. Var olan bir oyunun adını, karakterini, sanatını, haritasını ya da görünüşünü kopyalama. Simgeler game-icons.net'ten gelir (CC BY 3.0) ve bu kaynak README'de belirtilir.
- **Tek dosya:** Oyun dış kaynak yüklemez; yazı tipleri hariç her şey `index.html` içinde gömülüdür.
- **Kayıt uyumu:** Oyuncuların tarayıcıdaki kayıtları (`localStorage`) yeni sürümde açılmalı. Yeni bir alan eklerken eski kayıtta bulunmayabileceğini varsay; `G.x=G.x||…` ya da `(G.x||0)` kullan.

## Kod düzeni
- Kaynaklar `src/` altında durur. `build.py` bunları birleştirip `index.html`'i üretir.
  - JS dosyaları `build.py` içindeki listede yazılan sırayla birleşir.
  - CSS dosyaları `style.css` ve `bcss.css`, HTML parçaları `body.html` ve `bhtml.html`'dir.
- **Genişletme yöntemi:** Yeni davranış, sonra gelen bir dosyada eski fonksiyonu sarmalayarak eklenir:
  ```js
  {const _f=fonk;fonk=function(...a){const r=_f(...a);/* ek */return r}}
  ```
  Bu yöntem yalnızca `function` bildirimlerinde işe yarar. `const` ile tanımlananlar (ör. `myCities`, `kingLo`) sarmalanamaz; onları kendi dosyalarında düzenle.
- Dosyalar ve rolleri README.md'deki tabloda. Kabaca: `data.js` sabitler, `core.js` ekonomi ve hanedan, `turn.js` tur sonu, `battle.js` kart savaşı ve sahnesi, `war.js` dizilim, hava, komutan ve kuşatma, `goals.js` hırslar ve başarımlar, `content.js` senaryolar ve deniz ticareti, `denge.js` son denge ayarları.
- **Durum:** Bütün oyun durumu `G` nesnesindedir (`G.pc` şehir, `G.army` ordu, `G.lords`, `G.cities`, `G.wars`). Arayüz durumu `U`'dadır. Konsolda `__S.G` ve `__S.endTurn()` ile erişilir.
- **Rastgelelik:** `R()` tohumlu rastgele sayı üretir; oyun mantığında `Math.random` kullanma.
- **Türkçe ekler:** Değişken adlardan sonra gelen ekler için `hv(kelime,'a')` ses uyumu yardımcısını kullan. Ya da cümleyi ek gerekmeyecek şekilde kur. Geçmişte "Şansölyeısın" hatası çıktı.
- **Simgeler:** `ic('ad')` bir game-icons simgesi çizer. Yeni bir simge adı kullanırsan derlemede tam `icons.json` gerekir (README'ye bak) ve ardından `icons_subset.json` yenilenmeli.

## Her değişiklikten sonra
1. `python3 build.py index.html`
2. `tools/lint.sh`: "LINT temiz" yazmalı.
3. `tools/run-tests.sh`: her test GEÇTİ olmalı.
4. Denge etkileyen bir değişiklikse `denge-olcumu` becerisiyle önce ve sonra ölç. `G`'ye alan eklediysen ya da yapıyı değiştirdiysen `kayit-uyumu` becerisine uy.
5. `DEGISIKLIKLER.md`'ye kısa bir not ekle. Oyuncuyu ilgilendiriyorsa `KILAVUZ.md`'yi ve oyundaki "?" yardımını (`src/body.html`, `#help`) güncelle.
6. "Bitti" demeden önce `kalite-kapisi` listesinden geç.

## Çalışma ilkeleri
- **Ölç, sonra söyle.** "Dengeli", "daha hızlı", "güzel görünüyor" gibi yargıları sayı, ekran görüntüsü ya da test çıktısı olmadan kurma.
- **Bak.** Geçen bir test ekranın doğru göründüğünü kanıtlamaz. Değişen ekranların görüntüsünü al ve gerçekten bak.
- **Dürüst rapor.** Neyin denenmediğini açıkça yaz. Önceki bir iddian yanlış çıktıysa bir sonraki raporda düzelt.
- **Önce seçenek.** Tasarım sorularında iki üç somut seçenek ve bir öneri sun. Seçim yapılmadan büyük kod yazma.

## Beceriler (`.claude/skills/`)
**Yapım:**
- `mekanik-tasarimi`: yeni özellik ya da mekanik için baştan sona yol. Önce tasarım notu, sonra kod, test, denge ve belge. Büyük işlerde diğer becerileri sırayla çağırır.
- `olay-yazimi`: rastgele olay, karar, görev ve zincir olay şablonu ve ölçütleri.
- `hata-avi`: hatayı yeniden üretme, daraltma (bisect dahil), düzeltme, kalıcı test.
- `kod-sadelestirme`: davranışı değiştirmeden sadeleştirme. Sarmalayıcı zincirleri ve ölü tanımlar `tools/sadelik.py` ile bulunur; her adımdan sonra test.
- `gorsel-zenginlestirme`: art.js yardımcılarıyla yeni SVG sahne ve süs ekleme; önce/sonra görüntü, süre ve boyut ölçümü.

**Denetim ve ölçüm:**
- `derle-yayinla`: derleme, denetim, test, yayın ve GitHub'a gönderme.
- `oyun-testi`: yapay zekâ oyuncularla insan gibi oyun testi ve rapor.
- `denge-olcumu`: savaş, arbitraj ve ekonomi simülasyonları; sayılarla denge kararı.
- `rakip-zekasi`: krallık, lord ve düşman kararları; dünya simülasyonu ölçümü.
- `kayit-uyumu`: eski kayıtların yeni sürümde açılması. Örnek kayıtlar `tools/kayitlar/`, test `kayit-uyumu.js`, göç kalıbı.
- `performans`: dosya boyutu, çizim süresi, telefon bütçeleri.
- `ilk-on-dakika`: yeni oyuncu hunisi ve öğretici.
- `erisilebilirlik`: renk körlüğü, kontrast, klavye, ekran okuyucu.
- `oyuncu-geri-bildirimi`: gerçek oyuncu yorumlarını ve issue'ları toplayıp önceliklendirme.
- `kalite-kapisi`: "bitti" demeden önceki son kontrol listesi ve dürüst rapor biçimi.

- `sefer-yazimi`: Komutanın Yolu'na yeni komutan, bölüm ya da savaş ekleme; araştırma ve kaynak doğrulama.

**Üslup:**
- `turkce-metin`: oyun metinlerinde dil, ek uyumu ve terim denetimi.
- `gorsel-dil`: SVG çizim kuralları, renkler, savaş ve harita stili.
- `oyun-hissi`: canlandırma ve geri bildirim ("juice"), ölçülü ve hareket-azaltmaya uygun.
- `ses-tasarimi`: Web Audio ile özgün ses efektleri (`sfx`).
- `dunya-bilgisi`: krallıklar, şehirler, ad kuralları, dönem ve ton.
- `ingilizce-surum`: İngilizce dil seçeneği mimarisi ve çeviri kuralları.

## Geçmiş kararlar (neden böyle)
- Arbitraj iki kez kısıldı: mesafe maliyeti %7/durak, oyuncunun alım ve satımı stoğu 3 kat oynatır. Sebebi, ucuz şehirden alıp pahalı şehre satmanın tek başına ekonomiyi çözmesiydi.
- Savaşta elle oynamak otomatikten iyi olmalı. Düşman yapay zekâsı oyuncunun elini tartar (`aiCard`, sıcaklık `AI_T=4`); otomatik mod izci raporunu az kullanır. Hedef: eşit güçte otomatik ~%55, iyi elle oyun ~%65–70.
- Turda en fazla 2 isteğe bağlı açılır pencere çıkar. Oyuncu testlerinde pencere yağmuru en çok şikâyet edilen şeydi.
- Testlerin ayrıntılı raporları `docs/oyun-testleri/` altında. Tasarım notları ve oyuncu fiilleri listesi `docs/tasarim/` altında.
- Bazı beceriler açık lisanslı dış koleksiyonlardan fikir alır; kaynaklar `.claude/skills/KAYNAKLAR.md`'de.
