---
name: erisilebilirlik
description: Kervan ve Kılıç'ı herkesin oynayabilmesi için denetler ve düzeltir. Renk körlüğü (bilginin yalnız renkle verilmemesi), kontrast, yazı boyutu, dokunma hedefi, klavyeyle oynama, odak görünürlüğü, ekran okuyucu etiketleri (aria) ve hareketi azaltma bu becerinin konusudur. Kullanıcı "erişilebilirlik", "renk körü", "okunmuyor", "yazı küçük", "klavye", "ekran okuyucu", "kontrast" dediğinde, yeni bir panel ya da pencere eklendiğinde ve yayın öncesi denetimde kullan.
---

# Erişilebilirlik

Strateji oyunları çok sayıda küçük sayı ve renk kodu kullanır. Bu, renk körü, az gören ya da yalnız klavye kullanan oyuncuları dışarıda bırakabilir. Hedef WCAG 2.2 AA'ya yakın, oyunun ruhunu bozmadan.

## Kontrol listesi
1. **Renk tek başına bilgi taşımasın.**
   - Artı ve eksi değerler yalnız yeşil/kırmızı değil, `+`/`−` işaretiyle de verilsin.
   - Krallık renkleri haritada bayrak simgesi ve ad şeridiyle desteklensin (`ribbon`).
   - Kart türleri renk yanında simge ve ad taşısın.
2. **Kontrast:**
   - Normal yazı ≥ 4.5:1, büyük yazı ve simgeler ≥ 3:1.
   - Koyu zeminde `--muted` (`#b9a881` / `#211b14`) sınırdadır; küçük yazıda dikkat et.
   - Parşömen üstünde `--cardink` kullan.
3. **Yazı boyutu:** gövde ≥ 14px, telefonda ≥ 13px. Önemli sayılar küçültülmesin. Tarayıcı yakınlaştırmasında (%200) düzen bozulmasın.
4. **Dokunma hedefi:** ≥ 40×40px (telefon). Yan yana küçük düğmeler arasında boşluk bırak.
5. **Klavye:**
   - Bütün düğmeler `button` olsun (tıklanabilir `div` değil). Değilse `role="button"`, `tabindex="0"` ve Enter/Boşluk desteği ekle.
   - Pencere (`#dlg`) açılınca odak pencereye gitsin, Tab pencere içinde dolaşsın, Esc kapatılabilir pencereyi kapatsın.
   - Odak görünür olsun (`:focus-visible` çerçevesi, altın renk).
6. **Ekran okuyucu:**
   - Simgeli düğmelerde `aria-label` olsun (örnekler: ses düğmesi, kayıt silme düğmesi).
   - Seçili sekme `aria-selected`, açık-kapalı düğmeler `aria-pressed` taşısın.
   - Tur raporu ve önemli günlük satırları için `aria-live="polite"` bir alan.
   - Süs SVG'leri `aria-hidden="true"` olsun (`thumb` bunu yapıyor).
7. **Hareket:**
   - `prefers-reduced-motion: reduce` altında sürekli ve büyük animasyonlar dursun.
   - Ekran sallanması ve yanıp sönme 3 Hz'i geçmesin.
8. **Zaman baskısı:** oyunda gerçek zamanlı süre yok; böyle kalsın. Savaş da tur bazlıdır.
9. **Ayarlar oyundan önce ulaşılabilir olsun:** ses, hareketi azaltma ve yazı boyutu başlangıç ekranından da açılabilsin. Ayarlar kayıttan ayrı saklansın.
   - Yazı boyutu ayarı en az üç basamaklı olsun ve düzen bunların hepsinde dayansın.
   - Hareketi azaltma ayarı varsayılanını `prefers-reduced-motion`'dan alsın.
10. **Işık çakması:** saniyede üçten fazla tam ekran parlama olmasın.
11. **Sesin bir de görüntüsü olsun:** bilgi taşıyan her ses (savaş borusu, kötü haber) ekranda da bir işaretle gelsin. Ses kapalı oynayan biri hiçbir şeyi kaçırmamalı.

## Otomatik denetim
- **axe-core:** Playwright'a enjekte et (`npm i axe-core` ile `tools/` altına, ya da `require.resolve('axe-core')` mevcutsa). Başlangıç ekranında, şehir görünümünde, her sekmede, bir pencerede ve savaş ekranında `axe.run()` çalıştır; `serious` ve `critical` ihlalleri listele. Bunu bir test hâline getirmek istersen `tools/tests/erisilebilirlik.js` olarak yaz ve listeye ekle.
- **Renk körlüğü görünümü:** `node tools/renk-korlugu.js` şehir ve harita için hazır çalışır. Kendi testinde kullanmak istersen Chromium bunu başsız olarak yapar:
  ```js
  const cdp=await p.context().newCDPSession(p);
  for(const t of ['protanopia','deuteranopia','tritanopia','achromatopsia']){
    await cdp.send('Emulation.setEmulatedVisionDeficiency',{type:t});
    await p.screenshot({path:SH+'renk_'+t+'.png'})}
  await cdp.send('Emulation.setEmulatedVisionDeficiency',{type:'none'});
  ```
  Haritada krallıklar, savaşta taraflar ve artı/eksi değerler hâlâ ayırt edilebiliyor mu?
- **Klavye turu:** Playwright'ta yalnız `Tab`/`Enter` ile oyunu başlat, bir bina geliştir, turu bitir, pencereyi kapat. Takılınan yeri raporla.
- **Etiketsiz düğmeler:**
  ```js
  [...document.querySelectorAll('button')].filter(b=>!b.textContent.trim()&&!b.getAttribute('aria-label'))
  ```

## Bilinen bulgular (henüz düzeltilmedi)
- **2026-12, döteranopi:** haritada Ironcrag (kırmızı `#a8443a`) ile Khanmoor (altın `#c99a2e`) bayrakları ve gösterge noktaları neredeyse aynı zeytin tonunda görünüyor. Bluecoast (`#2a8a9a`) ile Flintgate (`#7a6a9a`) de birbirine yakın.
  - Hafifleten şey: bölge adları haritada yazılı.
  - Öneri: bayraklara krallık amblemini (`KING[k].em`) ekle, gösterge noktalarını amblem simgesiyle değiştir. Gerekirse bir rengin parlaklığını ayır (biri açık, biri koyu).
  - Görüntüler `node tools/renk-korlugu.js` ile yeniden üretilir.

## Rapor
Bulguları önem sırasına koy: oynanamaz, zor, rahatsız edici. Her bulgu için dosya, düzeltme ve ekran görüntüsü ver. Düzeltmelerden sonra testleri çalıştır ve görünüşü `gorsel-dil` ile kontrol et.

*Esinlenilen kaynak: Xyloforge game-detail-bar §9d (erişilebilirlik; Chromium görme bozukluğu öykünmesi), MIT. Bkz. `.claude/skills/KAYNAKLAR.md`.*
