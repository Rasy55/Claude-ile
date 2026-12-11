/* =============== Yüce Taç ve bağlı krallıklar: hırslar, ayaklanmalar, hizmet =============== */
/* Altı krallık G.komsu içinde durur (savaş kodu onları "taraf" olarak görür); Draskar dışarıdan gelen tehdittir.
   Her krallığın bir hırsı vardır; ilerleme 100 olunca gerçekleşir. Oyuncu bir krallığa gizli ya da açık hizmet
   edebilir (maaş, istekler, ifşa riski) ya da Yüce Krala sadık kalıp hırsları frenleyebilir. */
const HIRS_ONERGE={taht:'varrow_hak',bagimsizlik:'ozerklik',toprak:'toprak_ver',ticaret:'muafiyet',zafer:'sefer',konsey:'danisman'};
const krallikKur=()=>{const o={};for(const [k,x] of Object.entries(KRALLIK))o[k]={...x,id:k,huk:{...x.huk},bagli:1,ilerleme:RI(10,28),sana:RI(-10,10),tamam:0,vergi:0,rehine:0};
  for(const [k,x] of Object.entries(DIS))o[k]={...x,id:k,dis:1};return o};
const rehineMi=kr=>(kr.rehine||0)>G.ay;
const bagliMi=k=>!!(G.komsu[k]&&G.komsu[k].bagli);
const bagliler=()=>KRALLIKLAR.filter(bagliMi);
const kopanlar=()=>KRALLIKLAR.filter(k=>G.komsu[k]&&!G.komsu[k].bagli);
const tacaBaglilik=kr=>Math.round((kr.iliski+100)/2);
function ilerle(k,v){const kr=G.komsu[k];if(!kr||!kr.bagli||kr.tamam)return;kr.ilerleme=kis(kr.ilerleme+v,0,100)}
/* ayaklanmada Taç'a sadık krallıkların yardımı */
const sadikYardim=w=>w.isyan?KRALLIKLAR.filter(k=>k!==w.dusman&&bagliMi(k)&&!savasta(k)&&G.komsu[k].iliski>40&&!((G.bayrak.vYemin||[]).includes(k))).reduce((s,k)=>s+G.komsu[k].ordu*.25,0):0;
/* hükümdar portresi için kişi nesnesi */
const hukumdar=k=>{const kr=G.komsu[k];return{id:'h_'+k,ad:kr.huk.ad,yas:kr.huk.yas,kadin:kr.huk.kadin,iliski:kr.sana,renk:kr.r,huk:1}};

/* aylık hırs ilerlemesi */
function hirsHizi(k){const kr=G.komsu[k],d=G.diyar;if(!kr.bagli||kr.tamam)return 0;
  let v=.45+(50-kr.iliski)/160;
  switch(kr.hirs){
    case'taht':v+=.25+(G.kral.saglik<40?.4:0)+(G.varisler.filter(x=>x.sag).length<2?.3:0)+(G.bayrak.varrowHak?.3:0);break;
    case'bagimsizlik':v+=(G.savaslar.length?.3:0)+(d.huzur<40?.3:0)-(kr.ozerk?.15:0);break;
    case'toprak':v+=d.ordu<kr.ordu?.3:0;break;
    case'ticaret':v+=d.borc/1600;break;
    case'zafer':v+=(G.komsu.draskar.iliski<-50?.12:0)-(savasta('draskar')?.6:0);break;
    case'konsey':v+=uyeler().filter(id=>id!=='ben'&&G.kisi[id].hane==='ashcombe').length*.2+(kr.danisman?.3:0);break}
  if(G.hizmet&&G.hizmet.k===k)v+=G.hizmet.tur==='acik'?1.4:1;
  if(rehineMi(kr))v*=.5;
  return Math.max(0,v)}

