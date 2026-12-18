// ============================================================
// cizim.js — dünyayı çizer: zemin, uyarı alanları, nesneler ve
// varlıklar (derinlik sıralı), mermiler, parçacıklar, ışık/karanlık,
// hava efektleri. Üst katmanda (tam çözünürlük) yazılar ve isimler.
// ============================================================
let EKRAN, EG, UST, UG, ISIK, IG;
const KAM = { x: 0, y: 0, ix: 0, iy: 0, w: 480, h: 270, olcek: 3, sx: 0, sy: 0, sarsinti: 0, akici: false };

function ekranKur() {
  EKRAN = document.getElementById('oyun'); EG = EKRAN.getContext('2d');
  UST = document.getElementById('ust'); UG = UST.getContext('2d');
  ISIK = tuval(10, 10); IG = ISIK.getContext('2d');
  boyutla(); addEventListener('resize', boyutla);
}
function boyutla() {
  const w = innerWidth, h = innerHeight;
  const k = Math.max(2, Math.round(Math.min(w / 470, h / 265)));
  KAM.olcek = k; KAM.w = Math.ceil(w / k); KAM.h = Math.ceil(h / k);
  EKRAN.width = KAM.w; EKRAN.height = KAM.h; EKRAN.style.width = KAM.w * k + 'px'; EKRAN.style.height = KAM.h * k + 'px';
  const dpr = Math.min(2, devicePixelRatio || 1);
  UST.width = Math.round(w * dpr); UST.height = Math.round(h * dpr); UST.style.width = w + 'px'; UST.style.height = h + 'px'; KAM.dpr = dpr;
  ISIK.width = KAM.w; ISIK.height = KAM.h;
  EG.imageSmoothingEnabled = false;
}
function kameraAyarla(anlik) {
  const o = W.oyuncu, H = W.harita;
  let tx = o.x - KAM.w / 2, ty = o.y - 10 - KAM.h / 2;
  tx = sinirla(tx, 0, Math.max(0, H.w * T - KAM.w)); ty = sinirla(ty, 0, Math.max(0, H.h * T - KAM.h));
  if (H.w * T < KAM.w) tx = (H.w * T - KAM.w) / 2; if (H.h * T < KAM.h) ty = (H.h * T - KAM.h) / 2;
  if (anlik) { KAM.x = tx; KAM.y = ty } else { const f = 1 - Math.pow(0.0008, W.dt); KAM.x += (tx - KAM.x) * f; KAM.y += (ty - KAM.y) * f }
  KAM.ix = KAM.akici ? Math.floor(KAM.x) : KAM.x; KAM.iy = KAM.akici ? Math.floor(KAM.y) : KAM.y;
  if (KAM.sarsinti > 0) { KAM.sarsinti = Math.max(0, KAM.sarsinti - W.dt * 12); KAM.sx = (R() - 0.5) * KAM.sarsinti * 2; KAM.sy = (R() - 0.5) * KAM.sarsinti * 2 } else { KAM.sx = 0; KAM.sy = 0 }
}
function sarsinti(g) { if (AYAR.sarsinti) KAM.sarsinti = Math.max(KAM.sarsinti, g) }
// KAM.ix/iy: çizimde kullanılan tam sayı kamera (HD-2D'de kesirli kısım GPU'da kaydırılır, kamera akıcı kayar)
const ekranX = x => Math.round(x - KAM.ix + KAM.sx), ekranY = y => Math.round(y - KAM.iy + KAM.sy);
function gorunur(x, y, pay) { pay = pay || 40; return x > KAM.x - pay && x < KAM.x + KAM.w + pay && y > KAM.y - pay && y < KAM.y + KAM.h + pay * 1.5 }

// ------------------------------------------------------------
// ANA ÇİZİM
// ------------------------------------------------------------
function ciz() {
  const g = EG, H = W.harita, cx = Math.round(KAM.ix - KAM.sx), cy = Math.round(KAM.iy - KAM.sy);
  g.fillStyle = '#07060a'; g.fillRect(0, 0, KAM.w, KAM.h);
  g.drawImage(H.zeminTuval, cx, cy, KAM.w, KAM.h, 0, 0, KAM.w, KAM.h);
  suParilti(g);
  efektZeminCiz(g);
  for (const a of W.alanlar) alanCiz(g, a);
  // derinlik sıralı çizim
  const liste = [];
  for (const n of H.nesneler) if (gorunur(n.x, n.y)) liste.push({ y: n.y, n });
  for (const v of W.varliklar) if (gorunur(v.x, v.y, 60)) liste.push({ y: v.y + (v.olu ? -100 : 0), v });
  if (H.kapi && H.kapi.kapali) liste.push({ y: H.kapi.y, kapi: true });
  liste.sort((a, b) => a.y - b.y);
  // gölgeler önce
  for (const l of liste) if (l.v && !l.v.olu) golgeCiz(g, l.v);
  efektArkaCiz(g);
  const hedef = W.oyuncu.hedef;
  if (hedef && !hedef.olu) hedefHalkasi(g, hedef);
  for (const l of liste) {
    if (l.n) nesneCiz(g, l.n);
    else if (l.kapi) { const s = nesneSprite('kapi', H.tema, 0); g.drawImage(s.c, ekranX(H.kapi.x - s.ox), ekranY(H.kapi.y - s.oy)) }
    else varlikCiz(g, l.v);
  }
  // büyük bir yaratık oyuncuyu örtüyorsa oyuncunun silüetini üstte göster
  { const o = W.oyuncu; if (!o.olu && W.varliklar.some(v => (v.boss || v.r >= 8) && !v.olu && v.y > o.y && Math.abs(v.x - o.x) < 24 && v.y - o.y < 30)) { const sp = varlikSprite(o); g.globalAlpha = 0.5; g.drawImage(sp.c, ekranX(o.x) - sp.ox, ekranY(o.y) - sp.oy); g.globalAlpha = 1 } }
  for (const m of W.mermiler) mermiCiz(g, m);
  efektUstCiz(g);
  parcacikCiz(g);
  havaCiz(g);
  isikCiz(g);
  efektSinema(g);
  // sağlık çubukları ışığın üstünde kalsın
  for (const v of W.varliklar) if (v.dusman && !v.olu && !v.boss && gorunur(v.x, v.y) && (v.savasta || v === hedef || v.hp < v.hpMax)) cubukCiz(g, v);
  for (const v of W.varliklar) if (v.npc && gorunur(v.x, v.y)) gorevIsareti(g, v);
  ustCiz();
}

