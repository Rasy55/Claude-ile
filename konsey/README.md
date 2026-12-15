# Taç ve Gölge

Altı krallığı tek tacın altında tutan Yüce Taç'ın konsey masasında geçen, tur bazlı bir entrika ve yükseliş oyunu. Tarayıcıda tek dosyadan (`index.html`) çalışır.

Konseye beş koltuktan biriyle girersin: Hazinedar, Serdar, Gözcübaşı, Kadı ya da Başrahip. Her ay önergeleri oylar, üyeleri ikna eder, sır toplar, kralla konuşursun. Savaşları konseyden yönetirsin. Her bağlı krallığın kendi hırsı var: onlara gizlice ya da açıkça hizmet edebilir, ya da Yüce Taç'a sadık kalıp birliği koruyabilirsin. Hedefin Mühürdar olmak, sonra kral yapıcı, naip, belki de kral.

Tasarım notu: [docs/tasarim.md](docs/tasarim.md).

## Dosyalar
| Dosya | Rol |
|---|---|
| `src/veri.js` | Koltuklar, haneler, krallıklar ve hırslar, Draskar, konsey üyeleri, sır türleri |
| `src/cekirdek.js` | Durum (`G`), tohumlu rastgelelik (`R`), ay sonu, kral ve veraset, sonlar, kayıt |
| `src/konsey.js` | Önergeler, eğilim hesabı, lobi (ikna, sır, söz), oylama, azil ve atama |
| `src/savas.js` | Konseyden yönetilen savaş ve ayaklanmalar, akınlar, yapay zekâ üyelerin komploları |
| `src/krallik.js` | Bağlı krallıklar: hırslar, ayaklanma, rüşvet, hizmet (maaş, istekler, ifşa), krallık önergeleri, eski kayıt göçü |
| `src/hikaye.js` | 0.5: hükümdar ölümü ve veraset, krallıklar arası savaş, Varrow'un gizli yemini, kin, kışkırtma ve casus eylemleri, borç krizi ve cenaze olayları, "Hikâyen" ve ipuçları (en son yüklenir, eski fonksiyonları sarmalar) |
| `src/dunya.js` | 0.8: gerilim ve perdeler, zincir olay kuyruğu, yükselenler (12 yeni karakter), konseyden çekilme, taht kavgası (gaspçılar), Gullhaven |
| `src/olaylar2.js` | 0.8: 49 yeni olay (perdelere göre, zincirler, yükselenler, darbe, Gullhaven) |
| `src/bulut.js` | 0.8.1: claude.ai hesabına kişiye özel kayıt (`db` + `user` yetenekleri), açılışta buluttaki yeni kaydı alma |
| `src/kral.js` | 0.9: kralın defteri — kurala bağlı kral: defter puanları, basamaklı hamleler (uyarı, ceza, azil, tutuklama; krallıklara azar, rehine, garnizon, savaş), ülke gündemi, veto ve Mühürdar koruması |
| `src/liyakat.js` | 0.9.1: koltuğa özel önergeler, kralın sicili ve yıllık terfi; azilde kralın koruması, delil uyarısı, biten oyunun özeti |
| `src/ekip.js` | 0.9.2: yeminli ekip — en çok iki üye seninle oy verir; kurala bağlı davet ve ayrılık, ortak sicil |
| `src/blok.js` | 0.9.3: rakip bloklar — hırslı üyeler yakın görüşlülerle blok kurar, birlikte oy verir; koparma ve sırla dağıtma |
| `src/oy.js` | 0.9.4: oy kapısı (oy vermeden gece/ay/hızlı geçiş/akan zaman ilerlemez) ve çekimserliğin bedeli |
| `src/tempo.js` | 0.6: tempo seçimi (aylık, akan zaman, mevsim), gündüz/gece evreleri, sakin ayları geçme, ay sonu manşetleri |
| `src/kart.js` | 0.7: deste, el, kart etkileri ve birleşimleri, ödül kartı, gece gölge kartı, eski kayıt göçü |
| `src/his.js` | 0.7.1: Web Audio ile üretilen sesler, ses düğmesi, kart ve üst çubuk canlandırmaları |
| `src/giris.js` | 0.7: tam ekran başlık ve altı adımlı hane kurulumu (arma tasarımcısı, portre, köken ve huy, koltuk, dünya ayarları) |
| `src/eylem.js` | Aylık eylemler (genel ve koltuğa özgü), darbe |
| `src/olay.js` | Olaylar; ayda en çok 2 isteğe bağlı pencere |
| `src/portre.js` | Portreler: yaş, koltuğa göre giysi, kraliyet, sana ilişkiye göre yüz ifadesi |
| `src/sahne.js` | Olay ve son sahneleri (gölge oyunu tabloları), ay şeridi, giriş tablosu, oylama mührü |
| `src/harita.js` | Diyar haritası: krallıklar, bağlılık ve hırs, Taç haneleri, Draskar, cepheler, akın, ambargo, ayaklanma, sınır kaleleri |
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
- `krallik-goruntu.js`: Krallıklar sekmesi, görüşme penceresi, elçi olayı, harita ve yeni son tabloları.
- `sim.js`: yapay oyuncuyla oyunları sonuna kadar oynatır. Politikalar: `dengeli` (Taç'a sadık), `hirsli`, `rastgele`, `hizmetkar` (baştan bir krallığa hizmet eder). Gerçekleşen hırsları, ayaklanmaları ve hizmet isteklerini de sayar; `iz` alanı hırs ilerlemesini kaynağına göre toplar.
- `harness/server.js` ve `harness/ORTAK.md`: yapay zekâ test oyuncularının oyunu yalnız arayüzden oynaması için kumanda (`/look`, `/press?i=N`, `/shot`, `/errors`) ve ortak talimat. Raporlar `docs/oyun-testleri/` altında.
- `tempo-goruntu.js`: dört tempo yolunu (gece, sakin aylar, akan zaman, mevsim) masa ve telefonda doğrular ve görüntüler.
- `sim.js` için `TEMPO=eski|ay|mevsim` ortam değişkeni (eski: gece hamlesi yok); `GECEBOS=1` gece hamlesini boş geçer.
- `hikaye-goruntu.js`: 0.5 ekranlarının (ipucu, iç savaş, yeni olaylar, kışkırtma listesi, Hikâyen) masa ve telefon görüntüleri.

Arayüz cilasında Anthropic'in açık `frontend-design` becerisinin ilkeleri (Apache-2.0, [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official)) yol gösterici olarak okundu; kod ya da görsel kopyalanmadı. Bütün çizimler bu depoda koddan üretilir.

Simgeler [game-icons.net](https://game-icons.net) (CC BY 3.0; Lorc, Delapouite ve diğerleri). `icons_subset.json` yalnız kullanılanları içerir. Yeni simge eklemek için tam `icons.json` (npm `@iconify-json/game-icons`) yolunu `ICONS_JSON` ile ver.

Bazı kısa sesler [ZzFX](https://github.com/KilledByAPixel/ZzFX) (MIT, © 2019 Frank Force) ile üretilir; ZzFXMicro 1.4.0 `src/his.js` içine gömülüdür ve çalma oyunun kendi ses düğümünden geçer. Kart madalyonlarındaki tohumlu gravür halkası, [anthropics/skills](https://github.com/anthropics/skills) `algorithmic-art` becerisindeki tohumlu üretken sanat fikrinden esinlenmiştir (kod alınmadı).
