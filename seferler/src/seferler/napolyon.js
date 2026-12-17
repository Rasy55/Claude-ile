/* ---------- Sefer: Napolyon Bonapart (1793–1815) ----------
   Kaynaklar: Toulon 1793, Arcole 1796, Austerlitz 1805 (Wikipedia; worldhistory.org; historyofwar.org;
   napoleon.org), Waterloo 1815 (Wikipedia). Ordu sayıları verilmez. Ünlü sözler "rivayete göre" diye işaretli. */
SEFERLER.push({
 id:'napolyon',ad:'Napolyon Bonapart',adIn:"Napolyon'un",unvan:'İmparator',yillar:'1793–1815',kapak:'ordu',sonGorsel:'son',
 alt:"Toulon'un genç topçu yüzbaşısından Fransızların imparatoruna, oradan Waterloo'ya.",
 acilis:'nap_acilis',
 harita:{sinir:[-4,19,40.5,53],baslangic:[8.74,41.92],
  sehirler:[['Ajaccio',8.74,41.92],['Toulon',5.93,43.12],['Paris',2.35,48.86],['Milano',9.19,45.46],['Arcole',11.28,45.36],['Viyana',16.37,48.21],['Austerlitz',16.76,49.15],['Brüksel',4.35,50.85],['Waterloo',4.4,50.68],['Elba',10.3,42.78]],
  bolgeler:[['FRANSA',2.2,46.8],['AVUSTURYA',14.5,47.4],['İTALYA',11.5,43.6]]},
 sonTarihte:"Napolyon Waterloo'dan sonra tahttan ikinci kez çekildi ve İngilizler tarafından Atlas Okyanusu'ndaki Saint Helena adasına sürüldü. 1821'de orada öldü. Hazırlattığı Medeni Kanun, birçok ülkenin hukukunu bugün de etkiliyor.",
 bolumler:[
 {id:'toulon',yil:'Aralık 1793',yer:'Toulon',baslik:'Topçu Yüzbaşısı',harita:[5.93,43.12],yol:[[7.2,42.6]],sahne:'kale',
  ozet:'Devrim Fransası\'nın en önemli liman kenti İngiliz ve İspanyol donanmalarının elinde.',
  adimlar:[
   {tip:'sayfa',metin:`1793. Devrim Fransası her yandan saldırı altında. Toulon limanı Fransız krallığı yanlılarınca İngiliz ve İspanyol donanmalarına açılmıştı. Kuşatma ordusunun topçusuna, Korsikalı yirmi dört yaşında bir yüzbaşı atandı: Napolyon Bonapart.`},
   {tip:'karar',soru:'Şehir surlarını dövmek aylar sürer. Topları nereye kurarsın?',
    secenekler:[
     {ad:'Limana bakan burnu ve tabyasını al, oradan donanmayı döv',acik:'Donanma limanda kalamazsa şehir de tutunamaz.',etki:{moral:5},bayrak:'burun',tarih:1,sonuc:'Toplar limana hâkim tepeye çevrildi. Önce "Küçük Cebelitarık" tabyası alınmalı.'},
     {ad:'Doğrudan şehrin surlarını döv',acik:'Bilinen yol, ama uzun ve kanlı.',etki:{},sonuc:'Toplar surlara çevrildi.'}],
    tarihte:'Bonapart, limanı gören burnu ve üzerindeki tabyaları almayı önerdi. Tabyalar 17 Aralık 1793\'te alındı; müttefik donanması limanı bırakıp çekildi.'},
   {tip:'savas',id:'toulon'},
   {tip:'sayfa',metin:`Toulon'dan sonra Bonapart tuğgeneralliğe yükseltildi. Birkaç yıl sonra, yirmi altı yaşında, İtalya Ordusu'nun başına geçti.`}
  ]},
 {id:'arcole',yil:'Kasım 1796',yer:'Arcole',baslik:'Arcole Köprüsü',harita:[11.28,45.36],yol:[[9.19,45.46]],sahne:'ova',
  ozet:'İtalya\'da Avusturya ordusu Bonapart\'ı sıkıştırıyor. Yol, bataklıkların arasındaki dar bir köprüden geçiyor.',
  adimlar:[
   {tip:'sayfa',metin:`Kasım 1796. Avusturya ordusu Mantova'yı kurtarmak için ilerliyor. Bonapart onu yandan vurmak için bataklıkların arasından Arcole köyüne yürüdü. Alpone deresinin üstündeki tek köprüyü Hırvat piyadeleri tutuyordu.`},
   {tip:'karar',soru:'Askerlerin köprüde ateş altında duraksıyor. Ne yaparsın?',
    secenekler:[
     {ad:'Bayrağı kendin kap, köprüye atıl',acik:'Askerler peşinden gelebilir; ama sen de ateşin ortasında olursun.',etki:{moral:10},bayrak:'bayrak',tarih:1,sonuc:'Bonapart bayrağı kaptı ve köprüye koştu.'},
     {ad:'Geri çekil, karşı kıyıdan dolanacak yol ara',acik:'Daha az kayıp, ama zaman kaybı.',etki:{},bayrak:'dolan',sonuc:'Bir tümen aşağıda karşıya geçmek için yola çıktı.'}],
    tarihte:'Bonapart bayrağı alıp köprüye atıldı; ama saldırı ateşin önünde durdu ve kendisi kargaşada bataklığa düştü. Köy ancak üçüncü gün, Fransızların başka bir yerden karşıya geçmesiyle alındı.'},
   {tip:'karar',soru:'Üçüncü gün. Avusturya hattının arkasına sızabilecek birkaç atlın var.',
    secenekler:[
     {ad:'Birkaç borazancıyı düşmanın arkasına gönder, hücum borusu çalsınlar',acik:'Düşman büyük bir birliğin arkadan geldiğini sanabilir.',etki:{},bayrak:'boru',tarih:1,sonuc:'Bir avuç atlı ve borazancı sazlıkların arasından süzüldü.'},
     {ad:'Atlıları hatta tut',acik:'Her asker gerekli.',etki:{moral:5},sonuc:'Atlılar yedekte.'}],
    tarihte:'Bonapart\'ın, küçük bir atlı birliğini borazancılarla birlikte Avusturya hattının arkasına gönderip hücum borusu çaldırdığı ve bunun düşmanı paniğe sürüklediği anlatılır.'},
   {tip:'sahne',id:'nap_arcole'},
   {tip:'savas',id:'arcole'}
  ]},
 {id:'austerlitz',yil:'2 Aralık 1805',yer:'Austerlitz',baslik:'Austerlitz Güneşi',harita:[16.76,49.15],yol:[[13.5,48.5]],sahne:'ova',
  ozet:'Artık Fransızların imparatoru. Karşısında Rus Çarı ile Avusturya İmparatoru\'nun birleşik ordusu.',
  adimlar:[
   {tip:'sayfa',metin:`1804'te Napolyon kendini Fransızların imparatoru ilan etti. Bir yıl sonra Rus ve Avusturya ordularını Moravya'da, Austerlitz köyü yakınında karşıladı. Savaş alanının ortasında Pratzen tepeleri yükseliyordu.`},
   {tip:'karar',soru:'Müttefikler senin zayıf olduğunu düşünüyor. Bunu nasıl kullanırsın?',
    secenekler:[
     {ad:'Pratzen tepelerini bırak, sağ kanadını bilerek zayıf tut',acik:'Müttefikler sağ kanadına yüklenmek için tepeden inerse merkezleri boşalır.',etki:{},bayrak:'tuzak',tarih:1,sonuc:'Fransız birlikleri Pratzen\'den çekildi. Sağ kanatta yalnız birkaç tümen kaldı.'},
     {ad:'Pratzen\'i tut, sağlam bir hat kur',acik:'Güvenli, ama müttefikler sana saldırmayabilir.',etki:{moral:5},sonuc:'Fransızlar tepelere yerleşti.'}],
    tarihte:'Napolyon günler önce Pratzen tepelerinden bilerek çekildi ve sağ kanadını zayıf bıraktı. Müttefikler bu kanada yüklenmek için tepelerden inince Soult\'un kolordusu sisin içinden Pratzen\'e çıkıp müttefik merkezini ikiye böldü.'},
   {tip:'sahne',id:'nap_austerlitz'},
   {tip:'savas',id:'austerlitz'}
  ]},
 {id:'waterloo',yil:'18 Haziran 1815',yer:'Waterloo',baslik:'Yüz Gün',harita:[4.4,50.68],yol:[[2.35,48.86]],sahne:'ova',
  ozet:'Rusya felaketi, tahttan çekilme ve Elba sürgünü... Napolyon kaçıp yeniden tahta çıktı.',
  adimlar:[
   {tip:'sayfa',metin:`1812'de Rusya seferinde ordusunu kaybeden Napolyon, 1814'te tahttan çekilip Elba adasına sürüldü. Mart 1815'te adadan kaçıp Paris'e döndü ve yeniden tahta çıktı. Belçika'da Wellington'ın İngiliz-müttefik ordusu ve Blücher'in Prusyalıları onu bekliyordu.`},
   {tip:'karar',soru:'Bütün gece sağanak yağdı. Toprak çamur; toplar zor ilerliyor. Ne zaman saldırırsın?',
    secenekler:[
     {ad:'Toprağın kurumasını bekle, öğleye doğru saldır',acik:'Toplar daha etkili olur; ama Prusyalılara zaman kazandırırsın.',etki:{},bayrak:'bekle',tarih:1,sonuc:'Saldırı öğleye doğru başladı.'},
     {ad:'Şafakta, çamura rağmen saldır',acik:'Prusyalılar yetişmeden Wellington\'ı vurursun; ama toplar çamurda.',etki:{moral:5},bayrak:'erken',sonuc:'Ordu şafakta çamurun içinde ilerledi.'}],
    tarihte:'Napolyon, toprağın kuruması için saldırıyı öğleye doğru başlattı. Bu gecikme, Blücher\'in Prusyalılarına öğleden sonra savaş alanına yetişme fırsatı verdi.'},
   {tip:'sahne',id:'nap_waterloo'},
   {tip:'savas',id:'waterloo',yenilgiyeIzin:true},
   {tip:'sayfa',metin:`Akşam Muhafızların son saldırısı da geri püskürtüldü; Prusyalılar sağ kanattan yüklenince Fransız ordusu dağıldı. Napolyon dört gün sonra tahttan ikinci kez çekildi.`},
   {tip:'sahne',id:'nap_son'}
  ]}
 ]
});

