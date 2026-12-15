# Taç ve Gölge: tasarım notu

Krallığın konseyine giren bir hane reisi olarak entrika, oylama, savaş ve veraset krizleri içinde yükselmeye çalıştığın tur bazlı bir oyun. Kervan ve Kılıç'tan ayrı bir oyundur. Kod sıfırdan yazılır; yalnızca test araçları, kalıplar ve simgeler oradan alınır.

**Kararlar (2026-12-10, kullanıcıyla):**
- Sıfırdan yeni oyun.
- Yeri `konsey/` klasörü.
- Oyuncu başlangıç koltuğunu kendisi seçer.
- Savaşlar konseyden yönetilir; kart savaşı yok.

## Görsel yön (2026-12-10, kullanıcıyla)
- Görsel güç oyunun ana hedefidir.
- **Üslup: "mum ışığında tablo".** Koyu lacivert taş duvarlar ve sıcak mum ışığı. Işık ve gölge geçişleri, vitraydan düşen huzmeler. Ayrıntılı ama sade figürler. Altın çizgili koyu arayüz.
- Bütün çizimler koddan (SVG) yapılır; dosya yüklenmez.
- **Sıra:**
  1. Konsey salonu: yapıldı, 0.2.
  2. Portreler: yaş, kıyafet, ruh hali. Yapıldı, 0.3.
  3. Olay ve son sahneleri: yapıldı, 0.3. Üslup "gölge oyunu": insanlar ışığa karşı kara siluet, yalnız ışık ve değerli ayrıntılar (taç, mühür, alev) renkli. Oyunun adındaki "gölge"ye bağlanır.
  4. Diyar haritası: yapıldı, 0.3. Elle mürekkeplenmiş parşömen; koyu arayüzdeki tek açık renkli yüzey.
  5. Arayüz cilası: yapıldı, 0.3. Süs yalnız bilgi taşıdığında: önergenin mührü önerenin hanesinin rengindedir, oylama sonucu mühürle basılır.
- Sahnenin her parçası mümkünse oyunun durumunu gösterir:
  - mevsim
  - konseydeki haneler
  - gündem
  - savaş
  - kralın sağlığı
  - boş koltuk

## Özgünlük
Tür ve tema tanıdık: hanedan entrikası, konsey, veraset. Ama dünya, adlar, kurumlar ve mekanikler bizimdir.
- Var olan bir dizi ya da kitabın kıtası, hanesi, kişisi, unvanı veya arması kullanılmaz.
- Konsey koltuklarının adları Türkçe ve tarihsel kökenlidir (Mühürdar, Hazinedar, Serdar, Gözcübaşı, Kadı, Başrahip).
- Özel adlar İngilizcedir; Kervan'daki kural burada da geçerli.

## Dünya: Valdren Krallığı (0.1–0.3; 0.4'te Yüce Taç'a dönüştü, aşağıya bak)
- **Taht:** Highmarch'taki Kral Aldric III. Yaşlı ve hastalıklı.
  - Kraliçe: Isolde.
  - Varisler: Prens Edmund (büyük, atılgan), Prenses Maud (zeki, sevilen), küçük Prens Tobin.
- **Büyük haneler** (krallığın lordları, her biri asker, servet ve tahta sadakatle tanımlanır):
  - Ashcombe: zengin, batı.
  - Dunmere: savaşçı, kuzey sınırı.
  - Pell: nehir ve tahıl.
  - Varrow: eski kan; tahtta hak iddia edebilir.
  - Kestrel: yeni para.
- **Komşular:**
  - Carrow Krallığı (güney): büyük ordu, eski düşman.
  - Thornwick Prensliği (kuzey): akıncılar.
  - Saltmere Cumhuriyeti (doğu kıyısı): tüccar şehirler, borç verir.
- **İnanç:** Kandil Kilisesi. Başrahip konseyde onun sesidir.

