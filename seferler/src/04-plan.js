/* ---------- 5b) Arazi ve savaş planları ----------
   Arazi bölgeleri (B.bolgeler): orman, tepe, bataklık; ayrıca geçitli dere.
   Orman: yavaşlatır, oku yarıya indirir, içindeki birliği gizler (75 birimden yakına gelen görür).
   Gizli birlik saldırınca ya da ok atınca 6 sn "pusu" bonusu alır ve hedefin moralini sarsar.
   Tepe: okçu menzili +%20, aşağıdan saldırana karşı savunma. Bataklık: çok yavaş, düzen bozar, atlı hücumu yok. */
const ARAZI_AD={orman:'Orman',tepe:'Tepe',bataklik:'Bataklık',dere:'Dere',siper:'Siper'};
function icinde(b,x,y,pay=0){const c=Math.cos(-(b.a||0)),sn=Math.sin(-(b.a||0)),dx=x-b.x,dy=y-b.y,X=dx*c-dy*sn,Y=dx*sn+dy*c;return X*X/((b.rx+pay)**2)+Y*Y/((b.ry+pay)**2)<=1}
function dereY(x){const d=B.sc.arazi.dere;return d.y+Math.sin(x/70)*10}
function araziAt(x,y){const r={};for(const b of B.bolgeler)if(icinde(b,x,y))r[b.tur]=b;
  const d=B.sc.arazi.dere;if(d&&Math.abs(y-dereY(x))<d.g/2+4&&!(d.gecit||[]).some(([a,c])=>x>=a&&x<=c))r.dere=1;return r}
function araziHiz(u){const y=u.yer||{},a=T[u.t].atli;let k=1;
  if(y.siper)k*=a?.3:.45;if(B.sc.hava==='kar')k*=.85;if(y.orman)k*=a?.55:.72;if(y.bataklik)k*=a?.45:.6;if(y.tepe)k*=.88;if(y.dere)k*=.5;return k}
function gorusGuncelle(dt){
  for(const u of B.birlikler){if(u.durum==='gitti')continue;u.yer=araziAt(u.x,u.y);u.acigaT=Math.max(0,(u.acigaT||0)-dt);
    u.gizli=!!u.yer.orman&&u.acigaT<=0&&u.durum==='ok';if(u.gizli)u.pusuSon=B.t}
  for(const u of B.birlikler){if(u.durum==='gitti')continue;
    const sis=B.sc.sis;u.gorulur=(!u.gizli&&(!sis||B.birlikler.some(o=>o.taraf!==u.taraf&&o.durum==='ok'&&dst(o,u)<sis)))||B.birlikler.some(o=>o.taraf!==u.taraf&&o.durum==='ok'&&dst(o,u)<75)}
}
function dizilisYeri(u,x,y){
  if(x<u.r||x>W-u.r||y>H-u.r)return false;
  if((B.sc.engeller||[]).some(o=>o.w?x>o.x-u.r&&x<o.x+o.w+u.r&&y>o.y-u.r&&y<o.y+o.h+u.r:((x-o.x)/(o.rx+u.r))**2+((y-o.y)/(o.ry+u.r))**2<1))return false;
  if(y>=B.sc.deployY+u.r)return true;
  return B.bolgeler.some(b=>b.pusu&&icinde(b,x,y))&&!(B.duvar&&y<B.duvar.y+u.r);
}

/* Roller: sol kanat, merkez, sağ kanat, yedek (Sultan). Dizilişte konuma göre atanır, oyuncu değiştirebilir. */
const ROL_AD={sol:'Sol kanat',merkez:'Merkez',sag:'Sağ kanat',yedek:'Yedek'};
function rolAta(u){if(u.rolSabit)return;u.rol=u.komutan?'yedek':u.x<W*.36?'sol':u.x>W*.64?'sag':'merkez'}

