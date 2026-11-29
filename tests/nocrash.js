// Non-crash test: every screen, lesson, quiz, brand, model list, diagnosis category and fault code in EN, FR and DE.
// Fails on any JavaScript error or any empty main screen.
const puppeteer=require('puppeteer-core');
global.window=global;require('/home/claude/dist/data.js');const A=APPDATA;
const LESSONS=[...A.levels.flatMap(l=>l.lessons),...A.driver.lessons,...A.brands.flatMap(b=>b.level.lessons)].map(l=>l.id);
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;
for(const code of ['en','fr','de']){
 const p=await b.newPage();await p.setViewport({width:390,height:844});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.evaluateOnNewDocument(c=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('mechmaster.v1',JSON.stringify({lang:c}));sessionStorage.setItem('seeded','1');}},code);
 await p.goto('file:///home/claude/dist/index.html#learn');await w(300);
 const act=async(a,v,where)=>{const n0=errs.length;await p.evaluate((a,v)=>{const bt=document.createElement('button');bt.dataset.act=a;if(v!==undefined)bt.dataset.v=v;document.body.appendChild(bt);bt.click();bt.remove();},a,v);await w(15);
   const len=await p.evaluate(()=>(document.querySelector('#main,main')||document.body).innerText.trim().length);
   if(errs.length>n0||len<20){bad++;console.log(code,'FAIL',where||a+' '+v,errs.slice(n0),len);} };
 const tab=async t=>{await p.$eval(`#tabs [data-tab="${t}"]`,e=>e.click());await w(40);};
 let n=0;
 for(const t of ['learn','diag','brands','driver','progress']){await tab(t);n++;} await act('parts',undefined,'parts view');
 for(const id of LESSONS){await act('lesson',id);await act('quiz',id,'quiz '+id);n+=2;}
 for(const br of A.brands){await tab('brands');await act('setbrand',br.id,'brand '+br.id);await act('models',undefined,'models '+br.id);n+=2;}
 await tab('diag');
 for(const br of A.brands){await p.select('[data-pick="brand"]',br.id);await w(20);const ms=await p.$$eval('[data-pick="model"] option',e=>e.map(x=>x.value).filter(Boolean));
   for(const m of ms.slice(0,4)){await p.select('[data-pick="model"]',m);await w(15);n++;}}
 for(const c of A.diag.cats){await act('dcat',c.id,'cat '+c.id);const s=await p.$$eval('[data-act="sym"]',e=>e.map(x=>x.dataset.v));if(s[0]){await act('sym',s[0],'sym '+s[0]);await act('sym',s[0]);}n+=2;}
 for(const o of A.obd){await p.$eval('#obd',(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));},o.c).catch(()=>{});n++;}
 if(errs.length){bad++;console.log(code,'errors',errs.slice(0,3));}
 console.log(code,'screens checked',n,'errors',errs.length);await p.close();}
await b.close();console.log(bad?'NOCRASH FAILED':'NOCRASH OK');process.exit(bad?1:0);})();
