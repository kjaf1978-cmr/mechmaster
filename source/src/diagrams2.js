// Detailed cutaway diagrams (v1.2). Override the simple versions in diagrams.js.
(() => {
const defs = `<defs>
<marker id="a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--dg-ink)"/></marker>
<marker id="a2r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--dg-warn)"/></marker>
<marker id="a2b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--dg-blue)"/></marker>
<linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b939c"/><stop offset=".45" stop-color="#dfe3e8"/><stop offset="1" stop-color="#7d858e"/></linearGradient>
<linearGradient id="gSteelV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7eb"/><stop offset="1" stop-color="#868e97"/></linearGradient>
<linearGradient id="gAlu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9dde2"/><stop offset="1" stop-color="#a9b0b8"/></linearGradient>
<linearGradient id="gIron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b8189"/><stop offset="1" stop-color="#4b5058"/></linearGradient>
<linearGradient id="gHot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd166"/><stop offset=".6" stop-color="#f77f00"/><stop offset="1" stop-color="#d62828"/></linearGradient>
<linearGradient id="gAir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe3ff"/><stop offset="1" stop-color="#8db8f0"/></linearGradient>
<linearGradient id="gExh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a9a9a"/><stop offset="1" stop-color="#5c5c5c"/></linearGradient>
<linearGradient id="gFric" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b4f3a"/><stop offset="1" stop-color="#8a6a50"/></linearGradient>
<pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#9aa1a9"/><line x1="0" y1="0" x2="0" y2="6" stroke="#6e757d" stroke-width="2"/></pattern>
<pattern id="water" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#bcd8f5"/><path d="M0,5 q2.5,-3 5,0 t5,0" fill="none" stroke="#7fa9d8" stroke-width="1"/></pattern>
</defs>`;
const SV = (w, h, body, title) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" class="dg">${defs}<title>${title}</title><rect width="${w}" height="${h}" fill="var(--dg-fill)" rx="8"/>${body}</svg>`;
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 14}" text-anchor="${o.a || 'middle'}" fill="${o.c || 'var(--dg-ink)'}" font-weight="${o.b ? 700 : 400}" font-family="Barlow,Arial,sans-serif">${t}</text>`;
// numbered callout: dot on part, leader line, numbered circle
const N = (n, px, py, lx, ly) => `<line x1="${px}" y1="${py}" x2="${lx}" y2="${ly}" stroke="var(--dg-ink)" stroke-width="1.2"/><circle cx="${px}" cy="${py}" r="3" fill="var(--dg-ink)"/><circle cx="${lx}" cy="${ly}" r="12" fill="var(--dg-warn)"/><text x="${lx}" y="${ly + 5}" font-size="13" text-anchor="middle" fill="#fff" font-weight="700" font-family="Barlow,Arial,sans-serif">${n}</text>`;
// legend block in columns
const LEG = (x, y, items, cols = 2, colw = 380, rowh = 22) => items.map((t, i) => {
  const cx = x + Math.floor(i / Math.ceil(items.length / cols)) * colw, cy = y + (i % Math.ceil(items.length / cols)) * rowh;
  return `<circle cx="${cx + 10}" cy="${cy - 5}" r="10" fill="var(--dg-warn)"/><text x="${cx + 10}" y="${cy}" font-size="12" text-anchor="middle" fill="#fff" font-weight="700" font-family="Barlow,Arial,sans-serif">${i + 1}</text>` + T(cx + 26, cy, t, { a: 'start', s: 13.5 });
}).join('');
const P = (d, f = 'none', st = 'var(--dg-ink)', sw = 1.5, extra = '') => `<path d="${d}" fill="${f}" stroke="${st}" stroke-width="${sw}" ${extra}/>`;
const R = (x, y, w, h, f, r = 2, st = 'var(--dg-ink)', sw = 1.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
const C = (x, y, r, f, st = 'var(--dg-ink)', sw = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
const coil = (x1, y1, x2, y2, n, w, col = '#c0392b', sw = 3) => { let d = `M${x1},${y1}`; const dx = (x2 - x1) / n, dy = (y2 - y1) / n; const L = Math.hypot(x2 - x1, y2 - y1), ux = -(y2 - y1) / L * w, uy = (x2 - x1) / L * w; for (let i = 0; i < n; i++) { d += ` L${x1 + dx * (i + .5) + ux * (i % 2 ? -1 : 1)},${y1 + dy * (i + .5) + uy * (i % 2 ? -1 : 1)}`; } d += ` L${x2},${y2}`; return P(d, 'none', col, sw); };

// ---------- 1. Four-stroke cycle: four cylinders with valves, cam lobes, spark plug/injector, crank positions
function cylinder(x, label, sub, pistonTop, crankAngle, inOpen, exOpen, gas, extra) {
  const cx = x + 80, top = 120, bore = 110;
  const camIn = inOpen ? 0 : 180, camEx = exOpen ? 0 : 180;
  const lobe = (cx0, cy0, ang) => `<g transform="rotate(${ang} ${cx0} ${cy0})"><path d="M${cx0 - 11},${cy0} a11,11 0 0 0 22,0 L${cx0},${cy0 + 22} Z" fill="url(#gSteelV)" stroke="var(--dg-ink)"/></g>` + C(cx0, cy0, 3, 'var(--dg-ink)');
  const valve = (vx, open, col) => { const dy = open ? 14 : 0; return `<line x1="${vx}" y1="${top - 34 + dy}" x2="${vx}" y2="${top + 6 + dy}" stroke="#555" stroke-width="4"/><path d="M${vx - 14},${top + 8 + dy} L${vx + 14},${top + 8 + dy} L${vx + 4},${top + 1 + dy} L${vx - 4},${top + 1 + dy} Z" fill="${col}" stroke="var(--dg-ink)"/>` + coil(vx, top - 30, vx, top - 12, 5, 6, '#7a8691', 2); };
  const ca = crankAngle * Math.PI / 180, crX = cx + 26 * Math.sin(ca), crY = 390 - 26 * Math.cos(ca);
  const gasFill = { in: 'url(#gAir)', comp: 'url(#gAir)', burn: 'url(#gHot)', ex: 'url(#gExh)' }[gas];
  return `<g>` +
    // head
    R(x + 10, top - 50, 140, 52, 'url(#gAlu)', 4) + lobe(cx - 30, top - 62, camIn) + lobe(cx + 30, top - 62, camEx) +
    // ports
    P(`M${x + 10},${top - 14} L${cx - 26},${top - 14} L${cx - 22},${top}`, 'none', 'var(--dg-blue)', 6, 'opacity=".7"') +
    P(`M${x + 150},${top - 14} L${cx + 26},${top - 14} L${cx + 22},${top}`, 'none', '#777', 6, 'opacity=".8"') +
    // cylinder walls
    R(x + 18, top, 14, 230, 'url(#hatch)', 0) + R(x + 128, top, 14, 230, 'url(#hatch)', 0) +
    // gas
    `<rect x="${x + 32}" y="${top + 2}" width="${bore - 14 + 0}" height="${pistonTop - top - 2}" fill="${gasFill}"/>` +
    valve(cx - 24, inOpen, 'url(#gSteel)') + valve(cx + 24, exOpen, 'url(#gSteel)') + (extra || '') +
    // piston with rings
    R(x + 33, pistonTop, 94, 48, 'url(#gAlu)', 3) + [8, 15, 24].map(o => `<line x1="${x + 33}" y1="${pistonTop + o}" x2="${x + 127}" y2="${pistonTop + o}" stroke="#555" stroke-width="2"/>`).join('') + C(cx, pistonTop + 32, 6, '#666') +
    // rod + crank
    `<line x1="${cx}" y1="${pistonTop + 32}" x2="${crX}" y2="${crY}" stroke="#4b5058" stroke-width="11" stroke-linecap="round"/>` +
    C(cx, 390, 40, 'none', 'var(--dg-muted)', 1) + C(cx, 390, 14, 'url(#gIron)') + `<line x1="${cx}" y1="390" x2="${crX}" y2="${crY}" stroke="#4b5058" stroke-width="16" stroke-linecap="round"/>` + C(crX, crY, 7, '#ccc') +
    T(cx, 26, label, { b: 1, s: 16 }) + sub.split('|').map((t,i)=>T(cx, 452 + i*16, t, { s: 12.5 })).join('') + `</g>`;
}
DG['four-stroke'] = SV(700, 580,
  cylinder(0, '1 · INTAKE', 'piston moves down|intake valve open', 280, 180, 1, 0, 'in', `<path d="M60,98 l18,22" stroke="var(--dg-blue)" stroke-width="3" marker-end="url(#a2b)"/>`) +
  cylinder(170, '2 · COMPRESSION', 'piston moves up|both valves closed', 170, 360, 0, 0, 'comp', '') +
  cylinder(340, '3 · POWER', 'ignition: hot gas|pushes piston down', 260, 160, 0, 0, 'burn', `<rect x="414" y="62" width="12" height="40" fill="#ddd" stroke="var(--dg-ink)"/><path d="M420,122 l-8,12 l8,-2 l-6,14" stroke="#ffcc00" stroke-width="3" fill="none"/>`) +
  cylinder(510, '4 · EXHAUST', 'piston moves up|exhaust valve open', 180, 340, 0, 1, 'ex', `<path d="M622,120 l18,-22" stroke="#777" stroke-width="3" marker-end="url(#a2)"/>`) +
  T(350, 505, 'One cycle = 4 strokes = 2 crankshaft turns (720°). Camshafts turn at half crankshaft speed.', { s: 14, b: 1 }) +
  T(350, 528, 'Petrol: spark plug ignites the mixture · Diesel: fuel injected into hot compressed air ignites by itself', { s: 13, c: 'var(--dg-muted)' }) +
  `<rect x="150" y="546" width="14" height="12" fill="url(#gAir)"/>` + T(170, 557, 'fresh air / mixture', { a: 'start', s: 12 }) + `<rect x="300" y="546" width="14" height="12" fill="url(#gHot)"/>` + T(320, 557, 'combustion', { a: 'start', s: 12 }) + `<rect x="420" y="546" width="14" height="12" fill="url(#gExh)"/>` + T(440, 557, 'exhaust gas', { a: 'start', s: 12 }),
  'Four-stroke cycle cutaway');

// ---------- 2. Engine construction cross-section (inline engine, front view)
DG['engine-parts'] = SV(800, 640,
  // valve cover
  P('M260,40 Q400,10 540,40 L545,70 L255,70 Z', 'url(#gAlu)') +
  // camshafts and buckets
  C(345, 92, 18, 'url(#gSteelV)') + C(455, 92, 18, 'url(#gSteelV)') + P('M345,92 m-18,0 a18,18 0 0 0 36,0 l-18,22 z', 'url(#gSteelV)') + P('M455,92 m-18,0 a18,18 0 0 0 36,0 l-18,22 z', 'url(#gSteelV)') +
  R(330, 115, 30, 18, '#bbb') + R(440, 115, 30, 18, '#bbb') +
  // head casting
  P('M250,70 L550,70 L560,205 L240,205 Z', 'url(#gAlu)') + `<rect x="270" y="150" width="40" height="30" fill="url(#water)"/><rect x="490" y="150" width="40" height="30" fill="url(#water)"/>` +
  // valves
  coil(345, 135, 345, 160, 5, 9, '#7a8691', 2.5) + coil(455, 135, 455, 160, 5, 9, '#7a8691', 2.5) +
  `<line x1="345" y1="133" x2="360" y2="205" stroke="#555" stroke-width="5"/><line x1="455" y1="133" x2="440" y2="205" stroke="#555" stroke-width="5"/>` +
  P('M342,205 L380,205 L368,197 L352,197 Z', 'url(#gSteel)') + P('M420,205 L458,205 L448,197 L432,197 Z', 'url(#gSteel)') +
  // ports
  P('M250,160 Q300,165 352,198', 'none', 'var(--dg-blue)', 8, 'opacity=".55"') + P('M550,160 Q500,165 448,198', 'none', '#777', 8, 'opacity=".7"') +
  // injector/spark plug
  R(394, 120, 12, 82, '#e9e9e9') +
  // head gasket
  R(238, 205, 324, 7, 'var(--dg-warn)', 1) +
  // block
  P('M240,212 L560,212 L580,420 L600,420 L600,470 L200,470 L200,420 L220,420 Z', 'url(#gIron)') +
  `<rect x="252" y="230" width="34" height="120" fill="url(#water)"/><rect x="514" y="230" width="34" height="120" fill="url(#water)"/>` +
  // cylinder bore
  R(310, 212, 180, 190, '#f2f2f2', 0) +
  // piston
  R(318, 250, 164, 80, 'url(#gAlu)', 4) + [262, 274, 290].map(y => `<line x1="318" y1="${y}" x2="482" y2="${y}" stroke="#555" stroke-width="2.5"/>`).join('') + C(400, 305, 11, '#777') +
  // rod
  P('M388,305 L382,470 L418,470 L412,305 Z', 'url(#gSteel)') +
  // crankshaft
  // main bearing caps
  R(345, 470, 110, 14, '#999', 2) +
  // sump with oil
  P('M200,470 L600,470 L590,560 Q400,600 210,560 Z', 'url(#gAlu)') + P('M218,545 Q400,585 582,545 L586,560 Q400,598 214,560 Z', '#c8941e', 'none') + R(380, 550, 40, 24, '#777', 3) + T(400, 590, 'oil', { s: 12, c: '#7a5a00' }) +
  C(400, 500, 50, 'none', 'var(--dg-muted)', 1) + C(400, 490, 22, 'url(#gSteelV)') + P('M345,500 Q400,548 455,500 L442,525 Q400,560 358,525 Z', 'url(#gIron)') + C(400, 520, 16, 'url(#gSteel)') +
  // oil pump pickup and gallery
  P('M400,560 L400,540 L250,540 L250,440', 'none', '#c8941e', 4) + P('M250,440 L250,425 L370,425 L388,470', 'none', '#c8941e', 3) +
  // timing drive (front)
  C(110, 95, 34, 'none') + C(110, 500, 24, 'none') + P('M76,95 L86,500 M144,95 L134,500', 'none', 'var(--dg-blue)', 4) + T(110, 300, 'timing', { s: 13, c: 'var(--dg-blue)', b: 1 }) + T(110, 318, 'belt / chain', { s: 13, c: 'var(--dg-blue)', b: 1 }) +
  // flywheel (rear) indicated
  R(640, 430, 30, 150, 'url(#gIron)', 4) + T(655, 600, 'flywheel', { s: 12 }) + `<line x1="450" y1="500" x2="640" y2="500" stroke="#555" stroke-width="6"/>` +
  N(1, 345, 92, 300, 30) + N(2, 345, 147, 210, 120) + N(3, 365, 200, 210, 165) + N(4, 400, 150, 455, 30) + N(5, 520, 165, 610, 120) +
  N(6, 560, 208, 640, 200) + N(7, 330, 262, 640, 250) + N(8, 400, 305, 640, 300) + N(9, 400, 400, 640, 350) + N(10, 410, 520, 700, 470) +
  N(11, 400, 477, 260, 610) + N(12, 400, 558, 470, 615) + N(13, 270, 300, 160, 400) + N(14, 110, 160, 40, 220) +
  LEG(20, 650 - 0, [], 1) ,
  'Engine construction cross-section');
// legend under engine: append separately (taller viewBox)
DG['engine-parts'] = DG['engine-parts'].replace('viewBox="0 0 800 640"', 'viewBox="0 0 800 820"').replace('<rect width="800" height="640"', '<rect width="800" height="820"').replace('</svg>',
  LEG(30, 650, ['Camshaft and lobe (opens valve)', 'Valve spring (closes valve)', 'Valve: intake left, exhaust right', 'Injector (diesel) or spark plug (petrol)', 'Cylinder head (aluminium) with water passages', 'Head gasket – seals gas, coolant, oil', 'Piston with compression and oil rings', 'Gudgeon (piston) pin', 'Connecting rod', 'Crankshaft with counterweight', 'Main bearing cap and shells', 'Sump (oil pan) with oil strainer', 'Water jacket (coolant around cylinders)', 'Timing belt/chain: crank drives camshaft at ½ speed'], 2, 380, 23) + '</svg>');

// ---------- 3. Brakes: disc caliper cross-section + drum brake + hydraulic circuit
DG['brakes'] = SV(820, 700,
  T(200, 30, 'A · Disc brake (floating caliper, section)', { b: 1, s: 16 }) +
  // disc
  R(185, 60, 30, 260, 'url(#gIron)', 3) + R(196, 60, 8, 260, '#5a5f66', 0) + `<line x1="200" y1="320" x2="200" y2="340" stroke="var(--dg-ink)" stroke-dasharray="4 3"/>` +
  // hub + wheel stud
  R(120, 300, 160, 40, 'url(#gSteel)', 6) + T(200, 360, 'hub (turns with wheel)', { s: 12 }) +
  // caliper body C-shape
  P('M120,70 L280,70 L280,190 L240,190 L240,100 L160,100 L160,190 L120,190 Z', 'url(#gIron)') +
  // piston bore on inner side
  R(122, 112, 44, 66, '#f0f0f0', 2) + R(126, 116, 36, 58, 'url(#gAlu)', 3) + R(122, 108, 6, 74, '#222', 0) +
  // pads
  R(166, 112, 8, 66, '#666', 1) + R(174, 112, 11, 66, 'url(#gFric)', 1) + R(226, 112, 8, 66, '#666', 1) + R(215, 112, 11, 66, 'url(#gFric)', 1) +
  // fluid inlet
  P('M100,145 L122,145', 'none', '#d8b23a', 6) + T(70, 140, 'fluid', { s: 12 }) + T(70, 155, 'pressure', { s: 12 }) +
  P('M140,200 L140,230', 'none', 'var(--dg-warn)', 2, 'marker-end="url(#a2r)"') +
  // guide pin
  R(270, 200, 50, 12, 'url(#gSteel)', 6) + R(262, 196, 12, 20, '#333', 3) +
  N(1, 200, 250, 330, 250) + N(2, 140, 145, 60, 210) + N(3, 180, 150, 60, 250) + N(4, 168, 120, 60, 90) + N(5, 260, 120, 330, 100) + N(6, 300, 206, 340, 170) + N(7, 124, 175, 60, 290) +
  // drum brake
  T(620, 30, 'B · Drum brake (rear)', { b: 1, s: 16 }) +
  C(620, 190, 140, 'url(#gIron)') + C(620, 190, 122, '#f0f0f0') +
  P('M538,120 A110,110 0 0,0 538,260', 'none', 'url(#gFric)', 16) + P('M702,120 A110,110 0 0,1 702,260', 'none', 'url(#gFric)', 16) +
  P('M548,118 A100,100 0 0,0 548,262', 'none', '#666', 5) + P('M692,118 A100,100 0 0,1 692,262', 'none', '#666', 5) +
  R(585, 80, 70, 22, 'url(#gSteel)', 4) + R(590, 76, 10, 30, '#555', 1) + R(640, 76, 10, 30, '#555', 1) +
  coil(560, 160, 680, 160, 10, 7, '#c0392b', 2.5) + R(570, 280, 100, 16, '#999', 3) + C(620, 190, 32, 'url(#gSteel)') +
  N(8, 620, 91, 790, 70) + N(9, 545, 190, 470, 190) + N(10, 620, 160, 790, 160) + N(11, 620, 288, 790, 300) + N(12, 750, 190, 790, 240) +
  // hydraulic circuit
  T(410, 400, 'C · Hydraulic circuit (dual-circuit, diagonal split shown)', { b: 1, s: 16 }) +
  R(40, 440, 60, 18, '#555', 4) + P('M100,449 L135,449', 'none', '#555', 6) + T(70, 480, 'pedal', { s: 12 }) +
  C(185, 449, 48, 'url(#gAlu)') + T(185, 453, 'booster', { s: 12, b: 1 }) +
  R(235, 430, 130, 38, 'url(#gSteel)', 6) + R(255, 410, 90, 20, '#f6edc9', 4) + T(300, 425, 'reservoir', { s: 11 }) + T(300, 455, 'master cyl.', { s: 12, b: 1 }) +
  P('M365,440 L420,440 L420,520 L560,520 L560,560', 'none', '#d8b23a', 4) + P('M365,458 L400,458 L400,640 L700,640 L700,600', 'none', '#c48f00', 4) +
  P('M420,520 L300,520 L300,600', 'none', '#d8b23a', 4) + P('M400,640 L250,640', 'none', '#c48f00', 4) +
  R(540, 560, 40, 30, '#888', 3) + T(560, 610, 'front L', { s: 12 }) + R(280, 600, 40, 30, '#888', 3) + T(300, 595, 'rear R', { s: 12 }) +
  R(680, 570, 40, 30, '#888', 3) + T(700, 562, 'front R', { s: 12 }) + R(210, 625, 40, 30, '#888', 3) + T(230, 672, 'rear L', { s: 12 }) +
  R(440, 590, 90, 32, 'var(--dg-fill2)', 4) + T(485, 611, 'ABS unit', { s: 12, b: 1 }) +
  T(610, 470, 'circuit 1 (light)', { s: 12, c: '#b08a10' }) + T(610, 490, 'circuit 2 (dark)', { s: 12, c: '#8a6a00' }) +
  LEG(40, 400 - 0, [], 1),
  'Disc and drum brakes and hydraulic circuit');
DG['brakes'] = DG['brakes'].replace('viewBox="0 0 820 700"', 'viewBox="0 0 820 830"').replace('<rect width="820" height="700"', '<rect width="820" height="830"').replace('</svg>',
  LEG(30, 715, ['Brake disc (rotor), ventilated', 'Caliper piston pushes inner pad', 'Brake pad (friction material)', 'Piston seal – also retracts piston', 'Caliper slides and pulls outer pad', 'Guide pin with rubber boot – keep greased', 'Dust boot', 'Wheel cylinder pushes shoes outward', 'Brake shoe with lining', 'Return spring', 'Adjuster (self-adjusting)', 'Drum (turns with wheel)'], 2, 400, 22) + '</svg>');

// ---------- 4. Clutch cross-section
DG['clutch'] = SV(800, 640,
  // crankshaft
  R(20, 270, 120, 40, 'url(#gSteelV)', 4) + T(70, 260, 'crankshaft', { s: 12 }) +
  // flywheel with ring gear
  P('M140,80 L195,80 L195,500 L140,500 Z', 'url(#gIron)') + R(136, 70, 14, 440, '#555', 2) + T(165, 530, 'flywheel', { s: 12 }) +
  // clutch disc: friction linings + hub
  R(195, 110, 10, 130, 'url(#gFric)', 1) + R(195, 340, 10, 130, 'url(#gFric)', 1) + R(205, 110, 4, 130, '#888', 0) + R(205, 340, 4, 130, '#888', 0) + R(209, 110, 10, 130, 'url(#gFric)', 1) + R(209, 340, 10, 130, 'url(#gFric)', 1) +
  P('M207,240 L207,265 L240,265 L240,315 L207,315 L207,340', 'none', '#666', 4) + R(200, 262, 70, 56, 'url(#gSteel)', 4) +
  coil(220, 230, 220, 255, 4, 5, '#c0392b', 2) + coil(220, 325, 220, 350, 4, 5, '#c0392b', 2) +
  // pressure plate
  R(219, 100, 26, 150, 'url(#gIron)', 2) + R(219, 330, 26, 150, 'url(#gIron)', 2) +
  // cover
  P('M245,70 L330,70 L330,90 L262,90 L262,100 L245,100 Z', 'url(#gSteel)') + P('M245,510 L330,510 L330,490 L262,490 L262,480 L245,480 Z', 'url(#gSteel)') + P('M195,70 L245,70 M195,510 L245,510', 'none', '#555', 3) +
  // diaphragm spring
  P('M245,130 Q300,150 330,95 M330,95 L340,255', 'none', 'var(--dg-warn)', 5) + P('M245,450 Q300,430 330,485 M330,485 L340,325', 'none', 'var(--dg-warn)', 5) +
  // input shaft
  R(150, 280, 460, 20, 'url(#gSteelV)', 4) + [...Array(8)].map((_, i) => `<line x1="${210 + i * 7}" y1="280" x2="${210 + i * 7}" y2="300" stroke="#666"/>`).join('') + C(150, 290, 8, '#999') +
  // release bearing on guide tube
  R(345, 250, 50, 80, 'url(#gSteel)', 6) + C(370, 290, 14, '#777') + R(395, 270, 160, 40, 'url(#gAlu)', 2) +
  // fork
  P('M420,140 L360,250 M420,140 L470,80', 'none', '#555', 10, 'stroke-linecap="round"') + C(420, 140, 8, '#333') +
  // slave cylinder
  R(470, 40, 120, 40, 'url(#gSteel)', 6) + R(488, 46, 30, 28, '#d8b23a', 2) + P('M470,60 L455,60 L470,75', 'none', '#555', 6) + P('M590,60 L640,60', 'none', '#d8b23a', 4) + T(700, 64, '← fluid from pedal', { s: 12 }) +
  // gearbox housing
  P('M330,60 L560,60 L620,160 L620,420 L560,520 L330,520', 'none', 'var(--dg-muted)', 2, 'stroke-dasharray="6 4"') + T(600, 470, 'bell housing', { s: 12, c: 'var(--dg-muted)' }) + R(610, 250, 150, 80, 'var(--dg-fill2)', 6) + T(685, 295, 'GEARBOX', { b: 1 }) +
  N(1, 160, 200, 90, 160) + N(2, 143, 100, 90, 100) + N(3, 200, 175, 230, 30) + N(4, 235, 290, 120, 360) + N(5, 220, 240, 120, 420) + N(6, 232, 400, 280, 560) + N(7, 300, 132, 300, 30) + N(8, 290, 78, 380, 30) + N(9, 370, 300, 420, 400) + N(10, 400, 170, 470, 190) + N(11, 520, 60, 520, 120) + N(12, 520, 290, 520, 380),
  'Clutch cross-section');
DG['clutch'] = DG['clutch'].replace('viewBox="0 0 800 640"', 'viewBox="0 0 800 800"').replace('<rect width="800" height="640"', '<rect width="800" height="800"').replace('</svg>',
  T(400, 592, 'Pedal released: the diaphragm spring clamps the disc between flywheel and pressure plate → engine drives gearbox.', { s: 12.5, c: 'var(--dg-muted)' }) + T(400, 612, 'Pedal pressed: the bearing pushes the spring fingers → pressure plate lifts → disc turns freely (no drive).', { s: 12.5, c: 'var(--dg-muted)' }) +
  LEG(30, 650, ['Flywheel (bolted to crankshaft)', 'Starter ring gear', 'Clutch disc linings (wear part)', 'Disc hub splined to input shaft', 'Torsion damper springs', 'Pressure plate', 'Diaphragm spring (fingers)', 'Clutch cover bolted to flywheel', 'Release (throw-out) bearing', 'Release fork and pivot', 'Slave cylinder (hydraulic)', 'Gearbox input shaft'], 2, 380, 23) + '</svg>');

// ---------- 5. Differential (rear axle, top section)
DG['differential'] = SV(820, 600,
  // housing outline
  P('M300,140 Q410,80 520,140 L560,230 Q560,330 520,360 Q410,420 300,360 Q260,330 260,230 Z', 'url(#gIron)', 'var(--dg-ink)', 2, 'opacity=".25"') +
  // axle tubes
  R(20, 225, 250, 34, 'url(#gIron)', 4, 'var(--dg-ink)', 1) + R(550, 225, 250, 34, 'url(#gIron)', 4, 'var(--dg-ink)', 1) +
  // axle shafts
  R(20, 235, 330, 14, 'url(#gSteelV)', 6) + R(470, 235, 330, 14, 'url(#gSteelV)', 6) +
  // crown wheel (ring gear) seen edge-on with teeth
  R(458, 120, 26, 245, 'url(#gSteel)', 2) + [...Array(18)].map((_, i) => `<line x1="458" y1="${126 + i * 13}" x2="450" y2="${130 + i * 13}" stroke="#555" stroke-width="2"/>`).join('') +
  // differential carrier (case)
  R(350, 170, 108, 146, 'url(#gAlu)', 10) +
  // side gears
  P('M352,200 L380,215 L380,270 L352,285 Z', 'url(#gSteel)') + P('M456,200 L428,215 L428,270 L456,285 Z', 'url(#gSteel)') +
  // spider gears + cross pin
  R(398, 175, 12, 135, '#777', 3) + P('M384,212 L424,212 L414,232 L394,232 Z', 'url(#gSteel)') + P('M384,274 L424,274 L414,254 L394,254 Z', 'url(#gSteel)') +
  // carrier bearings
  R(334, 220, 16, 46, '#aaa', 3) + R(484, 220, 16, 46, '#aaa', 3) + [226, 238, 250].map(y => C(342, y + 6, 4, '#666') + C(492, y + 6, 4, '#666')).join('') +
  // pinion and shaft
  P('M440,360 L476,360 L470,400 L446,400 Z', 'url(#gSteel)') + R(452, 400, 12, 170, 'url(#gSteelV)', 4) + R(440, 420, 36, 20, '#aaa', 3) + R(440, 480, 36, 20, '#aaa', 3) + R(430, 545, 56, 18, '#666', 3) +
  T(458, 590, 'propeller shaft from gearbox', { s: 12 }) +
  // wheels
  R(0, 160, 20, 160, '#333', 4) + R(800, 160, 20, 160, '#333', 4) +
  // arrows for turning
  P('M150,190 L90,190', 'none', 'var(--dg-blue)', 3, 'marker-end="url(#a2b)"') + T(120, 180, 'inner wheel – slower', { s: 12, c: 'var(--dg-blue)' }) +
  P('M640,190 L740,190', 'none', 'var(--dg-warn)', 3, 'marker-end="url(#a2r)"') + T(690, 180, 'outer wheel – faster', { s: 12, c: 'var(--dg-warn)' }) +
  N(1, 470, 130, 560, 90) + N(2, 458, 380, 560, 400) + N(3, 458, 430, 560, 450) + N(4, 404, 300, 320, 420) + N(5, 404, 222, 300, 100) + N(6, 366, 240, 250, 330) + N(7, 342, 240, 250, 130) + N(8, 200, 242, 200, 300) + N(9, 600, 242, 640, 300) + N(10, 458, 553, 380, 560),
  'Differential cross-section');
DG['differential'] = DG['differential'].replace('viewBox="0 0 820 600"', 'viewBox="0 0 820 760"').replace('<rect width="820" height="600"', '<rect width="820" height="760"').replace('</svg>',
  LEG(30, 625, ['Crown wheel (ring gear)', 'Pinion gear – sets final drive ratio with crown wheel', 'Pinion bearings – preload is critical', 'Differential carrier (case) and cross pin', 'Spider (planet) gears – turn only when wheel speeds differ', 'Side gears – splined to axle shafts', 'Carrier bearings – set backlash', 'Axle shaft (left)', 'Axle tube / housing', 'Pinion flange / propeller shaft'], 2, 400, 23) + '</svg>');

// ---------- 6. Common-rail system
DG['common-rail'] = SV(860, 620,
  // tank
  P('M30,430 L190,430 L200,520 L20,520 Z', 'url(#gAlu)') + P('M24,470 L196,470 L200,520 L20,520 Z', '#e9d27a', 'none') + T(110, 455, 'FUEL TANK', { b: 1, s: 13 }) +
  // filter with water separator
  R(240, 380, 80, 120, 'url(#gAlu)', 10) + R(250, 470, 60, 25, 'url(#water)', 6) + R(262, 360, 36, 20, '#555', 4) + T(280, 515, 'filter + water', { s: 12 }) + T(280, 530, 'separator', { s: 12 }) + C(280, 500, 5, '#333') +
  // HP pump
  R(390, 380, 130, 110, 'url(#gSteel)', 8) + C(455, 435, 28, 'url(#gIron)') + R(500, 372, 32, 26, '#2d6cdf', 4) + T(455, 510, 'high-pressure pump', { s: 12 }) +
  // rail
  R(300, 120, 440, 40, 'url(#gSteelV)', 20) + C(752, 140, 12, '#2d6cdf') + R(282, 128, 22, 24, '#c0392b', 4) +
  // return line (drawn under injectors)
  P('M374,235 L700,235 L780,235 L780,560 L60,560 L60,520', 'none', '#888', 2.5, 'stroke-dasharray="7 4"') + T(420, 580, 'return (leak-off) fuel back to tank', { s: 12, c: 'var(--dg-muted)' }) +
  // injectors
  [0, 1, 2, 3].map(i => { const x = 360 + i * 105; return `<line x1="${x}" y1="160" x2="${x}" y2="215" stroke="var(--dg-warn)" stroke-width="5"/>` + R(x - 14, 215, 28, 90, 'url(#gSteel)', 6) + R(x - 14, 225, 28, 18, '#2d6cdf', 3) + P(`M${x - 4},305 L${x},320 L${x + 4},305`, '#555') + `<line x1="${x + 14}" y1="235" x2="${x + 40}" y2="235" stroke="#888" stroke-width="2.5"/>` + T(x, 340, 'cyl ' + (i + 1), { s: 12 }); }).join('') +
  // engine block outline
  R(330, 300, 380, 60, 'none', 4, 'var(--dg-muted)') +
  // lines: low pressure
  P('M110,430 L110,350 L280,350 L280,360', 'none', '#d8b23a', 4) + P('M320,440 L390,440', 'none', '#d8b23a', 4) +
  // high pressure
  P('M440,490 L440,540 L222,540 L222,140 L280,140', 'none', 'var(--dg-warn)', 6) +
  // return
  // ECU
  R(600, 400, 200, 90, 'var(--dg-fill2)', 8) + T(700, 440, 'ECU', { b: 1, s: 16 }) + T(700, 462, 'engine computer', { s: 12 }) +
  P('M752,152 L752,398', 'none', 'var(--dg-blue)', 1.5, 'stroke-dasharray="3 3"') + P('M600,430 L540,430 L540,398 L520,398', 'none', 'var(--dg-blue)', 1.5, 'stroke-dasharray="3 3"') + P('M680,400 L680,250', 'none', 'var(--dg-blue)', 1.5, 'stroke-dasharray="3 3"') +
  T(805, 340, 'sensors in:', { s: 12, a: 'end', c: 'var(--dg-blue)' }) + T(805, 356, 'crank, cam, MAF,', { s: 11, a: 'end', c: 'var(--dg-blue)' }) + T(805, 370, 'pedal, temp, boost', { s: 11, a: 'end', c: 'var(--dg-blue)' }) +
  N(1, 110, 490, 60, 400) + N(2, 280, 480, 200, 370) + N(3, 290, 370, 230, 330) + N(4, 440, 435, 370, 520) + N(5, 516, 385, 600, 375) + N(6, 520, 140, 520, 90) + N(7, 752, 140, 800, 100) + N(8, 293, 140, 280, 85) + N(9, 465, 233, 510, 270) + N(10, 360, 310, 300, 290) + N(11, 700, 445, 640, 520),
  'Common-rail diesel injection system');
DG['common-rail'] = DG['common-rail'].replace('viewBox="0 0 860 620"', 'viewBox="0 0 860 770"').replace('<rect width="860" height="620"', '<rect width="860" height="770"').replace('</svg>',
  T(40, 615, 'Low pressure (yellow) ·  High pressure 250–2 500 bar (red) ·  Return (dashed) ·  Electric signals (blue)', { a: 'start', s: 12.5, c: 'var(--dg-muted)' }) +
  LEG(30, 645, ['Fuel tank (pick-up with strainer)', 'Fuel filter – replace on schedule', 'Water separator + drain screw, hand primer', 'High-pressure pump (Denso HP3/HP4, Bosch CP)', 'Suction control valve (SCV) – meters fuel to pump', 'Rail (pressure accumulator)', 'Rail pressure sensor', 'Pressure limiter / relief valve', 'Injector solenoid (or piezo) – opened by ECU', 'Injector nozzle + copper sealing washer', 'ECU calculates quantity and timing'], 2, 410, 22) + '</svg>');

// ---------- 7. Truck air brakes full schematic
DG['air-brakes'] = SV(900, 640,
  // compressor
  R(20, 40, 110, 70, 'url(#gIron)', 8) + C(75, 75, 18, 'url(#gSteel)') + T(75, 128, 'compressor', { s: 12 }) +
  // governor
  R(30, 150, 90, 34, 'var(--dg-fill2)', 6) + T(75, 172, 'governor', { s: 12 }) +
  // dryer
  R(170, 30, 70, 100, 'url(#gAlu)', 16) + R(182, 50, 46, 60, '#c9b27a', 6) + T(205, 148, 'air dryer', { s: 12 }) +
  // 4-circuit protection valve
  R(280, 50, 110, 60, 'url(#gSteel)', 6) + T(335, 85, '4-circuit', { s: 12, b: 1 }) + T(335, 128, 'protection valve', { s: 12 }) +
  // tanks
  [['service front', 60], ['service rear', 140], ['park / trailer', 220], ['auxiliaries', 300]].map(([t, y], i) => R(450, y, 150, 50, 'url(#gSteelV)', 24) + T(525, y + 30, t, { s: 12.5, b: 1 }) + C(525, y + 50, 4, '#333') + `<line x1="390" y1="${70 + i * 10}" x2="450" y2="${y + 25}" stroke="#2d6cdf" stroke-width="3"/>`).join('') +
  `<line x1="130" y1="75" x2="170" y2="75" stroke="#2d6cdf" stroke-width="3"/><line x1="240" y1="80" x2="280" y2="80" stroke="#2d6cdf" stroke-width="3"/><line x1="75" y1="110" x2="75" y2="150" stroke="#888" stroke-width="2" stroke-dasharray="4 3"/>` +
  // foot brake valve
  R(640, 80, 90, 80, 'url(#gSteel)', 8) + R(665, 50, 40, 30, '#555', 4) + T(685, 180, 'foot brake valve', { s: 12 }) +
  `<line x1="600" y1="85" x2="640" y2="100" stroke="#2d6cdf" stroke-width="3"/><line x1="600" y1="165" x2="640" y2="140" stroke="#2d6cdf" stroke-width="3"/>` +
  // hand control valve
  R(640, 230, 90, 50, 'url(#gSteel)', 8) + T(685, 300, 'park valve', { s: 12 }) + `<line x1="600" y1="245" x2="640" y2="255" stroke="#2d6cdf" stroke-width="3"/>` +
  // relay valves
  R(760, 120, 110, 44, 'var(--dg-fill2)', 6) + T(815, 147, 'relay valve', { s: 12 }) + `<line x1="730" y1="140" x2="760" y2="142" stroke="#e67e22" stroke-width="3"/>` +
  R(760, 240, 110, 44, 'var(--dg-fill2)', 6) + T(815, 267, 'relay valve', { s: 12 }) + `<line x1="730" y1="255" x2="760" y2="262" stroke="#e67e22" stroke-width="3"/>` +
  // front chamber (service)
  `<line x1="815" y1="164" x2="815" y2="230" stroke="#e67e22" stroke-width="3"/>` + `<line x1="815" y1="284" x2="815" y2="330" stroke="#e67e22" stroke-width="3" marker-end="url(#a2)"/>` + T(815, 350, 'to brake chambers', { s: 12 }) +
  // spring brake chamber cutaway
  T(250, 380, 'Spring brake chamber (rear axle) – section', { b: 1, s: 15 }) +
  R(60, 410, 400, 140, 'url(#gSteelV)', 30) + `<line x1="230" y1="412" x2="230" y2="548" stroke="var(--dg-ink)" stroke-width="3"/>` +
  coil(80, 480, 220, 480, 10, 40, '#c0392b', 4) + R(222, 430, 10, 100, '#333', 2) + R(380, 430, 10, 100, '#333', 2) + coil(300, 480, 378, 480, 5, 22, '#7a8691', 2.5) +
  R(390, 472, 160, 16, 'url(#gSteel)', 6) + T(150, 570, 'spring section (parking)', { s: 12 }) + T(320, 570, 'service section', { s: 12 }) +
  `<line x1="300" y1="412" x2="300" y2="380" stroke="#e67e22" stroke-width="3"/>` + `<line x1="160" y1="412" x2="160" y2="390" stroke="#2d6cdf" stroke-width="3"/>` +
  // slack adjuster + S-cam + drum
  P('M550,480 L600,520', 'none', '#555', 12, 'stroke-linecap="round"') + C(610, 530, 14, '#333') + C(720, 520, 90, 'url(#gIron)') + C(720, 520, 74, '#f0f0f0') +
  P('M660,470 A70,70 0 0,0 660,570', 'none', 'url(#gFric)', 12) + P('M780,470 A70,70 0 0,1 780,570', 'none', 'url(#gFric)', 12) + `<path d="M710,520 c0,-14 20,-14 20,0 c0,14 -20,14 -20,0" fill="#555"/>` + `<line x1="624" y1="530" x2="706" y2="520" stroke="#555" stroke-width="6"/>` +
  N(1, 75, 75, 30, 20) + N(2, 75, 167, 25, 220) + N(3, 205, 80, 205, 15) + N(4, 335, 80, 335, 25) + N(5, 525, 85, 620, 30) + N(6, 685, 120, 760, 60) + N(7, 685, 255, 690, 340) + N(8, 815, 142, 860, 205) + N(9, 150, 480, 40, 600) + N(10, 330, 470, 420, 610) + N(11, 575, 500, 540, 610) + N(12, 720, 520, 840, 610),
  'Truck air brake system');
DG['air-brakes'] = DG['air-brakes'].replace('viewBox="0 0 900 640"', 'viewBox="0 0 900 800"').replace('<rect width="900" height="640"', '<rect width="900" height="800"').replace('</svg>',
  T(40, 645, 'Supply air (blue) ·  Control / brake air (orange) ·  Working pressure ≈ 8–10 bar ·  Low-pressure warning ≈ 5.5 bar', { a: 'start', s: 12.5, c: 'var(--dg-muted)' }) +
  LEG(30, 678, ['Compressor (engine driven)', 'Governor – cut-out/cut-in pressure', 'Air dryer – change cartridge; drain tanks', 'Multi-circuit protection valve', 'Reservoirs (air tanks) per circuit', 'Foot brake valve (dual circuit)', 'Parking (hand) control valve', 'Relay valve – fast filling of chambers', 'Parking spring: air holds it OFF, loss of air applies it', 'Service diaphragm – pushes rod when braking', 'Slack adjuster – check push-rod stroke', 'S-cam spreads shoes against drum'], 2, 430, 22) + '</svg>');
})();
