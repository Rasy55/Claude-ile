// ============================================================
// savas.js — varlıklar, hasar, şifa, etkiler (buff), mermiler,
// yer alanları (uyarı çizimli saldırılar), büyü yapma, ölüm
// ============================================================

function varlikYap(o) {
  return Object.assign({
    id: ++W.sayac, x: 0, y: 0, r: 5, yon: 0, hp: 1, hpMax: 1, lvl: 1, buffs: [], cd: {}, gcd: 0, cast: null,
    flash: 0, anim: { poz: 'dur', t: 0, kare: 0, vurT: 0 }, olu: false, olumT: 0, savasta: false, savasT: 0,
    hiz: 60, dusman: false, zirh: 0, kritik: 0.05, vx: 0, vy: 0, itme: null
  }, o)
}

// ------------------------------------------------------------
// İSTATİSTİK HESABI (oyuncu)
// ------------------------------------------------------------
function ekipmanToplam() {
  const t = { guc: 0, can: 0, zirh: 0, kritik: 0, hizli: 0 };
  for (const s of ['silah', 'zirh', 'muska']) { const e = G.ekipman[s]; if (!e) continue; for (const k in e.st) t[k] = (t[k] || 0) + e.st[k] }
  return t
}
function statHesapla(o) {
  const S = SINIF[G.sinif], L = G.lvl, e = ekipmanToplam();
  const eskiMax = o.hpMax || 1, oran = o.hp / eskiMax;
  o.lvl = L;
  o.hpMax = Math.round(S.hp[0] + S.hp[1] * L + e.can * 9);
  o.guc = Math.round(S.guc[0] + S.guc[1] * L + e.guc);
  o.zirh = Math.round(S.zirh * L + e.zirh);
  o.kritik = 0.05 + e.kritik / 100 + (S.kritikEk || 0);
  o.saldiriAraligi = S.saldiriAraligi;
  o.saldiriMenzil = S.saldiriMenzil;
  if (S.kaynak === 'mana') { o.kaynakMax = Math.round(100 + 12 * L + e.can * 2) } else o.kaynakMax = 100;
  if (o.hp != null && eskiMax > 1) o.hp = Math.min(o.hpMax, Math.round(o.hpMax * oran));
  if (o.kaynak > o.kaynakMax) o.kaynak = o.kaynakMax;
  if (G.sinif === 'isik') o.nurMaks = 5;
}
// düşman istatistikleri
function dusmanStatYap(e, def, L) {
  e.lvl = L; e.def = def;
  e.hpMax = Math.round((30 + 22 * L + 1.6 * L * L) * (def.hp || 1)); e.hp = e.hpMax;
  e.vurus = (3 + 2.05 * L) * (def.dmg || 1);
  e.zirh = Math.round(6 * L * (def.zirh == null ? 1 : def.zirh));
  e.saldiriAraligi = def.aralik || 2.0; e.saldiriMenzil = def.menzil || 14;
  e.hiz = def.hiz || 58; e.kritik = 0.04; e.r = def.r || 5;
}

