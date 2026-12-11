# Taç ve Gölge 0.7.5: telefon oyun testi (Gözcübaşı, Acımasız, Hasta kral)

Test oyuncusu sabırsız ama zorluk seven biriydi ve oyunu ilk kez oynuyordu. Telefon görünümü kullanıldı (port 7841, `mobile`). Ayrıntılı notlar `out/oyun075_tel_notlar.md` dosyasında.

## 1. İlerleme ve sonuç
- 12 ay oynandı (Karakış 412'den Karakış 413'e), koltuk Gözcübaşı. Oyun bitmedi, oyuncu hayatta ve yükseliyordu.
- Başlangıç: altın 110, nüfuz 6, kralın gözü 45, şöhret 40, şüphe 10.
- Son durum: altın 241, nüfuz 30, kralın gözü 77, şöhret 61, şüphe 14. Kral hâlâ hasta (sağlık 47'den 40'a), veliaht Edmund.
- Önergeler:
  - Ysolde azli: 3-3 berabere kaldı, düştü.
  - Osric (Mühürdar) azli: 5-1 kazanıldı ama **kral veto etti**.
  - Gareth (Serdar) azli geçti.
  - Saltmere vergi muafiyeti (gizli efendinin isteği) 3-3 geçti: Mühürdar Osric'e şantaj yaptım, eşitliği o bozdu.
  - Odile (Serdar) azli geçti.
- 7. aydan beri gizlice Saltmere'ye hizmet ediyorum (ayda 33–36 altın, bir kez yakalanma olayı yaşandı).
- `/errors` boş.

## 2. Eğlence ve adalet
- **İyi:** Sır, azil, koltuk boşalması ve yeni üye döngüsü çok iyi çalışıyor. Bir sırla bağladığım Mühürdar'ın, efendimin istediği önergeyi eşitlikte geçirmesi oyunun en güzel anıydı. Oylama sonuç penceresi (portre, ✓/✗, mühür) telefonda bile çok net. İkna başarısız olunca gelen "ısrarın canını sıktı (ilişki −3)" bildirimi dürüst ve okunaklı.
- **Haksız:** Ay 8'de Osric'in azli 5-1 kazanıldığı halde kral veto etti. Bu kural daha önce hiçbir yerde yazmıyordu. Sır yandı, kralın gözü −2 düştü. Uygulamayı kapatmak istediğim tek an buydu.
- **Acımasız:** Sayılar sert ama genelde adil hissettirdi. Gelir ayda +12 olduğundan ilk 6 ay altın 2 ile 62 arasında kaldı: Hediye, Söz ve casus kartları fiilen kapalıydı. Gizli hizmet teklifi bu yüzden çok cazip geldi; bu iyi bir tasarım baskısı. Haksız hissettiren tek şey, Acımasız çarpanının kart ve olay metinlerinde görünmemesi (bkz. Bulgu 2).

## 3. Hatalar
- Ay 1, 4, 7, 10 ve 11'de bildirilen şüphe ile gerçekte artan şüphe farklıydı:
  - Kart "+8" diyor, gelen +11.
  - Elçi "+5" diyor, gelen +7.
  - Mektup "+4" diyor, gelen +6.
  - Ay 11'deki olay penceresi "Şüphe +25" dedi, gerçekte 1'den 36'ya çıktı (+35).
  - Ay 5'te "Şüphe −15" bildirimi geldi ama değer 11'den 0'a indi (alt sınır).
- Ay 11'de Odile mektubumu krala götürdü. Buna rağmen Sırlar sekmesi "Sana karşı: Kimse seni kurcalamıyor" diyor.
- Azil onayı "X bunu unutmaz" diyor, ama Ysolde'nin ilişkisi azilden sonra 8'de kaldı, Osric'inki -11'de. Kin görünmüyor.
- Ay 12, Elin sekmesi: iki bildirim balonu üst üste biniyor ve Görüş kartının metnini kapatıyor.

