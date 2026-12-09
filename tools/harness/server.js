// Oyun kumandası: node server.js PORT [mobile]  → http://127.0.0.1:PORT/look
const {chromium}=require('playwright');const http=require('http');const url=require('url');
const PORT=+process.argv[2]||8801,MOB=process.argv[3]==='mobile';const OUT=require('path').join(__dirname,'..','out');const SH=OUT+'/oyun_'+PORT+'/';require('fs').mkdirSync(SH,{recursive:true});
(async()=>{const b=await chromium.launchPersistentContext(OUT+'/profil_'+PORT,MOB?{viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true}:{viewport:{width:1366,height:860}});const p=b.pages()[0]||await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.route(/fonts\./,r=>r.abort());
 await p.goto(require('../lib').GAME);
 const look=async()=>p.evaluate(()=>{const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&!e.closest('[hidden]')};
   const T=e=>e?e.innerText.replace(/\n{3,}/g,'\n\n').trim():'';const dlg=document.getElementById('dlg');const dOpen=dlg&&dlg.classList.contains('show');
   const els=[...document.querySelectorAll('button,[role=button],select,input[type=checkbox],input[type=text]')].filter(vis).filter(e=>!dOpen||dlg.contains(e)).filter(e=>!vis(document.getElementById('startOv'))||document.getElementById('startOv').contains(e));
   window.__els=els;const items=els.map((e,i)=>{let t=(e.getAttribute('aria-label')||e.innerText||e.title||e.value||'').replace(/\s+/g,' ').trim().slice(0,90);
     if(e.tagName==='SELECT')t='[seçim: '+[...e.options].map(o=>(o.selected?'*':'')+o.text).join(' | ')+']';if(e.type==='checkbox')t=(e.checked?'[x] ':'[ ] ')+(e.closest('label,td,tr')?.innerText||e.dataset.g||'').replace(/\s+/g,' ').trim().slice(0,40);
     return `${i}: ${t}${e.disabled?' (pasif)':''}`});
   const st=document.getElementById('startOv');
   return{start:vis(st)?T(st).slice(0,1500):undefined,dialog:dOpen?{title:T(document.getElementById('dlgT')),text:T(document.getElementById('dlgB')).slice(0,2500)}:undefined,
     top:[T(document.getElementById('date')),T(document.getElementById('res'))].join(' · ').replace(/\n/g,' ').slice(0,500),turnReport:vis(document.getElementById('turnRep'))?T(document.getElementById('turnRep')).slice(0,1500):undefined,
     cityInfo:T(document.getElementById('vinfo')).slice(0,300),advisorAndTasks:dOpen?undefined:T(document.querySelector('.adv')).slice(0,2500),pane:dOpen?undefined:T(document.getElementById('pane')).slice(0,5000),
     battle:vis(document.querySelector('.scene'))?T(document.querySelector('.scene')?.closest('section,div')).slice(0,1500):undefined,controls:items}});
 const srv=http.createServer(async(q,r)=>{const u=url.parse(q.url,true),a=u.query;let out;
  try{if(u.pathname==='/look')out=await look();
   else if(u.pathname==='/press'){const i=+a.i;const ok=await p.evaluate(i=>{const e=window.__els&&window.__els[i];if(!e)return false;e.scrollIntoView({block:'center'});if(e.tagName==='SELECT')return'select';if(typeof e.click==='function')e.click();else e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));return true},i);
     if(ok==='select'){await p.evaluate(([i,v])=>{const e=window.__els[i];const o=[...e.options].find(o=>o.text.includes(v)||o.value===v);if(o){e.value=o.value;e.dispatchEvent(new Event('change',{bubbles:true}))}},[i,a.v||'']);}
     await p.waitForTimeout(+a.wait||700);out=ok?await look():{error:'böyle bir kontrol yok; önce /look çağır'}}
   else if(u.pathname==='/type'){await p.evaluate(([i,v])=>{const e=window.__els[i];e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},[+a.i,a.v||'']);out=await look()}
   else if(u.pathname==='/wait'){await p.waitForTimeout(Math.min(15000,+a.ms||2000));out=await look()}
   else if(u.pathname==='/shot'){const f=SH+(a.name||'s'+Date.now())+'.png';await p.screenshot({path:f,fullPage:a.full==='1'});out={file:f}}
   else if(u.pathname==='/errors')out={errors:errs};
   else out={help:'/look, /press?i=N[&v=seçenek][&wait=ms], /type?i=N&v=metin, /wait?ms=, /shot?name=&full=1, /errors'};}catch(e){out={error:String(e.message||e)}}
  r.setHeader('content-type','application/json; charset=utf-8');r.end(JSON.stringify(out,null,1))});
 srv.listen(PORT,'127.0.0.1',()=>console.log('ready',PORT))})();
