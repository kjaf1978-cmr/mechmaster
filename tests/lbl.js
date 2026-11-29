const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));
for(const lang of ['fr','de']){const p=await b.newPage();await p.goto('file:///home/claude/dist/index.html#learn');
await p.evaluate(l=>{const s=JSON.parse(localStorage.getItem('mechmaster.v1')||'{}');s.lang=l;localStorage.setItem('mechmaster.v1',JSON.stringify(s))},lang);await p.reload();await w(500);
await p.$eval('[data-tab="diag"]',e=>e.click());await w(300);await p.type('#obd','P0301');await w(400);
console.log(lang,await p.$eval('#obdres .card span.small',e=>e.textContent.slice(0,60)));}
await b.close();})();
