# Oyun Testi Raporu: Sürgün Varis (Orta) / Tüccar soyundan (telefon 390x844)

## 1. İlerleme ve sonuç
- 55 tur oynandı (İlkbahar 1312 -> Sonbahar 1325). Hata: JS /errors boş kaldı (her ~10 turda kontrol edildi).
- Ekonomi: Başlangıç 420 altın, temel gelir +16/tur. Nehir Limanı ~tur 14'te, Kral Yolu, Lonca Salonu, Turnuva, Kütüphane, Su Kemeri yapıldı. Tur ~25'te 3000, tur 55'te 7585 altın.
- Hanedan hırsı "Tüccar Prensi" 3 aşama ve **Hanedan Zaferi** ~tur 39'da (Sonbahar 1321, puan 1673) alındı; oyun devam ediyor. Başarımlar: Kervanbaşı, Altın dağı, Deniz aslanı, Mimar, Halkın sevgilisi, Kalabalık.
- Taht/5 şehir hedefi BAŞARISIZ: Kral Harold ~tur 13'te öldü, ün ~146 olduğu için meclis Henry'yi seçti (kaçırdım; o sırada kendi script hatamdan ~7 tur istemeden geçti, kısmen benim hatam). 2. şehir yolu kapalı kaldı: "Tımarını satın al" (1950-2700 altın) 4000+ altın ve görüş 41 iken bile hep pasif, sebep yazmıyor. Savaş: Khanmoor ordusu 256 vs benim 170 (80 paralı = 760 altın harcadım, bakım -64/tur), sebepsiz savaş -15 güvenilirlik -10 ün -> vazgeçtim, para boşa gitti.

## 2. Eğlenceli mi, adil mi?
- İlk 15 tur gerginlik iyi (yiyecek -17/tur, odun darlığı, yangın, veba). Ama tüccar ile hızla "kırılıyor": pazar arbitrajı (en ucuz şehirden al, en pahalıya sat, mesafe maliyeti yok, kapasite 120-270 birim/tur) tek başına tur başına +100..+540 altın veriyor. Temel gelir +20..+69 iken. Bu "Sürgün/Orta" için fazla kolay; zorluk sadece taht tarafında (ve orası da çözümsüz hissettiriyor).
- Sürgün hissi zayıf: eski kralın "12 tur sonra saldırabilir" tehdidi hiç gerçekleşmedi, kral öldü, düşman yok.

## 3. Deniz ticareti (gerçek sayılar)
Panel: 1 gemi (sonra "x/2 gemi" göründü), yük seç (stoktaki mallar), 20/40/60, Güney (3 tur, x1,25-1,6, risk %12) / Doğu (5 tur, x1,45-2,05, risk %20); refakat: Güney %4, Doğu %7; maliyet yüke göre 48-66 altın.

| # | Yük | Rota | Refakat | Sonuç |
|---|-----|------|---------|-------|
| 1 | 60 taş | Güney | yok | 239 altın (x1,3); pazar tahmini ~180: +59 |
| 2 | 60 yün | Doğu | yok | KORSAN: 128 altın (tahmin 261-369, pazar ~180) |
| 3 | 60 yün | Güney | 66 | 268 (x1,5) - 66 = 202 (pazar ~180): +22 |
| 4 | 30 şarap | Doğu | 48 | 517 (x1,9) - 48 = 469 |
| 5 | 60 şarap (pazarda ~330'a aldım) | Doğu | 66 | 988 (x1,8): net ~+590 |
| 6 | 60 şarap | Doğu | yok | 951 (x1,8): net ~+620 |
| 7 | 60 ekmek | Güney | yok | KORSAN: 172 (tahmin 300-384, pazar ~240) |

Değerlendirme:
- Ucuz mallarda (taş, yün, ekmek) deniz yolu neredeyse anlamsız: 3-5 tur bağlı, +20..+60 altın, korsanda zarar. Yüksek değerli mal (şarap, kumaş) belirgin kâr: şarabı pazardan ~5,5'e alıp denizde ~16/br satmak = ~+600/sefer (5 tur). Yani değerli iş "pazardan al + gemiyle sat" ve kervan kapasitesini kullanmaz (sadece alım için 60 birim).
- Ama gemi 1 tane ve 5 tur sürüyor: ~120 altın/tur. Pazar arbitrajı (kapasite 270) çoğu turda daha çok (+100..+540) ve riski yok. Deniz ticareti ana gelir olmak yerine ek bir şey; arbitraj zaten onu gölgeliyor.
- Risk adil mi? Belirtilen %12/%20 ama refakatsiz 4 seferin 2'si korsana düştü (%50, küçük örnek), refakatli 3/3 sorunsuz. Kayıp büyük (~%40-70 değer), ama kısmi kurtarma var. "kazandın" ifadesi zarar için yanıltıcı. Refakat Güney'de ucuz malda değmez (66 > beklenen 0,08*değer), Doğu'da yüksek malda değer.
- Yan etki: liman sonrası "Limandan gelen bir gemiyle veba" olayı 2 kez geldi (hekim 100 altın). İyi tematik ama deniz ticareti kârını azaltıyor; Su Kemeri riski yarıya indiriyor, yine de oldu.

## 4. Hatalar (adımlarla)
1. **Nehir Limanı iki kez ödendi**: İlkbahar 1312'de 332 altınla Yapılar > Büyük projeler > Nehir Limanı'na bastım: 300 altın + 150 odun gitti, Günlük "Büyük proje tamamlandı: Nehir Limanı" yazdı, ama kart hâlâ "İnşa et" (maliyetli) gösterdi, Pazar > Deniz ticareti "önce Nehir Limanı kur" dedi, kapasite 120 (+20 olmadı). Yaz 1315'te tekrar 300+150 verince kart "Tamamlandı" oldu ve panel açıldı. Yani ilk ödeme kayıp. (Paralelde aynı dizinde başka test oturumunun script'leri çalışıyordu; olasılıkla ilgisiz ama tekrar denenmeli.)
2. Yük miktarı: Şarap stoku 40 iken "40" seçip gönderince "Şarap x30" gitti; refakat ücreti 40'a göre hesaplanmıştı (48).
3. Deniz paneli tahmini "pazarda bugün ~270" taban fiyattan; stoktan çok miktar seçilse bile (60, stok 32) tahmin 60'a göre gösteriliyor.
4. "Tımarını satın al" pasif ve nedeni yok.
5. Rapor/olay metni tutarsız: Başlangıç günlüğü "Kral Harold senin efendin" diyor, Diplomasi "Bağımsızsın" diyor.
6. Yangın "Kaderine bırak" kiliseyi seviye 0'a düşürdü: Kilise tamamen yok oldu (sonra "Kilise: inşa" gerekti). Olay modalında odun alınamadığı için "Yeniden inşa et" pasif kaldı (odun 6).
7. Depo: stok 400 görünürken "Depo sınırı 250" yazıyor ve "mal çürüdü" uyarıları sürüyor; Ambar kurmak gerek ama hiçbir ipucu önceden yok.
8. Pazar > "10 Pazar Yeri: inşa et" ikinci pazar binası kurdu (istenmeden, ben basmıştım) - normal ama ikinci Pazar Yeri'nin faydası/uyarısı yok.

