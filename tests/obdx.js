// Detailed fault code explanations, generic decoder and J1939 decoder in EN/FR/DE.
const puppeteer=require('puppeteer-core');const fs=require('fs');
const UI=fs.readFileSync('/home/claude/src/i18n/ui.txt','utf8').split('\n').filter(l=>l&&!l.startsWith('#')&&!l.startsWith('~')).map(l=>l.split(' || ').map(x=>x.trim()));
global.window=global;require('/home/claude/dist/data.js');const OS=APPDATA.obdsys;
const EN=new Set([...UI.map(x=>x[0]),...Object.values(OS.S).flat(),...Object.values(OS.T).flat(),...Object.values(OS.F),...Object.values(OS.N)]);
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;
for(const code of ['en','fr','de']){const p=await b.newPage();await p.setViewport({width:390,height:844,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.evaluateOnNewDocument(c=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('mechmaster.v1',JSON.stringify({lang:c}));sessionStorage.setItem('seeded','1');}},code);
 await p.goto('file:///home/claude/dist/index.html#diag');await w(300);await p.$eval('#tabs [data-tab="diag"]',e=>e.click());await w(200);
 const out={};
 for(const q of ['P0087','P1349','C0035','SPN 110 FMI 0','100/1','U0140']){await p.$eval('#obd',(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));},q);await w(120);
  out[q]=await p.$eval('#obdres',e=>e.innerText.replace(/\s+/g,' ').slice(0,160));
  const left=code==='en'?[]:await p.$$eval('#obdres *',(els)=>{const o=[];for(const e of els)for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim())o.push(n.textContent.trim());return o;});
  const l2=left.filter(t=>EN.has(t)&&t.length>3&&!/^(SPN|FMI|Transmission|parameter)$/.test(t)); if(l2.length){bad++;console.log(code,q,'ENGLISH LEFT',l2.slice(0,3));}
  if(q==='SPN 110 FMI 0') await p.screenshot({path:`obdx-${code}-j1939.png`});
  if(q==='P0087') await p.$eval('#obdres',e=>e.scrollIntoView()).then(()=>p.screenshot({path:`obdx-${code}-p0087.png`}));}
 const ok=!errs.length&&/0087/.test(out.P0087)&&/1349/.test(out.P1349)&&/110/.test(out['SPN 110 FMI 0'])&&/100/.test(out['100/1']);
 if(!ok)bad++;console.log(code,ok?'OK':'FAIL',JSON.stringify(out).slice(0,700),errs);}
await b.close();process.exit(bad?1:0);})();
