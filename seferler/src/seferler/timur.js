/* ---------- Sefer: Timur (1398–1405) ----------
   Kaynaklar: Delhi için Zafernâme geleneği ve ona dayanan modern özetler; Ankara için Nicolle, Kafadar, Fine.
   Tartışmalı noktalar: yanan develer (rivayet), Ankara'nın günü (20 ya da 28 Temmuz), Bayezid'in "kafes"i (efsane).
   Ordu sayıları verilmez. */
SEFERLER.push({
 id:'timur',ad:'Timur',adIn:"Timur'un",unvan:'Emir',yillar:'1398–1405',kapak:'saray',sonGorsel:'saray',
 alt:"Semerkant'tan Delhi'ye, oradan Ankara'ya: çağının en korkulan fatihi.",
 acilis:'tmr_acilis',
 harita:{sinir:[28,80,22,45],baslangic:[66.97,39.65],
  sehirler:[['Semerkant',66.97,39.65],['Delhi',77.2,28.6],['Kâbil',69.2,34.5],['Herat',62.2,34.35],['Tebriz',46.3,38.08],['Sivas',37.02,39.75],['Ankara',32.86,39.93],['Bağdat',44.4,33.3],['Halep',37.16,36.2],['Otrar',68.3,42.85],['Bursa',29.06,40.19]],
  bolgeler:[['TİMURLU DEVLETİ',62,37.6],['DELHİ SULTANLIĞI',76,25.4],['OSMANLI',31.5,41.4]]},
 sonTarihte:"Timur, 1405 kışında Çin seferine çıkmışken Otrar'da hastalanıp öldü ve Semerkant'ta Gur-i Emir'e gömüldü. Ankara'dan sonra Osmanlılar on bir yıl süren bir taht kavgasına (Fetret Devri) düştü; devleti sonunda Çelebi Mehmed yeniden birleştirdi.",
 bolumler:[
 {id:'hindistan',yil:'1398',yer:'Delhi',baslik:'Fillerin Ülkesi',harita:[77.2,28.6],yol:[[69.2,34.5],[72.5,31.5]],sahne:'ova',
  ozet:'Timur Hindukuş\'u aşıp Delhi Sultanlığı\'na girdi. Sultanın ordusunda zırhlı savaş filleri var.',
  adimlar:[
   {tip:'sayfa',metin:`1398. Semerkant'ın emiri Timur, Hindukuş dağlarını aşıp Hindistan'a indi. Delhi Sultanı Mahmud Tuğluk ile veziri Mallu İkbal, ordularını şehrin önüne çıkardı.`},
   {tip:'sayfa',metin:`Sultanın ordusunda zincir zırhlı savaş filleri var. Bozkırdan gelen askerlerin çoğu böyle hayvanları ilk kez görüyor; ordugâhta korku yayılıyor.`},
   {tip:'karar',soru:'Askerlerin fillerden korkuyor. Ne yaparsın?',
    secenekler:[
     {ad:'Hattın önüne hendek kazdır, kazık çaktır',acik:'Filler ve atlılar hendeği aşamaz; ama sen de oradan hücum edemezsin.',etki:{moral:10},bayrak:'hendek',tarih:1,sonuc:'Askerler bütün gece hendek kazdı. Hendeğin arkasında korku azaldı.'},
     {ad:'Beklemeden saldır',acik:'Korkunun büyümesine fırsat verme.',etki:{moral:-5},sonuc:'Ordu açık sahaya dizildi.'}],
    tarihte:'Timur ordusunun önüne hendek kazdırdı. Kaynaklar, atlıların hendekle korunmasının alışılmadık olduğunu ve askerlerin moralini yükselttiğini anlatır.'},
   {tip:'karar',soru:'Fillere karşı bir hile düşünüyorsun.',
    secenekler:[
     {ad:'Develere kuru ot yükle, ateşe verip fillerin üstüne sal',acik:'Filler ateşten ürker; ama develer bir kez kullanılır.',etki:{},bayrak:'deve',tarih:1,sonuc:'Develerin sırtına saman ve odun balyaları bağlandı.'},
     {ad:'Okçuları öne çıkar, filleri okla karşıla',acik:'Zırhlı fillere ok az işler, ama sürücülerini vurabilirsin.',etki:{},bayrak:'okcular',sonuc:'Okçular ön safta.'}],
    tarihte:'Rivayete göre Timur, sırtlarına yanan ot yüklenmiş develeri fillerin üstüne sürdü; ürken filler kendi saflarını çiğnedi. Bu hikâye yaygındır ama her kaynakta geçmez.'},
   {tip:'sahne',id:'tmr_develer'},
   {tip:'savas',id:'delhi'},
   {tip:'sayfa',metin:`Sultan ile Mallu İkbal kaçtı. Delhi yağmalandı ve korkunç bir katliam yaşandı. Kaynaklar, Timur'un savaştan önce ordugâhındaki esirleri de öldürttüğünü yazar. Timur ganimetle ve filleriyle Semerkant'a döndü.`}
  ]},
 {id:'yildirim',yil:'1400–1402',yer:'Sivas',baslik:'İki Hükümdar',harita:[37.02,39.75],yol:[[62.2,34.35],[46.3,38.08]],sahne:'saray',
  ozet:'Batıda başka bir fatih yükseliyor: Osmanlı sultanı Yıldırım Bayezid.',
  adimlar:[
   {tip:'sayfa',metin:`Doğu Anadolu'da Timur ile Osmanlı sultanı Yıldırım Bayezid'in sınırları birbirine değdi. Bayezid'in elinden kaçan Anadolu beyleri Timur'a sığındı; Timur'un düşmanı Karakoyunlu Kara Yusuf da Bayezid'e.`},
   {tip:'sayfa',metin:`İki hükümdar birbirine sert mektuplar yazdı. 1400'de Timur, Osmanlı'nın elindeki Sivas'ı aldı. Bayezid, kuşattığı İstanbul'u bırakıp ordusunu doğuya yürüttü.`},
   {tip:'karar',soru:'Bayezid ordusuyla Sivas yönünde bekliyor. Nasıl yaklaşırsın?',
    secenekler:[
     {ad:'Onu atla: güneyden dolanıp Ankara\'ya, arkasına in',acik:'Bayezid seni kovalamak için sıcakta yürümek zorunda kalır.',etki:{moral:5},bayrak:'dolas',tarih:1,sonuc:'Timur Kızılırmak\'ın güneyinden dolanıp Ankara\'yı kuşattı. Bayezid geri dönüp onu kovalamak zorunda kaldı.'},
     {ad:'Doğrudan üstüne yürü',acik:'Bayezid seçtiği yerde, dinlenmiş ordusuyla seni bekler.',etki:{},sonuc:'Ordular Sivas yolunda karşı karşıya geldi.'}],
    tarihte:'Timur Bayezid\'in beklediği yerden geçmedi; dolanıp Ankara önüne geldi. Bayezid\'in ordusu temmuz sıcağında, yorgun düşerek geri dönmek zorunda kaldı.'}
  ]},
 {id:'ankara',yil:'Temmuz 1402',yer:'Ankara',baslik:'Çubuk Ovası',harita:[32.86,39.93],sahne:'ova',
  ozet:'Timur Ankara önünde, Çubuk ovasında. Bayezid yorgun ordusuyla geliyor.',
  adimlar:[
   {tip:'karar',soru:'Çubuk çayı iki ordunun da tek su kaynağı. Ne yaparsın?',
    secenekler:[
     {ad:'Çayın yatağını değiştir, suyu ordugâhına çevir',acik:'Osmanlı askeri temmuz sıcağında susuz kalır.',etki:{hazine:-5},bayrak:'su',tarih:1,sonuc:'Çubuk çayı bir bentle Timur\'un ordugâhına çevrildi.'},
     {ad:'Suya dokunma, ordunu dinlendir',acik:'İşçileri savaşa hazırlığa ver.',etki:{moral:5},sonuc:'Ordu gölgede dinleniyor.'}],
    tarihte:'Timur, Çubuk çayını kendi tarafındaki bir bende çevirdi; Osmanlı ordusu savaş günü susuz kaldı.'},
   {tip:'karar',soru:'Bayezid\'in ordusundaki Kara Tatarlar ve Anadolu beylerinin askerleri sana göz kırpıyor.',
    secenekler:[
     {ad:'Gizlice elçi gönder: savaşta taraf değiştirsinler',acik:'Beyleri, senin ordugâhındaki eski efendileri çağırıyor.',etki:{hazine:-10},bayrak:'elci',tarih:1,sonuc:'Elçiler gece Tatar ordugâhına süzüldü.'},
     {ad:'Güvenme, kılıcına dayan',acik:'Hileye para harcamazsın.',etki:{hazine:5},sonuc:'Kimseye haber gönderilmedi.'}],
    tarihte:'Savaş sırasında Kara Tatarlar ve Anadolu beyliklerinin askerleri saf değiştirip Timur\'un tarafına geçti. Önceden anlaşma yapılıp yapılmadığı kaynaklarda kesin değildir; Timur\'un ordusunda beylerinin bulunması etkili oldu.'},
   {tip:'karar',soru:'Hindistan\'dan getirdiğin filler ne yapsın?',
    secenekler:[
     {ad:'Merkezin önünde dursunlar',acik:'Düşman atları onları görünce ürker.',etki:{},bayrak:'filOn',tarih:1,sonuc:'Filler merkezin önünde, sırtlarındaki kulelerde okçular.'},
     {ad:'Ormana sakla, düşman yaklaşınca çıkar',acik:'Pusu: kimse onları beklemiyor.',etki:{},bayrak:'filOrman',sonuc:'Filler korunun gölgesine gizlendi.'}],
    tarihte:'Timur\'un Ankara\'da Hindistan\'dan getirdiği savaş filleriyle merkezde durduğu yazılır. Fillerin ormana saklanması oyuna özgü bir seçenektir.'},
   {tip:'sahne',id:'tmr_cubuk'},
   {tip:'savas',id:'ankara'}
  ]},
 {id:'esirsultan',yil:'1402–1405',yer:'Akşehir',baslik:'Esir Sultan',harita:[31.41,38.36],sahne:'saray',
  ozet:'Yıldırım Bayezid, Timur\'un elinde esir.',
  adimlar:[
   {tip:'sayfa',metin:`Bayezid kaçmaya çalışırken oğlu Musa Çelebi ile birlikte yakalandı. Timur'un çadırına getirildi.`},
   {tip:'karar',soru:'Esir sultana nasıl davranırsın?',
    secenekler:[
     {ad:'Hükümdara yakışır şekilde ağırla',acik:'Bir hükümdarın talihi bir günde dönebilir.',etki:{sohret:10},sonuc:'Bayezid\'e otağın yanında bir çadır verildi.'},
     {ad:'Sıkı gözetim altında, ordunla gezdir',acik:'Kaçma girişimlerine karşı.',etki:{sohret:-5},sonuc:'Bayezid ordunun ardından, muhafızlar arasında taşınıyor.'}],
    tarihte:'Kaynaklar ayrılır: kimi Timur\'un Bayezid\'e saygıyla davrandığını yazar. Kaçma girişiminden sonra kafesli bir arabada taşındığı anlatısı ise sonradan yaygınlaşmış bir rivayettir. Bayezid 1403 baharında Akşehir\'de esirken öldü. Bu kararın puanı yok.'},
   {tip:'sahne',id:'tmr_son'},
   {tip:'sayfa',gorsel:'saray',metin:`Timur Anadolu'yu beylere geri dağıttı ve Semerkant'a döndü. 1405 kışında Çin seferine çıktı; Otrar'da hastalanıp öldü.`}
  ]}
 ]
});

