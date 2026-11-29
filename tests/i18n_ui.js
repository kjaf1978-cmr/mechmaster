// Runs the app in French and German, visits the main screens, and reports visible strings left in English.
const puppeteer=require('puppeteer-core');const fs=require('fs');
const EN=new Set(JSON.parse(fs.readFileSync('ui_collected.json','utf8')));
global.window=global;require('/home/claude/dist/data.js');const A=APPDATA;const LATER=new Set();
// content scheduled for the next translation stages: mechanic/brand lesson bodies and quizzes, model data, photo captions
for(const L of [...A.levels,...A.brands.map(b=>b.level)]) for(const l of L.lessons){LATER.add(l.prac);for(const q of l.q){LATER.add(q.q);LATER.add(q.e);q.o.forEach(o=>LATER.add(o));}}
for(const b of A.brands){LATER.add(b.name);for(const m of b.models){[m.name,m.code,m.type,m.drive,m.years,m.engines.join(' · '),...m.issues,m.name+' ('+m.years+')'].forEach(x=>x&&LATER.add(String(x)));}}
for(const t of Object.values(A.ptopics)) LATER.add(t.n);
for(const b of A.brands) LATER.add(b.note);
const DG=['diagrams.js','diagrams2.js','diagrams3.js'].map(f=>fs.readFileSync('/home/claude/dist/'+f,'utf8')).join('\n');
const isLater=s=>LATER.has(s)||DG.includes("'"+s+"'")||[...LATER].some(x=>x&&x.length>20&&s.length>20&&(x.startsWith(s.slice(0,40))));
const ok=s=>/^[\d\s.,:;/%+×–\-()#·|]*$/.test(s)||/^(Toyota|Mitsubishi|Mercedes|Honda|Volkswagen|Hyundai|BMW|Nissan|MAN|Caterpillar|MechMaster|EN|FR|DE|OBD|ABS|SRS|EPS|DPF|AdBlue|A\/C|4WD|VIN|OK|L\d|D|Meister|Hilux|.{0,3})$/.test(s);
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
let bad=0;
for(const code of ['fr','de']){
 const p=await b.newPage();await p.setViewport({width:390,height:844,deviceScaleFactor:2});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.evaluateOnNewDocument(c=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('mechmaster.v1',JSON.stringify({lang:c}));sessionStorage.setItem('seeded','1');}},code);
 await p.goto('file:///home/claude/dist/index.html#learn');const w=ms=>new Promise(r=>setTimeout(r,ms));await w(300);
 const left=new Map();let later=0;
 const grab=async(where)=>{const t=await p.evaluate(()=>{const out=[];const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(n.parentElement.closest('svg,article,script,style,[data-notr]'))continue;const s=n.nodeValue.trim();if(s&&/[A-Za-z]{2}/.test(s))out.push(s);}document.querySelectorAll('[placeholder],[aria-label]').forEach(e=>{if(e.placeholder)out.push(e.placeholder);if(e.getAttribute('aria-label'))out.push(e.getAttribute('aria-label'))});return out;});
   for(const s of t) if(EN.has(s)&&!ok(s)){ if(isLater(s)) later++; else left.set(s,where);} };
 const shot=n=>p.screenshot({path:`/home/claude/test/i18n-${code}-${n}.png`});
 const c=async(s,where)=>{try{await p.$eval(s,e=>e.click());await w(150);await grab(where||s);}catch(e){}};
 const lang=await p.evaluate(()=>document.documentElement.lang);const tab=await p.$eval('#tabs [data-tab="learn"]',e=>e.textContent.trim());
 console.log(code,'html lang =',lang,'| learn tab =',tab);
 await grab('start');await shot('learn');
 for(const tab of ['learn','diag','brands','driver','progress']){await c(`#tabs [data-tab="${tab}"]`,'tab '+tab);}
 await c('#tabs [data-tab="driver"]');await shot('driver');await c('[data-act="lesson"][data-v="D-05"]','driver lesson');await shot('driverlesson');
 await c('[data-act="quiz"][data-v="D-05"]','driver quiz');await shot('driverquiz');await c('#o0','quiz answer');await shot('driverquiz-fb');
 await c('#tabs [data-tab="learn"]');await c('[data-act="level"][data-v="0"]','level');await c('[data-act="lesson"][data-v="L0-01"]','untranslated lesson');await shot('l0lesson');
 await c('[data-act="quiz"][data-v="L0-01"]','quiz');await c('#o0');await c('#o1');
 for(let i=0;i<10;i++){await c('[data-act="nextq"]','quiz next');await c('#o0');}
 await c('[data-act="back"]');await c('#tabs [data-tab="learn"]');await c('[data-act="meister"]','meister');await c('#tabs [data-tab="learn"]');await c('[data-act="level"][data-v="2"]');
 await c('#tabs [data-tab="brands"]');await c('[data-act="models"]','models');await shot('models');
 await c('#tabs [data-tab="diag"]');await c('[data-act="dcat"][data-v="brakes"]','diag cat');await c('[data-act="sym"][data-v="br-grind"]','diag sym');await c('[data-act="cond"][data-v="braking"]','diag cond');await shot('diag');
 await p.$eval('[data-act="sym"][data-v="br-grind"]',e=>e.scrollIntoView()).catch(()=>{});
 await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await w(100);await shot('diag-results');
 await c('#hsearch','search');const q=code==='de'?'Bremsen quietschen und Lenkrad vibriert':'les freins grincent et le volant vibre';
 await p.type('#sq',q);await c('[data-act="dosearch"]','search results');await w(200);await shot('search');
 const top=await p.evaluate(()=>[...document.querySelectorAll('#app h3, #app .card b')].slice(0,6).map(e=>e.textContent.trim()));console.log(code,'search screen:',top.join(' | '));
 await c('#tabs [data-tab="progress"]','progress');await shot('progress');await c('[data-act="importshow"]','import');
 await c('#tabs [data-tab="learn"]');await c('[data-act="drill"]','drill');
 const errs2=errs.filter(e=>!/CORS|ERR_FAILED/.test(e));console.log(code,'errors (ignoring file:// CORS and blocked photo fetches):',errs2.length?errs2:'none');console.log(code,'English strings from content planned for later stages:',later);
 console.log(code,'English strings still visible:',left.size);for(const [s,wh] of left) console.log('   ['+wh+']',JSON.stringify(s.slice(0,110)));
 bad+=errs2.length;await p.close();}
// language switch from English
const p=await b.newPage();await p.evaluateOnNewDocument(()=>{if(!sessionStorage.getItem('s2')){localStorage.setItem('mechmaster.v1',JSON.stringify({lang:'en'}));sessionStorage.setItem('s2','1');}});await p.goto('file:///home/claude/dist/index.html#learn');await new Promise(r=>setTimeout(r,300));
const before=await p.$eval('#tabs [data-tab="learn"]',e=>e.textContent.trim());
await Promise.all([p.waitForNavigation(),p.select('#langsel','de')]);await new Promise(r=>setTimeout(r,300));
const after=await p.$eval('#tabs [data-tab="learn"]',e=>e.textContent.trim());
await Promise.all([p.waitForNavigation(),p.select('#langsel','en')]);await new Promise(r=>setTimeout(r,300));
const back=await p.$eval('#tabs [data-tab="learn"]',e=>e.textContent.trim());
console.log('switch EN→DE→EN:',before,'→',after,'→',back);
await b.close();process.exit(bad?1:0);})();
