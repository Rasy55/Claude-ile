// ============================================================
// boss.js — beş mührün bekçileri ve mekanikleri
// Her boss: bossBasla (karşılaşma başlar), bossGuncelle (her kare),
// bossSifirla (oyuncu ölünce), bossOldu (zafer)
// ============================================================

function bossYell(e, metin) { konusmaBalonu(e, metin, 4); W.bossYazi = { ad: e.ad, metin, t: 5 } }
function zaman(e, ad, aralik, ilk) { // aralıklı tetik: true dönerse vakti geldi
  const t = e.bs.t; if (t[ad] == null) t[ad] = ilk != null ? ilk : aralik;
  t[ad] -= W.dt; if (t[ad] <= 0) { t[ad] += aralik; return true } return false
}
function odaRastgele(pay) { const o = W.harita.bossOda; pay = pay || 2; return { x: (o.x + pay + R() * (o.w - pay * 2)) * T, y: (o.y + pay + R() * (o.h - pay * 2)) * T } }

function bossBasla(e) {
  W.boss = e; e.bs.gecen = 0; e.bs.faz = 1; e.bs.t = {};
  kapiKapat(true);
  const s = BOSS_BETIK[e.def.betik]; if (s && s.basla) s.basla(e);
  muzikDegis('boss'); ses('bossKukreme'); sarsinti(4);
}
function bossGuncelle(e, dt) {
  e.bs.gecen += dt;
  const s = BOSS_BETIK[e.def.betik]; if (s) s.guncelle(e, dt);
}
function bossSifirla() {
  const e = W.boss; if (!e) return;
  W.boss = null;
  for (const v of W.varliklar) if (v.cagrilmis || v.bossEki) { v.olu = true; v.olumT = 99 }
  W.alanlar = []; W.mermiler = [];
  e.hp = e.hpMax; e.x = e.evX; e.y = e.evY; e.buffs = []; e.cast = null; e.durumAI = 'bos'; e.saldirgan = null; e.savasta = false; e.ofkeli = false; e.cd = {};
  e.bs = { faz: 1, t: {}, gecen: 0 };
  const s = BOSS_BETIK[e.def.betik]; if (s && s.sifirla) s.sifirla(e);
  kapiKapat(false); muzikDegis(W.harita.muzik);
  W.karanlikEk = 0;
}
function bossOldu(e) {
  W.boss = null; G.olenBoss[e.def.id] = true;
  kapiKapat(false); muzikDegis(W.harita.muzik);
  for (const v of W.varliklar) if (v.cagrilmis || v.bossEki) { v.olu = true; v.olumT = 99 }
  W.alanlar = W.alanlar.filter(a => a.dost);
  const s = BOSS_BETIK[e.def.betik]; if (s && s.olum) s.olum(e);
  setTimeout(() => afis(e.ad + ' yenildi!', 'Mühür sunağına git (E)'), 1800);
  sarsinti(6); ses('zafer'); bossPatlama(e);
  // ganimet: sınıfına göre güçlü silah + bir parça
  esyaKazan(esyaUret({ seviye: e.lvl + 1, nadir: 'mor', slot: 'silah', boss: e.def.id }), true);
  esyaKazan(esyaUret({ seviye: e.lvl + 1, nadir: 'mavi', slot: R() < 0.5 ? 'zirh' : 'muska' }), true);
  G.iksir = Math.min(10, G.iksir + 2);
  olayBossOldu(e.def.id);
  kaydet(true);
}
function kapiKapat(kapali) {
  const H = W.harita; if (!H.kapi) return;
  H.kapi.kapali = kapali;
  for (const [tx, ty] of H.kapi.karolar) H.kati[ty * H.w + tx] = kapali ? 1 : 0;
  if (kapali) {
    ses('kapi'); sarsinti(2);
    // kapının üstünde ya da dışında kalan oyuncuyu odanın içine al
    const o = W.oyuncu, bo = H.bossOda, kx = H.kapi.karolar[0][0];
    if (o.x < (kx + 1.5) * T) { o.x = (bo.x + 1.5) * T; o.y = sinirla(o.y, (bo.y + 1) * T, (bo.y + bo.h - 1) * T); o.atilma = null; o.itme = null }
  }
}

