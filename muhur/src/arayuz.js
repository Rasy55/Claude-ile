// ============================================================
// arayuz.js — HTML arayüzü: çerçeveler, eylem çubuğu, görev takibi,
// küçük harita, paneller (karakter, yetenek, görev, harita, ayar),
// NPC diyaloğu, satıcı, bildirimler, hikâye ve ölüm ekranları
// ============================================================
const $ = s => document.querySelector(s);
const UI = {};
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e }
const kac = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function arayuzKur() {
  for (const id of ['oyuncuCer', 'hedefCer', 'bossCer', 'buyuCub', 'eylem', 'xpCub', 'gorevTakip', 'mini', 'buffs', 'bildirimler', 'afis', 'hataYazi', 'panel', 'ipucu', 'menuDugme', 'bolgeAd']) UI[id] = document.getElementById(id);
  UI.miniG = UI.mini.querySelector('canvas').getContext('2d');
  document.querySelectorAll('#menuDugme button').forEach(b => b.onclick = () => panelAc(b.dataset.p));
  // fare
  const oyun = document.getElementById('oyun');
  oyun.addEventListener('mousemove', e => { FARE.x = e.clientX; FARE.y = e.clientY; fareDunya() });
  oyun.addEventListener('mousedown', e => { if (!W || !W.oyuncu || W.duraklat) return; fareDunya(); if (e.button === 0) tiklamaHedef(FARE.dunyaX, FARE.dunyaY); });
  oyun.addEventListener('contextmenu', e => { e.preventDefault(); if (!W || W.duraklat) return; fareDunya(); tiklamaHedef(FARE.dunyaX, FARE.dunyaY); const h = W.oyuncu.hedef; if (h && h.dusman) W.oyuncu.otoSaldiri = true });
  document.addEventListener('mousemove', e => { if (UI.ipucu.style.display === 'block') ipucuKonum(e.clientX, e.clientY) });
  dokunmaKur();
}
function fareDunya() { const r = EKRAN.getBoundingClientRect(); FARE.dunyaX = (FARE.x - r.left) / KAM.olcek + KAM.x; FARE.dunyaY = (FARE.y - r.top) / KAM.olcek + KAM.y; W.fareUstu = null; for (const v of W.varliklar) if (!v.olu && mesafe2(FARE.dunyaX, FARE.dunyaY, v.x, v.y - 7) < 9 + v.r) W.fareUstu = v; EKRAN.style.cursor = W.fareUstu ? (W.fareUstu.dusman ? 'crosshair' : 'pointer') : 'default' }

// ------------------------------------------------------------
// HUD KURULUMU
// ------------------------------------------------------------
function hudKur() {
  const S = SINIF[G.sinif];
  UI.oyuncuCer.innerHTML = `<div class="portre" style="--r:${S.renk}">${ic(S.ikon)}</div><div class="cerIc"><div class="isim"><b>${kac(G.ad)}</b> <span id="oyLvl"></span></div><div class="cub can"><i></i><span></span></div><div class="cub kay ${S.kaynak}"><i></i><span></span></div><div class="pipler" id="pipler"></div></div>`;
  UI.oyLvl = $('#oyLvl'); UI.oyCan = UI.oyuncuCer.querySelector('.can'); UI.oyKay = UI.oyuncuCer.querySelector('.kay'); UI.pipler = $('#pipler');
  UI.hedefCer.innerHTML = `<div class="cerIc"><div class="isim"><b></b> <span></span></div><div class="cub can"><i></i><span></span></div><div class="hedefCast"><i></i><span></span></div><div class="hbuffs"></div></div>`;
  eylemCubugunuKur(); arayuzGorevTakip();
}
function eylemCubugunuKur() {
  if (!G) return;
  const S = SINIF[G.sinif];
  UI.eylem.innerHTML = '';
  S.yetenekler.forEach((id, i) => {
    const y = YETENEK[id], b = el('button', 'slot', `${ic(y.ikon)}<i class="cd"></i><span class="tus">${i + 1}</span><span class="cdy"></span>${G.lvl < y.lvl ? `<span class="kilit">${y.lvl}</span>` : ''}`);
    b.dataset.y = id; b.onclick = () => yetenekKullan(id);
    b.onmouseenter = e => ipucuGoster(yetenekIpucu(id), e); b.onmouseleave = ipucuGizle;
    UI.eylem.appendChild(b)
  });
  const p = el('button', 'slot iksir', `${ic('health-potion')}<i class="cd"></i><span class="tus">Q</span><span class="adet"></span><span class="cdy"></span>`);
  p.onclick = iksirIc; p.onmouseenter = e => ipucuGoster(`<b>Şifa İksiri</b><p>Canının %40'ını, manan varsa %20'sini yeniler. 30 sn bekleme.</p><p class="soluk">Köylerdeki satıcılardan alınır.</p>`, e); p.onmouseleave = ipucuGizle;
  UI.eylem.appendChild(p);
  UI.slotlar = [...UI.eylem.querySelectorAll('.slot')];
}
function yetenekIpucu(id) {
  const y = YETENEK[id], o = W.oyuncu, mm = maliyet(o, y), cd = yetenekCd(y), cs = yetenekCast(y, o);
  const kilit = G.lvl < y.lvl;
  return `<b class="yAd">${y.ad}</b>${kilit ? `<p class="kotu">${y.lvl}. seviyede açılır</p>` : ''}
  <div class="satir"><span>${mm.tip ? mm.m + ' ' + (mm.tip === 'ofke' ? 'öfke' : 'mana') : (y.nurHarca ? 'Bütün nur' : 'Bedelsiz')}</span><span>${y.menzil ? y.menzil + ' birim menzil' : ''}</span></div>
  <div class="satir"><span>${cs ? cs.toFixed(1) + ' sn okuma' : 'Anında'}</span><span>${cd ? cd + ' sn bekleme' : ''}</span></div>
  <p>${y.aciklama(o)}</p>`
}

