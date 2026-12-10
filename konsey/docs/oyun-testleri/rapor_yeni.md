# Taç ve Gölge: "Yeni başlayan" oyun testi raporu

Rol: saray entrikası ve strateji bilmeyen yeni oyuncu. Hazinedar, Aylık tempo, ad değişmedi (Rowan Merrow). Port 8911. Ekran görüntüleri: `out/oyun_8911/yeni_*.png`. Notlar: `out/notlar_yeni.md`.

## 1. İlerleme ve sonuç
- 21 ay oynandı (hedef 30'du), oyun **ay 21'de (Bağbozumu 413) "Sürgün" ile bitti: 432 puan**. Konseyden azledildim.
- Zincir: ay 14'te Thornwick'e gizli hizmet (altın darlığı) -> ay 19'da Hild'in isteğini yapmadım (güven -20) -> ay 20'de "Ele geçen mektup" yazı turasını kaybettim (şüphe 17 -> 42, kralın gözü -8) -> ay 21 başında "Rowan (sen) azledilsin" önergesi 3-3, Mühürdar Osric (ilişki -68) eşitliği bozdu.
- Önemli: aya 20'de gündemde iki önerge vardı; oyumu yalnız ilkine verdim, azil önergesi (ikincisi) varsayılan Çekimser kaldı. Bu benim dikkatsizliğim, ama arayüz "SENİN koltuğuna karşı önerge" diye hiç vurgulamıyor (bkz. 4 ve 9).
- Oturum ortasında sunucu yeniden başladı; "Devam et" düğmesi çalıştı ama kayıt Harman 412 (ay 8) başına döndü. Ay 8-14'teki ⏩ ilerlemesi kayboldu, ay 8'den yeniden oynandı.
- Başarılar: Osric azli (ay 6-7, sır kanıtıyla), barış önergesi, Taç'a bağlı krallıkları besleme. Kralın gözü 99'a, şöhret 72'ye çıktı.

## 2. Eğlence ve adalet
- İyi: sırrı bulup azil önergesinde kanıt yapmak (ay 6-7) en güçlü "vay" anıydı. Sır kullanma penceresi bedeli açıkça söylüyor. Güven -20, "Kuzgunun yemini", "Bankacı kapıda" gibi olaylar hikâye hissi veriyor.
- Gergin: Mühürdar eşitlik oyu ve Osric'in sürekli düşmanlığı.
- Haksız/sıkıcı: Varrow veraset önergesi aylarca (en az 8 kez) aynen geri geldi, hep 1-5 ret. "Muhbir" olayında 80 altın verip "Uşak bir daha görünmedi" (2 kez) hiçbir şey kazandırmadı. Altın geliri yok: 6 ayda altın 150'de kaldı, sadaka/hediye ile 30'a düştü; 260 altınlık Saltmere borcu 10 ay sonra habersiz geldi. Nüfuz 30'da tavan yaptı, harcayacak yer görmedim.
- Ölüm sürprizi: azil, ay başı özetinde sonuç olarak geldi; önceden "bu ay koltuğun tehlikede" diyen bir şey yok.

## 3. Hatalar
- `/errors`: `Cannot read properties of undefined (reading 'a')` (oyun bitiş ekranı açıldıktan sonra görüldü; ay 21, azil sonrası "Sürgün" ekranında). Öncesinde 10 ayda temiz.
- Oyun-sonu "Hikâyen" listesi azil olayını içermiyor (en önemli olay yok; "Yüce Taç, Varrow'a savaş ilan etti"de bitiyor, ardında kaydırma gerekiyor).
- Altın harcarken (Hediye) hata yok. Tekrarlanan Varrow önergesi bug mı tasarım mı belirsiz.
- Ay 7: Günlük'te "Osric Vane Mühürdar oldu" azilden hemen sonra yazıyor; azledilen kişi yeniden Mühürdar göründü, ilişki -78'de. Gerçek durum belirsiz (bug olabilir).
- Kayıt/devam: ⏩ sonrası kayıt eski noktaya döndü (bkz. 1).

## 4. Kafa karıştıran arayüz ya da metin
- Ay 2: İkna / Sır / Söz ver düğmeleri "(pasif)" ve oy vermeden basılmıyor; sebep yazılmıyor (rastgele 4-5 kez bastım). Oy verince açılıyor.
- İki önerge varken oy ve ikna düğmeleri iki setle birleşiyor; basınca aşağıdaki düğmeler kayıyor, yanlış düğmeye bastım.
- Önerge listesi 22 satır: "Taç'tan armağan" x5, "Taç payını artır" x6 neredeyse aynı.
- Yazım hataları: "Saltmere'e Taç'tan armağan", "Dunmere'e", "Saltmere'in bağlılığı", "Dunmere'in bağlılığı", "Ashcombe'dan alınan Taç payı" (Ashcombe'dan doğru ama diğerleriyle tutarsız), "cumhuriyet memnun kalır" (cumhuriyet bu dünyada tanıtılmadı), "Kralın gözü" terimi yardım metninde açıklanmıyor.
- "Altın" ile "Hazine" farkı belli değil (altın 70, hazine 738).
- Hırs %'si: "Hırs: Yüce taht %52" ne ifade ediyor, %100 olunca ne oluyor yazmıyor.
- "Varrow cephesi: ilerledik (+36)" ne demek anlaşılmıyor.
- Eylemler sekmesi gece gündüz işlerini de listeliyor ama düğmesi yok; "Bu ay 4 eylem puanın var" yazıp hangisi kullanılabilir belli değil.
- Kontrollerde Aylık seçilmişken "Zamanı akıt" düğmesi duruyor.

## 5. Denge sorunları (sayılarla)
- Hazinedar altını: ay 8-14 arası 6 ay altın 150 -> 150; aylık gelir 0. Halk sadaka (40) ve hediye (60) altını bitiriyor: altın 250 -> 30 (ay 14).
- Saltmere borcu: +200 alıp 10 ay sonra 260 ödeme; ödenemezse şöhret -8, şüphe +10.
- Nüfuz 30'da tavan (ay 14'ten 21'e hep 30); ikna maliyeti 2 ve başarı %10-50: ay 2'de 3 denemede nüfuz 7 -> 1.
- Şüphe: ay 6'da +8 (gece sır ara, "gece daha az risk" dediği halde), ay 20'de +25. Eşitlik oylarında Mühürdar'ın oyu tek başına azil kararı veriyor.
- Varrow: taht hırsı %42 (ay 7) -> %52 (ay 14), bağlılık 28-30 "asi". Thornwick bağımsızlık %21 -> %27. Saltmere tekel %26 -> %36. Savaş (Ashcombe-Saltmere) barış önergesine rağmen yeniden çıktı.

## 6. Odak konusu
**Gündüz/gece**: "Geceye geç" = konsey dağılır, oylar mühürlenir (+1 gece hamlesi), yalnız gizli işler (sır ara, casus, kışkırtma). Bunu kendi sözlerimle doğru anlatabiliyorum. Ama ayda 2. tıklama (geceye geç, sonra ayı bitir) yorucu: çoğu ayda gece yalnızca "Sır ara"ya yarıyor ve çoğu başarısız (%16-26); "Sakin ay" olan aylarda da iki tıklama gerekiyor. Düğme etiketi "Ayı bitir" geceye geçince doğru ama gündüzdeki "Geceye geç"in sonuçlarını ("kimse ikna edilemez") ancak ipucundan öğrendim.

**⏩ Sakin ayları geç**: bir kez denedim (ay 8): uyarı penceresi iyi ("en çok 6 ay, oy kullanmazsın, eylem puanların harcanmaz"). 6 ay geçti (Eylül 412 - Zemheri 413), 18 eylem puanı ve 6 oy kullanılmadı; nüfuz 18 -> 30 birikti, altın artmadı. Aralarında Saltmere-Ashcombe savaşı yeniden çıktı. Oturum kaydı kaybolduğu için 2-3 deneme tamamlanamadı; yalnız 1 deneme. Kaçırdığımı hissettim ("1 haber" satırları tıklanıyor ama içeriği az).

**Ay sonu raporu**: "X başladı" penceresinde ✓✗ simgeleri + "4 evet · 2 hayır · kabul edildi" anlaşılır; kim hangi oyu verdi isimsiz (portre sırası tahmini). Manşetler kısa ("Sakin bir ay", "Ashcombe–Saltmere savaşı sürüyor"). Eşitlik kuralı ipucunda açık.

**Krallıklar** (ay 1, 7, 14, 21 öncesi; en az 3 kez bakıldı): hırs adı ve tek cümle amaç anlaşılır; sonuç ve %100'ün anlamı anlaşılmaz.

**Varsayım** ("ilk 10 ayda en az 6 önergeye bilinçli oy ve gündüz/gece ayrımı doğru; ilk 10 ayda 3'ten fazla K-orta/şiddetli = öğretim yetersiz"):
- Bilinçli oy: ay 1-10'da 8 oy (ay 1 Evet, 2 Evet+azil Evet, 3 Hayır, 4 Hayır, 5 Evet, 6 Hayır, 7 Hayır, 9 Hayır; ay 8 ve 10 gündem boş) -> **6 ölçütü tuttu**.
- Gündüz/gece: doğru açıklayabildim -> **tuttu**.
- K-orta/şiddetli sayısı ilk 10 ayda: 8 (pasif düğme şiddetli; oyum kayıtlı mı, hırs %, Altın/Hazine, 22'lik liste, çift önerge düğmeleri, Osric yeniden Mühürdar, Varrow tekrarı orta) -> **3'ü aştı: öğretim yetersiz**. Varsayımın ikinci yarısı çürüdü, ilk yarısı tuttu.

## 7. Beş soru
1. Bir konseyde oylama yapıyorduk, ben bir yandan sırlar buluyor, krallar arasında sıkışıyordum; sonunda koltuğumdan azledildim.
2. Önce her önergeye mantıklı oy vermeye, sonra Osric'i devirmeye, altın bulmaya, en sonunda şüpheyi düşük tutmaya çalıştım.
3. Evet: ay 2'de pasif düğmeler (rastgele bastım) ve ay 21'de sürgün ekranı ("bu adil değil, uyarı yoktu").
4. Gizli hizmete girmezdim, borcu biriktirir, her önergeye oy verir, "Muhbir"i reddederdim, şüphe 30'u geçince sakinleşirdim.
5. Muhtemelen oynardım (sırlar ve azil hoşuma gitti). İstediğim: kayıt kaybolmasın, tekrar eden önerge olmasın, altın kazanma yolu olsun, bana karşı önergede açık uyarı.

## 8. Kod sayımı (ay 1-21)
- K: hafif 7, orta 9, şiddetli 1. H: hafif 3, orta 3, şiddetli 1. M: hafif 8, orta 3, şiddetli 0.
- En şiddetli üç an: (1) ay 21 azil/Sürgün (H-şiddetli, bırakma anı); (2) ay 2 pasif düğmeler (K-şiddetli); (3) ay 15 Saltmere borcu ödenemedi (H-orta).

## 9. En önemli 5 düzeltme önerisi
1. Oyuncuya karşı önergeleri (azil vb.) gündemde kırmızı çerçeve, ayrı "SENİ İLGİLENDİRİYOR" başlığı ve ay sonu öncesi uyarı; çok önergeli ayda her önergenin oy durumunu açık göster ve oy verilmemiş önergeyi "Çekimser" varsayma uyarısı ekle.
2. Pasif düğmelere gerekçe yaz ("önce oyunu ver", "altın yetersiz") ve tekrarlayan önergeyi (Varrow veraset) en fazla birkaç ay arayla göster.
3. Hazinedar için net gelir yolu/uyarı: altın-hazine farkını açıkla, borç vadesinden 2 ay önce hatırlat, "Muhbir" boş çıkışını azalt.
4. Gizli hizmetin bedelini (ihanet, mektup olayı, şüphe) kabul penceresinde yaz; ilk Gece/Eylem ipuçlarına "şüphe 40'ı geçince koltuk riski var" ekle.
5. Metin düzeltmeleri: "Saltmere'e/Dunmere'e", "Saltmere'in/Dunmere'in" ekleri, "cumhuriyet"; önerge listesini kategorilere böl (armağan/pay/borç); hırs %'sinin anlamını yaz; oyun-sonu "Hikâyen"e azil olayını ekle ve `Cannot read properties of undefined (reading 'a')` hatasını incele; ⏩ sonrası kayıt alın.
