const puppeteer=require('puppeteer-core');const fs=require('fs');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setRequestInterception(true);
const img=fs.readFileSync('/home/claude/test/01-learn.png');
p.on('request',r=>{const u=r.url();
 if(u.startsWith('https://commons.wikimedia.org/w/api.php')){const q=new URL(u).searchParams.get('gsrsearch');const pages={};for(let i=0;i<5;i++)pages[i]={index:i,title:`File:${q} sample ${i}.jpg`,imageinfo:[{mime:'image/jpeg',width:1200,thumburl:`https://upload.wikimedia.org/x/${encodeURIComponent(q)}_${i}.jpg`,descriptionurl:'https://commons.wikimedia.org/wiki/File:x',extmetadata:{LicenseShortName:{value:i==4?'CC BY-NC 2.0':'CC BY-SA 4.0'},Artist:{value:'<a href="#">Tester</a>'}}}]};
  r.respond({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({query:{pages}})});}
 else if(u.startsWith('https://upload.wikimedia.org')) r.respond({status:200,contentType:'image/png',body:img});
 else if(u.startsWith('file:')) r.continue(); else r.abort();});
await p.setViewport({width:390,height:844});await p.goto('file:///home/claude/dist/index.html#learn');
const w=ms=>new Promise(r=>setTimeout(r,ms));const click=async s=>{await p.$eval(s,e=>e.click());await w(150);};
await click('[data-act="level"][data-v="2"]');await click('[data-act="lesson"][data-v="L2-01"]');await w(1200);
const n=await p.$$eval('.gal img',e=>e.length);console.log('gallery images:',n);
await p.$eval('section.card',e=>e.scrollIntoView());await p.screenshot({path:'/home/claude/test/p1.png'});
await click('[data-act="phhide"]');console.log('after hide:',await p.$$eval('.gal img',e=>e.length));
// own photo
const inp=await p.$('#myfile');await p.type('#mynote','test pad');await inp.uploadFile('/home/claude/test/01-learn.png');await w(800);console.log('mine:',await p.$$eval('#mine img',e=>e.length));
// download all
await click('#tabs [data-tab="progress"]');await click('[data-act="dlphotos"]');await w(4000);
await click('#tabs [data-tab="learn"]');console.log('drill card:',await p.$eval('.card.row:nth-of-type(3)',e=>e.textContent.trim().slice(0,90)).catch(()=>'?'));
await click('[data-act="drill"]');await w(300);console.log('drill opts:',await p.$$eval('[data-act="dans"]',e=>e.map(x=>x.textContent)));
await click('[data-act="dans"]');await p.screenshot({path:'/home/claude/test/p2.png'});
// diag links
await click('#tabs [data-tab="diag"]');await click('[data-act="dcat"][data-v="brakes"]');await click('[data-act="sym"][data-v="br-grind"]');
console.log('diag links:',await p.$$eval('.res .linkrow a',e=>e.slice(0,3).map(a=>a.href.slice(0,80))));
console.log('errors',errs);await b.close();})();