## 4. Kafa karıştıran arayüz ve metin
- Telefonda üst çubukta yalnız simge ve sayı var ("110 · 6 · 45 · 40 · 10"); simgeler çok küçük.
- Sekme şeridi "Sır…" diye kesiliyor.
- Masa satırında yaş ile sağlık yapışık: "Aldric III, 63sağlık 41".
- Sır ara penceresindeki "başarı %81–85" ne demek? Üç aramamın ikisinde yakalandım, birinde hiçbir şey bulamadım. Casus ağı açıkken yüzde değişmiyor.
- "Güç 1/3" (sırlar) açıklanmıyor.
- "Casusların fısıldıyor: X artık Dunmere kesesinden besleniyor" bilgisi sır listesine düşmüyor ve ne işe yaradığı belirsiz.
- Ziyafetten sonra bildirim "İlişki +6. Ziyafetin etkisi: +6." diyor: +6 toplam mı, yoksa üstüne mi?
- İkna başarısız olunca o kişinin "Söz ver" düğmesi de gizleniyor, nedeni yazmıyor.
- Hediye kartı 38 altınla elde etkin görünüyor; basınca bütün hedefler pasif geliyor ve neden yazmıyor.
- Oy verince kişi satırları daralıyor ve alttaki düğmeler kayıyor. Telefonda yanlış düğmeye basma riski var; bir kez "Sakin ayları geç"e bastım.
- Önerge listesinde 20 seçenek var. Efendinin istediği önerge işaretli değil.

## 5. Denge (sayılarla)
- Gelir:
  - Taç maaşı: altın +12/ay, nüfuz +4/5 ay.
  - Saltmere hizmeti: ayda 33–36 altın (teklifte "≈45" deniyordu).
  - Efendinin isteğini yerine getirince bir kerelik +40 altın.
- Kendi denemelerimde Acımasız'da ikna başarısı 11 denemede 5. Gösterilen şanslar %26–52 arasıydı; yüzdeler gerçeğe uygun hissettirdi.
- Sır arama (gösterilen başarı %66–85): 6 aramada 4 sır bulundu, 2 kez yakalandım.
- Kralın gözü 45'ten 78'e kolay çıktı (her Kralla görüş kartı +3 ile +6).
- Krallıkların hırsı (ay 7): Thornwick %32, Varrow %32 (asi, bağlılık 27; mülklerine el konulduktan sonra), Carrow %25.
- Kral sağlığı 12 ayda yalnız 47'den 40'a indi. "Hasta" seçimi 12 ayda veraset kavgasını başlatmadı.

## 6. Odak konuları
- **Okunabilirlik ve dokunma hedefleri:** Kartlar, pencere düğmeleri ve oylama sonucu büyük ve okunaklı. Zayıf noktalar üç tane: üst çubuk etiketsiz ve küçük, toast balonları kartların üstüne biniyor, düzen kayıyor.
- **Azil onay penceresi:** Kısa, net ve geri alınamazlığı söylüyor. Ama bedeli (2 nüfuz), harcanacak sırrı, oy tahminini ve **kral vetosu riskini** göstermiyor. "Sırrı kullan" onayı ise sonucu tam döküyor ("senin gibi oy verecek; ama sır elinden çıkar, ilişki −25 ve kin doğar"). Azil onayı da bu kalıba getirilmeli.
- **İkna sonrası bildirimler:** Mükemmel: tutarlı, kişi satırında da işaretleniyor ("ikna edildi" / "ikna olmadı").
- **Şüphe bildirimleri:** Tutarsız; bkz. Bölüm 3. Sayı her seferinde Acımasız çarpanı kadar sapıyor.
- **Sırların anlatımı:** Tek cümlelik, renkli ve kişiye özgü metinler güzel ("turnuva bahislerinde batmış, alacaklılar kapısında"). "Güç 1/3" ise açıklanmıyor.
- **Acımasız:** Ekonomi ve ikna yönünden adil ve gergin. Haksız hissettirenler, yazmayan veto kuralı ve metinde görünmeyen çarpan.

