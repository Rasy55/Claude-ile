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
  const sig = await t.sayfa.evaluate(() => { const e = document.getElementById('eylem').getBoundingClientRect(), j = document.getElementById('joystick').getBoundingClientRect(); return { sol: e.left, sag: e.right, w: innerWidth, cakisma: !(j.bottom < e.top || j.top > e.bottom || j.right < e.left || j.left > e.right) } });
  if (sig.sol < 0 || sig.sag > sig.w || sig.cakisma) t.hatalar.push('telefon düzeni: ' + JSON.stringify(sig));
  console.log(JSON.stringify(sig));
  await t.tarayici.close(); bitir(hatalar.concat(t.hatalar));
})();