function golgeCiz(g, v) {
  const s = v.boss ? 2 : 1, w = Math.max(5, v.r * 1.6), x = ekranX(v.x), y = ekranY(v.y);
  g.fillStyle = 'rgba(0,0,0,0.28)';
  g.beginPath(); g.ellipse(x, y, w, w * 0.38 * s / s, 0, 0, 6.283); g.fill();
}
function hedefHalkasi(g, v) {
  const x = ekranX(v.x), y = ekranY(v.y), w = Math.max(7, v.r * 1.8);
  g.strokeStyle = v.npc ? '#f0d060' : (v.dusman ? '#ff4a3a' : '#6aff6a'); g.lineWidth = 1;
  const t = W.zaman * 3;
  g.beginPath(); g.ellipse(x + 0.5, y + 0.5, w, w * 0.4, 0, t % 6.283, t % 6.283 + 4.7); g.stroke();
  g.beginPath(); g.ellipse(x + 0.5, y + 0.5, w + 1.5, w * 0.4 + 1, 0, (t % 6.283) + 3.1, (t % 6.283) + 4.2); g.stroke();
}
function nesneCiz(g, n) {
  const H = W.harita;
  const kare = n.anim ? Math.floor(W.zaman * 8 + n.x) % 3 : 0;
  let tur = n.tur; if (n.alindi && n.alindiGizle !== false) { if (tur === 'tas_dikili') { } else return }
  const s = nesneSprite(tur, H.tema, tur === 'tas_dikili' && n.alindi ? 0 : n.v, kare);
  let x = ekranX(n.x - s.ox), y = ekranY(n.y - s.oy);
  // oyuncu ağacın arkasındaysa ağacı saydamlaştır
  if ((tur === 'agac' || tur === 'ev') && W.oyuncu.y < n.y - 2 && Math.abs(W.oyuncu.x - n.x) < s.c.width / 2 && W.oyuncu.y > n.y - s.c.height + 4) { g.globalAlpha = 0.55; g.drawImage(s.c, x, y); g.globalAlpha = 1 }
  else g.drawImage(s.c, x, y);
  if (n.etkilesim && !n.alindi && (n.parla || (n.etkilesim.kosul ? n.etkilesim.kosul() : true))) {
    // parıldayan etkileşim
    if (n.parla && Math.floor(W.zaman * 4) % 2) { g.fillStyle = 'rgba(255,240,160,0.9)'; g.fillRect(ekranX(n.x) - 1, ekranY(n.y - s.oy - 4), 2, 2) }
  }
}
function varlikSprite(v) {
  const a = v.anim; let poz = 'dur', kare = 0;
  if (v.olu) { poz = 'dur'; kare = 0 }
  else if (a.vurT > 0) { poz = 'vur'; kare = Math.min(2, Math.floor((0.3 - a.vurT) / 0.1)) }
  else if (v.cast) { poz = v.gorunum.gen === 'insan' ? 'buyu' : 'dur'; kare = Math.floor(W.zaman * 4) % 2 }
  else if (a.poz === 'yuru') { poz = 'yuru'; kare = Math.floor(a.t * 9) % 4 }
  else { poz = 'dur'; kare = Math.floor(W.zaman * 1.5 + v.id) % 2 }
  let yon = v.yon;
  if (a.donus > 0) { a.donus -= W.dt; yon = [0, 2, 3, 1][Math.floor(W.zaman * 18) % 4] }
  if (v.gorunum.gen === 'nesne') return nesneSprite(v.gorunum.tur, W.harita.tema, 0, 0);
  if (v.gorunum.gen !== 'insan' && (yon === 0 || yon === 3)) yon = v.sonYanYon || 2; else if (yon === 1 || yon === 2) v.sonYanYon = yon;
  if (v.gorunum.gen === 'ruh' || v.gorunum.gen === 'kus' || v.gorunum.gen === 'orumcek') { kare = Math.floor(W.zaman * 6 + v.id) % 4; if (v.gorunum.gen === 'orumcek' && a.poz !== 'yuru' && !(a.vurT > 0)) kare = 0; if (a.vurT > 0) { poz = 'vur'; kare = 1 } else poz = a.poz }
  return sprite(v.gorunum, yon, poz, kare)
}
function varlikCiz(g, v) {
  const s = varlikSprite(v);
  let x = ekranX(v.x) - s.ox, y = ekranY(v.y) - s.oy;
  if (v.gorunum.gen === 'ruh' || v.gorunum.gen === 'kus') y -= 4 + Math.round(Math.sin(W.zaman * 3 + v.id) * 1.5);
  if (v.olu) {
    const al = Math.max(0, 1 - Math.max(0, v.olumT - 2) / 2); if (al <= 0) return;
    g.save(); g.globalAlpha = al * 0.85; g.translate(ekranX(v.x), ekranY(v.y)); g.rotate(-Math.PI / 2); g.drawImage(s.c, -s.oy + 2, -s.ox); g.restore(); return
  }
  if (v.npc && v.def && v.def.yarali) y += 0;
  // görsel kalkanlar arkada
  for (const b of v.buffs) if (b.gorsel) kalkanGorsel(g, v, b, true);
  if (v.cagriT != null && v.cagriT < 0.4) { g.globalAlpha = v.cagriT / 0.4; v.cagriT += W.dt }
  g.drawImage(s.c, x, y);
  g.globalAlpha = 1;
  if (v.flash > 0) { g.globalAlpha = Math.min(1, v.flash / 0.12) * 0.8; g.drawImage(spriteBeyaz(s), x, y); g.globalAlpha = 1 }
  if (durum(v, 'sersem')) { const t = W.zaman * 6; for (let i = 0; i < 3; i++) { g.fillStyle = '#ffe060'; g.fillRect(ekranX(v.x + Math.cos(t + i * 2.1) * 6), ekranY(v.y - s.oy + 2 + Math.sin(t + i * 2.1) * 2), 1, 1) } }
  if (durum(v, 'kok')) { g.strokeStyle = 'rgba(220,230,255,0.7)'; g.beginPath(); g.ellipse(ekranX(v.x) + 0.5, ekranY(v.y) - 2, v.r + 2, 3, 0, 0, 6.28); g.stroke() }
  for (const b of v.buffs) if (b.gorsel) kalkanGorsel(g, v, b, false);
  if (v.oyuncu && W.oyuncu.cast) { /* büyü ışıltısı */ const c = W.oyuncu.cast; if (R() < 0.5) parcacik(v.x + RA(-6, 6), v.y - RA(4, 18), 0, -RA(10, 25), 0.5, TUR_RENK[c.tur] || '#ffe08a', 1, 0) }
}
function kalkanGorsel(g, v, b, arka) {
  const x = ekranX(v.x), y = ekranY(v.y) - 9, r = Math.max(9, v.r * 1.7);
  const renk = { buz: '160,220,255', nur: '255,224,138', su: '64,192,176', alev: '255,150,50', kanat: '255,230,150' }[b.gorsel] || '255,255,255';
  if (b.gorsel === 'alev') { if (!arka && R() < 0.4) parcacik(v.x + RA(-4, 4), v.y - RA(14, 20), RA(-5, 5), -RA(10, 30), 0.5, R() < 0.5 ? '#ffb040' : '#ff6a1a', 1, -10); return }
  if (b.gorsel === 'kanat') { if (arka) { g.fillStyle = 'rgba(' + renk + ',0.35)'; for (const sd of [-1, 1]) for (let i = 0; i < 8; i++) g.fillRect(x + sd * (4 + i), y - 6 + Math.round(i * 0.6) - Math.round(Math.sin(W.zaman * 4) * 2), 1, 6 - Math.round(i * 0.5)) } return }
  if (arka) return;
  g.strokeStyle = 'rgba(' + renk + ',' + (0.45 + Math.sin(W.zaman * 5) * 0.15) + ')'; g.lineWidth = 1;
  g.beginPath(); g.ellipse(x + 0.5, y + 0.5, r * 0.8, r, 0, 0, 6.283); g.stroke();
  g.fillStyle = 'rgba(' + renk + ',0.12)'; g.fill();
}
function cubukCiz(g, v) {
  const s = varlikSprite(v), w = v.seckin ? 20 : 14, x = ekranX(v.x) - (w >> 1), y = ekranY(v.y) - s.oy - 3 - (v.gorunum.gen === 'ruh' || v.gorunum.gen === 'kus' ? 5 : 0);
  g.fillStyle = v.seckin ? '#d8b050' : '#141018'; g.fillRect(x - 1, y - 1, w + 2, 4);
  g.fillStyle = '#3a1010'; g.fillRect(x, y, w, 2);
  const o = Math.max(0, v.hp / v.hpMax);
  g.fillStyle = v === W.oyuncu.hedef ? '#ff5a3a' : '#d83a2a'; g.fillRect(x, y, Math.ceil(w * o), 2);
  if (v.cast) { g.fillStyle = '#141018'; g.fillRect(x - 1, y + 3, w + 2, 3); g.fillStyle = v.cast.kesilebilir ? '#ffb030' : '#a0a0a0'; g.fillRect(x, y + 4, Math.round(w * (1 - v.cast.kalan / v.cast.toplam)), 1) }
}
function gorevIsareti(g, v) {
  const d = npcGorevDurum(v.def.id); if (!d) return;
  const x = ekranX(v.x), y = ekranY(v.y) - 34 + Math.round(Math.sin(W.zaman * 3) * 1.5);
  const renk = d === 'teslim' ? '#ffd23a' : d === 'al' ? '#ffd23a' : '#a0a0a0', k = '#2a1a00';
  g.fillStyle = k;
  if (d === 'al') { g.fillRect(x - 2, y - 1, 5, 9); g.fillRect(x - 2, y + 8, 5, 4); g.fillStyle = renk; g.fillRect(x - 1, y, 3, 7); g.fillRect(x - 1, y + 9, 3, 2) }
  else { // soru işareti
    g.fillRect(x - 3, y - 1, 7, 4); g.fillRect(x + 1, y + 1, 3, 4); g.fillRect(x - 1, y + 3, 4, 4); g.fillRect(x - 1, y + 8, 3, 4);
    g.fillStyle = renk; g.fillRect(x - 2, y, 5, 2); g.fillRect(x + 2, y + 1, 1, 3); g.fillRect(x, y + 4, 2, 2); g.fillRect(x, y + 9, 2, 2)
  }
}

