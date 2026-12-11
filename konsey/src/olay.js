/* =============== olaylar: ay sonunda en çok 2 isteğe bağlı pencere =============== */
const rkisi=f=>{const a=konseyKisileri().filter(f||(()=>true));return a.length?pick(a):null};
const elciAday=()=>bagliler().filter(k=>{const kr=G.komsu[k];return!kr.tamam&&!savasta(k)&&kr.sana>-25&&!(G.bayrak['ihbar_'+k]>G.ay-12)});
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
    return{b:'Gölgedeki teklif',i:'poison-bottle',m:`Adını vermeyen bir adam, ${ek(v.ad,'in')} “yakında hastalanabileceğini” fısıldıyor. Bedeli 150 altın ve bir daha onu görmeyeceksin.`,s:[
      {t:'Kabul et (150 altın)',d:`${v.ad} ölür. Şüphe +30; ortaya çıkarsa sonun olur.`,ok:()=>G.ben.altin>=150,f:()=>{ekle('altin',-150);v.sag=false;ekle('suphe',30);gunluk(`${v.ad} ani bir hastalıktan öldü.`);return`İki hafta sonra ${v.ad} ani bir hastalıktan öldü. Saray yasta.`}},
      {t:'Muhafızlara teslim et',d:'Kralın gözü +10, şöhret +4.',f:()=>{ekle('goz',10);ekle('sohret',4);return'Adam yakalandı. Kral sadakatini övdü.'}},
      {t:'Kapıyı göster',d:'Kimse bir şey öğrenmez.',f:()=>'Adam karanlığa karıştı.'}]}}},
  {id:'sinir',w:()=>!savasta('carrow')&&bagliMi('carrow')&&son('sinir',10)?1:0,run:()=>({b:'Nehir boyunda kan',i:'crossed-swords',m:'Carrow muhafızları Pell topraklarında bir köyü yaktı. Kral Leofric "sınır belirsizdi" diyor; konseydeki savaş yanlıları ceza istiyor.',s:[
      {t:'Ceza iste',d:'Carrow\'un Taç\'a bağlılığı −15, toprak hırsı −5; savaş yanlıları seni sever.',f:()=>{G.komsu.carrow.iliski-=15;ilerle('carrow',-5);for(const p of konseyKisileri())if(p.hizip==='savas')iliski(p.id,6);ekle('sohret',2);return'Sınır kaleleri alarmda; savaş yanlıları seni alkışlıyor.'}},
      {t:'Sükûnet çağrısı yap',d:'Carrow\'un bağlılığı +6; barış yanlıları seni sever.',f:()=>{G.komsu.carrow.iliski+=6;for(const p of konseyKisileri()){if(p.hizip==='baris')iliski(p.id,6);if(p.hizip==='savas')iliski(p.id,-4)}return'Elçiler yola çıktı; kılıçlar kınında kaldı.'}},
      {t:'Tazminat iste',d:'Yarı yarıya: 120 altın ya da Carrow bağlılığı −10.',f:()=>{if(R()<.5){G.diyar.hazine+=120;return'Carrow 120 altın tazminat ödedi.'}G.komsu.carrow.iliski-=10;return'Carrow elçiyi kovdu.'}}]})},
  {id:'kitlik',w:()=>MEVSIM(G.ay)==='Kış'&&son('kitlik',10)?1.2:0,run:()=>({b:'Kış kıtlığı',i:'wheat',m:'Ambarlar boşalıyor; ekmeğin fiyatı iki katına çıktı.',s:[
      {t:'Kraliyet ambarlarını aç',d:'Hazine −200, huzur +8.',f:()=>{G.diyar.hazine-=200;G.diyar.huzur+=8;ekle('sohret',2);return'Ekmek kuyrukları kısaldı.'}},
      {t:'Pell hanesinden tahıl iste',d:'Pell desteği −10, huzur +5.',f:()=>{G.haneler.pell.destek=kis(G.haneler.pell.destek-10,0,100);G.diyar.huzur+=5;return'Pell ambarları gönülsüzce açıldı.'}},
      {t:'Bekle',d:'Huzur −8.',f:()=>{G.diyar.huzur-=8;return'Kış uzun ve sessiz geçti; mezarlıklar doldu.'}}]})},
  {id:'dugun',w:()=>konseyKisileri().length&&son('dugun',9)?1:0,run:()=>{const p=rkisi();const h=G.haneler[p.hane]||{ad:G.komsu[p.hane].k,get destek(){return G.komsu[p.hane].sana},set destek(v){G.komsu[p.hane].sana=v}};
    return{b:'Düğün daveti',i:'ring',m:kez('dugun')>1?`Bu kez ${p.ad} hanesinin en küçük kızı evleniyor. Geçen düğünde kimin ne getirdiği hâlâ konuşuluyor.`:`${p.ad} hanesinde bir düğün var; bütün saray davetli.`,s:[
      {t:'Değerli bir armağanla git (60 altın)',d:`${p.ad} ile ilişki +15, ${h.ad} hanesinin desteği +8.`,ok:()=>G.ben.altin>=60,f:()=>{ekle('altin',-60);iliski(p.id,15);h.destek=kis(h.destek+8,0,100);return'Armağanın günlerce konuşuldu.'}},
      {t:'Git, ama eli boş',d:'İlişki +4.',f:()=>{iliski(p.id,4);return'Şarap güzeldi.'}},
      {t:'Gitme',d:'İlişki −6.',f:()=>{iliski(p.id,-6);return`${p.ad} yokluğunu fark etti.`}}]}}},
  {id:'muhbir',w:()=>konseyKisileri().some(p=>p.sirAday.length)&&son('muhbir',6)?1:0,run:()=>{const p=rkisi(x=>x.sirAday.length);
    return{b:'Muhbir',i:'hooded-figure',m:kez('muhbir')>1?`Geçen sefer sırrını sattığın uşak değil bu; ${ek(p.ad,'in')} kâhyası. Efendisinden alacağı varmış, karşılığında konuşmaya hazır.`:`Bir uşak, ${p.ad} hakkında satacak bir şeyi olduğunu söylüyor.`,s:[
      {t:'Satın al (80 altın)',d:'Bir sır kazanırsın.',ok:()=>G.ben.altin>=80,f:()=>{if(!p.sirAday.length)return'Uşak gelmedi; anlaşılan sırrı başkasına satmış.';ekle('altin',-80);const tur=p.sirAday.splice(0,1)[0];G.ben.sirlar.push({kim:p.id,tur});return`Sır: ${p.ad} ${sirD(p.id,tur)}.`}},
      {t:'Uşağı efendisine bildir',d:`${p.ad} ile ilişki +12.`,f:()=>{iliski(p.id,12);return`${p.ad} sana borçlu.`}},
      {t:'Kov',d:'',f:()=>'Uşak bir daha görünmedi.'}]}}},
  {id:'elciKrallik',w:()=>!G.hizmet&&son('elciKrallik',12)&&G.ay>2&&elciAday().length?1.3:0,run:()=>{const k=pick(elciAday()),kr=G.komsu[k],H=HIRS[kr.hirs];G.bayrak.elciK=k;
    return{b:`${kr.k} elçisi`,i:kr.i,m:`${ek(kr.huk.ad,'in')} elçisi kapında, kesesi ağır. “Efendimin bir hedefi var: ${H.d} Konseyde bir dost arıyor; dostlarını da unutmaz.”`,s:[
      {t:'Gizlice hizmetine gir',d:`Ayda ≈${f0(kr.servet*.5)} altın; istekleri olur. Şüphe +5; yakalanırsan ihanet sayılır.`,f:()=>hizmeteGir(k,'gizli')},
      {t:'Krala ihbar et',d:`Kralın gözü +6; ${ek(kr.k,'in')} hırsı geriler (−7). ${kr.huk.ad} sana kin duyar.`,f:()=>ihbarEt(k)},
      {t:'Kibarca reddet',d:'Kapı açık kalır; ilişki değişmez.',f:()=>'Elçi eğilip çıktı. Belki başka bir mevsim yine gelir.'}]}}},
  {id:'ifsa',zorunlu:1,w:()=>G.bayrak.ifsa&&G.hizmet&&G.hizmet.tur==='gizli',run:()=>{G.bayrak.ifsa=0;const h=G.hizmet,kr=G.komsu[h.k];const q=rkisi(x=>x.hane!==h.k);
    return{b:'Ele geçen mektup',i:'tied-scroll',m:`${q?q.ad:'Bir saray muhafızı'}, ${ek(kr.huk.ad,'a')} yazdığın bir mektubu kralın önüne koydu. Mühür senin.`,s:[
      {t:'Sahte olduğunu söyle',d:'Yarı yarıya: şüphe −5 ya da +25.',f:()=>{if(R()<.5){ekle('suphe',-5);if(q)iliski(q.id,-10);return'Kâtipler mührü sahte buldu. Bu kez kurtuldun.'}ekle('suphe',25);ekle('goz',-8);return'Kimse inanmadı. Şüphe +25, kralın gözü −8.'}},
      {t:'Açıkça efendinin yanında dur',d:`Açık hizmete geçersin: kralın gözü −25, ama ihanet suçlaması düşer (şüphe −10).`,f:()=>{acigaCik();ekle('goz',-13);ekle('suphe',2);return`Konseyin önünde ${ek(kr.k,'in')} dostu olduğunu söyledin. Artık saklanacak bir şey yok, ama kral sana soğuk bakıyor.`}},
      {t:'Hizmeti bırak, suçu başkasına at',d:'Hizmetten ayrılırsın. Şüphe +10, bir üye sana kin duyar.',f:()=>{hizmetiBirak(true);G.hizmet=null;ekle('suphe',10);const z=rkisi();if(z){z.kin+=30;iliski(z.id,-25)}return`${kr.k} ile bağını kopardın; mektubun başka bir elden çıktığına dair söylenti yaydın.`}}]}}},
  {id:'ayrilik',zorunlu:1,w:()=>G.bayrak.ayrilik&&G.hizmet,run:()=>{const k=G.bayrak.ayrilik,kr=G.komsu[k];G.bayrak.ayrilik=0;G.bayrak.elciK=k;
    return{b:`Bağımsız ${kr.k}`,i:kr.i,m:`${kr.ad} artık bağımsız. ${kr.huk.ad} sana mühürlü bir davet gönderdi: “Yeni krallığımın Mühürdarı ol; bu tacı birlikte kazandık.”`,s:[
      {t:`${ek(kr.k,'a')} git`,d:'Oyun biter: yeni bir krallığın mührünü taşırsın.',f:()=>{G.son={tur:'ayrilik',baslik:`${kr.k} Mühürdarı`,m:`Highmarch'tan bir gece ayrıldın. ${kr.ad}, Yüce Taç'tan koparken yanında duran ${G.ben.ad} ${ek(G.ben.hane,'i')} Mühürdar yaptı. Tarihçeler senin adını bir hain diye de, bir kurucu diye de yazacak.`};return`${kr.k} yolunu tuttun.`}},
      {t:'Highmarch\'ta kal',d:'Hizmet sona erer. Şüphe +10.',f:()=>{G.hizmet=null;ekle('suphe',10);kr.sana=kis(kr.sana-20,-100,100);return`${ek(kr.huk.ad,'in')} davetini yaktın. Yüce Taç'ın konseyinde kaldın, ama gölgen peşinde.`}}]}}},
  {id:'hakem',w:()=>G.bayrak.cekisme&&G.bayrak.cekisme.ay>=G.ay-1&&bagliMi(G.bayrak.cekisme.a)&&bagliMi(G.bayrak.cekisme.b)?2:0,run:()=>{const {a,b}=G.bayrak.cekisme;G.bayrak.cekisme=null;const A=G.komsu[a],B=G.komsu[b];
    const lehine=(x,y)=>()=>{x.sana=kis(x.sana+15,-100,100);x.iliski=kis(x.iliski+8,-100,100);y.iliski=kis(y.iliski-10,-100,100);y.sana=kis(y.sana-12,-100,100);ilerle(y.id,4);return`${x.k} haklı bulundu; ${x.huk.ad} sana minnettar, ${y.huk.ad} öfkeli.`};
    return{b:'Taç\'ın hakemliği',i:'scales',m:`${A.k} ile ${B.k} sınırda kan döktü. İki hükümdar da Yüce Taç'ın hükmünü bekliyor ve konseyde senin sözün dinleniyor.`,s:[
      {t:`${A.k} lehine`,d:`${A.k} sana ve Taç'a ısınır; ${B.k} küser, hırsı +4.`,f:lehine(A,B)},
      {t:`${B.k} lehine`,d:`${B.k} sana ve Taç'a ısınır; ${A.k} küser, hırsı +4.`,f:lehine(B,A)},
      {t:'İkisini de cezalandır',d:'Kralın gözü +5; iki krallığın bağlılığı −6.',f:()=>{ekle('goz',5);A.iliski-=6;B.iliski-=6;return'Kral iki hükümdara da para cezası kesti; otoritesi pekişti.'}}]}}},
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
    return{b:'Düşürülmüş mektup',i:'scroll-unfurled',m:`Koridorda mühürlü bir mektup buldun. Mühür ${ek(p.ad,'in')}.`,s:[
      {t:'Aç ve oku',d:'Bir sır kazanırsın; şüphe +4.',f:()=>{if(!p.sirAday.length)return'Mektupta bilmediğin bir şey yoktu.';const tur=p.sirAday.splice(0,1)[0];G.ben.sirlar.push({kim:p.id,tur});ekle('suphe',4);return`Sır: ${p.ad} ${sirD(p.id,tur)}.`}},
      {t:'Sahibine geri ver',d:'İlişki +10.',f:()=>{iliski(p.id,10);return`${p.ad} dürüstlüğünü takdir etti.`}}]}}},
  {id:'elci',w:()=>son('elci',20)&&G.ay>3?.7:0,run:()=>({b:'Saltmere elçisi',i:'anchor',m:'Saltmere\'li bir bankacı sana şahsen 200 altın borç önermeye geldi. Faizi yüksek, ama sorusu az.',s:[
      {t:'Kabul et',d:'+200 altın; 10 ay sonra 260 altın ödenir.',f:()=>{ekle('altin',200);G.bayrak.ozelBorc={ay:G.ay+10,tutar:260};return'Kesene ağır bir kese girdi.'}},
      {t:'Reddet',d:'',f:()=>'Bankacı eğilip çıktı.'}]})},
  {id:'borcOde',zorunlu:1,w:()=>G.bayrak.ozelBorc&&G.bayrak.ozelBorc.ay<=G.ay,run:()=>{const o=G.bayrak.ozelBorc;G.bayrak.ozelBorc=null;
    return{b:'Bankacı kapıda',i:'two-coins',m:`Saltmere\'li bankacı ${o.tutar} altınını istiyor.`,s:[
      {t:`Öde (${o.tutar} altın)`,d:'',ok:()=>G.ben.altin>=o.tutar,f:()=>{ekle('altin',-o.tutar);return'Borç kapandı.'}},
      {t:'Ödeyemiyorum',d:`Bankacı elindeki ${Math.min(G.ben.altin,o.tutar)} altına el koyar; şöhret −8, şüphe +10, Saltmere ilişkisi −10.`,f:()=>{ekle('altin',-Math.min(G.ben.altin,o.tutar));ekle('sohret',-8);ekle('suphe',10);G.komsu.saltmere.iliski-=10;return'Bankacı borcunu bütün saraya duyurdu.'}}]}}}
];

