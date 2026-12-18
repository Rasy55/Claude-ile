// ============================================================
// gorev.js — görevler, NPC konuşmaları, etkileşimler, harita geçişleri,
// keşif, hikâye anları ve satıcı
// ============================================================

function gorevDurum(id) { const g = G.gorevler[id]; return g ? g.durum : 'yok' }
function gorevAlinabilir(id) {
  const g = GOREV[id]; if (!g || G.gorevler[id]) return false;
  if (g.onkosul && !g.onkosul.every(o => gorevDurum(o) === 'teslim')) return false;
  return G.lvl >= g.lvl - 2
}
// NPC'nin başındaki işaret: 'teslim' (sarı ?), 'al' (sarı !), 'aktif' (gri ?)
function npcGorevDurum(npcId) {
  let aktif = false;
  for (const id in G.gorevler) {
    const gv = G.gorevler[id], g = GOREV[id];
    if (gv.durum === 'tamam' && g.teslim === npcId) return 'teslim';
    if (gv.durum === 'aktif') { if (g.hedefler.some(h => h.tip === 'konus' && h.npc === npcId)) return 'teslim'; if (g.teslim === npcId) aktif = true }
  }
  for (const g of GOREV_LISTE) if (g.veren === npcId && gorevAlinabilir(g.id)) return 'al';
  return aktif ? 'aktif' : null
}

function gorevAl(id) {
  const g = GOREV[id];
  G.gorevler[id] = { durum: 'aktif', ilerleme: g.hedefler.map(() => 0) };
  // hedef zaten gerçekleşmişse say (ör. boss önceden öldürüldüyse)
  g.hedefler.forEach((h, i) => { if (h.tip === 'boss' && G.olenBoss[h.boss]) G.gorevler[id].ilerleme[i] = 1 });
  G.izlenen = id;
  if (G.bayrak.ip_baslangic) { const r = document.getElementById('rehber'); if (r) r.style.display = 'none' }
  bildir('Görev alındı: ' + g.ad, 'gorev'); ses('gorevAl');
  gorevKontrol(id); arayuzGorevTakip(); kaydet(true);
}
function gorevKontrol(id) {
  const gv = G.gorevler[id], g = GOREV[id]; if (!gv || gv.durum !== 'aktif') return;
  if (g.hedefler.every((h, i) => gv.ilerleme[i] >= (h.sayi || 1))) {
    gv.durum = 'tamam'; const npc = NPC_LISTE.find(n => n.id === g.teslim);
    bildir('Görev tamamlandı: ' + g.ad + ' — ' + (npc ? npc.ad + ' seni bekliyor' : ''), 'gorevTamam'); ses('gorevTamam');
  }
  arayuzGorevTakip();
}
function hedefIlerlet(tipFn) {
  for (const id in G.gorevler) {
    const gv = G.gorevler[id], g = GOREV[id]; if (gv.durum !== 'aktif') continue;
    let degisti = false;
    g.hedefler.forEach((h, i) => { if (gv.ilerleme[i] < (h.sayi || 1) && tipFn(h)) { gv.ilerleme[i]++; degisti = true; if (h.tip === 'oldur') uctuYazi(W.oyuncu, (h.ad || '') + ' ' + gv.ilerleme[i] + '/' + h.sayi, 'gorev') } });
    if (degisti) { gorevKontrol(id); kaydet(true) }
  }
}
function olayDusmanOldu(h) { hedefIlerlet(hd => hd.tip === 'oldur' && hd.dusman.includes(h.def.id)) }
function olayBossOldu(id) { hedefIlerlet(hd => hd.tip === 'boss' && hd.boss === id) }

function gorevOdulSecenek(id) {
  const g = GOREV[id], gv = G.gorevler[id];
  if (!g.odul.esya) return [];
  if (!gv.secenek) {
    const slotlar = ['silah', 'zirh', 'muska']; const a = RS(slotlar), b = RS(slotlar.filter(s => s !== a));
    const nadir = g.ana ? 'mavi' : 'yesil';
    gv.secenek = [esyaUret({ seviye: g.lvl + (g.ana ? 1 : 0), nadir, slot: a }), esyaUret({ seviye: g.lvl + (g.ana ? 1 : 0), nadir, slot: b })];
  }
  return gv.secenek
}
function gorevTeslim(id, secim) {
  const g = GOREV[id], gv = G.gorevler[id]; if (!gv || gv.durum !== 'tamam') return;
  gv.durum = 'teslim';
  const xp = gorevXp(g);
  G.altin += g.odul.altin || 0;
  if (g.odul.esya) { const s = gorevOdulSecenek(id)[secim || 0]; if (s) esyaKazan(s, true, true) }
  delete gv.secenek;
  ses('gorevTeslim'); bildir('Görev teslim edildi: ' + g.ad + ' (+' + (g.odul.altin || 0) + ' altın)', 'gorevTamam');
  xpKazan(xp);
  if (g.sonrakiBolge) { G.bolgeAcik[g.sonrakiBolge] = true; setTimeout(() => afis('Yeni yol açıldı', BOLGE[g.sonrakiBolge].ad + ' seni bekliyor'), 1500) }
  if (G.izlenen === id) G.izlenen = null;
  // bir sonraki görevi kendiliğinden izle
  arayuzGorevTakip(); kaydet(true);
}