Object.assign(SAVAS,{
 toulon:{ad:'Toulon Kuşatması',yil:'17 Aralık 1793',hedef:'komutan',renk:['#2a3a8a','#a02a2a'],deployY:600,
  testS:{moral:10,bayrak:{burun:true}},
  arazi:{zemin:'#a89c70',kale:true,tepeler:[[300,180,90]]},
  engeller:[{x:0,y:0,w:600,h:60,tur:'su'}],
  duvar:{y:300,parcalar:[[0,120,1000],[120,240,1000],[240,360,750,1],[360,480,1000],[480,600,1000]]},
  oneriPlan:'savunma',
  hedefMetin:'Tabyanın surunda gedik aç ve tabya komutanının birliğini boz. Bonapart\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'"Küçük Cebelitarık" düştü! Donanma limanı bırakıyor.',
  ipucu:['Toplar yalnız dururken atar: menzile getir, beklet.','Fırtınalı gece saldırısı: gedik açılınca hat piyadesini sür.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const bur=S.bayrak.burun;
   p('kirasiyer',300,840,400,{ad:'Yüzbaşı Bonapart ve Topçu Muhafızları',kisa:'Bonapart',komutan:true});
   for(const x of [180,300,420])p('topcu',x,650,200,{ad:'Topçular',kisa:'Top'});
   p('hatPiyade',220,710,900);p('hatPiyade',380,710,900);p('hatPiyade',300,760,900);p('husar',100,760,500);
   if(!bur)for(const q of B.duvar.parcalar)q.hp=q.max=Math.round(q.hp*1.4);
   e('hatPiyade',160,280,600,{ad:'İngiliz Piyadesi',kisa:'İngiliz',ai:'tut',moral:30});e('hatPiyade',440,280,600,{ad:'İngiliz Piyadesi',kisa:'İngiliz',ai:'tut',moral:30});
   e('topcu',300,240,150,{ad:'Tabya Topları',kisa:'Top',ai:'tut'});
   e('hatPiyade',220,200,700,{ad:'İspanyol Piyadesi',kisa:'İspanyol',ai:'tut',moral:20});e('hatPiyade',380,200,700,{ad:'Napoli Piyadesi',kisa:'Napoli',ai:'tut',moral:20});
   e('agirPiyade',300,130,600,{ad:'Tabya Komutanı',kisa:'Komutan',komutan:true,ai:'tut',moral:40});
  },
  etkiler:(S,b)=>[b.burun?'Hedef: limana hâkim tabya':'Hedef: şehir surları, daha kalın'],
  olaylar:[{kos:B=>B.duvar.parcalar.some(s=>s.hp<=0),yap:B=>mesaj('Tabyada gedik açıldı!')}],
  tarihte:'17 Aralık 1793 gecesi, fırtınada yapılan saldırıyla tabyalar alındı. Bonapart bu saldırıda yaralandı. İngiliz ve İspanyol gemileri birkaç gün içinde limanı terk etti.'},

 arcole:{ad:'Arcole Savaşı',yil:'15–17 Kasım 1796',hedef:'komutan',renk:['#2a3a8a','#e8e0d0'],deployY:560,
  testS:{moral:10,bayrak:{bayrak:true,boru:true}},
  arazi:{zemin:'#8a9468',dere:{y:420,g:40,gecit:[[280,320]]},bolgeler:[{tur:'bataklik',x:110,y:520,rx:110,ry:60},{tur:'bataklik',x:490,y:520,rx:110,ry:60},{tur:'bataklik',x:120,y:330,rx:100,ry:45},{tur:'bataklik',x:480,y:330,rx:100,ry:45}]},
  oneriPlan:'hucum',
  hedefMetin:'Köprüyü geç ve Avusturya komutanının birliğini boz. Bonapart\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Arcole alındı! Avusturyalılar çekiliyor.',
  ipucu:['Köprü tek geçit: dere başka yerden çok yavaş geçilir, bataklık daha da yavaş.','Topları köprünün karşısındaki Hırvat piyadesine çevir.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const bay=S.bayrak.bayrak;
   p('kirasiyer',300,bay?710:800,400,{ad:'General Bonapart ve Kurmayı',kisa:'Bonapart',komutan:true,moral:bay?30:0});
   p('hatPiyade',300,660,900,{moral:bay?20:0});p('hatPiyade',220,720,900);p('hatPiyade',380,720,900);
   p('topcu',200,640,200,{ad:'Topçular',kisa:'Top'});p('topcu',400,640,200,{ad:'Topçular',kisa:'Top'});p('husar',480,780,500);
   if(S.bayrak.dolan)p('hatPiyade',560,300,700,{ad:'Augereau\'nun Tümeni',kisa:'Augereau'});
   e('hatPiyade',300,350,800,{ad:'Hırvat Piyadesi',kisa:'Hırvat',ai:'tut',moral:30});e('hatPiyade',200,300,800,{ad:'Avusturya Piyadesi',kisa:'Avusturya',ai:'tut',moral:20});e('hatPiyade',400,300,800,{ad:'Avusturya Piyadesi',kisa:'Avusturya',ai:'tut',moral:20});
   e('topcu',300,260,150,{ad:'Avusturya Topları',kisa:'Top',ai:'tut'});e('husar',100,220,500,{ad:'Avusturya Hussarları',kisa:'Hussar',ai:'firsatci'});
   e('agirPiyade',300,170,600,{ad:'Alvinczi\'nin Kurmayı',kisa:'Alvinczi',komutan:true,ai:'muhafiz',moral:30});
  },
  saldiriT:60,
  etkiler:(S,b)=>[b.bayrak?'Bonapart bayrakla en önde: askerler coşkulu ama o da ateşin içinde':'Bir tümen karşı kıyıdan dolanıyor',b.boru&&'Borazancılar düşman hattının arkasında'].filter(Boolean),
  olaylar:[{kos:(B,S)=>S.bayrak.boru&&B.t>50,yap:B=>{for(const u of B.birlikler)if(u.taraf===1&&u.durum==='ok')u.moral-=20;mesaj('Avusturya hattının arkasında hücum boruları çalıyor! Düşman kuşatıldığını sanıyor.');sfx('boru')}}],
  tarihte:'Arcole üç gün sürdü. Üçüncü gün Fransızlar Alpone\'yi başka bir yerden geçti ve Avusturyalılar köyü bırakıp çekildi.'},

 austerlitz:{ad:'Austerlitz Savaşı',yil:'2 Aralık 1805',hedef:'komutan',renk:['#2a3a8a','#3a6a3a'],deployY:580,
  testS:{moral:10,bayrak:{tuzak:true}},
  arazi:{zemin:'#9aa078',tepeler:[[300,330,120]],dere:{y:500,g:22,gecit:[[60,160],[260,340],[440,540]]},sis:170},
  oneriPlan:'hucum',
  hedefMetin:'Müttefik komutanlarının birliğini boz ya da müttefik ordusunu dağıt. İmparatorun birliği bozulursa kaybedersin.',
  komutanMetin:'Müttefik ordusu ikiye bölündü ve dağıldı! Üç İmparator Savaşı kazanıldı.',
  ipucu:['Sabah sisi görüşü kısaltıyor: düşman nereye yöneldiğini geç fark eder.','Pratzen tepesi merkezde. Müttefikler oradan inerse tepeyi al ve ordularını ikiye böl.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const tz=S.bayrak.tuzak;
   p('kirasiyer',300,820,600,{ad:'İmparator ve Muhafız Avcıları',kisa:'Napolyon',komutan:true});p('muhafizPiyade',300,760,700);
   p('hatPiyade',220,640,1000,{ad:'Soult\'un Kolordusu',kisa:'Soult'});p('hatPiyade',320,640,1000,{ad:'Soult\'un Kolordusu',kisa:'Soult'});
   p('hatPiyade',110,660,900,{ad:'Lannes\'ın Kolordusu',kisa:'Lannes'});p('kirasiyer',160,740,800,{ad:'Murat\'nın Süvarisi',kisa:'Murat'});
   p('hatPiyade',500,660,tz?600:900,{ad:'Davout\'nun Kolordusu',kisa:'Davout'});p('topcu',300,700,200,{ad:'Topçular',kisa:'Top'});p('husar',540,760,500);
   e('hatPiyade',460,300,1000,{ad:'Rus Kolu',kisa:'Rus',ai:tz?'saldirgan':'tut'});e('hatPiyade',540,320,900,{ad:'Rus Kolu',kisa:'Rus',ai:tz?'saldirgan':'tut'});e('hatPiyade',380,260,900,{ad:'Avusturya Kolu',kisa:'Avusturya',ai:tz?'saldirgan':'tut'});
   e('hatPiyade',260,300,900,{ad:'Kolowrat\'ın Kolu',kisa:'Kolowrat',ai:'tut'});e('topcu',300,340,150,{ad:'Müttefik Topları',kisa:'Top',ai:'tut'});
   e('hatPiyade',100,280,800,{ad:'Bagration\'un Kolu',kisa:'Bagration',ai:'tut'});e('kirasiyer',160,220,700,{ad:'Liechtenstein\'ın Süvarisi',kisa:'Süvari',ai:'firsatci'});
   e('agirPiyade',300,150,700,{ad:'Rus Muhafızları ve Çar',kisa:'Çar',komutan:true,ai:'muhafiz',moral:20});
   if(tz)for(const u of B.birlikler)if(u.taraf===1&&u.ai==='saldirgan'){u.yol={x:520,y:640};u.yolT=60}
  },
  saldiriT:30,
  etkiler:(S,b)=>[b.tuzak?'Tuzak kuruldu: müttefikler sağ kanadına yüklenmek için Pratzen\'den inecek':'Pratzen\'i tutuyorsun: müttefikler tepede bekliyor'],
  olaylar:[{kos:B=>B.t>2,yap:B=>mesaj('Sabah sisi vadiyi örtüyor. Pratzen\'in tepesi sisin üstünde.')},
   {kos:(B,S)=>S.bayrak.tuzak&&B.t>35,yap:B=>{for(const u of B.birlikler)if(u.taraf===1&&u.kisa==='Kolowrat'&&u.durum==='ok'){u.ai='saldirgan';u.yol={x:480,y:600};u.yolT=40}mesaj('Müttefik merkezi de Pratzen\'den iniyor! Tepe boşalıyor.')}},
   {kos:B=>B.t>60,yap:B=>mesaj('"Austerlitz güneşi" sisi dağıtıyor.')}],
  tarihte:'Müttefikler Fransız sağ kanadına yüklenmek için Pratzen\'den inince Soult\'un kolordusu tepeyi aldı ve müttefik ordusunu ikiye böldü. Davout\'nun kolordusu sağ kanatta dayandı. Müttefik ordusu ağır kayıplarla dağıldı.'},

 waterloo:{ad:'Waterloo Savaşı',yil:'18 Haziran 1815',hedef:'komutan',renk:['#2a3a8a','#a02a2a'],deployY:580,
  testS:{moral:10,bayrak:{bekle:true}},
  arazi:{zemin:'#7a8a58',tepeler:[[300,230,150]],bolgeler:[{tur:'orman',x:110,y:360,rx:50,ry:40},{tur:'orman',x:330,y:380,rx:30,ry:26},{tur:'bataklik',x:300,y:520,rx:230,ry:40}]},
  oneriPlan:'hucum',
  hedefMetin:'Prusyalılar yetişmeden Wellington\'ın birliğini boz. İmparatorun birliği bozulursa kaybedersin.',
  komutanMetin:'Wellington\'ın hattı çöktü! Brüksel\'in yolu açık.',
  ipucu:['İngiliz hattı sırtın arkasında: topların onu göremeyebilir.','Prusyalılar sağ kanadından gelecek. Saat işliyor.','İngiliz piyadesi süvariye karşı kare düzeni kurar: kirasiyerleri yalnız gönderme.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const er=S.bayrak.erken;
   p('kirasiyer',300,830,600,{ad:'İmparator ve Muhafız Avcıları',kisa:'Napolyon',komutan:true});p('muhafizPiyade',220,780,800,{ad:'Yaşlı Muhafızlar',kisa:'Yaşlı Muh.'});
   for(const x of [180,300,420])p('hatPiyade',x,660,1000,{ad:'Hat Piyadesi',kisa:'Hat'});
   p('kirasiyer',100,720,800,{ad:'Ney\'in Kirasiyerleri',kisa:'Ney'});p('kirasiyer',500,720,800,{ad:'Milhaud\'nun Kirasiyerleri',kisa:'Milhaud'});
   for(const x of [240,360])p('topcu',x,610,er?150:220,{ad:er?'Çamurdaki Toplar':'Büyük Batarya',kisa:'Top'});
   p('muhafizPiyade',300,740,800,{ad:'Orta Muhafızlar',kisa:'Muhafız'});
   for(const x of [180,300,420])e('hatPiyade',x,260,1000,{ad:'İngiliz-Müttefik Piyadesi',kisa:'Piyade',ai:'tut',moral:30});
   e('hatPiyade',110,340,700,{ad:'Hougoumont Muhafızları',kisa:'Hougoumont',ai:'tut',moral:40});e('hatPiyade',330,370,500,{ad:'La Haye Sainte Muhafızları',kisa:'L.H.Sainte',ai:'tut',moral:40});
   e('kirasiyer',160,180,700,{ad:'Uxbridge\'in Süvarisi',kisa:'Uxbridge',ai:'firsatci'});e('topcu',300,220,150,{ad:'Müttefik Topları',kisa:'Top',ai:'tut'});
   e('agirPiyade',300,140,700,{ad:'Wellington ve Kurmayı',kisa:'Wellington',komutan:true,ai:'muhafiz',moral:40});
  },
  saldiriT:120,
  etkiler:(S,b)=>[b.erken?'Şafak saldırısı: toplar çamurda ama Prusyalılar uzakta':'Öğleye kadar beklendi: toplar etkili, Prusyalılar yakın'],
  olaylar:[{kos:(B,S)=>B.t>(S.bayrak.erken?160:90),yap:B=>{takviye(1,'hatPiyade',580,560,1000,{ad:'Bülow\'un Prusyalıları',kisa:'Prusya',ai:'saldirgan',moral:40});takviye(1,'husar',580,640,600,{ad:'Prusya Süvarisi',kisa:'Prusya',ai:'saldirgan',moral:40});mesaj('Prusyalılar sağ kanattan geliyor!');sfx('boru')}},
   {kos:(B,S)=>B.t>(S.bayrak.erken?220:150),yap:B=>{takviye(1,'hatPiyade',580,480,900,{ad:'Blücher\'in Prusyalıları',kisa:'Blücher',ai:'saldirgan',moral:40});mesaj('Blücher\'in ana ordusu da savaş alanında!')}}],
  tarihte:'Gün boyu süren saldırılar Wellington\'ın hattını kıramadı. Öğleden sonra Prusyalılar Fransız sağ kanadına yüklendi; akşam Muhafızların son saldırısı da geri püskürtülünce Fransız ordusu dağıldı.'}
});

