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

## Planların savaş alanına uyumu (0.3)
- **Savaşa özel hat** (`planAyar.X.hatY`): planın ön hattı oraya kayar. Rey: Savunma dere kıyısında (515), Yıpratma 560, Hilal 590.
- **Hareketsizlik önleyici**: 18 sn (Malazgirt Savunma'da 25) hiç çarpışma ya da kayıp olmazsa plan 110 birim ileri kayar (en çok 440). Pusu'da yalnız yem birlikleri ileri çıkar.
- **Kuşatma aşaması** (her planda): mancınıklar surları menzile alır, piyade ok menzili dışında gediği bekler (Genel hücumda ya da 90. saniyeden sonra kapıya yüklenir), atlı okçular surdakileri vurur. Gedik açılınca herkes içeri girer; birlikler sağlam sura takılmadan en yakın gedikten geçer (elle emirde de).
- **Okçulara karşı**: ağır atlılar bizi okla eriten düşmana en çok 8 sn yüklenip istasyonuna döner.
- **Pusu sabrı** (`pusuSabir`): o saniyeden sonra kaybımız %10'u geçerse gizlenenler en yakın düşmana çıkar.
- **Zayıf plan uyarısı** (`zayifPlan`): plan seçicide nedeniyle gösterilir. Rey: Savunma, Pusu. Malazgirt: Savunma.

## Seferler, ara sahneler ve yeni mekanikler (0.4–0.7)
- Açılışta sefer seçimi; her sefer `src/seferler/<id>.js` içinde, kaydı ayrı anahtarda.
- Ara sahneler kodla çizilen hareketli resimlerdir (dış görsel yok), altyazılıdır, atlanabilir. "Hareketi azalt" açıksa durağan kareler ve "Devam" düğmesi çıkar.
- Yeni mekaniklerin her biri bir seferin tarihî olayından doğdu: top ve tüfek (İstanbul), takviye (Belgrad'da Hunyadi), araba siperi ve ordu çözülmesi (Otlukbeli), kar ve geçiş hedefi (Alpler), sis ve yürüyüş kolu (Trasimene), fil ve cirit (Zama), falanks, tırpanlı araba ve koridor (Gaugamela), deniz seti ve gemi çıkarması (Tyros), ateşli deve ve hendek (Delhi), saf değiştirme (Ankara).
- Tarihte yenilgi olan savaşlarda (Belgrad, Zama) "Tarihteki gibi çekil" ile sefer sürer.

## Son denge ölçümü (`node tools/denge.js 4`, 4 tohum)
Kazanma sayıları. "plan:X" hiç elle emir vermeden yalnız o planla oynar. Botlar savaşın `testS` bayraklarıyla oynar (çoğunlukla tarihî kararlar).

**Alparslan** (0.7'de yeniden ölçüldü; yeni mekaniklerden sonra 0.3 ile hemen hemen aynı)

| Tarz | Rey | Ani | Ahlat | Malazgirt |
|---|---|---|---|---|
| pasif | 0 | 0 (süre) | 0 | 0 |
| saf | 3 | 4 | 0 | 0 |
| taktik | 1 | 4 | 4 | 3 |
| Savunma | 0 | 4 | 4 | 1 |
| Yıpratma | 3 | 4 | 4 | 4 |
| Hilal | 4 | 4 | 4 | 4 |
| Pusu | 1 | 4 | 4 | 3 |
| Hücum | 4 | 4 | 4 | 4 |

**Fatih** · İstanbul: pasif 0, saf 1, taktik ve bütün planlar 4. Belgrad (tarihte yenilgi): saf 0; Savunma, Yıpratma ve Hilal 0; Pusu 1; Hücum ve taktik 4. Otlukbeli: araba siperiyle pasif dahil herkes 4 (bilinçli: siperin dersi bu); siper olmadan pasif 0, Savunma 4, Hücum 4.

**Hannibal** · Alpler: bütün planlar 4, pasif 0 (taktik botu geçiş hedefini bilmediği için süre doldurur). Trebia: pasif 0, saf 0, planlar 4 (Hücum 2). Trasimene: Hilal ve Hücum 4, Pusu 2 (Hücum önerilir). Cannae: Hilal 4, taktik 4, diğer planlar kaybeder, pasif 0, saf 1. Zama (tarihte yenilgi): taktik 2, Hücum 2, diğerleri 0.

**İskender**

| Tarz | Granikos | İssos | Tyros | Gaugamela |
|---|---|---|---|---|
| pasif | 0 | 0 | 0 | 1 |
| saf | 2 | 0 | 4 | 0 |
| taktik | 0 | 0 | 4 | 0 |
| Savunma | 4 | 4 | 4 | 4 |
| Yıpratma | 4 | 1 | 4 | 4 |
| Hilal | 4 | 0 | 4 | 4 |
| Pusu | 4 | 0 | 4 | 4 |
| Hücum | 4 | 2 | 4 | 4 |

Kararsız ölçüm: Tyros'ta set ve gemiler olmadan Hücum 0/4, saf 1/4 (kararlarla 4/4). İssos'ta sağ kanat kararı olmadan Savunma ve Hücum 2/4.

**Timur**

| Tarz | Delhi | Delhi kararsız | Ankara | Ankara kararsız |
|---|---|---|---|---|
| pasif | 0 | 0 | 1 | 0 |
| saf | 4 | 0 | 4 | 0 |
| taktik | 3 | 0 | – | 1 |
| Savunma | 4 | 0 | 4 | 4 |
| Hilal | 4 | 1 | 4 | 2 |
| Pusu | 4 | – | 4 | – |
| Hücum | 4 | 0 | – | 2 |

"Kararsız": hendek/develer (Delhi) ya da dolanma, su ve elçi (Ankara) olmadan. Ankara'da bütün tarihî kararlarla pasif bot 1/4'te sekiz dakika sonra kazanabiliyor; susuz ve dağılan bir orduya karşı bunu kabul ettik. "–" ölçülmedi.
Botlar insan değildir; gerçek oyuncu testi henüz yapılmadı.

## Sefer sistemleri (0.9) ve dört yeni sefer (0.10)
- Düşman planları ilk tasarımda bütün açık meydan savaşlarına açıktı. Ölçüm: düşmanın tarihte zaten saldırdığı savaşlarda (Malazgirt, Trebia, Gaugamela, Delhi, Ankara, Ahlat) "merkez", "kanat" ve "bekle" pasif botu kazandırıyordu (ör. Trebia merkez 4/4, Gaugamela bekle 4/4). Bu yüzden planlar yalnız düşman birliklerinin yarısından azının saldırgan olduğu savaşlarda açık: Rey, Otlukbeli, Granikos, İssos ve yenilerden uygun olanlar. İssos'ta "kanat" ile Savunma 1/4, Hilal 2/4, Hücum 3/4: izci raporu karşı planı değiştiriyor.
- Arsuf için `kol` yapay zekâsı yazıldı: `yuruyus` ilk okta dağılıp saldırıyordu, oysa Richard'ın kolu düzenini korudu.

**Yeni seferlerin ölçümü** (4 tohum, `testS` = tarihî kararlar)

| Savaş | pasif | saf | önerilen plan | not |
|---|---|---|---|---|
| Hıttin | 0 | 2 | Yıpratma 4 | Savunma 0 |
| Kudüs | 0 | 4 | Savunma 4 | kuşatma; Hücum takılıyor (0) |
| Arsuf | 0 | 0 | Yıpratma 3 | Hücum 4, Savunma 0; tarihte yenilgi |
| Belgrad 1521 | 0 | 4 | Savunma 4 | ilk savaş, kolay |
| Rodos | 0 | 0 | Savunma 4 | Hücum 0 |
| Mohaç | 0 | 1 | Pusu 4 | Hilal 2, Hücum 4 |
| Viyana | 0 | 4 | Tam elle (saf) 4 | planların kuşatma evresi kışa yetişmiyor (hepsi 0); tarihte geri çekilme |
| Çakırmavut | 0 | 1 | Hilal 3 | Yıpratma 1 |
| Yehuling | 0 | 0 | Hilal 3 | Hücum 0 |
| Buhara | 0 | 0 | Savunma 4 | |
| İndus | 0 | 0 | Hilal 4 | |
| Toulon | 0 | 0 | Savunma 4 | Hücum 0 |
| Arcole | 0 | 4 | Hücum 4 | bekleyen planlar kaybeder |
| Austerlitz | 0 | 3 | Hücum 4 | Hilal 0 |
| Waterloo | 0 | 2 | Hücum 2 | tarihte yenilgi, Prusyalılar gelir |

Bilinen zayıflıklar: Kudüs, Belgrad 1521 ve Arcole'da plansız saldırı da kazanıyor; Viyana'da planlar işe yaramıyor, yalnız doğrudan saldırı. Bunlar gerçek oyuncu testinden sonra yeniden ele alınmalı.

## Yol haritası
1. Gerçek oyuncu testi; özellikle telefonda birlik seçme, plan seçici ve ara sahnelerin süresi.
3. Taktik botunu geçiş hedefi (Alpler) ve kuşatmalar için genişletmek.
4. Plan seçeneklerini genişletmek: birliği bir plan rolüne elle atamak, düşmanın da plan kullanması.
5. Yeni komutan adayları: Selahaddin, Kanuni, Napolyon, Cengiz Han.
6. İsteğe bağlı: İngilizce dil seçeneği.
