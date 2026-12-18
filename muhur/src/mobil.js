// ============================================================
// mobil.js — dokunmatik oynanış (muadil mobil aksiyon RPG düzeni)
// Sol: dokunulan yerde beliren yüzen çubuk.
// Sağ: büyük Saldırı düğmesi ve çevresinde yay şeklinde yetenekler.
// Otomatik hedef: hedef yoksa en yakın düşman seçilir; menzil dışındaysa
// karakter kendisi yaklaşır, sonra vurur. Yere dokun: oraya yürü (yol bulur).
// Yakında konuşulacak/alınacak bir şey varsa bağlama göre düğme belirir.
// ============================================================
const MOB = { joy: null, saldiriBasili: false, yaklas: null, yol: null, isaret: null, uzunT: null };

function mobilMi() { return document.body.classList.contains('dokun') }

// ------------------------------------------------------------
// YOL BULMA (8 yön, BFS) — dokun-yürü ve otomatik yaklaşma için
// ------------------------------------------------------------
function yolBul(hx, hy, sinir) {
  const H = W.harita, o = W.oyuncu, w = H.w, h = H.h;
  const sx = Math.floor(o.x / T), sy = Math.floor(o.y / T), tx = Math.floor(hx / T), ty = Math.floor(hy / T);
  if (sx === tx && sy === ty) return [{ x: hx, y: hy }];
  const R0 = sinir || 40, x0 = Math.max(0, sx - R0), y0 = Math.max(0, sy - R0), x1 = Math.min(w - 1, sx + R0), y1 = Math.min(h - 1, sy + R0), ww = x1 - x0 + 1;
  const ust = new Int32Array(ww * (y1 - y0 + 1)).fill(-1), q = []; let qh = 0;
  const id = (x, y) => (y - y0) * ww + (x - x0);
  ust[id(sx, sy)] = id(sx, sy); q.push(sx, sy);
  let bul = -1, en = id(sx, sy), enD = 1e9;
  while (qh < q.length) {
    const x = q[qh++], y = q[qh++], i = id(x, y), d = Math.abs(x - tx) + Math.abs(y - ty);
    if (d < enD) { enD = d; en = i } if (d === 0) { bul = i; break }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const nx = x + dx, ny = y + dy; if (nx < x0 || ny < y0 || nx > x1 || ny > y1) continue;
      const j = id(nx, ny); if (ust[j] >= 0) continue;
      if (H.katiMi(nx, ny) && !(nx === tx && ny === ty)) continue;
      if (dx && dy && (H.katiMi(x + dx, y) || H.katiMi(x, y + dy))) continue;
      if (H.karo(nx, ny) === K.LAV) continue;
      ust[j] = i; q.push(nx, ny)
    }
  }
  let s = bul >= 0 ? bul : en; const p = [];
  while (s !== id(sx, sy) && p.length < 400) { p.push({ x: (s % ww + x0 + 0.5) * T, y: (((s / ww) | 0) + y0 + 0.5) * T }); s = ust[s] }
  p.reverse(); if (bul >= 0 && p.length) p[p.length - 1] = { x: hx, y: hy };
  return p
}
function yolIzle() {
  const o = W.oyuncu, p = MOB.yol; if (!p || !p.length) { MOB.yol = null; return null }
  while (p.length > 1 && mesafe2(o.x, o.y, p[0].x, p[0].y) < 7) p.shift();
  const n = p[0], d = mesafe2(o.x, o.y, n.x, n.y);
  if (p.length === 1 && d < 4) { MOB.yol = null; return null }
  return { x: (n.x - o.x) / (d || 1), y: (n.y - o.y) / (d || 1) }
}

