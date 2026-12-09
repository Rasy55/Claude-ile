---
name: turkce-metin
description: Kervan ve Kılıç oyunundaki Türkçe metinleri yazar ve denetler. Ses uyumu ve ekler (özellikle değişken adlardan sonra gelen ekler), terim tutarlılığı, ton, büyük-küçük harf, sayı ve yüzde biçimi bu becerinin konusudur. Oyuna yeni olay, pencere, düğme, ipucu, başarım ya da yardım metni eklerken, metin değiştirirken, "yazım hatası", "Türkçesi garip", "metinleri gözden geçir" denildiğinde ya da bir oyun testi raporu metinle ilgili sorun bildirdiğinde kullan.
---

# Türkçe oyun metni

Oyuncu oyunu metin üzerinden anlar. Garip bir ek ya da tutarsız bir terim, oyunun ucuz görünmesine yol açar. Geçmişte çıkan hatalar:
- "Şansölyesın"
- "Wolfrock'e hücum"
- Kral değiştiği hâlde "Bir yıl geçti" yazması
- Bağımsızken "Kral Harold senin efendin" demesi

## Ses uyumu ve ekler
Özel adlar İngilizcedir ve oyun sırasında değişir. Bu yüzden ekler sabit yazılamaz.
- **Ek yardımcısı:** `hv(kelime,'a')`. Son ünlüye göre a/e, ı/i, u/ü, o/ö seçer: `${c.name}’${hv(c.name,'a')}` → "Wolfrock’a", "Whitebrook’a".
- Kesme işareti olarak oyunda `’` kullanılır, `'` değil.
- **Ünsüzle biten ek sorunları:** "-ya/-ye", "-sı/-si" gibi kaynaştırma harfleri `hv` ile çözülmez. En güvenlisi cümleyi ek gerektirmeyecek şekilde kurmaktır:
  - "Şansölye koltuğu artık senin." ("Şansölyesisin" yerine)
  - "Hedef: Wolfrock" ("Wolfrock'u hedefle" yerine)
- **Cinsiyet:** Türkçede zamir sorunu yoktur, ama evlilik gibi metinlerde `fem(ad)` ile kontrol gerekir (kadın-kadın evlilik önerisi hatası olmuştu).
- **Sayılar:** ondalıkta virgül kullan (`f1()` bunu yapar). Yüzde işareti sayıdan önce gelir: "%25".

## Terimler (oyunda tutarlı kalsın)

| Kavram | Kullan | Kullanma |
|---|---|---|
| tur (bir mevsim) | tur | raund, el |
| gold | altın | para (genel anlamı dışında) |
| prestige | ün | şöhret, prestij |
| trust | güvenilirlik | güven puanı |
| opinion | görüşü | ilişki puanı |
| liege | efendi, kral | lord (lord = vasal soylu) |
| council | divan | meclis (meclis yalnız tahta seçim için) |
| field battle | meydan savaşı | savaş alanı muharebesi |
| card order | emir (kartı) | hamle |
| breach | gedik | delik |
| garrison | garnizon | muhafız sayısı |
| ambition | hırs | hedef (hedef = genel görev) |
| achievement | başarım | rozet |

Sınıflar: köylü, zanaatkâr, tüccar, din adamı, soylu.

## Ton
- Oyuncuya "sen" diye hitap et, sıcak ama ciddi ol. Dönem havası taşısın ama anlaşılır kalsın: "Kral seni divana çağırdı." Aşırı arkaik ("zat-ı âliniz") ya da modern argo kullanma.
- **Olay metinleri** iki cümle olsun: önce ne oldu, sonra seçimin bedeli.
- **Düğmeler** fiille başlasın ve kısa olsun: "Hücum!", "Vakıf kur", "Haberciyi gönder".
- **Seçenek açıklamaları** (`d:`) sonucu sayıyla söylesin: "Ün +10, altın −80".
- **Uyarılar** nedenini ve çaresini birlikte söylesin: "Ambar dolmak üzere; fazlası çürür. Pazar'da Oto sat kutusunu işaretle."
- Pasif düğmenin yanında neden pasif olduğu yazsın. Bu, oyun testlerinde sık çıkan bir şikâyetti.

## Denetim yöntemi
1. Değişen metinleri bul:
   ```bash
   git diff -U0 src/ | grep '^+' | grep -o '`[^`]*`\|'"'"'[^'"'"']*'"'"''
   ```
   Yeni dosyalarda ise backtick içindeki metinleri tara.
2. Her metinde şunları kontrol et:
   - Değişkenden sonra gelen ek var mı?
   - Terim tablosuna uyuyor mu?
   - Cümle düşüklüğü var mı?
   - Cümle, oyuncunun o andaki durumuna (vasal ya da bağımsız, kral ya da değil) uyuyor mu?
3. Şüpheli bir ek bulursan oyunda o pencereyi açıp gerçek bir adla gör. Testlerdeki ekran görüntüleri ya da `oyun-testi` düzeneği bunun için kullanılabilir.
4. Bulguları dosya ve satır numarasıyla listele, düzeltmeyi öner ya da uygula.
