# Telefon, Mevsim tempolu oyun testi (Kadı, Taç'a sadık, 16 mevsim)

Port 8913, mobil kip. Koltuk Kadı, tempo Mevsim. Ekran görüntüleri: `out/oyun_8913/tel_*.png` (giris, gundem, krallik, tac, onerge, olay, mevsimsonu, mevsim16, son, tac_son).

## 1. İlerleme ve sonuç
16 mevsim (Karakış 412 → Karakış 416, 48 ay) tamamlandı; oyun bitmedi, diyar ayakta. Hiçbir hırs gerçekleşmedi. Oturum arada kesildi, "Devam et" ile kaldığım yerden sorunsuz sürdü. Kral Aldric 63→67 yaşında, sağlık 72→15 (kritik); sağlık 15'te son olay "Kral yatağa düştü".

## 2. Eğlence ve adalet
İyi: elçi teklif pencereleri (Krala ihbar et / gizlice hizmet / reddet) net; Taç barışı 6-0 geçmesi, Draskar zaferleri (+323, +285 altın) ve Carrow evliliği hırsı %1'e indirmesi tatmin edici. Mevsim sonu raporu (ay başlıkları, mühür, oy rozetleri) okunaklı. Sıkıcı/haksız: çoğu mevsim "sakin", yani tur sonu kaydırıp geçmek. Taç koruyucu önergelerim (Taç payı) çoğunlukla 1-5, 2-4 reddedildi; ancak ikna + doğru zamanlama ile bir kez 5-1 geçti. Hazine, "Asker topla" (benim Hayır oyuma rağmen 4-2) ve kıtlık ambarıyla 973→53→-94'e çöktü; huzur 78→44.

