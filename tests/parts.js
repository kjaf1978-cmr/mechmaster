// Parts & catalogues: view in EN/FR/DE, brand-specific links first, links in diagnosis and PDF report.
const puppeteer=require('puppeteer-core');const fs=require('fs');
const UI=fs.readFileSync('/home/claude/src/i18n/ui.txt','utf8').split('\n').filter(l=>l&&!l.startsWith('#')&&!l.startsWith('~')).map(l=>l.split(' || ').map(x=>x.trim()));
const ENSL={fr:new Set(UI.filter(x=>x[1]!==x[0]).map(x=>x[0])),de:new Set(UI.filter(x=>x[2]!==x[0]).map(x=>x[0]))};
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;
for(const code of ['en','fr','de']){const p=await b.newPage();await p.setViewport({width:390,height:844,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.evaluateOnNewDocument(c=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('mechmaster.v1',JSON.stringify({lang:c,brand:'sinotruk'}));sessionStorage.setItem('seeded','1');}},code);
 await p.goto('file:///home/claude/dist/index.html#brands');await w(300);const c=async s=>{await p.$eval(s,e=>e.click());await w(150);};
 await c('#tabs [data-tab="brands"]');await c('[data-act="parts"]');
 const links=await p.$$eval('a.item',e=>e.map(x=>x.href));const first=links[0]||'';
 const left=code==='en'?[]:(await p.evaluate(()=>{const o=[];const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){const t=n.textContent.trim();if(t)o.push(t);}return o;})).filter(t=>ENSL[code].has(t));
 await p.screenshot({path:`parts-${code}.png`});
 await c('[data-act="back"]');await c('#tabs [data-tab="diag"]');await c('[data-act="dcat"][data-v="truck"]');await c('[data-act="sym"]');
 const row=await p.$$eval('.linkrow a',e=>e.map(x=>x.href).filter(h=>/ebay|alibaba|google/.test(h)));
 await c('[data-act="report"]');const rep=await p.$eval('.report',e=>e.innerText);
 const ok=!errs.length&&!left.length&&links.length>=20&&/alibaba|made-in-china/.test(first)&&row.some(h=>/alibaba/.test(h))&&/alibaba\.com|made-in-china/.test(rep);
 if(!ok)bad++;console.log(code,ok?'OK':'FAIL',{n:links.length,first,row:row.length,left,errs});}
await b.close();process.exit(bad?1:0);})();
