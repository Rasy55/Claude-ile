---
name: olay-yazimi
description: Kervan ve Kılıç'a yeni rastgele olay, karar penceresi, görev, saray olayı ya da haber yazar ve var olanları düzeltir. Olay şablonunu, ağırlık ve tetik koşullarını, seçenek maliyet/ödül dengesini ve "bu olay hangi durumda saçma kaçar" denetimini içerir. Kullanıcı "olay ekle", "yeni karar", "daha çok içerik", "oyun tekdüze", "sürpriz olsun", "hikâye", "görev", "seçim" dediğinde ya da oyun testi raporu oyunun tekrara düştüğünü söylediğinde kullan.
---

# Olay yazımı

Olaylar oyunun hikâye anlatıcısıdır: oyuncuya düşündüren bir seçim sunar ve dünyayı canlı gösterir. İyi bir olay **bir ikilem** kurar. Bariz doğru cevabı olan olay oyuncuya iş yükü olur.

## Olay türleri ve yerleri
| Tür | Nerede | Çağrılış |
|---|---|---|
| Rastgele olay | `EV` dizisi (`src/turn.js`), sonraki dosyalarda `EV.push(...)` | `randomEvent()`: her tur bir kez, ağırlıkla seçilir |
| Saray ve divan olayı | `courtEvents()` (`src/realm.js`) | yalnız vasalken |
| Entrika olayı | `intrigueEvents()` (`src/intrigue.js`) | en az 3 tur arayla |
| Kral ve savaş istekleri | `liegeTick()` (`src/turn.js`) | koşula bağlı |
| Görevler ve hırslar | `src/goals.js` | hedef sistemi |

Yeni içerik tercihen **yeni bir dosyada ya da `content.js`'de** `EV.push` ile eklenir. Böylece eski olay listesi dağılmaz.

## Şablon
```js
EV.push({id:'kisa_ad',              // benzersiz; G.evLast[id] ile 20 tur tekrarlanmaz
  w:()=>KOŞUL?AĞIRLIK:0,             // 0 = çıkamaz. 1–3 olağan, 5 sık, ≥20 zorunlu (o tur kesin çıkar)
  run:()=>choose('Başlık','simge-adi',`Ne oldu, iki cümle. ${esc(ad)} gibi değişkenler esc ile.`,[
    {t:'Seçenek fiil ile (bedeli)',d:'Sonuç sayıyla: Ün +8, altın −30.',ok:()=>G.pc.gold>=30,
     f:()=>{G.pc.gold-=30;addUn(8);return'Günlüğe düşecek kısa sonuç.'},c:'g'},
    {t:'Öbür yol',d:'…',f:()=>{…;return'…'},c:'r'}])});
```
- **`choose(başlık, simge, metin, seçenekler)`:** pencereyi açar, seçilen `f()`'in döndürdüğünü günlüğe yazar. `c:'g'` yeşil, `c:'r'` kırmızı günlük satırıdır.
- **`ok:`** seçeneği pasif yapar. Pasif seçeneğin `d`'si neden pasif olduğunu söylemeli ("80 altın gerekir").
- **Etkiler için yardımcılar:**
  - `addUn(n)`: ün.
  - `addOp(lord,n,'neden')`: lordun görüşü.
  - `addTrust(n,'neden')`: güvenilirlik.
  - `addMod('sat_koylu',12,4)`: geçici değiştirici (anahtar, değer, tur). Mevcut anahtarlar için `modSum(` aramasına bak.
  - `log(txt,'g'|'r')`: günlüğe yazar.
- **Simge:** `ic` adları game-icons'tan gelir. Yeni ad kullanırsan `gorsel-dil` becerisindeki simge adımına uy.

## Tasarım ölçütleri
1. **İkilem:** her seçeneğin hem kazancı hem bedeli olsun. "Hiçbir şey yapma" seçeneği bile bir şey kaybettirsin (ör. fırsat, görüş).
2. **Durumla uyum:** koşul fonksiyonu oyuncunun durumunu sınamalı:
   - Vasal mı, bağımsız mı (`G.indep`), kral mı (`G.kingTitle`)?
   - Savaşta mı (`G.wars`)? Kuşatmada mı (`G.army.siege`, `G.pc.siege`)?
   - Mevsim `seasonOf(G.turn)`, yıl `yearOf(G.turn)`.
   - Gerekli bina `hasB('liman')`, nüfus `popTot()`, varis `G.P.kids`.

   Geçmiş hata: bağımsız oyuncuya "efendin" diye seslenen olay.
