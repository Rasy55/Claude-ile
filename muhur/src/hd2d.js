// ============================================================
// hd2d.js — "3B gibi 2B" görüntü (HD-2D)
// Dünya üç düşük çözünürlüklü katmana çizilir:
//   renk (EKRAN), yüzey yönü (NRM, normal.js) ve ışıksız katman (UNL: efektler, uyarılar).
// WebGL2 bunları birleştirir: güneş + nokta ışıklar (yansıma, kenar ışığı), bulut gölgesi,
// su yansıması, kendinden ışıklı lav; sonra tam çözünürlükte parıltı (bloom), alan derinliği
// (üst/alt bulanık, tilt-shift), renk ayarı, sis, vinyet ve ince gren. Kamera kesirli kayar.
// Ayrıca (her kalitede): güneş gölgeleri, rüzgârda sallanan ağaç ve otlar, vuruşta ezilme.
// Kalite: 'hd' (hepsi) · 'orta' (ışık ve gölge, son işlem yok) · 'klasik' (eski çizim)
// ============================================================
const HD = { ok: false, kalite: 'klasik', gl: null };
let NRM, NG, UNL, UNG;

// tema ayarları: ortam, güneş, son işlem
const HD_TEMA = {
  cayir: { amb: [0.40, 0.43, 0.52], gun: [0.86, 0.80, 0.68], gunYon: [-0.45, -0.55, 0.70], bulut: 0.35, dof: 0.75, sis: [0.80, 0.86, 0.95], sisG: 0.20, renk: [1.04, 1.0, 0.94], doy: 1.12, kontrast: 1.06, isinlar: 0.10 },
  orman: { amb: [0.34, 0.40, 0.42], gun: [0.80, 0.84, 0.66], gunYon: [-0.35, -0.60, 0.72], bulut: 0.45, dof: 0.85, sis: [0.62, 0.78, 0.74], sisG: 0.30, renk: [0.96, 1.03, 0.98], doy: 1.05, kontrast: 1.08, isinlar: 0.22 },
  tepe: { amb: [0.42, 0.42, 0.46], gun: [0.86, 0.80, 0.70], gunYon: [-0.55, -0.45, 0.70], bulut: 0.30, dof: 0.7, sis: [0.86, 0.86, 0.84], sisG: 0.22, renk: [1.0, 1.0, 0.97], doy: 0.98, kontrast: 1.07, isinlar: 0.06 },
  bataklik: { amb: [0.26, 0.32, 0.32], gun: [0.55, 0.60, 0.55], gunYon: [-0.25, -0.50, 0.83], bulut: 0.5, dof: 0.9, sis: [0.45, 0.56, 0.48], sisG: 0.42, renk: [0.94, 1.02, 0.96], doy: 0.92, kontrast: 1.10, isinlar: 0.0 },
  kul: { amb: [0.40, 0.33, 0.34], gun: [0.78, 0.52, 0.38], gunYon: [0.40, -0.50, 0.77], bulut: 0.4, dof: 0.85, sis: [0.42, 0.22, 0.18], sisG: 0.3, renk: [1.0, 0.97, 0.97], doy: 0.92, kontrast: 1.12, isinlar: 0.0 },
  zindan: { amb: [0.28, 0.26, 0.33], gun: [0, 0, 0], gunYon: [0, 0, 1], bulut: 0, dof: 0.9, sis: [0.05, 0.04, 0.08], sisG: 0.25, renk: [1.0, 0.98, 1.02], doy: 1.0, kontrast: 1.12, isinlar: 0 }
};
function hdTema(H) { H = H || W.harita; return H.tip === 'zindan' ? HD_TEMA.zindan : HD_TEMA[H.tema] || HD_TEMA.cayir }

// ------------------------------------------------------------
// ÇİFT BAĞLAM: renk katmanına ne çizilirse, sprite'ın yüzey yönü de normal katmanına çizilir
// ------------------------------------------------------------
function CiftG(a, n) { this.a = a; this.n = n }
for (const p of ['fillStyle', 'strokeStyle', 'lineWidth', 'font', 'textAlign', 'lineDashOffset', 'globalCompositeOperation', 'imageSmoothingEnabled'])
  Object.defineProperty(CiftG.prototype, p, { get() { return this.a[p] }, set(v) { this.a[p] = v } });
Object.defineProperty(CiftG.prototype, 'globalAlpha', { get() { return this.a.globalAlpha }, set(v) { this.a.globalAlpha = v; this.n.globalAlpha = v } });
for (const m of ['fillRect', 'beginPath', 'ellipse', 'arc', 'fill', 'stroke', 'moveTo', 'lineTo', 'closePath', 'setLineDash', 'createRadialGradient', 'createLinearGradient', 'arcTo', 'clip', 'strokeText', 'fillText', 'measureText'])
  CiftG.prototype[m] = function (...x) { return this.a[m](...x) };
