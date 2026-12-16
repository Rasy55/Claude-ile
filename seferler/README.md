# Komutanın Yolu

Tarihi komutanların seferlerini adım adım yaşatan tarayıcı oyunu. Kararları sen verirsin, her kararın ardından tarihte gerçekte ne olduğunu görürsün. Savaşları 2D kuşbakışı haritada sen yönetirsin; istediğin an oyunu durdurup emir verebilirsin.

**Oynamak için:** `index.html` dosyasını tarayıcıda aç. Kurulum yok, tek dosya. Telefonda da oynanır.

## I. Sefer: Alparslan (1063–1072)
| Bölüm | Yer, yıl | Savaş |
|---|---|---|
| 1. Taht Kavgası | Rey, 1063 | Kutalmış'a karşı, dere geçişli ova savaşı |
| 2. Ani'nin Surları | Ani, 1064 | Kuşatma: mancınık, sur kazma, gedikten giriş |
| 3. Halep'ten Dönüş | Halep → Ahlat, 1071 | Öncü çarpışması: Basilakes'i esir al |
| 4. Malazgirt | 26 Ağustos 1071 | Meydan savaşı: taciz, sahte kaçış, akşam çekilmesi |
| 5. Esir İmparator | 1071–1072 | Karar ve sonsöz |

Kararlar savaşları değiştirir: Ani'de mancınık sayısı, Malazgirt'te Uz atlılarının saf değiştirmesi, ordunun morali, Türkmen beylerinin katılması gibi.

## Savaşta
- **Savaş planı** seç (Plan düğmesi): Savunma hattı, Atlı okçularla yıprat, Hilal (merkez çekil, kanatlar sar), Pusu, Genel hücum ya da Tam elle. Emir vermediğin birlikler plana göre hareket eder; elle emir verdiğin birlik plandan çıkar, "Plana bırak" ile döner. Planı savaşın ortasında da değiştirebilirsin.
- **Arazi**: ormana saklanan birlik görünmez ve pusudan baskın yapar; tepe okçuya menzil ve savunma verir; bataklık ve dere (geçit dışında) yavaşlatır, düzeni bozar. Dizilişte işaretli "pusu yerlerine" birlik koyabilirsin.
- Birliğine dokun, sonra yere dokun: oraya gider. Düşmana dokun: saldırır. Sura dokun: o parçayı kazar.
- **Taciz** (atlı okçu): yaklaşan düşmandan kendiliğinden uzaklaşıp ok atar; oku bitince ikmale döner.
- **Sahte Kaçış** (atlılar): kaçar gibi yapar, düşmanı peşinden sürükler. Kovalayanın düzeni bozulur, dönen birlik çok sert vurur.
- Kanattan ve arkadan saldırı daha etkilidir. Sultan'ın birliği bozulursa savaş kaybedilir.

## Geliştirme
- Claude için kurallar: [CLAUDE.md](CLAUDE.md) · Tasarım notu: [docs/tasarim.md](docs/tasarim.md) · Değişiklikler: [DEGISIKLIKLER.md](DEGISIKLIKLER.md)
- Testler (Node.js + Playwright, kökte `cd tools && npm install`):
  - `node tools/duman.js telefon|masa`: seferi baştan sona tıklar, ekran görüntüsü alır, hata arar.
  - `node tools/denge.js 6`: her savaşı üç bot tarzıyla oynatıp kazanma oranlarını ölçer.
- Yeni komutan eklemek için `.claude/skills/sefer-yazimi/` becerisi.

Çizimler ve sesler oyunun içinde kodla üretilir; dış görsel ya da ses dosyası yoktur.
