# Oyun testi: Taç ve Gölge 0.7.7, telefon görünümü (390 px)
**Kimlik:** Oyunu ilk kez açan, entrika dizilerini seven ama sabırsız biri; otobüste telefondan oynuyor.
**Kurulum:** Rowan Merrow · Hazinedar · Tüccar (Kurnaz + Hatip önseçili) · Olağan · Aylık · Yaşlı kral. Sunucu `node server.js 7851 mobile`, yalnız curl ile oynandı.
**Notlar:** `konsey/out/oyun077_tel_notlar.md` · **Ekranlar:** `konsey/out/oyun_7851/` (ay1, oy1, ikna2, portre, ay24, azil, son .png)

---

## 1. İlerleme ve sonuç
- **39 ay** (Karakış 412 → Nisan 415) oynandı, tek koltuk (Hazinedar). Oyun **bir sona ulaştı.**
- İlk 10 ay Taç'a sadık kaldım. 11. ayda (Kasım 412) **Varrow kralına gizlice hizmete girdim** ve oyunun geri kalanında çift taraflı oynadım. Bu sürede Varrow'un veraset önergesini 7 kez verdim (5'i reddedildi, 2'si veto edildi), "Kuzgunun yemini"ne tanık oldum, Varrow'a karşı cezalandırma seferini sır ve iknayla düşürdüm, kralın asker toplama önergesine hayır dedim.
- Temmuz 414'te Varrow ayaklandı; cephe ayda yaklaşık 10 puan geriledi. Highmarch düştü.
- **Son: "Yeni efendi".** Kral Aldwin Varrow tahta çıktı ve Rowan'ı Mühürdar yaptı. 39 ay, **1.352 puan**.
- Kapanış değerleri: altın 967, nüfuz 30 (tavanda), kralın gözü 85, şöhret 86, şüphe 48, Varrow güveni 95+.
- Hiç kaybetmedim. İki **azil önergesi** (Cedric) ve iki **"Ele geçen mektup"** (biri lehime, biri aleyhime: şüphe +25) atlattım.

