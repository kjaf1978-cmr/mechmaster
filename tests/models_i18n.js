const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));
for(const lang of ['de','fr']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.setViewport({width:390,height:844,deviceScaleFactor:2});
await p.goto('file:///home/claude/dist/index.html#learn');
await p.evaluate(l=>{const s=JSON.parse(localStorage.getItem('mechmaster.v1')||'{}');s.lang=l;s.brand='toyota';localStorage.setItem('mechmaster.v1',JSON.stringify(s))},lang);await p.reload();await w(500);
await p.$eval('#tabs [data-tab="brands"]',e=>e.click());await w(300);await p.$eval('[data-act="models"]',e=>e.click());await w(400);
const first=await p.$('#mlist .card');await first.screenshot({path:`models-${lang}.png`});
await p.type('#msearch','head cracking');await w(300);console.log(lang,'EN search "head cracking":',await p.$$eval('#mlist .card h3',e=>e.map(x=>x.textContent).slice(0,4)));
console.log('errors',errs);}
await b.close();})();
