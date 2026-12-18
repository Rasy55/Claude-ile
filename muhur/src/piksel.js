// ============================================================
// piksel.js — Bütün görseller kodla, piksel piksel üretilir.
// Karakterler, yaratıklar, zemin karoları ve nesneler burada
// küçük tuvallere çizilir ve önbelleğe alınır.
// ============================================================
const T = 16; // karo boyu (piksel)

function tuval(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }
function hex2rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255] }
function rgb2hex(r, g, b) { return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('') }
// tonla: f<0 karartır, f>0 açar; hafif renk kaydırmayla (gölge maviye, ışık sarıya kayar)
function ton(h, f) {
  const [r, g, b] = hex2rgb(h);
  if (f < 0) { const k = 1 + f; return rgb2hex(r * k * 0.97, g * k * 0.98, b * k + 8 * -f) }
  return rgb2hex(r + (255 - r) * f + 6 * f, g + (255 - g) * f, b + (255 - b) * f * 0.85)
}
function karis(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t) }
// konuma bağlı sabit gürültü (0..1)
function hsh(x, y, s) { let h = (x * 374761393 + y * 668265263 + (s || 0) * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296 }
function yumusakGurultu(x, y, s, olc) {
  const fx = x / olc, fy = y / olc, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
  const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
  const a = hsh(x0, y0, s), b = hsh(x0 + 1, y0, s), c = hsh(x0, y0 + 1, s), d = hsh(x0 + 1, y0 + 1, s);
  return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy
}

// --- piksel boyama yardımcıları ---
function P(g, x, y, c, w, h) { if (!c) return; g.fillStyle = c; g.fillRect(x | 0, y | 0, w || 1, h || 1) }
function cizgiP(g, x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy, n = 0;
  while (n++ < 200) { P(g, x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx } if (e2 <= dx) { e += dx; y0 += sy } }
}
function elips(g, cx, cy, rx, ry, c) { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.01)))); P(g, cx - w, cy + y, c, w * 2 + 1, 1) } }
// gölgeli elips: üst-sol ışık, alt-sağ gölge, ortada dokulu
function elipsGolgeli(g, cx, cy, rx, ry, renk, tohum) {
  const ac = ton(renk, 0.22), ko = ton(renk, -0.28), kk = ton(renk, -0.5);
  for (let y = -ry; y <= ry; y++) {
    const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.01))));
    for (let x = -w; x <= w; x++) {
      const nx = x / (rx + 0.01), ny = y / (ry + 0.01), d = nx * 0.6 + ny * 0.8, r = hsh(cx + x, cy + y, tohum || 3);
      let c = renk; if (d < -0.45) c = ac; else if (d > 0.55) c = kk; else if (d > 0.2) c = ko;
      if (r < 0.12) c = d < 0 ? ac : ko;
      P(g, cx + x, cy + y, c)
    }
  }
}
// Saydam olmayan piksellerin çevresine koyu çerçeve çizer (piksel sanatın "okunur" görünmesi için)
function cerceve(c, renk) {
  const g = c.getContext('2d'), w = c.width, h = c.height, im = g.getImageData(0, 0, w, h), d = im.data, o = new Uint8ClampedArray(d);
  const [r0, g0, b0] = hex2rgb(renk || '#14101c');
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4; if (d[i + 3] > 40) continue;
    let k = false;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; if (d[(Y * w + X) * 4 + 3] > 140) { k = true; break } }
    if (k) { o[i] = r0; o[i + 1] = g0; o[i + 2] = b0; o[i + 3] = 235 }
  }
  im.data.set(o); g.putImageData(im, 0, 0); return c
}
function yatayCevir(c) { const n = tuval(c.width, c.height), g = n.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); return n }
function beyazla(c) { const n = tuval(c.width, c.height), g = n.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); return n }