// ------------------------------------------------------------
// HER KARE GÜNCELLEME
// ------------------------------------------------------------
let _uiT = 0, _miniT = 0;
function arayuzGuncelle(dt) {
  const o = W.oyuncu; _uiT += dt; _miniT += dt;
  // oyuncu
  cubukYaz(UI.oyCan, o.hp, o.hpMax);
  cubukYaz(UI.oyKay, o.kaynak, o.kaynakMax, G.sinif === 'savasci');
  UI.oyLvl.textContent = G.lvl;
  let pip = '';
  if (G.sinif === 'isik') for (let i = 0; i < 5; i++) pip += `<i class="${i < o.nur ? 'nur dolu' : 'nur'}"></i>`;
  if (G.sinif === 'buyucu') { const al = buffVar(o, 'alevlenme'); for (let i = 0; i < 3; i++) pip += `<i class="${al ? 'isi alev' : (i < o.isi ? 'isi dolu' : 'isi')}"></i>`; if (al) pip += `<em>ALEVLENME${al.yigin > 1 ? ' ×' + al.yigin : ''}</em>` }
  if (UI.pipler._s !== pip) { UI.pipler.innerHTML = pip; UI.pipler._s = pip }
  // etkiler
  const bs = o.buffs.filter(b => b.ikon && b.kalan < 900).map(b => `<span class="buff ${b.olumsuz ? 'kotu' : ''}" title="${kac(b.ad)}">${ic(b.ikon)}<em>${Math.ceil(b.kalan)}</em>${b.kalkan ? `<u>${Math.round(b.kalkan)}</u>` : ''}</span>`).join('');
  if (UI.buffs._s !== bs) { UI.buffs.innerHTML = bs; UI.buffs._s = bs }
  // hedef
  const h = o.hedef;
  if (h && !h.olu && !(h.boss && W.boss === h)) {
    UI.hedefCer.style.display = 'block';
    const isim = UI.hedefCer.querySelector('.isim');
    const ust = h.npc ? h.def.unvan : (h.boss ? 'Boss' : (h.seckin ? 'Seçkin · ' : '') + 'Seviye ' + h.lvl);
    const sig = h.ad + ust;
    if (isim._s !== sig) { isim.querySelector('b').textContent = h.ad; isim.querySelector('b').style.color = h.dusman ? seviyeRengi(h.lvl) : '#8ee0ff'; isim.querySelector('span').textContent = ust; isim._s = sig; UI.hedefCer.classList.toggle('seckin', !!(h.seckin || h.boss)) }
    cubukYaz(UI.hedefCer.querySelector('.can'), h.hp, h.hpMax);
    const hc = UI.hedefCer.querySelector('.hedefCast');
    if (h.cast) { hc.style.display = 'block'; hc.classList.toggle('kesilmez', !h.cast.kesilebilir); hc.querySelector('i').style.width = (100 * (1 - h.cast.kalan / h.cast.toplam)) + '%'; hc.querySelector('span').textContent = h.cast.ad + (h.cast.kesilebilir ? '' : ' (kesilemez)') } else hc.style.display = 'none';
    const hb = h.buffs.filter(b => b.ikon).map(b => `<span class="buff ${b.olumsuz ? 'kotu' : ''}">${ic(b.ikon)}${b.kalan < 900 ? `<em>${Math.ceil(b.kalan)}</em>` : ''}</span>`).join('');
    const hbe = UI.hedefCer.querySelector('.hbuffs'); if (hbe._s !== hb) { hbe.innerHTML = hb; hbe._s = hb }
  } else UI.hedefCer.style.display = 'none';
  // boss
  if (W.boss && !W.boss.olu) {
    const b = W.boss; UI.bossCer.style.display = 'block';
    if (UI.bossCer._id !== b.id) { UI.bossCer.innerHTML = `<b>${kac(b.ad)}</b><div class="cub can"><i></i><span></span></div><div class="faz"></div>`; UI.bossCer._id = b.id }
    cubukYaz(UI.bossCer.querySelector('.can'), b.hp, b.hpMax);
    UI.bossCer.querySelector('.faz').textContent = b.cast ? '⟡ ' + b.cast.ad : (b.bs.faz > 1 ? 'Evre ' + b.bs.faz : '');
  } else UI.bossCer.style.display = 'none';
  // büyü çubuğu
  if (o.cast) { UI.buyuCub.style.display = 'block'; UI.buyuCub.querySelector('i').style.width = (100 * (1 - o.cast.kalan / o.cast.toplam)) + '%'; UI.buyuCub.querySelector('span').textContent = o.cast.ad + '  ' + Math.max(0, o.cast.kalan).toFixed(1) } else UI.buyuCub.style.display = 'none';
  // eylem çubuğu
  const S = SINIF[G.sinif];
  S.yetenekler.forEach((id, i) => {
    const b = UI.slotlar[i], d = yetenekDurum(o, id), y = YETENEK[id];
    if (d.kilit) { b.classList.add('kilitli'); return } else if (b.classList.contains('kilitli')) { eylemCubugunuKur(); return }
    const cdTop = yetenekCd(y), cd = d.cd || 0, gcd = d.gcd || 0;
    let oran = 0; if (cd > gcd && cdTop) oran = cd / cdTop; else if (gcd > 0) oran = gcd / GCD;
    b.querySelector('.cd').style.background = oran > 0 ? `conic-gradient(rgba(10,8,16,.72) ${oran * 360}deg, transparent 0)` : 'none';
    b.querySelector('.cdy').textContent = cd > 1.5 ? Math.ceil(cd) : '';
    b.classList.toggle('kaynakYok', !!d.kaynakYok); b.classList.toggle('menzilDisi', !!(d.menzilDisi || d.hedefYok && y.hedef === 'dusman' && o.hedef));
    b.classList.toggle('hazir', d.hazir && !!(y.kosul && y.id !== 'hukum' && y.id !== 'sefkatSozu'));
    b.classList.toggle('vurgu', (id === 'atesOku' && !!buffVar(o, 'alevlenme')) || (id === 'infaz' && !d.kosul && o.hedef && o.hedef.dusman) || ((id === 'hukum' || id === 'sefkatSozu') && o.nur >= 5));
    b.classList.toggle('basildi', W.sonBasilan === id && W.zaman - W.sonBasilanT < 0.15);
  });
  const p = UI.slotlar[S.yetenekler.length]; const pcd = o.cd.iksir || 0;
  p.querySelector('.cd').style.background = pcd > 0 ? `conic-gradient(rgba(10,8,16,.72) ${pcd / 30 * 360}deg, transparent 0)` : 'none';
  p.querySelector('.adet').textContent = G.iksir; p.querySelector('.cdy').textContent = pcd > 1.5 ? Math.ceil(pcd) : ''; p.classList.toggle('kaynakYok', G.iksir <= 0);
  // xp
  const xpO = G.lvl >= MAKS_SEVIYE ? 1 : G.xp / xpGerek(G.lvl);
  UI.xpCub.querySelector('i').style.width = (xpO * 100) + '%';
  UI.xpCub.querySelector('span').textContent = G.lvl >= MAKS_SEVIYE ? 'En yüksek seviye' : `Seviye ${G.lvl} · ${bicim(G.xp)} / ${bicim(xpGerek(G.lvl))} TP`;
  if (_uiT > 0.5) { _uiT = 0; arayuzGorevTakip(true) }
  if (_miniT > 0.1) { _miniT = 0; miniCiz() }
}
function cubukYaz(e, v, m, tamSayi) {
  const o = Math.max(0, Math.min(1, v / m)); e.querySelector('i').style.width = (o * 100) + '%';
  const s = Math.round(v) + (tamSayi ? '' : ' / ' + Math.round(m)); const sp = e.querySelector('span'); if (sp._s !== s) { sp.textContent = s; sp._s = s }
}

