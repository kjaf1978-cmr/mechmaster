// Printable diagnostic report: EN/FR/DE, no errors, no English left, real PDF via print CSS, saved-case report.
const puppeteer=require('puppeteer-core');const fs=require('fs');
const UI=fs.readFileSync('/home/claude/src/i18n/ui.txt','utf8').split('\n').filter(l=>l&&!l.startsWith('#')&&!l.startsWith('~')).map(l=>l.split(' || ').map(x=>x.trim()));
const ENSL={fr:new Set(UI.filter(x=>x[1]!==x[0]).map(x=>x[0])),de:new Set(UI.filter(x=>x[2]!==x[0]).map(x=>x[0]))};
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;
for(const code of ['en','fr','de']){const p=await b.newPage();await p.setViewport({width:390,height:844,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.evaluateOnNewDocument(c=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('mechmaster.v1',JSON.stringify({lang:c,name:'Jules'}));sessionStorage.setItem('seeded','1');}},code);
 await p.goto('file:///home/claude/dist/index.html#diag');await w(300);await p.$eval('#tabs [data-tab="diag"]',e=>e.click());await w(150);
 const c=async s=>{await p.$eval(s,e=>e.click());await w(120);};
 await p.select('[data-pick="model"]','1');await w(100);
 await c('[data-act="dcat"][data-v="smoke"]');await c('[data-act="sym"][data-v="sm-black"]');await c('[data-act="dcat"][data-v="engine"]');await c('[data-act="sym"][data-v="en-lowpower"]');await c('[data-act="cond"][data-v="load"]');
 await p.$eval('#obd',e=>{e.value='P0087';e.dispatchEvent(new Event('input'));});await w(100);
 await c('[data-act="report"]');
 for(const [k,v] of [['shop','Garage Limbe Auto'],['name','M. Ngando'],['plate','LT 123 AB'],['km','245000']]){await p.$eval(`[data-rp="${k}"]`,(e,v)=>{e.value=v;e.dispatchEvent(new Event('change'));},v);await w(80);}
 const txt=await p.$eval('.report',e=>e.innerText);
 const left=code==='en'?[]:await p.$$eval('.report *',els=>{const o=[];for(const e of els)for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim())o.push(n.textContent.trim());return o;});
 const L=left.filter(t=>ENSL[code].has(t));
 await p.screenshot({path:`report-${code}.png`,fullPage:true});
 await p.emulateMediaType('print');await p.pdf({path:`/home/claude/work/MechMaster-rapport-${code}.pdf`,format:'A4',printBackground:true});await p.emulateMediaType('screen');
 // saved case -> report
 await c('[data-act="back"]');await c('[data-act="dsave"]');await c('#tabs [data-tab="progress"]');await c('[data-act="casereport"]');const t2=await p.$eval('.report',e=>e.innerText).catch(()=>'');
 const ok=!errs.length&&!L.length&&/P0087/.test(txt)&&/LT 123 AB/.test(txt)&&/Hilux/.test(txt)&&/1\./.test(txt)&&/Hilux/.test(t2);
 if(!ok)bad++;console.log(code,ok?'OK':'FAIL',{len:txt.length,left:L.slice(0,5),errs,case:t2.length});}
await b.close();process.exit(bad?1:0);})();
