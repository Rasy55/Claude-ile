# Becerilerin dış kaynakları

Bu depodaki beceriler Kervan ve Kılıç için kendimiz yazdığımız metinlerdir. Bazılarında, açık lisanslı başka beceri koleksiyonlarındaki **fikirlerden** yararlandık. Metinleri kopyalamadık; fikirleri bu oyunun tur bazlı, tek dosyalık ve tarayıcıda çalışan yapısına uyarlayıp Türkçe yeniden yazdık.

| Kaynak | Lisans | Yararlanılan fikirler | Uyarlandığı beceriler |
|---|---|---|---|
| [fagemx/gstack-game](https://github.com/fagemx/gstack-game) | MIT, © 2026 fagemx | `/feel-pass`: dört vuruşlu geri bildirim zinciri, 7 boyutlu his karnesi, birinci ağızdan anlatım. `/balance-review`: kaynak/gider oranı, zaman projeksiyonu, kanıtsız yargı yasağı, bileşik etki. `/playtest`: sınanabilir varsayım, şiddet kodlaması, çapraz doğrulama, ölçüt eşikleri, oyuncuya sorulan beş soru. `/gate-check` fikri | `oyun-hissi`, `denge-olcumu`, `oyun-testi`, `ilk-on-dakika`, `mekanik-tasarimi`, `kalite-kapisi` |
| [Xyloforge/claude-game-skills](https://github.com/Xyloforge/claude-game-skills) | MIT, © 2026 Xyloforge | game-detail-bar: ağırlığa göre ölçeklenen geri bildirim, tek ödül manşeti, arayüz hareket süreleri, tekrarsız içerik ve her seçeneğin kendi fiili, oyuncuya öğretme ilkeleri, erişilebilirlik (Chromium renk körlüğü öykünmesi), kayıt sağlamlığı ve hata kartı, dürüst rapor ve "bitti" kontrol listesi. sim-economy rehberi: kazanılanı geri almama, sınırlı kayıp, botlarla denge | `oyun-hissi`, `ilk-on-dakika`, `erisilebilirlik`, `kayit-uyumu`, `hata-avi`, `performans`, `mekanik-tasarimi`, `olay-yazimi`, `denge-olcumu`, `kalite-kapisi` |

**Bilerek alınmayanlar:**
- Telemetri ve oturum takibi.
- Ücretli görsel ve ses üretim servisleri.
- Hazır ses dosyası indirme. Oyunun sesleri özgün olarak tarayıcıda üretiliyor.
- Motor (Godot, Unity) ve çok oyunculu bölümler.
- Gerçek zamanlı aksiyon oyunlarına özgü sayılar.

Bu iki depo 2026-12'de okundu. Yeni bir dış kaynaktan yararlanırsan bu tabloya ekle ve ilgili becerinin sonuna kısa bir kaynak satırı koy.
