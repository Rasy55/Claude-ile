---
name: denge-olcumu
description: Kervan ve Kılıç'ın oyun dengesini sayılarla ölçer. Savaş kazanma oranlarını (elle, otomatik, kuşatma gediği), pazar arbitraj kârını ve uzun oyun ekonomi eğrilerini (altın, nüfus, yiyecek, memnuniyet, ordu) simülasyonla çıkarır ve bir değişikliğin önce/sonra etkisini karşılaştırır. Kullanıcı "dengesiz", "çok kolay/zor", "altın yığılıyor", "fazla güçlü", "nerf", "buff", "denge" dediğinde, bir oyun testi raporunda sayı içeren bir şikâyet çıktığında ya da savaş, ekonomi veya ticaret sayılarını değiştirmeden önce ve sonra bu beceriyi kullan; tahminle ayar yapma, ölç.
---

# Denge ölçümü

Denge kararları his ile değil sayıyla verilir. Tek bir oyun testi oyuncusunun şanslı ya da şanssız bir oyunu yanıltıcıdır. Simülasyon yüzlerce savaşı ya da 120 turu dakikalar içinde oynatır.

## Araçlar (`tools/sim/`)
Hepsi derlenmiş `index.html` ile çalışır. Başka bir derleme için `GAME=/yol/oyun.html` ver.

| Betik | Ölçtüğü | Süre |
|---|---|---|
| `node sim/savas.js` | Meydan savaşı (düşman/oyuncu oranı 0.8, 1, 1.25) ve kuşatma hücumu (gedik %0, 50, 90) için kazanma oranı ve ortalama kayıp. Dört oyun tarzı: `rand` (rastgele kart), `auto` (otomatik), `manual` (izciyi kullanan iyi oyuncu), `oracle` (düşmanın kartını hep bilen) | ~1 dk |
| `node sim/arbitraj.js` | Ucuz şehirden alıp pahalıya satmanın 6 tur boyunca tur başına en yüksek kârı | ~10 sn |
| `node sim/ekonomi.js active 120 <tohum>` | Basit bir aktif oyuncu stratejisiyle 120 tur. Her 4 turda bir satır yazar | ~3 dk |
| `node sim/ekonomi.js passive 120 <tohum>` | Hiçbir şey yapmayan oyuncu (taban çizgisi) | ~2 dk |
| `node sim/komsuluk.js` | Şehirlerin krallığı, Blackwater'a uzaklığı, nüfusu ve garnizonu | ~5 sn |

`ekonomi.js` satırındaki sütunlar sırasıyla:
1. tur
2. altın
3. nüfus
4. yiyecek (ekmek + balık)
5. ağırlıklı memnuniyet
6. ordu
7. savaşlar (ör. `dva` = Ironcrag ile Whitebrook savaşta)
8. oyuncunun şehir sayısı
9. ün
10. efendi krallık
11. lordun adı ve yaşı

## Hedefler (şu anki tasarım niyeti)
- **Meydan savaşı, eşit güç:** `auto` %50–60, `manual` %65–75, `oracle` %95'in üstünde. Elle oynamak açıkça daha iyi olmalı ama otomatik çaresiz kalmamalı. `manual` ile `auto` farkı 8 puanın altına düşerse elle oynamanın anlamı kalmaz.
- **Kuşatma hücumu, eşit güç, sur 3:** gediksiz ~%50–65, gedik %90'da %85'in üstünde. Gedik açmak gerçekten işe yaramalı.
- **Arbitraj:** ilk turlarda 0, sonra en fazla ~50 altın/tur. Tur başına 100'ün üstü ekonomiyi kırar.
- **Ekonomi:** aktif oyuncunun altını 30–80. turlar arasında çoğunlukla 100–600 arasında dalgalanmalı. Sürekli birikiyorsa harcama yeri eksiktir. Pasif oyuncu yavaşça çökmeli (yemek, nüfus).
- Tasarım niyeti değişirse önce kullanıcıyla konuş, sonra bu bölümü güncelle.

## Önce ve sonra karşılaştırma
1. Değişiklikten önceki derlemeyi sakla: `cp index.html tools/out/once.html`.
2. Değişikliği yap ve derle.
3. İki derlemede aynı ölçümü çalıştır:
   ```bash
   GAME=tools/out/once.html node tools/sim/savas.js > tools/out/once.txt
   node tools/sim/savas.js > tools/out/sonra.txt
   ```
4. Rastgelelik payını unutma. 300 savaşta yaklaşık ±3 puan oynama doğaldır. Ekonomi simülasyonunu en az 2 farklı tohumla çalıştır. Küçük farklara dayanarak ayar yapma.
5. Sonucu kullanıcıya tabloyla ver: ölçüm, önce, sonra, hedef. Görsel bir karşılaştırma gerekiyorsa `dataviz` becerisiyle grafik çiz.

## Ayar nerede yapılır
- **Savaş:**
  - Kart güçleri `CARD` (battle.js, war.js).
  - Moral kaybı `mloss` (battle.js).
  - Düşman zekâsı `AI_T` (war.js; küçük sayı daha akıllı düşman).
  - Otomatiğin zayıflığı `bBest` (war.js).
  - Kuşatma çarpanları `chit` sarmalayıcısı (war.js).
- **Ekonomi:**
  - Fiyatlar `price`/`sellP`/`buyP` (core.js).
  - Paralı asker `MERC` (denge.js).
  - Vasal geliri `vassalIncome` (core.js).
  - Deniz ticareti `SEA` (content.js).
- Yeni denge ayarlarını tercihen `src/denge.js` içinde, yorumla ve nedeniyle yaz. Böylece ayarlar tek yerde toplanır.
