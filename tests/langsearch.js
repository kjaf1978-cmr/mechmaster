// Search accuracy in French and German, using the app's own merge code (extracted from the built index.html).
const fs = require('fs');
const html = fs.readFileSync('/home/claude/dist/index.html', 'utf8');
const merge = html.match(/\(function mergePack\(\)\{[\s\S]*?\n\}\)\(\);/)[0];
const Q = require('./langqueries.json');
let fail = 0;
for (const code of Object.keys(Q)) {
  delete require.cache[require.resolve('/home/claude/dist/data.js')];
  global.window = global; require('/home/claude/dist/data.js');
  global.APPLANG = undefined; eval(fs.readFileSync(`/home/claude/dist/lang.${code}.js`, 'utf8'));
  const D = window.APPDATA, PACK = window.APPLANG, LANG = code;
  eval(merge);
  delete require.cache[require.resolve('/home/claude/dist/search.js')]; require('/home/claude/dist/search.js');
  const E = MMSearch.build(D);
  let ok1 = 0, ok3 = 0;
  for (const [q, exp] of Q[code]) {
    const r = E.search(q, { brand: 'toyota' }); const top = r.causes.map(x => x.c.id);
    const h1 = exp.includes(top[0]), h3 = top.slice(0, 3).some(x => exp.includes(x)); ok1 += h1; ok3 += h3;
    if (!h3) console.log('FAIL', code, JSON.stringify([q, top.slice(0, 4), r.syms.slice(0, 4).map(s => s.id)]));
  }
  console.log(`${code}: top1 ${ok1}/${Q[code].length}  top3 ${ok3}/${Q[code].length}`);
  fail += Q[code].length - ok3;
}
process.exit(fail ? 1 : 0);
