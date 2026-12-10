# Taç ve Gölge

Valdren Krallığı'nın konsey masasında geçen, tur bazlı bir entrika ve yükseliş oyunu. Tarayıcıda tek dosyadan (`index.html`) çalışır.

Konseye beş koltuktan biriyle girersin: Hazinedar, Serdar, Gözcübaşı, Kadı ya da Başrahip. Her ay önergeleri oylar, üyeleri ikna eder, sır toplar, kralla konuşursun. Savaşları konseyden yönetirsin. Hedefin Mühürdar olmak, sonra kral yapıcı, naip, belki de kral.

Tasarım notu: [docs/tasarim.md](docs/tasarim.md).

## Dosyalar
| Dosya | Rol |
|---|---|
| `src/veri.js` | Koltuklar, haneler, komşular, konsey üyeleri, sır türleri |
| `src/cekirdek.js` | Durum (`G`), tohumlu rastgelelik (`R`), ay sonu, kral ve veraset, sonlar, kayıt |
| `src/konsey.js` | Önergeler, eğilim hesabı, lobi (ikna, sır, söz), oylama, azil ve atama |
| `src/savas.js` | Konseyden yönetilen savaş, komşular, yapay zekâ üyelerin komploları |
| `src/eylem.js` | Aylık eylemler (genel ve koltuğa özgü), darbe |
| `src/olay.js` | Olaylar; ayda en çok 2 isteğe bağlı pencere |
| `src/portre.js` | Portreler: yaş, koltuğa göre giysi, kraliyet, sana ilişkiye göre yüz ifadesi |
| `src/sahne.js` | Olay ve son sahneleri (gölge oyunu tabloları), ay şeridi, giriş tablosu, oylama mührü |
| `src/harita.js` | Diyar haritası: hane toprakları, komşular, cepheler, akın, ambargo, isyan, sınır kaleleri |
| `src/salon.js` | Konsey salonu çizimi: mevsime göre vitray ve ışık, sancaklar, taht, masa eşyaları, mumlar |
| `src/arayuz.js` | Sekmeler, pencereler, oylama sayımı, giriş ekranı |
| `src/style.css`, `src/body.html` | Görünüm ve iskelet |

## Derleme ve test
```bash
python3 build.py
```
```bash
node tools/tests/duman.js telefon
```
```bash
node tools/sim.js 30 dengeli
```
- `duman.js`: giriş, oy, eylem, 8 ay, kayıt/devam. `SHOTS=klasör` ile görüntüleri başka yere yazar.
- `salon-goruntu.js`: salonu dört mevsimde ve özel durumlarda (savaş, hasta kral, boş koltuk) görüntüler, çizim süresini yazar.
- `portre-galeri.js`, `sahne-galeri.js`, `harita-goruntu.js`, `cila-goruntu.js`: bütün portreleri, sahneleri, haritayı (barışta ve savaşta) ve pencereleri görsel denetim için çeker.
- `sim.js`: yapay oyuncuyla oyunları sonuna kadar oynatır. Politikalar: `dengeli`, `hirsli`, `rastgele`.

Arayüz cilasında Anthropic'in açık `frontend-design` becerisinin ilkeleri (Apache-2.0, [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official)) yol gösterici olarak okundu; kod ya da görsel kopyalanmadı. Bütün çizimler bu depoda koddan üretilir.

Simgeler [game-icons.net](https://game-icons.net) (CC BY 3.0; Lorc, Delapouite ve diğerleri). `icons_subset.json` yalnız kullanılanları içerir. Yeni simge eklemek için tam `icons.json` (npm `@iconify-json/game-icons`) yolunu `ICONS_JSON` ile ver.
