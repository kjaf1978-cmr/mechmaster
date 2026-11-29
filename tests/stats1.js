global.window=global;require('/home/claude/dist/data.js');const M=require('/home/claude/dist/stats.js');
const D=APPDATA;const cats=D.diag.cats.map(c=>c.id);
console.log('validate', JSON.stringify(M.validate(D.stats,cats)));
const E=M.make(D,D.stats);
const T=D.brands.find(b=>b.id==='toyota');
for(const [b,mi,o] of [['toyota',null,{}],['toyota',1,{road:'dirt'}],['man',3,{}],['caterpillar',0,{}],['toyota',22,{region:'north',now:new Date(2026,1,10)}]]){
 const br=D.brands.find(x=>x.id===b), m=mi===null?null:br.models[mi];
 const ctx=E.context({brand:b,model:m,...o}); const sp=E.sysProbs(ctx);
 console.log(b,m&&m.name,JSON.stringify({cls:ctx.cls,year:ctx.year,band:ctx.band,rain:ctx.rain,road:ctx.road}),sp.slice(0,5).map(x=>x.id+' '+(x.p*100).toFixed(1)).join(', '));
 console.log('  lessons',E.recLessons(ctx,null,null,5).map(x=>x.l+'/'+x.c.id).join(' '));
}
console.log('brands',E.brandOrder(D.brands).map(b=>b.id).join(' '));
console.log('toyota models',E.modelOrder(T).slice(0,6).map(x=>x.m.name).join(' | '));
// learning
const ctx=E.context({brand:'toyota'}); const L=E.learnFrom(Array(6).fill({ok:'shocks',cls:'car'}));
console.log('learn', E.sysProbs(ctx,L).slice(0,4).map(x=>x.id+' '+(x.p*100).toFixed(1)).join(', '), E.causeMult(ctx,L).shocks.toFixed(2), E.causeMult(ctx).shocks.toFixed(2));
console.log('symorder start',E.symOrder(ctx,null,'start').slice(0,4).map(s=>s.id).join(' '));