// ------------------------------------------------------------
// OTOMATİK HEDEF ve YAKLAŞMA
// ------------------------------------------------------------
function mobilHedef() {
  const o = W.oyuncu; let h = o.hedef;
  if (!h || h.olu || !h.dusman || mesafe(o, h) > 190) { hedefSecYakin(); h = o.hedef }
  return h && h.dusman && !h.olu ? h : null
}
// yetenek düğmesine basıldı: hedef yoksa seç, menzil dışındaysa yaklaş ve sonra kullan
function mobilYetenek(id) {
  const o = W.oyuncu, y = YETENEK[id]; if (!yetenekBiliniyor(id) || o.olu) return;
  titret(8);
  if (y.hedef === 'dusman') {
    const h = mobilHedef(); if (!h) return hata('Yakında düşman yok');
    const d = kenar(o, h);
    if (d > y.menzil || (y.minMenzil && d < y.minMenzil)) {
      if (y.minMenzil && d < y.minMenzil) return hata('Hedef çok yakında');
      MOB.yaklas = { h, id, t: 0 }; MOB.yol = null; o.otoSaldiri = true; return
    }
  }
  yetenekBasildi(id)
}
function mobilSaldiriAdim() {
  const o = W.oyuncu; if (o.olu || o.atilma) return;
  const h = mobilHedef(); if (!h) return;
  o.otoSaldiri = true;
  const ana = SINIF[G.sinif].yetenekler[0], y = YETENEK[ana], menzil = Math.min(y.menzil || o.saldiriMenzil, o.saldiriMenzil + 4);
  if (kenar(o, h) > menzil) { if (!MOB.yaklas || MOB.yaklas.h !== h) MOB.yaklas = { h, id: null, t: 0 }; return }
  const d = yetenekDurum(o, ana); if (d.hazir && !o.cast) yetenekKullan(ana);
}
// her kare: çubuk yoksa yaklaşma ya da dokun-yürü yönünü W.dokunYon'a yaz
function mobilGuncelle(dt) {
  const o = W.oyuncu; if (!o || o.olu) { MOB.yaklas = null; MOB.yol = null; return }
  if (MOB.joy && MOB.joy.yon) { W.dokunYon = MOB.joy.yon; MOB.yaklas = null; MOB.yol = null; return }
  if (MOB.saldiriBasili) mobilSaldiriAdim();
  let yon = null;
  const yk = MOB.yaklas;
  if (yk) {
    yk.t += dt;
    const h = yk.h; if (!h || h.olu || yk.t > 6) { MOB.yaklas = null }
    else {
      const y = yk.id ? YETENEK[yk.id] : null, menzil = y ? y.menzil * 0.9 : (G.sinif === 'buyucu' ? Math.min(140, YETENEK.atesOku.menzil * 0.85) : o.saldiriMenzil);
      if (kenar(o, h) <= menzil && (!y || gorusVar(o, h))) { MOB.yaklas = null; if (yk.id) yetenekBasildi(yk.id); else if (G.sinif === 'buyucu') yetenekKullan('atesOku') }
      else {
        if (gorusVar(o, h) && !engelMi(o.x + (h.x - o.x) / (mesafe(o, h) || 1) * 8, o.y + (h.y - o.y) / (mesafe(o, h) || 1) * 8, o.r)) { const d = mesafe(o, h) || 1; yon = { x: (h.x - o.x) / d, y: (h.y - o.y) / d } }
        else { if (!MOB.yol || (MOB.yolT = (MOB.yolT || 0) + dt) > 0.6) { MOB.yol = yolBul(h.x, h.y, 30); MOB.yolT = 0 } yon = yolIzle() }
      }
    }
  } else if (MOB.yol) yon = yolIzle();
  W.dokunYon = yon;
}
{ const _f = guncelle; guncelle = function (dt) { if (mobilMi() && W.oyuncu) mobilGuncelle(dt); return _f(dt) } }