## 3. Hatalar
- Konsolda: `Cannot read properties of undefined (reading 'a')` (mevsim 16, Kral yatağa düştü sonrası; /errors çağrısında görüldü, adımı kesin saptayamadım).
- Oyun yapısı: önerge verildiğinde Evet/Hayır düğme numaraları kayıyor (UI tarafında risk); ben iki "azledilsin" önergesini yanlış oyladım, ikisi de geçti (Marten Kestrel gitti, yerine Ashcombe'lı Sabine Hazinedar oldu). Kendi önergemi geri çekemedim.
- "Sahte mektuplar işini gördü" (kışkırtma) iki kez savaş başlattı: Thornwick-Dunmere ve Varrow-Carrow; "hırs yavaşlar" tanımından çok daha ağır sonuç.

## 4. Kafa karıştıran arayüz/metin
- Üst çubuk: 3 satır (isim, düğme+puan noktaları, 5 etiketsiz ikon: 250 / 6 / 45 / 30 / 5). Ne olduğunu ilk bakışta anlayamadım (altın, nüfuz, kralın gözü, şöhret, şüphe). Ikonlar dar ve küçük; yalnız sıra ile tahmin edilebiliyor. Çubuk ekranın ~140 px'ini kaplıyor, ardından masa resmi ~190 px daha: ilk ekranda Gündem'in yarısı kaydırma gerektiriyor.
- Yüce Taç haritası telefonda sağdan kesiliyor ("Thornwick Krallığı bağlılık 38 · bağımsızlık %27 · ordu ≈45" taşıyor); yatay kaydırma ipucu yok.
- Önerge menüsü 25 seçenek, tek uzun liste; telefonda çok kaydırma. Alt gruplar (Taç payı/armağan/azil) başlıklarla ayrılmalı.
- "İkna %37" düğmesi nüfuz harcıyor (2) ama düğmede yazmıyor; ayrıca "Söz ver" ne yapıyor açıklanmıyor.
- Tekrarlı davet etkisinin yarıya inmesi yalnız sonuç metninde, davetten önce görünmüyor.
- Mevsim raporunda oylar yalnız ✓/✗ rozetleri; kimin hangi oyu verdiği belli değil. "Sakin bir ay" satırı bilgi vermiyor. Ay adları (Zemheri/Cemre/Nisan) mevsim adlarıyla bazen tutarsız ("Kış başladı" altında Kasım/Aralık/Karakış).
- Varsayılan seçili düğme olarak "Çekimser" parlıyor; yanlışlıkla basmak kolay.
- Düğme boyutları (oy, İkna, Söz ver) parmakla bastığımda tutturdum, hedefler ~34 px yükseklikte, yan yana sıkışık; en küçük hedefler "İkna"/"Söz ver".

## 5. Denge, sayılar (hırs %: Carrow / Thornwick / Saltmere / Varrow / Dunmere / Ashcombe)
Başlangıç (Karakış 412): 10 / 27 / 28 / 24 / 24 / 23
- M1 Nisan 412: 14 / 30 / 31 / 27 / 27 / 26
- M2 Temmuz 412: 17 / 33 / 29 / 30 / 28 / 28
- M3 Bağbozumu 412: 21 / 31 / 31 / 34 / 31 / 26
- M4 Karakış 413: 20 / 58 / 32 / 37 / 33 / 28 (Thornwick'e vergi hakkı, ben oy veremeden)
- M5 Nisan 413: 23 / 49 / 34 / 40 / 29 / 30
- M6 Temmuz 413: 15 / 48 / 29 / 36 / 30 / 33
- M7 Bağbozumu 413: 18 / 50 / 31 / 40 / 32 / 30
- M8 Karakış 414: 21 / 46 / 32 / 43 / 34 / 32
- M9 Nisan 414: 12 / 48 / 34 / 47 / 35 / 30
- M10 Temmuz 414: 1 / 50 / 31 / 51 / 19 / 32 (Carrow evliliği, Dunmere kralı ölünce)
- M11 Bağbozumu 414: 2 / 52 / 33 / 49 / 20 / 34
- M12 Karakış 415: 5 / 49 / 34 / 53 / 20 / 32
- M13 Nisan 415: 2 / 51 / 31 / 56 / 20 / 35
- M14 Temmuz 415: 3 / 49 / 33 / 60 / 20 / 33
- M15 Bağbozumu 415: 5 / 51 / 34 / 55 / 36 / 35
- M16 Karakış 416: 8 / 47 / 36 / 60 / 37 / 37
Nüfuz her mevsim +9..13 (başta 6, sonda 30'da birikti, harcamak zor). Altın 250→10 (kışkırtma 60, armağan, düğün). Hazine 900→1352 (arada -94). Kral gözü 45→94, şöhret 30→54, şüphe 0-5.

## 6. Odak: varsayım değerlendirmesi
Varsayım: "sadık, dikkatli oyuncu 48 ayda diyarı ayakta tutar; hiçbir hırs gerçekleşmez ya da en çok biri; Varrow tahtı alırsa ya da kontrol hiç hissedilmezse çürür".
- Diyar ayakta: evet. Hiçbir hırs %100'e değmedi (en yüksek Varrow %60, Thornwick %58 zirvesi). Ölçüt tutuyor.
- Varrow durdu mu? Tam durmadı: %24'ten %60'a çıktı (+36 puan / 16 mevsim, ≈+2,3 puan/mevsim; dağılım: %40 M5, %47 M9, %51 M10, %60 M14, kısmen M15'te Taç payıyla -5). Tahtı almadı, ama kral sağlığı 15 ve "veraset" önergeleri sürekli geliyor: 17. mevsimden sonra risk. Varrow tek başına hırs hızını davetle yavaşlatamıyorum (davet "kan iddiası silinmez": yalnız bağlılık +6). Hırs düşüren araçlar (Taç payı, kışkırtma, armağan) ya reddediliyor ya pahalı.
- Dünya her mevsim fazla mı ilerliyor? Hırslar hafif yükseliyor (~+1/mevsim ortalama); asıl ilerleme Gündem'in kapalı iki ayında oluyor (Thornwick'e vergi hakkı +25 hırs). "Olaylar beni sürüklüyor" hissi orta: kontrol hissi ilk ayda (oy, davet, önerge) güçlü, diğer iki ayda yok (Asker topla benim Hayır'ıma rağmen geçti, hazine çöktü).
- Ay başlıkları/manşetler: işe yarıyor ama "sakin" tekrarı bilgi vermiyor; manşet genelde sınır çatışması gibi tek satır.
Sonuç: varsayım kısmen tuttu (hırs gerçekleşmedi, Varrow tahtı almadı); "kontrol hissi" kısmı zayıf (sealed aylar). Varrow %60 ve kral sağlığı 15 ile bitiş çok kırılgan, "zor ama adil" yerine "adil ama kontrol sınırlı" derim.

## 7. Beş soru
1. Hırsı yüksek krallıklar ve ölmek üzere bir kral arasında dengede durmaya çalışan bir saray; savaşlar, kıtlık, Draskar akını.
2. Taç'ı korumak: davet, ihbar, Taç barışı, payı artırma, Varrow'u yavaşlatmak.
3. Bırakmak istediğim an: oy düğmesi kaymasıyla yanlış oylayıp iki azil geçirince, sonra "Asker topla"nın Hayır oyuma rağmen geçmesiyle hazinenin çökmesi.
4. Düğme numaralarına/oyun durumuna bakmadan basmazdım; erken Varrow'a Taç payı + armağan yerine kışkırtmayı; altını tasarruf eder, hekim (150 altın) için tutardım.
5. Evet, oynardım; üst çubuğun etiketli olmasını, önerge listesinin gruplanmasını ve sealed aylara müdahale (örneğin bir 'veto' hakkı) isterdim.

## 8. Kod sayımı
K: hafif 6, orta 2, şiddetli 0. H: hafif 3, orta 3, şiddetli 0. M: hafif 5, orta 3, şiddetli 0.
En şiddetli üç an: (1) Marten/Osric azil önergelerini yanlış oylamak (H orta); (2) hazine çöküşü ve Asker topla (H orta); (3) Thornwick %58 sıçraması sealed aylarda (K orta).

## 9. Öneriler
1. Üst çubuğa etiket/ikon adı koy; telefonda tek satıra indir, masa resmini küçült.
2. Önerge menüsünü gruplandır; oy düğmelerinin numaralarını/oy sonrası konumunu sabit tut; verilen önergeyi geri çekme ya da onay.
3. Mevsimin kapalı iki ayında oy verme/veto hakkı ya da "vekil oy" (ör. önceden söz); en azından hırs sıçratacak önergeleri (Thornwick vergi, Veraset hakkı) Gündem'e getirip bir kez daha sor.
4. Varrow için doğrudan etkili bir araç (davet hırsı düşürsün ya da casus/Taç payı daha ucuz); tekrarlı davet yarılanmasını önceden göster.
5. Harita taşmasını telefona uyarla (yazı kısalt, yatay kaydırma ipucu); "ikna" nüfuz maliyetini düğmede yaz; mevsim raporunda kimin hangi oyu verdiğini göster; konsol hatasını (`reading 'a'`) incele.
