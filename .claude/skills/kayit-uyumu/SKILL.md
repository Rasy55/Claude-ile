---
name: kayit-uyumu
description: Oyuncuların tarayıcıdaki Kervan ve Kılıç kayıtlarının yeni sürümlerde bozulmadan açılmasını sağlar. Eski sürümlerden alınmış örnek kayıtları yeni derlemede açıp oynatan testi çalıştırır, yeni örnek kayıt üretir ve gerekiyorsa kayıt dönüştürme (göç) kodu yazar. G nesnesine alan eklerken, bir alanı yeniden adlandırırken ya da silerken, yapıyı değiştirirken, sürüm yayınlamadan önce ya da kullanıcı "kaydım açılmıyor", "devam et çalışmıyor", "eski kayıt" dediğinde kullan.
---

# Kayıt uyumu

Oyuncunun 80 turluk oyununun bir güncellemeyle bozulması bir oyunun başına gelebilecek en kötü şeydir. Kayıt, `localStorage`'da `{G, LID, oy}` olarak durur.
- **Anahtarlar:** `kale-sehir-v2` (1. yuva), `kale-sehir-v2_1`, `kale-sehir-v2_2`.
- **Yükleme:** `loadSave` kaydı yalnız `G.v===1` ise kabul eder. `applySave` (`src/turn.js`) kaydı yerine koyar.

## Araçlar
- **`tools/kayitlar/*.json`:** farklı sürümlerden ve senaryolardan örnek kayıtlar. Her dosyada `oyun` (hangi derlemeden), `tur`, `senaryo`, `aciklama` ve `kayit` bulunur.
- **`node tools/tests/kayit-uyumu.js`:** her örnek kaydı derlenmiş oyunda açar, 6 tur oynatır, bütün sekmeleri ve iki görünümü çizer. Hata ya da takılma varsa `HATA` yazar. `tools/run-tests.sh` bunu zaten çalıştırır.
- **`node tools/kayit-al.js <ad> <tur> [senaryo] "<açıklama>"`:** şu anki derlemeyle N tur otomatik oynayıp yeni örnek kayıt üretir. Eski bir sürümden üretmek için:
  ```bash
  git show <commit>:index.html > tools/out/eski.html
  GAME=tools/out/eski.html node tools/kayit-al.js s1.3-orta 45 nehir "Sürüm 1.3, 45. tur"
  ```
  Birden fazla `kayit-al` aynı anda çalıştırılmamalı; sırayla çalıştır.

## Kurallar
1. **Eklenen alan:** eski kayıtta yoktur. Okuduğun her yerde varsayılan ver: `(G.x||0)`, `G.x=G.x||{}`, `G.flags.y??varsayılan`. En temizi, bir kez başlatan küçük bir göç fonksiyonu (aşağıda).
2. **Yeniden adlandırma ve silme:** eski kayıtta eski ad durur. Göç fonksiyonunda taşı (`G.yeni=G.yeni??G.eski; delete G.eski`). Silinen bir alana dayanan kod kalmasın.
3. **Yapı değişikliği** (dizi → nesne gibi): göç fonksiyonu eski biçimi tanıyıp çevirmeli.
4. **Liste sabitleri:** `CITY0`, `KING`, bina ve birim listeleri değişirse eski kayıttaki dizinler kayabilir. Şehirler `id` ile bağlıdır; yeni şehir sona eklenir, araya eklenmez.
5. **`G.v`'yi yükseltme**, çünkü `loadSave` eşit değilse eski kaydı reddeder. Gerçekten uyumsuz bir sürüm gerekiyorsa önce kullanıcıyla konuş ve `loadSave`'i eski sürümü çevirecek şekilde değiştir.

## Göç fonksiyonu kalıbı
`src/denge.js`'nin sonuna (ya da yeni bir `src/goc.js` dosyasına, `build.py` listesinin en sonuna) ekle:
```js
{const _a=applySave;applySave=function(s){
  const g=s.G;g.flags=g.flags||{};
  /* 1.3: lonca sistemi */ if(!g.lonca)g.lonca={uye:[],aidat:0};
  /* 1.3: eski 'pazarIzni' → 'izinler.pazar' */ if(g.pazarIzni!=null){g.izinler=g.izinler||{};g.izinler.pazar=g.pazarIzni;delete g.pazarIzni}
  return _a(s)}}
```
Yeni oyunda da aynı alan oluşmalı. `newGame` içinde ya da onu sarmalayarak başlat.

