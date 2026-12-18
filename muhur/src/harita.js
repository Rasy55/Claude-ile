// ============================================================
// harita.js — bölge ve zindan haritalarını üretir.
// Bölgeler: gürültüyle arazi, ormanlar, göller; veri dosyasındaki
// ilgi noktaları (köy, kamp, zindan girişi) arasında yollar açılır.
// Zindanlar: oda zinciri, koridorlar, 3/4 duvarlar, meşaleler, boss odası.
// ============================================================

// Hızlı piksel tamponu: zemin önceden çizilirken binlerce fillRect yerine diziye yazar
const _renkOnbellek = new Map();
function renkU32(c) {
  let v = _renkOnbellek.get(c); if (v !== undefined) return v;
  let r, g, b, a = 255;
  if (c[0] === '#') { [r, g, b] = hex2rgb(c) } else { const m = c.match(/[\d.]+/g); r = +m[0]; g = +m[1]; b = +m[2]; a = m[3] != null ? Math.round(+m[3] * 255) : 255 }
  v = { u: ((a << 24) | (b << 16) | (g << 8) | r) >>> 0, r, g, b, a };
  _renkOnbellek.set(c, v); return v
}
function PikselTampon(w, h) { this.w = w; this.h = h; this.d = new Uint32Array(w * h); this._c = null }
Object.defineProperty(PikselTampon.prototype, 'fillStyle', { set(c) { this._c = renkU32(c) } });
PikselTampon.prototype.fillRect = function (x, y, w, h) {
  const c = this._c; x |= 0; y |= 0; w |= 0; h |= 0;
  const x1 = Math.min(this.w, x + w), y1 = Math.min(this.h, y + h); x = Math.max(0, x); y = Math.max(0, y);
  if (c.a === 255) { for (let j = y; j < y1; j++) this.d.fill(c.u, j * this.w + x, j * this.w + x1); return }
  const al = c.a / 255;
  for (let j = y; j < y1; j++) for (let i = x; i < x1; i++) {
    const k = j * this.w + i, o = this.d[k], r = o & 255, g = (o >> 8) & 255, b = (o >> 16) & 255;
    this.d[k] = ((255 << 24) | (Math.round(b + (c.b - b) * al) << 16) | (Math.round(g + (c.g - g) * al) << 8) | Math.round(r + (c.r - r) * al)) >>> 0
  }
};
function tamponTuvale(tp) { const c = tuval(tp.w, tp.h), g = c.getContext('2d'), im = g.createImageData(tp.w, tp.h); new Uint32Array(im.data.buffer).set(tp.d); g.putImageData(im, 0, 0); return c }

// ------------------------------------------------------------
// HARİTA NESNESİ
// ------------------------------------------------------------
function haritaYap(id, w, h, tema, tip) {
  const H = {
    id, w, h, tema, tip, karolar: new Uint8Array(w * h), kati: new Uint8Array(w * h), nesneler: [], poi: {}, dogurucular: [], npcler: [], etkilesimler: [], isiklar: [], gecisler: [],
    karo(tx, ty) { if (tx < 0 || ty < 0 || tx >= w || ty >= h) return K.BOS; return this.karolar[ty * w + tx] },
    set(tx, ty, v) { if (tx < 0 || ty < 0 || tx >= w || ty >= h) return; this.karolar[ty * w + tx] = v },
    katiMi(tx, ty) { if (tx < 0 || ty < 0 || tx >= w || ty >= h) return true; return this.kati[ty * w + tx] === 1 || KARO_ENGEL.has(this.karolar[ty * w + tx]) },
    nesneKoy(tur, tx, ty, o) { const n = Object.assign({ tur, x: (tx + 0.5) * T, y: (ty + 1) * T - 1, v: RI(0, 7) }, o || {}); this.nesneler.push(n); if (n.kati !== false && NESNE_KATI[tur]) { for (const [dx, dy] of NESNE_KATI[tur]) this.kati[(ty + dy) * w + (tx + dx)] = 1 } return n }
  };
  return H
}
// nesnelerin kapladığı karolar (dibi)
const NESNE_KATI = { agac: [[0, 0]], kaya: [[0, 0]], ev: [[-1, 0], [0, 0], [1, 0], [-1, -1], [0, -1], [1, -1]], kuyu: [[0, 0]], cadir: [[0, 0], [-1, 0]], sutun: [[0, 0]], varil: [[0, 0]], sandik: [[0, 0]], tas_dikili: [[0, 0]], mezar: [[0, 0]], giris: [[-1, 0], [1, 0]], sunak: [[0, 0]], cit: [[0, 0]], kristal: [[0, 0]] };

