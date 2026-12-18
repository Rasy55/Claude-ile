# Beş Mühür — Velmora Efsanesi

Tarayıcıda çalışan, üstten bakışlı, piksel sanatlı bir fantastik rol yapma oyunu. Üç sınıftan birini seç, Gümüşvadi'nin genç muhafızı olarak 1. seviyeden 20. seviyeye çık; beş bölgede görev yap, her bölgenin sonunda tek başına girilen bir zindanda mühür bekçisini yen ve Kül Tarikatı'nın Solgun Kral'ı uyandırmasını engelle.

**Oynamak için:** `index.html` dosyasını tarayıcıda aç. Kurulum gerekmez, tek dosyadır. Oyuncu kılavuzu: [KILAVUZ.md](KILAVUZ.md) · Değişiklikler: [DEGISIKLIKLER.md](DEGISIKLIKLER.md) · Tasarım ve ölçümler: [docs/tasarim.md](docs/tasarim.md)

## İçerik
- **3 sınıf**, her biri farklı kaynak ve ritimle: Savaşçı (öfke), Büyücü (mana + ısı/Alevlenme), Işık Muhafızı (mana + nur). Sınıf başına 8 yetenek, 5/10/15/20. seviyelerde ikişer seçenekli yetenek seçimi.
- **5 bölge**, her biri 4 seviyelik: Gümüşvadi, Sisliorman, Taşkıran Tepeleri, Karabataklık, Kül Kalesi. Köyler, görev verenler, satıcılar, kamplar, seçkin düşmanlar, keşfedilecek yerler.
- **40 görev** ve bölgeden bölgeye ilerleyen bir ana hikâye.
- **5 zindan ve boss**, her birinin kendi mekaniği: sürü çağıran Sıçan Kral Grell, ağ atıp yumurta bırakan Vessa, lav gölleri ve "yakına gel" halkasıyla Demir Bekçi, kesilmesi gereken büyüler ve kalkan evresiyle Ysolde, üç evreli Malakar.
- Yerde dolan **uyarı alanları** (daire, koni, çizgi, halka), kesilebilir büyüler, sersemletme, kök, yavaşlatma, kalkanlar.
- Kodla çizilen piksel sanat, zindanlarda meşale ışığı ve karanlık, parçacıklar, kendi ürettiğimiz sesler ve ortam müziği.
- Otomatik kayıt (tarayıcıda, sınıf başına bir kayıt).
- **Telefonda** mobil aksiyon RPG düzeni: yüzen çubuk, büyük Saldırı düğmesi ve yetenek yayı, otomatik hedef ve yaklaşma, dokun-yürü, titreşim.
- **HD-2D görüntü:** piksel sanat, koddan üretilen normal haritaları ve WebGL2 ile gerçek zamanlı ışık, güneş ve bulut gölgeleri, su yansıması, parıltı, alan derinliği, bölgeye göre renk; rüzgârda salınan bitki örtüsü. Ayarlar'dan Yüksek / Orta / Klasik.
- Savaş efektleri: savuruş yayları, vuruş durması, pikselle dağılan ölümler, şok halkaları, büyü ışıkları, boss girişi.

## Derleme
    python3 build.py           # src/ → index.html
    tools/lint.sh              # tanımsız ad / çift tanım denetimi

Yeni bir simge adı eklediysen tam `icons.json` gerekir (npm `@iconify-json/game-icons`): `ICONS_JSON=/yol/icons.json python3 build.py`.

## Testler ve ölçüm (`tools/`)
Node.js ve Playwright gerekir (deponun kökündeki `tools/` ile aynı; `cd ../tools && npm install`).
- `tools/run-tests.sh` — hızlı set: duman (üç sınıf), kayıt/yükleme, boss'ta ölüm, telefon (gerçek dokunma olaylarıyla), efekt turu, performans (4× yavaş işlemci, bütçe 16 ms; Klasik, Orta ve Yüksek grafik ayrı ayrı), görsel tur, sıradan düşman dengesi.
- `tools/run-tests.sh --uzun` — ek olarak bot üç sınıfla oyunu baştan sona oynar.
- `node tools/oyna.js <sinif> [saat] [secim] [tohum]` — bot tam oyun; seviye/boss/ölüm zamanları `tools/out/oyna_<sinif>.json`.
- `node tools/denge.js boss|mob [sinif|hepsi] [deneme]` — boss kazanma oranları ve düşman öldürme süreleri.
- `node tools/tests/gorsel.js` — her bölge, zindan ve boss savaşından ekran görüntüsü (`tools/out/shots/`).
- `node tools/galeri.js` — bütün piksel çizimlerin galerisi.

Bot (`tools/bot.js`) oyunu gerçek kurallarla oynar: yol bulur, görev alır/teslim eder, uyarı alanlarından kaçar, büyü keser, kaçarak savaşır, iksir içer. Denge kararları bu ölçümlerle verilir.

## Hata ayıklama
Tarayıcı konsolunda `__M.G` oyun durumu, `__M.W` dünya; `__M.seviye(12)`, `__M.git('z3')`, `__M.gorevBitir('z1_ana')` gibi test kancaları.

## Kaynaklar
Simgeler [game-icons.net](https://game-icons.net) (CC BY 3.0; Lorc, Delapouite ve diğerleri). Yazı tipleri Cinzel ve Alegreya Sans (SIL OFL). Bütün piksel sanat, harita, ses ve müzik kodla üretilir.