## Konsey koltukları
| Koltuk | Alanı | Koltuğa özgü eylemler |
|---|---|---|
| Mühürdar | Kralın sağ eli; gündemi belirler | Gündem koy/çek, oylamayı ertele, kralın adına konuş |
| Hazinedar | Hazine, vergi, borç | Vergi ayarı, Saltmere'den borç, hesap denetimi (sır bulur) |
| Serdar | Ordu ve savaş | Asker topla, komutan ata, savaş stratejisi |
| Gözcübaşı | Casusluk | Sır avı (en güçlüsü), komplo bozma, yabancı saraya casus |
| Kadı | Yasa ve yargı | Dava aç (suçlama), af, lord anlaşmazlığına hüküm |
| Başrahip | İnanç | Vaaz (huzur), aforoz tehdidi, kutsama (meşruiyet) |

Oyuncu Mühürdar dışındaki beş koltuktan birini seçer. Öteki koltuklarda yapay zekâ konsey üyeleri oturur. Her üyenin hırs, krala sadakat, açgözlülük ve hizip özellikleri ile kendi sırları vardır. Hizipler: Taht yanlısı, Varrow yanlısı, Savaş, Barış.

## Oyuncunun durumu
- **Altın:** kişisel servet. Hediye, rüşvet ve hane askeri için harcanır.
- **Nüfuz:** her ay yenilenen siyasi güç. Lobi ve eylemler bununla yapılır.
- **Kralın gözü (0–100):** atamalar ve veto buna bağlıdır.
- **Şöhret (0–100):** halk ve lordlar arasında ad. Darbe ve veraset oylamasında işe yarar.
- **Şüphe (0–100):** yüksekse soruşturma açılır, 100'de tutuklanırsın.
- **İlişkiler:** her konsey üyesiyle ve kralla −100…+100.
- **Sırlar:** başkaları hakkında kart gibi tutulan bilgiler. Lobide kesin oy kazandırır ya da suçlamada kanıt olur; ama kullanılınca o kişinin kini artar.
- **Hane:** kendi hanenin adı, rengi ve küçük bir askeri.

## Krallığın durumu
- **Hazine ve borç:** borç Saltmere'ye.
- **Ordu gücü.**
- **Huzur:** halkın hoşnutluğu. Düşükse isyan çıkar.
- **Komşularla ilişki.**
- **Savaşlar.**

## Bir ay (tur)
1. **Haber:** dünyada olanlar (kralın sağlığı, sınır, hanelerin hareketleri).
2. **Konsey oturumu:** 1–3 önerge. Bunlar kralın, üyelerin ya da senin önergelerindir.
   - Oylamadan önce lobi yapılabilir:
     - Nüfuz harca: olasılıklı ikna.
     - Sır kullan: kesin oy, ama kin doğurur.
     - Söz ver: ileride karşılık istenir.
   - Oylama çoğunlukla geçer. Eşitlikte Mühürdar'ın oyu belirler. Kral kendi önergesi ya da tahtı ilgilendiren önergeler için veto edebilir.
   - Önergeyi geçiren Nüfuz ve kralın gözünü kazanır.
3. **Eylemler:** ayda 3 eylem puanı (Mühürdar 4). Koltuk eylemleri ve kişisel eylemler:
   - Görüş, Hediye, Sır ara, Kralla görüş, Halkın arasına çık, Komplo kur.
4. **Dünya:** savaşlar ilerler, komşular karar verir, kral yaşlanır, rastgele olaylar çıkar (turda en çok 2 pencere).

## Savaş (konseyden yönetilir)
- Her savaşın bir cephe çubuğu vardır: −100 yenilgi, +100 zafer.
- Her ay ilerleme şunlara bağlıdır:
  - Ordu gücü oranı.
  - Komutanın yeteneği.
  - Seçilen strateji: Savun, Akın, Meydan muharebesi, Kuşatma.
  - Ödenek: hazineden aylık para.
  - Rastgelelik.
