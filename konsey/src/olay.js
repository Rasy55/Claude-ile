/* =============== olaylar: ay sonunda en çok 2 isteğe bağlı pencere =============== */
const rkisi=f=>{const a=konseyKisileri().filter(f||(()=>true));return a.length?pick(a):null};
const son=(id,n)=>(G.bayrak['o_'+id]??-99)+n<=G.ay;

const OLAY=[
  /* zorunlu */
  {id:'sorusturma',zorunlu:1,w:()=>G.ben.suphe>=60&&son('sorusturma',5),run:()=>{const s=G.koltuk.gozcu==='ben'?G.koltuk.kadi:G.koltuk.gozcu;const p=G.kisi[s];
    return{b:'Soruşturma',i:'magnifying-glass',m:`${p?p.ad:'Saray muhafızları'} hakkında soruşturma açtı. Kâtiplerin sorgulanıyor, mektupların okunuyor.`,s:[
      {t:'Rüşvetle kapat (120 altın)',d:'Şüphe −22.',ok:()=>G.ben.altin>=120,f:()=>{ekle('altin',-120);ekle('suphe',-22);if(p)p.acgoz>60?iliski(p.id,5):ekle('suphe',4);return'Dosya bir gecede kayboldu.'}},
      {t:'Bir günah keçisi bul',d:'Şüphe −25; suçu bir konsey üyesinin adamlarına yıkarsın. O üye bunu öğrenebilir.',f:()=>{const q=rkisi(x=>x.id!==(p&&p.id));ekle('suphe',-25);if(q&&R()<.5){iliski(q.id,-30);q.kin+=30;return`${q.ad} suçun kendi adamlarına yıkıldığını öğrendi. Bunu unutmayacak.`}return'Bir kâtip zindana atıldı; senin adın geçmedi.'}},
      {t:'İnkâr et',d:'Yarı yarıya: ya temize çıkarsın ya da şüphe büyür.',f:()=>{if(R()<.5){ekle('suphe',-12);ekle('sohret',2);return'Kanıt bulunamadı. Şüphe −12.'}ekle('suphe',10);return'İnkârın kimseyi ikna etmedi. Şüphe +10.'}}]}}},
  {id:'soz',zorunlu:1,w:()=>G.ben.sozler.some(s=>s.ay<=G.ay&&G.kisi[s.kim]&&G.kisi[s.kim].sag),run:()=>{const s=G.ben.sozler.find(s=>s.ay<=G.ay&&G.kisi[s.kim].sag);G.ben.sozler=G.ben.sozler.filter(x=>x!==s);const p=G.kisi[s.kim];
    return{b:'Söz zamanı',i:'shaking-hands',m:`${p.ad} sana verdiğin sözü hatırlatıyor. Karşılığında kâhyasına bir “borç” ödenmesini istiyor.`,s:[
      {t:'Sözünü tut (80 altın)',d:'İlişki +10.',ok:()=>G.ben.altin>=80,f:()=>{ekle('altin',-80);iliski(p.id,10);return`${p.ad} memnun.`}},
      {t:'Sözünden dön',d:'İlişki −30, kin, şöhret −3.',f:()=>{iliski(p.id,-30);p.kin+=20;ekle('sohret',-3);return`${p.ad} sözünü tutmadığını herkese anlatıyor.`}}]}}},
  /* isteğe bağlı */
  {id:'kralHasta',w:()=>G.kral.saglik<45&&son('kralHasta',8)?3:0,run:()=>({b:'Kral yatağa düştü',i:'heart-plus',m:`${G.kral.ad} günlerdir ateşler içinde. Saray koridorlarında herkes kimin yanında duracağını hesaplıyor.`,s:[
      {t:'Saltmere\'den hekim getirt (150 altın)',d:'Kralın sağlığı +15, kralın gözü +8.',ok:()=>G.ben.altin>=150,f:()=>{ekle('altin',-150);G.kral.saglik=kis(G.kral.saglik+15,0,100);ekle('goz',8);return'Yabancı hekim kralı ayağa kaldırdı; kral bunu kimin yaptığını biliyor.'}},
      {t:'Varisi ziyaret et',d:'Sıradaki varisle ilişki +15.',ok:()=>!!varis(),f:()=>{const v=varis();v.iliski=kis(v.iliski+15,-100,100);if(R()<.3){ekle('goz',-5);return`${v.ad} seni sıcak karşıladı; ama kral bunu duydu (kralın gözü −5).`}return`${v.ad} seni sıcak karşıladı.`}},
      {t:'Dua et ve bekle',d:'Hiçbir şey yapma.',f:()=>'Saray sessizce bekliyor.'}]})},
  {id:'zehir',w:()=>G.varisler.filter(v=>v.sag).length>=2&&son('zehir',30)&&G.ay>10?.6:0,run:()=>{const v=varis();
    return{b:'Gölgedeki teklif',i:'poison-bottle',m:`Adını vermeyen bir adam, ${v.ad}'in “yakında hastalanabileceğini” fısıldıyor. Bedeli 150 altın ve bir daha onu görmeyeceksin.`,s:[
      {t:'Kabul et (150 altın)',d:`${v.ad} ölür. Şüphe +30; ortaya çıkarsa sonun olur.`,ok:()=>G.ben.altin>=150,f:()=>{ekle('altin',-150);v.sag=false;ekle('suphe',30);gunluk(`${v.ad} ani bir hastalıktan öldü.`);return`İki hafta sonra ${v.ad} ani bir hastalıktan öldü. Saray yasta.`}},
      {t:'Muhafızlara teslim et',d:'Kralın gözü +10, şöhret +4.',f:()=>{ekle('goz',10);ekle('sohret',4);return'Adam yakalandı. Kral sadakatini övdü.'}},
      {t:'Kapıyı göster',d:'Kimse bir şey öğrenmez.',f:()=>'Adam karanlığa karıştı.'}]}}},
  {id:'sinir',w:()=>!savasta('carrow')?1.2:0,run:()=>({b:'Güney sınırında kan',i:'crossed-swords',m:'Carrow sınır muhafızları bir Valdren köyünü yaktı. Konseydeki savaş yanlıları misilleme istiyor.',s:[
      {t:'Misilleme iste',d:'Carrow ile ilişki −15; savaş yanlıları seni sever.',f:()=>{G.komsu.carrow.iliski-=15;for(const p of konseyKisileri())if(p.hizip==='savas')iliski(p.id,6);ekle('sohret',2);return'Sınır kaleleri alarmda; savaş yanlıları seni alkışlıyor.'}},
      {t:'Sükûnet çağrısı yap',d:'Carrow ilişki +6; barış yanlıları seni sever.',f:()=>{G.komsu.carrow.iliski+=6;for(const p of konseyKisileri()){if(p.hizip==='baris')iliski(p.id,6);if(p.hizip==='savas')iliski(p.id,-4)}return'Elçiler yola çıktı; kılıçlar kınında kaldı.'}},
      {t:'Tazminat iste',d:'Yarı yarıya: 120 altın ya da ilişki −10.',f:()=>{if(R()<.5){G.diyar.hazine+=120;return'Carrow 120 altın tazminat ödedi.'}G.komsu.carrow.iliski-=10;return'Carrow elçiyi kovdu.'}}]})},
  {id:'kitlik',w:()=>MEVSIM(G.ay)==='Kış'&&son('kitlik',10)?1.2:0,run:()=>({b:'Kış kıtlığı',i:'wheat',m:'Ambarlar boşalıyor; ekmeğin fiyatı iki katına çıktı.',s:[
      {t:'Kraliyet ambarlarını aç',d:'Hazine −200, huzur +8.',f:()=>{G.diyar.hazine-=200;G.diyar.huzur+=8;ekle('sohret',2);return'Ekmek kuyrukları kısaldı.'}},
      {t:'Pell hanesinden tahıl iste',d:'Pell desteği −10, huzur +5.',f:()=>{G.haneler.pell.destek=kis(G.haneler.pell.destek-10,0,100);G.diyar.huzur+=5;return'Pell ambarları gönülsüzce açıldı.'}},
      {t:'Bekle',d:'Huzur −8.',f:()=>{G.diyar.huzur-=8;return'Kış uzun ve sessiz geçti; mezarlıklar doldu.'}}]})},
  {id:'dugun',w:()=>konseyKisileri().length?1:0,run:()=>{const p=rkisi();const h=G.haneler[p.hane];
    return{b:'Düğün daveti',i:'ring',m:`${p.ad} hanesinde bir düğün var; bütün saray davetli.`,s:[
      {t:'Değerli bir armağanla git (60 altın)',d:`${p.ad} ile ilişki +15, ${h.ad} hanesinin desteği +8.`,ok:()=>G.ben.altin>=60,f:()=>{ekle('altin',-60);iliski(p.id,15);h.destek=kis(h.destek+8,0,100);return'Armağanın günlerce konuşuldu.'}},
      {t:'Git, ama eli boş',d:'İlişki +4.',f:()=>{iliski(p.id,4);return'Şarap güzeldi.'}},
      {t:'Gitme',d:'İlişki −6.',f:()=>{iliski(p.id,-6);return`${p.ad} yokluğunu fark etti.`}}]}}},
  {id:'muhbir',w:()=>konseyKisileri().some(p=>p.sirAday.length)&&son('muhbir',6)?1:0,run:()=>{const p=rkisi(x=>x.sirAday.length);
    return{b:'Muhbir',i:'hooded-figure',m:`Bir uşak, ${p.ad} hakkında satacak bir şeyi olduğunu söylüyor.`,s:[
      {t:'Satın al (80 altın)',d:'Bir sır kazanırsın.',ok:()=>G.ben.altin>=80,f:()=>{if(!p.sirAday.length)return'Uşak gelmedi; anlaşılan sırrı başkasına satmış.';ekle('altin',-80);const tur=p.sirAday.splice(0,1)[0];G.ben.sirlar.push({kim:p.id,tur});return`Sır: ${p.ad} ${SIR[tur].d}.`}},
      {t:'Uşağı efendisine bildir',d:`${p.ad} ile ilişki +12.`,f:()=>{iliski(p.id,12);return`${p.ad} sana borçlu.`}},
      {t:'Kov',d:'',f:()=>'Uşak bir daha görünmedi.'}]}}},
  {id:'varrowTeklif',w:()=>G.kisi.cedric&&G.kisi.cedric.sag&&!G.bayrak.varrowIttifak&&son('varrowTeklif',24)&&G.ay>5?.8:0,run:()=>{const c=G.kisi.cedric;
    return{b:'Bir kuzgunun mektubu',i:'raven',m:`${c.ad} gizlice buluşmak istiyor: “Bu hanedan yorgun. Varrow kanı tahta döndüğünde yanımda duranlar unutulmaz.”`,s:[
      {t:'Gizli ittifak kur',d:'Cedric ilişki +30, Varrow desteği +20, şüphe +10.',f:()=>{G.bayrak.varrowIttifak=1;iliski('cedric',30);c.kin=0;G.haneler.varrow.destek=kis(G.haneler.varrow.destek+20,0,100);ekle('suphe',10);return'Kuzgun mühürlü bir yüzükle döndü.'}},
      {t:'Krala ihbar et',d:'Kralın gözü +10; Cedric sana kin besler.',f:()=>{ekle('goz',10);c.kin+=40;iliski('cedric',-40);G.haneler.varrow.sadakat-=10;return'Kral Varrow\'ları gözetim altına aldırdı.'}},
      {t:'Mektubu yak',d:'Cedric ilişki −10.',f:()=>{iliski('cedric',-10);return'Kül olan mektup kimseye bir şey anlatmadı.'}}]}}},
  {id:'isyanci',w:()=>G.diyar.huzur<32&&son('isyanci',4)?3:0,run:()=>({b:'Highmarch sokaklarında öfke',i:'pitchfork',m:'Ekmek ve vergi yüzünden kalabalıklar sarayın önünde toplandı.',s:[
      {t:'Muhafızları gönder',d:'Huzur +5, şöhret −5.',f:()=>{G.diyar.huzur+=5;ekle('sohret',-5);return'Meydan dağıtıldı; kan döküldü.'}},
      {t:'Kalabalığa konuş',d:'Şöhret 40 ve üstüyse huzur +10; değilse yuhalanırsın.',f:()=>{if(G.ben.sohret>=40){G.diyar.huzur+=10;ekle('sohret',4);return'Kalabalık seni dinledi ve dağıldı.'}ekle('sohret',-3);return'Taşlar ve yuhalarla karşılandın.'}},
      {t:'Kendi kesenden ekmek dağıt (80 altın)',d:'Huzur +6, şöhret +6.',ok:()=>G.ben.altin>=80,f:()=>{ekle('altin',-80);G.diyar.huzur+=6;ekle('sohret',6);return'Adın fırınların önünde anılıyor.'}}]})},
  {id:'maud',w:()=>G.varisler.some(v=>v.id==='maud'&&v.sag)&&son('maud',14)?.9:0,run:()=>{const v=G.varisler.find(v=>v.id==='maud');
    return{b:'Prensesin sorusu',i:'open-book',m:'Prenses Maud konseyin nasıl işlediğini senden öğrenmek istiyor.',s:[
      {t:'Ona her şeyi öğret',d:'Maud ile ilişki +18.',f:()=>{v.iliski=kis(v.iliski+18,-100,100);return'Maud hızlı öğreniyor; seni hocası sayıyor.'}},
      {t:'Babasına danışmasını öğütle',d:'Kralın gözü +4.',f:()=>{ekle('goz',4);return'Kral kızının sana danıştığını duyup memnun oldu.'}},
      {t:'Kibarca uzak dur',d:'',f:()=>'Prenses başka bir hoca buldu.'}]}}},
  {id:'edmund',w:()=>G.savaslar.length&&G.varisler.some(v=>v.id==='edmund'&&v.sag)&&son('edmund',12)?1.5:0,run:()=>{const v=G.varisler.find(v=>v.id==='edmund');const w=G.savaslar[0];
    return{b:'Prensin hevesi',i:'mounted-knight',m:`Prens Edmund ${G.komsu[w.dusman].k} cephesine gitmek, şövalyelerin başında savaşmak istiyor.`,s:[
      {t:'Destekle',d:'Edmund ilişki +15. Cephe +10; ama prens ölebilir.',f:()=>{v.iliski=kis(v.iliski+15,-100,100);w.cephe=kis(w.cephe+10,-100,100);if(R()<.18){v.sag=false;gunluk('Prens Edmund cephede öldü.');return'Prens Edmund bir hücumda düştü. Saray yasa boğuldu.'}return'Prens şanla döndü; askerler adını haykırıyor.'}},
      {t:'Karşı çık',d:'Edmund ilişki −15, kralın gözü +3.',f:()=>{v.iliski=kis(v.iliski-15,-100,100);ekle('goz',3);return'Prens öfkeyle odasına kapandı.'}}]}}},
  {id:'turnuva',w:()=>MEVSIM(G.ay)==='Yaz'&&son('turnuva',12)?1.2:0,run:()=>({b:'Yaz turnuvası',i:'trophy',m:'Highmarch\'ta büyük turnuva. Haneler sancaklarını açtı.',s:[
      {t:'Turnuvanın masrafını üstlen (100 altın)',d:'Şöhret +8, bütün hanelerin desteği +3.',ok:()=>G.ben.altin>=100,f:()=>{ekle('altin',-100);ekle('sohret',8);for(const h of Object.values(G.haneler))h.destek=kis(h.destek+3,0,100);return'Turnuva senin adınla anıldı.'}},
      {t:'Hanenin şampiyonunu yarıştır',d:'Kazanırsan şöhret +10; kaybedersen −3.',f:()=>{if(R()<.4){ekle('sohret',10);return`${G.ben.hane} şampiyonu turnuvayı kazandı!`}ekle('sohret',-3);return'Şampiyonun ilk turda attan düştü.'}},
      {t:'Tribünden izle',d:'',f:()=>'Güzel bir gündü.'}]})},
  {id:'mektup',w:()=>konseyKisileri().some(p=>p.sirAday.length)&&son('mektup',18)?.6:0,run:()=>{const p=rkisi(x=>x.sirAday.length);
    return{b:'Düşürülmüş mektup',i:'scroll-unfurled',m:`Koridorda mühürlü bir mektup buldun. Mühür ${p.ad}'in.`,s:[
      {t:'Aç ve oku',d:'Bir sır kazanırsın; şüphe +4.',f:()=>{if(!p.sirAday.length)return'Mektupta bilmediğin bir şey yoktu.';const tur=p.sirAday.splice(0,1)[0];G.ben.sirlar.push({kim:p.id,tur});ekle('suphe',4);return`Sır: ${p.ad} ${SIR[tur].d}.`}},
      {t:'Sahibine geri ver',d:'İlişki +10.',f:()=>{iliski(p.id,10);return`${p.ad} dürüstlüğünü takdir etti.`}}]}}},
  {id:'elci',w:()=>son('elci',20)&&G.ay>3?.7:0,run:()=>({b:'Saltmere elçisi',i:'anchor',m:'Saltmere\'li bir bankacı sana şahsen 200 altın borç önermeye geldi. Faizi yüksek, ama sorusu az.',s:[
      {t:'Kabul et',d:'+200 altın; 10 ay sonra 260 altın ödenir.',f:()=>{ekle('altin',200);G.bayrak.ozelBorc={ay:G.ay+10,tutar:260};return'Kesene ağır bir kese girdi.'}},
      {t:'Reddet',d:'',f:()=>'Bankacı eğilip çıktı.'}]})},
  {id:'borcOde',zorunlu:1,w:()=>G.bayrak.ozelBorc&&G.bayrak.ozelBorc.ay<=G.ay,run:()=>{const o=G.bayrak.ozelBorc;G.bayrak.ozelBorc=null;
    return{b:'Bankacı kapıda',i:'two-coins',m:`Saltmere\'li bankacı ${o.tutar} altınını istiyor.`,s:[
      {t:`Öde (${o.tutar} altın)`,d:'',ok:()=>G.ben.altin>=o.tutar,f:()=>{ekle('altin',-o.tutar);return'Borç kapandı.'}},
      {t:'Ödeyemiyorum',d:'Şöhret −8, şüphe +10; Saltmere ilişkisi −10.',f:()=>{ekle('sohret',-8);ekle('suphe',10);G.komsu.saltmere.iliski-=10;return'Bankacı borcunu bütün saraya duyurdu.'}}]}}}
];

/* ay sonunda gösterilecek olayları seç */
function olaySec(){const out=[];
  for(const o of OLAY)if(o.zorunlu&&o.w())out.push(o);
  let n=0;const maks=2;
  while(n<maks){if(R()>(n===0?.6:.25))break;
    const ad=OLAY.filter(o=>!o.zorunlu&&!out.includes(o)).map(o=>[o,o.w()||0]).filter(x=>x[1]>0);
    const top=ad.reduce((s,x)=>s+x[1],0);if(!top)break;let r=R()*top,sec=null;for(const [o,w] of ad){r-=w;if(r<=0){sec=o;break}}
    if(!sec)sec=ad[ad.length-1][0];out.push(sec);n++}
  return out.map(o=>{G.bayrak['o_'+o.id]=G.ay;return{...o.run(),id:o.id}})}
