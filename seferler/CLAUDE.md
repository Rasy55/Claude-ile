# Komutanın Yolu: Claude için rehber

Kervan ve Kılıç'tan ve Taç ve Gölge'den ayrı üçüncü oyun. Kökteki CLAUDE.md'nin genel kuralları (Türkçe konuş, ölç sonra söyle, dürüst rapor, git akışı) burada da geçerli.

Tarihi bir komutanın hayatını bölüm bölüm oynatan tarayıcı oyunu. Her bölüm: hikâye sayfaları → kararlar (her kararın ardından "Tarihte" kutusu) → ara sahne → oyuncunun yönettiği 2D kuşbakışı savaş. Açılışta sefer seçilir. Dokuz sefer var: Alparslan, Fatih, Hannibal, İskender, Timur, Selahaddin, Kanuni, Cengiz Han, Napolyon (liste README'de). Yeni oyunda zorluk seçilir; ordu savaştan savaşa taşınır.

## Değişmez kurallar
- **Tarihe sadakat.** "Tarihte" kutularındaki her cümle kaynakla doğrulanmış olmalı. Emin olunmayan şey yazılmaz ya da "rivayete göre", "bazı kaynaklara göre" diye işaretlenir. Sayı (ordu büyüklüğü vb.) kaynaklar arasında tartışmalıysa verilmez. Yeni tarihî metin yazarken web araması yap ve kaynakları PR açıklamasına ekle.
- **`tarih:1` işareti** yalnız kaynakların açıkça söylediği kararlara konur. Tarihî karşılığı olmayan kararlarda hiçbir seçenek işaretlenmez ve "Tarihte" kutusu bunu söyler (puanı etkilemez).
- **Ton:** Tarafsız ve saygılı. Kıyım ve yağma gibi olaylar örtülmez ama ayrıntıya girilmez. Hiçbir halk aşağılanmaz.
- **Özgünlük:** Çizimler, haritalar ve mekanikler bizim. Var olan oyunların (Total War, Mount & Blade vb.) adını, arayüzünü ya da görünüşünü kopyalama.
- **Tek dosya:** Yayınlanan oyun tek `index.html`'dir. Kaynaklar `src/` altında; `python3 build.py` birleştirir. `index.html`'i elle düzenleme. Dış kaynak yalnız Google yazı tipleri; yüklenmezse oyun yine çalışmalı.
- **Yorumlar:** Satır içi yorumu `/* … */` ile yaz. Derleme satırları birleştirmez ama `//` yorumu daha önce iki kez aynı satırdaki kodu yuttu.
- **Kayıt uyumu:** Kayıt anahtarı Alparslan için `komutaninYolu1`, diğer seferler için `komutaninYolu1_<id>` (`S` nesnesi). Yeni alan eklerken eski kayıtta olmayabileceğini varsay: `S.x||0`, `S.bayrak.x`. `yukle()` eksik alanları tamamlar; yeni bir nesne alanı eklersen orada da varsayılanını ver.
- **Rastgelelik:** Savaşta yalnız `R()` (tohumlu). `Math.random` yok. Tohum savaş adı ve deneme sayısından gelir.

## Kod haritası (`src/`, `build.py` bu sırayla birleştirir)
1. `01-yardimci.js`: `R()`, `sfx()` (Web Audio, dosyasız ses)
2. `02-birlikler.js`: `T` birlik türleri; `SAVAS={}`, `SEFERLER=[]`, `SEFER`
3. `03-motor.js`: `birlik`, `savasKur`, `takviye` (savaş sırasında gelen birlik; başlangıç sayısına eklenir), `dusun`, `hareket`, `carpisma`, `vurus`, `atis`, `mermiler`, `moralGuncelle`, `sonKontrol`, `adim(dt)`
4. `04-plan.js`: arazi (`araziAt`, `gorusGuncelle`), `PLANLAR`, `planDusun`, `rolAta`
5. `05-cizim.js`: `araziCiz`, `ciz`, `birlikCiz`, `surCiz`
6. `06-cografya.js`: denizler, nehirler, dağlar, çöller; `haritaCiz` (sınırı ve şehirleri `SEFER.harita`'dan alır)
7. `07-sinema.js`: ara sahne motoru `sinemaOyna(id,bitince)`, çizim takımı `SN`, `SAHNELER`
8. `seferler/<id>.js`: her sefer kendi dosyasında: `SEFERLER.push({...})`, `Object.assign(SAVAS,{...})`, `Object.assign(SAHNELER,{...})`
9. `08-komuta.js`: komuta arayüzü. Birlik sancakları ekran pikselinde çizilir (`sancaklarCiz`, her ölçekte okunur), ordu şeridi (`seritKur`/`seritGuncelle`), ordu gücü çubuğu, emir okları (`emirlerCiz`, ⌖ ile hepsi), saldırı tahmini (`tahmin(a,b)`, `vurus`'u yan etkisiz çağırır), simgeler (`GLIF`, tuvalde Path2D, kartta SVG).
10. `08-sistemler.js`: zorluk (`ZORLUK`, `S.zorluk`), taşınan ordu (`S.ordu={guc,kidem,dinlen,parali}`; `savasKur` sarmalayıcısı uygular, `savasSonu` sarmalayıcısı günceller), düşman planları (`DPLAN`, `dusmanPlanKur`; yalnız düşmanın tarihte beklediği açık meydan savaşlarında), komutan hamleleri (`YETENEK[sefer]`, `yH` yardımcıları, `u.yetK/yetT`, `u.atisK/atisT`), savaş özeti (`B.gecmis`, `B.olayLog`, `ozetHTML`), ortam sesi (`ortamSes`), ordugâh ve kitapçık pencereleri, `kol` yapay zekâsı. Var olan işlevleri sarmalar; `B.sc` savaş başında `Object.create` ile kopyalanır, `SAVAS`'ı değiştirme.
11. `kitap.js`: `KITAP[sefer]` tarih kitapçığı kartları (`{ad,tur:'kişi'|'yer'|'silah'|'olay',bolum,metin}`), kaynaklı ve kısa.
12. `09-arayuz.js`: sefer seçimi, harita, hikâye akışı, savaş ekranı, dokunma (`tikla`) ve sürükleme (`surukleBit`), son ekranı. Ayrıca `stil.css`, `govde.html`.

Savaş ekranı düzeni `boyutla()` içinde: telefonda alt panel (şerit + mesaj satırı + birlik paneli) için 208 px ayrılır; genişte (≥900 px ve yatay) şerit sola, panel ve mesajlar sağa geçer (`#scr-battle.genis`). Panelin yüksekliğini artıran bir şey eklersen telefonda savaş alanının altını kapatmadığını ölç.
Emir verme: dokun-dokun, birliği hedefe sürükle (düşmana bırakırsan saldırı), seçiliyken yere basıp kaydır (oraya git, o yöne bak: `emir.yon` → varınca `u.bakis`).

Konsolda `__K.S` sefer durumu, `__K.B` savaş durumu, `__K.adim(1/30)` bir savaş adımı, `__K.seferAc(id,true)` yeni oyun.

### Veri alanları (yeni)
- Sefer: `id, ad, adIn, unvan, yillar, kapak, acilis` (açılış sahnesi), `harita:{sinir,baslangic,sehirler,bolgeler}`, `sonTarihte`, `sonGorsel`. Bölümde `yol:[[lon,lat],…]` ara noktalar.
- Adım türleri: `sayfa` | `karar` | `savas` | `sahne` (`{tip:'sahne',id}`). `kosul`, `gorsel` (sayfa resmi), `yenilgiyeIzin` (tarihte yenilgi olan savaş).
- Savaş: `testS` (denge botunun kullandığı bayraklar), `etkiler(S,b)` (diziliş penceresindeki karar etkileri), `zaferde(S,r)`, `oneriPlan`, `zayifPlan`, `komutanMetin`, `hedef:'gecis'` + `gecisOran` (Alpler).
- Ara sahne: `{sure, ses:[[t,'boru']], altyazi:[[t0,t1,metin]], ciz(g,t,K)}`; mantıksal boyut 640×400. `K` takımı: `gok, gunes, sirt, zemin, su, sis, kar, atli, piyade, kalabalik, kisi, sancak, cadir, sur, sehir, gemi, top, duman, ates, fil, deve(g,x,y,s,faz,ates,t), baslik, vinyet, ara` vb. Yeni sahneden sonra `node tools/sahneler.js <önek>` ile karelere bak.

### Yapay zekâ türleri (`ai`)
`saldirgan` en yakına (kaçan varsa onu kovalar) · `firsatci` bekler, zayıflayan ya da düzeni bozulan birliğe dalar, `saldiriT` saniyeden sonra saldırır · `ilerle` hat halinde `ilerleme` kadar yürür, 120 içindekine saldırır · `okcu` menzilde durur, atlıysa kaçar, oku bitince ikmale döner · `kol` düzenini bozmadan alanın altına yürür, yalnız temas edince karşılık verir, atlıları kısa çıkışlar yapar (`u.yavas` ile hız) · `tut` yerini korur · `muhafiz` komutan, ordunun arkasında durur · `yedek` olay gelene kadar bekler · `cekil` haritadan çıkar.

### Temel mekanikler
- **Moral** kayıpla düşer; ok yiyen birlik 3 sn toparlanamaz; komutan yakınsa hızlı toparlanır. 0'a inince ya da asker %22'nin altına düşünce birlik bozulur.
- **Düzen** kovalama, dere geçişi ve kaçışta düşer; zırhı zayıflatır. Bozkır taktiği bunun üstüne kurulu: atlı okçu taciz eder, "Sahte Kaçış" düşmanı peşinden sürükler, dönen birlik 6 sn ×1.45 vurur.
- **Kanat/arka** saldırı ×1.3 / ×1.8. Atlı hücumu ×1.4–1.8, mızraklıya karşı yarıya iner.
- **Sur**: parçaların canı var; mancınık kendiliğinden döver, piyade kazar. Sağlam surun iki yanındaki birlikler çarpışmaz.
- **Arazi** (`SAVAS.x.arazi.bolgeler`, `tepeler`, `dere.gecit`): `orman` yavaşlatır, oku yarıya indirir, içindekini gizler (75 birimden yakına gelen görür); gizliyken saldıran ya da ok atan 6 sn pusu bonusu alır (×1.5, hedefe moral −15). `tepe` okçu menzili +%20, aşağıdan saldırana ×0.8. `bataklik` çok yavaş, düzen bozar, atlı hücumu yok. `dere` geçit dışında yavaş. `pusu:1` olan korulara dizilişte birlik konabilir.
- **Özel birlikler**: `fil` (korku aurası, panikleyince iki tarafı çiğner), `atesDeve` (yaklaşan fili paniğe sürükler, tükenir; plan onu ilk file salar), `topcu` (yalnız dururken atar, yayılan hasar), `yeniceri` tüfekli (duman, atlıya moral hasarı), `tirpanli` (4 sn temastan sonra tükenir, `aralik` birliklere karşı zayıf), `falanks` (önden güçlü, yandan zayıf), cirit (file ek moral hasarı). Kuşatma makineleri dost birliğin yolunu tıkamaz.
- **Diğer arazi**: `siper` (hendek, kazık, araba; atlı ve fil aşamaz, ucundan dolanır), dikdörtgen `engeller` (`su`, `ucurum`), `sis` (görüş yarıçapı), `hava:'kar'`.
- **Ordu çözülmesi**: 20 sn'den sonra bir tarafın sağlam birliği başlangıcın %30'unun altına düşerse kalanların morali eriyerek düşer.
- **Yeni birlikler**: `hatPiyade`, `muhafizPiyade` (tüfek + süngü, atlıya karşı ×1.5), `kirasiyer`, `husar`. Tüfekli ya da menzilli bir birliği düşman komutanı yapma: menzile girmek için öne yürüyüp kendini harcar (Waterloo'da ölçüldü); komutana `agirPiyade` ya da atlı ver.
- **Görünürlük**: `u.gorulur` düşman tarafı görüyor mu. Yapay zekâ ve okçular yalnız görüneni hedefler; oyuncu görünmeyen düşmanı çizmez.

### Savaş planları (`PLANLAR`, `planDusun`)
Oyuncunun elle emir vermediği her birlik (`u.elle=0`) plana göre düşünür. Elle emir verilen birlik plandan çıkar; "Plana bırak" geri alır. Plan değişince bütün birlikler plana döner.
Roller (`u.rol`): `sol`, `merkez`, `sag` dizilişte konuma göre (x'in üçte biri), komutan `yedek`; oyuncu dizilişte "Rolünü değiştir" ile sabitleyebilir.
`savunma` yerini koru, atlılar dostuyla çarpışanı yandan vurur · `yipratma` atlı okçular taciz, ağırlar zayıflayana dalar · `hilal` merkeze hücum gelince merkez kontrollü çekilir (`cekiliyor`, düşmanı kovalamaya çeker), kanatlar yandan sarar, merkez dönüp vurur · `pusu` korudakiler gizli bekler (yakına gelen ya da dostumuzla çarpışan düşmana baskın), atlı okçular düşmanı korulara çeker · `hucum` herkes saldırır, kuşatmada piyade kapıya · `elle` plan yok.
Komutan her planda sağlam düşman yaklaşınca kenara çekilir, yalnız çözülen ve çevresi boş düşmana dalar.
Savaşa uyum (`SAVAS.x.planAyar[plan]`): `hatY` ön hattın kayacağı y, `sabir` hareketsizlikten sonra ileri kayma süresi (vars. 18 sn, adım 110, en çok `maxIleri` 440), `pusuSabir`. `zayifPlan[plan]` seçicide uyarı metni. Kuşatmada her planın ortak bir sur aşaması var (mancınık menzile, piyade gediği bekler, gedikten geçiş `hareket` içinde). Bir plan "donuyorsa" önce `planAyar` ile çöz, planın kendisini değiştirmeden önce bütün savaşlarda ölç.

## Her değişiklikten sonra
1. `node tools/duman.js telefon` ve `node tools/duman.js masa`: ikisi de `ERRS none` demeli. Ekran görüntüleri `tools/out/` altında; değişen ekranlara gerçekten bak.
2. Savaş sayısı, birlik ya da yapay zekâ değiştiyse `node tools/denge.js 6` ile önce ve sonra ölç. Hedefler aşağıda.
3. `DEGISIKLIKLER.md`'ye kısa not.
(Playwright kökteki `tools/node_modules`'tan gelir: `cd ../tools && npm install`. Tarayıcı `/usr/bin/google-chrome`; başkası için `CHROME=` ver.)

## Denge hedefleri (`tools/denge.js`)
Bot tarzları: **pasif** (hiç emir yok), **saf** (herkes en yakına saldırır), **taktik** (elle taciz, sahte kaçış, kopmuş birliğe hücum, komutanı koru); bu üçü "Tam elle" planla oynar. Ayrıca **plan:X**: hiç elle emir vermeden yalnız X planı. Botlar savaşın `testS` bayraklarıyla (genelde tarihî kararlar) oynar; kararların etkisini görmek için bayrakları boşaltıp bir kez de öyle ölç. `TARZ=…`, `SADECE=…`, `IZ=plan:hilal`.
- Pasif hiçbir savaşı kazanmamalı (bilinçli istisnalar `docs/tasarim.md`'de: Otlukbeli araba siperiyle, Ankara bütün tarihî kararlarla).
- Düşman planı olan savaşlarda her planı `DPLAN=merkez|kanat|bekle` ile ayrıca ölç.
- Önerilen plan ≥%50 kazanmalı; plansız "saf" saldırı ondan kötü olmalı.
- Kararlar hissedilmeli: tarihî kararlarla ve kararsız kazanma oranı ya da kayıp belirgin farklı olmalı.
Son ölçüm `docs/tasarim.md` içinde.

## Yeni komutan eklemek
`sefer-yazimi` becerisini kullan (`/.claude/skills/sefer-yazimi/`). Kısaca: önce araştırma ve kaynak listesi, sonra bölüm planı onayı, sonra veri (`SEFER`, `SAVAS`), en son test ve denge.
