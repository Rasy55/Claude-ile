---
name: ilk-on-dakika
description: Kervan ve Kılıç'ta yeni bir oyuncunun ilk 10 dakikasını (yaklaşık ilk 12 tur) ölçer ve iyileştirir. Başlangıç ekranı, senaryo seçimi, öğretici görev listesi (TUT), sekme ipuçları, ilk hedef, ilk ödül, ilk tehdit ve oyuncunun nerede takıldığı ya da sıkıldığı bu becerinin konusudur. Kullanıcı "yeni oyuncu", "öğretici", "tutorial", "başlangıç zor", "ne yapacağımı bilmiyorum", "oyuncu kaçıyor", "ilk izlenim", "karmaşık" dediğinde ya da yeni bir özellik ilk saatlerde görünecekse kullan.
---

# İlk on dakika

Oyuncuların çoğu bir oyunu ilk 10 dakikada bırakır. Bu sürede oyuncu üç şeyi anlamalı:
1. **Ne yapabilirim:** bina, pazar, ordu, divan.
2. **Neden yapayım:** bir hedef ve tehdit.
3. **İlk zaferim ne:** küçük ama hissedilir bir başarı.

## Mevcut yapı
- **Başlangıç ekranı:**
  - `showStart` (`polish.js`, `content.js` sarmalar): kayıt yuvaları, senaryolar (`SCEN`: nehir, sinir, surgun), köken seçimi (`BACK`), ad.
- **Öğretici görev listesi:**
  - `TUT` (`src/tut.js`): geliştir → kur → 3 tur → pazar → asker → hediye → şenlik/eser → nüfus 700.
  - Her adımın ödülü (`r`) ve sekmesi (`tab`) var.
  - Tamamlanan adımlar `G.flags.tutC`'de tutulur.
- **Sekme ipuçları:**
  - `tipSeen` / `tipClose` (`localStorage` `kh_tips`).
  - Her sekmenin ilk açılışında bir kez gösterilir.
- **İlk hedef ve hırslar:** `src/goals.js` (hırs seçimi, görevler). "İlk aylar geride kaldı" mesajı.
- **İlk tehdit:** ilk savaş 10. turdan sonra (`aiRealms`, `G.flags.firstWar`). Senaryoya göre değişir (sinir'de savaş baştan var).
- **Test:** `tools/tests/ogretici.js`.

## Ölçüm: "ilk on dakika" huni testi
`oyun-testi` becerisindeki **Yeni başlayan** oyuncu tipini şu ölçülebilir sorularla çalıştır. Her senaryo için ayrı bir oyuncu ve ilk 12 tur:

| Soru | Hedef |
|---|---|
| İlk anlamlı eylem (geliştir ya da kur) kaçıncı saniyede/hamlede? | ilk 3 hamle |
| Öğretici adımlarının kaçı 12 turda bitti? | ≥6/8 |
| Oyuncu kaç kez "ne yapacağımı bilmiyorum" dedi (notlarda)? | ≤1 |
| Pasif düğmeye basıp nedenini bulamadığı an sayısı | 0 |
| İlk açılır pencereler: kaçı anlaşıldı, kaçı rastgele tıklandı? | hepsi anlaşıldı |
| 12. turda oyuncunun hedefi ne (kendi cümlesiyle)? | somut bir hedef söyleyebilmeli |
| İlk kötü olay (kıtlık, savaş) geldiğinde ne yapacağını biliyor muydu? | evet |
| Sıkıldığı ya da bunaldığı an | yok |

Oyuncu notlarından bu tabloyu doldur ve `docs/oyun-testleri/ilk-on-dakika_<tarih>.md` olarak kaydet. Önceki ölçümle karşılaştır.

## Sık iyileştirmeler
- **Bilgi yükü:** ilk 3 turda yalnız Şehir ve Pazar önemli. Diğer sekmeler görünür ama ipuçları ilk açılışta çıksın; hepsi aynı anda değil.
- **Neden pasif:** her pasif düğmenin yanında kısa neden (`fiefWhy` kalıbı).
- **İlk ödül hızlı gelsin:** öğreticinin ilk adımı 1 dakikada bitmeli, ödülü görünür olmalı (`oyun-hissi` uçan sayı).
- **Tehdit önceden duyulsun:** ilk savaştan 2–3 tur önce bir söylenti ("Ironcrag sınırda asker topluyor") oyuncuya hazırlanma şansı verir.
- **Senaryo açıklamaları:** zorluğu açıkça söyle ("Sürgün: zor, deneyimli oyuncular için").
- **Pencere yağmuru yok:** ilk turlarda isteğe bağlı olayları kıs. Turda en çok 2 kuralı var; ilk 4 turda 1 daha iyidir.

## Değişiklikten sonra
1. `tools/tests/ogretici.js` ve `tam-oyun.js` geçmeli.
2. Yeni başlayan oyuncu testini yeniden çalıştır, huni tablosunu karşılaştır.
3. Telefonda ilk ekranı ve ilk 3 turu ekran görüntüsüyle kontrol et (`gorsel-dil`).
