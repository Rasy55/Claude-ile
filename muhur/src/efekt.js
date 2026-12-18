// ============================================================
// efekt.js — savaş hissi ve görsel efektler
// Vuruş durması (hit-stop), savuruş izleri, geri tepme, ölünce piksellere
// dağılma, şok halkaları, anlık ışıklar, art görüntüler, zemin yanıkları,
// büyü hazırlık kızıllığı, boss girişi, ganimet ve altın uçuşu.
// Var olan fonksiyonlar sarmalanarak genişletilir; oyun mantığına dokunmaz.
// ============================================================

function efektDizileri() { Object.assign(W, { izler: [], dalgalar: [], anlikIsik: [], hayaletler: [], lekeler: [], ucanlar: [], hitStop: 0, sinema: null }) }
{ const _f = dunyaKur; dunyaKur = function (...a) { const r = _f(...a); efektDizileri(); return r } }
{ const _f = haritaDegis; haritaDegis = function (...a) { if (W) efektDizileri(); return _f(...a) } }

// ------------------------------------------------------------
// TEMEL PARÇALAR
// ------------------------------------------------------------
// şok halkası: zemin üstünde genişleyen elips
function sokHalkasi(x, y, r0, r1, renk, omur, kalin) { if (W.dalgalar.length < 40) W.dalgalar.push({ x, y, r0, r1, renk, t: 0, omur: omur || 0.4, kalin: kalin || 2 }) }
// anlık ışık: karanlığı deler, gündüz de parlatır
function anlikIsik(x, y, r, renk, omur) { if (W.anlikIsik.length < 30) W.anlikIsik.push({ x, y, r, renk, t: 0, omur: omur || 0.3 }) }
// savuruş izi: silahın çizdiği yay
function savurusIzi(e, a, renk, buyuk) {
  if (W.izler.length > 30) return;
  const r = (e.r || 5) + (buyuk ? 15 : 11);
  W.izler.push({ e, a, r, renk: renk || '#fff4d8', t: 0, omur: buyuk ? 0.22 : 0.16, yon: (e._izYon = -(e._izYon || 1)), buyuk })
}
// zemin lekesi (yanık, kırağı, kutsal iz) — birkaç saniyede söner
function zeminLekesi(x, y, r, renk, omur) { if (W.lekeler.length > 24) W.lekeler.shift(); W.lekeler.push({ x, y, r, renk, t: 0, omur: omur || 4, tohum: R() * 99 }) }
function vurusDurmasi(sn) { W.hitStop = Math.max(W.hitStop || 0, sn) }
function titret(ms) { if (!AYAR.titresim || !document.body.classList.contains('dokun')) return; try { navigator.vibrate && navigator.vibrate(ms) } catch (e) { } }

function efektGuncelle(dt) {
  for (const d of W.dalgalar) d.t += dt; W.dalgalar = W.dalgalar.filter(d => d.t < d.omur);
  for (const l of W.anlikIsik) l.t += dt; W.anlikIsik = W.anlikIsik.filter(l => l.t < l.omur);
  for (const i of W.izler) i.t += dt; W.izler = W.izler.filter(i => i.t < i.omur);
  for (const h of W.hayaletler) h.t += dt; W.hayaletler = W.hayaletler.filter(h => h.t < h.omur);
  for (const l of W.lekeler) l.t += dt; W.lekeler = W.lekeler.filter(l => l.t < l.omur);
  for (const u of W.ucanlar) {
    u.t += dt; const o = W.oyuncu;
    if (u.t < 0.35) { u.x += u.vx * dt; u.y += u.vy * dt; u.vy += 160 * dt; u.z = Math.max(0, u.z + u.vz * dt); u.vz -= 300 * dt }
    else { const dx = o.x - u.x, dy = o.y - 8 - u.y, d = Math.hypot(dx, dy) || 1, h = 140 + (u.t - 0.35) * 500; u.x += dx / d * h * dt; u.y += dy / d * h * dt; u.z *= 0.9; if (d < 6) u.bitti = true }
  }
  W.ucanlar = W.ucanlar.filter(u => !u.bitti && u.t < 3);
  // hızlı hareket eden oyuncu/düşmandan art görüntü
  for (const v of W.varliklar) if (v.atilma && !v.olu && W.zaman - (v._hayT || 0) > 0.035) { v._hayT = W.zaman; const s = varlikSprite(v); W.hayaletler.push({ x: v.x, y: v.y, s, t: 0, omur: 0.3, renk: v.oyuncu ? '#ffd8a0' : '#ff8070' }) }
  for (const v of W.varliklar) if (v.geri) { v.geri.t -= dt; if (v.geri.t <= 0) v.geri = null }
  if (W.sinema) { W.sinema.t += dt; if (W.sinema.t > W.sinema.omur) W.sinema = null }
}
{ const _f = guncelle; guncelle = function (dt) { const r = _f(dt); efektGuncelle(dt); return r } }

