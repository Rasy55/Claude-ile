// ============================================================
// giris.js — başlangıç ekranı, sınıf seçimi, oyun döngüsü,
// tuşlar, yeni oyuncu ipuçları ve test kancaları (__M)
// ============================================================

function dunyaKur() {
  W = { sayac: 0, varliklar: [], mermiler: [], alanlar: [], parcaciklar: [], yazilar: [], balonlar: [], dogurucular: [], etkilesimler: [], zaman: 0, dt: 0.016, akisT: 0, dogT: 0, kayitT: 0, harita: null };
}
function oyunBaslat(sinif, ad, kayit) {
  dunyaKur();
  if (kayit) { G = kayitTamamla(kayit) } else { tohumla(Date.now() & 0xffffff); yeniOyun(sinif, ad) }
  tohumla(G.tohum);
  W.oyuncu = oyuncuYap(0, 0); W.varliklar = [W.oyuncu];
  if (kayit && G.poz && G.poz.hp) W.oyuncu.hp = Math.min(W.oyuncu.hpMax, G.poz.hp);
  $('#giris').style.display = 'none'; $('#hud').style.display = 'block';
  hudKur();
  let harita = G.harita || 'b1';
  if (harita[0] === 'z') { haritaDegis(harita); W.oyuncu.hp = Math.max(W.oyuncu.hp, W.oyuncu.hpMax * 0.6) }
  else haritaDegis(harita, null, G.poz);
  if (!kayit) {
    hikayeGoster('Velmora', 'Yüzyıllar önce atalarımız, adını anmaya bile korktukları bir şeyi, Solgun Kral\'ı, toprağın derinliklerine gömdüler ve üstünü beş mühürle kapattılar. Mühürler ayrı diyarlara saklandı, bekçilerine emanet edildi, sonra unutuldu.\n\nŞimdi Gümüşvadi\'de kurtlar çitlere kadar iniyor, kuyuların suyu kokuyor ve geceleri değirmenin oradan küllü bir duman yükseliyor.\n\nSen köyün yeni muhafızısın. Komutan Bersa seni bekliyor.', () => ipucuGosterBir('baslangic', document.body.classList.contains('dokun') ? 'Başında sarı ! olan kişiler görev verir. Sol alttaki çubukla Komutan Bersa\'ya yürü ve E düğmesine dokun.' : 'Başında sarı ! olan kişiler görev verir. Komutan Bersa\'ya yürü ve E tuşuna bas. Yürümek için WASD.'));
  }
  if (!_dongu) { _son = performance.now(); _dongu = requestAnimationFrame(dongu) }
}
function anaMenuyeDon() { kaydet(true); location.reload() }

// ------------------------------------------------------------
// YENİ OYUNCU İPUÇLARI (her biri bir kez)
// ------------------------------------------------------------
function ipucuGosterBir(ad, metin) {
  if (G.bayrak['ip_' + ad]) return; G.bayrak['ip_' + ad] = 1;
  const k = $('#rehber'); k.innerHTML = `<p>${kac(metin)}</p><button class="kucuk">Anladım</button>`; k.style.display = 'block';
  k.querySelector('button').onclick = () => k.style.display = 'none';
  clearTimeout(k._t); k._t = setTimeout(() => k.style.display = 'none', 14000);
}
function rehberKontrol() {
  const o = W.oyuncu;
  if (W.varliklar.some(v => v.dusman && v.saldirgan === o)) ipucuGosterBir('savas', 'Saldırı! Düşmana tıkla ya da Tab ile seç, sonra 1 tuşuyla vur. Hedef seçiliyken karakterin kendiliğinden de saldırır.');
  if (W.alanlar.some(a => !a.dost && a.faz === 'uyari' && mesafe2(a.x, a.y, o.x, o.y) < 120)) ipucuGosterBir('alan', 'Yerde renkli bir uyarı alanı doluyor: dolmadan içinden çık! Bu saldırılar çok sert vurur.');
  if (W.oyuncu.hedef && W.oyuncu.hedef.cast && W.oyuncu.hedef.cast.kesilebilir && G.lvl >= 6) ipucuGosterBir('kes', 'Düşman büyü okuyor. Turuncu büyü çubuğunu kesme yeteneğinle durdurabilirsin (6. tuş civarı).');
  if (G.sinif === 'buyucu' && o.cast && W.varliklar.some(v => v.dusman && v.saldirgan === o)) ipucuGosterBir('buyuDur', 'Büyü okurken yürürsen büyü bozulur. Düşman yanına gelse bile Ateş Oku\'nu bitir. 2. seviyede gelen Buz Çivisi ile düşmanı yavaşlatıp uzaklaşabilirsin.');
  if (o.hp / o.hpMax < 0.35 && G.iksir > 0) ipucuGosterBir('iksir', 'Canın azaldı. Q tuşuyla iksir içebilirsin. Savaş bitince can kendiliğinden hızla dolar.');
  if (G.lvl >= 2) ipucuGosterBir('seviye2', G.sinif === 'savasci' ? 'Yeni yetenek: Hücum (2). Uzaktaki düşmana atılıp onu sersemletir ve öfke kazandırır.' : G.sinif === 'buyucu' ? 'Yeni yetenek: Buz Çivisi (2). Düşmanı yavaşlatır; yaklaşmadan Ateş Oku okumaya vakit kazanırsın.' : 'Yeni yetenek: Şifa Işığı (2). Kendini iyileştirir; okurken yürürsen büyü bozulur.');
  if (G.lvl >= 5 && !G.secim[5]) ipucuGosterBir('secim', 'Yetenek seçimi açıldı! N tuşuyla yetenek ekranını aç ve iki seçenekten birini seç.');
}

