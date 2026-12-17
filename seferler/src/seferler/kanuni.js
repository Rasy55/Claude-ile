/* ---------- Sefer: Kanuni Sultan Süleyman (1521–1566) ----------
   Kaynaklar: Belgrad 1521 ve Rodos 1522 (Wikipedia), Mohaç 1526 (Wikipedia; the-past.com; Ágoston),
   Viyana 1529 (worldhistory.org; Wikipedia; encyclopedia.com), Zigetvar 1566.
   Ordu sayıları tartışmalıdır, verilmez. */
SEFERLER.push({
 id:'kanuni',ad:'Kanuni Sultan Süleyman',adIn:"Kanuni'nin",unvan:'Sultan',yillar:'1521–1566',kapak:'saray',sonGorsel:'son',
 alt:"Belgrad'dan Rodos'a, Mohaç'tan Viyana önlerine: Osmanlı'nın en uzun saltanatı.",
 acilis:'kan_acilis',
 harita:{sinir:[12,32,35.5,50],baslangic:[28.98,41.01],
  sehirler:[['İstanbul',28.98,41.01],['Edirne',26.56,41.68],['Sofya',23.32,42.7],['Belgrad',20.46,44.82],['Buda',19.04,47.5],['Viyana',16.37,48.21],['Mohaç',18.68,45.99],['Zigetvar',17.8,46.05],['Rodos',28.22,36.43],['Atina',23.73,37.98]],
  bolgeler:[['OSMANLI',27,39.6],['MACARİSTAN',20,47.2],['AVUSTURYA',14.5,48.6]]},
 sonTarihte:"Kanuni 46 yıl tahtta kaldı; bu, Osmanlı tarihinin en uzun saltanatıdır. Zigetvar önünde öldüğünde devlet Budin'den Bağdat'a, Kırım'dan Cezayir'e uzanıyordu. Kendi adıyla anılan Süleymaniye Camii'nde, Mimar Sinan'ın yaptığı türbede yatıyor.",
 bolumler:[
 {id:'belgrad21',yil:'1521',yer:'Belgrad',baslik:'Belgrad Kapısı',harita:[20.46,44.82],yol:[[26.56,41.68],[23.32,42.7]],sahne:'kale',
  ozet:'Genç sultanın ilk seferi: dedesi Fatih\'in alamadığı Belgrad.',
  adimlar:[
   {tip:'sayfa',metin:`1520'de babası Yavuz Sultan Selim ölünce Süleyman yirmi altı yaşında tahta çıktı. İlk seferini, Fatih'in 1456'da alamadığı Belgrad'a yaptı. Tuna ile Sava'nın birleştiği yerdeki kale Macaristan'ın güney kapısıydı.`},
   {tip:'savas',id:'belgrad1521'},
   {tip:'sayfa',metin:`Belgrad 29 Ağustos 1521'de teslim oldu. Macaristan'ın kapısı artık Osmanlı'nın elindeydi.`}
  ]},
 {id:'rodos',yil:'1522',yer:'Rodos',baslik:'Şövalyeler Adası',harita:[28.22,36.43],yol:[[27.5,38.5]],sahne:'kale',
  ozet:'Hastaneci Şövalyeler iki yüz yıldır Rodos\'ta. Adanın surları çağın en güçlüleri arasında.',
  adimlar:[
   {tip:'sayfa',metin:`Rodos, Kudüs'ten çıkarılan Hastaneci Şövalyelerin 1310'dan beri üssüydü. Şövalyeler adadan Doğu Akdeniz'deki gemi yollarını tehdit ediyordu. Surlar, toplara dayanacak biçimde kalınlaştırılmıştı.`},
   {tip:'karar',soru:'Toplar surları dövüyor ama surlar çok kalın. Ne yaparsın?',
    secenekler:[
     {ad:'Lağımcıları surun altına sok, barutla patlat',acik:'Haftalar sürer; şövalyeler karşı lağım kazar.',etki:{hazine:-5},bayrak:'lagim',tarih:1,sonuc:'Lağımcılar toprağın altında ilerliyor.'},
     {ad:'Yalnız toplara ve gedik saldırılarına güven',acik:'Hızlı, ama surlar dayanıklı.',etki:{moral:5},sonuc:'Topçular gece gündüz ateş ediyor.'}],
    tarihte:'Kuşatma altı ay sürdü. Surlar toplar ve lağımlarla yer yer yıkıldı; şövalyeler de karşı lağımlarla direndi.'},
   {tip:'sahne',id:'kan_rodos'},
   {tip:'savas',id:'rodos'},
   {tip:'karar',soru:'Büyük Üstat Villiers de L\'Isle-Adam teslim olmayı teklif ediyor. Koşulların?',
    secenekler:[
     {ad:'Şövalyeler silahları ve bayraklarıyla adadan ayrılabilsin',acik:'Adaya kan dökmeden girersin; şövalyeler başka yerde yeniden toplanabilir.',etki:{sohret:10},tarih:1,sonuc:'Şövalyeler 1523\'ün ilk günü gemilerine binip adadan ayrıldı.'},
     {ad:'Şövalyeleri esir al',acik:'Düşmanını bitirirsin ama direniş uzar.',etki:{sohret:-5,moral:-5},sonuc:'Şövalyeler son kaleye çekilip direniyor.'}],
    tarihte:'Kanuni, şövalyelerin silahları ve eşyalarıyla adadan ayrılmasına izin verdi. Şövalyeler 1 Ocak 1523\'te Rodos\'tan ayrıldı; birkaç yıl sonra Malta\'ya yerleştiler.'}
  ]},
 {id:'mohac',yil:'29 Ağustos 1526',yer:'Mohaç',baslik:'Mohaç Ovası',harita:[18.68,45.99],yol:[[20.46,44.82]],sahne:'ova',
  ozet:'Macar Kralı II. Lajos, ordusunun yarısı yetişmeden Osmanlı ordusuyla Mohaç ovasında karşılaşıyor.',
  adimlar:[
   {tip:'sayfa',metin:`1526 yazı. Kanuni Tuna'nın batı kıyısından kuzeye yürüdü. Macar Kralı II. Lajos, Erdel ve Hırvat birlikleri yetişmeden Mohaç ovasında savaşa girmeye karar verdi. Ordusunun gücü zırhlı süvarisiydi.`},
   {tip:'karar',soru:'Macar zırhlı süvarisi bütün ağırlığıyla yüklenecek. Topları nereye kurarsın?',
    secenekler:[
     {ad:'Topları yeniçerilerin önüne, hattın ortasına kur',acik:'Süvari merkeze dalarsa topların ve tüfeklerin ateşine girer.',etki:{},bayrak:'toplar',tarih:1,sonuc:'Toplar merkezde, arkalarında yeniçeriler.'},
     {ad:'Topları kanatlara dağıt',acik:'Her iki kanadı da korur, ama ateş dağılır.',etki:{moral:5},sonuc:'Toplar iki kanatta.'}],
    tarihte:'Osmanlı topları yeniçerilerin önüne yerleştirilmişti. Macar süvarisinin merkeze yaptığı hücum, topların ve yeniçeri tüfeklerinin ateşi önünde dağıldı.'},
   {tip:'sahne',id:'kan_mohac'},
   {tip:'savas',id:'mohac'},
   {tip:'sayfa',metin:`Savaş iki saatten kısa sürdü. Kral Lajos kaçarken Csele deresinde boğuldu; Macar soylularının ve din adamlarının çoğu savaşta öldü. Birkaç hafta sonra Osmanlı ordusu Buda'ya girdi.`}
  ]},
 {id:'viyana',yil:'Eylül–Ekim 1529',yer:'Viyana',baslik:'Viyana Önlerinde',harita:[16.37,48.21],yol:[[19.04,47.5]],sahne:'kale',
  ozet:'Habsburglara karşı ilk büyük sefer. Ama yollar yağmurdan çamura döndü.',
  adimlar:[
   {tip:'sayfa',metin:`1529. Kanuni, Habsburg Arşidükü Ferdinand'ın elindeki Viyana'ya yürüdü. O yaz yağmurlar hiç dinmedi; yollar çamura döndü, ağır toplar ve develer çamurda kaldı.`},
   {tip:'karar',soru:'Ağır kuşatma topları çamura saplandı. Ne yaparsın?',
    secenekler:[
     {ad:'Ağır topları geride bırak, kış gelmeden Viyana\'ya yetiş',acik:'Hafif toplar ve lağımlarla kuşatırsın.',etki:{},bayrak:'hafif',tarih:1,sonuc:'Ordu hızla yürüdü. Ağır toplar Macaristan\'da kaldı.'},
     {ad:'Topları sürükle, ne kadar sürerse sürsün',acik:'Surları döversin ama kışa yakalanırsın.',etki:{moral:-10},bayrak:'agir',sonuc:'Ordu haftalarca çamurda top sürükledi.'}],
    tarihte:'Kanuni ağır kuşatma toplarının çoğunu geride bırakmak zorunda kaldı. Viyana\'ya Eylül sonunda varıldı; kuşatma lağımlara dayandı.'},
   {tip:'sahne',id:'kan_viyana'},
   {tip:'savas',id:'viyana',yenilgiyeIzin:true},
   {tip:'sayfa',metin:`14 Ekim'deki son saldırı da başarısız olunca ordu geri döndü. Dönüş yolunda erken bastıran kar ve soğuk ağırlıkların çoğunu yolda bıraktırdı.`}
  ]},
 {id:'zigetvar',yil:'1566',yer:'Zigetvar',baslik:'Son Sefer',harita:[17.8,46.05],sahne:'son',
  ozet:'Yetmişini geçmiş sultan, on üçüncü seferine çıkıyor.',
  adimlar:[
   {tip:'sayfa',metin:`1566'da Kanuni, yaşlı ve hasta olmasına rağmen Macaristan'a son seferine çıktı. Ordu, Hırvat komutan Nikola Zrinski'nin savunduğu Zigetvar kalesini kuşattı.`},
   {tip:'sahne',id:'kan_son'},
   {tip:'sayfa',gorsel:'son',metin:`Kanuni, kale düşmeden birkaç gün önce çadırında öldü. Sadrazam Sokollu Mehmed Paşa ölümü askerden gizledi; kale alındı ve yeni padişah II. Selim tahta oturana dek ordu düzenini korudu.`}
  ]}
 ]
});