## Kayıt sağlamlığı (bozuk kayıt ilerlemeyi asla kaybettirmesin)
Bugünkü durum (1.2.1, `src/polish.js`):
- `save` yeni kaydı yazmadan önce sağlam olan eski kaydı `<anahtar>_yedek`'e kopyalar.
- `loadSave` ana kayıt bozuksa yedeği döndürür (`_yedek` işaretiyle). Başlangıç ekranı bunu yuvada yazar, açılınca günlüğe not düşer.
- İkisi de bozuksa yuva "kayıt bozuk" görünür (`kayitBozuk`) ve silinebilir.
- Depolama yazamazsa oyuncu bir kez uyarılır.
- Yeni oyun başlatılan yuvanın ana kaydı ve yedeği önce silinir.
- Test: `tools/tests/kayit-guvence.js`.

Bu düzeni korurken şu kurallara uy:

1. **Yedek:** kayıt yazan yeni bir yol eklersen (ör. yeni yuva, dışa aktarma) yedek düzenini atlama. `kayitOk` denetimini yeni zorunlu alanlarla güncelle. Asla çökme, asla sessizce yeni oyun başlatma.
2. **Yükleneni denetle:** türler, aralıklar ve artık var olmayan içeriğin kimlikleri (silinmiş bina, şehir id'si). Bilinmeyeni at ya da adil bir karşılıkla değiştir. Oyuncular kaydı elle düzenleyebilir.
3. **Depolama hatası:** `localStorage` gizli modda ya da dolunca hata fırlatır. `save` bunu yakalar ve oyuncuyu bir kez uyarır. Üç yuva ve yedekleriyle toplam altı kayıt tutulur (her biri yaklaşık 15–35 KB); sınır yaklaşık 5 MB.
4. **Ödül tam bir kez:** sayfa yenilenince ödül ikinci kez verilmesin. Ödül verildiği anda bayrak (`G.flags.x=1`) ve kayıt yazılsın.
5. **Ayarlar ilerlemeden ayrı dursun:** ses (`kk_snd`), ipuçları (`kh_tips`) ve en iyi skorlar (`kk_best`) zaten ayrı anahtarlarda. Kayıt silinince bunlar korunur; böyle kalsın.
6. **Ne zaman kaydedilir:** tur sonunda, ödül ve alımdan sonra (tıklamadan 400 ms sonra), sekme gizlenince ve sayfa kapanırken. Bunların hepsi `polish.js`'de var. Riskli bir işlemden önce de kaydet; hata veren bir durumdan **sonra** kaydetme.

## Sürüm yayınlamadan önce
1. `tools/run-tests.sh kayit-uyumu`: hepsi `tamam` olmalı.
2. Bu sürüm kayıt yapısını değiştirdiyse yeni sürümden bir örnek kayıt üret (`kayit-al.js`) ve depoya ekle. Böylece bir sonraki sürüm bunu da sınar.
3. Değişen ya da eklenen alanları `DEGISIKLIKLER.md`'ye yaz ("Eski kayıtlar açılır; …").

## "Kaydım açılmıyor" bildirimi gelirse
- Oyuncudan kaydı iste. Tarayıcı konsolunda `copy(localStorage.getItem('kale-sehir-v2'))` kaydı panoya kopyalar.
- Kaydı `tools/kayitlar/hata-<tarih>.json` biçimine sar: `{ad,aciklama,oyun:'oyuncu',tur,senaryo,anahtar:'kale-sehir-v2',kayit:<JSON>}`.
- Testi çalıştır, hatayı `hata-avi` ile çöz. Kaydı depoda bırak; artık kalıcı bir sınama örneği.
- Oyuncunun kişisel bilgisini (lord adı dışında yok, ama yine de) depoya koymadan önce kontrol et.

*Esinlenilen kaynak: Xyloforge game-detail-bar §12 (kayıtlar ve oyuncuya saygı), MIT. Bkz. `.claude/skills/KAYNAKLAR.md`.*
