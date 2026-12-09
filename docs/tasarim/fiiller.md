# Oyuncu fiilleri

Oyuncunun oyunda **yapabildiği** her farklı eylem. Bu liste bir mekaniğin gerçekten yeni olup olmadığını sınamak için tutulur (`mekanik-tasarimi`, `olay-yazimi`). Yeni bir özellik ya yeni bir fiil ekler ya da var olan bir fiile yeni bir karar katar. Sayıları değiştirilmiş bir kopya yeni sayılmaz.

Kaynaktaki eylem kodları köşeli parantezde (`data-act` ve benzerleri). İlk liste: 2026-12. Yeni fiil ekledikçe güncelle.

## Şehir
- **Kurmak, geliştirmek, yıkmak** [`build`, `upg`, `demo`]: arsaya bina; bina zinciri (tarla → değirmen → fırın).
- **Eser kurmak** [`work`]: kalıcı şehir eserleri (büyük altın harcaması, kalıcı etki).
- **Sur yükseltmek** [`wall`].
- **Vergi ve yasa belirlemek** [`tax`].
- **Halkı memnun etmek** [`fest`, hayır vakfı, turnuva]: şenlik, vakıf ve turnuva altını memnuniyete, üne ve deneyime çevirir.

## Ticaret
- **Almak, satmak** [`buy`, `sell`]: şehirler arası fiyat farkı; mesafe maliyeti %7/durak.
- **Elde tutmak, otomatik satmak** [`keep`, oto sat]: ambar yönetimi.
- **Gemi göndermek** [`sea…`]: riskli deniz ticareti, kazanç aralığı ve kayıp şansı.

## Ordu ve savaş
- **Asker yazmak, paralı asker tutmak** [`rec`, `merc`].
- **Yürümek, kuşatmak, kuşatmayı kaldırmak** [`march`, `lift`].
- **Gedik açmak** (kuşatma aletleri, lağım) ve **teslim teklif etmek**.
- **Hücum etmek, huruç yapmak** [`assault`, `sally`].
- **Meydan savaşında emir kartı seçmek**: kart türleri, izci raporu, dizilim, hava.
- **Otomatik savaşa bırakmak** [`auto`, `autob`]: kolaylık karşılığında daha düşük kazanma oranı.
- **Müttefik çağırmak, savaş ilan etmek, barış önermek** [`callally`, `war`, `peace`].

## Saray ve diplomasi
- **Hediye göndermek, görüş kazanmak** [`dip`].
- **Divanda koltuk istemek, oy vermek, kulis yapmak** [`court`, `vote`, `lobby`, `urge`].
- **Entrika** [`intr`]: hizip, ifşa, rüşvet.
- **Evlilik ve varis eğitimi** (olaylar üzerinden).
- **Tımar satın almak** [`fief`].

## Büyük kararlar
- **Bağımsızlık ilan etmek** [`indep`].
- **Taç talep etmek, tahtı gasp etmek** [`crown`, `usurp`, `propose`].
- **Kral olarak vasallara emir vermek** [`tolord`, `join`, `ptable`].

## Olaylardaki kararlar
Rastgele olaylar ve saray olayları her seferinde iki ya da üç yollu bir ikilem sunar. Liste `EV` içinde (`src/turn.js` ve onu genişleten dosyalar).

## Eksik ya da zayıf görünen alanlar (fikir havuzu)
- Kervan yolculuğu, yolda baskın ve kervan koruma (kara ticareti şu an anlık alım-satım).
- Lonca ya da tüccar ilişkileri (ticaretin bir sosyal yüzü yok).
- Casusluk yalnızca savaşta izci olarak var.