// ------------------------------------------------------------
// GÖREV TAKİBİ (sağ kenar)
// ------------------------------------------------------------
function arayuzGorevTakip(hafif) {
  if (!G || !UI.gorevTakip) return;
  const ids = Object.keys(G.gorevler).filter(id => G.gorevler[id].durum !== 'teslim');
  const izl = izlenenGorev();
  ids.sort((a, b) => (a === izl ? -1 : 0) - (b === izl ? -1 : 0) || (GOREV[b].ana ? 1 : 0) - (GOREV[a].ana ? 1 : 0));
  let s = '';
  for (const id of ids.slice(0, 6)) {
    const g = GOREV[id], gv = G.gorevler[id];
    s += `<div class="gt ${id === izl ? 'izl' : ''} ${gv.durum === 'tamam' ? 'bitti' : ''}" data-id="${id}"><b>${g.ana ? '◆ ' : ''}${kac(g.ad)}</b>`;
    if (gv.durum === 'tamam') s += `<p class="tamam">✓ ${kac(NPC_LISTE.find(n => n.id === g.teslim).ad)} ile konuş</p>`;
    else g.hedefler.forEach((h, i) => { const n = gv.ilerleme[i], m = h.sayi || 1; s += `<p class="${n >= m ? 'ok' : ''}">${h.tip === 'topla' ? kac(h.esyaAd) : kac(h.ad)}${m > 1 || h.tip === 'oldur' || h.tip === 'topla' ? `: ${n}/${m}` : ''}</p>` });
    s += '</div>';
  }
  if (!ids.length) s = `<div class="gt bos"><p>Görev yok. Başında <b class="sari">!</b> olan kişilerle konuş.</p></div>`;
  if (UI.gorevTakip._s !== s) { UI.gorevTakip.innerHTML = s; UI.gorevTakip._s = s; UI.gorevTakip.querySelectorAll('.gt[data-id]').forEach(d => d.onclick = () => { G.izlenen = d.dataset.id; arayuzGorevTakip() }) }
}

// ------------------------------------------------------------
// KÜÇÜK HARİTA
// ------------------------------------------------------------
function arayuzHarita() { UI.bolgeAd.textContent = W.harita.ad }
function miniCiz() {
  const g = UI.miniG, H = W.harita, o = W.oyuncu, S = 150, olc = H.tip === "zindan" ? 2 : 1.6;
  const cx = o.x / T, cy = o.y / T;
  g.fillStyle = '#0a0810'; g.fillRect(0, 0, S, S);
  g.imageSmoothingEnabled = false;
  g.save(); g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 2, 0, 6.283); g.clip();
  g.drawImage(H.miniTuval, cx - S / 2 / olc, cy - S / 2 / olc, S / olc, S / olc, 0, 0, S, S);
  if (H.tip === 'zindan') { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 0, S, S) }
  const p = (x, y) => [(x / T - cx) * olc + S / 2, (y / T - cy) * olc + S / 2];
  for (const v of W.varliklar) {
    if (v.olu || v.oyuncu) continue; const [x, y] = p(v.x, v.y); if (x < 0 || y < 0 || x > S || y > S) continue;
    if (v.npc) { const d = npcGorevDurum(v.def.id); g.fillStyle = d === 'al' || d === 'teslim' ? '#ffd23a' : '#8ee0ff'; g.fillRect(x - 2, y - 2, 4, 4) }
    else if (v.dusman) { g.fillStyle = v.boss ? '#ff2020' : (v.savasta ? '#ff4a3a' : '#c84030'); g.fillRect(x - 1, y - 1, v.boss || v.seckin ? 4 : 3, v.boss || v.seckin ? 4 : 3) }
  }
  for (const e of W.etkilesimler) if (!e.alindi && (e.tip !== 'gorev' || e.gorunur)) { const [x, y] = p(e.x, e.y); g.fillStyle = '#c8a0ff'; g.fillRect(x - 2, y - 2, 4, 4) }
  const h = izlenenHedefKonum();
  if (h) { let [x, y] = p(h.x, h.y); const d = Math.hypot(x - S / 2, y - S / 2), mx = S / 2 - 8; if (d > mx) { x = S / 2 + (x - S / 2) / d * mx; y = S / 2 + (y - S / 2) / d * mx } g.fillStyle = '#ffd23a'; g.strokeStyle = '#3a2a00'; g.beginPath(); g.arc(x, y, 4, 0, 6.283); g.fill(); g.stroke() }
  g.restore();
  // oyuncu oku
  g.save(); g.translate(S / 2, S / 2); g.rotate(o.hareketAci != null ? o.hareketAci + Math.PI / 2 : [Math.PI, -Math.PI / 2, Math.PI / 2, 0][o.yon]);
  g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.beginPath(); g.moveTo(0, -6); g.lineTo(4, 4); g.lineTo(0, 2); g.lineTo(-4, 4); g.closePath(); g.fill(); g.stroke(); g.restore();
  g.strokeStyle = '#8a7650'; g.lineWidth = 3; g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 2, 0, 6.283); g.stroke();
}

