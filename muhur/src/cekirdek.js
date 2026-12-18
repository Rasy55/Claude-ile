// ============================================================
// cekirdek.js — durum, rastgelelik, giriş, yardımcılar, kayıt
// G: kalıcı oyuncu durumu (kaydedilir)
// W: dünya / çalışma durumu (kaydedilmez, haritadan yeniden kurulur)
// ============================================================
const SURUM = '0.11.0';
const KAYIT_ANAHTAR = 'besmuhur1';
let G = null, W = null;

// --- tohumlu rastgelelik: oyun mantığında Math.random kullanılmaz ---
let _tohum = 12345;
function tohumla(s) { _tohum = (s >>> 0) || 1 }
function R() { _tohum ^= _tohum << 13; _tohum >>>= 0; _tohum ^= _tohum >>> 17; _tohum ^= _tohum << 5; _tohum >>>= 0; return _tohum / 4294967296 }
function RA(a, b) { return a + R() * (b - a) }
function RI(a, b) { return Math.floor(RA(a, b + 1)) }
function RS(dizi) { return dizi[Math.floor(R() * dizi.length)] }

// --- matematik ---
const mesafe = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const mesafe2 = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
const sinirla = (v, a, b) => v < a ? a : v > b ? b : v;
const aci = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
function aciFark(a, b) { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d }
const yuvarla = Math.round;
function bicim(n) { n = Math.round(n); return n >= 10000 ? (n / 1000).toFixed(1).replace('.0', '') + 'b' : String(n) }

// --- Türkçe ek yardımcısı: son ünlüye göre ek seçer ---
function sonUnlu(s) { const m = String(s).toLowerCase().match(/[aeıioöuü](?=[^aeıioöuü]*$)/); return m ? m[0] : 'e' }
function ek(s, tur) {
  const u = sonUnlu(s), kalin = 'aıou'.includes(u), duz = 'aeıi'.includes(u);
  const sesliBiter = /[aeıioöuü]$/i.test(s);
  if (tur === 'i') { const v = kalin ? (duz ? 'ı' : 'u') : (duz ? 'i' : 'ü'); return s + "'" + (sesliBiter ? 'y' : '') + v }
  if (tur === 'e') return s + "'" + (sesliBiter ? 'y' : '') + (kalin ? 'a' : 'e');
  if (tur === 'de') return s + "'" + (/[çfhkpsşt]$/i.test(s) ? 't' : 'd') + (kalin ? 'a' : 'e');
  if (tur === 'in') { const v = kalin ? (duz ? 'ı' : 'u') : (duz ? 'i' : 'ü'); return s + "'" + (sesliBiter ? 'n' : '') + v + 'n' }
  return s
}

// ============================================================
// GİRİŞ
// ============================================================
const TUS = {}; // basılı tuşlar
const TUS_BASILDI = []; // bu karede yeni basılanlar
const FARE = { x: 0, y: 0, dunyaX: 0, dunyaY: 0, ic: false };
function girisKur() {
  addEventListener('keydown', e => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (['Tab', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
    if (!TUS[k]) TUS_BASILDI.push(k);
    TUS[k] = true;
  });
  addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; TUS[k] = false });
  addEventListener('blur', () => { for (const k in TUS) TUS[k] = false });
}
function tusYeni(k) { return TUS_BASILDI.includes(k) }

// ============================================================
// YENİ OYUN DURUMU
// ============================================================
function yeniOyun(sinif, ad) {
  G = {
    surum: SURUM, sinif, ad: ad || SINIF[sinif].varsayilanAd, lvl: 1, xp: 0, altin: 5, iksir: 3,
    ekipman: { silah: null, zirh: null, muska: null }, canta: [],
    secim: {}, // yetenek seçimleri {5:'a', 10:'b', ...}
    harita: 'b1', poz: null, gorevler: {}, bayrak: {}, bolgeAcik: { 1: true },
    olenBoss: {}, kesif: {}, istat: { olum: 0, oldurme: 0, sure: 0, hasar: 0, sifa: 0, baslangic: Date.now() },
    eylemCubugu: null, tohum: 1 + Math.floor(Math.random() * 1e9)
  };
  // başlangıç eşyası
  G.ekipman.silah = esyaUret(SINIF[sinif].baslangicSilah);
  G.ekipman.zirh = esyaUret(SINIF[sinif].baslangicZirh);
  return G
}