// ------------------------------------------------------------
// ETKİLER (BUFF / DEBUFF)
// ------------------------------------------------------------
function buffEkle(h, b, kaynak) {
  if (!h || h.olu) return null;
  if (h.bagisikKontrol && (b.sersem || b.kok) && h.boss) { if (b.sersem) { uctuYazi(h, 'Direndi', 'soluk') } if (!b.yavas) return null }
  const v = h.buffs.find(x => x.id === b.id);
  if (v) { v.kalan = Math.max(v.kalan, b.sure); v.sure = b.sure; if (b.maksYigin) v.yigin = Math.min(b.maksYigin, (v.yigin || 1) + 1); if (b.kalkan != null) v.kalkan = b.kalkan; if (b.deger != null) v.deger = b.deger; return v }
  const n = Object.assign({ kalan: b.sure, yigin: 1, tikT: 0, kaynak }, b);
  h.buffs.push(n);
  if (n.sersem || n.kok) { h.vx = 0; h.vy = 0 }
  if (n.sersem && h.cast) buyuKes(h, true);
  return n
}
function buffVar(h, id) { return h.buffs.find(b => b.id === id && b.kalan > 0) }
function buffKaldir(h, id) { h.buffs = h.buffs.filter(b => b.id !== id) }
function durum(h, bayrak) { for (const b of h.buffs) if (b[bayrak] && b.kalan > 0) return true; return false }
function carpan(e, ad) { let m = 1; for (const b of e.buffs) if (b.mod && b.mod[ad] != null && b.kalan > 0) m *= Math.pow(b.mod[ad], b.yigin || 1); return m }
function buffGuncelle(e, dt) {
  for (const b of e.buffs) {
    b.kalan -= dt;
    if (b.tik && b.kalan > -0.001) { b.tikT += dt; while (b.tikT >= b.tik.aralik) { b.tikT -= b.tik.aralik; b.tik.fn(e, b) } }
  }
  const biten = e.buffs.filter(b => b.kalan <= 0); if (!biten.length) return;
  e.buffs = e.buffs.filter(b => b.kalan > 0);
  for (const b of biten) if (b.bitis) b.bitis(e, b)
}
const sersem = e => durum(e, 'sersem'), kokte = e => durum(e, 'kok') || durum(e, 'sersem'), sessiz = e => durum(e, 'sessiz') || durum(e, 'sersem');

// ------------------------------------------------------------
// HASAR ve ŞİFA
// o: {tur:'fiziksel'|'ates'|'buz'|'kutsal'|'golge'|'zehir', krit:false (kritik olamaz), kritEk, yetenek, otomatik, sessizYazi}
// ------------------------------------------------------------
function hasarVer(k, h, miktar, o) {
  o = o || {};
  if (!h || h.olu || W.bitti) return 0;
  if (durum(h, 'bagisik')) { uctuYazi(h, 'Bağışık', 'soluk'); return 0 }
  const tur = o.tur || 'fiziksel';
  let m = miktar, krit = false;
  if (o.krit !== false && k) { const ks = (k.kritik || 0.05) + (o.kritEk || 0) + (k.kritikBuff || 0); if (R() < ks) { krit = true; m *= (o.kritCarp || 1.8) } }
  if (k) m *= carpan(k, 'hasar');
  m *= carpan(h, 'alinan');
  if (tur === 'fiziksel' && !o.zirhDelici) { const z = h.zirh || 0, L = k ? k.lvl : h.lvl; m *= 1 - Math.min(0.6, z / (z + 40 + 25 * L)) }
  if (k) { const f = h.lvl - k.lvl; m *= f > 0 ? Math.max(0.55, 1 - 0.07 * f) : Math.min(1.3, 1 - 0.035 * f) }
  m = Math.max(1, Math.round(m * RA(0.92, 1.08)));
  let emilen = 0;
  for (const b of h.buffs) if (b.kalkan > 0 && m > 0) { const e2 = Math.min(b.kalkan, m); b.kalkan -= e2; m -= e2; emilen += e2; if (b.kalkan <= 0) { b.kalan = 0 } }
  if (emilen && !o.sessizYazi) uctuYazi(h, 'emildi ' + emilen, 'soluk');
  if (m > 0) {
    h.hp -= m; h.flash = 0.12; h.sonHasarT = W.zaman;
    if (!o.sessizYazi) uctuYazi(h, String(m), h.oyuncu ? (krit ? 'alinanKrit' : 'alinan') : (krit ? 'krit' : (o.otomatik ? 'beyaz' : 'hasar')), tur);
    if (h.oyuncu) { W.sonHasarT = 0; if (m > h.hpMax * 0.12) sarsinti(Math.min(4, 1 + m / h.hpMax * 10)); }
    if (k && k.oyuncu) { G.istat.hasar += m; if (krit) sarsinti(1.2) }
    hasarEfekt(h, tur, krit);
  }
  savasaGir(h, k); if (k) savasaGir(k, h);
  if (h.dusman && k && k.oyuncu) saldirganYap(h, k);
  if (h.oyuncu) olayOyuncuHasar(h, k, m + emilen);
  if (k && k.oyuncu) olayOyuncuVurdu(k, h, m, o, krit);
  if (h.cast && h.cast.vurulunca) h.cast.kalan += 0.25; // geri itme
  if (h.hp <= 0) olum(h, k);
  return m
}
function sifaVer(k, h, miktar, o) {
  o = o || {};
  if (!h || h.olu) return 0;
  let m = miktar, krit = false;
  if (k && o.krit !== false && R() < (k.kritik || 0.05)) { krit = true; m *= 1.6 }
  if (k) m *= carpan(k, 'sifa');
  m = Math.round(m);
  const gercek = Math.min(m, h.hpMax - h.hp); h.hp += gercek;
  if (m > 0 && !o.sessizYazi) uctuYazi(h, '+' + m, krit ? 'sifaKrit' : 'sifa');
  if (k && k.oyuncu) G.istat.sifa += gercek;
  return gercek
}
function savasaGir(e, karsi) { if (!e || e.olu) return; e.savasta = true; e.savasT = 0 }