/* ---------- Ara sahneler ---------- */
function _nap(g,K,x,y,s,t){K.kisi(g,x,y,s,'#2a3a8a',{t});g.fillStyle='#141414';g.beginPath();g.moveTo(x-12*s,y-24*s);g.quadraticCurveTo(x,y-36*s,x+12*s,y-24*s);g.quadraticCurveTo(x,y-28*s,x-12*s,y-24*s);g.fill();g.fillStyle='#c8202a';g.beginPath();g.arc(x+3*s,y-28*s,1.6*s,0,7);g.fill()}
Object.assign(SAHNELER,{
 nap_acilis:{sure:15,ses:[[.6,'boru']],
  altyazi:[[0,5,'Toulon, 1793. Liman İngiliz ve İspanyol gemileriyle dolu.'],[5,10,'Kuşatma ordusunun topçusunu yirmi dört yaşında bir yüzbaşı yönetiyor.'],[10,15,'Korsikalı. Adı: Napolyon Bonapart.']],
  ciz(g,t,K){K.gok(g,['#6a8aa8','#b0c4cc','#e8dcc0']);K.su(g,230,400,'#3a6a88','#1a4a68',t);
   K.sehir(g,360,640,230,'#9a8a70',6,{kule:[[440,50],[560,40]]});
   for(const [x,y,s] of [[220,280,1.6],[330,310,1.3],[460,290,1.2]])K.gemi(g,x,y,s,'#e8e0d0',t,{flama:'#c02a2a'});
   K.sirt(g,330,40,'#6a6448',231);K.zemin(g,345,'#7a7050','#5a5038');
   K.top(g,90,360,1.8,1,(t%2)<.2?1:0);_nap(g,K,160,372,1.5,t);
   K.vinyet(g,.45);K.baslik(g,'NAPOLYON BONAPART','Toulon · 1793',t,10,14.5)}},
 nap_arcole:{sure:12,ses:[[3,'boru']],
  altyazi:[[0,5,'Arcole köprüsü. Askerler ateşin önünde duraksadı.'],[5,12,'General bayrağı kaptı ve köprüye koştu.']],
  ciz(g,t,K){K.gok(g,['#8a9aa8','#c0c8c8','#e0dcc8']);K.zemin(g,200,'#7a8458','#5a6440');
   K.su(g,240,300,'#5a7a78','#3a5a5a',t);g.fillStyle='#8a7a60';g.fillRect(200,235,240,16);for(let x=210;x<440;x+=40)g.fillRect(x,251,8,40);
   K.kalabalik(g,{x0:470,y:236,n:4,dx:30,tur:'piyade',c:'#e8e0d0',s:1,faz:0,o:{dur:true}});
   const x=K.ara(120,300,t,4,10);_nap(g,K,x,236,1.4,t);K.sancak(g,x+12,200,'#2a3a8a',t);
   K.kalabalik(g,{x0:40,y:250,n:4,dx:24,tur:'piyade',c:'#2a3a8a',s:1,faz:t,o:{}});
   if(t>4)K.duman(g,480,220,t-4,1.6,241);
   K.vinyet(g,.45)}},
 nap_austerlitz:{sure:13,
  altyazi:[[0,4.5,'2 Aralık 1805, şafak. Vadiyi kalın bir sis örtüyor.'],[4.5,9,'Müttefikler Pratzen tepelerinden aşağı, Fransız sağ kanadına iniyor.'],[9,13,'Güneş sisi dağıttığında Soult\'un askerleri tepenin yarısındaydı.']],
  ciz(g,t,K){K.gok(g,['#e8b888','#f4d4a8','#f8ecd0']);K.gunes(g,140,K.ara(260,140,t,6,13),36,'#fff0c0',.6);
   g.fillStyle='#8a9070';g.beginPath();g.moveTo(240,220);g.quadraticCurveTo(400,120,560,220);g.fill();K.zemin(g,220,'#9aa078','#6a7050');
   K.kalabalik(g,{x0:K.ara(380,520,t,4,9),y:K.ara(170,230,t,4,9),n:5,dx:20,tur:'piyade',c:'#3a6a3a',s:.9,faz:t,o:{}});
   const sy=K.ara(330,250,t,8,13);K.kalabalik(g,{x0:200,y:sy,n:6,dx:26,tur:'piyade',c:'#2a3a8a',s:1.1,faz:t,o:{}});
   g.fillStyle=`rgba(240,236,228,${K.ara(.85,.1,t,3,12)})`;g.fillRect(0,190,640,210);
   K.vinyet(g,.45)}},
 nap_waterloo:{sure:13,
  altyazi:[[0,4.5,'18 Haziran 1815. Bütün gece yağmur yağdı.'],[4.5,9,'Toplar çamura gömülü. Saldırı öğleye ertelendi.'],[9,13,'Uzakta, doğudan Prusyalılar yürüyordu.']],
  ciz(g,t,K){K.gok(g,['#5a6068','#8a9098','#b0b4b0']);K.sirt(g,210,30,'#5a6448',251);K.zemin(g,210,'#5a6040','#3a4028');
   K.top(g,180,310,2,1,0);for(let i=0;i<3;i++)K.kisi(g,230+i*24,318,1.2,'#2a3a8a',{t:t*.4+i});
   _nap(g,K,420,300,1.5,t);
   if(t>9)K.kalabalik(g,{x0:K.ara(660,560,t,9,13),y:220,n:5,dx:16,tur:'piyade',c:'#2a2a3a',s:.7,faz:t,o:{}});
   _yagmur(g,t,K.ara(.55,.15,t,0,8));K.vinyet(g,.5)}},
 nap_son:{sure:12,
  altyazi:[[0,5,'Saint Helena. Atlas Okyanusu\'nun ortasında bir kaya.'],[5,12,'Napolyon 1821\'de burada öldü.']],
  ciz(g,t,K){K.gok(g,['#2a3048','#5a5a70','#a08a80']);K.gunes(g,500,250,30,'#ffd8a8',.4);K.su(g,250,400,'#2a4a60','#1a3048',t);
   g.fillStyle='#3a3430';g.beginPath();g.moveTo(140,260);g.lineTo(200,170);g.lineTo(260,150);g.lineTo(330,190);g.lineTo(380,260);g.fill();
   _nap(g,K,250,150,.8,t);
   K.vinyet(g,.55)}}
});
