# Taç ve Gölge 0.7.3: oyun testi raporu (masaüstü, Serdar)

- **Oyuncu rolü:** Entrika oyunlarını seven ama bu oyunu ilk kez oynayan masaüstü oyuncusu.
- **Port:** 7831.
- **Notlar:** `konsey/out/oyun073_notlar.md`.
- **Ekran görüntüleri:** `konsey/out/oyun_7831/` (arma, ay1sonu, ay4_azil, ay10_veto).

## 1. İlerleme ve sonuç
- **Kurulum:** "Haneni kur" yolunu izledim. Hane Edric Vane, kalkan kara-kızıl dikey bölmeli, figür gümüş kurt. Portre olgun erkek, sakallı. Köken Asker, huylar Hatip ve Soğukkanlı. Koltuk Serdar, tempo Aylık, zorluk Olağan, kral Yaşlı.
- **Süre:** 12 ay oynandı (Karakış 412'den Karakış 413'ün başına). Oyun bitmedi.
- **Ne yaptım:**
  - İki önerge geçirdim: Asker topla, Sınır kalelerini onar.
  - Mühürdar Osric'in azlinde evet verdim; azil geçti.
  - Bulduğum sırla Kadı Ysolde'yi azlettirdim. Önerge listesinde yanlış satıra basmıştım (bkz. bulgu 5).
  - Gizlice Saltmere'e hizmet ettim. Mektubum yakalandı, "sahte" dedim, kimse inanmadı ama hayatta kaldım.
  - Draskar seferinde evet verdim, ödeneği "bol"a çektim ve Draskar'a karşı zafer kazanıldı (ganimet 344).
  - Varrow veraset önergem 4-2 geçti, sonra kral veto etti.
- **Bitiş değerleri:** altın 363, nüfuz 6, kralın gözü 83, şöhret 57, şüphe 6, ordu sadakati yaklaşık 80, darbe şansı %70 (pasif). Hazine 616 (+208/ay), huzur 53.

## 2. Eğlence ve adalet
**İyi taraflar:**
- Ay başı sonuç penceresi çok iyi: yüzler, ✓/✗ işaretleri ve "Evet: …, Hayır: …" listesi var.
- Olay ikilemleri (muhbir, düşürülmüş mektup, ele geçen mektup) gergin ve güzel.
- Casusun sır getirmesi ödüllendirici.
- Savaş paneli açık: cephe, strateji, komutan, ödenek.
- Zafer anı tatmin edici.

**Kötü taraflar:**
- İkna zarları çok kötü hissettirdi. 21 denemenin 10'u tuttu (%48); ekrandaki yüzdelerin ortalaması %62, beklenen başarı 13,1. Bu fark şanssızlıkla da açıklanabilir (yaklaşık 1,4 standart sapma), ama üst üste kaçan denemeler (5., 6. ve 7. ay; 11. ayda üçü birden) hissi bozdu.
- Kral her ay vergi artırma önerisi getirdi (%15'ten %30'a). Tekrar hissi verdi ve huzur 66'dan 50'ye indi.
- Sırların üçü aynı cümleydi: "evli biriyle gizli bir ilişki yaşıyor".

## 3. Hatalar (tam metin ve adımlar)
1. **Bildirimdeki şüphe sayısı gerçek artışla tutmuyor** (Soğukkanlı huyu ile).
   - 4. ay, gece Osric'te Sır ara yakalandı. Bildirim "Şüphe +8" dedi; gerçek artış +6 (5'ten 10'a, ay sonu −1 dahil).
   - 7. ay "Ele geçen mektup" olayında "Sahte olduğunu söyle" seçtim. Pencere "Kimse inanmadı. Şüphe +25" dedi; üst çubuk 9'dan 27'ye çıktı (+18).
   - 8. ay yine "+8" yazdı, gerçek +6 oldu.
2. **"İkna oldu" ve "Söz ver" sonucu ile satır durumu çelişiyor.**
   - 4. ay Aldous'a Söz ver: bildirim "sözünü aldı", satırda ise "? kararsız" ile "ikna edildi" etiketi birlikte duruyor. Ekran görüntüsü: ay4_azil.png.
   - 8. ay: "Marten Kestrel ikna oldu." Satır "? kararsız · ikna edildi" gösteriyor; Marten hayırdan yalnız kararsıza geçti.
3. **Başarısız ikna tutarsız davranıyor.**
   - 7. ayda Marten'e ikna başarısız oldu ve kararsızdan "✗ hayır"a döndü.
   - 2., 9. ve 11. aylarda başarısız olanlar kararsız kaldı.
   - Hiçbir yerde açıklanmıyor.
