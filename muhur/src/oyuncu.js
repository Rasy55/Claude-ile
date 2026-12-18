// ============================================================
// oyuncu.js — oyuncu varlığı, hareket, hedef seçme, otomatik saldırı,
// yetenek kullanma, iksir, etkileşim, ölüm ve diriliş
// ============================================================
const GCD = 1.0;

function oyuncuYap(x, y) {
  const S = SINIF[G.sinif];
  const o = varlikYap({ oyuncu: true, x, y, r: 5, hiz: 74, kaynakTip: S.kaynak, kaynak: 0, nur: 0, isi: 0, gorunum: S.gorunum, saldiriT: 0, ad: G.ad });
  statHesapla(o); o.hp = o.hpMax; o.kaynak = S.kaynak === 'mana' ? o.kaynakMax : 0;
  return o
}

// ------------------------------------------------------------
// OLAYLAR (savas.js çağırır)
// ------------------------------------------------------------
function olayOyuncuHasar(o, k, m) {
  if (G.sinif === 'savasci' && m > 0) kaynakEkle(o, Math.min(18, m / o.hpMax * 70) * (buffVar(o, 'cilgin') ? 1.5 : 1));
  const dd = buffVar(o, 'demirDurus'); if (dd && dd.yansit && k && !k.olu && kenar(o, k) < 20) hasarVer(o, k, m * dd.yansit / 0.55, { tur: 'fiziksel', krit: false, zirhDelici: true });
  if (o.cast && o.cast.kesilebilir && !o.cast.kanal) o.cast.kalan = Math.min(o.cast.toplam, o.cast.kalan + 0.2);
}
function olayOyuncuVurdu(o, h, m, opt, krit) {
  h.oyuncuVurdu = true; W.sonKrit = krit;
  if (G.sinif === 'savasci' && opt.otomatik) kaynakEkle(o, 11 * (sec(10) === 'b' ? 1.2 : 1) * (buffVar(o, 'cilgin') ? 1.5 : 1));
}

// ------------------------------------------------------------
// HAREKET ve ÇARPIŞMA
// ------------------------------------------------------------
function engelMi(x, y, r) {
  const H = W.harita; r = r || 4;
  for (const [dx, dy] of [[-r, -r * 0.5], [r, -r * 0.5], [-r, r * 0.6], [r, r * 0.6], [0, 0]]) {
    const tx = Math.floor((x + dx) / T), ty = Math.floor((y + dy) / T);
    if (H.katiMi(tx, ty)) return true
  }
  return false
}
function duvarMi(x, y) { const H = W.harita, t = H.karo(Math.floor(x / T), Math.floor(y / T)); return t === K.DUVAR || t === K.BOS }
function hareketEt(e, dx, dy) {
  if (!dx && !dy) return false;
  if (engelMi(e.x, e.y, e.r)) { e.x += dx; e.y += dy; return true } // engelin içinde kaldıysa serbestçe çıksın
  let hareket = false;
  if (!engelMi(e.x + dx, e.y, e.r)) { e.x += dx; hareket = true }
  else if (Math.abs(dx) > 0.01) { for (const k of [1, -1]) if (!engelMi(e.x + dx * 0.7, e.y + k * Math.abs(dx) * 0.7, e.r)) { e.x += dx * 0.7; e.y += k * Math.abs(dx) * 0.7; hareket = true; break } }
  if (!engelMi(e.x, e.y + dy, e.r)) { e.y += dy; hareket = true }
  else if (Math.abs(dy) > 0.01) { for (const k of [1, -1]) if (!engelMi(e.x + k * Math.abs(dy) * 0.7, e.y + dy * 0.7, e.r)) { e.x += k * Math.abs(dy) * 0.7; e.y += dy * 0.7; hareket = true; break } }
  return hareket
}
function yonBelirle(e, dx, dy) { if (Math.abs(dx) > Math.abs(dy) * 1.1) e.yon = dx < 0 ? 1 : 2; else if (dy || dx) e.yon = dy < 0 ? 3 : 0 }
function yuzunuDon(e, h) { yonBelirle(e, h.x - e.x, h.y - e.y) }

// atılma, itme gibi zorunlu hareketler; true dönerse normal hareket atlanır
function zorunluHareket(e, dt) {
  if (e.atilma) {
    const a = e.atilma, d = mesafe2(e.x, e.y, a.tx, a.ty), adim = a.hiz * dt;
    if (d <= adim || a.sure > 0.6) { if (!engelMi(a.tx, a.ty, e.r)) { e.x = a.tx; e.y = a.ty } e.atilma = null; if (a.bitince) a.bitince(); return true }
    a.sure = (a.sure || 0) + dt;
    const ang = Math.atan2(a.ty - e.y, a.tx - e.x); if (!hareketEt(e, Math.cos(ang) * adim, Math.sin(ang) * adim)) { e.atilma = null; if (a.bitince) a.bitince() }
    yonBelirle(e, Math.cos(ang), Math.sin(ang)); e.anim.poz = 'yuru';
    if (e.oyuncu && R() < 0.6) tozBulutu(e.x, e.y);
    return true
  }
  if (e.itme) { const i = e.itme; hareketEt(e, i.vx * dt, i.vy * dt); i.kalan -= dt; if (i.kalan <= 0) e.itme = null; return true }
  return false
}