Object.assign(SAVAS,{
 delhi:{ad:'Delhi Savaşı',yil:'17 Aralık 1398',hedef:'komutan',renk:['#2f6a7a','#8a3a2a'],deployY:600,
  testS:{moral:15,bayrak:{hendek:true,deve:true}},
  arazi:{zemin:'#a8a068',tepeler:[[520,760,60]],bolgeler:[{tur:'orman',x:60,y:520,rx:45,ry:70,pusu:1},{tur:'bataklik',x:470,y:360,rx:70,ry:22}]},
  oneriPlan:'savunma',zayifPlan:{hucum:'Fillerin üstüne atlıyla yürümek atları ürkütür.'},
  hedefMetin:'Sultanın ve Mallu İkbal\'in birliğini boz. Timur\'un birliği bozulursa kaybedersin.',
  komutanMetin:'Sultan ile Mallu İkbal kaçtı. Delhi\'nin yolu açık!',
  ipucu:['Filler atları korkutur; atlılarını fillerden uzak tut.','Hendeği filler ve atlılar aşamaz: uçlarından dolanmaya çalışırlar.','Ateşli develer yaklaşan bir fili paniğe sürükler; panikleyen fil kendi saflarını çiğner.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('agirSuvari',300,780,700,{ad:'Timur ve Muhafızları',kisa:'Timur',komutan:true,moral:20});
   p('atliOkcu',120,640,800);p('atliOkcu',480,640,800);
   p('agirSuvari',90,720,800,{ad:'Pir Muhammed\'in Süvarisi',kisa:'Pir Mhd.'});p('agirSuvari',510,720,800);
   p('piyade',230,660,900);p('piyade',370,660,900);
   p('okcu',300,620,S.bayrak.okcular?900:600);
   if(S.bayrak.okcular)p('okcu',200,620,600);
   if(S.bayrak.deve){p('atesDeve',240,590,200,{rolSabit:1});p('atesDeve',360,590,200,{rolSabit:1})}
   if(S.bayrak.hendek)B.bolgeler.push({tur:'siper',gorunum:'kazik',x:300,y:565,rx:200,ry:12});
   for(const x of [140,220,300,380,460])e('fil',x,330,450,{ai:'saldirgan',moral:10});
   e('piyade',180,260,1100,{ai:'ilerle'});e('piyade',300,250,1100,{ai:'ilerle'});e('piyade',420,260,1100,{ai:'ilerle'});
   e('agirSuvari',70,280,900,{ai:'saldirgan'});e('agirSuvari',530,280,900,{ai:'saldirgan'});e('agirSuvari',300,200,700,{ai:'firsatci'});
   e('okcu',200,220,600,{ai:'okcu'});e('okcu',400,220,600,{ai:'okcu'});
   e('agirSuvari',300,170,700,{ad:'Sultan Mahmud ve Mallu İkbal',kisa:'Sultan',komutan:true,ai:'muhafiz'});
  },
  saldiriT:8,
  etkiler:(S,b)=>[b.hendek?'Hattın önünde hendek ve kazıklar':'Hendek yok: ordu açık sahada',b.deve&&'İki sürü ateşli deve',b.okcular&&'Okçular güçlendirildi'].filter(Boolean),
  olaylar:[{kos:B=>B.t>4,yap:B=>{mesaj('Filler borazanlarla ileri atıldı!');sfx('boru')}}],
  tarihte:'Delhi önündeki savaşta filler Timur\'un hendeğine ve oklarına çarptı; rivayete göre ateşli develerle ürkütüldü. Sultanın ordusu dağıldı, Mahmud Tuğluk ile Mallu İkbal kaçtı.'},

 ankara:{ad:'Ankara Savaşı',yil:'Temmuz 1402',hedef:'komutan',renk:['#2f6a7a','#8a2a2a'],deployY:600,
  testS:{moral:15,bayrak:{dolas:true,su:true,elci:true,filOn:true}},
  arazi:{zemin:'#b8a870',tepeler:[[300,140,80],[120,190,50]],dere:{y:470,g:22,gecit:[[60,180],[260,340],[430,560]]},bolgeler:[{tur:'orman',x:540,y:600,rx:50,ry:70,pusu:1}]},
  oneriPlan:'savunma',
  hedefMetin:'Yıldırım Bayezid\'i esir al (birliğini boz). Timur\'un birliği bozulursa kaybedersin.',
  komutanMetin:'Yıldırım Bayezid esir düştü!',
  ipucu:['Sırp zırhlı şövalyeleri çok güçlü: onları ok ve filler karşılasın.','Bayezid Çatal Tepe\'de, yeniçerilerinin arasında. Kanatlar çözülünce yalnız kalır.','Elçi gönderdiysen Tatarlar ve beylik askerleri savaşın ortasında taraf değiştirir.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('agirSuvari',300,800,800,{ad:'Timur ve Muhafızları',kisa:'Timur',komutan:true,moral:20});
   p('atliOkcu',110,640,900);p('atliOkcu',490,640,900);
   p('agirSuvari',80,710,900,{ad:'Mirza Şahruh\'un Süvarisi',kisa:'Şahruh'});p('agirSuvari',520,710,900,{ad:'Miranşah\'ın Süvarisi',kisa:'Miranşah'});
   p('piyade',230,680,900);p('piyade',370,680,900);p('okcu',300,640,700);
   p('agirSuvari',300,740,700,{ad:'Muhammed Sultan\'ın Yedeği',kisa:'Yedek'});
   if(S.bayrak.filOrman)p('fil',540,610,500,{ad:'Hint Filleri',kisa:'Fil'});else p('fil',300,590,500,{ad:'Hint Filleri',kisa:'Fil'});
   const m=40+(S.bayrak.su?-30:0)+(S.bayrak.dolas?-15:0);
   e('sovalye',470,330,900,{ad:'Stefan Lazareviç ve Sırp Şövalyeleri',kisa:'Sırplar',ai:'saldirgan',moral:m+25});
   e('sipahi',130,330,900,{ad:'Süleyman Çelebi\'nin Rumeli Sipahileri',kisa:'Süleyman',ai:'saldirgan',moral:m});
   e('atliOkcu',60,260,800,{ad:'Kara Tatarlar',kisa:'Tatarlar',ai:'okcu',moral:m}).donek=1;
   e('sipahi',220,280,700,{ad:'Anadolu Beyliklerinin Askerleri',kisa:'Beylikler',ai:'firsatci',moral:m}).donek=1;
   e('azab',250,300,1000,{ai:'ilerle',moral:m});e('azab',350,300,1000,{ai:'ilerle',moral:m});
   e('sovalye',540,270,700,{ad:'Vuk Lazareviç\'in Şövalyeleri',kisa:'Vuk',ai:'saldirgan',moral:m+25});
   e('sipahi',80,200,800,{ad:'Rumeli Sipahileri',kisa:'Sipahi',ai:'saldirgan',moral:m});
   e('yeniceriOk',250,220,800,{ai:'tut',moral:m});e('yeniceriOk',350,220,800,{ai:'tut',moral:m});
   e('sipahi',450,220,600,{ad:'Mehmed Çelebi\'nin Artçısı',kisa:'Mehmed',ai:'yedek',moral:m});
   e('agirPiyade',300,150,1000,{ad:'Yıldırım Bayezid ve Kapıkulu',kisa:'Bayezid',komutan:true,ai:'muhafiz',moral:m+25});
  },
  saldiriT:15,
  etkiler:(S,b)=>[b.dolas&&'Osmanlı ordusu sıcakta yürümekten yorgun',b.su&&'Osmanlı ordusu susuz',b.elci&&'Tatarlarla gizli anlaşma',b.filOrman?'Filler ormanda gizli':'Filler merkezin önünde'].filter(Boolean),
  olaylar:[
   {kos:B=>B.t>3,yap:B=>mesaj('Sırp şövalyeleri sağ kanattan yükleniyor!')},
   {kos:(B,S)=>S.bayrak.elci&&B.t>50,yap:(B,S)=>{let n=0;
     for(const u of B.birlikler)if(u.donek&&u.taraf===1&&u.durum==='ok'){n++;
       if(S.bayrak.elci){u.taraf=0;u.ai=null;u.emir={k:'tut'};u.ev={x:u.x,y:u.y};u.moral=Math.max(u.moral,60);rolAta(u);B.basta[1]-=u.max;B.bastaSay[1]--;B.basta[0]+=u.men;B.bastaSay[0]++}else{u.ai='cekil';u.moral=Math.min(u.moral,20)}}
     if(n){mesaj(S.bayrak.elci?'Kara Tatarlar ve beylik askerleri saf değiştirdi! Artık senin yanında savaşıyorlar.':'Tatarlar ve beylik askerleri savaş alanından çekiliyor!');sfx('boru')}
     for(const u of B.birlikler)if(u.taraf===1&&u.durum==='ok'&&!u.donek)u.moral-=5}}],
  tarihte:'Ankara\'da savaşın ortasında Kara Tatarlar ve Anadolu beylerinin askerleri Timur\'un tarafına geçti. Stefan Lazareviç\'in Sırp şövalyeleri sonuna dek dövüştü. Bayezid Çatal Tepe\'de kuşatıldı ve kaçarken yakalandı.'}
});