function krallikAyi(rapor){const d=G.diyar;
  for(const k of KRALLIKLAR){const kr=G.komsu[k];if(!kr)continue;
    if(G.ay%12===11)kr.huk.yas++;
    kr.sana=kis(kr.sana*.985,-100,100);
    if(!kr.bagli)continue;
    // Taç'a bağlılık: kendi mizacına doğru kayar; huzursuzluk ve savaş bağları gevşetir
    kr.iliski=kis(kr.iliski+(KRALLIK[k].iliski-kr.iliski)*.02+(R()-.55)*2.4-(d.huzur<35?.8:0)-(kr.vergi*.3),-100,100);
    if(!savasta(k)){kr.ilerleme=kis(kr.ilerleme+hirsHizi(k)*(.7+R()*.6),0,100);if(kr.ilerleme>=100&&!kr.tamam)hirsGerceklesti(k,rapor)}
    // rüşvet: zengin krallıklar açgözlü üyeleri satın alır
    if(R()<kr.servet/900){const al=konseyKisileri().filter(p=>p.acgoz>50&&p.hane!==k&&(!p.taraf||p.tarafAy<G.ay));if(al.length){const p=pick(al);p.taraf=k;p.tarafAy=G.ay+8;
      if(G.ben.koltuk==='gozcu')rapor.push(`Casusların fısıldıyor: ${p.ad} artık ${kr.k} kesesinden besleniyor.`)}}
    // ayaklanma: bağlılığı dibe vuran krallık silaha sarılır
    if(!kr.tamam&&kr.iliski<-70&&!savasta(k)&&G.savaslar.length<2&&R()<.05)ayaklanma(k,rapor,'Taç\'a bağlılığı tükendi')}
  // rakip krallıklar arasında sınır çatışması
  if(R()<.06){const k=pick(bagliler());const r=k&&G.komsu[k].rakip;if(r&&bagliMi(r)){G.bayrak.cekisme={a:k,b:r,ay:G.ay};d.huzur=kis(d.huzur-2,0,100);rapor.push(`${G.komsu[k].k} ile ${G.komsu[r].k} arasında sınır çatışması.`)}}
}
function ayaklanma(k,rapor,neden,hirsla){if(G.son)return;const kr=G.komsu[k];kr.iliski=Math.min(kr.iliski,-80);
  // Taç'a küskün krallıklar asi kardeşlerine asker gönderir
  const dost=KRALLIKLAR.filter(x=>x!==k&&bagliMi(x)&&!savasta(x)&&G.komsu[x].iliski<-30&&G.komsu[x].rakip!==k);for(const x of dost)kr.ordu+=G.komsu[x].ordu*.35;
  if(dost.length)rapor.push(`${dost.map(x=>G.komsu[x].k).join(' ve ')} asilere gizlice asker gönderdi.`);
  savasBaslat(k,'onlar');const w=savasta(k);if(w){w.isyan=1;w.hirsla=hirsla?1:0}
  rapor.push(`⚔ ${kr.ad} ayaklandı! (${neden})`);gunluk(`${kr.ad} Yüce Taç'a karşı ayaklandı.`)}

function hirsGerceklesti(k,rapor){const kr=G.komsu[k],d=G.diyar,h=G.hizmet,benim=h&&h.k===k;
  switch(kr.hirs){
    case'taht':case'bagimsizlik':kr.ilerleme=99;if(!savasta(k)&&G.savaslar.length<3){kr.ordu=kr.hirs==='taht'?Math.max(kr.ordu+80,G.diyar.ordu*.95):kr.ordu+40;ayaklanma(k,rapor,HIRS[kr.hirs].son,1)}return;
    case'toprak':if(d.ordu<kr.ordu*1.15){kr.tamam=1;d.toprakKaybi=1;d.huzur=kis(d.huzur-8,0,100);if(G.haneler.pell)G.haneler.pell.sadakat-=20;kr.iliski=kis(kr.iliski+30,-100,100);
        rapor.push(`${kr.ad} Pell'in nehir kalelerini istedi; ordumuz zayıf olduğu için Taç razı oldu (gelir −40/ay, huzur −8).`)}
      else{kr.ilerleme=99;if(!savasta(k)&&G.savaslar.length<3)ayaklanma(k,rapor,'nehir kaleleri için',1);return}break;
    case'ticaret':kr.tamam=1;d.tekel=1;kr.iliski=kis(kr.iliski+30,-100,100);rapor.push(`${kr.ad} Taç'ın ticaretini kendi limanlarına bağladı (gelir −60/ay).`);break;
    case'zafer':kr.tamam=1;kr.iliski=kis(kr.iliski+25,-100,100);d.ordu+=30;if(!savasta('draskar'))savasBaslat('draskar','biz');rapor.push(`${kr.ad} diyarı Draskar'a karşı büyük sefere sürükledi; Dunmere ordusu yanımızda (+30).`);break;
    case'konsey':kr.tamam=1;kr.iliski=kis(kr.iliski+20,-100,100);ashcombeMuhur(rapor);break}
  gunluk(`${kr.ad} hırsına ulaştı: ${HIRS[kr.hirs].ad}.`);
  if(benim&&kr.tamam)hizmetOdul(k,rapor)}