// ------------------------------------------------------------
// UYARI ALANLARI
// ------------------------------------------------------------
function alanCiz(g, a) {
  const x = ekranX(a.x), y = ekranY(a.y);
  const dost = a.dost, uyari = a.faz === 'uyari';
  const renk = a.renk || (dost ? '#ffe08a' : '#ff3a2a');
  const [r, gg, b] = hex2rgb(renk);
  const ilerleme = uyari ? 1 - a.kalan / a.toplam : 1;
  const yol = (olc) => {
    g.beginPath();
    if (a.tip === 'daire') g.ellipse(x, y, a.r * olc, a.r * olc * 0.72, 0, 0, 6.283);
    else if (a.tip === 'halka') { g.ellipse(x, y, a.r * olc, a.r * olc * 0.72, 0, 0, 6.283); g.ellipse(x, y, a.r2, a.r2 * 0.72, 0, 0, 6.283, true) }
    else if (a.tip === 'koni') { g.moveTo(x, y); const n = 14; for (let i = 0; i <= n; i++) { const an = a.aci - a.genislik / 2 + a.genislik * i / n; g.lineTo(x + Math.cos(an) * a.r * olc, y + Math.sin(an) * a.r * olc * 0.72) } g.closePath() }
    else if (a.tip === 'cizgi') { const ux = Math.cos(a.aci), uy = Math.sin(a.aci) * 0.72, px = -Math.sin(a.aci) * a.genislik / 2, py = Math.cos(a.aci) * a.genislik / 2 * 0.72, L = a.uzunluk * (a.tip === 'cizgi' ? 1 : olc); g.moveTo(x + px, y + py); g.lineTo(x + px + ux * L, y + py + uy * L); g.lineTo(x - px + ux * L, y - py + uy * L); g.lineTo(x - px, y - py); g.closePath() }
  };
  if (uyari) {
    const nabiz = 0.5 + Math.sin(W.zaman * 14) * 0.15;
    g.fillStyle = `rgba(${r},${gg},${b},${dost ? 0.12 : 0.16})`; yol(1); g.fill('evenodd');
    g.fillStyle = `rgba(${r},${gg},${b},${dost ? 0.18 : 0.32})`;
    if (a.tip === 'daire' || a.tip === 'koni') { yol(ilerleme); g.fill('evenodd') }
    else if (a.tip === 'cizgi') { g.save(); yol(1); g.clip(); g.globalAlpha = ilerleme; yol(1); g.fill(); g.restore() }
    else { g.globalAlpha = ilerleme; yol(1); g.fill('evenodd'); g.globalAlpha = 1 }
    g.strokeStyle = `rgba(${r},${gg},${b},${nabiz + 0.3})`; g.lineWidth = 1; g.setLineDash([3, 2]); g.lineDashOffset = -W.zaman * 24; yol(1); g.stroke(); g.setLineDash([]);
    if (ilerleme > 0.8 && !dost) { g.strokeStyle = `rgba(255,255,255,${(ilerleme - 0.8) * 4})`; yol(1); g.stroke() }
    if (a.meteor) { g.fillStyle = `rgba(0,0,0,${0.15 + ilerleme * 0.35})`; g.beginPath(); g.ellipse(x, y, a.r * 0.45 * ilerleme + 2, a.r * 0.3 * ilerleme + 1, 0, 0, 6.283); g.fill() }
    if (a.meteor && ilerleme > 0.3) { const my = y - (1 - ilerleme) * 120; g.fillStyle = renk; g.fillRect(x - 2, my - 2, 5, 5); g.fillStyle = '#fff'; g.fillRect(x - 1, my - 1, 2, 2); if (R() < 0.8) parcacik(a.x + RA(-2, 2), a.y - (1 - ilerleme) * 120, RA(-8, 8), -10, 0.4, renk, 2, 0) }
  } else {
    // kalıcı alan: kaynayan zemin
    const t = W.zaman;
    g.fillStyle = `rgba(${r},${gg},${b},${a.kutsal ? 0.16 : 0.24})`; yol(1); g.fill('evenodd');
    g.strokeStyle = `rgba(${r},${gg},${b},0.5)`; yol(1); g.stroke();
    if (R() < 0.5) { const an = R() * 6.283, rr = R() * a.r; parcacik(a.x + Math.cos(an) * rr, a.y + Math.sin(an) * rr * 0.72, 0, -RA(6, 18), RA(0.4, 0.9), a.kutsal ? (R() < 0.5 ? '#fff6c0' : '#ffe08a') : renk, 1, 0, 'parilti') }
    if (a.kutsal) { g.strokeStyle = 'rgba(255,240,170,0.55)'; g.setLineDash([2, 3]); g.lineDashOffset = W.zaman * 10; g.beginPath(); g.ellipse(x, y, a.r * 0.72, a.r * 0.72 * 0.72, 0, 0, 6.283); g.stroke(); g.lineDashOffset = -W.zaman * 14; g.beginPath(); g.ellipse(x, y, a.r * 0.4, a.r * 0.4 * 0.72, 0, 0, 6.283); g.stroke(); g.setLineDash([]) }
    if (a.girdap) { g.strokeStyle = 'rgba(120,220,220,0.4)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(x, y, a.r * (0.3 + i * 0.25), a.r * (0.3 + i * 0.25) * 0.72, 0, t * (2 + i) % 6.28, t * (2 + i) % 6.28 + 2); g.stroke() } }
  }
}

// ------------------------------------------------------------
// MERMİLER
// ------------------------------------------------------------
const TUR_RENK = { ates: '#ff8a2a', buz: '#9ad8ff', kutsal: '#ffe08a', golge: '#a060e0', zehir: '#9ad040', fiziksel: '#e0d8c8', su: '#40c0b0' };
function mermiCiz(g, m) {
  const x = ekranX(m.x), y = ekranY(m.y);
  if (m.ok) { const ux = Math.cos(m.a), uy = Math.sin(m.a); g.strokeStyle = '#d8c8a0'; g.lineWidth = 1; g.beginPath(); g.moveTo(x - ux * 5, y - uy * 5); g.lineTo(x + ux * 2, y + uy * 2); g.stroke(); g.fillStyle = '#e8e8f0'; g.fillRect(x + Math.round(ux * 2), y + Math.round(uy * 2), 1, 1); return }
  if (m.donen) { const t = W.zaman * 20; g.fillStyle = m.renk; for (let i = 0; i < 4; i++) g.fillRect(x + Math.round(Math.cos(t + i * 1.57) * 3) - 1, y + Math.round(Math.sin(t + i * 1.57) * 3) - 1, 2, 2); g.fillStyle = '#fff'; g.fillRect(x - 1, y - 1, 2, 2); return }
  const b = m.boy || 2;
  g.globalCompositeOperation = 'lighter';
  g.fillStyle = m.renk + '30'; g.beginPath(); g.arc(x, y, b * 4 + Math.sin(W.zaman * 30) * 0.8, 0, 6.283); g.fill();
  g.fillStyle = m.renk + '66'; g.beginPath(); g.arc(x, y, b * 2.2, 0, 6.283); g.fill();
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = m.renk; g.fillRect(x - Math.ceil(b), y - Math.ceil(b), Math.ceil(b) * 2, Math.ceil(b) * 2);
  g.fillStyle = '#fff'; g.fillRect(x - 1, y - 1, 2, 2);
}

// ------------------------------------------------------------
// PARÇACIKLAR
// ------------------------------------------------------------
function parcacik(x, y, vx, vy, omur, renk, boy, yercekimi, tip) {
  if (W.parcaciklar.length > 900) return;
  W.parcaciklar.push({ x, y, vx, vy, omur, t: 0, renk, boy: boy || 1, yc: yercekimi == null ? 60 : yercekimi, tip });
}
function parcacikGuncelle(dt) {
  for (const p of W.parcaciklar) { p.t += dt; p.vy += p.yc * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.tip === 'duman') { p.vx *= 0.96; p.vy *= 0.96 } }
  W.parcaciklar = W.parcaciklar.filter(p => p.t < p.omur);
}
function parcacikCiz(g) {
  for (const p of W.parcaciklar) {
    if (!gorunur(p.x, p.y, 40)) continue;
    const a = 1 - p.t / p.omur;
    if (p.tip === 'sis') { g.globalAlpha = 0.16 * Math.sin(Math.PI * p.t / p.omur); const s = sisSprite(p.renk); g.drawImage(s, Math.round(ekranX(p.x) - p.boy), Math.round(ekranY(p.y) - p.boy * 0.6), p.boy * 2, p.boy * 1.2); continue }
    g.globalAlpha = p.tip === 'duman' ? a * 0.5 : Math.min(1, a * 1.5);
    g.fillStyle = p.renk;
    const b = p.tip === 'duman' ? Math.ceil(p.boy * (1 + p.t / p.omur * 1.5)) : p.boy;
    g.fillRect(ekranX(p.x) - (b >> 1), ekranY(p.y) - (b >> 1), b, b);
    if (p.tip === 'parilti' && a > 0.5) { g.fillRect(ekranX(p.x) - 1, ekranY(p.y), 3, 1); g.fillRect(ekranX(p.x), ekranY(p.y) - 1, 1, 3) }
  }
  g.globalAlpha = 1;
}
const _sis = {};
function sisSprite(renk) { if (_sis[renk]) return _sis[renk]; const c = tuval(32, 32), g = c.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, renk); gr.addColorStop(1, renk + '00'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return _sis[renk] = c }
// --- hazır efektler ---
function patlamaEfekt(x, y, renk, n) { for (let i = 0; i < n; i++) { const a = R() * 6.283, v = RA(20, 70); parcacik(x, y, Math.cos(a) * v, Math.sin(a) * v - 10, RA(0.25, 0.6), R() < 0.3 ? '#ffffff' : renk, R() < 0.3 ? 2 : 1, 40) } }
function hasarEfekt(h, tur, krit) { const n = krit ? 10 : 5, renk = tur === 'fiziksel' ? (h.def && ['golemcik', 'demir', 'iskelet'].includes(h.def.id) ? '#c8c0b0' : (h.def && ['kivilcim', 'kulRuhu', 'sisRuhu'].includes(h.def.id) ? '#c8c8d8' : '#c8303a')) : TUR_RENK[tur]; patlamaEfekt(h.x, h.y - 8, renk, n) }
function kanEfekt(h, n) { for (let i = 0; i < n; i++) parcacik(h.x, h.y - 8, RA(-60, 60), RA(-60, -10), RA(0.4, 0.8), '#b0202a', R() < 0.4 ? 2 : 1, 160) }
function izParcacik(m) { if (R() < 0.85) parcacik(m.x + RA(-1, 1), m.y + RA(-1, 1), RA(-6, 6), RA(-6, 6), RA(0.15, 0.4), m.tur === 'ates' ? (R() < 0.5 ? '#ffd060' : '#ff6a1a') : TUR_RENK[m.tur] || m.renk, m.tur === 'ates' && R() < 0.3 ? 2 : 1, m.tur === 'ates' ? -30 : 0) }
function tozBulutu(x, y, n) { for (let i = 0; i < (n || 4); i++) parcacik(x + RA(-4, 4), y - 1, RA(-15, 15), RA(-10, -2), RA(0.3, 0.6), W.harita.tip === 'zindan' ? '#8a8078' : '#b8a888', 2, 0, 'duman') }
function sifaEfekt(o, renk) { for (let i = 0; i < 18; i++) parcacik(o.x + RA(-8, 8), o.y - RA(0, 6), RA(-4, 4), -RA(15, 40), RA(0.6, 1.1), R() < 0.4 ? '#ffffff' : renk, 1, -5, 'parilti') }
function halkaEfekt(o, renk) { for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; parcacik(o.x + Math.cos(a) * 4, o.y - 6 + Math.sin(a) * 3, Math.cos(a) * 60, Math.sin(a) * 40, 0.4, renk, 1, 0) } }
function girdapEfekt(o) { for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283; parcacik(o.x + Math.cos(a) * 30, o.y - 4 + Math.sin(a) * 22, -Math.sin(a) * 90, Math.cos(a) * 60, 0.25, i % 3 ? '#e8e8f0' : '#b0b0c0', 1, 0) } }
function alevDalgasi(x, y) { for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; parcacik(x + Math.cos(a) * 3, y - 4 + Math.sin(a) * 2, Math.cos(a) * 120, Math.sin(a) * 85, 0.35, R() < 0.5 ? '#ffb040' : '#ff5a1a', 2, -20) } sarsinti(2) }
function hucumIzi(o) { o.iz = 0.3 }
function isinlanmaEfekt(x0, y0, x1, y1) { patlamaEfekt(x0, y0 - 8, '#c8a0ff', 16); patlamaEfekt(x1, y1 - 8, '#c8a0ff', 16); for (let i = 0; i < 12; i++) { const t = i / 12; parcacik(x0 + (x1 - x0) * t, y0 - 8 + (y1 - y0) * t, 0, 0, 0.3, '#e0c8ff', 1, 0, 'parilti') } }
function kutsalEfekt(h) { for (let i = 0; i < 10; i++) parcacik(h.x + RA(-6, 6), h.y - RA(14, 24), 0, RA(20, 60), 0.4, R() < 0.5 ? '#fff6c0' : '#ffe08a', 1, 0, 'parilti') }
function hukumEfekt(h, n) { const x = h.x, y = h.y; for (let i = 0; i < 6 + n * 6; i++) parcacik(x + RA(-3, 3), y - 60 + i * 2, RA(-4, 4), RA(80, 160), 0.3, '#fff6c0', 2, 0); patlamaEfekt(x, y - 6, '#ffe08a', 10 + n * 6); W.flashEkran = { renk: '255,240,180', t: 0.12 + n * 0.02 } }
function nurEfekt(o) { parcacik(o.x, o.y - 22, 0, -15, 0.5, '#ffe08a', 2, 0, 'parilti') }
function efektSeviye(o) { for (let i = 0; i < 60; i++) { const a = R() * 6.283; parcacik(o.x + Math.cos(a) * RA(2, 12), o.y + RA(-2, 2), 0, -RA(40, 140), RA(0.6, 1.4), R() < 0.4 ? '#fff' : '#ffe08a', R() < 0.3 ? 2 : 1, 0, 'parilti') } W.flashEkran = { renk: '255,240,180', t: 0.35 } }
function olumEfekt(h) { patlamaEfekt(h.x, h.y - 6, h.def && h.def.tip === 'menzilli' && h.gorunum.gen === 'ruh' ? TUR_RENK[h.def.mermi] : '#6a5a5a', 8); if (h.gorunum.gen === 'ruh') h.olumT = 3.5 }
function alanPatlamaEfekt(a) { if (!a.hasar && !a.onTetik) return; const n = a.tip === 'cizgi' ? 0 : Math.min(30, a.r * 0.6); for (let i = 0; i < n; i++) { const an = R() * 6.283, rr = R() * (a.r || 20); if (a.tip === 'halka' && rr < a.r2) continue; parcacik(a.x + Math.cos(an) * rr, a.y + Math.sin(an) * rr * 0.72, 0, -RA(20, 60), RA(0.3, 0.6), a.renk || '#ff6a3a', 2, 40) } if (a.tip === 'cizgi') for (let i = 0; i < 26; i++) { const t = R() * a.uzunluk, q = RA(-0.5, 0.5) * a.genislik; parcacik(a.x + Math.cos(a.aci) * t - Math.sin(a.aci) * q, a.y + Math.sin(a.aci) * t + Math.cos(a.aci) * q, 0, -RA(20, 60), RA(0.3, 0.6), a.renk || '#ff6a3a', 2, 40) } }
function uyariIsaret(e) { e.unlemT = 1.2 }
function cagriEfekt(e) { e.cagriT = 0; patlamaEfekt(e.x, e.y - 4, '#6a4a7a', 10) }
function bossPatlama(e) { for (let k = 0; k < 4; k++) setTimeout(() => { patlamaEfekt(e.x + RA(-15, 15), e.y - RA(5, 25), '#ffe08a', 30); sarsinti(4) }, k * 220); W.flashEkran = { renk: '255,255,255', t: 0.5 } }