## 5. Telefon (390x844) yerleşimi
- BAŞLANGIÇ EKRANI: senaryo kartlarının açıklama metni çok dar bir sütuna sıkışıyor ("Kimseye / bağlı / değilsin / ve..." kelime kelime alt alta), kart çok uzuyor (shots_8822/start.png). Kesin düzeltilmeli.
- Deniz paneli (shots_8822/sea_panel2.png, sea_transit.png) temiz ve okunur; düğmeler yeterince büyük. Sorun: panel Pazar sekmesinin en altında, 13 satırlık tablonun altında; gemiyi göndermek için çok kaydırma gerek. Üst çubuk sabit kalıyor iyi.
- Her diplomasi eylemi (hediye) ayrı "Tamam" modalı açıyor; 6 hediye = 12 dokunuş.
- Tur raporu üst katman olarak kalıyor, bazen etkileşimi kesiyor (rapor açıkken kontroller yine çalışıyor, kafa karıştırıcı).

## 6. Kafa karıştıran metinler
- "Kervan kapasitesi bu tur: 120/140": kalan mı toplam mı belli değil. Alım ve satım ikisi de kapasite yiyor, anlatılmıyor.
- Deniz paneli: "x1.25-1.6" neye göre çarpan (taban fiyat mı, o günkü mü) belirsiz; "pazarda bugün ~" sapıtıyor (bkz. 3).
- Hırs aşamaları: "Pazar seviyeleri 2/3" - hangi bina sayılıyor belli değil (2. Pazar Yeri kurunca saydı).
- Üst çubuktaki 9 sayı etiketsiz (altın, gelir, yiyecek, ... hangisi odun/taş?) ben yanlış okudum.

## 7. Denge sorunları
- Pazar arbitrajı: tek turda Kumaş al 5,7 / sat 19,9 (x3,5), Bira, Tuz, Şarap benzeri; 60 kumaş al/sat = +471 altın. Fiyatlar savaş/kıtlık haberleriyle uçup uzun süre kalıyor. Gelir +20 iken 3000 altın birkaç turda. Altın 7585 harcanamadan birikti: harcama kalemleri (5 şehir, taht) kilitli ya da pasif.
- Taht: kral ölünce ün eşiği saklı; kullanıcı önceden bilemiyor ("daha çok ün topla" sonradan söyleniyor).
- Silah satışı: 30 silah satıp ordu kuramaz hale geldim; silah ordu için gerekli olduğu uyarılmıyor.
- Paralı asker: 760 altın / 8 tur, bakım -64/tur: çok pahalı, savaşa dönüşmüyor.

## 8. Öncelikli 5 düzeltme
1. Nehir Limanı (ve tüm büyük proje) durumunun kaydedilmemesi/çifte tahsilat hatasını araştır; "Tamamlandı" ile günlük tutarlı olsun.
2. "Tımarını satın al" neden pasif ise nedenini yaz (görüş/rütbe/şart); şehir sayısı 5'e giden en az bir güvenilir yol (satın alma ya da düşük riskli fetih) aç ve ödeme gücü olan oyuncuya anlamlı olsun.
3. Pazar arbitrajını sınırla (fiyat farkı üst sınırı, mesafe/nakliye maliyeti, ya da alım-satım slippage artır): tek başına tüm ekonomiyi çözüyor. Sonra deniz ticareti (şarap/kumaş) cazip kalır; gemi sayısı/hızı ve ucuz mal çarpanları gözden geçirilsin.
4. Telefon başlangıç ekranında senaryo kartı metin genişliğini düzelt; Deniz ticareti paneline Pazar tablosunun üstünden kısayol/sabit başlık ekle.
5. Deniz paneli doğruluğu: miktar stoğa kırp ve göster, tahmini gerçek yerel fiyata göre hesapla, korsan sonucunu "zarar" olarak göster, refakat getirisini (beklenen değer) belirt; liman veba bağlantısını önceden uyar.
