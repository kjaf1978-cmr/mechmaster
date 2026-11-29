// MechMaster search engine: "describe the situation" → symptoms, causes, lessons, models, codes.
// Works in the browser (window.APPDATA) and in Node for automated tests.
(function (G) {
const STOP = new Set(('a an the and or of to in on at is are was were be been it its my our your this that these those with for from by as when while after before then than there here i we you he she they me him her them have has had do does did not no very too so just also can could would should will shall may might about into over under up down out off again more most some any all each other such only own same both few very really still yet much many lot lots one two three get gets got make makes made like seems seem car vehicle truck engine moteur voiture vehicule camion drive driving driv drives roule rouler roulant conduite conduire slowly goe goes go going ok okay fine keep keeps new never always toujours jamais gets get bien normal normally ' +
  'der die das den dem des fahren fahrt fahre sich ein eine einer einen einem und oder ist sind war mein meine meinen mit bei beim von vom zu zum zur im in am an auf aus nach wenn dann aber auch sehr nicht kein keine es er sie ich wir ihr mir mich sich hat habe haben wird werden wurde nur noch schon immer wieder plus le la les un une des du de d l et ou a au aux en dans sur sous par pour avec sans que qui quoi est sont etait etre ai as avons avez ont mon ma mes ton ta tes son sa ses notre nos votre vos leur leurs ce cet cette ces il elle ils elles je tu nous vous on se s y pas ne plus tres trop quand lorsque apres avant puis alors mais donc car tout tous toute toutes fait faire').split(' '));
const norm = s => String(s || '').toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/[^a-z0-9'/+\- ]+/g, ' ').replace(/\s+/g, ' ').trim();
function lev(a, b, max) { if (Math.abs(a.length - b.length) > max) return max + 1; const d = Array(b.length + 1).fill(0).map((_, i) => i); for (let i = 1; i <= a.length; i++) { let prev = d[0]; d[0] = i; let best = d[0]; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; if (d[j] < best) best = d[j]; } if (best > max) return max + 1; } return d[b.length]; }
const COND = { cold: 'cold', hot: 'hot', idle: 'idle', uphill: 'load', turning: 'turning', bumps: 'bumps', speed: 'highspeed', rain: 'rain', start: 'startup' };
const CONDWORDS = { accel: ['accelerating', 'accelerate', 'acceleration', 'accelere', 'accelerer', 'acceleration', 'on throttle', 'pressing gas'], braking: ['when braking', 'while braking', 'au freinage', 'en freinant', 'when i brake', 'i brake', 'je freine'], decel: ['coasting', 'decelerating', 'releasing', 'deceleration', 'lever le pied', 'off throttle'], intermittent: ['sometimes', 'parfois', 'intermittent', 'comes and goes', 'de temps en temps', 'occasionally'], water: ['water crossing', 'river', 'riviere', 'traverse', 'gue', 'wading', 'flooded', 'inonde'] };

function build(D) {
  // synonyms: phrase (token list) → canonical token
  const phr = new Map(); // first token → [{toks, canon}]
  const addP = (p, c) => { const toks = norm(p).split(' ').filter(Boolean); if (!toks.length) return; (phr.get(toks[0]) || phr.set(toks[0], []).get(toks[0])).push({ toks, canon: c }); };
  for (const [c, vs] of D.syn) { addP(c.replace(/_/g, ' '), c); for (const v of vs) addP(v, c); }
  for (const arr of phr.values()) arr.sort((a, b) => b.toks.length - a.toks.length);
  const DE = D.lang === 'de';
  const stemDe = w => w.length > 6 && /(ungen|ern|en|er|es)$/.test(w) ? w.replace(/(ungen|ern|en|er|es)$/, m => m === 'ungen' ? 'ung' : '') : w.length > 5 && /[en]$/.test(w) && !/(ee|ie)$/.test(w) ? w.slice(0, -1) : w;
  const stemEn = w => w.length > 4 && w.endsWith('ies') ? w.slice(0, -3) + 'y' : w.length > 4 && /(ing|ed)$/.test(w) ? w.replace(/(ing|ed)$/, '') : w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w;
  const stem = DE ? (w => stemDe(stemEn(w))) : stemEn;
  function canon(text) {
    const toks = norm(text).split(' ').filter(Boolean); const out = [];
    for (let i = 0; i < toks.length;) {
      let hit = null; const cands = phr.get(toks[i]) || phr.get(stem(toks[i]));
      if (cands) for (const c of cands) { if (c.toks.every((t, k) => toks[i + k] === t || (k === 0 && stem(toks[i]) === t) || stem(toks[i + k] || '') === t)) { hit = c; break; } }
      if (hit) { out.push(...hit.canon.split(' ')); i += hit.toks.length; continue; }
      const w = stem(toks[i]); if (!STOP.has(toks[i]) && !STOP.has(w) && w.length > 1) out.push(w); i++;
    }
    return out;
  }
  // documents
  const docs = [];
  const add = (type, ref, title, text, boost = 1) => docs.push({ type, ref, title, toks: canon(title + ' ' + text), ttoks: new Set(canon(title)), boost });
  for (const s of D.diag.syms) add('sym', s.id, s.t + (s.t_en && s.t_en !== s.t ? ' ' + s.t_en : ''), s.k, 1);
  for (const c of D.diag.causes) add('cause', c.id, c.n + (c.n_en && c.n_en !== c.n ? ' ' + c.n_en : ''), c.t.join(' ') + ' ' + c.f.join(' ') + ' ' + Object.values(c.b).join(' '), 1);
  for (const s of D.sections) add('sec', s.id, s.h, s.t, 1);
  for (const b of D.brands) b.models.forEach((m, i) => add('model', b.id + ':' + i, b.name + ' ' + m.name, [m.code, m.years, m.type, m.engines.join(' '), m.issues.join(' '), m.drive].join(' '), 1));
  for (const o of D.obd) add('obd', o.c, o.c + ' ' + o.d, o.x, 1);
  // idf + vocab
  const df = new Map(); for (const d of docs) for (const t of new Set(d.toks)) df.set(t, (df.get(t) || 0) + 1);
  const N = docs.length, idf = t => Math.log(1 + N / ((df.get(t) || 0) + 0.5));
  const vocab = [...df.keys()];
  const avgLen = docs.reduce((a, d) => a + d.toks.length, 0) / N;
  for (const d of docs) { d.tf = new Map(); for (const t of d.toks) d.tf.set(t, (d.tf.get(t) || 0) + 1); }
  function expand(q) {
    // fuzzy correction for unknown tokens
    return q.map(t => { if (df.has(t) || t.length < 5) return t; const mx = t.length >= 8 ? 2 : 1; let best = null, bd = mx + 1; for (const v of vocab) { if (Math.abs(v.length - t.length) > mx) continue; const d = lev(t, v, mx); if (d < bd) { bd = d; best = v; } } return best || t; });
  }
  function bm25(d, q) { let s = 0; for (const t of q) { const f = d.tf.get(t); if (!f) continue; const w = idf(t) * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * d.toks.length / avgLen)); s += w * (d.ttoks.has(t) ? 1.8 : 1); } return s * d.boost; }
  function conditions(raw, q) {
    const found = new Set(); const n = ' ' + norm(raw) + ' ';
    for (const [k, v] of Object.entries(COND)) if (q.includes(k)) found.add(v);
    for (const [k, list] of Object.entries(CONDWORDS)) if (list.some(w => n.includes(' ' + w))) found.add(k);
    if (q.includes('water') && /cross|river|riviere|gue|flood|inond/.test(n)) found.add('water');
    return [...found];
  }
  function search(raw, opts = {}) {
    const cm = norm(raw).toUpperCase().match(/\b[PCBU][0-9A-F]{4}\b/); const co = cm && D.obd.find(o => o.c === cm[0]); if (co) raw = raw + ', ' + co.d + ', ' + co.x; const isCode = !!co;
    const q = expand(canon(raw)); if (!q.length) return null;
    const qset = [...new Set(q)];
    const scored = docs.map(d => ({ d, s: bm25(d, qset) })).filter(x => x.s > 0);
    const by = t => scored.filter(x => x.d.type === t).sort((a, b) => b.s - a.s);
    // symptoms: match each clause of the description separately, then merge
    const symScore = toks => { const qs = [...new Set(toks)]; return docs.filter(d => d.type === 'sym').map(d => ({ d, s: bm25(d, qs) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s); };
    const clauses = norm(raw).split(/\s*(?:,|;|\.|\band\b|\bbut\b|\balso\b|\bplus\b|\bthen\b|\bet\b|\bmais\b|\bpuis\b|\baussi\b|\bwith\b|\bavec\b)\s*/).map(c => expand(canon(c))).filter(c => c.length);
    const symMap = new Map();
    const take = (list, rel) => { const b = list[0]?.s || 0; if (b < 2.2) return; for (const x of list) { if (x.s < b * rel) break; const w = x.s / b; if ((symMap.get(x.d.ref) || 0) < w) symMap.set(x.d.ref, w); } };
    const lists = clauses.map(symScore); const gBest = Math.max(0, ...lists.map(l => l[0]?.s || 0));
    for (const l of lists) { const b = l[0]?.s || 0; if (b < Math.max(2.2, gBest * 0.35)) continue; const f = Math.min(1, b / gBest); for (const x of l) { if (x.s < b * 0.75) break; const w = (x.s / b) * f; if ((symMap.get(x.d.ref) || 0) < w) symMap.set(x.d.ref, w); } }
    if (!symMap.size) take(symScore(qset), 0.6);
    const symSel = [...symMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id, w]) => ({ id, w }));
    const conds = conditions(raw, q);
    // causes: from symptoms + direct text match
    const direct = new Map(by('cause').map(x => [x.d.ref, x.s]));
    const dbest = Math.max(1, ...direct.values());
    const res = [];
    for (const c of D.diag.causes) {
      let base = 0, hit = 0; for (const s of symSel) if (c.s[s.id]) { base += c.s[s.id] * s.w * s.w; hit += s.w; }
      const dm = (direct.get(c.id) || 0) / dbest;
      if (!hit && (dm < 0.6 || (symSel.length && !isCode))) continue;
      let cond = 0; for (const k of conds) if (c.c[k]) cond += c.c[k] * 0.5;
      const cover = symSel.length ? hit / symSel.length : 0;
      let score = (base + cond) * (0.55 + 0.45 * cover) * (0.85 + 0.075 * c.pr) + dm * (symSel.length && !isCode ? 1 : 4);
      if (opts.prior) { score *= opts.prior(c.id); if (score <= 0) continue; }
      res.push({ c, score, hit });
    }
    res.sort((a, b) => b.score - a.score); const top = res[0]?.score || 1; res.forEach(r => r.pct = Math.max(5, Math.round(r.score / top * 100)));
    const code = norm(raw).toUpperCase().match(/\b[PCBU][0-9A-F]{4}\b/);
    const codes = code ? D.obd.filter(o => o.c === code[0]) : [];
    const brandFirst = opts.brand;
    const models = by('model').sort((a, b) => (b.d.ref.startsWith(brandFirst + ':') ? 1.5 : 1) * b.s - (a.d.ref.startsWith(brandFirst + ':') ? 1.5 : 1) * a.s);
    return { q: qset, syms: symSel, conds, causes: res.slice(0, 8), sections: by('sec').slice(0, 8), models: models.slice(0, 6), codes: codes.length ? codes : (/\b(code|codes|dtc|obd)\b/.test(norm(raw)) ? by('obd').slice(0, 3).filter(x => x.s > 4).map(x => D.obd.find(o => o.c === x.d.ref)) : []) };
  }
  return { search, canon, norm };
}
G.MMSearch = { build };
})(typeof window !== 'undefined' ? window : globalThis);