// ------------------------------------------------------------
// SU ve HAVA
// ------------------------------------------------------------
function suParilti(g) {
  const H = W.harita, t = W.zaman, x0 = Math.floor(KAM.x / T), y0 = Math.floor(KAM.y / T), x1 = x0 + Math.ceil(KAM.w / T) + 1, y1 = y0 + Math.ceil(KAM.h / T) + 1;
  const tm = TEMA[H.tema];
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
    const k = H.karo(tx, ty); if (k !== K.SU && k !== K.LAV) continue;
    const lav = k === K.LAV || (H.tip === 'acik' && H.tema === 'kul');
    for (let i = 0; i < 2; i++) {
      const faz = hsh(tx, ty, i + 7) * 6.283, p = (Math.sin(t * (lav ? 1.5 : 2) + faz) + 1) / 2;
      if (p < 0.75) continue;
      const px = tx * T + Math.floor(hsh(tx, ty, i + 3) * 13) + 1, py = ty * T + Math.floor(hsh(tx, ty, i + 5) * 13) + 1;
      g.fillStyle = lav ? (p > 0.9 ? '#ffe070' : '#ff9a3a') : (tm.suA || '#a0d0f0'); g.fillRect(ekranX(px), ekranY(py), lav ? 2 : 3, 1)
    }
  }
}
function havaCiz(g) {
  const H = W.harita, tm = TEMA[H.tema];
  W.havaT = (W.havaT || 0) + W.dt;
  if (H.tip === 'acik' && (tm.sis) && W.havaT > 0.12) { W.havaT = 0; parcacik(KAM.x - 20 + R() * (KAM.w + 40), KAM.y + R() * KAM.h, RA(3, 8), RA(-1, 1), RA(5, 8), tm.sis, RI(18, 34), 0, 'sis') }
  if (H.tema === 'kul' && R() < 0.5) parcacik(KAM.x + R() * KAM.w, KAM.y - 4, RA(-6, 6), RA(8, 20), RA(3, 6), R() < 0.2 ? '#ff7a2a' : '#8a8078', 1, 0);
  if (H.tema === 'bataklik' && R() < 0.06) parcacik(KAM.x + R() * KAM.w, KAM.y + R() * KAM.h, RA(-5, 5), RA(-5, 5), RA(2, 4), '#d0ff80', 1, 0, 'parilti');
  if (H.tip === 'zindan' && R() < 0.15) parcacik(KAM.x + R() * KAM.w, KAM.y + R() * KAM.h, RA(-3, 3), RA(-3, 3), RA(2, 4), 'rgba(200,190,170,0.5)', 1, 0);
}