// ------------------------------------------------------------
// ÇİZİM GEÇİŞLERİ (cizim.js çağırır)
// ------------------------------------------------------------
const _renkSprite = new Map();
function renkliSprite(s, renk) { const k = renk; s._r = s._r || {}; if (s._r[k]) return s._r[k]; const n = tuval(s.c.width, s.c.height), g = n.getContext('2d'); g.drawImage(s.c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = renk; g.fillRect(0, 0, n.width, n.height); return s._r[k] = n }

function efektZeminCiz(g) {
  // yanık ve iz lekeleri
  for (const l of W.lekeler) {
    if (!gorunur(l.x, l.y, 40)) continue;
    const a = Math.min(1, (l.omur - l.t) / 1.2) * 0.55, x = ekranX(l.x), y = ekranY(l.y);
    g.globalAlpha = a; g.fillStyle = l.renk;
    for (let i = 0; i < 26; i++) { const an = hsh(i, 1, l.tohum | 0) * 6.283, rr = Math.sqrt(hsh(i, 2, l.tohum | 0)) * l.r; g.fillRect(Math.round(x + Math.cos(an) * rr), Math.round(y + Math.sin(an) * rr * 0.65), 2, 1) }
    g.beginPath(); g.ellipse(x, y, l.r * 0.55, l.r * 0.36, 0, 0, 6.283); g.globalAlpha = a * 0.6; g.fill();
  }
  g.globalAlpha = 1;
  // şok halkaları (zemine yatık elips)
  g.globalCompositeOperation = 'lighter';
  for (const d of W.dalgalar) {
    const p = d.t / d.omur, e = 1 - Math.pow(1 - p, 3), r = d.r0 + (d.r1 - d.r0) * e;
    g.strokeStyle = d.renk; g.globalAlpha = (1 - p) * 0.9; g.lineWidth = Math.max(1, d.kalin * (1 - p) + 0.5);
    g.beginPath(); g.ellipse(ekranX(d.x) + 0.5, ekranY(d.y) + 0.5, r, r * 0.62, 0, 0, 6.283); g.stroke();
    if (d.kalin >= 3) { g.globalAlpha = (1 - p) * 0.25; g.lineWidth = d.kalin * 3 * (1 - p); g.stroke() }
  }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}
function efektArkaCiz(g) {
  // art görüntüler (hücum, ışınlanma)
  for (const h of W.hayaletler) {
    const a = (1 - h.t / h.omur) * 0.5; if (a <= 0) continue;
    g.globalAlpha = a; g.drawImage(renkliSprite(h.s, h.renk), ekranX(h.x) - h.s.ox, ekranY(h.y) - h.s.oy);
  }
  g.globalAlpha = 1;
}
function efektUstCiz(g) {
  // savuruş yayları
  g.globalCompositeOperation = 'lighter';
  for (const i of W.izler) {
    const p = i.t / i.omur, e = i.e; if (e.olu && !e.oyuncu) continue;
    const cx = ekranX(e.x) + 0.5, cy = ekranY(e.y) - 8, yay = i.buyuk ? 2.6 : 2.0;
    const bas = i.a - yay / 2 * i.yon, son = bas + yay * i.yon * Math.min(1, p * 2.2);
    const ad = 10;
    for (let k = 0; k < ad; k++) {
      const t0 = k / ad, an = bas + (son - bas) * t0, an2 = bas + (son - bas) * (t0 + 1 / ad);
      g.strokeStyle = i.renk; g.globalAlpha = (1 - p) * (0.25 + 0.75 * t0); g.lineWidth = (i.buyuk ? 3 : 2) * (0.4 + t0);
      g.beginPath(); g.moveTo(cx + Math.cos(an) * i.r, cy + Math.sin(an) * i.r * 0.75); g.lineTo(cx + Math.cos(an2) * i.r, cy + Math.sin(an2) * i.r * 0.75); g.stroke();
    }
    // uçtaki parlama
    const ux = cx + Math.cos(son) * i.r, uy = cy + Math.sin(son) * i.r * 0.75; g.globalAlpha = 1 - p; g.fillStyle = '#ffffff'; g.fillRect(Math.round(ux) - 1, Math.round(uy) - 1, 2, 2);
  }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  // uçan altın ve ganimet
  for (const u of W.ucanlar) {
    const x = ekranX(u.x), y = ekranY(u.y - u.z), f = Math.floor(W.zaman * 10 + u.tohum) % 4;
    if (u.tur === 'altin') { g.fillStyle = '#7a5410'; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = f < 2 ? '#ffd23a' : '#fff0a0'; g.fillRect(x - 1, y - 1, f % 2 ? 1 : 2, 2) }
    else { g.globalCompositeOperation = 'lighter'; g.fillStyle = u.renk; g.globalAlpha = 0.5; g.fillRect(x - 2, y - 2, 5, 5); g.globalAlpha = 1; g.fillStyle = '#fff'; g.fillRect(x, y, 1, 1); g.globalCompositeOperation = 'source-over' }
  }
}
// anlık ışıklar: karanlıkta delik, her yerde ılık parıltı
function efektIsiklari(delik, isiklar) { for (const l of W.anlikIsik) { const p = l.t / l.omur, r = l.r * (1 - p * 0.4); if (delik) delik(ekranX(l.x), ekranY(l.y), r, 1 - p); isiklar.push([l.x, l.y, r, l.renk, 1 - p]) } }
function efektParilti(g) {
  g.globalCompositeOperation = 'lighter';
  for (const l of W.anlikIsik) { const p = l.t / l.omur, x = ekranX(l.x), y = ekranY(l.y), r = l.r * (1 - p * 0.3); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, l.renk + Math.round((1 - p) * 110).toString(16).padStart(2, '0')); gr.addColorStop(1, l.renk + '00'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2) }
  g.globalCompositeOperation = 'source-over';
}
// sinema şeritleri (boss girişi)
function efektSinema(g) {
  const s = W.sinema; if (!s) return;
  const p = s.t / s.omur, ac = p < 0.15 ? p / 0.15 : p > 0.8 ? (1 - p) / 0.2 : 1, h = Math.round(KAM.h * 0.11 * ac);
  g.fillStyle = '#000'; g.fillRect(0, 0, KAM.w, h); g.fillRect(0, KAM.h - h, KAM.w, h);
}