const PLANLAR={
  savunma:{ad:'Savunma hattı',kisa:'Savunma',acik:'Herkes yerini korur. Okçular menzile gireni vurur. Bir birliğimize saldıran düşmanı atlılar yandan vurur.'},
  yipratma:{ad:'Atlı okçularla yıprat',kisa:'Yıpratma',acik:'Atlı okçular sürekli taciz eder, oku bitince ikmale gidip döner. Ağır birlikler bekler; morali ya da düzeni çöken, yalnız kalmış düşmana dalar.'},
  hilal:{ad:'Hilal: merkez çekil, kanatlar sar',kisa:'Hilal',acik:'Merkeze hücum gelince merkez kontrollü geri çekilip düşmanı içeri çeker. Kanatlar ileri atılıp düşmanı iki yandan çembere alır. Merkez çekilmeyi bitirince dönüp vurur.'},
  pusu:{ad:'Pusu',kisa:'Pusu',acik:'Ormandaki birlikler gizli bekler, ok bile atmaz. Atlı okçular düşmanı taciz edip ormana doğru kaçar. Düşman yaklaşınca gizlenenler baskın yapar.'},
  hucum:{ad:'Genel hücum',kisa:'Hücum',acik:'Bütün ordu saldırır. Atlılar başka birliğimizle çarpışan düşmanı yandan vurur. Kuşatmada piyade kapıya yüklenir. Sultan geride kalır.'},
  elle:{ad:'Tam elle',kisa:'Elle',acik:'Plan yok. Her birliğe sen emir verirsin; emir verilmeyen birlik yerinde durup yalnız kendini savunur.'}
};
function planSec(id){B.plan=id;B.planDurum={};for(const u of B.birlikler)if(u.taraf===0){u.elle=0;u.bakis=null;u.hilalDondu=0;u.pusuAcildi=0;if(u.emir.k!=='sahte')u.emir={k:'tut'};u.dus=0}}