for (const m of ['save', 'restore', 'translate', 'rotate', 'scale', 'setTransform'])
  CiftG.prototype[m] = function (...x) { this.a[m](...x); this.n[m](...x) };
CiftG.prototype.drawImage = function (img, ...x) { this.a.drawImage(img, ...x); if (img._nm && this.a.globalCompositeOperation === 'source-over') { const n = normalHazir(img); if (n) this.n.drawImage(n, ...x) } };
// Normal haritası yoksa bu kare çizilmez (altındaki zeminin yönü görünür) ve kuyruğa girer;
// kuyruk her karede en çok ~1.5 ms işlenir: yeni bir yaratık ekrana girince kare takılmaz.
const NM_KUYRUK = new Set();
function normalHazir(img) { const n = NORMAL.get(img); if (n) return n; NM_KUYRUK.add(img); return null }
function normalKuyrukIsle(butce) { const t = performance.now(); for (const img of NM_KUYRUK) { NM_KUYRUK.delete(img); normalHarita(img); if (performance.now() - t > butce) break } }

// ------------------------------------------------------------
// GÜNEŞ GÖLGELERİ, RÜZGÂR, EZİLME (her kalitede)
// ------------------------------------------------------------
const GOLGESIZ = new Set(['ot', 'ag', 'giris', 'ates', 'kemik', 'yaprak']);
function gunesVar() { const H = W.harita; return H.tip === 'acik' }
function siluet(s) { return renkliSprite(s, '#0a0c18') }
function gunesGolgesi(g, s, x, y, yuk, H) { // (x,y): ayak noktası ekranda
  const t = hdTema(H), kx = t.gunYon[0] * 1.0, ky = t.gunYon[1] * 0.62;
  g.save(); g.globalAlpha = 0.5 * (yuk || 1);
  g.setTransform(1, 0, kx, ky, x, y); g.drawImage(siluet(s), -s.ox, -s.oy);
  g.restore();
}
// Salınım kareleri önbellekte: k = salınım × 2 (−5…5). Üst yarı tam, alt yarı yarım kayar; tek çizim yeter.
const SAL_PAY = 4, SAL = new WeakMap();
function salinan(s, k, kat) {
  let m = SAL.get(s); if (!m) SAL.set(s, m = {}); if (m[k]) return m[k];
  const w = s.c.width, h = s.c.height, c = tuval(w + SAL_PAY * 2, h), g = c.getContext('2d'), bh = Math.ceil(h / 2);
  g.drawImage(s.c, 0, 0, w, bh, SAL_PAY + Math.round(k / 2 * kat), 0, w, bh);
  g.drawImage(s.c, 0, bh, w, h - bh, SAL_PAY + Math.round(k / 4 * kat), bh, w, h - bh);
  c._nm = true; return m[k] = c
}
function ruzgar(n) { const t = W.zaman; return Math.sin(t * 1.7 + n.x * 0.045 + n.y * 0.02) * 0.9 + Math.sin(t * 0.6 + n.x * 0.01) * 0.7 }
// nesne çizimi: ağaç, çalı ve ot rüzgârda üç bant halinde salınır; ot oyuncu geçince eğilir; gün ışığında gölge düşer
{ const _f = nesneCiz; nesneCiz = function (g, n) {
  const tur = n.tur;
  if (!(tur === 'agac' || tur === 'cali' || tur === 'ot')) return _f(g, n);
  if (n.alindi) return;
  const H = W.harita, s = nesneSprite(tur, H.tema, n.v, 0);
  let x = ekranX(n.x + (n.dx || 0) - s.ox), y = ekranY(n.y - s.oy);
  let sal = ruzgar(n) * (tur === 'ot' ? 1.3 : tur === 'cali' ? 0.6 : 1);
  if (tur === 'ot') { const o = W.oyuncu, d = o.x - n.x; if (Math.abs(d) < 9 && Math.abs(o.y - n.y) < 6) sal -= Math.sign(d || 1) * 3 }
  const saydam = tur === 'agac' && W.oyuncu.y < n.y - 2 && Math.abs(W.oyuncu.x - n.x) < s.c.width / 2 && W.oyuncu.y > n.y - s.c.height + 4;
  if (saydam) g.globalAlpha = 0.55;
  const k = Math.max(-5, Math.min(5, Math.round(sal * 2))), sw = salinan(s, k, tur === 'agac' ? 1.4 : 1);
  g.drawImage(sw, x - SAL_PAY, y);
  g.globalAlpha = 1;
} }
// vuruşta ezilme, saldırıda öne atılma, gün ışığında gölge
{ const _f = varlikCiz; varlikCiz = function (g, v) {
  if (v.olu) return _f(g, v);
  let sx = 1, sy = 1, ox = 0, oy = 0;
  if (v.geri && v.geri.t > 0) { const f = v.geri.t / 0.1; sx = 1 + 0.08 * f; sy = 1 - 0.1 * f }
  if (v.anim.vurT > 0.12) { const h = v.oyuncu ? v.hedef : v.saldirgan; if (h) { const a = aci(v, h), f = Math.sin((0.3 - v.anim.vurT) / 0.18 * Math.PI); ox = Math.cos(a) * 2 * f; oy = Math.sin(a) * 1.5 * f } }
  if (v.anim.poz === 'yuru' && !v.olu) sy *= 1 + Math.sin(v.anim.t * 18) * 0.025;
  if (sx === 1 && sy === 1 && !ox && !oy) return _f(g, v);
  const fx = ekranX(v.x), fy = ekranY(v.y);
  g.save(); g.translate(fx + Math.round(ox), fy + Math.round(oy)); g.scale(sx, sy); g.translate(-fx, -fy);
  const r = _f(g, v); g.restore(); return r
} }

