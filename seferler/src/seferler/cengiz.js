/* ---------- Sefer: Cengiz Han (1204–1227) ----------
   Kaynaklar: Moğolların Gizli Tarihi (Onon ve de Rachewiltz çevirileri), Cüveyni ve Reşidüddin aktarımları;
   Wikipedia (Battle of Chakirmaut, Battle of Yehuling, Siege of Bukhara, Battle of the Indus); Sverdrup.
   Ordu sayıları verilmez. Tartışmalı sözler "rivayete göre" diye işaretli. */
SEFERLER.push({
 id:'cengiz',ad:'Cengiz Han',adIn:"Cengiz Han'ın",unvan:'Han',yillar:'1204–1227',kapak:'ordu',sonGorsel:'son',
 alt:"Bozkırın dağınık boylarını birleştirip Çin'den İndus'a uzanan imparatorluğu kuran han.",
 acilis:'cen_acilis',
 harita:{sinir:[55,122,27,52],baslangic:[108.5,48.5],
  sehirler:[['Onon',110.5,48.8],['Karakurum',102.8,47.2],['Zhongdu',116.4,39.9],['Buhara',64.42,39.77],['Semerkant',66.97,39.65],['Otrar',68.3,42.85],['Gazne',68.42,33.55],['Peşaver',71.57,34.0]],
  bolgeler:[['MOĞOL BOZKIRI',103,49.8],['JİN',114,37.2],['HAREZM',63.5,42.2]]},
 sonTarihte:"Cengiz Han 1227'de Tangutlara karşı seferdeyken öldü; mezarının yeri bugün de bilinmiyor. Kurduğu devlet oğulları ve torunları döneminde Kore'den Macaristan'a uzanan, tarihin karada kesintisiz en büyük imparatorluğu oldu.",
 bolumler:[
 {id:'nayman',yil:'1204',yer:'Nakhu Dağı',baslik:'Bozkırın Hâkimi',harita:[96,47.5],yol:[[104,48]],sahne:'ova',
  ozet:'Temüçin doğudaki boyları birleştirdi. Batıda son büyük rakip Naymanlar kaldı.',
  adimlar:[
   {tip:'sayfa',metin:`1204. Temüçin, Kereyitleri yendikten sonra doğu bozkırının tek hâkimi oldu. Batıda Tayang Han'ın Naymanları ve onlara katılan eski kan kardeşi Camuka kaldı. Temüçin'in ordusu yolda atlarını yormuştu.`},
   {tip:'karar',soru:'Naymanlar sayıca üstün, atların yorgun. Ne yaparsın?',
    secenekler:[
     {ad:'Her asker geceleri beş ayrı ateş yaksın',acik:'Ordu olduğundan kalabalık görünür, atlar da dinlenir.',etki:{moral:5},bayrak:'ates',tarih:1,sonuc:'Bozkır gece boyunca binlerce ateşle parladı. Nayman öncüleri şaşkın.'},
     {ad:'Beklemeden saldır',acik:'Naymanlar hazırlanmadan vur; ama atların yorgun.',etki:{},sonuc:'Ordu yorgun atlarla ilerledi.'}],
    tarihte:'Moğolların Gizli Tarihi\'ne göre Temüçin her askerin geceleri beş ateş yakmasını emretti; Naymanlar Moğol ordusunu olduğundan büyük sandı.'},
   {tip:'sahne',id:'cen_ates'},
   {tip:'savas',id:'cakirmavut'},
   {tip:'sayfa',metin:`Tayang Han savaşta öldü, Naymanlar dağıldı. 1206'da Onon ırmağı kıyısında toplanan kurultay Temüçin'i bütün Moğolların hanı ilan etti: Cengiz Han.`}
  ]},
 {id:'jin',yil:'1211',yer:'Yehuling',baslik:'Yaban Domuzu Geçidi',harita:[115,40.8],yol:[[110,44]],sahne:'ova',
  ozet:'Cengiz Han güneydeki zengin Jin imparatorluğuna yürüyor. Jin ordusu dağ geçidini tutuyor.',
  adimlar:[
   {tip:'sayfa',metin:`1211. Cengiz Han, Kuzey Çin'i yöneten Jin hanedanına karşı sefere çıktı. Jin ordusu, başkent Zhongdu'ya giden yoldaki dağ geçitlerini kalabalık bir orduyla tuttu.`},
   {tip:'karar',soru:'Jin ordusu geçidin iki yanına yayılmış. Nasıl saldırırsın?',
    secenekler:[
     {ad:'Mukali\'nin öncüleri geçidin ortasına yüklensin',acik:'Jin ordusu bölünürse geçit açılır.',etki:{},bayrak:'mukali',tarih:1,sonuc:'Mukali en seçkin atlılarla öne çıktı.'},
     {ad:'Geçidi dolanacak bir yol ara',acik:'Uzun sürer; Jin ordusu toparlanabilir.',etki:{moral:-5},sonuc:'Öncüler dağlarda yol arıyor.'}],
    tarihte:'Kaynaklar Moğol öncülerinin, Mukali\'nin önderliğinde Jin hattının ortasına yüklendiğini ve Jin ordusunu böldüğünü anlatır.'},
   {tip:'savas',id:'yehuling'}
  ]},
 {id:'harezm',yil:'1218–1220',yer:'Buhara',baslik:'Harezm',harita:[64.42,39.77],yol:[[85,44],[68.3,42.85]],sahne:'kale',
  ozet:'Harezmşah\'ın valisi Moğol kervanını kılıçtan geçirdi. Cengiz Han batıya dönüyor.',
  adimlar:[
   {tip:'sayfa',metin:`1218'de Cengiz Han'ın gönderdiği büyük bir tüccar kervanı Harezm'in sınır kenti Otrar'da öldürüldü. Cengiz Han açıklama istemek için elçiler gönderdi; Harezmşah Muhammed elçilerden birini öldürttü.`},
   {tip:'karar',soru:'Harezm ordusu şehirlere dağılmış. Nereden vurursun?',
    secenekler:[
     {ad:'Otrar\'ı oğullarına bırak, sen çölü aşıp Buhara\'nın arkasına çık',acik:'Harezmşah seni beklemediği yerden görür.',etki:{moral:10},bayrak:'col',tarih:1,sonuc:'Ordu Kızılkum çölünü geçti ve Buhara önünde belirdi.'},
     {ad:'Bütün orduyla Otrar\'dan başla',acik:'Şehir şehir ilerlersin; Harezmşah hazırlanır.',etki:{},sonuc:'Ordu Otrar önünde aylarca kaldı.'}],
    tarihte:'Cengiz Han Otrar kuşatmasını oğulları Çağatay ve Ögedey\'e bıraktı; kendisi Kızılkum çölünü aşıp Şubat 1220\'de Buhara önüne geldi.'},
   {tip:'sahne',id:'cen_buhara'},
   {tip:'savas',id:'buhara'},
   {tip:'sayfa',metin:`Buhara'nın kale muhafızları çarpışarak öldü, şehir yağmalandı ve yandı. Rivayete göre Cengiz Han halka "Tanrı'nın gazabı benim" diye seslendi. Ardından Semerkant düştü; Harezmşah Muhammed kaçarken Hazar Denizi'ndeki bir adada öldü.`}
  ]},
 {id:'indus',yil:'1221',yer:'İndus',baslik:'İndus Kıyısında',harita:[71.6,33.2],yol:[[66.97,39.65],[68.42,33.55]],sahne:'ova',
  ozet:'Harezmşah\'ın oğlu Celaleddin direnişi sürdürüyor. Cengiz Han onu İndus kıyısında yakaladı.',
  adimlar:[
   {tip:'sayfa',metin:`Harezmşah'ın oğlu Celaleddin, Parvan'da bir Moğol ordusunu yenmişti. Cengiz Han bizzat peşine düştü ve onu İndus ırmağının kıyısında, arkası suya dayalı yakaladı.`},
   {tip:'savas',id:'indus'},
   {tip:'sayfa',metin:`Ordusu dağılan Celaleddin atıyla yüksek kıyıdan İndus'a atlayıp karşı yakaya yüzdü. Rivayete göre Cengiz Han onun peşinden ok attırmadı ve oğullarına "Bir babanın böyle bir oğlu olmalı" dedi.`},
   {tip:'sahne',id:'cen_son'}
  ]}
 ]
});