function hizmetOdul(k,rapor){const kr=G.komsu[k];const g=150+kr.servet*2;ekle('altin',g);ekle('sohret',6);G.hizmet.guven=kis(G.hizmet.guven+20,0,100);
  rapor.push(`${kr.huk.ad} hizmetini unutmadı: ${f0(g)} altın, şöhret +6.`)}

/* Ashcombe hırsı: Mühürdarlık bir Ashcombe adamına geçer (oyuncu Ashcombe'ye hizmet ediyorsa o adam sensin) */
function ashcombeMuhur(rapor){const mh=G.koltuk.muhurdar,b=G.ben;
  if(G.hizmet&&G.hizmet.k==='ashcombe'&&Object.values(G.koltuk).includes('ben')&&!benMuhurdar()){
    const eski=b.koltuk;G.koltuk[eski]=mh||null;if(mh&&G.kisi[mh])G.kisi[mh].koltuk=eski;G.koltuk.muhurdar='ben';b.koltuk='muhurdar';b.gecmis.push('muhurdar');G.bayrak.terfi='muhurdar';
    if(!G.koltuk[eski])atama(eski);rapor.push('Ashcombe altını konuştu: Mühürdarlık mührü artık senin elinde.');return}
  const aday=['osric','sabine'].map(id=>G.kisi[id]).find(p=>p&&p.sag&&p.id!==mh);if(!aday)return;
  const yer=aday.koltuk;
  if(mh==='ben'){G.koltuk.muhurdar=aday.id;aday.koltuk='muhurdar';const ye=yer||KOLTUKLAR.find(k=>k!=='muhurdar'&&!G.koltuk[k])||'hazinedar';
    const kim=G.koltuk[ye];if(kim&&kim!=='ben'&&kim!==aday.id&&G.kisi[kim])G.kisi[kim].koltuk=null;G.koltuk[ye]='ben';b.koltuk=ye;rapor.push(`Ashcombe baskısıyla mühür ${ek(aday.ad,'a')} geçti; sen ${KOLTUK[ye].ad} koltuğuna indin.`);return}
  if(mh&&G.kisi[mh]){G.kisi[mh].koltuk=yer||null;if(yer)G.koltuk[yer]=mh}else if(yer)G.koltuk[yer]=null;
  G.koltuk.muhurdar=aday.id;aday.koltuk='muhurdar';if(yer&&!G.koltuk[yer])atama(yer);
  rapor.push(`Ashcombe baskısıyla ${aday.ad} Mühürdar oldu.`)}

/* ---- hizmet ---- */
function hizmeteGir(k,tur){const kr=G.komsu[k];if(G.hizmet)hizmetiBirak(true);
  G.hizmet={k,tur,guven:35,bas:G.ay,istek:null,sonIstek:G.ay};G.bayrak.hizmetEtti=1;kr.sana=kis(kr.sana+15,-100,100);
  if(tur==='acik'){ekle('goz',-10);for(const p of Object.values(G.kisi))if(p.hane===k)iliski(p.id,10);gunluk(`${ek(kr.ad,'in')} konseydeki sesi olduğunu açıkça ilan ettin.`);return`Artık herkes biliyor: ${ek(kr.k,'in')} konseydeki sesisin. Kralın gözü −10.`}
  ekle('suphe',5);gunluk(`${kr.ad} ile gizli bir anlaşma yaptın.`);return`${kr.huk.ad} ile mühürlü bir anlaşma yaptın. Bundan kimsenin haberi olmamalı. Şüphe +5.`}
