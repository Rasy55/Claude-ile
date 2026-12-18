// ============================================================
// yz.js — düşman yapay zekâsı: gezinme, fark etme, kovalama (akış alanı),
// sürü çekme, saldırı, yetenekler, geri dönme (bağ kopması)
// ============================================================

function dusmanYap(defId, L, x, y, o) {
  o = o || {};
  const def = DUSMAN[defId]; if (!def) { console.warn('dusman yok', defId); return null }
  const e = varlikYap({ dusman: true, x, y, evX: x, evY: y, ad: def.ad, gorunum: def.gorunum, durumAI: 'bos', gezT: R() * 4, saldiriT: 0.5 + R(), yon: RI(0, 3) });
  dusmanStatYap(e, def, L);
  if (o.seckin || def.seckin) { e.seckin = true; e.hpMax = Math.round(e.hpMax * 3.2); e.hp = e.hpMax; e.vurus *= 1.35; e.zirh *= 1.3 }
  if (def.boss) { e.boss = true; e.bagisikKontrol = true; e.hpMax = Math.round(e.hpMax * (def.bossHp || 15)); e.hp = e.hpMax; e.vurus *= (def.bossDmg || 1.5); e.bs = { faz: 1, t: {}, gecen: 0 } }
  Object.assign(e, o);
  W.varliklar.push(e); return e
}

// fark etme mesafesi: seviye farkına göre
function aggroMenzil(e) { const f = e.lvl - G.lvl; return sinirla((e.def.aggro || 62) + f * 6, 26, 120) }

function saldirganYap(e, hedef) {
  if (e.olu || !e.dusman || e.durumAI === 'donus' && !e.boss) return;
  const yeni = e.durumAI !== 'savas';
  e.durumAI = 'savas'; e.saldirgan = hedef; savasaGir(e);
  if (yeni) {
    if (!e.boss && !e.cagrilmis) uyariIsaret(e);
    // sürü: yakındaki kardeşler de gelir
    for (const v of W.varliklar) if (v !== e && v.dusman && !v.olu && v.durumAI === 'bos' && !v.def.yalniz && mesafe(v, e) < (e.def.suru || 46)) saldirganYap(v, hedef);
    if (e.boss) bossBasla(e);
  }
}

// ------------------------------------------------------------
// AKIŞ ALANI: oyuncuya doğru en kısa yol (BFS), engellerin çevresinden dolaşmak için
// ------------------------------------------------------------
function akisGuncelle() {
  const o = W.oyuncu, H = W.harita, R0 = 26;
  const px = Math.floor(o.x / T), py = Math.floor(o.y / T), ox = px - R0, oy = py - R0, w = R0 * 2 + 1;
  const d = W.akis && W.akis.w === w ? W.akis.d : new Int16Array(w * w); d.fill(-1);
  const q = new Int32Array(w * w); let qh = 0, qt = 0;
  const bas = (R0) * w + R0; d[bas] = 0; q[qt++] = bas;
  while (qh < qt) {
    const i = q[qh++], cx = i % w, cy = (i / w) | 0, nd = d[i] + 1;
    for (let k = 0; k < 4; k++) {
      const nx = cx + (k === 0 ? 1 : k === 1 ? -1 : 0), ny = cy + (k === 2 ? 1 : k === 3 ? -1 : 0);
      if (nx < 0 || ny < 0 || nx >= w || ny >= w) continue;
      const j = ny * w + nx; if (d[j] >= 0) continue;
      if (H.katiMi(ox + nx, oy + ny)) { d[j] = 32000; continue }
      d[j] = nd; q[qt++] = j
    }
  }
  W.akis = { ox, oy, w, d };
}
function akisYonu(e) {
  const A = W.akis; if (!A) return null;
  const tx = Math.floor(e.x / T) - A.ox, ty = Math.floor(e.y / T) - A.oy;
  if (tx < 0 || ty < 0 || tx >= A.w || ty >= A.w) return null;
  let en = A.d[ty * A.w + tx], bx = 0, by = 0;
  if (en < 0) return null;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const nx = tx + dx, ny = ty + dy; if (nx < 0 || ny < 0 || nx >= A.w || ny >= A.w) continue;
    const v = A.d[ny * A.w + nx]; if (v < 0 || v >= 32000) continue;
    if (dx && dy && (A.d[ty * A.w + nx] >= 32000 || A.d[ny * A.w + tx] >= 32000)) continue;
    if (v < en) { en = v; bx = dx; by = dy }
  }
  if (!bx && !by) return null;
  const hx = (Math.floor(e.x / T) + bx + 0.5) * T, hy = (Math.floor(e.y / T) + by + 0.5) * T;
  return Math.atan2(hy - e.y, hx - e.x)
}

