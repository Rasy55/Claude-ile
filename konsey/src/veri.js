/* =============== Taç ve Gölge: sabit veriler =============== */
const SURUM='0.3.0',KAYIT='tacgolge1',YIL0=412;
const AYLAR=['Karakış','Zemheri','Cemre','Nisan','Mayıs','Hazan','Temmuz','Harman','Eylül','Bağbozumu','Kasım','Aralık'];
const MEVSIM=m=>['Kış','Kış','İlkbahar','İlkbahar','İlkbahar','Yaz','Yaz','Yaz','Güz','Güz','Güz','Kış'][m%12];

/* Konsey koltukları: oyuncu Mühürdar dışındakilerden birini seçer */
const KOLTUK={
  muhurdar:{ad:'Mühürdar',i:'wax-seal',sira:0,d:'Kralın sağ eli. Konseye başkanlık eder, gündemi belirler; eşitlikte onun oyu belirler.'},
  hazinedar:{ad:'Hazinedar',i:'two-coins',sira:1,d:'Hazineyi, vergiyi ve Saltmere borcunu yönetir. Hesap denetimiyle başkalarının zimmetini bulur.',oyna:'Para ve borçla oynayan, sırları defterlerde arayan bir yol.'},
  serdar:{ad:'Serdar',i:'crossed-swords',sira:2,d:'Ordunun başı. Savaşta komutanı ve stratejiyi seçer, askerin sadakatini kazanır.',oyna:'Savaş kazanarak yükselen, gerekirse orduya yaslanan bir yol.'},
  gozcu:{ad:'Gözcübaşı',i:'spy',sira:3,d:'Casus ağının efendisi. Sır avında en güçlüsüdür, komploları önceden sezer.',oyna:'Sırlarla oynayan, herkesi bir şeyle tutan bir yol.'},
  kadi:{ad:'Kadı',i:'scales',sira:4,d:'Yasa ve yargı. Dava açar, af verir, lordların anlaşmazlığına hüküm verir.',oyna:'Yasayı silah yapan, rakipleri mahkemede düşüren bir yol.'},
  basrahip:{ad:'Başrahip',i:'holy-symbol',sira:5,d:'Kandil Kilisesi\'nin konseydeki sesi. Vaazla halkı yatıştırır, kutsamayla meşruiyet verir.',oyna:'Halkın ve inancın gücüyle yükselen bir yol.'}
};
const KOLTUKLAR=['muhurdar','hazinedar','serdar','gozcu','kadi','basrahip'];

/* Hizipler */
const HIZIP={taht:{ad:'Taht yanlısı',r:'#d9b25c'},varrow:{ad:'Varrow yanlısı',r:'#9a5ad0'},savas:{ad:'Savaş yanlısı',r:'#c8533c'},baris:{ad:'Barış yanlısı',r:'#5aa36e'}};

/* Büyük haneler */
const HANELER={
  ashcombe:{ad:'Ashcombe',r:'#3f7cc4',i:'two-coins',d:'Batının zengin hanesi.',asker:30,servet:80,sadakat:60},
  dunmere:{ad:'Dunmere',r:'#8a8f98',i:'wolf-head',d:'Kuzey sınırının savaşçı hanesi.',asker:60,servet:40,sadakat:65},
  pell:{ad:'Pell',r:'#5aa36e',i:'wheat',d:'Nehir boyunca tahıl ambarlarının sahibi.',asker:30,servet:55,sadakat:55},
  varrow:{ad:'Varrow',r:'#9a5ad0',i:'raven',d:'Eski kan. Büyük büyükbabaları tahttaydı; bunu kimse unutmadı.',asker:50,servet:60,sadakat:30},
  kestrel:{ad:'Kestrel',r:'#d0883a',i:'feather',d:'Ticaretle yükselen yeni para.',asker:20,servet:70,sadakat:50}
};

/* Komşular */
const KOMSU={
  carrow:{ad:'Carrow Krallığı',k:'Carrow',i:'lion',r:'#c8533c',ordu:110,iliski:-20,d:'Güneyin büyük ordulu, eski düşmanı.'},
  thornwick:{ad:'Thornwick Prensliği',k:'Thornwick',i:'bear-head',r:'#7c6a58',ordu:45,iliski:-30,d:'Kuzeyin akıncı prensliği.'},
  saltmere:{ad:'Saltmere Cumhuriyeti',k:'Saltmere',i:'anchor',r:'#3aa0a8',ordu:35,iliski:20,d:'Doğu kıyısının tüccar şehirleri; krallığın alacaklısı.'}
};