function hizmetiBirak(sessiz){const h=G.hizmet;if(!h)return'';const kr=G.komsu[h.k];G.hizmet=null;kr.sana=kis(kr.sana-30,-100,100);let s=`${ek(kr.ad,'in')} hizmetinden ayrıldın.`;
  if(h.tur==='gizli'&&h.guven<45&&R()<.5){ekle('suphe',20);s+=' Kırgın efendilerin mektuplarını saraya sızdırdı: şüphe +20.'}
  if(!sessiz)gunluk(s);return s}
function acigaCik(){const h=G.hizmet;if(!h||h.tur==='acik')return'';h.tur='acik';ekle('goz',-12);ekle('suphe',-12);for(const p of Object.values(G.kisi))if(p.hane===h.k)iliski(p.id,10);
  return`Saklanmayı bıraktın: ${ek(G.komsu[h.k].k,'in')} adamı olduğunu açıkça söylüyorsun. Şüphe −12, kralın gözü −12.`}
function raporVer(){const h=G.hizmet;if(!h)return'';h.guven=kis(h.guven+8,0,100);ilerle(h.k,4);if(h.tur==='gizli')ekle('suphe',3);return`${G.komsu[h.k].huk.ad} konsey haberlerini dikkatle okudu. Güven +8, hırsları ilerliyor.`}
function sirVer(i){const h=G.hizmet;const s=G.ben.sirlar[i];if(!h||!s)return'';G.ben.sirlar.splice(i,1);h.guven=kis(h.guven+12,0,100);ilerle(h.k,6);
  const p=G.kisi[s.kim];if(p&&p.hane!==h.k)p.taraf=h.k,p.tarafAy=G.ay+6;let r=`${p?p.ad:'Bir üye'} hakkındaki sırrı ${ek(G.komsu[h.k].k,'a')} verdin. Güven +12.`;
  if(h.istek&&h.istek.tip==='sir'){h.istek=null;h.sonIstek=G.ay;h.guven=kis(h.guven+10,0,100);ekle('altin',50);r+=' İstek yerine geldi: +50 altın.'}return r}
function ihbarEt(k){const kr=G.komsu[k];ekle('goz',6);ilerle(k,-7);kr.sana=kis(kr.sana-30,-100,100);kr.iliski=kis(kr.iliski-6,-100,100);G.bayrak['ihbar_'+k]=G.ay;
  return`${ek(kr.huk.ad,'in')} teklifini krala bildirdin. Kralın gözü +6; ${ek(kr.k,'in')} hırsı geriledi (−7), sana kin duyuyor.`}
function sadakatDavet(k){const kr=G.komsu[k];ekle('nufuz',-4);kr.iliski=kis(kr.iliski+6,-100,100);ilerle(k,-5);kr.sana=kis(kr.sana+4,-100,100);ekle('goz',2);
  return`${ek(kr.huk.ad,'a')} Yüce Taç'ın cömertliğini ve sabrını hatırlattın. Bağlılığı +6, hırsı −5.`}
function krallikHediye(k){const kr=G.komsu[k];ekle('altin',-50);const v=RI(10,15);kr.sana=kis(kr.sana+v,-100,100);return`${kr.huk.ad} armağanını kabul etti. İlişki +${v}.`}