// ------------------------------------------------------------
// OLAYLARA BAĞLAMA
// ------------------------------------------------------------
// hasar: geri tepme, vuruş durması, titreşim, ışık
{ const _f = hasarVer; hasarVer = function (k, h, m, o) {
  const hp0 = h && h.hp, r = _f(k, h, m, o);
  if (!h || !r) return r;
  o = o || {};
  if (k && !h.boss) { const a = Math.atan2(h.y - k.y, h.x - k.x); h.geri = { dx: Math.cos(a) * 2, dy: Math.sin(a) * 1.5, t: 0.1 } }
  const krit = W.sonKrit && k && k.oyuncu;
  if (k && k.oyuncu) {
    if (krit) { vurusDurmasi(0.05); sokHalkasi(h.x, h.y - 2, 3, 16, '#ffd860', 0.25, 2) }
    if (h.olu && hp0 > 0) vurusDurmasi(h.boss ? 0.25 : h.seckin ? 0.09 : 0.04);
    if (o.tur && o.tur !== 'fiziksel') anlikIsik(h.x, h.y - 8, 26, TUR_RENK[o.tur] || '#ffffff', 0.18);
  }
  if (h.oyuncu && r > h.hpMax * 0.08) { titret(r > h.hpMax * 0.2 ? 60 : 25); vurusDurmasi(0.03) }
  return r
} }
// her yakın dövüş vuruşunda savuruş yayı: oyuncunun ve düşmanların vurT'si ayarlandığında
function yakinVurusYayi(e) {
  const h = e.oyuncu ? e.hedef : e.saldirgan; if (!h || e.def && e.def.tip === 'menzilli') return;
  if (e.gorunum && (e.gorunum.gen === 'insan' || e.gorunum.gen === 'golem')) savurusIzi(e, aci(e, h), e.oyuncu ? SINIF[G.sinif].izRenk || '#fff4d8' : '#ffd0c0', e.boss || e.gorunum.gen === 'golem');
  else if (e.gorunum && (e.gorunum.gen === 'dort' || e.gorunum.gen === 'orumcek')) { const a = aci(e, h); for (let i = 0; i < 3; i++) parcacik(h.x + Math.cos(a + i - 1) * 3, h.y - 8 + i * 2, Math.cos(a) * 30, -10, 0.2, '#fff0e0', 1, 0) }
}
// vurT'nin 0'dan atanmasını izle (oyuncu ve düşmanlar)
{ const _f = oyuncuGuncelle; oyuncuGuncelle = function (dt) { const o = W.oyuncu, once = o.anim.vurT; const r = _f(dt); if (o.anim.vurT > 0.25 && !(once > 0.05)) yakinVurusYayi(o); return r } }
{ const _f = dusmanGuncelle; dusmanGuncelle = function (e, dt) { const once = e.anim.vurT; const r = _f(e, dt); if (e.anim.vurT > 0.2 && !(once > 0.05)) yakinVurusYayi(e); return r } }

