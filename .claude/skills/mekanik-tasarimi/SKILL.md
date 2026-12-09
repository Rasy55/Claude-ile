---
name: mekanik-tasarimi
description: Kervan ve Kılıç'a yeni bir oyun mekaniği ya da büyük özellik (ör. kervan baskını, loncalar, veraset savaşı, yeni bina zinciri, yeni sekme) eklemenin baştan sona yolu. Önce kısa bir tasarım notu, sonra sarmalayıcı yöntemiyle kod, test, denge, metin, görsel ve belge. Kullanıcı "yeni özellik", "şunu ekleyelim", "mekanik", "sistem", "oyuna X gelsin", "derinlik katalım" dediğinde ya da bir istek birden fazla dosyaya dokunacaksa kullan; küçük olay eklemek için olay-yazimi yeterlidir.
---

# Mekanik tasarımı

Büyük bir özellik yarım kaldığında oyun eskisinden kötü olur. Bu beceri işi sıraya koyar ve diğer becerileri doğru yerde çağırır.

## 1. Tasarım notu (koda başlamadan önce)
`docs/tasarim/<özellik>.md` dosyasına en çok bir sayfalık bir not yaz ve kullanıcıya göster:
- **Amaç:** oyuncuya hangi yeni ilginç kararı veriyor? (Karar yoksa mekanik değil, süsleme.)
- **Döngü:** oyuncu ne yapar → oyun ne tepki verir → oyuncu sonucu nerede görür → bir sonraki kararı ne olur?
- **Bedel ve risk:** neyi harcar (altın, asker, görüş, zaman)? Ne zaman yanlış seçim olur?
- **Mevcut sistemlerle bağ:** ekonomiye, savaşa, divana nasıl dokunuyor? Var olan bir sistemi gereksiz kılıyor mu?
- **Arayüz:** hangi sekmede, kaç düğme, telefonda nasıl? Hangi bilgi ilk bakışta görünür?
- **Denge hedefi:** ölçülebilir bir cümle ("aktif oyuncu 120 turda 3–6 kez kullanır", "kârı arbitrajı geçmez").
- **Kapsam dışı:** bu sürümde bilerek yapılmayanlar.

Kullanıcı onaylamadan ya da yön vermeden büyük kod yazma. Notta özgünlüğü de sına: başka bir oyunun bilinen bir mekaniğinin adını ve görünüşünü kopyalamıyoruz; tür kalıpları (kervan, kuşatma, divan) serbest.

## 2. Kod
- Yeni dosya aç: `src/<ozellik>.js`. `build.py` listesine, kullandığı fonksiyonlardan **sonra** ekle (çoğunlukla `denge.js`'den önce).
- Var olan davranışı değiştirmek için sarmalayıcı yöntemi kullan:
  - `function` bildirimleri: `{const _f=f;f=function(...a){…}}`.
  - Tur akışına girmek için `endTurn` içindeki tiklerden birini sarmala. Örnekler: `mercTick` (her tur, ekonomi), `yearTick` (yılda bir), `myArmyTick` (ordu).
  - Sekmelere içerik eklemek için `econExtra` (bkz. `content.js`, `denge.js`) ya da ilgili `pane…` fonksiyonu.
- **Durum** `G` içinde, kayıtla birlikte saklanır. Yeni alanları kullanırken başlat: `G.lonca=G.lonca||{…}` (`kayit-uyumu`).
- **Rastgelelik** `R()`. **Metin** Türkçe, özel adlar İngilizce. **Simgeler** `ic()`.
- **Düğme olayları:** `data-…` öznitelikli düğme ve `$('pane')` üzerinde tek bir dinleyici. Örnek: `denge.js`'deki `data-dg`.
- Konsoldan erişim için gerekirse `__S`'e ekle.

## 3. Doğrulama (sırayla)
1. `derle-yayinla`: derle, lint, mevcut testler. Hiçbiri kırılmamalı.
2. **Yeni test:** `tools/tests/<ozellik>.js`. Kalıbı `denge-ozellikleri.js` ya da `senaryo-deniz.js`'den al. Özelliği tetikle, sonucu `G` üzerinden doğrula, ekran görüntüsü al. `tools/run-tests.sh` listesine ekle.
3. `denge-olcumu`: hedef cümlesini ölç. Ekonomiye dokunuyorsa önce ve sonra `ekonomi.js`, savaşa dokunuyorsa `savas.js`.
4. `kayit-uyumu`: eski örnek kayıtlar yeni özellikle açılıyor mu?
5. `turkce-metin` ve `gorsel-dil`: yeni metin ve görünüş.
6. `oyun-hissi` ve `ses-tasarimi`: önemli anlara geri bildirim (isteğe bağlı ama önerilir).
7. `oyun-testi`: özelliğe uygun bir oyuncu tipiyle insan gibi deneme. Büyük özelliklerde zorunlu.

## 4. Belgeler
- `DEGISIKLIKLER.md`: sürüm başlığı altında oyuncu diliyle.
- `KILAVUZ.md` ve oyundaki yardım (`src/body.html`, `#help`).
- Öğretici gerekiyorsa `src/tut.js` (bkz. `ilk-on-dakika`).
- `README.md` dosya tablosu (yeni dosya eklediysen).
- Tasarım notunun sonuna "Ne öğrendik" bölümü: ölçüm sonuçları ve sonraki adımlar.

## 5. Yayın
`derle-yayinla` ile yayınla ve gönder. Kullanıcıya ekran görüntüsü ve ölçümleri göster, açık kalan soruları söyle.