// ------------------------------------------------------------
// HER KARE
// ------------------------------------------------------------
function oyuncuGuncelle(dt) {
  const o = W.oyuncu; if (o.olu) return;
  buffGuncelle(o, dt); kaynakGuncelle(o, dt);
  for (const k in o.cd) if (o.cd[k] > 0) o.cd[k] = Math.max(0, o.cd[k] - dt);
  o.gcd = Math.max(0, o.gcd - dt);
  if (o.flash > 0) o.flash -= dt;
  o.savasT += dt; if (o.savasT > 4 && !W.varliklar.some(v => v.dusman && !v.olu && v.saldirgan === o)) o.savasta = false;
  // savaş dışında hızlı yenilenme
  if (!o.savasta) { o.disT = (o.disT || 0) + dt; if (o.disT > 2) o.hp = Math.min(o.hpMax, o.hp + o.hpMax * 0.06 * dt) } else o.disT = 0;
  if (o.cast) buyuGuncelle(o, dt);
  if (zorunluHareket(o, dt)) return;
  // hareket girişi
  let dx = 0, dy = 0;
  if (W.diyalog && mesafe(o, W.diyalog) > 48) diyalogKapat();
  {
    if (TUS['w'] || TUS['ArrowUp']) dy -= 1; if (TUS['s'] || TUS['ArrowDown']) dy += 1;
    if (TUS['a'] || TUS['ArrowLeft']) dx -= 1; if (TUS['d'] || TUS['ArrowRight']) dx += 1;
    if (W.dokunYon) { dx += W.dokunYon.x; dy += W.dokunYon.y }
  }
  if (W.otomatikYol && !dx && !dy) { const p = W.otomatikYol; const d = mesafe2(o.x, o.y, p.x, p.y); if (d < 6 || p.t > 8) W.otomatikYol = null; else { p.t = (p.t || 0) + dt; dx = (p.x - o.x) / d; dy = (p.y - o.y) / d } }
  else if (dx || dy) W.otomatikYol = null;
  const n = Math.hypot(dx, dy);
  if (n > 0 && !kokte(o)) {
    dx /= Math.max(1, n); dy /= Math.max(1, n);
    if (o.cast && !o.cast.hareketli) buyuKes(o, true);
    const v = o.hiz * carpan(o, 'hiz') * dt;
    const oldX = o.x, oldY = o.y;
    hareketEt(o, dx * v, dy * v); yonBelirle(o, dx, dy); o.hareketAci = Math.atan2(dy, dx);
    o.anim.poz = 'yuru'; o.anim.t += dt * (Math.hypot(o.x - oldX, o.y - oldY) > 0.1 ? 1 : 0);
    o.adimT = (o.adimT || 0) + dt; if (o.adimT > 0.32) { o.adimT = 0; ses('adim'); if (R() < 0.3) tozBulutu(o.x, o.y, 1) }
  } else { o.hareketAci = null; if (!o.cast) o.anim.poz = 'dur'; o.anim.t += dt }
  if (o.hedef && (o.hedef.olu || (o.hedef.dusman && mesafe(o, o.hedef) > 400))) o.hedef = null;
  // otomatik saldırı
  o.saldiriT = Math.max(0, o.saldiriT - dt);
  const h = o.hedef;
  if (h && h.dusman && !h.olu && o.otoSaldiri && !o.cast && !sersem(o) && !durum(o, 'pasif')) {
    const menzil = o.saldiriMenzil + 2;
    if (kenar(o, h) <= menzil && o.saldiriT <= 0) {
      const hiz = (sec(10) === 'b' && G.sinif === 'savasci') ? 0.85 : 1;
      o.saldiriT = o.saldiriAraligi * hiz;
      if (G.sinif === 'buyucu') { ses('asa'); mermiAt({ k: o, hedef: h, hiz: 200, tur: 'ates', renk: '#c8a0ff', boy: 1.5, iz: 'golge', onVur: v => hasarVer(o, v, 2 + 0.42 * o.guc, { tur: 'golge', otomatik: true }) }) }
      else { o.anim.vurT = 0.3; hasarVer(o, h, silahVurus(o), { otomatik: true }); ses('vurus', 'oto') }
      if (!(o.hareketAci != null)) yuzunuDon(o, h);
    }
  }
  if (o.anim.vurT > 0) o.anim.vurT -= dt;
  // tehlikeli zemin (lav)
  if (W.harita.karo(Math.floor(o.x / T), Math.floor(o.y / T)) === K.LAV) { o.lavT = (o.lavT || 0) + dt; if (o.lavT > 0.5) { o.lavT = 0; hasarVer(null, o, o.hpMax * 0.08, { tur: 'ates', krit: false }) } }
}

