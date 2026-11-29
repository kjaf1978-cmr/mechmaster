const puppeteer=require('puppeteer-core');const fs=require('fs');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const p=await b.newPage();
await p.goto('file:///home/claude/dist/index.html#learn');const w=ms=>new Promise(r=>setTimeout(r,ms));const all=new Set();
const grab=async()=>{const t=await p.evaluate(()=>{const out=[];const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(n.parentElement.closest('svg,article,script,style'))continue;const s=n.nodeValue.trim();if(s&&/[A-Za-z]{2}/.test(s))out.push(s);}document.querySelectorAll('[placeholder],[aria-label]').forEach(e=>{if(e.placeholder)out.push(e.placeholder);if(e.getAttribute('aria-label'))out.push(e.getAttribute('aria-label'))});return out;});t.forEach(x=>all.add(x));};
const c=async s=>{try{await p.$eval(s,e=>e.click());await w(150);await grab();}catch(e){}};
await grab();for(const tab of ['learn','diag','brands','driver','progress']){await c(`#tabs [data-tab="${tab}"]`);}
await c('#tabs [data-tab="learn"]');await c('[data-act="level"][data-v="0"]');await c('[data-act="lesson"][data-v="L0-01"]');await c('[data-act="quiz"][data-v="L0-01"]');await c('#o0');await c('#o1');await c('#o2');await c('#o3');
for(let i=0;i<10;i++){await c('[data-act="nextq"]');await c('#o0');}
await c('[data-act="back"]');await c('#tabs [data-tab="learn"]');await c('[data-act="meister"]');await c('#tabs [data-tab="learn"]');await c('[data-act="level"][data-v="2"]');
await c('#tabs [data-tab="brands"]');await c('[data-act="models"]');
await c('#tabs [data-tab="diag"]');await c('[data-act="dcat"][data-v="brakes"]');await c('[data-act="sym"][data-v="br-grind"]');await c('[data-act="cond"][data-v="braking"]');
await p.type('#dtext','black smoke');await w(900);await grab();
await c('#hsearch');await p.type('#sq','black smoke P0087');await c('[data-act="dosearch"]');
await c('#tabs [data-tab="progress"]');await c('[data-act="importshow"]');
await c('#tabs [data-tab="learn"]');await c('[data-act="drill"]');
fs.writeFileSync('ui_collected.json',JSON.stringify([...all],null,0));console.log(all.size);await b.close();})();
