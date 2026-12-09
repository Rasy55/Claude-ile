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

Sık olan anı abartmak oyunu yorar. Kural: **bir an ne kadar sık oluyorsa o kadar sessiz olsun.**

## Var olan parçalar
- **Savaş canlandırmaları:** `src/bcss.css` (`go`, `shove`, `recoil`, `hit`, `die`, `spark`, `dust`, `boom`, `rise`, `drop`, `shift`).
- **Şehir canlılığı:** `src/style.css` (`chim` duman, `sails` değirmen, `flag`, `boat`, `birds`, `glow`, `cloth`, `shimmer`).
- **Sesler:** `sfx(kind)` (`src/polish.js`): `tik`, `tur`, `sayfa`, `zafer`, `kotu`, `davul`. Ayrıntı için `ses-tasarimi`.
- **Hareket azaltma:** `@media (prefers-reduced-motion: reduce)` blokları `style.css` ve `bcss.css`'de. Yeni her animasyon bu blokta kapatılmalı ya da anlık hâle getirilmeli.

## Kalıplar
- **Uçan sayı:** öğenin konumunda mutlak konumlu bir `<span class="fly">+40</span>` oluştur, `rise` benzeri animasyonla yukarı kaydır, `animationend`'de kaldır. Renk `--good` / `--bad`. Aynı anda en çok 3 tane; fazlası birleşsin ("+120").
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
