---
name: derle-yayinla
description: Kervan ve Kılıç oyununu kaynaklardan derler, hata denetimi ve regresyon testlerini çalıştırır, oyunu Claude artifact sayfasında yayınlar ve değişiklikleri GitHub'a gönderir. Oyunun kodunda bir değişiklik yapıldıktan sonra, "derle", "yayınla", "test et", "güncelle", "sürüm çıkar", "GitHub'a gönder" gibi isteklerde ya da bir özellik bittiğinde bu beceriyi mutlaka kullan; kullanıcı açıkça istemese de değişikliği bitmiş saymadan önce bu adımları izle.
---

# Derle, denetle, yayınla

Bu beceri, kodda yapılan bir değişikliğin oyuncuya güvenle ulaşmasını sağlar. Sırası önemlidir: bir adım başarısızsa sonrakine geçme. Önce düzelt, sonra baştan çalıştır. Çünkü yayınlanan sayfa ve GitHub, oyuncuların ve sonraki oturumların gördüğü tek gerçektir.

## 1. Derle
```bash
python3 build.py index.html
```
- Çıktı iki sayı yazar: karakter sayısı ve gömülen simge sayısı.
- Simge sayısı beklenmedik biçimde düştüyse, yeni kullanılan bir simge `icons_subset.json`'da yok demektir. Tam `icons.json` ile derle (`ICONS_JSON=/yol/icons.json python3 build.py index.html`), sonra alt kümeyi yenile:
  ```bash
  python3 tools/icons_subset.py /yol/icons.json
  ```
- Tam `icons.json` npm'deki `@iconify-json/game-icons` paketindedir. `npm pack @iconify-json/game-icons` ile indirip açabilirsin.

## 2. Hata denetimi
```bash
tools/lint.sh
```
- "LINT temiz" görmelisin.
- `no-undef` hatası çoğunlukla yanlış yazılmış ya da yanlış sırada tanımlanmış bir addır. `build.py`'deki dosya sırasına bak: sarmalanan fonksiyon, sarmalayan dosyadan önce tanımlanmış olmalı.
- `no-redeclare` hatası aynı adın iki dosyada tanımlandığını gösterir. Örneğin `siegeTick` core.js'de zaten vardı; yeni dosyadaki kopyası `mySiegeTick` olarak adlandırıldı.

## 3. Regresyon testleri
```bash
tools/run-tests.sh                 # hepsi (~5 dk)
tools/run-tests.sh savas-kusatma   # yalnız biri
```
- Her test GEÇTİ olmalı.
- KALDI çıkarsa çıktının son satırları hatayı gösterir. Ekran görüntüleri `tools/out/shots/` altındadır; Read ile bakabilirsin.
- Testler Playwright ister. Bulut oturumunda hazırdır. Kendi bilgisayarında `cd tools && npm install` gerekir.
- Arayüzde görünen bir şeyi değiştirdiysen ilgili testin ekran görüntüsüne mutlaka kendin bak. Test "geçti" demesi, düzenin bozulmadığı anlamına gelmez.
- Yeni bir sistem eklediysen `tools/tests/` altına benzer bir test ekle ve `run-tests.sh` listesine yaz. Mevcut testler örnek olur: oyunu açar, `__S`/`G` üzerinden durumu kurar, ekran görüntüsü alır, sonunda `ERRS none` yazar.

## 4. Belgeler
- `DEGISIKLIKLER.md` en üstüne sürüm başlığı ve maddeler ekle.
- Oyuncu açısından bir şey değiştiyse `KILAVUZ.md` ve oyundaki yardım (`src/body.html` içinde `#help`) güncellenmeli.
- Yeni bir `src/` dosyası eklediysen README'deki dosya tablosuna da ekle.

## 5. Artifact sayfasında yayınla
- Oyunun yayınlandığı sayfa: slug `e5506a47-4f2b-4f1a-827a-4049808d0f2b`, başlık "Kervan ve Kılıç".
- Önce `get_artifact` ile güncel sürümü (version) ve paylaşım durumunu (`read`) al.
- Sonra `publish_files` çağır:
  - `index.html` → `index.html`
  - değişen kaynaklar → `kaynak/src/<dosya>`
  - belgeler → `kaynak/<dosya>.md`
  - `base_version`: az önce aldığın sürüm.
  - Paylaşım `owner` dışındaysa `shared_live` da gönder.
- Kısa bir sürüm etiketi ver, örneğin "Denge 1.3".
- Yayın aracı bu oturumda yoksa adımı atla ve kullanıcıya söyle.

## 6. GitHub
- Depo: `rzsrsy55/kervan`.
- Varsayılan dalda (main) çalışma. `claude/<konu>` adlı bir dal aç, commit et ve `git push -u origin <dal>` ile gönder.
- Commit mesajı Türkçe olsun: ilk satır kısa özet, altında maddeler.
- Kullanıcı "main'e al" derse dalı main'e fast-forward ile birleştirip gönder.
- `tools/out/`, `tools/node_modules/` ve `icons.json` depoya girmez (`.gitignore`).

## Bitti demeden önce
Kullanıcıya şu tabloyu kısaca ver:

| Adım | Durum |
|---|---|
| Derleme | … |
| Denetim | … |
| Testler | x/y geçti |
| Yayın | sürüm no |
| GitHub | dal adı |

Atladığın ya da başarısız olan bir adım varsa açıkça yaz.
