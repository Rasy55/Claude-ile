# Kervan ve Kılıç

Tarayıcıda çalışan, tur bazlı bir orta çağ şehir ve krallık oyunu. Şehrini kur, kervan ve gemilerle ticaret yap, lordlarla entrika çevir, kart savaşları ve kuşatmalarla toprak kazan, tahta otur.

**Oynamak için:** `index.html` dosyasını tarayıcıda aç. Kurulum gerekmez, tek dosyadır.

- Oyuncu kılavuzu: [KILAVUZ.md](KILAVUZ.md)
- Değişiklik notları: [DEGISIKLIKLER.md](DEGISIKLIKLER.md)

## Depodaki diğer oyunlar
- `konsey/`: Taç ve Gölge.
- `seferler/`: **Komutanın Yolu**. Tarihi komutanların seferlerini kararlarla ve oynanabilir 2D savaşlarla yaşatır. Seferler: Alparslan, Fatih Sultan Mehmed, Hannibal, Büyük İskender, Timur; ara sahnelerle. Ayrıntı: [seferler/README.md](seferler/README.md).

## Kaynak kodu

Tek dosyalık (index.html) tarayıcı oyunu. Kaynaklar `src/` altında; `build.py` hepsini tek HTML'de birleştirir.

## Derleme
    python3 build.py index.html

Gerek duyulan tek şey Python 3. Dış kütüphane yok.

## Dosya sırası (önemli)
JS dosyaları şu sırayla birleştirilir; sonraki dosyalar öncekilerdeki fonksiyonları sarmalayarak (`{const _f=f; f=function(){...}}`) davranış ekler:

| Dosya | İçerik |
|---|---|
| data.js | Sabitler: mallar, şehirler, krallıklar, geçmişler, dil yardımcıları |
| core.js | Yeni oyun, ekonomi, ticaret, hanedan, ölüm/veraset, savaş ilanı |
| realm.js | Krallık divanı, koltuklar, savaş katkısı |
| intrigue.js | Entrika, yasalar, oylamalar, olaylar |
| turn.js | Tur sonu işleyişi, olay zinciri |
| battle.js | Emir kartlı meydan savaşı |
| econ.js | Eserler (liman, katedral…), şenlik, paralı asker |
| art.js / worldart.js | Şehir ve diyar haritası çizimi (SVG) |
| sahne.js | Olay pencerelerinin üstündeki küçük manzara sahneleri (SVG) |
| ui.js / ui_intr.js | Arayüz, paneller |
| king.js | Kral modu: vasallar, kendi divanın |
| goals.js | Hırslar, süreli görevler, başarımlar, puan, tarihçe |
| tut.js | İlk adımlar görevleri, sekme ipuçları |
| polish.js | Kayıt yuvaları, ses, mobil ayrıntılar, denge yamaları |
| content.js | Başlangıç senaryoları, deniz ticareti |
| denge.js | Denge yamaları: paralı asker, diplomasi bekleme süresi, senaryo ayarı, hayır vakfı, turnuva |
| olaylar.js | Genişletilmiş olay havuzu: 14 tekil olay ve 3 zincir (kaçakçılar, taş köprü, kayıp kervan) |
| war.js | Savaş 2: dizilim, hava, komutan, deneyim, kalıcı el, izci güveni, akıllı düşman, aşamalı kuşatma |

CSS: `style.css` + `bcss.css`; HTML: `body.html` + `bhtml.html`.

## Simgeler
Simgeler [game-icons.net](https://game-icons.net) (CC BY 3.0; Lorc, Delapouite ve diğerleri). `icons_subset.json` oyunda kullanılanların alt kümesidir. Yeni bir simge adı eklerseniz tam `icons.json` gerekir (npm'deki `@iconify-json/game-icons` paketinden). Dosyayı `build.py`'nin yanına `icons.json` adıyla koyun ya da yolunu `ICONS_JSON` ortam değişkeniyle verin.

## Hata ayıklama
Tarayıcı konsolunda `__S.G` oyun durumunu, `__S.endTurn()` tur bitirmeyi verir.

## Test ve ölçüm araçları (`tools/`)
Node.js ve Playwright gerekir: `cd tools && npm install`.
- `tools/lint.sh`: derlenmiş oyunda sözdizimi ve tanımsız ad denetimi.
- `tools/run-tests.sh [test…]`: `tools/tests/` altındaki tarayıcı testleri (tam oyun, telefon, öğretici, kral modu, savaş ve kuşatma…). Ekran görüntüleri `tools/out/shots/` altına düşer.
- `tools/sim/`: denge simülasyonları (`savas.js`, `arbitraj.js`, `ekonomi.js active|passive 120 <tohum>`, `komsuluk.js`).
- `tools/harness/server.js`: yapay zekâ oyuncuların oyunu HTTP üzerinden oynadığı düzenek.
- `tools/icons_subset.py`: tam `icons.json`'dan oyunun kullandığı simgelerin alt kümesini çıkarır.
- `tools/kayit-al.js` ve `tools/kayitlar/`: farklı sürümlerden örnek kayıtlar. `kayit-uyumu` testi eski kayıtların yeni sürümde açıldığını sınar.
- `tools/renk-korlugu.js`: şehir ve haritanın dört renk körlüğü türünde ekran görüntülerini alır.
- `AKIS=1 node tools/sim/ekonomi.js active 120 <tohum>`: altın akışını (gelir, gider, isteğe bağlı harcama, oran) 10 turluk dilimlerle yazar.
- `tools/metinler.py [--say]`: oyuncuya görünen Türkçe metinleri listeler ya da sayar (metin denetimi ve çeviri için).

Testlerin ve oyun testlerinin raporları `docs/oyun-testleri/` altındadır.

## Claude ile çalışmak
`CLAUDE.md` proje kurallarını, `.claude/skills/` ise 21 proje becerisini içerir (liste ve kısa açıklamalar `CLAUDE.md`'de): yapım (`mekanik-tasarimi`, `olay-yazimi`, `hata-avi`, `kod-sadelestirme`, `gorsel-zenginlestirme`), denetim (`kalite-kapisi`, `derle-yayinla`, `oyun-testi`, `denge-olcumu`, `rakip-zekasi`, `kayit-uyumu`, `performans`, `ilk-on-dakika`, `erisilebilirlik`, `oyuncu-geri-bildirimi`) ve üslup (`turkce-metin`, `gorsel-dil`, `oyun-hissi`, `ses-tasarimi`, `dunya-bilgisi`, `ingilizce-surum`). Claude Code bu depoda açıldığında bunları kendiliğinden kullanır.

## Aynı depodaki ikinci oyun
[`konsey/`](konsey/README.md): **Taç ve Gölge**, krallık konseyinde entrika ve yükseliş oyunu (0.1, ilk oynanabilir sürüm).
