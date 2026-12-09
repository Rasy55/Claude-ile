---
name: gorsel-zenginlestirme
description: Kervan ve Kılıç'a elle çizilmiş SVG görseller ekleme yolu. Olay sahneleri, bina ve şehir çizimleri, savaş ve kuşatma resimleri, mevsim ve gece-gündüz havası ile arayüz süsleri bu yoldan eklenir. art.js yardımcıları (house, hall, tower, tree, fence, sheep, person, flagPole, crate, barrel…) kullanılır, önce ve sonra ekran görüntüsü alınır, performans ve hareket-azaltma bütçesine uyulur. Kullanıcı "görsel ekle", "daha güzel görünsün", "resim/çizim/illüstrasyon", "sahne", "ekran boş/sade/sıkıcı", "atmosfer", "mevsim görünümü", "gece", "süsle" dediğinde ya da yeni bir pencere veya ekran tasarlanıyorsa bu beceriyi kullan. Renk ve stil kuralları için gorsel-dil, canlandırma için oyun-hissi becerisiyle birlikte çalışır.
---

# Görsel zenginleştirme

Oyunun bütün resimleri koddan çizilir. Dış görsel dosyası yoktur ve her şey `index.html` içindedir. Bu beceri, bu kuralı bozmadan yeni bir görselin nasıl ekleneceğini anlatır. Renk paleti, çizgi kalınlığı ve harita ya da savaş üslubu `gorsel-dil` becerisindedir; önce ona göz at.

## 1. Nereye görsel? Önce boşluğu bul

Görsel, oyuncunun **uzun baktığı ama az şey gördüğü** yere konur. Her yere süs eklemek ekranı bulandırır. Adaylar:

| Yer | Şimdiki durum | Not |
|---|---|---|
| Olay pencereleri (`choose`, turn.js) | **Var (1.2.2):** `evScene(icon)` ile simgeye göre sahne. | src/sahne.js |
| Hırs aşaması, zafer, şehir alma, naiplik | **Var (1.2.3):** `evScene(icon,{tur,kutla})`; `kutla:1` flama ve saçılan yaprak ekler, `tur:'zafer'` kale sahnesi. | sahne.js, goals.js, turn.js `victory` |
| Şan defteri başarımı, görev tamamlama | **Var (1.2.3):** ayrı pencere yok (tur başına 2 pencere kuralı); tur raporunun üstüne küçük kutlama şeridi (`.evscene.mini`). | polish.js `UI.report` sarmalayıcısı |
| Tur raporu | **Var (1.2.4):** her turda mevsim şeridi (`tur:'mevsim'`: nehir kıyısı, mevsime göre tarla, ağaç ve gök; savaşta uzak ordugâh). Başarım turunda yerine kutlama şeridi çıkar. | sahne.js, polish.js `UI.report` |
| Halk, Pazar, Ordu, Diplomasi, Hanedan panelleri ve diyarda şehir bilgisi | **Var (1.2.5):** verilere bağlı şeritler. Halk sınıf oranında kalabalık, ordu 10 askere bir figür, hanedan aile üyeleri; şehirde nüfusa göre ev, sura göre duvar, araziye göre manzara. | polish.js `renderPane` sarmalayıcısı, `.evscene.pane` |
| Başlangıç ekranı | **Var (1.2.5):** ilkbahar Blackwater manzarası (`bas:1`, G olmadan çizer). | polish.js `showStart` |
| Divan ve entrika kişi kartları (ui_intr.js) | Simgeyle gösteriliyor. | Basit büst çizimi olabilir. |
| Günlük, Yapılar | Bilinçli olarak sahnesiz: biri kayıt listesi, öbüründe her binanın küçük resmi var. | |
| Kuşatma aşamaları (war.js) | Çizim var. | Aşamaya göre hasar katmanı eklenebilir. |

Bir seferde tek bir yer seç. Kullanıcıya iki üç seçenek sun ve öneriyi yaz (CLAUDE.md, "Önce seçenek").

## 2. Önce görüntü al

Görselsiz yerleri bulmak için `node tools/ekran-turu.js` bütün panellerin ve diyardaki her şehrin görüntüsünü `tools/out/tur/` altına çeker.

Değiştirmeden önce o ekranın masaüstü (1280×800) ve telefon (390×844, `deviceScaleFactor:2`) görüntüsünü al. Bir olayı zorla açmak için:

```js
// Playwright içinde, oyun başladıktan sonra
await p.evaluate(()=>choose('Örnek olay','fire','Metin…',[{t:'Seçenek'}]));
await (await p.$('.ov.show .box')).screenshot({path:'once.png'});
```

Hazır betikler: `node tools/sahne-zafer-goruntu.js` kutlama sahnelerini çeker; `node tools/sahne-goruntu.js` bütün sahne türlerini (masaüstü) ve yangın sahnesini (telefon) `tools/out/sahne/` altına çeker, çizim süresini yazar. "Önce" görüntüsü için yeni fonksiyonu geçici olarak boş döndür (`evScene=()=>''`).