4. **Saltmere isteğinin zamanlaması ters.** 6. ayda (Hazan) Saltmere vergi muafiyetini kendim önerdim. Ancak 7. ayın başında "Kral Orrin bir şey istiyor: Eylül 412 sonuna kadar … önergesini ver" geldi. İstek, yerine getirilmesinden sonra geliyor. 9. ayda tekrar önerince "isteğini yerine getirdiğini gördü" dendi.
5. **Turnuva penceresinde üst çubuk bayat kalıyor.** 8. ayda pencere açıkken üst çubuk altını 166 gösteriyordu, düğme ise "sende 86" diyordu. Pencere kapanınca düzeldi.

`/errors` iki kez çağrıldı (10. ve 12. ay); ikisinde de boş döndü.

## 4. Kafa karıştıran arayüz ya da metin
- **İkna düğmesinin bedeli görünmüyor.** Düğmede "İkna %53" yazıyor ama 2 nüfuz yiyor; nüfuzum 6'dan 0'a inince fark ettim.
- **Söz ver onaysız ve bedeli önceden yazmıyor.** Bedel ancak bastıktan sonra öğreniliyor: "3–6 ay içinde 80 altın isteyecek".
- **Düğmeler kaybolunca sıra kayıyor.** Başarılı ya da başarısız iknadan sonra o üyenin İkna ve Söz ver düğmeleri yok oluyor ve sonraki düğmelerin yeri değişiyor. 9. ayda bu yüzden yanlışlıkla Brenna'ya söz verdim.
- **Önerge listesi sırla değişiyor ve onay sormuyor.** Bulunan sırlar listeye "X koltuğundan azledilsin" satırları ekliyor, sıra kayıyor. Tek tıkla bir dostuma azil önergesi gitti.
- **Eşitlik kuralı sonuç penceresinde açıklanmıyor.** 5. ayda 3-3 "reddedildi" (azil, sanık lehine), 8. ayda 3-3 "kabul edildi" (Mühürdar evet). İkisinin nedeni sonuç penceresinde yazmıyor.
- **Görünmeyen değerler.** "Ordunun sadakati" ve "hane askerin" hiçbir sekmede görünmüyor. Sadakat yalnız Ordu talimi bildiriminde çıkıyor ("Ordunun sadakati 41"). "Eski yoldaşlar" kartının "+5 hane askeri" etkisi bildirimde yok.
- **Mühürdar değişimi pencerede yok.** Osric'in yerine Sabine'in Mühürdar olduğunu yalnız Günlük'ten öğrendim.
- **Olay başlığı içerikle uymuyor.** "Saltmere elçisi" başlıklı olay aslında bir bankacının borç teklifiydi.
- **Türkçe hatalar:**
  - "Dunmere'in hırsı" yerine "Dunmere'nin" olmalı.
  - "Saltmere'e Taç'tan armağan" ve "Dunmere'e" yerine "Saltmere'ye" ve "Dunmere'ye" olmalı.
  - "Hazan 412 · Yaz": hazan sonbahar demek.
- **Ad çakışması.** Benim hanemin adı Vane, Mühürdar da Osric Vane; akraba mıyız diye düşündüm.

## 5. Denge
- **Altın:** 250 ile başladım, 12. ayda 363'tü. Arada üç söz bedeli ödedim (Cedric 80 ve Aldous 80 ödendi; Sabine, Brenna ve Marten'e 240 borcum duruyor). Saltmere ödemesi ayda 33–36 geldi, teklifte "≈45" deniyordu.
- **Nüfuz:** ayda +5. Bu da ayda en çok 2 ikna demek, sonra hemen tükeniyor.
- **Kralın gözü:** 45'ten 83'e çıktı. "Kralla görüş" kartı her seferinde +3 ile +5 arası veriyor; kolay.
- **Şüphe:** en yüksek 27 (mektup olayı). "Gizli mektup" kartı (−8) ile kolayca 6'ya indi.
- **Hazine:** savaşta "bol" ödenek akışı +6'dan −74/aya çevirdi. Zafer gelmeseydi hazine yaklaşık 3 ayda biterdi.
- **Ordu ve cephe:** ordu 90'dan 134'e çıktı. Cephe 2–3 ayda +100'e ulaştı; Draskar seferi kolay kazanıldı.
- **Krallıkların hırsı (9. ay):** Varrow %25, Thornwick %31, Dunmere %30, Ashcombe %27, Saltmere %22.
- **Darbe şansı:** %35'ten %70'e çıktı. Serdar için ordu sadakati koşulu çabuk doluyor.

