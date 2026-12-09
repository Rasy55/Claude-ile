---
name: rakip-zekasi
description: Kervan ve Kılıç'taki yapay zekâ rakiplerin (krallıklar, lordlar, divan üyeleri, savaştaki düşman) kararlarını inceler, ayarlar ve simülasyonla ölçer. Savaş ilanı, barış, kuşatma, ordu hareketi, lord görüşü, entrika ve kart seçimi bu becerinin konusudur. Kullanıcı "düşmanlar aptal", "hep aynı şeyi yapıyor", "savaş hiç çıkmıyor", "çok savaş var", "krallıklar pasif", "lordlar tepki vermiyor", "yapay zekâ" dediğinde ya da dünya simülasyonunda değişiklik yapılacaksa kullan.
---

# Rakip zekâsı

İyi bir rakip **okunabilir** olmalı: oyuncu bir krallığın neden savaş açtığını sonradan anlayabilmeli. Aynı zamanda **tepkili** olmalı: oyuncunun güçlenmesine, ihanetine ve zayıflığına cevap vermeli. Kusursuz oynaması gerekmez; inandırıcı olsun ve oyuncuya fırsat bıraksın.

## Karar noktaları (nerede ne var)
| Karar | Fonksiyon | Dosya |
|---|---|---|
| Krallıklar arası savaş ilanı | `aiRealms` (ilişki `rel`, güç `realmPow`, olasılık formülü) | core.js |
| İlk savaş | `G.flags.firstWar`, 10. turdan sonra %30, Ironcrag → Whitebrook | core.js |
| Ordu hareketi, kuşatma, yardım | `aiRealms` içindeki ordu döngüsü, `reliefTarget`, `nearestEnemyCity`, `siegeTick` | core.js |
| Barış | `peaceTalks` | realm.js |
| Lord görüşü | `opBase`, `lordsTick` (her tur %4 tabana yaklaşır), `addOp` | core.js |
| Divan ve saray | `realmTick`, `courtEvents`, `aiCourt`, `councilTick` | realm.js, intrigue.js |
| Kral istekleri ve ihanet | `liegeTick` | turn.js |
| Savaşta kart seçimi | `aiCard` (oyuncunun elini tartar, `AI_T=4`), `aiForm` | war.js |
| Oyuncu bağımsızken ona karşı savaş | `aiRealms` içinde `'oyuncu'` | core.js |

## Ölçüm
- **Dünya davranışı:**
  ```bash
  node tools/sim/ekonomi.js passive 120 <tohum>
  ```
  7. sütun hangi savaşların sürdüğünü gösterir. En az 4 tohumla çalıştır ve şunları say:
  - Kaç savaş çıktı, ne kadar sürdü?
  - Kaç şehir el değiştirdi?
  - Bir krallık yok oldu mu?

  Gerekirse `ekonomi.js`'ye benzer küçük bir betikle `G.wars`, `G.cities[i].k` geçmişini topla (`tools/sim/` altına ekle).
- **Hedefler (şu anki tasarım niyeti; değişirse kullanıcıyla konuş):**
  - 120 turda 2–5 savaş.
  - En az bir şehir el değiştirsin.
  - Hiçbir krallık 60. turdan önce yok olmasın.
  - Oyuncu pasifken dünya yine hareketli olsun.
- **Savaştaki düşman:** `node tools/sim/savas.js` (bkz. `denge-olcumu`).
- **Tepkililik testi:** durumu zorla kur ve sonucu ölç. Örnekler:
  - `G.indep=true`, ordu çok küçük: kaç turda saldırıya uğruyor?
  - Oyuncu çok zengin: savaş vergisi olayı çıkıyor mu?
  - Oyuncu bir lordla evlilik bağı kurdu: o lord savaşta taraf değiştiriyor mu?

## İlkeler
- **Neden görünsün:** savaş ilanının nedeni günlüğe yazılır (`declareWar(a,b,'sınır kaleleri yüzünden')`). Yeni bir karar ekliyorsan nedenini de oyuncuya söyle.
- **Önceden haber:** büyük kararlar (saldırı, ihanet) mümkünse bir iki tur önce sezdirilsin (söylenti, casus raporu). Oyuncu hazırlık yapabilmeli.
- **Hafıza:** rakip, oyuncunun geçmiş davranışını hatırlamalı. `addOp(lord,n,'neden')` nedenleri saklar; yeni kararlar bu geçmişe baksın.
- **Çeşitlilik:** aynı durumda her zaman aynı karar sıkıcıdır. `R()` ve kişilik özellikleriyle (`TRAITS`) ağırlıklı seçim yap. Cesur lord daha çabuk saldırır, kurnaz olan önce ittifak arar.
- **Hile yok:** yapay zekâ oyuncunun gizli bilgisini kullanmasın. Tek bilinçli istisna `aiCard`'ın oyuncunun elini tartmasıdır; bu, savaşta elle oynamayı ödüllendirmek için yapıldı.
- **Performans:** `aiRealms` her tur bütün krallık çiftlerini dolaşır. Yeni döngüler eklerken tur süresine dikkat et (`performans`).

## Değişiklikten sonra
1. Önce/sonra dünya ölçümü (en az 4 tohum) ve sonuç tablosu.
2. `tools/run-tests.sh` (özellikle `tam-oyun`, `kral-modu`, `savas-kusatma`).
3. `oyun-testi` ile **Savaşçı** ya da **Saray entrikacısı** oyuncu tipi: rakipler inandırıcı mı?
