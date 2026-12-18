// ============================================================
// veri.js — dünya içeriği: düşmanlar, bölgeler, zindanlar, NPC'ler,
// görevler, eşyalar. Velmora diyarı ve beş mühür.
// ============================================================

// ------------------------------------------------------------
// GÖRÜNÜŞ KISAYOLLARI
// ------------------------------------------------------------
const gI = p => ({ gen: 'insan', p });
const gD = p => ({ gen: 'dort', p });

// ------------------------------------------------------------
// DÜŞMANLAR
// tip: 'yakin' | 'menzilli'. hp/dmg: çarpan. yetenekler: yz.js YZ_YETENEK
// ------------------------------------------------------------
const DUSMAN = {
  // --- Gümüşvadi ---
  kurt: { ad: 'Gri Kurt', gorunum: gD({ boy: 13, yuk: 6, renk: '#8a8a90', renk2: '#c8c8c8', goz: '#ffd040' }), hp: 0.85, dmg: 0.8, hiz: 66, aggro: 54, r: 6, aralik: 1.8, suru: 30 },
  kurtOnder: { ad: 'Boz Kurt Önder', seckin: true, yalniz: true, aggro: 44, gorunum: gD({ boy: 16, yuk: 7, renk: '#5e5248', renk2: '#a89888', goz: '#ff6a30', yele: true }), hp: 1, dmg: 1, hiz: 68, r: 7, yetenekler: [{ id: 'h', tip: 'hucum', cd: 10, ad: 'Uluyarak saldırır!' }, { id: 'c', tip: 'cagir', cd: 25, dusman: 'kurt', sayi: 2, maks: 2, ad: 'Sürüsünü çağırıyor!', minHp: 0.6 }] },
  domuz: { ad: 'Yaban Domuzu', gorunum: gD({ boy: 12, yuk: 7, renk: '#6a4a30', renk2: '#8a6a4a', kulak: 'yuvarlak', kuyruk: 'kisa', disler: true, dikenler: true, burun: 2 }), hp: 1.1, dmg: 0.9, hiz: 60, aggro: 34, r: 6, yetenekler: [{ id: 'h', tip: 'hucum', cd: 9, ad: 'Saldırıya geçti!' }] },
  haydut: { ad: 'Tarla Haydudu', gorunum: gI({ ten: '#d8a880', sac: '#3a2a1a', sakal: '#3a2a1a', govde: '#6a5a3a', govde2: '#8a7a4a', bacak: '#4a3a2a', silah: 'balta', baslik: 'kapuson', baslikRenk: '#5a4a2a' }), hp: 1, dmg: 1 },
  hayduOkcu: { ad: 'Haydut Okçusu', tip: 'menzilli', menzil: 105, istenen: 85, kacar: true, gorunum: gI({ ten: '#e0b090', sac: '#6a3a1a', govde: '#4a5a3a', govde2: '#6a7a4a', bacak: '#3a3a2a', silah: 'yay', baslik: 'kapuson', baslikRenk: '#3a4a2a' }), hp: 0.8, dmg: 0.8, aralik: 2.2 },
  sican: { ad: 'Çürük Sıçan', gorunum: gD({ boy: 7, yuk: 4, renk: '#6a6058', renk2: '#9a9088', kulak: 'yuvarlak', kuyruk: 'ince', goz: '#ff3030', burun: 2 }), hp: 0.55, dmg: 0.6, hiz: 72, r: 4, zehir: 0.2, aralik: 1.5, suru: 60, altinSans: 0.2 },
  kultCirak: { ad: 'Kül Çırağı', tip: 'menzilli', menzil: 110, istenen: 90, mermi: 'golge', mermiRenk: '#c86a3a', gorunum: gI({ ten: '#c8a080', govde: '#5a2a2a', govde2: '#c8a040', desen: 'cubbe', baslik: 'kapuson', baslikRenk: '#3a1a1a', silah: 'hancer', bacak: '#3a1a1a' }), hp: 0.85, dmg: 0.8, yetenekler: [{ id: 'b', tip: 'buyu', cd: 7, ad: 'Kor Oku', tur: 'ates', renk: '#ff7a2a', carp: 1.5, sure: 2.0, ilk: 2 }] },
  kulZorba: { ad: 'Kül Zorbası', gorunum: gI({ ten: '#b89070', sac: '#1a1010', sakal: '#1a1010', govde: '#4a2020', govde2: '#c8a040', bacak: '#2a1a1a', silah: 'balta', silahRenk: '#8a8a90', baslik: 'kapuson', baslikRenk: '#2a1010' }), hp: 1.7, dmg: 1.15, zirh: 1.3, yetenekler: [{ id: 'y', tip: 'yarma', cd: 8, ad: 'Ağır Savuruş', carp: 1.8 }] },
  // --- Sisliorman ---
  orumcek: { ad: 'Sis Örümceği', gorunum: { gen: 'orumcek', p: { renk: '#4a3a2a', desen: '#c83030' } }, hp: 1, dmg: 0.95, zehir: 0.2, hiz: 62, r: 7, yetenekler: [{ id: 'a', tip: 'ag', cd: 12, ilk: 3 }] },
  orumcekYavru: { ad: 'Örümcek Yavrusu', gorunum: { gen: 'orumcek', p: { boy: 0.7, renk: '#5a4a3a', desen: '#c8a030' } }, hp: 0.35, dmg: 0.5, hiz: 78, r: 4, altinSans: 0 },
  agOrucu: { ad: 'Ağ Örücü', tip: 'menzilli', menzil: 110, istenen: 80, mermi: 'zehir', mermiRenk: '#9ad040', gorunum: { gen: 'orumcek', p: { boy: 1.15, renk: '#4a2a5a', desen: '#e0c040', goz: '#80ff60' } }, hp: 1, dmg: 0.9, r: 7, yetenekler: [{ id: 'a', tip: 'ag', cd: 10, ilk: 2 }, { id: 'b', tip: 'buyu', cd: 8, ad: 'Zehir Tükürüğü', tur: 'zehir', renk: '#9ad040', carp: 1.5 }] },
  yumurta: { ad: 'Örümcek Yumurtası', gorunum: { gen: 'nesne', tur: 'yumurta' }, hp: 0.6, dmg: 0, saldirmaz: true, sabit: true, r: 5, altinSans: 0, xp: 0 },
  ayi: { ad: 'Kara Ayı', gorunum: gD({ boy: 16, yuk: 9, renk: '#3a2e28', renk2: '#5a4a40', kulak: 'yuvarlak', kuyruk: 'kisa', burun: 3 }), hp: 1.6, dmg: 1.2, hiz: 54, r: 8, aralik: 2.4, yetenekler: [{ id: 'y', tip: 'yarma', cd: 10, ad: 'Pençe Savuruşu', carp: 1.6, ilk: 3 }] },
  karaPence: { ad: 'Yaşlı Kara Pençe', seckin: true, gorunum: gD({ boy: 19, yuk: 10, renk: '#221c1c', renk2: '#5a4a48', kulak: 'yuvarlak', kuyruk: 'kisa', burun: 3, goz: '#ff4030' }), hp: 1.4, dmg: 1.2, hiz: 56, r: 9, aralik: 2.4, yetenekler: [{ id: 'y', tip: 'yarma', cd: 8, ad: 'Ezici Pençe', carp: 1.8, ilk: 2 }, { id: 'o', tip: 'ofke', cd: 999, minHp: 0.4 }] },
  sisRuhu: { ad: 'Sis Ruhu', tip: 'menzilli', menzil: 110, istenen: 85, mermi: 'buz', mermiRenk: '#bfe8ff', gorunum: { gen: 'ruh', p: { renk: '#6a8aa0', renk2: '#c8e0f0' } }, hp: 0.8, dmg: 0.85, hiz: 52, yetenekler: [{ id: 'b', tip: 'buyu', cd: 9, ad: 'Sis Oku', tur: 'buz', renk: '#bfe8ff', carp: 1.4, yavas: true, ilk: 2 }] },
  kultAvci: { ad: 'Tarikat İzcisi', tip: 'menzilli', menzil: 110, istenen: 85, kacar: true, gorunum: gI({ ten: '#c8a080', sac: '#2a1a1a', govde: '#3a2a2a', govde2: '#8a3a2a', bacak: '#2a2020', silah: 'yay', baslik: 'kapuson', baslikRenk: '#2a1818' }), hp: 0.9, dmg: 0.9, yetenekler: [{ id: 's', tip: 'sicra', cd: 12 }] },
  // --- Taşkıran Tepeleri ---
  golemcik: { ad: 'Taş Golemi', gorunum: { gen: 'golem', p: { renk: '#7a7068', cekirdek: '#7ae0ff' } }, hp: 1.7, dmg: 1.1, zirh: 1.7, hiz: 44, r: 8, aralik: 2.6, yetenekler: [{ id: 'v', tip: 'yereVur', cd: 11, r: 36, ilk: 4 }] },
  kayaKartali: { ad: 'Kaya Kartalı', gorunum: { gen: 'kus', p: { renk: '#8a6a4a' } }, hp: 0.75, dmg: 0.9, hiz: 82, r: 6, aralik: 1.7, yetenekler: [{ id: 'h', tip: 'hucum', cd: 9, ad: 'Pike!' }] },
  kultMadenci: { ad: 'Tarikat Madencisi', gorunum: gI({ ten: '#c89878', sac: '#3a2a1a', sakal: '#5a3a1a', govde: '#5a4a3a', govde2: '#c84a2a', bacak: '#3a2e24', silah: 'cekic', silahRenk: '#8a8a90', baslik: 'migfer', baslikRenk: '#7a6a50' }), hp: 1.2, dmg: 1.05 },
  ulgar: { ad: 'Kırık Çekiç Ulgar', seckin: true, gorunum: gI({ ten: '#b88868', sac: '#1a1010', sakal: '#8a3a1a', govde: '#3a3a40', govde2: '#ff7a2a', bacak: '#2a2a30', silah: 'cekic', silahRenk: '#c8c8d0', baslik: 'migfer', baslikRenk: '#4a4a52', sorguc: '#ff7a2a' }), hp: 1.3, dmg: 1.15, yetenekler: [{ id: 'y', tip: 'yereVur', cd: 9, r: 40, carp: 1.6, ilk: 3 }, { id: 'o', tip: 'ofke', cd: 999, minHp: 0.35 }] },
  kivilcim: { ad: 'Kıvılcım Ruhu', tip: 'menzilli', menzil: 100, istenen: 75, mermi: 'ates', mermiRenk: '#ff8a2a', gorunum: { gen: 'ruh', p: { renk: '#ff6a2a', renk2: '#ffe08a' } }, hp: 0.7, dmg: 1.05, hiz: 60, yetenekler: [{ id: 'a', tip: 'atesAlani', cd: 9, r: 24, ilk: 2 }] },
  // --- Karabataklık ---
  gulyabani: { ad: 'Bataklık Gulyabanisi', gorunum: gI({ ten: '#8aa080', sac: '#2a3a2a', sacStil: 'uzun', govde: '#4a5a40', govde2: '#6a7a5a', desen: 'kaburga', bacak: '#3a4a30', cizme: '#2a3020', silah: 'pence', silahRenk: '#d8d0b0', goz: '#c8ff60' }), hp: 1.1, dmg: 1, hiz: 66, zehir: 0.25 },
  iskelet: { ad: 'Boğulmuş İskelet', gorunum: gI({ ten: '#ddd8c4', sacStil: 'kel', govde: '#ccc6b0', desen: 'kaburga', bacak: '#bbb5a0', cizme: '#aaa490', silah: 'kilic', silahRenk: '#8a8070', goz: '#40e0c0' }), hp: 1, dmg: 1, zirh: 0.8, yetenekler: [{ id: 'y', tip: 'yarma', cd: 10, ad: 'Paslı Savuruş', carp: 1.6, ilk: 4 }] },
  bataklikCanavari: { ad: 'Bataklık Canavarı', gorunum: gD({ boy: 16, yuk: 8, renk: '#4a6a3a', renk2: '#6a8a4a', kulak: 'yuvarlak', kuyruk: 'kisa', disler: true, burun: 4, goz: '#ff8a30' }), hp: 1.6, dmg: 1.15, hiz: 50, r: 8, aralik: 2.4, yetenekler: [{ id: 'v', tip: 'yereVur', cd: 10, r: 36, ilk: 3 }] },
  ruhCagirici: { ad: 'Ruh Çağırıcı', tip: 'menzilli', menzil: 110, istenen: 90, mermi: 'golge', mermiRenk: '#a060e0', gorunum: gI({ ten: '#a89080', govde: '#3a2a4a', govde2: '#a060e0', desen: 'cubbe', baslik: 'kapuson', baslikRenk: '#2a1a3a', silah: 'asa', asaTas: '#a060e0', bacak: '#2a1a3a' }), hp: 0.9, dmg: 0.9, yetenekler: [{ id: 'b', tip: 'buyu', cd: 7, ad: 'Gölge Oku', carp: 1.6, ilk: 2 }, { id: 's', tip: 'sifa', cd: 10 }] },
  morvo: { ad: 'İskelet Kaptan Morvo', seckin: true, gorunum: gI({ ten: '#ddd8c4', sacStil: 'kel', govde: '#2a2a3a', govde2: '#c8a040', desen: 'kaburga', bacak: '#bbb5a0', silah: 'pala', silahRenk: '#c8c8d0', baslik: 'sapka', baslikRenk: '#1a1a24', goz: '#40e0c0' }), hp: 1.3, dmg: 1.1, yetenekler: [{ id: 'y', tip: 'yarma', cd: 8, ad: 'Kaptanın Kılıcı', carp: 1.8, ilk: 3 }, { id: 'c', tip: 'cagir', cd: 20, dusman: 'iskelet', sayi: 2, maks: 2, ad: 'Mürettebat, güverteye!', minHp: 0.7 }] },
  // --- Kül Kalesi ---
  korTazisi: { ad: 'Kor Tazısı', gorunum: gD({ boy: 13, yuk: 6, renk: '#2a2222', renk2: '#4a3a3a', goz: '#ff8a2a', catlak: true, yele: true }), hp: 0.95, dmg: 0.95, hiz: 76, r: 6, aralik: 1.6, yetenekler: [{ id: 'h', tip: 'hucum', cd: 8, ad: 'Atıldı!' }] },
  kulRuhu: { ad: 'Kül Ruhu', tip: 'menzilli', menzil: 105, istenen: 80, mermi: 'ates', mermiRenk: '#ffa040', gorunum: { gen: 'ruh', p: { renk: '#8a7a70', renk2: '#ffb060', goz: '#ff5a1a' } }, hp: 0.85, dmg: 0.85, hiz: 56, yetenekler: [{ id: 'a', tip: 'atesAlani', cd: 9, r: 26, ilk: 3 }] },
  kulMuhafizi: { ad: 'Kül Muhafızı', gorunum: gI({ ten: '#a08070', sac: '#1a1010', govde: '#3a2a2a', govde2: '#c84a1a', desen: 'arma', bacak: '#2a1a1a', cizme: '#1a1010', silah: 'kilic', silahRenk: '#c8c8d0', kalkan: true, kalkanRenk: '#3a2020', baslik: 'migfer', baslikRenk: '#3a3036', sorguc: '#ff5a1a' }), hp: 1.6, dmg: 1.0, zirh: 1.4, yetenekler: [{ id: 'y', tip: 'yarma', cd: 9, ad: 'Kül Kılıcı', carp: 1.7, ilk: 3 }] },
  tarikatSeckin: { ad: 'Tarikat Seçkini', tip: 'menzilli', menzil: 115, istenen: 90, mermi: 'ates', mermiRenk: '#ff5a1a', gorunum: gI({ ten: '#c8a088', govde: '#5a1a1a', govde2: '#e8c050', desen: 'cubbe', baslik: 'kapuson', baslikRenk: '#3a0a0a', silah: 'asa', asaTas: '#ff5a1a', bacak: '#3a1010', pelerin: '#2a0a0a' }), hp: 0.9, dmg: 0.72, suru: 36, yetenekler: [{ id: 'b', tip: 'buyu', cd: 8, ad: 'Kül Oku', tur: 'ates', renk: '#ff5a1a', carp: 1.5, ilk: 3 }, { id: 's', tip: 'sifa', cd: 14 }] },
  vargul: { ad: 'Alev Kumandanı Vargul', seckin: true, gorunum: gI({ ten: '#a07060', sac: '#1a0a0a', sakal: '#1a0a0a', govde: '#2a1a1a', govde2: '#ff5a1a', desen: 'arma', bacak: '#1a1010', silah: 'balta', silahRenk: '#ff8a3a', baslik: 'boynuz', pelerin: '#5a1010' }), hp: 1.35, dmg: 1.15, yetenekler: [{ id: 'y', tip: 'yarma', cd: 8, ad: 'Alevli Balta', carp: 1.8, ilk: 3 }, { id: 'a', tip: 'atesAlani', cd: 10, r: 30 }, { id: 'o', tip: 'ofke', cd: 999, minHp: 0.35 }] },
  // --- BOSS'LAR ---
  grell: { ad: 'Sıçan Kral Grell', boss: true, betik: 'grell', bossHp: 9, bossDmg: 0.95, gorunum: Object.assign(gD({ boy: 16, yuk: 9, renk: '#5a5048', renk2: '#8a8078', kulak: 'yuvarlak', kuyruk: 'ince', goz: '#ff3030', tac: true, burun: 3 }), { olcek: 2 }), hiz: 54, r: 12, aralik: 2.0 },
  vessa: { ad: 'Vessa, Ağların Anası', boss: true, betik: 'vessa', bossHp: 9.5, bossDmg: 1.0, gorunum: { gen: 'orumcek', p: { boy: 2.2, renk: '#4a2a5a', desen: '#e0c040', goz: '#ff3040' } }, hiz: 50, r: 15, aralik: 2.0 },
  demir: { ad: 'Demir Bekçi', boss: true, betik: 'demir', bossHp: 9.5, bossDmg: 1.0, gorunum: { gen: 'golem', p: { boy: 1.6, renk: '#5a5a64', cekirdek: '#ff7a2a', boynuz: true } }, hiz: 40, r: 14, aralik: 2.6, zirh: 1.4 },
  ysolde: { ad: 'Ysolde, Boğulmuş Rahibe', boss: true, betik: 'ysolde', bossHp: 10.5, bossDmg: 0.95, gorunum: { gen: 'insan', olcek: 2, p: { ten: '#8ab8b0', sac: '#1a3a3a', sacStil: 'uzun', govde: '#2a5a5a', govde2: '#70e0d0', desen: 'cubbe', bacak: '#1a3a3a', silah: 'asa', asaTas: '#40c0b0', goz: '#a0fff0' } }, hiz: 50, r: 10, aralik: 2.2 },
  malakar: { ad: 'Malakar, Kül Peygamberi', boss: true, betik: 'malakar', bossHp: 11.5, bossDmg: 1.0, gorunum: { gen: 'insan', olcek: 2, p: { ten: '#b89080', sac: '#1a1010', govde: '#3a1010', govde2: '#ff5a1a', desen: 'cubbe', baslik: 'boynuz', silah: 'asa', asaTas: '#ff3a10', pelerin: '#1a0808', bacak: '#2a0808', goz: '#ff5a1a' } }, hiz: 52, r: 10, aralik: 2.0 }
};
for (const id in DUSMAN) DUSMAN[id].id = id;