// ------------------------------------------------------------
// ARAYÜZ
// ------------------------------------------------------------
function mobilKur() {
  if (!matchMedia('(pointer:coarse)').matches && !location.hash.includes('dokun')) return;
  document.body.classList.add('dokun', 'mobil');
  const kok = document.createElement('div'); kok.id = 'mobilKatman';
  kok.innerHTML = `<div id="mJoy"><i></i></div>
  <div id="mSag"><button id="mSaldir" aria-label="Saldır"></button><button id="mIksir" class="mYet" aria-label="İksir"></button><button id="mHedef" aria-label="Sıradaki hedef">${ic('crosshair') || '⌖'}</button></div>
  <button id="mEtkiles"></button>
  <button id="mMenuAc" aria-label="Menü">☰</button>
  <div id="mUzun"></div><div id="mYatay">Daha geniş görüş için telefonunu yan çevir <button class="kucuk">Tamam</button></div>`;
  document.body.appendChild(kok);
  $('#mMenuAc').onclick = () => { document.body.classList.toggle('menuAcik'); titret(6) };
  document.querySelectorAll('#menuDugme button').forEach(b => b.addEventListener('click', () => document.body.classList.remove('menuAcik')));
  $('#mHedef').addEventListener('touchstart', e => { e.preventDefault(); hedefSecYakin(true); if (W.oyuncu.hedef) W.oyuncu.otoSaldiri = true; titret(6) }, { passive: false });
  $('#mEtkiles').addEventListener('touchstart', e => { e.preventDefault(); etkilesTus(); titret(10) }, { passive: false });
  $('#mIksir').addEventListener('touchstart', e => { e.preventDefault(); iksirIc() }, { passive: false });
  const sb = $('#mSaldir');
  sb.addEventListener('touchstart', e => { e.preventDefault(); MOB.saldiriBasili = true; sb.classList.add('basili'); mobilSaldiriAdim(); titret(10) }, { passive: false });
  const birak = e => { e.preventDefault(); MOB.saldiriBasili = false; sb.classList.remove('basili') };
  sb.addEventListener('touchend', birak); sb.addEventListener('touchcancel', birak);
  // yatay öneri (bir kez)
  const yt = $('#mYatay'); yt.querySelector('button').onclick = () => { yt.style.display = 'none'; AYAR.yatayGoruldu = 1; ayarYaz(AYAR) };
  const yonKontrol = () => { yt.style.display = (innerHeight > innerWidth && !AYAR.yatayGoruldu && W && W.oyuncu) ? 'flex' : 'none' };
  addEventListener('resize', yonKontrol); setInterval(yonKontrol, 2000);
  // dünya dokunuşları: solda yüzen çubuk, başka yerde hedef / yürü / konuş
  const oyun = document.getElementById('oyun');
  oyun.style.touchAction = 'none';
  oyun.addEventListener('touchstart', e => {
    if (!W || !W.oyuncu || W.duraklat) return; e.preventDefault();
    for (const t of e.changedTouches) {
      if (!MOB.joy && t.clientX < innerWidth * 0.42 && t.clientY > innerHeight * 0.28) { MOB.joy = { id: t.identifier, x0: t.clientX, y0: t.clientY, yon: null, aktif: false, t: performance.now() }; const j = $('#mJoy'); j.style.left = t.clientX + 'px'; j.style.top = t.clientY + 'px' }
      else MOB.dokun = { id: t.identifier, x: t.clientX, y: t.clientY, t: performance.now() };
    }
  }, { passive: false });
  oyun.addEventListener('touchmove', e => {
    e.preventDefault();
    for (const t of e.changedTouches) if (MOB.joy && t.identifier === MOB.joy.id) {
      let dx = t.clientX - MOB.joy.x0, dy = t.clientY - MOB.joy.y0; const d = Math.hypot(dx, dy), m = 48;
      if (!MOB.joy.aktif) { if (d < 10) continue; MOB.joy.aktif = true; $('#mJoy').classList.add('acik'); MOB.yaklas = null; MOB.yol = null }
      if (d > m) { MOB.joy.x0 += (d - m) * dx / d; MOB.joy.y0 += (d - m) * dy / d; dx *= m / d; dy *= m / d; const j = $('#mJoy'); j.style.left = MOB.joy.x0 + 'px'; j.style.top = MOB.joy.y0 + 'px' }
      $('#mJoy i').style.transform = `translate(${dx}px,${dy}px)`;
      MOB.joy.yon = d > 8 ? { x: dx / m, y: dy / m } : null;
    }
  }, { passive: false });
  const bit = e => {
    for (const t of e.changedTouches) {
      if (MOB.joy && t.identifier === MOB.joy.id) { const j = MOB.joy; MOB.joy = null; W.dokunYon = null; $('#mJoy').classList.remove('acik'); $('#mJoy i').style.transform = ''; if (!j.aktif && performance.now() - j.t < 350) dunyaDokun(t.clientX, t.clientY) }
      else if (MOB.dokun && t.identifier === MOB.dokun.id) { const d = MOB.dokun; MOB.dokun = null; if (performance.now() - d.t < 350 && Math.hypot(t.clientX - d.x, t.clientY - d.y) < 14) dunyaDokun(t.clientX, t.clientY) }
    }
  };
  oyun.addEventListener('touchend', bit); oyun.addEventListener('touchcancel', bit);
  mobilYetenekleriKur();
  $('#gorevTakip').addEventListener('click', () => $('#gorevTakip').classList.toggle('genis'));
}
// ipuçlarının dokunmatik sürümleri (tuş adları yerine düğmeler)
const MOBIL_IPUCU = {
  baslangic: 'Başında sarı ! olan kişiler görev verir. Sol tarafta parmağını kaydırarak yürü; Komutan Bersa\'ya dokun ya da yanına gidip Konuş düğmesine bas.',
  savas: 'Saldırı! Sağdaki büyük düğmeye bas ve tut: en yakın düşmanı seçer, yanına gider ve vurur. Çevresindeki düğmeler yeteneklerin.',
  kes: 'Düşman büyü okuyor (turuncu çubuk). Kesme yeteneğinle durdur.',
  iksir: 'Canın azaldı. Kalp şişesi düğmesiyle iksir iç.',
  secim: 'Yetenek seçimi açıldı! ☰ menüden Yetenekler\'i aç ve iki seçenekten birini seç.',
  buyuDur: 'Büyü okurken yürürsen büyü bozulur. Ateş Oku\'nu bitir; Buz Çivisi ile yavaşlatıp sonra uzaklaş.'
};
{ const _f = ipucuGosterBir; ipucuGosterBir = function (ad, metin) { if (mobilMi() && MOBIL_IPUCU[ad]) metin = MOBIL_IPUCU[ad]; if (mobilMi() && ad === 'seviye2') metin = metin.replace(/\((\d)\)/, ''); return _f(ad, metin) } }
// dünyaya kısa dokunuş
function dunyaDokun(cx, cy) {
  FARE.x = cx; FARE.y = cy; fareDunya();
  const wx = FARE.dunyaX, wy = FARE.dunyaY, o = W.oyuncu;
  // geniş dokunma alanı: parmak fareden kalın
  let en = null, ed = 22;
  for (const v of W.varliklar) { if (v.olu || v.oyuncu) continue; const d = mesafe2(wx, wy, v.x, v.y - 7) - v.r; if (d < ed) { en = v; ed = d } }
  if (en && en.dusman) { o.hedef = en; o.otoSaldiri = true; ses('hedef'); if (kenar(o, en) > o.saldiriMenzil + 2) MOB.yaklas = { h: en, id: null, t: 0 }; titret(6); return }
  if (en && en.npc) { o.hedef = en; if (mesafe(o, en) < 34) npcKonus(en); else { MOB.yol = yolBul(en.x, en.y + 10); MOB.hedefNpc = en } return }
  for (const n of W.etkilesimler) if (!n.alindi && mesafe2(wx, wy, n.x, n.y - 6) < 20) { if (mesafe(o, n) < 30) etkilesimYap(n); else MOB.yol = yolBul(n.x, n.y + 6); return }
  MOB.yol = yolBul(wx, wy); MOB.yaklas = null; MOB.isaret = { x: wx, y: wy, t: 0 };
  sokHalkasi(wx, wy, 8, 2, '#ffe8a0', 0.35, 1);
}
// yetenek yayı: açık yetenekler büyük düğmenin çevresine dizilir
function mobilYetenekleriKur() {
  if (!mobilMi() || !G) return;
  const sag = $('#mSag'); sag.querySelectorAll('.mYet:not(#mIksir)').forEach(b => b.remove());
  const S = SINIF[G.sinif], ana = YETENEK[S.yetenekler[0]];
  $('#mSaldir').innerHTML = ic(ana.ikon) + '<i class="cd"></i>';
  $('#mIksir').innerHTML = ic('health-potion') + '<i class="cd"></i><span class="adet"></span>';
  const acik = S.yetenekler.slice(1).filter(id => G.lvl >= YETENEK[id].lvl);
  // iki halka: içte 4, dışta en çok 3 (sol-yukarı yayı)
  acik.forEach((id, i) => {
    // sabit yuvalar: iç halka 4 (r=108), dış halka 3 (r=176); düğmeler birbirine binmez
    const YUVA = [[108, 180], [108, 210], [108, 240], [108, 270], [176, 196], [176, 232], [176, 268]];
    const [r, derece] = YUVA[Math.min(i, YUVA.length - 1)], a = derece * Math.PI / 180;
    const b = document.createElement('button'); b.className = 'mYet'; b.dataset.y = id;
    b.innerHTML = ic(YETENEK[id].ikon) + '<i class="cd"></i><span class="cdy"></span>';
    b.style.setProperty('--x', (Math.cos(a) * r).toFixed(1) + 'px'); b.style.setProperty('--y', (Math.sin(a) * r).toFixed(1) + 'px');
    let uzun = null;
    b.addEventListener('touchstart', e => { e.preventDefault(); b.classList.add('basili'); uzun = setTimeout(() => { uzun = 'gosterildi'; const u = $('#mUzun'); u.innerHTML = yetenekIpucu(id); u.style.display = 'block' }, 450) }, { passive: false });
    b.addEventListener('touchend', e => { e.preventDefault(); b.classList.remove('basili'); if (uzun === 'gosterildi') { $('#mUzun').style.display = 'none' } else { clearTimeout(uzun); mobilYetenek(id) } uzun = null });
    b.addEventListener('touchcancel', () => { b.classList.remove('basili'); clearTimeout(uzun); $('#mUzun').style.display = 'none' });
    sag.appendChild(b);
  });
}
{ const _f = eylemCubugunuKur; eylemCubugunuKur = function () { const r = _f(); mobilYetenekleriKur(); return r } }
{ const _f = arayuzKur; arayuzKur = function () { const r = _f(); mobilKur(); return r } }
// her kare: bekleme süreleri, bağlam düğmesi
function mobilArayuz() {
  if (!mobilMi() || !W.oyuncu) return;
  const o = W.oyuncu;
  for (const b of document.querySelectorAll('#mSag .mYet[data-y]')) {
    const id = b.dataset.y, y = YETENEK[id], d = yetenekDurum(o, id), cdT = yetenekCd(y), cd = d.cd || 0, g = d.gcd || 0;
    const oran = cd > g && cdT ? cd / cdT : (g > 0 ? g / GCD : 0);
    b.querySelector('.cd').style.background = oran > 0 ? `conic-gradient(rgba(10,8,16,.72) ${oran * 360}deg, transparent 0)` : 'none';
    b.querySelector('.cdy').textContent = cd > 1.5 ? Math.ceil(cd) : '';
    b.classList.toggle('kaynakYok', !!d.kaynakYok); b.classList.toggle('vurgu', (id === 'infaz' && !d.kosul && !!o.hedef) || ((id === 'hukum' || id === 'sefkatSozu') && o.nur >= 5));
  }
  const ana = SINIF[G.sinif].yetenekler[0], sb = $('#mSaldir'), dA = yetenekDurum(o, ana);
  sb.classList.toggle('vurgu', ana === 'atesOku' && !!buffVar(o, 'alevlenme'));
  sb.querySelector('.cd').style.background = dA.gcd > 0 || dA.cd > 0 ? `conic-gradient(rgba(10,8,16,.5) ${Math.max(dA.gcd / GCD, dA.cd / (yetenekCd(YETENEK[ana]) || 1)) * 360}deg, transparent 0)` : 'none';
  const ip = $('#mIksir'), pcd = o.cd.iksir || 0; ip.querySelector('.adet').textContent = G.iksir; ip.querySelector('.cd').style.background = pcd > 0 ? `conic-gradient(rgba(10,8,16,.72) ${pcd / 30 * 360}deg, transparent 0)` : 'none';
  const e = yakindakiEtkilesim(), eb = $('#mEtkiles');
  if (e && !W.diyalog) { const ad = e.npc ? 'Konuş' : (e.nesne.tip === 'zindanGir' ? 'Gir' : e.nesne.tip === 'zindanCik' ? 'Çık' : 'Kullan'); if (eb._s !== ad) { eb.textContent = ad; eb._s = ad } eb.classList.add('acik') } else eb.classList.remove('acik');
  if (MOB.hedefNpc && mesafe(o, MOB.hedefNpc) < 30 && !W.diyalog) { npcKonus(MOB.hedefNpc); MOB.hedefNpc = null; MOB.yol = null }
}
{ const _f = arayuzGuncelle; arayuzGuncelle = function (dt) { const r = _f(dt); mobilArayuz(); return r } }
// dokun-yürü hedef işareti
{ const _f = efektZeminCiz; efektZeminCiz = function (g) { _f(g); const m = MOB.isaret; if (m && MOB.yol) { m.t += W.dt; const x = ekranX(m.x), y = ekranY(m.y), r = 5 + Math.sin(m.t * 8) * 1; g.strokeStyle = 'rgba(255,232,160,.8)'; g.beginPath(); g.ellipse(x + 0.5, y + 0.5, r, r * 0.6, 0, 0, 6.283); g.stroke() } else MOB.isaret = null } }