3. **Ölçek:** sabit sayılar oyunun ilerisinde anlamsızlaşır. Altın bedelini nüfusa, gelire ya da hazineye oranla (`G.pc.gold*.18` gibi), yuvarla (`Math.round(x/10)*10`).
4. **Sıklık:** turda en çok 2 isteğe bağlı pencere çıkar (`askCnt()`, `polish.js`). Ağırlığı yüksek bir olay ötekileri boğar. Ağırlığı mevcutlarla kıyasla: `EV.map(e=>[e.id,e.w()])` konsolda.
5. **Sonuç görünür olsun:** dönen metin günlüğe düşer. Uzun süreli etkiler `addMod` ile kaynak çubuğundaki ayrıntılarda görünür.
6. **Rastgelelik:** `R()` kullan, `Math.random` değil (kayıt ve tohum tekrarı bozulur).
7. **Kayıt uyumu:** yeni durum alanı gerekiyorsa `G.flags.x` ya da `G.x=G.x||…` ile başlat (bkz. `kayit-uyumu`).

7. **Yeni olay, yeni ikilem:** var olan bir olayın adı ve sayıları değiştirilmiş kopyası yeni içerik sayılmaz. Örneğin "kuraklık" varken "sel" yazmak, ancak seçenekleri gerçekten farklı bir karar istiyorsa yenidir. Her yeni olayda olayın sorduğu soruyu tek cümleyle yaz ("Halkı mı doyuracaksın, hazineyi mi koruyacaksın?") ve var olan olaylarla karşılaştır.
8. **Kazanılanı keyfî alma:** oyuncunun elindekini gerekçesiz alan bir olay ceza gibi hissettirir. Kayıp seçimle gelsin ("Fidyeyi öde ya da kervanı kaybet") ve sınırlı olsun (`denge-olcumu`, adalet kuralları).

## Zincir olaylar
Bir olayın sonucu ileride başka bir olayı tetikleyebilir. Bunun için `f` içinde bir bayrak ayarla: `G.flags.kacakci=G.turn+4`. İkinci olayın koşulu bu bayrağı sınasın: `w:()=>G.flags.kacakci&&G.turn>=G.flags.kacakci?25:0`, ve olay çıktığında bayrağı sıfırlasın. Zincirler oyuncuya "seçimlerimin sonucu var" duygusu verir; bu en değerli içerik türüdür.

## Tekrar ölçümü (1.3.0)
`node tools/sim/ekonomi.js active 200 <tohum>` çıktısındaki pencere sayımı (`{"Başlık":n,…}` satırı) hangi olayın kaç kez çıktığını verir. 200 turda bir olayın 7'den fazla çıkması tekrar sayılır. Bu ölçümle bulunan ve düzeltilen nedenler:
- Reddedilen teklifin aynen geri gelmesi: teklif edilen nesneye bir zaman damgası koy (`lo.sec.tk`).
- Mevsime bağlı yüksek ağırlık: kendi bekleme süresini ekle (`(G.court.cd.ziyafet||-99)+24<=G.turn`).

Yeni olaylar `src/olaylar.js`'de. Test: `tools/tests/olaylar.js` her olayın her seçeneğini ve zincirleri çalıştırır; yeni olay eklersen `IDS` listesine de ekle. Olayın simgesi `SAHNE_TUR`'da bir sahneye eşlenmeli (`gorsel-zenginlestirme`).

## Bitirme adımları
1. Metni `turkce-metin` becerisiyle denetle (ekler, terimler, ton).
2. Derle, lint, test (`derle-yayinla`).
3. Olayı zorla çıkararak gör: konsolda `G.evLast={}` yapıp ilgili olayın `run()`'ını çağır, ya da testte `EV.find(e=>e.id==='x').run()`. Pencereyi masaüstünde ve telefonda ekran görüntüsüyle kontrol et.
4. 120 turluk bir otomatik oyunda kaç kez çıktığına bak (`tools/sim/ekonomi.js`'yi `G.evLast` sayacak şekilde ya da kısa bir sayaç testiyle). Hiç çıkmıyorsa koşul çok dar, 6'dan fazla çıkıyorsa sık.
5. `DEGISIKLIKLER.md`'ye "Yeni olay: …" satırı ekle.

*Esinlenilen kaynak: Xyloforge game-detail-bar §5 ve sim-economy rehberi (tekrarsız içerik, kazanılanı geri almama), MIT. Bkz. `.claude/skills/KAYNAKLAR.md`.*
