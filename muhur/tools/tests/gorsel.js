// Görsel tur: her bölge, zindan ve boss savaşından temiz bir sahne kurup ekran görüntüsü alır.
// Çıktı: tools/out/shots/gorsel_*.png — her birine bakılmalı (test "geçti" demesi yetmez).
const { ac, bitir } = require('../lib');
(async () => {
  const { tarayici, sayfa, hatalar, foto } = await ac();
  const temizle = () => sayfa.evaluate(() => { for (const id of ['hikaye', 'olum', 'rehber']) document.getElementById(id).style.display = 'none'; panelKapat(); diyalogKapat(); W.duraklat = false; document.getElementById('bildirimler').innerHTML = ''; G.bayrak.ip_savas = G.bayrak.ip_alan = G.bayrak.ip_kes = G.bayrak.ip_iksir = G.bayrak.ip_seviye2 = G.bayrak.ip_secim = G.bayrak.ip_buyuDur = 1 });
  const bekle = (ms) => sayfa.waitForTimeout(ms || 350);
  await sayfa.evaluate(() => __M.basla('savasci', 'Doruk', 4321)); await temizle();
  const poiler = { 1: 'kamp', 2: 'agKoru', 3: 'golemTepe', 4: 'mezarlik', 5: 'oncu' };
  const sinif = { 1: 'savasci', 2: 'buyucu', 3: 'isik', 4: 'savasci', 5: 'buyucu' };
  for (const b of [1, 2, 3, 4, 5]) {
    await sayfa.evaluate(([b, p, s]) => { __M.basla(s, 'Doruk', 4321 + b); const L = BOLGE[b].lvl[0] + 1; __M.seviye(L); __M.ekipman(L, 'mavi'); __M.git('b' + b); const q = BOLGE[b].poi[p]; __M.isinlan((q.x - 4) * 16, (q.y + 2) * 16); __M.adim(0.5) }, [b, poiler[b], sinif[b]]);
    await temizle(); await bekle(); await foto('gorsel_bolge' + b);
    // savaş anı: en yakın düşmana saldır
    await sayfa.evaluate(() => { const o = W.oyuncu; const d = W.varliklar.filter(v => v.dusman && !v.olu).sort((a, b) => mesafe(o, a) - mesafe(o, b))[0]; if (d) { __M.isinlan(d.x - 30, d.y + 4); o.hedef = d; o.otoSaldiri = true; for (let i = 0; i < 12; i++) { yetenekKullan(SINIF[G.sinif].yetenekler[i % 3]); __M.adim(0.25) } } });
    await temizle(); await bekle(150); await foto('gorsel_savas' + b);
  }
  for (const z of [1, 2, 3, 4, 5]) {
    await sayfa.evaluate(([z, s]) => { __M.basla(s, 'Doruk', 99 + z); const L = ZINDAN[z].lvl; __M.seviye(L); __M.ekipman(L, 'mavi'); __M.git('z' + z); const o = W.harita.odalar[1]; __M.isinlan((o.x - 2) * 16, (o.y + o.h / 2) * 16); __M.adim(0.3) }, [z, sinif[z]]);
    await temizle(); await bekle(); await foto('gorsel_zindan' + z);
    // boss: odaya gir, bir süre dövüş, bir uyarı alanı görünene kadar ilerlet
    await sayfa.evaluate(([z]) => { const bo = W.harita.bossOda; __M.isinlan((bo.x + 4) * 16, (bo.y + bo.h / 2) * 16); W.oyuncu.hp = W.oyuncu.hpMax; for (let i = 0; i < 60; i++) { __M.adim(0.25); const b = W.boss; if (b) { W.oyuncu.hedef = b; W.oyuncu.otoSaldiri = true; yetenekKullan(SINIF[G.sinif].yetenekler[i % 2]); if (i > 20 && W.alanlar.some(a => !a.dost && a.faz === 'uyari')) break } W.oyuncu.hp = Math.max(W.oyuncu.hp, W.oyuncu.hpMax * 0.6) } }, [z]);
    await temizle(); await bekle(120); await foto('gorsel_boss' + z);
  }
  // paneller
  await sayfa.evaluate(() => { __M.basla('isik', 'Selvi', 5); __M.seviye(12); __M.ekipman(12, 'mavi'); G.canta.push(esyaUret({ seviye: 12, nadir: 'mor', slot: 'silah' }), esyaUret({ seviye: 11, nadir: 'yesil', slot: 'muska' })); G.secim[5] = 'a'; G.secim[10] = 'b'; __M.adim(0.3) });
  await temizle(); await sayfa.evaluate(() => panelAc('karakter')); await bekle(); await foto('gorsel_panel_karakter');
  await temizle(); await sayfa.evaluate(() => panelAc('yetenek')); await bekle(); await foto('gorsel_panel_yetenek');
  await temizle(); await sayfa.evaluate(() => { const v = W.varliklar.find(v => v.npc && v.def.id === 'bersa'); __M.isinlan(v.x, v.y + 20); diyalogAc(v, 'z1_kurtlar') }); await bekle(); await foto('gorsel_diyalog');
  await temizle(); await sayfa.evaluate(() => panelAc('harita')); await bekle(); await foto('gorsel_panel_harita');
  await tarayici.close(); bitir(hatalar);
})();