// ölüm: piksellere dağılma
{ const _f = olumEfekt; olumEfekt = function (h) {
  _f(h);
  const s = varlikSprite(h), c = s.c, g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data;
  const adim = h.boss ? 1 : (c.width * c.height > 900 ? 2 : 1), sinir = h.boss ? 600 : 160; let n = 0;
  const x0 = h.x - s.ox, y0 = h.y - s.oy;
  for (let y = 0; y < c.height && n < sinir; y += adim) for (let x = 0; x < c.width && n < sinir; x += adim) {
    const i = (y * c.width + x) * 4; if (d[i + 3] < 200) continue; if (R() < 0.35) continue;
    const renk = '#' + [d[i], d[i + 1], d[i + 2]].map(v => v.toString(16).padStart(2, '0')).join('');
    const a = Math.atan2(y - s.oy + 6, x - s.ox), hiz = RA(10, 45) * (h.boss ? 1.8 : 1);
    parcacik(x0 + x, y0 + y, Math.cos(a) * hiz * 0.6 + RA(-8, 8), -RA(15, 50) * (h.boss ? 1.5 : 1), RA(0.5, 1.1) * (h.boss ? 1.6 : 1), renk, adim, -20); n++
  }
  h.dagildi = true; h.olumT = 99;
  sokHalkasi(h.x, h.y, 2, 18 + h.r, '#ffffff', 0.35, 2); anlikIsik(h.x, h.y - 6, 30, '#ffe0b0', 0.25);
} }
{ const _f = varlikCiz; varlikCiz = function (g, v) { if (v.olu && v.dagildi) return; return _f(g, v) } }

