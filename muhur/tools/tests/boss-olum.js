// Boss'ta ölüp dirilince kapı açık, boss sıfırlanmış olmalı (bağımsız testte bulunan kritik hata).
// Zindanda kaydedilen oyun zindanın girişinden açılmalı. Telefon ekran görüntüsü alınır.
const { ac, bitir } = require('../lib');
(async () => {
  const { tarayici, sayfa, hatalar, foto } = await ac();
  const r = await sayfa.evaluate(() => {
    __M.basla('savasci', 'Olen', 11); __M.seviye(4); __M.git('z1'); W.kayitYok = false;
    const bo = W.harita.bossOda; __M.isinlan((bo.x + 4) * 16, (bo.y + bo.h / 2) * 16); __M.adim(1);
    const basladi = !!W.boss && W.harita.kapi.kapali;
    W.oyuncu.hp = 1; hasarVer(W.boss, W.oyuncu, 999); __M.adim(1);
    document.getElementById('olum').style.display = 'none'; dirilt(); __M.adim(10);
    const b = W.varliklar.find(v => v.boss);
    return { basladi, kapiAcik: !W.harita.kapi.kapali, bossYok: !W.boss, bossBos: b && b.durumAI === 'bos', bossTam: b && b.hp === b.hpMax }
  });
  for (const k in r) if (!r[k]) hatalar.push('boss ölüm akışı: ' + k + ' yanlış ' + JSON.stringify(r));
  await sayfa.evaluate(() => kaydet(true)); await sayfa.reload(); await sayfa.waitForFunction(() => document.querySelector('.devam'));
  await sayfa.click('.devam'); await sayfa.waitForTimeout(400);
  const h = await sayfa.evaluate(() => ({ harita: G.harita, hp: W.oyuncu.hp / W.oyuncu.hpMax }));
  if (h.harita !== 'z1' || h.hp < 0.59) hatalar.push('zindandan devam: ' + JSON.stringify(h));
  console.log(JSON.stringify(r), JSON.stringify(h));
  await tarayici.close();
  // telefon
  const t = await ac({ viewport: { width: 390, height: 844 }, dokun: true });
  await t.sayfa.evaluate(() => { __M.basla('isik', 'Tel', 3); __M.adim(0.5); document.getElementById('hikaye').style.display = 'none' });
  await t.sayfa.waitForTimeout(400); await t.foto('telefon');
  const sig = await t.sayfa.evaluate(() => { const s = []; for (const e of document.querySelectorAll('#mSag button, #mMenuAc, #oyuncuCer')) { const r = e.getBoundingClientRect(); if (r.width && (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight)) s.push(e.id || e.dataset.y) } return { disarida: s, mobil: document.body.classList.contains('mobil') } });
  if (!sig.mobil || sig.disarida.length) t.hatalar.push('telefon (dikey) düzeni: ' + JSON.stringify(sig));
  console.log(JSON.stringify(sig));
  await t.tarayici.close(); bitir(hatalar.concat(t.hatalar));
})();
