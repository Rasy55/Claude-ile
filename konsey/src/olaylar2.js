/* =============== 0.8: yeni olaylar (perdelere göre), zincirler, yükselenler, taht kavgası, Gullhaven =============== */
/* biçim olay.js ile aynı. perde:[..] o olayın çıkabileceği perdeler; zincir:1 olanlar yalnız zincirEkle ile gelir. */
const hz8=v=>{G.diyar.hazine+=v};
const huz8=v=>{G.diyar.huzur=kis(G.diyar.huzur+v,0,100)};
const inc8=v=>{G.diyar.inanc=kis(G.diyar.inanc+v,0,100)};
const krI8=(k,v)=>{const kr=G.komsu[k];if(kr)kr.iliski=kis(kr.iliski+v,-100,100)};
const krS8=(k,v)=>{const kr=G.komsu[k];if(kr)kr.sana=kis(kr.sana+v,-100,100)};
const hane8=(h,v)=>{const x=G.haneler[h];if(x)x.destek=kis(x.destek+v,0,100)};
const para8=n=>()=>G.ben.altin>=n;
const tahtAdi8=(ad,kadin)=>ad.replace(/^(Lord|Leydi|Jarl|Amiral) /,kadin?'Kraliçe ':'Kral ');
const ilkHirsli8=()=>bagliler().filter(k=>!G.komsu[k].tamam).sort((a,b)=>G.komsu[b].ilerleme-G.komsu[a].ilerleme)[0];