/* görüşme seçenekleri (eylem ya da olay penceresi için); harca: seçilince eylem puanı düşer */
function gorusmeOlay(k,harca=true){const kr=G.komsu[k],h=G.hizmet,b=G.ben,H=HIRS[kr.hirs];
  const ep=f=>()=>{if(harca)b.ep=Math.max(0,b.ep-1);return f()};
  const s=[];
  if(!kr.bagli)return{b:kr.ad,i:kr.i,m:`${kr.huk.ad} artık Yüce Taç'a bağlı değil; elçin kapıdan çevrildi.`,s:[{t:'Geri dön',d:'',f:()=>'Görüşme olmadı.'}]};
  if(h&&h.k===k){
    s.push({t:'Konsey haberlerini aktar',d:`Güven +8, hırsları ilerler.${h.tur==='gizli'?' Şüphe +3.':''}`,f:ep(raporVer)});
    b.sirlar.slice(0,3).forEach((x,i)=>{const p=G.kisi[x.kim];s.splice(1+i,0,{t:`Sır ver: ${p?p.ad:'bir üye'} (${SIR[x.tur].ad.toLocaleLowerCase('tr')})`,d:`Sır elinden çıkar. Güven +12, hırsları ilerler.${h.istek&&h.istek.tip==='sir'?' İsteği yerine gelir: +50 altın.':''}`,f:ep(()=>sirVer(b.sirlar.indexOf(x)))})});
    if(h.tur==='gizli')s.push({t:'Açığa çık',d:'Açık hizmete geç: şüphe −12, kralın gözü −12. Konseydeki adamları sana ısınır.',f:ep(acigaCik)});
    s.push({t:'Hizmetten ayrıl',d:h.tur==='gizli'&&h.guven<45?'Güvenleri düşük: mektuplarını sızdırabilirler.':'İlişki −30.',f:ep(()=>hizmetiBirak())});
  }else{
    const bek=G.bayrak['ihbar_'+k]!=null&&G.ay-G.bayrak['ihbar_'+k]<12;
    s.push({t:`Gizlice hizmetine gir`,d:`Ayda ≈${f0(kr.servet*.5)} altın. Ara sıra istekleri olur. Yakalanırsan ihanet sayılır.${h?` (${G.komsu[h.k].k} hizmetinden ayrılırsın.)`:''}`,ok:()=>kr.sana>=-10&&!bek,f:ep(()=>hizmeteGir(k,'gizli'))});
    s.push({t:`Açıkça yanında dur`,d:`Ayda ≈${f0(kr.servet*.7)} altın, onun adamları seni destekler. Kralın gözü −10.`,ok:()=>kr.sana>=10&&!bek,f:ep(()=>hizmeteGir(k,'acik'))});
    s.push({t:'Teklifi krala bildir',d:'Kralın gözü +6, hırsı −7; hükümdar sana kin duyar.',ok:()=>!bek,f:ep(()=>ihbarEt(k))});
  }
  s.push({t:'Taç\'a bağlılığa davet et (4 nüfuz)',d:'Bağlılığı +6, hırsı −5, kralın gözü +2.',ok:()=>b.nufuz>=4,f:ep(()=>sadakatDavet(k))});
  s.push({t:'Armağan gönder (50 altın)',d:'Hükümdarın sana ilişkisi +10…15.',ok:()=>b.altin>=50,f:ep(()=>krallikHediye(k))});
  s.push({t:'Vazgeç',d:'Eylem puanı harcanmaz.',f:()=>'Görüşme ertelendi.',vazgec:1});
  const durum=h&&h.k===k?`Sen onun ${h.tur==='gizli'?'gizli ajanısın':'açık destekçisisin'} (güven ${Math.round(h.guven)}).`:`Sana ilişkisi ${Math.round(kr.sana)}.`;
  return{b:`${kr.huk.ad}, ${kr.ad}`,i:kr.i,id:'gorusme',k,m:`Hırsı: ${H.ad}. ${H.d} (ilerleme %${Math.round(kr.ilerleme)}). Taç'a bağlılığı ${tacaBaglilik(kr)}/100. ${durum}`,s}}

/* aylık hizmet: maaş, şüphe, ifşa, istekler */
function hizmetAyi(rapor){const h=G.hizmet;if(!h)return;const kr=G.komsu[h.k];
  const maas=Math.round(kr.servet*(h.tur==='acik'?.7:.5)*(.6+h.guven/250)*(kr.bagli?1:.6));ekle('altin',maas);
  if(h.tur==='gizli'){ekle('suphe',1.2);if(R()<.012+G.ben.suphe/800)G.bayrak.ifsa=1}else ekle('goz',-1);
  rapor.push(`${kr.k} kesesinden ${f0(maas)} altın geldi.`)}
