// Dokunmatik oynanış testi: gerçek dokunma olaylarıyla (CDP) telefon yatay görünümde oynar.
// Saldırı düğmesini basılı tut → otomatik hedef + yaklaşma + öldürme; çubukla yürü; yere dokunup yürü;
// NPC'ye dokunup konuş; düğmeler ekranda ve çakışmıyor mu.
const { ac, bitir } = require('../lib');
(async () => {
  const { tarayici, sayfa, hatalar, foto } = await ac({ viewport: { width: 844, height: 390 }, dokun: true });
  const cdp = await sayfa.context().newCDPSession(sayfa);
  const dokun = (tur, x, y, id) => cdp.send('Input.dispatchTouchEvent', { type: tur, touchPoints: tur === 'touchEnd' ? [] : [{ x, y, id: id || 1 }] });
  const bekle = ms => sayfa.waitForTimeout(ms);
  await sayfa.evaluate(() => { __M.basla('isik', 'Mobil', 21); __M.seviye(6); __M.ekipman(6, 'yesil'); document.getElementById('hikaye').style.display = 'none'; G.bayrak.ip_baslangic = G.bayrak.ip_savas = 1 });
  const mobil = await sayfa.evaluate(() => document.body.classList.contains('mobil'));
  if (!mobil) hatalar.push('mobil düzen açılmadı');
  // 1) saldırı düğmesi: hedef seç, yaklaş, öldür
  await sayfa.evaluate(() => { const p = BOLGE[1].poi.tarla; __M.isinlan((p.x - 6) * 16, p.y * 16); W.oyuncu.hp = W.oyuncu.hpMax });
  const x0 = await sayfa.evaluate(() => [W.oyuncu.x, G.istat.oldurme]);
  const sb = await (await sayfa.$('#mSaldir')).boundingBox();
  await dokun('touchStart', sb.x + sb.width / 2, sb.y + sb.height / 2);
  for (let i = 0; i < 18; i++) { await bekle(500); await sayfa.evaluate(() => { W.oyuncu.hp = Math.max(W.oyuncu.hp, W.oyuncu.hpMax * 0.5) }) }
  await foto('mobil_saldiri');
  await dokun('touchEnd');
  const x1 = await sayfa.evaluate(() => [W.oyuncu.x, G.istat.oldurme]);
  if (x1[1] - x0[1] < 1) hatalar.push('saldırı düğmesiyle düşman ölmedi ' + JSON.stringify([x0, x1]));
  if (Math.abs(x1[0] - x0[0]) < 10) hatalar.push('otomatik yaklaşma olmadı');
  // 2) yüzen çubuk: sağa sürükle
  await sayfa.evaluate(() => { for (const v of W.varliklar) if (v.dusman) { v.olu = true; v.olumT = 99 } W.dogurucular = []; const k = BOLGE[1].poi.kavsak; __M.isinlan(k.x * 16, (k.y + 0.5) * 16) });
  const j0 = await sayfa.evaluate(() => W.oyuncu.x);
  await dokun('touchStart', 150, 280); await bekle(60);
  for (let i = 1; i <= 5; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 150 + i * 10, y: 280, id: 1 }] }); await bekle(30) }
  await bekle(900); await foto('mobil_cubuk'); await dokun('touchEnd');
  const j1 = await sayfa.evaluate(() => W.oyuncu.x);
  if (Math.abs(j1 - j0) < 20) hatalar.push('çubukla sağa yürünmedi ' + (j1 - j0));
  // 3) yere dokun → oraya yürü
  const hedef = await sayfa.evaluate(() => { const o = W.oyuncu; const r = EKRAN.getBoundingClientRect(); const wx = o.x + 40, wy = o.y + 30; return { cx: (wx - KAM.x) * KAM.olcek + r.left, cy: (wy - KAM.y) * KAM.olcek + r.top, wx, wy } });
  await dokun('touchStart', hedef.cx, hedef.cy); await bekle(60); await dokun('touchEnd'); await bekle(1500);
  const yd = await sayfa.evaluate(([wx, wy]) => Math.hypot(W.oyuncu.x - wx, W.oyuncu.y - wy), [hedef.wx, hedef.wy]);
  if (yd > 12) hatalar.push('dokun-yürü hedefe varmadı, kalan ' + yd.toFixed(1));
  // 4) NPC'ye dokun → konuş
  await sayfa.evaluate(() => { const v = W.varliklar.find(v => v.npc && v.def.id === 'bersa'); __M.isinlan(v.x + 50, v.y + 20) }); await bekle(300);
  const n = await sayfa.evaluate(() => { const v = W.varliklar.find(v => v.npc && v.def.id === 'bersa'); const r = EKRAN.getBoundingClientRect(); return { cx: (v.x - KAM.x) * KAM.olcek + r.left, cy: (v.y - 7 - KAM.y) * KAM.olcek + r.top, gorunur: gorunur(v.x, v.y, 0) } });
  if (n.gorunur) { await dokun('touchStart', n.cx, n.cy); await bekle(50); await dokun('touchEnd'); await bekle(2500); const d = await sayfa.evaluate(() => !!W.diyalog); if (!d) hatalar.push('NPC dokunuşu konuşma açmadı'); await foto('mobil_npc') }
  else console.log('NPC ekranda değil, konuşma adımı atlandı');
  // 5) düğmeler ekranda ve çakışmıyor
  const dz = await sayfa.evaluate(() => { const k = [...document.querySelectorAll('#mSag button, #oyuncuCer, #mMenuAc, #mini')].map(e => [e.id || e.dataset.y || e.className, e.getBoundingClientRect()]).filter(([, r]) => r.width); const s = []; for (const [a, r] of k) { if (r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) s.push('dışarıda:' + a) } for (let i = 0; i < k.length; i++) for (let j = i + 1; j < k.length; j++) { const A = k[i][1], B = k[j][1]; const yuvarlak = [k[i][0], k[j][0]].every(a => !/Cer|mini|mMenu/.test(a)); if (yuvarlak) { const d = Math.hypot((A.left + A.right - B.left - B.right) / 2, (A.top + A.bottom - B.top - B.bottom) / 2); if (d < (A.width + B.width) / 2 - 2) s.push(k[i][0] + '×' + k[j][0]); continue } const o = Math.min(A.right, B.right) - Math.max(A.left, B.left), p = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top); if (o > 6 && p > 6) s.push(k[i][0] + '×' + k[j][0]) } return s });
  if (dz.length) hatalar.push('düzen: ' + dz.join(', '));
  console.log(JSON.stringify({ x0, x1, cubuk: j1 - j0, dokunYuru: yd }));
  await tarayici.close(); bitir(hatalar);
})();