## 6. Odak konuları
1. **Barışta Serdar kartları: işe yarıyor, metinler anlaşılır.**
   - "Komutayı al" barışta bildirimde "Huzur +3, kralın gözü +2" diyor; ölçtüm, birebir doğru (huzur 62'den 65'e, göz 48'den 50'ye). Savaşta zaten komutansan da boşa gitmiyor: "Cephelerin komutası zaten sende…".
   - "Savaş ödeneği" barışta bildirimde "hazine +60, sadakat −3" diyor; hazine 676'dan 736'ya çıktı, darbe şansı 40'tan 39'a indi. Doğru çalışıyor.
   - Kart adı ("ödenek") ile barıştaki etkisi ("kışla giderlerini kısmak") ters düşüyor. "Sadakat"in ordu sadakati olduğu ancak bildirimdeki "askerler homurdanıyor" ifadesinden anlaşılıyor. +60 Taç hazinesine gidiyor, bana değil; Serdar'a kişisel bir kazanç yok.
   - Savaşta ödeneği artırırken maliyet (−80/ay) bildirimde yazmıyor.
   - Varsayım tuttu: iki kart da barışta ölü kart değil.
2. **Veto gerekçesi: anlaşılıyor.**
   - Önergede önceden "kral karşı çıkabilir" etiketi çıkıyor.
   - Sonuçta mor "Veto" mührü ve şu metin var: "Kral bu karara baştan karşıydı. Mühürdar olup kralın gözünü 70'in üstüne çıkarırsan veto şansı %70'ten %30'a düşer."
   - Gözüm zaten 71'di; şartın "ve" olduğu bir an kafamı karıştırdı. Ayrıca harcadığım sır ve sözün boşa gittiğini veto anında görmek acı.
   - 12 ayda tek veto gördüm; bunu da kendim kışkırttım.
3. **Bildirim doğruluğu: büyük çoğunlukla doğru, iki istisna var.**
   - Kartlar ve sayılar tutuyor: Görüş, Kralla görüş, Halkın arasına çık, Komutayı al, Gizli mektup.
   - Gece oynanan Fısıltı "Gelecek ay" diye doğru yazıyor.
   - İstisna 1: Soğukkanlı huyu varken şüphe bildirimleri ham sayıyı gösteriyor (+8 yazıyor, +6 oluyor; +25 yazıyor, +18 oluyor).
   - İstisna 2: "ikna oldu" bildirimi bazen yalnız bir basamaklık kaymaya karşılık geliyor.
   - Eski yoldaşlar kartının ikinci etkisi bildirimde yok.
4. **Tahmin ve ikna yüzdeleri: Tahmin güvenilir, yüzdeler güvensiz hissettiriyor.**
   - Tahmin satırı sonuçla hep uyumluydu. Kararsızlar dışında hiç sapma görmedim; kararsızlar ikiye bölündü ya da hepsi hayır verdi.
   - İkna yüzdeleri: 21 denemede %48 tuttu, ortalama gösterilen %62. Fısıltı'nın +%12'si yüzdelere anında yansıyor; bu güzel.
   - Asıl güven kaybını belirsiz sonuç yarattı: "başarılı" ikna bazen yalnız bir basamak kaydırıyor, başarısız ikna bazen ters çeviriyor.
5. **Kim ne oy verdi: çok net.**
   - Sonuç penceresinde yüz sırası ✓/✗ ile ve "Evet: Osric, Marten, sen, Aldous · Hayır: Cedric, Ysolde" listesiyle gösteriliyor.
   - Günlük'te "(4–2)" skoru var; ancak "reddetti" satırlarında skor yazmıyor.
   - Varsayım tuttu.

## 7. Beş soru
1. **Oyunda ne oluyordu?** Yaşlı bir kralın konseyinde Serdar'dım. Konsey birbirini azlediyordu: Osric ve Ysolde düştü, Marten kıl payı kurtuldu. Kral vergiyi her ay artırıyordu, Draskar'la bir savaş açıldı ve kazanıldı.
2. **Ne yapmaya çalışıyordun?** Hem Taç'a yararlı bir Serdar görünüp hem gizlice Saltmere'den para almak. Rakiplerin sırlarını toplayıp oyları çevirmek.
3. **Bırakmak istediğin an oldu mu?** 11. ayda üç ikna art arda %53–66'da kaçtı ve 6 nüfuz boşa gitti; o an "bu zarlar bozuk" dedim. 7. ayda yanlışlıkla dostumu azil önergesine verdiğimde de sinirlendim.
4. **Bir dahaki sefere neyi farklı yapardın?** Nüfuzu iknaya değil, Söz ver ve sırlara harcardım; onlar kesin sonuç veriyor. Önerge listesini her seferinde baştan okurdum.
5. **Yarın yine oynar mıydın, neyin farklı olmasını isterdin?** Evet, olaylar ve oylama sahneleri çekici. İkna sonucunun ne yaptığının (kaç basamak, ters dönme riski) önceden yazılmasını, söz ve ikna bedelinin düğmede görünmesini isterdim.

## 8. Kod sayımı
| Kod | Hafif | Orta | Şiddetli |
|---|---|---|---|
| K | 10 | 8 | 0 |
| H | 7 | 4 | 1 |
| M | 12 | 11 | 2 |