Object.assign(SAVAS,{
 belgrad1521:{ad:'Belgrad Kuşatması',yil:'1521',hedef:'komutan',renk:['#8a2a2a','#2a4a8a'],deployY:600,
  testS:{moral:10,bayrak:{}},
  arazi:{zemin:'#a8a070',kale:true,tepeler:[[480,700,60]]},
  engeller:[{x:0,y:0,w:60,h:900,tur:'su'}],
  duvar:{y:300,parcalar:[[60,180,900],[180,300,900],[300,420,650,1],[420,540,900],[540,600,900]]},
  oneriPlan:'savunma',
  hedefMetin:'Surda gedik aç ve kale komutanının birliğini boz. Sultan\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Belgrad teslim oldu!',
  ipucu:['Toplar yalnız dururken atar: menzile getir ve beklet.','Yeniçeriler gedik açılınca içeri girer; o zamana dek topları korur.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',320,830,700,{ad:'Sultan Süleyman ve Kapıkulu Süvarisi',kisa:'Süleyman',komutan:true});
   p('topcu',220,640,200,{ad:'Topçular',kisa:'Top'});p('topcu',420,640,200,{ad:'Topçular',kisa:'Top'});
   p('yeniceri',260,700,900);p('yeniceri',400,700,900);p('azab',320,600,900);p('sipahi',140,740,800);p('sipahi',500,740,800);
   e('yeniceri',180,280,400,{ad:'Kale Tüfekçileri',kisa:'Tüfekçi',ai:'tut',moral:20});e('okcu',460,280,500,{ad:'Kale Okçuları',kisa:'Okçu',ai:'tut',moral:20});
   e('piyade',260,220,800,{ad:'Macar ve Sırp Muhafızlar',kisa:'Muhafız',ai:'tut',moral:30});e('piyade',420,220,800,{ad:'Macar ve Sırp Muhafızlar',kisa:'Muhafız',ai:'tut',moral:30});
   e('agirPiyade',340,140,700,{ad:'Kale Komutanı ve Muhafızları',kisa:'Komutan',komutan:true,ai:'tut',moral:40});
  },
  etkiler:()=>['Kale küçük ama Tuna ile Sava\'nın arasında, sağlam'],
  olaylar:[{kos:B=>B.duvar.parcalar.some(s=>s.hp<=0),yap:B=>mesaj('Surda gedik açıldı!')}],
  tarihte:'Kuşatma birkaç hafta sürdü. Toplar ve lağımlarla surlar yıkıldı; kale 29 Ağustos 1521\'de teslim oldu.'},

 rodos:{ad:'Rodos Kuşatması',yil:'1522',hedef:'komutan',renk:['#8a2a2a','#6a1a1a'],deployY:600,
  testS:{moral:10,bayrak:{lagim:true}},
  arazi:{zemin:'#c4b08a',kale:true},
  engeller:[{x:0,y:0,w:600,h:70,tur:'su'}],
  duvar:{y:320,parcalar:[[0,120,1300],[120,240,1300],[240,360,1000,1],[360,480,1300],[480,600,1300]]},
  oneriPlan:'savunma',
  hedefMetin:'Surda gedik aç ve Büyük Üstat\'ın birliğini boz. Sultan\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Büyük Üstat teslim olmayı kabul etti!',
  ipucu:['Şövalyeler zırhlı ve kararlı: gediği açmadan saldırma.','Lağım patlayınca sur parçası çöker; birliklerini oraya yönelt.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   p('hassa',300,840,700,{ad:'Sultan Süleyman ve Kapıkulu Süvarisi',kisa:'Süleyman',komutan:true});
   p('topcu',200,660,200,{ad:'Topçular',kisa:'Top'});p('topcu',400,660,200,{ad:'Topçular',kisa:'Top'});p('topcu',300,700,200,{ad:'Topçular',kisa:'Top'});
   p('yeniceri',220,720,900);p('yeniceri',380,720,900);p('azab',300,620,1000);p('azab',140,640,800);p('piyade',460,640,800,{ad:'Lağımcılar',kisa:'Lağımcı'});
   e('yeniceri',150,300,500,{ad:'Şövalyelerin Tüfekçileri',kisa:'Tüfekçi',ai:'tut',moral:30});e('yeniceri',450,300,500,{ad:'Şövalyelerin Tüfekçileri',kisa:'Tüfekçi',ai:'tut',moral:30});
   e('agirPiyade',230,240,700,{ad:'Hastaneci Şövalyeler',kisa:'Şövalye',ai:'tut',moral:45});e('agirPiyade',370,240,700,{ad:'Hastaneci Şövalyeler',kisa:'Şövalye',ai:'tut',moral:45});
   e('piyade',300,180,800,{ad:'Rodoslu Savunucular',kisa:'Rodoslu',ai:'tut',moral:30});
   e('agirPiyade',300,120,600,{ad:'Büyük Üstat Villiers de L\'Isle-Adam',kisa:'Büyük Üstat',komutan:true,ai:'tut',moral:50});
  },
  etkiler:(S,b)=>[b.lagim?'Lağımlar surun altında: zamanla bir burç çökecek':'Lağım yok: yalnız toplar'],
  olaylar:[{kos:(B,S)=>S.bayrak.lagim&&B.t>50,yap:B=>{const q=B.duvar.parcalar[3];q.hp=Math.min(q.hp,80);mesaj('Lağım patladı! İngiliz burcunun bir bölümü çöktü!');sfx('boru')}},
   {kos:B=>B.duvar.parcalar.some(s=>s.hp<=0),yap:B=>mesaj('Surda gedik açıldı!')}],
  tarihte:'Altı aylık kuşatmanın sonunda surlar yer yer yıkılmıştı. Şövalyeler Aralık 1522\'de teslim olmayı kabul etti.'},

 mohac:{ad:'Mohaç Meydan Savaşı',yil:'29 Ağustos 1526',hedef:'komutan',renk:['#8a2a2a','#2a4a8a'],deployY:560,
  testS:{moral:10,bayrak:{toplar:true}},
  arazi:{zemin:'#a8a868',bolgeler:[{tur:'bataklik',x:70,y:420,rx:60,ry:200},{tur:'orman',x:540,y:640,rx:45,ry:70,pusu:1}],dere:{y:110,g:24,gecit:[[200,420]]}},
  oneriPlan:'pusu',
  hedefMetin:'Kral Lajos\'un birliğini boz ya da Macar ordusunu dağıt. Sultan\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Kral Lajos kaçıyor! Macar ordusu dağıldı.',
  ipucu:['Macar zırhlı süvarisi hücumda çok güçlü ama tüfek ve top ateşi atları ürkütür.','Sağdaki koruya sipahi sakla: süvari merkeze dalınca yandan vursun.','Bataklık atlıları yavaşlatır.','Sipahiler kanatlardan dolanıp süvarinin arkasını vurabilir.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const ort=S.bayrak.toplar;
   p('hassa',300,820,800,{ad:'Sultan Süleyman ve Kapıkulu Süvarisi',kisa:'Süleyman',komutan:true});
   p('yeniceri',250,680,900);p('yeniceri',350,680,900);
   if(ort){p('topcu',250,620,200,{ad:'Topçular',kisa:'Top'});p('topcu',350,620,200,{ad:'Topçular',kisa:'Top'})}else{p('topcu',120,640,200,{ad:'Topçular',kisa:'Top'});p('topcu',480,640,200,{ad:'Topçular',kisa:'Top'})}
   p('sipahi',110,700,900,{ad:'Rumeli Sipahileri',kisa:'Rumeli'});p('sipahi',490,700,900,{ad:'Anadolu Sipahileri',kisa:'Anadolu'});
   p('azab',200,600,800);p('azab',400,600,800);p('turkmenAtli',540,760,700,{ad:'Akıncılar',kisa:'Akıncı'});
   for(const x of [180,300,420])e('sovalye',x,280,950,{ad:'Macar Zırhlı Süvarisi',kisa:'Zırhlı',ai:'saldirgan',moral:10});
   e('agirPiyade',240,330,1000,{ad:'Macar ve Alman Piyadesi',kisa:'Piyade',ai:'ilerle'});e('piyade',360,330,1100,{ad:'Macar ve Alman Piyadesi',kisa:'Piyade',ai:'ilerle'});
   e('topcu',300,200,200,{ad:'Macar Topçusu',kisa:'Top',ai:'tut'});e('turkmenAtli',520,260,600,{ad:'Sırp Hussarlar',kisa:'Hussar',ai:'firsatci'});e('frank',90,260,600,{ad:'Tomori\'nin Atlıları',kisa:'Tomori',ai:'saldirgan'});
   e('sovalye',300,160,600,{ad:'Kral II. Lajos ve Muhafızları',kisa:'Kral Lajos',komutan:true,ai:'muhafiz',moral:10});
  },
  saldiriT:10,ilerleme:420,
  etkiler:(S,b)=>[b.toplar?'Toplar merkezde, yeniçerilerin önünde':'Toplar iki kanatta'],
  olaylar:[{kos:B=>B.t>3,yap:B=>{mesaj('Macar zırhlı süvarisi hücuma kalktı!');sfx('boru')}}],
  tarihte:'Macar süvarisinin hücumu önce Rumeli birliklerini geriletti, sonra yeniçerilerin ve topların ateşinde dağıldı. Kanatlardan dolanan Osmanlı süvarisi Macar ordusunu kuşattı. Kral Lajos kaçarken boğuldu.'},

 viyana:{ad:'Viyana Kuşatması',yil:'Ekim 1529',hedef:'komutan',renk:['#8a2a2a','#c8a030'],deployY:600,
  testS:{moral:0,bayrak:{hafif:true}},
  arazi:{zemin:'#8a8a68',kale:true,bolgeler:[{tur:'bataklik',x:150,y:520,rx:110,ry:40},{tur:'bataklik',x:460,y:560,rx:100,ry:36}]},
  duvar:{y:300,parcalar:[[0,120,1300],[120,240,1300],[240,360,850,1],[360,480,1300],[480,600,1300]]},
  oneriPlan:'elle',
  hedefMetin:'Kış gelmeden surda gedik aç ve Niklas Salm\'ın birliğini boz. Sultan\'ın birliği bozulursa kaybedersin.',
  komutanMetin:'Niklas Salm\'ın muhafızları dağıldı. Viyana düştü!',
  ipucu:['Zaman aleyhine: planların temkinli kuşatması kışa yetişmez. Gedik açılır açılmaz bütün ordunla yüklen.','Her geçen dakika soğuk ve yağmur ordunun moralini düşürür.','Lağım bir sur parçasını çökertebilir ama savunucular çıkış yapıp lağımcılara saldırır.'],
  kur(B,S){const p=(t,x,y,m,o)=>birlik(0,t,x,y,m,o),e=(t,x,y,m,o)=>birlik(1,t,x,y,m,o);
   const hafif=S.bayrak.hafif;
   p('hassa',300,840,700,{ad:'Sultan Süleyman ve Kapıkulu Süvarisi',kisa:'Süleyman',komutan:true});
   p('topcu',230,660,hafif?160:200,{ad:hafif?'Hafif Toplar':'Ağır Toplar',kisa:'Top'});p('topcu',370,660,hafif?160:200,{ad:hafif?'Hafif Toplar':'Ağır Toplar',kisa:'Top'});
   p('yeniceri',220,720,1000);p('yeniceri',380,720,1000);p('azab',300,620,1000);p('azab',160,640,800);p('piyade',460,640,800,{ad:'Lağımcılar',kisa:'Lağımcı'});p('sipahi',120,760,800);
   if(!hafif)for(const u of B.birlikler)if(u.taraf===0)u.moral-=10;
   e('okcu',150,280,500,{ad:'Sur Nişancıları',kisa:'Nişancı',ai:'tut',moral:10});e('okcu',450,280,500,{ad:'Sur Nişancıları',kisa:'Nişancı',ai:'tut',moral:10});
   e('agirPiyade',230,220,800,{ad:'Alman Paralı Piyadesi',kisa:'Landsknecht',ai:'tut',moral:20});e('agirPiyade',370,220,800,{ad:'Alman Paralı Piyadesi',kisa:'Landsknecht',ai:'tut',moral:20});
   e('piyade',300,180,700,{ad:'Viyana Savunucuları',kisa:'Viyanalı',ai:'tut',moral:10});
   e('agirPiyade',300,120,500,{ad:'Niklas Salm ve Muhafızları',kisa:'Salm',komutan:true,ai:'tut',moral:15});
  },
  etkiler:(S,b)=>[b.hafif?'Ağır toplar geride: hafif toplar ve lağım':'Ağır toplar geldi, ama ordu yorgun ve kış yakın'],
  olaylar:[{kos:(B,S)=>S.bayrak.hafif&&B.t>50,yap:B=>{const q=B.duvar.parcalar[2];q.hp=Math.min(q.hp,300);mesaj('Lağım patladı, kapının yanındaki sur sarsıldı!')}},
   {kos:B=>B.t>45,yap:B=>{takviye(1,'agirPiyade',300,330,450,{ad:'Kaleden Çıkış',kisa:'Çıkış',ai:'saldirgan',moral:40});mesaj('Savunucular lağımcılara saldırmak için kaleden çıktı!')}},
   {kos:B=>B.t>120,yap:B=>{for(const u of B.birlikler)if(u.taraf===0&&u.durum==='ok')u.moral-=5;mesaj('Yağmur ve soğuk: ordunun morali düşüyor.')}},
   {kos:B=>B.t>240,yap:B=>{for(const u of B.birlikler)if(u.taraf===0&&u.durum==='ok')u.moral-=8;mesaj('Kış kapıda. Askerler dönmek istiyor!')}}],
  tarihte:'Viyana kuşatması 27 Eylül\'den 15 Ekim\'e kadar sürdü. Savunucular lağımların birçoğunu bulup patlattı ve çıkışlar yaptı. 14 Ekim\'deki son saldırı da başarısız olunca Kanuni geri dönme kararı verdi.'}
});