// ------------------------------------------------------------
// BÜYÜ YAPMA (cast)
// c: {ad, sure, ikon, renk, bitince(), kesilebilir, hareketli, kanal}
// ------------------------------------------------------------
function buyuBasla(e, c) {
  if (e.cast) return false;
  const hiz = carpan(e, 'buyuHizi');
  e.cast = Object.assign({ kalan: c.sure * hiz, toplam: c.sure * hiz, kesilebilir: true }, c);
  e.anim.poz = 'buyu';
  if (e.oyuncu) ses('buyuBasla', c.tur);
  return true
}
function buyuGuncelle(e, dt) {
  const c = e.cast; if (!c) return;
  if (sersem(e)) { buyuKes(e, true); return }
  c.kalan -= dt;
  if (c.kanal && c.tik) { c.tikT = (c.tikT || 0) + dt; while (c.tikT >= c.tik.aralik) { c.tikT -= c.tik.aralik; c.tik.fn(e) } }
  if (c.kalan <= 0) { e.cast = null; e.anim.poz = 'dur'; if (c.bitince) c.bitince(e) }
}
function buyuKes(e, zorla, kesen) {
  if (!e.cast) return false;
  if (!zorla && !e.cast.kesilebilir) { uctuYazi(e, 'Kesilemez', 'soluk'); return false }
  const ad = e.cast.ad; e.cast = null; e.anim.poz = 'dur';
  if (kesen) { uctuYazi(e, 'Kesildi!', 'krit'); buffEkle(e, { id: 'sus', ad: 'Susturuldu', sure: 3, sessiz: true, olumsuz: true, ikon: 'silenced' }); ses('kes') }
  return true
}

// ------------------------------------------------------------
// MERMİLER
// m: {k, hedef (varlık) | yon (radyan), x,y, hiz, tur, renk, boy, menzil, onVur(h), dost (oyuncu tarafı mı), iz}
// ------------------------------------------------------------
function mermiAt(m) {
  m = Object.assign({ x: m.k.x, y: m.k.y - 6, hiz: 160, boy: 2, yol: 0, menzil: 260, t: 0 }, m);
  if (m.dost == null) m.dost = !!m.k.oyuncu;
  W.mermiler.push(m); return m
}
function mermiGuncelle(dt) {
  for (const m of W.mermiler) {
    if (m.bitti) continue;
    m.t += dt;
    if (m.hedef) {
      if (m.hedef.olu) { m.bitti = true; continue }
      const hx = m.hedef.x, hy = m.hedef.y - 6, a = Math.atan2(hy - m.y, hx - m.x), d = Math.hypot(hx - m.x, hy - m.y);
      m.a = a; const adim = m.hiz * dt;
      if (d <= adim + m.hedef.r * 0.6) { m.bitti = true; m.x = hx; m.y = hy; if (m.onVur) m.onVur(m.hedef, m); continue }
      m.x += Math.cos(a) * adim; m.y += Math.sin(a) * adim;
    } else {
      const adim = m.hiz * dt; m.x += Math.cos(m.yon) * adim; m.y += Math.sin(m.yon) * adim; m.yol += adim; m.a = m.yon;
      if (m.yol > m.menzil || duvarMi(m.x, m.y)) { m.bitti = true; if (m.onBit) m.onBit(m); continue }
      const liste = m.dost ? W.varliklar.filter(v => v.dusman && !v.olu) : [W.oyuncu];
      for (const v of liste) if (!v.olu && Math.hypot(v.x - m.x, v.y - 5 - m.y) < v.r + m.boy + 2) { m.bitti = true; if (m.onVur) m.onVur(v, m); break }
    }
    if (m.iz) izParcacik(m);
  }
  W.mermiler = W.mermiler.filter(m => !m.bitti);
}

