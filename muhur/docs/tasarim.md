# Beş Mühür — Tasarım ve Ölçümler

## Temel ilkeler
1. **Her sınıf farklı oynanır.** Savaşçı yakın dövüşte kaynak (öfke) yönetir; Büyücü durup okumakla kaçmak arasında karar verir; Işık Muhafızı topladığı nuru hasar mı şifa mı diye harcar.
2. **Boss'lar okunur mekaniklerle kazanılır.** Her tehlike yerde dolarak önceden gösterilir; büyüler kesilebilirse turuncu, değilse gri çubukla.
3. **Hikâye görevle akar.** Her bölgenin ana görevi zindana götürür, zindan bir sonraki bölgenin yolunu açar.
4. **Ölç, sonra ayarla.** Sayılar bot ölçümleriyle verilir; tahminle değil.

## Sayılar
- XP: `xpGerek(L) = 110·L + 26·L²`. Düşman XP `(12 + 5.3·L)` (seçkin ×2.5, boss ×8), görev XP `xpGerek(lvl) × 0.3` (ana görev 0.75, haber görevi 0.12).
- Düşman: can `(30 + 22L + 1.6L²)·çarpan`, vuruş `(3 + 2.05L)·çarpan`, zırh `6L`. Zırh azaltması `z / (z + 40 + 25·L)` (en çok %60). Seviye farkı hasarı ±%3.5–7/seviye değiştirir.
- Boss canı çarpanı 9–11.5, hasar çarpanı 0.95–1.0 (`veri.js`).

## Ölçümler (0.9.0)
Botla, o seviyede "seçkin" (yeşil) ekipmanla; `node tools/denge.js boss hepsi`.

| Boss (seviye) | Savaşçı | Büyücü | Işık Muhafızı |
|---|---|---|---|
| Grell (4) | 5/5 · 48 sn | 6/6 · 85 sn | 5/5 · 48 sn |
| Vessa (8) | 5/5 · 124 sn | 5/6 · 243 sn | 5/5 · 113 sn |
| Demir Bekçi (12) | 5/5 · 80 sn | 5/6 · 84 sn | 4/5 · 75 sn |
| Ysolde (16) | 5/5 · 106 sn | 4/6 · 173 sn | 5/5 · 100 sn |
| Malakar (20) | 4/5 · 125 sn | 3/6 · 141 sn | 5/5 · 120 sn |

Tam oyun (bot, `node tools/oyna.js`): üç sınıf da baştan sona bitirdi; bütün boss'lar ilk denemede yenildi. Süre (oyun zamanı) 80–108 dakika; boss'lara varılan seviye 5 · 9 · 13 · 16 · 20. Gerçek oyuncu botun koşu yollarını bilmediği için daha uzun sürer.

Sıradan düşman (`node tools/denge.js mob`): tek düşman 2.5–19 sn; üçlü paketten her sınıf sağ çıktı.

## Ölçümle yapılan ayarlar
| Bulgu | Değişiklik |
|---|---|
| Boss'lar 0/5; savaşçı 60 sn dayanıyor, boss'u öldürmek 140 sn | Boss canı ~%35, hasarı ~%25 düşürüldü |
| Ölümlerin çoğu çağrılan yardımcılardan | Grell 2 sıçan/18 sn, Demir 1 kıvılcım/20 sn, Ysolde 3 zayıf iskelet, Malakar muhafızları %60 can |
| Savaşçı Grell'i %10'da bırakıp ölüyor | Yarma %20 can çalar |
| Büyücü Vessa'da savunmasız | Buz Zırhı 8., Işınlanma 10. seviyeye |
| Büyücü %4–12 farkla kaybediyor | Ateş Oku 1.65 → 2.0 güç katsayısı, Meteor 2.8 → 3.2 |
| Kül Kalesi'nde 16 ölüm, hepsi Tarikat Seçkini | Seçkin hasarı 0.95 → 0.72, ateş alanı kaldırıldı, kamplar küçüldü |
| Bot boss'lara 1 seviye fazlayla varıyor | Düşman XP'si %25 azaltıldı |

## Bilinen sınırlar
- Bot iyi ama insan değil: kaçarak savaşı kaba yapar, yolu bilir. Oran ve süreler gerçek oyuncuda farklı olur.
- Tek oyunculu; çok oyunculu yok. Kayıt yalnız bu tarayıcıda.