// patlamalar ve alan tetiklenmesi: şok halkası + ışık + yanık
{ const _f = alanPatlamaEfekt; alanPatlamaEfekt = function (a) {
  _f(a);
  if (a.tip === 'daire' || a.tip === 'halka') { sokHalkasi(a.x, a.y, a.tip === 'halka' ? a.r2 : 4, a.r * 1.05, a.renk || (a.dost ? '#ffe08a' : '#ff6a3a'), 0.4, 3); anlikIsik(a.x, a.y, Math.min(90, a.r * 1.4), a.renk || '#ff8a3a', 0.35); if (a.tur === 'ates' || a.meteor) zeminLekesi(a.x, a.y, Math.min(40, a.r * 0.8), '#1a0c06', 5) }
  if (a.tip === 'koni') sokHalkasi(a.x, a.y, 6, a.r, a.renk || '#ff6a3a', 0.3, 2);
  if (a.r > 30 || a.tip === 'cizgi') sarsinti(a.dost ? 2 : 3);
} }
{ const _f = patlamaEfekt; patlamaEfekt = function (x, y, renk, n) { _f(x, y, renk, n); if (n >= 10) { sokHalkasi(x, y + 6, 2, 6 + n * 0.6, renk, 0.3, 2); anlikIsik(x, y, 14 + n, renk, 0.25) } } }
{ const _f = alevDalgasi; alevDalgasi = function (x, y) { _f(x, y); sokHalkasi(x, y, 4, 44, '#ffb040', 0.35, 4); sokHalkasi(x, y, 2, 30, '#ff5a1a', 0.45, 2); anlikIsik(x, y, 70, '#ff8a2a', 0.4); zeminLekesi(x, y, 30, '#1a0c06', 4) } }
{ const _f = girdapEfekt; girdapEfekt = function (o) { _f(o); for (let k = 0; k < 3; k++) setTimeout(() => { if (!W.oyuncu.olu) { savurusIzi(o, (k * 2.1) % 6.283, '#e8e8ff', true); W.izler[W.izler.length - 1].r = 30; W.izler[W.izler.length - 1].yon = 1 } }, k * 110); sokHalkasi(o.x, o.y, 6, 36, '#d8d8f0', 0.35, 2) } }
{ const _f = isinlanmaEfekt; isinlanmaEfekt = function (x0, y0, x1, y1) { _f(x0, y0, x1, y1); const o = W.oyuncu; if (o && mesafe2(o.x, o.y, x0, y0) < 4) { const s = varlikSprite(o); W.hayaletler.push({ x: x0, y: y0, s, t: 0, omur: 0.5, renk: '#c8a0ff' }) } sokHalkasi(x0, y0, 2, 18, '#c8a0ff', 0.3, 2); sokHalkasi(x1, y1, 18, 2, '#e8d0ff', 0.3, 2); anlikIsik(x1, y1 - 8, 40, '#c8a0ff', 0.3) } }
{ const _f = hukumEfekt; hukumEfekt = function (h, n) { _f(h, n); sokHalkasi(h.x, h.y, 4, 22 + n * 6, '#fff6c0', 0.45, 3); anlikIsik(h.x, h.y - 20, 50 + n * 10, '#ffe08a', 0.45); zeminLekesi(h.x, h.y, 14 + n * 2, '#fff0b0', 2.5); if (n >= 3) vurusDurmasi(0.06) } }
{ const _f = kutsalEfekt; kutsalEfekt = function (h) { _f(h); anlikIsik(h.x, h.y - 10, 26, '#ffe08a', 0.25) } }
{ const _f = sifaEfekt; sifaEfekt = function (o, renk) { _f(o, renk); sokHalkasi(o.x, o.y, 2, 22, renk, 0.5, 2); anlikIsik(o.x, o.y - 8, 40, renk, 0.4); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; parcacik(o.x + Math.cos(a) * 10, o.y - 2 + Math.sin(a) * 6, -Math.sin(a) * 12, -30 - i * 2, 0.9, i % 2 ? '#ffffff' : renk, 1, -10, 'parilti') } } }
{ const _f = halkaEfekt; halkaEfekt = function (o, renk) { _f(o, renk); sokHalkasi(o.x, o.y, 4, 28, renk, 0.45, 3); anlikIsik(o.x, o.y - 8, 44, renk, 0.4) } }
{ const _f = efektSeviye; efektSeviye = function (o) { _f(o); for (let k = 0; k < 3; k++) sokHalkasi(o.x, o.y, 2, 30 + k * 14, '#ffe08a', 0.6 + k * 0.15, 3); anlikIsik(o.x, o.y - 20, 110, '#fff0b0', 1.2); W.isikSutunu = { x: o.x, y: o.y, t: 0 } } }
{ const _f = tozBulutu; tozBulutu = function (x, y, n) { _f(x, y, n); if (n == null) sokHalkasi(x, y, 2, 12, '#d8c8a8', 0.25, 1) } }
// meteor düşerken gölge büyür (alanCiz içindeki meteor çizimine ek olarak)
// hücum bitişinde çarpma halkası
{ const _f = hucumIzi; hucumIzi = function (o) { _f(o); anlikIsik(o.x, o.y - 8, 30, '#ffd8a0', 0.3) } }

