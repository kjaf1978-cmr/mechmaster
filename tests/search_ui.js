const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('file:///home/claude/dist/index.html#learn');const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.screenshot({path:'s0-learn.png'});
await p.$eval('#hsearch',e=>e.click());await w(150);
await p.type('#sq','Ma Hilux fait de la fumée noire et perd de la puissance en côte');
await p.$eval('[data-act="dosearch"]',e=>e.click());await w(400);
console.log('understood:',await p.$$eval('.card.flat .chip',e=>e.map(x=>x.textContent)));
console.log('causes:',await p.$$eval('.res h3',e=>e.map(x=>x.textContent)));
console.log('sections:',await p.$$eval('[data-act="opensec"] .t',e=>e.map(x=>x.textContent).slice(0,4)));
await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:'s1-search.png',fullPage:true});
// brand change via picker
await p.select('[data-pick="brand"]','mitsubishi');await w(200);console.log('brand chip:',await p.$eval('#brandchip',e=>e.textContent),'models:',await p.$$eval('[data-pick="model"] option',e=>e.length));
// open a section
await p.$eval('[data-act="opensec"]',e=>e.click());await w(300);console.log('opened lesson:',await p.$eval('h1',e=>e.textContent));
// refine in diagnose
await p.$eval('#hsearch',e=>e.click());await w(100);await p.$eval('[data-act="todiagprefill"]',e=>e.click()).catch(()=>{});await w(200);console.log('diag selected:',await p.$$eval('.chip.on',e=>e.length));
// diagnose free text + add all
await p.$eval('[data-act="dclear"]',e=>e.click());await w(100);await p.type('#dtext','grinding noise when braking and steering shakes');await w(900);
console.log('diag sugg:',await p.$$eval('[data-act="sym"]',e=>e.map(x=>x.textContent).slice(0,4)));await p.$eval('[data-act="addall"]',e=>e.click());await w(200);console.log('top cause:',await p.$eval('.res h3',e=>e.textContent));
// code
await p.$eval('#hsearch',e=>e.click());await w(100);await p.$eval('[data-act="clearsearch"]',e=>e.click()).catch(()=>{});await p.type('#sq','P0301');await p.$eval('[data-act="dosearch"]',e=>e.click());await w(300);console.log('code:',await p.$$eval('h2',e=>e.map(x=>x.textContent)),await p.$eval('.res h3',e=>e.textContent).catch(()=>'-'));
console.log('errors',errs);await b.close();})();
