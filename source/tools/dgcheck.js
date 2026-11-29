// Checks that i18n/<lang>/diagrams.txt covers every diagram label exactly. Usage: node tools/dgcheck.js fr de
const vm=require('vm'),fs=require('fs'),S='/home/claude/src/';
vm.runInThisContext(['diagrams.js','diagrams2.js','diagrams3.js'].map(f=>fs.readFileSync(S+f,'utf8')).join('')+';global.__DG=DG;');
const he=s=>s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
const need=new Set();
for(const svg of Object.values(__DG)){ for(const m of svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)){const t=he(m[1].replace(/<[^>]+>/g,'')).trim(); if(/[A-Za-z]{2}/.test(t)) need.add(t);} for(const m of svg.matchAll(/<title>([\s\S]*?)<\/title>/g)) need.add(he(m[1]).trim()); }
let bad=0;
for(const l of process.argv.slice(2)){ const d=new Map(); for(const ln of fs.readFileSync(`${S}i18n/${l}/diagrams.txt`,'utf8').split('\n')){ if(!ln.trim()||ln.startsWith('#')) continue; const [e,t]=ln.split('||').map(x=>x.trim()); if(d.has(e)||!t){console.log(l,'dup/empty',e);bad++;} d.set(e,t);}
 const miss=[...need].filter(x=>!d.has(x)), extra=[...d.keys()].filter(x=>!need.has(x));
 if(miss.length||extra.length){bad++; console.log(l,'missing',miss,'extra',extra);} else console.log(l,'diagram labels OK',d.size);}
process.exit(bad?1:0);