Object.assign(SAVAS,{
 cakirmavut:{ad:'Çakırmavut Savaşı',yil:'1204',hedef:'komutan',renk:['#3a5a8a','#8a5a2a'],deployY:580,
  testS:{moral:10,bayrak:{ates:true}},
  arazi:{zemin:'#a8a870',tepeler:[[300,170,110]],bolgeler:[{tur:'orman',x:70,y:520,rx:45,ry:70,pusu:1},{tur:'orman',x:530,y:560,rx:45,ry:70,pusu:1}]},
  oneriPlan:'hilal',
  hedefMetin:'Tayang Han\'ın birliğini boz ya da Nayman ordusunu dağıt. Temüçin\'in birliği bozulursa kaybedersin.',
  komutanMetin:'Tayang Han düştü! Naymanlar dağıldı.',
  ipucu:['Naymanlar dağın eteğinde. Atlı okçularla yıprat, sahte kaçışla aşağı çek.','Camuka\'nın birlikleri savaşın ortasında geri çekilebilir.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const at=S.bayrak.ates;
   p('hassa',300,800,700,{ad:'Temüçin ve Keşik',kisa:'Temüçin',komutan:true});
   for(const x of [90,200,400,510])p('atliOkcu',x,640,800);
   p('agirSuvari',230,720,800,{ad:'Cebe\'nin Atlıları',kisa:'Cebe'});p('agirSuvari',370,720,800,{ad:'Kasar\'ın Atlıları',kisa:'Kasar'});
   const m=at?-10:10;
   e('atliOkcu',120,300,800,{ai:'okcu',moral:m});e('atliOkcu',480,300,800,{ai:'okcu',moral:m});
   e('agirSuvari',220,260,900,{ai:'firsatci',moral:m});e('agirSuvari',380,260,900,{ai:'firsatci',moral:m});
   e('piyade',300,240,900,{ad:'Nayman Piyadesi',kisa:'Piyade',ai:'tut',moral:m});
   e('atliOkcu',520,200,600,{ad:'Camuka\'nın Atlıları',kisa:'Camuka',ai:'firsatci',moral:m});
   e('agirSuvari',300,140,700,{ad:'Tayang Han ve Muhafızları',kisa:'Tayang',komutan:true,ai:'muhafiz',moral:m+10});
   for(const u of B.birlikler)if(u.taraf===1){u.men=u.max=Math.round(u.men*1.35);u.moral+=15}
  },
  saldiriT:40,
  etkiler:(S,b)=>[b.ates?'Geceleri yakılan ateşler: Naymanlar ordunu olduğundan büyük sanıyor':'Atlar yorgun'],
  olaylar:[{kos:B=>B.t>50,yap:B=>{const c=B.birlikler.find(u=>u.taraf===1&&u.kisa==='Camuka'&&u.durum==='ok');if(c){c.ai='cekil';mesaj('Camuka\'nın atlıları savaş alanından çekiliyor!')}}}],
  tarihte:'Naymanlar Nakhu dağının eteğinde yenildi. Tayang Han yaralanıp öldü, oğlu Küçlük kaçtı. Gizli Tarih\'e göre Camuka savaş sırasında Naymanları bırakıp çekildi.'},

 yehuling:{ad:'Yehuling Savaşı',yil:'1211',hedef:'komutan',renk:['#3a5a8a','#8a2a3a'],deployY:600,
  testS:{moral:10,bayrak:{mukali:true}},
  arazi:{zemin:'#9a9268',tepeler:[[300,380,60]]},
  engeller:[{x:0,y:200,w:110,h:500,tur:'ucurum'},{x:490,y:200,w:110,h:500,tur:'ucurum'}],
  oneriPlan:'hilal',zayifPlan:{hucum:'Dar geçitte Jin hattına doğrudan yüklenmek ağır kayıp verdirir.'},
  hedefMetin:'Jin komutanının birliğini boz ve geçidi aç. Cengiz Han\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Jin ordusu dağıldı. Zhongdu\'nun yolu açık!',
  ipucu:['Geçit dar: atlı okçular yanlardan dolanamaz. Güç merkezde.','Jin arbaletçileri tepede; onları ağır süvariyle bastır.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const mk=S.bayrak.mukali;
   p('hassa',300,830,700,{ad:'Cengiz Han ve Keşik',kisa:'Cengiz',komutan:true});
   p('agirSuvari',300,680,900,{ad:'Mukali\'nin Öncüleri',kisa:'Mukali',moral:mk?25:0});
   p('agirSuvari',200,720,800);p('agirSuvari',400,720,800);p('atliOkcu',200,640,800);p('atliOkcu',400,640,800);
   e('piyade',200,330,1200,{ad:'Jin Piyadesi',kisa:'Piyade',ai:'tut'});e('piyade',400,330,1200,{ad:'Jin Piyadesi',kisa:'Piyade',ai:'tut'});
   e('okcu',300,370,700,{ad:'Jin Arbaletçileri',kisa:'Arbalet',ai:'okcu'});
   e('agirSuvari',220,250,800,{ad:'Jin Süvarisi',kisa:'Süvari',ai:'firsatci'});e('agirSuvari',380,250,800,{ad:'Jin Süvarisi',kisa:'Süvari',ai:'firsatci'});
   e('piyade',300,160,800,{ad:'Jin Komutanı ve Muhafızları',kisa:'Komutan',komutan:true,ai:'muhafiz',moral:10});
   e('piyade',300,300,1000,{ad:'Jin Piyadesi',kisa:'Piyade',ai:'tut'});e('okcu',200,380,500,{ad:'Jin Arbaletçileri',kisa:'Arbalet',ai:'okcu'});
   for(const u of B.birlikler)if(u.taraf===1){u.men=u.max=Math.round(u.men*1.3);u.moral+=15}
   if(mk)for(const u of B.birlikler)if(u.taraf===1&&u.kisa==='Piyade')u.duzen=.8;
  },
  saldiriT:45,
  etkiler:(S,b)=>[b.mukali?'Mukali\'nin öncüleri merkeze yüklenecek':'Öncüler dolambaçlı yol aradı: ordu yorgun'],
  olaylar:[{kos:B=>B.t>3,yap:B=>mesaj('Jin ordusu geçidin iki yanını tutuyor.')}],
  tarihte:'Moğol öncülerinin hücumu Jin hattını böldü; Jin ordusu ağır kayıplarla dağıldı. Bu yenilgi Jin imparatorluğunun çöküşünün başlangıcı oldu; Zhongdu 1215\'te düştü.'},

 buhara:{ad:'Buhara Kuşatması',yil:'Şubat 1220',hedef:'komutan',renk:['#3a5a8a','#2a6a5a'],deployY:600,
  testS:{moral:10,bayrak:{col:true}},
  arazi:{zemin:'#c8b088',kale:true},
  duvar:{y:300,parcalar:[[0,120,1200],[120,240,1200],[240,360,850,1],[360,480,1200],[480,600,1200]]},
  oneriPlan:'savunma',
  hedefMetin:'İç kalenin surunda gedik aç ve muhafız komutanının birliğini boz. Cengiz Han\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Buhara\'nın iç kalesi düştü!',
  ipucu:['Moğollar Çin\'den getirdikleri kuşatma ustalarıyla mancınık kurdu: mancınıkları menzile getir.','Kalenin muhafızları Kanglı Türkleri: çıkış yapabilirler.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const col=S.bayrak.col;
   p('hassa',300,840,700,{ad:'Cengiz Han ve Keşik',kisa:'Cengiz',komutan:true});
   p('mancinik',200,680,150,{ad:'Mancınık',kisa:'Mancınık'});p('mancinik',400,680,150,{ad:'Mancınık',kisa:'Mancınık'});
   p('piyade',250,640,900,{ad:'Hasar Askerleri',kisa:'Hasar'});p('piyade',360,640,900,{ad:'Hasar Askerleri',kisa:'Hasar'});
   p('atliOkcu',120,700,800);p('atliOkcu',480,700,800);p('agirSuvari',300,740,800);
   const m=col?0:20;
   e('okcu',150,280,500,{ad:'Sur Okçuları',kisa:'Okçu',ai:'tut',moral:20+m});e('okcu',450,280,500,{ad:'Sur Okçuları',kisa:'Okçu',ai:'tut',moral:20+m});
   e('turkmenAtli',220,220,700,{ad:'Kanglı Atlıları',kisa:'Kanglı',ai:'firsatci',moral:25+m});e('piyade',380,220,900,{ad:'Buhara Muhafızları',kisa:'Muhafız',ai:'tut',moral:25+m});
   e('agirPiyade',300,140,600,{ad:'İç Kale Komutanı',kisa:'Komutan',komutan:true,ai:'tut',moral:40+m});
   for(const u of B.birlikler)if(u.taraf===1){u.men=u.max=Math.round(u.men*1.35);u.moral+=10}
  },
  saldiriT:40,
  etkiler:(S,b)=>[b.col?'Çölü aşıp beklenmedik yerden geldin: muhafızlar şaşkın':'Otrar\'da aylar kaybedildi: Buhara hazırlandı'],
  olaylar:[{kos:B=>B.duvar.parcalar.some(s=>s.hp<=0),yap:B=>mesaj('İç kalenin surunda gedik açıldı!')}],
  tarihte:'Buhara şehri birkaç gün içinde kapılarını açtı, ama iç kaledeki muhafızlar bir süre daha direndi. Kale mancınıklarla ve ateşle alındı; muhafızlar çarpışarak öldü.'},

 indus:{ad:'İndus Savaşı',yil:'Kasım 1221',hedef:'hepsi',renk:['#3a5a8a','#2a6a5a'],deployY:560,
  testS:{moral:10,bayrak:{}},
  arazi:{zemin:'#a89c68',tepeler:[[480,260,60]]},
  engeller:[{x:0,y:0,w:600,h:90,tur:'su'}],
  oneriPlan:'hilal',
  hedefMetin:'Celaleddin\'in ordusunu dağıt. Arkaları suya dayalı, son nefeslerine dek dövüşecekler. Cengiz Han\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Celaleddin\'in ordusu dağıldı!',
  ipucu:['Düşmanın arkası İndus: kaçacak yerleri yok, kolay bozulmazlar.','Kanatlardan sar, merkezi tut: Celaleddin\'in seçkin atlıları merkeze yüklenecek.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,820,800,{ad:'Cengiz Han ve Keşik',kisa:'Cengiz',komutan:true});
   for(const x of [80,520])p('atliOkcu',x,660,900);p('atliOkcu',200,620,800);p('atliOkcu',400,620,800);
   p('agirSuvari',230,700,900);p('agirSuvari',370,700,900);p('piyade',300,660,800,{ad:'Tümen Piyadesi',kisa:'Piyade'});
   e('turkmenAtli',140,220,800,{ad:'Kanglı ve Halaç Atlıları',kisa:'Atlı',ai:'saldirgan',moral:35});e('turkmenAtli',460,220,800,{ad:'Kanglı ve Halaç Atlıları',kisa:'Atlı',ai:'saldirgan',moral:35});
   e('piyade',220,200,900,{ad:'Harezm Piyadesi',kisa:'Piyade',ai:'tut',moral:40});e('piyade',380,200,900,{ad:'Harezm Piyadesi',kisa:'Piyade',ai:'tut',moral:40});
   e('agirSuvari',300,160,800,{ad:'Celaleddin ve Seçkin Atlıları',kisa:'Celaleddin',komutan:true,ai:'saldirgan',moral:50});e('okcu',300,240,700,{ad:'Harezm Okçuları',kisa:'Okçu',ai:'okcu',moral:40});e('turkmenAtli',300,280,700,{ad:'Kanglı Atlıları',kisa:'Atlı',ai:'saldirgan',moral:35});
   for(const u of B.birlikler)if(u.taraf===1){u.men=u.max=Math.round(u.men*1.6);u.moral+=15}
  },
  saldiriT:15,
  etkiler:()=>['Celaleddin\'in arkası İndus\'a dayalı: askerleri kaçamaz, ölesiye dövüşecek'],
  olaylar:[{kos:B=>B.t>3,yap:B=>{mesaj('Celaleddin seçkin atlılarıyla merkeze yükleniyor!');sfx('boru')}},
   {kos:B=>B.t>10,yap:B=>{const c=B.birlikler.find(u=>u.taraf===1&&u.komutan);if(c&&c.durum==='ok')c.ai='muhafiz'}}],
  tarihte:'Celaleddin\'in ordusu İndus kıyısında kuşatılıp dağıtıldı. Celaleddin atıyla ırmağa atlayıp kurtuldu ve yıllarca Moğollara karşı direnmeyi sürdürdü.'}
});

