// Statistics pre-selection in the app: EN/FR/DE, explanation, learning from confirmed cases, cached online stats.
const puppeteer=require('puppeteer-core');const fs=require('fs');
const UI=fs.readFileSync('/home/claude/src/i18n/ui.txt','utf8').split('\n').filter(l=>l&&!l.startsWith('#')&&!l.startsWith('~')).map(l=>l.split(' || ').map(x=>x.trim()));
const ENSL={fr:new Set(UI.filter(x=>x[1]!==x[0]).map(x=>x[0])),de:new Set(UI.filter(x=>x[2]!==x[0]).map(x=>x[0]))};
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});let bad=0;const w=ms=>new Promise(r=>setTimeout(r,ms));
for(const code of ['en','fr','de']){
 const p=await b.newPage();await p.setViewport({width:390,height:844,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.evaluateOnNewDocument(c=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('mechmaster.v1',JSON.stringify({lang:c}));sessionStorage.setItem('seeded','1');}},code);
 await p.goto('file:///home/claude/dist/index.html#learn');await w(300);
 const c=async s=>{await p.$eval(s,e=>e.click());await w(150);};
 const left=async()=>code==='en'?[]:(await p.evaluate(()=>{const o=[];const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(n.parentElement.closest('svg,script,style'))continue;const t=n.textContent.trim();if(t)o.push(t);}return o;})).filter(t=>ENSL[code].has(t));
 const rec=await p.$$eval('[data-act="lesson"]',e=>e.length);await p.screenshot({path:`stats-${code}-learn.png`});
 await c('#tabs [data-tab="diag"]');
 const on=await p.$$eval('[data-act="dcat"].on',e=>e.map(x=>x.dataset.v));const order=await p.$$eval('[data-act="dcat"]',e=>e.map(x=>x.dataset.v).slice(0,4));
 const symN=await p.$$eval('[data-act="sym"]',e=>e.length);
 await p.$eval('details summary',e=>e.click()).catch(()=>{});await p.evaluate(()=>document.querySelectorAll('.card details').forEach(d=>d.open=true));await w(100);
 const L1=await left();await p.screenshot({path:`stats-${code}-diag.png`,fullPage:true});
 // change context: truck brand -> tyres first
 await p.select('[data-pick="brand"]','man');await w(200);const tr=await p.$$eval('[data-act="dcat"].on',e=>e.map(x=>x.dataset.v));
 await p.select('[data-pick="brand"]','toyota');await w(150);await p.select('[data-pick="road"]','dirt');await w(150);
 // pick a symptom, save, confirm
 await c('[data-act="sym"]');const r1=await p.$$eval('.res h3',e=>e.map(x=>x.textContent).slice(0,3));await c('[data-act="dsave"]');
 await c('#tabs [data-tab="progress"]');const L2=await left();await c('[data-act="confirm"]');
 const learnt=await p.evaluate(()=>JSON.parse(localStorage.getItem('mechmaster.v1')).cases.filter(k=>k.ok).length);
 await p.screenshot({path:`stats-${code}-progress.png`,fullPage:true});
 // simulate stats downloaded online (newer version) and check it is used
 await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(APPDATA.stats));s.version='2099.01.01';s.sys.car.w.tyre=500;localStorage.setItem('mechmaster.stats',JSON.stringify({s,at:'2099-01-01'}));});
 await p.reload();await w(300);await c('#tabs [data-tab="diag"]');const on2=await p.$$eval('[data-act="dcat"].on',e=>e.map(x=>x.dataset.v));
 await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(APPDATA.stats));s.version='2099.01.02';s.sys.car.w.tyre=-1;localStorage.setItem('mechmaster.stats',JSON.stringify({s,at:'x'}));});
 await p.reload();await w(300);await c('#tabs [data-tab="diag"]');const on3=await p.$$eval('[data-act="dcat"].on',e=>e.map(x=>x.dataset.v));
 const ok= on.length===1&&on[0]===order[0]&&symN>3&&tr[0]==='tyre'&&r1.length&&learnt===1&&on2[0]==='tyre'&&on3[0]!=='tyre'&&!L1.length&&!L2.length&&!errs.length&&rec>0;
 console.log(code,ok?'OK':'FAIL',JSON.stringify({pre:on,order,symN,truck:tr,r1,learnt,online:on2,invalid:on3,left:[...L1,...L2],errs,rec}));if(!ok)bad++;}
await b.close();process.exit(bad?1:0);})();