**En şiddetli üç an:**
1. 11. ayda üç başarısız ikna (H şiddetli).
2. 7. aydaki "Ele geçen mektup" olayı (M şiddetli).
3. 11. ayın sonunda Draskar zaferi (M şiddetli).

## 9. En önemli 5 düzeltme önerisi
1. İkna sonucunu açık yazın: "hayır → kararsız" mı, "kararsız → evet" mi. Başarısızlığın oyu ters çevirip çevirmeyeceğini düğmede ya da ipucunda gösterin. "İkna edildi" etiketi kararsız satırda çıkmasın.
2. İkna düğmesine "(2 nüfuz)" ekleyin. Söz ver'e onay penceresi ve "≈80 altın, 3–6 ay" bilgisini koyun.
3. Bildirimler huy indirimi sonrası gerçek sayıyı göstersin (şüphe +6, +18).
4. Düğmeler kaybolunca kontroller kaymasın: pasif bıraksınlar. Azil önergeleri listede ayrı bir bölüme gitsin ve onay istesin.
5. Sonuç penceresinde eşitlik nedenini yazın ("eşitlik: sanık lehine" ya da "Mühürdar'ın oyu"). Savaş ödeneği artışında aylık maliyeti bildirime ekleyin.

## En iyi 3 an
1. Ele geçen mektup (7. ay): Sabine mektubumu krala götürdü; üç seçenekli kumar gerçekten gerdi.
2. Draskar'a karşı zafer (11. ay sonu): ganimet 344, şöhret +14. Serdar olmanın anlamını hissettim.
3. Osric'in azli 4-2 geçti (4. ay). Yüzlü ✓/✗ sonuç penceresi çok tatmin edici.

## En kötü 3 an
1. 11. ay: %66, %54 ve %53'lük üç ikna da kaçtı, 6 nüfuz boşa gitti.
2. 7. ay: önerge listesi sırla kaydı, onaysız tek tıkla dostum Ysolde'yi azil önergesine verdim.
3. 10. ay: sırrımı ve 80 altınlık sözümü harcayıp geçirdiğim önergeyi kral veto etti. Gerekçe net, ama bedeller önceden "boşa gidebilir" diye uyarılmıyor.

## Öncelikli bulgular (en fazla 8)
| # | Ay | Adım | Beklenen | Olan |
|---|---|---|---|---|
| 1 | 4, 8, 9 | Gündem → İkna / Söz ver | "İkna oldu" ise üye benim tarafıma geçer | Yalnız bir basamak kaydı; satırda "? kararsız" ile "ikna edildi" birlikte |
| 2 | 7 | Marten'e ikna başarısız | Kararsız kalır (2. ve 11. aydaki gibi) | "✗ hayır"a döndü; hiçbir yerde açıklanmıyor |
| 3 | 4, 7, 8 | Sır ara yakalanma / Mektup olayı (Soğukkanlı) | Bildirim gerçek artışı gösterir | "+8" yazdı, +6 oldu; "+25" yazdı, +18 oldu |
| 4 | 1 | İkna düğmesi | Bedel düğmede yazar | "İkna %53" yazıyor, 2 nüfuz düşüyor |
| 5 | 7, 9 | Önerge ver listesi / Söz ver | Satır sırası sabit kalır, yıkıcı seçim onay ister | Sır satırları sırayı kaydırdı, azil önergesi onaysız gitti; kaybolan düğmeler yüzünden yanlış üyeye söz verildi |
| 6 | 3 | Söz ver | Bedel önceden görünür | Onaysız; "80 altın" bastıktan sonra öğreniliyor |
| 7 | 5, 8 | 3-3 oylamalar | Sonuçta eşitlik nedeni yazar | Biri "reddedildi", biri "kabul edildi"; açıklama yok |
| 8 | 9 | Savaşta Savaş ödeneği | Bildirim maliyeti söyler | "ödeneği: bol." yazıyor; hazine akışı +6'dan −74/aya düştü, uyarı yok |

Ayrıca (düşük öncelik):
- 6–7. ayda Orrin'in isteği, ben önergeyi verdikten sonra geldi.
- "Hazan · Yaz" uyumsuz; "Dunmere'in", "Saltmere'e" ekleri yanlış.
- Sırlar tekrar ediyor (aynı "gizli ilişki" cümlesi üç kez).

## Puan: 7/10

**Devam eder miydim?** Evet. Olaylar, oylama sahnesi ve casusluk beni çekti. 13. ay için planım bile vardı: Sabine'in sırrıyla Mühürdarlığa göz dikmek ve vetoyu %30'a indirmek. Ama ikna belirsizliği düzelmezse birkaç oturum sonra sıkılabilirim.
