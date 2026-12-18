---
name: muhur-olcum
description: Beş Mühür (muhur/) oyununun dengesini ve bitirilebilirliğini botla ölçer. Boss kazanma oranları, düşman öldürme süreleri, tam oyunda seviye ilerleyişi ve ölüm yerleri. Beş Mühür'de sınıf, yetenek, düşman, boss, XP ya da görev sayılarını değiştirmeden önce ve sonra, "zor", "kolay", "dengesiz", "takılıyor", "bitirilemiyor" denildiğinde ya da bir sürüm öncesinde kullan; tahminle ayar yapma.
---

# Beş Mühür ölçümü

Bot (`muhur/tools/bot.js`) oyunu gerçek kurallarla oynar: BFS ile yol bulur, görev alır/teslim eder, uyarı alanlarından kaçar, büyü keser, iksir içer; büyücüde kaçarak savaşır. Sonuçlar insan oyuncunun birebir aynısı değildir ama karşılaştırma için tutarlıdır (tohumlu).

## 1. Önce ölç (değişiklikten önce)
```bash
cd muhur && python3 build.py
node tools/denge.js boss hepsi 5     # her sınıf × her boss: kazanma, süre, kalan can, kaybedilen denemelerde boss'un indiği can ve öldüren
node tools/denge.js mob hepsi        # 2/6/10/14/18. seviyede tek düşman ve üçlü paket
```
Çıktıyı not et. Boss tablosunda kaybedilen her deneme `boss%X@Ts(öldüren)` biçiminde: X ne kadar düşükse kayıp o kadar yakın.

## 2. Değiştir, sonra aynı komutlarla ölç
Hedefler (`muhur/CLAUDE.md`):
- Boss: Savaşçı ve Işık Muhafızı ≥%80, Büyücü ≥%50; süre 50–180 sn.
- Tek düşman 4–15 sn; üçlü paketten sağ çıkılır.

## 3. Büyük değişiklikte tam oyun
```bash
node tools/oyna.js savasci 5 a 1234   # sınıf, oyun saati sınırı, yetenek seçimi (a|b), tohum
```
- `SEVİYE` satırı: boss'lara 5 · 9 · 13 · 16–17 · 20. seviyede varılmalı. Fazlaysa düşman/görev XP'si, azsa tersi.
- `ÖLÜM` ve `tools/out/oyna_<sinif>.json` → `olcum.olum`: ölümler bir yerde/düşmanda yığılıyorsa o düşman ya da kamp fazla sert.
- `TAKILDI`: 1200 sn görev ilerlemesi yok. Önce gerçek oyunda da olabilir mi diye bak (yeniden doğmayan düşman, ulaşılamayan hedef, açık kalan pencere...). Bot hatasıysa `bot.js`'i düzelt; oyun hatasıysa oyunu.
- Ekran görüntüleri: `tools/out/shots/oyna_<sinif>_<harita>.png`, `takildi_<sinif>.png`.

## 4. Raporla
Önce/sonra tablosu ver; `muhur/docs/tasarim.md` "Ölçümler" ve "Ölçümle yapılan ayarlar" bölümlerini güncelle. Ölçmediğin şeyi "dengeli" diye yazma.

## Tuzaklar
- Oyuncu ölünce boss sıfırlanır; boss'un canına ölümden sonra bakma (`denge.js` dövüş boyunca en düşük canı tutar).
- `W.dokunYon` botun hareket girişidir; `__M.adim` görüntü çizmez, ekran görüntüsünden önce gerçek zamanla birkaç kare bekle.
- Rastgelelik tohumla tekrarlanır (`BOT.kur(sinif,{tohum})`); hatayı yeniden üretirken aynı tohumu kullan.