// ------------------------------------------------------------
// YER ALANLARI — önce uyarı çizimi, sonra tetiklenir
// a: {tip:'daire'|'halka'|'koni'|'cizgi', x,y, r, r2, aci, genislik, uzunluk, sure (uyarı süresi), k (kaynak),
//     hasar, tur, dost (oyuncu yaptıysa true: düşmanlara vurur), onTetik(a), kalici:{sure, aralik, hasar, tur}, renk, takip (varlık)}
// ------------------------------------------------------------
function alanEkle(a) {
  a = Object.assign({ kalan: a.sure || 0, toplam: a.sure || 0, faz: 'uyari', t: 0 }, a);
  if (a.dost == null) a.dost = !!(a.k && a.k.oyuncu);
  if (!a.sure) { a.faz = 'kalici'; a.kalan = a.kalici ? a.kalici.sure : 0; a.tikT = 0 }
  W.alanlar.push(a); return a
}
function alanIcinde(a, x, y, r) {
  r = r || 0;
  const dx = x - a.x, dy = y - a.y, d = Math.hypot(dx, dy);
  if (a.tip === 'daire') return d <= a.r + r * 0.6;
  if (a.tip === 'halka') return d <= a.r + r * 0.5 && d >= (a.r2 || 0) - r * 0.5;
  if (a.tip === 'koni') { if (d > a.r + r) return false; return Math.abs(aciFark(a.aci, Math.atan2(dy, dx))) <= a.genislik / 2 + (d > 1 ? Math.atan(r / d) : 3) }
  if (a.tip === 'cizgi') { const ux = Math.cos(a.aci), uy = Math.sin(a.aci), p = dx * ux + dy * uy, q = -dx * uy + dy * ux; return p >= -r && p <= a.uzunluk + r && Math.abs(q) <= a.genislik / 2 + r * 0.6 }
  return false
}
function alanHedefleri(a) {
  if (a.dost) return W.varliklar.filter(v => v.dusman && !v.olu && alanIcinde(a, v.x, v.y, v.r));
  const o = W.oyuncu; return (!o.olu && alanIcinde(a, o.x, o.y, o.r)) ? [o] : []
}
function alanGuncelle(dt) {
  for (const a of W.alanlar) {
    a.t += dt;
    if (a.takip && !a.takip.olu && a.faz === 'uyari') { a.x = a.takip.x; a.y = a.takip.y }
    if (a.faz === 'uyari') {
      a.kalan -= dt;
      if (a.kalan <= 0) {
        if (a.onTetik) a.onTetik(a);
        else if (a.hasar) for (const h of alanHedefleri(a)) { hasarVer(a.k, h, a.hasar, { tur: a.tur || 'fiziksel', krit: !!a.dost }); if (a.etki) a.etki(h, a) }
        alanPatlamaEfekt(a);
        if (a.kalici) { a.faz = 'kalici'; a.kalan = a.kalici.sure; a.tikT = 0 } else a.bitti = true;
      }
    } else {
      a.kalan -= dt; a.tikT = (a.tikT || 0) + dt;
      const kc = a.kalici;
      if (kc && a.tikT >= (kc.aralik || 1)) { a.tikT -= (kc.aralik || 1); for (const h of alanHedefleri(a)) { hasarVer(a.k, h, kc.hasar, { tur: kc.tur || a.tur, krit: !!a.dost, sessizYazi: false }); if (kc.etki) kc.etki(h, a) } if (kc.tikFn) kc.tikFn(a) }
      if (a.kalan <= 0) a.bitti = true;
    }
  }
  W.alanlar = W.alanlar.filter(a => !a.bitti);
}