// ============================================================
// İNSANSI KARAKTERLER
// p: {ten, sac, sacStil, govde, govde2, pelerin, bacak, cizme, silah, silahRenk, kalkan, baslik, desen, goz, kemer}
// yon: 0 aşağı, 1 sol, 2 sağ, 3 yukarı.  poz: 'dur','yuru','vur','buyu'. kare: 0..3
// ============================================================
const INS_W = 26, INS_H = 30, INS_OX = 13, INS_OY = 27; // tuval ve ayak noktası
function insanCiz(p, yon, poz, kare) {
  const c = tuval(INS_W, INS_H), g = c.getContext('2d');
  const ox = INS_OX - 8, oy = INS_OY - 21; // 16x22'lik gövde alanının sol üstü
  const ten = p.ten || '#e8b48a', tenK = ton(ten, -0.22), govde = p.govde || '#6a5a4a', gA = ton(govde, 0.2), gK = ton(govde, -0.3);
  const g2 = p.govde2 || ton(govde, 0.35), bac = p.bacak || ton(govde, -0.4), ciz = p.cizme || '#3b2a20', sac = p.sac || '#4a2e1c', sacK = ton(sac, -0.3);
  const yuru = poz === 'yuru', vur = poz === 'vur', buyu = poz === 'buyu';
  const adim = yuru ? [0, 1, 0, -1][kare % 4] : 0;
  const nefes = poz === 'dur' && kare % 2 === 1 ? 1 : 0;
  const zipla = yuru && (kare % 2 === 1) ? -1 : 0;
  const Y = oy + zipla;
  const X = (x) => ox + x;
  const pel = p.pelerin;
  // --- pelerin (arkada) ---
  if (pel && yon !== 3) { const pk = ton(pel, -0.25); P(g, X(4), Y + 9, pk, 8, 9); if (yon === 1) P(g, X(10), Y + 9, pel, 3, 10); if (yon === 2) P(g, X(3), Y + 9, pel, 3, 10) }
  // --- bacaklar ---
  if (yon === 0 || yon === 3) {
    const l = adim, r = -adim;
    P(g, X(5), Y + 16 + Math.max(0, -l), bac, 2, 3 - Math.max(0, -l)); P(g, X(9), Y + 16 + Math.max(0, -r), bac, 2, 3 - Math.max(0, -r));
    P(g, X(5), Y + 19 - (l < 0 ? 1 : 0), ciz, 2, 2); P(g, X(9), Y + 19 - (r < 0 ? 1 : 0), ciz, 2, 2);
    P(g, X(5), Y + 19 - (l < 0 ? 1 : 0), ton(ciz, 0.2), 1, 1); P(g, X(9), Y + 19 - (r < 0 ? 1 : 0), ton(ciz, 0.2), 1, 1);
  } else {
    const s = yon === 1 ? -1 : 1;
    const a1 = adim * s, a2 = -adim * s;
    P(g, X(7 + a1), Y + 16, bac, 2, 3); P(g, X(7 + a1), Y + 19, ciz, 2 + (s > 0 ? 1 : 0), 2);
    P(g, X(7 + a2), Y + 16, ton(bac, -0.2), 2, 3); P(g, X(7 + a2 - (s < 0 ? 1 : 0)), Y + 19, ton(ciz, -0.2), 3, 2);
  }
  // --- gövde ---
  const gy = Y + 9 + nefes;
  if (yon === 0 || yon === 3) {
    P(g, X(4), gy, govde, 8, 7); P(g, X(4), gy, gA, 1, 7); P(g, X(11), gy, gK, 1, 7); P(g, X(4), gy + 6, gK, 8, 1);
    if (yon === 0) {
      if (p.desen === 'kaburga') { for (let i = 0; i < 3; i++) P(g, X(5), gy + 1 + i * 2, '#2a2622', 6, 1) }
      else if (p.desen === 'cubbe') { P(g, X(7), gy, g2, 2, 7) }
      else if (p.desen === 'arma') { P(g, X(6), gy + 1, g2, 4, 4); P(g, X(7), gy + 2, ton(g2, -0.4), 2, 2) }
      else { P(g, X(5), gy, g2, 6, 1); P(g, X(7), gy + 1, g2, 2, 1) }
      P(g, X(4), gy + 5, p.kemer || '#4a3020', 8, 1); P(g, X(7), gy + 5, '#d8b050', 2, 1);
    } else { if (pel) { P(g, X(4), gy - 1, pel, 8, 9); P(g, X(4), gy - 1, ton(pel, 0.15), 1, 9); P(g, X(11), gy - 1, ton(pel, -0.25), 1, 9) } P(g, X(4), gy + 5, p.kemer || '#4a3020', 8, 1) }
  } else {
    P(g, X(5), gy, govde, 6, 7); P(g, X(yon === 1 ? 5 : 10), gy, gA, 1, 7); P(g, X(5), gy + 6, gK, 6, 1);
    P(g, X(5), gy + 5, p.kemer || '#4a3020', 6, 1);
    if (p.desen === 'kaburga') { P(g, X(6), gy + 1, '#2a2622', 4, 1); P(g, X(6), gy + 3, '#2a2622', 4, 1) }
  }
  // --- kafa ---
  const ky = Y + 2 + nefes;
  if (yon === 3) {
    P(g, X(5), ky, sac, 6, 7); P(g, X(5), ky, ton(sac, 0.2), 6, 1); P(g, X(10), ky + 1, sacK, 1, 6);
    if (p.sacStil === 'uzun') P(g, X(5), ky + 6, sac, 6, 4);
  } else if (yon === 0) {
    P(g, X(5), ky + 1, ten, 6, 6); P(g, X(5), ky + 5, tenK, 6, 1); P(g, X(10), ky + 1, tenK, 1, 5);
    const goz = p.goz || '#1e1a24';
    P(g, X(6), ky + 3, goz); P(g, X(9), ky + 3, goz);
    if (p.desen === 'kaburga') { P(g, X(6), ky + 3, '#000', 1, 2); P(g, X(9), ky + 3, '#000', 1, 2); P(g, X(7), ky + 6, '#3a3530', 2, 1) }
    // saç
    if (p.sacStil !== 'kel') { P(g, X(5), ky, sac, 6, 2); P(g, X(4), ky + 1, sac, 1, 3); P(g, X(11), ky + 1, sacK, 1, 3); P(g, X(6), ky, ton(sac, 0.2), 3, 1) }
    if (p.sacStil === 'uzun') { P(g, X(4), ky + 1, sac, 1, 7); P(g, X(11), ky + 1, sacK, 1, 7) }
    if (p.sakal) { P(g, X(6), ky + 5, p.sakal, 4, 2); P(g, X(7), ky + 7, p.sakal, 2, 1) }
  } else {
    const s = yon === 1;
    P(g, X(5), ky + 1, ten, 6, 6); P(g, X(5), ky + 5, tenK, 6, 1);
    P(g, X(s ? 6 : 9), ky + 3, p.goz || '#1e1a24');
    P(g, X(s ? 4 : 11), ky + 3, ten, 1, 2); // burun
    if (p.sacStil !== 'kel') { P(g, X(5), ky, sac, 6, 2); P(g, X(s ? 8 : 5), ky + 1, sac, 3, 4); P(g, X(6), ky, ton(sac, 0.2), 3, 1) }
    if (p.sacStil === 'uzun') P(g, X(s ? 9 : 5), ky + 1, sac, 2, 8);
    if (p.sakal) P(g, X(s ? 5 : 7), ky + 5, p.sakal, 4, 2);
  }
  // --- başlık ---
  const b = p.baslik;
  if (b === 'kapuson') {
    const kc = p.baslikRenk || ton(govde, -0.1), kk = ton(kc, -0.3);
    if (yon === 3) { P(g, X(4), ky - 1, kc, 8, 9); P(g, X(10), ky, kk, 2, 8) }
    else { P(g, X(4), ky - 1, kc, 8, 3); P(g, X(4), ky + 1, kc, 1, 6); P(g, X(11), ky + 1, kk, 1, 6); P(g, X(5), ky + 2, kk, 6, 1); P(g, X(5), ky - 1, ton(kc, 0.2), 4, 1) }
  } else if (b === 'migfer') {
    const mc = p.baslikRenk || '#9aa0aa', mk = ton(mc, -0.35);
    P(g, X(4), ky - 1, mc, 8, 4); P(g, X(5), ky - 2, mc, 6, 1); P(g, X(5), ky - 2, ton(mc, 0.35), 3, 1); P(g, X(11), ky - 1, mk, 1, 4);
    if (yon === 0) { P(g, X(7), ky + 2, mk, 2, 3) } else if (yon !== 3) P(g, X(yon === 1 ? 10 : 4), ky + 2, mk, 2, 4);
    if (p.sorguc) P(g, X(7), ky - 4, p.sorguc, 2, 2);
  } else if (b === 'tac') { P(g, X(5), ky - 2, '#e8c050', 6, 2); P(g, X(5), ky - 3, '#e8c050'); P(g, X(7), ky - 3, '#f0d878', 2, 1); P(g, X(10), ky - 3, '#e8c050'); P(g, X(7), ky - 1, '#c03040', 1, 1) }
  else if (b === 'sapka') { const sc = p.baslikRenk || '#3a3060'; P(g, X(3), ky + 1, sc, 10, 1); P(g, X(5), ky - 2, sc, 6, 3); P(g, X(6), ky - 4, sc, 4, 2); P(g, X(7), ky - 6, sc, 3, 2); P(g, X(8), ky - 7, sc, 2, 1); P(g, X(5), ky, ton(sc, 0.4), 6, 1) }
  else if (b === 'boynuz') { P(g, X(3), ky - 1, '#d8ccb0', 2, 2); P(g, X(2), ky - 3, '#d8ccb0', 1, 2); P(g, X(11), ky - 1, '#d8ccb0', 2, 2); P(g, X(13), ky - 3, '#d8ccb0', 1, 2) }
  // --- kollar ve silah ---
  const silah = p.silah, sr = p.silahRenk || '#c8ccd4';
  // vuruş: 0 kaldır, 1 indir, 2 bitir
  const vk = vur ? kare % 3 : -1;
  function silahCiz(hx, hy, aci) { // aci: radyan, el noktasından sapın ucuna
    if (!silah) return;
    const ux = Math.cos(aci), uy = Math.sin(aci);
    if (silah === 'kilic' || silah === 'hancer' || silah === 'pala') {
      const L = silah === 'hancer' ? 4 : 8;
      P(g, hx - Math.round(uy), hy + Math.round(ux), '#d8b050'); P(g, hx + Math.round(uy), hy - Math.round(ux), '#d8b050');
      cizgiP(g, hx + ux, hy + uy, hx + ux * L, hy + uy * L, sr); cizgiP(g, hx + ux * 2 + (Math.abs(ux) > Math.abs(uy) ? 0 : 1), hy + uy * 2 + (Math.abs(ux) > Math.abs(uy) ? 1 : 0), hx + ux * (L - 1) + (Math.abs(ux) > Math.abs(uy) ? 0 : 1), hy + uy * (L - 1) + (Math.abs(ux) > Math.abs(uy) ? 1 : 0), ton(sr, 0.4));
    } else if (silah === 'balta') {
      cizgiP(g, hx, hy, hx + ux * 8, hy + uy * 8, '#6a4a2a'); const bx = hx + ux * 7, by = hy + uy * 7; P(g, bx - 1 - Math.round(uy * 2), by - 1 + Math.round(ux * 2), sr, 3, 3); P(g, bx - Math.round(uy * 2), by + Math.round(ux * 2), ton(sr, 0.4))
    } else if (silah === 'cekic') {
      cizgiP(g, hx, hy, hx + ux * 8, hy + uy * 8, '#6a4a2a'); const bx = hx + ux * 8, by = hy + uy * 8; P(g, bx - 2, by - 2, sr, 5, 4); P(g, bx - 2, by - 2, ton(sr, 0.35), 5, 1); P(g, bx - 2, by + 1, ton(sr, -0.3), 5, 1)
    } else if (silah === 'asa') {
      cizgiP(g, hx - ux * 3, hy - uy * 3, hx + ux * 10, hy + uy * 10, '#7a5430'); const bx = hx + ux * 11, by = hy + uy * 11;
      P(g, bx - 1, by - 1, p.asaTas || '#ff8a3a', 3, 3); P(g, bx - 1, by - 1, ton(p.asaTas || '#ff8a3a', 0.5), 1, 1)
    } else if (silah === 'yay') {
      for (let i = -4; i <= 4; i++) { const k = 2 - Math.abs(i) * 0.4; P(g, hx + Math.round(-uy * i + ux * k), hy + Math.round(ux * i + uy * k), '#8a6030') } cizgiP(g, hx - uy * 4, hy + ux * 4, hx + uy * 4, hy - ux * 4, '#ddd')
    } else if (silah === 'pence') { P(g, hx + Math.round(ux * 2), hy + Math.round(uy * 2), sr, 2, 2) }
  }
  const kol = gK;
  if (yon === 0) {
    const sallan = yuru ? [0, 1, 0, -1][kare % 4] : 0;
    // sol kol
    P(g, X(3), gy + 1 + sallan, kol, 1, 4); P(g, X(3), gy + 5 + sallan, ten);
    // sağ kol + silah
    if (vk >= 0) { const a = [-2.2, -0.2, 0.9][vk]; P(g, X(12), gy + 1, kol, 1, 3); const hx = X(12) + (vk === 0 ? 1 : 2), hy = gy + 4 - (vk === 0 ? 3 : 0); P(g, hx, hy, ten); silahCiz(hx, hy, a) }
    else if (buyu) { P(g, X(12), gy, kol, 1, 3); P(g, X(13), gy - 1, ten); P(g, X(3), gy, kol, 1, 3); P(g, X(2), gy - 1, ten); silahCiz(X(13), gy - 1, -1.57) }
    else { P(g, X(12), gy + 1 - sallan, kol, 1, 4); P(g, X(12), gy + 5 - sallan, ten); silahCiz(X(12), gy + 5 - sallan, silah === 'asa' ? -1.57 : 1.75) }
    if (p.kalkan) { const kc = p.kalkanRenk || '#7a5030'; P(g, X(1), gy + 2, kc, 3, 5); P(g, X(1), gy + 2, ton(kc, 0.3), 3, 1); P(g, X(2), gy + 4, '#d8b050') }
  } else if (yon === 3) {
    const sallan = yuru ? [0, 1, 0, -1][kare % 4] : 0;
    if (silah && vk < 0 && !buyu) silahCiz(X(3), gy + 5 + sallan, silah === 'asa' ? -1.57 : 1.4);
    P(g, X(3), gy + 1 + sallan, kol, 1, 4); P(g, X(12), gy + 1 - sallan, kol, 1, 4);
    if (vk >= 0) silahCiz(X(12), gy + 1, [-1.9, -1.2, -0.4][vk]);
    if (buyu) silahCiz(X(12), gy, -1.57);
    if (p.kalkan) { const kc = p.kalkanRenk || '#7a5030'; P(g, X(11), gy + 1, ton(kc, -0.2), 3, 5) }
  } else {
    const s = yon === 1 ? -1 : 1, sallan = yuru ? [0, 1, 0, -1][kare % 4] : 0;
    const omuzX = X(8) + (s > 0 ? 0 : -1);
    if (p.kalkan && s > 0) { const kc = p.kalkanRenk || '#7a5030'; P(g, X(2), gy + 1, ton(kc, -0.2), 2, 6) }
    if (vk >= 0) {
      const a = s > 0 ? [-2.0, -0.6, 0.5][vk] : [Math.PI + 2.0, Math.PI + 0.6, Math.PI - 0.5][vk];
      const hx = omuzX + s * (vk === 0 ? 1 : 3), hy = gy + (vk === 0 ? 1 : 3);
      cizgiP(g, omuzX, gy + 1, hx, hy, kol); P(g, hx, hy, ten); silahCiz(hx, hy, a)
    } else if (buyu) { cizgiP(g, omuzX, gy + 1, omuzX + s * 3, gy - 1, kol); P(g, omuzX + s * 3, gy - 2, ten); silahCiz(omuzX + s * 3, gy - 2, s > 0 ? -1.2 : Math.PI + 1.2) }
    else { const hx = omuzX + sallan * s, hy = gy + 5; cizgiP(g, omuzX, gy + 1, hx, hy - 1, kol); P(g, hx, hy, ten); silahCiz(hx, hy, silah === 'asa' ? -1.57 : (s > 0 ? 0.6 : Math.PI - 0.6)) }
    if (p.kalkan && s < 0) { const kc = p.kalkanRenk || '#7a5030'; P(g, X(4), gy + 1, kc, 2, 6); P(g, X(4), gy + 1, ton(kc, 0.3), 1, 6) }
  }
  return cerceve(c, p.cerceve)
}

