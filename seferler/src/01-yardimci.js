/* =========================================================
   KOMUTANIN YOLU — tarihi sefer oyunu
   Bölümler: 1) Yardımcılar 2) Birlik türleri 3) Sefer verisi
   4) Savaş senaryoları 5) Savaş motoru 6) Çizim 7) Arayüz
   ========================================================= */

/* ---------- 1) Yardımcılar ---------- */
let tohum=1;
function R(){tohum=(tohum*1664525+1013904223)>>>0;return tohum/4294967296}
function hsh(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
const $=id=>document.getElementById(id);
const cl=(v,a,b)=>v<a?a:v>b?b:v;
const dst=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const fmt=n=>Math.max(0,Math.round(n)).toLocaleString('tr-TR');
function goster(id){document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id))}

/* ses: yalnız Web Audio, dosya yok */
let AC=null,sesAcik=true;
function sfx(tur){if(!sesAcik)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;
  const o=AC.createOscillator(),g=AC.createGain();o.connect(g);g.connect(AC.destination);
  if(tur==='boru'){o.type='sawtooth';o.frequency.setValueAtTime(220,t);o.frequency.linearRampToValueAtTime(330,t+.25);o.frequency.setValueAtTime(330,t+.6);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.08,t+.08);g.gain.exponentialRampToValueAtTime(.0001,t+1.1);o.start(t);o.stop(t+1.2)}
  else if(tur==='zafer'){o.type='triangle';[392,494,587,784].forEach((f,i)=>o.frequency.setValueAtTime(f,t+i*.16));g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.0001,t+1);o.start(t);o.stop(t+1)}
  else if(tur==='emir'){o.type='square';o.frequency.setValueAtTime(660,t);g.gain.setValueAtTime(.03,t);g.gain.exponentialRampToValueAtTime(.0001,t+.08);o.start(t);o.stop(t+.09)}
  else if(tur==='yenilgi'){o.type='sine';o.frequency.setValueAtTime(300,t);o.frequency.linearRampToValueAtTime(150,t+.9);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+1);o.start(t);o.stop(t+1)}
}catch(e){}}

