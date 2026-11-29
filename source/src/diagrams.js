// Built-in technical diagrams (SVG). Colours use CSS variables so they work in light and dark themes.
const DG = (() => {
const S = (w, h, body, title) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" class="dg"><title>${title}</title><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--dg-ink)"/></marker><marker id="arA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--dg-acc)"/></marker></defs>${body}</svg>`;
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 13}" text-anchor="${o.a || 'middle'}" fill="${o.c || 'var(--dg-ink)'}" font-weight="${o.b ? 700 : 400}">${t}</text>`;
const R = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 6}" fill="${o.f || 'var(--dg-fill)'}" stroke="${o.st || 'var(--dg-ink)'}" stroke-width="${o.sw || 1.5}"/>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || 'var(--dg-ink)'}" stroke-width="${o.w || 1.5}" ${o.d ? 'stroke-dasharray="5 4"' : ''} ${o.m ? `marker-end="url(#${o.m})"` : ''}/>`;
const C = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.f || 'var(--dg-fill)'}" stroke="${o.st || 'var(--dg-ink)'}" stroke-width="${o.sw || 1.5}"/>`;
const P = (d, o = {}) => `<path d="${d}" fill="${o.f || 'none'}" stroke="${o.st || 'var(--dg-ink)'}" stroke-width="${o.sw || 1.5}" ${o.m ? `marker-end="url(#${o.m})"` : ''}/>`;
const box = (x, y, w, h, t, o = {}) => R(x, y, w, h, o) + t.split('|').map((s, i, a) => T(x + w / 2, y + h / 2 + 5 + (i - (a.length - 1) / 2) * 15, s, { s: o.s || 12.5, b: o.b })).join('');
const A = 'var(--dg-acc)', W = 'var(--dg-warn)', B = 'var(--dg-blue)', G = 'var(--dg-good)';
const cyl = (x, stroke, label, sub, pistonY, vin, vex, fx) => {
  return R(x, 60, 110, 170, { r: 2, f: 'none' }) +
    R(x + 8, pistonY, 94, 34, { f: 'var(--dg-metal)', r: 3 }) +
    L(x + 55, pistonY + 34, x + 55, 270, { w: 5 }) + C(x + 55, 285, 16, { f: 'none' }) +
    P(`M${x + 20},60 L${x + 20 + (vin ? 6 : 0)},${vin ? 74 : 60}`, { sw: 4, st: vin ? A : 'var(--dg-ink)' }) +
    P(`M${x + 90},60 L${x + 90 - (vex ? 6 : 0)},${vex ? 74 : 60}`, { sw: 4, st: vex ? W : 'var(--dg-ink)' }) +
    (fx || '') + T(x + 55, 30, stroke, { b: 1, s: 14 }) + T(x + 55, 48, sub, { s: 11, c: 'var(--dg-muted)' }) + T(x + 55, 325, label, { s: 11.5 });
};
const d = {};
d['four-stroke'] = S(620, 340,
  cyl(15, '1 Intake', 'piston moves DOWN', 'intake valve open', 150, 1, 0, L(70, 100, 70, 135, { c: A, m: 'arA' })) +
  cyl(165, '2 Compression', 'piston moves UP', 'both valves closed', 80, 0, 0, L(220, 160, 220, 125, { m: 'ar' })) +
  cyl(315, '3 Power', 'gas pushes DOWN', 'spark / self-ignition', 150, 0, 0, `<path d="M355,75 l10,18 l8,-12 l10,20 l8,-14" fill="none" stroke="${W}" stroke-width="2.5"/>` + L(370, 100, 370, 140, { c: W, m: 'arA' })) +
  cyl(465, '4 Exhaust', 'piston moves UP', 'exhaust valve open', 80, 0, 1, L(540, 120, 540, 75, { c: 'var(--dg-muted)', m: 'ar' })),
  'Four-stroke cycle');
d['engine-parts'] = S(600, 380,
  box(170, 20, 260, 50, 'Camshaft(s) + valves|cylinder head') + box(150, 72, 300, 14, '', { f: W }) + T(470, 84, 'head gasket', { a: 'start', s: 12 }) +
  R(170, 88, 260, 170, { f: 'none' }) + T(300, 110, 'Cylinder block (water jacket + oil galleries)', { s: 11.5 }) +
  R(240, 125, 120, 50, { f: 'var(--dg-metal)' }) + L(240, 135, 360, 135) + L(240, 143, 360, 143) + L(240, 151, 360, 151) + T(380, 145, 'piston + rings', { a: 'start', s: 12 }) +
  L(300, 175, 300, 280, { w: 6 }) + T(312, 225, 'connecting rod', { a: 'start', s: 12 }) +
  C(300, 300, 34, { f: 'none' }) + C(300, 300, 8) + T(350, 330, 'crankshaft + bearings', { a: 'start', s: 12 }) +
  R(150, 340, 300, 30, { f: 'var(--dg-fill)', r: 4 }) + T(300, 360, 'sump (oil pan)', { s: 12 }) +
  C(75, 300, 30) + C(75, 45, 22) + P('M75,23 L75,23 M53,45 L45,300 M97,45 L105,300', { st: A, sw: 3 }) + T(75, 200, 'timing', { s: 12, c: A }) + T(75, 216, 'belt/chain', { s: 12, c: A }) + T(75, 249, 'or gears', { s: 11, c: 'var(--dg-muted)' }) +
  C(530, 300, 40, { f: 'none', sw: 3 }) + T(530, 304, 'flywheel', { s: 12 }) + L(334, 300, 490, 300, { w: 4 }),
  'Main engine parts');
d['lubrication'] = S(620, 300,
  box(20, 220, 130, 50, 'Sump|(oil reservoir)') + box(20, 120, 130, 50, 'Strainer +|oil pump') + box(200, 120, 120, 50, 'Relief valve') + box(370, 120, 110, 50, 'Oil filter') +
  box(510, 30, 100, 40, 'Crank|bearings', { s: 11.5 }) + box(510, 85, 100, 40, 'Camshaft /|valve train', { s: 11.5 }) + box(510, 140, 100, 40, 'Turbo', { s: 11.5 }) + box(510, 195, 100, 40, 'Piston|cooling jets', { s: 11.5 }) +
  L(85, 220, 85, 172, { m: 'ar', c: A }) + L(150, 145, 198, 145, { m: 'ar', c: A }) + L(320, 145, 368, 145, { m: 'ar', c: A }) +
  P('M480,145 L495,145 L495,50 L508,50 M495,105 L508,105 M495,160 L508,160 M495,145 L495,215 L508,215', { st: A, m: 'arA' }) +
  P('M260,170 L260,245 L152,245', { st: 'var(--dg-muted)', m: 'ar' }) + T(265, 262, 'excess back to sump', { s: 11, c: 'var(--dg-muted)', a: 'start' }) +
  P('M560,237 C560,290 200,290 152,262', { st: 'var(--dg-muted)', m: 'ar' }) + T(400, 292, 'oil drains back by gravity', { s: 11, c: 'var(--dg-muted)' }) +
  T(425, 105, 'pressure switch → warning light', { s: 11, c: W }),
  'Engine lubrication circuit');
d['cooling'] = S(620, 320,
  box(20, 110, 160, 110, 'ENGINE|water jacket') + box(240, 40, 110, 46, 'Thermostat') + box(430, 60, 160, 200, 'RADIATOR|(air passes|through fins)') +
  C(110, 270, 26) + T(110, 274, 'pump', { s: 11.5 }) + box(240, 230, 110, 40, 'Heater core', { s: 12 }) + box(450, 10, 120, 32, 'Pressure cap', { s: 12 }) +
  box(250, 140, 100, 44, 'Expansion|tank', { s: 11.5 }) +
  P('M180,130 L215,130 L215,63 L238,63', { st: W, m: 'arA' }) + T(200, 30, 'hot ~90 °C', { s: 11, c: W }) +
  P('M350,63 L428,90', { st: W, m: 'arA' }) + P('M430,240 L400,300 L140,300 L128,292', { st: B, m: 'arA' }) + T(300, 316, 'cooled coolant returns via water pump', { s: 11, c: B }) +
  P('M84,270 L50,270 L50,222', { st: B, m: 'arA' }) + P('M180,200 L238,248', { st: W, m: 'arA' }) + P('M350,250 L400,290', { st: B }) +
  P('M215,100 L215,190 L105,190', { st: 'var(--dg-muted)', d: 1 }) + T(150, 102, 'bypass (cold)', { s: 11, c: 'var(--dg-muted)' }) +
  C(600, 160, 14, { f: 'none' }) + T(600, 195, 'fan', { s: 11 }) + L(350, 162, 428, 175, { c: 'var(--dg-muted)', d: 1 }),
  'Cooling system circuit');
d['turbo'] = S(620, 300,
  C(200, 150, 60, { f: 'var(--dg-fill)' }) + C(420, 150, 60, { f: 'var(--dg-fill)' }) + L(260, 150, 360, 150, { w: 8 }) + T(310, 140, 'shaft', { s: 11 }) + T(310, 178, 'oil-fed bearings', { s: 11, c: 'var(--dg-muted)' }) +
  T(200, 145, 'COMPRESSOR', { s: 11.5, b: 1 }) + T(200, 162, 'fresh air', { s: 11 }) + T(420, 145, 'TURBINE', { s: 11.5, b: 1 }) + T(420, 162, 'exhaust gas', { s: 11 }) +
  L(20, 150, 138, 150, { c: B, m: 'arA', w: 3 }) + T(70, 140, 'from air filter', { s: 11 }) +
  P('M200,90 L200,40 L120,40', { st: B, m: 'arA', sw: 3 }) + box(20, 20, 98, 40, 'Intercooler', { s: 11.5 }) + T(70, 85, 'to engine intake', { s: 11, c: B }) +
  L(600, 210, 482, 170, { c: W, m: 'arA', w: 3 }) + T(560, 235, 'from exhaust manifold', { s: 11 }) +
  P('M420,90 L420,40 L560,40', { st: 'var(--dg-muted)', m: 'ar', sw: 3 }) + T(520, 30, 'to exhaust', { s: 11 }) +
  P('M470,195 C520,260 560,260 590,250', { st: W, d: 1 }) + T(500, 285, 'wastegate / VGT controls boost', { s: 11.5, c: W }),
  'Turbocharger principle');
d['fuel-diesel-basic'] = S(620, 260,
  box(10, 90, 100, 70, 'Fuel tank') + box(140, 90, 120, 70, 'Filter +|water|separator', { s: 11.5 }) + box(290, 90, 110, 70, 'Injection|pump', { s: 12 }) + box(430, 30, 80, 40, 'Inj. 1', { s: 11.5 }) + box(430, 80, 80, 40, 'Inj. 2', { s: 11.5 }) + box(430, 130, 80, 40, 'Inj. 3', { s: 11.5 }) + box(430, 180, 80, 40, 'Inj. 4', { s: 11.5 }) +
  L(110, 125, 138, 125, { m: 'ar' }) + L(260, 125, 288, 125, { m: 'ar' }) + P('M400,110 L428,50 M400,118 L428,100 M400,130 L428,150 M400,140 L428,200', { st: W, m: 'arA' }) +
  T(200, 185, 'drain water here', { s: 11, c: B }) + T(200, 200, '+ hand primer on top', { s: 11, c: B }) +
  P('M510,50 L560,50 L560,240 L60,240 L60,162', { st: 'var(--dg-muted)', d: 1, m: 'ar' }) + T(330, 255, 'return / leak-off fuel back to tank', { s: 11, c: 'var(--dg-muted)' }) +
  T(345, 80, 'high pressure →', { s: 11, c: W }),
  'Diesel fuel system');
d['common-rail'] = S(620, 300,
  box(10, 200, 100, 60, 'Tank') + box(130, 200, 110, 60, 'Filter +|water sep.', { s: 12 }) + box(270, 200, 130, 60, 'HP pump|+ SCV', { s: 12 }) +
  R(170, 60, 400, 34, { f: 'var(--dg-metal)', r: 14 }) + T(370, 82, 'COMMON RAIL  250–2 500 bar', { s: 12, b: 1 }) +
  [0, 1, 2, 3].map(i => R(200 + i * 95, 120, 36, 56, { r: 4 }) + T(218 + i * 95, 192, 'inj ' + (i + 1), { s: 11 }) + L(218 + i * 95, 94, 218 + i * 95, 118, { c: W, w: 3 })).join('') +
  L(110, 230, 128, 230, { m: 'ar' }) + L(240, 230, 268, 230, { m: 'ar' }) + P('M335,200 L335,150 L190,150 L190,94', { st: W, sw: 3, m: 'arA' }) +
  box(470, 220, 140, 60, 'ECU|(engine computer)', { s: 12, f: 'var(--dg-fill2)' }) + C(580, 77, 9, { f: A }) + T(585, 50, 'rail pressure sensor', { s: 11, a: 'end' }) +
  P('M580,86 L580,218', { st: A, d: 1 }) + P('M470,250 L420,250 L420,180 M470,240 L400,240', { st: A, d: 1 }) + T(440, 205, 'electric signals', { s: 11, c: A }),
  'Common-rail diesel injection');
d['smoke'] = S(620, 220,
  [['BLACK', '#222', 'too much fuel / too little air'], ['BLUE-GREY', '#7a8fb5', 'burning engine oil'], ['WHITE (hot, sweet)', '#e8e8e8', 'burning coolant'], ['WHITE-GREY (cold diesel)', '#c8c8c8', 'unburnt fuel – glow plugs, timing']].map((s, i) =>
    `<ellipse cx="${80 + i * 155}" cy="80" rx="55" ry="40" fill="${s[1]}" stroke="var(--dg-ink)"/>` + `<ellipse cx="${55 + i * 155}" cy="110" rx="35" ry="22" fill="${s[1]}" opacity=".8"/>` + T(80 + i * 155, 165, s[0], { s: 12, b: 1 }) + T(80 + i * 155, 185, s[2].split(' – ')[0], { s: 10.5 }) + (s[2].includes(' – ') ? T(80 + i * 155, 200, s[2].split(' – ')[1], { s: 10.5 }) : '')).join(''),
  'Reading exhaust smoke colour');
d['brakes'] = S(620, 320,
  box(10, 30, 70, 40, 'Pedal') + box(110, 25, 100, 50, 'Booster|(servo)', { s: 12 }) + box(240, 25, 120, 50, 'Master|cylinder', { s: 12 }) + box(250, 0, 100, 22, 'fluid reservoir', { s: 10.5 }) +
  L(80, 50, 108, 50, { m: 'ar' }) + L(210, 50, 238, 50, { m: 'ar' }) + P('M360,40 L440,40 L440,120', { st: W, sw: 2.5, m: 'arA' }) + P('M360,60 L390,60 L390,230 L220,230', { st: W, sw: 2.5, m: 'arA' }) + T(470, 30, 'circuit 1', { s: 11, c: W }) + T(330, 250, 'circuit 2', { s: 11, c: W }) +
  C(500, 190, 62, { f: 'var(--dg-metal)' }) + C(500, 190, 18) + R(430, 120, 50, 60, { f: 'var(--dg-fill2)' }) + T(455, 115, 'caliper', { s: 11 }) + T(500, 280, 'DISC brake: pads clamp disc', { s: 11.5 }) +
  C(130, 230, 60, { f: 'none', sw: 3 }) + P('M85,215 A48,48 0 0,1 130,182', { st: A, sw: 6 }) + P('M175,215 A48,48 0 0,0 130,182', { st: A, sw: 6 }) + R(118, 175, 24, 14, { f: W }) + T(130, 310, 'DRUM brake: shoes push outward', { s: 11.5 }),
  'Hydraulic brake system');
d['suspension'] = S(620, 300,
  T(150, 22, 'MacPherson strut (cars)', { b: 1 }) + R(140, 40, 20, 140, { f: 'var(--dg-metal)' }) + P('M130,60 l40,10 l-40,10 l40,10 l-40,10 l40,10 l-40,10 l40,10', { st: A, sw: 2.5 }) + T(195, 90, 'coil spring', { a: 'start', s: 11 }) + T(195, 140, 'damper', { a: 'start', s: 11 }) +
  C(150, 230, 45, { f: 'none', sw: 6 }) + P('M150,230 L60,250', { sw: 5 }) + T(70, 275, 'lower arm + ball joint', { s: 11 }) +
  T(460, 22, 'Rigid axle with leaf springs (pickups, trucks)', { b: 1 }) + C(360, 220, 40, { f: 'none', sw: 6 }) + C(560, 220, 40, { f: 'none', sw: 6 }) + L(360, 220, 560, 220, { w: 8 }) + T(460, 240, 'axle housing', { s: 11 }) +
  [0, 1, 2].map(i => P(`M${370 + i * 4},${150 + i * 7} Q460,${120 + i * 7} ${550 - i * 4},${150 + i * 7}`, { st: A, sw: 4 })).join('') + T(460, 115, 'leaf spring pack', { s: 11, c: A }) + R(440, 160, 40, 50, { f: 'none' }) + T(460, 190, 'U-bolts', { s: 10.5 }) +
  L(600, 140, 560, 215, { w: 4 }) + T(600, 130, 'shock', { s: 11 }),
  'Suspension types');
d['alignment'] = S(620, 260,
  T(110, 20, 'TOE (view from above)', { b: 1 }) + R(60, 60, 22, 70, { f: A, r: 4 }) + R(140, 60, 22, 70, { f: A, r: 4 }) + P('M75,60 L85,40 M145,40 L155,60', { st: 'none' }) + `<g transform="rotate(8 71 95)">${R(60, 160, 22, 70, { f: 'none' })}</g>` + T(110, 150, 'toe-in: fronts closer', { s: 11 }) +
  T(320, 20, 'CAMBER (view from front)', { b: 1 }) + `<g transform="rotate(-8 280 130)">${R(268, 70, 24, 110, { f: A, r: 4 })}</g>` + L(320, 60, 320, 200, { d: 1 }) + T(320, 225, 'top tilted in = negative', { s: 11 }) +
  T(520, 20, 'CASTER (view from side)', { b: 1 }) + C(520, 160, 50, { f: 'none', sw: 5 }) + L(495, 60, 545, 230, { c: W, w: 3 }) + L(520, 60, 520, 230, { d: 1 }) + T(520, 245, 'steering axis tilted back', { s: 11 }),
  'Wheel alignment angles');
d['ohms-law'] = S(620, 260,
  P('M70,40 L130,150 L10,150 Z', { f: 'var(--dg-fill)' }) + L(30, 110, 110, 110) + L(70, 110, 70, 150) + T(70, 95, 'V', { s: 22, b: 1 }) + T(45, 140, 'I', { s: 20, b: 1 }) + T(95, 140, 'R', { s: 20, b: 1 }) + T(70, 185, 'V = I × R', { s: 15, b: 1 }) + T(70, 205, 'cover the one you need', { s: 11, c: 'var(--dg-muted)' }) +
  R(220, 40, 60, 100, { f: 'var(--dg-fill2)' }) + T(250, 80, '12 V', { b: 1 }) + T(250, 100, 'battery', { s: 11 }) + P('M280,60 L380,60', { st: W, sw: 2.5, m: 'arA' }) + R(380, 48, 50, 24) + T(405, 65, 'fuse', { s: 11 }) +
  P('M430,60 L500,60 L500,90', { st: W, sw: 2.5 }) + C(500, 110, 20) + P('M486,96 L514,124 M514,96 L486,124') + T(545, 115, 'load', { s: 11, a: 'start' }) +
  P('M500,130 L500,200 L250,200 L250,140', { st: 'var(--dg-muted)', sw: 2.5, m: 'ar' }) + T(380, 220, 'return through chassis ground (–)', { s: 11, c: 'var(--dg-muted)' }) + T(380, 48, 'current flows →', { s: 11, c: W }),
  'Ohm law and simple circuit');
d['starter-circuit'] = S(620, 260,
  box(10, 90, 100, 70, 'Battery|12 V') + box(150, 20, 110, 46, 'Ignition|key / button', { s: 11.5 }) + box(300, 20, 120, 46, 'Starter relay|+ neutral/clutch sw.', { s: 11 }) + box(300, 150, 150, 80, 'Solenoid +|starter motor', { s: 12 }) + C(530, 190, 40, { f: 'none', sw: 3 }) + T(530, 194, 'flywheel', { s: 11 }) +
  P('M110,110 L130,110 L130,43 L148,43', { m: 'ar' }) + L(260, 43, 298, 43, { m: 'ar' }) + P('M360,66 L360,148', { m: 'ar', st: A }) + T(400, 110, 'small current', { s: 11, c: A }) +
  P('M110,140 L250,140 L250,190 L298,190', { st: W, sw: 4, m: 'arA' }) + T(200, 130, 'heavy cable 150–400 A', { s: 11, c: W }) + L(450, 190, 488, 190, { w: 3 }),
  'Starting circuit');
d['relay'] = S(620, 240,
  R(220, 40, 180, 160, { f: 'var(--dg-fill)' }) + T(310, 30, 'RELAY', { b: 1 }) + P('M260,80 l10,-10 l10,20 l10,-20 l10,20 l10,-20 l10,10', { st: A, sw: 2 }) + T(290, 110, 'coil (85–86)', { s: 11, c: A }) +
  L(330, 150, 370, 130, { w: 3 }) + C(330, 150, 4) + C(372, 150, 4) + T(350, 175, 'contacts (30–87)', { s: 11, c: W }) +
  P('M20,80 L258,80', { st: A }) + T(90, 70, 'switch → 86', { s: 11, c: A }) + P('M322,80 L330,80 L330,220 L20,220', { st: A }) + T(90, 210, '85 → ground', { s: 11, c: A }) +
  P('M600,150 L372,150', { st: W, sw: 3 }) + T(520, 140, '87 → load (lamp, fan, pump)', { s: 11, c: W }) + P('M330,150 L330,150 M326,150 L200,150 L200,20 L600,20', { st: W, sw: 3 }) + T(520, 14, '30 ← battery (fused)', { s: 11, c: W }),
  'Relay operation');
d['clutch'] = S(620, 260,
  R(40, 40, 50, 180, { f: 'var(--dg-metal)' }) + T(65, 240, 'flywheel', { s: 11 }) + R(100, 55, 20, 150, { f: A }) + T(110, 30, 'clutch disc', { s: 11, c: A }) + R(130, 50, 30, 160, { f: 'var(--dg-fill2)' }) + T(150, 240, 'pressure plate', { s: 11 }) +
  P('M160,60 Q220,130 160,200', { st: W, sw: 3 }) + T(240, 60, 'diaphragm spring', { s: 11, c: W, a: 'start' }) + R(200, 115, 40, 30) + T(220, 165, 'release bearing', { s: 11 }) + L(0, 130, 40, 130, { w: 6 }) + T(20, 115, 'crank', { s: 11 }) +
  L(120, 130, 420, 130, { w: 6 }) + box(420, 80, 180, 100, 'GEARBOX|input shaft →|gears → output', { s: 12 }) + P('M260,210 L240,150', { st: 'var(--dg-ink)', sw: 4 }) + T(300, 225, 'fork (pedal → hydraulics)', { s: 11 }),
  'Clutch assembly');
d['automatic'] = S(620, 250,
  C(90, 125, 75, { f: 'var(--dg-fill)' }) + T(90, 115, 'Torque', { b: 1, s: 12 }) + T(90, 132, 'converter', { b: 1, s: 12 }) + T(90, 152, 'pump·stator·turbine', { s: 10 }) +
  box(200, 60, 160, 130, 'Planetary gear sets|+ clutches|+ brakes/bands', { s: 12 }) + box(400, 140, 200, 70, 'Valve body + solenoids|(hydraulic control)', { s: 11.5 }) + box(430, 30, 150, 60, 'TCM|transmission computer', { s: 11.5, f: 'var(--dg-fill2)' }) +
  L(165, 125, 198, 125, { w: 5 }) + L(360, 125, 400, 125, { w: 5 }) + T(380, 115, 'out', { s: 11 }) + P('M505,90 L505,138', { st: A, d: 1, m: 'arA' }) + P('M400,175 L362,160', { st: W, sw: 2.5, m: 'arA' }) + T(300, 230, 'ATF = hydraulic medium + lubricant + coolant', { s: 11.5, c: W }),
  'Automatic transmission');
d['differential'] = S(620, 280,
  C(310, 140, 80, { f: 'none', sw: 6, st: A }) + T(310, 45, 'crown wheel (ring gear)', { s: 11.5, c: A }) + R(270, 110, 80, 60, { f: 'var(--dg-fill)' }) + T(310, 145, 'spider gears', { s: 11 }) +
  L(310, 230, 310, 275, { w: 6 }) + C(310, 225, 14, { f: A }) + T(360, 265, 'pinion ← propeller shaft', { s: 11.5, a: 'start' }) +
  L(30, 140, 270, 140, { w: 6 }) + L(350, 140, 590, 140, { w: 6 }) + C(30, 140, 30, { f: 'none', sw: 5 }) + C(590, 140, 30, { f: 'none', sw: 5 }) + T(130, 125, 'left axle shaft', { s: 11 }) + T(490, 125, 'right axle shaft', { s: 11 }) +
  T(310, 20, 'Allows outer wheel to turn faster in a corner', { s: 12, b: 1 }),
  'Differential');
d['efi'] = S(620, 300,
  box(230, 110, 160, 80, 'ECU / ECM|engine computer', { b: 1, f: 'var(--dg-fill2)' }) +
  ['MAF / MAP (air)', 'Coolant temp (ECT)', 'Throttle / pedal', 'Crank + cam position', 'O2 / A-F sensor', 'Knock sensor'].map((s, i) => box(10, 15 + i * 46, 160, 36, s, { s: 11 }) + L(170, 33 + i * 46, 228, 150, { m: 'ar', c: B })).join('') +
  ['Injectors', 'Ignition coils', 'Electronic throttle', 'VVT-i valves', 'Fuel pump relay', 'Fans / EGR / purge'].map((s, i) => box(450, 15 + i * 46, 160, 36, s, { s: 11 }) + L(390, 150, 448, 33 + i * 46, { m: 'arA', c: A })).join('') +
  T(115, 295, 'INPUTS (sensors)', { b: 1, c: B }) + T(530, 295, 'OUTPUTS (actuators)', { b: 1, c: A }),
  'Engine management inputs and outputs');
d['obd'] = S(620, 260,
  R(120, 30, 380, 110, { r: 30, f: 'var(--dg-fill)' }) + Array.from({ length: 16 }, (_, i) => C(165 + (i % 8) * 41, i < 8 ? 65 : 105, 10, { f: [3, 4, 5, 6, 13, 14, 15].includes(i) ? A : 'var(--dg-fill2)' }) + T(165 + (i % 8) * 41, i < 8 ? 69 : 109, i + 1, { s: 10 })).join('') +
  T(310, 165, 'OBD-II connector (DLC) under the dashboard', { b: 1 }) + T(310, 190, 'pin 4/5 ground · 16 battery + · 6 CAN-H · 14 CAN-L · 7/15 K-line', { s: 11.5 }) +
  T(310, 225, 'P0301 → P powertrain · 0 generic · 3 ignition/misfire · 01 cylinder 1', { s: 12, c: W }),
  'OBD-II connector and code structure');
d['canbus'] = S(620, 240,
  L(40, 80, 580, 80, { c: A, w: 3 }) + L(40, 110, 580, 110, { c: B, w: 3 }) + T(600, 84, 'H', { c: A, b: 1 }) + T(600, 114, 'L', { c: B, b: 1 }) +
  R(10, 70, 30, 50, { f: W }) + T(25, 140, '120 Ω', { s: 11 }) + R(580, 70, 30, 50, { f: W }) + T(595, 140, '120 Ω', { s: 11 }) +
  ['ECM', 'TCM', 'ABS', 'BCM', 'Cluster'].map((s, i) => box(80 + i * 100, 160, 80, 46, s, { s: 12 }) + L(120 + i * 100, 80, 120 + i * 100, 158) + L(126 + i * 100, 110, 126 + i * 100, 158)).join('') +
  T(310, 40, 'Twisted pair · resting ≈2.5 V · ≈60 Ω between H and L (battery off)', { s: 12, b: 1 }),
  'CAN bus network');
d['egr-dpf'] = S(620, 260,
  box(20, 100, 120, 70, 'Engine') + box(180, 20, 110, 46, 'EGR valve|+ cooler', { s: 11.5 }) + box(200, 160, 100, 46, 'Turbo', { s: 12 }) + box(330, 160, 80, 46, 'DOC', { s: 12 }) + box(430, 160, 80, 46, 'DPF', { s: 12, f: 'var(--dg-fill2)' }) + box(530, 160, 80, 46, 'SCR', { s: 12 }) + C(520, 120, 12, { f: B }) + T(520, 100, 'AdBlue', { s: 11, c: B }) +
  P('M140,150 L198,180', { st: W, m: 'arA' }) + L(300, 183, 328, 183, { m: 'ar' }) + L(410, 183, 428, 183, { m: 'ar' }) + L(510, 183, 528, 183, { m: 'ar' }) + P('M140,115 L180,60', { st: W, m: 'arA' }) + P('M235,20 L235,8 L60,8 L60,98', { st: W, d: 1, m: 'arA' }) + T(150, 0, '', {}) + T(150, 24, 'exhaust back to intake', { s: 11, c: W }) +
  T(470, 230, 'traps soot → burns it (regeneration)', { s: 11 }) + T(570, 230, 'NOx → N₂ + H₂O', { s: 11 }),
  'EGR, DPF and SCR emission systems');
d['ac'] = S(620, 300,
  box(20, 120, 120, 60, 'Compressor', { b: 1 }) + box(230, 20, 160, 50, 'Condenser (front)|releases heat', { s: 11.5 }) + box(470, 100, 130, 50, 'Receiver-|drier', { s: 11.5 }) + box(460, 210, 150, 50, 'Expansion valve', { s: 11.5 }) + box(220, 220, 170, 60, 'Evaporator (dash)|absorbs cabin heat', { s: 11.5 }) +
  P('M80,120 L80,45 L228,45', { st: W, sw: 3, m: 'arA' }) + T(130, 35, 'hot high-pressure gas', { s: 11, c: W }) + P('M390,45 L535,45 L535,98', { st: W, sw: 3, m: 'arA' }) + T(560, 75, 'liquid', { s: 11, c: W }) +
  L(535, 150, 535, 208, { c: W, w: 3, m: 'arA' }) + P('M460,240 L392,248', { st: B, sw: 3, m: 'arA' }) + T(430, 280, 'cold low pressure', { s: 11, c: B }) + P('M220,250 L80,250 L80,182', { st: B, sw: 3, m: 'arA' }) + T(150, 268, 'cool gas returns', { s: 11, c: B }),
  'Air conditioning refrigerant cycle');
d['air-brakes'] = S(620, 300,
  box(10, 20, 110, 44, 'Compressor', { s: 12 }) + box(150, 20, 100, 44, 'Air dryer', { s: 12 }) + box(280, 20, 140, 44, 'Protection valve', { s: 11.5 }) + box(450, 10, 150, 30, 'Tank: front circuit', { s: 11 }) + box(450, 50, 150, 30, 'Tank: rear circuit', { s: 11 }) + box(450, 90, 150, 30, 'Park / trailer', { s: 11 }) +
  L(120, 42, 148, 42, { m: 'ar' }) + L(250, 42, 278, 42, { m: 'ar' }) + P('M420,30 L448,25 M420,42 L448,65 M420,55 L448,105', { m: 'ar' }) +
  box(200, 150, 140, 46, 'Foot brake valve', { s: 12 }) + box(400, 150, 200, 46, 'Relay valves', { s: 12 }) + box(400, 230, 200, 56, 'Brake chamber →|slack adjuster → S-cam', { s: 11.5 }) + box(30, 230, 220, 56, 'Spring brake: spring APPLIES,|air RELEASES (fail-safe)', { s: 11, f: 'var(--dg-fill2)' }) +
  P('M525,120 L525,140 L270,140 L270,148', { st: W, d: 1 }) + L(340, 173, 398, 173, { m: 'ar', c: W }) + L(500, 196, 500, 228, { m: 'ar', c: W }) + T(140, 135, 'working pressure ≈ 8–10 bar', { s: 12, c: W, b: 1 }),
  'Truck air brake system');
d['hydraulics'] = S(620, 260,
  box(10, 160, 110, 70, 'Tank +|filter', { s: 12 }) + C(185, 195, 35) + T(185, 199, 'pump', { s: 12 }) + box(270, 150, 140, 90, 'Control valve|(joystick pilot)', { s: 12 }) + box(250, 30, 60, 30, 'relief', { s: 11 }) +
  R(450, 40, 160, 50, { f: 'var(--dg-fill)' }) + R(460, 48, 30, 34, { f: 'var(--dg-metal)' }) + L(490, 65, 600, 65, { w: 5 }) + T(530, 108, 'cylinder (boom, bucket)', { s: 11 }) + C(530, 190, 30) + T(530, 240, 'hydraulic motor (travel, swing)', { s: 11 }) +
  L(120, 195, 148, 195, { m: 'ar' }) + L(220, 195, 268, 195, { m: 'ar', c: W, w: 3 }) + P('M410,170 L460,90', { st: W, sw: 3, m: 'arA' }) + P('M410,210 L498,195', { st: W, sw: 3, m: 'arA' }) + P('M240,180 L240,60 L250,60', { st: W, d: 1 }) +
  P('M340,240 L340,255 L60,255 L60,232', { st: 'var(--dg-muted)', m: 'ar' }) + T(200, 20, 'Force = pressure × area · up to ≈350 bar', { s: 12, b: 1 }),
  'Machine hydraulic circuit');
d['vehicle-systems'] = S(620, 280,
  P('M60,190 L100,120 L230,95 L400,95 L500,130 L580,145 L590,190 Z', { f: 'var(--dg-fill)' }) + C(160, 200, 34, { f: 'var(--dg-fill2)', sw: 4 }) + C(480, 200, 34, { f: 'var(--dg-fill2)', sw: 4 }) +
  R(460, 130, 90, 45, { f: W }) + T(505, 158, 'engine', { s: 12, b: 1 }) + L(460, 165, 200, 175, { w: 4, c: A }) + T(330, 195, 'drivetrain', { s: 12, c: A, b: 1 }) + R(300, 110, 80, 40, { f: 'none', st: B }) + T(340, 135, 'cabin', { s: 11, c: B }) +
  T(160, 260, 'brakes · suspension · steering · tyres = chassis', { s: 11.5 }) + T(320, 40, 'body (carrosserie) · electrics · comfort & safety', { s: 11.5 }) + T(545, 120, 'battery', { s: 11 }) + C(560, 135, 6, { f: B }),
  'Vehicle main systems');
d['fluids'] = S(620, 250,
  R(60, 40, 500, 180, { f: 'var(--dg-fill)', r: 20 }) + T(310, 30, 'Engine bay – typical locations (check your manual)', { s: 12, b: 1 }) +
  [['Coolant', 90, 70, '#e8549a'], ['Oil cap', 300, 80, '#d9a520'], ['Dipstick', 260, 150, '#d9a520'], ['Brake fluid', 470, 70, '#cdbf8a'], ['Washer', 110, 170, '#4aa3ff'], ['Power steering', 450, 170, '#c0392b'], ['Battery', 500, 120, '#888']].map(f => C(f[1], f[2], 14, { f: f[3] }) + T(f[1], f[2] + 32, f[0], { s: 11.5 })).join(''),
  'Fluid check locations');
d['jackstand'] = S(620, 260,
  P('M40,120 L560,120 L560,90 L80,90 Z', { f: 'var(--dg-fill)' }) + T(320, 82, 'vehicle frame / lifting point', { s: 12 }) + L(0, 240, 620, 240, { w: 3 }) +
  P('M120,240 L150,140 L190,140 L220,240', { f: 'var(--dg-metal)' }) + R(140, 120, 60, 20, { f: G }) + T(170, 255, 'AXLE STAND ✓', { s: 12, b: 1, c: G }) +
  R(380, 200, 140, 40, { f: 'var(--dg-fill2)' }) + L(450, 200, 450, 122, { w: 8 }) + T(450, 255, 'jack – lifting only ✗', { s: 12, b: 1, c: W }) +
  P('M30,240 L60,200 L80,240 Z', { f: A }) + T(55, 192, 'chock', { s: 11 }),
  'Safe lifting with axle stands');
d['warning-lights'] = S(620, 240,
  [['RED', W, 'stop safely now', ['oil pressure', 'temperature', 'charging', 'brake']], ['AMBER', '#e8a400', 'check soon', ['check engine', 'ABS', 'glow plug', 'tyre pressure']], ['GREEN / BLUE', G, 'information', ['lights on', 'indicators', 'cruise', '4WD active']]].map((c, i) =>
    R(15 + i * 202, 20, 185, 200, { f: 'var(--dg-fill)' }) + C(108 + i * 202, 58, 22, { f: c[1], st: 'none' }) + T(108 + i * 202, 102, c[0], { b: 1 }) + T(108 + i * 202, 120, c[2], { s: 11.5, c: 'var(--dg-muted)' }) + c[3].map((s, j) => T(108 + i * 202, 148 + j * 18, s, { s: 11.5 })).join('')).join(''),
  'Warning light colours');
d['noise-map'] = S(620, 260,
  P('M60,170 L100,110 L230,90 L400,90 L500,120 L580,135 L590,170 Z', { f: 'var(--dg-fill)' }) + C(160, 180, 32, { f: 'var(--dg-fill2)', sw: 4 }) + C(480, 180, 32, { f: 'var(--dg-fill2)', sw: 4 }) +
  [[505, 110, 'knock / tick → engine'], [480, 225, 'grind when braking → pads'], [160, 225, 'hum with speed → bearing'], [310, 190, 'clunk on take-off → propshaft'], [560, 60, 'squeal at start → belt'], [100, 60, 'rattle on bumps → links'], [470, 15, 'click turning → CV joint']].map(n => C(n[0], n[1], 6, { f: W, st: 'none' }) + T(n[0], n[1] - 10, n[2], { s: 11 })).join(''),
  'Noise location guide');
d['decision'] = S(620, 260,
  box(220, 10, 180, 40, 'Mechanic recommends', { s: 12, b: 1 }) + box(30, 90, 170, 50, 'Evidence shown?|measurement / part / code', { s: 11 }) + box(225, 90, 170, 50, 'Safety-critical?|brakes, steering, tyres', { s: 11 }) + box(420, 90, 170, 50, 'Matches schedule|or known fault?', { s: 11 }) +
  L(310, 50, 115, 88, { m: 'ar' }) + L(310, 50, 310, 88, { m: 'ar' }) + L(310, 50, 505, 88, { m: 'ar' }) +
  box(30, 190, 170, 50, 'No → ask to see it|before agreeing', { s: 11, f: 'var(--dg-fill2)' }) + box(225, 190, 170, 50, 'Yes → repair now', { s: 11, f: 'var(--dg-fill2)' }) + box(420, 190, 170, 50, 'No → ask why, get|a second opinion', { s: 11, f: 'var(--dg-fill2)' }) +
  L(115, 140, 115, 188, { m: 'ar' }) + L(310, 140, 310, 188, { m: 'ar' }) + L(505, 140, 505, 188, { m: 'ar' }),
  'Judging a recommendation');
return d;
})();