function yolAc(H, ax, ay, bx, by, gen, tohum) {
  // eğri yol: orta noktayı kaydırarak iki parça
  const mx = (ax + bx) / 2 + (hsh(ax, by, tohum) - 0.5) * Math.abs(by - ay) * 0.5, my = (ay + by) / 2 + (hsh(bx, ay, tohum) - 0.5) * Math.abs(bx - ax) * 0.5;
  const nokta = [];
  for (let t = 0; t <= 1; t += 0.01) { const u = 1 - t; nokta.push([u * u * ax + 2 * u * t * mx + t * t * bx, u * u * ay + 2 * u * t * my + t * t * by]) }
  for (const [x, y] of nokta) for (let dy = -gen; dy <= gen; dy++) for (let dx = -gen; dx <= gen; dx++) {
    if (dx * dx + dy * dy > gen * gen + 0.5) continue;
    const tx = Math.round(x + dx), ty = Math.round(y + dy); if (tx < 1 || ty < 1 || tx >= H.w - 1 || ty >= H.h - 1) continue;
    const k = H.karo(tx, ty);
    H.set(tx, ty, k === K.SU || k === K.KOPRU ? K.KOPRU : K.YOL); H.kati[ty * H.w + tx] = 0;
  }
}

// ------------------------------------------------------------
// BÖLGE ÜRET
// ------------------------------------------------------------
function bolgeUret(b) {
  const tohum = b.id * 1013 + 7;
  const H = haritaYap('b' + b.id, b.w, b.h, b.tema, 'acik');
  H.muzik = b.tema; H.bolge = b; H.ad = b.ad;
  const tm = TEMA[b.tema];
  // 1) zemin ve göller
  for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) {
    const n = yumusakGurultu(x, y, tohum, 7), su = yumusakGurultu(x, y, tohum + 3, 13);
    let k = n > 0.55 ? K.ZEMIN2 : K.ZEMIN;
    if (su > (b.su || 0.76)) k = K.SU; else if (su > (b.su || 0.76) - 0.035) k = K.KIYI;
    H.set(x, y, k)
  }
  // nehirler
  for (const nh of (b.nehirler || [])) for (let i = 0; i < nh.length - 1; i++) {
    const [ax, ay] = nh[i], [bx, by] = nh[i + 1], n = 60;
    for (let s = 0; s <= n; s++) { const x = ax + (bx - ax) * s / n, y = ay + (by - ay) * s / n + Math.sin(s * 0.3 + i) * 1.2; for (let dy = -2; dy <= 2; dy++) for (let dx = -1; dx <= 1; dx++) { const tx = Math.round(x + dx), ty = Math.round(y + dy); if (H.karo(tx, ty) !== K.BOS) H.set(tx, ty, Math.abs(dy) === 2 && H.karo(tx, ty) !== K.SU ? K.KIYI : K.SU) } }
  }
  // 2) ağaçlar ve kayalar (engel)
  const kenarK = 3;
  for (let y = 1; y < b.h - 1; y++) for (let x = 1; x < b.w - 1; x++) {
    const k = H.karo(x, y); if (k === K.SU) continue;
    const orman = yumusakGurultu(x, y, tohum + 9, 9), kenarMi = x < kenarK || y < kenarK + 1 || x >= b.w - kenarK || y >= b.h - kenarK;
    const r = hsh(x, y, tohum);
    if (kenarMi ? r < 0.75 : (orman > (b.orman || 0.6) ? r < 0.5 : r < (b.serpik || 0.025))) { if (k !== K.KIYI) H.nesneKoy('agac', x, y, { v: Math.floor(r * 97) }) }
    else if (r > 0.985) H.nesneKoy('kaya', x, y)
    else if (r > 0.965 && k !== K.KIYI) H.nesneKoy('cali', x, y, { kati: false })
    else if (r > 0.86 && k !== K.KIYI && b.tema !== 'kul') H.nesneler.push({ tur: 'ot', x: (x + 0.5) * T, y: (y + 1) * T - 1, v: Math.floor(r * 1000) % 7, dx: Math.round((hsh(x, y, 5) - 0.5) * 10) }) // R() tüketmez: harita tohumu aynı kalır
  }
  for (let x = 0; x < b.w; x++) { H.kati[x] = 1; H.kati[(b.h - 1) * b.w + x] = 1 } for (let y = 0; y < b.h; y++) { H.kati[y * b.w] = 1; H.kati[y * b.w + b.w - 1] = 1 }
  // 3) ilgi noktaları: temizle
  const temizle = (cx, cy, r) => { for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { if ((x - cx) ** 2 + (y - cy) ** 2 > r * r) continue; if (x < 1 || y < 1 || x >= b.w - 1 || y >= b.h - 1) continue; H.kati[y * b.w + x] = 0; const k = H.karo(x, y); if (k === K.SU || k === K.KIYI) H.set(x, y, K.ZEMIN) } H.nesneler = H.nesneler.filter(n => { const tx = Math.floor(n.x / T), ty = Math.floor(n.y / T); return (tx - cx) ** 2 + (ty - cy) ** 2 > r * r }) };
  for (const ad in b.poi) { const p = b.poi[ad]; temizle(p.x, p.y, p.r || 6); H.poi[ad] = { x: (p.x + 0.5) * T, y: (p.y + 0.5) * T, ad: p.ad, r: (p.r || 6) * T, gizli: p.gizli } }
  // 4) yollar
  for (const [a, c] of b.yollar) { const p = b.poi[a], q = b.poi[c]; yolAc(H, p.x, p.y, q.x, q.y, 1, tohum + p.x) }
  // yol üzerindeki nesneleri kaldır
  H.nesneler = H.nesneler.filter(n => { const tx = Math.floor(n.x / T), ty = Math.floor(n.y / T); const k = H.karo(tx, ty); if (k === K.YOL || k === K.KOPRU) { H.kati[ty * b.w + tx] = 0; return false } return true });
  // 5) köy / yerleşim
  for (const ad in b.poi) {
    const p = b.poi[ad];
    if (p.koy) koyKur(H, p, b);
    if (p.giris) { const n = H.nesneKoy('giris', p.x, p.y - 1); H.etkilesimler.push({ x: n.x, y: n.y + 4, ad: 'Zindana gir: ' + ZINDAN[p.giris].ad, tip: 'zindanGir', zindan: p.giris, ikon: 'dungeon-gate' }) }
    if (p.cikis) { H.gecisler.push({ x: (p.x + 0.5) * T, y: (p.y + 0.5) * T, r: 2.2 * T, hedef: p.cikis, varis: p.varis }) }
    if (p.dekor) for (const [tur, sayi] of p.dekor) for (let i = 0; i < sayi; i++) { const a = hsh(i, p.x, 3) * 6.283, r = 1.5 + hsh(i, p.y, 4) * ((p.r || 6) - 2.5); const x = Math.round(p.x + Math.cos(a) * r), y = Math.round(p.y + Math.sin(a) * r); if (!H.katiMi(x, y) && H.karo(x, y) !== K.YOL) H.nesneKoy(tur, x, y, { kati: tur !== 'kemik' && tur !== 'mantar' && tur !== 'ates' && tur !== 'ag' }) }
  }
  // 6) kamplar → doğurucular
  for (const kp of b.kamplar) {
    const p = b.poi[kp.poi];
    for (let i = 0; i < kp.sayi; i++) {
      let x, y, dene = 0;
      do { const a = R() * 6.283, r = R() * ((p.r || 6) - 1.2); x = (p.x + 0.5 + Math.cos(a) * r) * T; y = (p.y + 0.5 + Math.sin(a) * r) * T; dene++ } while (engelMiH(H, x, y, 5) && dene < 30);
      H.dogurucular.push({ x, y, dusman: kp.dusman, lvl: kp.lvl, seckin: kp.seckin, sure: kp.seckin ? 120 : 50, kosul: kp.kosul, tekSefer: kp.tekSefer });
    }
  }
  // 7) serbest dolaşanlar (yollar dışında açık alanlara)
  for (const sd of (b.serbest || [])) for (let i = 0; i < sd.sayi; i++) {
    let x, y, dene = 0, ok = false;
    do { x = RI(6, b.w - 7); y = RI(6, b.h - 7); dene++; ok = !H.katiMi(x, y) && H.karo(x, y) !== K.YOL && !Object.values(b.poi).some(p => (p.koy || p.guvenli) && (p.x - x) ** 2 + (p.y - y) ** 2 < (p.r + 6) ** 2) && (!sd.bolge || (x >= sd.bolge[0] && x <= sd.bolge[2] && y >= sd.bolge[1] && y <= sd.bolge[3])) } while (!ok && dene < 60);
    if (ok) H.dogurucular.push({ x: (x + 0.5) * T, y: (y + 0.5) * T, dusman: sd.dusman, lvl: sd.lvl, sure: 80 });
  }
  // 8) görev nesneleri
  for (const gn of (b.gorevNesneleri || [])) {
    const p = b.poi[gn.poi];
    for (let i = 0; i < (gn.sayi || 1); i++) {
      const a = (i / (gn.sayi || 1)) * 6.283 + hsh(i, p.x, 9), r = gn.r != null ? gn.r : 2.5;
      const tx = Math.round(p.x + Math.cos(a) * r), ty = Math.round(p.y + Math.sin(a) * r);
      H.kati[ty * b.w + tx] = 0;
      const n = H.nesneKoy(gn.tur, tx, ty, { kati: false, v: gn.v || 0 });
      H.etkilesimler.push({ x: n.x, y: n.y, ad: gn.ad, tip: 'gorev', gorevNesne: gn.id, nesne: n, gorev: gn.gorev, sure: gn.sure || 1.2, sonra: gn.sonra });
    }
  }
  // 9) NPC'ler
  for (const npc of NPC_LISTE.filter(n => n.bolge === b.id)) { const p = b.poi[npc.poi]; H.npcler.push({ def: npc, x: (p.x + 0.5 + (npc.dx || 0)) * T, y: (p.y + 0.5 + (npc.dy || 0)) * T }) }
  // diriliş: köyün merkezi
  const kp = Object.values(b.poi).find(p => p.koy) || Object.values(b.poi)[0];
  H.dirilisNoktasi = { x: (kp.x + 0.5) * T, y: (kp.y + 2.5) * T };
  return H
}
function koyKur(H, p, b) {
  const evler = p.evler || 4;
  for (let i = 0; i < evler; i++) {
    const a = (i / evler) * 6.283 + 0.4, r = (p.r || 9) - 3.5;
    const tx = Math.round(p.x + Math.cos(a) * r), ty = Math.round(p.y + Math.sin(a) * r * 0.8);
    H.nesneKoy(b.tema === 'cayir' || b.tema === 'tepe' ? 'ev' : 'cadir', tx, ty, { v: i });
  }
  H.nesneKoy('kuyu', p.x - 2, p.y - 1);
  const at = H.nesneKoy('ates', p.x + 2, p.y + 2, { kati: false, anim: true }); H.isiklar.push({ x: at.x, y: at.y - 6, r: 70, renk: '#ffb060', titre: true });
  H.nesneKoy('tabela', p.x + 3, p.y - 2, { kati: false });
  // çit halkası (bir kısmı)
  const R0 = (p.r || 9) - 0.5;
  for (let a = 0; a < 6.283; a += 0.19) { if (Math.sin(a * 3 + p.x) > 0.6) continue; const tx = Math.round(p.x + Math.cos(a) * R0), ty = Math.round(p.y + Math.sin(a) * R0 * 0.85); if (!H.katiMi(tx, ty) && H.karo(tx, ty) !== K.YOL && H.karo(tx, ty) !== K.KOPRU) H.nesneKoy('cit', tx, ty) }
  for (let i = 0; i < 3; i++) H.nesneKoy(RS(['varil', 'sandik', 'cuval']), p.x - 4 + i * 4, p.y + 4, { kati: false });
}
// engelMi'nin harita parametreli hali (üretim sırasında W.harita henüz yok)
function engelMiH(H, x, y, r) { for (const [dx, dy] of [[-r, 0], [r, 0], [0, -r], [0, r], [0, 0]]) if (H.katiMi(Math.floor((x + dx) / T), Math.floor((y + dy) / T))) return true; return false }