// ------------------------------------------------------------
// İZLENEN HEDEF (ok ve küçük harita işareti)
// ------------------------------------------------------------
function izlenenGorev() {
  if (G.izlenen && G.gorevler[G.izlenen] && G.gorevler[G.izlenen].durum !== 'teslim') return G.izlenen;
  // önce ana görev, sonra herhangi biri
  const aktif = Object.keys(G.gorevler).filter(id => G.gorevler[id].durum !== 'teslim');
  aktif.sort((a, b) => (GOREV[b].ana ? 1 : 0) - (GOREV[a].ana ? 1 : 0) || GOREV[a].lvl - GOREV[b].lvl);
  return aktif[0] || null
}
function izlenenHedefKonum() {
  const id = izlenenGorev();
  if (!id) {
    // görev yoksa: bu bölgede görev veren birini göster
    for (const v of W.varliklar) if (v.npc && npcGorevDurum(v.def.id) === 'al') return { x: v.x, y: v.y, kaynak: 'npc' };
    return null
  }
  const g = GOREV[id], gv = G.gorevler[id], H = W.harita;
  if (gv.durum === 'tamam') return npcKonum(g.teslim);
  const i = g.hedefler.findIndex((h, j) => gv.ilerleme[j] < (h.sayi || 1)); if (i < 0) return npcKonum(g.teslim);
  const h = g.hedefler[i];
  if (h.tip === 'konus') return npcKonum(h.npc);
  if (h.tip === 'boss' || (h.tip === 'etkiles' && h.nesne.startsWith('muhur'))) {
    const zid = h.tip === 'boss' ? Object.values(ZINDAN).find(z => z.boss === h.boss).id : +h.nesne.slice(5);
    if (H.zindan && H.zindan.id === zid) { const bo = H.bossOda; if (h.tip === 'etkiles') { const n = H.etkilesimler.find(e => e.gorevNesne === h.nesne); return { x: n.x, y: n.y } } const b = W.varliklar.find(v => v.boss && !v.olu); return b ? { x: b.x, y: b.y } : { x: (bo.x + bo.w / 2) * T, y: (bo.y + bo.h / 2) * T } }
    return bolgeyeYol(ZINDAN[zid].bolge, 'zindan', zid)
  }
  if (H.zindan) return { x: H.etkilesimler.find(e => e.tip === 'zindanCik').x, y: H.etkilesimler.find(e => e.tip === 'zindanCik').y };
  if (H.bolge && H.bolge.id !== g.bolge) return bolgeyeYol(g.bolge);
  if (h.tip === 'etkiles') { let en = null, ed = 1e9; for (const n of H.etkilesimler) if (n.gorevNesne === h.nesne && !n.alindi) { const d = mesafe(W.oyuncu, n); if (d < ed) { ed = d; en = n } } return en ? { x: en.x, y: en.y } : null }
  if (h.tip === 'oldur' || h.tip === 'topla') {
    // önce haritadaki en yakın canlı hedef
    let en = null, ed = 1e9;
    for (const v of W.varliklar) if (v.dusman && !v.olu && !v.cagrilmis && h.dusman.includes(v.def.id) && v.durumAI !== 'donus') { const d = mesafe(W.oyuncu, v); if (d < ed) { ed = d; en = v } }
    if (en) return { x: en.x, y: en.y };
    // hiçbiri canlı değilse: oyuncunun dibinde olmayan, en kalabalık kampın doğma noktası (orada yeniden doğacaklar)
    let enD = null; ed = 1e9;
    for (const d of W.dogurucular) if (h.dusman.includes(d.dusman)) { const m = mesafe2(d.x, d.y, W.oyuncu.x, W.oyuncu.y); const komsu = W.dogurucular.filter(x => x.dusman === d.dusman && mesafe2(x.x, x.y, d.x, d.y) < 120).length; const skor = m - komsu * 60; if (m > 100 && skor < ed) { ed = skor; enD = d } }
    return enD ? { x: enD.x, y: enD.y } : null
  }
  return null
}
function npcKonum(npcId) {
  const v = W.varliklar.find(x => x.npc && x.def.id === npcId); if (v) return { x: v.x, y: v.y, kaynak: 'npc' };
  const n = NPC_LISTE.find(x => x.id === npcId); return n ? bolgeyeYol(n.bolge) : null
}
function bolgeyeYol(bolge, tur, zid) {
  const H = W.harita;
  if (H.zindan) { const c = H.etkilesimler.find(e => e.tip === 'zindanCik'); return { x: c.x, y: c.y } }
  const b = H.bolge; if (!b) return null;
  if (b.id === bolge) { if (tur === 'zindan') { const p = Object.values(b.poi).find(p => p.giris === zid); return { x: (p.x + 0.5) * T, y: (p.y + 0.5) * T } } return null }
  const yon = bolge > b.id ? 'dogu' : 'bati'; const p = b.poi[yon]; return p ? { x: (p.x + 0.5) * T, y: (p.y + 0.5) * T } : null
}

