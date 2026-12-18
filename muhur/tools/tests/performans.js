// Performans: kalabalık bir savaş sahnesinde çizim (ciz) ve güncelleme süresi.
// CPU 4 kat yavaşlatılır (orta seviye telefon yaklaşımı), telefon yatay görünümünde ölçülür.
// Bütçe: Klasik grafikte çizim + güncelleme ortalaması < 16 ms, en kötü %5 < 33 ms; Orta ve Yüksekte < 22 / 45 ms (aşarsa oyun kalite düşürür).
const { ac, bitir } = require('../lib');
(async () => {
  const { tarayici, sayfa, hatalar } = await ac({ viewport: { width: 844, height: 390 }, dokun: true });
  const cdp = await sayfa.context().newCDPSession(sayfa); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const olc = (kalite) => sayfa.evaluate((kalite) => {
    kaliteAyarla(kalite); HD.gpuAtla = kalite !== 'klasik'; // işlemci payı; GPU payı aşağıda ayrıca
    __M.basla('buyucu', 'Perf', 42); __M.seviye(12); __M.ekipman(12, 'mavi'); __M.git('b3');
    const p = BOLGE[3].poi.kazi; __M.isinlan((p.x - 3) * 16, p.y * 16); document.getElementById('hikaye').style.display = 'none';
    const o = W.oyuncu; for (const v of W.varliklar) if (v.dusman && mesafe(v, o) < 200) saldirganYap(v, o);
    const ciz_ = [], gun = [];
    for (let i = 0; i < 300; i++) {
      if (i % 8 === 0) { hedefSecYakin(); o.gcd = 0; yetenekKullan(['atesOku', 'alevHalkasi', 'meteor', 'buzCivisi'][i / 8 % 4 | 0]) }
      if (i % 12 === 0) { const d = W.varliklar.find(v => v.dusman && !v.olu); if (d) { patlamaEfekt(d.x, d.y - 6, '#ff8a2a', 24); d.hp = 1; hasarVer(o, d, 99) } alevDalgasi(o.x, o.y) }
      o.hp = o.hpMax;
      let t = performance.now(); guncelle(1 / 60); gun.push(performance.now() - t);
      t = performance.now(); ciz(); if (!HD.ok) EG.getImageData(0, 0, 1, 1); ciz_.push(performance.now() - t); // tuvali boşalt: tarama işi de ölçülsün
    }
    const ist = a => { a = a.slice(90).sort((x, y) => x - y); return { ort: +(a.reduce((s, x) => s + x, 0) / a.length).toFixed(2), p95: +a[Math.floor(a.length * 0.95)].toFixed(2) } };
    HD.gpuAtla = false; let gpu = null;
    if (HD.ok) { const t = performance.now(); for (let i = 0; i < 30; i++) hdGpu(EKRAN.width, EKRAN.height); gpu = +((performance.now() - t) / 30).toFixed(2) }
    return { kalite, gpuKomut: gpu, ciz: ist(ciz_), guncelle: ist(gun), parcacik: W.parcaciklar.length, dalga: W.dalgalar.length, varlik: W.varliklar.length }
  }, kalite);
  // HD-2D'de ciz() GPU komutlarını sıraya koyar; bu süre işlemci tarafıdır. Başsız Chrome GPU'yu yazılımla
  // taklit ettiği (SwiftShader) için GPU süresi burada ölçülemez; gerçek telefonda kendiliğinden kalite düşürme devreye girer.
  const sonuc = [];
  for (const k of ['klasik', 'orta', 'hd']) { const x = await olc(k); console.log(JSON.stringify(x)); sonuc.push(x) }
  // Bütçe: Klasik 16 ms (60 kare) — zayıf cihazın düştüğü güvenli kalite. Orta/Yüksek işlemci payı 22 ms:
  // aşan cihazda kare arası 26 ms'yi geçince oyun kendiliğinden bir alt kaliteye iner (hd2d.js).
  for (const x of sonuc) {
    const top = x.ciz.ort + x.guncelle.ort, kotu = x.ciz.p95 + x.guncelle.p95, sinir = x.kalite === 'klasik' ? [16, 33] : [22, 45];
    if (top > sinir[0] || kotu > sinir[1]) hatalar.push(`${x.kalite} bütçe aşıldı: ort ${top.toFixed(1)} ms (sınır ${sinir[0]}), p95 ${kotu.toFixed(1)} ms`);
  }
  await tarayici.close(); bitir(hatalar);
})();
