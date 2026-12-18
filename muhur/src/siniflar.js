// ============================================================
// siniflar.js — üç sınıf, yetenekleri ve yetenek seçimleri
// Her sınıfın kaynağı ve ritmi farklıdır:
//  Savaşçı: Öfke — vurdukça ve darbe aldıkça dolar, savaş dışında söner.
//  Büyücü: Mana + Isı — her Ateş Oku ısı biriktirir, 3 ısıda Alevlenme (sonraki Ateş Oku anında ve güçlü).
//  Işık Muhafızı: Mana + Nur — Nur Darbesi ve Arınma nur toplar, Hüküm ve Şefkat Sözü nuru harcar.
// ============================================================
const SECIM_SEVIYE = [5, 10, 15, 20];
const sec = s => G && G.secim[s];

const SINIF = {
  savasci: {
    ad: 'Savaşçı', varsayilanAd: 'Doruk', renk: '#c8553a', izRenk: '#ffe2c0', kaynak: 'ofke', kaynakAd: 'Öfke', ikon: 'crossed-swords',
    ozet: 'Yakın dövüşün ustası. Öfkesi vurdukça ve yara aldıkça kabarır; hücumla araya girer, girdapla kalabalığı biçer, infazla işi bitirir.',
    zorluk: 'Kolay', rol: 'Yakın dövüş · dayanıklı',
    hp: [80, 28], guc: [6, 3.2], zirh: 10, saldiriAraligi: 2.2, saldiriMenzil: 14,
    gorunum: { gen: 'insan', p: { ten: '#e2ac84', sac: '#6a3a1a', sakal: null, govde: '#8a8a94', govde2: '#b03a2a', bacak: '#4a4a54', cizme: '#3a2a20', silah: 'kilic', silahRenk: '#d0d4dc', kalkan: true, kalkanRenk: '#8a3a2a', baslik: 'migfer', sorguc: '#c83a2a' } },
    yetenekler: ['yarma', 'hucum', 'girdap', 'kalkanDarbesi', 'ikinciSoluk', 'infaz', 'demirDurus', 'savasCilginligi'],
    baslangicSilah: { ad: 'Paslı Kılıç', slot: 'silah', st: { guc: 1 }, nadir: 'gri' }, baslangicZirh: { ad: 'Acemi Zırh Yeleği', slot: 'zirh', st: { zirh: 6, can: 1 }, nadir: 'gri' }
  },
  buyucu: {
    ad: 'Büyücü', varsayilanAd: 'Ilgaz', renk: '#5a7ae0', izRenk: '#c8a0ff', kaynak: 'mana', kaynakAd: 'Mana', ikon: 'fire-spell-cast',
    ozet: 'Uzaktan yakan ve donduran büyücü. Ateş okları ısı biriktirir, üç ısıda Alevlenme gelir. Buz ve ışınlanmayla düşmanı uzak tutar, dar anda kalkanına sığınır.',
    zorluk: 'Zor', rol: 'Menzilli · kırılgan · hareketli',
    hp: [66, 21], guc: [7, 3.5], zirh: 4, saldiriAraligi: 2.0, saldiriMenzil: 110, kritikEk: 0.03,
    gorunum: { gen: 'insan', p: { ten: '#f0c8a0', sac: '#d8d0c0', sacStil: 'uzun', govde: '#3a4a8a', govde2: '#d8b050', desen: 'cubbe', bacak: '#2a3060', cizme: '#2a2030', silah: 'asa', asaTas: '#ff8a3a', baslik: 'sapka', baslikRenk: '#2a3470' } },
    yetenekler: ['atesOku', 'buzCivisi', 'alevHalkasi', 'karsiBuyu', 'buzZirhi', 'isinlanma', 'meteor', 'zamanBukumu'],
    baslangicSilah: { ad: 'Çırak Asası', slot: 'silah', st: { guc: 1 }, nadir: 'gri' }, baslangicZirh: { ad: 'Yamalı Cübbe', slot: 'zirh', st: { zirh: 2, can: 1 }, nadir: 'gri' }
  },
  isik: {
    ad: 'Işık Muhafızı', varsayilanAd: 'Selvi', renk: '#e0b84a', izRenk: '#fff0a0', kaynak: 'mana', kaynakAd: 'Mana', ikon: 'sun-priest',
    ozet: 'Nur ile kuşanmış muhafız. Vuruşlarıyla nur toplar; topladığını ya büyük bir hükümle düşmana ya şefkatle kendi yarasına harcar. Yere kutsal toprak serer, kalkanıyla her şeye dayanır.',
    zorluk: 'Orta', rol: 'Yakın dövüş · kendini iyileştirir',
    hp: [74, 25], guc: [6, 3.0], zirh: 9, saldiriAraligi: 2.4, saldiriMenzil: 14,
    gorunum: { gen: 'insan', p: { ten: '#d8a07a', sac: '#d8b060', govde: '#d8d0b8', govde2: '#d8b050', desen: 'arma', pelerin: '#3a5aa0', bacak: '#8a8070', cizme: '#5a4a3a', silah: 'cekic', silahRenk: '#d8c890' } },
    yetenekler: ['nurDarbesi', 'sifaIsigi', 'arinma', 'adaletCekici', 'hukum', 'nurKalkani', 'sefkatSozu', 'seherOfkesi'],
    baslangicSilah: { ad: 'Talim Çekici', slot: 'silah', st: { guc: 1 }, nadir: 'gri' }, baslangicZirh: { ad: 'Keten Tunik', slot: 'zirh', st: { zirh: 5, can: 1 }, nadir: 'gri' }
  }
};

