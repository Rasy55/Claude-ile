---
name: oyun-hissi
description: Kervan ve Kılıç'ın "oynama hissini" iyileştirir. Tıklama, kazanç, kayıp, bina tamamlanması, tur sonu, savaş vuruşu ve zafer gibi anlara ölçülü canlandırma, uçan sayı, sallanma, parlama, geçiş ve bekleme hissi ekler. "Hareketi azalt" ayarına ve telefon performansına uyar. Kullanıcı "oyun kuru", "tepkisiz", "hissiyat", "canlı olsun", "juice", "animasyon", "efekt", "tatmin edici değil", "cansız" dediğinde ya da yeni bir mekaniğin önemli anlarına geri bildirim gerektiğinde kullan.
---

# Oyun hissi

Oyuncu bir şey yaptığında oyunun hemen ve açıkça "gördüm" demesi gerekir. Bunu oyunun dilinde ölçülü yap: ağır, ahşap, parşömen, metal. Bir oyun salonu (atari) havası olmamalı.

## İlke: önem sırasına göre geri bildirim
| An | Geri bildirim |
|---|---|
| Sık ve küçük (tıklama, sekme değişimi) | anlık renk değişimi ve basılma hissi (`:active` küçülme 0.97) + `sfx('tik')`. Animasyon yok ya da ≤120ms. |
| Orta (alım, satım, bina geliştirme, asker yazma) | değişen sayının kısa vurgusu (parlama), kaynak çubuğunda **uçan +/− sayı**, ilgili binanın kısa zıplaması. 300–600ms. |
| Büyük (tur sonu raporu, savaş sonucu, unvan, başarım) | pencere girişi, simge ışıltısı, ses (`zafer`, `kotu`, `tur`), ekran kenarında kısa ışık. ≤1.2s ve atlanabilir. |
| Nadir ve tarihî (krallık kurma, çağ sonu) | özel sahne, en fazla 3s, tıklayınca geçer. |

Sık olan anı abartmak oyunu yorar. Kural: **bir an ne kadar sık oluyorsa o kadar sessiz olsun.** Geri bildirim, kazanılanın büyüklüğüyle ölçeklenir. Tek bir sabit efekt her şeye kullanılmaz: 10 altınlık satış ile 500 altınlık ganimet aynı görünmesin.

## Dört vuruş zinciri
Tatmin edici her eylem dört vuruştan geçer. Tur bazlı bir arayüzde bunlar milisaniyeyle ölçülür:

| Vuruş | Görevi | Bu oyunda örnek | Eksikse |
|---|---|---|---|
| **Hazırlık** | bir şey olacağını sezdirmek | düğmeye basılma hissi, "Tur bitiyor…", savaşta kartın kalkması | eylem birden olur, ağırlığı yok |
| **Eylem** | girdinin gerçeğe dönüşmesi | kart masaya iner, bina iskeleye girer | "bastım mı?" |
| **Etki** | sonucun hissedilmesi; his burada yaşar | uçan sayı, sarsılma, ses, birimlerin geri sekmesi | boşluğa vurmak gibi, içi boş |
| **Çözülme** | nötre dönüş, nefes | sayı yerine oturur, panel durulur | yorucu, makineli tüfek gibi |

Bir zincirde **kanal eksikliği** ara: görüntü var ama ses yoksa etki içi boş kalır. Kanallar arasında **zaman kayması** da ara: ses görüntüden geç gelirse tekinsiz olur.

## Tek seferde tek ödül metni
- Ekranda aynı anda en çok iki ödül yazısı olsun: eylemin küçük sayısı ve bir manşet.
- Aynı anda birden çok ödül gelirse manşeti sabit bir öncelik seçer. Sıra: unvan > başarım > görev > ganimet.
- Ötekiler yazısız gösterilir: sayaç zıplaması, kenar ışığı, ses. Sırada da bekleyebilirler.
- Tur raporu (`UI.report`) bu kurala uyar: tek bir başlık ve altında sayılar.

## Sonuç gelmeden okunsun
Önemli bir sonuç (savaş ilanı, kuşatma, kıtlık) oyuncuya **gelmeden önce** sezdirilsin, uyarının dili her yerde aynı olsun. Uyarı tek bir yardımcı fonksiyonda dursun ki her tehlike kaynağı aynı görünüşü kullansın. Durum, değiştirdiği şeyin üstünde gösterilsin:
- Kuşatılan şehir haritada titresin.
- Mutsuz halk, şehir sahnesinde gözle görülsün.
- Bunlar yalnızca bir cümleyle anlatılmasın.

## His karnesi (14 puan)
Bir mekaniğin hissini değerlendirirken 7 boyutun her birine 0–2 puan ver:

| Boyut | 2 | 1 | 0 |
|---|---|---|---|
| **Tepki** (tıklamadan ilk görünür değişikliğe) | <50 ms | 50–100 ms | >100 ms |
| **Anlaşılırlık** | ne yaptığım, neyi etkilediği ve sonuç hemen belli | ara sıra "oldu mu?" | sık sık ne olduğu anlaşılmıyor |
| **Etki** | dört vuruş tam, en az iki kanal | bir kanal ya da vuruş eksik | sonuç yalnız sayı değişimi |
| **Ritim** | gerilim ve rahatlama sırayla geliyor | düzensiz | ya hep yoğun ya hep düz |
| **Karşılık** | büyük başarı büyük, küçük başarı küçük | hepsi aynı | başarıya hiçbir şey olmuyor |
| **Ölü zaman** (tersine) | istenmeyen bekleme yok | 0,5–1 sn boşluklar | düzenli >1 sn bekleme |
| **Gürültü** (tersine) | önemli bilgi hep seçilebiliyor | ara sıra kalabalık | sürekli kalabalık |

