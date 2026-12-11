/* =============== eylemler: ayda 3 eylem puanı (Mühürdar 4) =============== */
const konseyKisileri=()=>uyeler().filter(id=>id!=='ben').map(id=>G.kisi[id]);
const sirAvSans=p=>kis(.36+(G.ben.koltuk==='gozcu'?.32:0)+((G.ben.ozellik||[]).includes('kurnaz')?.08:0)+(G.bayrak.ag>G.ay?.15:0)-(p.zeka-50)/200,.15,.85);

const EYLEM={
  gorus:{ad:'Görüş',i:'conversation',hedef:'kisi',d:'Bir konsey üyesiyle baş başa konuş. İlişki artar.',
    yap:p=>{const v=RI(6,12)+(p.hizip===G.bayrak.hizipim?4:0)+(benMuhurdar()?3:0);iliski(p.id,v);return`${p.ad} ile uzun bir sohbet. İlişki +${v}.`}},
  hediye:{ad:'Hediye',i:'gift-of-knowledge',hedef:'kisi',d:'Pahalı bir armağan: 60 altın. Açgözlüler daha çok sever.',uygun:()=>G.ben.altin>=60,
    yap:p=>{ekle('altin',-60);const v=Math.round(10+p.acgoz/5);iliski(p.id,v);p.kin=Math.max(0,p.kin-8);return`${p.ad} armağanını kabul etti. İlişki +${v}.`}},
  sirAra:{ad:'Sır ara',i:'spy',hedef:'kisi',d:'Birinin geçmişini kurcala. Başarırsan elinde bir sır olur; yakalanırsan şüphe artar. Gece yakalanma olasılığı daha düşüktür.',
    sans:p=>sirAvSans(p),uygun:p=>!p||p.sirAday.length>0,
    yap:p=>{if(!p.sirAday.length)return`${p.ad} hakkında bulunacak bir şey kalmadı.`;
      if(R()<sirAvSans(p)){const tur=p.sirAday.splice(RI(0,p.sirAday.length-1),1)[0];G.ben.sirlar.push({kim:p.id,tur});return`Bir sır buldun: ${p.ad} ${sirD(p.id,tur)}.`}
      const yak=R()<(G.gece?.2:.35);if(yak){ekle('suphe',8);iliski(p.id,-12);p.kin+=10;return`İzlerin fark edildi. ${p.ad} birinin onu araştırdığını biliyor. Şüphe +8.`}
      return`${p.ad} hakkında işe yarar bir şey bulamadın.`}},
  kral:{ad:'Kralla görüş',i:'throne-king',d:'Kralın huzuruna çık, öğüt ver. Kralın gözü artar.',
    yap:()=>{const v=Math.max(1,Math.round((RI(4,8)+(benMuhurdar()?3:0)+(G.kral.iliski>40?2:0))*(1-G.ben.goz/130)));ekle('goz',v);iliski('kral',3);return`${G.kral.ad} seni dinledi. Kralın gözü +${v}.`}},
  halk:{ad:'Halkın arasına çık',i:'public-speaker',d:'Pazarda sadaka dağıt, meydanda konuş: 40 altın. Şöhret artar.',uygun:()=>G.ben.altin>=40,
    yap:()=>{ekle('altin',-40);const v=RI(4,8);ekle('sohret',v);return`Highmarch halkı adını anıyor. Şöhret +${v}.`}},
  hane:{ad:'Bir haneyle yazış',i:'quill-ink',hedef:'hane',d:'Büyük hanelerden birinin reisine mektup yaz. Hanenin sana desteği artar.',
    yap:h=>{const v=RI(6,12);h.destek=kis(h.destek+v,0,100);return`${h.ad} hanesi mektubuna sıcak karşılık verdi. Destek +${v}.`}},
  varisDestek:{ad:'Bir varisi destekle',i:'crown',hedef:'varis',d:'Bir varisin yanında olduğunu ona bildir. O tahta çıkarsa bunu unutmaz.',
    yap:v=>{G.ben.destek=v.id;v.iliski=kis(v.iliski+15,-100,100);return`${v.ad} artık senin desteğine güveniyor. İlişki +15.`}},
  krallik:{ad:'Krallıkla görüş',i:'scroll-quill',hedef:'krallik',d:'Bağlı bir krallığın hükümdarına elçi gönder: hizmetine gir, teklifini ihbar et ya da onu Taç\'a bağlılığa çağır.'},
  // koltuğa özgü
  denetim:{ad:'Hesap denetimi',i:'scroll-unfurled',koltuk:'hazinedar',d:'Defterleri incele: kayıp parayı bul, belki birinin zimmetini.',
    yap:()=>{const g=RI(60,160);G.diyar.hazine+=g;ekle('goz',2);const ac=konseyKisileri().filter(p=>p.sirAday.includes('zimmet'));
      if(ac.length&&R()<.45){const p=pick(ac);p.sirAday=p.sirAday.filter(x=>x!=='zimmet');G.ben.sirlar.push({kim:p.id,tur:'zimmet'});return`Hazineye ${g} altın geri kazandırdın. Defterlerde bir iz de var: ${p.ad} zimmete para geçirmiş.`}
      return`Hazineye ${g} altın geri kazandırdın. Kralın gözü +2.`}},
  zimmet:{ad:'Zimmete geçir',i:'two-coins',koltuk:'hazinedar',d:'Hazineden kendi kesene 120 altın. Şüphe artar.',
    yap:()=>{ekle('altin',120);G.diyar.hazine-=120;ekle('suphe',12);return'Kesen 120 altın ağırlaştı. Şüphe +12.'}},
  talim:{ad:'Ordu talimi',i:'crossed-swords',koltuk:'serdar',d:'Askerleri bizzat talim ettir. Ordunun sana sadakati artar, savaşta küçük üstünlük.',
    yap:()=>{G.ben.orduSad=Math.min(100,G.ben.orduSad+RI(6,10));G.diyar.ordu+=3;return`Askerler adını haykırıyor. Ordunun sadakati ${G.ben.orduSad}.`}},
  komuta:{ad:'Komutayı al',i:'mounted-knight',koltuk:'serdar',d:'Savaşta bir cephenin komutasını üstlen. Barışta sınır boyunca devriyeye çık: huzur +3, ordunun sadakati ve kralın gözü artar.',
    yap:()=>{const w=G.savaslar.find(w=>w.komutan!=='ben');if(w){w.komutan='ben';return`${G.komsu[w.dusman].k} cephesinin komutası artık sende.`}G.diyar.huzur=kis(G.diyar.huzur+3,0,100);G.ben.orduSad=Math.min(100,G.ben.orduSad+4);ekle('goz',2);return G.savaslar.length?'Cephelerin komutası zaten sende; sınır boylarını dolaştın. Huzur +3, kralın gözü +2.':'Sınır boylarında devriye: kaleler yoklandı, köylüler rahatladı. Huzur +3, kralın gözü +2.'}},
  odenek:{ad:'Ordu bütçesi',i:'money-stack',koltuk:'serdar',d:'Savaşta cephenin ödeneğini bir basamak artır (az → olağan → bol → az; bol ayda 140 altın). Barışta kışla giderlerini kıs: hazine +60, sana 20 altın pay, ordunun sadakati −4.',
    yap:()=>{const w=G.savaslar[0];if(!w){G.diyar.hazine+=60;ekle('altin',20);G.ben.orduSad=Math.max(0,G.ben.orduSad-4);return'Kışla giderleri kısıldı: hazine +60, kesenden 20 altın payın. Askerler homurdanıyor (sadakat −4).'}w.odenek=(w.odenek+1)%3;return`${G.komsu[w.dusman].k} cephesinin ödeneği: ${['az','olağan','bol'][w.odenek]} (hazineye ayda ${[0,60,140][w.odenek]} altın; ordu gücü ×${[0.75,1,1.2][w.odenek]}).`}},
  ag:{ad:'Casus ağı ör',i:'spider-web',koltuk:'gozcu',d:'Üç ay boyunca sır aramada başarı şansı artar.',
    yap:()=>{G.bayrak.ag=G.ay+3;return'Hizmetçiler, seyisler, saray aşçıları: artık hepsi senin kulağın.'}},
  yabanci:{ad:'Yabancı saraya casus',i:'hooded-assassin',koltuk:'gozcu',d:'Düşman sarayına göz yerleştir. Savaşta cephe +8; ilişki biraz bozulur.',
    yap:()=>{const w=G.savaslar[0];if(w){w.cephe=kis(w.cephe+8,-100,100);return`Düşmanın planları elinde: ${G.komsu[w.dusman].k} cephesi +8.`}const k=pick(['carrow','thornwick']);G.komsu[k].iliski-=3;ekle('goz',3);return`${G.komsu[k].k} sarayına bir göz yerleştirdin. Krala raporun ilgi gördü.`}},
  supheSil:{ad:'İzleri sil',i:'hidden',koltuk:'gozcu',d:'Hakkındaki söylentileri başka yöne çevir. Şüphe −15.',
    yap:()=>{ekle('suphe',-15);for(const p of Object.values(G.kisi))p.sirOyuncu=Math.max(0,p.sirOyuncu-1);return'Söylentiler artık başkasının adını fısıldıyor. Şüphe −15.'}},
  dava:{ad:'Dava hazırla',i:'scales',koltuk:'kadi',d:'Bir üyeye karşı kanıt topla: bir sonraki suçlama önergende oylar sana döner (sır gerekmez).',hedef:'kisi',
    yap:p=>{G.bayrak.dava=p.id;G.bayrak.davaAy=G.ay;iliski(p.id,-5);return`${p.ad} aleyhine dosya hazır. Bu ay suçlama önergesi verirsen kurul seni dinleyecek.`}},
  af:{ad:'Af ilan et',i:'dove',koltuk:'kadi',d:'Küçük suçluları affet. Şöhret ve huzur artar.',
    yap:()=>{ekle('sohret',5);G.diyar.huzur=kis(G.diyar.huzur+3,0,100);return'Zindanlar boşaldı, meydanda adın övgüyle anılıyor. Şöhret +5.'}},
  hukum:{ad:'Hane anlaşmazlığına hüküm',i:'gavel',koltuk:'kadi',hedef:'hane',d:'İki hane arasındaki toprak davasını birinin lehine bitir.',
    yap:h=>{h.destek=kis(h.destek+15,0,100);h.sadakat=kis(h.sadakat+5,0,100);const o=pick(Object.values(G.haneler).filter(x=>x!==h));o.destek=kis(o.destek-8,0,100);return`${h.ad} davayı kazandı ve sana minnettar (+15). ${o.ad} küstü (−8).`}},
  vaaz:{ad:'Vaaz ver',i:'holy-symbol',koltuk:'basrahip',d:'Büyük katedralde vaaz. Huzur ve inanç artar.',
    yap:()=>{G.diyar.huzur=kis(G.diyar.huzur+5,0,100);G.diyar.inanc=kis(G.diyar.inanc+4,0,100);ekle('sohret',2);return'Katedral doldu taştı. Huzur +5, inanç +4.'}},
  kutsama:{ad:'Kutsama',i:'candle-light',koltuk:'basrahip',d:'Kralı ve hanedanı halkın önünde kutsa.',
    yap:()=>{ekle('goz',6);iliski('kral',4);return'Kral kutsamandan memnun. Kralın gözü +6.'}},
  aforoz:{ad:'Aforoz tehdidi',i:'skull-crossed-bones',koltuk:'basrahip',hedef:'kisi',d:'Bir üyeyi aforozla tehdit et: bu ayki bütün oylamalarda senin gibi oy verir. Kin doğurur.',
    yap:p=>{for(const m of G.gundem)m.sir[p.id]=99*yon(m);p.kin+=25;iliski(p.id,-15);ekle('suphe',4);return`${p.ad} bembeyaz kesildi. Bu ay senin dediğini oylayacak.`}},
  gundem:{ad:'Gündemden çek',i:'wax-seal',koltuk:'muhurdar',d:'Bir önergeyi bu ay oylamaya sunma.',uygun:()=>G.gundem.some(m=>m.oneren!=='ben'),
    yap:()=>{const m=G.gundem.find(m=>m.oneren!=='ben');G.gundem=G.gundem.filter(x=>x!==m);if(G.kisi[m.oneren])iliski(m.oneren,-8);return`“${onBaslik(m)}” gündemden çekildi.`}},
  mektup:{ad:'Kral adına mektup',i:'scroll-unfurled',koltuk:'muhurdar',d:'Kral adına Taç\'a en gevşek bağlı krallığa yaz: bağlılığı +8, hırsı −2.',uygun:()=>bagliler().some(x=>!savasta(x)),
    yap:()=>{const k=bagliler().filter(x=>!savasta(x)).sort((a,b)=>G.komsu[a].iliski-G.komsu[b].iliski)[0];const kr=G.komsu[k];kr.iliski=kis(kr.iliski+8,-100,100);if(kr.hirs!=='taht')ilerle(k,-2);return`${kr.huk.ad} mührünü öptü: ${ek(kr.k,'in')} Taç'a bağlılığı +8.`}}
};

