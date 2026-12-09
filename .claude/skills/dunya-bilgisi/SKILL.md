---
name: dunya-bilgisi
description: Kervan ve Kılıç dünyasının kaynak kitabı. Krallıklar, şehirler, ekonomik roller, hanedanlar, ad üretme kuralları, dönem (1312–1400) ve ton bilgisini içerir. Yeni şehir, krallık, lord, karakter, olay, tarihçe ya da senaryo yazılırken dünyayla çelişmemek için kullan. Kullanıcı "lore", "dünya", "hikâye", "yeni krallık", "yeni şehir", "karakter", "ad", "tarihçe", "senaryo" dediğinde ya da bir metin bir yere veya kişiye atıf yapıyorsa kullan.
---

# Dünya bilgisi

Dünya küçük ve tutarlıdır. Bir olayda Ironcrag "deniz kıyısında" diye geçerse oyuncu güvenini kaybeder. Yeni içerik yazmadan önce buraya bak, yeni bir şey eklediğinde **buraya da yaz**.

## Temel
- **Dönem:** 1312'den 1400'e (`START`, `END`). Her tur bir mevsim, 4 tur bir yıl. Çağ 1400'de kapanır ve tarihçe yazılır.
- **Ton:** gerçekçi ama masalsı olmayan, büyüsüz bir orta çağ. Din vardır ama adı konmamış ve tarafsızdır ("din adamları", "dua alayı"). Gerçek tarihî kişi, ülke ya da din adı kullanılmaz.
- **Oyuncu:** Blackwater adlı nehir kentinin lordu (hanedanın başı). Başta Whitebrook krallığının vasalıdır. Bağımsızlık, taç ve krallık kurma açık uçlu hedeflerdir.
- **Dil:** özel adlar İngilizcedir ve İngilizce kelimelerden **yeni** bileşiklerdir (Black+water, Iron+crag). Gerçek bir şehir adı ya da bilinen bir kurgusal dünyanın adı kullanılmaz.

## Krallıklar (`KING`, `src/data.js`)
| Kod | Ad | Kısa | Renk | Karakter |
|---|---|---|---|---|
| `akdere` | Kingdom of Whitebrook | Whitebrook | mavi `#3f6fb0` | Oyuncunun başlangıçtaki efendisi. Bereketli ovalar, kumaş ve şarap. Yerleşik, saray entrikası güçlü. |
| `demirkaya` | Kingdom of Ironcrag | Ironcrag | kırmızı `#a8443a` | Dağlık kuzeydoğu. Demir, silah, taş ve odun. Ağır piyade, savaşçı soylular; ilk savaşı genellikle o açar. |
| `bozkir` | Khanate of Khanmoor | Khanmoor | altın `#c99a2e` | Güneydoğu bozkırı. Yün, tuz ve tahıl. Atlı ordular (ordu karışımı %40 atlı). |
| `mavikiyi` | Republic of Bluecoast | Bluecoast | deniz mavisi `#2a8a9a` | Batı kıyısında özgür tüccar cumhuriyeti. Balık, tuz, kumaş. Deniz ticaretinin ucu. |
| `tashan` | Free City of Flintgate | Flintgate | mor `#7a6a9a` | Kuzeyde özgür şehir. Taş, silah, bira. Tarafsız pazar. |
| `oyuncu` | Lordship of Blackwater | Blackwater | yeşil `#2f7a6a` | Oyuncu bağımsız olunca bu bayrak kullanılır. |

Ordu karışımları `MIX`'tedir: H hafif piyade, M ağır piyade, O okçu, A atlı.

## Şehirler (`CITY0`)
| id | Ad | Krallık | Nüfus | Sur | Arazi | Üretim |
|---|---|---|---|---|---|---|
| 0 | Blackwater | akdere | 550 | 1 | ova | (oyuncu) |
| 1 | Whitebrook ★ | akdere | 2200 | 3 | ova | kumaş, şarap, ekmek |
| 2 | Warmspring | akdere | 900 | 1 | tepe | şarap, tahıl |
| 3 | Goldsand | akdere | 1000 | 1 | ova | tahıl, bira |
| 4 | Ironcrag ★ | demirkaya | 2000 | 3 | dağ | demir, silah |
| 5 | Wolfrock | demirkaya | 900 | 2 | tepe | demir, odun |
| 6 | Frosthelm | demirkaya | 700 | 1 | orman | odun, yün |
| 7 | Stonefell | demirkaya | 800 | 2 | dağ | taş, demir |
| 8 | Khanmoor ★ | bozkir | 1800 | 2 | bozkır | yün, kumaş |
| 9 | Dustvale | bozkir | 700 | 1 | bozkır | tuz |
| 10 | Meadowford | bozkir | 900 | 1 | bozkır | tahıl, yün |
| 11 | Bluecoast ★ | mavikiyi | 1600 | 2 | kıyı | tuz, balık, kumaş, şarap |
| 12 | Flintgate ★ | tashan | 1000 | 2 | tepe | taş, silah, bira |

★ başkent. Yollar `ROADS` ile tanımlıdır. Blackwater; Whitebrook, Goldsand, Wolfrock ve Flintgate'e komşudur, yani iki krallığın arasında bir sınır kentidir. Yeni şehir **listenin sonuna** eklenir (`kayit-uyumu`).

## Ad kuralları
- **Kişi adları:** `NAMES` (ilk 20 erkek, sonrası kadın; `FEMN` ve `fem()` cinsiyeti söyler). Eski İngiliz ve Normand esintili (Aldric, Wulfric, Rowena, Isolde). Hanedan adı yoktur; kişi adı + gerekiyorsa "II". Aynı ad iki yaşayan lordda olmaz (`newName`).
- **Yer adları:** iki İngilizce kökten bileşik. Arazi tutarlı olmalı: dağda -crag, -fell; ovada -field, -ford; kıyıda -coast, -haven.
- **Unvanlar Türkçedir:** lord, kral, han (Khanmoor), şansölye, mareşal, kâhya, casusbaşı.

## Kişilik ve özellikler
- **`TRAITS`:** cesur, kurnaz, cömert, cimri, dindar, hırslı, sabırlı, sağlıklı, hastalıklı, adil. Bunlar oyun etkisi taşır.
- **Lordların** görüşü (`op`), sadakati ve ilişkileri vardır. Olay yazarken lordun özelliğine uygun davranış seç (cimri lord hediye vermez).
- **Köken (`BACK`):** tüccar soyundan, şövalye, saray çocuğu, kâhya.

## Yeni içerik eklerken
1. Bu belgeyle çelişiyor mu? (coğrafya, ekonomi rolü, krallık karakteri)
2. Ad kurallarına uyuyor mu? Var olan bir oyunun ya da kitabın adı mı? (Ara ve emin ol.)
3. Ekledikten sonra bu dosyadaki tabloyu güncelle. Uzun tarihçe ya da lord biyografileri birikirse `references/` altına ayır.
