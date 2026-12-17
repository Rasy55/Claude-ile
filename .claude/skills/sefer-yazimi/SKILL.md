---
name: sefer-yazimi
description: Komutanın Yolu (seferler/) oyununa yeni bir tarihi komutan seferi, bölüm, karar ya da savaş ekler veya var olanı düzeltir. Araştırma ve kaynak doğrulama, bölüm planı, SEFER/SAVAS veri şablonları, "Tarihte" kutusu yazımı, savaş senaryosu kurma ve denge ölçümü bu becerinin konusudur. Kullanıcı "yeni komutan", "Fatih seferi", "İskender", "Hannibal", "yeni bölüm", "yeni savaş", "sefer ekle", "tarih yanlış" dediğinde kullan.
---

# Sefer yazımı (Komutanın Yolu)

Önce `seferler/CLAUDE.md`'yi oku. Sıra: **araştır → planla ve onay al → yaz → test et ve ölç**.

## 1. Araştır
- Komutanın hayatından 4–6 dönüm noktası seç; en az 3'ü oynanabilir savaş olsun (meydan, kuşatma, pusu/öncü gibi çeşit).
- Her bölüm için web araması yap: tarih, yer, karşı taraf, gerçekte verilen kararlar, sonuç. En az iki bağımsız kaynak.
- Tartışmalı bilgiyi (ordu sayıları, rivayetler, ünlü sözler) ayır: ya yazma ya da "rivayete göre / bazı kaynaklara göre" de.
- Kaynak listesini PR açıklamasına koy.

## 2. Planla ve onay al
Kullanıcıya kısa bir tablo sun: bölüm · yıl · savaş türü · 2–3 karar (hangisi tarihî) · kararın savaşa etkisi. Onay gelmeden büyük kod yazma.

İyi karar: iki seçeneğin de makul bir gerekçesi vardır, biri tarihî olandır, etkisi savaşta hissedilir. Kötü karar: bariz doğru cevaplı, etkisiz ya da anakronik.

## 3. Yaz
Her sefer kendi dosyasındadır: `seferler/src/seferler/<id>.js`. Örnek olarak `iskender.js` ya da `timur.js`'e bak. Dosya üç şey yapar: `SEFERLER.push({...})` (sefer bilgisi, harita, bölümler), `Object.assign(SAVAS,{...})`, `Object.assign(SAHNELER,{...})` (ara sahneler). Sıra `build.py` içindeki `sefer_sira` listesindedir; yeni seferi oraya ekle. Kayıt anahtarı kendiliğinden `komutaninYolu1_<id>` olur.

Ara sahne: her seferde bir açılış (`acilis`), önemli savaşlardan önce birer sahne, bir de kapanış. 12–16 sn, 2–3 altyazı. Yazdıktan sonra `node tools/sahneler.js <önek>` ile üç kareye bak; insan, at ve gemi orantısını, katman sırasını ve okunurluğu kontrol et.

Bölüm şablonu:
```js
{id:'istanbul',yil:'1453',yer:'Konstantinopolis',baslik:'…',harita:[lon,lat],sahne:'kale',ozet:'…',
 adimlar:[
  {tip:'sayfa',metin:`…`},
  {tip:'karar',soru:'…',secenekler:[
    {ad:'…',acik:'…',etki:{moral:10},bayrak:'gemiler',tarih:1,sonuc:'…'},
    {ad:'…',acik:'…',etki:{hazine:-10},sonuc:'…'}],
   tarihte:'…'},
  {tip:'savas',id:'istanbul'},
  {tip:'sayfa',kosul:S=>S.bayrak.x,metin:`…`}]}
```
Savaş şablonu (`SAVAS`): `ad, yil, hedef:'komutan'|'hepsi'|'gecis', renk:[biz,onlar], deployY, arazi:{zemin, tepeler, dere?, bolgeler?, kale?, sis?, hava?}, engeller?, duvar?, hedefMetin, komutanMetin, ipucu:[…], oneriPlan, zayifPlan?, testS, kur(B,S){…}, etkiler(S,b), olaylar:[{kos,yap}], tarihte`.
- `birlik()` yalnız bilinen seçenekleri kopyalar; kendi işaretin için dönen nesneye yaz: `e(...).donek=1`.
- Oyuncu dünyanın altında (y büyük), düşman üstte. Alan 600×900.
- Kararların etkisini `kur` içinde bayraklara bağla ve `etkiler(S,b)` ile listele ki diziliş penceresinde görünsün.
- Her yeni sefere `src/kitap.js` içinde 5–8 kaynaklı kart ve `src/08-sistemler.js` içinde `YETENEK.<id>` ile iki komutan hamlesi ekle.
- Düşman komutanını tüfekli/menzilli birlik yapma; öne yürüyüp kendini harcar.
- Denge: `testS` ile tarihî kararlarla ölç, sonra bayrakları boşaltıp bir kez daha ölç. Kararların farkı sayılarda görünmeli.
- Yeni birlik türü gerekirse `T`'ye ekle; yeni mekanik gerekirse önce kullanıcıya sor.

Metin: Türkçe, sade, kısa cümleler. Bir sayfa telefonda kaydırmasız sığmalı (~60 kelime). Özel adların yaygın Türkçe yazımını kullan (Romanos Diogenes, Nizâmülmülk).

## 4. Test et ve ölç
1. `cd seferler && node tools/duman.js telefon && node tools/duman.js masa` → `ERRS none`. Yeni ekranların görüntüsüne bak.
2. `node tools/denge.js 6` → yeni savaş için hedefler: pasif 0, en önemli savaş için doğru taktik ≥%50 ve "saf" saldırı daha kötü. Gerekirse `denge.js`'deki taktik botu o savaşın taktiğine göre genişlet.
3. `docs/tasarim.md` ölçüm tablosunu ve `DEGISIKLIKLER.md`'yi güncelle.
4. Raporda neyin denenmediğini açıkça yaz (ör. gerçek oyuncu testi).