// ------------------------------------------------------------
// HER KARE
// ------------------------------------------------------------
function dusmanGuncelle(e, dt) {
  if (e.olu) { e.olumT += dt; return }
  buffGuncelle(e, dt);
  for (const k in e.cd) if (e.cd[k] > 0) e.cd[k] -= dt;
  if (e.flash > 0) e.flash -= dt;
  if (e.anim.vurT > 0) e.anim.vurT -= dt;
  e.anim.t += dt;
  if (e.cast) buyuGuncelle(e, dt);
  if (zorunluHareket(e, dt)) return;
  if (sersem(e)) { e.anim.poz = 'dur'; return }
  const o = W.oyuncu;
  if (e.durumAI === 'bos') {
    if (e.hareketsiz) return;
    // fark et
    if (!o.olu && !e.pasif && mesafe(e, o) < aggroMenzil(e) && gorusVar(e, o)) { saldirganYap(e, o); return }
    // gezin
    e.gezT -= dt;
    if (e.gezHedef) {
      const d = mesafe2(e.x, e.y, e.gezHedef.x, e.gezHedef.y);
      if (d < 3 || e.gezT < -4) { e.gezHedef = null; e.anim.poz = 'dur' }
      else { const a = Math.atan2(e.gezHedef.y - e.y, e.gezHedef.x - e.x), v = e.hiz * 0.35 * dt; if (!hareketEt(e, Math.cos(a) * v, Math.sin(a) * v)) e.gezHedef = null; yonBelirle(e, Math.cos(a), Math.sin(a)); e.anim.poz = 'yuru' }
    } else if (e.gezT < 0 && !e.def.sabit) { e.gezT = RA(3, 7); const a = R() * 6.283, r = RA(8, 34); e.gezHedef = { x: e.evX + Math.cos(a) * r, y: e.evY + Math.sin(a) * r } }
    else e.anim.poz = 'dur';
    return
  }
  if (e.durumAI === 'donus') {
    const d = mesafe2(e.x, e.y, e.evX, e.evY);
    e.hp = Math.min(e.hpMax, e.hp + e.hpMax * 0.5 * dt);
    if (d < 4) { e.durumAI = 'bos'; e.hp = e.hpMax; e.buffs = []; e.savasta = false; e.anim.poz = 'dur'; return }
    const a = Math.atan2(e.evY - e.y, e.evX - e.x), v = e.hiz * 1.4 * dt;
    if (!hareketEt(e, Math.cos(a) * v, Math.sin(a) * v)) { e.x = e.evX; e.y = e.evY }
    yonBelirle(e, Math.cos(a), Math.sin(a)); e.anim.poz = 'yuru'; return
  }
  // ---- savaş ----
  const h = e.saldirgan;
  if (!h || h.olu) { geriDon(e); return }
  if (!e.boss && !e.cagrilmis) { const ev = mesafe2(e.x, e.y, e.evX, e.evY); if (ev > (e.def.bag || 420) || (ev > 260 && W.zaman - (e.sonHasarT || 0) > 6)) { geriDon(e); return } }
  if (e.boss) bossGuncelle(e, dt);
  if (e.olu || e.durumAI !== 'savas') return;
  if (e.cast) { yuzunuDon(e, h); return }
  // yetenekler
  if (!sessiz(e) && e.def.yetenekler) for (const ab of e.def.yetenekler) {
    if ((e.cd[ab.id] || 0) > 0) continue;
    if (ab.minHp && e.hp / e.hpMax > ab.minHp) continue;
    if (ab.ilk && e.cd[ab.id] === undefined) { e.cd[ab.id] = ab.ilk; continue }
    if (YZ_YETENEK[ab.tip](e, h, ab)) { e.cd[ab.id] = ab.cd * RA(0.85, 1.15); if (e.cast || e.atilma) return; break }
  }
  // hareket
  const d = kenar(e, h);
  const menzilli = e.def.tip === 'menzilli';
  let istenen = menzilli ? (e.def.istenen || 80) : e.saldiriMenzil * 0.8;
  if (kokte(e)) { e.anim.poz = 'dur' }
  else if (d > istenen || (menzilli && !gorusVar(e, h))) {
    let a = gorusVar(e, h) ? aci(e, h) : (akisYonu(e) ?? aci(e, h));
    const v = e.hiz * carpan(e, 'hiz') * dt;
    // ayrışma: üst üste binmesinler
    let sx = 0, sy = 0; for (const v2 of W.varliklar) if (v2 !== e && v2.dusman && !v2.olu && Math.abs(v2.x - e.x) < 10 && Math.abs(v2.y - e.y) < 10) { const dd = Math.hypot(e.x - v2.x, e.y - v2.y) || 1; sx += (e.x - v2.x) / dd; sy += (e.y - v2.y) / dd }
    const mx = Math.cos(a) + sx * 0.5, my = Math.sin(a) + sy * 0.5, mn = Math.hypot(mx, my) || 1;
    if (!hareketEt(e, mx / mn * v, my / mn * v)) { const a2 = akisYonu(e); if (a2 != null) hareketEt(e, Math.cos(a2) * v, Math.sin(a2) * v) }
    yonBelirle(e, mx, my); e.anim.poz = 'yuru';
  } else if (menzilli && d < 40 && e.def.kacar && !kokte(e)) {
    const a = aci(h, e), v = e.hiz * 0.8 * dt; hareketEt(e, Math.cos(a) * v, Math.sin(a) * v); e.anim.poz = 'yuru'
  } else { e.anim.poz = 'dur'; yuzunuDon(e, h) }
  // otomatik saldırı
  e.saldiriT -= dt;
  const saldiriMenzil = menzilli ? (e.def.menzil || 110) : e.saldiriMenzil + 2;
  if (d <= saldiriMenzil && e.saldiriT <= 0 && !e.def.saldirmaz) {
    e.saldiriT = e.saldiriAraligi * carpan(e, 'saldiriHizi');
    if (menzilli) {
      const tur = e.def.mermi || 'ok';
      if (!gorusVar(e, h)) { e.saldiriT = 0.3; return }
      mermiAt({ k: e, hedef: h, hiz: tur === 'ok' ? 220 : 170, tur, renk: e.def.mermiRenk || '#d8c8a0', boy: 1.5, iz: tur === 'ok' ? null : tur, ok: tur === 'ok', onVur: v => hasarVer(e, v, e.vurus, { tur: tur === 'ok' ? 'fiziksel' : tur }) });
      e.anim.vurT = 0.25; if (tur === 'ok') ses('ok')
    } else {
      e.anim.vurT = 0.3; hasarVer(e, h, e.vurus); ses('dusmanVur');
      if (e.def.zehir) buffEkle(h, { id: 'zehir_' + e.def.id, ad: 'Zehir', sure: 6, olumsuz: true, ikon: 'poison-bottle', tik: { aralik: 1.5, fn: (v) => hasarVer(e, v, e.vurus * e.def.zehir, { tur: 'zehir', krit: false }) } }, e);
    }
  }
}
function geriDon(e) {
  if (e.boss) return;
  if (e.cagrilmis) { e.durumAI = 'savas'; return }
  e.durumAI = 'donus'; e.saldirgan = null; e.cast = null; e.buffs = e.buffs.filter(b => !b.olumsuz); if (W.oyuncu.hedef === e) { }
}

