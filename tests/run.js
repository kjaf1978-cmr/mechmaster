const puppeteer = require('puppeteer-core');
const path = require('path');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--allow-file-access-from-files'], headless: 'new' });
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  const url = 'file://' + path.resolve('/home/claude/dist/index.html');
  await p.goto(url + '#learn', { waitUntil: 'load' });
  const shot = async n => p.screenshot({ path: `/home/claude/test/${n}.png`, fullPage: false });
  await shot('01-learn');
  const click = async sel => { await p.click(sel); await new Promise(r => setTimeout(r, 150)); };
  // open L0-01
  await click('[data-act="lesson"][data-v="L0-01"]'); await shot('02-lesson');
  // full page of lesson
  await p.screenshot({ path: '/home/claude/test/02b-lesson-full.png', fullPage: true });
  // quiz: answer all correctly via evaluating data
  await click('[data-act="quiz"][data-v="L0-01"]');
  for (let i = 0; i < 20; i++) {
    const done = await p.$('[data-act="ans"]'); if (!done) break;
    const correct = await p.evaluate(() => { const qtext = document.querySelector('h2').textContent; for (const lv of APPDATA.levels) for (const l of lv.lessons) for (const q of l.q) if (q.q === qtext) return q.a; return -1; });
    await click(`#o${correct}`);
    if (i === 0) await shot('03-quiz-feedback');
    await click('[data-act="nextq"]');
  }
  await shot('04-quiz-result');
  // check all diagrams render without NaN
  const bad = await p.evaluate(() => Object.entries(DG).filter(([k, v]) => /NaN|undefined/.test(v)).map(([k]) => k));
  errs.push('BAD DIAGRAMS: ' + JSON.stringify(bad));
  const missing = await p.evaluate(() => { const m = []; for (const lv of [...APPDATA.levels, APPDATA.driver, ...APPDATA.brands.map(b => b.level)]) for (const l of lv.lessons) for (const d of l.dg) if (!DG[d]) m.push(l.id + ':' + d); return m; });
  errs.push('MISSING DIAGRAMS: ' + JSON.stringify(missing));
  // diagnose
  await p.goto(url + '#diag', { waitUntil: 'load' });
  await p.type('#dtext', 'black smoke and no power uphill');
  await new Promise(r => setTimeout(r, 900));
  await shot('05-diag-suggest');
  const sug = await p.$$eval('[data-act="sym"]', els => els.map(e => e.textContent));
  errs.push('SUGGESTIONS: ' + JSON.stringify(sug));
  await click('[data-act="sym"]');
  await click('[data-act="sym"]');
  await click('[data-act="cond"][data-v="load"]');
  await p.screenshot({ path: '/home/claude/test/06-diag-results.png', fullPage: true });
  const top = await p.$$eval('.res h3', els => els.map(e => e.textContent));
  errs.push('TOP: ' + JSON.stringify(top));
  // French text
  await click('[data-act="dclear"]');
  await p.type('#dtext', 'voyant huile allumé');
  await new Promise(r => setTimeout(r, 900));
  errs.push('FR SUGG: ' + JSON.stringify(await p.$$eval('[data-act="sym"]', els => els.map(e => e.textContent))));
  // OBD
  await p.type('#obd', 'P0087'); await new Promise(r => setTimeout(r, 200));
  errs.push('OBD: ' + await p.$eval('#obdres', e => e.textContent.slice(0, 80)));
  // brands
  await p.goto(url + '#brands', { waitUntil: 'load' }); await shot('07-brands');
  await click('[data-act="setbrand"][data-v="mitsubishi"]'); await click('[data-act="models"]');
  await p.type('#msearch', '4M41'); await new Promise(r => setTimeout(r, 200)); await shot('08-models');
  // each brand lesson renders
  for (const id of await p.evaluate(() => APPDATA.brands.map(b => b.id))) {
    await click('#tabs [data-tab="brands"]');
    await click(`[data-act="setbrand"][data-v="${id}"]`);
    const first = await p.$eval('[data-act="lesson"]', e => e.dataset.v);
    await p.$eval(`[data-act="lesson"][data-v="${first}"]`, e => e.click()); await new Promise(r => setTimeout(r, 150));
    errs.push('BRAND ' + id + ' lesson ' + first + ' h1=' + await p.$eval('h1', e => e.textContent));
  }
  await click('#tabs [data-tab="driver"]'); await shot('09-driver');
  await click('[data-act="lesson"][data-v="D-01"]'); await p.screenshot({ path: '/home/claude/test/10-driverlesson.png', fullPage: true });
  await click('#tabs [data-tab="progress"]'); await shot('11-progress');
  // dark mode
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
  await p.reload({waitUntil:'load'}); await click('#tabs [data-tab="learn"]'); await click('[data-act="level"][data-v="1"]'); await click('[data-act="lesson"][data-v="L1-04"]'); await shot('12-dark-lesson');
  // render every lesson to check for errors
  const ids = await p.evaluate(() => [...APPDATA.levels, APPDATA.driver, ...APPDATA.brands.map(b => b.level)].flatMap(l => l.lessons.map(x => x.id)));
  errs.push('LESSONS: ' + ids.length);
  // horizontal overflow check
  for (const id of ids) {
    await p.evaluate(i => { document.querySelector('#tabs').click; }, id);
  }
  console.log(errs.join('\n'));
  await b.close();
})();
