// Efekt turu: savaş efektlerini tetikleyip tam ortasında ekran görüntüsü alır (tools/out/shots/efekt_*.png).
// Görüntülere bakılmalı. Ayrıca efekt dizilerinin taşmadığını ve hata olmadığını denetler.
const { ac, bitir } = require('../lib');
(async () => {
  const { tarayici, sayfa, hatalar, foto } = await ac({ viewport: { width: 1280, height: 760 } });
  const temiz = () => sayfa.evaluate(() => { for (const id of ['hikaye', 'olum', 'rehber']) document.getElementById(id).style.display = 'none'; document.getElementById('bildirimler').innerHTML = ''; W.duraklat = false; Object.assign(G.bayrak, { ip_savas: 1, ip_alan: 1, ip_kes: 1, ip_iksir: 1, ip_seviye2: 1, ip_secim: 1, ip_buyuDur: 1 }); afis('', ''); document.getElementById('afis').className = '' });
  const kur = (s, L, harita, poi) => sayfa.evaluate(([s, L, harita, poi]) => { __M.basla(s, 'Efekt', 7); __M.seviye(L); __M.ekipman(L, 'mavi'); __M.git(harita); if (poi) { const p = BOLGE[+harita.slice(1)].poi[poi]; __M.isinlan((p.x - 3) * 16, (p.y + 1) * 16) } else { const o = W.harita.odalar[1]; __M.isinlan((o.x + 2) * 16, (o.y + o.h / 2) * 16) } W.oyuncu.hp = W.oyuncu.hpMax; const o = W.oyuncu; for (const v of W.varliklar) if (v.dusman && mesafe(v, o) < 150) saldirganYap(v, o); __M.adim(0.6); hedefSecYakin(); o.otoSaldiri = true }, [s, L, harita, poi]);
  // 1) savaşçı: yarma kritik + girdap
  await kur('savasci', 10, 'b1', 'tarla'); await temiz();
  await sayfa.evaluate(() => { const o = W.oyuncu, h = o.hedef; __M.isinlan(h.x - 14, h.y); o.kaynak = 100; o.kritik = 1; yetenekKullan('yarma'); o.gcd = 0; yetenekKullan('girdap'); o.kritik = 0.05 });
  await sayfa.waitForTimeout(90); await foto('efekt_savasci');
  // 2) büyücü: zindanda ateş oku patlaması + meteor
  await kur('buyucu', 12, 'z3'); await temiz();
  await sayfa.evaluate(() => { const o = W.oyuncu, h = o.hedef; o.gcd = 0; yetenekKullan('meteor'); buffEkle(o, { id: 'alevlenme', ad: 'Alevlenme', sure: 9, ikon: 'fire-ray', gorsel: 'alev' }); o.gcd = 0; yetenekKullan('atesOku') });
  await sayfa.waitForTimeout(1050); await foto('efekt_buyucu');
  // 3) ışık muhafızı: 5 nur hüküm + arınma
  await kur('isik', 12, 'b2', 'agKoru'); await temiz();
  await sayfa.evaluate(() => { const o = W.oyuncu, h = o.hedef; __M.isinlan(h.x - 14, h.y); o.gcd = 0; yetenekKullan('arinma'); o.nur = 5; o.gcd = 0; yetenekKullan('hukum') });
  await sayfa.waitForTimeout(70); await foto('efekt_isik');
  // 4) ölüm: piksellere dağılma
  await sayfa.evaluate(() => { const h = W.varliklar.find(v => v.dusman && !v.olu); h.hp = 1; hasarVer(W.oyuncu, h, 50) });
  await sayfa.waitForTimeout(260); await foto('efekt_olum');
  // 5) boss girişi
  await sayfa.evaluate(() => { __M.basla('savasci', 'Efekt', 7); __M.seviye(16); __M.git('z4'); const bo = W.harita.bossOda; __M.isinlan((bo.x + 4) * 16, (bo.y + bo.h / 2) * 16) }); await temiz();
  await sayfa.waitForTimeout(1300); await foto('efekt_boss');
  const r = await sayfa.evaluate(() => ({ parcacik: W.parcaciklar.length, dalga: W.dalgalar.length, isik: W.anlikIsik.length, iz: W.izler.length }));
  console.log(JSON.stringify(r));
  if (r.parcacik > 900 || r.dalga > 40) hatalar.push('efekt dizileri taşıyor ' + JSON.stringify(r));
  await tarayici.close(); bitir(hatalar);
})();