// büyü okurken: düşman ağır saldırı hazırlıyorsa kızıl nabız; oyuncu büyüsünde ellerde ışık
{ const _f = varlikCiz; varlikCiz = function (g, v) {
  if (v.geri && v.geri.t > 0 && !v.olu) { const f = v.geri.t / 0.1; v._ox = v.x; v._oy = v.y; v.x += v.geri.dx * f; v.y += v.geri.dy * f }
  const r = _f(g, v);
  if (v._ox != null) { v.x = v._ox; v.y = v._oy; v._ox = null }
  if (!v.olu && v.cast && v.dusman && !v.cast.kesilebilir) { const s = varlikSprite(v); g.globalAlpha = 0.25 + 0.25 * Math.sin(W.zaman * 18); g.drawImage(renkliSprite(s, '#ff2a10'), ekranX(v.x) - s.ox, ekranY(v.y) - s.oy - (v.gorunum.gen === 'ruh' || v.gorunum.gen === 'kus' ? 4 : 0)); g.globalAlpha = 1 }
  if (!v.olu && v.cast && v.cast.tur && v.cast.kesilebilir) { const c = TUR_RENK[v.cast.tur] || '#ffffff', p = 1 - v.cast.kalan / v.cast.toplam; anlikIsikTek(v, c, 10 + p * 14) }
  return r
} }
function anlikIsikTek(v, renk, r) { if (!W._buyuIsik) W._buyuIsik = []; W._buyuIsik.push([v.x, v.y - 12, r, renk]) }

// ölen düşmandan altın ve ganimet uçuşu
{ const _f = ganimetDus; ganimetDus = function (h) {
  const a0 = G.altin, e0 = G.canta.length; _f(h);
  const n = Math.min(10, Math.ceil((G.altin - a0) / 2));
  for (let i = 0; i < n; i++) W.ucanlar.push({ tur: 'altin', x: h.x, y: h.y - 4, z: 2, vx: RA(-50, 50), vy: RA(-40, 10), vz: RA(60, 120), t: RA(0, 0.1), tohum: i });
  if (G.canta.length > e0) { const e = G.canta[G.canta.length - 1]; W.ucanlar.push({ tur: 'esya', renk: NADIR[e.nadir].renk, x: h.x, y: h.y - 4, z: 2, vx: 0, vy: -20, vz: 120, t: -0.5, tohum: 7 }); anlikIsik(h.x, h.y - 10, 40, NADIR[e.nadir].renk, 1.2); W.ganimetSutunu = { x: h.x, y: h.y, renk: NADIR[e.nadir].renk, t: 0 } }
} }