/* Konsey üyesi adayları (yapay zekâ): koltuklara dağıtılır, kalanlar yedek olur */
const KISILER=[
  {id:'osric',ad:'Osric Vane',hane:'ashcombe',yas:58,hirs:55,sadakat:70,acgoz:60,zeka:70,hizip:'taht',sac:2},
  {id:'brenna',ad:'Brenna Dunmere',hane:'dunmere',yas:44,hirs:60,sadakat:60,acgoz:30,zeka:55,hizip:'savas',sac:1},
  {id:'cedric',ad:'Cedric Varrow',hane:'varrow',yas:39,hirs:85,sadakat:25,acgoz:50,zeka:75,hizip:'varrow',sac:0},
  {id:'ysolde',ad:'Ysolde Pell',hane:'pell',yas:51,hirs:40,sadakat:65,acgoz:40,zeka:65,hizip:'baris',sac:3},
  {id:'marten',ad:'Marten Kestrel',hane:'kestrel',yas:47,hirs:70,sadakat:45,acgoz:80,zeka:60,hizip:'baris',sac:4},
  {id:'aldous',ad:'Rahip Aldous',hane:'pell',yas:66,hirs:35,sadakat:60,acgoz:25,zeka:60,hizip:'taht',sac:5,din:1},
  {id:'gareth',ad:'Gareth Holt',hane:'dunmere',yas:35,hirs:65,sadakat:55,acgoz:45,zeka:50,hizip:'savas',sac:1},
  {id:'sabine',ad:'Sabine Ashcombe',hane:'ashcombe',yas:33,hirs:75,sadakat:50,acgoz:55,zeka:80,hizip:'taht',sac:3},
  {id:'hugh',ad:'Hugh Varrow',hane:'varrow',yas:28,hirs:60,sadakat:35,acgoz:60,zeka:45,hizip:'varrow',sac:2},
  {id:'odile',ad:'Rahibe Odile',hane:'kestrel',yas:49,hirs:50,sadakat:55,acgoz:30,zeka:70,hizip:'baris',sac:4,din:1}
];
/* Koltuklara yatkınlık: kim nereye atanır */
const YATKIN={muhurdar:['osric','sabine','cedric'],hazinedar:['marten','osric','sabine'],serdar:['brenna','gareth','hugh'],gozcu:['cedric','sabine','hugh'],kadi:['ysolde','osric','marten'],basrahip:['aldous','odile']};

/* Kraliyet ailesi */
const SARAY={kral:{ad:'Aldric III',yas:63,saglik:72},kralice:'Isolde',
  varisler:[{id:'edmund',ad:'Prens Edmund',yas:24,huy:'Atılgan; savaşı sever, öğüt dinlemez.'},{id:'maud',ad:'Prenses Maud',yas:20,huy:'Zeki ve sevilen; konseyi iyi tanır.'},{id:'tobin',ad:'Prens Tobin',yas:9,huy:'Henüz çocuk.'}]};

/* Sır türleri: güç 1–3; suçlamada ve lobide kullanılır */
const SIR={
  zimmet:{ad:'Zimmet',d:'hazineden para aşırıyor',g:2},
  ihanet:{ad:'İhanet',d:'Carrow sarayıyla gizlice yazışıyor',g:3},
  ask:{ad:'Gizli aşk',d:'evli biriyle gizli bir ilişki yaşıyor',g:1},
  borc:{ad:'Kumar borcu',d:'Saltmere tefecilerine batmış durumda',g:1},
  kafir:{ad:'Sapkınlık',d:'Kandil\'e karşı yasak bir tarikata gidiyor',g:2},
  cinayet:{ad:'Eski bir cinayet',d:'yıllar önce bir rakibini zehirletmiş',g:3}
};
const SIR_ADAY={osric:['zimmet','ask'],brenna:['cinayet','borc'],cedric:['ihanet','cinayet'],ysolde:['ask','kafir'],marten:['zimmet','borc'],aldous:['kafir','ask'],gareth:['borc','cinayet'],sabine:['ihanet','ask'],hugh:['borc','zimmet'],odile:['kafir','zimmet']};

const RENKLER=['#2f6fb0','#b0412f','#3f8f55','#8a4fb5','#c08a2a','#2f8f8f'];
const ARMALAR=['tower-flag','stag-head','fox-head','eagle-emblem','rose','boar'];