// ------------------------------------------------------------
// ZİNDAN ÜRET
// ------------------------------------------------------------
function zindanUret(z) {
  const tm = TEMA[z.tema];
  // odaları soldan sağa diz, dikeyde kaydır
  let x = 3, ys = []; const odalar = [];
  const H0 = 46;
  for (let i = 0; i < z.odalar.length; i++) {
    const od = z.odalar[i]; const y = Math.round((H0 - od.h) / 2 + (i % 2 ? -1 : 1) * (i === z.odalar.length - 1 ? 0 : RI(3, 8)));
    odalar.push({ x, y: Math.max(3, y), w: od.w, h: od.h, def: od }); x += od.w + RI(5, 8);
  }
  const W0 = x + 2, H1 = H0 + 4;
  const H = haritaYap('z' + z.id, W0, H1, z.tema, 'zindan'); H.zindan = z; H.muzik = 'zindan'; H.ad = z.ad;
  H.odalar = odalar; H.karanlik = tm.karanlik;
  const zem = (tx, ty) => H.set(tx, ty, hsh(tx >> 1, ty >> 1, z.id) < 0.3 ? K.TAS2 : K.TAS);
  for (const o of odalar) for (let ty = o.y; ty < o.y + o.h; ty++) for (let tx = o.x; tx < o.x + o.w; tx++) zem(tx, ty);
  // koridorlar
  const koridorlar = [];
  for (let i = 0; i < odalar.length - 1; i++) {
    const a = odalar[i], c = odalar[i + 1];
    const ay = a.y + (a.h >> 1), cy = c.y + (c.h >> 1), mx = a.x + a.w + ((c.x - a.x - a.w) >> 1);
    for (let tx = a.x + a.w - 1; tx <= mx; tx++) for (let d = -1; d <= 1; d++) zem(tx, ay + d);
    for (let ty = Math.min(ay, cy) - 1; ty <= Math.max(ay, cy) + 1; ty++) for (let d = -1; d <= 1; d++) zem(mx + d, ty);
    for (let tx = mx; tx <= c.x; tx++) for (let d = -1; d <= 1; d++) zem(tx, cy + d);
    koridorlar.push({ x: c.x, y: cy });
  }
  // duvarlar: zemine komşu boşluklar duvar olur; zeminin üstünde iki sıra (3/4 görünüş)
  for (let ty = 0; ty < H1; ty++) for (let tx = 0; tx < W0; tx++) {
    if (H.karo(tx, ty) !== K.BOS) continue;
    let duvar = false;
    for (let dy = -1; dy <= 2 && !duvar; dy++) for (let dx = -1; dx <= 1; dx++) { const k = H.karo(tx + dx, ty + dy); if (k === K.TAS || k === K.TAS2) { duvar = true; break } }
    if (duvar) H.set(tx, ty, K.DUVAR);
  }
  // dekor ve tehlikeler
  odalar.forEach((o, i) => {
    const son = i === odalar.length - 1;
    // meşaleler üst duvarda
    for (let tx = o.x + 2; tx < o.x + o.w - 1; tx += son ? 4 : 5) { const ty = o.y - 1; if (H.karo(tx, ty) === K.DUVAR) { const n = H.nesneKoy('mesale', tx, ty, { kati: false, anim: true, duvarda: true }); H.isiklar.push({ x: n.x, y: n.y - 4, r: 64, renk: tm.isik, titre: true }) } }
    if (o.w >= 12 && o.h >= 9 && !son) for (const [px, py] of [[3, 2], [o.w - 4, 2], [3, o.h - 3], [o.w - 4, o.h - 3]]) if (hsh(o.x, px, py) < 0.7) H.nesneKoy('sutun', o.x + px, o.y + py);
    if (son) { for (const [px, py] of [[3, 3], [o.w - 4, 3], [3, o.h - 3], [o.w - 4, o.h - 3]]) H.nesneKoy('sutun', o.x + px, o.y + py) }
    for (let k = 0; k < 4; k++) { const tx = o.x + 1 + RI(0, o.w - 3), ty = o.y + 1 + RI(0, o.h - 3); if (!H.katiMi(tx, ty)) H.nesneKoy(RS(z.dekor || ['kemik', 'varil']), tx, ty, { kati: false }) }
    if (tm.lav && !son && i > 0) { const cx = o.x + (o.w >> 1) + RI(-2, 2), cy = o.y + (o.h >> 1) + RI(-1, 1); for (let dy = -1; dy <= 1; dy++) for (let dx = -2; dx <= 1; dx++) if (hsh(dx, dy, i) < 0.8) H.set(cx + dx, cy + dy, K.LAV) }
    if (tm.su && !son && i > 0) { const cx = o.x + 2, cy = o.y + o.h - 3; for (let dy = 0; dy <= 1; dy++) for (let dx = 0; dx <= 3; dx++) H.set(cx + dx, cy + dy, K.SU) }
    if (tm.ag) for (let k = 0; k < 2; k++) H.nesneKoy('ag', o.x + 1 + RI(0, o.w - 3), o.y + 1 + RI(0, o.h - 3), { kati: false, zemin: true });
    // düşman paketleri
    if (o.def.paket) for (const [id, n, sec] of o.def.paket) for (let j = 0; j < n; j++) {
      let px, py, dene = 0; do { px = (o.x + 2 + R() * (o.w - 4)) * T; py = (o.y + 2 + R() * (o.h - 4)) * T; dene++ } while (engelMiH(H, px, py, 6) && dene < 40);
      H.dogurucular.push({ x: px, y: py, dusman: id, lvl: [z.lvl - 1, z.lvl], seckin: sec, tekSefer: true });
    }
  });
  // giriş (çıkış merdiveni) ilk odada
  const ilk = odalar[0];
  const cik = H.nesneKoy('giris', ilk.x + 2, ilk.y + 2, { kati: false });
  H.etkilesimler.push({ x: cik.x, y: cik.y + 2, ad: 'Zindandan çık', tip: 'zindanCik', ikon: 'exit-door' });
  H.dirilisNoktasi = { x: (ilk.x + 3.5) * T, y: (ilk.y + 4) * T };
  // boss odası
  const bo = odalar[odalar.length - 1]; H.bossOda = bo;
  const kp = koridorlar[koridorlar.length - 1];
  H.kapi = { karolar: [[kp.x - 1, kp.y - 1], [kp.x - 1, kp.y], [kp.x - 1, kp.y + 1]], kapali: false, x: (kp.x - 0.5) * T, y: (kp.y + 1) * T };
  const bx = (bo.x + bo.w / 2) * T, by = (bo.y + bo.h / 2) * T;
  H.bossDogurucu = { x: bx, y: by - 8, dusman: z.boss, lvl: [z.lvl, z.lvl], tekSefer: true, boss: true, kosul: () => !G.olenBoss[DUSMAN[z.boss].id] };
  H.dogurucular.push(H.bossDogurucu);
  // mühür sunağı boss odasının üst kısmında
  const sn = H.nesneKoy('sunak', bo.x + (bo.w >> 1), bo.y + 1, { v: z.id === 5 ? 1 : 0 });
  H.isiklar.push({ x: sn.x, y: sn.y - 8, r: 54, renk: z.id === 5 ? '#ff5a30' : '#7ae0ff', titre: false });
  H.etkilesimler.push({ x: sn.x, y: sn.y + 2, ad: 'Mühür Sunağı', tip: 'gorev', gorevNesne: 'muhur' + z.id, kosul: () => !!G.olenBoss[DUSMAN[z.boss].id], sure: 2.5, gorunur: true });
  return H
}