// otomatik saldırı vuruşu
function silahVurus(o) { return 2 + 0.95 * o.guc }
const kenar = (a, b) => Math.max(0, mesafe(a, b) - a.r - b.r);

// ------------------------------------------------------------
// YETENEKLER
// alanlar: ad, lvl, ikon, maliyet {ofke|mana(%)}, cd, gcd(true), menzil, hedef:'dusman'|'kendi'|'yok', cast(sn), kosul(o,h)->hata metni|null,
//          kullan(o,h), aciklama(o)
// ------------------------------------------------------------
const YETENEK = {
  // ===================== SAVAŞÇI =====================
  yarma: {
    ad: 'Yarma', lvl: 1, ikon: 'sword-slice', maliyet: { ofke: 15 }, menzil: 16, hedef: 'dusman',
    deger: o => silahVurus(o) * 1.35 * (sec(5) === 'a' ? 1.25 : 1),
    aciklama: o => `Hedefe güçlü bir kılıç darbesi: ${bicim(YETENEK.yarma.deger(o))} hasar. Verdiğin hasarın %20'si kadar can çalarsın.`,
    kullan(o, h) { o.anim.vurT = 0.3; const m = hasarVer(o, h, this.deger(o)); if (m > 0) sifaVer(o, o, m * 0.2, { krit: false, sessizYazi: true }); ses('vurus') }
  },
  hucum: {
    ad: 'Hücum', lvl: 2, ikon: 'charging-bull', cd: 14, gcd: false, menzil: 150, minMenzil: 22, hedef: 'dusman',
    cdDeger: () => sec(5) === 'b' ? 9 : 14,
    aciklama: () => `Hedefe atılır, onu ${1.2} sn sersemletir ve ${sec(5) === 'b' ? 30 : 20} öfke kazandırır. En az 22 birim uzakta olmalı.`,
    kullan(o, h) {
      const a = aci(h, o), tx = h.x + Math.cos(a) * (h.r + o.r + 2), ty = h.y + Math.sin(a) * (h.r + o.r + 2);
      ses('hucum'); hucumIzi(o);
      atil(o, tx, ty, 420, () => { buffEkle(h, { id: 'sersem', ad: 'Sersem', sure: 1.2, sersem: true, olumsuz: true, ikon: 'knockout' }, o); kaynakEkle(o, sec(5) === 'b' ? 30 : 20); sarsinti(2); hasarVer(o, h, silahVurus(o) * 0.4); tozBulutu(o.x, o.y) })
    }
  },
  girdap: {
    ad: 'Girdap', lvl: 4, ikon: 'whirlwind', maliyet: { ofke: 25 }, cd: 6, hedef: 'yok',
    deger: o => silahVurus(o) * 0.95,
    aciklama: o => `Etrafında döner, 34 birim içindeki herkese ${bicim(YETENEK.girdap.deger(o))} hasar verir.${sec(10) === 'a' ? ' Vurduğun her düşman başına %3 can kazanırsın.' : ''}`,
    kullan(o) {
      o.anim.donus = 0.45; ses('girdap'); girdapEfekt(o);
      let n = 0; for (const h of W.varliklar) if (h.dusman && !h.olu && mesafe(o, h) < 34 + h.r) { hasarVer(o, h, this.deger(o)); n++ }
      if (sec(10) === 'a' && n) sifaVer(o, o, o.hpMax * 0.03 * n, { krit: false })
    }
  },
  kalkanDarbesi: {
    ad: 'Kalkan Darbesi', lvl: 6, ikon: 'shield-bash', maliyet: { ofke: 10 }, cd: 12, gcd: false, menzil: 16, hedef: 'dusman',
    aciklama: o => `Kalkanla vurur: ${bicim(silahVurus(o) * 0.5)} hasar. Hedefin büyüsünü keser, onu 3 sn susturur ve 1 sn sersemletir.`,
    kullan(o, h) { o.anim.vurT = 0.3; hasarVer(o, h, silahVurus(o) * 0.5); buyuKes(h, true, o); buffEkle(h, { id: 'sersem', ad: 'Sersem', sure: 1, sersem: true, olumsuz: true, ikon: 'knockout' }, o); ses('kalkan') }
  },
  ikinciSoluk: {
    ad: 'İkinci Soluk', lvl: 8, ikon: 'heart-beats', cd: 40, gcd: false, hedef: 'yok',
    aciklama: o => `Derin bir nefes alır: canının %${sec(20) === 'a' ? 40 : 25}'ini anında yeniler.`,
    kullan(o) { sifaVer(o, o, o.hpMax * (sec(20) === 'a' ? 0.4 : 0.25), { krit: false }); sifaEfekt(o, '#ff6a5a'); ses('sifa') }
  },
  infaz: {
    ad: 'İnfaz', lvl: 10, ikon: 'decapitation', maliyet: { ofke: 20 }, menzil: 16, hedef: 'dusman',
    esik: () => sec(15) === 'a' ? 0.3 : 0.2,
    kosul(o, h) { return h && h.hp / h.hpMax > this.esik() ? `Hedefin canı %${this.esik() * 100} altında olmalı` : null },
    aciklama: o => `Canı %${YETENEK.infaz.esik() * 100} altındaki hedefi bitirir. Elindeki 20 öfkenin üstündeki her öfke (en çok 40) hasarı artırır: ${bicim(silahVurus(o) * 2)}–${bicim(silahVurus(o) * 4.4)}.`,
    kullan(o, h) { const ek = Math.min(40, o.kaynak); o.kaynak -= ek; o.anim.vurT = 0.35; hasarVer(o, h, silahVurus(o) * (2 + ek * 0.06), { kritEk: 0.1 }); sarsinti(3); ses('infaz'); kanEfekt(h, 10) }
  },
  demirDurus: {
    ad: 'Demir Duruş', lvl: 12, ikon: 'shield-reflect', cd: 60, gcd: false, hedef: 'yok',
    aciklama: () => `8 sn boyunca aldığın hasar %45 azalır.${sec(15) === 'b' ? ' Sana yakın dövüşte vuranlar, verdikleri hasarın %40\'ını geri alır.' : ''}`,
    kullan(o) { buffEkle(o, { id: 'demirDurus', ad: 'Demir Duruş', sure: 8, mod: { alinan: 0.55 }, ikon: 'shield-reflect', yansit: sec(15) === 'b' ? 0.4 : 0 }); ses('kalkan'); halkaEfekt(o, '#c8d0e0') }
  },
  savasCilginligi: {
    ad: 'Savaş Çılgınlığı', lvl: 16, ikon: 'enrage', cd: 90, gcd: false, hedef: 'yok',
    aciklama: () => `${sec(20) === 'b' ? 25 : 15} sn boyunca verdiğin hasar %30 artar, öfken %50 daha hızlı dolar.`,
    kullan(o) { buffEkle(o, { id: 'cilgin', ad: 'Savaş Çılgınlığı', sure: sec(20) === 'b' ? 25 : 15, mod: { hasar: 1.3 }, ofkeEk: 1.5, ikon: 'enrage' }); ses('kukreme'); halkaEfekt(o, '#ff4a2a'); sarsinti(2) }
  },

  // ===================== BÜYÜCÜ =====================
  atesOku: {
    ad: 'Ateş Oku', lvl: 1, ikon: 'fireball', maliyet: { mana: 7 }, cast: 1.7, menzil: 150, hedef: 'dusman', tur: 'ates',
    castDeger: () => sec(15) === 'b' ? 1.3 : 1.7,
    anindaMi: o => !!buffVar(o, 'alevlenme'),
    deger: o => 4 + 2.0 * o.guc,
    aciklama: o => `Ateş topu fırlatır: ${bicim(YETENEK.atesOku.deger(o))} ateş hasarı. Her isabet 1 ısı (kritik 2) verir; 3 ısıda Alevlenme gelir: sonraki Ateş Oku anında atılır ve %30 fazla vurur.`,
    kullan(o, h) {
      const alev = buffVar(o, 'alevlenme'); let carp = 1;
      if (alev) { carp = 1.3; alev.yigin--; if (alev.yigin <= 0) buffKaldir(o, 'alevlenme') }
      ses('ates');
      mermiAt({ k: o, hedef: h, hiz: 230, tur: 'ates', renk: '#ff8a2a', boy: alev ? 4 : 3, iz: 'ates', onVur: (v) => { const m = hasarVer(o, v, this.deger(o) * carp, { tur: 'ates', kritEk: sec(5) === 'a' ? 0.12 : 0 }); patlamaEfekt(v.x, v.y - 6, '#ff8a2a', 10); isiEkle(o, W.sonKrit ? 2 : 1) } })
    }
  },
  buzCivisi: {
    ad: 'Buz Çivisi', lvl: 2, ikon: 'ice-spear', maliyet: { mana: 5 }, menzil: 140, hedef: 'dusman', tur: 'buz',
    aciklama: o => `Anında buz çivisi: ${bicim(0.8 * o.guc + 3)} buz hasarı, hedef 4 sn %50 yavaşlar.${sec(5) === 'b' ? ' Hedefi ayrıca 1.5 sn yerine çiviler.' : ''}`,
    kullan(o, h) {
      ses('buz');
      mermiAt({ k: o, hedef: h, hiz: 280, tur: 'buz', renk: '#9ad8ff', boy: 2, iz: 'buz', onVur: v => { hasarVer(o, v, 0.8 * o.guc + 3, { tur: 'buz' }); buffEkle(v, { id: 'yavas', ad: 'Yavaşladı', sure: 4, mod: { hiz: 0.5 }, olumsuz: true, yavas: true, ikon: 'frozen-orb' }, o); if (sec(5) === 'b') buffEkle(v, { id: 'kok', ad: 'Donmuş', sure: 1.5, kok: true, olumsuz: true, ikon: 'frozen-block' }, o); patlamaEfekt(v.x, v.y - 6, '#bfe8ff', 8) } })
    }
  },
  alevHalkasi: {
    ad: 'Alev Halkası', lvl: 4, ikon: 'fire-ring', maliyet: { mana: 10 }, cd: 10, hedef: 'yok', tur: 'ates',
    aciklama: o => `Çevrene alev dalgası salar: 40 birim içindekilere ${bicim(0.95 * o.guc + 4)} ateş hasarı, hepsini geri iter. 1 ısı verir.`,
    kullan(o) { alevHalkasiPatlat(o, o.x, o.y); isiEkle(o, 1) }
  },
  karsiBuyu: {
    ad: 'Karşı Büyü', lvl: 6, ikon: 'interdiction', cd: 14, gcd: false, menzil: 150, hedef: 'dusman',
    aciklama: () => `Hedefin büyüsünü keser ve onu 3 sn susturur.`,
    kullan(o, h) { if (!buyuKes(h, true, o)) uctuYazi(h, 'Büyü yok', 'soluk'); buffEkle(h, { id: 'sus', ad: 'Susturuldu', sure: 3, sessiz: true, olumsuz: true, ikon: 'silenced' }, o); patlamaEfekt(h.x, h.y - 10, '#c8a0ff', 8) }
  },
  isinlanma: {
    ad: 'Işınlanma', lvl: 10, ikon: 'teleport', cd: 12, gcd: false, hedef: 'yok',
    aciklama: () => `Baktığın ya da yürüdüğün yöne 75 birim ışınlanır, kök ve yavaşlatmalardan kurtulur.${sec(10) === 'a' ? ' Ayrıldığın yerde Alev Halkası patlar.' : ''}`,
    kullan(o) {
      const a = o.hareketAci != null ? o.hareketAci : [Math.PI / 2, Math.PI, 0, -Math.PI / 2][o.yon];
      const x0 = o.x, y0 = o.y; let x = o.x, y = o.y;
      for (let i = 0; i < 75; i += 3) { const nx = x0 + Math.cos(a) * i, ny = y0 + Math.sin(a) * i; if (engelMi(nx, ny, o.r)) break; x = nx; y = ny }
      isinlanmaEfekt(x0, y0, x, y); o.x = x; o.y = y; o.buffs = o.buffs.filter(b => !(b.kok || b.yavas)); ses('isinlan');
      if (sec(10) === 'a') alevHalkasiPatlat(o, x0, y0);
    }
  },
  buzZirhi: {
    ad: 'Buz Zırhı', lvl: 8, ikon: 'ice-shield', cd: 25, gcd: false, hedef: 'yok',
    aciklama: o => `10 sn boyunca ${bicim(o.hpMax * (sec(10) === 'b' ? 0.52 : 0.35))} hasarı emen buz kalkanı.${sec(10) === 'b' ? ' Kalkan kırılınca yakındaki düşmanlar 2 sn donar.' : ''}`,
    kullan(o) {
      buffEkle(o, {
        id: 'buzZirhi', ad: 'Buz Zırhı', sure: 10, kalkan: Math.round(o.hpMax * (sec(10) === 'b' ? 0.52 : 0.35)), ikon: 'ice-shield', gorsel: 'buz',
        bitis: (e, b) => { if (sec(10) === 'b' && b.kalkan <= 0) { for (const h of W.varliklar) if (h.dusman && !h.olu && mesafe(e, h) < 50) buffEkle(h, { id: 'kok', ad: 'Donmuş', sure: 2, kok: true, olumsuz: true, ikon: 'frozen-block' }, e); patlamaEfekt(e.x, e.y - 6, '#bfe8ff', 24) } }
      }); ses('buz'); halkaEfekt(o, '#9ad8ff')
    }
  },
  meteor: {
    ad: 'Meteor', lvl: 12, ikon: 'meteor-impact', maliyet: { mana: 15 }, cd: 18, menzil: 150, hedef: 'dusman', tur: 'ates',
    aciklama: o => `Hedefin olduğu yere 1 sn sonra meteor düşer: 38 birim içine ${bicim(3.2 * o.guc + 10)} ateş hasarı.${sec(15) === 'a' ? ' Düştüğü yer 4 sn yanar.' : ''}`,
    kullan(o, h) {
      ses('meteorDus');
      alanEkle({ tip: 'daire', x: h.x, y: h.y, r: 38, sure: 1.0, k: o, dost: true, renk: '#ff8a2a', meteor: true,
        onTetik: a => { for (const v of alanHedefleri(a)) hasarVer(o, v, 3.2 * o.guc + 10, { tur: 'ates' }); patlamaEfekt(a.x, a.y, '#ff8a2a', 40); sarsinti(4); ses('patlama'); isiEkle(o, 1);
          if (sec(15) === 'a') alanEkle({ tip: 'daire', x: a.x, y: a.y, r: 34, k: o, dost: true, renk: '#ff6a2a', kalici: { sure: 4, aralik: 1, hasar: 0.3 * o.guc, tur: 'ates' } }) } })
    }
  },
  zamanBukumu: {
    ad: 'Zaman Bükümü', lvl: 16, ikon: 'time-trap', cd: 100, gcd: false, hedef: 'yok',
    aciklama: () => `Diğer bütün bekleme sürelerini sıfırlar, mananın %40'ını geri verir ve 10 sn büyü hızını %20 artırır.`,
    kullan(o) { for (const k in o.cd) if (k !== 'zamanBukumu') o.cd[k] = 0; kaynakEkle(o, o.kaynakMax * 0.4); buffEkle(o, { id: 'zaman', ad: 'Zaman Bükümü', sure: 10, mod: { buyuHizi: 0.8 }, ikon: 'time-trap' }); ses('isinlan'); halkaEfekt(o, '#c8a0ff') }
  },

  // ===================== IŞIK MUHAFIZI =====================
  nurDarbesi: {
    ad: 'Nur Darbesi', lvl: 1, ikon: 'sun-radiations', maliyet: { mana: 3 }, cd: 4, menzil: 16, hedef: 'dusman', tur: 'kutsal',
    aciklama: o => `Işıkla vurur: ${bicim(silahVurus(o) * 1.15)} kutsal hasar, 1 nur toplar.${sec(5) === 'a' ? ' Vuruş canının %3\'ünü yeniler.' : ''}`,
    kullan(o, h) { o.anim.vurT = 0.3; hasarVer(o, h, silahVurus(o) * 1.15, { tur: 'kutsal' }); nurEkle(o, 1); kutsalEfekt(h); ses('kutsal'); if (sec(5) === 'a') sifaVer(o, o, o.hpMax * 0.03, { krit: false, sessizYazi: true }) }
  },
  sifaIsigi: {
    ad: 'Şifa Işığı', lvl: 2, ikon: 'healing', maliyet: { mana: 14 }, cast: 1.8, hedef: 'kendi', tur: 'kutsal',
    castDeger: () => sec(5) === 'b' ? 1.2 : 1.8,
    aciklama: o => `Kendini iyileştirir: ${bicim(o.hpMax * 0.27)} can.`,
    kullan(o) { sifaVer(o, o, o.hpMax * 0.27); sifaEfekt(o, '#ffe08a'); ses('sifa') }
  },
  arinma: {
    ad: 'Arınma Toprağı', lvl: 4, ikon: 'sun', maliyet: { mana: 10 }, cd: 12, hedef: 'yok', tur: 'kutsal',
    aciklama: o => `Ayağının altına 8 sn kutsal toprak serer (${sec(10) === 'a' ? 46 : 32} birim): içindeki düşmanlara saniyede ${bicim(0.42 * o.guc + 2)} kutsal hasar. 1 nur toplar.`,
    kullan(o) {
      alanEkle({ tip: 'daire', x: o.x, y: o.y, r: sec(10) === 'a' ? 46 : 32, k: o, dost: true, renk: '#ffe08a', kutsal: true, kalici: { sure: 8, aralik: 1, hasar: 0.42 * o.guc + 2, tur: 'kutsal' } });
      nurEkle(o, 1); ses('kutsal'); halkaEfekt(o, '#ffe08a')
    }
  },
  adaletCekici: {
    ad: 'Adalet Çekici', lvl: 6, ikon: 'thor-hammer', cd: 20, gcd: false, menzil: 110, hedef: 'dusman', tur: 'kutsal',
    cdDeger: () => sec(10) === 'b' ? 12 : 20,
    aciklama: o => `Işıktan bir çekiç fırlatır: ${bicim(0.6 * o.guc)} hasar, büyüyü keser, hedefi 2.5 sn sersemletir.`,
    kullan(o, h) { ses('cekic'); mermiAt({ k: o, hedef: h, hiz: 260, tur: 'kutsal', renk: '#ffe08a', boy: 3, iz: 'kutsal', donen: true, onVur: v => { hasarVer(o, v, 0.6 * o.guc, { tur: 'kutsal' }); buyuKes(v, true, o); buffEkle(v, { id: 'sersem', ad: 'Sersem', sure: 2.5, sersem: true, olumsuz: true, ikon: 'knockout' }, o); kutsalEfekt(v); sarsinti(1.5) } }) }
  },
  hukum: {
    ad: 'Hüküm', lvl: 8, ikon: 'gavel', menzil: 16, hedef: 'dusman', tur: 'kutsal', nurHarca: true,
    kosul(o) { return (o.nur || 0) < 1 ? 'En az 1 nur gerek' : null },
    aciklama: o => `Bütün nurunu harcayıp hüküm indirir: nur başına artan kutsal hasar (5 nurda ${bicim(silahVurus(o) * (0.6 + 0.62 * 5))}).${sec(15) === 'a' ? ' 5 nurla vurursan hedef 2 sn sersemler.' : ''}`,
    kullan(o, h) { const n = o.nur; o.nur = 0; o.anim.vurT = 0.35; hasarVer(o, h, silahVurus(o) * (0.6 + 0.62 * n), { tur: 'kutsal', kritEk: n >= 5 ? 0.1 : 0 }); hukumEfekt(h, n); sarsinti(1 + n * 0.5); ses('hukum'); if (n >= 5 && sec(15) === 'a') buffEkle(h, { id: 'sersem', ad: 'Sersem', sure: 2, sersem: true, olumsuz: true, ikon: 'knockout' }, o) }
  },
  nurKalkani: {
    ad: 'Nur Kalkanı', lvl: 10, ikon: 'bolt-shield', cd: 90, gcd: false, hedef: 'yok',
    aciklama: () => `6 sn boyunca hiçbir hasar almazsın.${sec(20) === 'a' ? ' Kalkan bitince canın tamamen dolar.' : ''}`,
    kullan(o) { buffEkle(o, { id: 'nurKalkani', ad: 'Nur Kalkanı', sure: 6, bagisik: true, ikon: 'bolt-shield', gorsel: 'nur', bitis: e => { if (sec(20) === 'a' && !e.olu) { sifaVer(e, e, e.hpMax); sifaEfekt(e, '#ffe08a') } } }); ses('kalkanNur'); halkaEfekt(o, '#ffe08a') }
  },
  sefkatSozu: {
    ad: 'Şefkat Sözü', lvl: 12, ikon: 'angel-wings', hedef: 'kendi', nurHarca: true, gcd: true,
    kosul(o) { return (o.nur || 0) < 1 ? 'En az 1 nur gerek' : null },
    aciklama: o => `Bütün nurunu harcar: nur başına canının %9'unu anında yeniler, ardından 6 sn boyunca saniyede %2.${sec(15) === 'b' ? ' Yenilenen miktarın yarısı kadar kalkan da kazanırsın.' : ''}`,
    kullan(o) {
      const n = o.nur; o.nur = 0; const m = sifaVer(o, o, o.hpMax * 0.09 * n);
      buffEkle(o, { id: 'sefkat', ad: 'Şefkat', sure: 6, ikon: 'angel-wings', tik: { aralik: 1, fn: e => sifaVer(e, e, e.hpMax * 0.02, { krit: false }) } });
      if (sec(15) === 'b') buffEkle(o, { id: 'sefkatKalkan', ad: 'Şefkat Kalkanı', sure: 8, kalkan: Math.round(o.hpMax * 0.045 * n), ikon: 'checked-shield', gorsel: 'nur' });
      sifaEfekt(o, '#ffe08a'); ses('sifa')
    }
  },
  seherOfkesi: {
    ad: 'Seher Öfkesi', lvl: 16, ikon: 'angel-outfit', cd: 120, gcd: false, hedef: 'yok',
    cdDeger: () => sec(20) === 'b' ? 60 : 120,
    aciklama: () => `20 sn boyunca verdiğin hasar ve yaptığın şifa %25 artar, her 3 sn'de 1 nur kazanırsın.`,
    kullan(o) { buffEkle(o, { id: 'seher', ad: 'Seher Öfkesi', sure: 20, mod: { hasar: 1.25, sifa: 1.25 }, ikon: 'angel-outfit', gorsel: 'kanat', tik: { aralik: 3, fn: e => nurEkle(e, 1) } }); ses('kukreme'); halkaEfekt(o, '#ffe08a'); sarsinti(1.5) }
  }
};
for (const id in YETENEK) YETENEK[id].id = id;
for (const s in SINIF) for (const y of SINIF[s].yetenekler) YETENEK[y].sinif = s;