// ------------------------------------------------------------
// BÖLGELER (karo koordinatlarıyla)
// ------------------------------------------------------------
const BOLGE = {
  1: {
    id: 1, ad: 'Gümüşvadi', tema: 'cayir', w: 110, h: 80, lvl: [1, 4], orman: 0.64, serpik: 0.02, su: 0.8,
    nehirler: [[[29, 0], [31, 26], [26, 52], [30, 80]]],
    poi: {
      koy: { x: 15, y: 40, r: 10, ad: 'Gümüşvadi Köyü', koy: true, guvenli: true, evler: 5 },
      ciftlik: { x: 40, y: 16, r: 6, ad: 'Hamo Çiftliği', dekor: [['cuval', 3], ['varil', 2]], guvenli: true },
      tarla: { x: 56, y: 12, r: 8, ad: 'Yağmalanan Tarla', dekor: [['cuval', 3]] },
      kurtIni: { x: 42, y: 62, r: 8, ad: 'Kurt İni', dekor: [['kemik', 5], ['kaya', 2]] },
      onderIn: { x: 54, y: 71, r: 5, ad: 'Önderin Kayalığı', dekor: [['kemik', 4]] },
      kavsak: { x: 58, y: 38, r: 4, ad: 'Üç Yol Kavşağı', dekor: [['tabela', 1]] },
      mese: { x: 66, y: 56, r: 9, ad: 'Meşelik' },
      kamp: { x: 80, y: 22, r: 9, ad: 'Haydut Kampı', dekor: [['cadir', 3], ['ates', 1], ['sandik', 2], ['varil', 2]] },
      ayin: { x: 76, y: 72, r: 6, ad: 'Kül Ayini Yeri', dekor: [['tas_dikili', 3], ['kemik', 2]] },
      degirmen: { x: 92, y: 52, r: 8, ad: 'Eski Değirmen', giris: 1, dekor: [['varil', 3], ['cuval', 2]] },
      dogu: { x: 108, y: 38, r: 3, ad: 'Sisliorman Yolu', cikis: 2, varis: 'bati' }
    },
    yollar: [['koy', 'kavsak'], ['koy', 'ciftlik'], ['ciftlik', 'tarla'], ['kavsak', 'kamp'], ['kavsak', 'mese'], ['mese', 'degirmen'], ['kavsak', 'dogu'], ['koy', 'kurtIni'], ['kurtIni', 'onderIn'], ['mese', 'ayin']],
    kamplar: [
      { poi: 'kurtIni', dusman: 'kurt', sayi: 5, lvl: [1, 2] }, { poi: 'onderIn', dusman: 'kurtOnder', sayi: 1, lvl: [3, 3] },
      { poi: 'tarla', dusman: 'haydut', sayi: 7, lvl: [1, 2] },
      { poi: 'kamp', dusman: 'haydut', sayi: 3, lvl: [2, 3] }, { poi: 'kamp', dusman: 'hayduOkcu', sayi: 5, lvl: [2, 3] },
      { poi: 'mese', dusman: 'domuz', sayi: 7, lvl: [2, 3] },
      { poi: 'degirmen', dusman: 'sican', sayi: 8, lvl: [2, 3] },
      { poi: 'ayin', dusman: 'kultCirak', sayi: 6, lvl: [3, 4] }
    ],
    serbest: [{ dusman: 'kurt', sayi: 7, lvl: [1, 2], bolge: [32, 26, 60, 76] }, { dusman: 'domuz', sayi: 4, lvl: [2, 3], bolge: [55, 40, 100, 70] }],
    gorevNesneleri: [{ id: 'z1_sandik', poi: 'kamp', tur: 'sandik', ad: 'Haydut başının sandığı', sayi: 1, r: 1, gorev: 'z1_iz' }]
  },
  2: {
    id: 2, ad: 'Sisliorman', tema: 'orman', w: 110, h: 80, lvl: [5, 8], orman: 0.54, serpik: 0.05, su: 0.74,
    poi: {
      bati: { x: 1, y: 38, r: 3, ad: 'Gümüşvadi Yolu', cikis: 1, varis: 'dogu' },
      kamp: { x: 17, y: 40, r: 9, ad: 'Yaprakevi', koy: true, guvenli: true, evler: 4 },
      kavsak: { x: 50, y: 40, r: 4, ad: 'Yosunlu Kavşak' },
      agKoru: { x: 38, y: 18, r: 8, ad: 'Ağ Korusu', dekor: [['ag', 5], ['kemik', 3]] },
      gol: { x: 64, y: 14, r: 8, ad: 'Sisli Göl Kıyısı', dekor: [['mantar', 4]] },
      kule: { x: 54, y: 60, r: 6, ad: 'Yıkık Gözcü Kulesi', dekor: [['kaya', 4], ['sutun', 1]], guvenli: true },
      ayiMagara: { x: 32, y: 66, r: 8, ad: 'Kara Pençe İni', dekor: [['kemik', 4], ['kaya', 3]] },
      izciKamp: { x: 74, y: 40, r: 8, ad: 'Tarikat İzci Kampı', dekor: [['cadir', 2], ['ates', 1], ['sandik', 1]] },
      ayin: { x: 86, y: 66, r: 7, ad: 'Ayin Taşları' },
      yuva: { x: 94, y: 22, r: 7, ad: 'Örümcek Yuvası', giris: 2, dekor: [['ag', 4], ['kemik', 3]] },
      dogu: { x: 108, y: 46, r: 3, ad: 'Taşkıran Yolu', cikis: 3, varis: 'bati' }
    },
    yollar: [['bati', 'kamp'], ['kamp', 'kavsak'], ['kavsak', 'agKoru'], ['kavsak', 'gol'], ['kavsak', 'kule'], ['kule', 'ayiMagara'], ['kavsak', 'izciKamp'], ['izciKamp', 'yuva'], ['izciKamp', 'ayin'], ['izciKamp', 'dogu']],
    kamplar: [
      { poi: 'agKoru', dusman: 'orumcek', sayi: 8, lvl: [5, 6] },
      { poi: 'gol', dusman: 'sisRuhu', sayi: 7, lvl: [6, 7] },
      { poi: 'izciKamp', dusman: 'kultAvci', sayi: 7, lvl: [6, 7] },
      { poi: 'ayiMagara', dusman: 'ayi', sayi: 5, lvl: [6, 7] }, { poi: 'ayiMagara', dusman: 'karaPence', sayi: 1, lvl: [8, 8] },
      { poi: 'ayin', dusman: 'kultAvci', sayi: 3, lvl: [7, 8] }, { poi: 'ayin', dusman: 'sisRuhu', sayi: 3, lvl: [7, 8] },
      { poi: 'yuva', dusman: 'orumcek', sayi: 4, lvl: [7, 8] }
    ],
    serbest: [{ dusman: 'orumcek', sayi: 6, lvl: [5, 6] }, { dusman: 'ayi', sayi: 3, lvl: [6, 7] }, { dusman: 'sisRuhu', sayi: 4, lvl: [6, 7] }],
    gorevNesneleri: [{ id: 'z2_tas', poi: 'ayin', tur: 'tas_dikili', ad: 'Kirli ayin taşı', sayi: 3, r: 3.5, gorev: 'z2_tas', v: 0, sure: 2 }]
  },
  3: {
    id: 3, ad: 'Taşkıran Tepeleri', tema: 'tepe', w: 110, h: 80, lvl: [9, 12], orman: 0.7, serpik: 0.03, su: 0.82,
    poi: {
      bati: { x: 1, y: 46, r: 3, ad: 'Sisliorman Yolu', cikis: 2, varis: 'dogu' },
      koy: { x: 17, y: 44, r: 10, ad: 'Ocakbaşı', koy: true, guvenli: true, evler: 5 },
      kavsak: { x: 52, y: 42, r: 4, ad: 'Taş Köprü Kavşağı' },
      golemTepe: { x: 40, y: 18, r: 9, ad: 'Uyanan Taşlar Tepesi', dekor: [['kaya', 5], ['kristal', 3]] },
      maden: { x: 40, y: 66, r: 8, ad: 'Çökmüş Maden', dekor: [['varil', 3], ['sandik', 2]] },
      kartal: { x: 68, y: 14, r: 8, ad: 'Kartal Kayalığı', dekor: [['kaya', 6], ['kemik', 2]] },
      kazi: { x: 74, y: 44, r: 9, ad: 'Tarikat Kazı Alanı', dekor: [['cadir', 2], ['varil', 3], ['kristal', 2]] },
      cukur: { x: 70, y: 70, r: 8, ad: 'Kıvılcım Çukuru', dekor: [['kristal', 4]] },
      ocak: { x: 95, y: 28, r: 7, ad: 'Demir Ocak', giris: 3, dekor: [['varil', 2]] },
      dogu: { x: 108, y: 54, r: 3, ad: 'Karabataklık Yolu', cikis: 4, varis: 'bati' }
    },
    yollar: [['bati', 'koy'], ['koy', 'kavsak'], ['kavsak', 'golemTepe'], ['koy', 'maden'], ['kavsak', 'kartal'], ['kavsak', 'kazi'], ['kazi', 'cukur'], ['kazi', 'ocak'], ['kazi', 'dogu']],
    kamplar: [
      { poi: 'golemTepe', dusman: 'golemcik', sayi: 8, lvl: [9, 10] },
      { poi: 'maden', dusman: 'golemcik', sayi: 3, lvl: [9, 10] }, { poi: 'maden', dusman: 'kultMadenci', sayi: 2, lvl: [9, 10] },
      { poi: 'kartal', dusman: 'kayaKartali', sayi: 8, lvl: [10, 11] },
      { poi: 'kazi', dusman: 'kultMadenci', sayi: 7, lvl: [10, 11] }, { poi: 'kazi', dusman: 'ulgar', sayi: 1, lvl: [12, 12] },
      { poi: 'cukur', dusman: 'kivilcim', sayi: 8, lvl: [10, 11] },
      { poi: 'ocak', dusman: 'kultMadenci', sayi: 3, lvl: [11, 12] }
    ],
    serbest: [{ dusman: 'kayaKartali', sayi: 5, lvl: [9, 10] }, { dusman: 'golemcik', sayi: 4, lvl: [10, 11] }],
    gorevNesneleri: [{ id: 'z3_madenci', poi: 'maden', tur: 'kaya', ad: 'Göçük altındaki madenci', sayi: 3, r: 4, gorev: 'z3_madenci', sure: 2.2 }]
  },
  4: {
    id: 4, ad: 'Karabataklık', tema: 'bataklik', w: 110, h: 80, lvl: [13, 16], orman: 0.6, serpik: 0.05, su: 0.66,
    poi: {
      bati: { x: 1, y: 54, r: 3, ad: 'Taşkıran Yolu', cikis: 3, varis: 'dogu' },
      koy: { x: 16, y: 44, r: 9, ad: 'Fener Kulesi', koy: true, guvenli: true, evler: 4 },
      kavsak: { x: 50, y: 42, r: 4, ad: 'Sazlı Geçit' },
      camur: { x: 36, y: 20, r: 8, ad: 'Çamur Düzlüğü', dekor: [['kemik', 3], ['mantar', 3]] },
      sazlik: { x: 38, y: 66, r: 8, ad: 'Sazlık', dekor: [['mantar', 4]] },
      mezarlik: { x: 64, y: 40, r: 9, ad: 'Batık Mezarlık', dekor: [['mezar', 7], ['kemik', 3]] },
      gemi: { x: 78, y: 16, r: 7, ad: 'Batık Gemi', dekor: [['varil', 3], ['sandik', 2]] },
      halka: { x: 82, y: 64, r: 8, ad: 'Ruh Çağırıcı Halkası', dekor: [['tas_dikili', 3], ['mezar', 2]] },
      tapinak: { x: 96, y: 40, r: 7, ad: 'Batık Tapınak', giris: 4, dekor: [['sutun', 2]] },
      dogu: { x: 108, y: 26, r: 3, ad: 'Kül Kalesi Yolu', cikis: 5, varis: 'bati' }
    },
    yollar: [['bati', 'koy'], ['koy', 'kavsak'], ['kavsak', 'camur'], ['kavsak', 'sazlik'], ['kavsak', 'mezarlik'], ['mezarlik', 'gemi'], ['mezarlik', 'halka'], ['mezarlik', 'tapinak'], ['gemi', 'dogu']],
    kamplar: [
      { poi: 'camur', dusman: 'gulyabani', sayi: 8, lvl: [13, 14] },
      { poi: 'sazlik', dusman: 'bataklikCanavari', sayi: 6, lvl: [13, 14] },
      { poi: 'mezarlik', dusman: 'iskelet', sayi: 8, lvl: [14, 15] },
      { poi: 'gemi', dusman: 'iskelet', sayi: 4, lvl: [14, 15] }, { poi: 'gemi', dusman: 'morvo', sayi: 1, lvl: [16, 16] },
      { poi: 'halka', dusman: 'ruhCagirici', sayi: 6, lvl: [14, 15] }, { poi: 'halka', dusman: 'gulyabani', sayi: 2, lvl: [15, 15] },
      { poi: 'tapinak', dusman: 'iskelet', sayi: 3, lvl: [15, 16] }
    ],
    serbest: [{ dusman: 'gulyabani', sayi: 6, lvl: [13, 14] }, { dusman: 'bataklikCanavari', sayi: 3, lvl: [14, 15] }],
    gorevNesneleri: [
      { id: 'z4_gunluk', poi: 'sazlik', tur: 'kitap', ad: 'Islak günlük sayfası', sayi: 1, r: 2, gorev: 'z4_gunluk' },
      { id: 'z4_gunluk', poi: 'mezarlik', tur: 'kitap', ad: 'Islak günlük sayfası', sayi: 1, r: 3, gorev: 'z4_gunluk' },
      { id: 'z4_gunluk', poi: 'gemi', tur: 'kitap', ad: 'Islak günlük sayfası', sayi: 1, r: 3, gorev: 'z4_gunluk' }
    ]
  },
  5: {
    id: 5, ad: 'Kül Kalesi', tema: 'kul', w: 110, h: 80, lvl: [17, 20], orman: 0.66, serpik: 0.03, su: 0.8,
    nehirler: [[[60, 0], [56, 22], [62, 30]], [[62, 52], [58, 64], [64, 80]]],
    poi: {
      bati: { x: 1, y: 26, r: 3, ad: 'Karabataklık Yolu', cikis: 4, varis: 'dogu' },
      koy: { x: 16, y: 40, r: 9, ad: 'Son Karakol', koy: true, guvenli: true, evler: 4 },
      kavsak: { x: 42, y: 42, r: 4, ad: 'Kömür Yol' },
      tazi: { x: 34, y: 18, r: 8, ad: 'Kor Çukurları', dekor: [['kemik', 4]] },
      ova: { x: 36, y: 66, r: 9, ad: 'Kül Ovası', dekor: [['kemik', 3], ['kaya', 3]] },
      oncu: { x: 64, y: 41, r: 8, ad: 'Tarikat Öncü Kampı', dekor: [['cadir', 3], ['ates', 1]] },
      avlu: { x: 80, y: 18, r: 9, ad: 'Kale Dış Avlusu', dekor: [['sutun', 3], ['kemik', 2]] },
      kumandan: { x: 80, y: 64, r: 8, ad: 'Alev Kumandanlığı', dekor: [['cadir', 2], ['ates', 1]] },
      kale: { x: 97, y: 42, r: 8, ad: 'Kül Kalesi Kapısı', giris: 5, dekor: [['sutun', 2]] }
    },
    yollar: [['bati', 'koy'], ['koy', 'kavsak'], ['kavsak', 'tazi'], ['kavsak', 'ova'], ['kavsak', 'oncu'], ['oncu', 'avlu'], ['oncu', 'kumandan'], ['oncu', 'kale']],
    kamplar: [
      { poi: 'tazi', dusman: 'korTazisi', sayi: 8, lvl: [17, 18] },
      { poi: 'ova', dusman: 'kulRuhu', sayi: 8, lvl: [17, 18] },
      { poi: 'oncu', dusman: 'tarikatSeckin', sayi: 4, lvl: [18, 19] }, { poi: 'oncu', dusman: 'korTazisi', sayi: 2, lvl: [18, 18] },
      { poi: 'avlu', dusman: 'kulMuhafizi', sayi: 8, lvl: [18, 19] },
      { poi: 'kumandan', dusman: 'vargul', sayi: 1, lvl: [20, 20] }, { poi: 'kumandan', dusman: 'tarikatSeckin', sayi: 2, lvl: [19, 19] }, { poi: 'kumandan', dusman: 'kulMuhafizi', sayi: 1, lvl: [19, 19] },
      { poi: 'kale', dusman: 'kulMuhafizi', sayi: 3, lvl: [19, 20] }
    ],
    serbest: [{ dusman: 'korTazisi', sayi: 5, lvl: [17, 18] }, { dusman: 'kulRuhu', sayi: 5, lvl: [17, 18] }],
    gorevNesneleri: [
      { id: 'z5_sancak', poi: 'oncu', tur: 'sancak', ad: 'Tarikat sancağı', sayi: 2, r: 5, gorev: 'z5_sancak', sure: 1.6 },
      { id: 'z5_sancak', poi: 'avlu', tur: 'sancak', ad: 'Tarikat sancağı', sayi: 2, r: 5, gorev: 'z5_sancak', sure: 1.6 }
    ]
  }
};

