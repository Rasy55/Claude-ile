/* =============== denge yamaları (oyun testi sonrası) =============== */
/* paralı asker: daha iyi değer */
MERC.n=30;MERC.cost=150;MERC.up=10;MERC.turns=10;
hireMerc=function(){const c=mercCost();if(G.pc.gold<c)return false;G.pc.gold-=c;G.mercs=G.mercs||[];G.mercs.push({n:MERC.n,until:G.turn+MERC.turns});G.army.u.M+=15;G.army.u.O+=9;G.army.u.H+=6;log(`Paralı askerler tutuldu: ${MERC.n} asker, ${MERC.turns} tur.`,'g');return true};
/* diplomasi: reddedilen teklif 3 tur tekrar sorulamaz */
const DIPCD=3;
{const _d=dipAct;dipAct=function(kind,lo,extra){if(kind!=='gift'){lo.dcd=lo.dcd||{};const w=(lo.dcd[kind]||0)-G.turn;if(w>0)return`${lo.name} bu teklifi kısa süre önce reddetti; ${w} tur sonra yeniden sorabilirsin.`}
  const r=_d(kind,lo,extra);if(kind!=='gift'&&typeof r==='string'&&/eddet/.test(r)){lo.dcd[kind]=G.turn+DIPCD}return r}}
/* sınır beyi: kralın ordusu başka cephede; Whitebrook daha güçlü */
{const _a=applyScen;applyScen=function(k){_a(k);if(k==='sinir'){const s=(A,f)=>{if(A)for(const t of UT)A.u[t]=Math.round(A.u[t]*f)};s(G.armies.demirkaya,.6);s(G.armies.akdere,1.1);
  log('Ironcrag ordusunun büyük kısmı kuzey sınırında; Blackwater’ı ilk aylarda kendi gücünle tutman gerekecek.','r')}}}
/* geç oyun altın harcama yerleri: hayır vakfı (halk) ve turnuva (ordu) */
const charCost=()=>Math.round(250+popTot()*.15),tourCost=()=>Math.round(300+tot(G.army.u)*.8);
function charity(){if(G.pc.gold<charCost()||(G.pc.charT||-99)+8>G.turn)return;G.pc.gold-=charCost();G.pc.charT=G.turn;for(const c of CK2)addMod('sat_'+c,6,8);addUn(15);G.stats.charity=(G.stats.charity||0)+1;log('Hayır vakfı kuruldu: aşevleri, hastane, yetimhane. Halk sekiz tur boyunca daha memnun.','g');chron('Hanedan bir hayır vakfı kurdu.')}
function tourney(){if(G.pc.gold<tourCost()||(G.pc.tourT||-99)+8>G.turn)return;G.pc.gold-=tourCost();G.pc.tourT=G.turn;G.army.xp=Math.min(200,(G.army.xp||0)+30);addUn(20);
  for(const lo of Object.values(G.lords))if(!isEnemy(myK(),lo.k)&&R()<.5)lo.op=Math.min(100,lo.op+4);log('Büyük turnuva düzenlendi: şövalyeler yarıştı, lordlar ağırlandı. Ordu deneyim kazandı, ün +20.','g');chron('Blackwater’da büyük bir turnuva düzenlendi.')}
{const _x=econExtra;econExtra=function(tab){let h=_x(tab);
  if(tab==='halk'){const cd=(G.pc.charT||-99)+8-G.turn;h+=`<div class="pn"><h3 style="margin-top:0">${ic('church')} Hayır vakfı</h3><p class="sub">Aşevi, hastane ve yetimhane. Bütün sınıfların memnuniyeti 8 tur boyunca +6, ün +15.</p><div class="row"><button class="pri" data-dg="charity" ${G.pc.gold<charCost()||cd>0?'disabled':''}>Vakıf kur</button><span class="cost">${costHTML({altin:charCost()})}</span>${cd>0?`<span class="sub">${cd} tur sonra yeniden.</span>`:''}</div></div>`}
  if(tab==='ordu'){const cd=(G.pc.tourT||-99)+8-G.turn;h+=`<div class="pn"><h3 style="margin-top:0">${ic('trophy')} Turnuva</h3><p class="sub">Şövalyeler yarışır, lordlar ağırlanır. Ordu deneyimi +30, ün +20; bazı lordların görüşü +4.</p><div class="row"><button class="pri" data-dg="tourney" ${G.pc.gold<tourCost()||cd>0?'disabled':''}>Turnuva düzenle</button><span class="cost">${costHTML({altin:tourCost()})}</span>${cd>0?`<span class="sub">${cd} tur sonra yeniden.</span>`:''}</div></div>`}
  return h}}
$('pane').addEventListener('click',e=>{const b=e.target.closest('[data-dg]');if(!b||b.disabled||BUSY||!G)return;e.stopPropagation();if(b.dataset.dg==='charity')charity();else tourney();save();render()},true);
ACH.push(['hayir','Hayırsever','church','Üç hayır vakfı kur.',()=>(G.stats.charity||0)>=3,10]);
