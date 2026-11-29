const puppeteer=require('puppeteer-core');const fs=require('fs');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const p=await b.newPage();
await p.setContent(`<html><head><style>:root{--dg-ink:#14161a;--dg-fill:#f2f4f7;--dg-fill2:#dbe6f8;--dg-metal:#c4cad3;--dg-acc:#1d56b8;--dg-warn:#c8102e;--dg-blue:#1d56b8;--dg-good:#11713f;--dg-muted:#5a616b}body{margin:0;font-family:system-ui,sans-serif}svg{width:900px;display:block}</style></head><body><div id=o></div></body></html>`);
for(const f of ['diagrams','diagrams2','diagrams3']) await p.addScriptTag({path:`/home/claude/src/${f}.js`});
const out={};
for(const lang of process.argv.slice(2)){ const d={}; for(const ln of fs.readFileSync(`/home/claude/src/i18n/${lang}/diagrams.txt`,'utf8').split('\n')){ if(!ln.trim()||ln.startsWith('#')) continue; const [e,t]=ln.split('||').map(x=>x.trim()); d[e]=t; }
 const res=await p.evaluate(d=>{ const un=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&'); const es=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const flags=[]; for(const id of Object.keys(DG)){ const o=document.getElementById('o');
   o.innerHTML=DG[id]; const en=[...o.querySelectorAll('text')].map(t=>{const b=t.getBBox();return {w:b.width,x:b.x,y:b.y,h:b.height,s:t.textContent};});
   const ov=(a,b)=>a.x<b.x+b.w-1&&b.x<a.x+a.w-1&&a.y<b.y+b.h-1&&b.y<a.y+a.h-1; const enOv=new Set(); en.forEach((a,i)=>en.forEach((b,j)=>{if(i<j&&ov(a,b)){enOv.add(i+':'+j);}}));
   o.innerHTML=DG[id].replace(/(<text[^>]*>)([\s\S]*?)(<\/text>)/g,(m,a,b,c)=>{ if(/<[a-z\/]/i.test(b)) return m; const k=un(b).trim(); return a+(d[k]!==undefined?es(d[k]):b)+c;});
   const vb=o.querySelector('svg').viewBox.baseVal; const tr=[...o.querySelectorAll('text')];
   const rects=[...o.querySelectorAll('rect')].map(r=>r.getBBox()).filter(r=>r.width<vb.width*0.9);
   tr.forEach((t,i)=>{ const bb=t.getBBox(); const e=en[i]; const over=bb.x<-2||bb.x+bb.width>vb.width+2;
     const cx=bb.x+bb.width/2, cy=bb.y+bb.height/2; const home=rects.filter(r=>cx>r.x&&cx<r.x+r.width&&cy>r.y&&cy<r.y+r.height).sort((a,b)=>a.width*a.height-b.width*b.height)[0];
     const enfit=home&&e.x>=home.x-1&&e.x+e.w<=home.x+home.width+1; const spill=home&&enfit&&(bb.x<home.x-1||bb.x+bb.width>home.x+home.width+1);
     const tb={x:bb.x,y:bb.y,w:bb.width,h:bb.height}; const hit=tr.findIndex((u,j)=>{ if(j===i) return false; const q=u.getBBox(); return ov(tb,{x:q.x,y:q.y,w:q.width,h:q.height})&&!enOv.has(Math.min(i,j)+':'+Math.max(i,j)); });
     if(hit>=0) flags.push({id,en:e.s,tr:t.textContent+'  ⟷  '+tr[hit].textContent,ew:Math.round(e.w),tw:Math.round(bb.width),bw:'overlap',over:false});
     if(over||spill) flags.push({id,en:e.s,tr:t.textContent,ew:Math.round(e.w),tw:Math.round(bb.width),bw:home?Math.round(home.width):null,over}); }); }
  return flags; },d);
 out[lang]=res; console.log(lang,'flagged',res.length,'overflowing',res.filter(x=>x.over).length); }
fs.writeFileSync('/tmp/dgfit.json',JSON.stringify(out,null,1));await b.close();
// known: the 'ABS' tag in warning-lights sits on a tiny marker in English too
const bad=Object.values(out).flat().filter(x=>!(x.id==='warning-lights'&&x.tr==='ABS'));
if(bad.length){console.log('DIAGRAM FIT FAILED',JSON.stringify(bad));process.exit(1);}})();
