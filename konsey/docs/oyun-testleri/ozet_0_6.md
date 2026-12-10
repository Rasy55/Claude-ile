# Oyun testi özeti: Taç ve Gölge 0.6 (2026-12-10)

Üç yapay zekâ test oyuncusu oyunu yalnız arayüzden oynadı (`tools/harness/server.js`, talimat `tools/harness/ORTAK.md`). Ayrıntılı raporlar: `rapor_yeni.md`, `rapor_entrikaci.md`, `rapor_telefon_mevsim.md`.

| Oyuncu | Ayar | Oynanan | Sonuç | Varsayım |
|---|---|---|---|---|
| Yeni başlayan | masa, Hazinedar, aylık | 21 ay (30 hedefi) | sürgün (azil 3-3, eşitliği Mühürdar bozdu) | yarı tuttu: ilk 10 ayda 8 bilinçli oy (≥6), ama 8 K-orta/şiddetli an (≤3 olmalıydı) |
| Entrikacı | masa, Gözcübaşı, aylık | 17 ay (45 hedefi) | sürgün (azil 3-3, Mühürdar) | çürüdü: 1/3 istek yerine geldi; "sırrını ver" arayüzden yapılamıyordu |
| Telefon | telefon, Kadı, mevsim | 16 mevsim (48 ay) | sürdü, hiçbir hırs gerçekleşmedi | kısmen: diyar ayakta ama Varrow %24→%60, kontrol hissi yalnız ilk ayda |

Akan zaman denenemedi (entrikacı 30. aya ulaşamadı). Ajanların oturumu bir kez kullanım sınırı yüzünden kesildi; yeni başlayanın kaydı ay 8'e dönmüştü (sunucu kapanırken tarayıcı profili kayıt yazmamış olabilir; düzenek kaynaklı olası, oyun içinde yeniden üretilemedi).

## Sistemik bulgular (en az iki kaynak) ve yapılanlar
1. **Konsol hatası `Cannot read properties of undefined (reading 'a')`** (3 oyuncu). Kaynak: iç savaş bitince gündemde kalan "Taç barışı" önergesi var olmayan savaşı okuyordu. **Düzeldi**; yeniden üretilip denendi.
2. **Azledilen Mühürdar hemen yeniden atanıyor** (yeni başlayan + entrikacı, ikişer kez). Kodda doğrulandı: azledilen kişi atama adayları arasında kalıyordu. **Düzeldi**: 12 ay atanamaz (40 denemede 0 yeniden atama).
3. **Zayıf kanıtlı azil 3-3 eşitlikte Mühürdar oyuyla geçip oyunu bitiriyor** (iki sürgün). **Değişti**: azil önergelerinde eşitlik sanığın lehine. Oyuncuya karşı önerge artık kırmızı "Sana karşı" şeridiyle gösteriliyor.
4. **Sadık oyuncunun kişisel geliri yok** (yeni başlayan: 6 ayda 150→150; altın darlığı onu gizli hizmete itti; kodda doğrulandı). **Eklendi**: koltuk ödeneği ayda 12 altın (Mühürdar 20).

## Role özgü bulgular
- **"Sırrını ver" isteği yerine getirilemiyordu** (entrikacı; kodda doğrulandı: `sirVer` vardı, düğmesi yoktu). **Düzeldi**: efendiyle görüşmede "Sır ver: …" seçenekleri.
- **Aynı önerge üst üste geliyor** (Varrow veraset 8 kez; yeni başlayan). **Değişti**: reddedilen önerge 5 ay yeniden verilmez.
- **İkna/söz düğmeleri açıklamasız pasif** (yeni başlayan). **Eklendi**: "önce oyunu ver" satırı.
- **Telefonda harita sağdan kesik** (telefon). Kaydırma bilinçliydi; **eklendi**: "← Haritayı yana kaydır →".
- **Ek tutarsızlığı** ("Saltmere'nin" ↔ "Saltmere'in", "cumhuriyet memnun kalır"). Ekler okunuşa göre (Saltmîr → Saltmere'e/'in) birleştirildi; "cumhuriyet" kalıntısı silindi.
- **Hikâyen'de kendi azlin yoktu.** **Düzeldi.**
- **Gece sır aramanın daha güvenli olduğu görünmüyor** (entrikacı). Açıklamaya yazıldı. Ajanın "gece başarısızlıkta şüphe artmadı" gözlemi kural gereği (%20 yakalanma).
- **Süresi dolan istek sessiz** (entrikacı). Ay sonu raporunda vardı; artık manşete çıkıyor.

## Bekleyen tasarım soruları (kullanıcıya)
- Mevsim temposunda oyuncunun ara iki aydaki önergelerde sesi yok; "Asker topla" ve "Thornwick'e vergi hakkı" oyuncusuz geçti (telefon). Vekil oy ya da zararlı önergeyi bir kez sorma?
- Varrow'u durduracak doğrudan ve ucuz bir araç yok; davet taht hırsını silmiyor (bilinçli: "kan iddiası").
- Her ay "Geceye geç" ikinci tıklaması yorucu (yeni başlayan). Seçenek: gece yapılacak bir şey yoksa tek tıkla ayı bitir.
- Önerge menüsü 25 seçenekli uzun liste (telefon); gruplama.
- Telefonda üst çubuk üç satır, simgeler etiketsiz (telefon).
- Varrow ayaklanınca gizli hizmetin ne olacağı belirsiz (entrikacı).
- Sırlar sınırlı: 9. ayda beş üyeden dördünde "bulunacak sır kalmadı" (entrikacı).

## Ölçüm (düzeltmelerden sonra, `TEMPO=ay node tools/sim.js 30 …`, hata yok)
| Politika | Sonlar | Hırs |
|---|---|---|
| dengeli | birlik 14, sürgün 9, kral yapıcı 6, uzun hizmet 1 | 3 |
| hirsli | sürgün 17, taç 4, yeni efendi 2, idam 2, birlik 2, kral yapıcı 2, uzun hizmet 1 | 13 |
| hizmetkar | uzun hizmet 8, birlik 6, sürgün 6 (önce 18–21), ayrılık 4, idam 3, yeni efendi 2 | 26 |
