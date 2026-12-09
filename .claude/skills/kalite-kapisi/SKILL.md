---
name: kalite-kapisi
description: Kervan ve Kılıç'ta bir özelliği, düzeltmeyi ya da sürümü "bitti" diye bildirmeden önce geçilen son kontrol listesi. Derleme ve testlerden işleyişe, his, görünüş, telefon, erişilebilirlik, metin, kayıt uyumu, denge ve belgeye kadar her alanı kısa sorularla tarar ve dürüst bir "yapıldı / denendi / denenmedi" raporu çıkarır. Bir işi bitirip kullanıcıya teslim etmeden önce, yayın ya da main'e alma öncesinde, ya da kullanıcı "bitti mi", "yayınlayalım mı", "hazır mı", "son kontrol" dediğinde kullan.
---

# Kalite kapısı

Bir test geçti diye iş bitmiş olmaz. Bu liste, "bitti" demeden önce neyin gerçekten yapıldığını, neyin denendiğini ve neyin denenmediğini ayırır. Her maddeye üç cevaptan birini ver:
- ✅ **yapıldı ve kanıtı var:** sayı, ekran görüntüsü ya da test çıktısı.
- ⚠️ **bilerek atlandı:** nedeniyle birlikte.
- ❌ **eksik.**

Bu işe dokunmayan maddeler "ilgisiz" diye geçilir. Eksik madde varsa iş bitmemiştir; kullanıcıya ya tamamla ya da açıkça söyle.

## 1. Çalışıyor mu
- [ ] `python3 build.py index.html` → `tools/lint.sh` "LINT temiz".
- [ ] `tools/run-tests.sh` → hepsi GEÇTİ (`kayit-uyumu` dahil).
- [ ] Yeni davranış için yeni bir test ya da var olan teste bir doğrulama eklendi (`mekanik-tasarimi`, `hata-avi`).
- [ ] Hata yolları denendi: yetersiz altın, boş ordu, bağımsızken ve kralken aynı ekran, eski kayıtla açılış.

## 2. Gözle görüldü mü
- [ ] Değişen her ekranın masaüstü (1280×800) ve telefon (390×844) görüntüsü alındı **ve bakıldı**. Taşma, kesilen yazı ve üst üste binen öğe yok (`gorsel-dil`).
- [ ] Önemli değişikliklerde önce/sonra görüntüleri kullanıcıya gösterildi.

## 3. Hissi var mı (oyuncunun eylemine dokunan işlerde)
- [ ] Eylem anında görüntü, ses ve hareketle cevap veriyor, büyüklüğüyle orantılı (`oyun-hissi`).
- [ ] Aynı anda tek ödül manşeti; turda en çok 2 isteğe bağlı pencere.
- [ ] Önemli sonuç gelmeden önce sezdiriliyor; pasif düğmenin nedeni yazılı.
- [ ] `prefers-reduced-motion` altında hareket duruyor.

## 4. Herkes oynayabilir mi
- [ ] Yeni bilgi yalnız renkle verilmiyor; `node tools/renk-korlugu.js` görüntüleri kontrol edildi (renk taşıyan işlerde).
- [ ] Yeni düğmeler `button`, simgeli olanlarda `aria-label` var, dokunma hedefi ≥40px (`erisilebilirlik`).

## 5. Metin
- [ ] Yeni metinler `turkce-metin` denetiminden geçti: ekler (`hv`), terimler, ton.
- [ ] Metin oyuncunun durumuna uyuyor (vasal / bağımsız / kral).
- [ ] Dünya bilgisiyle çelişmiyor (`dunya-bilgisi`).

## 6. Sayılar
- [ ] Denge etkileyen bir işse önce/sonra ölçüm tablosu var (`denge-olcumu`); "dengeli" sözü sayısız kullanılmadı.
- [ ] Performans bütçesi aşılmadı: `performans-telefon.js` sonucu ve dosya boyutu (`performans`).
- [ ] Kazanılanı keyfî alan ya da sınırsız kayıp veren bir şey eklenmedi.

## 7. Kayıt
- [ ] `G`'ye yeni alan eklendiyse eski kayıtta olmadığı varsayıldı ve göç kodu yazıldı (`kayit-uyumu`).
- [ ] Kayıt yapısı değiştiyse yeni bir örnek kayıt `tools/kayitlar/` altına eklendi.

## 8. Belgeler ve yayın
- [ ] `DEGISIKLIKLER.md` (oyuncu diliyle), gerekiyorsa `KILAVUZ.md` ve oyundaki yardım (`#help`) güncellendi.
- [ ] Yeni fiil eklendiyse `docs/tasarim/fiiller.md` güncellendi.
- [ ] Bir becerinin bilgisi eskidiyse (sayılar, dosya adları) o beceri güncellendi.
- [ ] `derle-yayinla`: yayın, commit, push; main'e alma kullanıcının onayıyla.

## Rapor biçimi
Kullanıcıya kısa ve dürüst bir özet ver:
- **Yapılanlar:** madde madde.
- **Nasıl denendi:** test adları, ölçüm sayıları, bakılan ekran görüntüleri.
- **Denenmeyenler:** ör. "gerçek telefonda denenmedi", "ses kulakla dinlenmedi", "yalnız 2 tohumla ölçüldü".
- **Bilinen eksikler ve sonraki adım.**

Önceki bir raporda yanlış ya da eksik bir şey söylediysen burada açıkça düzelt.

*Esinlenilen kaynaklar: Xyloforge game-detail-bar "Done checklist" ve §14 (dürüst rapor), gstack-game `/gate-check` fikri. İkisi de MIT. Bkz. `.claude/skills/KAYNAKLAR.md`.*
