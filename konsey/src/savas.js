/* =============== savaş (konseyden yönetilir), komşular, yapay zekâ üyeler =============== */
function savasBaslat(k,kim){const kom=G.komsu[k];
  const cmd=G.koltuk.serdar;
  G.savaslar.push({dusman:k,cephe:0,strat:'savun',odenek:1,komutan:cmd,ay:0,kim});
  kom.iliski=Math.min(kom.iliski,-60);
  gunluk(kim==='biz'?`Valdren, ${kom.k}'a savaş ilan etti.`:`${kom.ad} Valdren'e savaş ilan etti!`)}
const komutanYetenek=id=>id==='ben'?50+Math.min(30,G.ben.orduSad/2):G.kisi[id]?G.kisi[id].zeka*.5+(G.kisi[id].hizip==='savas'?20:0):30;

function savasAyi(rapor){const d=G.diyar;
  for(const w of [...G.savaslar]){const kom=G.komsu[w.dusman];w.ay++;
    if(!w.komutan||(w.komutan!=='ben'&&!(G.kisi[w.komutan]&&G.kisi[w.komutan].sag)))w.komutan=G.koltuk.serdar;
    const yet=komutanYetenek(w.komutan);
    const biz=d.ordu*(0.8+yet/250)*[0.75,1,1.2][w.odenek]*(w.strat==='savun'?1+d.kale*.08:1);
    const onlar=kom.ordu*(0.85+R()*.3);
    let fark=(biz/onlar-1)*38+(R()-.5)*18;
    let kayipBiz=.03,kayipOnlar=.03;
    if(w.strat==='savun'){fark=fark>0?fark*.45:fark*.5;kayipBiz=.015;kayipOnlar=.02}
    if(w.strat==='akin'){fark*=.5;const g=Math.round(20+R()*50);d.hazine+=g;kayipBiz=.025}
    if(w.strat==='meydan'){fark*=1.8;kayipBiz=.06;kayipOnlar=.07}
    if(w.strat==='kusatma'){if(w.cephe>30)fark=Math.abs(fark)*1.3+6;else{fark-=6;kayipBiz=.05}}
    w.cephe=kis(w.cephe+fark,-100,100);
    d.ordu=Math.max(5,d.ordu*(1-kayipBiz*(fark<0?1.4:1)));kom.ordu=Math.max(5,kom.ordu*(1-kayipOnlar*(fark>0?1.4:1)));
    if(w.ay%3===0||Math.abs(fark)>20)rapor.push(`${kom.k} cephesi: ${fark>=0?'ilerledik':'geriledik'} (${w.cephe>0?'+':''}${Math.round(w.cephe)}).`);
    if(w.cephe>=100)savasBitir(w,true,rapor);
    else if(w.cephe<=-100)savasBitir(w,false,rapor);
  }
}
function savasBitir(w,zafer,rapor){const kom=G.komsu[w.dusman],d=G.diyar,b=G.ben;
  G.savaslar=G.savaslar.filter(x=>x!==w);
  if(zafer){const g=200+Math.round(kom.ordu*2);d.hazine+=g;d.huzur+=8;kom.ordu*=.7;kom.iliski=-40;
    const pay=b.koltuk==='serdar'||w.komutan==='ben';ekle('sohret',pay?14:5);ekle('goz',pay?10:3);if(pay)b.orduSad=Math.min(100,b.orduSad+15);
    if(w.komutan&&w.komutan!=='ben'&&G.kisi[w.komutan])G.kisi[w.komutan].hirs+=5;
    rapor.push(`🏆 ${kom.ad} karşısında zafer! Ganimet: ${f0(g)} altın.`);gunluk(`${kom.ad} karşısında zafer kazanıldı.`)}
  else{const kayip=250+Math.round(kom.ordu*2);d.hazine-=kayip;d.huzur-=14;kom.iliski=-30;
    if(b.koltuk==='serdar'||w.komutan==='ben'){ekle('goz',-12);ekle('sohret',-8)}
    rapor.push(`☠ ${kom.ad} karşısında yenilgi. Tazminat ve toprak kaybı: ${f0(kayip)} altın, huzur −14.`);gunluk(`${kom.ad} karşısında yenilgi.`);
    if(w.dusman==='carrow'&&d.ordu<25){G.bayrak.baskentDustu=1}}
}
function barisYap(k){const w=savasta(k);if(!w)return;const d=G.diyar,kom=G.komsu[k];
  G.savaslar=G.savaslar.filter(x=>x!==w);
  if(w.cephe>=20){const g=Math.round(w.cephe*4);d.hazine+=g;gunluk(`${kom.k} ile barış: ${f0(g)} altın tazminat aldık.`)}
  else if(w.cephe<=-20){const g=Math.round(-w.cephe*4);d.hazine-=g;d.huzur-=4;gunluk(`${kom.k} ile barış: ${f0(g)} altın tazminat ödedik.`)}
  else gunluk(`${kom.k} ile beyaz barış.`);
  kom.iliski=-10}

function komsuAyi(rapor){const d=G.diyar;
  for(const [k,kom] of Object.entries(G.komsu)){
    kom.ordu+=((KOMSU[k]||kom).ordu-kom.ordu)*.03;
    kom.iliski=kis(kom.iliski+(R()-.55)*3,-100,100);
    // savaş ilanı
    if(!savasta(k)&&k!=='saltmere'&&G.savaslar.length<2&&kom.iliski<-55&&kom.ordu>d.ordu*(1+d.kale*.1)&&R()<.12){savasBaslat(k,'onlar');rapor.push(`⚔ ${kom.ad} savaş ilan etti!`)}
  }
  // kuzey akınları
  if(!d.haraç&&!savasta('thornwick')&&R()<.1){const z=RI(40,110);d.hazine-=z;d.huzur-=3;G.bayrak.akin=(G.bayrak.akin||0)+1;G.bayrak.akinAy=G.ay;rapor.push(`Thornwick akıncıları kuzey köylerini yağmaladı (−${z} altın).`)}
  // Saltmere: borç çok büyürse ambargo
  if(d.borc>1400&&R()<.15&&!(G.bayrak.ambargo>G.ay)){G.bayrak.ambargo=G.ay+6;G.komsu.saltmere.iliski-=20;rapor.push('Saltmere borç yüzünden limanlarını Valdren tüccarlarına kapattı (6 ay gelir −120).')}
  // hane sadakati ve isyan
  for(const [k,h] of Object.entries(G.haneler)){h.sadakat=kis(h.sadakat+(HANELER[k].sadakat-h.sadakat)*.02+(d.huzur<35?-1:0),0,100);h.destek=kis(h.destek*.99,0,100)}
  if(G.haneler.varrow.sadakat<15&&!G.bayrak.isyan&&R()<.2){G.bayrak.isyan=1;G.komsu.varrow_isyan={ad:'Varrow isyancıları',k:'Varrow isyancıları',i:'raven',r:'#9a5ad0',ordu:45+G.haneler.varrow.asker*.6,iliski:-100,d:'Tahtı isteyen Varrow hanesi ve yandaşları.'};savasBaslat('varrow_isyan','onlar');rapor.push('⚔ Varrow hanesi ayaklandı!')}
  if(G.bayrak.isyan&&!savasta('varrow_isyan')&&G.komsu.varrow_isyan){delete G.komsu.varrow_isyan;G.haneler.varrow.sadakat=40}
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
