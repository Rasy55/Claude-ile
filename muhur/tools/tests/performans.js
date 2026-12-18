// Performans: kalabalık bir savaş sahnesinde çizim (ciz) ve güncelleme süresi.
// CPU 4 kat yavaşlatılır (orta seviye telefon yaklaşımı), telefon yatay görünümünde ölçülür.
// Bütçe: çizim + güncelleme ortalaması < 16 ms (60 kare), en kötü %5 < 33 ms.
const { ac, bitir } = require('../lib');
(async () => {
  const { tarayici, sayfa, hatalar } = await ac({ viewport: { width: 844, height: 390 }, dokun: true });
  const cdp = await sayfa.context().newCDPSession(sayfa); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const r = await sayfa.evaluate(() => {
    __M.basla('buyucu', 'Perf', 42); __M.seviye(12); __M.ekipman(12, 'mavi'); __M.git('b3');
    const p = BOLGE[3].poi.kazi; __M.isinlan((p.x - 3) * 16, p.y * 16); document.getElementById('hikaye').style.display = 'none';
    const o = W.oyuncu; for (const v of W.varliklar) if (v.dusman && mesafe(v, o) < 200) saldirganYap(v, o);
    const ciz_ = [], gun = [];
    for (let i = 0; i < 240; i++) {
      if (i % 8 === 0) { hedefSecYakin(); o.gcd = 0; yetenekKullan(['atesOku', 'alevHalkasi', 'meteor', 'buzCivisi'][i / 8 % 4 | 0]) }
      if (i % 12 === 0) { const d = W.varliklar.find(v => v.dusman && !v.olu); if (d) { patlamaEfekt(d.x, d.y - 6, '#ff8a2a', 24); d.hp = 1; hasarVer(o, d, 99) } alevDalgasi(o.x, o.y) }
      o.hp = o.hpMax;
      let t = performance.now(); guncelle(1 / 60); gun.push(performance.now() - t);
      t = performance.now(); ciz(); ciz_.push(performance.now() - t);
    }
    const ist = a => { a = a.slice(30).sort((x, y) => x - y); return { ort: +(a.reduce((s, x) => s + x, 0) / a.length).toFixed(2), p95: +a[Math.floor(a.length * 0.95)].toFixed(2) } };
    return { ciz: ist(ciz_), guncelle: ist(gun), parcacik: W.parcaciklar.length, dalga: W.dalgalar.length, varlik: W.varliklar.length }
  });
  console.log(JSON.stringify(r));
  const top = r.ciz.ort + r.guncelle.ort, kotu = r.ciz.p95 + r.guncelle.p95;
  if (top > 16 || kotu > 33) hatalar.push(`bütçe aşıldı: ort ${top.toFixed(1)} ms, p95 ${kotu.toFixed(1)} ms`);
  await tarayici.close(); bitir(hatalar);
})();