// ------------------------------------------------------------
// IŞIK ve KARANLIK
// ------------------------------------------------------------
function isikCiz(g) {
  const H = W.harita, tm = TEMA[H.tema];
  let karanlik = H.tip === 'zindan' ? H.karanlik : (tm.gece || 0);
  karanlik = Math.min(0.95, karanlik + (W.karanlikEk || 0));
  if (W.flashEkran) { const f = W.flashEkran; g.fillStyle = `rgba(${f.renk},${Math.min(0.6, f.t * 1.6)})`; g.fillRect(0, 0, KAM.w, KAM.h); f.t -= W.dt; if (f.t <= 0) W.flashEkran = null }
  if (karanlik <= 0.01) { efektParilti(g); W._buyuIsik = []; vinyet(g, 0.25); return }
  const ig = IG;
  ig.globalCompositeOperation = 'source-over';
  ig.fillStyle = H.tip === 'zindan' ? `rgba(6,4,12,${karanlik})` : (H.tema === 'kul' ? `rgba(30,8,4,${karanlik})` : `rgba(8,14,20,${karanlik})`);
  ig.clearRect(0, 0, KAM.w, KAM.h); ig.fillRect(0, 0, KAM.w, KAM.h);
  ig.globalCompositeOperation = 'destination-out';
  const delik = (x, y, r, guc) => { const gr = ig.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${guc})`); gr.addColorStop(0.55, `rgba(0,0,0,${guc * 0.7})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); ig.fillStyle = gr; ig.fillRect(x - r, y - r, r * 2, r * 2) };
  const o = W.oyuncu;
  delik(ekranX(o.x), ekranY(o.y - 8), H.tip === 'zindan' ? 92 : 110, 1);
  const isiklar = [];
  for (const l of H.isiklar) if (gorunur(l.x, l.y, 80)) { const r = l.r * (l.titre ? 0.92 + Math.sin(W.zaman * 9 + l.x) * 0.05 + R() * 0.04 : 1); delik(ekranX(l.x), ekranY(l.y), r, 1); isiklar.push([l.x, l.y, r, l.renk]) }
  for (const m of W.mermiler) if (!m.ok) { delik(ekranX(m.x), ekranY(m.y), 30, 0.9); isiklar.push([m.x, m.y, 28, m.renk]) }
  for (const a of W.alanlar) if (gorunur(a.x, a.y, 60)) { const r = a.tip === 'cizgi' ? 30 : Math.min(80, (a.r || 20) * 1.1); delik(ekranX(a.x), ekranY(a.y), r, a.faz === 'uyari' ? 0.55 : 0.6) }
  for (const v of W.varliklar) if (!v.olu && (v.boss || (v.gorunum.gen === 'ruh')) && gorunur(v.x, v.y)) delik(ekranX(v.x), ekranY(v.y - 10), v.boss ? 70 : 34, 0.8);
  for (const v of W.varliklar) if (v.npc && gorunur(v.x, v.y)) delik(ekranX(v.x), ekranY(v.y - 8), 40, 0.6);
  for (const p of W.parcaciklar) if (p.yc < 0 && p.t < p.omur * 0.5 && R() < 0.3) delik(ekranX(p.x), ekranY(p.y), 8, 0.5);
  efektIsiklari(delik, isiklar);
  for (const [x, y, r, renk] of (W._buyuIsik || [])) { delik(ekranX(x), ekranY(y), r * 2, 0.8); isiklar.push([x, y, r * 2, renk]) } W._buyuIsik = [];
  g.drawImage(ISIK, 0, 0);
  // renkli ışık sıcaklığı
  g.globalCompositeOperation = 'lighter';
  for (const [x, y, r, renk] of isiklar) { const gr = g.createRadialGradient(ekranX(x), ekranY(y), 0, ekranX(x), ekranY(y), r * 0.8); gr.addColorStop(0, renk + '30'); gr.addColorStop(1, renk + '00'); g.fillStyle = gr; g.fillRect(ekranX(x) - r, ekranY(y) - r, r * 2, r * 2) }
  g.globalCompositeOperation = 'source-over';
  vinyet(g, 0.35);
}
let _vinyet = null;
function vinyet(g, guc) {
  if (!_vinyet || _vinyet.width !== KAM.w || _vinyet.height !== KAM.h) { _vinyet = tuval(KAM.w, KAM.h); const v = _vinyet.getContext('2d'), gr = v.createRadialGradient(KAM.w / 2, KAM.h / 2, KAM.h * 0.35, KAM.w / 2, KAM.h / 2, KAM.w * 0.7); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); v.fillStyle = gr; v.fillRect(0, 0, KAM.w, KAM.h) }
  g.globalAlpha = guc; g.drawImage(_vinyet, 0, 0); g.globalAlpha = 1;
  const o = W.oyuncu; if (!o.olu && o.hp / o.hpMax < 0.3) { g.globalAlpha = (0.3 - o.hp / o.hpMax) * (1.2 + Math.sin(W.zaman * 6) * 0.4); g.fillStyle = '#a01010'; g.globalCompositeOperation = 'multiply'; g.drawImage(_vinyet, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1 }
}

