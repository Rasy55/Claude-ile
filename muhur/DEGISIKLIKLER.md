# Değişiklikler

## 0.11.0 — HD-2D görüntü
- **3B gibi 2B:** piksel çizimler kalır; her sprite ve zemin için koddan yüzey yönü (normal) haritası üretilir, WebGL2 ile gerçek zamanlı ışıklandırılır. Güneş yan taraftan vurur, karakterler ve evler hacimli görünür; meşaleler, kamp ateşi, mermiler, büyüler, uyarı alanları ve ruhlar çevresini yönüyle aydınlatır, parlak yüzeylerde yansıma parlar.
- Güneş gölgeleri (nesne ve karakterlerin uzun, eğik gölgesi), sürüklenen bulut gölgeleri, dalgalanan ve kıyıyı yansıtan su, kendinden ışıklı lav.
- Son işlem: parıltı (bloom), alan derinliği (ekranın üst ve alt şeridi bulanık, minyatür etkisi), bölgeye göre renk ayarı ve uzak pus, ormanda ışık huzmeleri, vinyet, ince gren, canın azalınca kenarlarda kızıl nabız.
- Kamera piksel altı akıcılıkla kayar. Ağaçlar, çalılar ve yeni ot tutamları rüzgârda salınır; otlar oyuncu geçerken eğilir. Vuruş alan karakter ezilir, saldıran öne atılır, yürürken hafifçe yaylanır.
- Ayarlar'a **Grafik** seçeneği: Yüksek (HD-2D), Orta (ışık ve gölge, son işlem yok), Klasik (eski çizim). Kareler uzun süre 26 ms'yi aşarsa oyun kendiliğinden bir alt kaliteye iner. WebGL2 yoksa Klasik çalışır.
- Hareket etmeyen nesnelerin gölgeleri harita yüklenirken zemine bir kez çizilir; ağaç salınımı önbellekli karelerle yapılır; yeni sprite'ların normal haritası kare başına ~1.5 ms bütçeyle arka planda üretilir.
- Ölçüm (yoğun sahne, 525 parçacık, işlemci 4 kat yavaş, tuval boşaltma dahil): çizimin işlemci payı Klasik ~10–14 ms, Yüksek ~13–14 ms; GPU'ya komut gönderme ayrıca ~3–4 ms. Ölçümler bu makinede gürültülü. GPU'nun kendi süresi başsız tarayıcıda ölçülemedi (GPU yazılımla taklit ediliyor); gerçek telefonda denenmedi.

## 0.10.0 — Telefon oynanışı ve savaş efektleri
- **Telefon:** mobil aksiyon RPG düzeni. Solda dokunulan yerde beliren çubuk (dokunup bırakmak yine dokunuş sayılır), sağda büyük Saldırı düğmesi ve çevresinde yetenek yayı, iksir ve hedef düğmeleri. Saldırı basılı tutulunca en yakın düşmanı seçer, yanına gider, vurur. Menzil dışındaki yetenek önce yaklaştırır. Yere dokun: yol bularak oraya yürü; kişiye dokun: gidip konuş. Yakında bir şey varsa "Konuş / Gir / Kullan" düğmesi belirir. Uzun bas: yetenek açıklaması. Sıkı HUD, ☰ menü, titreşim, dokunmatik ipuçları, dikey ekranda yan çevirme önerisi.
- **Savaş hissi:** savuruş yayları, kritik ve öldürmede vuruş durması, düşman geri tepmesi, ağır saldırı hazırlarken kızıl nabız, ölen yaratığın kendi piksellerine dağılması, şok halkaları, patlama ve büyü ışıkları (karanlıkta da gündüz de), zemin yanıkları, hücum ve ışınlanma art görüntüleri, akan kesik çizgili uyarı alanları, meteor gölgesi, Arınma rünleri, altın ve ganimetin oyuncuya uçması, nadir eşyada ışık sütunu, seviye atlamada ışık sütunu, boss girişinde sinema şeritleri, ağır çekim ve isim kartı, evre geçişinde flaş.
- Ölçüm: yoğun sahnede (525 parçacık) 4 kat yavaşlatılmış işlemcide kare başına 7.4 ms (bütçe 16). Bot üç sınıftan biriyle oyunu yine baştan sona bitirdi.

## 0.9.0 — İlk oynanabilir sürüm
- 3 sınıf (Savaşçı, Büyücü, Işık Muhafızı), 24 yetenek, 24 yetenek seçimi.
- 5 bölge, 40 görev, 18 NPC, 5 zindan ve mekanikli 5 boss; 1–20 seviye.
- Kodla çizilen piksel sanat, ışık/karanlık, parçacıklar, Web Audio ses ve müzik, otomatik kayıt, dokunmatik çubuk.
- Test botu ile üç sınıf oyunu baştan sona bitirdi; boss ve düşman dengesi ölçümle ayarlandı (`docs/tasarim.md`).