// ------------------------------------------------------------
// DÜŞMAN YETENEKLERİ — true dönerse kullanıldı
// ------------------------------------------------------------
const YZ_YETENEK = {
  hucum(e, h, ab) {
    const d = kenar(e, h); if (d < 40 || d > 150 || kokte(e)) return false;
    uctuYazi(e, ab.ad || 'Hücum!', 'uyari');
    const a = aci(h, e); atil(e, h.x + Math.cos(a) * (h.r + e.r + 1), h.y + Math.sin(a) * (h.r + e.r + 1), 300, () => { if (!e.olu) { hasarVer(e, h, e.vurus * 0.9); tozBulutu(e.x, e.y) } });
    return true
  },
  yarma(e, h, ab) { // önüne koni uyarı
    if (kenar(e, h) > 26) return false;
    const a = aci(e, h);
    buyuBasla(e, { ad: ab.ad || 'Yarma', sure: ab.sure || 1.0, kesilebilir: false, ikon: 'sword-wound' });
    alanEkle({ tip: 'koni', x: e.x, y: e.y, r: ab.r || 34, aci: a, genislik: ab.gen || 1.5, sure: ab.sure || 1.0, k: e, hasar: e.vurus * (ab.carp || 1.7), tur: 'fiziksel' });
    return true
  },
  yereVur(e, h, ab) {
    if (kenar(e, h) > (ab.r || 36) * 0.8) return false;
    buyuBasla(e, { ad: ab.ad || 'Yere Vur', sure: ab.sure || 1.2, kesilebilir: false, ikon: 'punch-blast' });
    alanEkle({ tip: 'daire', x: e.x, y: e.y, r: ab.r || 36, sure: ab.sure || 1.2, k: e, hasar: e.vurus * (ab.carp || 1.5), onSonra: true, etki: (v) => it(v, e.x, e.y, 24) });
    return true
  },
  buyu(e, h, ab) {
    if (kenar(e, h) > (ab.menzil || 140) || !gorusVar(e, h)) return false;
    buyuBasla(e, {
      ad: ab.ad || 'Gölge Oku', sure: ab.sure || 2.0, kesilebilir: true, ikon: ab.ikon || 'bolt-spell-cast', tur: ab.tur || 'golge',
      bitince: () => { if (h.olu || e.olu) return; mermiAt({ k: e, hedef: h, hiz: 150, tur: ab.tur || 'golge', renk: ab.renk || '#a060e0', boy: ab.boy || 2.5, iz: ab.tur || 'golge', onVur: v => { hasarVer(e, v, e.vurus * (ab.carp || 1.6), { tur: ab.tur || 'golge' }); if (ab.yavas) buffEkle(v, { id: 'yavasD', ad: 'Yavaşladı', sure: 3, mod: { hiz: 0.6 }, olumsuz: true, yavas: true, ikon: 'frozen-orb' }, e); patlamaEfekt(v.x, v.y - 6, ab.renk || '#a060e0', 8) } }) }
    });
    return true
  },
  sifa(e, h, ab) {
    let en = null; for (const v of W.varliklar) if (v.dusman && !v.olu && v.hp / v.hpMax < 0.6 && mesafe(v, e) < 120 && (!en || v.hp / v.hpMax < en.hp / en.hpMax)) en = v;
    if (!en) return false;
    buyuBasla(e, { ad: ab.ad || 'Karanlık Şifa', sure: ab.sure || 2.2, kesilebilir: true, ikon: 'healing', tur: 'golge', bitince: () => { if (!en.olu) { sifaVer(e, en, en.hpMax * 0.3); sifaEfekt(en, '#a060e0') } } });
    return true
  },
  ag(e, h, ab) { // çizgi boyunca ağ, değerse kök
    const d = kenar(e, h); if (d > 150 || d < 20) return false;
    const a = aci(e, h);
    buyuBasla(e, { ad: 'Ağ Atışı', sure: 0.5, kesilebilir: false, ikon: 'spider-web' });
    alanEkle({ tip: 'cizgi', x: e.x, y: e.y, aci: a, uzunluk: 170, genislik: 12, sure: 0.9, k: e, hasar: e.vurus * 0.5, tur: 'zehir', etki: v => { buffEkle(v, { id: 'ag', ad: 'Ağa Takıldı', sure: 2, kok: true, olumsuz: true, ikon: 'spider-web' }, e); uctuYazi(v, 'Ağa takıldın', 'uyari') } });
    return true
  },
  atesAlani(e, h, ab) {
    if (kenar(e, h) > 140 || !gorusVar(e, h)) return false;
    buyuBasla(e, { ad: ab.ad || 'Alev Seli', sure: 0.6, kesilebilir: true, ikon: 'fire-zone' });
    alanEkle({ tip: 'daire', x: h.x, y: h.y, r: ab.r || 24, sure: ab.sure || 1.5, k: e, hasar: e.vurus * (ab.carp || 1.4), tur: ab.tur || 'ates', renk: ab.renk });
    return true
  },
  cagir(e, h, ab) {
    e.cagrilar = (e.cagrilar || []).filter(c => !c.olu); if (e.cagrilar.length >= (ab.maks || 3)) return false;
    uctuYazi(e, ab.ad || 'Çağırıyor!', 'uyari');
    for (let i = 0; i < (ab.sayi || 2); i++) { const a = R() * 6.28; const yeni = dusmanCagir(ab.dusman, e.lvl - 1, e.x + Math.cos(a) * 20, e.y + Math.sin(a) * 20, e, h); if (yeni) e.cagrilar.push(yeni) }
    return true
  },
  ofke(e, h, ab) { if (e.ofkeli) return false; e.ofkeli = true; buffEkle(e, { id: 'ofke', ad: 'Öfkeli', sure: 999, mod: { hasar: 1.4, saldiriHizi: 0.75 }, ikon: 'enrage' }); uctuYazi(e, 'Öfkelendi!', 'uyari'); return true },
  sicra(e, h, ab) { // geri sıçra
    if (kenar(e, h) > 25 || kokte(e)) return false;
    const a = aci(h, e); let tx = e.x, ty = e.y; for (let i = 0; i < 60; i += 4) { const nx = e.x + Math.cos(a) * i, ny = e.y + Math.sin(a) * i; if (engelMi(nx, ny, e.r)) break; tx = nx; ty = ny }
    atil(e, tx, ty, 260); return true
  }
};

