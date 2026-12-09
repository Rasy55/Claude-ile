---
name: hata-avi
description: Kervan ve Kılıç'taki bir hatayı yeniden üretir, kök nedenini bulur, düzeltir ve geri gelmemesi için kalıcı bir test bırakır. Tohum ve kayıtla durum kurma, konsoldan G durumunu inceleme, en küçük örneğe indirme, eski sürümle karşılaştırma (git bisect) ve oyun testi raporlarındaki hata listelerini toplu işleme bu becerinin konusudur. Kullanıcı "hata", "bug", "çalışmıyor", "takıldı", "donuyor", "yanlış gösteriyor", "NaN", "undefined", "konsolda hata" dediğinde ya da oyun testi raporu hata listelediğinde kullan.
---

# Hata avı

Amaç yalnız belirtiyi susturmak değil: nedeni bulmak ve aynı hatanın bir daha gelmeyeceğini bir testle güvenceye almak.

## 0. Önce ortamı ele
Kullanıcı "bozuldu" dediğinde koda dokunmadan önce ortamı kontrol et:
- Tarayıcı eski, önbellekteki bir sürümü mü gösteriyor?
- Yayınlanan sürüm (artifact) ile depodaki `index.html` aynı mı?
- Kullanıcı başka bir kayıt yuvasında mı?

Bulduğunu söyle. Önceki bir açıklaman yanlış çıktıysa bunu bir sonraki raporda açıkça düzelt.

## 1. Yeniden üret
Hatanın gerçekten olduğunu kendi gözünle görmeden düzeltmeye başlama.
- **Hızlı deneme düzeneği:** Playwright ile oyunu aç, `__S` üzerinden durumu kur, sonucu oku:
  ```js
  const {chromium}=require('playwright');const L=require('./lib');   // tools/ içinden çalıştır
  (async()=>{const b=await chromium.launch(),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.stack));
   await p.route(/fonts\./,r=>r.abort());await p.goto(L.GAME);await p.click('#startBtn');
   await p.evaluate(()=>{const G=__S.G;G.pc.gold=5000;G.indep=true; /* durumu kur */});
   await p.evaluate(()=>__S.endTurn());console.log(errs);await b.close()})();
  ```
  Dosyayı `tools/out/` altına koy; geçici dosyalar depoya girmez.
- **Pencereler:** `endTurn` pencere bekleyebilir. Otomatik tıklayıcı (`setInterval` ile `#dlgA button` tıkla) kullan; kalıp `tools/tests/hedefler.js`'de.
- **Belirli bir an:** oyuncunun kaydı varsa `kayit-uyumu` becerisindeki yolla aç. Yoksa `tools/kayit-al.js` ile benzer bir durum üret.
- **Tohum:** `G.seed` ve `R` tohumludur. Aynı kayıttan aynı tur sonu aynı sonucu verir; bu yeniden üretmeyi kolaylaştırır.
- **Telefona özgü hatalar:** `devices['iPhone 13']` bağlamı (kalıp: `tools/tests/savas-telefon.js`).

## 2. Daralt
- Konsol yığınındaki satır, **derlenmiş** `index.html`'in satırıdır. Kaynağa dönmek için hatalı fonksiyon adını `grep -n "function ad\|ad=function" src/*.js` ile ara. Sarmalayıcı zincirinde birden çok tanım çıkabilir; **en son derlenen** (build.py sırası) asıl çalışandır.
- Sarmalayıcı zincirinden şüpheleniyorsan her katmanı ayrı dene. Sık nedenler:
  - Bir sarmalayıcı dönüş değerini ya da `await`'i yutuyor.
  - `const` ile tanımlanmış bir şey sarmalanmaya çalışılmış.
- **NaN ve undefined:** çoğunlukla eski kayıtta olmayan bir alan ya da sıfıra bölmedir. `(x||0)`, `Math.max(1,…)`.
- **Ne zaman başladı?**
  ```bash
  git bisect start HEAD <iyi-commit>
  git bisect run sh -c 'python3 build.py tools/out/b.html && GAME=tools/out/b.html node tools/out/dene.js'
  ```
  Deneme betiği hata varsa 1 ile çıkmalı. İş bitince `git bisect reset`.

## 3. Düzelt
- Nedeni düzelt, belirtiyi değil. Aynı kalıbın başka yerde de olup olmadığını `grep` ile ara (ör. bir yerde `works[k]=G.turn` hatası çıktıysa benzer `0`-yanlış karşılaştırmalarını ara).
- Düzeltme kaynakta yapılır (`src/`), sonra derlenir. `index.html`'i elle düzenleme.

## 4. Kalıcı test
- Hatayı yakalayan küçük bir test yaz ya da var olan bir teste bir doğrulama ekle. Test, düzeltmeden önce kalmalı, sonra geçmeli; bunu bir kez gerçekten gör.
- Kayda bağlı hataysa kaydı `tools/kayitlar/` altına ekle.
- Ardından `derle-yayinla` adımları: derle, lint, bütün testler.

## Hata oyunu dondurmasın
Bugün (2026-12) oyunda yakalanmamış hatalar için genel bir yakalayıcı yok. Tur sonunda bir hata fırlarsa `endTurn`'ün `finally` bloğu meşgul durumunu kaldırır, ama oyuncu ne olduğunu bilmez. Bu konuya dokunan bir işte şunları uygula ya da öner:
- `window.onerror` ve `unhandledrejection` için oyunun kendi üslubunda, dostça bir kart göster. İçinde "Devam et" ve "Ayrıntıları kopyala" düğmeleri olsun. Kopyalanan ayrıntı: ileti, yığın, sürüm, tur, tohum ve son günlük satırları.
- Hata veren bir durumdan kayıt yazma; son iyi kayıt kalsın (`kayit-uyumu`).
- Sına: bir hatayı bilerek fırlat ve kartın çıktığını, oyunun sürdüğünü, kaydın sağlam kaldığını doğrula. Fırlatma, yalnız `?qa=1` adres parametresiyle açılan bir test kancasının arkasında olsun.

## Oyun testi raporundaki hata listesi
1. Raporlardaki hataları tek bir listeye çıkar (`docs/oyun-testleri/`).
2. Her birini **önem** (oyun bozuluyor / yanlış bilgi / görünüş) ve **sıklık** ile sırala.
3. Her birini önce yeniden üretmeyi dene. Üretilemeyenleri "üretilemedi" diye işaretle; tahminle düzeltme yapma.
4. Düzeltilenleri `DEGISIKLIKLER.md`'de "Düzeltmeler" altında topla.

*Esinlenilen kaynak: Xyloforge game-detail-bar §12 (hata kartı) ve §14 (önce ortamı ele, yanlış iddiayı düzelt), MIT. Bkz. `.claude/skills/KAYNAKLAR.md`.*