function alevHalkasiPatlat(o, x, y) {
  ses('alev'); alevDalgasi(x, y);
  for (const h of W.varliklar) if (h.dusman && !h.olu && mesafe2(x, y, h.x, h.y) < 40 + h.r) { hasarVer(o, h, 0.95 * o.guc + 4, { tur: 'ates' }); it(h, x, y, 30, 0.25) }
}

// ------------------------------------------------------------
// YETENEK SEÇİMLERİ (5, 10, 15, 20. seviyeler)
// ------------------------------------------------------------
const SECIM = {
  savasci: {
    5: { a: ['Keskin Ağız', 'Yarma %25 daha fazla vurur.', 'sword-wound'], b: ['Durdurulamaz', 'Hücumun bekleme süresi 9 sn olur, hücum 30 öfke verir.', 'charging-bull'] },
    10: { a: ['Kan Girdabı', 'Girdap vurduğu her düşman başına canının %3\'ünü yeniler.', 'whirlwind'], b: ['Savaş Ritmi', 'Otomatik saldırın %15 hızlanır, vuruşların %20 daha çok öfke verir.', 'sword-clash'] },
    15: { a: ['Cellat', 'İnfaz, canı %30 altındaki hedeflerde kullanılabilir.', 'decapitation'], b: ['Diken Zırh', 'Demir Duruş açıkken yakın dövüşte vuranlar hasarlarının %40\'ını geri alır.', 'spiked-armor'] },
    20: { a: ['Demir İrade', 'İkinci Soluk canının %40\'ını yeniler.', 'heart-beats'], b: ['Kan Ayini', 'Savaş Çılgınlığı 25 sn sürer.', 'enrage'] }
  },
  buyucu: {
    5: { a: ['Yangın Ustası', 'Ateş Oku %12 daha sık kritik vurur.', 'fireball'], b: ['Kış Pençesi', 'Buz Çivisi hedefi ayrıca 1.5 sn yerine çiviler.', 'frozen-block'] },
    10: { a: ['Alevli Kaçış', 'Işınlandığında ayrıldığın yerde Alev Halkası patlar.', 'teleport'], b: ['Buz Kalesi', 'Buz Zırhı %50 daha çok emer; kırılınca yakındakileri dondurur.', 'ice-shield'] },
    15: { a: ['Kızgın Toprak', 'Meteorun düştüğü yer 4 sn yanar.', 'meteor-impact'], b: ['Seri Eller', 'Ateş Oku 0.4 sn daha hızlı atılır.', 'fire-spell-cast'] },
    20: { a: ['Cehennem Kıvılcımı', 'Alevlenme iki Ateş Okunu anında attırır.', 'fire-ray'], b: ['Engin Zihin', 'Mana yenilenmen %60 artar.', 'crystal-ball'] }
  },
  isik: {
    5: { a: ['Kutsal Kan', 'Nur Darbesi canının %3\'ünü yeniler.', 'sun-radiations'], b: ['Çabuk Dua', 'Şifa Işığı 0.6 sn daha hızlı okunur.', 'healing'] },
    10: { a: ['Geniş Toprak', 'Arınma Toprağı %45 daha geniş alanı kaplar.', 'sun'], b: ['Hızlı Adalet', 'Adalet Çekicinin bekleme süresi 12 sn olur.', 'thor-hammer'] },
    15: { a: ['Ağır Hüküm', '5 nurla indirilen Hüküm hedefi 2 sn sersemletir.', 'gavel'], b: ['Koruyan Söz', 'Şefkat Sözü yenilediğinin yarısı kadar kalkan da verir.', 'checked-shield'] },
    20: { a: ['Yeniden Doğuş', 'Nur Kalkanı bitince canın tamamen dolar.', 'bolt-shield'], b: ['Şafak Bekçisi', 'Seher Öfkesinin bekleme süresi yarıya iner.', 'angel-outfit'] }
  }
};