// ============================================================
// DÖRT AYAKLILAR (kurt, domuz, sıçan, ayı, tazı) — yandan görünüş
// p: {boy (gövde uzunluğu), yuk (gövde yüksekliği), renk, renk2, goz, kulak:'sivri'|'yuvarlak', kuyruk:'gur'|'ince'|'kisa', disler, yele, tac, catlak}
// ============================================================
function dortAyakCiz(p, poz, kare) {
  const L = p.boy || 12, H = p.yuk || 6, W = L + 14, Hc = H + 14;
  const c = tuval(W, Hc), g = c.getContext('2d');
  const renk = p.renk, ac = ton(renk, 0.2), ko = ton(renk, -0.3), alt = p.renk2 || ton(renk, 0.35);
  const yer = Hc - 2, bacakY = Math.max(2, Math.round(H * 0.5));
  const govdeY = yer - bacakY - H + (poz === 'yuru' && kare % 2 ? -1 : 0);
  const x0 = 5;
  // bacaklar
  const ad = poz === 'yuru' ? [[1, -1], [0, 0], [-1, 1], [0, 0]][kare % 4] : [0, 0];
  const bacak = (x, dx, k) => { P(g, x + dx, govdeY + H - 1, k ? ko : ton(renk, -0.15), 2, yer - (govdeY + H - 1)); P(g, x + dx, yer - 1, ton(renk, -0.5), 2, 1) };
  bacak(x0 + 1, -ad[0], true); bacak(x0 + L - 4, -ad[1], true);
  // kuyruk
  const kt = p.kuyruk || 'gur';
  if (kt === 'gur') { P(g, x0 - 3, govdeY + 1, renk, 3, 2); P(g, x0 - 4, govdeY + 2, ko, 2, 3); P(g, x0 - 4, govdeY + 4, alt, 1, 1) }
  else if (kt === 'ince') { cizgiP(g, x0, govdeY + 2, x0 - 4, govdeY + H - 1, p.kuyrukRenk || '#d89090'); cizgiP(g, x0 - 4, govdeY + H - 1, x0 - 5, govdeY + H - 3, p.kuyrukRenk || '#d89090') }
  else P(g, x0 - 1, govdeY + 1, ko, 2, 2);
  // gövde
  for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) {
    const kenar = (y === 0 && (x < 1 || x > L - 2)) || (y === H - 1 && (x < 1 || x > L - 2)); if (kenar) continue;
    let k = renk; if (y === 0) k = ac; else if (y >= H - 2) k = alt; else if (y === H - 3) k = ko;
    if (p.catlak && hsh(x, y, 7) < 0.12) k = '#ff7a2a';
    if (hsh(x, y, 11) < 0.1 && y > 0 && y < H - 2) k = ko;
    P(g, x0 + x, govdeY + y, k)
  }
  if (p.yele) { for (let x = L - 6; x < L; x++) P(g, x0 + x, govdeY - 1 - (x % 2), ko) }
  if (p.dikenler) for (let x = 2; x < L - 3; x += 2) P(g, x0 + x, govdeY - 1, ko)
  // ön bacaklar
  bacak(x0 + 2, ad[0], false); bacak(x0 + L - 3, ad[1], false);
  // kafa
  const kx = x0 + L - 2, ky = govdeY - 2 + (p.kafaAlcak || 0), KH = Math.max(4, Math.round(H * 0.85)), KW = Math.max(5, Math.round(H * 0.95));
  const isir = poz === 'vur' && kare % 3 === 1 ? 2 : 0;
  for (let y = 0; y < KH; y++) for (let x = 0; x < KW; x++) { if ((y === 0 || y === KH - 1) && x === KW - 1) continue; P(g, kx + x + isir, ky + y, y === 0 ? ac : (y === KH - 1 ? ko : renk)) }
  // burun
  const bn = p.burun || 3; P(g, kx + KW + isir, ky + KH - 3, renk, bn, 2); P(g, kx + KW + bn - 1 + isir, ky + KH - 3, '#1a1214');
  if (poz === 'vur' && kare % 3 === 1) P(g, kx + KW + isir, ky + KH - 1, '#e8e0d0', bn, 1);
  if (p.disler) { P(g, kx + KW + isir, ky + KH - 1, '#f0ead8'); P(g, kx + KW + 1 + isir, ky + KH - 2, '#f0ead8') }
  P(g, kx + KW - 2 + isir, ky + 1, p.goz || '#ffd040');
  const ku = p.kulak || 'sivri';
  if (ku === 'sivri') { P(g, kx + 1 + isir, ky - 2, renk, 2, 2); P(g, kx + 1 + isir, ky - 3, ko); }
  else { P(g, kx + isir, ky - 1, ko, 2, 1); P(g, kx + isir, ky - 2, ton(renk, 0.2), 2, 1) }
  if (p.tac) { P(g, kx + isir, ky - 4, '#e8c050', 5, 2); P(g, kx + isir, ky - 5, '#e8c050'); P(g, kx + 2 + isir, ky - 5, '#f0d878'); P(g, kx + 4 + isir, ky - 5, '#e8c050') }
  return cerceve(c, p.cerceve)
}

