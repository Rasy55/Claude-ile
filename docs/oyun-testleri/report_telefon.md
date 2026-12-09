# Oyuncu raporu: Kervan ve Kılıç, telefon, Saray çocuğu (Lord Aslan)

## Son durum (~56 tur, Sonbahar 1325)
- Unvan: Lord (Blackwater, 1 şehir, 610/610 nüfus). Ün 35 -> 268. Altın ~2.900 (harcanamadan birikti). İstikrar %72.
- Divan: Kral Isolde'in daveti ile Hazinedar (3 oy). Taht hakkı kazandım (Hanedan: "meclis seni seçebilir"). Kral görüşü 62+ (başta 30, ölüm/değişimle 17'ye düştü). Güvenilirlik sabit 60.
- Yapılanlar: kral, Oswin vb. hediyeler; sır satın alıp Matilda'yı şantajla "üç iyilik"; borç verme (Avice faizle geri ödedi +130 x2); vergi imtiyazı önergem 6-3 kabul; asker yükümlülüğünü azaltma önergem 8-0; Edric için kraliyetle evlilik (ün +30); Turnuva Meydanı, Nehir Limanı, Kütüphane; 3 şenlik/turnuva.
- Kaybettiklerim: Avice davası (%66 -> kaybettim, sonra 90 altınla hâkim), 2 savaşı kaybeden tarafta kaldım (kuşatılmadım, "geri çekil" yetti), Kont için 2. şehir yok.

## İlk 10 dakika
- Öğretici "İlk adımlar" görev listesi iyi ve ödüllü; kâhya raporu faydalı. Ama üst bardaki ikonlu sayılar etiketsiz (hangi sayı yiyecek/odun/taş belli değil), ilk tur hedef belirsiz ("Kont: ün 150 ve 2 şehir" ancak Hanedan sekmesinde).
- Kâhya çelişkili: "Yiyecek -2/tur ~60 tur yeter" ile Halk sekmesi "iki turdan az yetiyor" ve üst bar -17. Oto-sat buğday + Bira Evi ekmeği 0'a düşürdü, uyarı çıkmadı.
- Hediye 50 altın = +17 görüş: ilk keşif harika ve ucuz.

## Telefon deneyimi
- Genel düzen kullanılabilir: sticky üst bar, sekme düğmeleri büyük, pazar tablosu 390 px'e sığıyor (shots_8813/market1.png), ayrıntılar okunuyor. "Otomatik" sütun başlığı kesik.
- Sekme paneli kâhya raporunun altında; sekmeye girince çok kaydırmak gerek (shots_8813/vote1.png, dip1.png). Diplomasi sekmesi tek devasa sayfa (lord listesi en altta, 3000+ px); lord açılınca iç içe uzuyor.
- Harita: yarım genişlikte, kenarlar kesik, etiketler üst üste (shots_8813/han1.png). Bina kurmak için Yapılar listesi daha pratik ama "İnşa et" düğmeleri bina adı olmadan sıralı, ikinci bina eklenince liste kayıyor (yanlış bina kurdum: 2. Bira Evi).
- Pazar: Sat/Al fiyat düğmeleri hangisi ne belirsiz; tek dokunuş 10 birim, 120 birim için 12 dokunuş. Üst bar altını dokunuştan sonra hemen güncellemiyor (Tamam'a dek eski değer).
- Dokunma hedefleri genelde yeterli; Hanedan/sekme düğmeleri OK, onay kutuları küçük.

## Saray / diplomasi
- En güçlü yön: divan oylaması (açık oy sayısı, lobi %, rüşvet/bağış maliyeti, sonuç tablosu) ve sonuçlar hissediliyor: önergelerim geçti/geçmedi, kral görüşü hediyelerle hızla arttı, koltuk daveti geldi. Saray haberleri, sır/şantaj, borç ve kral lütfu olayları ilgi çekici.
- Sorunlar: lobi "İkna et" rakibi Evet'e çevirebiliyor (açıklama yok); oylama bildirimi sadece tur raporunda, bakmazsan geçiyor; koltuk iste düğmeleri uzun süre kayboldu, neden yazmıyor; barış tavsiyesi Ordu sekmesinde; evlilik düğmesi Hanedan'da değil lord panelinde; kral Isolde 26 yaşında "evlenebilir çocuğu Henry (24)" mantık hatası; lordlar çok hızlı ölüp değişiyor (4 lord tek turda) ve ilişkiler boşa gidiyor.
- Metin miktarı fazla ama taranabilir; "Hatırladıkları" listesi çok iyi.

## Hedef hissi
- Orta: Kont/Dük/Kral yolu Hanedan'da var ama 2. şehir koşulu savaşsız yoldan nasıl sağlanır bilinmiyor; saray yolu (naiplik/tahta seçilme) kısmen anlatılıyor. Altın birikip hedefe çevrilemedi.

## Hatalar
- /errors: boş.
- Yangında "Yeniden inşa et" taş 0 iken pasif; pazardan taş alımı pahalıya patladı (12 alım 167 altın).
- Olay penceresi Tamam + Turu bitir zinciri bazen 2 mevsim atlatıyor (Kış->Yaz gibi), hangi turun işlendiği belli değil.
- Üst bar anlık güncellenmiyor; kâhya yiyecek çelişkisi.

## Öncelikli 10 öneri
1. Üst bar ikonlarına etiket/uzun basma ipucu; yiyecek/odun ayrımı net olsun.
2. Kâhya, Halk ve üst bar yiyecek bilgisini tek kaynaktan hesapla; oto-sat uyarısı (zincirde kullanılan mal).
3. Diplomasi sekmesini bölümlere ayır (Kral/Divan/Lordlar) ve lordları üste al; harita/sekme ilk dokunuşta paneli ekrana kaydır.
4. Divan önergesi için üst barda rozet/bildirim; oylama süresi (2 tur) tutarlı olsun.
5. "Koltuk iste" ve "evlilik" kullanılabilirlik koşullarını açıkça göster (neden pasif).
6. İkna/lobi sonucunu göster (neden Evet'e kaydı).
7. Altın harcama yolları: ün/saray için daha çok sink (hediye serisi, Katedral şartı net, taş fiyatı düzgün).
8. Bina listesi "İnşa et" düğmelerine bina adı; kayma sorunu.
9. Pazar: +/- sayısal 10/50 birim hızlı düğmeler, Sat/Al başlıkları.
10. Lord ölümlerinde ilişki miras/haber; Kral-çocuk yaş tutarsızlığı; yenilik: barış tavsiyesini Diplomasi'ye de koy.
