const puppeteer=require('puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const w=ms=>new Promise(r=>setTimeout(r,ms));
for(const lang of ['fr','de']){const p=await b.newPage();await p.goto('file:///home/claude/dist/index.html#learn');
await p.evaluate(l=>{const s=JSON.parse(localStorage.getItem('mechmaster.v1')||'{}');s.lang=l;localStorage.setItem('mechmaster.v1',JSON.stringify(s))},lang);await p.reload();await w(500);
const r=await p.evaluate(()=>{ if(typeof dgL!=="function") return {n:-1,left:["dgL not reachable"]}; const left=[]; let n=0; const div=document.createElement('div'); for(const id of Object.keys(DG)){ div.innerHTML=dgL(DG[id]); for(const t of div.querySelectorAll('text,title')){ n++; const s=t.textContent.trim(); if(window.APPLANG.dg[s]!==undefined && window.APPLANG.dg[s]!==s) left.push(id+': '+s); } } return {n,left}; });
console.log(lang,'labels',r.n,'still English',r.left.length,r.left.slice(0,5)); if(r.n<0||r.left.length) process.exitCode=1;}
await b.close();})();