// ------------------------------------------------------------
// YETENEK KULLANMA
// ------------------------------------------------------------
let _hataT = 0;
function hata(m) { if (W.zaman - _hataT < 0.6 && W.sonHata === m) return; _hataT = W.zaman; W.sonHata = m; hataYazisi(m); ses('hata') }
function yetenekBiliniyor(id) { const y = YETENEK[id]; return y && y.sinif === G.sinif && G.lvl >= y.lvl }
function yetenekCd(y) { return y.cdDeger ? y.cdDeger() : (y.cd || 0) }
function yetenekCast(y, o) { if (y.anindaMi && y.anindaMi(o)) return 0; return y.castDeger ? y.castDeger() : (y.cast || 0) }

function yetenekDurum(o, id) { // arayüz için: {hazir, sebep, menzilDisi, kaynakYok}
  const y = YETENEK[id]; if (!yetenekBiliniyor(id)) return { kilit: true };
  const r = { cd: o.cd[id] || 0, gcd: y.gcd !== false ? o.gcd : 0 };
  const mm = maliyet(o, y); r.kaynakYok = mm.m > (mm.tip === 'ofke' ? o.kaynak : (mm.tip === 'mana' ? o.kaynak : 0)) && mm.tip != null;
  const h = o.hedef;
  if (y.hedef === 'dusman') { if (!h || !h.dusman || h.olu) r.hedefYok = true; else if (kenar(o, h) > y.menzil) r.menzilDisi = true; else if (y.minMenzil && kenar(o, h) < y.minMenzil) r.menzilDisi = true }
  if (y.kosul) { const k = y.kosul(o, h); if (k) r.kosul = k }
  r.hazir = !r.cd && !r.gcd && !r.kaynakYok && !r.hedefYok && !r.menzilDisi && !r.kosul;
  return r
}

function yetenekKullan(id) {
  const o = W.oyuncu; if (o.olu || W.bitti) return;
  const y = YETENEK[id]; if (!yetenekBiliniyor(id)) return;
  if (sersem(o)) return hata('Sersemlemişsin');
  if (o.atilma) return;
  if (o.cast) { if (y.gcd === false && !yetenekCast(y, o)) { } else return hata('Başka bir büyü okuyorsun') }
  if (y.tur && y.tur !== 'fiziksel' && sessiz(o)) return hata('Susturuldun');
  if ((o.cd[id] || 0) > 0) return hata('Yetenek henüz hazır değil');
  if (y.gcd !== false && o.gcd > 0) return; // sessizce bekle
  let h = o.hedef;
  if (y.hedef === 'dusman') {
    if (!h || !h.dusman || h.olu) { hedefSecYakin(); h = o.hedef; if (!h) return hata('Hedef yok') }
    const d = kenar(o, h);
    if (d > y.menzil) return hata('Hedef çok uzakta');
    if (y.minMenzil && d < y.minMenzil) return hata('Hedef çok yakında');
  }
  if (y.kosul) { const k = y.kosul(o, h); if (k) return hata(k) }
  const mm = maliyet(o, y);
  if (mm.tip && o.kaynak < mm.m) return hata(mm.tip === 'ofke' ? 'Yeterli öfke yok' : 'Yeterli mana yok');
  const castS = yetenekCast(y, o);
  if (y.hedef === 'dusman') { yuzunuDon(o, h); o.otoSaldiri = true; if (!h.savasta) saldirganYap(h, o) }
  const uygula = () => {
    if (y.hedef === 'dusman' && (!h || h.olu)) return;
    if (y.hedef === 'dusman' && kenar(o, h) > y.menzil + 10) return hata('Hedef çok uzakta');
    if (mm.tip && o.kaynak < mm.m) return hata('Yeterli kaynak yok');
    if (mm.tip) o.kaynak -= mm.m;
    const cd = yetenekCd(y); if (cd) o.cd[id] = cd;
    o.anim.poz = 'dur';
    y.kullan(o, h);
    W.sonYetenek = id;
  };
  if (y.gcd !== false) o.gcd = GCD * carpan(o, 'buyuHizi');
  if (castS > 0) {
    if (o.hareketAci != null && !TUS_MOBIL()) { /* yürürken başlat: hareket kesmesin diye durdur */ }
    buyuBasla(o, { ad: y.ad, sure: castS, ikon: y.ikon, tur: y.tur, bitince: uygula, kesilebilir: true });
    W.otomatikYol = null;
  } else uygula();
}
function TUS_MOBIL() { return false }

