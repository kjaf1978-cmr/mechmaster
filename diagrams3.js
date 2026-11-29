// Detailed diagrams, batch 3 (v1.3). Override simple versions in diagrams.js.
(() => {
const defs = `<defs>
<marker id="m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--dg-ink)"/></marker>
<marker id="m3r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#d62828"/></marker>
<marker id="m3b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#1d6fd8"/></marker>
<marker id="m3o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#c88a00"/></marker>
<marker id="m3g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#666"/></marker>
<linearGradient id="hSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b939c"/><stop offset=".45" stop-color="#e3e7eb"/><stop offset="1" stop-color="#7d858e"/></linearGradient>
<linearGradient id="hSteelV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7eb"/><stop offset="1" stop-color="#868e97"/></linearGradient>
<linearGradient id="hAlu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dde1e6"/><stop offset="1" stop-color="#a9b0b8"/></linearGradient>
<linearGradient id="hIron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b8189"/><stop offset="1" stop-color="#4b5058"/></linearGradient>
<linearGradient id="hOil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b84a"/><stop offset="1" stop-color="#b8860b"/></linearGradient>
<linearGradient id="hHot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f77f00"/><stop offset="1" stop-color="#d62828"/></linearGradient>
<linearGradient id="hCold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fc1ff"/><stop offset="1" stop-color="#3a86e8"/></linearGradient>
<linearGradient id="hRubber" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a4a"/><stop offset="1" stop-color="#222"/></linearGradient>
<pattern id="hFins" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#c9ced4"/><line x1="0" y1="0" x2="0" y2="6" stroke="#8a9098" stroke-width="1.4"/></pattern>
<pattern id="hWater" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#bcd8f5"/><path d="M0,5 q2.5,-3 5,0 t5,0" fill="none" stroke="#7fa9d8" stroke-width="1"/></pattern>
<pattern id="hHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#9aa1a9"/><line x1="0" y1="0" x2="0" y2="6" stroke="#6e757d" stroke-width="2"/></pattern>
<pattern id="hHoney" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#d8d2c4"/><rect x="1" y="1" width="10" height="10" fill="none" stroke="#9c937f"/></pattern>
</defs>`;
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 14}" text-anchor="${o.a || 'middle'}" fill="${o.c || 'var(--dg-ink)'}" font-weight="${o.b ? 700 : 400}" font-family="Barlow,Arial,sans-serif">${t}</text>`;
const N = (n, px, py, lx, ly) => `<line x1="${px}" y1="${py}" x2="${lx}" y2="${ly}" stroke="var(--dg-ink)" stroke-width="1.2"/><circle cx="${px}" cy="${py}" r="3" fill="var(--dg-ink)"/><circle cx="${lx}" cy="${ly}" r="12" fill="var(--dg-warn)"/><text x="${lx}" y="${ly + 5}" font-size="13" text-anchor="middle" fill="#fff" font-weight="700" font-family="Barlow,Arial,sans-serif">${n}</text>`;
const P = (d, f = 'none', st = 'var(--dg-ink)', sw = 1.5, extra = '') => `<path d="${d}" fill="${f}" stroke="${st}" stroke-width="${sw}" ${extra}/>`;
const R = (x, y, w, h, f, r = 2, st = 'var(--dg-ink)', sw = 1.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
const C = (x, y, r, f, st = 'var(--dg-ink)', sw = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
const L = (x1, y1, x2, y2, col = 'var(--dg-ink)', sw = 1.5, m = '', dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${sw}" ${m ? `marker-end="url(#${m})"` : ''} ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
const coil = (x1, y1, x2, y2, n, w, col = '#c0392b', sw = 3) => { let d = `M${x1},${y1}`; const dx = (x2 - x1) / n, dy = (y2 - y1) / n; const Ln = Math.hypot(x2 - x1, y2 - y1), ux = -(y2 - y1) / Ln * w, uy = (x2 - x1) / Ln * w; for (let i = 0; i < n; i++) d += ` L${x1 + dx * (i + .5) + ux * (i % 2 ? -1 : 1)},${y1 + dy * (i + .5) + uy * (i % 2 ? -1 : 1)}`; return P(d + ` L${x2},${y2}`, 'none', col, sw); };
const gear = (cx, cy, r, teeth, f = 'url(#hSteelV)') => { let d = ''; for (let i = 0; i < teeth * 2; i++) { const a = i * Math.PI / teeth, rr = i % 2 ? r : r * 1.14; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1); } return P(d + 'Z', f); };
const LEG = (x, y, items, cols = 2, colw = 400, rowh = 22) => { const per = Math.ceil(items.length / cols); return items.map((t, i) => { const cx = x + Math.floor(i / per) * colw, cy = y + (i % per) * rowh; return `<circle cx="${cx + 10}" cy="${cy - 5}" r="10" fill="var(--dg-warn)"/><text x="${cx + 10}" y="${cy}" font-size="12" text-anchor="middle" fill="#fff" font-weight="700" font-family="Barlow,Arial,sans-serif">${i + 1}</text>` + T(cx + 26, cy, t, { a: 'start', s: 13.5 }); }).join(''); };
const KEY = (x, _y, items) => y => { let cx = x; return items.map(([col, t, dash]) => { const s = `<line x1="${cx}" y1="${y - 4}" x2="${cx + 26}" y2="${y - 4}" stroke="${col}" stroke-width="4" ${dash ? 'stroke-dasharray="6 4"' : ''}/>` + T(cx + 32, y, t, { a: 'start', s: 12.5 }); cx += 50 + t.length * 7.2; return s; }).join(''); };
// FIG: drawing height h, optional key line, legend items
const FIG = (w, h, body, title, legend = [], key = '', cols = 2) => {
  const rows = Math.ceil(legend.length / cols); const keyH = key ? 30 : 0; const H = h + keyH + (legend.length ? rows * 22 + 24 : 10);
  return `<svg viewBox="0 0 ${w} ${H}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" class="dg">${defs}<title>${title}</title><rect width="${w}" height="${H}" fill="var(--dg-fill)" rx="8"/>${body}${key ? `<g>${key(h + 18)}</g>` : ''}${LEG(30, h + keyH + 22, legend, cols, (w - 40) / cols)}</svg>`;
};
const OIL = '#c88a00', HOT = '#d62828', COLD = '#1d6fd8', AIR = '#1d6fd8';

// 1 LUBRICATION
DG['lubrication'] = FIG(820, 560,
  // block & head outline
  P('M240,60 L600,60 L620,330 L220,330 Z', 'url(#hAlu)', 'var(--dg-ink)', 1.5, 'opacity=".45"') + R(300, 70, 240, 30, 'url(#hSteelV)', 6) + T(420, 90, 'camshaft(s) + valve train', { s: 12 }) +
  R(320, 140, 70, 110, '#f2f2f2', 0) + R(450, 140, 70, 110, '#f2f2f2', 0) + R(326, 170, 58, 40, 'url(#hAlu)', 3) + R(456, 190, 58, 40, 'url(#hAlu)', 3) +
  // crankshaft with mains
  L(260, 330, 580, 330, '#555', 10) + [280, 420, 560].map(x => R(x - 16, 318, 32, 24, '#aaa', 3)).join('') + C(355, 345, 12, '#888') + C(485, 315, 12, '#888') +
  // sump
  P('M220,360 L620,360 L600,480 Q420,515 240,480 Z', 'url(#hAlu)') + P('M232,440 Q420,480 608,440 L600,480 Q420,515 240,480 Z', 'url(#hOil)', 'none') +
  // pickup strainer
  R(395, 462, 50, 18, '#777', 4) + P('M420,462 L420,420 L170,420', 'none', OIL, 5) +
  // oil pump (gear pump)
  C(150, 420, 30, 'url(#hIron)') + gear(140, 412, 11, 9) + gear(162, 430, 11, 9) +
  // relief valve
  R(105, 470, 60, 24, 'url(#hSteelV)', 4) + coil(112, 482, 150, 482, 6, 6, '#c0392b', 2) + P('M150,450 L150,470', 'none', OIL, 3) + P('M135,494 L135,520 L250,520 L250,490', 'none', OIL, 2.5, 'stroke-dasharray="6 4" marker-end="url(#m3o)"') +
  // filter with bypass
  P('M150,390 L150,300 L120,300', 'none', OIL, 5) + R(40, 240, 80, 110, 'url(#hSteel)', 10) + R(55, 255, 50, 80, '#e9e2cc', 4, '#9c937f') + T(80, 368, 'filter', { s: 12 }) +
  // oil cooler
  R(40, 140, 80, 60, 'url(#hFins)', 4) + T(80, 135, 'oil cooler', { s: 12 }) + P('M80,240 L80,202', 'none', OIL, 5) +
  // main gallery
  P('M80,140 L80,115 L200,115 L200,290 L640,290', 'none', OIL, 6) +
  // branches
  [280, 420, 560].map(x => P(`M${x},290 L${x},318`, 'none', OIL, 4, 'marker-end="url(#m3o)"')).join('') +
  P('M200,115 L200,85 L300,85', 'none', OIL, 4, 'marker-end="url(#m3o)"') +
  P('M640,290 L700,290 L700,170', 'none', OIL, 4) + R(670, 120, 90, 50, 'url(#hSteel)', 8) + C(715, 145, 14, '#bbb') + T(715, 110, 'turbo bearings', { s: 12 }) + P('M715,170 L715,250 L640,350', 'none', OIL, 2.5, 'stroke-dasharray="6 4" marker-end="url(#m3o)"') +
  // piston cooling jets
  P('M350,290 L350,262', 'none', OIL, 3) + P('M350,262 Q352,240 356,215', 'none', OIL, 2, 'stroke-dasharray="3 3"') + P('M485,290 L485,262', 'none', OIL, 3) + P('M485,262 Q487,248 488,233', 'none', OIL, 2, 'stroke-dasharray="3 3"') +
  // pressure switch & lamp
  C(240, 290, 9, '#333') + L(240, 281, 240, 230, '#333', 1.5) + C(240, 215, 15, '#d62828') + T(240, 220, '!', { c: '#fff', b: 1 }) + T(222, 200, 'warning light', { a: 'end', s: 12 }) +
  // drain back
  P('M560,100 Q610,150 600,360', 'none', OIL, 2.5, 'stroke-dasharray="6 4" marker-end="url(#m3o)"') +
  T(420, 30, 'Engine lubrication circuit (pressure-fed)', { b: 1, s: 17 }) +
  N(1, 420, 470, 470, 545) + N(2, 420, 495, 330, 545) + N(3, 150, 420, 60, 430) + N(4, 135, 482, 60, 500) + N(5, 80, 295, 30, 290) + N(6, 80, 170, 30, 170) + N(7, 300, 290, 300, 260) +
  N(8, 420, 330, 400, 380) + N(9, 355, 345, 520, 380) + N(10, 420, 85, 460, 45) + N(11, 715, 145, 780, 145) + N(12, 352, 240, 300, 175) + N(13, 240, 290, 190, 250) + N(14, 600, 300, 660, 230),
  'Engine lubrication circuit',
  ['Sump (oil pan) – oil reservoir', 'Pick-up strainer', 'Oil pump (gear type, crank driven)', 'Pressure relief valve – limits maximum pressure', 'Oil filter with bypass valve', 'Oil cooler (heat exchanger with coolant)', 'Main oil gallery', 'Main bearings', 'Big-end bearings (fed through drilled crankshaft)', 'Camshaft bearings and valve train', 'Turbocharger bearings (oil cools the turbo too)', 'Piston cooling jets (diesels)', 'Oil pressure switch → red warning light', 'Oil drains back to the sump by gravity'],
  KEY(40, '__Y__', [[OIL, 'oil under pressure'], [OIL, 'drain / relief return (no pressure)', 1]]));

// 2 COOLING
DG['cooling'] = FIG(860, 560,
  T(430, 30, 'Engine cooling system (engine at operating temperature, thermostat open)', { b: 1, s: 16 }) +
  // engine
  R(40, 150, 260, 200, 'url(#hIron)', 10) + R(60, 170, 220, 160, 'url(#hWater)', 6) + [90, 150, 210].map(x => R(x, 190, 40, 120, '#d9dde2', 4)).join('') + T(170, 375, 'engine block + head (water jacket)', { s: 12 }) +
  // water pump
  C(110, 410, 34, 'url(#hSteel)') + [...Array(6)].map((_, i) => L(110, 410, 110 + 26 * Math.cos(i * 1.047), 410 + 26 * Math.sin(i * 1.047), '#555', 3)).join('') + C(110, 410, 6, '#333') +
  // thermostat housing
  R(270, 95, 90, 60, 'url(#hAlu)', 8) + P('M290,125 L340,125', 'none', '#333', 3) + C(315, 125, 10, '#c8a24a') + T(315, 85, 'thermostat', { s: 12 }) +
  // upper hose to radiator
  P('M360,115 Q470,80 560,110', 'none', HOT, 9, 'stroke-linecap="round"') + P('M360,115 Q470,80 560,110', 'none', 'url(#hHot)', 0) +
  // radiator
  R(560, 90, 40, 330, 'url(#hAlu)', 6) + R(600, 100, 150, 310, 'url(#hFins)', 0) + R(750, 90, 40, 330, 'url(#hAlu)', 6) +
  // cap
  R(570, 60, 24, 30, '#333', 6) + coil(582, 62, 582, 88, 4, 6, '#c0392b', 2) +
  // expansion tank
  R(640, 450, 120, 70, '#f5f7fa', 10) + R(640, 485, 120, 35, '#bcd8f5', 0, 'none') + L(650, 470, 750, 470, 'var(--dg-muted)', 1, '', '4 3') + T(700, 466, 'MAX', { s: 10 }) + L(650, 505, 750, 505, 'var(--dg-muted)', 1, '', '4 3') + T(700, 515, 'MIN', { s: 10 }) +
  P('M582,60 L582,40 L800,40 L800,470 L760,470', 'none', '#888', 2.5, 'stroke-dasharray="6 4"') +
  // lower hose back to pump
  P('M770,420 Q770,520 520,540 Q200,560 110,446', 'none', COLD, 9, 'stroke-linecap="round"') +
  // fan
  C(830, 260, 26, 'none', '#555', 2) + P('M830,236 Q850,250 830,260 Q810,270 830,284 M806,250 Q820,240 830,260 Q840,280 854,270', 'none', '#555', 4) + T(830, 305, 'fan', { s: 12 }) +
  [...Array(5)].map((_, i) => L(845, 150 + i * 45, 805, 150 + i * 45, '#7aa7d6', 2, 'm3b')).join('') + T(820, 135, 'air', { s: 11, c: COLD }) +
  // heater core
  R(380, 220, 90, 60, 'url(#hFins)', 4) + T(425, 300, 'heater core', { s: 12 }) + P('M300,200 L378,240', 'none', HOT, 5) + P('M470,260 Q520,300 470,330 L300,330', 'none', COLD, 5) +
  // bypass
  P('M270,140 L240,140 L240,160', 'none', '#888', 3, 'stroke-dasharray="5 4"') +
  // temp sensor
  C(300, 180, 8, '#2d6cdf') + L(308, 180, 360, 180, '#2d6cdf', 1.5, '', '3 3') + T(365, 184, 'to gauge / ECU / fan control', { a: 'start', s: 11.5, c: '#2d6cdf' }) +
  N(1, 110, 410, 50, 470) + N(2, 170, 250, 40, 110) + N(3, 315, 125, 380, 165) + N(4, 460, 92, 460, 140) + N(5, 680, 260, 680, 330) + N(6, 582, 75, 520, 65) + N(7, 700, 500, 560, 500) + N(8, 830, 260, 830, 345) + N(9, 425, 250, 425, 350) + N(10, 300, 180, 330, 230) + N(11, 520, 538, 470, 470) + N(12, 240, 150, 210, 115),
  'Engine cooling system',
  ['Water pump (belt or timing-belt driven) circulates coolant', 'Water jacket around cylinders and in the head', 'Thermostat – opens at about 82–90 °C', 'Upper (hot) hose to radiator', 'Radiator core – tubes and fins release heat to the air', 'Pressure cap (about 0.9–1.4 bar) raises boiling point', 'Expansion tank – check level cold between MIN and MAX', 'Cooling fan (electric or viscous) – essential in traffic', 'Heater core – heats the cabin', 'Coolant temperature sensor', 'Lower (cooled) hose back to the pump', 'Bypass – circulation while thermostat is closed'],
  KEY(40, '__Y__', [[HOT, 'hot coolant (~90–105 °C)'], [COLD, 'cooled coolant'], ['#888', 'overflow / bypass', 1]]));

// 3 TURBO
DG['turbo'] = FIG(860, 520,
  T(430, 28, 'Turbocharger cutaway and air path', { b: 1, s: 17 }) +
  // compressor housing (volute)
  P('M180,120 Q90,130 90,220 Q90,320 200,320 L260,320 L260,120 Z', 'url(#hAlu)') + P('M250,170 L180,170 Q150,175 150,220 Q150,265 180,270 L250,270', 'none', '#888', 1.5) +
  // compressor wheel
  P('M250,160 L250,280 L215,265 L205,220 L215,175 Z', 'url(#hSteelV)') + [180, 200, 220, 240, 260].map(y => L(250, y - 10, 212, y - 5, '#666', 1.5)).join('') +
  // centre housing
  R(260, 175, 200, 90, 'url(#hIron)', 4) + R(280, 190, 40, 60, '#aaa', 3) + R(400, 190, 40, 60, '#aaa', 3) + 
  // shaft
  R(240, 212, 320, 16, 'url(#hSteelV)', 6) +
  // oil in/out
  P('M360,110 L360,175', 'none', OIL, 6, 'marker-end="url(#m3o)"') + T(360, 100, 'oil in', { s: 12, c: OIL }) + P('M360,265 L360,330', 'none', OIL, 6, 'marker-end="url(#m3o)"') + T(360, 348, 'oil drain', { s: 12, c: OIL }) +
  // turbine housing
  P('M460,120 L540,120 Q640,120 640,220 Q640,320 540,320 L460,320 Z', 'url(#hIron)') + P('M470,165 L540,165 Q590,170 590,220 Q590,270 540,275 L470,275', 'none', '#bbb', 1.5) +
  // turbine wheel
  P('M470,160 L470,280 L520,265 L530,220 L520,175 Z', 'url(#hSteelV)') + [180, 200, 220, 240, 260].map(y => L(470, y - 10, 518, y - 5, '#666', 1.5)).join('') +
  // wastegate
  P('M600,300 L660,360', 'none', '#555', 4) + R(650, 350, 60, 40, 'url(#hSteel)', 6) + R(660, 390, 40, 30, 'url(#hSteelV)', 20) + T(680, 440, 'wastegate actuator', { s: 12 }) + P('M600,290 l20,-10 l6,14 z', '#777') +
  // air in
  P('M20,220 L88,220', 'none', AIR, 6, 'marker-end="url(#m3b)"') + T(45, 205, 'filtered', { s: 11, c: AIR }) + T(45, 245, 'air in', { s: 11, c: AIR }) +
  // compressed air out (up)
  P('M140,120 L140,60 L60,60', 'none', AIR, 7, 'marker-end="url(#m3b)"') + T(160, 66, 'boost air → intercooler → engine', { s: 12, c: AIR, a: 'start' }) +
  // exhaust in (from bottom)
  P('M560,470 L560,322', 'none', HOT, 7, 'marker-end="url(#m3r)"') + T(560, 490, 'exhaust from manifold', { s: 12, c: HOT }) +
  // exhaust out
  P('M640,220 L760,220', 'none', '#666', 7, 'marker-end="url(#m3g)"') + T(720, 205, 'to exhaust', { s: 12 }) +
  // VGT inset
  C(770, 380, 60, 'none', 'var(--dg-ink)', 1.5) + C(770, 380, 22, 'url(#hSteelV)') + [...Array(10)].map((_, i) => { const a = i * Math.PI / 5, x = 770 + 42 * Math.cos(a), y = 380 + 42 * Math.sin(a); return `<rect x="${x - 3}" y="${y - 11}" width="6" height="22" fill="#555" transform="rotate(${i * 36 + 30} ${x} ${y})"/>`; }).join('') + T(770, 460, 'VGT: movable vanes', { s: 12, b: 1 }) + T(770, 476, '(instead of wastegate)', { s: 11 }) +
  N(1, 220, 220, 180, 380) + N(2, 140, 280, 60, 330) + N(3, 300, 220, 300, 400) + N(4, 400, 220, 420, 400) + N(5, 360, 140, 420, 90) + N(6, 500, 220, 500, 400) + N(7, 600, 200, 680, 160) + N(8, 680, 370, 740, 290) + N(9, 770, 345, 830, 320),
  'Turbocharger cutaway',
  ['Compressor wheel (aluminium) – pushes air into engine', 'Compressor housing (volute)', 'Shaft – up to about 200 000 rpm', 'Floating bearings in oil film', 'Oil feed from engine – oil quality is critical', 'Turbine wheel driven by exhaust gas', 'Turbine housing (very hot, 600–900 °C)', 'Wastegate – bypasses exhaust to limit boost', 'Variable geometry vanes (VGT) – stick when sooted'],
  KEY(40, '__Y__', [[AIR, 'fresh/boost air'], [HOT, 'exhaust gas in'], [OIL, 'engine oil']]));

// 4 DIESEL ROTARY PUMP SYSTEM (fuel-diesel-basic)
DG['fuel-diesel-basic'] = FIG(860, 560,
  T(430, 28, 'Diesel fuel system with rotary (VE-type) injection pump', { b: 1, s: 17 }) +
  // tank
  P('M20,400 L170,400 L180,500 L10,500 Z', 'url(#hAlu)') + P('M14,450 L176,450 L180,500 L10,500 Z', '#e9d27a', 'none') + T(95, 425, 'TANK', { b: 1, s: 13 }) +
  // sedimenter/filter
  R(220, 330, 80, 130, 'url(#hSteel)', 10) + R(232, 410, 56, 40, 'url(#hWater)', 6) + R(240, 300, 40, 30, '#444', 6) + C(260, 296, 8, '#666') + C(260, 456, 5, '#222') + T(260, 480, 'filter +', { s: 12 }) + T(260, 495, 'water bowl', { s: 12 }) +
  P('M95,400 L95,315 L220,315', 'none', '#c8a400', 4) + P('M300,380 L360,380', 'none', '#c8a400', 4) +
  // VE pump body
  R(360, 300, 320, 160, 'url(#hAlu)', 14) + R(380, 360, 80, 60, 'url(#hSteelV)', 4) + [...Array(4)].map((_, i) => R(388 + i * 18, 372, 10, 36, '#777', 2)).join('') + T(420, 435, 'vane feed pump', { s: 11 }) +
  R(470, 365, 110, 40, 'url(#hSteel)', 4) + T(525, 420, 'cam plate + roller', { s: 11 }) +
  R(590, 345, 70, 70, 'url(#hIron)', 6) + R(605, 370, 40, 20, '#ddd', 3) + T(625, 430, 'plunger + distributor head', { s: 11 }) +
  R(470, 310, 80, 40, '#d8dde2', 6) + coil(480, 330, 540, 330, 6, 8, '#c0392b', 2) + T(510, 300, 'governor', { s: 11 }) +
  R(610, 280, 40, 30, '#333', 4) + T(630, 272, 'fuel cut solenoid', { s: 11 }) +
  R(380, 458, 120, 22, '#999', 4) + T(440, 498, 'timing advance piston', { s: 11 }) + L(330, 380, 362, 380, '#555', 10) + T(330, 405, 'drive', { s: 11 }) +
  // HP lines to nozzles
  [0, 1, 2, 3].map(i => P(`M${660},${360 + i * 12} Q${720},${300 - i * 40} ${740 + i * 0},${170 - i * 30}`, 'none', HOT, 3)).join('') +
  // nozzle cutaway
  R(730, 50, 50, 150, 'url(#hSteel)', 8) + coil(755, 60, 755, 110, 6, 9, '#c0392b', 2.5) + R(750, 110, 10, 70, '#555', 2) + P('M745,200 L755,225 L765,200', 'url(#hIron)') + [-20, 0, 20].map(a => P(`M755,225 l${a / 2},25`, 'none', '#888', 1.5, 'stroke-dasharray="2 2"')).join('') + R(735, 112, 40, 6, '#c8a24a', 1) +
  // leak-off
  P('M780,70 L840,70 L840,530 L60,530 L60,502', 'none', '#888', 2.5, 'stroke-dasharray="7 4"') + T(450, 548, 'leak-off / return to tank', { s: 12, c: 'var(--dg-muted)' }) +
  // glow plug
  R(800, 140, 14, 80, '#bbb', 3) + P('M807,220 l0,20', 'none', '#f77f00', 6) + T(810, 260, 'glow plug', { s: 11 }) +
  N(1, 95, 470, 40, 360) + N(2, 260, 296, 200, 270) + N(3, 260, 430, 180, 450) + N(4, 420, 390, 400, 255) + N(5, 525, 385, 540, 255) + N(6, 625, 380, 700, 470) + N(7, 510, 330, 470, 255) + N(8, 630, 295, 600, 255) + N(9, 440, 469, 360, 520) + N(10, 700, 270, 660, 180) + N(11, 755, 85, 700, 70) + N(12, 755, 230, 700, 230) + N(13, 807, 180, 840, 120),
  'Diesel rotary injection pump system',
  ['Fuel tank', 'Hand primer – bleed air after filter change', 'Water separator bowl + drain – drain at every service', 'Vane feed (transfer) pump inside injection pump', 'Cam plate and rollers – drive the plunger', 'Plunger and distributor head – make 300–800 bar', 'Governor – controls engine speed and fuel quantity', 'Fuel cut (stop) solenoid', 'Timing advance piston', 'High-pressure pipes (one per cylinder, equal length)', 'Injector nozzle: spring + shims set opening pressure', 'Nozzle needle and spray holes', 'Glow plug – cold starts'],
  KEY(40, '__Y__', [['#c8a400', 'low pressure supply'], [HOT, 'high pressure'], ['#888', 'return', 1]]));

// 5 EFI (petrol engine management)
DG['efi'] = FIG(880, 600,
  T(440, 28, 'Petrol engine management (multi-point injection)', { b: 1, s: 17 }) +
  // air filter, MAF, throttle
  R(20, 80, 100, 60, '#e9e2cc', 8) + T(70, 155, 'air filter', { s: 12 }) + R(120, 95, 70, 30, 'url(#hSteelV)', 4) + R(145, 85, 20, 10, '#2d6cdf', 2) + R(190, 90, 60, 40, 'url(#hAlu)', 6) + C(220, 110, 14, 'none', '#555', 2) + L(208, 122, 232, 98, '#555', 3) + R(212, 70, 16, 20, '#2d6cdf', 3) +
  // intake manifold & plenum
  R(250, 85, 260, 50, 'url(#hAlu)', 20) + [0, 1, 2, 3].map(i => P(`M${290 + i * 60},135 L${290 + i * 60},200`, 'none', 'var(--dg-ink)', 1.5) + P(`M${310 + i * 60},135 L${310 + i * 60},200`, 'none', 'var(--dg-ink)', 1.5)).join('') + R(480, 70, 18, 16, '#2d6cdf', 3) + T(489, 62, 'MAP', { s: 10 }) +
  // fuel rail and injectors
  R(270, 160, 220, 14, 'url(#hSteelV)', 6) + [0, 1, 2, 3].map(i => R(293 + i * 60, 174, 14, 30, '#2d6cdf', 3)).join('') + R(490, 156, 24, 22, '#777', 4) +
  // engine block with cylinders
  R(260, 200, 260, 170, 'url(#hIron)', 8) + [0, 1, 2, 3].map(i => R(275 + i * 60, 215, 50, 90, '#eee', 3) + R(286 + i * 60, 196, 28, 14, '#bbb', 2) + R(296 + i * 60, 184 - 0, 8, 12, '#333', 1)).join('') +
  // coils on plugs
  [0, 1, 2, 3].map(i => R(320 + i * 60, 205, 0, 0, 'none')).join('') + [0, 1, 2, 3].map(i => R(318 + i * 60 - 30 + 28, 150, 0, 0, 'none')).join('') +
  // crank trigger wheel
  C(390, 410, 36, 'url(#hSteelV)') + [...Array(34)].map((_, i) => i < 32 ? `<rect x="388" y="${410 - 44}" width="4" height="8" fill="#555" transform="rotate(${i * 10} 390 410)"/>` : '').join('') + R(440, 395, 26, 18, '#2d6cdf', 3) + T(475, 440, 'crank sensor + 36-2 wheel', { s: 11, a: 'start' }) +
  // cam sensor
  R(500, 180, 20, 18, '#2d6cdf', 3) +
  // ECT
  C(260, 260, 8, '#2d6cdf') +
  // knock
  R(250, 320, 16, 16, '#2d6cdf', 3) +
  // exhaust manifold + cat + O2
  P('M520,300 L600,300 L600,330 L640,330', 'none', '#666', 14) + R(640, 310, 110, 40, 'url(#hIron)', 16) + T(695, 370, 'catalytic converter', { s: 12 }) + P('M750,330 L860,330', 'none', '#666', 14) + C(620, 315, 7, '#2d6cdf') + C(775, 315, 7, '#2d6cdf') +
  // fuel tank & pump
  R(40, 440, 150, 80, 'url(#hAlu)', 12) + R(60, 470, 110, 50, '#e9d27a', 0, 'none') + R(95, 455, 30, 50, 'url(#hSteelV)', 6) + T(115, 540, 'tank + electric pump (3–4 bar)', { s: 11.5 }) + P('M110,455 L110,420 L230,420 L230,167 L268,167', 'none', '#c8a400', 4) +
  // ECU
  R(620, 120, 220, 110, 'var(--dg-fill2)', 10) + T(730, 160, 'ECU', { b: 1, s: 18 }) + T(730, 185, 'reads sensors · drives', { s: 12 }) + T(730, 202, 'injectors, coils, throttle,', { s: 12 }) + T(730, 219, 'VVT, fan, fuel pump relay', { s: 12 }) +
  P('M155,85 L155,55 L700,55 L700,118', 'none', '#2d6cdf', 1.2, 'stroke-dasharray="4 3"') + P('M489,70 L489,55', 'none', '#2d6cdf', 1.2, 'stroke-dasharray="4 3"') + P('M466,404 L580,404 L580,200 L618,200', 'none', '#2d6cdf', 1.2, 'stroke-dasharray="4 3"') + P('M627,315 L627,232', 'none', '#2d6cdf', 1.2, 'stroke-dasharray="4 3"') + P('M775,308 L775,232', 'none', '#2d6cdf', 1.2, 'stroke-dasharray="4 3"') +
  N(1, 155, 105, 140, 190) + N(2, 220, 110, 230, 45) + N(3, 220, 78, 270, 45) + N(4, 489, 78, 560, 70) + N(5, 380, 167, 380, 140) + N(6, 300, 190, 260, 165) + N(7, 300, 189, 330, 140) + N(8, 453, 404, 520, 470) + N(9, 510, 189, 560, 150) + N(10, 260, 260, 220, 300) + N(11, 258, 328, 220, 360) + N(12, 620, 315, 600, 270) + N(13, 775, 315, 820, 270) + N(14, 110, 480, 60, 410),
  'Petrol engine management system',
  ['Mass air flow sensor (MAF)', 'Electronic throttle valve', 'Throttle position sensor', 'Manifold pressure sensor (MAP)', 'Fuel rail feeding injectors', 'Injector – ECU sets opening time (pulse width)', 'Spark plug with coil-on-plug', 'Crankshaft position sensor – engine speed and position', 'Camshaft position sensor – identifies cylinder 1', 'Coolant temperature sensor', 'Knock sensor', 'Upstream O2 / air-fuel sensor (controls mixture)', 'Downstream O2 sensor (monitors catalyst)', 'In-tank electric fuel pump'],
  KEY(40, '__Y__', [[AIR, 'sensor / control signals', 1], ['#c8a400', 'fuel'], ['#666', 'exhaust']]));
// 6 AUTOMATIC TRANSMISSION
DG['automatic'] = FIG(880, 560,
  T(440, 28, 'Automatic transmission: torque converter, planetary gears and hydraulic control', { b: 1, s: 16 }) +
  // torque converter section
  P('M40,90 L40,370 Q40,400 70,400 L210,400 Q240,400 240,370 L240,90 Q240,60 210,60 L70,60 Q40,60 40,90 Z', 'url(#hAlu)') +
  P('M70,90 Q140,70 140,230 Q140,390 70,370 Z', 'url(#hSteelV)') + P('M210,90 Q150,70 150,230 Q150,390 210,370 Z', 'url(#hSteel)') +
  R(132, 190, 26, 80, '#777', 4) + R(216, 80, 12, 300, '#8a6a50', 2) + L(0, 230, 40, 230, '#555', 10) + L(150, 230, 330, 230, '#555', 10) +
  T(140, 425, 'torque converter', { s: 13, b: 1 }) +
  // planetary inset
  C(420, 230, 90, 'url(#hIron)') + C(420, 230, 72, 'var(--dg-fill)') + gear(420, 230, 22, 12) + [0, 1, 2].map(i => { const a = i * 2.094 - 1.57, x = 420 + 47 * Math.cos(a), y = 230 + 47 * Math.sin(a); return gear(x, y, 18, 10, 'url(#hAlu)') + C(x, y, 4, '#333'); }).join('') +
  P('M420,230 L420,183 M420,230 L461,254 M420,230 L379,254', 'none', '#c88a00', 4) + T(420, 345, 'planetary gear set', { s: 13, b: 1 }) +
  // clutch pack
  R(530, 140, 90, 180, 'url(#hAlu)', 6) + [...Array(8)].map((_, i) => R(545 + i * 8, 160, 5, 140, i % 2 ? '#8a6a50' : '#bbb', 1, 'none')).join('') + T(575, 345, 'clutch pack', { s: 13, b: 1 }) +
  // band
  C(700, 230, 55, 'url(#hSteelV)') + P('M645,230 A55,55 0 1,1 700,285', 'none', '#8a6a50', 9) + T(700, 345, 'brake band', { s: 13, b: 1 }) +
  L(510, 230, 530, 230, '#555', 10) + L(620, 230, 645, 230, '#555', 10) + L(755, 230, 860, 230, '#555', 10) + T(820, 215, 'output', { s: 12 }) +
  // valve body
  R(330, 440, 320, 60, 'url(#hAlu)', 6) + [...Array(6)].map((_, i) => R(350 + i * 48, 452, 34, 14, '#d0d4d9', 3) + R(356 + i * 48, 470, 22, 22, '#2d6cdf', 4)).join('') + T(490, 520, 'valve body with shift solenoids', { s: 13, b: 1 }) +
  // pump
  gear(280, 470, 26, 10, 'url(#hIron)') + T(280, 520, 'oil pump', { s: 12 }) +
  // pan & filter
  R(330, 505, 320, 0, 'none') + 
  // TCM
  R(700, 440, 160, 60, 'var(--dg-fill2)', 8) + T(780, 475, 'TCM (computer)', { s: 13, b: 1 }) + P('M700,470 L652,470', 'none', '#2d6cdf', 1.5, 'stroke-dasharray="4 3"') +
  // hydraulic lines
  P('M490,440 L490,325 M570,440 L570,325 M690,440 L690,290', 'none', '#c0392b', 3, 'stroke-dasharray="5 3"') +
  N(1, 100, 150, 30, 120) + N(2, 185, 150, 260, 110) + N(3, 145, 230, 260, 300) + N(4, 222, 110, 280, 70) + N(5, 420, 230, 360, 120) + N(6, 450, 210, 480, 110) + N(7, 420, 200, 380, 90) + N(8, 420, 300, 460, 380) + N(9, 575, 230, 610, 110) + N(10, 700, 175, 760, 120) + N(11, 450, 481, 420, 545) + N(12, 280, 470, 220, 520),
  'Automatic transmission',
  ['Impeller (pump) – driven by engine', 'Turbine – drives gearbox input', 'Stator with one-way clutch – multiplies torque', 'Lock-up clutch – direct drive at cruise', 'Sun gear', 'Planet gears on carrier', 'Ring gear', 'Carrier (output in many ratios)', 'Clutch pack (friction + steel plates)', 'Brake band – holds a member still', 'Shift solenoids in valve body (controlled by TCM)', 'Oil pump – makes line pressure'],
  KEY(40, 0, [['#555', 'shafts'], ['#c0392b', 'hydraulic pressure to clutches/band', 1], ['#2d6cdf', 'electric control', 1]]));

// 7 SUSPENSION
DG['suspension'] = FIG(900, 520,
  T(220, 28, 'A · MacPherson strut (front, car)', { b: 1, s: 15 }) + T(670, 28, 'B · Rigid axle with leaf springs (pickup / truck)', { b: 1, s: 15 }) +
  // body mount
  P('M120,50 L320,50 L300,80 L140,80 Z', 'url(#hIron)') + R(185, 75, 70, 22, '#333', 8) + C(220, 86, 8, '#888') +
  // strut
  R(206, 97, 28, 120, 'url(#hSteelV)', 4) + R(200, 210, 40, 130, 'url(#hSteel)', 6) + coil(220, 105, 220, 205, 9, 38, '#c0392b', 5) + R(178, 200, 84, 8, '#666', 3) + R(178, 100, 84, 8, '#666', 3) +
  // knuckle & hub
  P('M200,330 L240,330 L260,400 L250,460 L215,460 L200,400 Z', 'url(#hIron)') + C(300, 400, 70, 'url(#hRubber)') + C(300, 400, 40, 'url(#hSteelV)') + C(300, 400, 10, '#333') +
  // lower arm, ball joint
  P('M40,455 L215,455', 'none', '#555', 12, 'stroke-linecap="round"') + C(225, 455, 10, '#333') + C(45, 455, 12, '#222') + C(45, 455, 5, '#aaa') +
  // drive shaft
  L(60, 400, 250, 400, '#777', 8) + R(130, 388, 40, 24, '#222', 10) +
  // anti-roll bar link
  L(80, 330, 205, 290, '#555', 5) + C(80, 330, 6, '#222') + C(205, 290, 6, '#222') + L(30, 330, 80, 330, '#333', 8) +
  // tie rod
  L(40, 360, 200, 360, '#2d6cdf', 5) + C(200, 360, 6, '#2d6cdf') +
  // B: chassis rail
  R(480, 90, 400, 26, 'url(#hIron)', 3) + T(680, 108, 'chassis frame rail', { s: 12, c: '#fff' }) +
  // hanger and shackle
  P('M500,116 L520,116 L520,170 L500,170 Z', 'url(#hSteelV)') + C(510, 168, 8, '#222') + P('M860,116 L840,116 L840,150', 'none', '#555', 4) + L(840, 150, 860, 182, '#555', 8) + C(840, 150, 7, '#222') + C(860, 182, 7, '#222') +
  // leaf pack
  [0, 1, 2, 3].map(i => P(`M${510 + i * 25},${168 + i * 8} Q690,${235 + i * 8} ${860 - i * 25},${182 + i * 8 - (i ? 6 : 0)}`, 'none', i ? '#6e757d' : '#4b5058', 7)).join('') +
  // axle & U-bolts
  C(690, 300, 50, 'url(#hRubber)') + C(690, 300, 26, 'url(#hSteelV)') + R(650, 228, 80, 30, 'url(#hIron)', 4) + L(660, 210, 660, 262, '#333', 4) + L(720, 210, 720, 262, '#333', 4) + R(650, 205, 80, 10, '#555', 2) +
  // shock
  L(620, 120, 650, 250, '#555', 9) + R(625, 160, 22, 55, 'url(#hSteel)', 4, 'var(--dg-ink)', 1) +
  // bump stop
  R(675, 116, 30, 22, '#222', 6) +
  N(1, 220, 86, 120, 110) + N(2, 245, 150, 340, 140) + N(3, 220, 270, 340, 230) + N(4, 230, 400, 340, 470) + N(5, 225, 455, 150, 490) + N(6, 45, 455, 30, 500) + N(7, 140, 310, 70, 280) + N(8, 120, 360, 60, 380) + N(9, 150, 400, 100, 430) +
  N(10, 600, 180, 560, 230) + N(11, 510, 168, 470, 200) + N(12, 850, 166, 870, 230) + N(13, 690, 238, 790, 280) + N(14, 636, 190, 590, 270) + N(15, 690, 127, 760, 150),
  'Suspension types',
  ['Top mount with bearing (strut pivots when steering)', 'Coil spring – carries the weight', 'Damper (shock absorber) inside strut', 'Steering knuckle and wheel hub', 'Lower ball joint – check for play', 'Lower control arm and bush', 'Anti-roll bar link – common rattle', 'Tie rod (steering)', 'Drive shaft with CV joints', 'Leaf spring pack', 'Front hanger and bush', 'Rear shackle – lets spring length change', 'U-bolts clamp axle to spring – keep torqued', 'Shock absorber', 'Bump stop'],
  '', 2);

// 8 ALIGNMENT
const car = (x, y, s = 1) => R(x, y, 110 * s, 200 * s, 'url(#hAlu)', 30 * s) + R(x + 15 * s, y + 55 * s, 80 * s, 70 * s, '#bcd0e6', 10 * s);
DG['alignment'] = FIG(900, 470,
  T(150, 28, 'TOE (from above)', { b: 1, s: 15 }) + T(450, 28, 'CAMBER (from the front)', { b: 1, s: 15 }) + T(750, 28, 'CASTER (from the side)', { b: 1, s: 15 }) +
  car(95, 70) + `<g transform="rotate(-6 85 115)">${R(70, 80, 26, 70, 'url(#hRubber)', 6)}</g>` + `<g transform="rotate(6 215 115)">${R(203, 80, 26, 70, 'url(#hRubber)', 6)}</g>` + R(70, 200, 26, 70, 'url(#hRubber)', 6) + R(203, 200, 26, 70, 'url(#hRubber)', 6) +
  L(78, 60, 92, 160, '#d62828', 2, '', '5 4') + L(222, 60, 208, 160, '#d62828', 2, '', '5 4') + T(150, 300, 'toe-in: front of tyres closer (A < B)', { s: 12.5 }) + T(150, 318, 'measured in mm or degrees', { s: 12, c: 'var(--dg-muted)' }) +
  L(83, 66, 217, 66, '#1d6fd8', 1.5, 'm3b') + T(150, 60, 'A', { s: 12, c: '#1d6fd8', b: 1 }) + L(88, 164, 212, 164, '#1d6fd8', 1.5, 'm3b') + T(150, 180, 'B', { s: 12, c: '#1d6fd8', b: 1 }) +
  // camber
  R(330, 230, 240, 12, '#666', 4) + `<g transform="rotate(-6 360 230)">${R(345, 120, 34, 150, 'url(#hRubber)', 8)}</g>` + `<g transform="rotate(6 540 230)">${R(522, 120, 34, 150, 'url(#hRubber)', 8)}</g>` + L(362, 100, 362, 290, 'var(--dg-muted)', 1.5, '', '5 4') + L(538, 100, 538, 290, 'var(--dg-muted)', 1.5, '', '5 4') + L(375, 100, 352, 290, '#d62828', 2) + T(450, 300, 'negative camber: tops lean inward', { s: 12.5 }) + T(450, 318, 'wrong camber → one-shoulder wear', { s: 12, c: 'var(--dg-muted)' }) +
  // caster
  C(750, 200, 70, 'url(#hRubber)') + C(750, 200, 30, 'url(#hSteelV)') + L(720, 70, 780, 290, '#d62828', 3) + L(750, 70, 750, 290, 'var(--dg-muted)', 1.5, '', '5 4') + C(720, 70, 8, '#333') + C(780, 290, 0, 'none') + T(690, 60, 'upper pivot', { s: 11 }) + L(640, 140, 700, 140, '#1d6fd8', 2, 'm3b') + T(625, 125, 'front', { s: 11, c: '#1d6fd8' }) +
  T(750, 300, 'positive caster: axis tilted back', { s: 12.5 }) + T(750, 318, 'gives self-centring and stability', { s: 12, c: 'var(--dg-muted)' }) +
  // wear consequences
  T(450, 360, 'Typical tyre wear when out of alignment', { b: 1, s: 14 }) +
  [['Toe error', 'feathered (saw-tooth) edges'], ['Camber error', 'one shoulder worn'], ['Unequal caster', 'vehicle pulls to one side']].map((r, i) => R(60 + i * 270, 375, 240, 50, 'var(--dg-fill2)', 8) + T(180 + i * 270, 396, r[0], { s: 13, b: 1 }) + T(180 + i * 270, 414, r[1], { s: 12 })).join(''),
  'Wheel alignment angles');

// 9 STARTING CIRCUIT
DG['starter-circuit'] = FIG(900, 520,
  T(450, 28, 'Starting system with solenoid cutaway', { b: 1, s: 16 }) +
  // battery
  R(30, 300, 140, 90, 'url(#hIron)', 6) + R(50, 288, 22, 14, '#d62828', 2) + R(130, 288, 22, 14, '#333', 2) + T(100, 350, '12 V battery', { s: 13, c: '#fff', b: 1 }) +
  // main cable +
  P('M61,288 L61,240 L520,240 L520,300', 'none', '#d62828', 7) + T(290, 262, 'heavy main cable (150–400 A)', { s: 12, c: '#d62828' }) +
  // ground
  P('M141,302 L141,460 L780,460 L780,420', 'none', '#333', 7) + T(450, 480, 'ground: battery – body – engine strap', { s: 12 }) +
  // ignition switch
  R(220, 60, 110, 60, 'var(--dg-fill2)', 8) + T(275, 85, 'ignition', { s: 12, b: 1 }) + T(275, 102, 'START', { s: 11 }) + P('M61,240 L61,90 L218,90', 'none', '#d62828', 2) +
  // neutral/clutch switch
  R(360, 70, 100, 40, 'var(--dg-fill2)', 6) + T(410, 95, 'neutral / clutch sw.', { s: 11 }) + L(330, 90, 360, 90, '#2d6cdf', 2) +
  // relay
  R(490, 60, 90, 60, 'url(#hAlu)', 6) + T(535, 95, 'starter relay', { s: 11.5 }) + L(460, 90, 490, 90, '#2d6cdf', 2) + P('M580,90 L640,90 L640,300', 'none', '#2d6cdf', 2.5) +
  // solenoid cutaway
  R(500, 300, 250, 70, 'url(#hSteelV)', 10) + coil(530, 320, 720, 320, 18, 7, '#b5651d', 2.5) + coil(530, 350, 720, 350, 18, 7, '#c88a00', 2.5) + R(560, 325, 120, 20, 'url(#hIron)', 3) + R(735, 315, 10, 40, '#c8a24a', 2) + R(760, 315, 10, 40, '#c8a24a', 2) + L(560, 335, 520, 390, '#555', 5) +
  // motor
  R(500, 380, 300, 60, 'url(#hIron)', 10) + T(650, 415, 'starter motor (brushes, armature)', { s: 12, c: '#fff' }) +
  // pinion + ring gear
  gear(470, 425, 16, 9) + P('M470,425 L500,410', 'none', '#555', 4) + C(380, 380, 70, 'none', '#555', 3) + gear(380, 380, 62, 40, 'url(#hSteelV)') + C(380, 380, 30, 'url(#hIron)') + T(380, 302, 'flywheel ring gear', { s: 12 }) +
  // voltage drop test points
  C(61, 260, 6, '#1d6fd8') + C(520, 260, 6, '#1d6fd8') + P('M61,260 Q290,200 520,260', 'none', '#1d6fd8', 1.5, 'stroke-dasharray="4 3"') + T(290, 190, 'voltage-drop test: < 0.5 V while cranking', { s: 12, c: '#1d6fd8' }) +
  N(1, 100, 330, 30, 420) + N(2, 420, 240, 420, 280) + N(3, 275, 90, 275, 150) + N(4, 410, 90, 410, 150) + N(5, 535, 90, 535, 150) + N(6, 600, 320, 600, 280) + N(7, 620, 335, 690, 270) + N(8, 750, 335, 820, 300) + N(9, 470, 425, 430, 500) + N(10, 330, 380, 260, 380) + N(11, 600, 460, 600, 500),
  'Starting circuit',
  ['Battery (must stay above ~9.6 V while cranking)', 'Main positive cable', 'Ignition switch / start button (with immobiliser check)', 'Neutral (auto) or clutch (manual) safety switch', 'Starter relay', 'Solenoid pull-in and hold-in windings', 'Plunger pushes the pinion forward', 'Heavy contacts switch motor current (wear = click, no crank)', 'Pinion with one-way clutch', 'Flywheel ring gear', 'Ground (earth) return – check engine strap'],
  KEY(40, 0, [['#d62828', 'high current'], ['#2d6cdf', 'control circuit'], ['#333', 'ground']]));

// 10 RELAY
DG['relay'] = FIG(900, 470,
  T(260, 28, 'A · Inside a relay', { b: 1, s: 15 }) + T(680, 28, 'B · Typical relay circuit (cooling fan)', { b: 1, s: 15 }) +
  R(60, 50, 400, 300, 'none', 12, 'var(--dg-muted)') +
  // coil
  R(110, 150, 70, 140, 'url(#hIron)', 6) + coil(118, 160, 118, 280, 12, 0, '#c88a00', 0) + [...Array(10)].map((_, i) => L(105, 160 + i * 12, 185, 166 + i * 12, '#c88a00', 3)).join('') +
  // armature
  P('M120,140 L300,110', 'none', '#555', 8, 'stroke-linecap="round"') + C(120, 140, 6, '#333') + coil(250, 120, 250, 70, 5, 6, '#7a8691', 2) + L(250, 70, 250, 60, '#7a8691', 2) +
  // contacts
  C(320, 107, 7, '#c8a24a') + C(330, 150, 7, '#c8a24a') + L(330, 157, 330, 370, '#d62828', 3) + L(300, 110, 300, 370, '#d62828', 3) +
  L(130, 290, 130, 370, '#c88a00', 3) + L(160, 290, 160, 370, '#c88a00', 3) +
  T(130, 390, '85', { b: 1 }) + T(160, 390, '86', { b: 1 }) + T(300, 390, '30', { b: 1 }) + T(330, 390, '87', { b: 1 }) +
  T(145, 410, 'coil (control)', { s: 12, c: '#c88a00' }) + T(315, 410, 'switched contacts', { s: 12, c: '#d62828' }) +
  // pin view
  R(380, 220, 60, 60, 'var(--dg-fill2)', 6) + [[395, 235, '30'], [425, 235, '87'], [395, 265, '85'], [425, 265, '86']].map(p => R(p[0] - 5, p[1] - 8, 10, 16, '#999', 1) + T(p[0], p[1] + 22, p[2], { s: 9 })).join('') + T(410, 310, 'pins (below)', { s: 11 }) +
  // circuit
  R(500, 70, 60, 120, 'url(#hIron)', 6) + T(530, 135, '12 V', { s: 12, c: '#fff', b: 1 }) + P('M530,70 L530,55 L640,55', 'none', '#d62828', 4) + R(640, 45, 40, 20, '#f2c200', 3) + T(660, 40, 'fuse 30 A', { s: 11 }) + P('M680,55 L760,55 L760,120', 'none', '#d62828', 4) +
  R(730, 120, 70, 90, 'url(#hAlu)', 6) + T(765, 165, 'relay', { s: 12, b: 1 }) + T(745, 140, '30', { s: 10 }) + T(745, 200, '87', { s: 10 }) + T(790, 140, '86', { s: 10 }) + T(790, 200, '85', { s: 10 }) +
  P('M745,210 L745,260', 'none', '#d62828', 4) + C(745, 290, 30, 'url(#hSteelV)') + T(745, 294, 'FAN', { s: 12, b: 1 }) + P('M745,320 L745,370 L530,370 L530,190', 'none', '#333', 3) +
  P('M640,55 L640,100 L860,100 L860,135 L800,135', 'none', '#2d6cdf', 2) + R(820, 235, 50, 30, 'var(--dg-fill2)', 4) + T(845, 285, 'temp switch', { s: 11 }) + T(845, 300, 'or ECU', { s: 11 }) + P('M800,195 L845,195 L845,235', 'none', '#2d6cdf', 2) + P('M845,265 L845,370 L745,370', 'none', '#333', 2) +
  T(680, 420, 'small control current (≈0.15 A) switches large load current (≈20 A)', { s: 12.5 }),
  'Relay operation',
  [], KEY(60, 0, [['#c88a00', 'coil circuit (85–86)'], ['#d62828', 'load circuit (30–87)'], ['#2d6cdf', 'control'], ['#333', 'ground']]));

// 11 AIR CONDITIONING
DG['ac'] = FIG(900, 540,
  T(450, 28, 'Air-conditioning refrigerant circuit', { b: 1, s: 16 }) +
  // compressor
  C(120, 320, 60, 'url(#hIron)') + C(120, 320, 36, 'url(#hSteelV)') + C(120, 320, 10, '#333') + R(60, 250, 120, 20, '#2d6cdf', 4) + T(120, 405, 'compressor + clutch', { s: 12 }) +
  // condenser
  R(260, 60, 260, 120, 'url(#hFins)', 4) + R(250, 60, 14, 120, 'url(#hAlu)', 3) + R(516, 60, 14, 120, 'url(#hAlu)', 3) + T(390, 200, 'condenser (front of radiator)', { s: 12 }) + C(560, 120, 30, 'none', '#555', 2) + T(560, 170, 'fan', { s: 11 }) +
  // drier
  R(600, 220, 50, 110, 'url(#hSteelV)', 20) + T(625, 350, 'receiver-drier', { s: 12 }) + C(625, 235, 7, '#bcd8f5') +
  // TXV
  R(640, 400, 60, 40, 'url(#hSteel)', 6) + T(670, 460, 'expansion valve', { s: 12 }) +
  // evaporator in HVAC box
  R(330, 380, 260, 140, 'none', 10, 'var(--dg-muted)') + R(400, 400, 120, 100, 'url(#hFins)', 4) + T(460, 515, 'evaporator', { s: 12 }) + C(360, 450, 22, 'none', '#555', 2) + T(360, 485, 'blower', { s: 11 }) + R(372, 395, 14, 110, '#e9e2cc', 2) +
  // lines
  P('M140,262 L140,120 L250,120', 'none', '#d62828', 7) + T(195, 110, 'hot HP gas', { s: 12, c: '#d62828' }) +
  P('M530,120 L625,120 L625,218', 'none', '#f77f00', 6) + T(640, 160, 'HP liquid', { s: 12, c: '#f77f00', a: 'start' }) +
  P('M625,330 L625,420 L640,420', 'none', '#f77f00', 6) +
  P('M640,430 L520,430', 'none', '#1d6fd8', 6)  +
  P('M400,470 L300,470 L120,470 L120,382', 'none', '#7fb0ff', 7) + T(230, 490, 'cool LP gas back to compressor', { s: 12, c: '#1d6fd8' }) +
  // service ports
  C(190, 120, 8, '#d62828') + T(190, 145, 'H port', { s: 11, b: 1 }) + C(200, 470, 8, '#1d6fd8') + T(200, 455, 'L port', { s: 11, b: 1 }) +
  // pressure switch
  R(650, 300, 26, 18, '#2d6cdf', 3) +
  // airflow
  [0, 1, 2].map(i => L(530, 420 + i * 30, 580, 420 + i * 30, '#7aa7d6', 2, 'm3b')).join('') + T(820, 445, 'cold air to cabin', { s: 12, c: '#1d6fd8', a: 'end' }) +
  N(1, 120, 320, 40, 220) + N(2, 120, 260, 60, 180) + N(3, 390, 120, 390, 230) + N(4, 560, 120, 620, 80) + N(5, 625, 280, 700, 260) + N(6, 663, 309, 720, 330) + N(7, 670, 420, 740, 420) + N(8, 460, 450, 470, 360) + N(9, 360, 450, 300, 400) + N(10, 379, 450, 330, 360) + N(11, 190, 120, 200, 60) + N(12, 200, 470, 250, 530),
  'Air conditioning refrigerant cycle',
  ['Compressor – raises pressure and temperature', 'Electromagnetic clutch (or variable displacement)', 'Condenser – releases heat; keep fins clean', 'Condenser fan', 'Receiver-drier – removes moisture (replace when opened)', 'Pressure switch – protects system', 'Expansion valve – pressure drops, refrigerant gets cold', 'Evaporator – absorbs heat from cabin air', 'Blower motor', 'Cabin (pollen) filter', 'High-side service port', 'Low-side service port'],
  KEY(40, 0, [['#d62828', 'high-pressure gas'], ['#f77f00', 'high-pressure liquid'], ['#1d6fd8', 'low-pressure (cold)']]));

// 12 MACHINE HYDRAULICS
DG['hydraulics'] = FIG(900, 540,
  T(450, 28, 'Excavator hydraulic circuit (simplified)', { b: 1, s: 16 }) +
  // tank
  R(30, 330, 150, 140, 'url(#hAlu)', 10) + R(36, 380, 138, 86, '#e8c36a', 0, 'none') + R(60, 320, 30, 14, '#555', 3) + R(120, 340, 40, 60, '#e9e2cc', 6, '#9c937f') + T(105, 490, 'hydraulic tank', { s: 12 }) +
  // suction strainer
  R(70, 430, 40, 20, '#777', 4) +
  // engine + pump
  R(200, 400, 100, 70, 'url(#hIron)', 8) + T(250, 440, 'engine', { s: 13, c: '#fff', b: 1 }) + R(310, 405, 90, 60, 'url(#hSteel)', 10) + [...Array(5)].map((_, i) => R(322 + i * 14, 418, 8, 34, '#666', 2)).join('') + T(355, 485, 'piston pump', { s: 12 }) +
  P('M90,440 L90,500 L355,500 L355,467', 'none', '#7a6a3a', 4) +
  // relief valve
  R(420, 330, 60, 30, 'url(#hSteelV)', 5) + coil(428, 345, 470, 345, 6, 6, '#c0392b', 2) +
  // control valve
  R(500, 250, 180, 150, 'url(#hAlu)', 6) + [0, 1, 2].map(i => R(515, 270 + i * 42, 150, 26, 'url(#hSteelV)', 4) + T(590, 288 + i * 42, ['boom', 'stick', 'swing'][i], { s: 11 })).join('') + T(590, 420, 'main control valve', { s: 12 }) +
  P('M400,430 L450,430 L450,345 M450,380 L500,380', 'none', '#d62828', 5) + P('M480,345 L490,345 L490,520 L130,520 L130,472', 'none', '#7a6a3a', 3, 'stroke-dasharray="6 4"') +
  // pilot joystick
  R(720, 440, 40, 60, '#333', 8) + L(740, 440, 740, 400, '#333', 6) + C(740, 395, 10, '#222') + T(740, 520, 'joystick', { s: 12 }) + P('M720,470 L690,470 L690,320 L680,320', 'none', '#2d6cdf', 2, 'stroke-dasharray="4 3"') + T(705, 360, 'pilot', { s: 11, c: '#2d6cdf', a: 'start' }) +
  // boom cylinder cutaway
  `<g transform="translate(-70,15) rotate(-25 760 160)">` + R(640, 135, 200, 50, 'url(#hSteelV)', 6) + R(700, 140, 18, 40, '#555', 2) + R(718, 152, 200, 16, 'url(#hSteel)', 6) + R(642, 140, 58, 40, '#e8c36a', 0, 'none') + R(718, 140, 120, 12, '#f3dc9a', 0, 'none') + R(718, 168, 120, 12, '#f3dc9a', 0, 'none') + `</g>` + T(700, 105, 'boom cylinder', { s: 12 }) +
  P('M680,270 L700,270 L700,225 L640,225', 'none', '#d62828', 4) +
  // swing motor
  C(830, 420, 40, 'url(#hIron)') + gear(830, 420, 18, 10) + T(830, 480, 'swing motor', { s: 12 }) + P('M680,355 L790,355 L790,410', 'none', '#d62828', 4) +
  // cooler
  R(230, 250, 140, 70, 'url(#hFins)', 4) + T(300, 240, 'oil cooler', { s: 12 }) + P('M300,320 L300,360 L180,360', 'none', '#7a6a3a', 3, 'stroke-dasharray="6 4"') +
  // gauge
  C(430, 290, 18, '#fff') + L(430, 290, 440, 280, '#d62828', 2) + L(430, 308, 430, 345, '#333', 1.5) +
  N(1, 105, 420, 40, 300) + N(2, 140, 370, 200, 330) + N(3, 90, 440, 40, 520) + N(4, 355, 435, 380, 370) + N(5, 450, 345, 470, 300) + N(6, 590, 325, 470, 235) + N(7, 740, 395, 800, 380) + N(8, 600, 190, 560, 110) + N(9, 720, 185, 790, 110) + N(10, 830, 420, 880, 360) + N(11, 300, 285, 240, 200) + N(12, 430, 290, 400, 250),
  'Machine hydraulic circuit',
  ['Hydraulic tank with breather', 'Return filter – change at service interval', 'Suction strainer', 'Variable displacement piston pump', 'Main relief valve (up to ≈350 bar)', 'Main control valve spools', 'Pilot joystick (low-pressure signal)', 'Cylinder piston and seals – drift = worn seals', 'Cylinder rod – protect from damage', 'Swing / travel motor', 'Oil cooler – keep clean', 'Test point / pressure gauge'],
  KEY(40, 0, [['#d62828', 'high pressure'], ['#7a6a3a', 'return / suction', 1], ['#2d6cdf', 'pilot', 1]]));

// 13 SMOKE
const pipe = (x, y) => P(`M${x},${y} L${x + 120},${y} L${x + 120},${y + 26} L${x},${y + 26}`, 'url(#hSteelV)') + `<ellipse cx="${x + 120}" cy="${y + 13}" rx="6" ry="13" fill="#333"/>`;
const puff = (x, y, col, op = .85) => [[0, 0, 30], [30, -18, 34], [62, -6, 30], [44, 18, 26], [80, -26, 26], [96, 6, 22]].map(([dx, dy, r]) => `<circle cx="${x + dx}" cy="${y + dy}" r="${r}" fill="${col}" opacity="${op}"/>`).join('');
DG['smoke'] = FIG(900, 600,
  T(450, 28, 'Reading exhaust smoke: colour, when it appears, and what it means', { b: 1, s: 16 }) +
  [['BLACK', '#262626', 'Too much fuel for the air (incomplete burning)', ['Clogged air filter / boost leak', 'Worn or leaking injectors', 'Turbo not boosting, EGR stuck open', 'Overloading, wrong injection timing'], 'Worst under acceleration / load'],
   ['BLUE-GREY', '#8a9bbd', 'Engine oil is being burnt', ['Worn piston rings (blue under load)', 'Valve stem seals (blue at start-up)', 'Turbo oil seals', 'Oil overfilled, PCV/breather fault'], 'Oil level drops between services'],
   ['WHITE, thick, sweet smell', '#f4f4f4', 'Coolant is being burnt', ['Head gasket failure', 'Cracked cylinder head', 'Leaking EGR cooler'], 'Stays when hot; coolant level drops'],
   ['WHITE-GREY, cold diesel only', '#cfcfcf', 'Unburnt diesel in cold engine', ['Weak glow plugs', 'Low compression', 'Late injection timing / water in fuel'], 'Clears when the engine is warm']].map((r, i) => {
    const y = 70 + i * 125;
    return R(20, y - 10, 860, 115, 'var(--dg-fill2)', 10, 'none') + pipe(40, y + 30) + puff(190, y + 42, r[1]) + `<circle cx="190" cy="${y + 42}" r="0"/>` +
      T(330, y + 18, r[0], { a: 'start', b: 1, s: 15 }) + T(330, y + 40, r[2], { a: 'start', s: 13 }) + r[3].map((t, j) => T(330 + (j % 2) * 270, y + 64 + Math.floor(j / 2) * 20, '• ' + t, { a: 'start', s: 12.5 })).join('') + T(870, y + 18, r[4], { a: 'end', s: 12, c: 'var(--dg-muted)' });
  }).join('') +
  T(450, 580, 'Thin white vapour on a cold morning that disappears after warm-up is normal condensation.', { s: 12.5, c: 'var(--dg-muted)' }),
  'Reading exhaust smoke colour');

// 14 OHM'S LAW
DG['ohms-law'] = FIG(900, 560,
  T(450, 28, "Ohm's law, circuits and measuring with a multimeter", { b: 1, s: 16 }) +
  // triangle
  P('M120,60 L210,210 L30,210 Z', 'var(--dg-fill2)') + L(55, 160, 185, 160) + L(120, 160, 120, 210) + T(120, 140, 'V', { s: 28, b: 1 }) + T(85, 196, 'I', { s: 24, b: 1 }) + T(155, 196, 'R', { s: 24, b: 1 }) +
  T(120, 240, 'V = I × R  ·  I = V ÷ R  ·  R = V ÷ I', { s: 13, b: 1 }) + T(120, 260, 'P (watts) = V × I', { s: 13 }) +
  T(120, 290, 'V volt · I ampere · R ohm (Ω)', { s: 12, c: 'var(--dg-muted)' }) +
  // series/parallel batteries
  T(120, 340, 'Batteries', { b: 1 }) + R(30, 360, 70, 40, 'url(#hIron)', 4) + R(110, 360, 70, 40, 'url(#hIron)', 4) + T(65, 385, '12 V', { s: 11, c: '#fff' }) + T(145, 385, '12 V', { s: 11, c: '#fff' }) + P('M90,360 Q105,340 120,360', 'none', '#d62828', 3) + T(105, 425, 'series = 24 V (trucks)', { s: 12 }) +
  R(30, 450, 70, 40, 'url(#hIron)', 4) + R(110, 450, 70, 40, 'url(#hIron)', 4) + T(65, 475, '12 V', { s: 11, c: '#fff' }) + T(145, 475, '12 V', { s: 11, c: '#fff' }) + P('M45,450 Q105,425 125,450', 'none', '#d62828', 2.5) + P('M85,450 Q125,430 165,450', 'none', '#333', 2.5) + T(105, 510, 'parallel = 12 V, double capacity', { s: 12 }) +
  // circuit with meter
  
  R(280, 90, 60, 100, 'url(#hIron)', 6) + T(310, 145, '12 V', { s: 12, c: '#fff', b: 1 }) + P('M310,90 L310,75 L420,75', 'none', '#d62828', 3) + R(420, 65, 40, 20, '#f2c200', 3) + T(440, 58, 'fuse', { s: 11 }) + P('M460,75 L540,75', 'none', '#d62828', 3) + P('M540,75 L580,60', 'none', '#333', 3) + C(540, 75, 4, '#333') + C(584, 75, 4, '#333') + T(560, 50, 'switch', { s: 11 }) + P('M584,75 L700,75 L700,110', 'none', '#d62828', 3) +
  C(700, 135, 24, '#fff6c4') + P('M684,121 L716,149 M716,121 L684,149', 'none', '#555', 2) + T(745, 140, 'lamp 5 A', { s: 11, a: 'start' }) + P('M700,159 L700,210 L310,210 L310,190', 'none', '#333', 3) + T(500, 230, 'battery → fuse → switch → lamp → back through chassis ground', { s: 12, c: 'var(--dg-muted)' }) +
  // multimeter
  R(780, 250, 100, 150, 'url(#hRubber)', 12) + R(792, 262, 76, 36, '#c9e7c9', 4) + T(830, 287, '0.3 V', { s: 16, b: 1, c: '#1c3a1c' }) + C(830, 340, 22, '#666') + C(805, 385, 6, '#d62828') + C(855, 385, 6, '#222') +
  P('M805,391 Q760,460 470,90', 'none', '#d62828', 1.5) + P('M855,391 Q860,430 590,90', 'none', '#222', 1.5) +
  T(640, 270, 'Voltage-drop test (circuit ON):', { b: 1, s: 13 }) + T(640, 290, 'meter across a cable, fuse or switch', { s: 12 }) + T(640, 308, 'while current flows. More than', { s: 12 }) + T(640, 326, '≈0.2–0.5 V = too much resistance.', { s: 12 }) +
  // fault types
  T(560, 380, 'Three fault types', { b: 1, s: 14 }) +
  [['OPEN circuit', 'break → nothing works', '#555'], ['SHORT to ground', 'huge current → fuse blows', '#d62828'], ['HIGH resistance', 'corrosion → weak, dim, slow', '#c88a00']].map((r, i) => R(300 + i * 175, 400, 160, 60, 'var(--dg-fill2)', 8) + T(380 + i * 175, 424, r[0], { s: 13, b: 1, c: r[2] }) + T(380 + i * 175, 444, r[1], { s: 11.5 })).join('') +
  T(560, 500, 'Measure resistance and continuity only with the circuit switched OFF and disconnected.', { s: 12, c: 'var(--dg-muted)' }) +
  T(560, 520, 'Measure current with the meter IN SERIES (10 A socket) – never across the battery.', { s: 12, c: 'var(--dg-muted)' }),
  'Ohm law and simple circuit');

// 15 OBD
const pins = { 2: 'J1850 bus +', 4: 'chassis ground', 5: 'signal ground', 6: 'CAN-High', 7: 'K-line', 10: 'J1850 bus –', 14: 'CAN-Low', 15: 'L-line', 16: 'battery + 12 V' };
DG['obd'] = FIG(900, 520,
  T(450, 28, 'OBD-II diagnostic connector (DLC) and fault-code structure', { b: 1, s: 16 }) +
  P('M150,70 L750,70 L700,230 L200,230 Z', 'url(#hRubber)') +
  Array.from({ length: 16 }, (_, i) => { const r = i < 8 ? 0 : 1, c = i % 8, x = 230 + c * 63 - r * 0, y = r ? 185 : 115; const used = pins[i + 1]; return R(x - 14, y - 18, 28, 36, used ? '#c8a24a' : '#555', 4, '#111') + T(x, y + 5, i + 1, { s: 13, b: 1, c: used ? '#111' : '#bbb' }); }).join('') +
  Object.entries(pins).map(([n, t], k) => { const i = +n - 1, r = i < 8 ? 0 : 1, c = i % 8, x = 230 + c * 63, y = r ? 185 : 115; const ly = r ? 270 : 60; return ''; }).join('') +
  [['16', 'Battery + 12 V (always live)'], ['4 / 5', 'Chassis ground / signal ground'], ['6 / 14', 'CAN-High / CAN-Low (most cars since ~2008)'], ['7 / 15', 'K-line / L-line (older Asian & European)'], ['2 / 10', 'SAE J1850 (older US vehicles)']].map((r, i) => T(160, 280 + i * 22, `Pin ${r[0]}:`, { a: 'start', b: 1, s: 13 }) + T(240, 280 + i * 22, r[1], { a: 'start', s: 13 })).join('') +
  T(160, 400, 'Found under the dashboard, driver side, within reach of the steering wheel.', { a: 'start', s: 12, c: 'var(--dg-muted)' }) +
  // code anatomy
  [['P', 'system', 'P powertrain · C chassis · B body · U network'], ['0', 'type', '0 generic (all brands) · 1 manufacturer'], ['3', 'sub-system', '1–2 fuel/air · 3 ignition · 4 emissions · 7 gearbox'], ['01', 'fault', 'specific fault: here cylinder 1 misfire']].map((r, i) => R(160 + i * 70, 425, 60, 50, 'var(--dg-fill2)', 6) + T(190 + i * 70, 458, r[0], { s: 24, b: 1 }) + T(190 + i * 70, 492, r[1], { s: 11 })).join('') +
  [['P', 'P powertrain · C chassis · B body · U network'], ['0', '0 generic · 1 manufacturer-specific'], ['3', '1–2 fuel/air · 3 ignition · 4 emissions · 7–8 gearbox'], ['01', 'the specific fault (here: cylinder 1 misfire)']].map((r, i) => T(470, 430 + i * 22, r[1], { a: 'start', s: 12.5 })).join(''),
  'OBD-II connector and code structure');

// 16 CAN BUS
DG['canbus'] = FIG(900, 560,
  T(450, 28, 'CAN bus network: topology, wiring and signals', { b: 1, s: 16 }) +
  // car outline top view
  R(60, 60, 780, 230, 'var(--dg-fill2)', 90, 'var(--dg-muted)') +
  // bus wires twisted
  (() => { let h = '', l = ''; for (let x = 130; x < 770; x += 20) { h += `${x === 130 ? 'M' : 'L'}${x},${170 + ((x / 20) % 2 ? -5 : 5)}`; l += `${x === 130 ? 'M' : 'L'}${x},${170 + ((x / 20) % 2 ? 5 : -5)}`; } return P(h, 'none', '#f77f00', 3) + P(l, 'none', '#2d8a3e', 3); })() +
  R(110, 150, 22, 40, '#c0392b', 3) + T(121, 210, '120 Ω', { s: 11 }) + R(768, 150, 22, 40, '#c0392b', 3) + T(779, 210, '120 Ω', { s: 11 }) +
  [['ECM', 'engine', 190, 90], ['TCM', 'gearbox', 300, 230], ['ABS/ESP', 'brakes', 400, 90], ['Gateway', 'diagnosis link', 500, 230], ['BCM', 'body', 600, 90], ['Cluster', 'instruments', 700, 230]].map(([n, d, x, y]) => R(x - 45, y - 25, 90, 50, '#fff', 8) + T(x, y - 3, n, { b: 1, s: 13 }) + T(x, y + 14, d, { s: 11 }) + L(x - 4, y + (y < 170 ? 25 : -25), x - 4, 170, '#f77f00', 2) + L(x + 4, y + (y < 170 ? 25 : -25), x + 4, 170, '#2d8a3e', 2)).join('') +
  P('M500,255 L500,320 L560,320', 'none', 'var(--dg-ink)', 1.5) + R(560, 305, 120, 30, '#333', 6) + T(620, 325, 'OBD pins 6 / 14', { s: 11, c: '#fff' }) +
  // scope trace
  T(250, 365, 'Signal on an oscilloscope', { b: 1, s: 14 }) + R(40, 380, 420, 150, '#0f1a12', 8) + L(50, 455, 450, 455, '#2a3a2e', 1) +
  P('M50,455 L100,455 L100,420 L150,420 L150,455 L190,455 L190,420 L270,420 L270,455 L320,455 L320,420 L350,420 L350,455 L450,455', 'none', '#f77f00', 2.5) +
  P('M50,458 L100,458 L100,492 L150,492 L150,458 L190,458 L190,492 L270,492 L270,458 L320,458 L320,492 L350,492 L350,458 L450,458', 'none', '#4cd964', 2.5) +
  T(455, 424, '3.5 V', { s: 11, c: '#f77f00', a: 'end' }) + T(455, 470, '2.5 V', { s: 11, c: '#ddd', a: 'end' }) + T(455, 508, '1.5 V', { s: 11, c: '#4cd964', a: 'end' }) +
  // measurements
  T(680, 365, 'Quick checks (battery disconnected)', { b: 1, s: 14 }) +
  [['≈ 60 Ω', 'healthy: two 120 Ω in parallel'], ['≈ 120 Ω', 'one terminator or branch open'], ['≈ 0 Ω', 'CAN-H shorted to CAN-L'], ['2.5 V / 2.5 V', 'resting voltages (ignition on)']].map((r, i) => T(510, 395 + i * 30, r[0], { a: 'start', b: 1, s: 14 }) + T(620, 395 + i * 30, r[1], { a: 'start', s: 12.5 })).join('') +
  T(680, 520, 'Network dead? Unplug modules one by one until communication returns.', { s: 12, c: 'var(--dg-muted)' }),
  'CAN bus network', [], KEY(40, 0, [['#f77f00', 'CAN-High'], ['#2d8a3e', 'CAN-Low'], ['#c0392b', 'terminating resistors']]));

// 17 EGR / DPF / SCR
DG['egr-dpf'] = FIG(940, 540,
  T(470, 28, 'Diesel emission control: EGR, DOC, DPF and SCR with AdBlue', { b: 1, s: 16 }) +
  // engine
  R(40, 170, 160, 140, 'url(#hIron)', 10) + T(120, 245, 'ENGINE', { b: 1, c: '#fff' }) +
  // intake
  P('M20,120 L120,120 L120,168', 'none', AIR, 8, 'marker-end="url(#m3b)"') + T(40, 110, 'fresh air', { s: 12, c: AIR }) +
  // EGR loop
  P('M200,200 L260,200 L260,110 L170,110 L130,130', 'none', '#9a6b4f', 7) + R(230, 125, 60, 40, 'url(#hFins)', 4) + R(160, 95, 34, 30, 'url(#hSteelV)', 5) + T(260, 90, 'EGR cooler', { s: 12 }) + T(177, 85, 'EGR valve', { s: 12 }) +
  // turbo
  C(300, 260, 30, 'url(#hSteel)') + P('M200,260 L268,260', 'none', HOT, 7) + T(300, 310, 'turbo', { s: 12 }) +
  // DOC
  P('M330,260 L370,260', 'none', '#888', 10) + R(370, 220, 100, 80, 'url(#hHoney)', 30) + T(420, 320, 'DOC', { s: 12, b: 1 }) + T(420, 336, 'oxidation catalyst', { s: 11 }) +
  // DPF
  P('M470,260 L490,260', 'none', '#888', 10) + R(490, 210, 150, 100, 'url(#hHoney)', 36) + T(565, 330, 'DPF', { s: 12, b: 1 }) + T(565, 346, 'particulate filter', { s: 11 }) +
  // diff pressure sensor
  R(540, 160, 50, 24, '#2d6cdf', 4) + P('M500,210 L500,172 L540,172 M590,172 L630,172 L630,210', 'none', '#2d6cdf', 1.5) + T(565, 150, 'Δp sensor', { s: 11 }) +
  C(482, 245, 6, '#d62828') + C(648, 245, 6, '#d62828') +
  // AdBlue doser
  P('M640,260 L700,260', 'none', '#888', 10) + R(680, 222, 18, 26, '#2d6cdf', 3) + [0, 1, 2].map(i => P(`M689,248 l${(i - 1) * 6},16`, 'none', '#4aa3ff', 1.5)).join('') +
  // SCR
  R(700, 210, 150, 100, 'url(#hHoney)', 36) + T(775, 330, 'SCR catalyst', { s: 12, b: 1 }) + P('M850,260 L920,260', 'none', '#888', 10, 'marker-end="url(#m3g)"') + C(705, 236, 5, '#9b59b6') + C(860, 245, 5, '#9b59b6') +
  // AdBlue tank & pump
  R(640, 400, 120, 80, '#e8f2ff', 10) + R(640, 430, 120, 50, '#bcd8f5', 0, 'none') + T(700, 420, 'AdBlue tank', { s: 12, b: 1 }) + R(780, 420, 40, 30, 'url(#hSteel)', 5) + T(800, 470, 'pump', { s: 11 }) + P('M800,420 L800,370 L689,370 L689,250', 'none', '#4aa3ff', 3) +
  // DPF inset
  T(230, 395, 'Inside the DPF (wall-flow honeycomb)', { b: 1, s: 13 }) + R(70, 410, 330, 100, 'var(--dg-fill2)', 6) +
  [0, 1, 2, 3].map(i => { const y = 422 + i * 21; return R(90, y, 280, 15, i % 2 ? '#f2f2f2' : '#d8d2c4', 1) + (i % 2 ? R(90, y, 8, 15, '#555', 0) : R(362, y, 8, 15, '#555', 0)); }).join('') +
  [0, 2].map(i => P(`M80,${429 + i * 21} L360,${429 + i * 21}`, 'none', '#333', 1.5, 'stroke-dasharray="3 3"')).join('') + [1, 3].map(i => P(`M100,${429 + i * 21} L380,${429 + i * 21}`, 'none', '#7aa7d6', 1.5, 'stroke-dasharray="3 3"')).join('') +
  T(235, 528, 'gas must pass through porous walls; soot stays behind and is burnt off (regeneration)', { s: 11.5 }) +
  N(1, 177, 110, 160, 60) + N(2, 260, 145, 330, 130) + N(3, 420, 260, 420, 190) + N(4, 565, 260, 580, 380) + N(5, 565, 172, 610, 125) + N(6, 482, 245, 470, 360) + N(7, 689, 235, 700, 175) + N(8, 775, 260, 860, 190) + N(9, 860, 245, 900, 300) + N(10, 700, 440, 600, 470),
  'EGR, DPF and SCR emission systems',
  ['EGR valve – returns exhaust to intake (reduces NOx)', 'EGR cooler – a leak causes white smoke and coolant loss', 'Oxidation catalyst (DOC) – burns CO, HC, helps regeneration', 'Diesel particulate filter (DPF) – traps soot', 'Differential pressure sensor – measures soot load', 'Exhaust temperature sensors', 'AdBlue doser (injector)', 'SCR catalyst – NOx + urea → nitrogen + water', 'NOx sensors before/after SCR', 'AdBlue tank (32.5 % urea) – never mix with diesel'],
  KEY(40, 0, [[AIR, 'fresh air'], ['#9a6b4f', 'recirculated exhaust (EGR)'], ['#888', 'exhaust flow'], ['#4aa3ff', 'AdBlue']]));

// 18 VEHICLE SYSTEMS
DG['vehicle-systems'] = FIG(900, 420,
  T(450, 28, 'The main systems of a vehicle (pickup shown, X-ray side view)', { b: 1, s: 16 }) +
  P('M60,250 L90,170 L280,150 L330,90 L520,90 L560,150 L560,170 L860,170 L860,260 L60,260 Z', 'var(--dg-fill2)') +
  L(80, 285, 860, 285, '#555', 9) + T(470, 305, 'ladder frame (chassis)', { s: 12 }) +
  C(190, 285, 52, 'url(#hRubber)') + C(190, 285, 24, 'url(#hSteelV)') + C(720, 285, 52, 'url(#hRubber)') + C(720, 285, 24, 'url(#hSteelV)') +
  R(100, 175, 150, 70, 'url(#hIron)', 8) + T(175, 215, 'engine', { c: '#fff', b: 1 }) + R(70, 190, 26, 50, 'url(#hFins)', 2) + R(260, 205, 90, 40, 'url(#hSteel)', 6) + L(350, 235, 690, 285, '#c88a00', 6) + R(690, 268, 60, 36, 'url(#hIron)', 18) +
  R(110, 150, 40, 22, '#333', 3) + R(360, 110, 120, 50, '#bcd0e6', 6) + C(250, 130, 12, 'url(#hSteel)') + R(610, 200, 60, 35, '#e9d27a', 6) + coil(258, 250, 258, 228, 4, 7, '#c0392b', 2.5) + P('M680,262 Q720,230 770,262', 'none', '#555', 5) + C(190, 285, 32, 'none', '#d62828', 3) +
  N(1, 175, 210, 175, 60) + N(2, 83, 215, 40, 150) + N(3, 305, 225, 330, 330) + N(4, 520, 260, 520, 340) + N(5, 720, 285, 800, 340) + N(6, 190, 285, 110, 340) + N(7, 258, 240, 260, 330) + N(8, 130, 160, 120, 110) + N(9, 250, 130, 260, 60) + N(10, 420, 135, 420, 60) + N(11, 640, 217, 640, 130) + N(12, 725, 245, 800, 130),
  'Vehicle main systems',
  ['Engine (motor)', 'Cooling system: radiator', 'Gearbox (transmission)', 'Propeller shaft (drivetrain)', 'Rear axle + differential', 'Brakes (disc front)', 'Suspension (springs, dampers)', 'Battery + electrics', 'Steering', 'Cabin, body (carrosserie), safety systems', 'Fuel tank', 'Leaf springs (rear)']);

// 19 FLUIDS
const res = (x, y, col, label, sym) => R(x - 32, y - 24, 64, 48, col, 10) + T(x, y + 6, sym, { s: 16, b: 1 }) + T(x, y + 44, label, { s: 12, b: 1 });
DG['fluids'] = FIG(900, 470,
  T(450, 28, 'Engine bay check points (typical layout – confirm in your owner’s manual)', { b: 1, s: 16 }) +
  P('M60,60 L840,60 L870,400 L30,400 Z', 'var(--dg-fill2)') + R(320, 150, 260, 180, 'url(#hIron)', 14) + T(450, 245, 'ENGINE', { b: 1, c: '#fff' }) + R(70, 80, 760, 40, 'url(#hFins)', 4) + T(450, 105, 'radiator (front)', { s: 12 }) +
  res(130, 180, '#ffd6e6', 'coolant tank', 'COOL') + res(450, 170, '#f4d58d', 'oil filler cap', 'OIL') + C(480, 300, 9, '#e8b84a') + T(480, 345, 'dipstick (yellow)', { s: 12, b: 1 }) + L(480, 300, 480, 330, '#e8b84a', 3) +
  res(760, 330, '#fff7d6', 'brake fluid', 'DOT 4') + res(130, 330, '#d6ecff', 'washer fluid', 'WASH') + res(700, 180, '#ffd6d6', 'power steering', 'PS') + R(560, 340, 100, 50, 'url(#hIron)', 6) + T(610, 370, 'battery', { c: '#fff', s: 12, b: 1 }) + R(255, 170, 40, 120, '#e9e2cc', 8) + T(275, 310, 'air filter', { s: 12, b: 1 }) +
  T(450, 430, 'Check fluids with the engine cold and the vehicle on level ground. Never open the hot radiator cap.', { s: 12.5, c: 'var(--dg-muted)' }),
  'Fluid check locations');

// 20 SAFE LIFTING
DG['jackstand'] = FIG(900, 470,
  T(450, 28, 'Lifting a vehicle safely', { b: 1, s: 16 }) +
  // side view vehicle
  P('M80,200 L130,140 L560,140 L620,200 L640,230 L60,230 Z', 'var(--dg-fill2)') + L(70, 245, 640, 245, '#555', 9) + T(350, 225, 'frame rail / sill = lifting points', { s: 12 }) +
  C(150, 300, 44, 'url(#hRubber)') + C(150, 300, 18, 'url(#hSteelV)') + C(540, 300, 44, 'url(#hRubber)') + C(540, 300, 18, 'url(#hSteelV)') + L(20, 346, 680, 346, '#333', 3) +
  // chock
  P('M600,346 L640,346 L640,316 Z', '#f2c200') + T(640, 368, 'wheel chocks', { s: 12, b: 1 }) +
  // axle stand
  P('M250,346 L270,262 L300,262 L320,346 Z', 'url(#hSteel)') + R(272, 249, 26, 14, '#2d8a3e', 3) + C(285, 300, 5, '#d62828') + T(285, 390, 'AXLE STAND ✓', { b: 1, c: 'var(--dg-good)', s: 14 }) + T(285, 408, 'locked with pin, under frame', { s: 12 }) +
  // jack
  R(380, 320, 110, 26, 'url(#hIron)', 4) + L(435, 320, 435, 255, '#555', 10) + R(420, 248, 30, 10, '#333', 2) + L(490, 333, 560, 300, '#555', 4) + T(435, 390, 'JACK – lifting only', { b: 1, c: 'var(--dg-warn)', s: 14 }) + T(435, 408, 'never work under it', { s: 12 }) +
  // panel wrong
  R(700, 120, 180, 230, 'var(--dg-fill2)', 10) + T(790, 145, 'NEVER', { b: 1, c: 'var(--dg-warn)', s: 15 }) +
  ['bricks or blocks', 'only a jack', 'soft or sloping ground', 'lift on the sump', 'or on the gearbox', 'body under the vehicle', 'with engine running'].map((t, i) => T(715, 175 + i * 24, '✗ ' + t, { a: 'start', s: 13 })).join('') +
  T(450, 450, 'Steps: chock wheels · handbrake on · lift at the manufacturer point · place stands · lower onto stands · shake-test before going under', { s: 12.5, c: 'var(--dg-muted)' }),
  'Safe lifting with axle stands');

// 21 WARNING LIGHTS (symbols)
const lamp = (x, y, col, sym, name, sub) => R(x, y, 270, 74, 'var(--dg-fill2)', 10, 'none') + C(x + 38, y + 37, 26, col, 'none') + `<g transform="translate(${x + 38},${y + 37})" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${sym}</g>` + T(x + 74, y + 32, name, { a: 'start', b: 1, s: 13 }) + T(x + 74, y + 52, sub, { a: 'start', s: 11.5 });
const S = {
  oil: '<path d="M-14,6 L6,6 L14,-2 L-4,-2 L-8,-6 L-14,-6 Z M14,-2 L18,-6 M-14,-2 L-18,-2" /><circle cx="16" cy="6" r="1.5" fill="#fff"/>',
  temp: '<path d="M0,-14 L0,6"/><circle cx="0" cy="9" r="4"/><path d="M4,-10 L9,-10 M4,-4 L9,-4 M-12,14 q4,-3 8,0 t8,0 t8,0"/>',
  bat: '<rect x="-13" y="-8" width="26" height="17" rx="2"/><path d="M-8,-12 L-8,-8 M8,-12 L8,-8 M-9,0 L-3,0 M3,0 L9,0 M6,-3 L6,3"/>',
  brake: '<circle cx="0" cy="0" r="11"/><path d="M-16,-9 A18,18 0 0,0 -16,9 M16,-9 A18,18 0 0,1 16,9 M0,-6 L0,2"/><circle cx="0" cy="6" r="1.4" fill="#fff"/>',
  eng: '<path d="M-14,-4 L-8,-4 L-8,-9 L6,-9 L6,-5 L12,-5 L12,8 L-8,8 L-8,4 L-14,4 Z M12,-1 L17,-1"/>',
  abs: '<circle cx="0" cy="0" r="12"/><text x="0" y="4" font-size="10" text-anchor="middle" fill="#fff" stroke="none" font-weight="700" font-family="Arial">ABS</text>',
  srs: '<circle cx="-4" cy="-10" r="3"/><path d="M-4,-6 L-2,4 L6,4 L8,12 M-4,-2 L4,-2"/><circle cx="10" cy="-2" r="6"/>',
  glow: '<path d="M-12,-2 q3,-6 6,0 t6,0 t6,0 t6,0"/><path d="M-12,6 q3,-6 6,0 t6,0 t6,0 t6,0"/>',
  tpms: '<path d="M-12,-8 Q-16,4 -10,10 L10,10 Q16,4 12,-8"/><path d="M0,-6 L0,2"/><circle cx="0" cy="6" r="1.3" fill="#fff"/>',
  wif: '<path d="M0,-12 Q-10,2 -6,8 Q0,13 6,8 Q10,2 0,-12 Z"/><path d="M-14,12 L14,12"/>',
  eps: '<circle cx="0" cy="0" r="10"/><path d="M-10,0 L10,0 M0,0 L0,10"/><path d="M14,-8 L14,2"/><circle cx="14" cy="6" r="1.3" fill="#fff"/>',
  dpf: '<rect x="-12" y="-7" width="24" height="14" rx="5"/><circle cx="-4" cy="0" r="1.2" fill="#fff"/><circle cx="2" cy="-2" r="1.2" fill="#fff"/><circle cx="5" cy="3" r="1.2" fill="#fff"/>',
};
DG['warning-lights'] = FIG(900, 470,
  T(450, 28, 'Dashboard warning lights: colour tells urgency', { b: 1, s: 16 }) +
  T(155, 62, 'RED – stop safely now', { b: 1, c: '#d62828', s: 14 }) + T(450, 62, 'AMBER – check soon', { b: 1, c: '#c78a00', s: 14 }) + T(745, 62, 'AMBER (airbag: RED)', { b: 1, c: '#c78a00', s: 14 }) +
  lamp(20, 80, '#d62828', S.oil, 'Oil pressure', 'stop engine immediately') + lamp(20, 170, '#d62828', S.temp, 'Coolant temperature', 'stop, let it cool') + lamp(20, 260, '#d62828', S.bat, 'Charging (battery)', 'alternator not charging') + lamp(20, 350, '#d62828', S.brake, 'Brake system', 'fluid low / handbrake') +
  lamp(315, 80, '#e0a100', S.eng, 'Check engine (MIL)', 'flashing = severe misfire') + lamp(315, 170, '#e0a100', S.abs, 'ABS', 'normal brakes still work') + lamp(315, 260, '#e0a100', S.glow, 'Glow plugs (diesel)', 'wait until it goes out') + lamp(315, 350, '#e0a100', S.tpms, 'Tyre pressure', 'check all tyres') +
  lamp(610, 80, '#e0a100', S.wif, 'Water in fuel', 'drain the separator') + lamp(610, 170, '#e0a100', S.eps, 'Power steering', 'steering may be heavy') + lamp(610, 260, '#e0a100', S.dpf, 'DPF', 'drive steadily to clean') + lamp(610, 350, '#d62828', S.srs, 'Airbag (SRS)', 'airbags may not work'),
  'Warning light colours');

// 22 NOISE MAP
DG['noise-map'] = FIG(900, 470,
  T(450, 28, 'Where does the noise come from? (and when)', { b: 1, s: 16 }) +
  P('M60,260 L90,190 L280,170 L330,110 L520,110 L560,170 L840,170 L840,270 L60,270 Z', 'var(--dg-fill2)') + C(190, 290, 50, 'url(#hRubber)') + C(190, 290, 22, 'url(#hSteelV)') + C(700, 290, 50, 'url(#hRubber)') + C(700, 290, 22, 'url(#hSteelV)') + L(30, 340, 870, 340, '#333', 2) +
  N(1, 160, 200, 160, 80) + N(2, 110, 215, 60, 140) + N(3, 190, 290, 120, 380) + N(4, 230, 280, 280, 380) + N(5, 245, 300, 250, 150) + N(6, 420, 260, 420, 380) + N(7, 700, 290, 760, 380) + N(8, 580, 250, 580, 380) + N(9, 120, 250, 40, 300) + N(10, 400, 150, 400, 70) + N(11, 820, 250, 860, 140),
  'Noise location guide',
  ['Deep knock rising with rpm → engine bearings (stop!)', 'Squeal at start / full lock → drive belt', 'Grinding when braking → pads worn to metal', 'Click when turning under power → CV joint', 'Rattle on rough roads → anti-roll bar links', 'Clunk taking off / reversing → propshaft U-joint', 'Hum rising with speed, changes when weaving → wheel bearing', 'Whine on acceleration or coasting → differential', 'Ticking at cold start → exhaust manifold leak', 'Rattles from dashboard → loose trim', 'Rattle under car → loose heat shield']);

// 23 DECISION
const nd = (x, y, w, h, t, f = 'var(--dg-fill2)') => R(x, y, w, h, f, 10) + t.split('|').map((s, i, a) => T(x + w / 2, y + h / 2 + 5 + (i - (a.length - 1) / 2) * 16, s, { s: 13, b: i === 0 })).join('');
DG['decision'] = FIG(900, 560,
  T(450, 28, 'Is the mechanic’s recommendation justified?', { b: 1, s: 16 }) +
  nd(330, 50, 240, 50, 'Mechanic recommends a repair', '#fff') + L(450, 100, 450, 128, 'var(--dg-ink)', 1.5, 'm3') +
  nd(300, 130, 300, 60, 'Q1 · Evidence shown?|measurement, old part, photo, code + test') +
  L(300, 160, 200, 160, 'var(--dg-ink)', 1.5, 'm3') + T(250, 152, 'no', { s: 12, b: 1 }) + nd(20, 130, 180, 60, 'Ask to see it|before agreeing', '#ffe0e0') +
  L(450, 190, 450, 218, 'var(--dg-ink)', 1.5, 'm3') + T(462, 210, 'yes', { s: 12, b: 1, a: 'start' }) +
  nd(300, 220, 300, 60, 'Q2 · Safety-critical?|brakes, steering, tyres, fuel leak') +
  L(600, 250, 700, 250, 'var(--dg-ink)', 1.5, 'm3') + T(650, 242, 'yes', { s: 12, b: 1 }) + nd(700, 220, 180, 60, 'Repair now|before driving', '#ffd6d6') +
  L(450, 280, 450, 308, 'var(--dg-ink)', 1.5, 'm3') + T(462, 300, 'no', { s: 12, b: 1, a: 'start' }) +
  nd(300, 310, 300, 60, 'Q3 · Due by schedule or|known fault for this model?') +
  L(600, 340, 700, 340, 'var(--dg-ink)', 1.5, 'm3') + T(650, 332, 'yes', { s: 12, b: 1 }) + nd(700, 310, 180, 60, 'Plan it soon|(prevents bigger damage)', '#fff2cc') +
  L(300, 340, 200, 340, 'var(--dg-ink)', 1.5, 'm3') + T(250, 332, 'no', { s: 12, b: 1 }) + nd(20, 310, 180, 60, 'Ask why · get a|second opinion', '#ffe0e0') +
  L(450, 370, 450, 398, 'var(--dg-ink)', 1.5, 'm3') +
  nd(300, 400, 300, 60, 'Q4 · Root cause addressed?|“why did it fail?”') +
  L(450, 460, 450, 488, 'var(--dg-ink)', 1.5, 'm3') + nd(250, 490, 400, 56, 'Agree a written quote: priorities, parts|(genuine / quality), labour, warranty', '#e2f5ea'),
  'Judging a recommendation');

})();