// ------------------------------------------------------------
// NPC KONUŞMASI
// ------------------------------------------------------------
function npcKonus(v) {
  const o = W.oyuncu; if (o.savasta && W.varliklar.some(e => e.dusman && e.saldirgan === o && !e.olu)) return hata('Savaşırken konuşamazsın');
  const id = v.def.id;
  yuzunuDon(v, o); v.konusT = 3;
  // "konuş" hedeflerini tamamla
  let ilerledi = false;
  hedefIlerlet(h => { if (h.tip === 'konus' && h.npc === id) { ilerledi = true; return true } return false });
  diyalogAc(v);
  ses('konus');
}

// ------------------------------------------------------------
// ETKİLEŞİM NESNELERİ
// ------------------------------------------------------------
function etkilesimYap(n) {
  const o = W.oyuncu;
  if (n.tip === 'zindanGir') {
    const z = ZINDAN[n.zindan];
    if (G.lvl < z.lvl - 2) return hata('Bu zindan için çok zayıfsın (önerilen seviye ' + z.lvl + ')');
    haritaDegis('z' + n.zindan); return
  }
  if (n.tip === 'zindanCik') { const z = W.harita.zindan; haritaDegis('b' + z.bolge, 'zindan' + z.id); return }
  if (n.tip === 'gorev') {
    if (n.kosul && !n.kosul()) return hata('Önce bekçiyi yenmelisin');
    // bu nesneyi isteyen aktif görev var mı?
    const ilgili = Object.keys(G.gorevler).find(id => { const gv = G.gorevler[id]; if (gv.durum !== 'aktif') return false; return GOREV[id].hedefler.some((h, i) => h.tip === 'etkiles' && h.nesne === n.gorevNesne && gv.ilerleme[i] < (h.sayi || 1)) });
    if (!ilgili) { if (n.gorevNesne.startsWith('muhur')) return hata('Mühür sessiz. Şimdilik yapacak bir şey yok.'); return hata('Bununla şu an işin yok') }
    if (o.cast) return;
    if (o.savasta && W.varliklar.some(e => e.dusman && e.saldirgan === o && !e.olu)) return hata('Savaşırken yapamazsın');
    buyuBasla(o, {
      ad: n.ad, sure: n.sure || 1.2, ikon: 'hand', kanal: false, kesilebilir: true, tur: 'kutsal', bitince: () => {
        if (!n.gorevNesne.startsWith('muhur')) { n.alindi = true; if (n.nesne) n.nesne.alindi = true }
        hedefIlerlet(h => h.tip === 'etkiles' && h.nesne === n.gorevNesne);
        ses('topla'); patlamaEfekt(n.x, n.y - 8, '#ffe08a', 14);
        if (n.gorevNesne === 'z1_sandik') hikayeGoster('Kül İşaretli Mektup', '"Değirmen yolunu boş tutun. Gece gelenlere dokunmayın. Altının kalanı mühür çözülünce. — K.T."\n\nMektubun altında küle bulanmış bir mühür izi var: iç içe beş halka, ortadakisi kırık.');
        if (n.gorevNesne.startsWith('muhur')) muhurAni(+n.gorevNesne.slice(5));
        if (n.gorevNesne === 'z3_madenci') uctuYazi(o, 'Madenci kurtuldu!', 'gorev');
        if (n.gorevNesne === 'z5_sancak') { patlamaEfekt(n.x, n.y - 14, '#ff7a2a', 30); n.yandi = true }
        if (n.gorevNesne === 'z2_tas') { n.nesne.v = 1; n.nesne.alindi = true }
      }
    });
    return
  }
}
const MUHUR_METIN = {
  1: ['Birinci Mühür', 'Taşa dokunduğunda parmaklarının altında ince bir çatlak hissediyorsun. Çatlaktan soğuk bir nefes sızıyor; uzaklarda, çok derinde, bir şey uykusunda dönüyor.\n\nMühür hâlâ duruyor. Ama yorgun.'],
  2: ['İkinci Mühür', 'Sunağın çevresindeki ağlar, sen yaklaşınca kendiliğinden çözülüyor. Mühür taşının yüzü örümcek zehriyle kararmış. Elini koyduğunda bir fısıltı duyuyorsun: "Sabret... beşinciye kadar."\n\nKim konuştu, bilmiyorsun.'],
  3: ['Üçüncü Mühür', 'Ocağın sıcaklığı mührün içine işlemiş. Taşın üstündeki cüce rünleri birer birer sönüyor. Bekçi\'nin son sözleri aklında: "Mühür... sana."\n\nGöğsünde bir ağırlık beliriyor. Mührün bir parçası seninle geliyor.'],
  4: ['Dördüncü Mühür', 'Sular çekiliyor. Ysolde\'nin bıraktığı asanın ucunda mührün parçası parlıyor. Lerna\'nın sözü geliyor aklına: "Ona ne gerekiyorsa yap."\n\nDört mührün yükü artık omuzlarında. Biri kaldı.'],
  5: ['Son Mühür', 'Elini taşa bastırdığın anda dört mührün parçası göğsünden akıp çatlaklara doluyor. Ateş sönüyor, kül havada asılı kalıyor. Derinlerde dönen şey, yavaşça, yeniden uykuya dalıyor.\n\nSolgun Kral uyuyor. Velmora nefes alıyor.']
};
function muhurAni(n) {
  const [b, m] = MUHUR_METIN[n]; ses('muhur'); W.flashEkran = { renk: n === 5 ? '255,200,140' : '160,230,255', t: 0.6 };
  for (let i = 0; i < 80; i++) { const a = R() * 6.283; parcacik(W.oyuncu.x + Math.cos(a) * 30, W.oyuncu.y + Math.sin(a) * 20, -Math.cos(a) * 30, -Math.sin(a) * 20 - 30, RA(0.8, 1.6), n === 5 ? '#ffb070' : '#a0e8ff', 1, 0, 'parilti') }
  hikayeGoster(b, m, n === 5 ? () => { const gv = G.gorevler.z5_ana; if (gv && gv.durum === 'tamam') { } } : null);
}