// ------------------------------------------------------------
// TUŞLAR
// ------------------------------------------------------------
function tuslariIsle() {
  const o = W.oyuncu, S = SINIF[G.sinif];
  for (const k of TUS_BASILDI) {
    if (k === 'Escape') { if ($('#hikaye').style.display === 'flex') continue; if (W.diyalog) diyalogKapat(); else if (W.panelAcik) panelKapat(); else if (o.hedef) o.hedef = null; else panelAc('ayar'); continue }
    if (W.duraklat) continue;
    if (k === 'c') panelAc('karakter'); else if (k === 'n' || k === 'k') panelAc('yetenek'); else if (k === 'l' || k === 'j') panelAc('gorevler'); else if (k === 'm') panelAc('harita');
    if (W.diyalog && 'eq12345678'.includes(k)) { if (k === 'e') continue }
    const i = '12345678'.indexOf(k);
    if (i >= 0 && S.yetenekler[i]) { yetenekBasildi(S.yetenekler[i]) }
    else if (k === 'q') iksirIc();
    else if (k === 'e' || k === 'f') etkilesTus();
    else if (k === 'Tab') hedefSecYakin(true);
  }
  // basılı tutma ve sıra
  if (!W.duraklat) {
    for (let i = 0; i < S.yetenekler.length; i++) if (TUS[String(i + 1)] && !TUS_BASILDI.includes(String(i + 1))) { const id = S.yetenekler[i]; if (yetenekDurum(o, id).hazir && !o.cast) yetenekKullan(id) }
    if (W.kuyruk) { const q = W.kuyruk; if (W.zaman - q.t > 0.5) W.kuyruk = null; else if (!o.cast && o.gcd <= 0) { W.kuyruk = null; yetenekKullan(q.id) } }
  }
}
function yetenekBasildi(id) {
  const o = W.oyuncu, y = YETENEK[id];
  W.sonBasilan = id; W.sonBasilanT = W.zaman;
  // GCD ya da büyü bitmek üzereyse sıraya al
  if ((o.gcd > 0 && o.gcd < 0.35 && y.gcd !== false) || (o.cast && o.cast.kalan < 0.3)) { W.kuyruk = { id, t: W.zaman }; return }
  yetenekKullan(id)
}

