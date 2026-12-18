// Kayıt testi: oyun ilerlet, kaydet, sayfayı yenile, "Devam et" ile aç; durum korunmalı.
const { ac, bitir } = require('../lib');
(async () => {
  const { tarayici, sayfa, hatalar } = await ac();
  const once = await sayfa.evaluate(() => { __M.basla('buyucu', 'Kayitci', 77); W.kayitYok = false; __M.gorevBitir('z1_kurtlar'); __M.gorevAl('z1_tohum'); G.canta.push(esyaUret({ seviye: 3, nadir: 'mavi', slot: 'muska' })); G.secim[5] = 'b'; __M.adim(1); kaydet(true); return { lvl: G.lvl, xp: G.xp, gorev: Object.keys(G.gorevler).sort().join(), canta: G.canta.length, altin: G.altin } });
  await sayfa.reload(); await sayfa.waitForFunction(() => document.querySelector('.devam'));
  await sayfa.click('.devam'); await sayfa.waitForTimeout(500);
  const sonra = await sayfa.evaluate(() => ({ lvl: G.lvl, xp: G.xp, gorev: Object.keys(G.gorevler).sort().join(), canta: G.canta.length, altin: G.altin, harita: !!W.harita, secim: G.secim[5] }));
  for (const k in once) if (once[k] !== sonra[k]) hatalar.push('kayıt farkı ' + k + ': ' + once[k] + ' → ' + sonra[k]);
  if (!sonra.harita || sonra.secim !== 'b') hatalar.push('harita/seçim yüklenmedi');
  // eski kayıt: eksik alanlarla aç
  await sayfa.evaluate(() => { const k = kayitlariOku(); const g = k.buyucu.g; delete g.kesif; delete g.bolgeAcik; delete g.canta; localStorage.setItem(KAYIT_ANAHTAR, JSON.stringify(k)) });
  await sayfa.reload(); await sayfa.waitForFunction(() => document.querySelector('.devam')); await sayfa.click('.devam'); await sayfa.waitForTimeout(500);
  await sayfa.evaluate(() => __M.adim(2));
  console.log(JSON.stringify(sonra));
  await tarayici.close(); bitir(hatalar);
})();
