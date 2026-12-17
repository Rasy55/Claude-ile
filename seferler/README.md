# Komutanın Yolu

Tarihi komutanların seferlerini adım adım yaşatan tarayıcı oyunu. Kararları sen verirsin, her kararın ardından tarihte gerçekte ne olduğunu görürsün. Savaşları 2D kuşbakışı haritada sen yönetirsin; istediğin an oyunu durdurup emir verebilirsin. Bölümler arasında hareketli çizim ara sahneler var (atlanabilir; "hareketi azalt" ayarında durağan kareler).

**Oynamak için:** `index.html` dosyasını tarayıcıda aç. Kurulum yok, tek dosya. Telefonda da oynanır. Açılışta seferini seçersin; her seferin kaydı ayrı tutulur.

## Seferler
| Sefer | Savaşlar |
|---|---|
| **Alparslan** (1063–1072) | Rey (dere geçişi) · Ani kuşatması · Ahlat öncü çarpışması · Malazgirt |
| **Fatih Sultan Mehmed** (1452–1481) | İstanbul kuşatması (toplar, gemiler karadan) · Belgrad (Tuna, Hunyadi'nin takviyesi) · Otlukbeli (araba siperi) |
| **Hannibal** (MÖ 218–202) | Alpler'i aşmak (karla geçiş) · Trebia (pusu) · Trasimene (sisli göl kıyısında pusu) · Cannae (hilal) · Zama (filler) |
| **Büyük İskender** (MÖ 334–323) | Granikos (ırmak geçişi) · İssos (dar ova) · Tyros (denize set, gemi çıkarması) · Gaugamela (tırpanlı arabalar) |
| **Timur** (1398–1405) | Delhi (filler, hendek, ateşli develer) · Ankara (Çubuk'un suyu, saf değiştiren Tatarlar) |
| **Selahaddin Eyyubi** (1187–1193) | Hıttin (susuzluk ve duman) · Kudüs kuşatması · Arsuf (düzenini bozmayan haçlı kolu) |
| **Kanuni Sultan Süleyman** (1521–1566) | Belgrad · Rodos (lağım) · Mohaç · Viyana (yağmur ve kış) |
| **Cengiz Han** (1204–1227) | Çakırmavut (beş ateş) · Yehuling geçidi · Buhara · İndus |
| **Napolyon Bonapart** (1793–1815) | Toulon · Arcole köprüsü · Austerlitz (sis ve Pratzen) · Waterloo |

**Sefer boyunca:** başta zorluk seçilir. Kayıplar ve kıdem bir savaştan ötekine taşınır; haritadaki Ordugâh'ta dinlenir ya da paralı asker tutarsın. Kitapçık'ta kişiler, yerler ve silahlar üstüne kaynaklı kartlar bölümlerle açılır. Her savaşın sonunda iki ordunun gidiş grafiği ve dönüm noktası gösterilir.

Kararlar savaşları değiştirir: kuşatma kulesinin olup olmaması, düşmanın susuz kalması, müttefiklerin saf değiştirmesi, takviyenin ne zaman geleceği gibi. Bazı savaşlar tarihte yenilgidir (Belgrad, Zama); orada "Tarihteki gibi çekil" seçeneği vardır.

## Savaşta
- **Savaş planı** seç (Plan düğmesi): Savunma hattı, Atlı okçularla yıprat, Hilal (merkez çekil, kanatlar sar), Pusu, Genel hücum ya da Tam elle. Emir vermediğin birlikler plana göre hareket eder; elle emir verdiğin birlik plandan çıkar, "Plana bırak" ile döner. Her savaşta önerilen plan işaretli, zayıf kalan planlar uyarılı.
- **Arazi**: orman (gizlenme, pusu), tepe, bataklık, geçitli dere, göl ve uçurum (geçilmez), siper (hendek, kazık, araba: atlı ve fil aşamaz, ucundan dolanır), sis (görüş kısalır), kar (yavaşlatır).
- **Özel birlikler**: filler (korku saçar, panikleyince iki tarafı da çiğner), ateşli develer (fili paniğe sürükler), toplar ve tüfekli yeniçeriler (duman, moral hasarı), tırpanlı arabalar (açık saflardan geçer), falanks (önden aşılmaz, yandan zayıf), ciritçiler.
- Birliğine dokun (ya da alttaki kartına), sonra yere dokun: oraya gider. Düşmana dokun: saldırır. Sura dokun: o parçayı kazar. Birliği doğrudan hedefe **sürükleyebilirsin**; seçiliyken yere basıp parmağını kaydırırsan oraya gider ve o yöne bakar.
- **Komutan hamlesi** (⚑): her seferin iki özel hamlesi var, savaş başına birer kez (Alparslan'ın sahte kaçış borusu, Napolyon'un büyük bataryası gibi).
- Bazı savaşlarda düşman farklı planlarla gelir (merkezden yüklenme, kanattan dolanma, bekleme); **izci raporu** dizilişte söyler, zor seviyede yanılabilir.
- Her birliğin üstünde **sancağı** var: türü, asker ve moral çubuğu (son kayıp bir an kırmızı görünür). Altta **ordu şeridi**, üstte iki ordunun **güç çubuğu**. ⌖ düğmesi bütün emirleri ve adları gösterir; düşmana sürüklerken **saldırı tahmini** çıkar (yandan/arkadan, hücum, falanks, tepe gibi).
- **Taciz** ve **Sahte Kaçış** atlılarla; kanattan ve arkadan saldırı daha etkilidir. Komutanın birliği bozulursa savaş kaybedilir.

## Geliştirme
- Claude için kurallar: [CLAUDE.md](CLAUDE.md) · Tasarım notu: [docs/tasarim.md](docs/tasarim.md) · Değişiklikler: [DEGISIKLIKLER.md](DEGISIKLIKLER.md)
- Kaynaklar `src/` altında; `python3 build.py` bunları birleştirip `index.html`'i üretir.
- Testler (Node.js + Playwright, kökte `cd tools && npm install`):
  - `node tools/duman.js telefon|masa [sefer…]`: her seferi baştan sona tıklar, ekran görüntüsü alır, hata arar.
  - `node tools/denge.js 4`: her savaşı bot tarzları ve planlarla oynatıp kazanma oranlarını ölçer.
  - `node tools/sahneler.js [önek]`: ara sahnelerden kareler çizer (`tools/out/sahneler/`).
- Yeni komutan eklemek için `.claude/skills/sefer-yazimi/` becerisi.

Çizimler ve sesler oyunun içinde kodla üretilir; dış görsel ya da ses dosyası yoktur.