// ------------------------------------------------------------
// WEBGL2
// ------------------------------------------------------------
const HD_VS = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = vec2(p.x*0.5+0.5, 0.5-p.y*0.5); gl_Position = vec4(p,0.,1.); }`;
// 1) ışık geçişi (düşük çözünürlük)
const HD_ISIK = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D A, N, U, Z; uniform vec2 res, kam; uniform vec3 amb, gun, gunYon; uniform float t, bulut, su;
uniform int n; uniform vec4 LP[48]; uniform vec4 LC[48];
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float gur(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec2 px = uv*res; vec4 nn = texture(N, uv);
  if (nn.a < 0.5) { ivec2 zp = ivec2(floor(px + kam)), zs = textureSize(Z, 0); nn = (zp.x < 0 || zp.y < 0 || zp.x >= zs.x || zp.y >= zs.y) ? vec4(0.) : texelFetch(Z, zp, 0); } else nn.a = 1.;
  float bay = nn.a;
  vec3 nr = dot(nn.rgb,nn.rgb) < 0.01 ? vec3(0.,0.,1.) : normalize(nn.rgb*2.-1.); vec4 a = texture(A, uv);
  bool suMu = bay > 0.45 && bay < 0.56, lav = bay > 0.75 && bay < 0.85;
  vec3 spec = vec3(0.);
  if (suMu) {
    vec2 w = px + kam; float d1 = sin(w.y*0.55 + t*2.2 + sin(w.x*0.12)*2.) , d2 = cos(w.x*0.35 - t*1.6);
    vec2 of = vec2(d1*0.9, 0.)/res;
    vec3 yans = texture(A, uv + of + vec2(0., -9.*(1.+0.15*d2))/res).rgb;
    a.rgb = mix(texture(A, uv + of).rgb, yans*vec3(0.75,0.85,0.95), 0.28*su);
    nr = normalize(vec3(d1*0.18, d2*0.18, 1.));
  }
  vec3 L = amb;
  float cl = 1.;
  if (bulut > 0.) { vec2 w = (px + kam)*0.012 + vec2(t*0.035, t*0.012); cl = mix(1., 0.55, smoothstep(0.45, 0.75, gur(w)*0.65 + gur(w*2.3)*0.35) * bulut); }
  float ns = max(dot(nr, normalize(gunYon)), 0.);
  L += gun * ns * cl;
  L += gun * pow(1.-nr.z, 2.) * 0.18 * cl; // kenar ışığı
  spec += gun * pow(max(dot(nr, normalize(normalize(gunYon)+vec3(0,0,1))),0.), 30.) * 0.18 * cl * a.a;
  for (int i = 0; i < 48; i++) { if (i >= n) break;
    vec3 d = vec3(LP[i].xy - px, LP[i].z); float r = LP[i].w, dist = length(d.xy);
    float at = clamp(1. - dist/r, 0., 1.); at *= at; if (at <= 0.) continue;
    vec3 l = normalize(d); float nl = max(dot(nr, l), 0.);
    L += LC[i].rgb * LC[i].a * at * (0.35 + 0.95*nl);
    spec += LC[i].rgb * LC[i].a * at * pow(max(dot(nr, normalize(l+vec3(0,0,1))),0.), 24.) * 0.4;
  }
  vec3 c = a.rgb * L + spec;
  if (lav) c = a.rgb*(1.0+0.12*sin(t*2.+px.x*0.2+px.y*0.13)) + vec3(0.06,0.015,0.);
  vec4 u = texture(U, uv); c = c*(1.-u.a) + u.rgb;
  o = vec4(c, 1.);
}`;
// 2) bulanıklaştırma (yarım çözünürlük, iki yönde)
const HD_BULAN = `#version 300 es
precision mediump float; in vec2 uv; out vec4 o; uniform sampler2D S; uniform vec2 yon; uniform float cevir;
void main(){ vec2 u = cevir > 0.5 ? vec2(uv.x, 1.-uv.y) : uv; vec4 c = texture(S,u)*0.227;
  c += (texture(S,u+yon*1.38)+texture(S,u-yon*1.38))*0.316; c += (texture(S,u+yon*3.23)+texture(S,u-yon*3.23))*0.07; o = c; }`;
