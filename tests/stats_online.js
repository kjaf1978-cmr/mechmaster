// Hybrid mode: served over http the app downloads stats.json, validates and caches it; offline it keeps the cached copy.
const puppeteer=require('puppeteer-core');const {spawn}=require('child_process');
(async()=>{const srv=spawn('python3',['-m','http.server','8765','-d','/home/claude/dist'],{stdio:'ignore'});await new Promise(r=>setTimeout(r,800));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await new Promise(r=>setTimeout(r,2500));
const cached=await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('mechmaster.stats')||'null');return o&&{v:o.s.version,at:o.at};});
await p.setOfflineMode(true);await p.reload().catch(()=>{});await new Promise(r=>setTimeout(r,500));
await p.setOfflineMode(false);await p.goto('http://localhost:8765/index.html#progress');await new Promise(r=>setTimeout(r,2000));
const txt=await p.evaluate(()=>document.body.innerText.match(/Statistics [^\n]*/g));
await b.close();srv.kill();const ok=cached&&cached.v===APPV()&&!errs.length;console.log(ok?'OK':'FAIL',JSON.stringify({cached,txt,errs}));process.exit(ok?0:1);
function APPV(){return require('/home/claude/dist/stats.json').version;}})();