/* ---------- Ara sahneler ---------- */
function _otag(g,x,y,s,c){g.fillStyle=c||'#e8e0d0';g.beginPath();g.moveTo(x-22*s,y);g.lineTo(x-22*s,y-12*s);g.quadraticCurveTo(x,y-30*s,x+22*s,y-12*s);g.lineTo(x+22*s,y);g.fill();g.strokeStyle='rgba(90,60,30,.6)';g.lineWidth=1.5*s;g.beginPath();g.moveTo(x-22*s,y-12*s);g.lineTo(x+22*s,y-12*s);g.stroke();g.fillStyle='#5a3a20';g.fillRect(x-4*s,y-9*s,8*s,9*s)}
Object.assign(SAHNELER,{
 cen_acilis:{sure:15,ses:[[.6,'boru']],
  altyazi:[[0,5,'Moğol bozkırı. Dağınık boylar, bitmeyen kan davaları.'],[5,10,'Babası zehirlenip öldürülen, ailesiyle birlikte terk edilen bir çocuk büyüdü: Temüçin.'],[10,15,'1204\'e geldiğinde doğu bozkırının tamamı onun bayrağı altındaydı.']],
  ciz(g,t,K){K.gok(g,['#7aa0c8','#b8d0dc','#e8e0c0']);K.gunes(g,500,90,26,'#fffbe8',.3);K.sirt(g,220,26,'#8aa070',191);K.zemin(g,220,'#a8b070','#7a8448');
   for(const [x,s] of [[90,1],[160,1.3],[240,.9]])_otag(g,x,250,s);
   const x=K.ara(700,280,t,0,12);for(let i=0;i<6;i++)K.atli(g,x+i*50,300+(i%2)*12,1.4,'#3a5a8a',t*6+i,{bas:'bork',kos:t<12,at:i%2?'#6a4a2a':'#c8b898',yay:true});
   K.sancak(g,x-10,250,'#e8e8e8',t);
   K.vinyet(g,.45);K.baslik(g,'CENGİZ HAN','Moğol bozkırı · 1204',t,10,14.5)}},
 cen_ates:{sure:12,
  altyazi:[[0,5,'Sa\'ari bozkırı, 1204. Gece.'],[5,12,'Her asker beş ayrı ateş yaktı. Nayman öncüleri tepeden bakıp sonsuz bir ordu gördü.']],
  ciz(g,t,K){K.gok(g,['#0a0e20','#1a2038','#2a2a40']);K.yildizlar(g,140,201);K.sirt(g,200,30,'#14182a',202);K.zemin(g,200,'#12141e','#08080c');
   const n=Math.floor(K.ara(6,90,t,1,9));for(let i=0;i<n;i++){const x=(i*73)%640,y=230+((i*37)%160);K.ates(g,x,y,.35+((i*13)%10)/30,t+i)}
   K.kalabalik(g,{x0:40,y:170,n:3,dx:20,tur:'atli',c:'#2a2a2a',s:.8,faz:0,o:{at:'#222'}});
   K.vinyet(g,.6)}},
 cen_buhara:{sure:13,
  altyazi:[[0,4.5,'Şubat 1220. Moğol ordusu Kızılkum çölünü aştı.'],[4.5,9,'Buhara: medreseleri ve pazarlarıyla Maveraünnehir\'in büyük şehri.'],[9,13,'Kimse onları buradan beklemiyordu.']],
  ciz(g,t,K){K.gok(g,['#c8a070','#e8c898','#f4e0c0']);K.gunes(g,140,100,28,'#fff4d0',.35);
   K.sehir(g,240,640,230,'#b09068',6,{kule:[[400,80],[520,60]]});_kubbe(g,470,200,34,'#3a8ab0');g.fillStyle='#b09068';g.fillRect(430,200,80,30);g.fillRect(396,110,10,120);
   K.zemin(g,230,'#d8c090','#b09868');
   for(let i=0;i<30;i++){g.fillStyle='rgba(180,150,100,.3)';g.beginPath();g.ellipse((i*53)%300,260+(i*29)%120,20,4,0,0,7);g.fill()}
   const x=K.ara(-60,230,t,2,11);for(let i=0;i<5;i++)K.atli(g,x-i*48,320+(i%2)*12,1.4,'#3a5a8a',t*6+i,{bas:'bork',kos:t<11,at:'#6a4a2a',yay:true});
   K.vinyet(g,.45)}},
 cen_son:{sure:13,
  altyazi:[[0,5,'Celaleddin İndus\'un öbür yakasına yüzdü.'],[5,13,'Cengiz Han 1227\'de öldü. Mezarının yeri bugün de bilinmiyor.']],
  ciz(g,t,K){K.gok(g,['#5a3a4a','#a06a5a','#e8b080']);K.gunes(g,320,230,40,'#ffd8a0',.5);K.sirt(g,230,24,'#4a3a3a',211);K.zemin(g,230,'#5a4a38','#2a2018');
   for(let i=0;i<5;i++){g.fillStyle='rgba(30,20,20,.6)';g.beginPath();g.ellipse(120+i*100,240-(i%2)*6,40,8,0,0,7);g.fill()}
   K.atli(g,K.ara(80,560,t,0,13),300,1.8,'#2a2a2a',t*2,{at:'#2a2018'});
   K.vinyet(g,.55)}}
});