// ------------------------------------------------------------
// BİLDİRİMLER
// ------------------------------------------------------------
function bildir(metin, tip) {
  if (!UI.bildirimler) return;
  const b = el('div', 'bildirim ' + (tip || ''), kac(metin)); UI.bildirimler.appendChild(b);
  setTimeout(() => b.classList.add('git'), 3500); setTimeout(() => b.remove(), 4200);
  while (UI.bildirimler.children.length > 5) UI.bildirimler.firstChild.remove();
}
function afis(baslik, alt, bolge) {
  UI.afis.innerHTML = `<h2>${kac(baslik)}</h2>${alt ? `<p>${kac(alt)}</p>` : ''}`; UI.afis.className = bolge ? 'bolge goster' : 'goster';
  clearTimeout(UI.afisT); UI.afisT = setTimeout(() => UI.afis.className = bolge ? 'bolge' : '', 3200);
}
function hataYazisi(m) { UI.hataYazi.textContent = m; UI.hataYazi.classList.add('goster'); clearTimeout(UI.hataT); UI.hataT = setTimeout(() => UI.hataYazi.classList.remove('goster'), 1500) }

// ------------------------------------------------------------
// İPUCU
// ------------------------------------------------------------
function ipucuGoster(html, e) { UI.ipucu.innerHTML = html; UI.ipucu.style.display = 'block'; ipucuKonum(e.clientX, e.clientY) }
function ipucuGizle() { UI.ipucu.style.display = 'none' }
function ipucuKonum(x, y) { const r = UI.ipucu.getBoundingClientRect(); let px = x + 16, py = y - r.height - 12; if (px + r.width > innerWidth - 8) px = x - r.width - 16; if (py < 8) py = y + 20; UI.ipucu.style.left = px + 'px'; UI.ipucu.style.top = py + 'px' }
function esyaIpucu(e, karsilastir) {
  if (!e) return '';
  let s = `<b style="color:${NADIR[e.nadir].renk}">${kac(e.ad)}</b><div class="satir"><span>${{ silah: 'Silah', zirh: 'Zırh', muska: 'Muska' }[e.slot]}</span><span>Seviye ${e.seviye}</span></div>`;
  for (const k in e.st) s += `<p>+${e.st[k]} ${STAT_AD[k]}</p>`;
  if (karsilastir) {
    const m = G.ekipman[e.slot];
    if (m && m !== e) { const f = esyaPuan(e) - esyaPuan(m); s += `<p class="${f > 0 ? 'iyi' : 'kotu'}">${f > 0 ? '▲ Kuşandığından iyi' : '▼ Kuşandığından zayıf'}</p>` }
    else if (!m) s += `<p class="iyi">▲ Bu yuva boş</p>`;
  }
  return s
}

// ------------------------------------------------------------
// EŞYA KAZANMA ve KUŞANMA
// ------------------------------------------------------------
function esyaKazan(e, goster, otoKusan) {
  if (G.canta.length >= 24) { G.altin += e.deger || 1; bildir('Çanta dolu: ' + e.ad + ' satıldı', 'soluk'); return }
  G.canta.push(e); ses('ganimet');
  const iyi = esyaPuan(e) > esyaPuan(G.ekipman[e.slot]);
  if (otoKusan && iyi) { esyaKusan(G.canta.length - 1); bildir('Kuşanıldı: ' + e.ad, 'esya'); return }
  if (goster) {
    const b = el('div', 'bildirim esya', `<span style="color:${NADIR[e.nadir].renk}">${kac(e.ad)}</span>${iyi ? ' <em>▲</em>' : ''}`);
    if (iyi) { const k = el('button', 'kucuk', 'Kuşan'); k.onclick = () => { const i = G.canta.indexOf(e); if (i >= 0) esyaKusan(i); b.remove() }; b.appendChild(k) }
    b.onmouseenter = ev => ipucuGoster(esyaIpucu(e, true), ev); b.onmouseleave = ipucuGizle;
    UI.bildirimler.appendChild(b); setTimeout(() => b.classList.add('git'), 6500); setTimeout(() => b.remove(), 7200);
  }
}
function esyaKusan(i) {
  const e = G.canta[i]; if (!e) return;
  const eski = G.ekipman[e.slot]; G.ekipman[e.slot] = e; G.canta.splice(i, 1); if (eski) G.canta.push(eski);
  statHesapla(W.oyuncu); ses('kusan'); ipucuGizle();
  if (W.panelAcik === 'karakter') panelAc('karakter', true);
}