## 7. Beş soru
1. Yaşlı ve hasta bir kralın konseyinde Gözcübaşıydım. Üyeler birbirinin sırrını bulup azil önergeleriyle koltuk değiştiriyordu.
2. Sır toplayıp rakipleri düşürmeye, kralın gözünü yükseltmeye, beş parasız olduğum için de gizlice Saltmere'den para almaya çalıştım.
3. Evet: 8. aydaki veto. 5-1 kazanmıştım, sır yandı, kural hiç yazmıyordu.
4. Mühürdar'ı kralın gözü 75'i geçmeden hedef almazdım. Mektup olayında kumar oynamazdım.
5. Evet, oynardım. Değişmesini istediğim tek şey sayıların ve kuralların ekranda dürüst görünmesi.

## 8. Kod sayımı
- K (kafa karışıklığı): hafif 12, orta 5, şiddetli 0.
- H (hayal kırıklığı): hafif 6, orta 2, şiddetli 1.
- M (keyif): hafif 8, orta 7, şiddetli 1.
- En şiddetli üç an:
  - H şiddetli: kral vetosu (ay 8→9).
  - M şiddetli: şantajla bağlanan Mühürdar eşitliği bozdu (ay 10→11).
  - H orta: "Şüphe +25" yazıp +35 artması (ay 11).

## İlk 10 dakika

| An | Dokunuş | Ay | Not |
|---|---|---|---|
| İlk ekranı gördüm | 0 | 0 | Giriş metni kısa ve atmosferik, iki büyük düğme var. |
| Konseye girdim | 7 | 0 | Haneni kur → Koltuk → Gözcübaşı → Dünya → Acımasız → Hasta → Konseye gir. Sekmelere doğrudan atlayabilmek sabırsız oyuncu için çok iyi. |
| İlk kartı oynadım | 11 | 1 | Tanıtım penceresinde Tamam → Hayır oyu → Elin → Kralla görüş. Etkisi "+3" olarak anında göründü. |
| Amacı anladım | ~40 | 3 | Gündemde sırla açılmış bir azil önergesi gördüm. Sır → azil → boş koltuk bağlantısı oturdu. |
| İlk takıldığım yer | ~110 | 8–9 | Hafif takılmalar daha önce oldu (ay 1: etiketsiz üst çubuk; ay 3: "başarı %" belirsizliği). Gerçek duvar, kazanılmış azile gelen sürpriz veto oldu. |
| İlk "vay" anı | ~38 | 3 | Osric'in Brenna için verdiği azil önergesi: "düello rakibini sırtından vurmuş". |

## En iyi 3 an
1. Ay 10→11: Sırrıyla bağladığım Mühürdar 3-3 eşitliği efendimin istediği yönde bozdu: "Eşitlik: Mühürdar evet dediği için geçti."
2. Ay 7: Gece sır araması sırasında Osric'in zimmeti bulundu. Mühürdar'ı düşürme fırsatı doğdu.
3. Ay 4→5: Kaybettiğim 3-3 azil. Kural önceden yazılıydı ve sonuç penceresi çok netti; gergin ama adildi.

## En kötü 3 an
1. Ay 8→9: 5-1 kazanılmış azile, önceden hiç anlatılmamış kral vetosu geldi.
2. Ay 11: Pencere "Şüphe +25" dedi, gerçek artış +35 oldu; aynı ay Sırlar sekmesi "Kimse seni kurcalamıyor" diyordu.
3. Ay 1–4: Sır aramalarında gösterilen %81–85 başarıya rağmen 3 aramanın 2'sinde yakalandım, 1'inde hiçbir şey bulamadım. Yüzdenin neyi ölçtüğü belli değil.

## Bulgular (öncelik sırasıyla)
1. **Veto kuralı gizli.**
   - Ay 8, adım: Mühürdar Osric için azil önergesi verdim, 5-1 kazandım.
   - Beklenen: Ya geçmesi ya da önceden bir uyarı. Gündemde Maud veraset önergesinde olduğu gibi "kral karşı çıkabilir" etiketi, onay penceresinde de "kralın gözü 75 altında: veto riski" yazmalıydı.
   - Olan: "kral veto etti … Kralın gözü 75'i geçseydi şansın daha yüksekti." Bu bilgi ilk kez sonuçta çıktı.
