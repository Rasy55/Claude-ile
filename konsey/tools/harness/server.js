// Taç ve Gölge oyun kumandası (insan gibi oynayan test ajanları için): node server.js PORT [mobile]
// Uçlar: /look, /press?i=N[&wait=ms], /type?i=N&v=metin, /wait?ms=, /shot?name=&full=1, /errors
// Profil ve görüntüler konsey/out/ altına düşer (git'e girmez). GAME=/yol/oyun.html ile başka bir derleme açılır.
const {chromium}=require('playwright');const http=require('http');const url=require('url');const path=require('path'),fs=require('fs');
const PORT=+process.argv[2]||8901,MOB=process.argv[3]==='mobile';
const OUT=path.resolve(__dirname,'..','..','out');const SH=path.join(OUT,'oyun_'+PORT)+path.sep;fs.mkdirSync(SH,{recursive:true});
const GAME='file://'+path.resolve(process.env.GAME||path.join(__dirname,'..','..','index.html'));
(async()=>{const b=await chromium.launchPersistentContext(path.join(OUT,'profil_'+PORT),MOB?{viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true}:{viewport:{width:1366,height:860}});
 const p=b.pages()[0]||await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.route(/fonts\./,r=>r.abort());
 await p.goto(GAME);
 const look=async()=>p.evaluate(()=>{const $=id=>document.getElementById(id);
   const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};
   const T=e=>e?e.innerText.replace(/\n{3,}/g,'\n\n').trim():'';
   const giris=$('giris')&&$('giris').classList.contains('on'),dOpen=$('dlgOv')&&$('dlgOv').classList.contains('on');
   const kok=dOpen?$('dlgIc'):giris?($('gIc')||$('girisIc')):document;
   const els=[...kok.querySelectorAll('button,[role=button],input,summary,#masa .koltuk')].filter(vis);
   window.__els=els;
   const items=els.map((e,i)=>{let t=(e.getAttribute('aria-label')||e.innerText||e.title||e.value||'').replace(/\s+/g,' ').trim().slice(0,100);
     if(e.classList.contains('koltuk'))t='[portre] '+(e.getAttribute('aria-label')||e.dataset.kisi||'');
     if(e.tagName==='INPUT')t='[yazı alanı: '+(e.closest('label')?.innerText||'').replace(/\s+/g,' ').trim()+' = '+e.value+']';
     return `${i}: ${t}${e.disabled?' (pasif)':''}`});
   const haber=$('akisHaber');
   return{giris:giris?T($('gIc')||$('girisIc')).slice(0,2500):undefined,
     pencere:dOpen?T($('dlgIc')).slice(0,3000):undefined,
     ust:T($('ust')).replace(/\n/g,' · ').slice(0,400),
     masa:dOpen||giris?undefined:T($('ozet')).replace(/\n/g,' · ').slice(0,400),
     sekme:dOpen||giris?undefined:[...document.querySelectorAll('#sekme button')].map(x=>(x.classList.contains('on')?'*':'')+x.innerText).join(' | '),
     pano:dOpen||giris?undefined:T($('pano')).slice(0,5000),
     bildirim:[T($('toast')),haber&&haber.classList.contains('on')?T(haber):''].filter(Boolean).join(' / ')||undefined,
     kontroller:items}});
 const srv=http.createServer(async(q,r)=>{const u=url.parse(q.url,true),a=u.query;let out;
  try{if(u.pathname==='/look')out=await look();
   else if(u.pathname==='/press'){const ok=await p.evaluate(i=>{const e=window.__els&&window.__els[i];if(!e)return false;e.scrollIntoView({block:'center'});e.click();return true},+a.i);
     await p.waitForTimeout(+a.wait||600);out=ok?await look():{error:'böyle bir kontrol yok; önce /look çağır'}}
   else if(u.pathname==='/type'){await p.evaluate(([i,v])=>{const e=window.__els[i];e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},[+a.i,a.v||'']);out=await look()}
   else if(u.pathname==='/wait'){await p.waitForTimeout(Math.min(30000,+a.ms||2000));out=await look()}
   else if(u.pathname==='/shot'){const f=SH+(a.name||'s'+Date.now())+'.png';await p.screenshot({path:f,fullPage:a.full==='1'});out={file:f}}
   else if(u.pathname==='/errors')out={errors:errs};
   else out={help:'/look, /press?i=N[&wait=ms], /type?i=N&v=metin, /wait?ms=, /shot?name=&full=1, /errors'}}catch(e){out={error:String(e.message||e)}}
  r.setHeader('content-type','application/json; charset=utf-8');r.end(JSON.stringify(out,null,1))});
 srv.listen(PORT,'127.0.0.1',()=>console.log('ready',PORT))})();
