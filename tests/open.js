const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/dist/index.html#brands');const w=ms=>new Promise(r=>setTimeout(r,ms));
for(const [br,ids] of [['nissan',['NIS-01','NIS-02','NIS-03']],['man',['MAN-01','MAN-02']]]){for(const id of ids){await p.$eval('#tabs [data-tab="brands"]',e=>e.click());await w(80);await p.$eval(`[data-act="setbrand"][data-v="${br}"]`,e=>e.click());await w(80);await p.$eval(`[data-act="lesson"][data-v="${id}"]`,e=>e.click());await w(150);console.log(id,'→',await p.$eval('h1',e=>e.textContent),'| tables',await p.$$eval('article table',e=>e.length));}}
console.log('errors',errs);await b.close();})();
