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

## Öğretme ilkeleri
- **Yaparak öğret, her seferinde tek şey.** Yeni bir eylem önce tek başına ve hatanın bedelsiz olduğu yerde çıksın. Sonra hafif bir baskı altında istensin, en son bilinenlerle birleştirilsin (tanıt → sına → çevir). Aynı anda iki yeni şey öğretme.
- **İpucu yerinde ve kısa olsun:** ilgili düğmenin yanında tek satır. İpucu, oyuncu işi yapınca kaybolsun (süre dolunca değil). Oyuncu takılırsa, yani birkaç tur ilerleme olmazsa, geri gelsin.
- **İlk başarısızlıklar yumuşak olsun ve kendini açıklasın:**
  - İlk kayıplar az bir şeye mal olsun.
  - Kötü sonuç penceresi nedeni ve tek bir ipucunu söylesin: "Yiyecek bitti: değirmen ya da balıkçı kur, ya da Pazar'dan ekmek al."
- **Yeni şey ilk karşılaşıldığında öğretilsin.** Bu yalnız oyunun başında değil, sonra da geçerli: ilk savaş, ilk kuşatma, ilk divan toplantısı ve bağımsızlık her biri kısa bir ilk-kez kartıyla gelsin. Hepsi başta anlatılmaz.
- **Bir kez göster, istenince yeniden göster:**
  - İlk-kez kartları oyuncu başına bir kez çıksın (`kh_tips` gibi kayıttan ayrı bir anahtarda).
  - Geri dönen oyuncu bunları atlayabilsin.
  - Yardım ("?") sayfası her zaman ulaşılabilir olsun.
- **Başlangıçtan oyuna iki dokunuş:** başlangıç ekranında ayar yığını olmasın. Ad ve köken için varsayılanlar hazır olsun, "Başla" hemen çalışsın.

## Temiz profil denetimi
`localStorage` temizlenmiş bir tarayıcıyla başla (`tools/tests/ogretici.js` kalıbı). Şunları doğrula:
- Gerçek kontrole saniyeler içinde ulaşılıyor.
- Her ilk-kez ipucu **tam bir kez** çıkıyor; ikinci açılışta tekrar etmiyor.
- Hiçbir ipucu, ilgili sekme açılmadan çıkmıyor.

## Eşikler (gerçek ya da yapay zekâ oyuncu gözlemi için)

| Ölçüt | Sağlıklı | Uyarı | Kritik |
|---|---|---|---|
| İlk anlamlı eyleme kadar geçen süre | <15 sn | 15–30 sn | >30 sn |
| İlk "anladım" anı | <90 sn | 90–180 sn | yok |
| Öğretici tamamlanma (12 tur) | >%80 | %60–80 | <%60 |
| 10 dakikada yardım ya da "ne yapacağım" anı | 0–1 | 2–3 | 4+ |
| Oyuncunun keşfettiği sekme oranı (10 dk) | >%60 | %40–60 | <%40 |

Bu eşikler başlangıç tahminleridir; gerçek oyuncu verisiyle güncelle.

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

*Esinlenilen kaynaklar: Xyloforge game-detail-bar §9e (oyuncuya öğretme), gstack-game `/playtest` ölçüt eşikleri. İkisi de MIT. Bkz. `.claude/skills/KAYNAKLAR.md`.*
