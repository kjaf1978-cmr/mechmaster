// Vehicle energy and gearbox settings: causes that do not apply are hidden (EN/FR/DE, no English left, no errors).
const puppeteer=require('puppeteer-core');const fs=require('fs');
const UI=fs.readFileSync('/home/claude/src/i18n/ui.txt','utf8').split('\n').filter(l=>l&&!l.startsWith('#')&&!l.startsWith('~')).map(l=>l.split(' || ').map(x=>x.trim()));
const ENSL={fr:new Set(UI.filter(x=>x[1]!==x[0]).map(x=>x[0])),de:new Set(UI.filter(x=>x[2]!==x[0]).map(x=>x[0]))};
global.window=global;require('/home/claude/dist/data.js');const CN=Object.fromEntries(APPDATA.diag.causes.map(c=>[c.id,c.n]));
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;
for(const code of ['en','fr','de']){const p=await b.newPage();await p.setViewport({width:390,height:844,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.evaluateOnNewDocument(c=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('mechmaster.v1',JSON.stringify({lang:c}));sessionStorage.setItem('seeded','1');}},code);
 await p.goto('file:///home/claude/dist/index.html#diag');await w(300);const c=async s=>{await p.$eval(s,e=>e.click());await w(120);};await c('#tabs [data-tab="diag"]');
 const ids=async()=>p.evaluate(()=>MMT.rank());
 const set=async(k,v)=>{await p.select(`[data-pick="${k}"]`,v);await w(150);};
 if(!(await p.$('[data-act="dcat"][data-v="start"].on'))) await c('[data-act="dcat"][data-v="start"]');await c('[data-act="sym"][data-v="st-hardcold"]');
 await set('fuel','petrol');await set('gear','automatic');const pet=await ids();
 await set('fuel','diesel');await set('gear','manual');const dsl=await ids();
 await c('[data-act="dclear"]');await c('[data-act="dcat"][data-v="clutch"]');const clutchManual=await p.$$eval('[data-act="sym"]',e=>e.length);
 await set('gear','automatic');const clutchAuto=await p.$$eval('[data-act="sym"]',e=>e.length);
 const left=code==='en'?[]:(await p.evaluate(()=>{const o=[];const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){const t=n.textContent.trim();if(t)o.push(t);}return o;})).filter(t=>ENSL[code].has(t));
 await p.screenshot({path:`fit-${code}.png`});
 const ok=!errs.length&&!left.length&&!pet.includes('glowplugs')&&dsl.includes('glowplugs')&&clutchAuto<clutchManual;
 if(!ok)bad++;console.log(code,ok?'OK':'FAIL',{pet:pet.slice(0,4),dsl:dsl.slice(0,4),clutchManual,clutchAuto,left,errs});}
await b.close();process.exit(bad?1:0);})();