## 2. Eğlence ve adalet
**İyi ve gergin anlar:**
- Gölgedeki suikast teklifi (Edmund'u 150 altına zehirletmek).
- "Kuzgunun yemini": "Kuzgun yüzüğünü öptün. Artık geri dönüş yok."
- "Ele geçen mektup" kumarı (yarı yarıya şüphe −5 ya da +25).
- Varrow ayaklanması ve "−60'ta başkent düşer" eşiği. Hedef ve sayaç çok net.
- Hesap denetiminin Odile'nin zimmetini bulması (koltuk mekaniğiyle hikâyenin güzel bağı).
- Son ekranının metni ve görseli.

**Sıkıcı ya da haksız yanlar:**
- **Kral vetosu** üç kez boşa iş yaptırdı (ay 5, 12, 24, sonra 40). %70 önceden yazıyor, bu yüzden adil. Ama Mühürdar olmanın yolu oyunda hiç açılmadı, dolayısıyla veraset önergesi vermek tuzak gibi hissettiriyor.
- **İkna:** "Hayır" diyen üye ikna edilince yalnızca kararsıza dönüyor, ama bildirim "oyu sana döndü" diyor (ay 3). Bunun yanında kararsızların çoğu kendiliğinden evet veriyor, bu yüzden iknanın sonuca etkisi zayıf hissettiriyor.
- **Kendi azlimde savunma düğmeleri kilitli** (aşağıda, Hata 1). Kurtulmam yalnızca "kanıt zayıf" olmasına bağlıydı.
- **Gizli hizmeti ele veren** (ay 23: Aldous, ay 33: Osric) önceden kestirilemedi. Uyarı ("X senin hakkında bilgi topluyor") başka bir kişi için gelmişti. Ay 33'te en yakın müttefikim Osric (ilişki 42) ihbar etti.

## 3. Hatalar
1. **Azil önergesinde savunma imkânsız (şiddetli).** Ay 33 (Eylül 414) ve ay 40 (Cemre 415).
   - Gündemde "⚠ Sana karşı: bu önerge geçerse koltuğunu kaybedersin · Rowan (sen) koltuğundan azledilsin · Cedric Varrow önerdi" kartı çıkıyor.
   - "Senin oyun: Kendi azlinde hayır oyu verirsin." yazıyor; Evet/Hayır düğmesi yok.
   - Kararsız üyelerin **İkna %66 / Söz 80 / Sır düğmelerinin hepsi pasif** (gri). Basınca hiçbir şey olmuyor.
   - Görünüşe göre "önce oyunu ver" kuralı azilde de uygulanıyor, ama oyuncu burada oy veremiyor. Ekran: `azil.png`. İki kez yeniden üretildi.
2. **Tempo değiştirince gece gündüze dönüyor (istismar).** Ay 25 (Karakış 414).
   - Adımlar: gündüz kartlarını oyna → "Geceye geç" → yanlışlıkla ▶ "Zamanı akıt" → "Aylık tempoya dön".
   - Sonuç: aynı ay yeniden **gündüz** oluyor ("Geceye geç" düğmesi geri geliyor). Yeniden geceye geçince **ikinci bir gece hamlesi ve fazladan bir gölge kartı** veriliyor.
3. **Son ve Hikâyen tutarsızlığı.**
   - Hikâyen'de "Cemre 415 · Varrow Krallığı Highmarch'ı aldı" satırından **sonra** "Cemre 415 · Varrow Krallığı Yüce Taç'a savaş ilan etti!" ve "…ayaklandı" satırları yeniden geliyor. Kiraz 414 için de aynı çift satır var.
   - Highmarch Cemre 415'te alınmış görünüyor, ama oyun Nisan 415'e kadar sürdü. O arada ay başı mesajı "Kuzgun sancakları… yaklaşıyor (cephe −58)" dedi ve ben bir azil oylaması yaptım.
   - Nisan başında yine "Varrow Krallığı ayaklandı!" mesajı çıktı (Temmuz 414'tekinin aynısı).
4. **Bildirim yanlış:** "Brenna Dunmere ikna oldu: oyu sana döndü." Ama rozet "? kararsız · ikna edildi"; ay sonunda Brenna hayır oyu verdi (ay 3). Başarısız iknada aynı ileti doğru yazılıyor ("hâlâ hayır").
5. **Gizli anlaşma şüpheyi sessizce +5 artırdı** (38 → 43, ay 11). Ne bildirimde ne günlükte yazıyor.
6. **Harness notu (oyun hatası değil):** Salondaki portrelere `/press` ile basınca `TypeError: e.click is not a function` (SVG öğesi). Bu yüzden kişi tanıtma penceresini göremedim.
- `/errors` 4 kez kontrol edildi; hepsi boş.

## 4. Kafa karıştıran arayüz ya da metin
- **"Merrow'i Mühürdar yapmak"** (son ekran): ek yanlış, doğrusu "Merrow'u". Ad değişkeninden sonra ses uyumu yardımcısı kullanılmamış.
- Bildirim balonu üst çubuktaki Nüfuz ve Kralın gözü sayılarının üstüne biniyor (`ikna2.png`, `portre.png`). Telefonda değişimi tam o anda göremiyorum.
- Sekme çubuğunda "Sırlar" sağda kesik ("Sı"), "Günlük" görünmüyor. Kaydırılabileceğine dair bir ipucu yok (`ay24.png`).
- Yeni oyuncu için ilk oy kartında "Çekimser" önseçili görünüyor (`oy1.png`).
- Krallık penceresindeki işlemler (gizli hizmet, davet) eylem puanı harcıyor. Bunu yalnızca "Vazgeç: Eylem puanı harcanmaz" satırından çıkarabildim; sonra eldeki kartların hepsi pasif olunca şaşırdım.
- Tahmin satırı eşitlikte sonucu söylemiyor ("3 evet · 0 kararsız · 3 hayır"). Sonuç ekranında ise "Eşitlik: Mühürdar evet dediği için geçti." yazıyor; bu açıklama tahminde de olmalı.
- Darbe: "Ordunun sadakati en az 50" koşulunun nasıl artırılacağı hiçbir yerde yazmıyor. 39 ay boyunca ✗ kaldı.
- "Koltuğa göz dik: Mühürdar" seçiliyken Başrahip öldü ve koltuk anında Rahibe Odile'ye gitti. Hiçbir bildirim yoktu; seçimin bir işe yarayıp yaramadığını anlamadım.
- Şantaj penceresinde sırrını bilmediğim üyeler "pasif" görünüyor ama nedeni yazmıyor. Sır ara penceresindeki "bulunacak sır kalmadı" notu iyi bir örnek.
- Akış kopukluğu: "Varrow ayaklandı, Highmarch'a yürüyor" mesajından hemen sonra Highmarch'ta "Yaz turnuvası" olayı geliyor.
- "Draskarcephe +5" / "Varrowcephe −10": masa özetinde boşluk yok (curl çıktısında; ekranda ayrı satır olabilir).

## 5. Denge sorunları (sayılarla)
- **Altın:** Başta 430, 3. ayda 234 (gelir +12/ay). Para sıkıntısı ilk 10 ayda gerçek. Gizli hizmet (≈20–28/ay), şantaj (+110) ve alacak senedi (+60) sonrasında 967'ye çıktı; son 15 ayda altının bir anlamı kalmadı.
- **Nüfuz:** 10. ayda 22, 15. aydan sonra sürekli **30'da (tavan?)**. Harcanacak yer az; gelir boşa gidiyor.
- **Kralın gözü:** "Kralla görüş" kartlarıyla 45'ten 97'ye. 70 üstü tek başına vetoyu düşürmüyor (Mühürdarlık da gerekiyor) ve Mühürdarlığa giden yol yok.
- **Şüphe:** 5 → 25 (zimmet) → 46 → 58 (ay 33'te mektup kumarı +25) → 48. Gizli mektup (−8) iyi bir emniyet supabı. 60 eşiğine hiç varmadım.
- **Sır arama:** Gece 9 denemenin 4'ünde yakalandım (+8'er). "Gece daha güvenli" denmesine rağmen güvenli hissettirmedi.
- **İkna:** %52–63 aralığında üç deneme üst üste başarısız oldu (ay 17, olasılık ≈%8). Ama kararsızların büyük çoğunluğu zaten evet verdiği için önergeler 6-0 ve 5-1 geçti.
- **Krallıklar:** Varrow hırsı %19 (ay 1) → %30 (ay 11) → %82 (ay 28) → %94 (ay 29) → ayaklanma (ay 31) → son (ay 39). Diğerleri %4–28 arasında kaldı.
- **Kral sağlığı:** 72 → 24 (39 ayda). Kral ölmedi; son Varrow zaferiyle geldi.
- **Hazine:** Kilise bağışı ve asker topla (300'er) ile 1.039'dan 92'ye kadar düştü (ay 37).

## 6. Odak konusu
**Varsayımlar:** (a) Oy verince düğmeler kayıyor; (b) ikna, söz ve sır akışı anlaşılmıyor; (c) telefonda küçük ya da yanlış basılan düğmeler var; (d) kayıp haksız ya da önceden görülmüyor; (e) uzun oyunda tekrar var.

1. **Oy verirken düğmeler kayıyor mu? İkna/söz/sır akışı anlaşılıyor mu?**
   - **Kayma yok (varsayım tutmadı).** Oy verince kararın kartı aynı yerde kalıyor. "Zaten seninle" olan üyelerin düğmeleri aynı yerde bir rozete dönüşüyor (`oy1.png`).
   - Kayma **elde** var: kart oynayınca kalan kartlar sola kayıyor. Ay 6'da ikinci "Sır ara"ya basmak isterken "İki krallığı kışkırt" oynandı (60 altın + 2 nüfuz, onaysız).
   - Ay 29'da önerge listesinin sırası değişmişti; yanlış önergeyi verdim (onay yok).
   - **Akış kısmen anlaşılıyor.** Kurallar net: önce oy, sonra ikna, söz ya da sır. Sır kullanma onay penceresi iyi ("ilişki −25 ve kin doğar"). Söz'ün 3–6 ay sonra 80 altın istemesi anlaşılır ve tatmin edici.
   - Kafa karıştıranlar: (i) hayır diyeni iknanın yalnızca kararsıza çevirdiği hiçbir yerde yazmıyor ve bildirim yanlış; (ii) azilde akış tamamen kırık (Hata 1).
   - Ölçüt: 40 ayda 3 yanlış dokunuş ve 2 "bu ne?" anı (ay 3 ve ay 33).
2. **Telefonda dokunma ve salon adları:**
   - En riskli düğmeler ▶ "Zamanı akıt" ve ⏩ "Sakin ayları geç". Başlıkta "Geceye geç"in hemen solundalar. ▶ onaysız: tek yanlış dokunuşla akan zamana geçtim. Düğme sırası değişince ikinci dokunuşum sesi kapattı ve gündüz/gece sıfırlandı (Hata 2). ⏩ ise onay soruyor, bu iyi.
   - Salon sahnesinde (`ay1.png`, `ay24.png`) **adlar** (Ysolde Pell, Cedric Varrow…) küçük ama okunuyor (yaklaşık 8–9 px). Adların üstündeki **unvanlar** (Başrahip, Mühürdar, Gözcübaşı) yaklaşık 6 px; otobüste göz kısmadan okunmuyor.
   - Kart ve oy düğmeleri yeterince büyük (ikna, söz, sır yaklaşık 36–40 px yüksek). Varsayım kısmen tuttu: sorun küçük düğmeler değil, onaysız ve yer değiştiren düğmeler.
3. **Kayıp hissi:**
   - Kaybetmedim. Ama kaybettiğimi sandığım iki an haksız hissettirdi:
     - (a) Ay 33, azil: kendimi savunamadım. Kanıt "zayıf" olmasa kaybedecektim ve elimde hiçbir hamle yoktu.
     - (b) Ay 23 ve 33, "Ele geçen mektup": ihbarcı önceden görünmüyordu. Ay 33'te en yakın müttefikim Osric ihbar etti; o ay uyarı "Osric senin hakkında bilgi topluyor" (ay 21) idi, yani iki ay önce bir ipucu vardı. Ay 23'te ise uyarı başkası içindi.
   - Buna karşılık şüphe eşiği (60 soruşturma, 100 tutuklama) ve cephe eşiği (−60 başkent) **çok iyi önceden gösteriliyor**.
   - Varsayım kısmen tuttu: sayaçlar adil, ama tek seferlik olay pencereleri (mektup, azil) yeterince önceden haber vermiyor.
4. **Tekrar hissi:**
   - Kendi turum yaklaşık **8. ayda** kalıba girdi: hesap denetimi, kralla görüş, ziyafet + görüş, gece sır ara/şantaj.
   - İçerik tekrarı **19. aydan** itibaren belirgin:
     - "Kandil Kilisesi'ne bağış" 6 kez (ay 9, 19, 22, 25, 27, 32, 35);
     - "Ashcombe'ye armağan" 3 kez;
     - Yaz turnuvası, "Nehir boyunda kan", "Prensesin sorusu", "Kral yatağa düştü", "Ele geçen mektup" ikişer kez;
     - Varrow'un aynı isteği 7 kez.
   - Ölçüt: 19. aydan sonra önergelerin yaklaşık %70'i daha önce görülmüştü.
   - Gizli efendi yolu (yemin, ayaklanma, cephe sayacı) 28. aydan sonra tekrarı kırdı ve beni sona taşıdı.

## 7. Beş soru
1. **Oyunda ne oluyordu?** Yaşlı bir kralın konseyinde hazinedardım. Her ay önergeler oylanıyordu ve ben kartlarla ilişki, para ve sır topluyordum. Arka planda altı krallık hırslarını büyütüyordu; benim gizlice hizmet ettiğim Varrow sonunda tahta yürüdü.
2. **Ne yapmaya çalışıyordun?** Önce Taç'a sadık bir hazinedar olmaya, sonra işler sıkıcılaşınca Varrow'un gizli adamı olup tahtı ona kazandırmaya çalıştım. Bu arada yakalanmamak, yani şüpheyi 60'ın altında tutmak istedim.
3. **Bırakmak istediğin an oldu mu?** Evet, iki kez: ay 12'deki ikinci vetoda ("neden önerebiliyorum o zaman?") ve ay 33'te azil kartında savunma düğmelerinin kilitli olduğunu görünce.
4. **Bir dahaki sefere neyi farklı yapardım?** Gizli hizmete ilk aylarda girerdim, çünkü para ve hikâye oradan akıyor. Vetolu önergelere hiç kaynak harcamazdım. Sırlarımı Mühürdar'ı düşürmek için saklardım (keşke bir azil önergesi verebilseydim).
5. **Yarın yine oynar mıydın?** Evet, başka bir koltuk ve başka bir krallıkla. İsteklerim: azilde savunabilmek, ben de azil önergesi verebilmek, daha az tekrar eden önerge havuzu, ▶ düğmesinin onay istemesi ve Hikâyen'de büyük anlarımın (suikast teklifi, kuzgun yemini, azilden kurtuluş) görünmesi.

## 8. Kod sayımı
| Kod | Hafif | Orta | Şiddetli |
|---|---|---|---|
| K (kafa karışıklığı) | 12 | 9 | 0 |
| H (hayal kırıklığı) | 6 | 9 | 1 |
| M (keyif) | 15 | 8 | 3 |

**En şiddetli üç an:**
1. **H şiddetli (ay 33):** Kendi azil önergemde ikna, söz ve sır düğmelerinin hepsi pasifti; savunamıyordum.
2. **M şiddetli (ay 23):** "Ele geçen mektup" kumarı: "Kâtipler mührü sahte buldu. Bu kez kurtuldun."
3. **M şiddetli (ay 28 ve son):** "Kuzgun yüzüğünü öptün. Artık geri dönüş yok." ve 39. ayda "Yeni efendi" sonu.

## 9. En önemli 5 düzeltme önerisi
1. **Azilde savunmayı aç.** Sanığın oyu otomatik "hayır" sayıldığına göre, kararsız ve evet diyen üyelere İkna, Söz ve Sır düğmeleri aktif olmalı. Oyuncunun kendisinin de bir sırla azil önergesi verebilmesi ("Osric mühür vergilerini kasasına aktarıyor" gibi kanıtlarla) çok istenen bir eksik.
2. **▶ "Zamanı akıt" düğmesine onay ekle ya da telefonda uzaklaştır.** Tempo değişince gündüz/gece durumunun sıfırlanmasını düzelt (çift gece istismarı).
3. **Önerge ve olay havuzunda tekrar sınırı koy.** Aynı önerge 12 ay içinde en çok 1 kez gelsin; aynı olay 18–24 ayda en çok 1 kez. Kilise bağışı 6 kez geldi. Gizli efendinin isteği bir kez yerine getirildiyse farklı bir istek gelsin.
4. **İkna geri bildirimini düzelt:** hayır → kararsız durumunda "oyu sana döndü" yerine "artık kararsız" yazılsın. Tahmin satırına eşitlik sonucu eklensin ("eşitlikte Mühürdar → geçer"). Bildirim balonu üst çubuktaki sayıları kapatmasın.
5. **Son ekranı ve metin:**
   - "Merrow'i" → `hv()` ile "Merrow'u".
   - Hikâyen'den çift savaş/ayaklanma satırları çıkarılsın; sıralama tutarlı olsun.
   - Önemsiz şöhret satırı yerine büyük anlar (suikast teklifi, yemin, azilden kurtuluş, ele geçen mektup) seçilsin.
   - Başkent düştüğü ay oyun o ay bitsin.
