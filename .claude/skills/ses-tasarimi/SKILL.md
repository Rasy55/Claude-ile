---
name: ses-tasarimi
description: Kervan ve Kılıç için tarayıcının ses motoruyla (Web Audio), dosya yüklemeden, tamamen kendimiz ürettiğimiz özgün ses efektleri ve ortam sesleri tasarlar. sfx() sistemini genişletir, ses düzeyi ve sessiz mod ayarlarını korur. Kullanıcı "ses", "müzik", "efekt sesi", "ortam sesi", "sessiz", "ses çok yüksek", "savaş sesi" dediğinde ya da yeni bir özellik sesli geri bildirim gerektirdiğinde kullan.
---

# Ses tasarımı

Oyun tek dosyadır, ses dosyası yüklemez. Bütün sesler `src/polish.js` içindeki `sfx(kind)` ile anında sentezlenir. Bu hem dosyayı küçük tutar hem de seslerin tamamen bize ait olmasını sağlar. Başka oyunların tanınmış seslerini, melodilerini ya da jinglelarını taklit etme.

## Mevcut sistem
- `SND.on`: açık/kapalı (`localStorage` `kk_snd`). Üst çubuktaki ♪ düğmesi.
- `SND.ctx`: tek `AudioContext`, ilk kullanıcı tıklamasıyla açılır (tarayıcılar sesi ancak bir etkileşimden sonra çalar).
- **Ana kazanç** `M.gain=.18`. Yeni sesler bunun altına bağlanır, doğrudan `destination`'a bağlanmaz.
- **Yapı taşları** (`sfx` içinde):
  - `tone(frekans, başlangıç, süre, dalga, düzey, bitişFrekansı)`: zarflı ton, frekans kayması isteğe bağlı.
  - `noise(başlangıç, süre, düzey, süzgeçFrekansı)`: alçak geçiren süzgeçli gürültü (kâğıt, toz, darbe).
- **Var olan sesler:**
  - `tik`: düğme.
  - `tur`: tur sonu.
  - `sayfa`: pencere.
  - `zafer`: arpej.
  - `kotu`: kötü haber.
  - `davul`: savaş başlangıcı.
- **Bağlantılar:** her düğme tıklaması `tik` çalar (`sndBtn` ve `turnBtn` hariç). `UI.report` sonucuna göre `zafer`/`kotu`/`tur`. `ask1` pencere açılınca `sayfa` ya da `zafer`. `runBattle` başlarken `davul`.

## Yeni ses ekleme
1. `sfx` içine yeni bir dal ekle. Bunu ya doğrudan `polish.js`'de yap ya da sonraki bir dosyada sarmalayarak:
   ```js
   {const _s=sfx;sfx=function(k){if(k==='cekic'){/* ... */return}return _s(k)}}
   ```
   Sarmalayıcıda `SND.on` kontrolü ve `AudioContext` kurulumunu tekrarlama. En temizi `polish.js`'deki `sfx`'e dal eklemektir.
2. **Tasarım ipuçları:**
   - *Metal ve kılıç:* yüksek frekanslı kare veya testere ton (1500–3000 Hz), çok kısa (40–80ms), ardından kısa yüksek süzgeçli gürültü.
   - *Ahşap ve çekiç:* 150–300 Hz sinüs, hızlı düşüş + 600–900 Hz süzgeçli gürültü.
   - *Para:* iki üç kısa, yüksek üçgen ton (1200–2000 Hz), aralarında 50ms.
   - *Boru ve zafer:* testere dalga + alçak geçiren süzgeç, beşli ve oktav aralıkları.
   - *Kalabalık ve rüzgâr (ortam):* uzun, çok düşük düzeyli, yavaşça değişen süzgeçli gürültü.
3. **Düzey:** yeni ses `tik`'ten yüksek, `zafer`'den alçak olsun. Sık çalınan sesler (her tıklama, her vuruş) kısa ve yumuşak olmalı, yoksa kulak yorar.
4. **Çalma yeri:** sesi olayın kendisine bağla. Örneğin bina tamamlanınca bina kodunun sonunda ya da sarmalayıcısında `sfx('cekic')`. Aynı anda birden çok ses tetikleniyorsa en önemlisini çal (bkz. `UI.report` sarmalayıcısındaki öncelik).

## Ortam sesi ve müzik (isteğe bağlı, büyük iş)
- Ayrı bir `SND.amb` düzeyi ve ayar düğmesiyle, varsayılan **kapalı ya da çok düşük**.
- Mevsime göre doku: ilkbaharda kuş benzeri kısa sinüs cıvıltıları, kışta rüzgâr gürültüsü. Savaş sahnesinde uzak kalabalık.
- Müzik gerekiyorsa basit, yavaş, modal (Dorian, Mixolydian) üretken bir ezgi. Döngü fark edilmesin diye rastgele aralıklar ve uzun sessizlikler bırak. Ezgi özgün olmalı.
- Sekme gizlenince (`visibilitychange`) ortam sesini durdur.

## Kontrol
- Ses başsız testte duyulamaz. Doğrulama yolları:
  - `sfx`'in hata vermeden çalıştığı (`pageerror` yok).
  - `SND.on=false` iken hiçbir düğümün oluşmadığı.
  - Gerekirse `OfflineAudioContext` ile sesi işleyip tepe düzeyini ölçmek. Kırpılma olmamalı, yani tepe 1'in altında kalmalı.
- Kullanıcıya hangi anlara hangi ses eklendiğini liste olarak söyle; kulakla değerlendirmeyi o yapacak.
- Ayarlar: ses kapalıyken hiçbir şey çalmamalı. Telefonda sessiz modda tarayıcı zaten çalmaz.
