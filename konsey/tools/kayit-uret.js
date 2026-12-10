// Eski bir derlemeden örnek kayıt üretir: node tools/kayit-uret.js eski.html ad
// Çıktı tools/kayitlar/<ad>.json. Kayıt testi (tools/tests/kayit.js) bu dosyaları yeni derlemede açar.
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs'),path=require('path');
(async()=>{const [html,ad]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage();await p.route(/fonts\./,r=>r.abort());
await p.goto('file://'+path.resolve(html));
const s=await p.evaluate(()=>{yeniOyun({koltuk:'gozcu',tohum:5});for(let i=0;i<14;i++){aySonu();for(const o of olaySec())o.s[0].f()}
  if(typeof kartOyna==='function'&&G.deste)kartOyna(0);return JSON.stringify(G)});
fs.writeFileSync(path.join(__dirname,'kayitlar',ad+'.json'),s);console.log(ad,s.length,'bayt');await b.close()})();
