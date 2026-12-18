// ============================================================
// normal.js — HD-2D için yüzey yönü (normal) haritaları
// Her sprite için: kenara uzaklıktan "kubbe" yüksekliği + parlaklıktan
// ince doku → yükseklik farklarından yüzey yönü. Işık bu yönle hesaplanır,
// düz piksel çizim 3B gibi gölgelenir.
// Renk kodu: R = x (sağ +), G = y (ekranda aşağı +), B = z (bakana doğru), A = bayrak
// Zemin bayrakları (A): 255 normal yüzey · 128 su · 204 kendinden ışıklı (lav) · 0 boşluk
// ============================================================
const NORMAL = new WeakMap();

function normalHarita(c) {
  let n = NORMAL.get(c); if (n) return n;
  const w = c.width, h = c.height, src = c.getContext('2d').getImageData(0, 0, w, h).data;
  const N = w * h, d = new Float32Array(N), lum = new Float32Array(N);
  for (let i = 0; i < N; i++) { d[i] = src[i * 4 + 3] > 100 ? 99 : 0; lum[i] = (src[i * 4] * 0.3 + src[i * 4 + 1] * 0.55 + src[i * 4 + 2] * 0.15) / 255 }
  // kenara uzaklık (iki geçişli yaklaşık öklid)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!d[i]) continue; let m = d[i]; if (x > 0) m = Math.min(m, d[i - 1] + 1); if (y > 0) { m = Math.min(m, d[i - w] + 1); if (x > 0) m = Math.min(m, d[i - w - 1] + 1.41); if (x < w - 1) m = Math.min(m, d[i - w + 1] + 1.41) } if (x === 0 || y === 0) m = Math.min(m, 1); d[i] = m }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; if (!d[i]) continue; let m = d[i]; if (x < w - 1) m = Math.min(m, d[i + 1] + 1); if (y < h - 1) { m = Math.min(m, d[i + w] + 1); if (x < w - 1) m = Math.min(m, d[i + w + 1] + 1.41); if (x > 0) m = Math.min(m, d[i + w - 1] + 1.41) } if (x === w - 1 || y === h - 1) m = Math.min(m, 1); d[i] = m }
  const R = Math.max(2, Math.min(7, Math.min(w, h) * 0.22)), hg = new Float32Array(N);
  for (let i = 0; i < N; i++) { if (!d[i]) continue; const t = Math.min(d[i], R) / R; hg[i] = Math.sqrt(1 - (1 - t) * (1 - t)) * R * 0.9 + lum[i] * 1.4 }
  const out = tuval(w, h), og = out.getContext('2d'), im = og.createImageData(w, h), o = im.data;
  const H = (x, y) => { x = x < 0 ? 0 : x >= w ? w - 1 : x; y = y < 0 ? 0 : y >= h ? h - 1 : y; return hg[y * w + x] };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!d[i]) continue;
    // saydam komşu yerine merkezin yüksekliği: kenarlar yumuşak yuvarlansın
    const hx = (src[(i + 1) * 4 + 3] > 100 && x < w - 1 ? H(x + 1, y) : 0) - (x > 0 && src[(i - 1) * 4 + 3] > 100 ? H(x - 1, y) : 0);
    const hy = (y < h - 1 && src[(i + w) * 4 + 3] > 100 ? H(x, y + 1) : 0) - (y > 0 && src[(i - w) * 4 + 3] > 100 ? H(x, y - 1) : 0);
    let nx = -hx * 0.5, ny = -hy * 0.5, nz = 1; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    o[i * 4] = (nx * 0.5 + 0.5) * 255; o[i * 4 + 1] = (ny * 0.5 + 0.5) * 255; o[i * 4 + 2] = (nz * 0.5 + 0.5) * 255; o[i * 4 + 3] = src[i * 4 + 3];
  }
  og.putImageData(im, 0, 0);
  NORMAL.set(c, out); return out
}

// Zemin: parlaklıktan yükseklik; duvar yüzleri bakana dönük; su, lav, boşluk bayrakları
function zeminNormalCiz(H) {
  const c = H.zeminTuval, w = c.width, h = c.height, src = c.getContext('2d').getImageData(0, 0, w, h).data;
  const N = w * h, l = new Float32Array(N);
  for (let i = 0; i < N; i++) l[i] = (src[i * 4] * 0.3 + src[i * 4 + 1] * 0.55 + src[i * 4 + 2] * 0.15) / 255;
  const out = tuval(w, h), og = out.getContext('2d'), im = og.createImageData(w, h), o = new Uint32Array(im.data.buffer);
  const lavTema = H.tip === 'acik' && H.tema === 'kul';
  for (let ty = 0; ty < H.h; ty++) for (let tx = 0; tx < H.w; tx++) {
    const k = H.karo(tx, ty);
    let bnx = 0, bny = 0, bnz = 1, bayrak = 255, guc = 0.9;
    if (k === K.BOS) bayrak = 0;
    else if (k === K.SU) { bayrak = lavTema ? 204 : 128; guc = 0.6 }
    else if (k === K.LAV) { bayrak = 204; guc = 0.6 }
    else if (k === K.DUVAR) { const alt = H.karo(tx, ty + 1); if (alt !== K.DUVAR && alt !== K.BOS) { bnx = 0; bny = 0.62; bnz = 0.78; guc = 1.2 } }
    else if (k === K.YOL || k === K.TAS || k === K.TAS2 || k === K.KOPRU) guc = 1.4;
    for (let y = ty * T; y < ty * T + T; y++) for (let x = tx * T; x < tx * T + T; x++) {
      const i = y * w + x;
      const gx = (x < w - 1 ? l[i + 1] : l[i]) - (x > 0 ? l[i - 1] : l[i]), gy = (y < h - 1 ? l[i + w] : l[i]) - (y > 0 ? l[i - w] : l[i]);
      let nx = bnx - gx * guc, ny = bny - gy * guc, nz = bnz; const m = Math.hypot(nx, ny, nz); nx /= m; ny /= m; nz /= m;
      o[i] = ((bayrak << 24) | (Math.round((nz * 0.5 + 0.5) * 255) << 16) | (Math.round((ny * 0.5 + 0.5) * 255) << 8) | Math.round((nx * 0.5 + 0.5) * 255)) >>> 0;
    }
  }
  og.putImageData(im, 0, 0);
  H.zeminNormal = out;
}