// ============================================================
// ÖRÜMCEK — üstten görünüş
// ============================================================
function orumcekCiz(p, poz, kare) {
  const s = p.boy || 1; const W = Math.round(26 * s), H = Math.round(22 * s); const c = tuval(W, H), g = c.getContext('2d');
  const cx = W / 2 | 0, cy = H / 2 | 0, renk = p.renk, ko = ton(renk, -0.35);
  const ac = (kare % 2) ? 1 : -1;
  for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) {
    const yy = cy - Math.round(3 * s) + Math.round(i * 2.2 * s), oy = (i % 2 ? ac : -ac) * (poz === 'yuru' ? 1 : 0);
    const dx = Math.round((7 + (i === 1 || i === 2 ? 2 : 0)) * s);
    cizgiP(g, cx + sd * 2, yy, cx + sd * dx, yy - Math.round(3 * s) + oy, ko); cizgiP(g, cx + sd * dx, yy - Math.round(3 * s) + oy, cx + sd * (dx + Math.round(2 * s)), yy + Math.round(2 * s) + oy, ko)
  }
  elipsGolgeli(g, cx, cy + Math.round(4 * s), Math.round(5 * s), Math.round(5 * s), renk, 5);
  if (p.desen) { P(g, cx - 1, cy + Math.round(2 * s), p.desen, 3, Math.round(4 * s)); P(g, cx - Math.round(2 * s), cy + Math.round(4 * s), p.desen, Math.round(5 * s), 1) }
  elipsGolgeli(g, cx, cy - Math.round(3 * s), Math.round(3 * s), Math.round(3 * s), ton(renk, -0.1), 9);
  const gz = p.goz || '#ff3040';
  P(g, cx - 2, cy - Math.round(5 * s), gz); P(g, cx + 1, cy - Math.round(5 * s), gz); if (s > 1.2) { P(g, cx - 1, cy - Math.round(6 * s), gz); P(g, cx, cy - Math.round(6 * s), gz) }
  if (poz === 'vur' && kare % 3 === 1) { P(g, cx - 2, cy - Math.round(7 * s), '#e8e0d0', 1, 2); P(g, cx + 1, cy - Math.round(7 * s), '#e8e0d0', 1, 2) }
  return cerceve(c)
}

// ============================================================
// GOLEM — iri, taş/demir bloklu
// ============================================================
function golemCiz(p, poz, kare) {
  const s = p.boy || 1, W = Math.round(30 * s), H = Math.round(34 * s), c = tuval(W, H), g = c.getContext('2d');
  const renk = p.renk, ac = ton(renk, 0.25), ko = ton(renk, -0.35), cek = p.cekirdek || '#ff8a2a';
  const cx = W / 2 | 0, yer = H - 2, ad = poz === 'yuru' ? [0, 1, 0, -1][kare % 4] : 0;
  const blok = (x, y, w, h, k) => { P(g, x, y, k || renk, w, h); P(g, x, y, ac, w, 1); P(g, x, y, ac, 1, h); P(g, x + w - 1, y + 1, ko, 1, h - 1); P(g, x + 1, y + h - 1, ko, w - 1, 1) };
  const u = (v) => Math.round(v * s);
  blok(cx - u(7), yer - u(8) + Math.max(0, ad), u(5), u(8) - Math.max(0, ad)); blok(cx + u(2), yer - u(8) + Math.max(0, -ad), u(5), u(8) - Math.max(0, -ad));
  blok(cx - u(9), yer - u(22), u(18), u(15));
  // çekirdek
  P(g, cx - u(2), yer - u(17), cek, u(4), u(4)); P(g, cx - u(1), yer - u(16), ton(cek, 0.6), u(2), u(2));
  for (let i = 0; i < 6; i++) { const x = cx - u(8) + Math.floor(hsh(i, 3, 9) * u(16)), y = yer - u(21) + Math.floor(hsh(i, 5, 9) * u(13)); P(g, x, y, ko, u(2), 1) }
  const vr = poz === 'vur' ? [-u(4), u(3), u(1)][kare % 3] : ad;
  blok(cx - u(14), yer - u(21) + vr, u(5), u(14)); blok(cx + u(9), yer - u(21) - vr, u(5), u(14));
  blok(cx - u(5), yer - u(29), u(10), u(8));
  P(g, cx - u(3), yer - u(26), cek, u(2), u(1) || 1); P(g, cx + u(1), yer - u(26), cek, u(2), u(1) || 1);
  if (p.boynuz) { P(g, cx - u(6), yer - u(32), ko, u(2), u(4)); P(g, cx + u(4), yer - u(32), ko, u(2), u(4)) }
  return cerceve(c)
}

// ============================================================
// RUH / ELEMENTAL — yüzen alev ya da sis
// ============================================================
function ruhCiz(p, poz, kare) {
  const s = p.boy || 1, W = Math.round(20 * s), H = Math.round(26 * s), c = tuval(W, H), g = c.getContext('2d');
  const r1 = p.renk, r2 = p.renk2 || ton(r1, 0.5), cx = W / 2 | 0, by = H - Math.round(10 * s) - (kare % 2);
  for (let y = 0; y < Math.round(16 * s); y++) {
    const t = y / (16 * s); const w = Math.round((t < 0.55 ? 2 + t * 10 : (1 - t) * 14) * s * 0.8 + 1);
    const sal = Math.round(Math.sin((y + kare * 3) * 0.7) * 1.2);
    for (let x = -w; x <= w; x++) { const d = Math.abs(x) / (w + 0.01); P(g, cx + x + sal, by - Math.round(10 * s) + y, d < 0.45 ? r2 : r1) }
  }
  for (let i = 0; i < 3; i++) { const y = H - Math.round(3 * s) - i * 2 + (kare + i) % 3, x = cx + Math.round(Math.sin(kare + i * 2) * 3); P(g, x, y, r1) }
  const gz = p.goz || '#fff'; P(g, cx - 2, by - 2, gz, 1, 2); P(g, cx + 2, by - 2, gz, 1, 2);
  return cerceve(c, ton(r1, -0.6))
}

// ============================================================
// KUŞ / HARPİ — üstten, kanat çırpan
// ============================================================
function kusCiz(p, poz, kare) {
  const s = p.boy || 1, W = Math.round(30 * s), H = Math.round(22 * s), c = tuval(W, H), g = c.getContext('2d');
  const renk = p.renk, ko = ton(renk, -0.3), ac = ton(renk, 0.25), cx = W / 2 | 0, cy = Math.round(H * 0.55);
  const kn = [0, -3, -5, -3][kare % 4] * s;
  for (const sd of [-1, 1]) for (let i = 0; i < Math.round(11 * s); i++) { const y = cy - 2 + Math.round(kn * i / (11 * s)) + Math.round(i * 0.25); P(g, cx + sd * (2 + i), y, i > 7 * s ? ko : renk, 1, Math.max(1, Math.round((4 - i * 0.25) * s))) }
  elipsGolgeli(g, cx, cy + 1, Math.round(2 * s) + 1, Math.round(4 * s), renk, 4);
  P(g, cx - 1, cy - Math.round(5 * s), ac, 3, 3); P(g, cx, cy - Math.round(6 * s), p.gaga || '#e8b040', 1, 2);
  P(g, cx - 1, cy - Math.round(4 * s), p.goz || '#ff4030'); P(g, cx + 1, cy - Math.round(4 * s), p.goz || '#ff4030');
  P(g, cx - 1, cy + Math.round(5 * s), ko, 3, 2);
  return cerceve(c)
}

// ============================================================
// GÖRÜNÜŞ ÖNBELLEĞİ
// gorunum = {gen:'insan'|'dort'|'orumcek'|'golem'|'ruh'|'kus', p:{...}, olcek}
// ============================================================
const SPR = new Map();
function sprite(gor, yon, poz, kare) {
  kare = Math.max(0, kare | 0) % 4; if (yon < 0 || yon > 3) yon = 0;
  const anahtar = (gor.anahtar || (gor.anahtar = JSON.stringify(gor))) + '|' + yon + poz + kare;
  let s = SPR.get(anahtar); if (s) return s;
  let c;
  const gen = gor.gen;
  if (gen === 'nesne') { const n = nesneSprite(gor.tur, 'cayir', 0, 0); return { c: n.c, b: null, ox: n.ox, oy: n.oy } }
  if (gen === 'insan') c = insanCiz(gor.p, yon, poz, kare);
  else if (gen === 'dort') { c = dortAyakCiz(gor.p, poz, kare); if (yon === 1) c = yatayCevir(c) }
  else if (gen === 'orumcek') c = orumcekCiz(gor.p, poz, kare);
  else if (gen === 'golem') { c = golemCiz(gor.p, poz, kare); if (yon === 1) c = yatayCevir(c) }
  else if (gen === 'ruh') c = ruhCiz(gor.p, poz, kare);
  else if (gen === 'kus') c = kusCiz(gor.p, poz, kare);
  if (gor.olcek && gor.olcek > 1) { const n = tuval(c.width * gor.olcek, c.height * gor.olcek), g = n.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, n.width, n.height); c = n }
  c._nm = true;
  s = { c, b: null, ox: c.width / 2 | 0, oy: c.height - 3 * (gor.olcek || 1) };
  if (gen === 'insan') s.oy = INS_OY * (gor.olcek || 1);
  SPR.set(anahtar, s); return s
}
function spriteBeyaz(s) { return s.b || (s.b = beyazla(s.c)) }