function istekKur(){const h=G.hizmet;if(!h||h.istek||G.ay-h.sonIstek<3||R()>.55)return;const kr=G.komsu[h.k];
  // gündemde efendinin çıkarına dokunan bir önerge varsa oy iste
  const ilgili=G.gundem.find(m=>m.oneren!=='ben'&&(m.tip===HIRS_ONERGE[kr.hirs]||(m.k===h.k&&['bagli_vergi','rehine','savas_ilan','armagan'].includes(m.tip))));
  if(ilgili){h.istek={tip:'oy',mid:ilgili.id,yon:ilgili.tip===HIRS_ONERGE[kr.hirs]||ilgili.tip==='armagan'?'evet':'hayir',son:G.ay};return}
  const ot=HIRS_ONERGE[kr.hirs];if(ONERGE[ot]&&ONERGE[ot].uygun({})&&!G.gundem.some(m=>m.tip===ot)&&!(G.eskiGundem||[]).some(m=>m.oneren==='ben'&&m.tip===ot)&&h.sonOnergeIstek!==ot){h.sonOnergeIstek=ot;h.istek={tip:'onerge',onerge:ot,son:G.ay+2};return}h.sonOnergeIstek=null;
  h.istek={tip:'sir',son:G.ay+3}}
const istekMetni=i=>{if(!i)return'';const m=i.mid&&G.gundem.find(x=>x.id===i.mid);
  return i.tip==='oy'?`Bu ay “${m?onBaslik(m):'önerge'}” için ${i.yon==='evet'?'evet':'hayır'} oyu ver.`:i.tip==='onerge'?`${tarih(i.son)} sonuna kadar “${ONERGE[i.onerge].b({})}” önergesini ver.`:`${tarih(i.son)} sonuna kadar bir konsey üyesinin sırrını ver (Krallıklar sekmesinde efendinle görüş).`};
function istekKontrol(rapor){const h=G.hizmet;if(!h||!h.istek)return;const i=h.istek,kr=G.komsu[h.k];let ok=null;
  const gd=G.eskiGundem||[];
  if(i.tip==='oy'){const m=gd.find(x=>x.id===i.mid);ok=!!m&&(m.oyum||'cekimser')===i.yon;if(!m)ok=null}
  else if(i.tip==='onerge'){if(gd.some(m=>m.oneren==='ben'&&m.tip===i.onerge))ok=true;else if(G.ay>=i.son)ok=false}
  else if(i.tip==='sir'&&G.ay>=i.son)ok=false;
  if(ok===null&&i.tip==='oy'){h.istek=null;return}
  if(ok!==null)G.bayrak[ok?'istekOk':'istekNo']=(G.bayrak[ok?'istekOk':'istekNo']||0)+1;
  if(ok===true){h.istek=null;h.sonIstek=G.ay;h.guven=kis(h.guven+15,0,100);ekle('altin',40);ilerle(h.k,5);rapor.push(`${kr.huk.ad} isteğini yerine getirdiğini gördü: güven +15, 40 altın.`)}
  else if(ok===false){h.istek=null;h.sonIstek=G.ay;h.guven=kis(h.guven-20,0,100);rapor.push(`${ek(kr.huk.ad,'in')} isteğini yerine getirmedin: güven −20.`);
    if(h.guven<=0){rapor.push(`${kr.k} seninle bağını kopardı.`);const t=h.tur;G.hizmet=null;kr.sana=kis(kr.sana-30,-100,100);if(t==='gizli'&&R()<.6){ekle('suphe',25);rapor.push('Mektupların saraya ulaştı: şüphe +25.')}}}}