function eylemler(){const k=G.ben.koltuk;return Object.entries(EYLEM).filter(([id,e])=>!e.koltuk||e.koltuk===k).map(([id,e])=>({id,...e}))}
function eylemYap(id,hedef){const e=EYLEM[id];if(!e||G.ben.ep<1||G.son)return null;
  let h=hedef;if(e.hedef==='kisi')h=G.kisi[hedef];if(e.hedef==='hane')h=G.haneler[hedef];if(e.hedef==='varis')h=G.varisler.find(v=>v.id===hedef);
  if(e.hedef&&!h)return null;if(e.uygun&&!e.uygun(h))return null;G.ben.ep--;
  const s=e.yap(h);gunluk(s);return s}

/* darbe: yalnız şartlar uygunsa */
function darbeSartlari(){const b=G.ben;const haneler=Object.values(G.haneler).filter(h=>h.destek>=55).length+KRALLIKLAR.filter(k=>G.komsu[k].sana>=55).length;
  return{sohret:b.sohret>=60,ordu:b.orduSad>=50||b.koltuk==='serdar'&&b.orduSad>=35,haneler:haneler>=2,altin:b.altin>=300,hn:haneler}}
function darbeSans(){const b=G.ben,s=darbeSartlari();return kis(.25+b.sohret/300+b.orduSad/250+s.hn*.07-G.kral.iliski/400-(G.diyar.huzur>70?.1:0),.05,.9)}
function darbe(){const s=darbeSartlari();if(!(s.sohret&&s.ordu&&s.haneler&&s.altin))return null;
  G.ben.altin-=300;const ok=R()<darbeSans();
  if(ok)G.son={tur:'tac',baslik:'Taç (darbe)',m:`Muhafızlar senin sancağını taşıdı, haneler kapılarını açtı. ${G.kral.ad} bir manastıra gönderildi. ${G.ben.ad} ${G.ben.hane} artık Yüce Kral.`};
  else G.son={tur:'idam',baslik:'Başarısız darbe',m:'Kapılar açılmadı. Sana güvendiğin haneler son anda geri çekildi; şafakta zincirler içindeydin.'};
  return ok}
