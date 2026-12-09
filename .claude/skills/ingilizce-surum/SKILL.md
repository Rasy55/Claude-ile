---
name: ingilizce-surum
description: Kervan ve Kılıç'a İngilizce dil seçeneği eklemenin ve sürdürmenin yolu. Metinleri bir sözlüğe toplama, t() çeviri yardımcısı, dil seçimi, ekli ve değişkenli cümleler, çeviri tonu ve eksik çeviri denetimi bu becerinin konusudur. Kullanıcı "İngilizce", "English", "çeviri", "yerelleştirme", "localization", "yabancı oyuncu", "dil seçeneği" dediğinde ya da dil desteği eklendikten sonra yeni metin yazılırken kullan.
---

# İngilizce sürüm

Oyunun arayüzü Türkçedir. Özel adlar zaten İngilizcedir, bu yüzden İngilizce sürüm dünyayı değiştirmez, yalnız arayüzü çevirir. Bu büyük bir iştir: yaklaşık 6.800 kelime, 1.500 metin parçası (`python3 tools/metinler.py --say`). Aşamalı yap ve her aşamada oyun çalışır kalsın. **Varsayılan dil Türkçe kalır.**

## Mimari
- **`src/dil.js`** (yeni, `build.py` listesinde `data.js`'den hemen sonra):
  ```js
  const DIL={kod:(()=>{try{return localStorage.getItem('kk_dil')||'tr'}catch(e){return'tr'}})()};
  const EN={/* 'Türkçe kaynak metin': 'English text', … */};
  function t(s,...v){let r=DIL.kod==='en'&&EN[s]!=null?EN[s]:s;v.forEach((x,i)=>r=r.split('{'+i+'}').join(x));return r}
  ```
- **Anahtar, Türkçe metnin kendisidir.** Böylece kod okunur kalır ve çevrilmemiş metin Türkçe görünür, kırılmaz.
- **Değişkenli cümleler** `{0}`, `{1}` yer tutucu kullanır:
  ```js
  t('{0} ordusu {1} şehrini kuşattı.',kn,cn)
  ```
  Türkçe ekler için `hv()` çağrısı Türkçe dalda kalır. İngilizcede ek yoktur, bu yüzden ekli kalıplar için iki ayrı cümle tutmak gerekebilir:
  ```js
  DIL.kod==='en'?`Attack ${c.name}`:`${c.name}’${hv(c.name,'a')} hücum`
  ```
- **Dil seçimi:** başlangıç ekranında ve ayarlarda TR/EN düğmesi. Seçim `kk_dil`'e yazılır, sayfa yeniden çizilir.
- **Kayıt:** günlük (`G.log`) yazıldığı dilde kalır. Bu kabul edilebilir; dil değişince eski günlük çevrilmez.
- **HTML parçaları** (`body.html` yardım metni gibi uzun metinler): `data-t` öznitelikli öğeler ya da İngilizce yardım için ayrı bir `<template>`.

## Aşamalar
Her aşamadan sonra derle ve bütün testleri çalıştır. Türkçe sürüm hiç değişmemiş olmalı.
1. **Altyapı:** `dil.js`, `t()` ve dil düğmesi; hiçbir metin henüz çevrilmez.
2. **Arayüz iskeleti:** sekmeler, kaynak adları (`GOODS`), bina ve birim adları, düğmeler, başlangıç ekranı.
3. **Paneller:** şehir, pazar, ordu, diplomasi, halk, hane.
4. **Olaylar ve pencereler:** `turn.js`, `realm.js`, `intrigue.js`, `king.js` (en büyük kısım).
5. **Savaş, kuşatma, hedefler, öğretici, yardım ve tarihçe.**

Her dosyayı çevirirken `python3 tools/metinler.py src/<dosya>.js` ile metinleri listele ve hiçbirini atlamadığını kontrol et.

## Çeviri tonu
- Dönem havası taşıyan ama sade İngilizce: "Your lordship", "the King summons you to court". Shakespeare taklidi yapma.
- **Terimler:**
  - tur = season
  - ün = renown
  - güvenilirlik = trust
  - divan = council
  - şansölye = chancellor
  - mareşal = marshal
  - kâhya = steward
  - casusbaşı = spymaster
  - hırs = ambition
  - başarım = achievement
  - gedik = breach
  - garnizon = garrison
- Sayı biçimi İngilizcede nokta ondalık: `f1()` dil koduna bakmalı.
- Düğme metinleri kısa kalsın; İngilizce genellikle daha kısadır ama "Declare independence" gibi uzun olanlar telefonda taşabilir.

## Denetim
- **Eksik çeviri:** EN modunda oyunu oynatan bir test, DOM'da Türkçe harf (`çğıöşü`) içeren görünür metin parçalarını listelesin. Özel adlar hariç; bunu bir test olarak `tools/tests/ingilizce.js` hâline getir.
- **Taşma:** telefonda (390px) bütün sekmelerin EN ekran görüntüsünü al (`gorsel-dil`).
- **Yeni metin kuralı:** dil desteği eklendikten sonra her yeni metin `t()` ile yazılır ve İngilizcesi aynı değişiklikte `EN`'e eklenir. Bunu `CLAUDE.md`'ye kural olarak ekle.