// ------------------------------------------------------------
// ZİNDANLAR
// ------------------------------------------------------------
const ZINDAN = {
  1: { id: 1, ad: 'Eski Değirmen Mahzeni', tema: 'mahzen', lvl: 4, boss: 'grell', bolge: 1, dekor: ['kemik', 'varil', 'cuval', 'sandik'],
    odalar: [{ w: 10, h: 8 }, { w: 13, h: 10, paket: [['sican', 3], ['kultCirak', 1]] }, { w: 12, h: 9, paket: [['kultCirak', 2], ['kulZorba', 1]] }, { w: 14, h: 10, paket: [['sican', 3], ['kulZorba', 1], ['kultCirak', 1]] }, { w: 20, h: 15 }] },
  2: { id: 2, ad: 'Örümcek Yuvası', tema: 'yuva', lvl: 8, boss: 'vessa', bolge: 2, dekor: ['kemik', 'yumurta', 'kemik'],
    odalar: [{ w: 10, h: 8 }, { w: 13, h: 10, paket: [['orumcek', 2], ['orumcekYavru', 3]] }, { w: 12, h: 10, paket: [['agOrucu', 2], ['orumcek', 1]] }, { w: 14, h: 11, paket: [['orumcek', 2], ['agOrucu', 1], ['orumcekYavru', 3]] }, { w: 22, h: 16 }] },
  3: { id: 3, ad: 'Demir Ocak', tema: 'ocak', lvl: 12, boss: 'demir', bolge: 3, dekor: ['varil', 'sandik', 'kristal'],
    odalar: [{ w: 10, h: 8 }, { w: 13, h: 10, paket: [['kultMadenci', 2], ['kivilcim', 1]] }, { w: 13, h: 10, paket: [['golemcik', 1], ['kivilcim', 2]] }, { w: 14, h: 11, paket: [['golemcik', 1], ['kultMadenci', 2], ['kivilcim', 1]] }, { w: 22, h: 16 }] },
  4: { id: 4, ad: 'Batık Tapınak', tema: 'tapinak', lvl: 16, boss: 'ysolde', bolge: 4, dekor: ['kemik', 'mezar', 'varil'],
    odalar: [{ w: 10, h: 8 }, { w: 13, h: 10, paket: [['iskelet', 2], ['ruhCagirici', 1]] }, { w: 13, h: 10, paket: [['gulyabani', 2], ['ruhCagirici', 1]] }, { w: 14, h: 11, paket: [['iskelet', 2], ['gulyabani', 1], ['ruhCagirici', 1]] }, { w: 22, h: 16 }] },
  5: { id: 5, ad: 'Son Mühür', tema: 'muhur', lvl: 20, boss: 'malakar', bolge: 5, dekor: ['kemik', 'kristal', 'sutun'],
    odalar: [{ w: 10, h: 8 }, { w: 13, h: 10, paket: [['kulMuhafizi', 1], ['tarikatSeckin', 2]] }, { w: 13, h: 10, paket: [['korTazisi', 3], ['tarikatSeckin', 1]] }, { w: 14, h: 11, paket: [['kulMuhafizi', 2], ['tarikatSeckin', 1], ['korTazisi', 1]] }, { w: 24, h: 18 }] }
};

