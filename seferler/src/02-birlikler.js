/* ---------- 2) Birlik türleri ----------
   hiz: dünya pikseli/sn · menzil: ok menzili · vurus/zirh: yakın dövüş
   hucum: atlı hücum çarpanı · atliKarsi: atlıya karşı çarpan · cephane: atış sayısı */
const T={
  atliOkcu:{ad:'Atlı Okçular',kisa:'Atlı Okçu',hiz:46,menzil:115,ok:1.0,vurus:.55,zirh:.75,atli:1,cephane:26,r:20,taciz:1},
  gulam:{ad:'Gulam Süvarileri',kisa:'Gulam',hiz:37,vurus:1.35,zirh:1.15,atli:1,hucum:1.7,r:20},
  hassa:{ad:'Sultan ve Hassa Ordusu',kisa:'Sultan',hiz:35,vurus:1.5,zirh:1.4,atli:1,hucum:1.5,r:21,komutan:1},
  piyade:{ad:'Kılıçlı Piyade',kisa:'Kılıçlı',hiz:17,vurus:1.0,zirh:1.15,r:22},
  mizrakli:{ad:'Mızraklı Piyade',kisa:'Mızraklı',hiz:16,vurus:.85,zirh:1.35,atliKarsi:1.9,r:22},
  okcu:{ad:'Okçular',kisa:'Okçu',hiz:17,menzil:145,ok:1.0,vurus:.4,zirh:.6,cephane:40,r:20},
  mancinik:{ad:'Mancınık',kisa:'Mancınık',hiz:10,menzil:235,tas:1,vurus:.2,zirh:.5,r:16},
  katafrakt:{ad:'Katafraktlar',kisa:'Katafrakt',hiz:27,vurus:1.55,zirh:1.9,atli:1,hucum:1.6,r:21},
  bizSuvari:{ad:'Bizans Süvarisi',kisa:'Süvari',hiz:34,vurus:1.15,zirh:1.1,atli:1,hucum:1.4,r:20},
  tagma:{ad:'Tagma Piyadesi',kisa:'Tagma',hiz:16,vurus:.95,zirh:1.4,atliKarsi:1.6,r:22},
  frank:{ad:'Frank Paralılar',kisa:'Frank',hiz:30,vurus:1.5,zirh:1.5,atli:1,hucum:1.8,r:20},
  imparator:{ad:'İmparator ve Muhafızlar',kisa:'İmparator',hiz:26,vurus:1.45,zirh:1.7,atli:1,hucum:1.4,r:21,komutan:1},
  turkmenAtli:{ad:'Türkmen Atlıları',kisa:'Türkmen',hiz:40,vurus:1.1,zirh:.95,atli:1,hucum:1.5,r:20},
  // ortak ağır birlikler
  agirPiyade:{ad:'Ağır Piyade',kisa:'Ağır Piyade',hiz:15,vurus:1.3,zirh:1.6,r:22},
  agirSuvari:{ad:'Ağır Süvari',kisa:'Ağır Süvari',hiz:35,vurus:1.35,zirh:1.2,atli:1,hucum:1.7,r:20},
  sovalye:{ad:'Zırhlı Şövalyeler',kisa:'Şövalye',hiz:30,vurus:1.6,zirh:1.8,atli:1,hucum:1.9,r:21},
  koylu:{ad:'Gönüllüler',kisa:'Gönüllü',hiz:19,vurus:.9,zirh:.6,r:22},
  // Osmanlı
  yeniceri:{ad:'Yeniçeriler',kisa:'Yeniçeri',hiz:18,menzil:110,ok:1.35,vurus:1.1,zirh:1.15,cephane:30,r:21,tufek:1},
  sipahi:{ad:'Sipahiler',kisa:'Sipahi',hiz:36,vurus:1.3,zirh:1.2,atli:1,hucum:1.6,r:20},
  yeniceriOk:{ad:'Yeniçeri Okçuları',kisa:'Yeniçeri',hiz:17,menzil:140,ok:1.1,vurus:.95,zirh:1.05,cephane:40,r:21},
  azab:{ad:'Azaplar',kisa:'Azap',hiz:19,vurus:.95,zirh:.85,r:22},
  hatPiyade:{ad:'Hat Piyadesi',kisa:'Hat',hiz:18,menzil:115,ok:1.2,vurus:1.0,zirh:1.0,cephane:40,r:21,tufek:1,atliKarsi:1.5},
  muhafizPiyade:{ad:'İmparatorluk Muhafızları',kisa:'Muhafız',hiz:18,menzil:115,ok:1.4,vurus:1.35,zirh:1.3,cephane:40,r:21,tufek:1,atliKarsi:1.5},
  kirasiyer:{ad:'Kirasiyerler',kisa:'Kirasiyer',hiz:34,vurus:1.45,zirh:1.5,atli:1,hucum:1.8,r:20},
  husar:{ad:'Hussarlar',kisa:'Hussar',hiz:42,vurus:1.05,zirh:.9,atli:1,hucum:1.5,r:20},
  topcu:{ad:'Toplar',kisa:'Top',hiz:7,menzil:300,tas:1,top:1,vurus:.2,zirh:.6,r:17},
  // Antik
  falanks:{ad:'Falanks (sarissa)',kisa:'Falanks',hiz:14,vurus:1.15,zirh:1.5,atliKarsi:2.2,r:24,falanks:1},
  hetairoi:{ad:'Hetairoi Süvarisi',kisa:'Hetairoi',hiz:38,vurus:1.45,zirh:1.25,atli:1,hucum:1.9,r:20},
  hipaspist:{ad:'Hipaspistler',kisa:'Hipaspist',hiz:19,vurus:1.25,zirh:1.3,r:22},
  persPiyade:{ad:'Pers Piyadesi',kisa:'Pers',hiz:17,vurus:.8,zirh:.85,r:22},
  olumsuz:{ad:'Ölümsüzler',kisa:'Ölümsüz',hiz:17,vurus:1.15,zirh:1.25,r:22},
  persSuvari:{ad:'Pers Süvarisi',kisa:'Süvari',hiz:37,vurus:1.15,zirh:1.0,atli:1,hucum:1.5,r:20},
  tirpanli:{ad:'Tırpanlı Arabalar',kisa:'Araba',hiz:58,vurus:1.2,zirh:.6,atli:1,hucum:3.5,r:20,araba:1},
  lejyon:{ad:'Roma Lejyonu',kisa:'Lejyon',hiz:17,vurus:1.2,zirh:1.35,r:23},
  velit:{ad:'Velitler (cirit)',kisa:'Velit',hiz:22,menzil:80,ok:1.1,vurus:.5,zirh:.6,cephane:8,r:19,cirit:1},
  romaSuvari:{ad:'Roma Süvarisi',kisa:'Süvari',hiz:35,vurus:1.05,zirh:1.0,atli:1,hucum:1.4,r:20},
  galya:{ad:'Galya Savaşçıları',kisa:'Galya',hiz:20,vurus:1.35,zirh:.8,r:22},
  iber:{ad:'İber Piyadesi',kisa:'İber',hiz:19,vurus:1.15,zirh:1.0,r:22},
  libya:{ad:'Libya Piyadesi',kisa:'Libya',hiz:17,vurus:1.1,zirh:1.35,atliKarsi:1.4,r:22},
  numid:{ad:'Numidya Atlıları',kisa:'Numid',hiz:48,menzil:75,ok:.9,vurus:.75,zirh:.7,atli:1,cephane:10,r:19,taciz:1,cirit:1},
  // filler ve develer
  fil:{ad:'Savaş Filleri',kisa:'Fil',hiz:22,vurus:2.0,zirh:1.8,hucum:2.2,r:24,fil:1},
  atesDeve:{ad:'Ateşli Develer',kisa:'Develer',hiz:44,vurus:.1,zirh:.4,r:18,deve:1}
};


/* Savaş senaryoları her seferin dosyasında SAVAS'a eklenir. */
const SAVAS={};
const SEFERLER=[];
let SEFER=null;
