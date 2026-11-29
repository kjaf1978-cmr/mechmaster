const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setViewport({width:390,height:844});await p.goto('file:///home/claude/dist/index.html#learn');
const w=ms=>new Promise(r=>setTimeout(r,ms));const click=async s=>{await p.$eval(s,e=>e.click());await w(60);};
const answerAll=async(wrongFirst)=>{let i=0;while(await p.$('[data-act="ans"]')){const a=await p.evaluate(()=>{const t=document.querySelector('h2').textContent;for(const lv of [...APPDATA.levels,APPDATA.driver,...APPDATA.brands.map(b=>b.level)])for(const l of lv.lessons)for(const q of l.q)if(q.q===t)return q.a;});const pick=(wrongFirst&&i===0)?(a+1)%4:a;await click('#o'+pick);await click('[data-act="nextq"]');i++;}};
for(const id of ['L0-01','L0-02','L0-03','L0-04','L0-05','L0-06']){await click('#tabs [data-tab="learn"]');await click('[data-act="level"][data-v="0"]');await click(`[data-act="lesson"][data-v="${id}"]`);await click(`[data-act="quiz"][data-v="${id}"]`);await answerAll(id==='L0-01');await click('[data-act="back"]');}
await click('#tabs [data-tab="learn"]');const hero=await p.$eval('.hero .btn',e=>e.textContent);console.log('hero btn:',hero);
await click('.hero .btn');await answerAll(false);console.log('exam result:',await p.$eval('.hero h2',e=>e.textContent));await click('[data-act="back"]');
await click('#tabs [data-tab="learn"]');console.log('L1 badge:',await p.$$eval('.item',e=>e[1].textContent.slice(-12)));
console.log('due:',await p.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('mechmaster.v1')).box).filter(b=>b.b===0).length));
await click('#tabs [data-tab="progress"]');await p.type('#lname','Jules Test');await p.evaluate(()=>document.querySelector('#lname').dispatchEvent(new Event('change')));
await click('[data-act="cert"]');await p.screenshot({path:'cert.png',fullPage:true});
// practical log
await click('#tabs [data-tab="learn"]');await click('[data-act="level"][data-v="0"]');await click('[data-act="lesson"][data-v="L0-02"]');await p.type('#pn','Named 20 tools');await click('[data-act="logprac"][data-v="L0-02"]');
console.log('prac:',await p.evaluate(()=>JSON.parse(localStorage.getItem('mechmaster.v1')).prac['L0-02'].note));
console.log('errors:',errs);await b.close();})();