function iksirIc() {
  const o = W.oyuncu; if (o.olu) return;
  if (G.iksir <= 0) return hata('İksirin kalmadı');
  if ((o.cd.iksir || 0) > 0) return hata('İksir henüz hazır değil');
  G.iksir--; o.cd.iksir = 30; sifaVer(o, o, o.hpMax * 0.4, { krit: false }); if (o.kaynakTip === 'mana') kaynakEkle(o, o.kaynakMax * 0.2);
  sifaEfekt(o, '#ff5a6a'); ses('iksir')
}

// ------------------------------------------------------------
// HEDEF SEÇME
// ------------------------------------------------------------
function hedefSecYakin(dongu) {
  const o = W.oyuncu;
  const adaylar = W.varliklar.filter(v => v.dusman && !v.olu && mesafe(o, v) < 170 && gorusVar(o, v)).sort((a, b) => {
    const sa = (a.saldirgan === o ? -60 : 0) + mesafe(o, a), sb = (b.saldirgan === o ? -60 : 0) + mesafe(o, b); return sa - sb
  });
  if (!adaylar.length) { o.hedef = null; return }
  if (dongu && o.hedef) { const i = adaylar.indexOf(o.hedef); o.hedef = adaylar[(i + 1) % adaylar.length] }
  else o.hedef = adaylar[0];
  ses('hedef')
}
function gorusVar(a, b) {
  const d = mesafe(a, b), n = Math.ceil(d / 8);
  for (let i = 1; i < n; i++) { const x = a.x + (b.x - a.x) * i / n, y = a.y + (b.y - a.y) * i / n; if (duvarMi(x, y)) return false }
  return true
}
function tiklamaHedef(wx, wy) {
  const o = W.oyuncu;
  let en = null, ed = 14;
  for (const v of W.varliklar) { if (v.olu) continue; const d = mesafe2(wx, wy, v.x, v.y - 7); const lim = 10 + v.r; if (d < lim && d < ed + v.r) { en = v; ed = d } }
  if (en) {
    if (en.npc) { o.hedef = en; if (mesafe(o, en) < 34) npcKonus(en); else { W.otomatikYol = { x: en.x, y: en.y + 8, t: 0, npc: en } } return }
    o.hedef = en; ses('hedef'); return
  }
  // etkileşim nesnesi
  for (const n of W.etkilesimler) if (!n.alindi && mesafe2(wx, wy, n.x, n.y - 6) < 14) { if (mesafe(o, n) < 30) etkilesimYap(n); else W.otomatikYol = { x: n.x, y: n.y + 6, t: 0 }; return }
  o.hedef = null;
}

// ------------------------------------------------------------
// ETKİLEŞİM (E tuşu)
// ------------------------------------------------------------
function yakindakiEtkilesim() {
  const o = W.oyuncu; let en = null, ed = 30;
  for (const v of W.varliklar) if (v.npc && !v.olu) { const d = mesafe(o, v); if (d < ed) { en = { npc: v }; ed = d } }
  for (const n of W.etkilesimler) if (!n.alindi && n.gorunur !== false && (!n.kosul || n.kosul())) { const d = mesafe(o, n); if (d < ed + 4) { en = { nesne: n }; ed = d } }
  return en
}
function etkilesTus() {
  const e = yakindakiEtkilesim(); if (!e) return;
  if (e.npc) npcKonus(e.npc); else etkilesimYap(e.nesne)
}

// ------------------------------------------------------------
// ÖLÜM ve DİRİLİŞ
// ------------------------------------------------------------
function oyuncuOldu() {
  const o = W.oyuncu; G.istat.olum++; o.cast = null; o.hedef = null;
  ses('olum'); sarsinti(5);
  for (const v of W.varliklar) if (v.dusman) { v.saldirgan = null; v.savasta = false }
  if (W.boss) bossSifirla();
  setTimeout(() => olumEkrani(), 900);
}
function dirilt() {
  const o = W.oyuncu;
  const nokta = W.harita.dirilisNoktasi;
  o.x = nokta.x; o.y = nokta.y; o.olu = false; o.hp = Math.round(o.hpMax * 0.6); o.buffs = []; o.itme = null; o.atilma = null;
  if (o.kaynakTip === 'mana') o.kaynak = o.kaynakMax * 0.6; else o.kaynak = 0;
  o.nur = 0; o.isi = 0;
  for (const v of W.varliklar) if (v.dusman && !v.olu && mesafe(v, o) < 140) { v.x = v.evX; v.y = v.evY; v.saldirgan = null }
  kameraAyarla(true); ses('dirilis'); sifaEfekt(o, '#ffe08a')
}