// ------------------------------------------------------------
// ÜST KATMAN (tam çözünürlük): uçan yazılar, isimler, balonlar, hedef oku
// ------------------------------------------------------------
function uctuYazi(v, metin, tip, tur) {
  if (!W || !v) return;
  if (!AYAR.hasarYazi && (tip === 'hasar' || tip === 'beyaz')) return;
  const ayni = W.yazilar.filter(y => y.v === v && y.t < 0.3).length;
  W.yazilar.push({ v, x: v.x + RA(-4, 4), y: v.y - 22 - ayni * 7, metin, tip, tur, t: 0, omur: tip === 'krit' || tip === 'alinanKrit' ? 1.3 : 1.05, vx: RA(-12, 12) });
}
const YAZI_STIL = {
  hasar: ['#fff2c0', 15], beyaz: ['#ffffff', 13], krit: ['#ffd23a', 22], alinan: ['#ff5a4a', 14], alinanKrit: ['#ff2a1a', 20], sifa: ['#5aff6a', 15], sifaKrit: ['#7aff8a', 20],
  xp: ['#c890ff', 13], altin: ['#ffd23a', 13], gorev: ['#ffe8a0', 14], soluk: ['#c8c8d0', 12], uyari: ['#ff9a3a', 14]
};
function ustCiz() {
  const g = UG, k = KAM.olcek * KAM.dpr, dpr = KAM.dpr;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, UST.width, UST.height);
  const sx = x => (x - KAM.x + KAM.sx) * k, sy = y => (y - KAM.y + KAM.sy) * k;
  g.textAlign = 'center'; g.lineJoin = 'round';
  // hedef ve fare üstündeki isimler
  const hedef = W.oyuncu.hedef;
  for (const v of W.varliklar) {
    if (v.olu || !gorunur(v.x, v.y)) continue;
    const isimGoster = v === hedef || v === W.fareUstu || v.npc || v.boss || v.seckin;
    if (v.unlemT > 0) { v.unlemT -= W.dt; g.font = `700 ${18 * dpr}px "Alegreya Sans",sans-serif`; g.fillStyle = '#ff4030'; g.strokeStyle = '#000'; g.lineWidth = 3 * dpr; const yy = sy(v.y - 32) - (1.2 - v.unlemT) * 10 * dpr; g.strokeText('!', sx(v.x), yy); g.fillText('!', sx(v.x), yy) }
    if (!isimGoster) continue;
    const s = varlikSprite(v), y = sy(v.y - s.oy - (v.dusman ? 8 : 4)) - (v.npc ? 2 * dpr : 0);
    g.font = `${v.npc ? 600 : 700} ${12.5 * dpr}px "Alegreya Sans",sans-serif`;
    let renk = '#ffffff';
    if (v.dusman) renk = seviyeRengi(v.lvl);
    else if (v.npc) renk = '#8ee0ff';
    const ad = v.dusman ? v.ad + (v.seckin ? ' ★' : '') : v.ad;
    g.strokeStyle = 'rgba(0,0,0,0.85)'; g.lineWidth = 3 * dpr; g.strokeText(ad, sx(v.x), y); g.fillStyle = renk; g.fillText(ad, sx(v.x), y);
    if (v.npc && v.def.unvan) { g.font = `500 ${10.5 * dpr}px "Alegreya Sans",sans-serif`; g.strokeText('<' + v.def.unvan + '>', sx(v.x), y + 12 * dpr); g.fillStyle = '#c8d8e0'; g.fillText('<' + v.def.unvan + '>', sx(v.x), y + 12 * dpr) }
  }
  // konuşma balonları
  for (const b of W.balonlar) {
    if (b.v.olu && !b.v.boss) continue;
    b.t += W.dt; const a = Math.min(1, (b.omur - b.t) * 2);
    if (a <= 0) continue;
    const s = varlikSprite(b.v), x = sx(b.v.x), y = sy(b.v.y - s.oy) - 26 * dpr;
    g.font = `600 ${13 * dpr}px "Alegreya Sans",sans-serif`;
    const satirlar = satirBol(g, b.metin, 260 * dpr);
    const w = Math.max(...satirlar.map(s2 => g.measureText(s2).width)) + 16 * dpr, h = satirlar.length * 16 * dpr + 10 * dpr;
    g.globalAlpha = a; g.fillStyle = 'rgba(20,16,24,0.88)'; g.strokeStyle = b.v.boss ? '#ff7a4a' : '#d8c8a0'; g.lineWidth = 1.5 * dpr;
    yuvarlakKutu(g, x - w / 2, y - h, w, h, 6 * dpr); g.fill(); g.stroke();
    g.fillStyle = b.v.boss ? '#ffd0b0' : '#f0e8d8'; satirlar.forEach((s2, i) => g.fillText(s2, x, y - h + 18 * dpr + i * 16 * dpr));
    g.globalAlpha = 1;
  }
  W.balonlar = W.balonlar.filter(b => b.t < b.omur);
  // uçan yazılar
  for (const y of W.yazilar) {
    y.t += W.dt; const p = y.t / y.omur; if (p >= 1) continue;
    const [renk, boy] = YAZI_STIL[y.tip] || YAZI_STIL.hasar;
    const kr = (y.tip === 'krit' || y.tip === 'alinanKrit' || y.tip === 'sifaKrit');
    const buyut = kr ? (p < 0.1 ? 1.25 + (0.1 - p) * 9 : 1.25) : (p < 0.08 ? 1 + (0.08 - p) * 5 : 1);
    if (kr && p < 0.15) y.vx += Math.sin(W.zaman * 80) * 3;
    g.font = `800 ${boy * buyut * dpr}px "Alegreya Sans",sans-serif`;
    const yy = sy(y.y) - (p * 30 + (y.tip === 'xp' || y.tip === 'gorev' || y.tip === 'altin' ? p * 10 : 0)) * k / 3, xx = sx(y.x) + y.vx * p * k / 3;
    g.globalAlpha = p > 0.7 ? (1 - p) / 0.3 : 1;
    g.strokeStyle = 'rgba(0,0,0,0.9)'; g.lineWidth = 3.5 * dpr; g.strokeText(y.metin, xx, yy); g.fillStyle = renk; g.fillText(y.metin, xx, yy);
  }
  g.globalAlpha = 1;
  W.yazilar = W.yazilar.filter(y => y.t < y.omur);
  efektUstKatman(g, sx, sy, dpr);
  // görev hedef oku
  hedefOku(g, sx, sy, dpr);
  // etkileşim ipucu
  const e = yakindakiEtkilesim();
  if (e && !W.diyalog) { const v = e.npc || e.nesne, ad = e.npc ? 'Konuş' : e.nesne.ad; const x = sx(v.x), y = sy(v.y) + 16 * dpr; g.font = `700 ${12 * dpr}px "Alegreya Sans",sans-serif`; const metin = '[E] ' + ad; const w = g.measureText(metin).width + 14 * dpr; g.fillStyle = 'rgba(16,12,20,0.85)'; yuvarlakKutu(g, x - w / 2, y - 12 * dpr, w, 18 * dpr, 4 * dpr); g.fill(); g.fillStyle = '#ffe8a0'; g.fillText(metin, x, y + 1 * dpr) }
}
function seviyeRengi(L) { const f = L - G.lvl; if (f >= 5) return '#ff3a3a'; if (f >= 3) return '#ff8a3a'; if (f >= -2) return '#ffe060'; if (f >= -4) return '#5ae05a'; return '#a0a0a0' }
function satirBol(g, metin, w) { const k = metin.split(' '), s = []; let c = ''; for (const x of k) { const d = c ? c + ' ' + x : x; if (g.measureText(d).width > w && c) { s.push(c); c = x } else c = d } if (c) s.push(c); return s }
function yuvarlakKutu(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath() }
function konusmaBalonu(v, metin, sure) { W.balonlar = W.balonlar.filter(b => b.v !== v); W.balonlar.push({ v, metin, t: 0, omur: sure || 4 }) }
function hedefOku(g, sx, sy, dpr) {
  const h = izlenenHedefKonum(); if (!h) return;
  const o = W.oyuncu, ox = sx(o.x), oy = sy(o.y - 8), hx = sx(h.x), hy = sy(h.y - 8);
  const W2 = innerWidth * dpr, H2 = innerHeight * dpr, pay = 60 * dpr, payX = 90 * dpr, payU = 120 * dpr, payA = 130 * dpr;
  const ekranda = hx > pay && hx < W2 - pay && hy > pay && hy < H2 - pay;
  const a = Math.atan2(hy - oy, hx - ox);
  if (ekranda) {
    // hedefin üstünde küçük yanıp sönen işaret
    if (h.kaynak !== 'npc') { const t = W.zaman * 4; g.fillStyle = `rgba(255,220,80,${0.6 + Math.sin(t) * 0.3})`; g.beginPath(); const yy = hy - 26 * dpr + Math.sin(t) * 3 * dpr; g.moveTo(hx, yy + 9 * dpr); g.lineTo(hx - 7 * dpr, yy); g.lineTo(hx + 7 * dpr, yy); g.closePath(); g.fill(); g.strokeStyle = '#3a2a00'; g.lineWidth = 1.5 * dpr; g.stroke() }
    return
  }
  // ekran kenarına ok
  const cx = W2 / 2, cy = H2 / 2;
  const t = Math.min(Math.abs((W2 / 2 - payX) / (Math.cos(a) || 1e-6)), Math.abs((H2 / 2 - (Math.sin(a) < 0 ? payU : payA)) / (Math.sin(a) || 1e-6)));
  const x = cx + Math.cos(a) * t, y = cy + Math.sin(a) * t;
  g.save(); g.translate(x, y); g.rotate(a);
  g.fillStyle = '#ffd23a'; g.strokeStyle = '#2a1a00'; g.lineWidth = 2 * dpr;
  g.beginPath(); g.moveTo(16 * dpr, 0); g.lineTo(-8 * dpr, -11 * dpr); g.lineTo(-3 * dpr, 0); g.lineTo(-8 * dpr, 11 * dpr); g.closePath(); g.fill(); g.stroke();
  g.restore();
  const d = Math.round(Math.hypot(h.x - o.x, h.y - o.y) / T);
  g.font = `700 ${12 * dpr}px "Alegreya Sans",sans-serif`; g.fillStyle = '#ffe8a0'; g.strokeStyle = '#000'; g.lineWidth = 3 * dpr;
  const lx = x - Math.cos(a) * 26 * dpr, ly = y - Math.sin(a) * 26 * dpr + 4 * dpr; g.strokeText(d + ' m', lx, ly); g.fillText(d + ' m', lx, ly);
}