// ------------------------------------------------------------
// İTME (knockback) ve HÜCUM (dash)
// ------------------------------------------------------------
function it(h, kx, ky, guc, sure) {
  if (h.boss || h.olu) return;
  const a = Math.atan2(h.y - ky, h.x - kx);
  h.itme = { vx: Math.cos(a) * guc / (sure || 0.25), vy: Math.sin(a) * guc / (sure || 0.25), kalan: sure || 0.25 };
  if (h.cast) buyuKes(h, true)
}
function atil(e, tx, ty, hiz, bitince) { // e'yi (tx,ty)'ye hızla taşır
  e.atilma = { tx, ty, hiz, bitince }
}

// ------------------------------------------------------------
// ÖLÜM
// ------------------------------------------------------------
function olum(h, k) {
  if (h.olu) return;
  h.olu = true; h.hp = 0; h.olumT = 0; h.cast = null; h.anim.poz = 'dur';
  if (h.oyuncu) { oyuncuOldu(); return }
  olumEfekt(h);
  if (h.dusman) {
    if (W.oyuncu.hedef === h) W.oyuncu.hedef = null;
    // oyuncuya ödül (oyuncu dokunduysa)
    if (h.oyuncuVurdu || (k && k.oyuncu)) {
      G.istat.oldurme++;
      xpKazan(mobXp(h), h);
      ganimetDus(h);
      olayDusmanOldu(h);
    }
    if (h.boss) bossOldu(h);
    if (h.dogurucu) h.dogurucu.olumZamani = W.zaman;
    if (h.cagiran && h.cagiran.cagrilar) h.cagiran.cagrilar = h.cagiran.cagrilar.filter(c => c !== h);
  }
}
function mobXp(h) {
  if (h.cagrilmis) return 0;
  const L = h.lvl, d = h.def, f = L - G.lvl;
  let xp = (12 + 5.3 * L) * (d.xp == null ? 1 : d.xp) * (h.seckin ? 2.5 : 1) * (h.boss ? 8 : 1);
  if (f <= -5) return 0;
  xp *= f < 0 ? 1 + f * 0.16 : 1 + f * 0.1;
  return Math.round(xp)
}
function ganimetDus(h) {
  const d = h.def;
  // görev eşyaları
  for (const id in G.gorevler) {
    const gv = G.gorevler[id], gd = GOREV[id]; if (gv.durum !== 'aktif') continue;
    gd.hedefler.forEach((hd, i) => {
      if (hd.tip === 'topla' && hd.dusman && hd.dusman.includes(d.id) && gv.ilerleme[i] < hd.sayi && R() < (hd.sans || 0.6)) {
        gv.ilerleme[i]++; uctuYazi(h, hd.esyaAd + ' ' + gv.ilerleme[i] + '/' + hd.sayi, 'gorev'); ses('topla'); gorevKontrol(id)
      }
    })
  }
  // altın
  if (!h.cagrilmis) {
    const a = Math.round((1 + h.lvl * 0.9) * (h.seckin ? 4 : 1) * (h.boss ? 15 : 1) * RA(0.6, 1.3));
    if (R() < (d.altinSans == null ? 0.55 : d.altinSans) || h.seckin || h.boss) { G.altin += a; uctuYazi(h, '+' + a + ' altın', 'altin') }
    if (R() < 0.05 + (h.seckin ? 0.3 : 0)) { G.iksir = Math.min(10, G.iksir + 1); uctuYazi(h, '+1 İksir', 'sifa') }
    if (h.seckin && !h.boss && R() < 0.6) esyaKazan(esyaUret({ seviye: h.lvl, nadir: 'mavi' }), true);
    else if (!h.boss && R() < 0.035) esyaKazan(esyaUret({ seviye: h.lvl, nadir: 'yesil' }), true);
  }
}