// ------------------------------------------------------------
// BETİKLER
// ------------------------------------------------------------
const BOSS_BETIK = {
  // ===== 1. Sıçan Kral Grell — sürü çağırır, zehir kusar, can azalınca kudurur =====
  grell: {
    basla(e) { bossYell(e, 'Mühürün kokusunu aldınız demek... Sürüm sizi kemirsin!') },
    guncelle(e, dt) {
      const h = e.saldirgan;
      if (zaman(e, 'suru', 18, 7)) { bossYell(e, 'Gelin yavrularım!'); for (let i = 0; i < 2; i++) { const p = odaRastgele(2); dusmanCagir('sican', e.lvl - 2, p.x, p.y, e, h) } }
      if (!e.cast && zaman(e, 'kusmuk', 9, 4)) {
        const a = aci(e, h); buyuBasla(e, { ad: 'Çürük Kusmuk', sure: 1.4, kesilebilir: false, ikon: 'vomiting' });
        alanEkle({ tip: 'koni', x: e.x, y: e.y, r: 70, aci: a, genislik: 1.1, sure: 1.4, k: e, hasar: e.vurus * 1.6, tur: 'zehir', renk: '#80c040', etki: v => buffEkle(v, { id: 'curuk', ad: 'Çürük', sure: 6, olumsuz: true, ikon: 'poison-bottle', tik: { aralik: 1, fn: x => hasarVer(e, x, e.vurus * 0.2, { tur: 'zehir', krit: false }) } }, e) });
      }
      if (e.bs.faz === 1 && e.hp / e.hpMax < 0.35) { e.bs.faz = 2; bossYell(e, 'Kanımı akıttınız... Şimdi kudurdum!'); buffEkle(e, { id: 'kudur', ad: 'Kudurmuş', sure: 999, mod: { saldiriHizi: 0.65, hasar: 1.15 }, ikon: 'enrage' }) }
    },
    olum(e) { bossYell(e, 'Mühür... zaten... çatlamıştı...') }
  },

  // ===== 2. Vessa, Ağların Anası — ağ atışı, yumurtalar, zehir yağmuru =====
  vessa: {
    basla(e) { bossYell(e, 'Sıcak et... Yavrularım acıktı.') },
    guncelle(e, dt) {
      const h = e.saldirgan;
      if (!e.cast && zaman(e, 'ag', 10, 4)) {
        const a = aci(e, h); buyuBasla(e, { ad: 'Ağ Atışı', sure: 0.7, kesilebilir: false, ikon: 'spider-web' });
        alanEkle({ tip: 'cizgi', x: e.x, y: e.y, aci: a, uzunluk: 240, genislik: 18, sure: 1.1, k: e, hasar: e.vurus * 0.8, tur: 'zehir', etki: v => { buffEkle(v, { id: 'ag', ad: 'Ağa Takıldı', sure: 3, kok: true, olumsuz: true, ikon: 'spider-web' }, e); uctuYazi(v, 'Ağa takıldın!', 'uyari') } });
      }
      if (zaman(e, 'yumurta', 20, 9)) {
        bossYell(e, 'Yumurtalarım, çatlayın!');
        for (let i = 0; i < 3; i++) { const p = odaRastgele(3); const y = dusmanYap('yumurta', e.lvl - 2, p.x, p.y, { bossEki: true, hareketsiz: true, durumAI: 'bos' }); y.yumurtaT = 9; cagriEfekt(y) }
      }
      for (const v of W.varliklar) if (v.def && v.def.id === 'yumurta' && !v.olu) { v.yumurtaT -= dt; if (v.yumurtaT <= 0) { v.olu = true; v.olumT = 99; olumEfekt(v); dusmanCagir('orumcekYavru', e.lvl - 2, v.x, v.y, e, h) } }
      if (zaman(e, 'yagmur', 13, 7)) {
        for (let i = 0; i < 4; i++) { const x = h.x + (i === 0 ? 0 : RA(-60, 60)), y = h.y + (i === 0 ? 0 : RA(-50, 50)); alanEkle({ tip: 'daire', x, y, r: 24, sure: 1.6, k: e, hasar: e.vurus * 1.2, tur: 'zehir', renk: '#9ad040', kalici: { sure: 5, aralik: 1, hasar: e.vurus * 0.3, tur: 'zehir' } }) }
      }
      if (e.bs.faz === 1 && e.hp / e.hpMax < 0.3) { e.bs.faz = 2; bossYell(e, 'Hepiniz ağımda kuruyacaksınız!'); e.bs.t.ag = 1; e.bs.t.yagmur = 2 }
    },
    olum(e) { bossYell(e, 'Benim... ağlarım... sonsuz...') }
  },

  // ===== 3. Demir Bekçi — dövme yumruk (lav bırakır), yer sarsıntısı halkası (yakına gel!), kıvılcım ruhları =====
  demir: {
    basla(e) { bossYell(e, 'MÜHÜR... KORUNUYOR. YABANCI... ERİTİLECEK.') },
    guncelle(e, dt) {
      const h = e.saldirgan, faz2 = e.bs.faz === 2;
      if (!e.cast && zaman(e, 'yumruk', faz2 ? 6 : 8, 3)) {
        buyuBasla(e, { ad: 'Dövme Yumruk', sure: 1.6, kesilebilir: false, ikon: 'fist' });
        alanEkle({ tip: 'daire', x: h.x, y: h.y, r: 40, sure: 1.6, k: e, hasar: e.vurus * 2.1, tur: 'ates', renk: '#ff7a2a',
          onTetik: a => { for (const v of alanHedefleri(a)) hasarVer(e, v, e.vurus * 2.1, { tur: 'ates' }); sarsinti(4); ses('patlama'); if (W.alanlar.filter(x => x.lavGolu).length < 4) alanEkle({ tip: 'daire', x: a.x, y: a.y, r: 20, k: e, lavGolu: true, renk: '#ff5a1a', kalici: { sure: 14, aralik: 0.8, hasar: e.vurus * 0.45, tur: 'ates' } }) } });
      }
      if (!e.cast && zaman(e, 'sarsinti', 16, 10)) {
        bossYell(e, 'YER... YARILACAK.');
        buyuBasla(e, { ad: 'Yer Sarsıntısı', sure: 2.2, kesilebilir: false, ikon: 'earth-crack' });
        alanEkle({ tip: 'halka', x: e.x, y: e.y, r: 220, r2: 46, sure: 2.2, k: e, hasar: e.vurus * 1.8, tur: 'fiziksel', renk: '#d8a050', onTetik: a => { for (const v of alanHedefleri(a)) hasarVer(e, v, e.vurus * 1.8); sarsinti(6); ses('patlama') } });
      }
      if (!faz2 && e.hp / e.hpMax < 0.5) { e.bs.faz = 2; bossYell(e, 'ÇEKİRDEK... AŞIRI ISINIYOR.'); buffEkle(e, { id: 'isinma', ad: 'Aşırı Isınma', sure: 999, mod: { hasar: 1.15 }, ikon: 'fire-silhouette' }) }
      if (faz2 && zaman(e, 'kivilcim', 20, 2)) { const p = odaRastgele(3); dusmanCagir('kivilcim', e.lvl - 2, p.x, p.y, e, h) }
    },
    olum(e) { bossYell(e, 'GÖREV... TAMAMLANAMADI... MÜHÜR... SANA...') }
  },

  // ===== 4. Ysolde, Boğulmuş Rahibe — kesilebilir kara su oku, ışınlanıp girdap bırakır, iskelet çağırıp kalkanlanır =====
  ysolde: {
    basla(e) { bossYell(e, 'Kız kardeşimi mi gönderdi? Gel... sular seni de kabul edecek.') },
    guncelle(e, dt) {
      const h = e.saldirgan;
      // kalkan evresi: çağrılanlar ölene kadar bağışık
      if (e.bs.kalkan) {
        const kalan = W.varliklar.filter(v => v.bossEki && !v.olu).length;
        if (kalan === 0) { e.bs.kalkan = false; buffKaldir(e, 'suKalkani'); bossYell(e, 'Hayır! Sularım...'); ses('kalkanKir') }
        else { e.anim.poz = 'buyu'; return }
      }
      for (const esik of [0.6, 0.25]) if (e.hp / e.hpMax < esik && !e.bs['k' + esik]) {
        e.bs['k' + esik] = true; e.bs.kalkan = true; e.cast = null;
        bossYell(e, 'Uyanın, boğulmuşlar! Rahibenizi koruyun!');
        buffEkle(e, { id: 'suKalkani', ad: 'Su Kalkanı', sure: 999, bagisik: true, ikon: 'water-drop', gorsel: 'su' });
        for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283; const x = e.x + Math.cos(a) * 60, y = e.y + Math.sin(a) * 50; const s = dusmanCagir('iskelet', e.lvl - 3, x, y, e, h); if (s) { s.bossEki = true; s.hpMax = s.hp = Math.round(s.hpMax * 0.6) } }
        return
      }
      if (!e.cast && zaman(e, 'ok', 6.5, 3)) {
        buyuBasla(e, { ad: 'Kara Su Oku', sure: 2.2, kesilebilir: true, ikon: 'water-bolt', tur: 'golge',
          bitince: () => { if (h.olu) return; mermiAt({ k: e, hedef: h, hiz: 170, tur: 'golge', renk: '#40c0b0', boy: 4, iz: 'su', onVur: v => { hasarVer(e, v, e.vurus * 2.7, { tur: 'golge' }); patlamaEfekt(v.x, v.y - 6, '#40c0b0', 16) } }) } });
      }
      if (!e.cast && zaman(e, 'isin', 16, 11)) {
        alanEkle({ tip: 'daire', x: e.x, y: e.y, r: 30, k: e, renk: '#2e6a78', girdap: true, kalici: { sure: 18, aralik: 1, hasar: e.vurus * 0.4, tur: 'golge', etki: v => buffEkle(v, { id: 'girdap', ad: 'Girdap', sure: 1.2, mod: { hiz: 0.5 }, olumsuz: true, yavas: true, ikon: 'water-drop' }) } });
        const p = odaRastgele(3); isinlanmaEfekt(e.x, e.y, p.x, p.y); e.x = p.x; e.y = p.y; ses('isinlan');
      }
    },
    sifirla(e) { },
    olum(e) { bossYell(e, 'Lerna... affet beni... Mühür... sıcakmış...') }
  },

  // ===== 5. Malakar, Kül Peygamberi — üç evre =====
  malakar: {
    basla(e) { bossYell(e, 'Dört mühür düştü, beşincisi senin kanınla açılacak. Solgun Kral uyanıyor!') },
    guncelle(e, dt) {
      const h = e.saldirgan, oran = e.hp / e.hpMax;
      if (e.bs.faz === 1 && oran < 0.66) { e.bs.faz = 2; bossYell(e, 'Muhafızlarım! Kül olun ve yeniden doğun!'); for (let i = 0; i < 2; i++) { const p = odaRastgele(3); const m = dusmanCagir('kulMuhafizi', e.lvl - 3, p.x, p.y, e, h); if (m) { m.bossEki = true; m.hpMax = m.hp = Math.round(m.hpMax * 0.6) } } e.bs.t.halka = 4 }
      if (e.bs.faz === 2 && oran < 0.33) { e.bs.faz = 3; bossYell(e, 'Hissediyor musun? O geliyor! Mühür kırılıyor!'); W.karanlikEk = 0.25; buffEkle(e, { id: 'kiyamet', ad: 'Kıyamet', sure: 999, mod: { hasar: 1.3 }, ikon: 'burning-skull' }); sarsinti(8) }
      const f = e.bs.faz;
      if (!e.cast && zaman(e, 'ok', f === 3 ? 5 : 6, 2.5)) {
        buyuBasla(e, { ad: 'Kül Oku', sure: 1.8, kesilebilir: true, ikon: 'fireball', tur: 'ates',
          bitince: () => { if (h.olu) return; mermiAt({ k: e, hedef: h, hiz: 190, tur: 'ates', renk: '#ff5a1a', boy: 4, iz: 'ates', onVur: v => { hasarVer(e, v, e.vurus * 2.2, { tur: 'ates' }); patlamaEfekt(v.x, v.y - 6, '#ff5a1a', 16) } }) } });
      }
      if (zaman(e, 'dalga', f === 3 ? 9 : 12, 7)) {
        // odanın bir kenarından karşıya üç kül dalgası; aralarında boşluk var
        const o = W.harita.bossOda, yatay = R() < 0.5;
        const n = 6, bos = RI(1, n - 2);
        for (let i = 0; i < n; i++) {
          if (i === bos || i === bos + 1) continue;
          if (yatay) { const y = (o.y + 1 + (i + 0.5) * (o.h - 2) / n) * T; alanEkle({ tip: 'cizgi', x: o.x * T, y, aci: 0, uzunluk: o.w * T, genislik: (o.h - 2) * T / n, sure: 2.0, k: e, hasar: e.vurus * 2.0, tur: 'ates', renk: '#ff7a2a' }) }
          else { const x = (o.x + 1 + (i + 0.5) * (o.w - 2) / n) * T; alanEkle({ tip: 'cizgi', x, y: o.y * T, aci: Math.PI / 2, uzunluk: o.h * T, genislik: (o.w - 2) * T / n, sure: 2.0, k: e, hasar: e.vurus * 2.0, tur: 'ates', renk: '#ff7a2a' }) }
        }
        bossYell(e, RS(['Kül dalgası!', 'Yan!', 'Küllerin altında kal!']));
      }
      if (f >= 2 && !e.cast && zaman(e, 'halka', 15, 4)) {
        buyuBasla(e, { ad: 'Kıyamet Halkası', sure: 2.4, kesilebilir: false, ikon: 'fire-ring' });
        alanEkle({ tip: 'halka', x: e.x, y: e.y, r: 260, r2: 42, sure: 2.4, k: e, hasar: e.vurus * 2.4, tur: 'ates', renk: '#ff4a1a', takip: e });
      }
      if (f === 3 && zaman(e, 'kirik', 3.2, 1)) {
        const x = h.x + RA(-40, 40), y = h.y + RA(-40, 40);
        alanEkle({ tip: 'daire', x, y, r: 28, sure: 1.5, k: e, hasar: e.vurus * 1.6, tur: 'golge', renk: '#b040ff', meteor: true });
      }
    },
    sifirla(e) { W.karanlikEk = 0 },
    olum(e) { bossYell(e, 'Hayır... Kral... beni... bekle...'); W.karanlikEk = 0 }
  }
};
