// Denge ölçümü. Kullanım:
//   node tools/denge.js boss [sinif|hepsi] [deneme=6]   → her boss'a karşı kazanma oranı, süre, kalan can, iksir
//   node tools/denge.js mob  [sinif|hepsi]              → aynı seviyedeki tek düşmanı ve 3'lü paketi öldürme süresi ve kaybedilen can
// Oyuncu, o seviyeye uygun "seçkin" (yeşil) ekipmanla ve 'a' yetenek seçimleriyle kurulur; savaşı bot oynar.
const { ac, bitir } = require('./lib'); const path = require('path');
(async () => {
  const tur = process.argv[2] || 'boss', sec = process.argv[3] || 'hepsi', N = +(process.argv[4] || 6);
  const siniflar = sec === 'hepsi' ? ['savasci', 'buyucu', 'isik'] : [sec];
  const { tarayici, sayfa, hatalar } = await ac();
  await sayfa.addScriptTag({ path: path.join(__dirname, 'bot.js') });
  if (tur === 'boss') {
    console.log('sınıf     boss     lvl  kazanma  ort.süre  kalan can  iksir');
    for (const s of siniflar) for (const zid of [1, 2, 3, 4, 5]) {
      const r = await sayfa.evaluate(([s, zid, N]) => {
        const sonuc = [];
        for (let i = 0; i < N; i++) {
          BOT.kur(s, { tohum: 1000 + i * 77 + zid }); const Z = ZINDAN[zid];
          __M.seviye(Z.lvl); for (const lv of SECIM_SEVIYE) if (G.lvl >= lv) G.secim[lv] = 'a'; __M.ekipman(Z.lvl, 'yesil'); G.iksir = 3;
          __M.git('z' + zid); const bo = W.harita.bossOda; __M.isinlan((bo.x + 2.5) * 16, (bo.y + bo.h / 2) * 16);
          let t = 0; const olum0 = G.istat.olum;
          let enAz = 100, hasarAl = 0;
          while (t < 360 && !G.olenBoss[Z.boss] && G.istat.olum === olum0) { BOT.calis(1); t += 1; const b = W.varliklar.find(v => v.boss && !v.olu); if (b && G.istat.olum === olum0) enAz = Math.min(enAz, Math.round(100 * b.hp / b.hpMax)) }
          sonuc.push({ k: !!G.olenBoss[Z.boss], t, hp: W.oyuncu.hp / W.oyuncu.hpMax, iksir: 3 - G.iksir, bossHp: enAz, kim: W.sonVuran });
        }
        return sonuc
      }, [s, zid, N]);
      const k = r.filter(x => x.k), ort = a => a.length ? a.reduce((p, c) => p + c, 0) / a.length : 0;
      console.log(`${s.padEnd(9)} ${['', 'grell', 'vessa', 'demir', 'ysolde', 'malakar'][zid].padEnd(8)} ${String([0, 4, 8, 12, 16, 20][zid]).padEnd(4)} ${(k.length + '/' + r.length).padEnd(8)} ${String(Math.round(ort(k.map(x => x.t)))).padEnd(9)} %${String(Math.round(100 * ort(k.map(x => x.hp)))).padEnd(9)} ${ort(r.map(x => x.iksir)).toFixed(1)}   ${r.filter(x => !x.k).map(x => 'boss%' + x.bossHp + '@' + x.t + 's(' + x.kim + ')').join(' ')}`);
    }
  } else {
    console.log('sınıf     lvl  düşman            tek:süre/can%   3lü:süre/can%/sonuç');
    const ornek = { 2: 'kurt', 6: 'orumcek', 10: 'golemcik', 14: 'iskelet', 18: 'kulMuhafizi' };
    for (const s of siniflar) for (const L of [2, 6, 10, 14, 18]) {
      const r = await sayfa.evaluate(([s, L, id]) => {
        const kos = (n) => {
          BOT.kur(s, { tohum: 500 + L }); __M.seviye(L); for (const lv of SECIM_SEVIYE) if (G.lvl >= lv) G.secim[lv] = 'a'; __M.ekipman(L, 'yesil'); G.iksir = 0;
          W.varliklar = W.varliklar.filter(v => !v.dusman); W.dogurucular = []; const o = W.oyuncu;
          // açık bir alana taşı (köyün ortası) ve düşmanları yanına koy
          const d = []; for (let i = 0; i < n; i++) d.push(dusmanYap(id, L, o.x + 70 + i * 10, o.y + (i - 1) * 10));
          for (const e of d) saldirganYap(e, o);
          let t = 0; const olum0 = G.istat.olum;
          while (t < 120 && d.some(e => !e.olu) && G.istat.olum === olum0) { BOT.calis(0.5); t += 0.5 }
          return { t, hp: Math.round(100 * (1 - o.hp / o.hpMax)), ok: G.istat.olum === olum0 && !d.some(e => !e.olu) }
        };
        return [kos(1), kos(3)]
      }, [s, L, ornek[L]]);
      console.log(`${s.padEnd(9)} ${String(L).padEnd(4)} ${ornek[L].padEnd(17)} ${(r[0].t + 's/%' + r[0].hp).padEnd(15)} ${r[1].t}s/%${r[1].hp}/${r[1].ok ? 'sağ' : 'ÖLDÜ'}`);
    }
  }
  await tarayici.close(); bitir(hatalar);
})();