## 3. Çiz: yardımcılarla, katman katman

**Yardımcılar** (`src/art.js`):

| Yardımcı | Çizdiği |
|---|---|
| `house(x,y,{w,h,d,rh,roof,wall,tf,chim,lit})` | 3/4 görünüşte ev; `tf` yarı ahşap, `lit` yanan pencere |
| `hall(x,y,{…})` | Uzun, saman ya da kiremit çatılı ev |
| `tower(x,y,r,h,{roof,cren,flag})` | Yuvarlak kule; `flag` bir **renk** olmalı |
| `tree(x,y,ölçek,iğneli)` | Ağaç |
| `fence`, `barrel`, `crate`, `sheep`, `person(x,y,renk)`, `flagPole(x,y,h,renk)`, `blade` | Küçük nesneler |
| `shadow`, `win`, `door`, `smoke`, `poly`, `P()` | Alt parçalar |
| `ROOFS` | Çatı renkleri |
| `ART_DEFS` | Desenler (`pt-tile`, `pt-thatch`, `pt-plank`, `pt-brick`) ve geçişler (`g-fire`, `g-cyl`); `artDefsOnce()` sayfaya bir kez ekler |

**Mevsim:** `AS` (0 ilkbahar, 1 yaz, 2 sonbahar, 3 kış) yardımcıların rengini ve karını belirler. Kendi çiziminde AS'yi `seasonOf(G.turn)` yap, işin bitince eski değerine **geri döndür**. Şehir çizimi de AS'yi kullanır.

**Katman sırası:** gök → uzak tepe (`shHills`) → yakın zemin → arkadaki yapılar → öndeki yapılar → kişiler ve nesneler → ışık ya da hava (ateş, gece örtüsü, veba tonu).

**Kırpma:** Pencere genişliği değişir. `viewBox="0 0 360 100"` ve `preserveAspectRatio="xMidYMax slice"` kullan. Böylece zemin ve kişiler hep görünür, geniş ekranda gökyüzünün üstü kırpılır. Önemli bir şeyi `y<35` bölgesine koyma.

**Renk:** Krallık rengi için `KC(k)` kullan; sancaklar böylece oyuncunun bağlı olduğu krallığa uyar. Sabit renkleri `gorsel-dil` paletinden seç. Renk körlüğü için anlam yalnızca renge bırakılmaz; olay penceresinde simge ve metin zaten vardır (`erisilebilirlik`).

**Erişilebilirlik:** Süs görseli `aria-hidden="true"` taşır; anlamı metin verir.

## 4. Bağla

- Yeni çizim kodu konuya göre bir dosyaya gider. Sahneler için `src/sahne.js` var. Yeni dosya açarsan `build.py` listesine, kullanılan yardımcılardan **sonra** ekle.
- Fonksiyonu hata yutacak biçimde yaz: `try{…}catch(e){return''}`. Bir çizim hatası olay penceresini kırmamalı.
- CSS'te telefon için ayrı yükseklik ver (`@media (max-width:700px)`).
- Canlandırma eklersen `oyun-hissi` becerisine uy ve `prefers-reduced-motion` listesine sınıfı ekle (`style.css`, `.chim`, `.glow` vb.).

## 5. Ölç ve bak

```bash
python3 build.py index.html && tools/lint.sh && tools/run-tests.sh
```

- **Sonra** görüntülerini al: masaüstü ve telefon, her sahne türü ve en az iki mevsim (biri kış). Görüntüye gerçekten bak. Şunları kontrol et:
  - kırpılan önemli parça
  - üst üste binen nesne
  - okunmayan metin
  - boş kalan alan
- **Süre:** Bir çizimin tek çağrısı 1 ms'nin altında kalmalı; `performance.now()` ile 100 çağrının ortalamasını al. Olay sahnesi ölçümü: ~0,02 ms.
- **Boyut:** `index.html` artışını yaz. Bir sahne türü yaklaşık 1–1,5 KB tutar; `performans` becerisindeki bütçeye bak.
- Konsol hatası (`pageerror`) olmamalı.

## 6. Özgünlük

Çizimler bizimdir. Var olan bir oyunun haritasını, binasını, karakterini ya da arayüz süslerini taklit etme. "X oyunundaki gibi" bir istek gelirse, ondan **tür** fikrini al (ör. "kale avlusu sahnesi"), görünüşünü değil.

## Rapor

```
Görsel: <nereye, kaç sahne/çizim türü>
Önce/sonra: <görüntü yolları>; index.html <a> → <b> karakter; çizim süresi <ms>
Bakılan: masaüstü/telefon, mevsimler <…>; bulunan ve düzeltilen kusurlar <…>
Bakılmayan: <…>
```
