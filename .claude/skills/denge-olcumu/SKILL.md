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

**Altın akışı:** `AKIS=1 node sim/ekonomi.js active 120 <tohum>`. Her 10 turluk dilim için ayrı ayrı şunları yazar:
- düzenli gelir (vergi, pazar, vasal; `goldFlow()`),
- satış ve olayların net katkısı,
- düzenli gider (bina, ordu, haraç),
- isteğe bağlı harcama (botun yaptığı yapı, asker ve alım),
- gelir/harcama oranı.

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
- **Gelir/harcama oranı** (`AKIS`): 0.9–1.1 sağlıklı. Sürekli 1.2'nin üstündeyse para değerini yitirir (enflasyon); 0.8'in altındaysa oyuncu temel şeyleri alamaz. 2026-12 ölçümü, iki tohumda: 0.87–1.16.

  Dikkat: bot hevesle harcar, bu yüzden oran botun davranışını da yansıtır. Asıl uyarı işareti, **isteğe bağlı harcama sütununun gelirin gerisinde kalıp altın sonunun tırmanmasıdır**. Bu, harcayacak yer kalmadığını gösterir.
- **Birikme günü:** altın stoğunun oyundaki en pahalı isteğe bağlı harcamanın (bugün eserler ve paralı asker) 2 katını kalıcı olarak geçtiği tur. Bu turdan sonra para anlamını yitirir. Tur 100'den önce gelmemeli.
- Tasarım niyeti değişirse önce kullanıcıyla konuş, sonra bu bölümü güncelle.

## Kaynak ve gider haritası
Yeni bir kaynak (altın dışında: ün, güvenilirlik, taş, asker) ya da yeni bir harcama eklerken haritayı güncelle. Her kaynak için iki şeyi yaz:
- nereden gelir (gelir kapıları),
- nereye gider (gider kapıları).

| Kaynak | Gelir kapıları | Gider kapıları |
|---|---|---|
| Altın | vergi, pazar, vasal geliri, satış, ganimet, olaylar, deniz ticareti, divan koltuğu | bina ve ordu bakımı, haraç, yapı, asker, paralı asker, şenlik, eser, hayır vakfı, turnuva, hediye, rüşvet, kuşatma aletleri |
| Ün | zafer, eser, şenlik, destan, krala yardım, turnuva | yenilgi, reddedilen istekler, yağma |
| Güvenilirlik | sözünü tutmak, zamanla geri gelme (60'a kadar) | sözünü bozmak, entrika ortaya çıkınca |

Gider kapısı olmayan bir kaynak sonunda değersizleşir. Gelir kapısı tek olan bir kaynak ise o kapıya bağımlılık yaratır.

## Zaman boyutu
Dengeyi tek bir anın fotoğrafı olarak değerlendirme. 1. turdaki ekonomi ile 100. turdaki ekonomi bambaşka oyunlardır. Her ölçümde en az şu turlara bak: **10, 40, 80, 120**.

Kilometre taşlarının hedef turları (aktif oyuncu; tasarım niyeti, henüz ölçülmedi, ilk ölçümde bu tabloyu gerçek sayılarla güncelle):

| Kilometre taşı | Hedef |
|---|---|
| İlk anlamlı eylem (geliştirme, kuruluş) | ilk 30 saniye |
| İlk gerçek seçim (olay ya da divan) | 1–4. tur |
| İlk savaş tehdidi | 10–16. tur |
| İlk eser ya da büyük yatırım | 25–45. tur |
| Bağımsızlık ya da taç fırsatı | 50–90. tur |

Bir kilometre taşı hedefin yarısından erken ya da iki katından geç geliyorsa işaretle.

## Adalet kuralları
- **Kazanılanı geri alma.** Oyuncunun hak ettiği şeyi gelişigüzel elinden alan mekanikler ceza gibi hissettirir. Bunun yerine oyuncunun seçtiği bir risk sun (daha çok kazanma şansı).
- **Kayıp sınırlı ve telafi edilebilir olsun.** Yağma, veba ve yenilgi acıtsın ama oyunu bitirmesin. Bir olay oyuncunun varlığının belirli bir payından fazlasını almasın.
- **Kaçırılan hedef** bir ödülü ya da ünü kaybettirsin, kazanılmış altını değil.
- **Bileşik etkiye dikkat.** Ayrı ayrı küçük artışlar çarpılarak büyür; ör. +%10 vergi, +%10 pazar ve +%10 ticaret toplamda %33'tür. Yeni bir değiştirici eklerken mevcutlarla birlikte en iyi durumu hesapla (`modSum`).

## Kanıtsız yargı yok
Şu cümleleri sayı göstermeden kurma: "denge iyi görünüyor", "ekonomi dengeli", "zorluk eğrisi düzgün".

Yerine ölçümü yaz: "Aktif oyuncu 40–80. turlarda tur başına 113 altın kazanıp 118 harcıyor (oran 0.96). Altın 200–500 arasında dalgalanıyor; birikme yok."

Tasarımcının (ya da kullanıcının) verdiği yuvarlak sayılar ölçüm değil hedeftir. "Bu ölçüldü mü, tahmin mi?" diye sor.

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

*Esinlenilen kaynaklar: gstack-game `/balance-review` (kaynak/gider oranı, zaman projeksiyonu, kanıtsız yargı yasağı, bileşik etki), Xyloforge sim-economy rehberi (kazanılanı geri almama, sınırlı kayıp). İkisi de MIT. Bkz. `.claude/skills/KAYNAKLAR.md`.*