// ------------------------------------------------------------
// PANELLER
// ------------------------------------------------------------
function panelAc(ad, yenile) {
  if (!yenile && W.panelAcik === ad) { panelKapat(); return }
  if (W.diyalog) diyalogKapat();
  W.panelAcik = ad; ipucuGizle();
  const p = UI.panel; p.className = 'panel ' + ad; p.style.display = 'block';
  const kapat = `<button class="kapat" onclick="panelKapat()" aria-label="Kapat">✕</button>`;
  if (ad === 'karakter') p.innerHTML = kapat + karakterPanel();
  else if (ad === 'yetenek') p.innerHTML = kapat + yetenekPanel();
  else if (ad === 'gorevler') p.innerHTML = kapat + gorevPanel();
  else if (ad === 'harita') { p.innerHTML = kapat + `<h2>${kac(W.harita.ad)}</h2><canvas id="buyukHarita"></canvas><p class="soluk">Sarı nokta: izlediğin görev. Mavi: görevli kişiler. Mor: girişler ve görev nesneleri.</p>`; buyukHaritaCiz() }
  else if (ad === 'ayar') p.innerHTML = kapat + ayarPanel();
  panelBagla(ad);
}
function panelKapat() { UI.panel.style.display = 'none'; W.panelAcik = null; ipucuGizle() }
function karakterPanel() {
  const o = W.oyuncu, S = SINIF[G.sinif];
  const azalt = Math.round(100 * Math.min(0.6, o.zirh / (o.zirh + 40 + 25 * G.lvl)));
  let s = `<h2>${kac(G.ad)} <small>${S.ad} · Seviye ${G.lvl}</small></h2><div class="kolonlar"><div><h3>Kuşanılanlar</h3>`;
  for (const sl of ['silah', 'zirh', 'muska']) { const e = G.ekipman[sl]; s += `<div class="esya ${e ? '' : 'bos'}" data-ek="${sl}">${e ? ic(e.ikon || 'swap-bag') : ''}<div><b style="color:${e ? NADIR[e.nadir].renk : '#777'}">${e ? kac(e.ad) : { silah: 'Silah yok', zirh: 'Zırh yok', muska: 'Muska yok' }[sl]}</b><small>${e ? Object.keys(e.st).map(k => '+' + e.st[k] + ' ' + STAT_AD[k]).join(' · ') : ''}</small></div></div>` }
  s += `<h3>Değerler</h3><table class="stat"><tr><td>Can</td><td>${o.hpMax}</td></tr><tr><td>${S.kaynakAd}</td><td>${o.kaynakMax}</td></tr><tr><td>Güç</td><td>${o.guc}</td></tr><tr><td>Zırh</td><td>${o.zirh} <small>(fiziksel hasar −%${azalt})</small></td></tr><tr><td>Kritik</td><td>%${(o.kritik * 100).toFixed(1)}</td></tr><tr><td>Altın</td><td>${G.altin}</td></tr><tr><td>İksir</td><td>${G.iksir}</td></tr></table></div>`;
  s += `<div><h3>Çanta <small>${G.canta.length}/24 · tıkla: kuşan${W.satici ? ' · sağ tık: sat' : ''}</small></h3><div class="canta">`;
  G.canta.forEach((e, i) => { const iyi = esyaPuan(e) > esyaPuan(G.ekipman[e.slot]); s += `<button class="cEsya" data-i="${i}" style="border-color:${NADIR[e.nadir].renk}">${ic(e.ikon || 'swap-bag')}${iyi ? '<em>▲</em>' : ''}</button>` });
  if (!G.canta.length) s += '<p class="soluk">Çantan boş.</p>';
  s += `</div><p class="soluk">İstatistikler: ${G.istat.oldurme} düşman · ${G.istat.olum} ölüm</p></div></div>`;
  return s
}
function yetenekPanel() {
  const S = SINIF[G.sinif], o = W.oyuncu;
  let s = `<h2>Yetenekler <small>${S.ad}</small></h2><p class="soluk">${S.ozet}</p><h3>Yetenek seçimleri</h3><p class="soluk">Savaş dışındayken seçimini istediğin zaman değiştirebilirsin.</p><div class="secimler">`;
  for (const lv of SECIM_SEVIYE) {
    const t = SECIM[G.sinif][lv], acik = G.lvl >= lv;
    s += `<div class="secimSira ${acik ? '' : 'kilitli'}"><span class="lv">${lv}</span>`;
    for (const k of ['a', 'b']) { const [ad, ac, ik] = t[k]; s += `<button class="secim ${G.secim[lv] === k ? 'secili' : ''}" data-lv="${lv}" data-k="${k}" ${acik ? '' : 'disabled'}>${ic(ik)}<div><b>${ad}</b><small>${ac}</small></div></button>` }
    s += '</div>';
  }
  s += `</div><h3>Yetenek kitabı</h3><div class="kitap">`;
  S.yetenekler.forEach((id, i) => { const y = YETENEK[id]; s += `<div class="kitapY ${G.lvl < y.lvl ? 'kilitli' : ''}">${ic(y.ikon)}<div><b>${i + 1}. ${y.ad}</b> <small>${G.lvl < y.lvl ? y.lvl + '. seviye' : ''}</small><p>${y.aciklama(o)}</p></div></div>` });
  return s + '</div>'
}
function yetenekPaneliAc(zorunlu) { panelAc('yetenek', true); if (zorunlu) bildir('Yeni yetenek seçimi açıldı!', 'gorevTamam') }
function gorevPanel() {
  const ids = Object.keys(G.gorevler).filter(id => G.gorevler[id].durum !== 'teslim');
  let s = `<h2>Görev Defteri <small>${ids.length} görev</small></h2>`;
  if (!ids.length) s += '<p class="soluk">Şu an üstünde görev yok.</p>';
  for (const id of ids) {
    const g = GOREV[id], gv = G.gorevler[id];
    s += `<div class="gdef"><h3>${g.ana ? '◆ ' : ''}${kac(g.ad)} <small>Seviye ${g.lvl}${gv.durum === 'tamam' ? ' · tamamlandı' : ''}</small></h3><p>${kac(g.metin)}</p><ul>`;
    g.hedefler.forEach((h, i) => s += `<li class="${gv.ilerleme[i] >= (h.sayi || 1) ? 'ok' : ''}">${h.tip === 'topla' ? kac(h.esyaAd) : kac(h.ad)}: ${gv.ilerleme[i]}/${h.sayi || 1}</li>`);
    s += `</ul><div class="dugmeler"><button class="kucuk" data-izle="${id}">${G.izlenen === id ? 'İzleniyor' : 'İzle'}</button>${g.ana ? '' : `<button class="kucuk" data-birak="${id}">Bırak</button>`}</div></div>`;
  }
  const biten = Object.keys(G.gorevler).filter(id => G.gorevler[id].durum === 'teslim').length;
  return s + `<p class="soluk">Tamamlanan görev: ${biten} / ${GOREV_LISTE.length}</p>`
}
function ayarPanel() {
  return `<h2>Ayarlar</h2>
  <label class="ayar">Ses efektleri <input type="range" min="0" max="1" step="0.05" value="${AYAR.ses}" data-ayar="ses"></label>
  <label class="ayar">Müzik <input type="range" min="0" max="1" step="0.05" value="${AYAR.muzik}" data-ayar="muzik"></label>
  <label class="ayar"><input type="checkbox" ${AYAR.sarsinti ? 'checked' : ''} data-ayar="sarsinti"> Ekran sarsıntısı</label>
  <label class="ayar"><input type="checkbox" ${AYAR.hasarYazi ? 'checked' : ''} data-ayar="hasarYazi"> Hasar sayıları</label>
  <h3>Kontroller</h3><table class="stat kontrol">
  <tr><td>WASD / ok tuşları</td><td>Yürü</td></tr><tr><td>Sol tık · Tab</td><td>Hedef seç · sıradaki düşman</td></tr><tr><td>Sağ tık</td><td>Hedefe saldır</td></tr>
  <tr><td>1–8</td><td>Yetenekler</td></tr><tr><td>Q</td><td>İksir</td></tr><tr><td>E</td><td>Konuş / etkileşim</td></tr>
  <tr><td>C · N · L · M</td><td>Karakter · Yetenekler · Görevler · Harita</td></tr><tr><td>Esc</td><td>Hedefi bırak / pencereyi kapat</td></tr></table>
  <div class="dugmeler"><button onclick="kaydet()">Kaydet</button><button onclick="anaMenuyeDon()">Kaydet ve ana menüye dön</button></div>
  <p class="soluk">Beş Mühür ${SURUM} · Simgeler: game-icons.net (CC BY 3.0)</p>`
}
function panelBagla(ad) {
  const p = UI.panel;
  if (ad === 'karakter') {
    p.querySelectorAll('.cEsya').forEach(b => { const i = +b.dataset.i; b.onclick = () => esyaKusan(i); b.oncontextmenu = e => { e.preventDefault(); if (W.satici) { esyaSat(i); panelAc('karakter', true) } }; b.onmouseenter = e => ipucuGoster(esyaIpucu(G.canta[i], true) + (W.satici ? `<p class="soluk">Sağ tık: ${G.canta[i].deger} altına sat</p>` : ''), e); b.onmouseleave = ipucuGizle });
    p.querySelectorAll('.esya[data-ek]').forEach(b => { b.onmouseenter = e => { const x = G.ekipman[b.dataset.ek]; if (x) ipucuGoster(esyaIpucu(x), e) }; b.onmouseleave = ipucuGizle });
  }
  if (ad === 'yetenek') p.querySelectorAll('.secim').forEach(b => b.onclick = () => {
    if (W.oyuncu.savasta) return hata('Savaştayken değiştiremezsin');
    G.secim[b.dataset.lv] = b.dataset.k; ses('kusan'); statHesapla(W.oyuncu); panelAc('yetenek', true); kaydet(true)
  });
  if (ad === 'gorevler') {
    p.querySelectorAll('[data-izle]').forEach(b => b.onclick = () => { G.izlenen = G.izlenen === b.dataset.izle ? null : b.dataset.izle; panelAc('gorevler', true); arayuzGorevTakip() });
    p.querySelectorAll('[data-birak]').forEach(b => b.onclick = () => { if (!b.dataset.emin) { b.dataset.emin = 1; b.textContent = 'Emin misin?'; b.classList.add('uyar'); return } delete G.gorevler[b.dataset.birak]; panelAc('gorevler', true); arayuzGorevTakip() });
  }
  if (ad === 'ayar') p.querySelectorAll('[data-ayar]').forEach(i => i.oninput = () => { const k = i.dataset.ayar; AYAR[k] = i.type === 'checkbox' ? i.checked : +i.value; ayarYaz(AYAR); sesAyarla() });
}
function buyukHaritaCiz() {
  const c = $('#buyukHarita'), H = W.harita, ol = Math.min(Math.floor((innerWidth * 0.8) / H.w), Math.floor((innerHeight * 0.68) / H.h), 8);
  c.width = H.w * ol; c.height = H.h * ol; const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  g.drawImage(H.miniTuval, 0, 0, c.width, c.height);
  if (H.bolge) { g.font = '600 13px "Alegreya Sans"'; g.textAlign = 'center'; for (const ad in H.poi) { const p = H.poi[ad]; if (!p.ad) continue; const bil = G.kesif[H.id] && G.kesif[H.id][ad]; const x = p.x / T * ol, y = p.y / T * ol; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(x - 3, y - 3, 6, 6); g.strokeStyle = '#000'; g.lineWidth = 3; const t = bil ? p.ad : '???'; g.strokeText(t, x, y - 8); g.fillStyle = bil ? '#f0e0b0' : '#a09080'; g.fillText(t, x, y - 8) } }
  for (const v of W.varliklar) if (v.npc) { const d = npcGorevDurum(v.def.id); g.fillStyle = d === 'al' || d === 'teslim' ? '#ffd23a' : '#8ee0ff'; g.fillRect(v.x / T * ol - 3, v.y / T * ol - 3, 6, 6) }
  for (const e of W.etkilesimler) if (!e.alindi) { g.fillStyle = '#c8a0ff'; g.fillRect(e.x / T * ol - 3, e.y / T * ol - 3, 6, 6) }
  const h = izlenenHedefKonum(); if (h) { g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(h.x / T * ol, h.y / T * ol, 6, 0, 6.283); g.fill(); g.strokeStyle = '#000'; g.stroke() }
  const o = W.oyuncu; g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 2; g.beginPath(); g.arc(o.x / T * ol, o.y / T * ol, 5, 0, 6.283); g.fill(); g.stroke();
}

