/* =============== savaş (konseyden yönetilir), komşular, yapay zekâ üyeler =============== */
function savasBaslat(k,kim){if(G.son)return;const kom=G.komsu[k];
  const cmd=G.koltuk.serdar;
  G.savaslar.push({dusman:k,cephe:0,strat:'savun',odenek:1,komutan:cmd,ay:0,kim});
  kom.iliski=Math.min(kom.iliski,-60);
  gunluk(kim==='biz'?`Yüce Taç, ${ek(kom.k,'a')} savaş ilan etti.`:`${kom.ad} Yüce Taç'a savaş ilan etti!`)}
const komutanYetenek=id=>id==='ben'?50+Math.min(30,G.ben.orduSad/2):G.kisi[id]?G.kisi[id].zeka*.5+(G.kisi[id].hizip==='savas'?20:0):30;

function savasAyi(rapor){const d=G.diyar;
  for(const w of [...G.savaslar]){const kom=G.komsu[w.dusman];w.ay++;
    if(!w.komutan||(w.komutan!=='ben'&&!(G.kisi[w.komutan]&&G.kisi[w.komutan].sag)))w.komutan=G.koltuk.serdar;
    const yet=komutanYetenek(w.komutan);
    const biz=(d.ordu+sadikYardim(w))*(0.8+yet/250)*[0.75,1,1.2][w.odenek]*(w.strat==='savun'?1+d.kale*.08:1);
    const onlar=kom.ordu*(0.85+R()*.3)*(w.isyan?1.3:1)*(G.hizmet&&G.hizmet.k===w.dusman?1.2:1);
    let fark=(biz/onlar-1)*38+(R()-.5)*18;
    let kayipBiz=.03,kayipOnlar=.03;
    if(w.strat==='savun'){fark=fark>0?fark*.45:fark*.5;kayipBiz=.015;kayipOnlar=.02}
    if(w.strat==='akin'){fark*=.5;const g=Math.round(20+R()*50);d.hazine+=g;kayipBiz=.025}
    if(w.strat==='meydan'){fark*=1.8;kayipBiz=.06;kayipOnlar=.07}
    if(w.strat==='kusatma'){if(w.cephe>30)fark=Math.abs(fark)*1.3+6;else{fark-=6;kayipBiz=.05}}
    if(w.isyan&&w.hirsla&&kom.hirs==='taht'&&w.ay>6)fark+=w.cephe>=0?2.5:-2.5; // uzayan taht davası: soylular kazanan tarafa geçer
    w.cephe=kis(w.cephe+fark,-100,100);
    d.ordu=Math.max(5,d.ordu*(1-kayipBiz*(fark<0?1.4:1)));kom.ordu=Math.max(5,kom.ordu*(1-kayipOnlar*(fark>0?1.4:1)));
    if(w.ay%3===0||Math.abs(fark)>20)rapor.push(`${kom.k} cephesi: ${fark>=0?'ilerledik':'geriledik'} (${w.cephe>0?'+':''}${Math.round(w.cephe)}).`);
    if(w.cephe>=100)savasBitir(w,true,rapor);
    else if(w.cephe<=(w.isyan&&w.hirsla&&G.komsu[w.dusman].hirs==='taht'?-60:-100))savasBitir(w,false,rapor);
    else if(w.isyan&&w.hirsla&&G.komsu[w.dusman].hirs==='taht'&&w.cephe<-30&&w.ay%2===0)rapor.push(`Kuzgun sancakları Highmarch surlarına yaklaşıyor! (cephe ${Math.round(w.cephe)}, −60'ta başkent düşer)`);
  }
}
function savasBitir(w,zafer,rapor){const kom=G.komsu[w.dusman],d=G.diyar,b=G.ben;
  G.savaslar=G.savaslar.filter(x=>x!==w);G.bayrak['bitti_'+w.dusman]=G.ay;
  if(w.isyan)return isyanBitti(w,zafer,rapor);
  if(zafer){const g=200+Math.round(kom.ordu*2);d.hazine+=g;d.huzur+=8;kom.ordu*=.7;kom.iliski=-40;
    const pay=b.koltuk==='serdar'||w.komutan==='ben';ekle('sohret',pay?14:5);ekle('goz',pay?10:3);if(pay)b.orduSad=Math.min(100,b.orduSad+15);
    if(w.komutan&&w.komutan!=='ben'&&G.kisi[w.komutan])G.kisi[w.komutan].hirs+=5;
    if(KRALLIK[w.dusman]&&!kom.bagli){kom.bagli=1;kom.tamam=0;kom.ilerleme=10;kom.iliski=-30;rapor.push(`${kom.ad} yeniden Yüce Taç'a bağlandı.`)}
    if(w.dusman==='draskar')ilerle('dunmere',5);
    rapor.push(`🏆 ${kom.ad} karşısında zafer! Ganimet: ${f0(g)} altın.`);gunluk(`${kom.ad} karşısında zafer kazanıldı.`)}
  else{const kayip=250+Math.round(kom.ordu*2);d.hazine-=kayip;d.huzur-=14;kom.iliski=-30;
    if(b.koltuk==='serdar'||w.komutan==='ben'){ekle('goz',-12);ekle('sohret',-8)}
    rapor.push(`☠ ${kom.ad} karşısında yenilgi. Tazminat ve toprak kaybı: ${f0(kayip)} altın, huzur −14.`);gunluk(`${kom.ad} karşısında yenilgi.`);
    if((w.dusman==='carrow'||w.dusman==='draskar')&&d.ordu<25){G.bayrak.baskentDustu=1}}
}
/* ayaklanan krallıkla savaşın sonu */
function isyanBitti(w,zafer,rapor){const k=w.dusman,kr=G.komsu[k],d=G.diyar,b=G.ben,h=G.hizmet;
  if(zafer){kr.ordu*=.6;kr.iliski=0;kr.ilerleme=w.hirsla?5:Math.round(kr.ilerleme*.6);kr.rehine=G.ay+36;d.huzur+=6;const pay=b.koltuk==='serdar'||w.komutan==='ben';ekle('sohret',pay?12:4);ekle('goz',pay?10:4);
    if(h&&h.k===k){if(h.tur==='gizli')ekle('suphe',18);else{ekle('goz',-10);}rapor.push(`${ek(kr.k,'in')} yenilgisi senin de yenilgin: efendinin adamları seni anıyor.`)}
    rapor.push(`🏆 ${kr.ad} ayaklanması bastırıldı. Veliahdı rehine olarak Highmarch'a geldi.`);gunluk(`${kr.ad} ayaklanması bastırıldı.`);return}
  d.huzur-=12;kr.iliski=20;
  if(kr.hirs==='taht'){gunluk(`${kr.ad} Highmarch'ı aldı.`);
    if(h&&h.k===k)G.son={tur:'efendi',baslik:'Yeni efendi',m:`${kr.huk.ad} Yüce Taht'a oturdu ve ilk işi, ona yıllarca ${h.tur==='gizli'?'gölgeden':'açıkça'} hizmet eden ${b.ad} ${ek(b.hane,'i')} Mühürdar yapmak oldu.`};
    else G.son={tur:'yenilgi',baslik:'Kuzgun taht',m:`${kr.k} ordusu Highmarch kapılarını kırdı. ${kr.huk.ad} Yüce Taht'a oturdu; ${ek(G.kral.ad,'in')} konseyi dağıtıldı, sen de malikânene sürüldün.`};return}
  kr.bagli=0;kr.tamam=1;rapor.push(`☠ ${kr.ad} Yüce Taç'tan koptu: artık bağımsız bir krallık.`);gunluk(`${kr.ad} bağımsızlığını kazandı.`);
  if(kr.hirs==='toprak'){d.toprakKaybi=1;if(G.haneler.pell)G.haneler.pell.sadakat-=20}
  if(h&&h.k===k)G.bayrak.ayrilik=k}
