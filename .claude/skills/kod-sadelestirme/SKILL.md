---
name: kod-sadelestirme
description: Kervan ve Kılıç kodunu davranışı değiştirmeden sadeleştirme yolu. Sarmalayıcı zincirleri, ölü kalmış ilk tanımlar, kopya kod ve kullanılmayan fonksiyonlar `tools/sadelik.py` ile bulunur; her adımdan sonra lint ve bütün testler koşar, kayıt uyumu korunur. Kullanıcı "kodu sadeleştir", "temizle", "refactor", "ölü kod", "bu dosya çok karışık", "sarmalayıcılar çok", "teknik borç", "/simplify" dediğinde ya da büyük bir özellikten sonra kod toparlanacaksa bu beceriyi kullan; "sadece şu fonksiyonu düzelt" gibi küçük işlerde bile bir fonksiyonu yeniden yazmadan önce kalıplara göz at.
---

# Kod sadeleştirme

Amaç oyuncunun fark etmeyeceği bir değişiklik: aynı oyun, daha az ve daha okunur kod. Bu projede kod, sonraki dosyalarda eskiyi **sarmalayarak** büyüdü (CLAUDE.md'deki genişletme yöntemi). Yöntem hızlı ama zamanla üç tür tortu bırakıyor:

1. **Sarmalayıcı zinciri:** aynı fonksiyonu birkaç dosya üst üste sarıyor. Bir davranışı anlamak için hepsini build sırasıyla okumak gerekiyor.
2. **Ölü ilk tanım:** sonraki bir dosya `f=function(){…}` ile fonksiyonu baştan yazmış, ilk gövde hiç çalışmıyor ama okuyanı yanıltıyor.
3. **Kopya kod:** yeniden yazan dosya, eskinin bir kısmını aynen kopyalamış.

## 0. Ölç

```bash
python3 tools/sadelik.py      # zincirler, tam yeniden tanımlar, adı geçmeyen fonksiyonlar, dosya boyları
wc -c index.html              # önceki boyutu not et
```

2026-12 ölçümü (1.2.1 sonrası): en uzun zincir **2 katman**. Bu, mercTick, intrigueTick, showStart ve econExtra için geçerli. Toplam 33 fonksiyon 37 kez sarılıyor. "Çok katmanlı zincir" iddiasında bulunmadan önce bu betiği koştur. Geçmişte "3–4 dosyada sarılıyor" dendi ve yanlış çıktı.

## 1. Neyi sadeleştir, neyi bırak

| Durum | Ne yap |
|---|---|
| Aynı dosyada aynı fonksiyonu iki kez saran iki blok | Tek sarmalayıcıda birleştir; çağrı sırasını koru (dıştaki önce çalışır). |
| İlk tanım tamamen ölü (sonradan `f=function` ile yeniden yazılmış) | Gövdeyi boşalt, **bildirimi bırak**: `function save(){}`. Bildirim gitmezse atama örtük global olur, lint kızar. Bir satır yorumla asıl tanımın yerini yaz. |
| Yeniden yazan sürüm eskinin bir kısmını kopyalıyor | Kopyayı tamamen yeniden yazmak yerine sarmalamaya çevir: eskisi ortak kısmı yapsın, yenisi farkı eklesin. |
| İlk tanım **yükleme sırasında** çağrılıyor (ör. `ui.js` sonunda `showStart()`) | Dikkat: o anda sonraki dosyalardaki `const`'lar henüz yok (TDZ). İlk tanım, sonraki dosyalara dayanmadan çalışabilmeli. |
| Sarmalayıcılar farklı dosyalarda, her biri kendi konusunu ekliyor (ör. `content.js` senaryo kutusu) | Genelde **bırak**. Dosya, konunun yeridir; birleştirmek konu sınırını bozar. |
| `const f=()=>…` ile tanımlı fonksiyon | Sarmalanamaz; kendi dosyasında düzenle. |
| Adı başka yerde geçmeyen fonksiyon | Önce `grep -rn ad src/ tools/` ile ara. HTML içinde `onclick` ya da testlerde `__S.ad` olabilir. Gerçekten kullanılmıyorsa sil. |

## 2. Bir adım, bir doğrulama

Her sadeleştirme adımından sonra:

```bash
python3 build.py index.html && tools/lint.sh && tools/run-tests.sh
```

- Bir test kalırsa o adımı geri al ve tek başına incele. Birden fazla adımı birlikte denemek hatanın kaynağını gizler.
- Kayıt şekli (`G`, `LID`, `KING.oyuncu`, `localStorage` anahtarları) değişmemeli. `kayit-uyumu` ve `kayit-guvence` testleri bunu yakalar. Anahtar adlarına (`SAVEKEY`, `kk_slot`, `_yedek`) dokunma.
- Başlangıç ekranı, kayıt yükleme veya olay pencerelerine dokunduysan ekran görüntüsü al (`run` becerisi ya da `tools/harness`). Testin geçmesi ekranın doğru olduğunu kanıtlamaz.
- `index.html` boyutunu önce ve sonra yaz. Sadeleştirme boyutu artırmamalı.

## 3. /simplify ve /code-review

- `/simplify` değişen kodu yeniden kullanım ve sadelik için gözden geçirir ve düzeltir. Bu projede ona şu sınırları hatırlat: tek dosya, build sırası, sarmalama yöntemi, `R()` rastgeleliği, kayıt anahtarları.
- `/simplify` ile kod sıkıştırma ya da bir satıra toplama yapılmaz. Mevcut üslup kısa satırlıdır ama okunurluk boyuttan önce gelir.
- Sadeleştirmeden sonra `/code-review` ile hata ara. Davranış değişmemeli; değiştiyse bu artık bir sadeleştirme değil, bir özelliktir ve `DEGISIKLIKLER.md`'de yazılmalıdır.

## 4. Rapor

```
Sadeleştirme: <ne yapıldı, hangi dosyalar>
Önce/sonra: index.html <a> → <b> karakter; zincirler <x> → <y>; ölü tanım <m> → <n>
Doğrulama: LINT temiz, <k>/<k> test GEÇTİ, ekran: <bakıldı/bakılmadı>
Bırakılanlar: <neden bırakıldı>
```

Oyuncu bir fark görmüyorsa `DEGISIKLIKLER.md`'ye tek satırlık bir "iç düzen" notu yeter.

## Bilinen hedefler (2026-12 ölçümü)

- **Yapıldı (1.2.2):**
  - `turn.js`'teki ölü `save`/`loadSave` gövdeleri boşaltıldı.
  - `ui.js`'teki `showStart` kayıt kısmı ve ölü `#contBtn` dinleyicisi silindi. `polish.js` artık `showStart`'ı baştan yazmıyor, sarıyor; kopya kod kalktı.
  - `polish.js`'teki iki `ask1` sarmalayıcısı birleşti.
- **Yapıldı (1.3.2):**
  - `battle.js` `bDeal`/`bBest`, `core.js` `assault` ve `econ.js` `hireMerc` asıl gövdeleri boşaltıldı; bildirimleri kaldı (`function f(){} /* asıl tanım … */`). Hepsi yalnız fonksiyon içinden çağrılıyordu, yükleme sırasında değil.
  - Kullanılmayan `armyTxt` (ui.js) ve `simBattle` (battle.js) silindi.
  - `tools/sadelik.py` boşaltılmış gövdeleri "(gövde boşaltılmış, tamam)" diye işaretliyor; 3. bölüm (kullanılmayan fonksiyonlar) artık boş.
  - Not: `tools/sim/savas.js` `Math.random` kullanır, iki koşu birebir aynı çıkmaz (300 savaşta ±%5–6 oynar). Boşaltılan gövdeler zaten çalışmadığı için davranış değişmez; simülasyon yalnız hata ve kaba sapma denetimidir.
- **Sıradaki adaylar:** 2 katmanlı sarmalayıcı zincirleri (`mercTick`, `intrigueTick`, `showStart`, `econExtra`) tek dosyada toplanabilir; acil değil.
