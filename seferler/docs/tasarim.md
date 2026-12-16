# Komutanın Yolu: tasarım notu

## Fikir
Oyuncu tarihi bir komutanın yerine geçer. Her bölüm aynı döngüyle akar:
1. **Hikâye sayfaları**: dönemin durumu, kısa ve sade.
2. **Kararlar**: 2–3 seçenek. Seçenek etkileri (şöhret, hazine, moral, bağlılık) ve savaşa yansıyan bayraklar baştan görünür. Seçimden sonra "Tarihte" kutusu gerçekte ne olduğunu söyler.
3. **Savaş**: oyuncunun yönettiği, durdurulabilir gerçek zamanlı 2D savaş. Önce diziliş, sonra savaş.
4. **Sonuç**: kayıplar, süre ve "Tarihte" kutusu.

Sefer sonunda iki puan: **tarihe uygunluk** (aynı kararların oranı) ve **komutanlık** (ortalama kayıp).

## Neden böyle
- Öğretici ama oyun: "Tarihte" kutusu kararın ardından gelir, öncesinde değil. Oyuncu önce kendi aklıyla seçer.
- Savaşlar o komutanın gerçek taktiğini öğretir: Alparslan'da bozkır taktiği (taciz, sahte kaçış, düzeni bozulana hücum). Malazgirt'te doğrudan çarpışan kaybeder.
- Kararlar savaşı değiştirir; böylece hikâye ile savaş tek bir oyun olur.
- Telefon önce: dikey 600×900 savaş alanı, büyük düğmeler, dokun-seç-dokun-emir, durdurup emir verme.

## Kararların savaşa etkileri (Alparslan)
| Karar | Etki |
|---|---|
| Rey: emirlere mektup | Kutalmış'a fazladan Türkmen birliği |
| Rey: gulam çoğalt / piyade derenin önünde | Fazladan gulam / piyadenin yeri |
| Ani: mancınık / abluka / hücum | 3. mancınık / savunanların morali −30 / ordu morali +10 |
| Halep: geç dön | Bizans'a fazladan katafrakt, moral −5 |
| Halep: bütün ordu | Malazgirt'te gönüllü piyade |
| Ahlat zaferi | Basilakes esir: Bizans morali −10 |
| Malazgirt: baskın | Bizans morali −8 |
| Malazgirt: Uz elçisi | 40. saniyede Uz atlıları saf değiştirir |
| Bağlılık ≥10 / Hazine ≥30 | Türkmen beyleri / paralı gulamlar katılır |
| Malazgirt sonucu | Romanos esir mi kaçtı mı: 5. bölümün ilk sayfası değişir |

Malazgirt'te 130. saniyede "akşam" olur: Bizans geri çekilmeye başlar, 136. saniyede Andronikos'un yedekleri alanı terk eder. Bizans'ın çoğu düzenli çekilip kurtulursa savaş kazanılmış sayılmaz.

## Son denge ölçümü (6 tohum, `node tools/denge.js 6`)
| Savaş | Pasif | Saf | Taktik |
|---|---|---|---|
| Rey | 0/6 | 5/6 | 3/6 |
| Ani | 0/6 (süre doldu) | 6/6 | 6/6 |
| Ahlat | 0/6 | 2/6 | 6/6 |
| Malazgirt | 0/6 | 0/6 | 4/6 (2'sinde Romanos kaçtı) |

Notlar: Rey'de kararlı tek hamle (saf) taktik bottan iyi; bu ilk savaş için kabul edildi. Botlar insan değildir; gerçek oyuncu testi henüz yapılmadı.

## Yol haritası
1. **Sefer seçimi ekranı** ve ikinci komutan. Adaylar: Fatih Sultan Mehmed (Rumeli Hisarı → İstanbul kuşatması → Otlukbeli), Büyük İskender (Granikos → İssos → Gaugamela), Hannibal (Alpler → Trebia → Cannae → Zama).
2. `SEFER` ve `SAVAS` verisini sefer başına ayrı nesneye taşı (`SEFERLER=[…]`); harita sınırları ve şehirler de sefere bağlı olsun.
3. Yeni mekanikler gerektikçe: deniz (Fatih: gemilerin karadan yürütülmesi), fil (Hannibal), arazi yüksekliği.
4. Gerçek oyuncu testi; özellikle telefonda birlik seçme ve sahte kaçışın anlaşılırlığı.
5. İsteğe bağlı: İngilizce dil seçeneği.
