// Ortak test yardımcıları: tarayıcıyı açar, oyunu yükler, hataları toplar.
const path = require('path'), fs = require('fs');
let pw; try { pw = require('playwright') } catch (e) { pw = require('/opt/npm-tools/node_modules/playwright') }
const OYUN = 'file://' + path.resolve(process.env.GAME || path.join(__dirname, '..', 'index.html'));
const SHOTS = path.resolve(process.env.SHOTS || path.join(__dirname, 'out', 'shots')); fs.mkdirSync(SHOTS, { recursive: true });
async function ac(o) {
  o = o || {};
  const tarayici = await pw.chromium.launch(fs.existsSync('/usr/bin/google-chrome') ? { executablePath: '/usr/bin/google-chrome' } : {});
  const sayfa = await tarayici.newPage({ viewport: o.viewport || { width: 1440, height: 860 }, hasTouch: !!o.dokun, isMobile: !!o.dokun });
  const hatalar = [];
  sayfa.on('pageerror', e => hatalar.push(e.message + ' @ ' + (e.stack || '').split('\n')[1]));
  sayfa.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|net::/.test(m.text())) hatalar.push('console: ' + m.text()) });
  await sayfa.goto(OYUN); await sayfa.waitForFunction(() => window.__M && document.querySelector('.sinifKart'));
  return { tarayici, sayfa, hatalar, foto: (ad) => sayfa.screenshot({ path: path.join(SHOTS, ad + '.png') }) }
}
function bitir(hatalar) { console.log('ERRS', hatalar.length ? hatalar.slice(0, 8).join(' | ') : 'none') }
module.exports = { ac, bitir, SHOTS };
