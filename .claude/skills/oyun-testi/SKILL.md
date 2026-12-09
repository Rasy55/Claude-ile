---
name: oyun-testi
description: Kervan ve Kılıç oyununu yapay zekâ oyunculara gerçek bir insan gibi oynatır (tüccar, savaşçı, telefon kullanıcısı, yeni başlayan gibi rollerle) ve Türkçe oyun testi raporu yazdırır; sonra bulguları önceliklendirir. Kullanıcı "oynat", "test oyuncusu", "playtest", "insan gibi dene", "oyun nasıl hissettiriyor", "yeni özelliği oyunculara denet" dediğinde, büyük bir özellik ya da denge değişikliğinden sonra, ya da kullanıcının oynamaya vakti olmadığında bu beceriyi kullan. Kod düzeyindeki regresyon testleri için değil (onlar derle-yayinla'da).
---

# Yapay zekâ oyuncularla oyun testi

Regresyon testleri bir şeyin *çalıştığını* söyler. Oyun testi ise oyunun *nasıl hissettirdiğini* gösterir: neyin kafa karıştırdığını, neyin sıkıcı olduğunu, nerede hile gibi bir yol açıldığını. Geçmişte bu yöntem pek çok sorun buldu:
- Arbitrajla ekonominin kırılması.
- Yemek göstergesinin danışmanla çelişmesi.
- Savaşta elle oynamanın otomatikten iyi olmaması.
- Limanın ilk turda kayda geçmemesi.

Raporlar `docs/oyun-testleri/` altında; yeni testten önce birine göz atmak neyin beklendiğini gösterir.

## Düzenek
`tools/harness/server.js` oyunu Playwright ile açar ve yerel bir HTTP kumandası sunar. Oyuncu ajan yalnızca bu kumandayla oynar; kaynak koda bakmaz. Böylece gerçek bir oyuncunun gördüğünü görür.

```bash
cd tools/harness && node server.js 8831 > ../out/srv_8831.log 2>&1 &          # masaüstü 1366x900
cd tools/harness && node server.js 8832 mobile > ../out/srv_8832.log 2>&1 &   # telefon 390x844
```
- `/look` ekrandaki her şeyi numaralı kontrollerle verir.
- `/press?i=N` bir kontrole basar.
- Diğer uçlar: `/type`, `/wait`, `/shot`, `/errors`.
- Profil `tools/out/profil_PORT` altında kalır; kayıtlar korunur. Temiz bir başlangıç için önce bu klasörü sil.
- Oyun olarak depodaki `index.html` açılır. Başka bir dosya için `GAME=/yol/oyun.html` ver.
- Her ajana **ayrı bir port** ver. Aynı anda en fazla 2–3 ajan çalıştır, çünkü kullanım sınırına takılmak kolay.

## Akış
1. **Varsayımı yaz.** Her testin sınanabilir bir varsayımı olsun. Biçimi şöyle:
   > "Şunu bekliyoruz: [beklenti]. Bunu [ölçüt] ile göreceğiz; [eşik] altında kalırsa varsayım çürür."

   Örnek: "Yeni başlayan oyuncu 12 turda öğretici adımlarının en az 6'sını bitirir; daha azında öğretici yetersiz demektir."

   "Eğlenceli mi?" gibi belirsiz bir amaç gelirse onu bir ölçüte indir. Rolü ve senaryoyu varsayıma göre seç.
2. **İstemi kur.** Ajana `references/ortak.md`'deki ortak talimatı ver. Ardından `references/roller.md`'den uygun rolü ekle ve kendi odak maddelerini yaz:
   - Hangi senaryo ve geçmişle başlayacak?
   - Kaç tur oynayacak (genelde 45–55)?
   - Özellikle neyi deneyecek?
   - Not ve rapor dosyalarının adı: `tools/out/notlar_<ad>.md`, `docs/oyun-testleri/rapor_<ad>.md`.
3. **Başlat.** Ajanları arka planda çalıştır. Daha hızlı ve ucuz bir model (ör. sonnet) yeterlidir. Beklerken başka işe devam et.
4. **Takılırsa.** Ajan kullanım sınırına takılırsa notları `tools/out/notlar_*.md`'de kalır. Önce onları oku. Sınır kalkınca aynı ajana kaldığı yerden devam etmesini söyle; yeni ajan açma.
5. **Çapraz doğrula.** Bir bulgu ancak en az iki kaynakla desteklenirse kesindir. Kaynaklar şunlar olabilir:
   - ajanın notu,
   - `/errors` ya da ekran görüntüsü,
   - `G` durumundan okunan bir sayı,
   - başka bir ajanın aynı gözlemi.

   Tek kaynaklı bulgular "olası" diye işaretlenir.

   Birden çok ajan koştuysan bulguları ikiye ayır. Çoğunun gördüğü sorun **sistemiktir** ve öncelik alır. Tek bir role özgü olan **role özgü**dür.
6. **Önceliklendir.** Raporu okuyup bulguları üç kümeye ayır:
   - **Hata:** yanlış metin, çalışmayan düğme, durum tutarsızlığı. Hemen düzelt.
   - **Denge:** sayı içeren şikâyetler. `denge-olcumu` ile doğrula, sonra ayarla. Tek bir oyunun şansına göre ayar yapma.
   - **Tasarım:** sıkıcılık, karmaşa, eksik hedef. Kullanıcıyla konuş, kendi başına büyük değişiklik yapma.
   - Ajanın kendi hatasını (yanlış düğmeye basma, metni yanlış okuma) oyun hatası sanma. Şüphelendiğin bir hatayı kendin yeniden üret.
   Kümelerin içinde **şiddet × sıklık** ile sırala. Şiddetli ve sık olan önce gelir; hafif ve tek seferlik olan en sona.
7. **Önceki testle karşılaştır.** Aynı rolün önceki bir raporu varsa üç liste çıkar:
   - neler düzeldi,
   - neler kötüleşti,
   - neler yeni.

   Bu, değişikliklerin gerçekten işe yarayıp yaramadığını gösterir.
8. **Kapat.** Düzeltmelerden sonra `derle-yayinla`'yı izle. Raporu `docs/oyun-testleri/` altında sakla. Kullanıcıya şunları özetle:
   - Kim, kaç tur oynadı?
   - Ne buldu, ne düzeldi, ne bekliyor?

## Kullanıcıya özet biçimi
- **Varsayım ve sonuç:** doğrulandı mı, çürüdü mü (ölçütle)?
- **Oyuncular:** rol, senaryo, tur sayısı, sonuç.
- **Bulunan ve düzeltilen hatalar:** madde madde.
- **Denge bulguları:** sayılarla, ölçümle doğrulandı mı?
- **Tasarım soruları:** kullanıcının kararına kalanlar.
- **Önceki testle fark:** düzelen, kötüleşen, yeni.

Sayı ya da alıntıyla desteklenmeyen "oyun eğlenceli", "denge iyi" gibi yargılar yazma. Bunları ajan söylese bile özete taşımadan önce kanıtını bul.

*Esinlenilen kaynak: gstack-game `/playtest` (varsayım, şiddet kodlaması, çapraz doğrulama), MIT. Bkz. `.claude/skills/KAYNAKLAR.md`.*
