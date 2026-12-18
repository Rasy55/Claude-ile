// ============================================================
// bot.js — oyunu baştan sona oynayan yapay oyuncu (tarayıcıya enjekte edilir).
// Görev alır, yol bulur, savaşır, uyarı alanlarından kaçar, büyü keser,
// iksir içer, zindanlara girip boss'ları yener. Ölçüm için kullanılır:
// seviye/bölge süreleri, ölümler, boss denemeleri ve süreleri.
// Kullanım (sayfada): BOT.kur(sinif, {secim:'a'}); BOT.calis(saniye)
// ============================================================
window.BOT = (function () {
  const B = { log: [], olcum: { bolge: {}, boss: {}, seviye: {}, olum: [] }, son: false };
  let yol = null, yolHedef = null, yolT = 0, takiliT = 0, sonPoz = null, gorevT = 0, bekleT = 0, odak = null, kacT = 0;
  const T = 16;
  function L(m) { B.log.push(Math.round(W.zaman) + 's ' + m); if (B.log.length > 400) B.log.shift() }

  // ---- yol bulma (BFS, 8 yön) ----
  function bfs(hx, hy) {
    const H = W.harita, o = W.oyuncu, w = H.w, h = H.h;
    const sx = Math.floor(o.x / T), sy = Math.floor(o.y / T), tx = Math.floor(hx / T), ty = Math.floor(hy / T);
    const ust = new Int32Array(w * h).fill(-1), q = new Int32Array(w * h); let qh = 0, qt = 0;
    const bas = sy * w + sx; ust[bas] = bas; q[qt++] = bas;
    let bulundu = -1, enYakin = bas, enD = 1e9;
    while (qh < qt) {
      const i = q[qh++], x = i % w, y = (i / w) | 0;
      const d = Math.abs(x - tx) + Math.abs(y - ty); if (d < enD) { enD = d; enYakin = i }
      if (x === tx && y === ty) { bulundu = i; break }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const j = ny * w + nx; if (ust[j] >= 0) continue;
        if (H.katiMi(nx, ny) && !(nx === tx && ny === ty)) continue;
        if (dx && dy && (H.katiMi(x + dx, y) || H.katiMi(x, y + dy))) continue;
        // tehlikeli zemini (lav) atla
        if (H.karo(nx, ny) === K.LAV) continue;
        ust[j] = i; q[qt++] = j
      }
    }
    let son = bulundu >= 0 ? bulundu : enYakin; const p = [];
    while (son !== bas && p.length < 2000) { p.push({ x: (son % w + 0.5) * T, y: (((son / w) | 0) + 0.5) * T }); son = ust[son] }
    p.reverse();
    // sadeleştir: görüş hattı varsa atla
    return p
  }
  function git(x, y, yakin) {
    const o = W.oyuncu; yakin = yakin || 8;
    if (mesafe2(o.x, o.y, x, y) < yakin) { W.dokunYon = null; yol = null; return true }
    if (!yol || !yolHedef || mesafe2(yolHedef.x, yolHedef.y, x, y) > 12 || yolT > 2.5) { yol = bfs(x, y); yolHedef = { x, y }; yolT = 0 }
    while (yol && yol.length && mesafe2(o.x, o.y, yol[0].x, yol[0].y) < 6) yol.shift();
    const n = yol && yol.length ? yol[0] : { x, y };
    const d = mesafe2(o.x, o.y, n.x, n.y) || 1;
    W.dokunYon = { x: (n.x - o.x) / d, y: (n.y - o.y) / d };
    return false
  }
  function dur() { W.dokunYon = null }

  // ---- tehlike: uyarı alanından kaç ----
  function tehlike() {
    const o = W.oyuncu;
    for (const a of W.alanlar) {
      if (a.dost) continue;
      const icinde = alanIcinde(a, o.x, o.y, o.r + 4);
      if (!icinde) continue;
      if (a.faz !== 'uyari' && !a.kalici) continue;
      let ax, ay;
      if (a.tip === 'halka') { const d = mesafe2(o.x, o.y, a.x, a.y); if (d > a.r2 - 6) { ax = a.x - o.x; ay = a.y - o.y } else continue }
      else if (a.tip === 'cizgi') { const ux = Math.cos(a.aci), uy = Math.sin(a.aci), dx = o.x - a.x, dy = o.y - a.y, q = -dx * uy + dy * ux; const s = q >= 0 ? 1 : -1; ax = -uy * s; ay = ux * s; const p = dx * ux + dy * uy; if (p > a.uzunluk - 10) { ax = ux; ay = uy } }
      else if (a.tip === 'koni') { const an = a.aci + Math.PI / 2 * (aciFark(a.aci, Math.atan2(o.y - a.y, o.x - a.x)) >= 0 ? 1 : -1); ax = Math.cos(an); ay = Math.sin(an) }
      else { ax = o.x - a.x; ay = o.y - a.y; if (Math.hypot(ax, ay) < 1) { ax = 1; ay = 0 } }
      // gidilecek yön engelliyse dik yön dene
      let n = Math.hypot(ax, ay) || 1; ax /= n; ay /= n;
      for (const [rx, ry] of [[ax, ay], [-ay, ax], [ay, -ax], [-ax, -ay]]) if (!engelMi(o.x + rx * 14, o.y + ry * 14, o.r)) { W.dokunYon = { x: rx, y: ry }; return true }
      W.dokunYon = { x: ax, y: ay }; return true
    }
    return false
  }

  const Y = id => yetenekBiliniyor(id) && yetenekDurum(W.oyuncu, id).hazir;
  function kullan(id) { if (Y(id)) { yetenekKullan(id); return true } return false }

  // ---- savaş ----
  function savas(dusmanlar) {
    const o = W.oyuncu;
    let h = dusmanlar.includes(o.hedef) ? o.hedef : null;
    // büyü okuyan şifacı/büyücü varsa öncelik
    const okuyan = dusmanlar.find(d => d.cast && d.cast.kesilebilir && mesafe(o, d) < 150);
    if (!h || (h.boss && dusmanlar.some(d => d.bossEki && !d.olu))) h = dusmanlar.filter(d => !d.boss).sort((a, b) => a.hp - b.hp)[0] || dusmanlar[0];
    if (W.boss && W.boss.bs.kalkan) h = dusmanlar.find(d => d.bossEki && !d.olu) || h;
    // yumurtaları kır
    const yum = W.varliklar.find(v => v.def && v.def.id === 'yumurta' && !v.olu); if (yum && (!h || !h.boss || W.boss)) h = yum;
    o.hedef = h; o.otoSaldiri = true;
    const d = kenar(o, h), s = G.sinif, hp = o.hp / o.hpMax;
    // kesme
    const kes = { savasci: 'kalkanDarbesi', buyucu: 'karsiBuyu', isik: 'adaletCekici' }[s];
    if (okuyan && Y(kes)) { const eski = o.hedef; o.hedef = okuyan; if (kenar(o, okuyan) <= YETENEK[kes].menzil) { yetenekKullan(kes); L('kesti: ' + okuyan.ad) } o.hedef = eski; }
    // hayatta kalma
    if (hp < 0.35 && G.iksir > 0 && !(o.cd.iksir > 0)) iksirIc();
    if (s === 'savasci') {
      if (hp < 0.45) kullan('ikinciSoluk');
      if (hp < 0.55 && dusmanlar.length) kullan('demirDurus');
      if (h.boss || h.seckin || dusmanlar.length >= 3) kullan('savasCilginligi');
      if (d > 24 && kullan('hucum')) return;
      if (d > 12) { git(h.x, h.y, 10); return }
      dur();
      if (kullan('infaz')) return;
      if (dusmanlar.filter(x => mesafe(o, x) < 34 + x.r).length >= 2 && kullan('girdap')) return;
      if (o.kaynak >= 25 || !yetenekBiliniyor('kalkanDarbesi')) kullan('yarma');
    } else if (s === 'buyucu') {
      if (hp < 0.7 && dusmanlar.some(x => x.saldirgan === o)) kullan('buzZirhi');
      if (h.boss) kullan('zamanBukumu');
      const yakin = dusmanlar.filter(x => !x.boss && kenar(o, x) < 22);
      if (yakin.length) { if (kullan('alevHalkasi')) return; if (hp < 0.6 && kullan('isinlanma')) return }
      if (d > 135) { git(h.x, h.y, 120); return }
      // yakın dövüşçüye karşı geri çekil (kiting): yavaşlıysa uzaklaş
      const kovalayan = dusmanlar.find(x => x.def && x.def.tip !== 'menzilli' && kenar(o, x) < 26 && !x.boss);
      if (kovalayan && kovalayan !== h && R() < 0.02) { }
      // kaçarak savaş: yakın dövüşçü dibimizdeyse önce yavaşlat, sonra uzaklaş
      const tehdit = dusmanlar.filter(x => x.def && x.def.tip !== 'menzilli' && !x.hareketsiz).sort((a, b) => kenar(o, a) - kenar(o, b))[0];
      const kacabilir = tehdit && (tehdit.boss || buffVar(tehdit, 'yavas') || durum(tehdit, 'kok') || (Y('buzCivisi') && hp < 0.75) || hp < 0.45);
      if (tehdit && kenar(o, tehdit) < 26 && kacabilir) B.kac = true; if (!tehdit || kenar(o, tehdit) > 72 || !kacabilir) B.kac = false;
      if (tehdit && B.kac) {
        if (!buffVar(tehdit, 'yavas') && Y('buzCivisi')) { o.hedef = tehdit; yetenekKullan('buzCivisi'); o.hedef = h }
        else if (buffVar(o, 'alevlenme') && Y('atesOku')) yetenekKullan('atesOku');
        else if (kenar(o, tehdit) < 34 && Y('alevHalkasi')) yetenekKullan('alevHalkasi');
        const a0 = aci(tehdit, o); let en = null;
        for (const da of [0, 0.5, -0.5, 1, -1, 1.5, -1.5, 2.2, -2.2]) { const a = a0 + da; if (!engelMi(o.x + Math.cos(a) * 24, o.y + Math.sin(a) * 24, o.r) && !W.alanlar.some(al => !al.dost && alanIcinde(al, o.x + Math.cos(a) * 24, o.y + Math.sin(a) * 24, 4))) { en = a; break } }
        if (en != null) { if (o.cast) buyuKes(o, true); W.dokunYon = { x: Math.cos(en), y: Math.sin(en) }; return }
        if (kullan('isinlanma')) return;
      }
      dur();
      if (o.cast) return;
      if ((h.boss || dusmanlar.length >= 3) && kullan('meteor')) return;
      if (kovalayan && !buffVar(kovalayan, 'yavas') && Y('buzCivisi')) { o.hedef = kovalayan; yetenekKullan('buzCivisi'); o.hedef = h; return }
      if (buffVar(o, 'alevlenme') && kullan('atesOku')) return;
      if (kullan('atesOku')) return;
      kullan('buzCivisi');
    } else {
      if (hp < 0.22) kullan('nurKalkani');
      if (hp < 0.5 && o.nur >= 3 && kullan('sefkatSozu')) return;
      if (hp < 0.4 && !dusmanlar.some(x => kenar(o, x) < 20 && x.saldirgan === o && !x.boss) && kullan('sifaIsigi')) return;
      if (h.boss || h.seckin) kullan('seherOfkesi');
      if (d > 12) { if (d > 60 && Y('adaletCekici') && h.cast) yetenekKullan('adaletCekici'); git(h.x, h.y, 10); return }
      dur();
      if (o.cast) return;
      if (kullan('arinma')) return;
      if ((o.nur >= 5 || (o.nur >= 3 && !h.boss)) && kullan('hukum')) return;
      kullan('nurDarbesi');
    }
  }

  // ---- görev aklı ----
  function npcBul(id) { return W.varliklar.find(v => v.npc && v.def.id === id) }
  function yapilacak() {
    // 1) bu haritada teslim/alınacak görev olan NPC
    for (const v of W.varliklar) if (v.npc) { const d = npcGorevDurum(v.def.id); if (d === 'al' || d === 'teslim') return { tip: 'npc', v } }
    // 2) izlenen görevin hedefi
    const ids = Object.keys(G.gorevler).filter(id => G.gorevler[id].durum === 'aktif' || G.gorevler[id].durum === 'tamam');
    ids.sort((a, b) => GOREV[a].lvl - GOREV[b].lvl || (GOREV[a].ana ? 1 : 0) - (GOREV[b].ana ? 1 : 0));
    for (const id of ids) {
      const g = GOREV[id];
      if (g.lvl > G.lvl + 1 && g.hedefler.some(h => h.tip === 'boss')) continue; // ana görev için seviye bekle
      G.izlenen = id; const k = izlenenHedefKonum();
      if (k) return { tip: 'gorev', id, k };
    }
    return null
  }
  function gorevAdim() {
    const o = W.oyuncu;
    // çantadan iyi eşyaları kuşan
    for (let i = G.canta.length - 1; i >= 0; i--) if (esyaPuan(G.canta[i]) > esyaPuan(G.ekipman[G.canta[i].slot])) esyaKusan(i);
    for (const lv of SECIM_SEVIYE) if (G.lvl >= lv && !G.secim[lv]) G.secim[lv] = B.secim || 'a';
    if (G.canta.length > 18) { while (G.canta.length > 10) { G.altin += G.canta[0].deger; G.canta.shift() } }
    const is = yapilacak();
    if (!is) { odak = 'boş'; return ogut() }
    if (is.tip === 'npc') {
      odak = 'npc ' + is.v.def.id;
      if (git(is.v.x, is.v.y + 10, 14)) {
        const id = is.v.def.id;
        hedefIlerlet(h => h.tip === 'konus' && h.npc === id);
        for (const gid in G.gorevler) if (G.gorevler[gid].durum === 'tamam' && GOREV[gid].teslim === id) { gorevTeslim(gid, 0); L('teslim: ' + gid + ' (lvl ' + G.lvl + ')'); if (GOREV[gid].son) { B.son = true; B.bitisZamani = W.zaman } }
        for (const g of GOREV_LISTE) if (g.veren === id && gorevAlinabilir(g.id)) { gorevAl(g.id); L('aldı: ' + g.id) }
        if (is.v.def.satici) while (G.iksir < 6 && G.altin >= iksirFiyat()) iksirAl();
      }
      return
    }
    const g = GOREV[is.id], gv = G.gorevler[is.id], k = is.k;
    odak = is.id;
    const i = g.hedefler.findIndex((h, j) => gv.ilerleme[j] < (h.sayi || 1)), hd = g.hedefler[i];
    // hedef konuma git; yakında hedef düşman varsa saldır
    if (gv.durum === 'aktif' && hd && (hd.tip === 'oldur' || hd.tip === 'topla')) {
      const d = W.varliklar.filter(v => v.dusman && !v.olu && hd.dusman.includes(v.def.id) && !(v._kara > W.zaman)).sort((a, b) => mesafe(o, a) - mesafe(o, b))[0];
      if (d && mesafe(o, d) < 220) {
        if (B._kov !== d) { B._kov = d; B._kovT = 0 } B._kovT += 1 / 20; if (B._kovT > 25 && d.durumAI === 'bos') { d._kara = W.zaman + 90; L('ulaşılamadı: ' + d.ad + ' @' + Math.round(d.x / 16) + ',' + Math.round(d.y / 16)) } o.hedef = d; if (kenar(o, d) > (G.sinif === 'buyucu' ? 120 : 14)) git(d.x, d.y, G.sinif === 'buyucu' ? 110 : 10); else { dur(); if (G.sinif === 'buyucu') yetenekKullan('atesOku'); else yetenekKullan(SINIF[G.sinif].yetenekler[0]); o.otoSaldiri = true } return }
    }
    // etkileşim nesnesi
    const H = W.harita;
    const yakinE = W.etkilesimler.find(e => !e.alindi && mesafe2(e.x, e.y, k.x, k.y) < 4);
    if (git(k.x, k.y, 14)) {
      if (yakinE) {
        if (yakinE.tip === 'gorev' && !o.cast) etkilesimYap(yakinE);
        else if (yakinE.tip === 'zindanGir' || yakinE.tip === 'zindanCik') etkilesimYap(yakinE);
      } else {
        // geçiş noktası ya da konumda bekle; zindan girişi yakınsa gir
        const giris = W.etkilesimler.find(e => (e.tip === 'zindanGir' || e.tip === 'zindanCik') && mesafe(o, e) < 30);
        if (giris) etkilesimYap(giris);
        const gec = H.gecisler.find(gc => mesafe2(o.x, o.y, gc.x, gc.y) < gc.r + 20); if (gec) W.dokunYon = { x: gec.x < 100 ? -1 : 1, y: 0 };
      }
    }
  }
  function ogut() { // yapacak iş yoksa en yakın uygun düşmanı avla
    const o = W.oyuncu;
    const d = W.varliklar.filter(v => v.dusman && !v.olu && !v.boss && v.lvl <= G.lvl + 1 && v.lvl >= G.lvl - 4).sort((a, b) => mesafe(o, a) - mesafe(o, b))[0];
    if (d) { odak = 'öğüt ' + d.ad; o.hedef = d; if (kenar(o, d) > (G.sinif === 'buyucu' ? 110 : 12)) git(d.x, d.y, 10); else { dur(); yetenekKullan(SINIF[G.sinif].yetenekler[0]) } }
  }

  // ---- ana adım ----
  function adim(dt) {
    const o = W.oyuncu;
    $('#hikaye').style.display = 'none'; W.duraklat = false; if (W.diyalog) diyalogKapat();
    if (o.olu) { B.olcum.olum.push({ t: Math.round(W.zaman), lvl: G.lvl, harita: G.harita, boss: !!W.boss, kim: (W.sonVuran || '') }); L('ÖLDÜ lvl ' + G.lvl + ' ' + G.harita + (W.boss ? ' boss:' + W.boss.ad : '')); dirilt(); $('#olum').style.display = 'none'; yol = null; return }
    yolT += dt;
    // takılma
    if (sonPoz && W.dokunYon && mesafe2(sonPoz.x, sonPoz.y, o.x, o.y) < 0.3) { takiliT += dt; if (takiliT > 1.5) { yol = null; takiliT = 0; W.dokunYon = { x: R() * 2 - 1, y: R() * 2 - 1 } } } else takiliT = 0;
    sonPoz = { x: o.x, y: o.y };
    if (tehlike()) return;
    const dusmanlar = W.varliklar.filter(v => v.dusman && !v.olu && (v.saldirgan === o || (v.boss && v.durumAI === 'savas') || (v.def.id === 'yumurta' && W.boss)));
    if (dusmanlar.length) { savas(dusmanlar); return }
    // savaş dışı: canı düşükse dinlen
    if (o.hp / o.hpMax < 0.6 || (o.kaynakTip === 'mana' && o.kaynak / o.kaynakMax < 0.4)) { dur(); if (G.sinif === 'isik' && o.hp / o.hpMax < 0.6 && !o.cast) kullan('sifaIsigi'); return }
    gorevT -= dt; gorevAdim();
  }
  function calis(sn, dt) {
    dt = dt || 1 / 20; const n = Math.round(sn / dt);
    for (let i = 0; i < n && !B.son; i++) {
      const lvl0 = G.lvl, h0 = G.harita;
      adim(dt);
      tuslariIsle(); TUS_BASILDI.length = 0; if (!W.duraklat) guncelle(dt);
      if (G.lvl !== lvl0) { B.olcum.seviye[G.lvl] = Math.round(W.zaman); L('SEVİYE ' + G.lvl) }
      if (G.harita !== h0) { B.olcum.bolge[G.harita] = B.olcum.bolge[G.harita] || Math.round(W.zaman); L('harita ' + G.harita + ' lvl ' + G.lvl) }
      if (W.boss) { const b = W.boss, k = b.def.id; const m = B.olcum.boss[k] = B.olcum.boss[k] || { deneme: 0, sure: 0, lvl: G.lvl }; if (!b._sayildi) { b._sayildi = true; m.deneme++; m.basT = W.zaman; L('BOSS başladı: ' + b.ad + ' lvl ' + G.lvl) } }
      for (const k in B.olcum.boss) { const m = B.olcum.boss[k]; if (G.olenBoss[k] && !m.bitti) { m.bitti = true; m.sure = Math.round(W.zaman - m.basT); m.lvl = G.lvl; L('BOSS öldü: ' + k + ' ' + m.sure + 's') } }
    }
    return { zaman: Math.round(W.zaman), lvl: G.lvl, xp: G.xp, harita: G.harita, odak, son: B.son, olum: G.istat.olum, gorev: Object.keys(G.gorevler).filter(i => G.gorevler[i].durum === 'teslim').length }
  }
  B.kur = (sinif, o) => { o = o || {}; B.secim = o.secim; __M.basla(sinif, 'Bot', o.tohum); W.kayitYok = true; B.son = false };
  B.calis = calis; B.odak = () => odak;
  return B
})();
// bossların savaş dışında sıfırlanmasını izlemek için: son vuranı kaydet
{ const _h = hasarVer; hasarVer = function (k, h, m, o) { if (h && h.oyuncu && k) W.sonVuran = k.ad + (o && o.tur ? '/' + o.tur : ''); return _h(k, h, m, o) } }