// ------------------------------------------------------------
// NPC DİYALOĞU
// ------------------------------------------------------------
function diyalogAc(v, secili) {
  W.diyalog = v; panelKapat(); W.satici = v.def.satici;
  const p = UI.panel; p.className = 'panel diyalog'; p.style.display = 'block';
  const id = v.def.id;
  let s = `<button class="kapat" onclick="diyalogKapat()" aria-label="Kapat">✕</button><h2>${kac(v.def.ad)} <small>${kac(v.def.unvan || '')}</small></h2>`;
  if (secili) {
    const g = GOREV[secili], gv = G.gorevler[secili];
    if (gv && gv.durum === 'tamam') {
      s += `<h3>${kac(g.ad)}</h3><p class="metin">${kac(g.bitis)}</p>${odulHtml(secili, true)}<div class="dugmeler"><button class="ana" id="teslimBtn" ${g.odul.esya ? 'disabled' : ''}>Teslim et</button><button onclick="diyalogAc(W.diyalog)">Geri</button></div>`;
    } else if (!gv) {
      s += `<h3>${kac(g.ad)}</h3><p class="metin">${kac(g.metin)}</p><h4>Hedefler</h4><ul>${g.hedefler.map(h => `<li>${h.tip === 'topla' ? kac(h.esyaAd) + ' ×' + h.sayi : kac(h.ad) + (h.sayi > 1 ? ' ×' + h.sayi : '')}</li>`).join('')}</ul>${odulHtml(secili)}<div class="dugmeler"><button class="ana" id="kabulBtn">Kabul et</button><button onclick="diyalogAc(W.diyalog)">Geri</button></div>`;
    } else { s += `<h3>${kac(g.ad)}</h3><p class="metin">${kac(g.metin)}</p><p class="soluk">Görev sürüyor.</p><div class="dugmeler"><button onclick="diyalogAc(W.diyalog)">Geri</button></div>` }
    p.innerHTML = s;
    const tb = $('#teslimBtn'); if (tb) { let sec = null; p.querySelectorAll('.odulSec').forEach(b => { b.onclick = () => { p.querySelectorAll('.odulSec').forEach(x => x.classList.remove('secili')); b.classList.add('secili'); sec = +b.dataset.i; tb.disabled = false }; b.onmouseenter = e => ipucuGoster(esyaIpucu(gorevOdulSecenek(secili)[+b.dataset.i], true), e); b.onmouseleave = ipucuGizle }); tb.onclick = () => { gorevTeslim(secili, sec); ipucuGizle(); if (GOREV[secili].son) { diyalogKapat(); setTimeout(sonEkrani, 900) } else diyalogAc(v) } }
    const kb = $('#kabulBtn'); if (kb) kb.onclick = () => { gorevAl(secili); diyalogAc(v) };
    return
  }
  s += `<p class="metin">${kac(v.def.selam)}</p><div class="secenekler">`;
  const teslim = Object.keys(G.gorevler).filter(i => G.gorevler[i].durum === 'tamam' && GOREV[i].teslim === id);
  const alin = GOREV_LISTE.filter(g => g.veren === id && gorevAlinabilir(g.id)).map(g => g.id);
  const suren = Object.keys(G.gorevler).filter(i => G.gorevler[i].durum === 'aktif' && GOREV[i].teslim === id);
  for (const i of teslim) s += `<button class="sec teslim" data-g="${i}"><span class="sari">?</span> ${kac(GOREV[i].ad)}</button>`;
  for (const i of alin) s += `<button class="sec al ${G.lvl < GOREV[i].lvl ? 'zor' : ''}" data-g="${i}"><span class="sari">!</span> ${kac(GOREV[i].ad)} <small>Seviye ${GOREV[i].lvl}</small></button>`;
  for (const i of suren) s += `<button class="sec suren" data-g="${i}"><span>?</span> ${kac(GOREV[i].ad)}</button>`;
  if (v.def.satici) s += `<button class="sec" id="alisveris">${ic('swap-bag')} Alışveriş</button>`;
  s += `<button class="sec" onclick="diyalogKapat()">Hoşça kal</button></div>`;
  p.innerHTML = s;
  p.querySelectorAll('.sec[data-g]').forEach(b => b.onclick = () => diyalogAc(v, b.dataset.g));
  const ab = $('#alisveris'); if (ab) ab.onclick = () => saticiAc(v);
}
function odulHtml(id, secmeli) {
  const g = GOREV[id]; let s = `<h4>Ödül</h4><p class="odul"><span class="altinY">${g.odul.altin || 0} altın</span> · <span class="xpY">${bicim(gorevXp(g))} TP</span></p>`;
  if (g.odul.esya) { const se = G.gorevler[id] ? gorevOdulSecenek(id) : null; if (se) kaydet(true); if (se) { s += `<p class="soluk">${secmeli ? 'Bir eşya seç:' : 'Şunlardan birini seçebileceksin:'}</p><div class="odulSecenek">`; se.forEach((e, i) => s += `<button class="odulSec" data-i="${i}" style="border-color:${NADIR[e.nadir].renk}">${ic(e.ikon)}<div><b style="color:${NADIR[e.nadir].renk}">${kac(e.ad)}</b><small>${Object.keys(e.st).map(k => '+' + e.st[k] + '\u00a0' + STAT_AD[k].replace(' ', '\u00a0')).join(' · ')}</small></div></button>`); s += '</div>' } else s += `<p class="soluk">+ eşya seçimi</p>` }
  return s
}
function diyalogKapat() { W.diyalog = null; W.satici = false; UI.panel.style.display = 'none'; ipucuGizle() }
function saticiAc(v) {
  const p = UI.panel;
  let s = `<button class="kapat" onclick="diyalogKapat()" aria-label="Kapat">✕</button><h2>${kac(v.def.ad)} <small>Alışveriş · ${G.altin} altın</small></h2>`;
  s += `<div class="esya">${ic('health-potion')}<div><b>Şifa İksiri</b><small>${iksirFiyat()} altın · çantanda ${G.iksir}/10</small></div><button class="ana kucuk" id="iksirAl">Satın al</button></div>`;
  s += `<h3>Sat <small>tıklayınca satılır</small></h3><div class="canta">`;
  G.canta.forEach((e, i) => s += `<button class="cEsya" data-i="${i}" style="border-color:${NADIR[e.nadir].renk}">${ic(e.ikon || 'swap-bag')}<em class="fiyat">${e.deger}</em></button>`);
  if (!G.canta.length) s += '<p class="soluk">Satacak bir şeyin yok.</p>';
  s += `</div><div class="dugmeler"><button onclick="diyalogAc(W.diyalog)">Geri</button></div>`;
  p.innerHTML = s;
  $('#iksirAl').onclick = () => { iksirAl(); saticiAc(v) };
  p.querySelectorAll('.cEsya').forEach(b => { const i = +b.dataset.i; b.onclick = () => { const e = G.canta[i]; if (esyaPuan(e) > esyaPuan(G.ekipman[e.slot]) && !b.dataset.emin) { b.dataset.emin = 1; b.classList.add('uyar'); hataYazisi('Bu eşya kuşandığından iyi. Satmak için yine tıkla.'); return } ipucuGizle(); esyaSat(i); saticiAc(v) }; b.onmouseenter = e => ipucuGoster(esyaIpucu(G.canta[i], true), e); b.onmouseleave = ipucuGizle });
}

