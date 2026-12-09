---
name: performans
description: Kervan ve Kılıç'ın hızını ve boyutunu denetler. Dosya boyutu sınırı, şehir ve harita çiziminin süresi, SVG öğe sayısı, tur sonu süresi, telefonda takılma ve bellek bu becerinin konusudur. Kullanıcı "yavaş", "kasıyor", "takılıyor", "telefonda ağır", "donuyor", "dosya büyüdü", "pil" dediğinde; büyük bir görsel, sahne ya da her tur çalışan bir döngü eklendiğinde ve yayın öncesinde kullan.
---

# Performans

Oyun tek dosyadır ve telefonda da oynanır. Her yeni SVG çizimi, her tur döngüsü ve her canlandırma birikir. Bu beceri sınırları sayıyla tutar.

## Bütçeler
Değerler 2026-12'deki ölçümlerdir. Bütçe aşılırsa ya düzelt ya da kullanıcıyla konuşup bütçeyi bilerek yükselt.

| Ölçüm | Şu an | Bütçe |
|---|---|---|
| `index.html` boyutu | ~612 KB | 800 KB |
| Şehir çizimi, CPU ×4 yavaşlatmayla (`city2`) | ~70 ms | 120 ms |
| Harita ilk çizimi, CPU ×4 (`world`) | ~240 ms | 350 ms |
| Harita yeniden çizimi (`world2`) | ~50 ms | 100 ms |
| Diplomasi ve yapılar paneli (`dip`, `yapi`) | 130–145 ms | 200 ms |
| Şehir sahnesindeki öğe sayısı (`nodesCity`) | ~1160 | 1800 |
| Telefonda yatay taşma (`scrollWidth`) | 390 | ekran genişliği (390) |
| Tur sonu (120. turda, normal CPU) | ölçülmedi | 300 ms |
| Tepki: tıklamadan ilk görünür değişikliğe (CPU ×4) | ölçülmedi | 100 ms (ideal <50) |
| İlk ekran: sayfa açılışından başlangıç ekranına | ölçülmedi | 1 sn |

## Ölçüm
- `node tools/tests/performans-telefon.js`: ilk satırda `perf x4 cpu {...}` çizim sürelerini ve öğe sayısını, ardından telefondaki taşmayı yazar.
- **Dosya boyutu:** `ls -l index.html`. Hangi parçanın büyüdüğünü görmek için:
  ```bash
  wc -c src/* | sort -n
  ```
  Simgeler için `icons_subset.json`'a bak.
- **Tur sonu süresi:** Playwright'ta `__S.endTurn()` öncesinde ve sonrasında `performance.now()`; pencereler otomatik tıklanarak ölçülür. Geç oyun için `tools/kayitlar/s1.2-gec.json` kaydıyla ölç.
- **Önce/sonra:** değişiklikten önceki derlemeyi `tools/out/once.html` olarak sakla ve iki derlemede `GAME=` ile aynı ölçümü al. Tek ölçüm gürültülüdür; 3 kez çalıştırıp ortanca değeri al.

## Sık nedenler ve çareler
- **SVG şişmesi:**
  - Koordinatlardaki uzun ondalıklar: `P()` ile 1 basamağa yuvarla.
  - Tekrarlanan desenler: `<pattern>` ya da `<use>` ile bir kez tanımla.
  - Görünmeyen ayrıntılar: küçük ölçekte çizme.
- **Her render'da her şeyi yeniden çizmek:** sahne değişmediyse önbellek kullan. Kalıp: `U._ck` (şehir) ve `U._wk` (harita) çizim anahtarları; yeni sahneler de bir anahtarla önbelleğe alınsın.
- **Sürekli animasyon:** görünmeyen görünümdeki `infinite` animasyonlar CPU yer. Görünüm değişince durdur. `filter` (bulanıklık) canlandırma telefonda çok pahalı.
- **Tur sonu döngüleri:** her tur bütün şehirler × bütün krallıklar gibi iç içe döngüler. Önceden hesaplanmış komşuluk (`hops`, `pathTo`) kullan, gereksiz `JSON` kopyalarından kaçın.
- **Kayıt boyutu:** `G.log` ve geçmiş dizileri sınırsız büyümesin. Eski girdileri kırp. `localStorage` sınırı yaklaşık 5 MB, üç yuva var.

## Ölçüm ilkeleri
- Önce ve sonra ölç, sayıyı raporla. "Daha hızlı hissettiriyor" bir sonuç değildir.
- En kötü durumu ölç: geç oyun kaydı (`s1.2-gec.json`), en kalabalık panel, savaş sahnesi, telefon ve CPU ×4.
- Tepki süresinin ölçümü için `oyun-hissi` becerisindeki betiğe bak.

## Yayın öncesi
1. `performans-telefon.js` sonuçlarını bütçe tablosuyla karşılaştır.
2. Bir bütçeyi aşan değişiklik varsa kullanıcıya önce/sonra sayılarıyla bildir.
3. Bu tablodaki "Şu an" sütununu güncelle.

*Esinlenilen kaynak: Xyloforge game-detail-bar §13–14 (telefonda ölçüm, önce/sonra sayılar), MIT. Bkz. `.claude/skills/KAYNAKLAR.md`.*
