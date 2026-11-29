const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));
for(const lang of ['en','fr']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('file:///home/claude/dist/index.html#learn');
await p.evaluate(l=>{const s=JSON.parse(localStorage.getItem('mechmaster.v1')||'{}');s.lang=l;localStorage.setItem('mechmaster.v1',JSON.stringify(s))},lang);await p.reload();await w(500);await p.$eval(`[data-tab="diag"]`,e=>e.click());await w(400);
await p.type('#obd','P0087');await w(300);
console.log(lang,'linked causes:',await p.$$eval('#obdres details.obdc>summary',e=>e.map(x=>x.textContent)));
await p.$eval('#obdres details.obdc',e=>{e.open=true;e.querySelector('details.fix').open=true});await w(100);
const el=await p.$('#obdres .card');await el.screenshot({path:`obd-${lang}.png`});console.log('errors',errs);}
await b.close();})();
