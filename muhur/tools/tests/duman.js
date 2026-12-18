// Duman testi: her sınıfla oyunu başlatır, birkaç saniye oynatır, ekran görüntüsü alır, hata arar.
const { ac, bitir } = require('../lib');
(async () => {
  const { tarayici, sayfa, hatalar, foto } = await ac();
  await foto('giris');
  for (const s of ['savasci', 'buyucu', 'isik']) {
    await sayfa.evaluate(s => { __M.basla(s); }, s);
    await sayfa.evaluate(() => __M.adim(2));
    await sayfa.waitForTimeout(400);
    await foto('baslangic_' + s);
    // yürü ve saldır
    const durum = await sayfa.evaluate(() => { const o = __M.W.oyuncu; const kurt = __M.W.varliklar.find(v => v.dusman); if (kurt) { __M.isinlan(kurt.x - 30, kurt.y); __M.W.oyuncu.hedef = kurt } __M.adim(0.5); for (let i = 0; i < 30; i++) { __M.tus('1'); __M.adim(0.3) } return { hp: o.hp, hpMax: o.hpMax, xp: __M.G.xp, lvl: __M.G.lvl, kurt: kurt && kurt.ad, kurtHp: kurt && kurt.hp } });
    console.log(s, JSON.stringify(durum));
    await sayfa.waitForTimeout(300);
    await foto('savas_' + s);
  }
  await tarayici.close(); bitir(hatalar);
})();
