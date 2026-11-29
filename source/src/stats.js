// MechMaster statistics engine: market + failure statistics → pre-selected system, symptom order,
// cause weights, brand/model order and recommended lessons. Works offline with the built-in
// stats (APPDATA.stats); when online the app may swap in a newer validated stats.json.
// Local learning: confirmed causes from saved cases act as extra counts (Dirichlet-style).
(function (G) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  function validate(s, cats) {
    try {
      if (!s || s.schema !== 1 || typeof s.version !== 'string') return 'schema';
      for (const k of s.classes) {
        const w = s.sys[k] && s.sys[k].w; if (!w) return 'sys ' + k;
        for (const c of cats) if (!(typeof w[c] === 'number' && w[c] >= 0 && isFinite(w[c]))) return 'sys ' + k + ' ' + c;
        if (!Object.values(w).some(v => v > 0)) return 'sys empty ' + k;
      }
      const num = o => Object.values(o || {}).every(v => typeof v === 'number' && v > 0 && v <= 5);
      const nums = o => Object.values(o || {}).every(v => Array.isArray(v) ? v.every(x => typeof x === 'number' && x > 0 && x <= 5) : num(v));
      if (!num(s.cause.m) || !num(s.season.rain) || !num(s.season.dry) || !nums(s.age.m) || !nums(s.road.m)) return 'multipliers';
      if (!Array.isArray(s.age.bands) || s.age.bands.length + 1 !== s.age.labels.length) return 'age';
      for (const r of Object.keys(s.regions)) if (r !== 'src' && (s.regions[r].rain || []).length !== 12) return 'region';
      if (!s.brands || !s.brands.share) return 'brands';
      return '';
    } catch (e) { return 'error ' + e.message; }
  }

  function make(D, stats) {
    const cats = D.diag.cats.map(c => c.id);
    const SYMC = Object.fromEntries(D.diag.syms.map(s => [s.id, s.cat]));
    // category of a cause = category with the largest symptom weight
    const CCAT = {};
    for (const c of D.diag.causes) {
      const w = {}; for (const [s, v] of Object.entries(c.s)) { const k = SYMC[s]; if (k) w[k] = (w[k] || 0) + v; }
      CCAT[c.id] = Object.entries(w).sort((a, b) => b[1] - a[1])[0]?.[0] || cats[0];
    }
    const S = stats;

    function classOf(brandId, model) {
      if (S.brandClass[brandId]) return S.brandClass[brandId];
      const t = model ? model.type || '' : '';
      if (!model) return 'car';
      for (const [rx, cl] of S.typeRules) if (!rx || new RegExp(rx).test(t)) return cl;
      return 'car';
    }
    function modelYear(model) {
      const m = model && String(model.years || '').match(/(\d{4})\D*(\d{4}|present|today)?/);
      if (!m) return S.defaultYear;
      const a = +m[1], b = m[2] && /\d{4}/.test(m[2]) ? +m[2] : Math.max(a, new Date().getFullYear() - 2);
      return Math.round((a + b) / 2);
    }
    function context(o) {
      const now = o.now || new Date();
      const year = o.year || modelYear(o.model);
      const age = Math.max(0, now.getFullYear() - year);
      let band = 0; while (band < S.age.bands.length && age > S.age.bands[band]) band++;
      const region = S.regions[o.region] ? o.region : 'coast';
      const rain = S.regions[region].rain[now.getMonth()];
      const road = S.road.m[o.road] ? o.road : S.road.default;
      const cls = o.cls || classOf(o.brand, o.model);
      const F = S.fit || {};
      const fuel = (F.fuels || []).includes(o.fuel) ? o.fuel : ((F.classDefaultFuel || {})[cls] || '');
      const gear = (F.gears || []).includes(o.gear) ? o.gear : '';
      return { cls, year, age, band, region, month: now.getMonth(), rain, road, yearGuess: !o.year, fuel, gear, fuelGuess: fuel && fuel !== o.fuel };
    }
    // multiplier per category from age, season and road (before normalisation)
    function catMult(ctx, cat) {
      const a = (S.age.m[cat] || [])[ctx.band] || 1;
      const sr = S.season.rain[cat] || 1, sd = S.season.dry[cat] || 1;
      const se = 1 + (sr - 1) * ctx.rain + (sd - 1) * (1 - ctx.rain);
      const r = S.road.m[ctx.road][cat] || 1;
      return { a, se, r, all: a * se * r };
    }
    // does this cause exist with the chosen energy and gearbox? (empty choice = yes)
    function fits(ctx, id) {
      const F = S.fit; if (!F) return true;
      if (ctx.fuel === 'electric' && (F.noElectric.includes(id) || F.noElectricCats.includes(CCAT[id]))) return false;
      const fu = F.fuel[id]; if (ctx.fuel && fu && !fu.includes(ctx.fuel)) return false;
      const ge = F.gear[id]; if (ctx.gear && ge && ctx.fuel !== 'electric' && !ge.includes(ctx.gear)) return false;
      return true;
    }
    function catFit(ctx) {
      const tot = {}, ok = {};
      for (const c of D.diag.causes) { const k = CCAT[c.id]; tot[k] = (tot[k] || 0) + c.pr; if (fits(ctx, c.id)) ok[k] = (ok[k] || 0) + c.pr; }
      const r = {}; for (const k of cats) r[k] = tot[k] ? (ok[k] || 0) / tot[k] : 1; return r;
    }
    function learnFrom(cases) {
      const L = { sys: {}, cause: {}, n: 0 };
      for (const k of cases || []) {
        if (!k.ok || !CCAT[k.ok]) continue;
        const cl = k.cls || 'car', cat = CCAT[k.ok];
        (L.sys[cl] ||= {})[cat] = (L.sys[cl][cat] || 0) + 1;
        L.cause[k.ok] = (L.cause[k.ok] || 0) + 1; L.n++;
      }
      return L;
    }
    // system probabilities (sum 1) with an explanation per system
    function sysProbs(ctx, L) {
      const base = S.sys[ctx.cls].w;
      const cf = catFit(ctx);
      const raw = cats.map(id => { const m = catMult(ctx, id); m.fit = cf[id]; return { id, base: base[id] || 0, m, v: (base[id] || 0) * m.all * cf[id] }; });
      const tot = raw.reduce((a, x) => a + x.v, 0) || 1;
      raw.forEach(x => x.prior = x.v / tot);
      const cnt = (L && L.sys[ctx.cls]) || {}; const N = Object.values(cnt).reduce((a, b) => a + b, 0); const K = S.learn.k;
      raw.forEach(x => { x.n = cnt[x.id] || 0; x.p = (K * x.prior + x.n) / (K + N); });
      return raw.sort((a, b) => b.p - a.p);
    }
    function causeMult(ctx, L) {
      const out = {};
      const cnt = (L && L.cause) || {};
      for (const c of D.diag.causes) {
        const cm = S.cause.m[c.id] || 1;
        const k = catMult(ctx, CCAT[c.id]).all;
        const l = Math.min(S.learn.maxCause, 1 + 0.5 * (cnt[c.id] || 0));
        out[c.id] = fits(ctx, c.id) ? cm * Math.pow(k, 0.5) * l : 0;
      }
      return out;
    }
    // light factor for ranking: keeps symptom evidence dominant
    const rankFactor = m => m <= 0 ? 0 : clamp(Math.pow(m, 0.5), 0.7, 1.5);
    function causeProbs(ctx, L) {
      const sp = Object.fromEntries(sysProbs(ctx, L).map(x => [x.id, x.p]));
      const cm = causeMult(ctx, L);
      const within = {};
      for (const c of D.diag.causes) { const k = CCAT[c.id]; within[k] = (within[k] || 0) + c.pr * cm[c.id]; }
      return D.diag.causes.map(c => ({ c, p: within[CCAT[c.id]] ? sp[CCAT[c.id]] * c.pr * cm[c.id] / within[CCAT[c.id]] : 0 })).filter(x => x.p > 0).sort((a, b) => b.p - a.p);
    }
    function symOrder(ctx, L, cat) {
      const cm = causeMult(ctx, L);
      const sc = {};
      for (const c of D.diag.causes) for (const [s, w] of Object.entries(c.s)) sc[s] = (sc[s] || 0) + w * c.pr * cm[c.id];
      return D.diag.syms.filter(s => s.cat === cat).map((s, i) => ({ s, i, v: sc[s.id] || 0 })).filter(x => x.v > 0 || !(ctx.fuel || ctx.gear)).sort((a, b) => b.v - a.v || a.i - b.i).map(x => x.s);
    }
    function recLessons(ctx, L, isDone, n) {
      const seen = new Set(), out = [];
      for (const x of causeProbs(ctx, L)) {
        const l = x.c.l; if (!l || seen.has(l)) continue; seen.add(l);
        if (isDone && isDone(l)) continue;
        out.push({ l, c: x.c, p: x.p, cat: CCAT[x.c.id] }); if (out.length >= (n || 5)) break;
      }
      return out;
    }
    function brandOrder(brands) {
      const sh = S.brands.share; return brands.map((b, i) => ({ b, i })).sort((a, b) => (sh[b.b.id] || 0) - (sh[a.b.id] || 0) || a.i - b.i).map(x => x.b);
    }
    function modelRank(brandId, name) {
      const list = (S.models[brandId] || []); let best = 999; const n = String(name || '').toLowerCase();
      list.forEach((p, i) => { if (n.startsWith(p.toLowerCase()) && i < best) best = i; });
      return best;
    }
    function modelOrder(brand) {
      return brand.models.map((m, i) => ({ m, i, r: modelRank(brand.id, m._en || m.name) })).sort((a, b) => a.r - b.r || a.i - b.i);
    }
    return { S, cats, CCAT, fits, catFit, classOf, modelYear, context, catMult, learnFrom, sysProbs, causeMult, rankFactor, causeProbs, symOrder, recLessons, brandOrder, modelOrder, modelRank };
  }
  G.MMStats = { make, validate };
  if (typeof module !== 'undefined') module.exports = G.MMStats;
})(typeof window !== 'undefined' ? window : globalThis);
