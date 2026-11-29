const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const p=await b.newPage();
await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:'dark'}]);await p.setViewport({width:390,height:844,deviceScaleFactor:2});
await p.goto('file:///home/claude/dist/index.html#learn');const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.$eval('[data-act="level"][data-v="3"]',e=>e.click());await w(100);await p.$eval('[data-act="lesson"][data-v="L3-01"]',e=>e.click());await w(500);
await p.$eval('figure',e=>e.scrollIntoView());await w(200);await p.screenshot({path:'dark-clutch.png'});await b.close();})();
