// ============================================================
// ses.js — bütün sesler Web Audio ile anında üretilir (dosya yok).
// Efektler + bölgeye göre değişen ortam müziği.
// ============================================================
let AC = null, ANA_SES = null, EF_SES = null, MZ_SES = null, _gurultu = null;
const _sonCalma = {};
function sesBaslat() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return }
  try { AC = new (window.AudioContext || window.webkitAudioContext)() } catch (e) { return }
  ANA_SES = AC.createGain(); ANA_SES.connect(AC.destination);
  const komp = AC.createDynamicsCompressor(); komp.threshold.value = -16; komp.ratio.value = 4; komp.connect(ANA_SES);
  EF_SES = AC.createGain(); EF_SES.connect(komp); MZ_SES = AC.createGain(); MZ_SES.connect(ANA_SES);
  const n = AC.sampleRate * 1.5; _gurultu = AC.createBuffer(1, n, AC.sampleRate); const d = _gurultu.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  sesAyarla(); if (W && W.harita) muzikDegis(W.muzikTema || W.harita.muzik, true);
}
function sesAyarla() { if (!AC) return; EF_SES.gain.value = AYAR.ses * 0.55; MZ_SES.gain.value = AYAR.muzik * 0.35 }
addEventListener('pointerdown', sesBaslat); addEventListener('keydown', sesBaslat);