function dusmanCagir(id, L, x, y, cagiran, hedef) {
  if (engelMi(x, y, 4)) { x = cagiran.x; y = cagiran.y }
  const e = dusmanYap(id, Math.max(1, L), x, y, { cagrilmis: true, cagiran });
  if (!e) return null;
  e.durumAI = 'savas'; e.saldirgan = hedef; e.savasta = true; cagriEfekt(e);
  return e
}

// ------------------------------------------------------------
// DOĞURUCULAR: bölgedeki kamplar, ölünce bir süre sonra yeniden doğar
// ------------------------------------------------------------
function dogurucuGuncelle(dt) {
  for (const d of W.dogurucular) {
    if (d.varlik && !d.varlik.olu) continue;
    if (d.varlik && d.varlik.olu && d.varlik.olumT < 3) continue;
    if (d.tekSefer && d.dogdu) continue;
    if (d.olumZamani != null && W.zaman - d.olumZamani < (d.sure || 70)) continue;
    if (mesafe2(d.x, d.y, W.oyuncu.x, W.oyuncu.y) < 80) continue;
    if (d.kosul && !d.kosul()) continue;
    d.varlik = dusmanYap(d.dusman, RI(d.lvl[0], d.lvl[1]), d.x, d.y, { dogurucu: d, seckin: d.seckin });
    d.dogdu = true; d.olumZamani = null;
  }
  // ölüleri temizle
  if (W.varliklar.length > 0) W.varliklar = W.varliklar.filter(v => !(v.olu && v.olumT > 4 && !v.oyuncu));
}