/* ---- krallık önergeleri: hırsları ilerletenler ve Taç'a bağlılığı koruyanlar ---- */
const kEg=k=>p=>(p.hane===k?45:0)+(p.taraf===k?38:0)-12-(p.sadakat-50)*.3+(hz(p,'taht')?-8:0);
const kAday=k=>bagliMi(k)&&!G.komsu[k].tamam;
Object.assign(ONERGE,{
  varrow_hak:{yetki:KOLTUKLAR,krallik:'varrow',uygun:()=>kAday('varrow')&&!G.bayrak.varrowHak,b:()=>'Varrow kanının veraset hakkını tanı',d:()=>'Varrow hanedanı veraset sırasına girer. Varrow\'un hırsı ilerler (+30). Kral bundan hoşlanmaz.',
    eg:p=>kEg('varrow')(p)+(hz(p,'varrow')?30:0),kral:-1,uy:()=>{G.bayrak.varrowHak=1;ilerle('varrow',30)}},
  ozerklik:{yetki:KOLTUKLAR,krallik:'thornwick',uygun:()=>kAday('thornwick')&&!G.komsu.thornwick.ozerk,b:()=>'Thornwick\'e kendi vergisini toplama hakkı',d:()=>'Taç\'ın geliri ayda −30; kuzey akınları durur, Thornwick\'in bağımsızlık hırsı ilerler (+25).',
    eg:p=>kEg('thornwick')(p)+(hz(p,'baris')?15:0)+((G.bayrak.akin||0)>0?10:0),kral:0,uy:()=>{const t=G.komsu.thornwick;t.ozerk=1;t.iliski=kis(t.iliski+15,-100,100);ilerle('thornwick',25)}},
  toprak_ver:{yetki:KOLTUKLAR,krallik:'carrow',uygun:()=>kAday('carrow'),b:()=>'Nehir kalelerinden birini Carrow\'a bırak',d:()=>'Carrow\'un toprak hırsı ilerler (+30), bağlılığı artar. Huzur −4, Pell hanesi küser.',
    eg:p=>kEg('carrow')(p)+(hz(p,'baris')?10:0)+(p.hane==='pell'?-40:0),kral:-1,uy:()=>{ilerle('carrow',30);const c=G.komsu.carrow;c.iliski=kis(c.iliski+12,-100,100);G.diyar.huzur-=4;if(G.haneler.pell)G.haneler.pell.sadakat-=12}},
  muafiyet:{yetki:KOLTUKLAR,krallik:'saltmere',uygun:()=>kAday('saltmere')&&!G.komsu.saltmere.muaf,b:()=>'Saltmere tüccarlarına vergi muafiyeti',d:()=>'Taç\'ın geliri ayda −40; Saltmere\'nin ticaret hırsı ilerler (+25), bağlılığı artar.',
    eg:p=>kEg('saltmere')(p)+(p.acgoz>65?8:0)-(G.diyar.hazine<500?20:0),kral:0,uy:()=>{const s=G.komsu.saltmere;s.muaf=1;s.iliski=kis(s.iliski+10,-100,100);ilerle('saltmere',25)}},
  sefer:{yetki:KOLTUKLAR,krallik:'dunmere',uygun:()=>!savasta('draskar')&&bagliMi('dunmere')&&!G.komsu.dunmere.tamam&&G.savaslar.length<2&&!((G.bayrak.seferAy??-99)>G.ay-24),b:()=>'Draskar\'a karşı büyük sefer',d:()=>`Draskar ile savaş başlar; Dunmere askeri yanımızda (ordu +20). Dunmere\'nin hırsı ilerler (+10). Draskar ordusu ≈${f0(G.komsu.draskar.ordu)}.`,
    eg:p=>kEg('dunmere')(p)+(hz(p,'savas')?30:0)+(hz(p,'baris')?-25:0)+Math.min(1,G.diyar.ordu/Math.max(1,G.komsu.draskar.ordu)-1)*30,kral:0,uy:()=>{savasBaslat('draskar','biz');G.diyar.ordu+=20;G.bayrak.seferAy=G.ay;ilerle('dunmere',10)}},
  danisman:{yetki:KOLTUKLAR,krallik:'ashcombe',uygun:()=>kAday('ashcombe')&&!G.komsu.ashcombe.danisman,b:()=>'Ashcombe\'ye konseyde danışman sandalyesi',d:()=>'Ashcombe\'nin bir kâtibi her toplantıda bulunur. Ashcombe\'nin hırsı ilerler (+30); Mühürdar gölgelenir.',
    eg:p=>kEg('ashcombe')(p)+(p.koltuk==='muhurdar'?-30:0),kral:0,uy:()=>{G.komsu.ashcombe.danisman=1;ilerle('ashcombe',30)}},
  bagli_vergi:{yetki:KOLTUKLAR,hedefli:'krallik',uygun:m=>bagliMi(m.k)&&!G.komsu[m.k].vergi&&!savasta(m.k),b:m=>`${ek(G.komsu[m.k].k,'dan')} alınan Taç payını artır`,d:m=>`Hazineye ayda +25. ${ek(G.komsu[m.k].k,'in')} bağlılığı düşer, hırsı geriler (−10).`,
    eg:(p,m)=>-16+(hz(p,'taht')?14:0)+(p.hane===m.k?-60:0)+(p.taraf===m.k?-40:0)+(G.diyar.hazine<500?18:-4),kral:1,uy:m=>{const kr=G.komsu[m.k];kr.vergi++;kr.iliski=kis(kr.iliski-15,-100,100);ilerle(m.k,-10)}},
  rehine:{yetki:KOLTUKLAR,hedefli:'krallik',uygun:m=>bagliMi(m.k)&&!rehineMi(G.komsu[m.k])&&G.komsu[m.k].ilerleme>40&&!savasta(m.k),b:m=>`${G.komsu[m.k].k} veliahdını saraya rehine al`,d:m=>`${ek(G.komsu[m.k].k,'in')} hırsı ciddi geriler (−25) ve üç yıl boyunca yarı hızda ilerler. Bağlılığı −10.`,
    eg:(p,m)=>-26+(hz(p,'taht')?14:0)+(p.hane===m.k?-60:0)+(p.taraf===m.k?-40:0)+(G.komsu[m.k].ilerleme-55)*.4,kral:1,uy:m=>{const kr=G.komsu[m.k];kr.rehine=G.ay+36;kr.iliski=kis(kr.iliski-10,-100,100);ilerle(m.k,-25)}},
  armagan:{yetki:KOLTUKLAR,hedefli:'krallik',uygun:m=>bagliMi(m.k)&&G.diyar.hazine>=400&&!((G.komsu[m.k].armaganAy??-99)>G.ay-12),b:m=>`${ek(G.komsu[m.k].k,'a')} Taç'tan armağan`,d:m=>`Hazineden 250 altın. ${ek(G.komsu[m.k].k,'in')} bağlılığı +20, hırsı −4.`,
    eg:(p,m)=>-8+(hz(p,'baris')?14:0)+(p.hane===m.k?40:0)+(p.taraf===m.k?25:0)-(G.diyar.hazine<1200?25:0),kral:0,uy:m=>{const kr=G.komsu[m.k];kr.armaganAy=G.ay;G.diyar.hazine-=250;kr.iliski=kis(kr.iliski+20,-100,100);ilerle(m.k,-4)}}
});