- Komutanı ve stratejiyi Serdar seçer. Diğerleri bunları konsey önergesiyle değiştirebilir.
- Barış ve haraç teklifleri konseye önerge olarak gelir.
- Yenilgi toprak, huzur ve hazine kaybettirir. Başkentin düşmesi oyunu bitirir.

## Yüce Taç (0.4, 2026-12-10, kullanıcıyla)
Kullanıcının isteği: bütün krallıklar tek bir krallığa bağlansın, her birinin kendi hırsı olsun; oyuncu krallıklarla görüşüp onlara hizmet edebilsin ya da krala sadık kalıp iş yapabilsin. Seçilenler: "Yüce taç + 6 krallık", "gizli de açık da hizmet", "her krallık kendi hedefini kovalasın".
- **Yapı:** Highmarch'taki Yüce Kral; altı bağlı krallık (`G.komsu`: carrow, thornwick, saltmere, varrow, dunmere, ashcombe), Taç'a doğrudan bağlı iki hane (`G.haneler`: pell, kestrel), dış düşman Draskar. Konsey üyelerinin `hane` alanı artık çoğunlukla bir krallığı gösterir.
- **Krallık durumu:** `iliski` (Taç'a bağlılık, −100..100; ekranda 0–100), `sana` (hükümdarın oyuncuya ilişkisi), `hirs` ve `ilerleme` (0–100), `bagli` (0 olursa koptu), `tamam` (hırsı gerçekleşti), `vergi`, `rehine` (bitiş ayı), `ozerk`, `muaf`, `danisman`.
- **Hırs hızı:** ayda `0,32 + (50 − bağlılık)/180`, hırsa özgü katkılar (hasta kral, savaş, düşük huzur, borç, Draskar tehdidi, konseydeki Ashcombe adamları), hizmet ettiğin krallığa +1 (gizli) ya da +1,4 (açık); rehine varken yarı hız.
- **Ayaklanma:** hırs ayaklanmasında krallık +40 ordu (Varrow +60) kazanır; kendiliğinden ayaklanma bağlılık −70'in altında, ayda %5. İsyancı savaşta ×1,3 (kendi topraklarında), oyuncunun efendisiyse ×1,2. Bağlılığı 40'ı geçen krallıklar ordularının dörtte birini Taç'a verir.
- **Hizmet:** `G.hizmet={k,tur,guven,bas,istek,sonIstek}`. Maaş servet × 0,5 (gizli) ya da 0,7 (açık), güvene göre. Gizli: şüphe +1,2/ay, ifşa şansı %1,2 + şüphe/800. Açık: kralın gözü −1/ay, efendinin adamlarından önergelerine +15. İstek en erken 3 ayda bir.
- **Sonlar:** birlik, efendi, ayrılık, parçalanma (bkz. Sonlar).
- **Bilinen eksik:** simülasyonlarda Varrow tahtı hiç düşmedi ve dengeli (sadık) oyuncu hırsları kolayca bastırıyor; birlik sonu sadık oyunda sık (16/30). Sonraki denge turunda bakılacak.

## Hikâye, gerilim ve entrika (0.5, 2026-12-10, kullanıcıyla)
Kullanıcının isteği: "oyun tatlı ama daha geliştirmemiz lazım". Seçilenler: dört yönün hepsi (denge ve gerilim, hikâye ve olaylar, oynanış derinliği, his ve sunum), orta boy (bir sürüm).
- **Ölüm ve veraset:** 52 yaş üstü hükümdar her ay `(yaş−52)×0,0012` olasılıkla ölür. `VARISLER` tablosundan sıradaki varis gelir (`kr.varisSira`); rehine varsa ılımlı varis, +25 bağlılık. Hırs ilerlemesi ×0,6, `sana` ×0,3.
- **İç savaş:** `G.icSavas=[{a,b,c,ay}]`, aynı anda bir tane, en çok 10 ay. Cephe ±100; Taç'a ayda 20 altın ve 1 huzur. Kazanan hırs +12; kaybeden ordu ×0,75. Kaynaklar: çözülmeyen çekişme (%40), kışkırtma (%45).
- **Varrow'un yemini:** `G.bayrak.vYemin` (yeminli krallıklar), Varrow ilerlemesi 55+ iken bağlılığı 5'in altındaki krallıklar katılır, 25'i geçen ayrılır. Ayaklanmada yeminliler ordularının ×0,6'sını katar, `sadikYardim`a girmez.
- **Taht ayaklanması:** Varrow ordusu `max(ordu+80, Taç ordusu×0,95)`; konsey barış önergesi bu savaşta yok; cephe −60'ta Highmarch düşer; 6. aydan sonra cephe üstün taraf yönünde ayda 2,5 kayar. Hedef: zorla tetiklenen ayaklanmada Varrow %30–50 kazansın (ölçüm 18/40 kazandı, 8 kaybetti, 14 sürdü).
- **Entrika:** `kiskirt` (kHedef, ilerleme −6 ikisine, %45 iç savaş), `casus` (`kr.casus` bitiş ayı; ilerleme −0,25/ay, %8/ay sır, %15 yakalanma).
- **Bilinen eksik:** taht ayaklanmalarının üçte biri 24 ayda bitmiyor; sadık oyunda birlik sonu hâlâ sık (16/30).

## Yükseliş
- Mühürdar koltuğu boşalınca kral birini atar. Koltuk ölüm, azil ya da emeklilikle boşalır. Kral en yüksek puanlı üyeyi seçer: kralın gözü + ilişki + şöhret.
- Bir üyeyi koltuğundan etmek için Kadı'ya dava açtırılabilir ya da sırla suçlama önergesi getirilebilir. Konsey kabul ederse üye düşer; boşalan koltuğa kral birini atar.
- Oyuncu koltuk değiştirebilir: boşalan bir koltuğa aday olur, kral atar.

## Sonlar
- **Taç:** kral varissiz ölürse ya da varisler ortadan kalkarsa konsey ve lordlar yeni kralı oylar ve sen kazanırsın. Ya da şöhret yüksekken, ordu ve en az iki büyük hane yanındayken darbe yaparsın.
- **Naip:** Mühürdar'sın ve desteklediğin varis küçük yaşta tahta çıkar. Krallığı onun adına sen yönetirsin.
- **Kral yapıcı:** desteklediğin varis tahta çıkar ve sen Mühürdar'sın.
- **Uzun hizmet:** 12 yıl konseyde kal; puanla biter.
- **Birliğin bekçisi (0.4):** 12 yıl dolduğunda altı krallık da bağlı, en çok bir hırs gerçekleşmiş, kralın gözü 60+ ve açık hizmette değilsin.
- **Yeni efendi (0.4):** Varrow tahtı alır ve sen ona hizmet ediyordun.
- **Bağımsız krallığın Mühürdarı (0.4):** hizmet ettiğin krallık koparsa daveti kabul edersin.
- **Kayıp:** idam (şüphe 100 ve suçlama kabul), sürgün (konseyden atılma), krallığın düşmesi, Varrow'un tahtı alması (hizmet etmediysen), parçalanma (üç krallık koptu).

## İlk sürüm (0.1) kapsamı
- Koltuk seçimi.
- 6 kişilik konsey ve kral.
- Önergeler, lobi ve oylama.
- Eylemler ve sırlar.
- Savaş: tek cephe, sonra çoklu.
- Kralın sağlığı ve veraset.
- Mühürdarlığa yükseliş ve bütün sonlar.
- 12+ olay.
- Kayıt ve devam.
- Telefon düzeni.

Sonraki sürümlere bırakılanlar: evlilik ve ittifak, hane yönetimi ayrıntısı, harita görseli, ses, İngilizce.

## Ölçütler (doğrulama)
- Yapay oyuncu simülasyonunda 120 ayda oyunların çoğu bir sonla bitmeli. Hedef dağılım: %30–50 kazanç, %20–40 kayıp, gerisi uzun hizmet.
- Hiçbir oyun hatası olmamalı.
- Ayda en çok 2 isteğe bağlı pencere çıkmalı.
- Telefonda (390 px) kaydırmasız okunan oturum ekranı.

## Tempo (0.6, 2026-12-10, kullanıcıyla)
Kullanıcının sorusu: "oynanış tur bazlı mı olmalı, farklı mı?". Üç seçenek sunuldu: aylık turu canlandırmak, akan zaman ve mevsim hamleleri. Kullanıcı üçünü de istedi ("hepsi"). Hepsi oyun başında seçilen bir tempo olarak eklendi.
- **Gündüz/gece:** `G.gece`. Gece `GOLGE` kümesindeki eylemler yapılabilir ve +1 eylem puanı gelir. Oy, ikna, söz, sır kullanma ve önerge düğmeleri kilitlenir. `aySonu` geceyi sıfırlar.
- **Sakin aylar:** `donemSonu({hizli:1})` en çok 6 ay sürer. Ara aylarda yalnız zorunlu olay, önemli haber (`onemliMi`) ya da terfi durdurur; son ayda `olaySec` normal çalışır.
- **Akan zaman:** `U.akis={t,hiz,dur}`, `AY_MS=24000`. 250 ms'lik saat; pencere, giriş ekranı, `_mesgul` ya da gizli sekme saati durdurur. Yarıda `geceyeGec(true)` çağrılır. Sessiz ay (olay yok, önemli haber yok, oyuncunun oy verdiği önerge yok) `akisHaber` kartıyla geçer.
- **Mevsim:** `donemSonu` 3 kez `aySonu` çağırır. `G.eskiGundem` ilk ayınki tutulur (oy sayımı ve istek kontrolü için); ara ayların zorunlu olayları toplanır, isteğe bağlılar sonda `olaySec` ile gelir. Eylem puanı `epTaban()` = 8 (Mühürdar 10).
- **Bilinen eksik:** mevsim temposu sadık oyunda da zor (yenilgi 5/30, hırs 16). Ara ayların önergelerinde oyuncunun sesi yok. Akan zamanda telefonda üst çubuk iki satıra iniyor.

## Kart eli ve hane kurulumu (0.7, 2026-12-10, kullanıcıyla)
Kullanıcı "mekanik olarak değişsin, başlangıç ekranı özelleştirilebilir ve elit olsun" dedi. Seçenekler ve seçimler:
- **Mekanik:** kart elinden entrika (önerilen) seçildi. Oylama, krallıklar ve tempo yerinde kaldı.
- **Başlangıç:** dört özelleştirmenin hepsi seçildi: arma, portre, köken ve huy, zorluk ve dünya.
- **Görünüş:** tam ekran sahne ve panel.

**Neden kart?** Eski eylem listesinde her ay aynı en iyi eylem seçiliyordu. El, her ay farklı bir soru sorar: "bu beş karttan hangi üçü?" Destenin büyümesi (ödül, terfi) uzun oyuna bir ilerleme duygusu katar.

**Kurallar:**
- El boyu, eylem puanından 2 kart fazladır (mevsimde 3). Hırslı huyu 1 kart daha ekler.
- Eylem puanı kaç kart oynanacağını sınırlar. 0 maliyetli kartlar sınıra dahil değildir.
- Ay sonunda el atılır, yeni el çekilir. `G.etki` de sıfırlanır: Ziyafet, Fısıltı ve Söylenti yalnız o ay geçerlidir.
- Koltuk kartları koltuğa bağlıdır. `koltukSenk` her ay sonunda desteyi koltukla eşitler.
- Gece `geceKart` desteden ilk gölge kartını ele getirir; destede yoksa atıktan alır.
- Ödül altı ayda bir gelir. Seçilmezse bir sonraki teklif onun yerini alır.

**Kurulum:**
- `kurulum()` köken, huy, zorluk ve kral ayarını uygular, sonra desteyi yeniden kurar.
- Zorluk, krallık hırslarının artışını `ilerle` sarmalayıcısıyla ölçekler.

**Açık sorular:**
- Kart çıkarma ya da deste inceltme yok. Deste büyüdükçe ödül kartlarının seyrelip seyrelmediği uzun oyunda ölçülmeli.
- Simülasyonda iyi son 19'dan 17'ye indi. Gerçek oyuncu testinden sonra el boyu 6'ya çıkarılabilir.

## 0.8: Kızışan dünya (2026-12-11, kullanıcıyla)
Kullanıcının oyun sonrası yorumu: "çok tekrar ediyor, aynı kararlar hızlı geri geliyor; alttan başka krallıklar ve karakterler çıkmalı, ortalık kızışmalı". Seçilen yönler: C (tekrarı kır), A (alttan yükselenler), B (perdeler). Ek şart: en az 50 farklı olay.

Ölçüm (0.7.9, 20 oyun × 40 ay):
- 17 isteğe bağlı olay vardı. Muhbir oyun başına 4.7 kez, düğün 3.6, sınır 3.1.
- Önergelerde kilise bağışı 4.5, armağan 4.0.
- Simülasyonda konseye yeni kişi girmedi.

Tasarım:
- **Tekrar sınırı:**
  - `G.oSay[id]`: isteğe bağlı bir olay oyun boyunca en çok `maks` kez çıkar (varsayılan 2). Muhbir 4, elçi teklifleri 3.
  - Bekleme süreleri (`son()`) aynen kalır.
- **Zincir:**
  - `G.zincir=[{id,ay,v}]`. Bir seçenek `zincirEkle(id,enAz,enCok,v)` ile 2–5 ay sonrasına bir devam olayı koyar.
  - Vakti gelen zincir olayı rastgele olaylardan önce gelir; aylık 2 isteğe bağlı pencere sınırına dahildir.
  - 6 ay geçen zincir düşer.
- **Perde ve gerilim:**
  - `G.gerilim` 0–100.
  - Aylık artış: +1.6, savaş başına +1.5, kral hastaysa +1, huzur <40 ise +1. Huzur >70 ise −0.8. Olaylar da oynatır.
  - Perde I (Barış) <35, Perde II (Çatlaklar) <70, Perde III (Fırtına) ≥70.
  - Her olayın `perde:[..]` listesi var. Perde geçişi zorunlu bir pencereyle duyurulur.
  - Perde III'te ayda olay çıkma şansı yükselir (.6 → .72, ikinci olay .25 → .35).
  - Masada bir gerilim çubuğu görünür.
- **Yükselenler:**
  - `YUKSELEN_HAVUZ`'da 12 özgün karakter var. "Saraya yeni bir yüz" olayıyla `G.kisi`'ye `yeni:1, guc` alanlarıyla girerler.
  - `guc` her ay hırsla birlikte artar. Atamada `yatkin` koltuklarına +15, güce göre +15'e kadar puan alırlar.
  - Güç 100'ü geçince "koltuğa göz dikti" olayı çıkar. Oyuncu destekler, karşı çıkar ya da pazarlık eder; konsey kendiliğinden değişir.
  - Yaşlı üyenin emekliliği ve yeğenini sokması da olaydır.
- **Taht kavgası:** Perde II ve sonrasında bir krallıkta gaspçı çıkar. Sonucu 2–4 ay sonra zincirle gelir; başarılı olursa hükümdar değişir. Hırs aynı kalır, ilerleme yarıya iner, sana bakışı desteğe göre belirlenir.
- **Yedinci güç, Gullhaven Özgür Limanı:**
  - Saltmere'den kopan liman kenti. Doğuş, gizli pay teklifi, korsan baskını ve Saltmere kuşatması olaylarından oluşan bir zincir.
  - Durum `G.liman`. Haritaya konmaz, Krallıklar sekmesinde bir kart olarak görünür.
- **Olay sayısı:** 22'den 60'a çıktı. 38 yeni olayın 8'i zincir devamı. Her olay bir ikilem sorar; Türkçe metin ve sayılar görünür.
- **Kayıt uyumu:** `gerilim` alanı eski kayıtta aydan türetilir (`min(60, ay×1.4)`). `oSay`, `zincir` ve `liman` boş başlar.

Sonuç ölçümü (0.8.0):
- **Tekrar** (20 oyun × 40 ay):
  - Oyun başına farklı olay 13.1 → 28.8.
  - Bir olayın oyun içindeki en çok tekrarı ortalama 4.7 → 2.4.
  - Ay dağılımı: Perde I %40, Perde II %37, Perde III %23.
  - Oyun başına koltuk değişimi 0.9 → 1.9; saraya giren yeni kişi 2.5.
- **Denge** (`SECIM=temkinli node tools/sim.js 120`, kötü son = sürgün + yenilgi + idam):
  - Dengeli: %39 → %47.
  - Hırslı: %60 → %52.
  - Ortalama aynı kaldı; 120 oyunda fark ±5 puanlık gürültüye yakın.
- **İlk seçenek botu:** Eski `sim.js` her olayda ilk seçeneği seçer. Bu bot yeni sürümde biraz daha çok kaybediyor (dengeli 49–59 → 58). Nedeni şu: varis sırası değişince desteğini taşımıyor, Mühürdar olduğu halde "kral yapıcı" sonunu kaçırıyor. `SECIM=temkinli` bunu düzeltir.
- **Bilinen:** `gozDikti` bazı oyunlarda 4 kez çıkabiliyor; her seferinde başka bir kişi ve koltuk için.

## 0.9: Kralın defteri (2026-12-15, kullanıcıyla)
İstek: kral, kendisine karşı hareket edenlere karşı hamle yapsın; ülkede ve konseyde tutarlı olsun, rastgele olmasın. Seçimler: yalnız kralın kararları zarsız; kral uyarır, sonra düşürür (tutuklama oyunu bitirebilir, basamaklar önceden görünür); defter görünür.
- **Defter (`G.defter`):** `{id:{p,n,b,s}}`. Kişiler için `ben` ya da üyenin kimliği, krallıklar için `k:<anahtar>`.
  - `p` puan (0–100), `n` son üç neden, `b` atılan basamak, `s` son hamle ayı.
- **Eşikler:** 20, 40, 60 ve 80. Kral ayda bir hamle yapar: eşiği en çok aşan kişiye. Eşitlikte önce oyuncu, sonra üye, sonra krallık gelir. Aynı kişiye iki ayda bir defadan sık dokunmaz.
- **Kralda `R()` yok.** Veto kuralı `kralVetoFark`, Mühürdar koruması defter puanı 40'ın altında kaldıkça. Atama sadakat, zekâ, yatkınlık ve defter puanıyla hesaplanır.
- **Rastgele kalanlar:** Olayların kendisi, üyelerin önergeleri, krallık yapay zekâsı ve kralın sağlığı.

## 0.9.1: Liyakat (2026-12-15, kullanıcıyla)
Oyuncu: "kral ölene kadar doğru işler yaptım, bir anda sürgün edildim, tatsız bitti" ve "her sınıfın kendi önergeleri olsun; iyi önerge getirene kral rütbe versin".
- **Kural:** Temiz oyuncu, sebebini önceden görmeden koltuğunu kaybetmez.
  - Kral, defteri 20'nin altında ve gözü 60 ya da üstünde olanı azilden korur (`kralKorur`).
  - Delil toplayan üye bir ay önceden görünür (`p.delilUyari`).
  - Itibar (göz, şöhret, sicil) azil oyuna girer.
- **Koltuk önergeleri:** `KOLTUK_ONERGE` tablosu (src/liyakat.js) her önergenin `yetki`sini kurar; tabloda olmayan eski yetkisini korur; azil herkesindir.
- **Sicil ve terfi:**
  - `G.sicil={id:puan}`, 0–60 arası. Sicil `oylamalar` sonucundan gelir.
  - `RUTBE` üç basamaklı. Yıl başında (`G.ay%12===0`) `divanAday` tek bir terfi seçer: en yüksek sicil, sonra rütbe, sonra id sırası. Zar yok.
  - Boşalan koltukta `atama` sarmalayıcısı önce sicili 12+ olan alt koltuk üyesine bakar.
- **D:**
  - Özet `SON_OYUN` hem yerel `tacgolge_son` anahtarında hem bulut belgesinin `sonOyun` alanında tutulur.
  - Oyun bitince bulut belgesi silinmez; kayıt metni (`k`) gider, `bitti:1` ve özet kalır.
- **Bilinen eksik:** Temkinli botla kayıp %6–7, hedefin altında. Sıkılaştırma seçenekleri:
  - Koruma eşiğini göz 70'e çıkarmak.
  - Kralın korumasını yılda bire indirmek.
  - Görünür yeni bir tehdit eklemek.

## 0.9.2: Yeminli ekip (2026-12-15, kullanıcıyla)
- **Veri:** `G.ekip=[{id,ay,red}]`. Eski kayıtta yoktur (`ekip()` kurar).
- **Davet:** `davetEngel(id)` boş dönerse davet olur; zar yok.
- **Oy:** `egilim` sarmalayıcısı ekip üyesi için sabit eğilim verir: senin önergen +80, azlin −80, senin oyun ±60. Kendi önergesinde kendi eğilimine bakar.
- **Ayrılık:** `ekipAyi` (ayda bir) ve `ekipOy` (oylamadan sonra) içinde.
- **Bilinen eksik:**
  - İlişki 30 eşiği geç geliyor (ortalama 49. ay); aktif lobi yapan oyuncuda daha erken olması beklenir, insanla denenmedi.
  - Üyeler kendi aralarında ekip kurmuyor; ileride rakip ekipler eklenebilir.

## 0.9.3: Rakip bloklar (2026-12-15, kullanıcıyla)
- **Veri:**
  - `G.bloklar=[{lider,uyeler,ay}]`.
  - `p.blokYasak`: bu aya kadar bloğa giremez.
  - `G.bayrak.blokAy`: son blok kuruluşu.
- **Kuruluş:** `blokKurAyi` her ay bir kez bakar; liderler hırsa, ortaklar `ortakPuan`a (aynı görüş 3, yakın 2, hane ya da krallık 1) göre sıralanır, eşitlikte id.
- **Oy:** `egilim` sarmalayıcısı (ekip sarmalayıcısının dışında). Blok üyesi ile ekip üyesi aynı kişi olamaz.
- **Bilinen eksik:**
  - Bloklar kendi önergelerini daha sık getirmiyor; yalnız oyları birleşik.
  - Kral bloklara ayrıca tepki vermiyor; yalnız defter işliyor.

## 0.9.4: Oy kapısı (2026-12-15, kullanıcıyla)
- **Çekimser:** Artık açık bir seçim (`m.cekimser=true`, `m.oyum=null`). Oy verilmemiş önerge: `m.oyum==null&&!m.cekimser` (oyuncunun kendi önergesi ve kendi azli hariç).
- **Kapı:** `geceyeGec` ve `ayiBitir` sarmalayıcıları kapıyı tutar.
- **Sakin aylar:** `donemSonu` hızlı geçişte `oyIlgili` önergede durur.
- **Ara aylar:** Mevsim temposunun ara aylarında oyuncunun sesi hâlâ yok; bilinen eksik sürüyor.
