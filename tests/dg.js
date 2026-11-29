const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setContent(`<html><head><style>:root{--dg-ink:#14161a;--dg-fill:#f2f4f7;--dg-fill2:#dbe6f8;--dg-metal:#c4cad3;--dg-acc:#1d56b8;--dg-warn:#c8102e;--dg-blue:#1d56b8;--dg-good:#11713f;--dg-muted:#5a616b}body{margin:0}svg{width:900px;display:block}</style></head><body><div id=o></div></body></html>`);
await p.addScriptTag({path:'/home/claude/src/diagrams.js'});await p.addScriptTag({path:'/home/claude/src/diagrams2.js'});
for(const id of ['four-stroke','engine-parts','brakes','clutch','differential','common-rail','air-brakes']){await p.evaluate(i=>{document.getElementById('o').innerHTML=DG[i];},id);const el=await p.$('svg');await el.screenshot({path:`dg-${id}.png`});}
console.log('errors',errs);await b.close();})();