// ============================================================
// ZEMİN TEMALARI ve KAROLAR
// ============================================================
const TEMA = {
  cayir: { z: '#5b9a3e', z2: '#4c8834', zA: '#79b450', yol: '#b08c5c', yolK: '#8e6e44', su: '#3c7cc0', suA: '#6aa8e0', kiyi: '#c8b47a', cicek: ['#f0e060', '#e870a0', '#f8f8f0', '#a080e8'], agac: 'mese', agacRenk: '#3d7a32', golge: 0, gece: 0 },
  orman: { z: '#3e7340', z2: '#335f37', zA: '#56904e', yol: '#7a6a48', yolK: '#5e4f34', su: '#2f6a8a', suA: '#5a9ab8', kiyi: '#6a7a4a', cicek: ['#a8e0ff', '#d0a0ff', '#f0f0c0'], agac: 'cam', agacRenk: '#2a5a3a', golge: 0.12, gece: 0.12, sis: '#b8d8d0' },
  tepe: { z: '#9a9458', z2: '#857e48', zA: '#b6ae6c', yol: '#a09a90', yolK: '#7e786e', su: '#4a84a8', suA: '#7ab0d0', kiyi: '#b0a070', cicek: ['#e8d070', '#f0f0f0'], agac: 'kuru', agacRenk: '#6a7a3a', golge: 0, gece: 0 },
  bataklik: { z: '#4e5a38', z2: '#414b2e', zA: '#66734a', yol: '#5e5040', yolK: '#463a2c', su: '#3a4a36', suA: '#5e7454', kiyi: '#3e4a2a', cicek: ['#c0e070', '#80c0a0'], agac: 'sogut', agacRenk: '#3a4a2a', golge: 0.25, gece: 0.42, sis: '#9ab08a' },
  kul: { z: '#5a514c', z2: '#4a4240', zA: '#6e6460', yol: '#3e3634', yolK: '#2c2624', su: '#d04a1a', suA: '#ffa040', kiyi: '#2a2220', cicek: ['#ff7030', '#ffb040'], agac: 'yanik', agacRenk: '#2a2422', golge: 0.2, gece: 0.38, kor: true },
  // zindan temaları
  mahzen: { zemin: '#5a4c40', zemin2: '#4c4036', duvar: '#6e5a48', duvarUst: '#8a7460', karanlik: 0.86, isik: '#ffb060' },
  yuva: { zemin: '#3e3448', zemin2: '#342b3e', duvar: '#4e4260', duvarUst: '#665878', karanlik: 0.9, isik: '#c0a0ff', ag: true },
  ocak: { zemin: '#4a4644', zemin2: '#3e3a38', duvar: '#5e5654', duvarUst: '#7a706a', karanlik: 0.78, isik: '#ff9040', lav: true },
  tapinak: { zemin: '#3e5654', zemin2: '#344a48', duvar: '#4a6664', duvarUst: '#628280', karanlik: 0.88, isik: '#70e0d0', su: true },
  muhur: { zemin: '#2e2628', zemin2: '#261f22', duvar: '#3e3236', duvarUst: '#56464a', karanlik: 0.86, isik: '#ff5a30', lav: true }
};
// Karo kimlikleri
const K = { BOS: 0, ZEMIN: 1, ZEMIN2: 2, YOL: 3, SU: 4, KOPRU: 5, TAS: 6, DUVAR: 7, LAV: 8, KIYI: 9, TAS2: 10 };
const KARO_ENGEL = new Set([K.BOS, K.SU, K.DUVAR, K.LAV]);

function zeminKaroCiz(g, tema, tip, tx, ty, harita) {
  const x0 = tx * T, y0 = ty * T, tm = TEMA[tema];
  const kom = (dx, dy) => harita.karo(tx + dx, ty + dy);
  if (tip === K.ZEMIN || tip === K.ZEMIN2) {
    const b = tip === K.ZEMIN ? tm.z : tm.z2;
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
      const X = x0 + x, Y = y0 + y, r = hsh(X, Y, 1), n = yumusakGurultu(X, Y, 2, 9);
      let c = b; if (n > 0.66) c = tm.zA; else if (n < 0.28) c = ton(b, -0.12);
      if (r < 0.06) c = ton(c, -0.18); else if (r > 0.95) c = ton(c, 0.16);
      P(g, X, Y, c)
    }
    // ot tutamları
    const ots = Math.floor(hsh(tx, ty, 3) * 4);
    for (let i = 0; i < ots; i++) { const x = x0 + 2 + Math.floor(hsh(tx, ty, 10 + i) * 12), y = y0 + 3 + Math.floor(hsh(tx, ty, 20 + i) * 11); P(g, x, y, tm.zA); P(g, x - 1, y + 1, ton(b, -0.2)); P(g, x + 1, y + 1, ton(b, -0.2)); P(g, x, y + 1, ton(b, -0.25)) }
    if (hsh(tx, ty, 4) < 0.09 && tm.cicek) { const cc = tm.cicek[Math.floor(hsh(tx, ty, 5) * tm.cicek.length)]; const x = x0 + 3 + Math.floor(hsh(tx, ty, 6) * 10), y = y0 + 3 + Math.floor(hsh(tx, ty, 7) * 10); P(g, x, y, cc); P(g, x - 1, y, ton(cc, -0.25)); P(g, x + 1, y, ton(cc, -0.25)); P(g, x, y - 1, ton(cc, 0.3)); P(g, x, y + 1, '#2e5a24') }
    if (tm.kor && hsh(tx, ty, 8) < 0.12) { let x = x0 + 4 + Math.floor(hsh(tx, ty, 9) * 8), y = y0 + 4 + Math.floor(hsh(tx, ty, 12) * 8); for (let i = 0; i < 6; i++) { P(g, x, y, i % 3 ? '#c84a1a' : '#ff8a3a'); x += hsh(i, tx, ty) < 0.5 ? 1 : 0; y += 1 } }
    // yol kenarına geçiş (dither)
    const yolKom = [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([dx, dy]) => kom(dx, dy) === K.YOL || kom(dx, dy) === K.KOPRU);
    for (let k = 0; k < 4; k++) if (yolKom[k]) for (let i = 0; i < T; i++) for (let d = 0; d < 3; d++) {
      if (hsh(x0 + i, y0 + d, 30 + k) < 0.55 - d * 0.18) {
        const x = k < 2 ? i : (k === 2 ? d : T - 1 - d), y = k < 2 ? (k === 0 ? d : T - 1 - d) : i; P(g, x0 + x, y0 + y, d === 0 ? tm.yol : ton(tm.yol, -0.1))
      }
    }
  } else if (tip === K.YOL) {
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
      const X = x0 + x, Y = y0 + y, r = hsh(X, Y, 2), n = yumusakGurultu(X, Y, 4, 6);
      let c = tm.yol; if (n < 0.35) c = tm.yolK; if (r < 0.07) c = ton(tm.yol, 0.2); else if (r > 0.94) c = ton(tm.yolK, -0.2);
      P(g, X, Y, c)
    }
    if (hsh(tx, ty, 13) < 0.3) { const x = x0 + 2 + Math.floor(hsh(tx, ty, 14) * 11), y = y0 + 2 + Math.floor(hsh(tx, ty, 15) * 11); P(g, x, y, ton(tm.yol, 0.3), 2, 1); P(g, x, y + 1, ton(tm.yolK, -0.2), 2, 1) }
  } else if (tip === K.SU || tip === K.LAV) {
    const su = tip === K.LAV ? '#c8401a' : tm.su, suA = tip === K.LAV ? '#ff9a3a' : tm.suA;
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const X = x0 + x, Y = y0 + y, n = yumusakGurultu(X, Y, 6, 7); P(g, X, Y, n > 0.62 ? ton(su, 0.12) : (n < 0.3 ? ton(su, -0.12) : su)) }
    // kıyı: üstte kara varsa koyu şerit, kenarlarda köpük
    const ust = kom(0, -1); if (ust !== K.SU && ust !== K.LAV && ust !== K.KOPRU) { P(g, x0, y0, ton(tm.kiyi || '#806040', -0.35), T, 2); P(g, x0, y0 + 2, ton(su, -0.25), T, 1) }
    for (const [dx, dy, k] of [[0, 1, 0], [-1, 0, 1], [1, 0, 2]]) { const t2 = kom(dx, dy); if (t2 !== K.SU && t2 !== K.LAV && t2 !== K.KOPRU) for (let i = 0; i < T; i++) if (hsh(x0 + i, y0, 40 + k) < 0.6) { const x = k === 0 ? i : (k === 1 ? 0 : T - 1), y = k === 0 ? T - 1 : i; P(g, x0 + x, y0 + y, suA) } }
  } else if (tip === K.KOPRU) {
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) P(g, x0 + x, y0 + y, tm.su);
    for (let i = 0; i < 4; i++) { const c = i % 2 ? '#8a6038' : '#9a6c40'; P(g, x0, y0 + i * 4, c, T, 4); P(g, x0, y0 + i * 4 + 3, '#5a3c20', T, 1); P(g, x0 + 3 + i * 3 % 8, y0 + i * 4 + 1, '#5a3c20') }
    P(g, x0, y0, '#4a3018', 1, T); P(g, x0 + T - 1, y0, '#4a3018', 1, T)
  } else if (tip === K.KIYI) {
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const X = x0 + x, Y = y0 + y, r = hsh(X, Y, 3); P(g, X, Y, r < 0.1 ? ton(tm.kiyi, -0.2) : r > 0.9 ? ton(tm.kiyi, 0.2) : tm.kiyi) }
  }
}

