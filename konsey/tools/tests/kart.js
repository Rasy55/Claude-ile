// Taç ve Gölge 0.7 kart testi: deste kurulumu, el, bedava kart, gece kartı, terfide koltuk kartları, ödül, eski kayıt göçü, kurulum seçimleri.
// Kullanım: node tools/tests/kart.js
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+path.resolve(__dirname,'..','..','index.html'));await p.evaluate(()=>localStorage.clear());
const r=await p.evaluate(()=>{const S={};const ok=(k,v)=>S[k]=v?'tamam':'HATA';
  yeniOyun({ad:'T',hane:'T',koltuk:'gozcu',tohum:5});const D=G.deste;const top=()=>D.cek.length+D.el.length+D.atik.length;
  ok('el 5 kart',D.el.length===5);ok('deste 17',top()===17);ok('krallık entrikaları destede',['kiskirt','casus'].every(k=>[...D.cek,...D.el].includes(k)));
  ok('gözcü kartları destede',['ag','yabanci','supheSil'].every(k=>[...D.cek,...D.el].includes(k)));
  // bedava kart
  D.el.push('fisilti');const ep=G.ben.ep,n=D.el.length;kartOyna(D.el.length-1);ok('fısıltı bedava ve kart çeker',G.ben.ep===ep&&D.el.length===n&&G.etki.fisilti===1);
  ok('ikna katkısı',Math.abs(kartIkna('x')-.12)<1e-9);
  // eylem puanı bitince
  G.ben.ep=0;ok('ep yokken kart oynanmaz',!kartOynanir('kral'));G.ben.ep=3;
  // gece
  const el0=D.el.length;geceyeGec(true);ok('gece bir kart',D.el.length===el0+1);ok('gece gündüz kartı kapalı',!kartOynanir('kral')&&kartOynanir('sirAra'));
  // ay sonu: el yenilenir, etki sıfırlanır
  aySonu();ok('ay sonu yeni el',D.el.length===5&&!G.etki.fisilti&&!G.gece);
  // terfi: koltuk kartları değişir
  G.ben.koltuk='kadi';aySonu();const hep=[...D.cek,...D.el,...D.atik];ok('terfi: eski koltuk kartı çıktı',!hep.includes('ag'));ok('terfi: yeni koltuk kartları',['dava','af','hukum'].every(k=>hep.includes(k)));
  // ödül
  G.ay=D.sonOdul+6;aySonu();ok('ödül teklifi',Array.isArray(D.odul)&&D.odul.length===3);const t=top(),od=D.odul[0];kartOdulAl(0);ok('ödül desteye girer',top()===t+1&&D.el.includes(od)&&!D.odul);
  // eski kayıt göçü
  const g0=JSON.parse(JSON.stringify(G));g0.deste.s=undefined;for(const y of['cek','el','atik'])g0.deste[y]=g0.deste[y].filter(k=>k!=='kiskirt'&&k!=='casus');localStorage.setItem(KAYIT,JSON.stringify(g0));const y0=yukle();ok('0.7.0 kaydı: entrika kartları eklenir',['kiskirt','casus'].every(k=>y0.deste.atik.includes(k)));
  const g=JSON.parse(JSON.stringify(G));delete g.deste;delete g.etki;delete g.ben.ozellik;localStorage.setItem(KAYIT,JSON.stringify(g));
  const y=yukle();ok('eski kayıt: deste kurulur',y.deste&&y.deste.el.length>0&&Array.isArray(y.ben.ozellik));
  // kurulum seçimleri
  Object.assign(GI,{koken:'tuccar',ozellik:['hirsli','sogukkanli'],zorluk:'zor',kralS:'zayif'});yeniOyun({ad:'K',hane:'K',koltuk:'hazinedar',tohum:9});const a0=G.ben.altin,s0=G.kral.saglik;kurulum();
  ok('tüccar altını',G.ben.altin===a0+180-80);ok('hasta kral',G.kral.saglik<s0);ok('hırslı el 6',G.deste.el.length===6);ok('köken kartı',[...G.deste.cek,...G.deste.el].includes('borcSenedi'));
  G.ayar.zorluk='olagan';const s1=G.ben.suphe;ekle('suphe',10);ok('soğukkanlı',G.ben.suphe===s1+7);G.ayar.zorluk='zor';const s2=G.ben.suphe;ekle('suphe',10);ok('zor: şüphe hızlı birikir',G.ben.suphe===s2+10);G.ayar.zorluk='kolay';const s3=G.ben.suphe;ekle('suphe',10);ok('kolay: şüphe yavaş',G.ben.suphe<=s3+6);
  ok('arma kaydı',G.ben.armaD&&G.ben.armaD.figur===GI.armaD.figur);
  return S});
// arayüzden oynama: kart elden çıkmalı, bedava kart puan yememeli
await p.evaluate(()=>{localStorage.clear()});await p.reload();await p.click('[data-basla]');await p.click('#dlgIc [data-t]');await p.click('[data-s="eylem"]');
await p.evaluate(()=>{G.deste.el.push('borcSenedi','kral');ciz()});const a0=await p.evaluate(()=>[G.ben.ep,G.deste.el.length]);
await p.click('[data-id="borcSenedi"]');await p.waitForTimeout(300);const a1=await p.evaluate(()=>[G.ben.ep,G.deste.el.length,G.deste.el.includes('borcSenedi')]);
r['arayüz: bedava kart puan yemez ve elden çıkar']=a1[0]===a0[0]&&a1[1]===a0[1]-1&&!a1[2]?'tamam':'HATA '+JSON.stringify([a0,a1]);
await p.click('[data-id="kral"]');await p.waitForTimeout(300);const a2=await p.evaluate(()=>[G.ben.ep,G.deste.el.length]);
r['arayüz: kart 1 puan ve elden çıkar']=a2[0]===a1[0]-1&&a2[1]===a1[1]-1?'tamam':'HATA '+JSON.stringify([a1,a2]);
const hk=await p.evaluate(()=>{const i=G.deste.el.filter(k=>k==='kiskirt').length;G.deste.el.push('kiskirt');G.ben.ep=3;ciz();return i});await p.click('[data-id="kiskirt"]');await p.waitForTimeout(150);
const sec=await p.$('#dlgIc .secenek:not([disabled])');if(sec){await sec.click();await p.waitForTimeout(200)}
r['arayüz: krallık hedefli kart elden çıkar']=sec&&(await p.evaluate(()=>G.deste.el.filter(k=>k==='kiskirt').length))===hk?'tamam':'HATA';
console.log(JSON.stringify(r,null,1));const bad=Object.values(r).filter(v=>v!=='tamam').length;console.log(bad?`HATA ${bad}`:'HEPSİ TAMAM');console.log('ERRS',errs.join('|')||'none');await b.close()})();
