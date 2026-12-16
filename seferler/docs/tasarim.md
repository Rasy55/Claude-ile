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

## Arazi ve planlar (0.2)
Oyuncu her birliği tek tek yönetmek zorunda değil: bir **savaş planı** seçer, emir vermediği birlikler plana göre hareket eder. İstediği birliğe elle emir verince o birlik plandan çıkar. Arazi plana anlam katar: Pusu planı korular olmadan çalışmaz, Hilal'de merkezin geri çekilmesi düşmanı korulara ve kanatlara doğru çeker.

| Savaş | Arazi | Önerilen plan |
|---|---|---|
| Rey | İki geçitli dere, iki yanda bataklık, batıda pusu koruluğu, kuzeyde koru ve tepeler | Hilal |
| Ani | Vadiler, sur, ortada okçu tepesi, batıda bahçe (pusu yeri), bataklık | Genel hücum |
| Ahlat | Göl, göl kıyısında bataklık, iki pusu koruluğu, tepeler | Pusu |
| Malazgirt | Geniş ova; yanlarda tepeler ve iki pusu koruluğu, bataklık | Hilal |

## Son denge ölçümü (`node tools/denge.js`, Malazgirt 6, diğerleri 4 tohum)
Kazanma sayıları. "plan:X" hiç elle emir vermeden yalnız o planla oynar.

| Tarz | Rey | Ani | Ahlat | Malazgirt |
|---|---|---|---|---|
| pasif | 0/4 | 0/4 (süre) | 0/4 | 0/6 |
| saf (hepsi saldırsın) | 3/4 | 4/4 | 0/4 | 0/6 |
| taktik (elle) | 1/4 | 4/4 | 4/4 | 5/6 |
| plan: Savunma hattı | 1/4 | 0/4 | 4/4 | 1/6 |
| plan: Yıpratma | 0/4 | 0/4 | 4/4 | 6/6 |
| plan: Hilal | 4/4 | 0/4 | 4/4 | 4/6 |
| plan: Pusu | 0/4 | 0/4 | 4/4 | 5/6 |
| plan: Genel hücum | 4/4 | 4/4 | 4/4 | 5/6 |

Okuma: Rey'de düşman çoğunlukla atlı okçu, beklemek kaybettirir; Hilal ya da kararlı hücum kazanır. Ani kuşatmasında yalnız sura yüklenen (Genel hücum ya da elle) kazanır; diğer planlarda savaş kilitlenir. Ahlat öğretici savaş, her plan kazanır. Malazgirt'te durağan savunma ve körü körüne saldırı kaybeder, hareketli planlar kazanır. Genel hücum planı, saf saldırıdan çok daha iyi; çünkü atlılar çarpışan düşmanı yandan vurur ve Sultan geride kalır.
Botlar insan değildir; gerçek oyuncu testi henüz yapılmadı.

## Yol haritası
1. **Sefer seçimi ekranı** ve ikinci komutan. Adaylar: Fatih Sultan Mehmed (Rumeli Hisarı → İstanbul kuşatması → Otlukbeli), Büyük İskender (Granikos → İssos → Gaugamela), Hannibal (Alpler → Trebia → Cannae → Zama).
2. `SEFER` ve `SAVAS` verisini sefer başına ayrı nesneye taşı (`SEFERLER=[…]`); harita sınırları ve şehirler de sefere bağlı olsun.
3. Yeni mekanikler gerektikçe: deniz (Fatih: gemilerin karadan yürütülmesi), fil (Hannibal; Timur'un fillerini ormanda saklaması gibi pusu kullanımı hazır), yol ve köprü.
4. Plan seçeneklerini genişletmek: birliği bir plan rolüne elle atamak (ör. "yem", "pusucu"), düşmanın da plan kullanması.
5. Gerçek oyuncu testi; özellikle telefonda birlik seçme ve sahte kaçışın anlaşılırlığı.
6. İsteğe bağlı: İngilizce dil seçeneği.
