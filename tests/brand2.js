const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('file:///home/claude/dist/index.html#brands');const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.$eval('[data-act="setbrand"][data-v="man"]',e=>e.click());await w(200);await p.screenshot({path:'man.png'});
await p.$eval('#tabs [data-tab="diag"]',e=>e.click());await w(100);await p.$eval('[data-act="dcat"][data-v="cooling"]',e=>e.click());await w(100);await p.$eval('[data-act="sym"][data-v="co-overheat-load"]',e=>e.click());await w(200);
console.log('MAN note:',await p.$$eval('.res p.small',e=>e.map(x=>x.textContent).filter(t=>t.startsWith('MAN')).slice(0,2)));
console.log('models in select:',await p.$$eval('#dmodel option',e=>e.length));console.log('errors',errs);await b.close();})();