// ------------------------------------------------------------
// DÖNGÜ
// ------------------------------------------------------------
let _dongu = null, _son = 0;
function dongu(simdi) {
  _dongu = requestAnimationFrame(dongu);
  const dt = Math.min(0.05, (simdi - _son) / 1000); _son = simdi;
  if (!W || !W.harita) return;
  tuslariIsle(); TUS_BASILDI.length = 0;
  if (!W.duraklat) {
    if (W.hitStop > 0) W.hitStop -= dt;
    else guncelle(dt * (W.yavas > 0 ? 0.4 : 1));
    if (W.yavas > 0) W.yavas -= dt;
  }
  ciz(); arayuzGuncelle(dt);
}
function guncelle(dt) {
  W.dt = dt; W.zaman += dt; G.istat.sure = (G.istat.sure || 0) + dt;
  oyuncuGuncelle(dt);
  W.akisT += dt; if (W.akisT > 0.35) { W.akisT = 0; if (W.varliklar.some(v => v.dusman && v.durumAI === 'savas')) akisGuncelle() }
  for (const v of W.varliklar) {
    if (v.dusman) dusmanGuncelle(v, dt);
    else if (v.npc) { if (v.konusT > 0) v.konusT -= dt; else if (mesafe(v, W.oyuncu) < 40) yuzunuDon(v, W.oyuncu); else if (R() < dt * 0.2) v.yon = RI(0, 2); v.anim.t += dt }
  }
  mermiGuncelle(dt); alanGuncelle(dt); parcacikGuncelle(dt);
  W.dogT += dt; if (W.dogT > 1) { W.dogT = 0; dogurucuGuncelle(1); rehberKontrol() }
  if (W.bossYazi) { W.bossYazi.t -= dt; if (W.bossYazi.t <= 0) W.bossYazi = null }
  // boss odasına girince karşılaşma başlar
  const H = W.harita;
  if (H.bossOda && !W.boss && !W.oyuncu.olu) { const bo = H.bossOda, o = W.oyuncu; if (o.x > (bo.x + 1.5) * T && o.x < (bo.x + bo.w) * T && o.y > bo.y * T && o.y < (bo.y + bo.h) * T) { const b = W.varliklar.find(v => v.boss && !v.olu); if (b && b.durumAI === 'bos') saldirganYap(b, o) } }
  gecisKontrol();
  kameraAyarla();
  W.kayitT += dt; if (W.kayitT > 10) { W.kayitT = 0; kaydet(true) }
}

// ------------------------------------------------------------
// BAŞLANGIÇ EKRANI
// ------------------------------------------------------------
function girisEkrani() {
  const k = kayitlariOku();
  const kayitlar = Object.keys(k).filter(s => SINIF[s]).sort((a, b) => k[b].zaman - k[a].zaman);
  let s = `<div class="girisKutu"><h1>Beş Mühür</h1><p class="altBaslik">Velmora Efsanesi</p>`;
  if (kayitlar.length) {
    s += `<h3>Devam et</h3><div class="kayitlar">`;
    for (const sn of kayitlar) { const g = k[sn].g; s += `<div class="kayit"><button class="ana devam" data-s="${sn}">${ic(SINIF[sn].ikon)} <span><b>${kac(g.ad)}</b><small>${SINIF[sn].ad} · Seviye ${g.lvl} · ${kac((BOLGE[+String(g.harita || 'b1').slice(1)] || {}).ad || ZINDAN[+String(g.harita).slice(1)]?.ad || '')}</small></span></button><button class="kucuk sil" data-s="${sn}" title="Kaydı sil">Sil</button></div>` }
    s += `</div>`;
  }
  s += `<h3>Yeni kahraman</h3><div class="siniflar">`;
  for (const sn in SINIF) { const S = SINIF[sn]; s += `<button class="sinifKart" data-s="${sn}" style="--r:${S.renk}"><canvas width="78" height="90" data-s="${sn}"></canvas><b>${S.ad}</b><small>${S.rol}</small><p>${S.ozet}</p><span class="zorluk">Zorluk: ${S.zorluk}</span></button>` }
  s += `</div><div class="adSatir"><label>Adın <input id="adGir" maxlength="16" placeholder="Kahramanının adı"></label><button class="ana" id="basla" disabled>Maceraya başla</button></div>
  <p class="ipucuMetin">WASD ile yürü · tıkla ya da Tab ile hedef seç · 1–8 yetenekler · Q iksir · E konuş. Bir sınıfın kaydı varsa yeni oyun onun üstüne yazılır.</p></div>`;
  const gk = $('#giris'); gk.innerHTML = s; gk.style.display = 'flex';
  let secili = null;
  gk.querySelectorAll('.sinifKart').forEach(b => b.onclick = () => { gk.querySelectorAll('.sinifKart').forEach(x => x.classList.remove('secili')); b.classList.add('secili'); secili = b.dataset.s; $('#basla').disabled = false; const a = $('#adGir'); if (!a.value) a.placeholder = SINIF[secili].varsayilanAd; ses('hedef') });
  $('#basla').onclick = () => { if (!secili) return; const ad = ($('#adGir').value || SINIF[secili].varsayilanAd).trim().slice(0, 16); kayitSil(secili); oyunBaslat(secili, ad) };
  gk.querySelectorAll('.devam').forEach(b => b.onclick = () => oyunBaslat(b.dataset.s, null, k[b.dataset.s].g));
  gk.querySelectorAll('.sil').forEach(b => b.onclick = () => { if (b.dataset.emin) { kayitSil(b.dataset.s); girisEkrani() } else { b.dataset.emin = 1; b.textContent = 'Emin misin?'; b.classList.add('uyar'); setTimeout(() => { if (b.isConnected) { delete b.dataset.emin; b.textContent = 'Sil'; b.classList.remove('uyar') } }, 3000) } });
  // sınıf önizlemeleri: yürüyen karakter
  const tuvaller = [...gk.querySelectorAll('canvas[data-s]')]; let t = 0;
  clearInterval(girisEkrani._z);
  girisEkrani._z = setInterval(() => {
    if (gk.style.display === 'none') { clearInterval(girisEkrani._z); return }
    t++;
    for (const c of tuvaller) { const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, c.width, c.height); const yon = [0, 2, 3, 1][Math.floor(t / 16) % 4], poz = Math.floor(t / 64) % 2 ? 'vur' : 'yuru'; const sp = sprite(SINIF[c.dataset.s].gorunum, yon, poz, poz === 'vur' ? Math.floor(t / 3) % 3 : t % 4); g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(39, 80, 16, 5, 0, 0, 6.28); g.fill(); g.drawImage(sp.c, 39 - sp.ox * 3, 82 - sp.oy * 3, sp.c.width * 3, sp.c.height * 3) }
  }, 110);
}

