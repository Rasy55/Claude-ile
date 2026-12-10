// Taç ve Gölge: yapay oyuncu simülasyonu. Kullanım: node tools/sim.js [oyun sayısı] [politika: dengeli|hirsli|rastgele]
// Her oyunu sonuna kadar (en çok 144 ay) oynar; son türü, süre, terfi ve hataları sayar.
const {chromium}=require('playwright');const path=require('path');
const N=+(process.argv[2]||40),POL=process.argv[3]||'dengeli';
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+path.resolve(__dirname,'..','index.html'));
const r=await p.evaluate(async({N,POL})=>{const out={son:{},ay:[],muhurdar:0,mAy:[],pencere:[],hata:[],koltuk:{}};
  const KS=['hazinedar','serdar','gozcu','kadi','basrahip'];
  for(let i=0;i<N;i++){const koltuk=KS[i%5];
    try{yeniOyun({ad:'Sim',hane:'Test',koltuk,tohum:1000+i});
    let maksPencere=0;
    while(!G.son){
      // önerge ver
      const L=verilebilir();if(L.length&&G.ben.nufuz>=4&&Math.random()<.6){const s=L.find(m=>m.tip==='suclama'&&m.kanit)||L[Math.floor(Math.random()*L.length)];onergeVer(s)}
      // oy ve lobi
      for(const m of G.gundem){if(m.tip==='suclama'&&m.h==='ben'){m.oyum='hayir'}else if(m.oneren==='ben')m.oyum='evet';else{let e=0;for(const id of uyeler())if(id!=='ben')e+=egilim(id,m)>0?1:-1;m.oyum=POL==='rastgele'?(Math.random()<.5?'evet':'hayir'):e>=0?'evet':'hayir'}
        for(const id of uyeler()){if(id==='ben'||id===m.oneren)continue;const e=egilim(id,m);const ist=m.oyum==='evet'?e<=5:e>=-5;
          if(ist&&Math.abs(e)<25&&G.ben.nufuz>=2&&Math.random()<.5)ikna(m,id);
          else if(ist&&G.ben.sirlar.some(s=>s.kim===id)&&(m.oneren==='ben'||m.tip==='suclama')&&Math.random()<.5)sirKullan(m,id)}}
      // eylemler
      let guard=0;while(G.ben.ep>0&&guard++<10){const b=G.ben;const k=konseyKisileri();const dus=k.slice().sort((a,c)=>a.iliski-c.iliski)[0];
        let sec;const r=Math.random();
        if(POL==='rastgele'){const E=eylemler().filter(e=>!e.uygun||e.hedef||e.uygun());const e=E[Math.floor(Math.random()*E.length)];sec=[e.id,e.hedef==='kisi'?k[Math.floor(Math.random()*k.length)].id:e.hedef==='hane'?'pell':e.hedef==='varis'?(varis()||{}).id:null]}
        else if(b.suphe>45&&EYLEM.supheSil.koltuk===b.koltuk)sec=['supheSil'];
        else if(!b.destek&&varis())sec=['varisDestek',G.varisler.filter(v=>v.sag).sort((a,c)=>c.iliski-a.iliski)[0].id];
        else if(b.goz<75&&r<.3)sec=['kral'];
        else if(r<.45&&dus)sec=['gorus',dus.id];
        else if(r<.6){const t=k.filter(p=>p.sirAday.length&&(p.rakip==='ben'||p.iliski<0||POL==='hirsli'));sec=t.length?['sirAra',t[0].id]:['halk']}
        else if(r<.7&&b.altin>=60)sec=['halk'];
        else if(r<.8)sec=['hane',['ashcombe','dunmere','pell','kestrel','varrow'][Math.floor(Math.random()*5)]];
        else{const ko=eylemler().filter(e=>e.koltuk&&(!e.uygun||e.hedef||e.uygun())&&e.id!=='zimmet'||(POL==='hirsli'&&e.id==='zimmet'));const e=ko[Math.floor(Math.random()*ko.length)];sec=e?[e.id,e.hedef==='kisi'?(dus&&dus.id):e.hedef==='hane'?'dunmere':null]:['kral']}
        if(sec[0]==='hediye'&&b.altin<60)sec=['kral'];
        if(!eylemYap(sec[0],sec[1]))G.ben.ep--}
      if(!benMuhurdar())G.bayrak.aday='muhurdar';
      const ds=darbeSartlari();if(POL==='hirsli'&&ds.sohret&&ds.ordu&&ds.haneler&&ds.altin&&darbeSans()>.5){darbe();break}
      if(benMuhurdar()&&!G._m){G._m=1;out.mAy.push(G.ay)}
      aySonu();if(G.son)break;
      const ol=olaySec();maksPencere=Math.max(maksPencere,ol.filter(o=>!['Soruşturma','Söz zamanı','Bankacı kapıda'].includes(o.b)).length);
      for(const o of ol){const s=o.s.filter(x=>!x.ok||x.ok());const x=POL==='rastgele'?s[Math.floor(Math.random()*s.length)]:s.find(x=>!/Kabul et \(150/.test(x.t))||s[0];x.f()}
      sonKontrol([]);
    }
    out.son[G.son.tur]=(out.son[G.son.tur]||0)+1;out.ay.push(G.ay);out.pencere.push(maksPencere);if(G.ben.gecmis.includes('muhurdar'))out.muhurdar++;
    out.koltuk[koltuk]=out.koltuk[koltuk]||{};out.koltuk[koltuk][G.son.tur]=(out.koltuk[koltuk][G.son.tur]||0)+1;
    }catch(e){out.hata.push(koltuk+': '+e.message+' '+(e.stack||'').split('\n')[1])}}
  out.ay.sort((a,b)=>a-b);out.ortAy=Math.round(out.ay.reduce((s,x)=>s+x,0)/out.ay.length);out.medyanAy=out.ay[out.ay.length>>1];out.ay=undefined;out.mAy.sort((a,b)=>a-b);out.maksPencere=Math.max(...out.pencere);out.pencere=undefined;return out},{N,POL});
console.log(JSON.stringify(r,null,1));console.log('ERRS',errs.join('|')||'none');await b.close()})();