/* ---------- Ara sahneler ---------- */
function _kubbe(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.moveTo(x-r,y);g.bezierCurveTo(x-r,y-r*1.5,x-r*.2,y-r*1.7,x,y-r*2);g.bezierCurveTo(x+r*.2,y-r*1.7,x+r,y-r*1.5,x+r,y);g.fill();
 g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*r*.35,y);g.quadraticCurveTo(x+i*r*.2,y-r*1.3,x,y-r*2);g.stroke()}}
Object.assign(SAHNELER,{
 tmr_acilis:{sure:15,ses:[[.6,'boru']],
  altyazi:[[0,5,'Semerkant, 1398. Gök kubbeli medreseler, kervanların buluştuğu şehir.'],[5,10,'Bu şehrin emiri otuz yıldır savaşıyor; bir kez bile meydan savaşı kaybetmedi.'],[10,15,'Adı Timur. Gözü şimdi güneyde, Hindistan\'da.']],
  ciz(g,t,K){K.gok(g,['#5a8ab8','#a8c8dc','#f0e2c0']);K.gunes(g,520,80,24,'#fff8dc',.3);K.sirt(g,230,40,'#8a8a6a',61);
   g.fillStyle='#c8aa78';g.fillRect(150,170,340,90);for(const x of [150,470])g.fillRect(x,110,20,150);
   g.fillStyle='#2a7aa8';g.fillRect(220,150,200,30);g.fillStyle='#d8be8a';g.fillRect(270,180,100,80);g.fillStyle='#3a2a1a';g.beginPath();g.arc(320,260,30,Math.PI,0);g.fill();
   _kubbe(g,320,150,48,'#2a8ab8');_kubbe(g,190,170,24,'#3a9ac8');_kubbe(g,450,170,24,'#3a9ac8');
   for(const x of [160,480]){g.fillStyle='#2a8ab8';g.fillRect(x-10,106,20,8)}
   K.zemin(g,260,'#b8a070','#8a7450');
   const x=K.ara(-80,700,t,0,15);for(let i=0;i<6;i++)K.deve(g,x-i*62,300,1.8,t*6+i,false,t);
   K.atli(g,250,330,1.6,'#2f6a7a',t*2,{bas:'sarik',mizrak:true,at:'#3a2a1c'});
   K.vinyet(g,.45);K.baslik(g,'TİMUR','Semerkant · 1398',t,10,14.5)}},
 tmr_develer:{sure:13,ses:[[6,'boru']],
  altyazi:[[0,4.5,'Delhi önü. Zincir zırhlı filler borazanlarla ilerliyor.'],[4.5,9,'Rivayete göre Timur, sırtlarına ot yüklenmiş develeri ateşe verip fillerin üstüne sürdü.'],[9,13,'Ürken filler geri döndü ve kendi saflarını çiğnedi.']],
  ciz(g,t,K){K.gok(g,['#d8a878','#ecc89a','#f4dcb4']);K.gunes(g,140,110,28,'#fff0c8',.35);K.sirt(g,210,24,'#b89a6a',71);K.zemin(g,220,'#b8a068','#8a7448');
   const geri=t>9,fx=geri?K.ara(380,520,t,9,13):K.ara(560,400,t,0,9);
   for(let i=0;i<3;i++)K.fil(g,fx+i*70,280+i*12,1.3,'#7a7a7a',t*3+i,{zirh:'#b8b8b8',yon:geri?1:-1});
   if(t>4.5){const dx=K.ara(-60,360,t,4.5,9.5);for(let i=0;i<4;i++){const x=dx-i*66,y=300+(i%2)*16;K.deve(g,x,y,2.2,t*8+i,true,t+i)}}
   K.kalabalik(g,{x0:20,y:330,n:5,dx:28,tur:'piyade',c:'#2f6a7a',s:1.1,faz:0,o:{dur:true,yay:true}});
   K.vinyet(g,.45)}},
 tmr_cubuk:{sure:13,
  altyazi:[[0,4.5,'Temmuz 1402, Ankara yakınında Çubuk ovası.'],[4.5,9,'Timur, Çubuk çayının yatağını bir bentle kendi ordugâhına çevirdi.'],[9,13,'Sıcakta yürüyüp gelen Osmanlı askerleri kuru bir dere yatağı buldu.']],
  ciz(g,t,K){K.gok(g,['#8ab8d8','#c8dce4','#f0e6c8']);K.gunes(g,320,60,30,'#fffbe0',.45);K.sirt(g,200,40,'#a89060',81);K.zemin(g,210,'#c4ac72','#9a8250');
   const k=K.ara(0,1,t,3,9);
   g.fillStyle='#6a5a3a';g.beginPath();g.moveTo(0,300);g.quadraticCurveTo(320,260,640,310);g.lineTo(640,330);g.quadraticCurveTo(320,280,0,320);g.fill();
   g.fillStyle=`rgba(70,130,160,${1-k})`;g.beginPath();g.moveTo(0,302);g.quadraticCurveTo(320,262,640,312);g.lineTo(640,328);g.quadraticCurveTo(320,278,0,318);g.fill();
   g.fillStyle='rgba(70,130,160,.95)';g.beginPath();g.moveTo(140,288);g.quadraticCurveTo(160,250,150+k*40,230-k*10);g.lineTo(170+k*40,232-k*10);g.quadraticCurveTo(178,255,160,288);g.fill();
   g.fillStyle='#8a7a5a';g.fillRect(120,282,60,12);
   K.cadir(g,200,225,1,'#2f6a7a');K.cadir(g,260,222,.8,'#2f6a7a');
   for(let i=0;i<5;i++)K.kisi(g,40+i*34+Math.sin(t+i)*2,300,1.1,'#2f6a7a',{t:t+i,bas:'sarik'});
   if(t>9)K.kalabalik(g,{x0:K.ara(640,470,t,9,13),y:345,n:5,dx:30,tur:'piyade',c:'#8a2a2a',s:1.1,faz:t*2,o:{bas:'bork'}});
   K.vinyet(g,.45)}},
 tmr_son:{sure:13,
  altyazi:[[0,5,'Yıldırım Bayezid, 1403 baharında Akşehir\'de esirken öldü.'],[5,13,'Timur iki yıl sonra, Çin seferine çıkmışken Otrar\'da öldü. Semerkant\'ta, Gur-i Emir\'de yatıyor.']],
  ciz(g,t,K){K.gok(g,['#0e1428','#26304a','#5a4a5a']);K.yildizlar(g,120,91);K.hilalAy(g,480,70,14);
   K.zemin(g,290,'#1a1a24','#0a0a10');
   g.fillStyle='#2a2a38';g.fillRect(250,210,140,80);_kubbe(g,320,210,58,'#1f5a78');g.fillStyle='#2a2a38';g.fillRect(268,190,104,22);
   for(const x of [232,408]){g.fillStyle='#2a2a38';g.fillRect(x-8,120,16,170)}
   K.kar(g,t,.6);K.isik(g,320,270,90,'255,200,120',.18);K.ates(g,320,290,.6,t);
   K.vinyet(g,.6)}}
});