OLAY.push(
  /* ---- perde duyurusu (zorunlu) ---- */
  {id:'perdeDegis',zorunlu:1,w:()=>!!(G.bayrak&&G.bayrak.perdeYeni),run:()=>{const P=G.bayrak.perdeYeni;G.bayrak.perdeYeni=0;
    const m={1:'Kılıçlar kınına döndü, pazarlar yeniden kalabalık. Ama Highmarch\'ta herkes bu sessizliğin ne kadar süreceğini soruyor.',
      2:'Barış çatlıyor. Krallıkların elçileri artık gülümsemiyor, konsey koridorlarında fısıltılar uzadı. Bundan sonra olaylar daha sert gelecek.',
      3:'Diyar fırtınanın içinde. Suikastçılar, isyanlar, akıncılar: her ay bir şey yanacak. Taç\'ı ayakta tutan da, devirip yerine geçen de bu aylarda belli olacak.'}[P];
    return{b:`${PERDE[P].ad}: ${PERDE[P].alt}`,i:PERDE[P].i,m,s:[{t:'Hazırım',d:'',f:()=>P===3?'Kale kapıları gece de kapalı kalacak.':'Saray yeni mevsime uyandı.'}]}}},

  /* ================= PERDE I–II: saray hayatı ================= */
  {id:'avPartisi',perde:[1,2],w:()=>MEVSIM(G.ay)!=='Kış'&&son('avPartisi',10)?1:0,run:()=>({b:'Kralın av partisi',i:'stag-head',m:`${G.kral.ad} Greywood ormanında büyük bir av düzenledi. Okun ilk geyiğe kimden gideceği, akşam şölende kimin kralın yanında oturacağını belirleyecek.`,s:[
      {t:'Kralın vurmasına izin ver',d:'Kralın gözü +6.',f:()=>{ekle('goz',6);return'Geyiği kral vurdu; senin okun "nasılsa" ıskaladı. Şölende yanına oturttu.'}},
      {t:'Geyiği sen vur',d:'Şöhret +6, kralın gözü −4.',f:()=>{ekle('sohret',6);ekle('goz',-4);return'Bütün saray atışını konuşuyor; kral biraz somurtkan.'}},
      {t:'Avı bir rakibinin önüne sür',d:'Rastgele bir üyeyle ilişki +10; kralın gözü +2.',f:()=>{const p=rkisi();if(!p)return'Kimse yoktu.';iliski(p.id,10);ekle('goz',2);return`${p.ad} geyiği vurdu ve sana göz kırptı.`}}]})},

  {id:'ozan',perde:[1,2],w:()=>son('ozan',12)?.9:0,run:()=>{const p=rkisi();const sen=R()<.5||!p;
    return{b:'Ozanın hicvi',i:'feather',m:sen?`Meyhanelerde bir ozan, senin hakkında açık saçık bir türkü söylüyor. Aşağı şehir kahkahalarla tekrar ediyor.`:`Bir ozan ${ek(p.ad,'in')} hakkında açık saçık bir türkü yazdı. ${p.ad} öfkeden kuduruyor ve senden yardım bekliyor.`,s:sen?[
      {t:'Ozanı satın al (40 altın)',d:'Türkü kaybolur; şöhret +2.',ok:para8(40),f:()=>{ekle('altin',-40);ekle('sohret',2);return'Ozan bir hafta sonra senin cömertliğini öven yeni bir türkü söylüyordu.'}},
      {t:'Ozanı zindana attır',d:'Şöhret −4, şüphe −2.',f:()=>{ekle('sohret',-4);ekle('suphe',-2);return'Türkü sustu, ama ozanın hapsi daha çok konuşuldu.'}},
      {t:'Türküye sen de gül',d:'Yarı yarıya: şöhret +5 ya da −3.',f:()=>{if(R()<.5){ekle('sohret',5);return'Bir şölende türküyü sen de söyledin; halk seni sevdi.'}ekle('sohret',-3);return'Gülüşün zorlama göründü.'}}]:[
      {t:`${ek(p.ad,'i')} savun`,d:`${p.ad} ile ilişki +12; şöhret −2.`,f:()=>{iliski(p.id,12);ekle('sohret',-2);return`${p.ad} sana minnettar. Ozan şimdi seni de hicvediyor.`}},
      {t:'Ozana bir dize ısmarla (30 altın)',d:`Türkü daha da sertleşir: ${p.ad} ile ilişki −8, ama şöhret +4.`,ok:para8(30),f:()=>{ekle('altin',-30);iliski(p.id,-8);ekle('sohret',4);return'Yeni dize bütün şehirde söyleniyor. Kimin yazdırdığını tahmin eden çok.'}},
      {t:'Karışma',d:'',f:()=>'Türkü bir mevsim sonra unutuldu.'}]}}},

  {id:'yetim',perde:[1,2],w:()=>G.ay>2&&son('yetim',16)?.7:0,run:()=>({b:'Şövalyenin yetimi',i:'family-tree',m:'Sınırda ölen Sir Aldwin\'in tek kızı Elsbeth yetim kaldı. Toprakları küçük ama verimli. Kral, vesayeti kimin alacağını sordu.',s:[
      {t:'Vesayetini üstlen (40 altın)',d:'Şöhret +5. Kız büyüdüğünde bunun karşılığını görebilirsin.',ok:para8(40),f:()=>{ekle('altin',-40);ekle('sohret',5);zincirEkle('yetimBuyudu',6,9);return'Elsbeth senin hanende büyüyecek.'}},
      {t:'Kilise yetiştirsin',d:'İnanç +3.',f:()=>{inc8(3);return'Kız bir manastıra gönderildi.'}},
      {t:'Bir konsey üyesine ver',d:'Rastgele bir üyeyle ilişki +12.',f:()=>{const p=rkisi();if(!p)return'Kimse istemedi.';iliski(p.id,12);return`${p.ad} toprağı da kızı da memnuniyetle aldı.`}}]})},
  {id:'yetimBuyudu',zincir:1,run:()=>({b:'Elsbeth büyüdü',i:'ring',m:'Vesayetindeki Elsbeth evlilik çağına geldi. İki hane onu gelin istiyor; bir de kendi hanenin genç bir dalı.',s:[
      {t:'Pell hanesine ver',d:'Pell desteği +12.',f:()=>{hane8('pell',12);return'Pell ambarları senin için hep açık olacak.'}},
      {t:'Kestrel hanesine ver',d:'Kestrel desteği +10, başlık parası +60 altın.',f:()=>{hane8('kestrel',10);ekle('altin',60);return'Kestrel cömert bir başlık ödedi.'}},
      {t:'Kendi hanende tut',d:'Nüfuz +4, şöhret +2.',f:()=>{ekle('nufuz',4);ekle('sohret',2);return`Elsbeth ${G.ben.hane} hanesine gelin oldu; toprakları artık senin.`}}]})},

  {id:'kalinti',perde:[1,2],w:()=>son('kalinti',14)?.7:0,run:()=>({b:'Azizin parmağı',i:'holy-symbol',m:'Güneyden gelen bir keşiş, Kandil azizlerinden birinin parmak kemiğini satıyor. Fiyatı 70 altın. Kemiği gören rahiplerin yarısı ağlıyor, yarısı gülüyor.',s:[
      {t:'Satın al ve katedrale bağışla (70 altın)',d:'İnanç +6, şöhret +4; sahte çıkarsa şöhret −8.',ok:para8(70),f:()=>{ekle('altin',-70);if(R()<.3){ekle('sohret',-4);return'Bir kuyumcu kemiğin domuz kemiği olduğunu söyledi. Bütün şehir gülüyor (şöhret −4 net).'}inc8(6);ekle('sohret',4);return'Kalıntının önünde uzun kuyruklar var. Adın kitabeye kazındı.'}},
      {t:'Keşişi sahtekârlıkla suçla',d:'Şöhret +3; Başrahip ile ilişki −6.',f:()=>{ekle('sohret',3);const b=G.koltuk.basrahip;if(b&&b!=='ben')iliski(b,-6);return'Keşiş şehirden kovuldu. Başrahip kalıntıya inanmak istiyordu.'}},
      {t:'İlgilenme',d:'',f:()=>'Kemik bir Ashcombe lorduna satıldı.'}]})},

  {id:'sifreli',perde:[1,2],w:()=>bagliler().length&&son('sifreli',12)?.8:0,run:()=>{const k=pick(bagliler()),kr=G.komsu[k];
    return{b:'Şifreli mektup',i:'wax-seal',m:`Bir posta atlısının çantasında ${kr.k} mühürlü, şifreli bir mektup çıktı. Gözcüler çözmenin para ve zaman isteyeceğini söylüyor.`,s:[
      {t:'Çözdür (50 altın)',d:'Birkaç ay sonra ne yazdığını öğrenirsin.',ok:para8(50),f:()=>{ekle('altin',-50);zincirEkle('sifreliCoz',2,3,{k});return'Yaşlı bir kâtip mektubun başına oturdu.'}},
      {t:'Açmadan sahibine gönder',d:`${kr.huk.ad} sana ısınır (+10).`,f:()=>{krS8(k,10);return`${kr.huk.ad} jestini fark etti.`}},
      {t:'Krala ver',d:'Kralın gözü +4.',f:()=>{ekle('goz',4);return'Kral mektubu kendi kâtiplerine verdi.'}}]}}},
  {id:'sifreliCoz',zincir:1,w:v=>v&&G.komsu[v.k],run:v=>{const k=v.k,kr=G.komsu[k];const ciddi=kr.bagli&&!kr.tamam&&kr.ilerleme>35;
    return ciddi?{b:'Mektup çözüldü',i:'open-book',m:`Şifre çözüldü. ${kr.huk.ad} adamlarına yazmış: "${HIRS[kr.hirs].d}" Mektupta tarih bile var.`,s:[
      {t:'Konseye açıkla',d:`${kr.k} hırsı −12, ${kr.huk.ad} sana kin duyar (−15). Kralın gözü +8.`,f:()=>{ilerle(k,-12);krS8(k,-15);ekle('goz',8);gerilim(3);return'Konsey ayağa kalktı. Sınır kalelerine ek asker gönderildi.'}},
      {t:`${ek(kr.huk.ad,'a')} sus payı teklif et`,d:'+80 altın, şüphe +8; hükümdar sana ısınır (+10).',f:()=>{ekle('altin',80);ekle('suphe',8);krS8(k,10);return'Ertesi ay bir kese geldi. İçinde not yoktu.'}},
      {t:'Mektubu yak',d:'',f:()=>'Bildiklerini kendine sakladın.'}]}:
      {b:'Mektup çözüldü',i:'open-book',m:`Şifre çözüldü: ${kr.k} sarayından bir saray hanımının sevgilisine yazdığı, çok ayrıntılı bir aşk mektubu.`,s:[
      {t:'Gülüp yak',d:'',f:()=>'Elli altının karşılığı iyi bir kahkaha oldu.'},
      {t:'Saray hanımına geri sat',d:'+40 altın, şüphe +3.',f:()=>{ekle('altin',40);ekle('suphe',3);return'Kadın parayı ödedi ve adını bir daha duymak istemedi.'}}]}}},

  {id:'duello',perde:[1,2],w:()=>G.ay>2&&son('duello',12)?.8:0,run:()=>{const p=rkisi(x=>x.hizip==='savas'||x.hirs>60);const kim=p?`${ek(p.ad,'in')} yeğeni`:'Genç bir şövalye';
    return{b:'Eldiven yere atıldı',i:'visored-helm',m:`${kim}, şölende hanene hakaret etti ve eldivenini önüne attı. Bütün salon cevabını bekliyor.`,s:[
      {t:'Şampiyonunu çıkar',d:'Yarı yarıya: şöhret +8 ya da şöhret −6.',f:()=>{if(R()<.5){ekle('sohret',8);if(p)iliski(p.id,-6);return'Şampiyonun genç adamı ilk hamlede yere serdi.'}ekle('sohret',-6);return'Şampiyonun kolundan yaralandı; salon sessizleşti.'}},
      {t:'Kadı\'dan düelloyu yasaklamasını iste',d:'Şöhret −2; düzen yanlıları seni sever (Kadı ilişki +6).',f:()=>{ekle('sohret',-2);const k=G.koltuk.kadi;if(k&&k!=='ben')iliski(k,6);return'Düello yasaklandı. Gençler "korktu" diye fısıldıyor.'}},
      {t:'Gülüp şarabını kaldır',d:'Şöhret 40 ve üstüyse +4; değilse −4.',f:()=>{if(G.ben.sohret>=40){ekle('sohret',4);return'"Bir dahaki sefere babanı getir" dedin; salon kahkahaya boğuldu.'}ekle('sohret',-4);return'Kimse gülmedi.'}}]}}},

  {id:'loncaGrevi',perde:[1,2],w:()=>son('loncaGrevi',12)?.8:0,run:()=>({b:'Taşçılar loncası durdu',i:'stack',m:'Katedralin kulesini yapan taşçılar üç aydır ücret alamıyor. İskeleler boş, lonca başkanı saray kapısında.',s:[
      {t:'Hazineden öde',d:'Hazine −150, huzur +4.',f:()=>{hz8(-150);huz8(4);return'Çekiçler yeniden çalışıyor.'}},
      {t:'Grevi kır',d:'Huzur −5, Kestrel desteği +5.',f:()=>{huz8(-5);hane8('kestrel',5);return'Muhafızlar iskeleleri boşalttı; Kestrel tüccarları memnun.'}},
      {t:'Aracı ol (3 nüfuz)',d:'Şöhret +5, huzur +2.',ok:()=>G.ben.nufuz>=3,f:()=>{ekle('nufuz',-3);ekle('sohret',5);huz8(2);return'Taşçılar yarı ücrete ve bir fıçı şaraba razı oldu.'}}]})},

  {id:'hekim',w:()=>G.kral.saglik<70&&son('hekim',14)?.8:0,run:()=>({b:'Gezgin hekim',i:'poison-bottle',m:'Doğudan gelen bir hekim, kralın göğsündeki ağrıyı geçirecek bir iksiri olduğunu söylüyor. Saray hekimleri ona şarlatan diyor.',s:[
      {t:'Kralı ona emanet et',d:'Yarı yarıya: kral iyileşir ya da kötüleşir. Sonucu bir iki ay içinde görürsün.',f:()=>{zincirEkle('hekimSonuc',1,2,{g:.5});ekle('goz',2);return'Hekim kralın odasına alındı.'}},
      {t:'Önce bir hizmetkârda dene (30 altın)',d:'Daha güvenli: %80 iyileşme.',ok:para8(30),f:()=>{ekle('altin',-30);zincirEkle('hekimSonuc',2,3,{g:.8});return'Bir seyis iksiri içti ve sabah kalktı. Sıra kralda.'}},
      {t:'Kov',d:'',f:()=>'Hekim kapıdan kovuldu.'}]})},
  {id:'hekimSonuc',zincir:1,run:v=>{const iyi=R()<(v&&v.g||.5);
    if(iyi){G.kral.saglik=kis(G.kral.saglik+12,0,100);ekle('goz',6);return{b:'Kral iyileşti',i:'heart-plus',m:`${G.kral.ad} aylardır ilk kez sabah yürüyüşüne çıktı. Hekimi senin getirdiğini biliyor.`,s:[
      {t:'Hekimi sarayda tut (40 altın)',d:'Kralın sağlığı +5 daha.',ok:para8(40),f:()=>{ekle('altin',-40);G.kral.saglik=kis(G.kral.saglik+5,0,100);return'Hekim sarayın kulesine yerleşti.'}},
      {t:'Yoluna gönder',d:'',f:()=>'Hekim kesesini doldurup doğuya döndü.'}]}}
    G.kral.saglik=kis(G.kral.saglik-10,0,100);ekle('suphe',8);return{b:'İksir ters tepti',i:'poison-bottle',m:`${G.kral.ad} iksirden sonra iki gün kustu. Saray hekimleri "biz söylemiştik" diyor; bazıları da senin adını fısıldıyor.`,s:[
      {t:'Hekimi zindana attır',d:'Şüphe −4.',f:()=>{ekle('suphe',-4);return'Hekim zindanda. Herkes suçu onda buldu.'}},
      {t:'Sorumluluğu üstlen',d:'Kralın gözü −4, şöhret +3.',f:()=>{ekle('goz',-4);ekle('sohret',3);return'Kral dürüstlüğünü takdir etti ama sana artık iksir sormayacak.'}}]}}},

  {id:'panayir',perde:[1,2],w:()=>MEVSIM(G.ay)==='İlkbahar'&&son('panayir',10)?1:0,run:()=>({b:'Bahar panayırı',i:'money-stack',m:'Highmarch\'ın bahar panayırı açılıyor. Kestrel tüccarları bu yıl tezgâh vergisinin kaldırılmasını istiyor.',s:[
      {t:'Vergiyi kaldır',d:'Hazine −60, Kestrel desteği +8.',f:()=>{hz8(-60);hane8('kestrel',8);return'Panayır her yıldan kalabalık.'}},
      {t:'Vergide diren',d:'Hazine +80, Kestrel desteği −6.',f:()=>{hz8(80);hane8('kestrel',-6);return'Tezgâhlar az, kasa dolu.'}},
      {t:'Kendi kesenden şenlik ver (50 altın)',d:'Şöhret +6, huzur +2.',ok:para8(50),f:()=>{ekle('altin',-50);ekle('sohret',6);huz8(2);return'Hokkabazlar ve ayı oynatıcıları senin adınla anıldı.'}}]})},

  {id:'yangin',w:()=>son('yangin',14)?.7:0,run:()=>({b:'Aşağı şehirde yangın',i:'candle-light',m:'Bir fırından çıkan ateş, nehir kıyısındaki ahşap evleri sardı. Yüzlerce aile sokakta.',s:[
      {t:'Hazineyle yeniden kur',d:'Hazine −180, huzur +6.',f:()=>{hz8(-180);huz8(6);return'Taş evler yükseliyor. Halk kralı ve seni anıyor.'}},
      {t:'Fırının sahibi haneye ödet',d:'Pell desteği −10, huzur +3.',f:()=>{hane8('pell',-10);huz8(3);return'Fırın Pell\'in malıydı. Pell öder, ama söylenerek.'}},
      {t:'Draskar casuslarını suçla',d:'Huzur +2, gerilim +6.',f:()=>{huz8(2);gerilim(6);return'Halk öfkesini kuzeye çevirdi. Limanlarda yabancılar dövülüyor.'}}]})},

  /* ================= PERDE II: çatlaklar ================= */
  {id:'vergiArabasi',perde:[2,3],w:()=>son('vergiArabasi',12)?.9:0,run:()=>({b:'Soyulan vergi arabası',i:'two-coins',m:'Kuzey yolunda Taç\'ın vergi arabası soyuldu; 200 altın kayıp. Muhafız yüzbaşısı sana gizlice geldi: haydutları tanıyormuş.',s:[
      {t:'Haydutların peşine düş',d:'%60: hazine +150; değilse ordu −3.',f:()=>{if(R()<.6){hz8(150);ekle('sohret',3);return'Haydutlar bir ahırda yakalandı; altının çoğu geri geldi.'}G.diyar.ordu=Math.max(10,G.diyar.ordu-3);return'Pusuya düşürüldünüz; haydutlar dağlara kaçtı.'}},
      {t:'Thornwick\'i suçla',d:'Thornwick\'in bağlılığı −12, gerilim +5.',f:()=>{krI8('thornwick',-12);gerilim(5);return'Konsey Thornwick\'e sert bir mektup yazdı.'}},
      {t:'Yüzbaşıyla ganimeti paylaş',d:'+90 altın, şüphe +12.',f:()=>{ekle('altin',90);ekle('suphe',12);return'Haydutlar "kaçtı". Yüzbaşı da sen de biraz zenginleştiniz.'}}]})},

  {id:'salgin',perde:[2,3],w:()=>G.ay>8&&son('salgin',18)?.7:0,run:()=>({b:'Kara öksürük',i:'skull-crossed-bones',m:'Liman mahallesinde bir öksürük yayılıyor. Hekimler "iki haftada bütün şehre yayılır" diyor.',s:[
      {t:'Kapıları kapat (hazine −80)',d:'Huzur −6 şimdi; salgın sınırlı kalır.',f:()=>{hz8(-80);huz8(-6);zincirEkle('salginSon',2,3,{y:'kapi'});return'Liman mahallesi zincirlendi. İçeride kalanlar lanet okuyor.'}},
      {t:'Kilise dualarına bırak',d:'İnanç +5; gerisi şansa kalmış.',f:()=>{inc8(5);zincirEkle('salginSon',2,3,{y:'dua'});return'Kiliseler gece gündüz açık.'}},
      {t:'Malikânene çekil',d:'Şöhret −8; sen güvendesin.',f:()=>{ekle('sohret',-8);zincirEkle('salginSon',2,3,{y:'kac'});return'Arabanın arkasından taş atanlar oldu.'}}]})},
  {id:'salginSon',zincir:1,run:v=>{const y=v&&v.y;
    if(y==='kapi'){huz8(8);return{b:'Salgın dindi',i:'dove',m:'Öksürük liman mahallesinden dışarı çıkmadı. Zincirler çözülürken kalabalık önce öfkeli, sonra minnettardı.',s:[
      {t:'Ölenler için anıt (40 altın)',d:'Şöhret +5.',ok:para8(40),f:()=>{ekle('altin',-40);ekle('sohret',5);return'Taş bir anıt, adlarıyla.'}},
      {t:'Hayat devam etsin',d:'',f:()=>'Liman yeniden açıldı.'}]}}
    const kotu=y!=='kac'&&R()<.5;let olen=null;
    if(kotu){huz8(-12);const q=rkisi(x=>x.yas>=55);if(q&&R()<.5){olen=q;oldur(q,`${q.ad} kara öksürükten öldü.`)}}
    return{b:kotu?'Salgın saraya ulaştı':'Salgın geçti',i:kotu?'skull-crossed-bones':'dove',m:kotu?`Dualar yetmedi. Şehrin her sokağında yas var${olen?`; ${olen.ad} de kurbanlar arasında`:''}.`:y==='kac'?'Döndüğünde salgın geçmişti. Kimse sana bir şey demiyor, ama herkes nerede olduğunu biliyor.':'Öksürük kendiliğinden söndü. Rahipler bunu dualara bağladı.',s:[
      {t:'Yeniden yapılanmayı üstlen (60 altın)',d:'Şöhret +6, huzur +4.',ok:para8(60),f:()=>{ekle('altin',-60);ekle('sohret',6);huz8(4);return'Ekmek ve battaniye arabaları senin armanı taşıyor.'}},
      {t:'Yas tut',d:'',f:()=>'Çanlar bir hafta çaldı.'}]}}},

  {id:'gizliYemin',perde:[2,3],w:()=>konseyKisileri().length>=3&&son('gizliYemin',12)?.8:0,run:()=>{const L=konseyKisileri();const a=pick(L),b=pick(L.filter(x=>x!==a));
    return{b:'Gizli yemin',i:'chalice-drops',m:`Gece yarısı ${a.ad} ve ${b.ad} seni bir şapele çağırdı. Kral ölürse birbirlerini koruyacaklarına kanla yemin etmişler; üçüncü bir el arıyorlar.`,s:[
      {t:'Yemine katıl',d:'İkisiyle ilişki +12; şüphe +6. Yeminin bir bedeli olacak.',f:()=>{iliski(a.id,12);iliski(b.id,12);ekle('suphe',6);zincirEkle('yeminBedel',2,4,{a:a.id,b:b.id});return'Avucunu kestin ve kadehe damlattın.'}},
      {t:'Krala ihbar et',d:'Kralın gözü +8; ikisi de sana kin duyar.',f:()=>{ekle('goz',8);for(const p of [a,b]){iliski(p.id,-20);p.kin+=20}return'Kral ikisini de sorguya çekti. Sana teşekkür etti; onlar etmedi.'}},
      {t:'Bilmezden gel',d:'',f:()=>'Şapelden çıktın. Yemin seni beklemeden sürdü.'}]}}},
  {id:'yeminBedel',zincir:1,w:v=>v&&G.kisi[v.a]&&G.kisi[v.a].sag&&G.kisi[v.b]&&G.kisi[v.b].sag,run:v=>{const a=G.kisi[v.a],b=G.kisi[v.b];
    return{b:'Yeminin bedeli',i:'chalice-drops',m:`${a.ad} ve ${b.ad} yeminin bedelini istiyor: yanlarında silahlı adam beslemek için 100 altın. Karşılığında bildikleri bir şeyi paylaşacaklar.`,s:[
      {t:'Payını öde (100 altın)',d:'İkisiyle ilişki +8; bir sır öğrenirsin.',ok:para8(100),f:()=>{ekle('altin',-100);iliski(a.id,8);iliski(b.id,8);const q=rkisi(x=>x.sirAday.length&&x!==a&&x!==b);if(!q)return'Bildikleri şeyi sen zaten biliyordun.';const tur=q.sirAday.splice(0,1)[0];G.ben.sirlar.push({kim:q.id,tur});return`Sır: ${q.ad} ${sirD(q.id,tur)}.`}},
      {t:'Yeminden dön',d:'İkisiyle ilişki −25; biri aleyhine delil toplamaya başlar.',f:()=>{iliski(a.id,-25);iliski(b.id,-25);a.kin+=15;b.kin+=15;a.sirOyuncu+=2;return`${a.ad} kadehi yere çaldı: "Kanını unutmayacağız."`}}]}}},

  {id:'sahteSikke',perde:[2,3],w:()=>son('sahteSikke',16)?.7:0,run:()=>({b:'Sahte sikke',i:'abacus',m:'Pazarda kurşun karışık sikkeler dolaşıyor. İz, Kestrel limanındaki bir darphaneye çıkıyor.',s:[
      {t:'Darphaneyi bastır',d:'Hazine +60, huzur +3, Kestrel desteği −8.',f:()=>{hz8(60);huz8(3);hane8('kestrel',-8);return'Kalıplar kırıldı, darphaneci zincire vuruldu.'}},
      {t:'Pay al ve sus',d:'+100 altın, şüphe +15.',f:()=>{ekle('altin',100);ekle('suphe',15);return'Darphane çalışmaya devam ediyor; her ay bir kese geliyor.'}},
      {t:'Bütün parayı yeniden bas',d:'Hazine −120, huzur +5, şöhret +3.',f:()=>{hz8(-120);huz8(5);ekle('sohret',3);return'Yeni sikkelerde kralın yüzü daha keskin.'}}]})},

  {id:'vaiz',perde:[2,3],w:()=>son('vaiz',14)?.8:0,run:()=>({b:'Kıyamet vaizi',i:'public-speaker',m:'Katedral basamaklarında yalınayak bir vaiz, Taç\'ın günahları yüzünden diyarın yanacağını haykırıyor. Kalabalık her gün büyüyor.',s:[
      {t:'Tutuklat',d:'İnanç −5, huzur +3.',f:()=>{inc8(-5);huz8(3);return'Vaiz zincirlendi; müritleri kapının önünde dua ediyor.'}},
      {t:'Konuşmasına izin ver',d:'İnanç +6, huzur −6.',f:()=>{inc8(6);huz8(-6);return'Vaizin sözleri meyhanelere kadar ulaştı.'}},
      {t:'Onu Varrow\'a çevir (40 altın)',d:'Vaiz Varrow\'un günahlarını anlatır: Varrow hırsı −6, Varrow hükümdarı sana kin duyar.',ok:()=>G.ben.altin>=40&&bagliMi('varrow'),f:()=>{ekle('altin',-40);ilerle('varrow',-6);krS8('varrow',-12);return'Vaiz artık "eski kanın kibri"nden söz ediyor.'}}]})},

  {id:'olenElci',perde:[2,3],w:()=>bagliler().length&&son('olenElci',16)?.7:0,run:()=>{const k=pick(bagliler()),kr=G.komsu[k];
    return{b:'Ölü elçi',i:'skull-crossed-bones',m:`${kr.k} elçisi konuk evinde ölü bulundu. Dudakları mor. ${kr.huk.ad} bir açıklama bekliyor.`,s:[
      {t:'Soruştur (3 nüfuz)',d:'Yarı yarıya: bir üyenin sırrını öğrenirsin.',ok:()=>G.ben.nufuz>=3,f:()=>{ekle('nufuz',-3);const q=rkisi(x=>x.sirAday.length);if(q&&R()<.5){const tur=q.sirAday.splice(0,1)[0];G.ben.sirlar.push({kim:q.id,tur});return`İz konseye çıktı. Sır: ${q.ad} ${sirD(q.id,tur)}.`}return'Elçiyi kendi uşağı zehirlemiş; uşak kayıp.'}},
      {t:'Özür dile ve tazminat öde',d:`Hazine −120; ${kr.k} bağlılığı +8.`,f:()=>{hz8(-120);krI8(k,8);return'Tabut altın kakmalı bir arabayla gönderildi.'}},
      {t:'Draskar ajanlarını suçla',d:'Gerilim +6.',f:()=>{gerilim(6);return'Kimse inanmadı, ama herkes bir düşman bulduğu için rahatladı.'}}]}}},

  {id:'vasiyet',perde:[2,3],maks:1,w:()=>G.ben.goz>=55&&varis()&&son('vasiyet',24)?.8:0,run:()=>{const v=varis();
    return{b:'Kralın vasiyeti',i:'scroll-quill',m:`${G.kral.ad} seni gece odasına çağırdı. Vasiyetini yazdıracak; tanık olarak seni istiyor. Mürekkep senin elinde.`,s:[
      {t:'Dediği gibi yaz',d:'Kralın gözü +6.',f:()=>{ekle('goz',6);return'Kral mührünü bastı ve elini omzuna koydu.'}},
      {t:'Hanene küçük bir toprak ekle',d:'Nüfuz +5, altın +80; şüphe +15.',f:()=>{ekle('nufuz',5);ekle('altin',80);ekle('suphe',15);return'Kral yorgundu; satırları okumadı.'}},
      {t:`Vasiyeti ${ek(v.ad,'a')} sızdır`,d:`${v.ad} ile ilişki +20; kralın gözü −6.`,f:()=>{v.iliski=kis(v.iliski+20,-100,100);ekle('goz',-6);return`${v.ad} sana bir borcu olduğunu söyledi.`}}]}}},

  {id:'kaleKomutani',perde:[2,3],w:()=>bagliler().some(k=>G.komsu[k].ilerleme>30)&&son('kaleKomutani',14)?.8:0,run:()=>{const k=pick(bagliler().filter(k=>G.komsu[k].ilerleme>30)),kr=G.komsu[k];
    return{b:'Sınır kalesi',i:'castle',m:`${kr.k} sınırındaki Kerrow Kalesi'nin komutanı aylardır maaş alamadı. Mektubu kısa: "Ödeyin, yoksa kapıyı ${ek(kr.huk.ad,'a')} açarım."`,s:[
      {t:'Hazineden öde',d:'Hazine −150.',f:()=>{hz8(-150);return'Komutan sadakatini tazeledi.'}},
      {t:'Komutanı değiştir',d:'Ordu −3, Serdar ile ilişki −6.',f:()=>{G.diyar.ordu=Math.max(10,G.diyar.ordu-3);const s=G.koltuk.serdar;if(s&&s!=='ben')iliski(s,-6);return'Yeni komutan kaleyi aldı; eskisi dağa kaçtı.'}},
      {t:'Blöf yaptığını söyle',d:`%40 ihtimalle kale düşer: ${kr.k} hırsı +8, gerilim +8.`,f:()=>{if(R()<.4){ilerle(k,8);gerilim(8);gunluk(`Kerrow Kalesi ${ek(kr.k,'a')} geçti.`);return`Kerrow'un kapıları açıldı. ${kr.k} sancağı burçlarda.`}return'Komutan blöf yapıyordu. Kale yerinde.'}}]}}},

  {id:'gozcuListe',perde:[2,3],w:()=>konseyKisileri().some(p=>p.sirOyuncu>0||p.sirAday.length)&&son('gozcuListe',14)?.7:0,run:()=>({b:'Gözcübaşı\'nın listesi',i:'spy',m:'Bir kâtip, Gözcübaşı\'nın masasından çalınmış bir liste getirdi: sarayda kimin kime muhbirlik ettiğinin listesi. Fiyatı 90 altın.',s:[
      {t:'Satın al (90 altın)',d:'Senin aleyhine toplanan delillerin bir kısmı yanar; bir sır kazanabilirsin.',ok:para8(90),f:()=>{ekle('altin',-90);let s='';for(const p of konseyKisileri())if(p.sirOyuncu>0){p.sirOyuncu=Math.max(0,p.sirOyuncu-1);s=`${p.ad} senin aleyhine bilgi topluyormuş; muhbirini satın aldın.`;break}
        const q=rkisi(x=>x.sirAday.length);if(q){const tur=q.sirAday.splice(0,1)[0];G.ben.sirlar.push({kim:q.id,tur});s+=` Sır: ${q.ad} ${sirD(q.id,tur)}.`}return s||'Listede işine yarar bir ad yoktu.'}},
      {t:'Listeyi yak',d:'Şüphe −8.',f:()=>{ekle('suphe',-8);return'Kâtip de yakılan kâğıtlarla birlikte ortadan kayboldu.'}},
      {t:'Krala götür',d:'Kralın gözü +7; Gözcübaşı sana kin duyar.',f:()=>{ekle('goz',7);const g=G.koltuk.gozcu;if(g&&g!=='ben'){iliski(g,-20);G.kisi[g].kin+=20}return'Kral listeyi okudu ve uzun süre sustu.'}}]})},

  {id:'tefeci',perde:[2,3],w:()=>G.diyar.borc>150&&bagliMi('saltmere')&&son('tefeci',18)?.8:0,run:()=>({b:'Saltmere alacağını istiyor',i:'scales',m:`Saltmere bankası, Taç\'ın borcunun ${f0(Math.min(200,G.diyar.borc))} altınını vaktinden önce istiyor. Elçileri gülümsüyor ama kalkmıyor.`,s:[
      {t:'Öde',d:'Hazine ve borç azalır.',f:()=>{const t=Math.min(200,G.diyar.borc);hz8(-t);G.diyar.borc-=t;return'Borç defterinden bir sayfa koparıldı.'}},
      {t:'Pazarlık et (3 nüfuz)',d:'Saltmere hükümdarı sana biraz soğur (−5).',ok:()=>G.ben.nufuz>=3,f:()=>{ekle('nufuz',-3);krS8('saltmere',-5);return'Vade bir yıl uzadı, faizi biraz arttı.'}},
      {t:'Reddet',d:'Saltmere bağlılığı −20; ticaret aksar (gerilim +4).',f:()=>{krI8('saltmere',-20);gerilim(4);G.bayrak.ambargo=G.ay+2;return'Saltmere gemileri iki ay limana uğramayacak.'}}]})},

  {id:'askerIsyani',perde:[2,3],w:()=>(G.diyar.hazine<300||G.savaslar.length)&&son('askerIsyani',10)?1:0,run:()=>({b:'Kışlada isyan',i:'pitchfork',m:'Highmarch garnizonu üç aydır maaş alamadı. Askerler kışla avlusunda toplanmış, kılıçlarını yere vurarak bağırıyor.',s:[
      {t:'Kendi kesenden öde (100 altın)',d:'Şöhret +5, ordu sadakati +10.',ok:para8(100),f:()=>{ekle('altin',-100);ekle('sohret',5);G.ben.orduSad=Math.min(100,(G.ben.orduSad||0)+10);return'Askerler adını haykırıyor.'}},
      {t:'Elebaşlarını astır',d:'Ordu −5, huzur −3.',f:()=>{G.diyar.ordu=Math.max(10,G.diyar.ordu-5);huz8(-3);return'Üç beden kışla kapısında sallanıyor. Kimse bağırmıyor artık.'}},
      {t:'İki ay içinde ödeme sözü ver',d:'O gün hazinede para olmalı.',f:()=>{zincirEkle('askerSoz',2,2);return'Askerler dağıldı. Sözünü saymaya başladılar.'}}]})},
  {id:'askerSoz',zincir:1,run:()=>{const var8=G.diyar.hazine>=300;
    return{b:'Askerlere söz',i:'crossed-swords',m:var8?'Söz verdiğin gün geldi. Hazinede para var.':'Söz verdiğin gün geldi. Hazine boş.',s:var8?[
      {t:'Öde (hazine −150)',d:'Şöhret +3.',f:()=>{hz8(-150);ekle('sohret',3);return'Sözünü tuttun.'}},
      {t:'Ertele',d:'Ordu −10, huzur −6.',f:()=>{G.diyar.ordu=Math.max(10,G.diyar.ordu-10);huz8(-6);return'Askerlerin bir kısmı gece kaçtı.'}}]:[
      {t:'Kendi kesenden öde (120 altın)',d:'Şöhret +6.',ok:para8(120),f:()=>{ekle('altin',-120);ekle('sohret',6);return'Kendi altının askerin kesesine girdi.'}},
      {t:'Kaçmalarına göz yum',d:'Ordu −10, huzur −6, gerilim +4.',f:()=>{G.diyar.ordu=Math.max(10,G.diyar.ordu-10);huz8(-6);gerilim(4);return'Kaçan askerler yollarda haydutluğa başladı.'}}]}}},

  {id:'yanlisHaber',perde:[2,3],w:()=>son('yanlisHaber',20)?.7:0,run:()=>({b:'Kral öldü mü?',i:'raven',m:`Sabah şehirde bir söylenti yayıldı: ${G.kral.ad} gece ölmüş, saray bunu saklıyormuş. Pazarlar kapanıyor, haneler adamlarını silahlandırıyor.`,s:[
      {t:'Kralı balkona çıkar',d:G.kral.saglik>30?'Huzur +6, gerilim −4.':'Kral çok zayıf; görülmesi korkuyu artırabilir.',f:()=>{if(G.kral.saglik>30){huz8(6);gerilim(-4);return'Kral el salladı; kalabalık dağıldı.'}huz8(-4);gerilim(4);return'Kralın solgun yüzü söylentiyi doğruladı sanki.'}},
      {t:'Kimin silahlandığını izle',d:'Bir üyenin sırrını öğrenirsin; şüphe +6.',f:()=>{ekle('suphe',6);const q=rkisi(x=>x.sirAday.length);if(!q)return'Herkes sakin kaldı.';const tur=q.sirAday.splice(0,1)[0];G.ben.sirlar.push({kim:q.id,tur});return`${q.ad} adamlarını çok çabuk topladı. Sır: ${q.ad} ${sirD(q.id,tur)}.`}},
      {t:'Söylenti yayanları yakalat',d:'Huzur +2, şöhret −3.',f:()=>{huz8(2);ekle('sohret',-3);return'Birkaç meyhaneci zindanda. Söylenti fısıltıya döndü.'}}]})},

  /* ================= PERDE III: fırtına ================= */
  {id:'suikast',perde:[3],w:()=>son('suikast',14)?1.1:0,run:()=>{const r=rkisi(x=>x.rakip==='ben'||x.iliski<-20);
    return{b:'Suikast',i:'hooded-assassin',m:`Ayin sırasında bir rahip cübbesinin altından hançer çıkardı ve ${ek(G.kral.ad,'a')} atıldı. Kralla adamın arasında yalnız sen varsın.`,s:[
      {t:'Krala kalkan ol',d:'%60: kralın gözü +15, şöhret +6. Değilse yaralanırsın (nüfuz −4) ama yine de övülürsün.',f:()=>{zincirEkle('suikastIz',2,3);if(R()<.6){ekle('goz',15);ekle('sohret',6);return'Hançeri bileğinden yakaladın. Kral sana "kardeşim" dedi.'}ekle('nufuz',-4);ekle('goz',8);ekle('sohret',8);return'Hançer koluna saplandı. Kral hayatta; sen bir ay yataktasın.'}},
      {t:'Muhafızlara bağır',d:'Kralın sağlığı −10, kralın gözü +4.',f:()=>{zincirEkle('suikastIz',2,3);G.kral.saglik=kis(G.kral.saglik-10,0,100);ekle('goz',4);return'Muhafızlar adamı yere serdi, ama kral yaralandı.'}},
      ...(r?[{t:`Kargaşada ${ek(r.ad,'i')} suçla`,d:`Şüphe +12. %50: ${r.ad} koltuğundan alınır.`,f:()=>{ekle('suphe',12);r.kin+=25;iliski(r.id,-25);if(r.koltuk&&R()<.5){azlet(r.id,'kral');return`${r.ad} zincire vuruldu ve koltuğunu kaybetti. Kimse delil sormadı.`}return`${r.ad} kendini temize çıkardı. Sana nasıl baktığını görmeliydin.`}}]:[])]}}},
  {id:'suikastIz',zincir:1,w:()=>!!ilkHirsli8(),run:()=>{const k=ilkHirsli8(),kr=G.komsu[k];
    return{b:'Hançerin izi',i:'magnifying-glass',m:`Suikastçının cübbesinden çıkan sikke ve mektuplar ${kr.k} sarayına çıkıyor. Kanıt sende; kimse henüz bilmiyor.`,s:[
      {t:'Konseye açıkla',d:`${kr.k} hırsı −15, bağlılığı −20; gerilim +8.`,f:()=>{ilerle(k,-15);krI8(k,-20);gerilim(8);return'Konseyde savaş davulları çalıyor.'}},
      {t:`${ek(kr.huk.ad,'a')} şantaj yap`,d:'+100 altın, şüphe +8; hükümdar sana kin duyar (−20).',f:()=>{ekle('altin',100);ekle('suphe',8);krS8(k,-20);return'Altın geldi. Mektuplar senin sandığında.'}},
      {t:'Kanıtı yak',d:'Gerilim −5.',f:()=>{gerilim(-5);return'Bir savaşı küle çevirdin. Belki.'}}]}}},

  {id:'ekmekIsyani',perde:[3],w:()=>G.diyar.huzur<55&&son('ekmekIsyani',10)?1.2:0,run:()=>({b:'Ekmek isyanı',i:'wheat',m:'Fırınlar yağmalanıyor. Kalabalık Kestrel tüccarlarının ambarlarını kuşattı; "Ekmek ya da kan!" diye bağırıyorlar.',s:[
      {t:'Kraliyet ambarlarını aç',d:'Hazine −150, huzur +10.',f:()=>{hz8(-150);huz8(10);return'Ekmek dağıtılırken taşlar yere bırakıldı.'}},
      {t:'Askerleri sür',d:'Huzur +6, şöhret −6, gerilim +5.',f:()=>{huz8(6);ekle('sohret',-6);gerilim(5);return'Meydan temizlendi. Sokaklarda kan kurumadı.'}},
      {t:'Kestrel ambarlarını halka aç',d:'Kestrel desteği −12, huzur +7, şöhret +4.',f:()=>{hane8('kestrel',-12);huz8(7);ekle('sohret',4);return'Kalabalık senin adını, Kestrel lordları küfrünü haykırıyor.'}}]})},

  {id:'draskarAkin',perde:[2,3],w:()=>son('draskarAkin',10)?(perde()===3?1.3:.4):0,run:()=>({b:'Draskar yelkenleri',i:'drakkar',m:'Kırk uzun gemi kuzey kıyısına çıktı. Balıkçı köyleri yanıyor; Draskar şefi Highmarch\'a bir haraç mektubu yolladı.',s:[
      {t:'Orduyu gönder',d:'Ordu −8, hazine −60; %65 şöhret +6 ve gerilim −4.',f:()=>{G.diyar.ordu=Math.max(10,G.diyar.ordu-8);hz8(-60);if(R()<.65){ekle('sohret',6);gerilim(-4);return'Akıncılar denize döküldü.'}huz8(-5);gerilim(4);return'Akıncılar ordudan önce kaçtı, giderken iki köy daha yaktı.'}},
      {t:'Haraç öde',d:'Hazine −200, gerilim −6, şöhret −4.',f:()=>{hz8(-200);gerilim(-6);ekle('sohret',-4);return'Gemiler sessizce çekildi. Ozanlar bunu türküye dökecek.'}},
      {t:'Dunmere\'ye bırak',d:'Dunmere sana ısınır (+10), ama hırsı +10.',f:()=>{krS8('dunmere',10);ilerle('dunmere',10);return'Dunmere sancakları kıyıya indi. Godric\'in adamları şimdi "büyük sefer" diyor.'}}]})},

  {id:'kacanUye',perde:[3],maks:1,w:()=>konseyKisileri().length>=3&&son('kacanUye',30)?.6:0,run:()=>{const p=rkisi(x=>x.acgoz>=50)||rkisi();const t=Math.min(300,Math.max(100,Math.round(G.diyar.hazine*.25)));hz8(-t);oldur(p,`${p.ad} hazineden ${t} altınla gece kaçtı.`);p.kacti=1;
    return{b:'Gece kaçışı',i:'run',kim:p.id,m:`${p.ad} gece hazineden ${t} altınla kaçtı. Koltuğu boş, ahırdaki atlar eksik. Sabah konsey yarısı boş bir masada toplandı.`,s:[
      {t:'Peşine düş',d:`%55: altının yarısı geri gelir (+${Math.round(t/2)}); ordu −2.`,f:()=>{G.diyar.ordu=Math.max(10,G.diyar.ordu-2);if(R()<.55){hz8(Math.round(t/2));return'Kaçağı bir hanın ahırında yakaladınız; heybenin yarısı boştu.'}return'İz sınırda kayboldu.'}},
      {t:'Topraklarına el koy',d:'+80 altın, şüphe +8.',f:()=>{ekle('altin',80);ekle('suphe',8);return'Kaçağın konağı artık senin kâhyanın elinde.'}},
      {t:'Kralın önünde kendi hesabını aç',d:'Kralın gözü +6, şüphe −6.',f:()=>{ekle('goz',6);ekle('suphe',-6);return'Defterlerin temiz çıktı. Kral sana daha çok güveniyor.'}}]}}},

  {id:'kacirilanVaris',perde:[3],maks:1,w:()=>varis()&&son('kacirilanVaris',30)?.6:0,run:()=>{const v=varis();
    return{b:'Kaçırılan varis',i:'tied-scroll',m:`${v.ad} av dönüşü kaçırıldı. Fidye mektubunda 250 altın isteniyor; mühür yok, el yazısı titrek.`,s:[
      {t:'Hazineden fidye öde',d:'Hazine −250; varis kurtulur.',f:()=>{hz8(-250);return`${v.ad} bir köy yolunda, gözleri bağlı bulundu.`}},
      {t:'Kurtarma baskını düzenle',d:`%65: ${v.ad} ile ilişki +25, kralın gözü +10. Değilse varis ölür.`,f:()=>{if(R()<.65){v.iliski=kis(v.iliski+25,-100,100);ekle('goz',10);return'Şafakta kapıyı kırdınız. Varis senin atının terkisinde döndü.'}v.sag=false;gunluk(`${v.ad} kaçıranların elinde öldü.`);ekle('goz',-10);gerilim(8);return`${v.ad} baskında öldü. Saray yasta ve herkes seni suçluyor.`}},
      {t:'Kendi adamlarınla pazarlık et (5 nüfuz, 60 altın)',d:'%85 başarı.',ok:()=>G.ben.nufuz>=5&&G.ben.altin>=60,f:()=>{ekle('nufuz',-5);ekle('altin',-60);if(R()<.85){v.iliski=kis(v.iliski+15,-100,100);return'Varis gece yarısı sarayın arka kapısından içeri alındı.'}ekle('goz',-5);hz8(-250);return'Pazarlık bozuldu; fidye yine de ödendi.'}}]}}},

  {id:'iddiaci',perde:[2,3],maks:1,w:()=>bagliMi('varrow')&&son('iddiaci',20)?.7:0,run:()=>{const kr=G.komsu.varrow;
    return{b:'Kayıp prens',i:'crown',m:`Kuzeyden genç bir adam geldi: ${ek(kr.huk.ad,'in')} yıllar önce ölen ağabeyinin oğlu olduğunu söylüyor. Elinde eski bir yüzük var; yüzü gerçekten de Varrow\'lara benziyor.`,s:[
      {t:'İddiasını destekle',d:'Varrow hırsı −8, Varrow hükümdarı sana kin duyar (−20), gerilim +5.',f:()=>{ilerle('varrow',-8);krS8('varrow',-20);gerilim(5);return'Varrow sarayı ikiye bölündü.'}},
      {t:'Varrow kralına teslim et',d:'Varrow hükümdarı sana ısınır (+20); kralın gözü −3.',f:()=>{krS8('varrow',20);ekle('goz',-3);return'Genç adam zincirli bir arabayla kuzeye gönderildi. Bir daha duyulmadı.'}},
      {t:'Gizle; koz olarak tut',d:'Bir gün işine yarayabilir.',f:()=>{zincirEkle('iddiaciKoz',4,8);return'Delikanlı senin av köşkünde, adı değiştirilmiş.'}}]}}},
  {id:'iddiaciKoz',zincir:1,w:()=>bagliMi('varrow'),run:()=>{const kr=G.komsu.varrow;
    return{b:'Saklanan koz',i:'key',m:`${kr.huk.ad} av köşkünde ne sakladığını öğrendi. Elçisi korkuyla karışık bir öfkeyle kapında.`,s:[
      {t:'Kozu oyna: hırsından vazgeçsin',d:'Varrow hırsı −18, hükümdar sana kin duyar (−25), gerilim +4.',f:()=>{ilerle('varrow',-18);krS8('varrow',-25);gerilim(4);return'Varrow kralı dişlerini sıkarak geri adım attı.'}},
      {t:'Delikanlıyı ona sat',d:'+150 altın, şüphe +8, Varrow hükümdarı +10.',f:()=>{ekle('altin',150);ekle('suphe',8);krS8('varrow',10);return'Delikanlı bir gece gözden kayboldu. Kesen ağır.'}},
      {t:'Serbest bırak',d:'Şöhret +3.',f:()=>{ekle('sohret',3);return'Genç adam denizi aşıp gitti.'}}]}}},

  {id:'buyukMeclis',perde:[3],maks:1,w:()=>son('buyukMeclis',40)?1.2:0,run:()=>({b:'Büyük Meclis',i:'public-speaker',m:'Kral, yüz yıldır ilk kez bütün haneleri ve krallıkları Highmarch\'ta topladı. Salon tıklım tıklım; ilk sözü sana verdi.',s:[
      {t:'Birlik çağrısı yap',d:'Şöhret 50 ve üstüyse: gerilim −20, huzur +8. Değilse şöhret −5.',f:()=>{if(G.ben.sohret>=50){gerilim(-20);huz8(8);ekle('sohret',5);return'Lordlar birer birer ayağa kalktı. Fırtına bir süre dinecek.'}ekle('sohret',-5);return'Sözlerin uğultuda kayboldu.'}},
      {t:'Kendi davanı anlat',d:'Nüfuz +10, gerilim +8.',f:()=>{ekle('nufuz',10);gerilim(8);return'Kimin yanında olduğunu herkes öğrendi; düşmanların da.'}},
      {t:'Krallıkları suçla',d:'Bağlı krallıkların bağlılığı −8, kralın gözü +8.',f:()=>{for(const k of bagliler())krI8(k,-8);ekle('goz',8);gerilim(5);return'Kral memnun; elçiler salonu terk etti.'}}]})},

  /* ================= yükselenler ================= */
  {id:'yeniYuz',maks:6,w:()=>G.ay>3&&yukselenAday().length&&son('yeniYuz',5)?[0,1,1.4,1.6][perde()]:0,run:()=>{const y=pick(yukselenAday());const p=yukselenEkle(y);const k=p.yatkin,h=G.koltuk[k];const hb=h==='ben';const hq=h&&!hb?G.kisi[h]:null;
    return{b:'Saraya yeni bir yüz',i:'join',kim:p.id,m:`${p.ad} saraya geldi: ${p.tip}. Gözü ${KOLTUK[k].ad} koltuğunda${hb?', yani senin koltuğunda':hq?`; şimdi orada ${hq.ad} oturuyor`:''}. Herkes ona kimin kapı açacağına bakıyor.`,s:[
      ...(hb?[]:[{t:'Himayene al (60 altın)',d:`İlişki +25; gücü daha hızlı artar.${hq?` ${hq.ad} sana kızar (−8).`:''}`,ok:()=>G.ben.altin>=60,f:()=>{ekle('altin',-60);p.hami='ben';iliski(p.id,25);p.guc+=10;if(hq)iliski(hq.id,-8);return`${p.ad} sana minnettar; saraydaki ilk dostu sensin.`}}]),
      hb?{t:'Kapıyı kapat',d:'Gücü −15; ama sana düşman olur.',f:()=>{p.guc=Math.max(0,p.guc-15);iliski(p.id,-20);p.rakip='ben';return`${p.ad} kapıların yüzüne kapandığını gördü. Unutmayacak.`}}:
        {t:hq?`${ek(hq.ad,'i')} uyar`:'Kralı uyar',d:hq?`${hq.ad} ile ilişki +10; yeni gelen sana soğur.`:'Kralın gözü +2.',f:()=>{iliski(p.id,-15);p.guc=Math.max(0,p.guc-10);if(hq){iliski(hq.id,10);return`${hq.ad} uyarın için teşekkür etti.`}ekle('goz',2);return'Kral not aldı.'}},
      {t:'Uzaktan izle',d:'',f:()=>`${p.ad} kendi yolunu arıyor.`}]}}},

  {id:'gozDikti',maks:4,w:()=>yukselenler().some(p=>!p.koltuk&&p.guc>=100&&G.koltuk[p.yatkin])&&son('gozDikti',5)?4:0,run:()=>{const p=yukselenler().filter(p=>!p.koltuk&&p.guc>=100&&G.koltuk[p.yatkin]).sort((a,b)=>b.guc-a.guc)[0];const k=p.yatkin,h=G.koltuk[k];
    const gec=(q,s)=>{if(q){q.koltuk=null;q.kin+=20;q.azilAy=G.ay}G.koltuk[k]=p.id;p.koltuk=k;p.guc=50;const t=`${p.ad} ${KOLTUK[k].ad} oldu${q?`; ${q.ad} koltuğunu kaybetti`:''}.`;gunluk(t);return s||t};
    if(h==='ben')return{b:'Koltuğuna göz dikildi',i:'eye-target',kim:p.id,m:`${p.ad} artık açıkça senin ${KOLTUK[k].ad} koltuğunu istiyor. Kralın kulağına senin hatalarını fısıldıyor; arkasında kalabalık bir yandaş kitlesi var.`,s:[
      {t:'Yandaşlarını satın al (100 altın)',d:'Gücü yarıya iner; sana kin duyar.',ok:para8(100),f:()=>{ekle('altin',-100);p.guc=40;p.kin+=20;iliski(p.id,-15);return`${ek(p.ad,'in')} yandaşları birer birer ortadan kayboldu.`}},
      {t:'Ona başka bir kapı aç',d:'Gözünü başka bir koltuğa çevirir; ilişki +15.',f:()=>{const L=KOLTUKLAR.filter(x=>x!==k&&x!=='muhurdar'&&(x!=='basrahip'||p.din));p.yatkin=pick(L);p.guc=60;iliski(p.id,15);return`${p.ad} artık ${KOLTUK[p.yatkin].ad} koltuğuna bakıyor. Sana teşekkür etti.`}},
      {t:'Konseyin önünde meydan oku',d:'Şöhretin ve kralın gözün onun gücünü yenerse biter; yenemezse kralın gözü −10 ve sana karşı delil toplar.',f:()=>{const sen=G.ben.sohret+G.ben.goz+R()*40,o=p.guc+p.zeka*.5+R()*40;if(sen>=o){p.guc=20;ekle('sohret',5);return`${p.ad} salondan başı önde çıktı.`}ekle('goz',-10);p.sirOyuncu+=2;p.rakip='ben';return`${p.ad} sözlerini sana karşı çevirdi. Kral kaşlarını çattı.`}}]};
    const q=G.kisi[h];
    return{b:'Koltuk kavgası',i:'eye-target',kim:p.id,m:`${p.ad}, ${ek(q.ad,'in')} ${KOLTUK[k].ad} koltuğuna göz dikti. Kral iki taraftan da dilekçe aldı ve senin ne dediğini soruyor.`,s:[
      {t:`${ek(p.ad,'i')} destekle`,d:`Büyük ihtimalle koltuğa geçer; ${q.ad} sana kin duyar.`,f:()=>{const s=.55+(p.hami==='ben'?.2:0)+(p.guc-100)/200;if(R()<s){iliski(q.id,-20);q.kin+=10;iliski(p.id,20);if(p.hami!=='ben'&&p.iliski>20)p.hami='ben';return gec(q)}p.guc=50;iliski(q.id,-12);iliski(p.id,8);return`Kral ${ek(q.ad,'i')} yerinde tuttu. ${p.ad} yine de desteğini unutmadı.`}},
      {t:`${ek(q.ad,'i')} destekle`,d:`${q.ad} ile ilişki +15; ${p.ad} sana kin duyar.`,f:()=>{p.guc=45;p.kin+=15;iliski(p.id,-15);iliski(q.id,15);return`${q.ad} koltuğunu korudu.`}},
      {t:'Karışma',d:'Sonucu güçleri belirler.',f:()=>{if(R()<.35+(p.guc-100)/200+(q.sadakat<50?.1:0))return gec(q);p.guc=60;return`${q.ad} koltuğunda kaldı; ${p.ad} bekliyor.`}}]}}},

  {id:'emeklilik',maks:4,w:()=>konseyKisileri().some(p=>p.yas>=60&&p.koltuk!=='muhurdar')&&son('emeklilik',10)?.8:0,run:()=>{const p=pick(konseyKisileri().filter(p=>p.yas>=60&&p.koltuk!=='muhurdar'));const k=p.koltuk;
    const aday=yukselenAday().filter(y=>k!=='basrahip'||y.din);const y=aday.find(y=>y.yatkin===k)||(aday.length?pick(aday):null);
    const cek=()=>{p.koltuk=null;G.koltuk[k]=null;gunluk(`${p.ad} ${KOLTUK[k].ad} koltuğundan çekildi.`)};
    return{b:'Yorgun bir üye',i:'hourglass',kim:p.id,m:`${p.ad} ${p.yas} yaşında ve yorgun. Kral ${KOLTUK[k].ad} koltuğunu bırakmasını önerdi; ${p.ad} senin ne düşündüğünü soruyor.`,s:[
      {t:'Çekilmesini öğütle',d:'Koltuğa kralın seçtiği biri geçer.',f:()=>{cek();iliski(p.id,-5);atama(k);const n=G.koltuk[k];return`${p.ad} çekildi; ${KOLTUK[k].ad} artık ${n==='ben'?'sensin':n?G.kisi[n].ad:'boş'}.`}},
      {t:'Kalmasını destekle',d:'İlişki +12, kralın gözü −3.',f:()=>{iliski(p.id,12);ekle('goz',-3);return`${p.ad} bir yıl daha kalacak.`}},
      ...(y?[{t:`Yerine ${ek(y.ad,'i')} öner (3 nüfuz)`,d:`${y.tip}. Koltuğa geçer ve himayende olur.`,ok:()=>G.ben.nufuz>=3,f:()=>{const n=yukselenEkle(y,'ben')||(G.kisi[y.id]&&G.kisi[y.id].sag&&!G.kisi[y.id].koltuk?G.kisi[y.id]:null);if(!n){iliski(p.id,8);return`${y.ad} bu arada başka bir kapıya bağlanmış; ${p.ad} koltuğunda kaldı.`}ekle('nufuz',-3);cek();n.hami='ben';n.yatkin=k;G.koltuk[k]=n.id;n.koltuk=k;n.iliski=kis(n.iliski+20,-100,100);iliski(p.id,8);gunluk(`${n.ad} ${KOLTUK[k].ad} oldu.`);return`${n.ad} ${KOLTUK[k].ad} koltuğuna oturdu; ilk selamı sana verdi.`}}]:[])]}}},

  {id:'yegen',w:()=>G.ay>6&&yukselenAday().length&&konseyKisileri().length&&son('yegen',9)?.8:0,run:()=>{const p=rkisi(),y=pick(yukselenAday());
    return{b:'Bir himaye ricası',i:'scroll-quill',kim:p.id,m:`${p.ad}, ${ek(y.ad,'i')} saraya getirmek istiyor: ${y.tip}. Kralın onayı için senin de imzan gerekiyor.`,s:[
      {t:'İmzala',d:`${p.ad} ile ilişki +10. Yeni gelen onun adamı olur.`,f:()=>{iliski(p.id,10);yukselenEkle(y,p.id);return`${y.ad} ${ek(p.ad,'in')} himayesinde saraya girdi.`}},
      {t:'Kendi himayene almak şartıyla imzala (3 nüfuz)',d:`${p.ad} ile ilişki +3; yeni gelen senin adamın olur.`,ok:()=>G.ben.nufuz>=3,f:()=>{ekle('nufuz',-3);iliski(p.id,3);const n=yukselenEkle(y,'ben');if(!n)return`${y.ad} bu arada saraya kendi yolundan girmiş.`;n.iliski=kis(n.iliski+15,-100,100);return`${y.ad} saraya senin adınla girdi.`}},
      {t:'İmzalama',d:`${p.ad} ile ilişki −10.`,f:()=>{iliski(p.id,-10);return`${p.ad} kâğıdı buruşturdu.`}}]}}},

  {id:'yukselenSir',w:()=>yukselenler().some(p=>p.sirAday.length)&&son('yukselenSir',8)?.9:0,run:()=>{const p=pick(yukselenler().filter(p=>p.sirAday.length));
    return{b:'Hızlı yükselişin bedeli',i:'secret-book',kim:p.id,m:`${ek(p.ad,'in')} hızlı yükselişi herkesin dikkatini çekti. Eski bir yol arkadaşı, onun geçmişini satmaya hazır.`,s:[
      {t:'Satın al (70 altın)',d:'Bir sır kazanırsın.',ok:para8(70),f:()=>{if(!p.sirAday.length)return'Adam gelmedi.';ekle('altin',-70);const tur=p.sirAday.splice(0,1)[0];G.ben.sirlar.push({kim:p.id,tur});return`Sır: ${p.ad} ${sirD(p.id,tur)}.`}},
      {t:`Adamı ${ek(p.ad,'a')} gönder`,d:'İlişki +15; gücü +5.',f:()=>{iliski(p.id,15);p.guc+=5;return`${p.ad} eski dostunu bir daha konuşmayacak biçimde susturdu ve sana teşekkür etti.`}},
      {t:'Kov',d:'',f:()=>'Adam başka bir alıcı aramaya gitti.'}]}}},

  /* ================= taht kavgası ================= */
  {id:'darbe',perde:[2,3],maks:3,w:()=>darbeAday().length&&son('darbe',8)?1:0,run:()=>{const k=pick(darbeAday()),kr=G.komsu[k];const g=pick(GASPCI[k]);(G.bayrak.darbe=G.bayrak.darbe||{})[k]=G.ay;gerilim(4);
    return{b:`${kr.k} sarayında kılıçlar`,i:'throne-king',m:`${g.ad}, ${ek(kr.huk.ad,'in')} tahtına uzanıyor. Muhafızların yarısı onun yanında. İki taraf da Highmarch'tan bir işaret bekliyor.`,s:[
      {t:`${ek(g.ad,'a')} gizlice yardım et (80 altın)`,d:'Gaspçının şansı artar; kazanırsa sana çok şey borçlu olur. Şüphe +5.',ok:para8(80),f:()=>{ekle('altin',-80);ekle('suphe',5);zincirEkle('darbeSon',2,4,{k,g,yan:'gasp'});return'Altın gece yola çıktı.'}},
      {t:`${ek(kr.huk.ad,'a')} asker gönder`,d:'Hazine −100; meşru hükümdarın şansı artar.',f:()=>{hz8(-100);zincirEkle('darbeSon',2,4,{k,g,yan:'huk'});return'Taç süvarileri kuzeye yürüyor.'}},
      {t:'Uzak dur',d:'Kazanan kim olursa olsun sana borçlu olmaz.',f:()=>{zincirEkle('darbeSon',2,4,{k,g,yan:null});return'Highmarch sessiz kaldı.'}}]}}},
  {id:'darbeSon',zincir:1,w:v=>v&&bagliMi(v.k)&&!G.komsu[v.k].tamam,run:v=>{const kr=G.komsu[v.k],g=v.g,eski=kr.huk.ad;const s=.45+(v.yan==='gasp'?.22:v.yan==='huk'?-.25:0);
    if(R()<s){kr.huk={ad:tahtAdi8(g.ad,g.kadin),yas:g.yas,kadin:g.kadin};kr.ilerleme=Math.round(kr.ilerleme*.5);kr.sana=v.yan==='gasp'?50:v.yan==='huk'?-40:0;krI8(v.k,-5);gerilim(6);
      const t=`${eski} tahttan indirildi; ${kr.ad} artık ${ek(kr.huk.ad,'in')}.`;gunluk(t);
      return{b:`Yeni hükümdar: ${kr.k}`,i:'throne-king',m:`${t} ${v.yan==='gasp'?'Yeni hükümdar ilk mektubunu sana yazdı.':v.yan==='huk'?'Yeni hükümdar, düşmanına asker gönderenin kim olduğunu biliyor.':'Yeni hükümdar Highmarch\'ı tartıyor.'}`,s:[
        {t:'İlk tebriği sen gönder',d:'Hükümdar sana ısınır (+10); kralın gözü −3.',f:()=>{krS8(v.k,10);ekle('goz',-3);return'Mektubun ilk gelenlerdendi.'}},
        {t:'Kralı gaspçıyı tanımamaya çağır',d:`${kr.k} bağlılığı −15; kralın gözü +5; gerilim +4.`,f:()=>{krI8(v.k,-15);ekle('goz',5);gerilim(4);return'Yüce Taç yeni hükümdarı tanımadı. Elçiler soğuk.'}}]}}
    kr.sana=kis(kr.sana+(v.yan==='huk'?35:v.yan==='gasp'?-35:0),-100,100);krI8(v.k,5);gunluk(`${kr.k} sarayındaki darbe bastırıldı.`);
    return{b:'Darbe bastırıldı',i:'castle',m:`${g.ad} yakalandı. ${kr.huk.ad} tahtında. ${v.yan==='huk'?'Taç askerlerinin geldiğini unutmayacak.':v.yan==='gasp'?'Gaspçının kesesinde senin altının bulunduğu söyleniyor.':'Highmarch\'ın sessizliği not edildi.'}`,s:[
      {t:'Kazanana armağan gönder (50 altın)',d:'Hükümdar sana ısınır (+12).',ok:para8(50),f:()=>{ekle('altin',-50);krS8(v.k,12);return'Armağan teşekkürle kabul edildi.'}},
      {t:'Sessiz kal',d:'',f:()=>'Kimse bir şey demedi.'}]}}},

  /* ================= Gullhaven ================= */
  {id:'limanDogus',maks:1,w:()=>!G.liman&&G.ay>=10&&bagliMi('saltmere')?1.3:0,run:()=>{const sm=G.komsu.saltmere;G.liman={durum:1,tanindi:0,pay:0,ay:G.ay};gerilim(3);
    return{b:'Gullhaven Özgür Limanı',i:'anchor',m:`Saltmere kıyısındaki Gull Adası'nın tüccarları ${ek(sm.huk.ad,'in')} vergi memurlarını denize attı ve özgür bir liman ilan etti. Kralları yok; on iki tüccardan oluşan bir konsey yönetiyor. İlk elçileri Highmarch'a geldi.`,s:[
      {t:'Taç onları tanısın',d:'Hazine +100 (liman armağanı); Saltmere bağlılığı −15, hükümdarı sana kin duyar.',f:()=>{G.liman.tanindi=1;hz8(100);krI8('saltmere',-15);krS8('saltmere',-15);zincirEkle('limanPay',3,5);return'Gullhaven sancağı Highmarch limanında dalgalanıyor.'}},
      {t:'Saltmere\'yi destekle',d:'Saltmere hükümdarı sana ısınır (+15), bağlılığı +8.',f:()=>{krS8('saltmere',15);krI8('saltmere',8);zincirEkle('limanKusatma',3,6,{yan:'saltmere'});return'Gullhaven elçileri eli boş döndü.'}},
      {t:'Bekle ve gör',d:'',f:()=>{zincirEkle('limanPay',4,6);return'Taç sessiz. İki taraf da ne yapacağını bilmiyor.'}}]}}},
  {id:'limanPay',zincir:1,w:()=>limanVar(),run:()=>({b:'Gullhaven\'den teklif',i:'money-stack',m:'Gullhaven tüccar konseyinden Maren Holloway seni gizlice ziyaret etti: 120 altına limanın gümrük gelirinden bir pay. Ayda 15 altın, kimse bilmeden.',s:[
      {t:'Payı al (120 altın)',d:'Ayda +15 altın; şüphe +6. Saltmere bunu öğrenirse kızar.',ok:para8(120),f:()=>{ekle('altin',-120);ekle('suphe',6);G.liman.pay=1;zincirEkle('limanKusatma',4,8,{yan:'pay'});return'Bir sözleşme, iki mühür, tek nüsha.'}},
      {t:'Krala bildir',d:'Kralın gözü +6.',f:()=>{ekle('goz',6);return'Kral, Gullhaven\'in rüşvetle iş gördüğünü not etti.'}},
      {t:'Reddet',d:'',f:()=>'Maren omuz silkti: "Başka konsey üyeleri de var."'}]})},
  {id:'limanKorsan',perde:[2,3],maks:2,w:()=>limanVar()&&son('limanKorsan',8)?1:0,run:()=>({b:'Gullhaven korsanları',i:'drakkar',m:'Gullhaven bayrağı taşıyan iki gemi, Taç\'ın tahıl gemisini Highmarch açıklarında soydu. Ekmek fiyatları şimdiden yükseliyor.',s:[
      {t:'Gullhaven\'den tazminat iste',d:'Yarı yarıya: hazine +100 ya da gerilim +4.',f:()=>{if(R()<.5){hz8(100);return'Tüccar konseyi özür diledi ve ödedi.'}gerilim(4);return'"Onlar bizim gemimiz değil" dediler.'}},
      {t:'Taç donanmasını gönder',d:'Hazine −120, şöhret +4, gerilim +3.',f:()=>{hz8(-120);ekle('sohret',4);gerilim(3);return'Korsan gemileri yakıldı. Gullhaven sustu.'}},
      {t:'Görmezden gel',d:'Huzur −4.',f:()=>{huz8(-4);return'Kıtlık fısıltıları sokakta.'}}]})},
  {id:'limanKusatma',zincir:1,w:()=>limanVar(),run:v=>{const sm=G.komsu.saltmere;
    return{b:'Gullhaven kuşatıldı',i:'castle',m:`${sm.huk.ad} filosu Gullhaven'i kuşattı. Ada yalnız birkaç hafta dayanabilir. Tüccar konseyi Highmarch'a yalvarıyor.${G.liman.pay?' Senin payın da o limanda.':''}`,s:[
      {t:'Adaya erzak gönder (hazine −150)',d:'Gullhaven ayakta kalır; Saltmere bağlılığı −15, hükümdarı −20.',f:()=>{hz8(-150);krI8('saltmere',-15);krS8('saltmere',-20);G.liman.tanindi=1;gerilim(4);return'Taç gemileri ablukayı yararak geçti. Gullhaven yaşıyor.'}},
      {t:'Saltmere\'yi destekle',d:'Gullhaven düşer (payın biter); Saltmere hükümdarı +15.',f:()=>{G.liman.durum=2;G.liman.pay=0;krS8('saltmere',15);krI8('saltmere',8);gunluk('Gullhaven Saltmere\'ye geri döndü.');return'Gullhaven\'in on iki tüccarından dokuzu asıldı.'}},
      {t:'Arabulucu ol (5 nüfuz)',d:'%60: liman kalır ve tanınır, Saltmere küçük bir pay alır. Değilse düşer.',ok:()=>G.ben.nufuz>=5,f:()=>{ekle('nufuz',-5);if(R()<.6){G.liman.tanindi=1;krI8('saltmere',-3);ekle('sohret',5);return'Senin masanda bir antlaşma imzalandı. Adın iki limanda da anılıyor.'}G.liman.durum=2;G.liman.pay=0;gunluk('Gullhaven Saltmere\'ye geri döndü.');return'Görüşmeler çöktü; Gullhaven düştü.'}}]}}}
);