// Zindan karoları: zemin döşeme ve 3/4 duvarlar
function zindanKaroCiz(g, tema, tip, tx, ty, harita) {
  const x0 = tx * T, y0 = ty * T, tm = TEMA[tema];
  if (tip === K.TAS || tip === K.TAS2) {
    const b = tip === K.TAS ? tm.zemin : tm.zemin2;
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
      const X = x0 + x, Y = y0 + y; let c = b;
      // taş döşeme deseni: 8x8 bloklar, kaydırmalı
      const bx = ((X + (Math.floor(Y / 8) % 2) * 4) % 8), by = Y % 8;
      if (bx === 0 || by === 0) c = ton(b, -0.28); else if (bx === 1 || by === 1) c = ton(b, 0.1);
      const r = hsh(X, Y, 5); if (r < 0.05) c = ton(c, -0.15); else if (r > 0.97) c = ton(c, 0.12);
      const blokT = hsh(Math.floor((X + (Math.floor(Y / 8) % 2) * 4) / 8), Math.floor(Y / 8), 6); if (blokT < 0.2 && bx > 1 && by > 1) c = ton(c, -0.07);
      P(g, X, Y, c)
    }
    if (tm.ag && hsh(tx, ty, 9) < 0.06) { const cx = x0 + 8, cy = y0 + 8; for (let a = 0; a < 6; a++) cizgiP(g, cx, cy, cx + Math.cos(a) * 7, cy + Math.sin(a) * 7, 'rgba(220,220,240,0.35)') }
    if (hsh(tx, ty, 10) < 0.05) { P(g, x0 + 5, y0 + 9, '#d8d0c0', 3, 1); P(g, x0 + 7, y0 + 8, '#d8d0c0', 1, 3) } // kemik
    // duvar dibinde gölge
    if (harita.karo(tx, ty - 1) === K.DUVAR) P(g, x0, y0, 'rgba(0,0,0,0.35)', T, 3);
    if (harita.karo(tx - 1, ty) === K.DUVAR) P(g, x0, y0, 'rgba(0,0,0,0.2)', 2, T);
  } else if (tip === K.DUVAR) {
    const alt = harita.karo(tx, ty + 1), yuz = alt !== K.DUVAR && alt !== K.BOS;
    if (yuz) {
      // ön yüz: tuğla
      for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
        const X = x0 + x, Y = y0 + y; let c = tm.duvar; const row = Math.floor(y / 4), bx = (x + (row % 2) * 4) % 8;
        if (y % 4 === 0) c = ton(tm.duvar, -0.32); else if (bx === 0) c = ton(tm.duvar, -0.25); else if (y % 4 === 1) c = ton(tm.duvar, 0.1);
        if (hsh(X, Y, 7) < 0.06) c = ton(c, -0.12);
        P(g, X, Y, c)
      }
      P(g, x0, y0 + T - 2, ton(tm.duvar, -0.5), T, 2);
    } else {
      // duvar üstü (koyu tepe)
      for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const r = hsh(x0 + x, y0 + y, 8); P(g, x0 + x, y0 + y, r < 0.1 ? ton(tm.duvarUst, -0.45) : ton(tm.duvarUst, -0.35)) }
      // kenar çizgileri: zemine bakan kenar açık
      for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0]]) { const t2 = harita.karo(tx + dx, ty + dy); if (t2 !== K.DUVAR && t2 !== K.BOS) { if (dy === -1) P(g, x0, y0, tm.duvarUst, T, 2); if (dx === -1) P(g, x0, y0, tm.duvarUst, 2, T); if (dx === 1) P(g, x0 + T - 2, y0, tm.duvarUst, 2, T) } }
      const a = harita.karo(tx, ty + 1); if (a === K.DUVAR && harita.karo(tx, ty + 2) !== K.DUVAR && harita.karo(tx, ty + 2) !== K.BOS) P(g, x0, y0 + T - 2, tm.duvarUst, T, 2);
    }
  } else if (tip === K.LAV || tip === K.SU) {
    const su = tip === K.LAV ? '#c8401a' : '#2e6a78', suA = tip === K.LAV ? '#ff9a3a' : '#5ab0b8';
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const n = yumusakGurultu(x0 + x, y0 + y, 6, 6); P(g, x0 + x, y0 + y, n > 0.6 ? suA : (n < 0.3 ? ton(su, -0.2) : su)) }
  } else { P(g, x0, y0, '#08060a', T, T) }
}