function planDusun(u,dus,tacizEt){
  const tt=T[u.t],p=B.plan,D=B.planDurum,A=(B.sc.planAyar||{})[p]||{};
  const git=(x,y)=>{u.gx=cl(x,u.r,W-u.r);u.gy=cl(y,u.r,H-u.r)};
  const hedefle=t=>{u.gx=t.x;u.gy=t.y;u.tg=t};
  const gedik=B.duvar&&B.duvar.parcalar.find(q=>q.hp<=0);
  /* ateşli develer: bir düşman fili yaklaşınca ona salınır, o zamana dek yerinde bekler */
  if(tt.deve){const f=dus.filter(e=>T[e.t].fil&&e.durum==='ok').sort((a,b)=>dst(a,u)-dst(b,u))[0];
    if(f&&(dst(f,u)<260||B.t>25)){hedefle(f);return}const e0=dus[0];if(B.t>40&&e0){hedefle(e0);return}git(u.ev.x,u.ev.y);return}
  // savaşa göre hat: planın ön hattı bu y'ye kayar (ör. Rey'de dere kıyısı)
  if(D.kayma==null){const l=B.birlikler.filter(d=>d.taraf===0&&!d.komutan);const on=l.length?Math.min(...l.map(d=>d.ev.y)):H;D.kayma=A.hatY?Math.max(0,on-A.hatY):0}
  // hareketsizlik: uzun süre çarpışma ya da kayıp yoksa plan ileri kayar
  if(!D.kontrolT||B.t-D.kontrolT>1){D.kontrolT=B.t;
    if(p!=='hucum'&&!(B.duvar&&!gedik)&&B.t>8&&B.t-(B.sonOlay||0)>(A.sabir||18)&&(D.ileri||0)<(A.maxIleri||440)){
      D.ileri=(D.ileri||0)+110;B.sonOlay=B.t;mesaj(p==='pusu'?'Düşman pusuya gelmiyor: yem birlikleri ileri çıkıyor.':'Düşman yaklaşmıyor: ordu plana göre ileri kayıyor.')}}
  const kay=((D.kayma||0)+(D.ileri||0))*(u.komutan?.7:1);
  const st={x:u.ev.x,y:Math.max(140,u.ev.y-kay)};
  const yerinde=()=>{if(Math.hypot(u.x-st.x,u.y-st.y)>10)git(st.x,st.y);else{u.gx=null;u.kovT=0}};
  const okcuyaKarsi=()=>{ // bizi okla eriten düşmana (yaya okçu ya da atlı okçu) ağır atlıyla yüklen, 8 sn kovala
    const o=enYakin(u,dus.filter(e=>T[e.t].menzil&&!T[e.t].tas&&B.birlikler.some(d=>d.taraf===0&&d.durum==='ok'&&dst(d,e)<T[e.t].menzil+10)),220);
    if(o&&(u.kovT||0)<8){u.kovT=(u.kovT||0)+.5;hedefle(o);return true}return false};
  const savun=r=>{const y=enYakin(u,dus,r);if(y){hedefle(y);return true}return false};
  const okcuDur=()=>{const y=enYakin(u,dus,tt.menzil*(u.yer.tepe?1.2:1));u.tg=y;yerinde();if(y)u.gx=null};
  const yalniz=e=>dus.filter(o=>o!==e&&o.moral>50&&!T[o.t].menzil&&dst(o,e)<100).length<2;
  const firsat=r=>{const f=dus.filter(e=>(e.moral<45||e.duzen<.6||e.ai==='cekil')&&dst(u,e)<r&&yalniz(e));const y=enYakin(u,f);if(y){hedefle(y);return true}return false};
  const yanVur=r=>{ // dostuyla çarpışan düşmanı yandan vur
    const f=dus.filter(e=>dst(u,e)<r&&B.birlikler.some(d=>d.taraf===u.taraf&&d!==u&&d.durum==='ok'&&dst(d,e)<d.r+e.r+6));
    const y=enYakin(u,f);if(y){hedefle(y);return true}return false};
  const avla=()=>{ // atlı okçu: taciz
    if(tacizEt())return;const y=enYakin(u,dus);if(!y){yerinde();return}u.tg=y;
    if(dst(u,y)<=tt.menzil*.9)u.gx=null;else hedefle(y)};
  const sultan=()=>{ // komutan: sağlam düşman yaklaşırsa kenara çekil, zayıfı avla
    const tehlike=dus.filter(e=>!T[e.t].menzil&&e.duzen>.6&&e.moral>45&&dst(u,e)<160);
    if(tehlike.length&&!temasta(u)){const mx=tehlike.reduce((a,e)=>a+e.x,0)/tehlike.length;git(mx<W/2?Math.min(W-40,u.x+150):Math.max(40,u.x-150),Math.min(H-35,u.y+40));u.tg=null;return}
    if(savun(70))return;
    const av=dus.filter(e=>(e.moral<35||e.ai==='cekil')&&dst(u,e)<220&&!dus.some(o=>o!==e&&o.moral>40&&!T[o.t].menzil&&dst(o,e)<150));
    const y=enYakin(u,av);if(y&&u.moral>85){hedefle(y);return}yerinde()};
  if(B.sc.hedef==='gecis'){ // geçit savaşı: kol düzeninde kuzeye ilerle, yakına geleni savuş
    const kol=B.birlikler.filter(d=>d.taraf===0&&d.durum==='ok'&&!d.komutan&&!d.gecti);
    const ort=kol.length?kol.reduce((a,d)=>a+d.y,0)/kol.length:u.y;
    if(savun(u.komutan?70:95))return;
    if(u.komutan){u.gx=cl(u.x,u.r+40,W-u.r-40);u.gy=Math.min(H-u.r,ort+70);u.tg=null;return}
    if(u.y<ort-80&&u.y>40){u.gx=null;u.tg=null;return} // öne fırlama, kolu bekle
    u.gx=cl(u.x,u.r+40,W-u.r-40);u.gy=-60;u.tg=null;return}
  if(u.komutan){sultan();return}
  const mermiYok=tt.menzil&&!tt.tas&&u.cephane<1&&tt.vurus>=.8; // cephanesi biten ama kılıçta iyi olan birlik yakın dövüşe girer
  const atliOkcu=tt.atli&&tt.menzil&&!mermiYok,okcu=tt.menzil&&!tt.atli&&!mermiYok,agirAtli=tt.atli&&(!tt.menzil||mermiYok);
  if(tt.tas){ // mancınık: her planda surları menzile alır
    if(B.duvar&&B.duvar.parcalar.some(q=>q.hp>0)){git(u.ev.x,B.duvar.y+205);u.tg=null;return}
    const y=enYakin(u,dus,tt.menzil);u.tg=y;yerinde();return}
  if(B.duvar&&u.y>B.duvar.y-u.r){ // kuşatma aşaması: her planın surdaki karşılığı
    const wy=B.duvar.y;
    if(!gedik){
      if(!tt.atli&&!tt.menzil&&(p==='hucum'||B.t>90)){const k=B.duvar.parcalar.find(q=>q.kapi&&q.hp>0)||B.duvar.parcalar.find(q=>q.hp>0);u.emir={k:'duvar',p:k};u.dus=0;u.gx=null;return}
      if(atliOkcu&&p!=='savunma'){avla();return}
      if(okcu){const y=enYakin(u,dus);if(y){u.tg=y;if(dst(u,y)>tt.menzil*.9)hedefle(y);else u.gx=null}return}
      git(u.ev.x,Math.max(Math.min(u.ev.y,wy+260),wy+175));u.tg=null;return} // ok menzili dışında gediği bekle
    if(!D.gedikMesaj){D.gedikMesaj=1;if(p!=='hucum')mesaj('Gedik açıldı: ordu plana göre içeri giriyor!')}
    if(atliOkcu){avla();return}
    const y=enYakin(u,dus);if(y){hedefle(y);return}u.gx=null;return}

  if(p==='savunma'){
    if(atliOkcu){if(tacizEt())return;okcuDur();return}
    if(okcu){okcuDur();return}
    if(agirAtli){if(yanVur(230)||savun(90)||okcuyaKarsi())return;yerinde();return}
    if(savun(80))return;yerinde();return}

  if(p==='yipratma'){
    if(atliOkcu){avla();return}
    if(okcu){okcuDur();return}
    if(agirAtli){if(firsat(300)||savun(90)||okcuyaKarsi())return;yerinde();return}
    if(savun(80))return;yerinde();return}

  if(p==='hilal'){
    const merkez=B.birlikler.filter(d=>d.taraf===0&&d.durum==='ok'&&d.rol==='merkez');
    if(!D.hilal&&merkez.some(m=>dus.some(e=>!T[e.t].menzil&&dst(m,e)<165))){D.hilal=B.t;mesaj('Hilal: merkez geri çekiliyor, kanatlar düşmanı sarıyor!');sfx('boru')}
    if(!D.hilal){if(atliOkcu){avla();return}if(okcu){okcuDur();return}if(savun(80)||(agirAtli&&u.rol!=='merkez'&&okcuyaKarsi()))return;yerinde();return}
    if(u.rol==='merkez'){
      if(!u.hilalDondu){const gy=Math.min(H-60,u.ev.y+130);
        if(Math.hypot(u.x-u.ev.x,u.y-gy)<14||B.t-D.hilal>22){u.hilalDondu=1;u.donusHazir=1;yuzer(u,'Döndü!','#9fe8d8')}
        else{git(u.ev.x,gy);u.cekiliyor=1;u.tg=null;return}}
      if(atliOkcu){avla();return}if(okcu){okcuDur();return}
      if(savun(150))return;yerinde();return}
    // kanatlar: merkeze yüklenen düşmanı yandan sar
    const mx=merkez.length?merkez.reduce((a,d)=>a+d.x,0)/merkez.length:W/2,my=merkez.length?merkez.reduce((a,d)=>a+d.y,0)/merkez.length:u.ev.y;
    const t=enYakin({x:mx,y:my},dus.filter(e=>!T[e.t].menzil))||enYakin(u,dus);
    if(!t){yerinde();return}
    if(atliOkcu){if(tacizEt())return;u.tg=t;if(dst(u,t)<=tt.menzil*.9)u.gx=null;else hedefle(t);return}
    if(okcu){okcuDur();return}
    const yan=u.rol==='sol'?-1:1;
    const fp={x:cl(t.x+yan*75,u.r,W-u.r),y:t.y};
    if(dst(u,t)>80&&dst(u,fp)>35)git(fp.x,fp.y);else hedefle(t);
    return}

  if(p==='pusu'){
    if(u.yer.orman&&!u.pusuAcildi){
      const hepsi=B.birlikler.filter(e=>e.taraf!==u.taraf&&e.durum==='ok'); // pusucu yolu bilir: sisi beklemez
      const yakin=enYakin(u,hepsi,165)||enYakin(u,hepsi.filter(e=>e.ai==='yuruyus'),240);
      const firs=enYakin(u,dus.filter(e=>dst(u,e)<280&&(e.kovala||B.birlikler.some(d=>d.taraf===0&&d.durum==='ok'&&dst(d,e)<d.r+e.r+8))));
      const sabir=B.t>(A.pusuSabir||50)&&B.kayip[0]>B.basta[0]*.1?enYakin(u,dus,330):null;
      const y=yakin||firs||sabir;
      if(y){u.pusuAcildi=1;hedefle(y);return}
      u.atesKes=1;u.gx=null;u.tg=null;return}
    if(atliOkcu){ // yem: taciz et, kaçarken koruluğa doğru çek
      if(tacizEt()){const f=B.bolgeler.filter(b=>b.tur==='orman'&&B.birlikler.some(d=>d.taraf===0&&d!==u&&d.durum==='ok'&&icinde(b,d.x,d.y)));
        const o=enYakin(u,f);if(o)git((u.gx+o.x*2)/3,(u.gy+(o.y+o.ry*.6)*2)/3);return}
      const y=enYakin(u,dus);if(!y){yerinde();return}u.tg=y;if(dst(u,y)<=tt.menzil*.9)u.gx=null;else hedefle(y);return}
    if(okcu){okcuDur();return}
    if(agirAtli){if(yanVur(230)||firsat(250)||savun(90)||okcuyaKarsi())return;yerinde();return}
    if(savun(80))return;yerinde();return}

  if(p==='hucum'){
    if(B.duvar&&!B.duvar.parcalar.some(q=>q.hp<=0)&&!tt.atli&&!tt.menzil&&u.y>B.duvar.y){
      const k=B.duvar.parcalar.find(q=>q.kapi&&q.hp>0)||B.duvar.parcalar.find(q=>q.hp>0);
      u.emir={k:'duvar',p:k};u.dus=0;u.gx=null;return}
    if(atliOkcu){avla();return}
    if(okcu){const y=enYakin(u,dus);if(!y){u.gx=null;return}u.tg=y;if(dst(u,y)<=tt.menzil*.9)u.gx=null;else hedefle(y);return}
    if(agirAtli&&yanVur(260))return;
    const y=enYakin(u,dus);if(y)hedefle(y);else u.gx=null;return}
}