// ------------------------------------------------------------
// NPC'ler
// ------------------------------------------------------------
const NPC_LISTE = [
  { id: 'bersa', ad: 'Komutan Bersa', unvan: 'Muhafız Komutanı', bolge: 1, poi: 'koy', dx: 0, dy: -3, gorunum: gI({ ten: '#c89070', sac: '#2a1a14', sacStil: 'uzun', govde: '#7a7a84', govde2: '#3a5aa0', desen: 'arma', bacak: '#4a4a54', silah: 'kilic', kalkan: true, kalkanRenk: '#3a5aa0', pelerin: '#3a5aa0' }), selam: 'Gözünü dört aç muhafız. Bu vadide bir şeyler değişiyor.' },
  { id: 'hamo', ad: 'Çiftçi Hamo', unvan: 'Çiftçi', bolge: 1, poi: 'ciftlik', dx: 1, dy: 1, gorunum: gI({ ten: '#e0a878', sac: '#8a6a3a', sakal: '#8a6a3a', govde: '#8a7a50', govde2: '#c8b888', bacak: '#5a4a30', baslik: 'sapka', baslikRenk: '#c8a860' }), selam: 'Toprak sabırlıdır, ama ben değilim!' },
  { id: 'doran', ad: 'Avcı Doran', unvan: 'Avcı', bolge: 1, poi: 'koy', dx: -5, dy: 2, gorunum: gI({ ten: '#d0a07a', sac: '#4a3018', sakal: '#4a3018', govde: '#5a4a2a', govde2: '#7a6a3a', bacak: '#3a3020', silah: 'yay', baslik: 'kapuson', baslikRenk: '#4a5a2a' }), selam: 'Rüzgârı arkana al, iz bırakma.' },
  { id: 'ilvana', ad: 'Rahibe İlvana', unvan: 'Şifacı', bolge: 1, poi: 'koy', dx: 4, dy: 3, gorunum: gI({ ten: '#f0c8a8', sac: '#e8d8b0', sacStil: 'uzun', govde: '#e8e0d0', govde2: '#d8b050', desen: 'cubbe', bacak: '#c8c0b0' }), selam: 'Işık yolunu aydınlatsın.' },
  { id: 'mira', ad: 'Tüccar Mira', unvan: 'Tüccar', bolge: 1, poi: 'koy', dx: -2, dy: 4, satici: true, gorunum: gI({ ten: '#d8a888', sac: '#8a2a1a', sacStil: 'uzun', govde: '#8a3a5a', govde2: '#d8b050', bacak: '#4a2a3a' }), selam: 'İksir, takas, iyi bir pazarlık... Ne lazımsa.' },
  { id: 'saelis', ad: 'Bekçi Saelis', unvan: 'Orman Bekçisi', bolge: 2, poi: 'kamp', dx: 0, dy: -3, gorunum: gI({ ten: '#e8c8a8', sac: '#c8e0a0', sacStil: 'uzun', govde: '#3a6a3a', govde2: '#a8d080', bacak: '#2a4a2a', silah: 'yay', pelerin: '#2a4a2a' }), selam: 'Sis, yabancıların sırlarını saklamaz.' },
  { id: 'nura', ad: 'Otacı Nura', unvan: 'Otacı · satıcı', bolge: 2, poi: 'kamp', dx: 4, dy: 2, satici: true, gorunum: gI({ ten: '#c89878', sac: '#2a1a1a', sacStil: 'uzun', govde: '#6a4a6a', govde2: '#c8a0c8', desen: 'cubbe', bacak: '#4a3a4a' }), selam: 'Her zehrin bir panzehiri vardır.' },
  { id: 'tomas', ad: 'Oduncu Tomas', unvan: 'Oduncu', bolge: 2, poi: 'kamp', dx: -4, dy: 2, gorunum: gI({ ten: '#e0a878', sac: '#c86a2a', sakal: '#c86a2a', govde: '#a83a2a', govde2: '#3a2a1a', bacak: '#3a3a4a', silah: 'balta' }), selam: 'Bu ağaçlar benden yaşlı ama bana hâlâ boyun eğer.' },
  { id: 'kael', ad: 'İzci Kael', unvan: 'Yaralı izci', bolge: 2, poi: 'kule', dx: 1, dy: 1, gorunum: gI({ ten: '#d8b090', sac: '#3a2a1a', govde: '#4a5a3a', govde2: '#8a3a2a', bacak: '#3a3a2a', silah: 'yay', baslik: 'kapuson', baslikRenk: '#3a4a2a' }), selam: 'Bacağım... ama gözlerim hâlâ keskin.' },
  { id: 'kova', ad: 'Usta Kova', unvan: 'Ocak Ustası', bolge: 3, poi: 'koy', dx: 0, dy: -3, gorunum: gI({ ten: '#c08868', sac: '#6a6a6a', sakal: '#9a9a9a', govde: '#5a4a3a', govde2: '#c86a2a', bacak: '#3a2e24', silah: 'cekic', silahRenk: '#9a9aa4' }), selam: 'Demir yalan söylemez, delikanlı.' },
  { id: 'teslime', ad: 'Madenci Teslime', unvan: 'Madenci · satıcı', bolge: 3, poi: 'koy', dx: 4, dy: 2, satici: true, gorunum: gI({ ten: '#d0a080', sac: '#3a2a1a', sacStil: 'uzun', govde: '#6a5a4a', govde2: '#d8b050', bacak: '#4a3a2a', baslik: 'migfer', baslikRenk: '#c8a040' }), selam: 'Kazmayı bırakırsan tepe seni yutar.' },
  { id: 'garo', ad: 'Kartalcı Garo', unvan: 'Kartal avcısı', bolge: 3, poi: 'koy', dx: -5, dy: 1, gorunum: gI({ ten: '#c89070', sac: '#1a1a1a', sakal: '#1a1a1a', govde: '#7a5a3a', govde2: '#c8a060', bacak: '#4a3a2a', silah: 'yay', baslik: 'kapuson', baslikRenk: '#6a5030' }), selam: 'Gökyüzüne bak, ama ayağının altını da unutma.' },
  { id: 'osk', ad: 'Fenerci Osk', unvan: 'Fener bekçisi', bolge: 4, poi: 'koy', dx: 0, dy: -3, gorunum: gI({ ten: '#c8a890', sac: '#8a8a8a', sakal: '#c8c8c8', govde: '#3a4a5a', govde2: '#e8c050', bacak: '#2a3a4a', baslik: 'kapuson', baslikRenk: '#2a3a4a' }), selam: 'Fener yandıkça bataklık bizi yutamaz.' },
  { id: 'lerna', ad: 'Rahibe Lerna', unvan: 'Ysolde\'nin kardeşi', bolge: 4, poi: 'koy', dx: 4, dy: 2, gorunum: gI({ ten: '#e8c0a0', sac: '#1a3a3a', sacStil: 'uzun', govde: '#2a5a5a', govde2: '#d8d0b0', desen: 'cubbe', bacak: '#1a3a3a' }), selam: 'Kız kardeşim o tapınakta. Ondan geriye ne kaldıysa.' },
  { id: 'pir', ad: 'Kayıkçı Pir', unvan: 'Kayıkçı · satıcı', bolge: 4, poi: 'koy', dx: -4, dy: 2, satici: true, gorunum: gI({ ten: '#a88a70', sac: '#3a3a3a', sakal: '#5a5a5a', govde: '#5a4a3a', govde2: '#8a7a5a', bacak: '#3a3a2a', baslik: 'sapka', baslikRenk: '#4a3a2a' }), selam: 'Kayığım su almaz, sözüm de.' },
  { id: 'bersa5', ad: 'Komutan Bersa', unvan: 'Birlik Komutanı', bolge: 5, poi: 'koy', dx: 0, dy: -3, gorunum: gI({ ten: '#c89070', sac: '#2a1a14', sacStil: 'uzun', govde: '#7a7a84', govde2: '#3a5aa0', desen: 'arma', bacak: '#4a4a54', silah: 'kilic', kalkan: true, kalkanRenk: '#3a5aa0', pelerin: '#3a5aa0', baslik: 'migfer', baslikRenk: '#9aa0b0' }), selam: 'Gümüşvadi\'den buraya kadar geldin. Son adım da senin.' },
  { id: 'iren', ad: 'Savaş Büyücüsü İren', unvan: 'Büyücü', bolge: 5, poi: 'koy', dx: 4, dy: 2, gorunum: gI({ ten: '#e8c8a8', sac: '#f0f0f0', sacStil: 'uzun', govde: '#4a2a6a', govde2: '#e8c050', desen: 'cubbe', bacak: '#2a1a3a', silah: 'asa', asaTas: '#7ae0ff', baslik: 'sapka', baslikRenk: '#3a1a5a' }), selam: 'Külün içinde bile ateşin izi okunur.' },
  { id: 'dursun', ad: 'Levazımcı Dursun', unvan: 'Levazım · satıcı', bolge: 5, poi: 'koy', dx: -4, dy: 2, satici: true, gorunum: gI({ ten: '#d0a080', sac: '#4a3a2a', sakal: '#4a3a2a', govde: '#5a5a3a', govde2: '#8a8a5a', bacak: '#3a3a2a' }), selam: 'İksir de var, sabır da. İksir daha ucuz.' }
];