// ------------------------------------------------------------
// HİKÂYE, ÖLÜM, SON
// ------------------------------------------------------------
function hikayeGoster(baslik, metin, sonra) {
  W.duraklat = true;
  const h = $('#hikaye'); h.style.display = 'flex';
  h.innerHTML = `<div class="hikayeKutu"><h2>${kac(baslik)}</h2>${metin.split('\n\n').map(p => `<p>${kac(p)}</p>`).join('')}<button class="ana" id="hikayeDevam">Devam</button></div>`;
  $('#hikayeDevam').onclick = () => { h.style.display = 'none'; W.duraklat = false; if (sonra) sonra() };
  setTimeout(() => $('#hikayeDevam') && $('#hikayeDevam').focus(), 50);
}
function olumEkrani() {
  const h = $('#olum'); h.style.display = 'flex';
  h.innerHTML = `<div class="hikayeKutu"><h2>Öldün</h2><p>${W.harita.zindan ? 'Zindanın girişinde ayılacaksın. Bekçi yaralarını sardı; yeniden dene.' : 'Köyün şifacıları seni ayağa kaldıracak.'}</p><button class="ana" id="dirilBtn">Diril</button></div>`;
  $('#dirilBtn').onclick = () => { h.style.display = 'none'; dirilt() };
}
function sonEkrani() {
  W.duraklat = true;
  const sure = Math.round((G.istat.sure || 0) / 60);
  const h = $('#hikaye'); h.style.display = 'flex';
  h.innerHTML = `<div class="hikayeKutu son"><h2>Beş Mühür Korundu</h2><p>Kül Tarikatı dağıldı. Solgun Kral, Velmora'nın derinliklerinde yeniden uykuya daldı. Gümüşvadi'den çıkan muhafızın adı artık her ateşin başında anılıyor.</p>
  <table class="stat"><tr><td>Sınıf</td><td>${SINIF[G.sinif].ad}</td></tr><tr><td>Seviye</td><td>${G.lvl}</td></tr><tr><td>Oyun süresi</td><td>${sure} dakika</td></tr><tr><td>Yenilen düşman</td><td>${G.istat.oldurme}</td></tr><tr><td>Ölüm</td><td>${G.istat.olum}</td></tr><tr><td>Verilen hasar</td><td>${bicim(G.istat.hasar)}</td></tr><tr><td>Yapılan şifa</td><td>${bicim(G.istat.sifa)}</td></tr></table>
  <p class="soluk">Oynadığın için teşekkürler. Dünyada dolaşmaya devam edebilir ya da başka bir sınıfla baştan başlayabilirsin.</p>
  <div class="dugmeler"><button class="ana" id="devamBtn">Dünyada kal</button><button onclick="anaMenuyeDon()">Ana menü</button></div></div>`;
  $('#devamBtn').onclick = () => { h.style.display = 'none'; W.duraklat = false };
  G.bayrak.bitti = true; kaydet(true); ses('zafer');
}