// 3) son birleştirme (ekran çözünürlüğü)
const HD_SON = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D L, B; uniform vec2 dres, kes, ekran; uniform float olcek, t, dof, sisG, doy, kontrast, isinlar, bloom, tehlike, sonIslem;
uniform vec3 sis, renk;
float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec2 sp = vec2(uv.x, uv.y)*ekran; // ekran pikseli, üst sol köken
  vec2 lp = sp/olcek + kes;         // düşük çözünürlük pikseli (kesirli kamera kayması)
  vec2 ip = floor(lp) + 0.5;
  vec3 c = texture(L, vec2(ip.x/dres.x, 1.-ip.y/dres.y)).rgb;
  if (sonIslem > 0.5) {
    vec2 bu = vec2(lp.x/dres.x, 1.-lp.y/dres.y);
    vec3 bl = texture(B, bu).rgb;
    float m = smoothstep(0.2, 0.5, abs(uv.y - 0.5)) * dof;          // tilt-shift
    c = mix(c, bl, m);
    c += max(bl - 0.62, 0.) * bloom;                                    // parıltı
    float ust = pow(clamp(1.-uv.y*1.6, 0., 1.), 2.);                    // uzak (üst) pus
    c = mix(c, sis, ust*sisG);
    if (isinlar > 0.) { float s = sin((uv.x*0.8 + uv.y*0.55)*22. + t*0.4) * sin((uv.x*0.8 + uv.y*0.55)*7.3 - t*0.25); c += vec3(1.,0.95,0.8) * max(s,0.) * isinlar * (1.-uv.y) * 0.5; }
  }
  c *= renk;
  float gri = dot(c, vec3(0.299,0.587,0.114)); c = mix(vec3(gri), c, doy);
  c = (c-0.5)*kontrast + 0.5;
  vec2 v = uv-0.5; c *= 1. - dot(v,v)*0.55;                             // vinyet
  if (tehlike > 0.) c = mix(c, vec3(0.6,0.02,0.02)*gri*2., tehlike * smoothstep(0.15,0.75,length(v)*1.3));
  c += (h21(sp + fract(t)*91.) - 0.5) * 0.022;                         // gren
  o = vec4(clamp(c,0.,1.), 1.);
}`;

function hdDerle(gl, fs) {
  const sh = (tip, kod) => { const s = gl.createShader(tip); gl.shaderSource(s, kod); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s };
  const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, HD_VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i), ad = a.name.replace('[0]', ''); u[ad] = gl.getUniformLocation(p, a.name) }
  return { p, u: new Proxy(u, { get: (o, k) => o[k] || null }) }
}
function hdDoku(gl, filtre) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filtre); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filtre); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t }
function hdHedef(gl, w, h, filtre) { const t = hdDoku(gl, filtre); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h } }

function hdKur() {
  const tv = document.createElement('canvas'); tv.id = 'oyunGL'; tv.setAttribute('aria-hidden', 'true'); tv.style.pointerEvents = 'none';
  EKRAN.parentNode.insertBefore(tv, EKRAN.nextSibling);
  const gl = tv.getContext('webgl2', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl) { tv.remove(); return false }
  try {
    HD.gl = gl; HD.tv = tv;
    HD.pIsik = hdDerle(gl, HD_ISIK); HD.pBulan = hdDerle(gl, HD_BULAN); HD.pSon = hdDerle(gl, HD_SON);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    HD.tA = hdDoku(gl, gl.NEAREST); HD.tN = hdDoku(gl, gl.NEAREST); HD.tU = hdDoku(gl, gl.NEAREST); HD.tZ = hdDoku(gl, gl.NEAREST);
    HD.LP = new Float32Array(48 * 4); HD.LC = new Float32Array(48 * 4);
  } catch (e) { console.warn('HD-2D kapalı:', e.message); tv.remove(); HD.gl = null; return false }
  NRM = tuval(10, 10); NG = NRM.getContext('2d'); UNL = tuval(10, 10); UNG = UNL.getContext('2d');
  tv.addEventListener('webglcontextlost', e => { e.preventDefault(); kaliteAyarla('klasik') });
  return true
}
function hdBoyut() {
  if (!HD.gl) return;
  const gl = HD.gl, w = KAM.w + 2, h = KAM.h + 2;
  for (const c of [EKRAN, NRM, UNL]) { c.width = w; c.height = h }
  EG.imageSmoothingEnabled = false; NG.imageSmoothingEnabled = false; UNG.imageSmoothingEnabled = false;
  const q = HD.kalite === 'hd' ? Math.min(1.5, devicePixelRatio || 1) : 1;
  HD.tv.width = Math.round(innerWidth * q); HD.tv.height = Math.round(innerHeight * q); HD.tv.style.width = innerWidth + 'px'; HD.tv.style.height = innerHeight + 'px'; HD.q = q;
  HD.L = hdHedef(gl, w, h, gl.LINEAR);
  const bw = Math.max(2, w >> 1), bh = Math.max(2, h >> 1); HD.B0 = hdHedef(gl, bw, bh, gl.LINEAR); HD.B1 = hdHedef(gl, bw, bh, gl.LINEAR);
}
{ const _f = boyutla; boyutla = function () { const r = _f(); if (HD.ok) hdBoyut(); return r } }

function kaliteAyarla(k) {
  if (k !== 'klasik' && !HD.gl && !hdKur()) k = 'klasik';
  HD.kalite = k; HD.ok = k !== 'klasik'; KAM.akici = HD.ok;
  EKRAN.style.opacity = HD.ok ? '0' : ''; // olaylar yine EKRAN'a gelir (GL tuvali tıklamayı geçirir) if (HD.tv) HD.tv.style.display = HD.ok ? 'block' : 'none';
  boyutla(); if (!HD.ok) { EKRAN.width = KAM.w; EKRAN.height = KAM.h; EG.imageSmoothingEnabled = false }
  AYAR.grafik = k; ayarYaz(AYAR);
}
{ const _f = ekranKur; ekranKur = function () { const r = _f(); const istenen = AYAR.grafik || 'hd'; kaliteAyarla(istenen); return r } }
// harita yüklenince zeminin normal haritası
{ const _f = zeminCiz; zeminCiz = function (H) { const r = _f(H); zeminNormalCiz(H); if (H.tip === 'acik') statikGolgeler(H); return r } }
// Hareket etmeyen nesnelerin güneş gölgeleri harita yüklenirken bir kez zemine çizilir (her karede yüzlerce çizim yerine)
function statikGolgeler(H) {
  const g = H.zeminTuval.getContext('2d'), etk = new Set((H.etkilesimler || []).map(e => e.nesne));
  for (const n of H.nesneler) { if (GOLGESIZ.has(n.tur) || etk.has(n)) continue; const s = nesneSprite(n.tur, H.tema, n.v, 0); if (s.c.height <= 9) continue; gunesGolgesi(g, s, Math.round(n.x + (n.dx || 0)), Math.round(n.y), n.tur === 'agac' || n.tur === 'ev' ? 1 : 0.75, H); n.golgeli = true }
}

// ------------------------------------------------------------
// HD ÇİZİM
// ------------------------------------------------------------
{ const _klasik = ciz; ciz = function () {
  if (!HD.ok) return _klasik();
  hdCiz();
} }
function hdCiz() {
  const H = W.harita, A = EG, Nn = NG, U = UNG, cw = EKRAN.width, ch = EKRAN.height;
  const cx = Math.round(KAM.ix - KAM.sx), cy = Math.round(KAM.iy - KAM.sy);
  A.setTransform(1, 0, 0, 1, 0, 0); Nn.setTransform(1, 0, 0, 1, 0, 0); U.setTransform(1, 0, 0, 1, 0, 0);
  A.globalAlpha = 1; A.globalCompositeOperation = 'source-over'; A.fillStyle = '#07060a'; A.fillRect(0, 0, cw, ch);
  Nn.globalAlpha = 1; Nn.clearRect(0, 0, cw, ch); U.clearRect(0, 0, cw, ch);
  A.drawImage(H.zeminTuval, cx, cy, cw, ch, 0, 0, cw, ch);
  const L = new CiftG(A, Nn);
  suParilti(U);
  efektZeminCiz(L);           // yanıklar renkte, şok halkaları da (ışıklı katmanda "lighter" ile parlar)
  for (const a of W.alanlar) alanCiz(U, a);
  const liste = [];
  for (const n of H.nesneler) if (gorunur(n.x, n.y)) liste.push({ y: n.y, n });
  for (const v of W.varliklar) if (gorunur(v.x, v.y, 60)) liste.push({ y: v.y + (v.olu ? -100 : 0), v });
  if (H.kapi && H.kapi.kapali) liste.push({ y: H.kapi.y, kapi: true });
  liste.sort((a, b) => a.y - b.y);
  for (const l of liste) if (l.v && !l.v.olu) golgeCiz(A, l.v);
  // güneş gölgeleri: önce topla (çizim sırasında), sonra hepsini sprite'lardan önce çiz
  if (gunesVar()) { for (const l of liste) { if (l.n && !l.n.alindi && !l.n.golgeli && !GOLGESIZ.has(l.n.tur)) { const s = nesneSprite(l.n.tur, H.tema, l.n.v, 0); if (s.c.height > 9) gunesGolgesi(A, s, ekranX(l.n.x + (l.n.dx || 0)), ekranY(l.n.y), l.n.tur === 'agac' || l.n.tur === 'ev' ? 1 : 0.75) } else if (l.v && !l.v.olu) { const s = varlikSprite(l.v); gunesGolgesi(A, s, ekranX(l.v.x), ekranY(l.v.y), (l.v.gorunum.gen === 'ruh' || l.v.gorunum.gen === 'kus') ? 0.4 : 0.9) } } }
  efektArkaCiz(U);
  const hedef = W.oyuncu.hedef;
  if (hedef && !hedef.olu) hedefHalkasi(U, hedef);
  for (const l of liste) {
    if (l.n) nesneCiz(L, l.n);
    else if (l.kapi) { const s = nesneSprite('kapi', H.tema, 0); L.drawImage(s.c, ekranX(H.kapi.x - s.ox), ekranY(H.kapi.y - s.oy)) }
    else varlikCiz(L, l.v);
  }
  { const o = W.oyuncu; if (!o.olu && W.varliklar.some(v => (v.boss || v.r >= 8) && !v.olu && v.y > o.y && Math.abs(v.x - o.x) < 24 && v.y - o.y < 30)) { const sp = varlikSprite(o); U.globalAlpha = 0.45; U.drawImage(sp.c, ekranX(o.x) - sp.ox, ekranY(o.y) - sp.oy); U.globalAlpha = 1 } }
  for (const m of W.mermiler) mermiCiz(U, m);
  efektUstCiz(U);
  parcacikCiz(U);
  havaCiz(U);
  for (const v of W.varliklar) if (v.dusman && !v.olu && !v.boss && gorunur(v.x, v.y) && (v.savasta || v === hedef || v.hp < v.hpMax)) cubukCiz(U, v);
  for (const v of W.varliklar) if (v.npc && gorunur(v.x, v.y)) gorevIsareti(U, v);
  if (W.flashEkran) { const f = W.flashEkran; U.fillStyle = `rgba(${f.renk},${Math.min(0.6, f.t * 1.6)})`; U.fillRect(0, 0, cw, ch); f.t -= W.dt; if (f.t <= 0) W.flashEkran = null }
  efektSinema(U);
  hdIsiklariTopla();
  if (!HD.gpuAtla) hdGpu(cw, ch);
  else { A.getImageData(0, 0, 1, 1); Nn.getImageData(0, 0, 1, 1); U.getImageData(0, 0, 1, 1) } // ölçüm: GPU'ya göndermeden tuvalleri boşalt (yüklemedeki gibi)
  normalKuyrukIsle(1.5);
  ustCiz();
}

// ışık kaynakları → GPU dizisi
function hdIsik(x, y, z, r, renk, guc) {
  if (HD.nL >= 48) return; const i = HD.nL++ * 4, [R_, G_, B_] = hex2rgb(renk.length > 7 ? renk.slice(0, 7) : renk);
  HD.LP[i] = ekranX(x) + 0.5; HD.LP[i + 1] = ekranY(y) + 0.5; HD.LP[i + 2] = z; HD.LP[i + 3] = r;
  HD.LC[i] = 0.25 + R_ / 340; HD.LC[i + 1] = 0.25 + G_ / 340; HD.LC[i + 2] = 0.25 + B_ / 340; HD.LC[i + 3] = guc;
}
function hdIsiklariTopla() {
  HD.nL = 0; const H = W.harita, o = W.oyuncu, zindan = H.tip === 'zindan', karanlik = zindan || TEMA[H.tema].gece > 0.3;
  if (zindan || karanlik) hdIsik(o.x, o.y - 10, 26, zindan ? 160 : 130, '#ffe2b8', zindan ? 1.0 : 0.42);
  for (const l of H.isiklar) if (gorunur(l.x, l.y, 90)) hdIsik(l.x, l.y, 22, l.r * 1.45, l.renk, (l.titre ? 1.1 + Math.sin(W.zaman * 9 + l.x) * 0.08 + Math.sin(W.zaman * 23 + l.y) * 0.05 : 1) * (zindan ? 1.3 : karanlik ? 0.9 : 0.4));
  for (const m of W.mermiler) if (!m.ok && gorunur(m.x, m.y)) hdIsik(m.x, m.y, 10, 46, m.renk, 1.1);
  for (const l of W.anlikIsik) { const p = l.t / l.omur; if (gorunur(l.x, l.y, 60)) hdIsik(l.x, l.y, 14, l.r * 1.4, l.renk, (1 - p) * 0.95) }
  for (const [x, y, r, renk] of (W._buyuIsik || [])) hdIsik(x, y, 12, r * 2.6, renk, 0.9); W._buyuIsik = [];
  for (const a of W.alanlar) if (gorunur(a.x, a.y, 60) && (a.faz === 'kalici' || a.toplam - a.kalan > a.toplam * 0.5)) hdIsik(a.x, a.y, 10, Math.min(90, (a.r || 30) * 1.3), a.renk || (a.dost ? '#ffe08a' : '#ff5a2a'), a.faz === 'kalici' ? 0.55 : 0.4);
  for (const v of W.varliklar) if (!v.olu && gorunur(v.x, v.y, 40)) {
    if (v.gorunum.gen === 'ruh') hdIsik(v.x, v.y - 12, 14, 52, v.gorunum.p.renk2 || v.gorunum.p.renk, 0.9);
    else if (v.boss) hdIsik(v.x, v.y - 20, 30, 90, '#ffd0a0', 0.35);
    else if (v.npc && karanlik) hdIsik(v.x, v.y - 10, 20, 40, '#ffe0b0', 0.3);
    for (const b of v.buffs) if (b.gorsel && b.kalan > 0) { hdIsik(v.x, v.y - 10, 14, 44, { buz: '#9ad8ff', nur: '#ffe08a', su: '#40c0b0', alev: '#ff9a3a', kanat: '#fff0b0' }[b.gorsel] || '#ffffff', 0.8); break }
  }
  // lav kendi çevresini aydınlatır (görünen lav karolarından seyrek örnek)
  { const lavSu = H.tip === 'acik' && H.tema === 'kul', x0 = Math.floor(KAM.x / T), y0 = Math.floor(KAM.y / T), x1 = x0 + Math.ceil(KAM.w / T), y1 = y0 + Math.ceil(KAM.h / T); let n = 0;
    for (let ty = y0 - 1; ty <= y1 + 1 && n < 10; ty += 3) for (let tx = x0 - 1; tx <= x1 + 1 && n < 10; tx += 3) { const k = H.karo(tx, ty); if (k === K.LAV || (lavSu && k === K.SU)) { hdIsik(tx * T + 8, ty * T + 8, 8, 70, '#ff7a2a', 0.55 + Math.sin(W.zaman * 1.7 + tx) * 0.08); n++ } } }
  // ışık yayan parçacıklar (alev, kıvılcım) — birkaç tanesi
  let k = 0; for (const p of W.parcaciklar) { if (k > 8) break; if (p.yc < 0 && p.t < p.omur * 0.4 && p.boy >= 2) { hdIsik(p.x, p.y, 8, 22, p.renk.length === 7 ? p.renk : '#ffb060', 0.45); k++ } }
}

function hdGpu(cw, ch) {
  const gl = HD.gl, t = hdTema(), H = W.harita;
  // dokuları yükle
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, HD.tA); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, EKRAN);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, HD.tN); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, NRM);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, HD.tU); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, UNL);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  // 1) ışık
  let p = HD.pIsik; gl.useProgram(p.p); gl.bindFramebuffer(gl.FRAMEBUFFER, HD.L.f); gl.viewport(0, 0, cw, ch);
  if (HD.zH !== H) { HD.zH = H; gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, HD.tZ); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, H.zeminNormal) }
  gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, HD.tZ);
  gl.uniform1i(p.u.A, 0); gl.uniform1i(p.u.N, 1); gl.uniform1i(p.u.U, 2); gl.uniform1i(p.u.Z, 3);
  gl.uniform2f(p.u.res, cw, ch); gl.uniform2f(p.u.kam, Math.round(KAM.ix - KAM.sx), Math.round(KAM.iy - KAM.sy));
  const karanlikEk = W.karanlikEk || 0;
  gl.uniform3f(p.u.amb, t.amb[0] * (1 - karanlikEk), t.amb[1] * (1 - karanlikEk), t.amb[2] * (1 - karanlikEk)); gl.uniform3fv(p.u.gun, t.gun); gl.uniform3fv(p.u.gunYon, t.gunYon);
  gl.uniform1f(p.u.t, W.zaman); gl.uniform1f(p.u.bulut, HD.kalite === 'hd' ? t.bulut : 0); gl.uniform1f(p.u.su, 1);
  gl.uniform1i(p.u.n, HD.nL); gl.uniform4fv(p.u.LP, HD.LP); gl.uniform4fv(p.u.LC, HD.LC);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  const son = HD.kalite === 'hd';
  if (son) {
    // 2) bulanıklık: L → B0 (yatay) → B1 (dikey) → B0 (yatay, daha geniş)
    p = HD.pBulan; gl.useProgram(p.p); gl.uniform1i(p.u.S, 0); gl.activeTexture(gl.TEXTURE0);
    const gec = (kaynak, hedef, yx, yy, cevir) => { gl.bindFramebuffer(gl.FRAMEBUFFER, hedef.f); gl.viewport(0, 0, hedef.w, hedef.h); gl.bindTexture(gl.TEXTURE_2D, kaynak.t); gl.uniform2f(p.u.yon, yx / kaynak.w, yy / kaynak.h); gl.uniform1f(p.u.cevir, cevir); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4) };
    gec(HD.L, HD.B0, 1, 0, 1); gec(HD.B0, HD.B1, 0, 1, 1); gec(HD.B1, HD.B0, 2, 0, 1); gec(HD.B0, HD.B1, 0, 2, 1);
  }
  // 3) son
  p = HD.pSon; gl.useProgram(p.p); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, HD.tv.width, HD.tv.height);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, HD.L.t); gl.uniform1i(p.u.L, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, HD.B1.t); gl.uniform1i(p.u.B, 1);
  gl.uniform2f(p.u.dres, cw, ch); gl.uniform2f(p.u.ekran, HD.tv.width, HD.tv.height);
  gl.uniform2f(p.u.kes, KAM.x - Math.floor(KAM.x), KAM.y - Math.floor(KAM.y)); gl.uniform1f(p.u.olcek, KAM.olcek * HD.q);
  gl.uniform1f(p.u.t, W.zaman); gl.uniform1f(p.u.dof, t.dof); gl.uniform1f(p.u.sisG, t.sisG); gl.uniform3fv(p.u.sis, t.sis); gl.uniform3fv(p.u.renk, t.renk);
  gl.uniform1f(p.u.doy, t.doy); gl.uniform1f(p.u.kontrast, t.kontrast); gl.uniform1f(p.u.isinlar, t.isinlar); gl.uniform1f(p.u.bloom, H.tip === 'zindan' ? 1.6 : 1.1);
  const o = W.oyuncu, tehlike = !o.olu && o.hp / o.hpMax < 0.3 ? (0.3 - o.hp / o.hpMax) * (1.6 + Math.sin(W.zaman * 6) * 0.6) : 0;
  gl.uniform1f(p.u.tehlike, tehlike); gl.uniform1f(p.u.sonIslem, son ? 1 : 0);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

// ------------------------------------------------------------
// KENDİLİĞİNDEN KALİTE: kare süresi uzun süre bütçeyi aşarsa bir alt kaliteye in
// ------------------------------------------------------------
{ const _f = dongu; dongu = function (simdi) {
  const r = _f(simdi);
  // GPU'nun yavaşlığı dongu süresinde görünmez; kareler arası süreye bakılır (sekme gizliyken ve yükleme sonrası ilk kareler sayılmaz)
  if (HD.ok && W && W.harita && !W.duraklat && !document.hidden) {
    const o = HD.olc || (HD.olc = { n: -60, top: 0, son: simdi });
    const ara = simdi - o.son; o.son = simdi;
    if (ara > 0 && ara < 250) { o.n++; if (o.n > 0) o.top += ara }
    if (o.n >= 300) { const ort = o.top / o.n; HD.olc = { n: 0, top: 0, son: simdi };
      if (ort > 26 && !AYAR.grafikElle) { const yeni = HD.kalite === 'hd' ? 'orta' : 'klasik'; kaliteAyarla(yeni); bildir('Grafik kalitesi akıcılık için düşürüldü: ' + { orta: 'Orta', klasik: 'Klasik' }[yeni] + ' (Ayarlar\'dan değiştirilebilir)') } }
  } else if (HD.olc) HD.olc.son = simdi;
  return r
} }