// ------------------------------------------------------------
// HARİTA GEÇİŞLERİ
// ------------------------------------------------------------
const HARITA_ONBELLEK = {};
function haritaAl(id) {
  if (HARITA_ONBELLEK[id]) return HARITA_ONBELLEK[id];
  tohumla(G.tohum + id.charCodeAt(0) * 31 + +id.slice(1) * 977);
  const H = id[0] === 'b' ? bolgeUret(BOLGE[+id.slice(1)]) : zindanUret(ZINDAN[+id.slice(1)]);
  zeminCiz(H);
  HARITA_ONBELLEK[id] = H; return H
}
function haritaDegis(id, varis, poz) {
  const ilk = !W.harita;
  if (!ilk) { ses('gecis'); W.gecis = { t: 0, sure: 0.5 } }
  const H = haritaAl(id);
  W.gecisSayac = (W.gecisSayac || 0) + 1; tohumla(G.tohum + W.gecisSayac * 7919);
  W.harita = H; G.harita = id;
  W.varliklar = [W.oyuncu]; W.mermiler = []; W.alanlar = []; W.yazilar = []; W.balonlar = []; W.parcaciklar = []; W.boss = null; W.karanlikEk = 0;
  W.dogurucular = H.dogurucular.map(d => Object.assign({}, d, { varlik: null, dogdu: false, olumZamani: null }));
  W.etkilesimler = H.etkilesimler;
  for (const e of W.etkilesimler) if (e.gorevNesne && !e.gorevNesne.startsWith('muhur')) { const alinmis = (e.gorev && gorevDurum(e.gorev) !== 'aktif') || false; e.alindi = alinmis && gorevDurum(e.gorev) === 'teslim'; if (e.nesne) { e.nesne.alindi = e.alindi; e.nesne.etkilesim = e; e.nesne.parla = true } }
  for (const n of H.npcler) { const v = varlikYap({ npc: true, x: n.x, y: n.y, def: n.def, ad: n.def.ad, gorunum: n.def.gorunum, r: 5, yon: 0 }); v.hp = v.hpMax = 100; W.varliklar.push(v) }
  if (H.kapi) kapiKapat(false);
  dogurucuGuncelle(0);
  // konum
  const o = W.oyuncu; o.hedef = null; o.cast = null; o.atilma = null; o.itme = null;
  if (poz) { o.x = poz.x; o.y = poz.y }
  else if (varis && varis.startsWith('zindan')) { const zid = +varis.slice(6); const p = Object.values(H.bolge.poi).find(p => p.giris === zid); o.x = (p.x + 0.5) * T; o.y = (p.y + 1.8) * T }
  else if (varis && H.bolge && H.bolge.poi[varis]) { const p = H.bolge.poi[varis]; const ic = varis === 'bati' ? 3.5 : -3.5; o.x = (p.x + 0.5 + ic) * T; o.y = (p.y + 0.5) * T }
  else { o.x = H.dirilisNoktasi.x; o.y = H.dirilisNoktasi.y }
  if (engelMi(o.x, o.y, o.r)) { // açık bir yer bul
    for (let r = 4; r < 80; r += 4) { let ok = false; for (let a = 0; a < 6.28; a += 0.5) { const x = o.x + Math.cos(a) * r, y = o.y + Math.sin(a) * r; if (!engelMi(x, y, o.r)) { o.x = x; o.y = y; ok = true; break } } if (ok) break }
  }
  W.gecisBekle = 1.0;
  kameraAyarla(true); akisGuncelle();
  muzikDegis(H.muzik);
  afis(H.ad, H.zindan ? 'Zindan · Seviye ' + H.zindan.lvl : 'Seviye ' + H.bolge.lvl[0] + '–' + H.bolge.lvl[1], true);
  if (!G.kesif[id]) { G.kesif[id] = {} }
  arayuzHarita(); kaydet(true);
}
function gecisKontrol() {
  const H = W.harita, o = W.oyuncu;
  if (W.gecisBekle > 0) { W.gecisBekle -= W.dt; return }
  for (const g of H.gecisler) if (mesafe2(o.x, o.y, g.x, g.y) < g.r) {
    if (!G.bolgeAcik[g.hedef]) {
      hata('Bu yol henüz güvenli değil. Önce bu bölgenin ana görevini bitir.');
      const a = Math.atan2(o.y - g.y, o.x - g.x); o.x = g.x + Math.cos(a) * (g.r + 6); o.y = g.y + Math.sin(a) * (g.r + 6); if (engelMi(o.x, o.y, o.r)) { o.x = g.x + (g.x < 100 ? 1 : -1) * (g.r + 8); o.y = g.y }
      return
    }
    if (o.savasta && W.varliklar.some(e => e.dusman && e.saldirgan === o && !e.olu)) return;
    haritaDegis('b' + g.hedef, g.varis); return
  }
  // keşif
  if (H.bolge) for (const ad in H.poi) {
    const p = H.poi[ad]; if (!p.ad || G.kesif[H.id][ad]) continue;
    if (mesafe2(o.x, o.y, p.x, p.y) < Math.min(p.r, 6 * T)) { G.kesif[H.id][ad] = 1; const xp = Math.round(xpGerek(G.lvl) * 0.025); bildir('Keşfedildi: ' + p.ad, 'kesif'); if (xp > 0 && G.lvl < MAKS_SEVIYE) xpKazan(xp); ses('kesif') }
  }
}

// ------------------------------------------------------------
// SATICI
// ------------------------------------------------------------
function iksirFiyat() { return 4 + Math.round(G.lvl * 1.5) }
function iksirAl() { const f = iksirFiyat(); if (G.altin < f) return hata('Yeterli altının yok'); if (G.iksir >= 10) return hata('Çantan iksirle dolu (en çok 10)'); G.altin -= f; G.iksir++; ses('altin') }
function esyaSat(i) { const e = G.canta[i]; if (!e) return; G.altin += e.deger || 1; G.canta.splice(i, 1); ses('altin') }