// ------------------------------------------------------------
// GÖREVLER
// hedef tipleri: oldur {dusman:[..], sayi}, topla {dusman:[..], esyaAd, sayi, sans}, konus {npc}, etkiles {nesne, sayi}, boss {boss}
// ------------------------------------------------------------
const GOREV_LISTE = [
  // ===== GÜMÜŞVADİ =====
  { id: 'z1_kurtlar', ad: 'Köyün Eşiği', veren: 'bersa', lvl: 1, metin: 'Demek yeni muhafız sensin. Hoş geldin. Gece kurtlar köyün çitlerine kadar indi; böylesini hiç görmedim. Köyün güneyinde ve kurt ininde dolaşan Gri Kurtlardan altısını avla. Köylüler bu gece rahat uyusun.', bitis: 'Güzel iş. Kurtlar aç değildi, korkmuşlardı. Bir şey onları inlerinden sürüyor. Bunu aklımızın bir köşesinde tutalım.', hedefler: [{ tip: 'oldur', dusman: ['kurt'], sayi: 6, ad: 'Gri Kurt' }], odul: { altin: 6 } },
  { id: 'z1_tohum', ad: 'Çalınan Tohumlar', veren: 'hamo', lvl: 1, metin: 'Haydutlar ambarımı soydu! Bu yılın bütün tohumu çuvallardaydı. Çiftliğin doğusundaki tarlada kamp kurdular, aç gözlü çakallar. Beş tohum çuvalımı geri getirirsen sana borçlu kalırım.', bitis: 'Hepsi burada! Toprak bu yıl da bizi doyuracak. Al, bu küçük şey benden.', hedefler: [{ tip: 'topla', dusman: ['haydut'], esyaAd: 'Tohum çuvalı', sayi: 5, sans: 0.65 }], odul: { altin: 8, esya: true } },
  { id: 'z1_domuz', ad: 'Meşelikteki Dişler', veren: 'doran', lvl: 2, metin: 'Meşelikteki yaban domuzları azdı, yoldan geçeni süsüyorlar. Altı tanesini indir. Dikkat et: uzaktan seni görünce hücum ederler, yanlarına yaklaşırken hazır ol.', bitis: 'Az daha boynuzlanıyordun ama iyi iş çıkardın. Etleri kışa yeter.', hedefler: [{ tip: 'oldur', dusman: ['domuz'], sayi: 6, ad: 'Yaban Domuzu' }], odul: { altin: 8 } },
  { id: 'z1_onder', ad: 'Boz Kurt Önder', veren: 'doran', lvl: 3, onkosul: ['z1_kurtlar'], metin: 'Kurtları köye süren tek bir hayvan var: yaşlı, boz postlu bir önder. Kurt İni\'nin ötesindeki kayalıkta yaşıyor ve sıkışınca sürüsünü çağırır. Onu öldür. Yalnız gitme demek isterdim ama başka kimse yok.', bitis: 'Önder düştü demek... Gözlerinde kızıl bir ışık var mıydı? Benimkini de böyle gördüm. Doğal değil bu.', hedefler: [{ tip: 'oldur', dusman: ['kurtOnder'], sayi: 1, ad: 'Boz Kurt Önder' }], odul: { altin: 12, esya: true } },
  { id: 'z1_iz', ad: 'Haydutların Hamisi', veren: 'bersa', lvl: 2, onkosul: ['z1_kurtlar'], metin: 'Tarla haydutları bu kadar cüretkâr olmazdı. Biri onlara para veriyor. Doğudaki haydut kampına git, okçularını dağıt ve başlarının sandığını ara. Ne bulursan getir.', bitis: 'Bir mektup... üstünde külden bir mühür. "Kül Tarikatı." Haydutlara değirmen yolunu boş tutmaları için altın ödenmiş. Bu iş tarla soygunundan büyük.', hedefler: [{ tip: 'oldur', dusman: ['hayduOkcu'], sayi: 4, ad: 'Haydut Okçusu' }, { tip: 'etkiles', nesne: 'z1_sandik', sayi: 1, ad: 'Haydut başının sandığını ara' }], odul: { altin: 10, esya: true } },
  { id: 'z1_sican', ad: 'Kirli Sular', veren: 'ilvana', lvl: 3, metin: 'Köy kuyusunun suyu kokuyor. Eski değirmenin mahzenlerinden çıkan sıçanlar her yere hastalık taşıyor ve zehirli ısırıyorlar. Değirmenin çevresindeki sekiz Çürük Sıçanı temizle; gerisini Işık\'a bırakalım.', bitis: 'Teşekkür ederim. Bu sıçanlar mahzenden çıkmış... Mahzen yıllardır kapalıydı. Biri o kapıyı açtı.', hedefler: [{ tip: 'oldur', dusman: ['sican'], sayi: 8, ad: 'Çürük Sıçan' }], odul: { altin: 10 } },
  { id: 'z1_cirak', ad: 'Kül Çırakları', veren: 'bersa', lvl: 3, onkosul: ['z1_iz'], metin: 'Mektupta yazan ayin yeri meşeliğin güneyinde. Tarikatın çırakları orada taşlara kül sürüyor. Beş tanesini dağıt. Ateş atarlar; büyü okurken onlara ulaşırsan işin kolaylaşır.', bitis: 'Çıraklardan biri ölmeden önce "mühür" dedi, başka bir şey değil. Değirmenin altında ne olduğunu biliyorum artık.', hedefler: [{ tip: 'oldur', dusman: ['kultCirak'], sayi: 5, ad: 'Kül Çırağı' }], odul: { altin: 12, esya: true } },
  { id: 'z1_ana', ad: 'Değirmenin Altında', veren: 'bersa', lvl: 4, ana: true, onkosul: ['z1_cirak'], metin: 'Eski değirmenin altında Birinci Mühür var. Atalarımız onu oraya gömdü, neyi zaptettiğini kimse bilmez. Tarikat oraya inmiş. Mahzene gir, onlara kim yol gösteriyorsa onu yen ve mührün sunağına dokun. Sağ dön, muhafız.', bitis: 'Mühür çatlamış mı? Işık korusun... Demek ki tarikat bu işi yeni öğrenmiyor. Beş mühür var; biri Sisliorman\'da, Bekçi Saelis\'in koruduğu yuvanın derinliklerinde. Yola çık ve onu uyar.', hedefler: [{ tip: 'boss', boss: 'grell', ad: 'Sıçan Kral Grell\'i yen' }, { tip: 'etkiles', nesne: 'muhur1', sayi: 1, ad: 'Birinci Mühür sunağına dokun' }], odul: { altin: 30, esya: true }, sonrakiBolge: 2 },
  // ===== SİSLİORMAN =====
  { id: 'z2_haber', ad: 'Sisliorman\'a Haber', veren: 'bersa', teslim: 'saelis', lvl: 5, onkosul: ['z1_ana'], metin: 'Doğu yolunu takip et, sis başlayınca Yaprakevi\'ni bulursun. Bekçi Saelis\'e mührün çatladığını anlat. Bu haberi başkasına emanet edemem.', bitis: 'Birinci Mühür çatladı mı? Demek sisin kokusu boşuna değişmedi. Hoş geldin Gümüşvadi\'li. Sana ihtiyacımız var.', hedefler: [{ tip: 'konus', npc: 'saelis', ad: 'Yaprakevi\'nde Bekçi Saelis ile konuş' }], odul: { altin: 10 } },
  { id: 'z2_orumcek', ad: 'Ağ Örenler', veren: 'saelis', lvl: 5, onkosul: ['z2_haber'], metin: 'Örümcekler yuvalarından taştı, Ağ Korusu\'nu sardılar. Uzaktan ağ atarlar; ağa takılırsan bir süre kıpırdayamazsın. Örümceğin önünde bir çizgi belirirse yana çekil. Sekiz Sis Örümceği öldür.', bitis: 'Koru biraz nefes alıyor. Ama yuva hâlâ dolu; bunlar sadece taşan kısmı.', hedefler: [{ tip: 'oldur', dusman: ['orumcek'], sayi: 8, ad: 'Sis Örümceği' }], odul: { altin: 14 } },
  { id: 'z2_beze', ad: 'Zehir Bezeleri', veren: 'nura', lvl: 5, onkosul: ['z2_haber'], metin: 'Örümcek zehri de doğru elde ilaçtır. Altı zehir bezesi getir, panzehir yapayım. Bezeler sağlam olmalı; her örümcekte bulamazsın.', bitis: 'Mükemmel. Panzehir hazır olunca sana da bir pay ayırırım.', hedefler: [{ tip: 'topla', dusman: ['orumcek', 'agOrucu'], esyaAd: 'Zehir bezesi', sayi: 6, sans: 0.55 }], odul: { altin: 14, esya: true } },
  { id: 'z2_kael', ad: 'Kayıp İzci', veren: 'saelis', lvl: 6, onkosul: ['z2_orumcek'], metin: 'İzcim Kael tarikatın izini sürmeye gitti ve dönmedi. Son haberi güneydeki Yıkık Gözcü Kulesi\'nden geldi. Onu bul, yaşıyorsa ne gördüğünü öğren.', bitis: 'Saelis mi gönderdi seni? İyi... Bacağım ağa takılıp kırıldı ama gördüklerimi anlatacak kadar yaşıyorum.', hedefler: [{ tip: 'konus', npc: 'kael', ad: 'Yıkık Gözcü Kulesi\'nde İzci Kael\'i bul' }], teslim: 'kael', odul: { altin: 12 } },
  { id: 'z2_izci', ad: 'Okçuların Gölgesi', veren: 'kael', lvl: 6, onkosul: ['z2_kael'], metin: 'Tarikat ormana kendi izcilerini salmış. Doğudaki kampta toplanıyorlar ve yaklaşınca geri sıçrayıp ok yağdırıyorlar. Altısını indir, yolları bize kalsın.', bitis: 'Kampları dağıldı mı? Güzel. Ama birinin çantasında ayin taşlarının çizimi vardı. Asıl dertleri orası.', hedefler: [{ tip: 'oldur', dusman: ['kultAvci'], sayi: 6, ad: 'Tarikat İzcisi' }], odul: { altin: 16, esya: true } },
  { id: 'z2_ruh', ad: 'Sisin Hayaletleri', veren: 'nura', lvl: 6, onkosul: ['z2_haber'], metin: 'Kuzeydeki gölün kıyısında sis kendini bir şeye dönüştürüyor: soğuk, kötü niyetli ruhlara. Buz okları atarlar ve seni yavaşlatırlar. Yedi Sis Ruhu dağıt.', bitis: 'Göl yine sakin. Ruhların neden uyandığını bilmiyorum ama mühürle ilgisi olduğundan eminim.', hedefler: [{ tip: 'oldur', dusman: ['sisRuhu'], sayi: 7, ad: 'Sis Ruhu' }], odul: { altin: 16 } },
  { id: 'z2_ayi', ad: 'Kara Pençe', veren: 'tomas', lvl: 7, onkosul: ['z2_haber'], metin: 'Güneybatıdaki inde ayılar delirdi. En büyükleri, Yaşlı Kara Pençe, iki adamımı yaraladı. Beş Kara Ayı ve Kara Pençe\'nin kendisi. Pençesini savurmadan önce durur; o anı kolla ve önünden çekil.', bitis: 'Kara Pençe öldü ha? Sana bir kadeh borcum var, oduncu sözü.', hedefler: [{ tip: 'oldur', dusman: ['ayi'], sayi: 5, ad: 'Kara Ayı' }, { tip: 'oldur', dusman: ['karaPence'], sayi: 1, ad: 'Yaşlı Kara Pençe' }], odul: { altin: 20, esya: true } },
  { id: 'z2_tas', ad: 'Ayin Taşları', veren: 'kael', lvl: 7, onkosul: ['z2_izci'], metin: 'Güneydoğudaki eski taşları tarikat kirletiyor; taşlardan yuvaya doğru bir güç akıyor. Üç taşı da arındır. Ellerini taşa koyup beklemen gerekecek; yanında düşman bırakma.', bitis: 'Taşlar sustu. Yuvadaki şey artık beslenemeyecek. Saelis\'e git, son adım ona ait.', hedefler: [{ tip: 'etkiles', nesne: 'z2_tas', sayi: 3, ad: 'Ayin taşlarını arındır' }], odul: { altin: 20 } },
  { id: 'z2_ana', ad: 'Ağların Anası', veren: 'saelis', lvl: 8, ana: true, onkosul: ['z2_tas'], metin: 'İkinci Mühür, Örümcek Yuvası\'nın en dibinde. Yuvanın anası Vessa onu sarmış, mührün gücüyle beslenip yumurtluyor. İçeri gir, yumurtaları çatlamadan kır, ağına yakalanma ve Vessa\'yı öldür. Sonra mührün sunağına dokun.', bitis: 'İkinci Mühür de çatlamıştı demek... Tarikat bizden hep bir adım önde. Üçüncü mühür Taşkıran Tepeleri\'nde, cücelerin eski ocağında. Usta Kova\'yı bul.', hedefler: [{ tip: 'boss', boss: 'vessa', ad: 'Vessa\'yı yen' }, { tip: 'etkiles', nesne: 'muhur2', sayi: 1, ad: 'İkinci Mühür sunağına dokun' }], odul: { altin: 45, esya: true }, sonrakiBolge: 3 },
  // ===== TAŞKIRAN TEPELERİ =====
  { id: 'z3_haber', ad: 'Taş Tepelere', veren: 'saelis', teslim: 'kova', lvl: 9, onkosul: ['z2_ana'], metin: 'Ormanın doğusundan tepelere çık. Ocakbaşı\'nda Usta Kova seni bekliyor olmalı; ona kuzgun yolladım.', bitis: 'Saelis\'in kuzgunu dün geldi. Ben de bekliyordum seni. Tepelerde taşlar uyanıyor evlat, hem de kendiliğinden.', hedefler: [{ tip: 'konus', npc: 'kova', ad: 'Ocakbaşı\'nda Usta Kova ile konuş' }], odul: { altin: 14 } },
  { id: 'z3_golem', ad: 'Uyanan Taşlar', veren: 'kova', lvl: 9, onkosul: ['z3_haber'], metin: 'Kuzeydeki tepede kayalar kalkıp yürümeye başladı. Taş golemleri yavaştır ama yere vurduklarında çevrelerini ezer; vuruşu gelirken uzaklaş. Yedi tanesini kır.', bitis: 'Golemlerin göğsünde mavi bir çekirdek var. Ocağın eski işi bu; birileri ocağı yeniden yakmış.', hedefler: [{ tip: 'oldur', dusman: ['golemcik'], sayi: 7, ad: 'Taş Golemi' }], odul: { altin: 18 } },
  { id: 'z3_madenci', ad: 'Göçük', veren: 'teslime', lvl: 9, onkosul: ['z3_haber'], metin: 'Güneydeki maden çöktü, üç arkadaşım göçüğün altında kaldı. Taşları kaldırmak zaman alır, başlarında golem ve tarikatçı dolaşıyor. Onları kurtar, Işık aşkına.', bitis: 'Üçü de sağ mı? Sana nasıl teşekkür edeceğimi bilmiyorum. Al şunu, en iyisinden.', hedefler: [{ tip: 'etkiles', nesne: 'z3_madenci', sayi: 3, ad: 'Göçük altındaki madencileri kurtar' }], odul: { altin: 20, esya: true } },
  { id: 'z3_kartal', ad: 'Kartal Kayalığı', veren: 'garo', lvl: 10, onkosul: ['z3_haber'], metin: 'Kayalıktaki kartallar artık av değil, avcı. Gökyüzünden pike yapıp kervanlara dalıyorlar. Sekiz Kaya Kartalı vur.', bitis: 'Gökyüzü biraz daha sessiz. İyi nişan aldın, ya da iyi kılıç salladın, hangisiyse.', hedefler: [{ tip: 'oldur', dusman: ['kayaKartali'], sayi: 8, ad: 'Kaya Kartalı' }], odul: { altin: 20 } },
  { id: 'z3_cekirdek', ad: 'Kızgın Çekirdekler', veren: 'kova', lvl: 10, onkosul: ['z3_golem'], metin: 'Golemleri canlandıran çekirdekleri incelemem lazım. Golemlerden ya da çukurdaki kıvılcım ruhlarından altı kızgın çekirdek getir. Eldiven giy.', bitis: 'Bu çekirdeklerin içinde mühür taşının tozu var. Tarikat Demir Ocak\'ı mührü delmek için kullanıyor!', hedefler: [{ tip: 'topla', dusman: ['golemcik', 'kivilcim'], esyaAd: 'Kızgın çekirdek', sayi: 6, sans: 0.5 }], odul: { altin: 22, esya: true } },
  { id: 'z3_ulgar', ad: 'Kırık Çekiç', veren: 'teslime', lvl: 11, onkosul: ['z3_madenci'], metin: 'Göçüğü tarikat çıkardı. Kazı alanlarının başında Kırık Çekiç Ulgar denen bir hain var; eskiden bizimle kazardı. Adamlarından altısını ve Ulgar\'ı alt et.', bitis: 'Ulgar... Bir zamanlar dostumdu. Tarikat ona ne vaat ettiyse, değmezdi.', hedefler: [{ tip: 'oldur', dusman: ['kultMadenci'], sayi: 6, ad: 'Tarikat Madencisi' }, { tip: 'oldur', dusman: ['ulgar'], sayi: 1, ad: 'Kırık Çekiç Ulgar' }], odul: { altin: 26, esya: true } },
  { id: 'z3_kivilcim', ad: 'Kıvılcım Fırtınası', veren: 'garo', lvl: 11, onkosul: ['z3_haber'], metin: 'Güneydoğudaki çukurdan kıvılcım ruhları yükseliyor. Bulunduğun yere ateş yağdırırlar; yerde kızıl bir halka görürsen içinde durma. Sekiz tanesini söndür.', bitis: 'Çukur soğudu. Ama ocağın kendisi hâlâ yanıyor; dumanını buradan görebiliyorum.', hedefler: [{ tip: 'oldur', dusman: ['kivilcim'], sayi: 8, ad: 'Kıvılcım Ruhu' }], odul: { altin: 24 } },
  { id: 'z3_ana', ad: 'Demir Bekçi', veren: 'kova', lvl: 12, ana: true, onkosul: ['z3_cekirdek', 'z3_ulgar'], metin: 'Atalarımız Üçüncü Mühür\'ü korusun diye Demir Bekçi\'yi dövdü. Şimdi tarikat onun çekirdeğini zehirledi ve Bekçi mühre değil onlara hizmet ediyor. Yumruğu düştüğü yeri eritir, oradan uzak dur. Yeri sarsmaya hazırlanırken dibine sokul; sarsıntı uzağı vurur. Onu durdur ve mühre ulaş.', bitis: 'Bekçi düştü... Yazık, iyi işçilikti. Üçüncü Mühür de çatlak demek. Geriye iki mühür kaldı: biri Karabataklık\'taki Batık Tapınak\'ta. Fenerci Osk sana yol gösterir.', hedefler: [{ tip: 'boss', boss: 'demir', ad: 'Demir Bekçi\'yi durdur' }, { tip: 'etkiles', nesne: 'muhur3', sayi: 1, ad: 'Üçüncü Mühür sunağına dokun' }], odul: { altin: 60, esya: true }, sonrakiBolge: 4 },
  // ===== KARABATAKLIK =====
  { id: 'z4_haber', ad: 'Fenerin Işığı', veren: 'kova', teslim: 'osk', lvl: 13, onkosul: ['z3_ana'], metin: 'Doğudan bataklığa in. Fener Kulesi\'ni gözden kaçırmazsın, orada yanan tek ışık o. Osk\'a benim selamımı ilet.', bitis: 'Kova\'nın selamı mı? O yaşlı keçi hâlâ ölmedi demek. Gel, ateşin yanına otur; bataklık geceleri insanı yer.', hedefler: [{ tip: 'konus', npc: 'osk', ad: 'Fener Kulesi\'nde Fenerci Osk ile konuş' }], odul: { altin: 18 } },
  { id: 'z4_gulyabani', ad: 'Çamurdan Kalkanlar', veren: 'osk', lvl: 13, onkosul: ['z4_haber'], metin: 'Kuzeydeki çamur düzlüğünden gulyabaniler kalkıyor, pençeleri zehirli. Sekiz tanesini çamura geri gömmeni istiyorum.', bitis: 'Çamur yine sessiz. Sessiz olması iyi mi kötü mü, bataklıkta hiç bilemezsin.', hedefler: [{ tip: 'oldur', dusman: ['gulyabani'], sayi: 8, ad: 'Bataklık Gulyabanisi' }], odul: { altin: 24 } },
  { id: 'z4_yag', ad: 'Fener Yağı', veren: 'pir', lvl: 13, onkosul: ['z4_haber'], metin: 'Fener sönerse bataklık köyü yutar. En iyi yağ, sazlıktaki canavarların yağ bezlerinden çıkar. Beş bez getir. Yere vurmadan önce kabarırlar; o zaman uzaklaş.', bitis: 'Bu yağla fener bir ay yanar. Al, kayıkçının teşekkürü.', hedefler: [{ tip: 'topla', dusman: ['bataklikCanavari'], esyaAd: 'Yağ bezi', sayi: 5, sans: 0.6 }], odul: { altin: 24, esya: true } },
  { id: 'z4_gunluk', ad: 'Ysolde\'nin Günlüğü', veren: 'lerna', lvl: 14, onkosul: ['z4_haber'], metin: 'Kız kardeşim Ysolde, Batık Tapınak\'ın son rahibesiydi. Tapınak batınca günlüğünün sayfaları bataklığa dağıldı. Sazlıkta, mezarlıkta ve batık gemide birer sayfa olmalı. Onları bul; ona ne olduğunu bilmem lazım.', bitis: '"Su yükseldi ve mühür bana fısıldadı. Malakar dedi ki..." Işık beni korusun. Ysolde tapınağı tarikata kendi açmış. Ama bu onun sesi değil; bir şey onu boğmuş.', hedefler: [{ tip: 'etkiles', nesne: 'z4_gunluk', sayi: 3, ad: 'Günlük sayfalarını topla' }], odul: { altin: 26, esya: true } },
  { id: 'z4_iskelet', ad: 'Boğulmuşlar', veren: 'lerna', lvl: 14, onkosul: ['z4_haber'], metin: 'Batık mezarlıkta tapınağın eski bekçileri kemik olarak geri döndü. Kılıçlarını savurmadan önce dururlar; önlerinden çekil. Sekiz tanesine huzur ver.', bitis: 'Teşekkür ederim. Kemiklerin arasında tapınağın arması vardı. Hâlâ ona hizmet ediyorlar.', hedefler: [{ tip: 'oldur', dusman: ['iskelet'], sayi: 8, ad: 'Boğulmuş İskelet' }], odul: { altin: 26 } },
  { id: 'z4_kaptan', ad: 'Batık Geminin Kaptanı', veren: 'osk', lvl: 15, onkosul: ['z4_gulyabani'], metin: 'Kuzeydoğudaki batık gemi, tarikatın erzağını taşırken battı. Kaptanı Morvo ölmeyi reddetti; ölü mürettebatını çağırıp yolu tutuyor. Morvo\'yu bitir.', bitis: 'Morvo gitti mi? Gemideki sandıklarda kül vardı, ton ton kül. Tarikat bir şeyi yakmaya hazırlanıyor.', hedefler: [{ tip: 'oldur', dusman: ['morvo'], sayi: 1, ad: 'İskelet Kaptan Morvo' }], odul: { altin: 32, esya: true } },
  { id: 'z4_cagirici', ad: 'Ruh Çağırıcılar', veren: 'lerna', lvl: 15, onkosul: ['z4_gunluk'], metin: 'Güneydoğudaki taş halkada tarikatın ruh çağırıcıları ölüleri uyandırıyor ve birbirlerini iyileştiriyorlar. Şifa okumaya başlayanı hemen kes. Altısını sustur.', bitis: 'Halka sustu. Tapınağa giden yol açık. Kız kardeşimi... ona ne gerekiyorsa yap. Lütfen.', hedefler: [{ tip: 'oldur', dusman: ['ruhCagirici'], sayi: 6, ad: 'Ruh Çağırıcı' }], odul: { altin: 32 } },
  { id: 'z4_ana', ad: 'Batık Tapınak', veren: 'osk', lvl: 16, ana: true, onkosul: ['z4_cagirici', 'z4_kaptan'], metin: 'Dördüncü Mühür Batık Tapınak\'ta, Ysolde\'nin elinde. Kara su okunu okurken onu kesebilirsin; kesmezsen çok sert vurur. Zor durumda kalınca ölü bekçilerini çağırıp suya sığınır; önce onları yok etmen gerekir. Mühre ulaş.', bitis: 'Ysolde\'yi yendin ve mühür... yine çatlak. Geriye bir tane kaldı: Kül Kalesi\'nde, Malakar\'ın kendi elinde. Bersa birliğiyle oraya yürüdü. Son Karakol\'da seni bekliyor.', hedefler: [{ tip: 'boss', boss: 'ysolde', ad: 'Ysolde\'yi yen' }, { tip: 'etkiles', nesne: 'muhur4', sayi: 1, ad: 'Dördüncü Mühür sunağına dokun' }], odul: { altin: 80, esya: true }, sonrakiBolge: 5 },
  // ===== KÜL KALESİ =====
  { id: 'z5_haber', ad: 'Son Karakol', veren: 'osk', teslim: 'bersa5', lvl: 17, onkosul: ['z4_ana'], metin: 'Doğuya, külün başladığı yere git. Bersa ve birliği Son Karakol\'u kurdu. Onlara ihtiyacın olacak, onların da sana.', bitis: 'Gümüşvadi\'nin muhafızı! Seni bu kadar uzakta göreceğimi hiç düşünmezdim. Dört mühür düştü. Bu son savaş, ve onu sen başlatacaksın.', hedefler: [{ tip: 'konus', npc: 'bersa5', ad: 'Son Karakol\'da Komutan Bersa ile konuş' }], odul: { altin: 24 } },
  { id: 'z5_tazi', ad: 'Kor Tazıları', veren: 'bersa5', lvl: 17, onkosul: ['z5_haber'], metin: 'Kor çukurlarından çıkan tazılar devriyelerimi parçalıyor. Hızlı gelirler, uzaktan sana atılırlar. Sekiz tanesini öldür.', bitis: 'Devriyeler yeniden yola çıkabilir. Senin sayende.', hedefler: [{ tip: 'oldur', dusman: ['korTazisi'], sayi: 8, ad: 'Kor Tazısı' }], odul: { altin: 30 } },
  { id: 'z5_kul', ad: 'Kül Ruhları', veren: 'iren', lvl: 17, onkosul: ['z5_haber'], metin: 'Kül ovasındaki ruhlar yanan köylerin külünden doğdu. Ayaklarının altına ateş çağırırlar. Sekiz tanesini dağıt; büyülerini incelemem gerek.', bitis: 'Hepsi aynı kaynaktan besleniyor: kalenin içindeki mühürden. Malakar mührü yakıt gibi kullanıyor.', hedefler: [{ tip: 'oldur', dusman: ['kulRuhu'], sayi: 8, ad: 'Kül Ruhu' }], odul: { altin: 30, esya: true } },
  { id: 'z5_sancak', ad: 'Tarikat Sancakları', veren: 'bersa5', lvl: 18, onkosul: ['z5_tazi'], metin: 'Tarikatın sancakları askerlerine cesaret veriyor. Öncü kampta ve kalenin dış avlusunda ikişer sancak var. Dördünü de yak.', bitis: 'Duman buradan görünüyor! Askerlerim tezahürat ediyor. Bir sonraki adım daha zor olacak.', hedefler: [{ tip: 'etkiles', nesne: 'z5_sancak', sayi: 4, ad: 'Tarikat sancaklarını yak' }], odul: { altin: 34, esya: true } },
  { id: 'z5_muhafiz', ad: 'Kalenin Muhafızları', veren: 'iren', lvl: 18, onkosul: ['z5_kul'], metin: 'Dış avluyu Kül Muhafızları tutuyor: zırhlı, sabırlı, acımasız. Sekizini düşür ki birlik kapıya ilerleyebilsin.', bitis: 'Avlu açıldı. Kapıya yalnızca bir kumandan kaldı.', hedefler: [{ tip: 'oldur', dusman: ['kulMuhafizi'], sayi: 8, ad: 'Kül Muhafızı' }], odul: { altin: 34 } },
  { id: 'z5_seckin', ad: 'Seçkinler', veren: 'iren', lvl: 19, onkosul: ['z5_muhafiz'], metin: 'Öncü kamptaki seçkinler kül oku atar ve birbirini iyileştirir. Altısını sustur. Şifa okuyanı kesmeyi unutma.', bitis: 'Seçkinler gitti. Malakar artık yalnız; ama yalnız olması onu daha da tehlikeli yapıyor.', hedefler: [{ tip: 'oldur', dusman: ['tarikatSeckin'], sayi: 6, ad: 'Tarikat Seçkini' }], odul: { altin: 38, esya: true } },
  { id: 'z5_vargul', ad: 'Alev Kumandanı', veren: 'bersa5', lvl: 19, onkosul: ['z5_sancak'], metin: 'Kalenin anahtarı Alev Kumandanı Vargul\'da. Güneydeki kumandanlığında oturuyor, yanında seçkinleri var. Onu öldür, kapıyı aç.', bitis: 'Anahtar elimizde. Son Mühür\'e giden yol açık. Dinlen, iksirlerini topla; gerisi senin.', hedefler: [{ tip: 'oldur', dusman: ['vargul'], sayi: 1, ad: 'Alev Kumandanı Vargul' }], odul: { altin: 40, esya: true } },
  { id: 'z5_ana', ad: 'Son Mühür', veren: 'bersa5', lvl: 20, ana: true, onkosul: ['z5_vargul', 'z5_seckin'], metin: 'Malakar Son Mühür\'ün başında. Üç evrede savaşacak: önce kül okları ve odayı süpüren dalgalar, sonra muhafızlar ve çevresini yakan halka, en sonunda mühür kırılırken gökten yağan parçalar. Halkada ona sokul; dalgalarda boşluğu bul. Gümüşvadi\'den buraya bunun için geldin. Git ve mührü kurtar.', bitis: 'Bitti... Mühür bütün mü? Işık adına, bütün! Solgun Kral uykusuna döndü. Velmora sana borçlu, muhafız. Adın her ateşin başında anılacak.', hedefler: [{ tip: 'boss', boss: 'malakar', ad: 'Malakar\'ı yen' }, { tip: 'etkiles', nesne: 'muhur5', sayi: 1, ad: 'Son Mühür\'ü onar' }], odul: { altin: 150, esya: true }, son: true }
];
const GOREV = {}; for (const g of GOREV_LISTE) { g.teslim = g.teslim || g.veren; g.bolge = +g.id[1]; GOREV[g.id] = g }
function gorevXp(g) { return Math.round(xpGerek(g.lvl) * (g.ana ? 0.75 : (g.hedefler[0].tip === 'konus' ? 0.12 : 0.3))) }