// ------------------------------------------------------------
// ZEMİN ÖNCEDEN ÇİZİM
// ------------------------------------------------------------
function zeminCiz(H) {
  const tp = new PikselTampon(H.w * T, H.h * T);
  for (let ty = 0; ty < H.h; ty++) for (let tx = 0; tx < H.w; tx++) {
    const k = H.karo(tx, ty);
    if (H.tip === 'zindan') zindanKaroCiz(tp, H.tema, k, tx, ty, H); else zeminKaroCiz(tp, H.tema, k, tx, ty, H);
  }
  H.zeminTuval = tamponTuvale(tp);
  // yere yapışık nesneler (ağ) zemine basılır
  const g = H.zeminTuval.getContext('2d');
  for (const n of H.nesneler) if (n.zemin) { const s = nesneSprite(n.tur, H.tema, n.v); g.drawImage(s.c, Math.round(n.x - s.ox), Math.round(n.y - s.oy)) }
  H.nesneler = H.nesneler.filter(n => !n.zemin);
  // küçük harita
  const m = tuval(H.w, H.h), mg = m.getContext('2d'), im = mg.createImageData(H.w, H.h), d = new Uint32Array(im.data.buffer);
  for (let ty = 0; ty < H.h; ty++) for (let tx = 0; tx < H.w; tx++) { d[ty * H.w + tx] = tp.d[(ty * T + 8) * tp.w + tx * T + 8] }
  mg.putImageData(im, 0, 0);
  mg.fillStyle = 'rgba(20,40,20,0.55)'; for (const n of H.nesneler) if (n.tur === 'agac') mg.fillRect(Math.floor(n.x / T), Math.floor(n.y / T) - 1, 1, 1);
  mg.fillStyle = '#d8c8a0'; for (const n of H.nesneler) if (n.tur === 'ev' || n.tur === 'cadir') mg.fillRect(Math.floor(n.x / T) - 1, Math.floor(n.y / T) - 1, 3, 2);
  H.miniTuval = m;
}
