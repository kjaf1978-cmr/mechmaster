// search quality with the statistics prior (default and truck/pickup contexts) must not drop
global.window=global;require('/home/claude/dist/data.js');require('/home/claude/dist/search.js');const M=require('/home/claude/dist/stats.js');
const D=APPDATA,E=MMSearch.build(D),ST=M.make(D,D.stats);
const sets=[['queries.json',47],['holdout.json',30],['holdout2.json',15]];
const fs=require('fs');let bad=0;
for(const cx of [{brand:'toyota'},{brand:'toyota',model:D.brands[0].models[1],road:'dirt'},{brand:'man',model:D.brands.find(b=>b.id==='man').models[3]}]){
 const ctx=ST.context(cx), cm=ST.causeMult(ctx), prior=id=>ST.rankFactor(cm[id]);
 for(const [f] of sets){ if(!fs.existsSync(f)) continue; const Q=require('./'+f); let a3=0,b3=0,a1=0,b1=0;
  for(const [q,exp] of Q){ if(exp.every(id=>!ST.fits(ctx,id))) continue; const t0=E.search(q,{brand:'toyota'}).causes.map(x=>x.c.id), t1=E.search(q,{brand:'toyota',prior}).causes.map(x=>x.c.id);
   a1+=exp.includes(t0[0]); b1+=exp.includes(t1[0]); a3+=t0.slice(0,3).some(x=>exp.includes(x)); b3+=t1.slice(0,3).some(x=>exp.includes(x));
   if(exp.includes(t0[0])&&!exp.includes(t1[0])) console.log('TOP1',ctx.cls,q,t0[0],'->',t1.slice(0,2));
   if(t0.slice(0,3).some(x=>exp.includes(x))&&!t1.slice(0,3).some(x=>exp.includes(x))) console.log('LOST',ctx.cls,q,t1.slice(0,3)); }
  console.log(ctx.cls,ctx.road,f,`top1 ${a1}->${b1}  top3 ${a3}->${b3}`); if(b3<a3) bad++; }
}
process.exit(bad?1:0);