// ------------------------------------------------------------
// KAYNAKLAR: öfke, mana, ısı, nur
// ------------------------------------------------------------
function kaynakEkle(o, m) { o.kaynak = sinirla(o.kaynak + m, 0, o.kaynakMax) }
function nurEkle(o, n) { if (G.sinif !== 'isik') return; const once = o.nur || 0; o.nur = Math.min(o.nurMaks || 5, once + n); if (o.nur > once) nurEfekt(o) }
function isiEkle(o, n) {
  if (G.sinif !== 'buyucu') return;
  o.isi = (o.isi || 0) + n;
  if (o.isi >= 3) { o.isi -= 3; const ay = sec(20) === 'a' ? 2 : 1; const b = buffEkle(o, { id: 'alevlenme', ad: 'Alevlenme', sure: 12, ikon: 'fire-ray', gorsel: 'alev' }); b.yigin = Math.max(b.yigin, ay); ses('alevlenme'); patlamaEfekt(o.x, o.y - 10, '#ffb040', 12) }
  if (o.isi > 2) o.isi = 2;
}
function kaynakGuncelle(o, dt) {
  const S = SINIF[G.sinif];
  if (S.kaynak === 'ofke') { if (!o.savasta) o.kaynak = Math.max(0, o.kaynak - 6 * dt) }
  else {
    const reg = (o.savasta ? (G.sinif === 'isik' ? 0.02 : 0.012) : 0.07) * (sec(20) === 'b' && G.sinif === 'buyucu' ? 1.6 : 1);
    o.kaynak = Math.min(o.kaynakMax, o.kaynak + o.kaynakMax * reg * dt)
  }
  if (!o.savasta && G.sinif === 'isik' && o.nur > 0) { o.nurSonT = (o.nurSonT || 0) + dt; if (o.nurSonT > 8) { o.nur--; o.nurSonT = 6 } } else o.nurSonT = 0;
}
function maliyet(o, y) {
  const m = y.maliyet; if (!m) return { tip: null, m: 0 };
  if (m.ofke) return { tip: 'ofke', m: m.ofke };
  if (m.mana) return { tip: 'mana', m: Math.round(o.kaynakMax * m.mana / 100) };
  return { tip: null, m: 0 }
}