/* ay sonunda gösterilecek olayları seç
   0.8: isteğe bağlı bir olay oyun boyunca en çok o.maks (varsayılan 2) kez çıkar; vakti gelen zincir olayları
   (G.zincir) rastgele olaylardan önce gelir; perdeye uymayan olaylar çıkmaz; Perde III'te olay şansı artar. */
const OMAKS={muhbir:3,elciKrallik:3,kralHasta:3,isyanci:3,hakem:4,elci:2};
const olayMaks=o=>o.maks??OMAKS[o.id]??2;
const kez=id=>(G.oSay&&G.oSay[id])||0;
function olaySec(){const out=[];G.oSay=G.oSay||{};G.zincir=G.zincir||[];
  const P=typeof perde==='function'?perde():1;
  for(const o of OLAY)if(o.zorunlu&&o.w())out.push({o});
  let n=0;const maks=2;
  // vakti gelen zincir halkaları
  for(const z of [...G.zincir]){if(z.ay>G.ay)continue;const o=OLAY.find(x=>x.id===z.id);
    if(!o||G.ay-z.ay>6||(o.w&&!o.w(z.v))){G.zincir=G.zincir.filter(x=>x!==z);continue}
    if(n>=maks)continue;G.zincir=G.zincir.filter(x=>x!==z);out.push({o,v:z.v});n++}
  const sans=P===3?[.72,.35]:[.6,.25];
  while(n<maks){if(R()>sans[n])break;
    const ad=OLAY.filter(o=>!o.zorunlu&&!o.zincir&&!out.some(x=>x.o===o)&&kez(o.id)<olayMaks(o)&&(!o.perde||o.perde.includes(P))).map(o=>[o,o.w()||0]).filter(x=>x[1]>0);
    const top=ad.reduce((s,x)=>s+x[1],0);if(!top)break;let r=R()*top,sec=null;for(const [o,w] of ad){r-=w;if(r<=0){sec=o;break}}
    if(!sec)sec=ad[ad.length-1][0];out.push({o:sec});n++}
  // seçimle gösterim arasında başka bir olay durumu değiştirmiş olabilir: her olayın koşulu gösterilmeden hemen önce yeniden sınanır
  const L=[];for(const {o,v} of out){if(!o.zorunlu&&o.w&&!o.w(v))continue;G.bayrak['o_'+o.id]=G.ay;G.oSay[o.id]=kez(o.id)+1;L.push({...o.run(v),id:o.id})}
  return L}
