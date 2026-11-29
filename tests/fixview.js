const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));
for(const [lang,q] of [['en','engine cranks slowly in the morning'],['de','Anlasser dreht morgens langsam, Batterie schwach']]){
 const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});
 await p.goto('file:///home/claude/dist/index.html#learn');await p.evaluate(l=>{const s=JSON.parse(localStorage.getItem('mechmaster.v1')||'{}');s.lang=l;localStorage.setItem('mechmaster.v1',JSON.stringify(s))},lang);await p.reload();await w(400);
 await p.$eval('#hsearch',e=>e.click());await w(150);await p.type('#sq',q);await p.$eval('[data-act="dosearch"]',e=>e.click());await w(500);
 console.log(lang,'causes:',await p.$$eval('.res h3',e=>e.map(x=>x.textContent).slice(0,3)));
 console.log(lang,'fix parts:',await p.$$eval('.res details.fix .fxh, .res details.fix b',e=>e.map(x=>x.textContent)));
 const el=await p.$('.res details.fix'); if(el){await el.screenshot({path:`fix-${lang}.png`});} console.log('errors',errs);
}
await b.close();})();