// eski kayıtlarda olmayabilecek alanları tamamla
function kayitTamamla(g) {
  g.ekipman = g.ekipman || { silah: null, zirh: null, muska: null };
  g.canta = g.canta || []; g.secim = g.secim || {}; g.gorevler = g.gorevler || {};
  g.bayrak = g.bayrak || {}; g.bolgeAcik = g.bolgeAcik || { 1: true }; g.olenBoss = g.olenBoss || {};
  g.kesif = g.kesif || {}; g.istat = g.istat || { olum: 0, oldurme: 0, sure: 0, hasar: 0, sifa: 0 };
  g.iksir = g.iksir == null ? 3 : g.iksir; g.altin = g.altin || 0;
  g.ayar = g.ayar || {};
  return g
}

// ============================================================
// KAYIT
// ============================================================
function kayitlariOku() { try { return JSON.parse(localStorage.getItem(KAYIT_ANAHTAR) || '{}') } catch (e) { return {} } }
function kaydet(sessiz) {
  if (!G || W && W.kayitYok) return;
  try {
    if (W && W.oyuncu) G.poz = { x: Math.round(W.oyuncu.x), y: Math.round(W.oyuncu.y), hp: Math.round(W.oyuncu.hp) };
    const k = kayitlariOku(); k[G.sinif] = { g: G, zaman: Date.now() };
    localStorage.setItem(KAYIT_ANAHTAR, JSON.stringify(k));
    if (!sessiz) bildir('Oyun kaydedildi', 'soluk');
  } catch (e) { }
}
function kayitSil(sinif) { try { const k = kayitlariOku(); delete k[sinif]; localStorage.setItem(KAYIT_ANAHTAR, JSON.stringify(k)) } catch (e) { } }
function ayarOku() { try { return JSON.parse(localStorage.getItem(KAYIT_ANAHTAR + '_ayar') || '{}') } catch (e) { return {} } }
function ayarYaz(a) { try { localStorage.setItem(KAYIT_ANAHTAR + '_ayar', JSON.stringify(a)) } catch (e) { } }
const AYAR = Object.assign({ ses: 0.7, muzik: 0.45, sarsinti: true, hasarYazi: true, titresim: true }, ayarOku());

// ============================================================
// SEVİYE ve XP
// ============================================================
const MAKS_SEVIYE = 20;
function xpGerek(l) { return Math.round(110 * l + 26 * l * l) }
function xpKazan(miktar, kaynak) {
  if (G.lvl >= MAKS_SEVIYE) return;
  miktar = Math.round(miktar); if (miktar <= 0) return;
  G.xp += miktar; uctuYazi(W.oyuncu, '+' + miktar + ' TP', 'xp');
  while (G.lvl < MAKS_SEVIYE && G.xp >= xpGerek(G.lvl)) { G.xp -= xpGerek(G.lvl); seviyeAtla() }
  if (G.lvl >= MAKS_SEVIYE) G.xp = 0;
}
function seviyeAtla() {
  G.lvl++;
  const o = W.oyuncu; o.lvl = G.lvl; statHesapla(o); o.hp = o.hpMax; if (o.kaynakTip === 'mana') o.kaynak = o.kaynakMax;
  ses('seviye'); efektSeviye(o);
  const yeni = SINIF[G.sinif].yetenekler.filter(y => YETENEK[y].lvl === G.lvl).map(y => YETENEK[y].ad);
  afis('Seviye ' + G.lvl, yeni.length ? 'Yeni yetenek: ' + yeni.join(', ') : (SECIM_SEVIYE.includes(G.lvl) ? 'Yetenek seçimi açıldı (N)' : 'Gücün artıyor'));
  eylemCubugunuKur();
  if (SECIM_SEVIYE.includes(G.lvl)) setTimeout(() => yetenekPaneliAc(true), 1200);
  kaydet(true);
}