2. **Acımasız çarpanı metne yansımıyor.**
   - Ay 1, 4, 7, 10, 11, adım: Sır ara, elçi, mektup ve olay seçimleri.
   - Beklenen: Kartta ve bildirimde gerçek değer.
   - Olan: "+8" yazıyor, +11 geliyor; "+5" yerine +7; "+4" yerine +6; "Şüphe +25" yazıyor, +35 geliyor. Ay 5'te "−15" bildirimi geldi ama alt sınır yüzünden gerçek düşüş −11 oldu.
3. **Azil onay penceresi eksik.**
   - Ay 4, 8, 9, 12, adım: Önerge ver → azil seçimi.
   - Beklenen: "Sırrı kullan" onayı gibi bir döküm: oy tahmini, 2 nüfuz, harcanacak sır ve gücü, veto riski.
   - Olan: Yalnız "geri çekilemez; X bunu unutmaz" yazıyor.
4. **"Unutmaz" uyarısı boş kalıyor.**
   - Ay 5 ve 9, adım: Başarısız azilden sonra hedefin ilişkisine baktım.
   - Beklenen: Belirgin bir kin ya da ilişki düşüşü.
   - Olan: Ysolde 8'de kaldı, sonra 17'ye çıktı. Osric -11'de kaldı.
5. **"Sır ara" yüzdesi belirsiz.**
   - Ay 1, 3, 4, adım: Sır ara penceresi.
   - Beklenen: Yakalanma ve bulma şansı ayrı ayrı gösterilmeli; Casus ağı etkisi görünmeli.
   - Olan: Tek bir "başarı %81" var; sonuçta hem yakalanma hem boş arama çıkabiliyor. Casus ağı açıkken yüzde değişmiyor.
6. **"Sana karşı" tutarsız.**
   - Ay 11, adım: Odile mektubumu krala götürdükten sonra Sırlar sekmesine baktım.
   - Beklenen: "Rahibe Odile seni ifşa etti" gibi bir satır.
   - Olan: "Kimse seni kurcalamıyor."
7. **Telefonda üst çubuk etiketsiz, toast balonları kartların üstüne biniyor.**
   - Ay 1 ve 12, adım: Ana ekran ve Elin sekmesi.
   - Beklenen: Simgelerin altında kısa etiketler (Altın, Nüfuz, Göz, Şöhret, Şüphe); toast'lar kartları kapatmamalı.
   - Olan: Küçük simgelerin ne olduğunu tahmin etmek zorunda kaldım. İki toast üst üste binip Görüş kartının metnini kapattı.
8. **Pasif durumların nedeni yazmıyor.**
   - Ay 5 ve 8, adım: 38 altınla Hediye kartını oynamayı denedim; ikna başarısızlığından sonra Söz düğmesini aradım.
   - Beklenen: Kart elde pasif görünmeli ya da "altın yetmiyor" yazmalı. Söz düğmesi için "bu ay artık dinlemiyor" gibi bir açıklama olmalı.
   - Olan: Hediye etkin görünüyor ama hedeflerin hepsi pasif geliyor; Söz düğmesi sessizce kayboluyor.

## En önemli 5 düzeltme önerisi
1. Mühürdar azli için veto riskini gündemde etiket, onay penceresinde açık cümle olarak göster.
2. Kart, olay ve bildirim metinlerine zorluk çarpanını uygula; alt sınırda gerçek değişimi yaz.
3. Azil onayını "Sırrı kullan" onayı kalıbına getir (tahmin, bedel, sır, risk).
4. Sır ara penceresinde yakalanma ve bulma şanslarını ayır; Casus ağının etkisini göster.
5. Telefonda üst çubuğa etiket ekle, toast'ları kart alanının dışına al, oylamadan sonra düzen kaymasını önle.

## Puan
**7/10.** Devam eder miydim? **Evet.** 12. ayda altın 241, kralın gözü 77; elimde gizli efendinin yeni bir isteği vardı ("Nisan 413'e kadar bir sır ver") ve kralın ölümünü bekliyordum. Veto anı beni neredeyse kaçırıyordu. Kurallar ve sayılar ekranda dürüst görünse puanım 8–9 olurdu.
