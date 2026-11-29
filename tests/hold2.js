global.window=global;require('/home/claude/dist/data.js');require('/home/claude/dist/search.js');
const t0=Date.now();const E=MMSearch.build(APPDATA);console.log('index ms',Date.now()-t0);
const Q=require('./holdout2.json');let ok1=0,ok3=0;const fails=[];
for(const [q,exp] of Q){const t=Date.now();const r=E.search(q,{brand:'toyota'});const top=r.causes.map(x=>x.c.id);
 const h1=exp.includes(top[0]), h3=top.slice(0,3).some(x=>exp.includes(x)); ok1+=h1; ok3+=h3; if(!h3) fails.push([q,top.slice(0,4),r.syms.map(s=>s.id),r.q]);}
console.log(`top1 ${ok1}/${Q.length}  top3 ${ok3}/${Q.length}`);for(const f of fails) console.log('FAIL',JSON.stringify(f));
