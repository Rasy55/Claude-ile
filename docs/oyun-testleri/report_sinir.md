# Kervan ve Kılıç — "Sınır beyi (Zor)" test raporu

Oynayan: deneyimli strateji oyuncusu profili. Lord: Kara Aldric, geçmiş: Şövalye.
Süre: 50 tur (İlkbahar 1312 - Yaz 1324). Oyun bitmedi; son durumda Bağımsız Lord (Blackwater + Warmspring), ün 524, altın ~410 (+95/tur), halk 1529/1529, istikrar %68. Bağımsızlığı 49. turda kendim ilan ettim ve Ironcrag ile savaştayım.
JS hatası: /errors her kontrolde boş.

## 1. Nasıl geçti
- T1: Düşman (Whitebrook 287) ilk turun sonunda kapıda. Elimde 170 asker + surlar 2. seviye. 20 mızrakçı yazdım (190 asker), savaşı elle yönettim ve kaybettim (kayıp 92'ye 61). Ordu 190'dan 98'e düştü.
- Yine de Ironcrag kralının ordusu gelip Whitebrook ordusunu "bozguna uğrattı"; ben T2-3'te kuşatma altındaydım ama şehir hiç zarar görmedi.
- T4'te Otomatik savaş ile ikinci çarpışmayı kazandım (kayıp 21'e 67). T8'de elle yönettiğim bir savaşı kazandım (147 asker + sur, kayıp 55'e 100). Hemen ardından savaş antlaşmayla bitti ve Warmspring bana tımar olarak verildi (ikinci şehir, ün 73 -> 141). Yani "Zor" savaş yaklaşık 8-9 turda bitti.
- Sonra 2 savaş daha geldi (T11, T44). Birinde kral ordusu işi hallediyor, ben sadece Warmspring önünde savunma yaptım. Hepsini kazandım.
- T3'te hırs seçerken yanlış tuşa bastım (Fatih yerine Tüccar Prensi'ne düştüm, aşağıda bug olarak yazdım), Tüccar Prensi 1. aşama T24'te geldi.
- Ekonomi: T9'dan sonra altın birikti. T30+ altın 500-1300 arasında bekledi; harcayacak yer yoktu (büyük projeler bitince).
- Kont unvanı otomatik T14-16 arası (ün 150 + 2 şehir). Şansölye koltuğu T15'te geldi.
- T49'da bağımsızlık ilan ettim: 262 asker üstüme geliyor demişti. Warmspring'de 220 e karşı 145 ile elle savaştım ve kaybettim (kayıp 73'e 39), sonra 181'e karşı 72 askerle otomatik savaştım.

## 2. Senaryo adil mi / eğlenceli mi / zor mu?
- Zorluk tek bir yerde var: T1'de 287'ye karşı 170 asker. Oyuncuya ne yapması gerektiği söylenmiyor. Danışman "Ordunu eve çek, yiyecek biriktir, surları güçlendir" diyor ama 1 tur var ve altın 140. "Paralı asker" (205 altın) parayla alınamıyor (140 altın). Yani ilk turda doğru hamle yok gibi görünüyor, oyuncu körlemesine savaşa giriyor.
- Savaşı kaybettiğimde bile hiçbir ceza yoktu: şehir kuşatılmadı, kral ordusu kurtardı. Yani senaryo "Zor" ama gerçek bir risk hissi yok. İlk yenilgi ile "kuşatma" metni (%0) bile ilerlemedi.
- 2. aşamadan sonra senaryo ("sınır kalesi, her an savaş") kendini kaybediyor: savaşlar ~3-4 tur sürüyor, sonra 25 tur barış. Zor olması gereken senaryo orta-sona doğru çok kolay: altın +100/tur ve tutulacak yer yok.
- Eğlence: ilk 10 tur gerilimli ve güzel; ortası (T17-T44) sakin, tekrarlayan "Komşu lord yardım istiyor", "Fısıltı", "Yangın" olayları. Karar veriyor gibi ama sonuç hemen hemen sabit.

## 3. Hatalar (kesin)
1. Günlükte en eski satır: "Kara Aldric, Blackwater lordu oldu. Kingdom of Whitebrook kralı Harold senin efendin." Oysa senaryo Ironcrag vasalı (Bertram). Yanlış metin (Sınır beyi senaryosu için).
2. Hırs diyaloğu T3'te "Bir yıl geçti. Danışmanların soruyor..." diyor ama sadece 2 mevsim geçti (Sonbahar 1312). Yıl bitmedi. Ayrıca bu diyaloğa basarken başka diyalog (savaş) arada çıktığı için indeks kaydı: ben 1. seçeneğe (Fatih) bastım, Tüccar Prensi seçildi (yarış durumu: diyalog sırası/indeks değişiyor). Gerçek bir oyuncu da yanlış tıklayabilir; en azından seçimden önce onay ya da geri alma yok ("Hırsı değiştir (ün -20)" bedelli).
3. Kâhya raporu (advisor) panelinde bayat bilgi kalıyor. Savaşı kazanıp düşman çekildikten sonra bile "Düşman yakında: Whitebrook ordusu Warmspring'de · 93 asker · 2 tur uzakta" ve "Divanda oylama · 1 tur sonra oylanacak. Henüz oyunu vermedin." (oy zaten verilmiş, karar çıkmıştı) satırları durdu. Yenilenmesi tek tek Şehir sekmesine dönünce oluyor.
4. "Barış yapıldı: ordun eve dönüyor" yazıyor ama ordu Warmspring'de kalıyor. Asker yazma düğmeleri pasif ("Ordun şehirde değil"); elle "Ordu eve dönsün" basıp 2 tur beklemek gerekiyor. Kral "Orduyu 120 askere çıkar" görevi (5 tur) verdiğinde bu tuzağa düşüyorsun.
5. "Güvenilirlik −10: Krala verdiğin sefer sözünü tutmadın" cezası: Kral "asker istiyor" demişti, "Kendi seferimi yapacağım" seçtim, Warmspring savunmasında savaştım ve kazandım ama kuşatma yapmadım diye ceza yedim. Koşul açık yazılmıyor ("kuşatırsan memnun olur"). Sefer sözü takibi arayüzde yok.
5b. Pazarda "10 Odun al, 1,3 altından" metni yanıltıcı: fiyat birim fiyatı, 10 odun ~12-13 altın. Okuyan "10 odun 1,3 altın" sanıyor.
6. Pazar oto-al kutuları: Tuz ve Şarap için oto-al açıkken tur başına 258-274 altın harcandı (günlükte "35 birim aldı (-258 altın)"). Hazine tabanı 60 altın; kâhya bunu uyarmıyor. Büyük sessiz altın kaybı. Ayrıca hedef stok tek bir global değer (30/60/120), mal başına değil.
7. Pazar tabında kutu indeksleri savaş durumuna göre kayıyor (benim tarafımda Bira ve Tuz "sat" kutusu açık kalmıştı; ne zaman açıldığını anlamadım). Fazla mal otomatik satılıp zincir bozuluyor (Kâhya "Fırın: un eksik, Pazar'da un oto satışı açık" uyarısı iyiydi ama başta kimse söylemiyor).
8. Diplomasi: evlilik teklifi ve ticaret anlaşması "Reddetti" sonrası sınırsız yeniden denenebiliyor, ceza/bekleme yok. 8 evlilik teklifi arka arkaya denedim; başarısızlık bedelsiz. (Şan defteri "Kan bağı" ve hırs şartı "Ticaret anlaşması 0/2" kolay spamlenir.)
9. Warmspring'i yönetemiyorum: tımar verildikten sonra şehir seçici yok (sekme "Şehir 1" -> "Şehir"), sadece harita bilgi paneli, "gelir ~112/tur" Hanedan sekmesinde. Bu şehir için bina/vergi yok; bilerek mi emin değilim, oyuncuya açıklanmıyor.
10. Savaş sonu: "Yenilgi" ya da "Zafer" bazen 5. turda, ahlak 38-44 (>0) iken bitiyor (iki kez Yenilgi, düşman ahlakı 57/59). Neden bittiği yazılmıyor (tur sınırı mı, kayıp oranı mı?).
11. Savaş sonucu başlığı "İki emir birbirine üstün gelmedi" iken biri -26, diğeri -7 kayıp verebiliyor (T49 savaşı: Atlı Hücumu vs Genel Hücum: biz 26 kayıp, atlılar yok oldu). Güç sayısı kart üstünlüğünden daha etkili; metin yanıltıcı.
12. Savaş ilanı/kral isteği "Savaş!" diyaloğu, savaş başladıktan SONRA (ve ilk savaştan sonra) geliyor: T1'de önce "Kingdom of Whitebrook ordusu saldırıyor" savaşı oynadım, savaşın bittiği an "Ironcrag ile Whitebrook arasında savaş başladı" yazısı çıktı. Sıra ters.
13. Diyalog çıktıktan sonra bir mevsimde birden fazla art arda diyalog gelince (ör. T16: Fısıltı -> Gezgin şövalye -> Hırs vb.) hangisinin hangi ay olduğunu anlamak zor; "Turu bitir" bastıktan sonra 3-4 diyalog arka arkaya çıkabiliyor.
14. Pazar yeri diyaloğu: Yangın "Yeniden inşa et 40 odun, 20 taş" ama odun 2 iken seçtim (başarı mesajı "onarıldı" çıktı). Gerekli kaynak yoksa seçeneğin pasif olması gerekirdi ya da ne eksik olduğu yazılmalı (ya da kaynak tolere ediliyor, belirsiz).

## 4. Kafa karıştıran arayüz / metin
- Görev kartları ("Loncalar istiyor · 7 tur", "Kral istiyor · 5 tur", Hırs ilerlemesi, "İlk adımlar") yalnızca Şehir sekmesinin üstünde görünüyor. Diyar haritasındayken ya da başka sekmedeyken görmüyorum. "Görev kaçtı (Saray): Bertram ile dostluğu 56'e çıkar - ün -3" ancak başarısız olunca toast olarak çıktı, hiç görmemiştim.
- Yardım ("?") iyi yazılmış ama çok uzun, tek parça kaydırmalı bir pencere. İlk açtığımda zaten açıktı ("Anladım" düğmesi arkada duruyordu) ve savaş kartı mantığı (taş-kağıt-makas üçgeni, güç, scout) yok.
- Savaş sayıları: "Güç" 24 -> 15 -> 12 -> 4 gibi her tur düşüyor; neden düştüğü anlatılmıyor (asker kaybı mı, yorgunluk mu).
- Elde hep 3 kart var ve her tur rastgele; Kalkan Duvarı/Mızrak Seddi/Atlı Hücumu çoğu tur yok. "Hangi kartlar var" bilgisini önceden bilmek mümkün değil, stratejiden çok şans.
- İzci raporu: kendi tutuyorum, ~16 raporun 4-5'i doğruydu (%25-30). Metinde "izciler çoğu zaman doğru söyler" yazıyor. Sonuç satırında "İzciler yanıldı" çıkıyor ama oyuncu rapora güvenmeyi bırakıyor. Rapor mevcut turun mu önceki turun mu olduğu da net değil.
- "Ordunu yürüt ve kuşat" basınca ekranda hiçbir tepki yok (sadece günlükte "Ordu Warmspring yönüne yürüyor", bazen iki kez). Haritada rota çizgisi görünüyor ama komut onayı yok. Rota düşman başkentinden (Whitebrook) geçiyor, bu uyarılmıyor.
- Asker yazma maliyetleri (25 altın, 5 silah ...) ikon-only; hangi sayının altın/silah/odun olduğu belli değil (ikon hover'ı yok). Ordu sekmesindeki "10 asker: 25 5" satırı okunmuyor.
- Silah piyasada 8-22 altın; Silah ihtiyaci başlangıçta (35) çabuk bitiyor, silah üretimi (Demirci) hiç tanıtılmıyor. Silah 0 iken "+10" butonları sessizce pasif oluyor.
- Halk sekmesinde sınıf memnuniyeti yüzdeleri görünmüyor (sadece ikonlar), tek sayı "İstikrar %XX".
- Diyalogların hiçbirinde bedel/risk her zaman yazmıyor: "Haydutlar: Askerlerini gönder" birkaç kayıp "ün +5" yazıyor ama sonuç "Çete dağıtıldı" dışında kaybı göstermiyor.

## 5. Denge sorunları (sayılarla)
- T1: Düşman 287 vs. senin 170 (güç 182). Surlar 2 + Ironcrag kral ordusu geldiği için kayıpsız atlatılıyor; ama oyuncu bunu bilmiyor.
- Başlangıç gelir +2 altın/tur, bakım -21; asker yazınca +0 ve sonra -5. T8'e kadar altın 60-140. T9'dan sonra Warmspring gelir ~110/tur olunca +42, sonra +100.
- Mal satışı çok güçlü: Pazar oto-sat ile tek turda +160-200 altın (buğday/un fazlası). Ambar dolu uyarıları ("58 birim mal çürüdü") sık.
- Pazar levelup sonuçları: Pazar Yeri +5 altın/seviye, Lonca Salonu +14/tur geri dönüş 32 tur. Altın dağı: T24'te 1016, T38'te 1271. Altın harcama yolu kalmıyor (Katedral 900 altın + 300 taş, Kral Yolu 400, ...). Tüccar Prensi 2. aşama: 1800 mal (2625 yapıldı), Pazar sev. 3 (2/3), ticaret anlaşması 2 (0/2). Yani ticaret anlaşması gibi tek şart diplomasi şansına bağlı.
- Ün: T8-T10 arasında +68 (savaş ödülü +23, +15 vs.). T14'te 141, T15'te 188, T24'te 246. Dük için ün 300 ve 3 şehir; ikinci şehir tımarla bedava geldi, üçüncü şehir hiçbir şekilde ulaşılamıyor (Tımar satın alma 2000-2620 altın %0).
- Tımar "Warmspring" gelir ~112/tur, Blackwater'ın tüm geliri ~100. Yani tek savaşın ödülü ekonomiyi 2'ye katladı; dış politika ile ekonomi dengesi çok kaymış.
- Güçlü vergi (Kral'a 3.4/tur) ve Şansölye ile yarıya; vasallık çok ucuz, bağımsızlık gereksiz görünüyor (ödül bir şey vermiyor, Ironcrag 410 asker ile üstüne yürüyor).
- Savaş: bağımsızlıkta düşman 262-450 asker, ben 125-145 (+ mızrakçı ağırlıklı). Kalkanlı ve okçu çok az; asker yazma sınırı "Bu tur yazılabilecek: 80". Silahlar 0, gelir +95. Savaşa gerçekten hazırlanmak için 5-6 tur ve silah alışverişi lazım; bunu oyun söylemiyor.
- Kâhya "Düşman yakında" uyarısı 1 tur önceden çıkıyor; hazırlanmak için süre kısa.

## 6. Savaş deneyimi (ayrıntılı)
Toplam 6 çarpışma: 4 elle (T1 yenilgi, T8 zafer, T46 zafer, T49 yenilgi), 1 elle+Hızlı sonuç (T15 zafer), 2 otomatik (T4 zafer, T50 devam).

İyi olanlar
- Sunum güzel: iki ordu sahnesi, ölenler yere düşüyor, "-18 / -10" kayıp rakamları uçuyor, moral çubukları, arazi notu ("Tepe: atlı kartları zayıf, savunan daha az kayıp verir"). Kart sanatı tutarlı.
- Kart üçgenleri (Ok > Genel Hücum/Mızrak, Atlı > Ok/Kalkan, Mızrak > Atlı, Kalkan > Ok, Genel Hücum > Kalkan) kartın altında yeşil/kırmızı etiketle yazıyor; okunaklı.
- "Hızlı sonuç" ve "Otomatik" iyi seçenekler; T15'te Hızlı sonuç savaşı sorunsuz kazandı. Otomatik savaş benim elle yönettiğim ilk savaştan daha iyi sonuç verdi (T4: kayıp 21, düşman 67). Bu "elle oynamanın değeri yok" izlenimi verebilir.

Sıkıcı / belirsiz olanlar
- Her savaş 3-5 tur; her turda aynı karar (3 karttan 1). İki tur sonra neredeyse karar yok. Büyük ordu farkı varsa (147 vs 74) kartı seçmek hiç önemli değil, zayıfsan ise önemli değil (kayıp zaten orduya orantılı). Elle yönetmek 20-30 saniye sürüyor ve sonuç çoğu zaman otomatikle aynı.
- İzci raporu gerçek bilgi vermiyor (yaklaşık %25-30 doğru). Karar veremiyorsun, ya rastgele ya da güvenmeyerek oynuyorsun. Raporu bir kez doğru bir kez yanlış yapmak yerine kart envanteri/ordu kompozisyonu gibi deterministik ipuçları vermek daha iyi (örn. düşman ordusu %40 okçuysa Ok Yağmuru olasılığı yüksek).
- Eldeki kartlar rastgele 3 tane; planlama yok. Kalkan Duvarı gibi çoğu zaman işe yaramayan kart (güç 2-5) sürekli geliyor. Güç değerleri ordu bileşimine göre değişiyor (Ok Yağmuru 15 -> 4 oldu çünkü okçular öldü) ama bunu oyuncu anlamıyor.
- Komutan Öne (+20 moral, tek sefer) hiç hasar vermiyor; ne zaman kullanılmalı belli değil. Kullandığımda o turun darbesini yedim (-5 ve düşman 0).
- Savaşın ne zaman bittiği belirsiz (moral 0 ya da 5. tur?). Bir tur sonra moral 38'e karşı 59 iken "Yenilgi" ilan edildi.
- Geri çekil/Otomatik/Savaşı yönet seçimi: Geri çekil sonucu (kaç asker kaybı, kuşatma) önceden yazılmıyor.
- Saldırı (kuşatma) tarafı: hiç bir şehri kuşatmadım. "Ordunu yürüt ve kuşat (2 tur)" düşman başkentinden geçen rota, garnizon 214, sur 3, düşman ordusu 95-133 - hiçbir zaman gerçekçi hedef olmadı, 4 savaşta da savunmada kaldım. Saldırmak için neden/avantaj gösteren bir ipucu yok.

İstediklerim
- Savaş öncesi "birliklerin dağılımı" ile 3-4 kartlık el, düşman ordusunun gerçek kompozisyonu (ya da oran) göstermek.
- Kart başına tahmini hasar önizlemesi (örn. "~-12 / ~-8") ve "Güç"ün neden değiştiğini açıklayan tooltip.
- Elle oynayana otomatiğe göre küçük ama belirgin bonus (örn. +%10 moral) ve savaş sonu özeti: hangi kart zinciri en çok hasar verdi.
- Birden fazla ordu / komutan, geri çekilme riski, kuşatma sırasında sur savunma kartları.

## 7. En önemli 5 düzeltme (öncelik sırasıyla)
1. Sınır beyi T1 giriş problemi: İlk tur için net bir yönlendirme (kısa "ilk savaş" rehberi: asker yaz, surlar, otomatik/elle fark, Ironcrag ordusu yardıma geliyor) ve ilk savaşın zorluğu/ödül-ceza ilişkisini yeniden dengeleme. Şu an senaryo "Zor" ama ilk yenilgi cezasız, 8. turdan sonra tamamen kolay (altın birikimi, savaşlar 3 tur, kral ordusu işi yapıyor). Savaşları uzat, kayıpları gerçek yap, 17. turdan sonra bile sınır baskısı süren olaylar ekle.
2. Savaş kartı sistemi: İzci raporunu güvenilir ya da en azından sayısal ipuçlu hale getir (şu an ~%25 doğru, metinle çelişiyor), kart hasar önizlemesi, "Güç" düşüşünün açıklaması, savaşın bitiş koşulunu göster, "iki emir birbirine üstün gelmedi" iken -26/-7 gibi sonuçları açıkla. Elle oynayan otomatikten iyi sonuç alsın.
3. Bayat / yanlış bilgi: Kâhya paneli (eski düşman konumu, eski oylama), Günlük'teki "Whitebrook kralı Harold senin efendin" (yanlış krallık), "Barış yapıldı: ordun eve dönüyor" ama dönmüyor, hırs diyaloğu "Bir yıl geçti" (2 mevsim), "Savaş!" diyaloğunun savaştan sonra gelmesi.
4. Görev ve hedef görünürlüğü: Görev kartlarını (timed quest, hırs ilerlemesi, kral isteği) her sekmede/haritada görünür yap, süre bitmeden uyar; kaçan görevin bir kez toast olarak çıkması yetmiyor. "Kendi seferimi yapacağım" taahhüdünün şartını ve -10 güvenilirlik cezasını önceden açıkla.
5. Pazar kullanılabilirliği/ekonomi: Fiyat etiketini birim fiyatı olarak belirt ("10 odun al: ~12 altın"), mal başına hedef stok, oto-al harcamasını (258-274 altın/tur) uyarıya çevir; altın sink'leri ekle (T25 sonrası +100 altın/tur ve harcanacak yer yok); diplomasi tekliflerine bekleme/ceza (şu an sınırsız spam) ve Warmspring gibi tımar şehirleri için yönetim ekranı.

## Ek notlar
- İyi şeyler: Kâhya "un eksik, pazarda oto-sat açık" gibi zincir uyarıları çok yararlı; olaylar (kuraklık, yangın, veba, ozan, turnuva, şantaj, entrika, divan oylaması, borç) çeşitli ve Türkçe metinler akıcı. Harita/şehir görselleri güzel, tüm başarımlar listesi (Şan defteri 0/23) hedef veriyor. Bağımsızlık diyaloğu ordu karşılaştırmasını gösteriyor (410 vs 130 + sur + yiyecek) bu çok iyi, aynısı savaş başlangıcında da gösterilmeli.
- Barış masası (şehir/tazminat/ateşkes + kabul şansı dökümü) çok iyi tasarlanmış; ancak bağımsızlıkta %0-7 şansla teklif etmek anlamsız, "Ironcrag ordusu 262/450" varken ne yapabileceğim (müttefik? tazminat?) belli değil.
- Başarılar: İlk kan, İlk kış, Kalabalık, Halkın sevgilisi, Destan, Kimsenin kulu alındı (ünler +5 ... +10). Hanedan puanı 1493 (T26'da).