// ------------------------------------------------------------
// AÇILIŞ
// ------------------------------------------------------------
addEventListener('pagehide', () => kaydet(true)); addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') kaydet(true) });
function acilis() {
  ekranKur(); arayuzKur(); girisKur();
  dunyaKur();
  girisEkrani();
}
addEventListener('load', acilis);

// ------------------------------------------------------------
// TEST KANCALARI — tarayıcı testleri ve denge ölçümü için
// ------------------------------------------------------------
window.__M = {
  get G() { return G }, get W() { return W },
  basla(sinif, ad, tohum) { kayitSil(sinif); oyunBaslat(sinif, ad || 'Test'); if (tohum) { G.tohum = tohum; for (const k in HARITA_ONBELLEK) delete HARITA_ONBELLEK[k]; W.harita = null; W.gecisSayac = 0; haritaDegis('b1') } $('#hikaye').style.display = 'none'; W.duraklat = false; W.kayitYok = true },
  adim(sn, dt) { dt = dt || 1 / 30; const n = Math.round(sn / dt); for (let i = 0; i < n; i++) { tuslariIsle(); TUS_BASILDI.length = 0; if (!W.duraklat) guncelle(dt) } },
  seviye(n) { G.lvl = n; G.xp = 0; statHesapla(W.oyuncu); W.oyuncu.hp = W.oyuncu.hpMax; W.oyuncu.kaynak = W.oyuncu.kaynakTip === 'mana' ? W.oyuncu.kaynakMax : 0; eylemCubugunuKur() },
  git(id, varis) { haritaDegis(id, varis); $('#hikaye').style.display = 'none'; W.duraklat = false },
  isinlan(x, y) { W.oyuncu.x = x; W.oyuncu.y = y; kameraAyarla(true) },
  gorevAl(id) { if (!G.gorevler[id]) gorevAl(id) },
  gorevBitir(id) { if (!G.gorevler[id]) gorevAl(id); const gv = G.gorevler[id]; GOREV[id].hedefler.forEach((h, i) => gv.ilerleme[i] = h.sayi || 1); gorevKontrol(id); gorevTeslim(id, 0) },
  ekipman(seviye, nadir) { for (const slot of ['silah', 'zirh', 'muska']) G.ekipman[slot] = esyaUret({ seviye, nadir: nadir || 'mavi', slot }); statHesapla(W.oyuncu); W.oyuncu.hp = W.oyuncu.hpMax },
  tus(k) { TUS_BASILDI.push(k) }
};