/* ---------- Ara sahneler ---------- */
function _yagmur(g,t,a){g.strokeStyle=`rgba(200,210,225,${a||.45})`;g.lineWidth=1;g.beginPath();for(let i=0;i<120;i++){const x=(i*53+t*60)%700-30,y=(i*97+t*520)%420-10;g.moveTo(x,y);g.lineTo(x-5,y+14)}g.stroke()}
Object.assign(SAHNELER,{
 kan_acilis:{sure:15,ses:[[.6,'boru']],
  altyazi:[[0,5,'İstanbul, 1520. Yavuz Sultan Selim öldü.'],[5,10,'Tahta yirmi altı yaşındaki oğlu Süleyman çıkıyor.'],[10,15,'Batıda ona "Muhteşem", kendi halkı arasında "Kanuni" diyecekler.']],
  ciz(g,t,K){K.gok(g,['#6a8ab8','#c0c8d0','#f0dcb0']);K.gunes(g,140,90,26,'#fff8e0',.35);
   K.su(g,240,400,'#4a7a98','#2a5a78',t);
   K.sehir(g,240,640,240,'#6a5a48',7,{kule:[[300,70],[470,60],[580,80]]});_kubbe(g,400,200,40,'#5a6a78');g.fillStyle='#6a5a48';g.fillRect(352,200,96,40);
   for(const x of [340,460]){g.fillStyle='#6a5a48';g.fillRect(x-4,120,8,100)}
   for(const [x,y] of [[80,300],[200,330]])K.gemi(g,x,y,1.5,'#e8dcc0',t,{flama:'#8a2a2a'});
   K.vinyet(g,.45);K.baslik(g,'KANUNİ SULTAN SÜLEYMAN','İstanbul · 1520',t,10,14.5)}},
 kan_rodos:{sure:13,ses:[[8.5,'boru']],
  altyazi:[[0,4.5,'Rodos, 1522. Şövalyelerin kalın surları denizin kıyısında.'],[4.5,8.5,'Lağımcılar haftalarca toprağın altında kazdı.'],[8.5,13,'Barut ateşlendi.']],
  ciz(g,t,K){K.gok(g,['#7aa8c8','#c8dce4','#ece4cc']);K.su(g,150,400,'#3f8aa0','#1f6a80',t);K.zemin(g,175,'#b8a070','#8a7450');
   K.sur(g,140,640,180,70,'#c8b48c',{kuleler:[170,300,440,600]});K.sehir(g,160,620,130,'#a89a78',5,{kule:[[380,40]]});
   K.zemin(g,250,'#b8a070','#8a7450');
   g.fillStyle='#4a3a28';g.fillRect(100,300,K.ara(40,330,t,4.5,8.5),14);
   for(let i=0;i<4;i++)K.kisi(g,90+i*24,320,1,'#8a2a2a',{t:t+i,bas:'bork'});
   if(t>8.5){const k=t-8.5;K.duman(g,430,180,k,2.6,21);K.ates(g,430,200,1.6,t);g.fillStyle=`rgba(255,220,160,${Math.max(0,.6-k*.3)})`;g.fillRect(0,0,640,400)}
   K.gemi(g,40,170,1.1,'#e8dcc0',t,{flama:'#8a2a2a'});
   K.vinyet(g,.45)}},
 kan_mohac:{sure:13,ses:[[5,'boru']],
  altyazi:[[0,4.5,'Mohaç ovası, 29 Ağustos 1526, öğleden sonra.'],[4.5,9,'Macar zırhlı süvarisi bütün ağırlığıyla merkeze yüklendi.'],[9,13,'Toplar ve tüfekler aynı anda ateş açtı.']],
  ciz(g,t,K){K.gok(g,['#c8a878','#e8cc98','#f4e0b8']);K.gunes(g,500,80,26,'#fff4d0',.3);K.sirt(g,200,24,'#a89a68',151);K.zemin(g,200,'#b0a868','#7a7a48');
   const x=K.ara(-80,300,t,3,9.5);for(let i=0;i<5;i++)K.atli(g,x-i*56,300+(i%2)*14,1.5,'#2a4a8a',t*7+i,{bas:'migfer',mizrak:true,kos:t<9.5,at:'#5a4a3a'});
   K.kalabalik(g,{x0:470,y:330,n:6,dx:28,tur:'piyade',c:'#8a2a2a',s:1.1,faz:0,o:{dur:true,bas:'bork'}});
   for(let i=0;i<3;i++)K.top(g,420+i*60,355,1.5,-1,t>9&&((t*3+i)%1<.25)?1:0);
   if(t>9)for(let i=0;i<4;i++)K.duman(g,420+i*40,310,t-9+i*.2,1.8,i+3);
   K.vinyet(g,.45)}},
 kan_viyana:{sure:13,
  altyazi:[[0,4.5,'1529 yazı. Yağmur hiç dinmedi.'],[4.5,9,'Ağır toplar ve develer çamura saplandı.'],[9,13,'Ordu Viyana önlerine Eylül sonunda, kış kapıdayken vardı.']],
  ciz(g,t,K){K.gok(g,['#5a6470','#8a949c','#b8bcbc']);K.sirt(g,210,30,'#5a6450',161);K.zemin(g,210,'#6a6448','#4a4430');
   K.top(g,K.ara(140,190,t,0,13),300,2.2,1,0);for(let i=0;i<4;i++)K.kisi(g,230+i*22,305,1.2,'#8a2a2a',{t:t*.5+i,bas:'bork'});
   K.deve(g,420,310,1.8,t*.6,false,t);
   if(t>9){K.sur(g,380,640,180,40,'#8a8478',{kuleler:[420,560]});K.sehir(g,400,640,120,'#6a6458',4,{kule:[[500,60]]})}
   _yagmur(g,t,.5);K.vinyet(g,.5)}},
 kan_son:{sure:13,
  altyazi:[[0,5,'Zigetvar, Eylül 1566. Sultanın çadırında kandiller yanıyor.'],[5,13,'Sokollu Mehmed Paşa ölümü askerlerden gizledi. Kale düştü; ordu düzenini korudu.']],
  ciz(g,t,K){K.gok(g,['#0e1020','#202840','#4a3a4a']);K.yildizlar(g,100,171);K.hilalAy(g,120,70,13);
   K.zemin(g,280,'#14141c','#08080c');
   K.cadir(g,320,280,2.6,'#6a1a1a');K.isik(g,320,250,100,'255,190,110',.3);K.ates(g,320,282,.5,t);
   K.sur(g,470,640,240,30,'#2a2a34',{kuleler:[500,600]});if(t>8)K.duman(g,540,220,t-8,1.6,181);
   K.vinyet(g,.6)}}
});
