const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));
for(const [lang,lid] of [['de',process.argv[2]],['fr',process.argv[2]]]){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.setViewport({width:900,height:900,deviceScaleFactor:1.5});
await p.goto('file:///home/claude/dist/index.html#learn');await p.evaluate(l=>{const s=JSON.parse(localStorage.getItem('mechmaster.v1')||'{}');s.lang=l;localStorage.setItem('mechmaster.v1',JSON.stringify(s))},lang);await p.reload();await w(500);
await p.evaluate(id=>{const bt=document.createElement('button');bt.dataset.act='lesson';bt.dataset.v=id;document.body.appendChild(bt);bt.click();},lid);await w(500);
const figs=await p.$$('figure');console.log(lang,'figures',figs.length,'captions',await p.$$eval('figcaption',e=>e.map(x=>x.textContent.slice(0,60))));
if(figs[0]) await figs[0].screenshot({path:`dglang-${lang}.png`});console.log('errors',errs);}
await b.close();})();
