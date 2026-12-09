---
name: gorsel-dil
description: Kervan ve Kılıç'ın görsel dilini korur ve genişletir. Satır içi SVG çizimler (binalar, harita, savaş sahnesi, kart resimleri), renk paleti, simge kullanımı, panel ve kart CSS'i ile telefon düzeni bu becerinin konusudur. Yeni bina, sahne, kart, pencere ya da panel çizerken; "görünüş", "çizim", "renk", "tasarım", "telefonda bozuk", "çirkin", "kalabalık" denildiğinde ya da bir ekran görüntüsünü değerlendirirken kullan. Özgünlük kuralı gereği başka oyunların görünüşünü taklit etmeyi önler.
---

# Görsel dil

Oyunun bir görünüşü var: koyu ahşap ve parşömen paneller, sıcak altın vurgular ve elle çizilmiş havası veren yarı-izometrik SVG yapılar. Yeni bir parça bunlarla uyumlu durmalı. Hiçbir zaman var olan bir oyunun arayüzüne, haritasına ya da karakterine benzetilmemeli.

## Palet (`src/style.css` `:root`)

| Değişken | Renk | Kullanım |
|---|---|---|
| `--bg` | `#17130e` | sayfa arka planı |
| `--panel` | `#211b14` | panel |
| `--panel2` | `#2c241a` | panel içindeki kutu |
| `--edge` | `#3f3426` | kenarlık |
| `--ink` | `#f1e6cb` | ana yazı |
| `--muted` | `#b9a881` | ikincil yazı |
| `--gold` | `#e0ad48` | vurgu, birincil düğme, seçili öğe |
| `--good` | `#9fd07a` | olumlu (+) |
| `--bad` | `#ff9d8a` | olumsuz (−) |
| `--card` | `#efe2c2` | parşömen kart ve pencere zemini |
| `--cardink` | `#2a2115` | parşömen üstündeki yazı |
| `--par` | `#f1e3bf` | parşömen tonu |
| `--par2` | `#d9c08a` | parşömen tonu |

- Yeni bir renk gerekiyorsa önce bu değişkenleri dene.
- Krallık renkleri `KC(krallık)` ile gelir. Bina kategorisi renkleri `CATC`'dedir. Çatı renkleri `ROOFS` (red, brown, slate, blue, thatch, green).
- Sert saf renk (`#ff0000`, `#00f`) kullanma. Tonlar toprak, taş ve ahşap ailesinden olmalı.

## SVG çizim kuralları (`src/art.js`, `src/worldart.js`, savaş için `src/battle.js` ve `src/war.js`)
- **Yardımcılar:** `house`, `hall`, `tower`, `tree`, `fence`, `barrel`, `crate`, `sheep`, `person`, `flagPole`, `blade`, `shadow`, `win`, `door`. Yeni çizimi bunlardan kur.
- **Bakış açısı:** yarı-izometriktir. Derinlik `dx=d*.6`, `dy=d*.38` ile hesaplanır. Ön yüz açık, yan yüz koyu (`wall` / `side`). Her nesnenin altında `shadow()` ile yumuşak bir gölge vardır.
- **Doku ve süzgeçler:** `ART_DEFS` içinde tanımlıdır (`pt-tile`, `pt-thatch`, `pt-brick`, `g-cyl`, `f-soft`). `artDefsOnce()` bunları bir kez ekler. Yeni bir desen eklenecekse oraya eklenir.
- **Mevsim:** `AS` (0 ilkbahar … 3 kış). Ağaç renkleri ve kar (`snowy()`) mevsime göre değişir. Yeni sahne öğeleri de mevsime uymalı.
- **Canlılık:** baca dumanı (`.chim`), bayrak (`.flag`), yel değirmeni (`.sails`), koyun ve gemi küçük CSS animasyonlarıyla hareket eder. Animasyon küçük ve yavaş olsun, `prefers-reduced-motion` altında durmalı.
- **Koordinatlar:** `P()` yuvarlar. Uzun SVG metinlerinde ondalığı 1 basamakta tut, dosya boyutu büyümesin.
- **Harita:** Voronoi bölgeleri, arazi tonları `TERRTINT`, süsler `TERRDEC`. Şehir ve kasabalar `townArt`, adlar `ribbon` ile çizilir.
- **Savaş sahnesi:**
  - `bScenery` arka planı (sur, gedik), `renderBattle` hava katmanını çizer.
  - Kart resimleri `cardArt` ile yapılır. Her kart ilk bakışta tanınan tek bir sahne göstermeli, ör. merdiven, koçbaşı, kaynar yağ.
- **Simgeler:** `ic('ad')` game-icons.net simgesi çizer. Yeni simge adı → tam `icons.json` ile derle, sonra `tools/icons_subset.py` ile alt kümeyi yenile. Var olmayan bir ad boş kalır; geçmişte `jousting` yoktu, yerine `trophy` kullanıldı.

## Düzen ve telefon
- **Masaüstü:** solda şehir sahnesi, sağda sekmeli panel. **Telefon (≤700px):** sahne üstte, panel altta, alt sekme çubuğu.
- **Dokunma hedefleri** en az 40px olsun. Kart elinde masaüstü 4 sütun, telefon 2 sütun. Yükseklik ≤900 ise açıklama `line-clamp` ile kısalır.
- **Pencereler** parşömen zeminli (`--card`), en fazla 2 düğme yan yana ve telefonda kaydırılabilir olsun.
- **Bilgi yoğunluğu:** bir panelde ilk bakışta en önemli 3 sayı görünsün, ayrıntı açılır kısımda dursun. Oyuncular "kalabalık" dediğinde ilk yapılacak iş budur.

## Kontrol
1. Derle (`derle-yayinla`).
2. `tools/tests/savas-telefon.js`, `tools/tests/performans-telefon.js` ve ilgili testi çalıştır. Ekran görüntüleri `tools/out/shots/` altına düşer; onlara bak (Read aracı resmi gösterir).
3. Hem masaüstünde (1280×800) hem telefonda (390×844) kontrol et: taşma, kesilen yazı, üst üste binen öğe ve okunamayan kontrast olmamalı.
4. Kullanıcıya önemli değişikliklerde önce ve sonra ekran görüntüsü göster.
