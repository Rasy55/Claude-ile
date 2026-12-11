// Taç ve Gölge: yapay oyuncu simülasyonu. Kullanım: node tools/sim.js [oyun sayısı] [politika: dengeli|hirsli|rastgele|hizmetkar]
// ZORLUK=kolay|olagan|zor KRAL=guclu|olagan|zayif: 0.7 kurulum ayarlarıyla oynar (köken soylu, huy kurnaz+hatip).
// dengeli: Taç'a sadık (elçileri geri çevirir ya da ihbar eder); hirsli: gizli hizmete açık; hizmetkar: bir krallığa baştan hizmet eder ve isteklerini yerine getirir.
// Her oyunu sonuna kadar (en çok 144 ay) oynar; son türü, süre, terfi ve hataları sayar.
const {chromium}=require('playwright');const path=require('path');
const N=+(process.argv[2]||40),POL=process.argv[3]||'dengeli',TEMPO=process.env.TEMPO||'ay'; // SECIM=ilk|temkinli (olayda ilk seçenek ya da şüphe getirmeyen ilk seçenek). TEMPO=ay|mevsim|eski (eski: gece hamlesi yok, 0.5 gibi)
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+(process.env.HTML?path.resolve(process.env.HTML):path.resolve(__dirname,'..','index.html')));
const r=await p.evaluate(async({N,POL,TEMPO,GECEBOS,ZOR,KRALS,SECIM})=>{const IZ={};{const _i=ilerle;ilerle=function(k,v){const st=(new Error().stack.split('\n')[2]||'').trim().split(' ')[1];const key=k.slice(0,3)+':'+st;IZ[key]=(IZ[key]||0)+v/N;return _i(k,v)}}const out={son:{},ay:[],muhurdar:0,mAy:[],pencere:[],hata:[],koltuk:{},hirs:{},isyan:0,kopan:0,hizmetAy:0,istekOk:0,istekNo:0,ilerleme:{},baglilik:{}};
  const KS=['hazinedar','serdar','gozcu','kadi','basrahip'];
  for(let i=0;i<N;i++){const koltuk=KS[i%5];
    try{yeniOyun({ad:'Sim',hane:'Test',koltuk,tohum:1000+i});if(ZOR){Object.assign(GI,{zorluk:ZOR,kralS:KRALS||'olagan',koken:'soylu',ozellik:['kurnaz','hatip']});kurulum()}if(TEMPO==='mevsim')tempoKur('mevsim');
    let maksPencere=0;
    while(!G.son){
      if(POL==='hizmetkar'&&!G.hizmet&&G.ay>=2&&!G._h){G._h=1;hizmeteGir(KRALLIKLAR[i%6],i%2?'acik':'gizli')}
      if(G.hizmet)out.hizmetAy++;if(G.ay===24)G._a24=G.ben.altin;
      const ist=G.hizmet&&G.hizmet.istek;
      if(ist&&ist.tip==='onerge'&&POL!=='rastgele'){const L0=verilebilir().find(m=>m.tip===ist.onerge);if(L0)onergeVer(L0)}
      if(ist&&ist.tip==='sir'&&G.ben.sirlar.length&&POL!=='dengeli')sirVer(0);
      // önerge ver
      const L=verilebilir();if(L.length&&G.ben.nufuz>=4&&Math.random()<.6){const s=L.find(m=>m.tip==='suclama'&&m.kanit)||L[Math.floor(Math.random()*L.length)];onergeVer(s)}
      // oy ve lobi
      for(const m of G.gundem){if(m.tip==='suclama'&&m.h==='ben'){m.oyum='hayir'}else if(m.oneren==='ben')m.oyum='evet';else if(ist&&ist.tip==='oy'&&ist.mid===m.id&&POL!=='dengeli')m.oyum=ist.yon;else{let e=0;for(const id of uyeler())if(id!=='ben')e+=egilim(id,m)>0?1:-1;m.oyum=POL==='rastgele'?(Math.random()<.5?'evet':'hayir'):e>=0?'evet':'hayir'}
        for(const id of uyeler()){if(id==='ben'||id===m.oneren)continue;const e=egilim(id,m);const ist=m.oyum==='evet'?e<=5:e>=-5;
          if(ist&&Math.abs(e)<25&&G.ben.nufuz>=2&&Math.random()<.5)ikna(m,id);
          else if(ist&&G.ben.sirlar.some(s=>s.kim===id)&&(m.oneren==='ben'||m.tip==='suclama')&&Math.random()<.5)sirKullan(m,id)}}
      // eylemler
      if(G.deste){const D=G.deste;if(D.odul){const j=D.odul.findIndex(x=>['soylenti','fisilti','katip','gizliMektup'].includes(x));kartOdulAl(j>=0?j:0)}
        for(const z of['borcSenedi','fisilti','katip']){const i=D.el.indexOf(z);if(i>=0)kartOyna(i)}
        const zi=D.el.indexOf('ziyafet');if(zi>=0&&G.ben.altin>=100&&D.el.some(x=>x==='gorus'||x==='hediye'))kartOyna(zi)}
      let guard=0;while(G.ben.ep>0&&guard++<10){const b=G.ben;const k=konseyKisileri();const dus=k.slice().sort((a,c)=>a.iliski-c.iliski)[0];
        let sec;const r=Math.random();
        if(POL==='rastgele'){const E=eylemler().filter(e=>!e.uygun||e.hedef||e.uygun());const e=E[Math.floor(Math.random()*E.length)];sec=[e.id,e.hedef==='kisi'?k[Math.floor(Math.random()*k.length)].id:e.hedef==='hane'?'pell':e.hedef==='krallik'?null:e.hedef==='varis'?(varis()||{}).id:null]}
        else if(b.suphe>45&&EYLEM.supheSil.koltuk===b.koltuk)sec=['supheSil'];
        else if(!b.destek&&varis())sec=['varisDestek',G.varisler.filter(v=>v.sag).sort((a,c)=>c.iliski-a.iliski)[0].id];
        else if(SECIM==='temkinli'&&varis()&&b.destek!==varis().id&&b.koltuk==='muhurdar')sec=['varisDestek',varis().id]; // temkinli: veraset sırası değişince desteğini sıradaki varise taşır
        else if(b.goz<75&&r<.3)sec=['kral'];
        else if(r<.45&&dus)sec=['gorus',dus.id];
        else if(r<.6){const t=k.filter(p=>p.sirAday.length&&(p.rakip==='ben'||p.iliski<0||POL==='hirsli'));sec=t.length?['sirAra',t[0].id]:['halk']}
        else if(r<.7&&b.altin>=60)sec=['halk'];
        else if(r<.75)sec=['hane',['pell','kestrel'][Math.floor(Math.random()*2)]];
        else if(r<.8){if(G.hizmet&&POL!=='dengeli'){raporVer();b.ep--;continue}const kk=bagliler().filter(x=>!savasta(x)).sort((a,c)=>G.komsu[c].ilerleme-G.komsu[a].ilerleme)[0];if(kk&&b.nufuz>=4&&POL==='dengeli'){sadakatDavet(kk);b.ep--;continue}sec=['halk']}
        else{const ko=eylemler().filter(e=>e.koltuk&&(!e.uygun||e.hedef||e.uygun())&&e.id!=='zimmet'||(POL==='hirsli'&&e.id==='zimmet'));const e=ko[Math.floor(Math.random()*ko.length)];sec=e?[e.id,e.hedef==='kisi'?(dus&&dus.id):e.hedef==='hane'?'dunmere':null]:['kral']}
        if(sec[0]==='hediye'&&b.altin<60)sec=['kral'];
        if(!G.deste){if(!eylemYap(sec[0],sec[1]))G.ben.ep--;continue}
        // 0.7 kart eli: istenen kart eldeyse onu, değilse eldeki oynanabilir bir kartı oyna
        const D=G.deste;const hedef=id=>{const e=EYLEM[id];if(e.hedef==='kisi'){if(id==='santaj'){const s=b.sirlar[0];return s&&s.kim}if(id==='sirAra'){const t=k.filter(p=>p.sirAday.length);return(t.find(p=>p.rakip==='ben'||p.iliski<0)||t[0]||{}).id}if(id==='soylenti'){const m=G.gundem[0];return(k.find(p=>m&&Math.abs(egilim(p.id,m))<25)||dus||{}).id}return dus&&dus.id}
          if(e.hedef==='hane')return'pell';if(e.hedef==='varis')return(G.varisler.filter(v=>v.sag).sort((a,c)=>c.iliski-a.iliski)[0]||{}).id;return null};
        let i=D.el.indexOf(sec[0]);if(i>=0&&sec[1]==null&&EYLEM[sec[0]].hedef)sec[1]=hedef(sec[0]);
        if(i<0||!kartOynanir(sec[0])){i=D.el.findIndex(id=>kartOynanir(id)&&(id!=='zimmet'||POL==='hirsli')&&!(id==='hediye'&&b.altin<80)&&!(id==='ziyafet'&&b.altin<100));if(i>=0)sec=[D.el[i],hedef(D.el[i])]}
        if(i<0||!kartOyna(i,sec[1]))G.ben.ep--}
      if(!benMuhurdar())G.bayrak.aday='muhurdar';
      const ds=darbeSartlari();if(POL==='hirsli'&&ds.sohret&&ds.ordu&&ds.haneler&&ds.altin&&darbeSans()>.5){darbe();break}
      if(benMuhurdar()&&!G._m){G._m=1;out.mAy.push(G.ay)}
      if(TEMPO!=='eski'&&G.ben.suphe<30){G.gece=1;G.ben.ep=1;const t=konseyKisileri().filter(p=>p.sirAday.length&&(p.rakip==='ben'||p.iliski<0));if(G.deste&&!GECEBOS){geceKart();const D=G.deste;const i=D.el.findIndex(id=>id==='sirAra'||id==='gizliMektup'&&G.ben.suphe>15);if(i>=0)kartOyna(i,D.el[i]==='sirAra'?(t[0]||{}).id:null)}else if(t.length&&!GECEBOS)eylemYap('sirAra',t[0].id);G.ben.ep=0} // gece hamlesi
      let ol;if(TEMPO==='mevsim'){const D=donemSonu();if(G.son)break;ol=D.olaylar}else{aySonu();if(G.son)break;ol=olaySec()}maksPencere=Math.max(maksPencere,ol.filter(o=>!OLAY.find(x=>x.id===o.id).zorunlu).length);
      for(const o of ol){const s=o.s.filter(x=>!x.ok||x.ok());let x=POL==='rastgele'?s[Math.floor(Math.random()*s.length)]:(SECIM==='temkinli'?s.find(x=>!/Kabul et \(150/.test(x.t)&&!/[Şş]üphe \+|ölebilir|ölür/.test(x.d)):null)||s.find(x=>!/Kabul et \(150/.test(x.t))||s[0];
        if(o.id==='elciKrallik'&&POL==='dengeli')x=s[G.ay%2?1:2];if(o.id==='elciKrallik'&&POL==='hizmetkar')x=s[2];if(o.id==='ayrilik'&&POL!=='hizmetkar')x=s[1];x.f()}
      sonKontrol([]);
    }
    out.istekOk+=G.bayrak.istekOk||0;out.istekNo+=G.bayrak.istekNo||0;for(const k of KRALLIKLAR){const kr=G.komsu[k];out.ilerleme[k]=(out.ilerleme[k]||0)+kr.ilerleme/N;out.baglilik[k]=(out.baglilik[k]||0)+tacaBaglilik(kr)/N;if(kr.tamam)out.hirs[k]=(out.hirs[k]||0)+1;if(!kr.bagli)out.kopan++}out.isyan+=G.log.filter(l=>/ayaklandı/.test(l)).length;
    out.son[G.son.tur]=(out.son[G.son.tur]||0)+1;out.kralOlum=(out.kralOlum||0)+(G.log.some(l=>/Aldric III öldü/.test(l))?1:0);out.altin24=(out.altin24||0)+(G._a24||0)/N;out.ay.push(G.ay);out.pencere.push(maksPencere);if(G.ben.gecmis.includes('muhurdar'))out.muhurdar++;
    out.koltuk[koltuk]=out.koltuk[koltuk]||{};out.koltuk[koltuk][G.son.tur]=(out.koltuk[koltuk][G.son.tur]||0)+1;
    }catch(e){out.hata.push(koltuk+': '+e.message+' '+(e.stack||'').split('\n')[1])}}
  for(const k in out.ilerleme){out.ilerleme[k]=Math.round(out.ilerleme[k]);out.baglilik[k]=Math.round(out.baglilik[k])}out.iz=Object.fromEntries(Object.entries(IZ).map(([k,v])=>[k,Math.round(v)]).sort((a,b)=>a[1]-b[1]));out.ay.sort((a,b)=>a-b);out.ortAy=Math.round(out.ay.reduce((s,x)=>s+x,0)/out.ay.length);out.medyanAy=out.ay[out.ay.length>>1];out.ay=undefined;out.mAy.sort((a,b)=>a-b);out.maksPencere=Math.max(...out.pencere);out.pencere=undefined;return out},{N,POL,TEMPO,GECEBOS:!!process.env.GECEBOS,ZOR:process.env.ZORLUK||'',KRALS:process.env.KRAL||'',SECIM:process.env.SECIM||'ilk'});
console.log(JSON.stringify(r,null,1));console.log('ERRS',errs.join('|')||'none');await b.close()})();
