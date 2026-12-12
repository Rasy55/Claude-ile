# Taç ve Gölge: Claude için kısa rehber

Kervan ve Kılıç'tan ayrı bir oyundur; kökteki CLAUDE.md'nin genel kuralları (Türkçe konuş, özgünlük, ölç sonra söyle, dürüst rapor, git akışı) burada da geçerli.

- **Özgünlük:** Tür tanıdık (hanedan entrikası, konsey), ama dünya, ad, unvan ve arma bizim. Var olan dizi ve kitapların adlarını, kurumlarını, ailelerini kullanma.
- **Derleme:** `python3 build.py`, ardından `node tools/tests/duman.js telefon` ve `node tools/tests/duman.js masa` (ikisi de "ERRS none" demeli). Ayrıca `node tools/tests/kart.js`, `node tools/tests/kayit.js`, `node tools/tests/kayit-tasi.js`, `node tools/tests/olaylar.js` (her olayı rastgele seçeneklerle oynatır) ve `node tools/tests/bulut.js` (sahte claude.ai ile hesaba kayıt; eski sürüm kayıtları `tools/kayitlar/`; yeni sürüm çıkınca `node tools/kayit-uret.js eski.html kNNN` ile bir örnek ekle).
- **Denge:** Kural, ekonomi ya da yapay zekâ değişince `node tools/sim.js 30 dengeli|hirsli|rastgele` ile önce ve sonra ölç. Hedefler `docs/tasarim.md` → Ölçütler.
- **Durum:** `G` (konsolda `__K.G`). Rastgelelik yalnız `R()`; `Math.random` oyun mantığında yok. Kayıt anahtarı `tacgolge1`; `G`'ye alan eklersen eski kayıtta olmayabileceğini varsay.
- **Pencereler:** Ayda en çok 2 isteğe bağlı olay. Zorunlu olanlar (soruşturma, söz, borç) sayılmaz.
- Türkçe metin, görsel dil ve olay yazımı için kervan becerileri (`turkce-metin`, `gorsel-dil`, `olay-yazimi`) burada da uyarlanarak kullanılabilir.