/* ---- eski kayıt (0.1–0.3) → Yüce Taç ---- */
function gocV2(g){if(!g||g.v!==1)return g;
  const kom=g.komsu||{},han=g.haneler||{};const yeni={};
  for(const [k,x] of Object.entries(KRALLIK)){const e=kom[k],h=han[k];
    yeni[k]={...x,id:k,huk:{...x.huk},bagli:1,ilerleme:20,tamam:0,vergi:0,rehine:0,iliski:e?e.iliski:h?h.sadakat*2-100:x.iliski,ordu:e?e.ordu:x.ordu,sana:h?Math.round(h.destek):0}}
  yeni.draskar={...DIS.draskar,id:'draskar',dis:1};
  if(kom.varrow_isyan)yeni.varrow.ordu=kom.varrow_isyan.ordu;
  for(const w of g.savaslar||[])if(w.dusman==='varrow_isyan'){w.dusman='varrow';w.isyan=1}
  for(const L of [g.gundem,g.eskiGundem])if(L)for(const m of L)if(m.k==='varrow_isyan')m.k='varrow';
  g.gundem=(g.gundem||[]).filter(m=>ONERGE[m.tip]);if(g.eskiGundem)g.eskiGundem=g.eskiGundem.filter(m=>ONERGE[m.tip]);
  g.komsu=yeni;for(const k of Object.keys(han))if(!TAC_HANELERI.includes(k))delete han[k];
  if(g.diyar.haraç)yeni.thornwick.ozerk=1;delete g.diyar.haraç;g.hizmet=null;g.v=2;return g}
