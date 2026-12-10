# Rapor: Entrikacı (Gözcübaşı, Aylık, port 8912, masaüstü)

## 1. İlerleme ve sonuç
- 45 aylık hedefin yalnız **17 ayı** oynandı (Karakış 412 → Mayıs 413). Oyun **Sürgün** ile bitti, 363 puan, "16 ay sürdü".
- Koltuk Gözcübaşı. Varrow'a ay 1'de gizlice hizmet ettim. Mühürdarlığa yükselemedim. 30. aya ulaşılamadığı için **Akan zaman testi yapılamadı** (bu odak maddesi cevapsız).
- Bitiş: Varrow ayaklandıktan sonra Osric (Mühürdar) ve Rahip arka arkaya beni azil önergesine çıkardı. İkincisi 3-3 eşitlikte Mühürdar'ın oyuyla kabul edildi.
- Not: oturum ortasında sunucu yeniden başladı; "Devam et" sorunsuz çalıştı.

## 2. Eğlence ve adalet
- İyi: "İki krallığı kışkırt" (Thornwick–Dunmere savaşı çıktı), sırla oylama çevirmek (Osric'i çevirdim, 4-2), Kuzgunun yemini ve Varrow'un ayaklanması (hikâye gerçekten ilerledi), isteğin ödülü ("güven +15, 40 altın").
- Haksız/sinir bozucu: sürgün sebebi şüphe değil. Şüphe en çok 24 idi, sürgünde 7; kralın gözü 81, şöhret 55. Yani "şüpheyi düşük tut" mantığı sürgünü engellemedi. Asıl tehlike sır kullanınca doğan kin (-25 ilişki), düşmanlaşan Mühürdar ve **kanıtı "zayıf" yazan** bir azil önergesinin eşitlikte geçmesi.
- Sırlar sonlu: her üyede 2-3 sır, ay 9'da 4/5 üyede "bulunacak sır kalmadı". Sırlar tükenince Gözcübaşı'nın ana gücü bitiyor.

## 3. Hatalar
1. `/look` kontrol listesinde Gözcübaşı'na özgü altın çerçeveli eylemler (Casus ağı ör, Yabancı saraya casus, İzleri sil) yok; ama #24/#25/#26 ile basılabiliyor (harness ya da DOM sınıfı sorunu; bir ekran okuyucu/klavye kullanıcısı da erişemez olabilir). Adımlar: Eylemler sekmesi, `/look`, 24-26 numaraları yok.
2. Varrow'un "sırrını ver" isteği (Temmuz 412, 3. istek Nisan 413) arayüzden **yerine getirilemiyor**: Sırlar sekmesi salt okunur, Varrow penceresinde "teslim et" yok. Elimde 2-3 sır varken; oylamada sır kullanmak da, azil kanıtı da, "Konsey haberlerini aktar" da saymadı. İsteklerin 3'ünden yalnız oy-isteği (2.) yerine getirilebildi.
3. Süresi dolan isteğin sonucu ilk seferde hiçbir pencerede bildirilmedi (ay 8: güven 58→38, sessiz). Üçüncüde bildirildi ("güven −20").
4. Azil sonrası aynı döngü: Günlük "Osric Vane Mühürdar koltuğundan azledildi" ardından hemen "Osric Vane Mühürdar oldu". İki kez azil kabul edildi, Osric iki kez geri geldi; ben "Mühürdar" adayıyken (kralın gözü 76-82) seçilmedim, nedeni gösterilmiyor.
5. Gündemde önerge sonucu bir sonraki ayın penceresinde "Kabul" gelirken ay etiketi Günlük'te kayık görünüyor (Kasım/Aralık). Aynı azil önergesi iki ayda ikinci kez oylanmış gibi göründü (Karakış 413 penceresi).
6. `/errors`: `Cannot read properties of undefined (reading 'a')` (sürgün ekranından sonra bakıldı; ne zaman çıktığı bilinmiyor).
7. Kendi azlimde "İkna/Sır/Söz ver" pasif, oy düğmesi yok, açıklama yok.
8. Ay 11-14 arası yeniden olay: "Nehir boyunda kan" tam aynı metinle bir yıl arayla tekrar geldi.

## 4. Kafa karıştıran arayüz/metin
- Gündemde oy seçmeden İkna/Sır/Söz ver düğmeleri soluk ve nedeni belli değil; Evet/Hayır/Çekimser'e basınca açılıyor.
- "Sırrı kullan" penceresi: "senin gibi oy verecek; ama sır elinden çıkar, ilişki −25 ve kin doğar" iyi ama kin sonucu (azil intikamı) önceden belli değil.
- "Gece daha güvenli mi?": gece sır ara yüzdeleri gündüzle birebir aynı (%50-58, casus ağıyla %65-73); fark yalnız "izlerin fark edildi" cezasında. Ay 1 gece başarısızlık: şüphe +8; ay 2, 3, 4, 6, 9 gece/gündüz başarısızlıkları: şüphe artmadı. Ekranda "gece riskli/güvenli" ipucu yok; gece daha güvenli hissettirmiyor.
- "Kralla görüş" azalan getirili (+6, +3, +5; +4, +3) ve nedeni belirtilmiyor.
- İstekler "ver" diyor ama nasıl verileceği yok.

## 5. Denge sorunları (sayılarla)
- Başlangıç: altın 250, nüfuz 6, kralın gözü 45, şöhret 30, şüphe 5. Efendi maaşı ayda 20-23 altın (ilan "≈28").
- Şüphe seyri: 5→10 (hizmete giriş) →18 (gece başarısızlık +8) →3 (İzleri sil −15) → en yüksek **24** (ay 10-11). Hiçbir zaman 60'a yaklaşmadı. İzleri sil tek eylemle −15: şüphe neredeyse bedava sıfırlanabiliyor, yol "cezalandırıcı" değil.
- Asıl ceza kanalı: kin. Sırları kullandıktan sonra Osric ilişkisi −77, "hakkında bilgi topluyor" fısıltıları (Osric 2, Rahip 2, Ysolde 1 şey), azil önergeleri ay 15, 16'da (iki ay üst üste), 17'de kabul.
- Altın: Hediye 60 ve düğün armağanları ile 231→14 altına 2 ayda düştüm; gelir ayda ~23 ve Varrow ayaklanınca erişim kesildi (Görüş pasif).
- Varrow'un hırsı veraset önergesiyle %26→%61 (+30), ay 13'te %100, ay 15'te ayaklanma. Yani oyuncu istemeden de ayaklanmayı hızlandırdı; ayaklanınca gizli hizmetin tüm ödülü bitiyor.

## 6. Odak: gizli hizmet yolu
**Varsayım:** "makul oynayan bir entrikacı 45 ayda ≥3 efendi isteğini yerine getirir, şüpheyi <60 tutar ve sürgüne düşmeden ayakta kalır." **Reddedildi (iki ölçütten).**
- Yerine getirilen istek: **1/3** (oy isteği). 1. ve 3. "sırrını ver" isteği arayüzde yapılamıyor (hata sayılmalı), 3'ü de arayüz kısıtlı. İstek yerine getirmeme cezası güven −20, tek başına sürgün sebebi değil.
- En yüksek şüphe: **24** (varsayımın "<60" şartı sağlandı).
- Sürgün: **ay 17 (Mayıs 413)**, 45 değil. Şüphe değil, kin zinciri ve eşitlik oyu yüzünden. Yol "fazla cezalandırıcı" denebilir ama cezanın nedeni görünür değil (K), ve iç savaş başlayınca yol işlemez hale geliyor.
- Hikâye olayları: Kuzgunun yemini (ay 7, seçim anlamlı: tanık ol/bildir/duymamış ol), Varrow'un ayaklanması (ay 15) geldi. Hükümdar ölümü yalnız Saltmere'de (Kral Orrin, Günlük'te, pencere yoksun). Borç krizi gelmedi (Saltmere borcu 0 görünüyor). Aldric ölmedi.
- Gece eylemleri: casus yerleştirme (40 altın Gözcübaşı indirimi, ucuz), kışkırt (60 altın + 2 nüfuz, çok etkili: savaş çıkardı), casus ağı (+15 puan, 3 ay), İzleri sil (−15 şüphe, bedava). Gözcübaşı rolü güçlü ama sırlar bitince kısırlaşıyor.
- Akan zaman: **denenemedi.**

## 7. Beş soru
1. Gizli ajanı oynayıp konseyi çevirmeye uğraşıyordum; sonra efendi ayaklandı ve ben hükümsüz kaldım.
2. Varrow'un isteklerini yerine getirip Mühürdar olmak.
3. Evet: azil kabul edildiğinde ("Kanıt zayıf" olan önerge geçti) ve ay 8'de sessizce güven düştüğünde. Ay 9'daki veto ile ay 13'teki geri dönen Osric da.
4. Sır kullanmazdım (kin), Osric'e hediye ve görüşle yaklaşırdım; sırları sadece azil kanıtı olarak saklardım; kralın desteğini erken yükseltirdim; Varrow'a en geç ay 12'de ayaklanmasın diye bağlılık daveti verirdim.
5. Belki; ama sürgün sebebinin ve istek teslim şeklinin açık olmasını isterdim.

## 8. Kod sayımı (yaklaşık)
- K: hafif 5, orta 4, şiddetli 1 (istek teslimi)
- H: hafif 0, orta 5, şiddetli 2 (Osric geri gelmesi; sürgün)
- M: hafif 6, orta 5, şiddetli 0
- En şiddetli üç an: (1) ay 17 sürgün, (2) ay 5-8 "sırrı ver" isteğinin arayüzde teslim edilememesi ve sessiz güven kaybı, (3) ay 12 azil kabul + Osric'in geri gelmesi.

## 9. En önemli 5 düzeltme önerisi
1. "Sırrını ver" isteği için Sırlar sekmesine ya da Varrow penceresine açık bir "Efendiye ver" eylemi ekle; istek sonucu (başarı/kaçırma) her zaman bir pencerede bildirilsin.
2. Azil önergelerinde "Kanıt zayıf" önergeler için ret/veto kuralı ve oyun içi açıklama; eşitlikte Mühürdar tek karar vermesin (ve intikam azili sürekli tekrar edilmesin).
3. Kin ve azil riskinin, sır kullanmadan önce penceresinde gösterilmesi; şüphe dışı "tehlike" göstergesi ekle (kim hakkında bilgi topluyor).
4. Varrow ayaklandığında gizli hizmet yoluna ne olacağının tasarımı (Görüş pasif ve açıklamasız): ya iç savaşta yeni rol, ya hizmetten sorunsuz ayrılma.
5. Altın çerçeveli Gözcübaşı eylemlerinin erişilebilirlik/etiket sorunu; ve "gece sır ara" için şeffaf risk (yüzde farkı ya da açıklama).