// ------------------------------------------------------------
// EŞYALAR
// ------------------------------------------------------------
const NADIR = { gri: { ad: 'Sıradan', c: 1, renk: '#9d9d9d' }, yesil: { ad: 'Seçkin', c: 1, renk: '#3ec03a' }, mavi: { ad: 'Nadir', c: 1.4, renk: '#3a8aff' }, mor: { ad: 'Destansı', c: 1.9, renk: '#b050ff' } };
const ESYA_AD = {
  savasci: { silah: ['Kılıç', 'Balta', 'Pala', 'Uzun Kılıç', 'Savaş Baltası'], zirh: ['Zincir Zırh', 'Pullu Zırh', 'Levha Zırh'], ikon: { silah: 'broadsword', zirh: 'breastplate' } },
  buyucu: { silah: ['Asa', 'Değnek', 'Büyü Asası', 'Kristal Asa'], zirh: ['Cübbe', 'Büyücü Cübbesi', 'İpek Cübbe'], ikon: { silah: 'wizard-staff', zirh: 'robe' } },
  isik: { silah: ['Çekiç', 'Gürz', 'Savaş Çekici', 'Kutsal Gürz'], zirh: ['Zırh Gömlek', 'Kutsal Zırh', 'Işık Zırhı'], ikon: { silah: 'warhammer', zirh: 'chest-armor' } }
};
const MUSKA_AD = ['Muska', 'Yüzük', 'Kolye', 'Tılsım'];
const ONEK = [[1, ['Köylü', 'Eski', 'Sağlam']], [5, ['Ormancı', 'Sisli', 'Yosunlu']], [9, ['Ocak', 'Taş', 'Dağlı']], [13, ['Bataklık', 'Fener', 'Islak']], [17, ['Kül', 'Kor', 'Karakol']]];
const BOSS_ESYA = {
  grell: { savasci: 'Grell\'in Kemik Dişi', buyucu: 'Çürük Kralın Asası', isik: 'Mahzen Bekçisinin Gürzü' },
  vessa: { savasci: 'Ağ Kesen', buyucu: 'Vessa\'nın Gözü', isik: 'Zehirsiz Işık' },
  demir: { savasci: 'Örs Yaran', buyucu: 'Ocak Kalbi Asası', isik: 'Demir Yemin' },
  ysolde: { savasci: 'Boğulmuşların Pala\'sı', buyucu: 'Kara Su Değneği', isik: 'Fenerin Gürzü' },
  malakar: { savasci: 'Mühür Koruyan', buyucu: 'Küllerden Doğan', isik: 'Seherin Hükmü' }
};
function esyaPuan(e) { if (!e) return 0; const s = e.st; return (s.guc || 0) * 2 + (s.can || 0) * 1.2 + (s.zirh || 0) * 0.22 + (s.kritik || 0) * 3 }
function esyaUret(o) {
  if (o.st) return Object.assign({ id: 'e' + Math.floor(R() * 1e9), seviye: 1, nadir: 'gri', ikon: ESYA_AD[G.sinif].ikon[o.slot] }, o);
  const L = Math.max(1, Math.min(20, o.seviye || G.lvl)), nadir = o.nadir || 'yesil', slot = o.slot || RS(['silah', 'zirh', 'muska']);
  const B = L * NADIR[nadir].c + 1, s = G.sinif, st = {};
  let ad, ikon;
  const onek = RS(ONEK.filter(x => x[0] <= L).pop()[1]);
  if (slot === 'silah') { st.guc = Math.round(B * 1.15); if (nadir === 'mavi' || nadir === 'mor') st.kritik = Math.round(B * 0.09 * 10) / 10; ad = o.boss ? BOSS_ESYA[o.boss][s] : onek + ' ' + RS(ESYA_AD[s].silah); ikon = ESYA_AD[s].ikon.silah }
  else if (slot === 'zirh') { st.zirh = Math.round(B * (s === 'buyucu' ? 2.2 : 4.5)); st.can = Math.round(B * 0.7); ad = onek + ' ' + RS(ESYA_AD[s].zirh); ikon = ESYA_AD[s].ikon.zirh }
  else { st.can = Math.round(B * 0.55); st.guc = Math.round(B * 0.45); st.kritik = Math.round(B * 0.06 * 10) / 10; ad = onek + ' ' + RS(MUSKA_AD); ikon = RS(['gem-pendant', 'diamond-ring', 'emerald-necklace']) }
  for (const k in st) if (!st[k]) delete st[k];
  return { id: 'e' + Math.floor(R() * 1e9), ad, slot, seviye: L, nadir, st, ikon, deger: Math.round(L * 2 * NADIR[nadir].c + 2) }
}
const STAT_AD = { guc: 'Güç', can: 'Dayanıklılık', zirh: 'Zırh', kritik: 'Kritik %' };