// ============================================================
// NESNELER (ağaç, kaya, ev, çit, kamp ateşi, meşale ...)
// Her nesne: {c, ox, oy} — oy: yere değdiği satır
// ============================================================
const NSN = new Map();
function nesneSprite(tur, tema, v, kare) {
  const k = tur + '|' + tema + '|' + (v || 0) + '|' + (kare || 0); let s = NSN.get(k); if (s) return s;
  s = nesneUret(tur, tema, v || 0, kare || 0); if (!s.isik && tur !== 'ag') s.c._nm = true; NSN.set(k, s); return s
}
function nesneUret(tur, tema, v, kare) {
  const tm = TEMA[tema] || TEMA.cayir;
  let c, g;
  const yap = (w, h) => { c = tuval(w, h); g = c.getContext('2d') };
  if (tur === 'agac') {
    const tip = tm.agac, renk = ton(tm.agacRenk, (v % 3 - 1) * 0.06);
    if (tip === 'cam') {
      yap(22, 34); P(g, 10, 28, '#4a3020', 3, 5); P(g, 10, 28, '#6a4630', 1, 5);
      for (let k = 0; k < 4; k++) { const y = 4 + k * 6, w = 3 + k * 2.4; for (let yy = 0; yy < 8; yy++) { const ww = Math.round(w * (yy / 8) + 1); for (let x = -ww; x <= ww; x++) { const r = hsh(x + 20, y + yy, v + 7); let cc = x < -ww / 3 ? ton(renk, 0.15) : (x > ww / 3 ? ton(renk, -0.25) : renk); if (yy === 7) cc = ton(renk, -0.35); if (r < 0.1) cc = ton(cc, 0.12); P(g, 11 + x, y + yy, cc) } } }
      P(g, 11, 2, ton(renk, 0.25), 1, 3);
      return { c: cerceve(c), ox: 11, oy: 32 }
    } else if (tip === 'kuru' || tip === 'yanik') {
      yap(22, 30); const kab = tip === 'yanik' ? '#2a2020' : '#6a5038';
      P(g, 10, 14, kab, 3, 15); P(g, 10, 14, ton(kab, 0.2), 1, 15);
      cizgiP(g, 11, 16, 4, 8, kab); cizgiP(g, 4, 8, 2, 4, kab); cizgiP(g, 12, 14, 18, 6, kab); cizgiP(g, 18, 6, 19, 2, kab); cizgiP(g, 11, 12, 12, 3, kab); cizgiP(g, 8, 11, 7, 6, kab);
      if (tip === 'kuru') { for (const [x, y] of [[4, 7], [18, 5], [12, 3], [7, 6], [2, 4], [19, 2]]) elipsGolgeli(g, x, y, 3, 2, renk, v + x) }
      else { for (const [x, y] of [[11, 22], [4, 8], [18, 6]]) if (hsh(x, y, v) < 0.6) P(g, x, y, '#ff6a2a') }
      return { c: cerceve(c), ox: 11, oy: 28 }
    } else if (tip === 'sogut') {
      yap(28, 32); P(g, 12, 18, '#3a2c20', 4, 13); P(g, 12, 18, '#4e3c2a', 1, 13);
      elipsGolgeli(g, 14, 11, 11, 8, renk, v + 3);
      for (let i = 0; i < 9; i++) { const x = 4 + i * 2.5 | 0, L = 6 + Math.floor(hsh(i, v, 3) * 8); cizgiP(g, x, 14, x + (i % 2), 14 + L, ton(renk, -0.15 + (i % 3) * 0.1)) }
      return { c: cerceve(c), ox: 14, oy: 30 }
    } else {
      yap(26, 32); P(g, 11, 20, '#5a3c26', 4, 11); P(g, 11, 20, '#7a5636', 1, 11); P(g, 14, 20, '#3e2a1a', 1, 11); P(g, 10, 29, '#4a3020', 6, 2);
      elipsGolgeli(g, 13, 13, 11, 9, renk, v + 11); elipsGolgeli(g, 8, 9, 6, 5, ton(renk, 0.08), v + 2); elipsGolgeli(g, 17, 8, 6, 5, renk, v + 5); elipsGolgeli(g, 13, 5, 6, 4, ton(renk, 0.12), v + 9);
      if (v % 4 === 0) for (let i = 0; i < 4; i++) P(g, 6 + Math.floor(hsh(i, v, 1) * 14), 6 + Math.floor(hsh(i, v, 2) * 12), '#d84040');
      return { c: cerceve(c), ox: 13, oy: 30 }
    }
  }
  if (tur === 'kaya') { yap(18, 14); const r = tema === 'kul' ? '#4a4040' : (tema === 'tepe' ? '#8a8478' : '#7e7e80'); elipsGolgeli(g, 9, 8, 7, 5, r, v); elipsGolgeli(g, 6, 6, 3, 2, ton(r, 0.1), v + 1); if (tema === 'orman' || tema === 'bataklik') for (let i = 0; i < 5; i++) P(g, 4 + i * 2, 4 + (i % 2), '#4a7a3a'); return { c: cerceve(c), ox: 9, oy: 12 } }
  if (tur === 'cali') { yap(16, 12); const r = ton(tm.agacRenk || '#3d7a32', 0.1); elipsGolgeli(g, 8, 7, 6, 4, r, v); if (v % 3 === 0) { P(g, 5, 5, '#e04050'); P(g, 10, 6, '#e04050') } return { c: cerceve(c), ox: 8, oy: 11 } }
  if (tur === 'ot') { // rüzgârda sallanan ot tutamı
    yap(12, 11); const r = ton(tm.agacRenk || '#3d7a32', 0.18 + (v % 3) * 0.05), k = ton(r, -0.3), a = ton(r, 0.3);
    for (let i = 0; i < 5; i++) { const x = 2 + i * 2 + (v % 2), boy = 4 + ((v + i * 3) % 4); cizgiP(g, x, 10, x + (i % 2 ? 1 : -1), 10 - boy, i % 2 ? r : k); P(g, x + (i % 2 ? 1 : -1), 10 - boy, a) }
    if (tm.cicek && v % 5 === 0) { const cc = tm.cicek[v % tm.cicek.length]; P(g, 6, 3, cc); P(g, 5, 3, ton(cc, -0.2)); P(g, 7, 3, ton(cc, -0.2)) }
    return { c, ox: 6, oy: 10 }
  }
  if (tur === 'mantar') { yap(10, 10); const r = ['#c83a3a', '#d8a040', '#9060c0'][v % 3]; P(g, 4, 5, '#e8dcc8', 2, 4); elips(g, 5, 4, 3, 2, r); P(g, 3, 3, '#fff'); P(g, 6, 4, '#fff'); return { c: cerceve(c), ox: 5, oy: 9 } }
  if (tur === 'ev') {
    const W = 44, H = 42; yap(W, H); const cati = ['#a04a3a', '#3e5a8a', '#6a5a3a', '#4a6a4a'][v % 4], duvar = '#d8c8a0', kiris = '#5a3c26';
    // duvar
    P(g, 4, 20, duvar, 36, 18); for (let y = 20; y < 38; y++) for (let x = 4; x < 40; x++) if (hsh(x, y, v) < 0.08) P(g, x, y, ton(duvar, -0.1));
    P(g, 4, 20, kiris, 36, 2); P(g, 4, 20, kiris, 2, 18); P(g, 38, 20, kiris, 2, 18); P(g, 21, 20, kiris, 2, 18); P(g, 4, 36, kiris, 36, 2);
    cizgiP(g, 6, 22, 20, 36, kiris); cizgiP(g, 38, 22, 24, 36, kiris);
    // kapı ve pencere
    P(g, 16, 27, '#4a2e1a', 7, 11); P(g, 16, 27, '#6a4428', 7, 1); P(g, 21, 32, '#d8b050');
    P(g, 28, 25, '#3a3040', 7, 6); P(g, 29, 26, '#f0c860', 5, 4); P(g, 31, 25, kiris, 1, 6); P(g, 28, 28, kiris, 7, 1);
    P(g, 7, 25, '#3a3040', 6, 6); P(g, 8, 26, '#f0c860', 4, 4); P(g, 10, 25, kiris, 1, 6);
    // çatı
    for (let y = 0; y < 20; y++) { const w = Math.min(22, 4 + y * 1.2) | 0; for (let x = -w; x <= w; x++) { let cc = cati; if ((y + (x & 1)) % 4 === 0) cc = ton(cati, -0.22); if (x > w - 3) cc = ton(cati, -0.3); if (x < -w + 3) cc = ton(cati, 0.12); P(g, 22 + x, 2 + y, cc) } }
    P(g, 0, 21, ton(cati, -0.4), 44, 2);
    P(g, 30, 0, '#6a6068', 4, 8); P(g, 30, 0, '#8a8088', 4, 1);
    return { c: cerceve(c), ox: 22, oy: 38 }
  }
  if (tur === 'cadir') { yap(30, 24); const r = ['#b8a070', '#7a5a8a', '#6a4a3a'][v % 3]; for (let y = 0; y < 18; y++) { const w = y * 0.8 + 1 | 0; for (let x = -w; x <= w; x++) P(g, 15 + x, 3 + y, x > 0 ? ton(r, -0.25) : r) } P(g, 13, 13, '#2a2028', 5, 8); cizgiP(g, 15, 1, 15, 4, '#5a3c26'); return { c: cerceve(c), ox: 15, oy: 21 } }
  if (tur === 'cit') { yap(18, 12); P(g, 0, 4, '#8a6038', 18, 2); P(g, 0, 8, '#8a6038', 18, 2); for (const x of [2, 8, 14]) { P(g, x, 2, '#6a4828', 2, 9); P(g, x, 2, '#a07448', 1, 9) } return { c: cerceve(c), ox: 9, oy: 11 } }
  if (tur === 'kuyu') { yap(22, 26); elipsGolgeli(g, 11, 19, 9, 5, '#8a8478', 3); elips(g, 11, 18, 6, 3, '#1a2a3a'); P(g, 2, 5, '#5a3c26', 2, 14); P(g, 18, 5, '#5a3c26', 2, 14); for (let y = 0; y < 5; y++) P(g, 1 + y, 4 - y, '#8a3a2a', 20 - y * 2, 1); P(g, 10, 6, '#3a2a1a', 1, 8); P(g, 9, 13, '#6a4428', 3, 2); return { c: cerceve(c), ox: 11, oy: 24 } }
  if (tur === 'ates') { yap(16, 18); P(g, 2, 13, '#5a3c26', 12, 2); P(g, 4, 12, '#6a4630', 8, 1); P(g, 3, 14, '#3a2818', 3, 2); P(g, 10, 14, '#3a2818', 3, 2); const f = kare % 3; for (let y = 0; y < 10; y++) { const w = Math.max(0, Math.round((10 - y) * 0.45 + Math.sin(y + f * 2) * 0.8)); for (let x = -w; x <= w; x++) P(g, 8 + x + (y > 5 ? (f - 1) : 0), 12 - y, y < 3 ? '#ff5a1a' : (Math.abs(x) < w - 1 ? '#ffe070' : '#ff9a2a')) } return { c: c, ox: 8, oy: 16, isik: 70 } }
  if (tur === 'mesale') { yap(10, 18); P(g, 4, 8, '#5a3c26', 2, 8); P(g, 3, 7, '#3a3030', 4, 2); const f = kare % 3; for (let y = 0; y < 6; y++) { const w = Math.max(0, Math.round((6 - y) * 0.4 + (y + f) % 2 * 0.5)); for (let x = -w; x <= w; x++) P(g, 5 + x + (y > 3 ? f - 1 : 0), 6 - y, y < 2 ? '#ff6a1a' : (Math.abs(x) < w ? '#ffe68a' : '#ffa02a')) } return { c, ox: 5, oy: 16, isik: 60 } }
  if (tur === 'sandik') { yap(14, 12); P(g, 1, 3, '#8a5a30', 12, 8); P(g, 1, 3, '#a87440', 12, 2); P(g, 1, 6, '#5a3a1a', 12, 1); P(g, 6, 5, '#d8b050', 2, 3); return { c: cerceve(c), ox: 7, oy: 11 } }
  if (tur === 'varil') { yap(12, 14); elipsGolgeli(g, 6, 7, 4, 6, '#8a5a34', v); P(g, 2, 3, '#4a4a4a', 9, 1); P(g, 2, 10, '#4a4a4a', 9, 1); return { c: cerceve(c), ox: 6, oy: 13 } }
  if (tur === 'cuval') { yap(12, 12); elipsGolgeli(g, 6, 7, 5, 4, '#c8b080', v); P(g, 5, 2, '#a89060', 3, 2); P(g, 5, 3, '#6a4a2a', 3, 1); return { c: cerceve(c), ox: 6, oy: 11 } }
  if (tur === 'sutun') { const r = (TEMA[tema] && TEMA[tema].duvarUst) || '#8a8070'; yap(14, 30); P(g, 2, 26, ton(r, -0.2), 10, 3); P(g, 3, 4, r, 8, 22); P(g, 3, 4, ton(r, 0.25), 2, 22); P(g, 9, 4, ton(r, -0.3), 2, 22); P(g, 2, 2, ton(r, 0.1), 10, 3); return { c: cerceve(c), ox: 7, oy: 28 } }
  if (tur === 'mezar') { yap(12, 14); P(g, 2, 2, '#8a8a90', 8, 11); P(g, 3, 1, '#8a8a90', 6, 1); P(g, 2, 2, '#a8a8b0', 2, 11); P(g, 5, 4, '#5a5a60', 2, 5); P(g, 4, 5, '#5a5a60', 4, 1); return { c: cerceve(c), ox: 6, oy: 13 } }
  if (tur === 'kemik') { yap(14, 8); P(g, 2, 4, '#d8d0c0', 9, 1); P(g, 1, 3, '#d8d0c0', 2, 3); P(g, 10, 3, '#d8d0c0', 2, 3); elips(g, 10, 3, 2, 2, '#e8e0d0'); P(g, 9, 3, '#2a2420'); return { c: cerceve(c), ox: 7, oy: 7 } }
  if (tur === 'yumurta') { yap(12, 14); elipsGolgeli(g, 6, 7, 4, 5, '#d8d0e8', v); P(g, 5, 5, '#a080c0', 2, 1); P(g, 4, 8, '#a080c0', 1, 2); return { c: cerceve(c), ox: 6, oy: 13 } }
  if (tur === 'ag') { yap(28, 28); for (let a = 0; a < 8; a++) cizgiP(g, 14, 14, 14 + Math.cos(a * 0.785) * 13, 14 + Math.sin(a * 0.785) * 13, 'rgba(230,230,245,0.55)'); for (let r = 4; r < 14; r += 4) for (let a = 0; a < 8; a++) cizgiP(g, 14 + Math.cos(a * 0.785) * r, 14 + Math.sin(a * 0.785) * r, 14 + Math.cos((a + 1) * 0.785) * r, 14 + Math.sin((a + 1) * 0.785) * r, 'rgba(230,230,245,0.45)'); return { c, ox: 14, oy: 20, zemin: true } }
  if (tur === 'giris') { // zindan girişi: taş kemerli merdiven
    yap(40, 34); const r = tema === 'kul' ? '#4a3e3c' : tema === 'bataklik' ? '#4e5a50' : tema === 'orman' ? '#5a5e58' : '#8a8478';
    for (let y = 0; y < 30; y++) for (let x = 0; x < 40; x++) { const dx = x - 20, dy = y - 26, d = Math.sqrt(dx * dx * 0.7 + dy * dy); if (d < 21 && d > 11 && y < 30) P(g, x, y, hsh(x >> 2, y >> 2, 3) < 0.5 ? r : ton(r, (hsh(x, y, 1) - 0.5) * 0.3)) }
    for (let y = 12; y < 32; y++) { const w = Math.round(Math.sqrt(Math.max(0, 121 - (y - 26) * (y - 26) * 1.2))); P(g, 20 - w, y, '#0a080c', w * 2, 1) }
    for (let i = 0; i < 4; i++) P(g, 13 + i, 26 + i * 1.3 | 0, ton(r, -0.3 - i * 0.1), 14 - i * 2, 1);
    for (let y = 6; y < 30; y += 4) for (let x = 0; x < 40; x++) { const dx = x - 20, dy = y - 26, d = Math.sqrt(dx * dx * 0.7 + dy * dy); if (d < 21 && d > 11) P(g, x, y, ton(r, -0.35)) }
    P(g, 18, 5, '#c8b060', 4, 3); P(g, 19, 6, '#ffeaa0', 2, 1);
    return { c: cerceve(c), ox: 20, oy: 31 }
  }
  if (tur === 'sunak') { // mühür sunağı
    yap(32, 24); elipsGolgeli(g, 16, 16, 14, 6, '#5a5060', 2); elips(g, 16, 15, 11, 4, v ? '#3a2830' : '#2a3848');
    const rn = v ? '#ff5a30' : '#7ae0ff'; for (let a = 0; a < 12; a++) { const x = 16 + Math.cos(a / 12 * 6.283) * 9, y = 15 + Math.sin(a / 12 * 6.283) * 3; P(g, x, y, rn) }
    P(g, 14, 4, '#6a6070', 4, 11); P(g, 14, 4, '#8a8090', 1, 11); P(g, 15, 1, rn, 2, 3); P(g, 15, 0, '#fff', 2, 1);
    return { c: cerceve(c), ox: 16, oy: 21, isik: 50 }
  }
  if (tur === 'kapi') { // boss odası kapısı (parmaklık)
    yap(T * 3, T + 6); for (let x = 1; x < T * 3; x += 4) { P(g, x, 0, '#5a5a62', 2, T + 6); P(g, x, 0, '#8a8a92', 1, T + 6) } P(g, 0, 3, '#4a4a52', T * 3, 2); P(g, 0, T, '#4a4a52', T * 3, 2);
    return { c: cerceve(c), ox: T * 1.5, oy: T + 5 }
  }
  if (tur === 'tabela') { yap(16, 18); P(g, 7, 6, '#5a3c26', 2, 11); P(g, 1, 2, '#9a7048', 14, 6); P(g, 1, 2, '#b88858', 14, 1); P(g, 3, 4, '#4a3020', 9, 1); return { c: cerceve(c), ox: 8, oy: 17 } }
  if (tur === 'tas_dikili') { yap(14, 26); P(g, 3, 3, '#6a6470', 8, 21); P(g, 4, 1, '#6a6470', 6, 2); P(g, 3, 3, '#8a8490', 2, 21); for (let i = 0; i < 4; i++) P(g, 6, 6 + i * 4, v ? '#ff5a30' : '#a070ff', 2, 2); return { c: cerceve(c), ox: 7, oy: 24, isik: 30 } }
  if (tur === 'kristal') { yap(14, 18); const r = ['#7ae0ff', '#c080ff', '#ff8a5a'][v % 3]; cizgiP(g, 7, 1, 3, 15, r); cizgiP(g, 7, 1, 11, 15, ton(r, -0.3)); for (let y = 2; y < 16; y++) { const w = (y * 0.27) | 0; P(g, 7 - w, y, r, w, 1); P(g, 7, y, ton(r, -0.25), w + 1, 1) } P(g, 6, 3, '#fff', 1, 4); return { c: cerceve(c), ox: 7, oy: 16, isik: 28 } }
  if (tur === 'kitap') { yap(12, 10); P(g, 1, 3, '#6a3a2a', 10, 6); P(g, 2, 2, '#e8dcc0', 8, 6); P(g, 6, 2, '#a89878', 1, 6); for (let i = 0; i < 3; i++) { P(g, 3, 3 + i * 2, '#7a6a5a', 2, 1); P(g, 7, 3 + i * 2, '#7a6a5a', 2, 1) } return { c: cerceve(c), ox: 6, oy: 9 } }
  if (tur === 'sancak') { yap(16, 30); P(g, 3, 2, '#3a2a20', 2, 27); P(g, 3, 2, '#5a4030', 1, 27); const yan = v === 9; P(g, 5, 3, yan ? '#2a2020' : '#6a1010', 9, 14); P(g, 5, 3, yan ? '#3a2a2a' : '#8a1a1a', 9, 2); for (let y = 0; y < 3; y++) P(g, 6 + y * 3, 17, yan ? '#2a2020' : '#6a1010', 2, 2 + (y % 2)); if (!yan) { P(g, 8, 7, '#e8c050', 3, 3); P(g, 9, 6, '#e8c050', 1, 5); P(g, 7, 8, '#e8c050', 5, 1) } P(g, 2, 27, '#3a2a20', 4, 2); return { c: cerceve(c), ox: 4, oy: 28 } }
  // bilinmeyen
  yap(8, 8); P(g, 0, 0, '#f0f', 8, 8); return { c, ox: 4, oy: 7 }
}

// ============================================================
// SİMGELER (game-icons.net, CC BY 3.0) — svg dizesi
// ============================================================
const ICONS = /*ICONS*/{};
function ic(ad, sinif) { const b = ICONS[ad]; if (!b) return ''; return `<svg class="ic ${sinif || ''}" viewBox="0 0 512 512" aria-hidden="true">${b}</svg>` }
