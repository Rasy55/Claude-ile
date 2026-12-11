// Taç ve Gölge: olay testi. 40 oyun × 60 ay oynar; her ay olaySec'in verdiği olaylarda rastgele bir seçeneği seçer.
// Hata, bozuk metin (undefined, NaN, [object), boş seçenek ya da ayda 2'den fazla isteğe bağlı olay çıkarsa BAŞARISIZ.
// Ayrıca hiç görülmeyen olayları ve bir oyunda en çok kaç kez tekrar edildiklerini yazar.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+path.resolve(process.env.HTML||path.join(__dirname,'..','..','index.html')));
const r=await p.evaluate(()=>{const gor={},hata=[],enCok={};let fazla=0;
  for(let t=1;t<=40;t++){yeniOyun({ad:'T',hane:'T',koltuk:KOLTUKLAR[1+t%5],tohum:t*13});const bu={};
    for(let a=0;a<60&&!G.son;a++){let ol=[];try{ol=olaySec()}catch(e){hata.push('olaySec: '+e.message);break}
      if(ol.filter(o=>{const x=OLAY.find(y=>y.id===o.id);return x&&!x.zorunlu}).length>2)fazla++;
      for(const o of ol){gor[o.id]=(gor[o.id]||0)+1;bu[o.id]=(bu[o.id]||0)+1;
        const metin=[o.b,o.m,...o.s.map(x=>x.t+' '+x.d)].join(' | ');
        if(!o.s.length||/undefined|NaN|\[object|null/.test(metin))hata.push(`metin ${o.id}: ${metin.slice(0,140)}`);
        const ac=o.s.filter(x=>!x.ok||x.ok());const s=ac.length?ac[Math.floor(R()*ac.length)]:null;if(!s)continue;
        try{const y=s.f();if(typeof y!=='string'||/undefined|NaN|\[object/.test(y))hata.push(`sonuç ${o.id}/${s.t}: ${y}`)}catch(e){hata.push(`${o.id}/${s.t}: ${e.message}`)}}
      try{aySonu()}catch(e){hata.push('aySonu: '+e.message);break}}
    for(const [k,v] of Object.entries(bu))enCok[k]=Math.max(enCok[k]||0,v)}
  const hic=OLAY.map(o=>o.id).filter(id=>!gor[id]);
  return{olay:OLAY.length,istegeBagli:OLAY.filter(o=>!o.zorunlu&&!o.zincir).length,zincir:OLAY.filter(o=>o.zincir).length,gorulen:Object.keys(gor).length,hic,enCokTekrar:Object.entries(enCok).sort((a,b)=>b[1]-a[1]).slice(0,8),fazla,hata:[...new Set(hata)]}});
console.log(JSON.stringify(r,null,1));const bad=r.hata.length||pe.length||r.fazla;
console.log(pe.length?'SAYFA HATASI '+pe.slice(0,3).join(' / '):'');console.log(bad?'BAŞARISIZ':'HEPSİ TAMAM');await b.close();process.exit(bad?1:0)})();
