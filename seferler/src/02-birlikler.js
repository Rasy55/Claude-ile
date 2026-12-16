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
  turkmenAtli:{ad:'Türkmen Atlıları',kisa:'Türkmen',hiz:40,vurus:1.1,zirh:.95,atli:1,hucum:1.5,r:20}
};


/* Savaş senaryoları her seferin dosyasında SAVAS'a eklenir. */
const SAVAS={};
const SEFERLER=[];
let SEFER=null;
