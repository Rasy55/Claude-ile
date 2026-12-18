// Botla baştan sona oynatır ve ölçer. Kullanım: node tools/oyna.js <sinif> [oyun_saati_siniri] [secim a|b]
// Çıktı: her bölge/seviye zamanı, ölümler, boss denemeleri; tools/out/oyna_<sinif>.json
const { ac, bitir } = require('./lib'); const fs = require('fs'), path = require('path');
(async () => {
  const sinif = process.argv[2] || 'savasci', sinir = +(process.argv[3] || 5) * 3600, secim = process.argv[4] || 'a', tohum = +(process.argv[5] || 1234);
  const { tarayici, sayfa, hatalar, foto } = await ac();
  await sayfa.addScriptTag({ path: path.join(__dirname, 'bot.js') });
  await sayfa.evaluate(([s, sc, t]) => BOT.kur(s, { secim: sc, tohum: t }), [sinif, secim, tohum]);
  let r, sonHarita = '', bas = Date.now(), sonGorev = -1, sonIlerleme = 0;
  while (true) {
    r = await sayfa.evaluate(() => BOT.calis(120));
    if (r.harita !== sonHarita) { sonHarita = r.harita; await sayfa.waitForTimeout(150); await foto(`oyna_${sinif}_${r.harita}`) }
    process.stdout.write(`\r${r.zaman}s lvl${r.lvl} ${r.harita} görev:${r.gorev} ölüm:${r.olum} odak:${String(r.odak).slice(0, 30).padEnd(30)}`);
    if (r.gorev !== sonGorev) { sonGorev = r.gorev; sonIlerleme = r.zaman }
    if (r.zaman - sonIlerleme > 1200) { console.log('\nTAKILDI', JSON.stringify(await sayfa.evaluate(() => { const o = W.oyuncu; return { poz: [Math.round(o.x / 16), Math.round(o.y / 16)], odak: BOT.odak(), hedef: izlenenHedefKonum(), log: BOT.log.slice(-12) } }))); await foto('takildi_' + sinif); break }
    if (r.son || r.zaman > sinir || hatalar.length > 5 || Date.now() - bas > 20 * 60 * 1000) break;
  }
  console.log();
  const sonuc = await sayfa.evaluate(() => ({ olcum: BOT.olcum, log: BOT.log.slice(-60), G: { lvl: __M.G.lvl, ekipman: __M.G.ekipman, istat: __M.G.istat, iksir: __M.G.iksir, altin: __M.G.altin } }));
  sonuc.ozet = r;
  fs.writeFileSync(path.join(__dirname, 'out', `oyna_${sinif}.json`), JSON.stringify(sonuc, null, 1));
  console.log('BOSS', JSON.stringify(sonuc.olcum.boss));
  console.log('SEVİYE', JSON.stringify(sonuc.olcum.seviye));
  console.log('ÖLÜM', sonuc.olcum.olum.length, JSON.stringify(sonuc.olcum.olum.slice(-6)));
  console.log(sonuc.log.slice(-15).join('\n'));
  await foto('oyna_' + sinif + '_son');
  await tarayici.close(); bitir(hatalar);
})();