function barisYap(k){const w=savasta(k);if(!w)return;const d=G.diyar,kom=G.komsu[k];
  G.savaslar=G.savaslar.filter(x=>x!==w);G.bayrak['bitti_'+k]=G.ay;
  if(w.isyan){if(w.cephe>=20){kom.iliski=-5;kom.ilerleme=20;gunluk(`${kom.k} diz çöktü ve yeniden bağlılık yemini etti.`)}
    else if(w.cephe<=-20&&kom.hirs!=='taht'){kom.bagli=0;kom.tamam=1;gunluk(`${kom.k} ile barış: bağımsızlığı tanındı.`);if(G.hizmet&&G.hizmet.k===k)G.bayrak.ayrilik=k}
    else{kom.iliski=-20;kom.ilerleme=55;gunluk(`${kom.k} ile ateşkes; hırsı sönmedi.`)}return}
  if(w.cephe>=20){const g=Math.round(w.cephe*4);d.hazine+=g;gunluk(`${kom.k} ile barış: ${f0(g)} altın tazminat aldık.`)}
  else if(w.cephe<=-20){const g=Math.round(-w.cephe*4);d.hazine-=g;d.huzur-=4;gunluk(`${kom.k} ile barış: ${f0(g)} altın tazminat ödedik.`)}
  else gunluk(`${kom.k} ile beyaz barış.`);
  kom.iliski=-10}

