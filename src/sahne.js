/* =============== olay sahneleri: olay pencerelerinin üstünde elle çizilmiş küçük manzara (özgün SVG) =============== */
/* art.js yardımcılarını (house, hall, tower, tree, fence, sheep, person, flagPole, crate, barrel) kullanır; mevsim AS'den gelir */
const SAHNE_TUR={wheat:'tarla',sun:'tarla','snowflake-1':'tarla',pitchfork:'tarla',lyre:'tarla',
  'gold-mine':'maden',
  fire:'kent',coins:'kent','two-coins':'kent',church:'kent','plague-doctor-profile':'kent','hammer-nails':'kent',person:'kent',
  'throne-king':'saray','scroll-unfurled':'saray','shaking-hands':'saray','party-flags':'saray','wine-bottle':'saray',ring:'saray','book-cover':'saray',scales:'saray','heart-plus':'saray',
  'hooded-figure':'gece','hooded-assassin':'gece',spy:'gece',
  bandit:'yol','mounted-knight':'yol','laurel-crown':'yol','crossed-swords':'ordugah',crown:'saray',castle:'zafer','family-house':'kent'};
const SH_GOK=[['#bfd8e6','#eef3e6'],['#9fcbe8','#f4ecd0'],['#d9b98a','#f1dcb8'],['#c9d2da','#eef1f3']];/* mevsim: ilkbahar, yaz, sonbahar, kış */
const SH_YER=[['#7d9a4a','#62813a'],['#a2a24c','#878a3a'],['#a58a4a','#8a6e36'],['#e6eaee','#c9d0d6']];
const shHills=(y,c,a=18)=>`<path d="M0 ${y}C60 ${y-a} 110 ${y-a*.4} 170 ${y-a*.8}S290 ${y-a*.2} 360 ${y-a}V100H0Z" fill="${c}"/>`;
const shSky=(t,k)=>`<rect width="360" height="100" fill="url(#shg-${k})"/><linearGradient id="shg-${k}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${t[0]}"/><stop offset="1" stop-color="${t[1]}"/></linearGradient>`;
const SAHNE={
 tarla:(ic,s)=>{const kurak=ic==='sun';let o=shSky(SH_GOK[s],'tarla')+(kurak?'<circle cx="300" cy="42" r="14" fill="#fff0b0"/><circle cx="300" cy="42" r="24" fill="#fff0b0" opacity=".25"/>':'');
   o+=shHills(62,'#8aa0a8',14)+shHills(74,kurak?'#b8a05a':SH_YER[s][1],10);
   for(let i=0;i<7;i++)o+=`<path d="M${-10+i*20} 100L${150+i*12} 74" stroke="${s===3?'#d4dbe0':kurak?'#c9a85a':'#c8b048'}" stroke-width="7" opacity=".55"/>`;
   o+=hall(250,80,{w:40,h:13,chim:s===3?1:0,lit:s===3})+tree(205,82,.9)+tree(320,86,1.1,1)+tree(30,78,.8)+fence(214,92,300,96,7)+sheep(120,92)+sheep(140,95,.8);
   if(ic==='raining'){o+=`<path d="M0 88C60 84 120 92 180 88S300 84 360 90V100H0Z" fill="#6a8ab0" opacity=".85"/><path d="M20 92q15-3 30 0M120 94q15-3 30 0M230 92q15-3 30 0" stroke="#fff" stroke-width=".8" opacity=".5" fill="none"/>`;for(let i=0;i<40;i++)o+=`<path d="M${(i*47)%360} ${30+(i*13)%40}l-3 8" stroke="#5a6a80" stroke-width=".8" opacity=".6"/>`}
   if(ic==='sheep')o+=[[60,94],[84,97]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-8 -4q4-4 12-3l4-3 1 3 3 1-3 2v4h-2l-1-3h-9l-1 3h-2z" fill="#4a4a52"/><circle cx="9" cy="-7" r=".7" fill="#e8d070"/></g>`).join('');
   if(ic==='pitchfork')o+=person(150,96,'#6a4a2a')+person(162,97,'#5a5a3a')+person(174,95,'#7a3a2a');
   if(ic==='lyre')o+=person(170,96,'#2c5f86');return o},
 maden:(ic,s)=>shSky(SH_GOK[s],'maden')+`<path d="M90 100L170 36L230 66L270 46L360 100Z" fill="#7c776d"/><path d="M170 36L190 52L180 51L170 60L162 48Z" fill="${s===3?'#f4f7f9':'#9c978c'}"/>`+shHills(86,SH_YER[s][1],6)
   +`<path d="M190 92v-16a10 10 0 0 1 20 0v16z" fill="#2a1a0e" stroke="#5a3a1c" stroke-width="3"/>`+crate(230,94)+barrel(242,94)+person(222,96,'#5a4a3a')+tree(60,90,1,1)+tree(300,94,.9,1),
 kent:(ic,s)=>{let o=shSky(SH_GOK[s],'kent')+shHills(70,'#9aa6a8',10)+tower(40,74,9,46,{roof:ROOFS.slate,flag:'#a5452c'})+tower(320,74,9,40,{cren:1});
   o+=`<rect x="0" y="86" width="360" height="14" fill="#a89a80"/><path d="M0 88h360" stroke="#8a7c64" stroke-width="1.5"/>`;
   const H=[[80,88,ROOFS.red],[118,86,ROOFS.brown],[156,88,ROOFS.slate],[200,86,ROOFS.red],[240,88,ROOFS.brown],[278,87,ROOFS.thatch]];
   H.forEach(([x,y,r],i)=>{if(ic==='church'&&i===2)o+=tower(x+6,y,8,52,{roof:ROOFS.slate})+`<path d="M${x+6} ${y-70}v-10M${x+2} ${y-76}h8" stroke="#3a2a1a" stroke-width="1.6"/>`;
     else o+=house(x,y,{w:26,h:18,d:12,rh:11,roof:r,tf:i%2,chim:i===4?1:0,lit:s===3})});
   if(ic==='fire')o+=`<ellipse cx="200" cy="54" rx="22" ry="30" fill="url(#g-fire)"/><path d="M188 66q6-24 12-30q4 12 10 8q2 14-4 22z" fill="#ff9a2a" opacity=".85"/><path d="M196 30q10 -14 30 -18" stroke="#3a3030" stroke-width="9" opacity=".35" fill="none" stroke-linecap="round"/>`;
   if(ic==='plague-doctor-profile')o+=`<rect width="360" height="100" fill="#3a4a3a" opacity=".28"/><path d="M114 82l8 8M122 82l-8 8M236 84l8 8M244 84l-8 8" stroke="#8a1a1a" stroke-width="2.4"/>`;
   if(/coins|hammer|person/.test(ic))o+=crate(150,97)+barrel(160,97)+crate(170,97,6)+`<path d="M136 97v-14h44v14M134 83h48l-4-6h-40z" fill="#c8a060" stroke="#5a3a1c" stroke-width=".8"/>`+person(186,98,'#3c5f86')+person(126,98,'#7a3a2a');
   return o},
 saray:(ic,s)=>{let o=`<rect width="360" height="100" fill="#6e6458"/><rect width="360" height="100" fill="url(#pt-brick)" opacity=".6"/>`;
   for(let i=0;i<4;i++){const x=45+i*90;o+=`<path d="M${x-16} 70V48a16 16 0 0 1 32 0V70z" fill="#3a2e24"/><path d="M${x-12} 66V50a12 12 0 0 1 24 0V66z" fill="${SH_GOK[s][0]}" opacity=".55"/>`}
   o+=`<rect y="70" width="360" height="30" fill="#5a3a22"/><rect y="70" width="360" height="30" fill="url(#pt-plank)"/>`;
   const kc=G.liege&&KING[G.liege]?KC(G.liege):'#8a2a2a';
   o+=`<path d="M0 26h360v6H0z" fill="#3a2e24"/>`+[90,270].map(x=>`<path d="M${x-10} 30h20v30l-10-6-10 6z" fill="${kc}" stroke="#e0ad48" stroke-width="1"/>`).join('');
   if(/party|wine|ring/.test(ic)){o+=`<rect x="60" y="74" width="240" height="8" rx="2" fill="#8a5a2c"/><rect x="60" y="82" width="240" height="4" fill="#5a3a1c"/>`;for(let i=0;i<8;i++)o+=`<path d="M${80+i*28} 74v-5h4v5" fill="#d8c070"/>`;o+=person(90,72,'#7a3a2a')+person(150,72,'#3c5f86')+person(210,72,'#2a5a3a')+person(270,72,'#6a3a6a')}
   else if(ic==='crown'){o+=`<path d="M172 82V48h16v34" fill="#7a2a2a" stroke="#e0ad48" stroke-width="1.4"/><path d="M164 82h32v-10h-32z" fill="#8a5a2c"/><path d="M168 47l2-12 6 6 4-9 4 9 6-6 2 12z" fill="#e0ad48" stroke="#8a6a1a" stroke-width="1"/><circle cx="180" cy="42" r="1.6" fill="#a8443a"/><rect x="120" y="82" width="120" height="18" fill="#8a2a2a"/>`;for(let i=0;i<9;i++)o+=person(40+i*35+(i>3?60:0)-(i>3?35:0),97-(i%2)*3,['#3c5f86','#7a3a2a','#2a5a3a','#6a3a6a'][i%4])}
   else o+=`<path d="M172 82V48h16v34" fill="#7a2a2a" stroke="#e0ad48" stroke-width="1.4"/><path d="M164 82h32v-10h-32z" fill="#8a5a2c"/><circle cx="180" cy="44" r="5" fill="#e0ad48"/>`+person(130,92,'#3c5f86')+person(232,92,'#6a3a2a');
   o+=`<circle cx="24" cy="62" r="3" fill="#ffd47a" class="glow"/><circle cx="336" cy="62" r="3" fill="#ffd47a" class="glow"/>`;return o},
 gece:(ic,s)=>{let o=`<rect width="360" height="100" fill="#1c2438"/><circle cx="300" cy="44" r="10" fill="#f0ead0"/><circle cx="305" cy="41" r="9" fill="#1c2438"/>`;
   for(let i=0;i<18;i++)o+=`<circle cx="${(i*73)%350+5}" cy="${(i*37)%40+30}" r="${i%3?.7:1.1}" fill="#e8e4d0" opacity=".8"/>`;
   const AS0=AS;AS=s===3?3:0;o+=[[60,90],[110,88],[250,90],[300,88]].map(([x,y],i)=>house(x,y,{w:26,h:18,d:12,rh:11,roof:'#3a3040',wall:'#5a5060',side:'#463e4c',lit:i%2===0})).join('');AS=AS0;
   o+=`<rect y="90" width="360" height="10" fill="#2a2a30"/><path d="M168 94l4-20h12l4 20z" fill="#14141c"/><circle cx="178" cy="70" r="6" fill="#14141c"/><path d="M171 72q7-12 14 0" fill="#0a0a10"/>`;return o},
 yol:(ic,s)=>{let o=shSky(SH_GOK[s],'yol')+shHills(60,'#8aa0a8',16)+shHills(80,SH_YER[s][1],12)+`<path d="M180 100C170 92 220 86 200 80S150 74 170 70" stroke="#c8b08a" stroke-width="10" fill="none"/>`;
   o+=tree(40,88,1.1,1)+tree(70,92,.9)+tree(300,90,1.2,1)+tree(330,94,1)+tree(250,82,.7,1);
   if(ic==='stone-bridge')o+=`<path d="M0 92C80 88 140 96 200 92S300 88 360 94V100H0Z" fill="#5a8ab0"/><path d="M140 92v-8q30-18 60 0v8h-8v-4q-22-12-44 0v4z" fill="#9c978c" stroke="#5a564e" stroke-width=".8"/><path d="M136 84h72" stroke="#7c776d" stroke-width="2"/>`;
   else    if(ic==='bandit')o+=person(150,94,'#3a3028')+person(162,96,'#2a2a2a')+person(236,94,'#3a3028')+crate(206,92)+`<path d="M196 92h24l-3-10h-18z" fill="#a8885a" stroke="#5a3a1c" stroke-width=".8"/>`;
   else if(ic==='laurel-crown')o+=`<path d="M110 90h140" stroke="#8a5530" stroke-width="2"/>`+flagPole(110,90,30,'#a5452c')+flagPole(250,90,30,'#3c5f86')+person(160,92,'#a5452c')+person(200,92,'#3c5f86');
   else o+=`<g transform="translate(196 92)"><ellipse cx="0" cy="-7" rx="9" ry="4" fill="#6a4a2a"/><path d="M-6-5v7M5-5v7" stroke="#5a3a1c" stroke-width="2"/><path d="M8-9l5-6" stroke="#6a4a2a" stroke-width="3"/>${person(0,-8,'#55606a')}<path d="M3-16v-10" stroke="#3a2a1a" stroke-width="1"/></g>`;
   return o},
 zafer:(ic,s)=>{const kc=KING[myK()]?KC(myK()):'#a5452c';let o=shSky(SH_GOK[s],'zafer')+shHills(70,'#8aa0a8',12)+shHills(84,SH_YER[s][1],8);
   o+=`<rect x="128" y="52" width="104" height="34" fill="#9c978c"/><rect x="128" y="52" width="104" height="34" fill="url(#pt-brick)"/>`;for(let i=0;i<9;i++)o+=`<rect x="${129+i*11.6}" y="47" width="7" height="6" fill="#9c978c" stroke="#5a564e" stroke-width=".6"/>`;
   o+=`<path d="M170 86v-18a10 10 0 0 1 20 0v18z" fill="#3a2414"/>`+tower(128,86,12,52,{roof:ROOFS.slate,flag:kc})+tower(232,86,12,52,{roof:ROOFS.slate,flag:kc})+tower(180,54,9,26,{roof:kc,flag:kc});
   o+=[150,210].map(x=>`<path d="M${x-7} 56h14v22l-7-5-7 5z" fill="${kc}" stroke="#e0ad48" stroke-width=".8"/>`).join('');
   o+=tree(40,92,1.1,1)+tree(80,96,.9)+tree(310,94,1.1,1);for(let i=0;i<11;i++)o+=person(110+i*14,98-(i%3),['#3c5f86','#7a3a2a','#2a5a3a','#6a3a6a','#8a6a2a'][i%5]);return o},
 /* tur raporu mevsim şeridi: Blackwater nehir kıyısı; mevsime göre tarla, ağaç, gök; savaşta uzak ordugâh */
 mevsim:(ic,s)=>{const kc=G&&KING[myK()]?KC(myK()):'#3f6fb0';let o=shSky(SH_GOK[s],'mevsim');
   if(s===1)o+='<circle cx="320" cy="44" r="9" fill="#fff0b0"/><circle cx="320" cy="44" r="16" fill="#fff0b0" opacity=".25"/>';
   if(s===2)o+='<circle cx="40" cy="58" r="10" fill="#f6b860" opacity=".8"/>';
   if(s===0)o+=[[90,40],[104,44],[250,38]].map(([x,y])=>`<path d="M${x} ${y}l4 3 4-3" stroke="#3a3a3a" stroke-width="1" fill="none"/>`).join('');
   o+=shHills(66,'#8aa0a8',12);
   if(G&&atWarAny(myK()))o+=`<path d="M300 58l5-7 5 7zM312 59l5-7 5 7z" fill="#e8dcc0" stroke="#7a6a50" stroke-width=".6"/><path d="M286 56q-4-8 2-14q-6-6 0-12" stroke="#4a4040" stroke-width="3" fill="none" opacity=".45"/>`;
   o+=shHills(78,SH_YER[s][1],8);
   const fc=[['#8ab04a','#6e9a3a'],['#d8b850','#c8a040'],['#b08a4a','#9a7a40'],['#eef1f3','#dde3e8']][s];
   for(let i=0;i<6;i++)o+=`<path d="M${200+i*26} 100L${236+i*18} 80" stroke="${fc[i%2]}" stroke-width="9" opacity=".8"/>`;
   if(s===2)o+=[[250,92],[280,96],[310,90]].map(([x,y])=>`<path d="M${x-7} ${y}a7 9 0 0 1 14 0z" fill="#d8b050" stroke="#8a6a2a" stroke-width=".7"/>`).join('');
   o+=`<path d="M0 94C40 90 70 98 110 94S170 88 200 92C214 95 222 98 228 100H0Z" fill="${s===3?'#c8dce8':'#5a8ab0'}"/><path d="M10 97q20-3 40 0M80 98q20-3 40 0" stroke="#fff" stroke-width=".8" opacity=".5" fill="none"/>`;
   o+=`<path d="M118 96q14-10 28 0" stroke="#7a6a5a" stroke-width="4" fill="none"/>`;
   o+=tower(160,84,8,34,{roof:ROOFS.slate,flag:kc})+house(60,84,{w:20,h:13,d:10,rh:9,roof:ROOFS.red,tf:1,chim:s===3?1:0,lit:s===3})+house(90,82,{w:18,h:12,d:10,rh:9,roof:ROOFS.brown,lit:s===3})+house(186,84,{w:18,h:12,d:10,rh:9,roof:ROOFS.thatch,tex:'pt-thatch'});
   o+=tree(20,86,.8)+tree(225,82,.8)+tree(340,86,.9,1);
   if(s===0)o+=[[20,70],[225,66]].map(([x,y])=>`<circle cx="${x-3}" cy="${y}" r="2.2" fill="#f4c0d0"/><circle cx="${x+3}" cy="${y+2}" r="2" fill="#f8d4e0"/><circle cx="${x}" cy="${y-3}" r="1.8" fill="#f4c0d0"/>`).join('');
   if(s===2)for(let i=0;i<8;i++)o+=`<rect x="${(i*47)%360}" y="${52+(i*19)%30}" width="2.6" height="1.8" fill="${i%2?'#c8782a':'#a8562a'}" transform="rotate(${i*40} ${(i*47)%360} ${52+(i*19)%30})"/>`;
   if(s===3)for(let i=0;i<26;i++)o+=`<circle cx="${(i*41)%360}" cy="${32+(i*23)%64}" r="${i%3?.9:1.3}" fill="#fff" opacity=".85"/>`;
   return o},
 /* ---------- panel şeritleri: verilere bağlı ---------- */
 sehirgor:(ic,s,op)=>{const c=op.c,mine=c.lord==='p',kc=KC(mine?myK():c.k),t=c.terr,pop=c.id===0?popTot():c.pop,wl=c.id===0?G.pc.walls:c.walls;
   let o=shSky(SH_GOK[s],'sg');
   if(t==='dag')o+=`<path d="M0 80L50 38L90 62L140 30L200 70L250 40L300 66L360 44V100H0Z" fill="#8a857a"/><path d="M140 30L152 42L140 40L130 44z" fill="#f4f7f9"/><path d="M50 38L60 48L50 47L42 50z" fill="#f4f7f9"/>`;
   else if(t==='tepe')o+=shHills(70,'#a8a070',18)+shHills(80,'#9a9460',12);
   else o+=shHills(66,'#8aa0a8',10);
   const yer={ova:'#8ab04a',orman:'#5f8a4a',tepe:'#a8a070',dag:'#8a8a70',bozkir:'#c8b070',kiyi:'#a9b862'}[t]||'#8ab04a';
   o+=`<rect y="82" width="360" height="18" fill="${s===3?'#e6eaee':yer}"/>`;
   if(t==='kiyi')o+=`<path d="M0 72H110C100 80 96 90 104 100H0Z" fill="#4a7aa8"/><path d="M20 80q10-3 20 0M50 88q10-3 20 0" stroke="#fff" stroke-width=".8" opacity=".5" fill="none"/><path d="M40 80h18l-3 5h-12z" fill="#6a4a2a"/><path d="M49 80v-12l8 10z" fill="#efe6d2"/>`;
   if(t==='orman')for(let i=0;i<9;i++)o+=tree(i<5?10+i*22:250+(i-5)*28,82+(i%2)*4,.8,1);
   if(t==='bozkir')for(let i=0;i<7;i++)o+=`<path d="M${20+i*50} 90q3-6 6 0q3-5 6 0" stroke="#7a7040" stroke-width="1.2" fill="none"/>`;
   const n=Math.max(3,Math.min(9,Math.round(pop/180))),x0=180-(n-1)*13;
   for(let i=0;i<n;i++)o+=house(x0+i*26,83+(i%2)*2,{w:20,h:12+(i%3)*3,d:10,rh:9,roof:[ROOFS.red,ROOFS.brown,ROOFS.slate,ROOFS.thatch][i%4],tf:i%2,lit:s===3});
   o+=tower(180,80,c.cap?10:7,c.cap?46:32,{roof:ROOFS.slate,flag:kc});
   if(wl>0){const wy=96-wl*1.5;o+=`<rect x="${x0-24}" y="${wy}" width="${n*26+22}" height="${100-wy}" fill="#9c978c"/><rect x="${x0-24}" y="${wy}" width="${n*26+22}" height="${100-wy}" fill="url(#pt-brick)"/>`;
     for(let i=0;i<(n*26+22)/8;i++)o+=`<rect x="${x0-24+i*8}" y="${wy-3}" width="5" height="3" fill="#9c978c"/>`;o+=tower(x0-26,96,6,18+wl*2,{cren:1})+tower(x0+n*26,96,6,18+wl*2,{cren:1})}
   return o},
 pazar:(ic,s)=>{let o=shSky(SH_GOK[s],'pz')+shHills(70,'#9aa6a8',8)+house(40,80,{w:24,h:16,roof:ROOFS.red,tf:1})+house(320,80,{w:24,h:16,roof:ROOFS.brown})+`<rect y="80" width="360" height="20" fill="#b8a888"/>`;
   const aw=['#a5452c','#3c5f86','#d8a040','#4b6a3a','#6a3a6a'];
   for(let i=0;i<5;i++){const x=80+i*50;o+=`<path d="M${x-18} 94v-14h36v14" fill="#c8a060" stroke="#5a3a1c" stroke-width=".8"/><path d="M${x-22} 80h44l-4-9h-36z" fill="${aw[i]}"/><path d="M${x-22} 80h44" stroke="#fff6" stroke-width="2" stroke-dasharray="4 4"/><path d="M${x-20} 94v-22M${x+20} 94v-22" stroke="#5a3a1c" stroke-width="1.2"/>`+(i%2?barrel(x-8,94)+crate(x+8,94,6):crate(x-6,94,6)+`<circle cx="${x+8}" cy="90" r="3" fill="#d8a040"/>`)}
   for(let i=0;i<7;i++)o+=person(70+i*38+(i%2)*6,99,['#3c5f86','#7a3a2a','#2a5a3a','#6a3a6a','#8a6a2a'][i%5]);return o},
 ordu:(ic,s)=>{const kc=KING[myK()]?KC(myK()):'#a5452c',a=G.army.u,tot=Object.values(a).reduce((x,y)=>x+y,0);let o=shSky(SH_GOK[s],'od')+shHills(68,'#8aa0a8',10)+shHills(82,SH_YER[s][1],6);
   [[40,84],[320,86]].forEach(([x,y])=>{o+=`<path d="M${x-16} ${y}L${x} ${y-20}L${x+16} ${y}Z" fill="#e8dcc0" stroke="#7a6a50" stroke-width="1"/><path d="M${x} ${y}L${x} ${y-20}L${x-4} ${y}z" fill="#3a2a1a" opacity=".7"/>`});
   o+=flagPole(180,74,30,kc);
   /* her 10 asker bir figür; sıralar: kalkanlı, mızrakçı, okçu, atlı */
   const col={H:'#55606a',M:'#6a5a3a',O:'#3a5a3a',A:'#7a3a2a'};let k=0;const N=Math.min(28,Math.round(tot/10));
   for(const t of ['H','M','O','A'])for(let i=0;i<Math.round((a[t]||0)/10)&&k<N;i++,k++){const x=88+(k%14)*14,y=90+Math.floor(k/14)*9;
     const f=t==='A'?`<ellipse cx="0" cy="-2" rx="4.5" ry="2.2" fill="#6a4a2a"/><path d="M-3 -1v3M3 -1v3" stroke="#4a3a2a" stroke-width=".9"/>`+person(0,-2,col[t]):person(0,0,col[t])+(t==='M'?`<path d="M2 0v-14" stroke="#5a4a3a" stroke-width=".8"/>`:t==='H'?`<rect x="-3.6" y="-6" width="2.6" height="4" rx="1" fill="${kc}"/>`:t==='O'?`<path d="M2.5 -9a5 5 0 0 1 0 7" stroke="#5a3a1c" stroke-width=".7" fill="none"/>`:'');
     o+=`<g transform="translate(${x} ${y}) scale(1.35)">${f}</g>`}
   if(!N)o+=`<circle cx="180" cy="94" r="4" fill="#5a5a5a"/>`;return o},
 halk:(ic,s)=>{const p=G.pc.pop,tot=Object.values(p).reduce((x,y)=>x+y,0)||1,col={koylu:'#7a5a3a',zanaat:'#3c5f86',tuccar:'#2a6a3a',din:'#e8e0d0',soylu:'#6a3a6a'};
   let o=shSky(SH_GOK[s],'hk')+shHills(68,'#9aa6a8',8);[[30,82,ROOFS.red],[70,80,ROOFS.thatch],[290,80,ROOFS.brown],[330,82,ROOFS.slate]].forEach(([x,y,r])=>o+=house(x,y,{w:22,h:14,roof:r,tf:1,lit:s===3}));
   o+=`<rect y="80" width="360" height="20" fill="#b8a888"/><ellipse cx="180" cy="90" rx="16" ry="4" fill="#8a8a8a"/><path d="M168 90v-6h24v6" fill="#9c978c"/><path d="M180 84v-8" stroke="#5a5a5a" stroke-width="2"/><path d="M174 78q6-6 12 0" stroke="#7ab0d0" stroke-width="2" fill="none"/>`;
   const F=[];for(const k in col)for(let i=0;i<Math.round(p[k]/tot*28);i++)F.push(col[k]);
   F.forEach((c,i)=>{const x=100+(i*37)%160+(i%2?6:0),y=88+(i*13)%12;o+=person(x+(x>168&&x<192?30:0),y,c)});return o},
 hane:(ic,s)=>{const P=G.P;let o=SAHNE.saray('book-cover',s).split('<path d="M172 82V48h16v34"')[0];
   o+=`<path d="M60 70h240v-6H60z" fill="#8a5a2c"/>`;const fam=[[P.name,1,'#8a2a2a',1]];if(P.spouse)fam.push([P.spouse.name,1,'#3c5f86',0]);(P.kids||[]).forEach(k=>fam.push([k.name,k.age<16?.75:1,'#2a5a3a',0]));
   const x0=180-(fam.length-1)*20;fam.forEach(([n,sc,c,lord],i)=>{const x=x0+i*40;o+=`<g transform="translate(${x} 98) scale(${2.3*sc})">${person(0,0,c)}${lord?'<path d="M-2 -11.5l1-2 1 1.2 1-1.2 1 2z" fill="#e0ad48"/>':''}</g>`});return o},
 ordugah:(ic,s)=>{let o=shSky(SH_GOK[s],'ordugah')+shHills(66,'#8aa0a8',12)+shHills(82,SH_YER[s][1],8);
   const kc=KING[myK()]?KC(myK()):'#a5452c';
   [[90,90,'#e8dcc0'],[150,86,'#d8ccb0'],[220,90,'#e8dcc0'],[280,88,'#d8ccb0']].forEach(([x,y,c])=>{o+=`<path d="M${x-18} ${y}L${x} ${y-24}L${x+18} ${y}Z" fill="${c}" stroke="#7a6a50" stroke-width="1"/><path d="M${x} ${y}L${x} ${y-24}L${x-5} ${y}z" fill="#3a2a1a" opacity=".7"/>`});
   o+=flagPole(185,92,40,kc)+`<circle cx="45" cy="92" r="5" fill="url(#g-fire)"/>`+person(36,96,'#55606a')+person(58,96,'#55606a')+tree(330,94,1,1);return o}
};
/* kutlama süsü: üstte flama dizisi ve saçılan yapraklar (hareketsiz) */
const shKutla=()=>{const kc=KING[myK()]?KC(myK()):'#a5452c',C=[kc,'#e0ad48','#f4ecd8'];let o='<path d="M0 30Q90 50 180 30T360 30" stroke="#5a3a1c" stroke-width="1" fill="none"/>';
  for(let i=0;i<12;i++){const x=15+i*30,y=30+10*Math.sin(Math.PI*(x%180)/180);o+=`<path d="M${x-4.5} ${y}h9l-4.5 8z" fill="${C[i%3]}" stroke="#0003" stroke-width=".5"/>`}
  for(let i=0;i<16;i++){const x=(i*53)%355,y=48+(i*29)%38;o+=`<rect x="${x}" y="${y}" width="3" height="2" fill="${C[i%3]}" transform="rotate(${(i*47)%90} ${x} ${y})" opacity=".9"/>`}return o};
function evScene(icon,op={}){const k=op.tur||SAHNE_TUR[icon]||'kent';if(!G&&!op.bas)return'';try{artDefsOnce();const s=G?seasonOf(G.turn):0,AS0=AS;AS=s;const o=SAHNE[k](icon,s,op)+(op.kutla?shKutla():'');AS=AS0;
  return`<svg class="evscene${op.cls?' '+op.cls:''}" viewBox="0 0 360 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${o}</svg>`}catch(e){return''}}