function tonCal(f, sure, tip, ses, f2, bas, gecik) {
  const t = AC.currentTime + (gecik || 0), o = AC.createOscillator(), g = AC.createGain();
  o.type = tip || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + sure);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(ses || 0.2, t + (bas || 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  o.connect(g); g.connect(EF_SES); o.start(t); o.stop(t + sure + 0.02);
}
function gurultu(sure, frek, ses, tip, frek2, gecik, Q) {
  const t = AC.currentTime + (gecik || 0), s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = _gurultu; s.loop = true; f.type = tip || 'lowpass'; f.frequency.setValueAtTime(frek, t); if (frek2) f.frequency.exponentialRampToValueAtTime(frek2, t + sure); f.Q.value = Q || 0.8;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(ses || 0.2, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  s.connect(f); f.connect(g); g.connect(EF_SES); s.start(t, Math.random()); s.stop(t + sure + 0.02);
}
const NOTA = n => 440 * Math.pow(2, (n - 69) / 12);
function ses(ad, alt) {
  if (!AC || AYAR.ses <= 0) return;
  const simdi = performance.now(); if (_sonCalma[ad] && simdi - _sonCalma[ad] < (ad === 'adim' ? 200 : 45)) return; _sonCalma[ad] = simdi;
  const r = () => 0.9 + Math.random() * 0.2;
  switch (ad) {
    case 'vurus': gurultu(0.09, 2400 * r(), alt === 'oto' ? 0.16 : 0.24, 'bandpass', 600, 0, 1.2); tonCal(130 * r(), 0.1, 'triangle', alt === 'oto' ? 0.12 : 0.2, 60); break;
    case 'dusmanVur': gurultu(0.08, 1400 * r(), 0.14, 'bandpass', 400); tonCal(100, 0.08, 'triangle', 0.1, 50); break;
    case 'girdap': gurultu(0.45, 400, 0.25, 'bandpass', 3000, 0, 2); gurultu(0.3, 3000, 0.1, 'highpass', 800, 0.1); break;
    case 'hucum': gurultu(0.3, 300, 0.25, 'lowpass', 2000); tonCal(70, 0.3, 'sawtooth', 0.12, 40); break;
    case 'kalkan': tonCal(520 * r(), 0.25, 'triangle', 0.16, 380); tonCal(1560, 0.15, 'sine', 0.06); gurultu(0.06, 3000, 0.12, 'highpass'); break;
    case 'infaz': tonCal(60, 0.4, 'sine', 0.4, 30); gurultu(0.25, 1200, 0.3, 'lowpass', 200); break;
    case 'ates': gurultu(0.35, 500, 0.22, 'lowpass', 2400); tonCal(180, 0.25, 'sine', 0.1, 420); break;
    case 'buz': tonCal(1800 * r(), 0.25, 'triangle', 0.1, 900); gurultu(0.2, 5000, 0.1, 'highpass', 2000); break;
    case 'alev': gurultu(0.6, 300, 0.3, 'lowpass', 1800); tonCal(90, 0.5, 'sawtooth', 0.08, 50); break;
    case 'alevlenme': gurultu(0.4, 600, 0.18, 'bandpass', 3000, 0, 2); tonCal(NOTA(79), 0.3, 'sine', 0.08); tonCal(NOTA(84), 0.4, 'sine', 0.07, 0, 0.005, 0.08); break;
    case 'isinlan': tonCal(300, 0.35, 'sine', 0.14, 1400); tonCal(450, 0.35, 'triangle', 0.06, 2000); break;
    case 'patlama': gurultu(0.7, 600, 0.45, 'lowpass', 80); tonCal(70, 0.6, 'sine', 0.35, 30); break;
    case 'meteorDus': tonCal(1200, 1.0, 'sine', 0.08, 180); gurultu(1.0, 800, 0.08, 'bandpass', 200); break;
    case 'kutsal': tonCal(NOTA(81) * r(), 0.5, 'sine', 0.1); tonCal(NOTA(88), 0.4, 'sine', 0.05); gurultu(0.07, 2000, 0.1, 'bandpass'); break;
    case 'hukum': tonCal(NOTA(69), 0.8, 'sine', 0.15); tonCal(NOTA(76), 0.8, 'sine', 0.1); tonCal(NOTA(81), 0.8, 'sine', 0.08); tonCal(55, 0.4, 'sine', 0.35, 30); gurultu(0.3, 1500, 0.2, 'lowpass', 200); break;
    case 'cekic': tonCal(220, 0.2, 'triangle', 0.15, 440); break;
    case 'sifa': [72, 76, 79, 84].forEach((n, i) => tonCal(NOTA(n), 0.5, 'sine', 0.09, 0, 0.01, i * 0.06)); break;
    case 'kalkanNur': [69, 76, 81, 88].forEach((n, i) => tonCal(NOTA(n), 0.9, 'sine', 0.07, 0, 0.05, i * 0.03)); break;
    case 'kukreme': tonCal(85, 0.7, 'sawtooth', 0.2, 60); gurultu(0.6, 400, 0.2, 'lowpass', 150); break;
    case 'iksir': for (let i = 0; i < 4; i++) tonCal(300 + i * 90 + Math.random() * 60, 0.08, 'sine', 0.1, 600, 0.005, i * 0.07); break;
    case 'seviye': [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => { tonCal(NOTA(n), 0.7, 'triangle', 0.1, 0, 0.01, i * 0.07); tonCal(NOTA(n + 12), 0.5, 'sine', 0.04, 0, 0.01, i * 0.07) }); break;
    case 'gorevAl': tonCal(NOTA(67), 0.25, 'triangle', 0.12); tonCal(NOTA(72), 0.35, 'triangle', 0.12, 0, 0.01, 0.12); break;
    case 'gorevTamam': [72, 76, 79].forEach((n, i) => tonCal(NOTA(n), 0.4, 'triangle', 0.12, 0, 0.01, i * 0.1)); break;
    case 'gorevTeslim': [67, 72, 76, 84].forEach((n, i) => tonCal(NOTA(n), 0.5, 'triangle', 0.11, 0, 0.01, i * 0.08)); ses('altin'); break;
    case 'altin': tonCal(1500, 0.12, 'square', 0.04); tonCal(2000, 0.18, 'square', 0.035, 0, 0.005, 0.06); break;
    case 'topla': tonCal(NOTA(76), 0.15, 'triangle', 0.1); tonCal(NOTA(83), 0.2, 'triangle', 0.08, 0, 0.005, 0.07); break;
    case 'ganimet': tonCal(NOTA(84), 0.3, 'sine', 0.08); tonCal(NOTA(91), 0.4, 'sine', 0.06, 0, 0.005, 0.1); break;
    case 'kusan': gurultu(0.15, 900, 0.15, 'bandpass'); tonCal(180, 0.12, 'triangle', 0.12); break;
    case 'hata': tonCal(140, 0.12, 'square', 0.04); break;
    case 'hedef': tonCal(1100, 0.03, 'sine', 0.04); break;
    case 'konus': tonCal(NOTA(74), 0.12, 'sine', 0.07); tonCal(NOTA(79), 0.15, 'sine', 0.06, 0, 0.005, 0.07); break;
    case 'adim': gurultu(0.05, W && W.harita && W.harita.tip === 'zindan' ? 700 : 1100, 0.025, 'bandpass'); break;
    case 'kes': tonCal(1600, 0.15, 'square', 0.06, 400); gurultu(0.1, 4000, 0.1, 'highpass'); break;
    case 'ok': tonCal(330 * r(), 0.12, 'triangle', 0.08, 180); gurultu(0.08, 3000, 0.05, 'highpass'); break;
    case 'asa': tonCal(700 * r(), 0.12, 'sine', 0.05, 350); break;
    case 'olum': [64, 60, 57, 52].forEach((n, i) => tonCal(NOTA(n), 0.7, 'triangle', 0.12, 0, 0.01, i * 0.18)); break;
    case 'dirilis': [60, 67, 72, 79].forEach((n, i) => tonCal(NOTA(n), 0.8, 'sine', 0.08, 0, 0.05, i * 0.1)); break;
    case 'zafer': [60, 64, 67, 72, 67, 72, 76, 79].forEach((n, i) => tonCal(NOTA(n), 0.5, 'triangle', 0.11, 0, 0.01, i * 0.11)); break;
    case 'bossKukreme': tonCal(55, 1.4, 'sawtooth', 0.22, 40, 0.2); gurultu(1.2, 300, 0.2, 'lowpass', 90); break;
    case 'kapi': tonCal(90, 0.4, 'square', 0.1, 60); gurultu(0.4, 600, 0.2, 'lowpass', 100); break;
    case 'gecis': gurultu(0.6, 300, 0.12, 'bandpass', 1500, 0, 1.5); break;
    case 'kesif': [76, 81, 88].forEach((n, i) => tonCal(NOTA(n), 0.6, 'sine', 0.06, 0, 0.02, i * 0.12)); break;
    case 'muhur': [48, 55, 60, 64, 67].forEach((n, i) => tonCal(NOTA(n), 2.5, 'sine', 0.09, 0, 0.3, i * 0.15)); break;
    case 'kalkanKir': gurultu(0.4, 4000, 0.2, 'highpass', 800); tonCal(1200, 0.3, 'triangle', 0.06, 300); break;
    case 'buyuBasla': tonCal(alt === 'ates' ? 260 : alt === 'buz' ? 900 : alt === 'kutsal' ? 660 : 400, 0.25, 'sine', 0.035, alt === 'buz' ? 1200 : 520, 0.08); break;
    case 'vuruyor': break;
  }
}

// ------------------------------------------------------------
// ORTAM MÜZİĞİ — her tema için ölçek, tempo ve renk
// ------------------------------------------------------------
const MUZIK = {
  cayir: { kok: 55, olcek: [0, 2, 4, 7, 9], tempo: 0.55, dalga: 'triangle', yogun: 0.45, pad: [0, 7, 16] },
  orman: { kok: 50, olcek: [0, 3, 5, 7, 10], tempo: 0.62, dalga: 'sine', yogun: 0.4, pad: [0, 7, 15] },
  tepe: { kok: 52, olcek: [0, 2, 5, 7, 9], tempo: 0.5, dalga: 'triangle', yogun: 0.4, pad: [0, 7, 14] },
  bataklik: { kok: 47, olcek: [0, 1, 5, 7, 8], tempo: 0.75, dalga: 'sine', yogun: 0.3, pad: [0, 6, 13] },
  kul: { kok: 45, olcek: [0, 1, 4, 5, 7, 8], tempo: 0.5, dalga: 'sawtooth', yogun: 0.35, pad: [0, 7, 13] },
  zindan: { kok: 43, olcek: [0, 3, 5, 6, 7, 10], tempo: 0.8, dalga: 'sine', yogun: 0.28, pad: [0, 6, 12] },
  boss: { kok: 40, olcek: [0, 1, 3, 5, 7, 8], tempo: 0.25, dalga: 'sawtooth', yogun: 0.7, pad: [0, 7, 12], davul: true }
};
let _muzik = { tema: null, dugum: [], zaman: null, adim: 0 };
function muzikDegis(tema, zorla) {
  if (!W) return; W.muzikTema = tema;
  if (!AC) return;
  if (!zorla && _muzik.tema === tema) return;
  // eski pad'leri söndür
  const t = AC.currentTime;
  for (const d of _muzik.dugum) { try { d.g.gain.cancelScheduledValues(t); d.g.gain.setValueAtTime(d.g.gain.value, t); d.g.gain.linearRampToValueAtTime(0, t + 1.5); d.o.stop(t + 1.6) } catch (e) { } }
  _muzik.dugum = []; _muzik.tema = tema;
  const m = MUZIK[tema] || MUZIK.cayir;
  // pad (sürekli akor)
  for (const a of m.pad) for (const det of [-5, 5]) {
    const o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter();
    o.type = tema === 'boss' || tema === 'kul' ? 'sawtooth' : 'triangle'; o.frequency.value = NOTA(m.kok + a); o.detune.value = det;
    f.type = 'lowpass'; f.frequency.value = tema === 'boss' ? 700 : 480;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.035, t + 3);
    o.connect(f); f.connect(g); g.connect(MZ_SES); o.start(t);
    _muzik.dugum.push({ o, g });
  }
  if (!_muzik.zaman) _muzik.zaman = setInterval(muzikAdim, 120);
}
function muzikAdim() {
  if (!AC || !_muzik.tema || AYAR.muzik <= 0) return;
  const m = MUZIK[_muzik.tema]; _muzik.adim++;
  const adimSn = 0.12, her = Math.max(1, Math.round(m.tempo / adimSn));
  if (_muzik.adim % her !== 0) return;
  const t = AC.currentTime + 0.05;
  if (m.davul && (_muzik.adim / her) % 2 === 0) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.2); g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25); o.connect(g); g.connect(MZ_SES); o.start(t); o.stop(t + 0.3) }
  if (Math.random() > m.yogun) return;
  const n = m.kok + 12 + m.olcek[Math.floor(Math.random() * m.olcek.length)] + (Math.random() < 0.3 ? 12 : 0);
  const o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter();
  o.type = m.dalga; o.frequency.value = NOTA(n); f.type = 'lowpass'; f.frequency.value = 1400;
  const uz = m.davul ? 0.35 : 1.6;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(m.davul ? 0.06 : 0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + uz);
  o.connect(f); f.connect(g); g.connect(MZ_SES); o.start(t); o.stop(t + uz + 0.05);
  // yankı
  if (!m.davul) { const o2 = AC.createOscillator(), g2 = AC.createGain(); o2.type = 'sine'; o2.frequency.value = NOTA(n); g2.gain.setValueAtTime(0.0001, t + 0.36); g2.gain.exponentialRampToValueAtTime(0.018, t + 0.38); g2.gain.exponentialRampToValueAtTime(0.0001, t + 1.8); o2.connect(g2); g2.connect(MZ_SES); o2.start(t + 0.36); o2.stop(t + 1.9) }
}