function komsuAyi(rapor){const d=G.diyar;
  for(const [k,kom] of Object.entries(G.komsu)){
    {const w=savasta(k);if(!(w&&w.isyan))kom.ordu+=((KRALLIK[k]||DIS[k]||kom).ordu-kom.ordu)*.03}
    if(kom.dis)kom.iliski=kis(kom.iliski+(DIS[k].iliski-kom.iliski)*.03+(R()-.55)*3,-100,100);
    // dış düşman ya da kopmuş krallık savaş ilan edebilir
    if((kom.dis||!kom.bagli)&&!savasta(k)&&G.savaslar.length<2&&kom.iliski<-55&&kom.ordu>d.ordu*(1+d.kale*.1)&&R()<.12){savasBaslat(k,'onlar');rapor.push(`⚔ ${kom.ad} savaş ilan etti!`)}
  }
  // kuzey akınları: Thornwick özerk değilse ya da koptuysa; Draskar kıyıya iner
  const th=G.komsu.thornwick;
  if(!th.ozerk&&!savasta('thornwick')&&R()<(th.bagli?.08:.12)){const z=RI(40,110);d.hazine-=z;d.huzur-=3;G.bayrak.akin=(G.bayrak.akin||0)+1;G.bayrak.akinAy=G.ay;rapor.push(`Thornwick akıncıları ${th.bagli?'Dunmere sınırını':'kuzey köylerini'} yağmaladı (−${z} altın).`);if(th.bagli)ilerle('dunmere',1)}
  else if(!savasta('draskar')&&R()<.05){const z=RI(30,90);d.hazine-=z;G.bayrak.akinAy=G.ay;rapor.push(`Draskar gemileri doğu kıyısına çıktı (−${z} altın).`);ilerle('dunmere',1)}
  // Saltmere: borç çok büyürse ambargo
  if(d.borc>1400&&R()<.15&&!(G.bayrak.ambargo>G.ay)){G.bayrak.ambargo=G.ay+6;G.komsu.saltmere.iliski-=20;ilerle('saltmere',8);rapor.push('Saltmere borç yüzünden limanlarını Taç tüccarlarına kapattı (6 ay gelir −120).')}
  // Taç'a bağlı hanelerin sadakati
  for(const [k,h] of Object.entries(G.haneler)){h.sadakat=kis(h.sadakat+(HANELER[k].sadakat-h.sadakat)*.02+(d.huzur<35?-1:0),0,100);h.destek=kis(h.destek*.99,0,100)}
  for(const p of Object.values(G.kisi))if(p.taraf&&p.tarafAy<G.ay)p.taraf=null;
  krallikAyi(rapor);
}

/* yapay zekâ konsey üyeleri: komplo, sır toplama, ölüm, emeklilik */
function yzAyi(rapor){const b=G.ben;
  for(const p of Object.values(G.kisi)){if(!p.sag)continue;
    if(G.ay%12===11)p.yas++;
    // ölüm
    const risk=p.yas>60?(p.yas-60)*.0015:.0004;
    if(R()<risk){oldur(p,`${p.ad} ${p.yas} yaşında hastalıktan öldü.`,rapor);continue}
    if(!p.koltuk)continue;
    // oyuncuya karşı sır toplama
    if((p.rakip==='ben'||p.iliski<-25||p.kin>25)&&R()<.06+b.suphe/400+p.zeka/1500){p.sirOyuncu++;if(b.koltuk==='gozcu'||R()<.25)rapor.push(`Kulağına bir fısıltı geldi: ${p.ad} senin hakkında bilgi topluyor.`)}
    // kendi aralarında: rakibin sırrını öğrenme
    if(p.hirs>60&&R()<.03&&p.rakip&&p.rakip!=='ben'&&G.kisi[p.rakip]&&G.kisi[p.rakip].koltuk){/* bir sonraki gündemde suçlama getirebilir: yzSecenek kişi hedefini zaten dener */}
  }
  // Mühürdar yaşlıysa emekli olabilir
  const mh=G.koltuk.muhurdar;
  if(mh&&mh!=='ben'&&G.kisi[mh].yas>=62&&R()<.03){const p=G.kisi[mh];p.koltuk=null;G.koltuk.muhurdar=null;rapor.push(`${p.ad} yaşlılığını gerekçe gösterip Mühürdarlıktan çekildi.`);gunluk(`${p.ad} Mühürdarlıktan çekildi.`);atama('muhurdar')}
}
function oldur(p,neden,rapor){p.sag=false;gunluk(neden);rapor&&rapor.push(neden);
  if(p.koltuk){const k=p.koltuk;p.koltuk=null;G.koltuk[k]=null;atama(k)}
  G.ben.sirlar=G.ben.sirlar.filter(s=>s.kim!==p.id);
  for(const q of Object.values(G.kisi))if(q.rakip===p.id)q.rakip=null}