// boss girişi: sinema şeritleri, ağır çekim, isim kartı
{ const _f = bossBasla; bossBasla = function (e) {
  const r = _f(e);
  W.sinema = { t: 0, omur: 2.6, ad: e.ad, unvan: BOSS_UNVAN[e.def.id] || '' }; W.yavas = 0.9;
  sokHalkasi(e.x, e.y, 6, 70, '#ff6a3a', 0.7, 4); anlikIsik(e.x, e.y - 20, 120, '#ff8a3a', 1);
  return r
} }
const BOSS_UNVAN = { grell: 'Değirmenin Altındaki Sürünün Efendisi', vessa: 'İkinci Mührü Saran', demir: 'Üçüncü Mührün Dövülmüş Bekçisi', ysolde: 'Batık Tapınağın Son Rahibesi', malakar: 'Kül Tarikatı\'nın Peygamberi' };
// boss evre geçişinde sarsıntı ve flaş
{ const _f = bossYell; bossYell = function (e, m) { _f(e, m); if (e.bs && e.bs._faz !== e.bs.faz) { if (e.bs._faz) { W.flashEkran = { renk: '255,120,60', t: 0.25 }; sarsinti(5); sokHalkasi(e.x, e.y, 10, 90, '#ff6a3a', 0.8, 4) } e.bs._faz = e.bs.faz } } }

// ------------------------------------------------------------
// ÜST KATMAN EKLERİ: ışık sütunları (seviye, ganimet) ve boss kartı
// ------------------------------------------------------------
function efektUstKatman(g, sx, sy, dpr) {
  const k = KAM.olcek * dpr;
  for (const ad of ['isikSutunu', 'ganimetSutunu']) {
    const s = W[ad]; if (!s) continue; s.t += W.dt; const om = ad === 'isikSutunu' ? 1.4 : 1.6; if (s.t > om) { W[ad] = null; continue }
    const p = s.t / om, a = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8, x = sx(s.x), y = sy(s.y), w = (ad === 'isikSutunu' ? 16 : 7) * k * (1 - p * 0.5);
    const gr = g.createLinearGradient(0, y - 120 * k, 0, y); const c = s.renk || '#fff0b0';
    gr.addColorStop(0, c + '00'); gr.addColorStop(1, c + Math.round(a * 140).toString(16).padStart(2, '0'));
    g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(x - w / 2, y - 120 * k, w, 120 * k); g.globalCompositeOperation = 'source-over';
  }
  const s = W.sinema;
  if (s) {
    const p = s.t / s.omur, a = p < 0.2 ? p / 0.2 : p > 0.75 ? Math.max(0, (1 - p) / 0.25) : 1;
    const W2 = UST.width, y = UST.height * 0.2;
    g.globalAlpha = a; g.textAlign = 'center';
    g.font = `700 ${Math.min(46, W2 / dpr / 14) * dpr}px "Cinzel",serif`; g.lineWidth = 5 * dpr; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText(s.ad, W2 / 2, y); g.fillStyle = '#ffb48a'; g.fillText(s.ad, W2 / 2, y);
    g.font = `600 ${15 * dpr}px "Alegreya Sans",sans-serif`; g.lineWidth = 4 * dpr; g.strokeText(s.unvan, W2 / 2, y + 26 * dpr); g.fillStyle = '#f0e0c8'; g.fillText(s.unvan, W2 / 2, y + 26 * dpr);
    g.fillStyle = '#ff8a5a'; g.fillRect(W2 / 2 - 120 * dpr * a, y + 38 * dpr, 240 * dpr * a, 1.5 * dpr);
    g.globalAlpha = 1;
  }
}