// ------------------------------------------------------------
// DOKUNMATİK (telefon/tablet): sol altta sanal çubuk
// ------------------------------------------------------------
function dokunmaKur() {
  const j = $('#joystick'); if (!j) return;
  const top = j.querySelector('i'); let id = null, ox = 0, oy = 0;
  if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('dokun');
  j.addEventListener('touchstart', e => { const t = e.changedTouches[0]; id = t.identifier; const r = j.getBoundingClientRect(); ox = r.left + r.width / 2; oy = r.top + r.height / 2; e.preventDefault() }, { passive: false });
  j.addEventListener('touchmove', e => { for (const t of e.changedTouches) if (t.identifier === id) { let dx = t.clientX - ox, dy = t.clientY - oy; const d = Math.hypot(dx, dy), m = 44; if (d > m) { dx *= m / d; dy *= m / d } top.style.transform = `translate(${dx}px,${dy}px)`; if (W) W.dokunYon = d > 8 ? { x: dx / m, y: dy / m } : null } e.preventDefault() }, { passive: false });
  const bit = e => { for (const t of e.changedTouches) if (t.identifier === id) { id = null; top.style.transform = ''; if (W) W.dokunYon = null } };
  j.addEventListener('touchend', bit); j.addEventListener('touchcancel', bit);
  const oyun = document.getElementById('oyun');
  oyun.addEventListener('touchstart', e => { const t = e.changedTouches[0]; FARE.x = t.clientX; FARE.y = t.clientY; fareDunya(); tiklamaHedef(FARE.dunyaX, FARE.dunyaY); const h = W.oyuncu.hedef; if (h && h.dusman) W.oyuncu.otoSaldiri = true }, { passive: true });
  const eb = $('#dokunE'); if (eb) eb.onclick = () => etkilesTus();
  const tb = $('#dokunTab'); if (tb) tb.onclick = () => { hedefSecYakin(true); if (W.oyuncu.hedef) W.oyuncu.otoSaldiri = true };
}