Toplamın anlamı: 12–14 **canlı**, 9–11 **nefes alıyor**, 6–8 **düz**, 3–5 **bulanık**, 0–2 **ölü**.

Karneyle birlikte en büyük üç engeli yaz. Her engelde kanal (görüntü, ses, hareket), süre (ms) ve belirti bulunsun. Kurallar:
- **Önce teşhis, sonra reçete.** Hangi vuruşun ve kanalın eksik olduğunu adlandırmadan efekt ekleme.
- **Birinci ağızdan anlat.** "Satışa basıyorum. 30 ms sonra altın sayısı değişiyor… ve başka hiçbir şey olmuyor. Satış boşluğa yapılmış gibi." Bunu anlatamıyorsan hissi değerlendirmemişsin demektir.
- **50. tekrarı değerlendir, ilkini değil.** Her tur yapılan şeyin efekti ilk seferde hoş, 50. seferde yorucu olabilir.

## Ölçüm: tepki süresi
Playwright'ta düğmeye bas ve ilk görünür değişikliği `requestAnimationFrame` ile yakala:
```js
const ms=await p.evaluate(()=>new Promise(r=>{const el=document.querySelector('#hedef');const t0=performance.now();
  const ob=new MutationObserver(()=>{ob.disconnect();requestAnimationFrame(()=>r(performance.now()-t0))});
  ob.observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true});el.click()}));
```
CPU ×4 yavaşlatmayla da ölç (kalıp: `tools/tests/performans-telefon.js`). Tepki 100 ms'yi geçiyorsa bu bir his sorunu değil, performans sorunudur (`performans`).

## Var olan parçalar
- **Savaş canlandırmaları:** `src/bcss.css` (`go`, `shove`, `recoil`, `hit`, `die`, `spark`, `dust`, `boom`, `rise`, `drop`, `shift`).
- **Şehir canlılığı:** `src/style.css` (`chim` duman, `sails` değirmen, `flag`, `boat`, `birds`, `glow`, `cloth`, `shimmer`).
- **Sesler:** `sfx(kind)` (`src/polish.js`): `tik`, `tur`, `sayfa`, `zafer`, `kotu`, `davul`. Ayrıntı için `ses-tasarimi`.
- **Hareket azaltma:** `@media (prefers-reduced-motion: reduce)` blokları `style.css` ve `bcss.css`'de. Yeni her animasyon bu blokta kapatılmalı ya da anlık hâle getirilmeli.

## Kalıplar
- **Uçan sayı:** öğenin konumunda mutlak konumlu bir `<span class="fly">+40</span>` oluştur, `rise` benzeri animasyonla yukarı kaydır, `animationend`'de kaldır. Renk `--good` / `--bad`. Aynı anda en çok 3 tane; fazlası birleşsin ("+120").
- **Arayüz hareketi süreleri:** 150–300 ms. Girişte yavaşlayarak dur (ease-out), çıkışta hızlanarak git (ease-in). Paneller açıldığından daha hızlı kapansın. Listeler 30–50 ms arayla sırayla girsin. Pasif düğmeye basılınca küçük bir sallanma ve "olmaz" sesi çalsın, nedeni de yanında yazsın.
- **Değer vurgusu:** sayı değişince öğeye `.bump` sınıfı ekle (scale 1.12 → 1, 250ms). Sınıfı yeniden tetiklemek için önce kaldırıp `void el.offsetWidth` ile yeniden akıt.
- **Render ile uyum:** oyun `render()` ile paneli baştan çizer, bu yüzden canlandırılan öğe yok olabilir. Geri bildirimi `render()`'dan **sonra**, yeni DOM'daki öğeye uygula; ya da paneller dışında kalan bir katmana (`body` altında sabit bir `#fx` katmanı) çiz.
- **Bekleme hissi:** tur sonu uzun sürerse "Tur bitiyor…" düğme durumu (`UI.busy`) ve hafif bir ilerleme göstergesi. 300ms altı işler için gösterge koyma, titreme yaratır.
- **Sebep ve sonuç:** bir kaynak azaldığında nedenini kısa yaz ("−30 altın: asker maaşı"). His, anlaşılırlıkla birleşince değerlidir.

## Performans ve telefon
- Yalnız `transform` ve `opacity` canlandır. `width`, `top`, `filter` canlandırma telefonda takılır.
- Sürekli dönen animasyonlar (`infinite`) görünmeyen sahnede durmalı: görünüm değişince sınıfı kaldır ya da `animation-play-state:paused`.
- Değişiklikten sonra `tools/tests/performans-telefon.js`'i çalıştır. Çizim süreleri belirgin artmamalı (bkz. `performans`).

## Kontrol
1. Derle, lint, testler.
2. İlgili anı Playwright'ta tetikle, canlandırma ortasında ekran görüntüsü al (`waitForTimeout(150)`), kullanıcıya göster.
3. `prefers-reduced-motion` ile aç (`page.emulateMedia({reducedMotion:'reduce'})`) ve hareketin durduğunu doğrula.
4. Abartı denetimi: 10 tur hızlı oyna. Göz yoruluyorsa sık olan anlardaki efekti azalt.
5. His karnesini değişiklikten önce ve sonra doldur, iki puanı kullanıcıya göster.

*Esinlenilen kaynaklar: gstack-game `/feel-pass` (dört vuruş, 7 boyutlu karne), Xyloforge game-detail-bar (ağırlığa göre ölçekleme, tek manşet kuralı, arayüz hareketi süreleri). İkisi de MIT. Bkz. `.claude/skills/KAYNAKLAR.md`.*
