/* Blob Brigade – Icon-Set (10 Orden, 52 Gegenstände, 34 Waffen)
   Reine SVG-Strings, 64×64. Keine Bilddateien.
   Nutzung:  BlobIcons.svg('gladius')            -> SVG-Text
             BlobIcons.image('gladius', 48)       -> Promise<Canvas> zum Stempeln mit drawImage
   Pfadfarbe: sanctum = Gold/Creme, aequi = Salbei/Eisen, inferno = Weinrot/Glut. */
(function (root) {
'use strict';
const O = '#140e0c';
const S = `stroke="${O}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const sx = x => /stroke-width/.test(x) ? S.replace(/stroke-width="[^"]*"/, '') : S;
const p  = (d, f, x = '') => `<path d="${d}" fill="${f}" ${sx(x)} ${x}/>`;
const c  = (x, y, r, f, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${S} ${a}/>`;
const el = (x, y, rx, ry, f, a = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${S} ${a}/>`;
const hl = (d, a = .45, w = 2) => `<path d="${d}" fill="none" stroke="rgba(255,250,235,${a})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const sh = (d, a = .25) => `<path d="${d}" fill="rgba(10,6,6,${a})"/>`;
const g  = (t, s) => `<g transform="${t}">${s}</g>`;
const mirror = s => g('matrix(-1 0 0 1 64 0)', s);

/* Material-Palette (gedämpft, passend zur Blobstudie) */
const M = {
  gold:'#cfa54e', goldL:'#ecd08a', goldD:'#8d6a2e',
  iron:'#5e5852', ironL:'#8c857b', ironD:'#36312e', steel:'#a7a298',
  bronze:'#a37a42', bronzeL:'#cfa468', bronzeD:'#6e4f2a',
  cream:'#e4dac0', bone:'#cfc2a4', boneD:'#9c8d70',
  wood:'#6b4a30', leather:'#6d4a31', leatherL:'#8c6343', cloth:'#4f4033', clothL:'#6a5644',
  blood:'#7e1a28', bloodL:'#b8343f', ember:'#e0561e', emberL:'#ffb057',
  sage:'#6f9f86', sageL:'#b9dcc6', sageD:'#3d6452', wine:'#7c2838'
};

/* Pfade: Rahmenfarben */
const PATHS = {
  sanctum:{ name:'Sanctum',      rim:'#cfa54e', bg0:'#3a3326', bg1:'#151311', glowY:'32%', glow:'rgba(255,226,160,.22)' },
  aequi:  { name:'Aequilibrium', rim:'#8fae98', bg0:'#28302a', bg1:'#121413', glowY:'45%', glow:'rgba(185,220,198,.12)' },
  inferno:{ name:'Inferno',      rim:'#b8434a', bg0:'#43160f', bg1:'#150a0a', glowY:'80%', glow:'rgba(240,90,30,.22)' }
};

/* Rahmen A: Platte (gleiche Form, Ecken-Zier je Pfad) */
function frameA(path, id) {
  const P = PATHS[path];
  let orn = '';
  const corners = [[8, 8], [56, 8], [8, 56], [56, 56]];
  if (path === 'aequi') orn = corners.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="#7d877f" stroke="${O}" stroke-width="1"/>`).join('');
  if (path === 'sanctum') orn = corners.map(([x, y]) => `<path d="M${x - 2.2},${y} L${x},${y - 2.2} L${x + 2.2},${y} L${x},${y + 2.2}Z" fill="${P.rim}" stroke="${O}" stroke-width="1"/>`).join('');
  if (path === 'inferno') orn = corners.map(([x, y]) => { const sx = x < 32 ? 1 : -1, sy = y < 32 ? 1 : -1;
    return `<path d="M${x - 2.6 * sx},${y - 2.6 * sy} L${x + 3 * sx},${y - 1 * sy} L${x - 1 * sx},${y + 3 * sy}Z" fill="${P.rim}" stroke="${O}" stroke-width="1"/>`; }).join('');
  return {
    defs: `<radialGradient id="${id}bg" cx="50%" cy="${P.glowY}" r="72%"><stop offset="0" stop-color="${P.bg0}"/><stop offset="1" stop-color="${P.bg1}"/></radialGradient>`,
    back: `<rect x="2.5" y="2.5" width="59" height="59" rx="10" fill="url(#${id}bg)" stroke="#0a0707" stroke-width="3"/>` +
          `<rect x="2.5" y="2.5" width="59" height="59" rx="10" fill="none" stroke="${P.rim}" stroke-width="1.8"/>` +
          `<rect x="5.6" y="5.6" width="52.8" height="52.8" rx="7" fill="none" stroke="${P.rim}" stroke-opacity=".28" stroke-width="1"/>` + orn,
    clip: `<rect x="4" y="4" width="56" height="56" rx="8.5"/>`
  };
}
/* Rahmen B: Siegel (Form je Pfad: Kreis / Achteck / Spitzschild) */
function frameB(path, id) {
  const P = PATHS[path];
  let shape;
  if (path === 'sanctum') shape = d => `<circle cx="32" cy="32" r="${29 - d}"/>`;
  else if (path === 'aequi') shape = d => { const r = 30.5 - d, pts = []; for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * Math.PI * 2; pts.push((32 + Math.cos(a) * r).toFixed(2) + ',' + (32 + Math.sin(a) * r).toFixed(2)); } return `<polygon points="${pts.join(' ')}"/>`; };
  else shape = d => `<path d="M${5 + d},${5 + d} L${59 - d},${5 + d} L${59 - d},${34 - d * .3} Q${59 - d},${50 - d * .5} 32,${61 - d * 1.2} Q${5 + d},${50 - d * .5} ${5 + d},${34 - d * .3}Z"/>`;
  const st = (s, a) => s(0).replace('/>', ` ${a}/>`);
  return {
    defs: `<radialGradient id="${id}bg" cx="50%" cy="${P.glowY}" r="72%"><stop offset="0" stop-color="${P.bg0}"/><stop offset="1" stop-color="${P.bg1}"/></radialGradient>`,
    back: st(shape, `fill="url(#${id}bg)" stroke="#0a0707" stroke-width="3"`) +
          st(shape, `fill="none" stroke="${P.rim}" stroke-width="1.8"`) +
          shape(3).replace('/>', ` fill="none" stroke="${P.rim}" stroke-opacity=".28" stroke-width="1"/>`),
    clip: shape(1.5)
  };
}

/* ---------- Blob (Halbkugel, stilisiert) ---------- */
const BLOB = {
  aequi:   { base:'#6f9f86', light:'#c4e6d1', dark:'#2c4d3d' },
  sanctum: { base:'#d6c9a8', light:'#fffaea', dark:'#7a6644' },
  inferno: { base:'#8a2e3d', light:'#e0909a', dark:'#2e0a14' }
};
const BODY = 'M11,49 C11,31 20,22 32,22 C44,22 53,31 53,49 C53,52 46,53 32,53 C18,53 11,52 11,49Z';
function blob(k, kind, { under = '', over = '', eyes = true, eyeY = 40 } = {}) {
  const B = BLOB[kind], id = k.id + 'blob';
  k.defs += `<radialGradient id="${id}" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="${B.light}"/><stop offset=".45" stop-color="${B.base}"/><stop offset="1" stop-color="${B.dark}"/></radialGradient>`;
  return under +
    `<path d="${BODY}" fill="url(#${id})" ${S}/>` +
    hl('M17,40 C18,32 23,27 29,25.5', .55, 2.6) +
    over +
    (eyes ? [27, 37].map(x => `<ellipse cx="${x}" cy="${eyeY}" rx="2.4" ry="3.8" fill="#0b0a0b"/><circle cx="${x - .7}" cy="${eyeY - 1.6}" r=".95" fill="#fff"/>`).join('') : '');
}

/* Horn: einfache, kräftige Sichel (links); rechts gespiegelt */
const HORN_L = 'M21,30 C13,28 8,21 10,11 C12,17 17,20 23,21 C26,21 28,23 29,25Z';

/* ---------- Glyphen ---------- */
const DRAW = {
/* Klassen */
monachus: k => blob(k, 'aequi', {
  under: p('M8,52 C6,30 16,14 32,14 C48,14 58,30 56,52Z', M.cloth),
  over: p('M13,42 C14,29 22,23 32,23 C42,23 50,29 51,42 C46,35 40,32 32,32 C24,32 18,35 13,42Z', M.clothL) +
        p('M29.5,44 L34.5,44 L34.5,47 L37,47 L37,50 L34.5,50 L34.5,55 L29.5,55 L29.5,50 L27,50 L27,47 L29.5,47Z', M.wood),
  eyeY: 41
}),
eques: k => blob(k, 'aequi', {
  over: p('M13,43 C12,28 21,19 32,19 C43,19 52,28 51,43Z', M.iron) +
        p('M32,19 C29,13 33,7 40,6 C38,10 38,14 36,19Z', M.cream) +
        p('M17,33 L47,33 L46,38 L18,38Z', '#0b0908') +
        `<circle cx="27" cy="35.5" r="1.3" fill="${M.goldL}"/><circle cx="37" cy="35.5" r="1.3" fill="${M.goldL}"/>` +
        hl('M18,29 C20,24 25,21 30,20.5', .4),
  eyes: false
}),
custos: k => blob(k, 'sanctum', {
  under: p('M17,27 C13,20 8,17 3,16 C3,21 4,24 6,25 C5,28 6,30 9,30.5 C9,33 11,35 14,34.5 C15,36 16,37 18,37Z', M.cream) + mirror(p('M17,27 C13,20 8,17 3,16 C3,21 4,24 6,25 C5,28 6,30 9,30.5 C9,33 11,35 14,34.5 C15,36 16,37 18,37Z', M.cream)),
  over: `<ellipse cx="32" cy="14" rx="12" ry="3.6" fill="none" stroke="rgba(255,226,160,.25)" stroke-width="7"/>` +
        `<ellipse cx="32" cy="14" rx="11" ry="3.2" fill="none" stroke="${O}" stroke-width="5"/>` +
        `<ellipse cx="32" cy="14" rx="11" ry="3.2" fill="none" stroke="${M.gold}" stroke-width="2.6"/>`
}),
sanguinarius: k => blob(k, 'inferno', {
  under: p(HORN_L, M.bone) + mirror(p(HORN_L, M.bone)),
  over: p('M45,47 C45,51 47,54 47,56 C47,58.5 43,58.5 43,56 C43,54 45,51 45,47Z', M.bloodL)
}),

/* Sanctum-Gegenstände */
lorica: k =>
  p('M17,17 L26,13 Q32,18 38,13 L47,17 L50,27 Q48,43 32,53 Q16,43 14,27Z', M.iron) +
  sh('M32,18 Q36,17 38,13 L47,17 L50,27 Q48,43 32,53Z', .25) +
  p('M29.5,21 L34.5,21 L34.5,27 L40.5,27 L40.5,32 L34.5,32 L34.5,45 L29.5,45 L29.5,32 L23.5,32 L23.5,27 L29.5,27Z', M.gold) +
  hl('M18,21 L16.5,28', .45, 2.2),
horologium: k =>
  p('M32,5 L32,16 M27.5,9 L36.5,9', 'none', `stroke-width="2.4"`).replace(`stroke="${O}"`, `stroke="${M.gold}"`) +
  c(32, 36, 17, M.bronze) +
  c(32, 36, 12.5, M.cream) +
  [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i / 5 * Math.PI * 2; return `<circle cx="${(32 + Math.cos(a) * 14.8).toFixed(1)}" cy="${(36 + Math.sin(a) * 14.8).toFixed(1)}" r="1.5" fill="${M.goldL}"/>`; }).join('') +
  `<path d="M32,36 L32,27 M32,36 L38.5,39.5" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>` +
  `<circle cx="32" cy="36" r="1.8" fill="${M.gold}"/>` +
  sh('M44,26 A17,17 0 0 1 32,53 A17,17 0 0 0 44,26Z', .2),
aureola: k =>
  [-150, -120, -90, -60, -30].map(d => { const a = d * Math.PI / 180, x1 = 32 + Math.cos(a) * 19, y1 = 36 + Math.sin(a) * 9, x2 = 32 + Math.cos(a) * 27, y2 = 36 + Math.sin(a) * 25;
    return `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}" stroke="${M.goldL}" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>`; }).join('') +
  `<ellipse cx="32" cy="38" rx="20" ry="9" fill="none" stroke="rgba(255,226,160,.18)" stroke-width="9"/>` +
  `<ellipse cx="32" cy="38" rx="17" ry="7" fill="none" stroke="${O}" stroke-width="8"/>` +
  `<ellipse cx="32" cy="38" rx="17" ry="7" fill="none" stroke="${M.gold}" stroke-width="4.2"/>` +
  hl('M17,36 C20,32 27,31 32,31', .6, 1.6),

/* Aequilibrium-Gegenstände */
gelum: k =>
  p('M32,9 L47,19 L47,43 L32,55 L17,43 L17,19Z', M.sage) +
  p('M32,9 L47,19 L32,26 L17,19Z', M.sageL) +
  sh('M47,19 L47,43 L32,55 L32,26Z', .28) +
  p('M15.5,30 L48.5,30 L48.5,36 L15.5,36Z', M.iron) +
  `<circle cx="25" cy="44" r="2" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.2"/>`,
rota: k => gear(32, 32, 21, 16, 9, M.iron) + c(32, 32, 9, M.bronze) + c(32, 32, 3.4, M.ironD) +
  sh('M46,20 A21,21 0 0 1 20,48 A18,18 0 0 0 46,20Z', .2) + hl('M19,24 A16,16 0 0 1 27,17', .45, 2),
saccus: k =>
  p('M24,22 C14,30 13,45 19,50 C24,54 40,54 45,50 C51,45 50,30 40,22Z', M.leather) +
  p('M24,13 C27,17 28,19 28,22 L36,22 C36,19 37,17 40,13 C35,15.5 29,15.5 24,13Z', M.leatherL) +
  p('M23,22 L41,22 L41,26 L23,26Z', M.bronzeD) +
  sh('M40,26 C49,32 50,45 45,50 C42,53 36,53.5 32,53.6 C40,48 42,36 40,26Z', .25) +
  c(43, 47, 7.5, M.gold) + `<circle cx="43" cy="47" r="4.4" fill="none" stroke="${M.goldD}" stroke-width="1.6"/>`,

/* Inferno-Gegenstände */
alea: k =>
  p('M32,18 L49,26 L32,34 L15,26Z', M.bone) +
  p('M15,26 L32,34 L32,54 L15,46Z', M.boneD) +
  p('M49,26 L49,46 L32,54 L32,34Z', '#7d6f56') +
  p('M23,22 C20,17 20,12 23,8 C24,13 26,16 28,20Z', M.ironD) + p('M41,22 C44,17 44,12 41,8 C40,13 38,16 36,20Z', M.ironD) +
  `<ellipse cx="32" cy="26" rx="3" ry="1.6" fill="${M.blood}"/>` +
  `<ellipse cx="20" cy="35" rx="1.6" ry="2.4" fill="${M.blood}"/><ellipse cx="27" cy="45" rx="1.6" ry="2.4" fill="${M.blood}"/>` +
  `<ellipse cx="44" cy="33" rx="1.6" ry="2.4" fill="${M.blood}"/><ellipse cx="40.5" cy="40" rx="1.6" ry="2.4" fill="${M.blood}"/><ellipse cx="37" cy="47" rx="1.6" ry="2.4" fill="${M.blood}"/>`,
calix: k =>
  p('M16,13 L48,13 C48,28 42,35 32,36 C22,35 16,28 16,13Z', M.gold) +
  sh('M32,15 L48,13 C48,28 42,35 32,36Z', .22) +
  `<ellipse cx="32" cy="14" rx="15" ry="3.4" fill="${M.blood}" ${S}/>` +
  p('M42,15 C43,19 44,22 43.5,24.5 C43,27 40,27 40,24.5 C40,22 41,18 41,15Z', M.bloodL, 'stroke-width="1.6"') +
  p('M29,36 L35,36 L34.5,47 L29.5,47Z', M.goldD) +
  p('M19,54 C21,47 43,47 45,54Z', M.gold) +
  hl('M20,17 C20,24 23,29 27,32', .5, 2.2),
cornua: k =>
  p('M27,43 C16,43 8,34 9,22 C10,13 18,9 24,12 C19,14 17,19 18,25 C19,32 24,36 30,36Z', M.bone) +
  mirror(p('M27,43 C16,43 8,34 9,22 C10,13 18,9 24,12 C19,14 17,19 18,25 C19,32 24,36 30,36Z', M.bone)) +
  p('M13,50 C22,43 42,43 51,50 L49,55 C42,49 22,49 15,55Z', M.iron) +
  hl('M12,24 C12,18 15,14 19,12.5', .4, 2),

/* Waffen */
gladius: k => g('rotate(45 32 32)',
  p('M32,3 L36.5,10 L36.5,38 L27.5,38 L27.5,10Z', M.steel) +
  sh('M32,3 L36.5,10 L36.5,38 L32,38Z', .22) +
  gear(32, 40.5, 7.5, 5.6, 8, M.bronze) +
  p('M19,38.5 L45,38.5 L44,42.5 L20,42.5Z', M.bronze) +
  p('M30,43 L34,43 L34,53 L30,53Z', M.wood) +
  c(32, 56, 3.4, M.bronze)),
turibulum: k =>
  `<path d="M32,7 L21,25 M32,7 L43,25" stroke="${M.ironL}" stroke-width="1.6"/>` + c(32, 7, 2.6, 'none') +
  `<ellipse cx="32" cy="38" rx="17" ry="12" fill="rgba(240,90,30,.18)"/>` +
  p('M19,28 C19,19 45,19 45,28Z', M.bronze) +
  p('M17,28 L47,28 C47,41 41,48 32,48 C23,48 17,41 17,28Z', M.bronzeD) +
  `<circle cx="25" cy="25" r="1.8" fill="${M.emberL}"/><circle cx="32" cy="23.5" r="1.8" fill="${M.emberL}"/><circle cx="39" cy="25" r="1.8" fill="${M.emberL}"/>` +
  p('M16,27 L48,27 L48,31 L16,31Z', M.bronzeL) +
  p('M27,48 L37,48 L39,53 L25,53Z', M.bronze) +
  hl('M21,35 C22,40 25,43 28,44', .35, 2),
lancea: k => g('rotate(45 32 32)',
  [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2; return `<path d="M${(32 + Math.cos(a) * 10).toFixed(1)},${(16 + Math.sin(a) * 10).toFixed(1)} L${(32 + Math.cos(a) * 15).toFixed(1)},${(16 + Math.sin(a) * 15).toFixed(1)}" stroke="${M.goldL}" stroke-opacity=".6" stroke-width="2.6" stroke-linecap="round"/>`; }).join('') +
  `<circle cx="32" cy="16" r="9.5" fill="none" stroke="${M.gold}" stroke-width="2" stroke-opacity=".7"/>` +
  p('M30.5,30 L33.5,30 L33.5,61 L30.5,61Z', M.wood) +
  p('M32,1 L38,14 L35,27 L29,27 L26,14Z', M.goldL) +
  sh('M32,1 L38,14 L35,27 L32,27Z', .2) +
  p('M28.5,27 L35.5,27 L35.5,31 L28.5,31Z', M.bronze)),
falx: k =>
  p('M14.5,58 L19.5,59 L44,10 L39.5,8Z', M.wood) +
  p('M41,10 C29,3 12,7 5,22 C16,15 28,14 39,18Z', M.iron) +
  p('M5,22 C16,15 28,14 39,18 L38,20.5 C28,17 17,18 7.5,22.5Z', M.bloodL, 'stroke-width="1.4"') +
  p('M36,14 L45,12 L44,19 L37,21Z', M.bronze) +
  p('M24,35 L35,39.5 L34,42 L23,37.5Z', M.bronze) +
  hl('M14,15 C20,11 28,10 34,11', .35, 1.8)
};

/* ---------- Hilfsformen ---------- */
const u = (d, f, t, x = '') => `<path d="${d}" fill="${f}" transform="${t}" ${sx(x)} vector-effect="non-scaling-stroke" ${x}/>`;
const FLAME = 'M0,-1 C0.35,-0.55 0.62,-0.25 0.62,0.2 C0.62,0.6 0.32,0.85 0,0.85 C-0.32,0.85 -0.62,0.6 -0.62,0.2 C-0.62,-0.15 -0.4,-0.25 -0.28,-0.55 C-0.12,-0.3 -0.02,-0.45 0,-1Z';
const DROP  = 'M0,-1 C0.4,-0.4 0.62,-0.05 0.62,0.3 C0.62,0.68 0.32,0.92 0,0.92 C-0.32,0.92 -0.62,0.68 -0.62,0.3 C-0.62,-0.05 -0.4,-0.4 0,-1Z';
const HEART = 'M0,0.9 C-0.6,0.4 -1,0 -1,-0.4 C-1,-0.8 -0.7,-1 -0.45,-1 C-0.2,-1 -0.05,-0.85 0,-0.65 C0.05,-0.85 0.2,-1 0.45,-1 C0.7,-1 1,-0.8 1,-0.4 C1,0 0.6,0.4 0,0.9Z';
const flame = (x, y, s, c1 = M.ember, c2 = M.emberL) => u(FLAME, c1, `translate(${x} ${y}) scale(${s})`) + `<path d="${FLAME}" fill="${c2}" transform="translate(${x} ${y + s * .32}) scale(${s * .5})"/>`;
const drop  = (x, y, s, f = M.bloodL) => u(DROP, f, `translate(${x} ${y}) scale(${s})`);
const heart = (x, y, s, f) => u(HEART, f, `translate(${x} ${y}) scale(${s})`);
const coin  = (x, y, r) => c(x, y, r, M.gold) + `<circle cx="${x}" cy="${y}" r="${(r * .58).toFixed(2)}" fill="none" stroke="${M.goldD}" stroke-width="1.4"/>`;
const tube  = (d, col, w) => `<path d="${d}" fill="none" stroke="${O}" stroke-width="${w + 2.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const link  = (x, y, rot, col, flat) => g(`translate(${x} ${y}) rotate(${rot})`, flat
  ? `<rect x="-7" y="-2" width="14" height="4" rx="2" fill="${col}" ${S}/>`
  : `<rect x="-7.5" y="-4.6" width="15" height="9.2" rx="4.6" fill="none" stroke="${O}" stroke-width="5.8"/><rect x="-7.5" y="-4.6" width="15" height="9.2" rx="4.6" fill="none" stroke="${col}" stroke-width="3"/>`);
const glow  = (x, y, rx, ry, col) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col}"/>`;
const star  = (x, y, r1, r2, n, f, rot = -90) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = (rot + i * 180 / n) * Math.PI / 180, r = i % 2 ? r2 : r1; d += (i ? 'L' : 'M') + (x + Math.cos(a) * r).toFixed(2) + ',' + (y + Math.sin(a) * r).toFixed(2); } return p(d + 'Z', f); };
const bell  = (x, y, s, f) => u('M-1,0.75 C-0.85,0.6 -0.72,0.3 -0.7,-0.1 C-0.68,-0.6 -0.4,-0.9 0,-0.9 C0.4,-0.9 0.68,-0.6 0.7,-0.1 C0.72,0.3 0.85,0.6 1,0.75Z', f, `translate(${x} ${y}) scale(${s})`);
const STONE = '#7c766d', GLASS = '#a9cfd6', LEAF = '#7fa868', DARK = '#2a2226', CLOVER = '#4a3c44';
function miniBlob(k, kind, cx, cy, s) {
  const B = BLOB[kind], id = k.id + 'mb' + kind;
  if (!k.defs.includes(id)) k.defs += `<radialGradient id="${id}" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="${B.light}"/><stop offset=".45" stop-color="${B.base}"/><stop offset="1" stop-color="${B.dark}"/></radialGradient>`;
  return g(`translate(${cx} ${cy}) scale(${s}) translate(-32 -40)`,
    `<path d="${BODY}" fill="url(#${id})" stroke="${O}" stroke-width="${(2.4 / s).toFixed(2)}" stroke-linejoin="round"/>` +
    [27, 37].map(x => `<ellipse cx="${x}" cy="40" rx="2.4" ry="3.8" fill="#0b0a0b"/><circle cx="${x - .7}" cy="38.4" r=".95" fill="#fff"/>`).join(''));
}

const DRAW2 = {
/* ===== Orden ===== */
fabricator: k => blob(k, 'aequi', {
  under: g('rotate(30 44 22)', p('M42.5,8 L45.5,8 L45.5,32 L42.5,32Z', M.wood) + p('M36,4 L52,4 L52,12 L36,12Z', M.iron)),
  over: p('M11.5,33 C20,28.5 44,28.5 52.5,33 L52.5,37 C44,32.5 20,32.5 11.5,37Z', M.leather) +
        c(25, 32, 5.2, M.bronze) + `<circle cx="25" cy="32" r="3" fill="${GLASS}"/>` + c(39, 32, 5.2, M.bronze) + `<circle cx="39" cy="32" r="3" fill="${GLASS}"/>`,
  eyeY: 42
}),
alchemista: k => blob(k, 'aequi', {
  over: p('M41,30 L47,30 L47,37 C52,39 54,43 54,47 C54,52 50,55 44,55 C38,55 34,52 34,47 C34,43 36,39 41,37Z', 'rgba(200,230,215,.55)') +
        p('M35,46 C38,44 50,44 53,46 C53,51 50,54 44,54 C38,54 35,51 35,46Z', '#a8c24a', 'stroke-width="1.4"') +
        p('M40,27 L48,27 L48,31 L40,31Z', M.wood) +
        `<circle cx="47" cy="21" r="2" fill="none" stroke="#c9e08a" stroke-width="1.4"/><circle cx="51" cy="15" r="1.4" fill="none" stroke="#c9e08a" stroke-width="1.2"/>`,
  eyeY: 39
}),
sagittarius: k => blob(k, 'aequi', {
  under: g('rotate(28 44 30)', p('M40,16 L48,16 L47,40 L41,40Z', M.leather) +
    [41.5, 44, 46.5].map(x => p(`M${x},16 L${x},7`, 'none', 'stroke-width="1.6"') + p(`M${x - 1.6},7 L${x},3 L${x + 1.6},7 L${x},9Z`, M.cream, 'stroke-width="1.2"')).join(''))
}),
peregrinus: k => blob(k, 'aequi', {
  under: p('M49,6 L52.5,6 L52.5,58 L49,58Z', M.wood),
  over: el(32, 25, 21, 5, M.cloth) + p('M21,25 C21,14 43,14 43,25Z', M.clothL) +
        p('M28.5,20 C28.5,16 35.5,16 35.5,20 L32,23Z', M.cream, 'stroke-width="1.6"'),
  eyeY: 41
}),
mercator: k => blob(k, 'aequi', {
  over: p('M12,31 C13,21 22,15 33,15 C44,15 52,21 52,31 C45,26 20,26 12,31Z', '#6a3a2c') +
        p('M33,15 C40,12 48,14 52,20 C47,18 42,18 38,20Z', '#4e2a20') + coin(46, 49, 7),
  eyeY: 39
}),
legio: k => miniBlob(k, 'aequi', 18, 33, .55) + miniBlob(k, 'aequi', 46, 33, .55) + miniBlob(k, 'aequi', 32, 42, .72),

/* ===== Sanctum-Gegenstände ===== */
fons: k =>
  drop(32, 15, 6, GLASS) + `<circle cx="23" cy="20" r="1.8" fill="${GLASS}"/><circle cx="41" cy="20" r="1.8" fill="${GLASS}"/>` +
  p('M11,30 L53,30 C53,42 45,48 32,48 C19,48 11,42 11,30Z', STONE) +
  el(32, 30, 21, 4.2, GLASS) + c(32, 39, 4, M.bronze) +
  p('M27,48 L37,48 L40,55 L24,55Z', STONE) + sh('M32,34 L53,30 C53,42 45,48 32,48Z', .2),
oculus: k => g('rotate(-28 32 32)',
  p('M5,28.5 L21,28.5 L21,35.5 L5,35.5Z', M.bronzeD) + p('M21,26.5 L39,26.5 L39,37.5 L21,37.5Z', M.bronze) + p('M39,24.5 L54,24.5 L54,39.5 L39,39.5Z', M.bronzeL) +
  el(55, 32, 3, 7.5, GLASS) +
  p('M24,32 C27,28.5 33,28.5 36,32 C33,35.5 27,35.5 24,32Z', M.cream, 'stroke-width="1.6"') + `<circle cx="30" cy="32" r="2" fill="${M.goldD}"/>`),
hortus: k =>
  p('M9,55 L9,30 C9,13 55,13 55,30 L55,55Z', STONE) +
  p('M17,55 L17,31 C17,21 47,21 47,31 L47,55Z', '#26231f') +
  p('M17,55 L17,48 C26,45 38,45 47,48 L47,55Z', M.wood) +
  tube('M32,47 C32,40 31,35 32,29', '#5d8a4c', 2.4) +
  p('M32,40 C26,40 22,36 20,31 C27,30 31,34 32,40Z', LEAF) + p('M32,34 C37,33 41,29 43,24 C37,24 33,28 32,34Z', LEAF),
aries: k =>
  p('M6,25 L15,23 L15,47 L6,45Z', M.bronze) +
  p('M15,23 L40,21 C46,21 49,25 49,29 L49,40 C49,45 45,47 40,47 L15,47Z', M.iron) +
  `<path d="M24,22 L24,34 M32,21.5 L32,34 M40,21 L40,34" stroke="${O}" stroke-width="1.8"/>` +
  p('M18,35 L38,35 C41,35 41,41 38,41 L18,41Z', M.ironL) +
  `<path d="M53,24 L59,21 M54,32 L61,32 M53,40 L59,43" stroke="${M.goldL}" stroke-width="2.4" stroke-linecap="round"/>`,
glacies: k => {
  let s = glow(32, 32, 22, 22, 'rgba(190,225,240,.12)');
  for (let i = 0; i < 6; i++) { const a = i * 60; s += g(`rotate(${a} 32 32)`, tube('M32,32 L32,11 M32,18 L26,13 M32,18 L38,13', '#cfe8f0', 3)); }
  return s + star(32, 32, 7, 4, 6, '#eaf6fa', 0);
},
vinculum: k => glow(32, 32, 24, 16, 'rgba(255,226,160,.16)') + link(18, 46, -45, M.gold) + link(32, 32, 45, M.goldL, true) + link(46, 18, -45, M.gold) + link(9, 55, 45, M.gold, true) + link(55, 9, 45, M.gold, true),
scutum: k =>
  p('M13,11 L51,11 L51,30 C51,43 43,51 32,56 C21,51 13,43 13,30Z', M.cream) +
  p('M17,15 L47,15 L47,30 C47,40 41,47 32,51 C23,47 17,40 17,30Z', 'none', `stroke="${M.gold}" stroke-width="2"`).replace(`stroke="${O}" `, '') +
  c(32, 29, 7, M.gold) + `<circle cx="32" cy="29" r="3" fill="${M.goldL}"/>` + sh('M32,11 L51,11 L51,30 C51,43 43,51 32,56Z', .16),
votum: k =>
  p('M18,14 L46,14 L46,50 L18,50Z', M.cream) +
  p('M15,9 L49,9 C52,9 52,16 49,16 L15,16 C12,16 12,9 15,9Z', M.bone) + p('M15,48 L49,48 C52,48 52,55 49,55 L15,55 C12,55 12,48 15,48Z', M.bone) +
  `<path d="M23,22 L41,22 M23,28 L41,28 M23,34 L41,34 M23,40 L33,40" stroke="#6b5c44" stroke-width="2" stroke-linecap="round"/>` +
  p('M38,44 L36,56 L40,53 L43,56 L42,44Z', M.blood, 'stroke-width="1.6"') + c(40, 42, 6, M.gold) + `<path d="M40,38.5 L40,45.5 M37,41 L43,41" stroke="${M.goldD}" stroke-width="1.8"/>`,
cilicium: k =>
  p('M5,27 C20,22 44,22 59,27 L59,38 C44,33 20,33 5,38Z', M.leather) +
  [11, 18, 46, 53].map(x => star(x, 30.5, 3.8, 1.6, 4, M.ironL, -45)).join('') +
  p('M25,22 L39,22 L39,40 L25,40Z', 'none', `stroke-width="5"`) + p('M25,22 L39,22 L39,40 L25,40Z', 'none', `stroke="${M.bronze}" stroke-width="2.6"`).replace(`stroke="${O}" `, '') +
  `<path d="M32,24 L32,38" stroke="${M.ironL}" stroke-width="2.4"/>`,
psalterium: k =>
  p('M7,43 L57,43 L57,53 L7,53Z', M.wood) +
  p('M14,20 L46,20 L46,42 L14,42Z', M.bronze) + el(14, 31, 4, 11, M.bronzeD) + el(46, 31, 4, 11, M.bronzeL) +
  [[20, 24], [26, 31], [32, 26], [38, 35], [23, 37], [35, 22], [29, 39], [41, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5" fill="${M.goldL}"/>`).join('') +
  tube('M50,31 L56,31 L56,20 L60,20', M.iron, 2.4),
lucerna: k =>
  glow(32, 32, 20, 20, 'rgba(255,210,140,.18)') + c(32, 8, 3, 'none') +
  p('M22,18 L42,18 L37,11 L27,11Z', M.iron) +
  p('M21,18 L43,18 L41,45 L23,45Z', 'rgba(240,200,120,.55)') +
  flame(32, 33, 8) +
  `<path d="M27.5,18 L28.5,45 M36.5,18 L35.5,45" stroke="${O}" stroke-width="2"/>` +
  p('M18,45 L46,45 L43,51 L21,51Z', M.iron),
sigillum: k => {
  let d = ''; for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2, r = 21 + Math.sin(i * Math.PI / 2) * 1.6; d += (i ? 'L' : 'M') + (32 + Math.cos(a) * r).toFixed(2) + ',' + (32 + Math.sin(a) * r).toFixed(2); }
  return p(d + 'Z', M.gold) + `<circle cx="32" cy="32" r="15" fill="none" stroke="${M.goldD}" stroke-width="1.6"/>` +
    `<path d="M32,20 L32,43 M21,25 L43,25 M26,43 L38,43" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M21,25 L18,33 L24,33Z M43,25 L40,33 L46,33Z" fill="${M.goldD}" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/>` + sh('M45,15 A21,21 0 0 1 32,53 A18,18 0 0 0 45,15Z', .18);
},
pennae: k =>
  p('M50,7 C31,9 16,25 13,49 C25,46 42,32 50,7Z', M.cream) +
  sh('M50,7 C42,32 25,46 13,49 C30,38 42,24 50,7Z', .18) +
  `<path d="M28,30 L23,27 M24,38 L18,36 M36,25 L33,20" stroke="${O}" stroke-width="2" stroke-linecap="round"/>` +
  tube('M50,7 C38,22 26,38 11,57', M.bronzeD, 1.8),
ampulla: k =>
  glow(32, 40, 18, 16, 'rgba(255,226,160,.14)') +
  p('M28,19 L36,19 L36,27 C43,29 47,34 47,40 C47,48 40,54 32,54 C24,54 17,48 17,40 C17,34 21,29 28,27Z', 'rgba(230,210,150,.6)') +
  p('M18,42 C22,39 42,39 46,42 C46,49 40,53 32,53 C24,53 18,49 18,42Z', '#c9a24a', 'stroke-width="1.4"') +
  p('M26.5,13 L37.5,13 L37.5,19 L26.5,19Z', M.gold) +
  `<path d="M32,31 L32,40 M28,34.5 L36,34.5" stroke="${M.goldL}" stroke-width="2.4" stroke-linecap="round"/>` + hl('M21,36 C21,42 24,47 28,49', .5, 2),
clavis: k => g('rotate(40 32 32)',
  c(32, 14, 10, M.gold) + `<path d="M32,8 L32,20 M26,14 L38,14" stroke="${O}" stroke-width="3.6" stroke-linecap="round"/>` +
  p('M30,24 L34,24 L34,57 L30,57Z', M.gold) + p('M34,45 L42,45 L42,49 L38.5,49 L38.5,53 L34,53Z', M.gold) + sh('M32,24 L34,24 L34,57 L32,57Z', .2)),

/* ===== Aequilibrium-Gegenstände ===== */
pulsus: k =>
  p('M17,55 L47,55 L39,10 L25,10Z', M.wood) + p('M23,50 L41,50 L35,16 L29,16Z', M.cream) +
  tube('M32,47 L40,18', M.iron, 2) + p('M35,26 L41,27.5 L39.5,33 L33.5,31.5Z', M.bronze) + c(32, 47, 2.6, M.bronze),
cor: k => heart(32, 31, 21, M.iron) + `<path d="M15,25 C25,31 39,31 49,25" fill="none" stroke="${O}" stroke-width="7"/><path d="M15,25 C25,31 39,31 49,25" fill="none" stroke="${M.bronze}" stroke-width="4"/>` +
  [[20, 37], [44, 37], [32, 47], [26, 42], [38, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${M.ironL}"/>`).join('') + hl('M17,18 C19,14 23,12 27,13', .4, 2.2),
calcaria: k =>
  `<circle cx="10" cy="24" r="4" fill="rgba(220,215,205,.35)"/><circle cx="16" cy="17" r="3" fill="rgba(220,215,205,.28)"/><circle cx="8" cy="33" r="2.6" fill="rgba(220,215,205,.25)"/>` +
  tube('M16,20 C16,40 26,46 38,40', M.iron, 5) + tube('M38,40 L44,42', M.iron, 3) +
  star(47, 43, 10, 3.5, 8, M.steel) + c(47, 43, 2.6, M.bronze),
magnes: k =>
  `<path d="M22,6 C26,2 38,2 42,6 M18,2 C24,-3 40,-3 46,2" fill="none" stroke="${M.sageL}" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/>` +
  tube('M20,18 L20,36 C20,50 44,50 44,36 L44,18', M.iron, 9) +
  p('M14.5,11 L25.5,11 L25.5,19 L14.5,19Z', M.bronzeL) + p('M38.5,11 L49.5,11 L49.5,19 L38.5,19Z', M.bronzeL) + hl('M17.5,24 L17.5,36', .35, 2),
pulvis: k =>
  p('M10,18 C26,16 44,26 52,45 L46,50 C38,34 25,28 10,30Z', M.bone) +
  el(10, 24, 3.5, 6.5, M.bronze) + p('M49,47 L53,44 L56,51 L51,53Z', M.bronze) +
  sh('M10,26 C25,25 38,33 46,50 C38,34 25,28 10,30Z', .22) +
  tube('M14,18 C20,8 34,8 42,18', M.leather, 1.8) +
  `<path d="M40,56 L50,58 M44,60 L52,61" stroke="${M.sageL}" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>`,
manus: k =>
  coin(32, 14, 7) + `<path d="M24,6 L22,2 M40,6 L42,2" stroke="${M.goldL}" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>` +
  p('M8,38 C10,32 16,32 20,35 L26,38 L40,38 C44,38 44,43 40,43 L30,43 L44,43 C47,43 52,40 55,37 C58,35 60,39 58,42 C52,49 44,53 34,53 L18,53 C13,53 8,47 8,38Z', '#b99a7c') +
  `<path d="M30,43 L22,43" stroke="${O}" stroke-width="1.8" stroke-linecap="round"/>` + p('M4,36 L10,36 L10,56 L4,56Z', M.cloth),
amuletum: k =>
  `<path d="M12,4 L28,30 M52,4 L36,30" stroke="${M.ironL}" stroke-width="2" stroke-dasharray="3 2"/>` +
  star(32, 40, 15, 13.9, 8, M.iron, -67.5) + c(32, 40, 8, M.bronze) + `<circle cx="32" cy="40" r="3" fill="${M.sage}" stroke="${O}" stroke-width="1.4"/>` + c(32, 26, 2.6, M.ironL),
ocularium: k =>
  tube('M41,41 C46,48 44,54 38,56 C32,58 30,52 34,50', M.goldD, 1.6) +
  `<circle cx="28" cy="28" r="15" fill="rgba(169,207,214,.35)"/>` +
  `<circle cx="28" cy="28" r="15" fill="none" stroke="${O}" stroke-width="7.4"/><circle cx="28" cy="28" r="15" fill="none" stroke="${M.bronze}" stroke-width="4.4"/>` +
  hl('M20,22 C22,18 25,17 28,17', .7, 2.4),
pondus: k =>
  `<path d="M25,20 C25,10 39,10 39,20" fill="none" stroke="${O}" stroke-width="7"/><path d="M25,20 C25,10 39,10 39,20" fill="none" stroke="${M.ironL}" stroke-width="4"/>` +
  p('M14,52 L50,52 L44,21 L20,21Z', '#6c7074') + p('M12,50 L52,50 L52,55 L12,55Z', '#565a5e') +
  `<path d="M27,32 L37,42 M37,32 L27,42" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>` + sh('M32,21 L44,21 L50,52 L32,52Z', .2),
follis: k =>
  p('M14,22 C30,14 42,22 48,31 C42,40 30,48 14,42Z', M.leather) +
  `<path d="M20,22 C24,30 24,36 20,42 M27,20 C31,28 31,37 27,44" fill="none" stroke="${O}" stroke-width="1.6"/>` +
  p('M4,18 L16,20 L16,24 L4,23Z', M.wood) + p('M4,41 L16,40 L16,44 L4,46Z', M.wood) +
  p('M47,29 L58,30.5 L58,33.5 L47,34Z', M.bronze) +
  `<path d="M60,26 L63,24 M61,32 L64,32 M60,38 L63,40" stroke="${M.sageL}" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`,
mappa: k =>
  p('M14,13 L50,13 L50,51 L14,51Z', M.cream) +
  p('M9,10 C13,10 16,11 16,14 L16,52 C16,55 13,55 9,54Z', M.bone) + p('M55,10 C51,10 48,11 48,14 L48,52 C48,55 51,55 55,54Z', M.bone) +
  `<path d="M20,44 C24,36 30,40 32,32 C34,24 40,26 42,20" fill="none" stroke="${M.bloodL}" stroke-width="2" stroke-dasharray="2.5 2.5"/>` +
  `<path d="M38,17 L46,23 M46,17 L38,23" stroke="${M.blood}" stroke-width="2.4" stroke-linecap="round"/>` +
  `<path d="M20,30 L24,24 L28,30Z" fill="none" stroke="#6b5c44" stroke-width="1.8" stroke-linejoin="round"/>`,
opus: k =>
  star(38, 12, 7, 2.2, 4, M.goldL) +
  p('M8,24 L44,24 C50,24 55,22 58,19 C57,28 51,32 44,32 L40,32 L40,40 L47,48 L17,48 L24,40 L24,32 L15,32 C11,32 8,29 8,24Z', M.iron) +
  p('M14,48 L50,48 L50,54 L14,54Z', M.ironD) + hl('M11,26 L42,26', .35, 1.8),

/* ===== Inferno-Gegenstände ===== */
trifolium: k =>
  tube('M32,32 C33,42 38,50 44,56', '#3a2a2c', 2.6) +
  [-90, 30, 150].map(a => g(`translate(32 30) rotate(${a + 90}) translate(0 -10)`, u(HEART, CLOVER, 'scale(10)'))).join('') +
  `<path d="M24,22 C25,18 28,16 30,17" fill="none" stroke="${M.bloodL}" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round"/>`,
velum: k =>
  p('M32,7 C19,7 12,20 12,34 C12,44 10,50 7,57 L57,57 C54,50 52,44 52,34 C52,20 45,7 32,7Z', '#33273a') +
  p('M32,16 C24,16 20,24 20,32 C20,40 25,44 32,44 C39,44 44,40 44,32 C44,24 40,16 32,16Z', '#0b0809') +
  `<path d="M24,30 L29,32 M40,30 L35,32" stroke="${M.ember}" stroke-width="2.6" stroke-linecap="round"/>` +
  `<path d="M20,46 C18,50 17,54 16,57 M44,46 C46,50 47,54 48,57" fill="none" stroke="${O}" stroke-width="1.6"/>`,
pila: k =>
  `<path d="M6,50 L16,30 L26,50 L34,36" fill="none" stroke="${M.emberL}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="3 3" stroke-linecap="round"/>` +
  glow(42, 24, 16, 16, 'rgba(240,90,30,.2)') + c(42, 24, 11, '#5a2a26') +
  `<path d="M31.5,24 C36,28 48,28 52.5,24" fill="none" stroke="${M.ember}" stroke-width="2.6"/>` + hl('M36,18 C38,15 41,14 44,14', .55, 2.4),
semen: k =>
  glow(32, 32, 16, 16, 'rgba(240,90,30,.2)') +
  c(32, 32, 11, '#5a1e28') + `<path d="M28,22 L33,29 L29,34 L35,42" fill="none" stroke="${M.emberL}" stroke-width="2.2" stroke-linejoin="round"/>` +
  p('M10,12 L18,14 L14,20Z', M.bone) + p('M54,14 L50,21 L46,15Z', M.bone) + p('M12,52 L14,44 L20,49Z', M.bone) + p('M52,50 L45,47 L49,42Z', M.bone),
catena: k => link(16, 48, -45, M.iron) + link(28, 36, 45, M.ironL, true) + link(40, 24, -45, M.iron) + flame(48, 18, 12),
furor: k => glow(32, 34, 22, 20, 'rgba(240,90,30,.18)') + star(32, 34, 23, 10, 9, M.bloodL) + flame(32, 34, 13),
pactum: k =>
  p('M14,10 L46,10 C40,14 42,20 46,22 L46,50 L14,50 C20,46 18,40 14,38Z', '#c9b48f') +
  `<path d="M20,20 L38,20 M20,26 L38,26 M20,32 L32,32" stroke="#6b5c44" stroke-width="2" stroke-linecap="round"/>` +
  `<path d="M20,42 C24,38 26,46 30,41 C33,38 35,43 38,40" fill="none" stroke="${M.blood}" stroke-width="2.4" stroke-linecap="round"/>` + drop(46, 47, 8),
rotafort: k => {
  let s = c(32, 34, 20, M.wood);
  for (let i = 0; i < 8; i++) { const a0 = i / 8 * Math.PI * 2, a1 = (i + 1) / 8 * Math.PI * 2;
    s += `<path d="M32,34 L${(32 + Math.cos(a0) * 16).toFixed(2)},${(34 + Math.sin(a0) * 16).toFixed(2)} A16,16 0 0 1 ${(32 + Math.cos(a1) * 16).toFixed(2)},${(34 + Math.sin(a1) * 16).toFixed(2)}Z" fill="${i % 2 ? M.bone : M.wine}" stroke="${O}" stroke-width="1.4"/>`; }
  return s + c(32, 34, 4, M.bronze) + p('M27,6 L37,6 L32,15Z', M.bloodL);
},
avaritia: k =>
  el(30, 50, 15, 4.5, M.goldD) + el(30, 46, 15, 4.5, M.gold) + el(30, 42, 15, 4.5, M.gold) + el(30, 38, 15, 4.5, M.goldL) + coin(50, 50, 6) +
  [[38, 6, 44, 30], [46, 10, 50, 30], [54, 16, 55, 32]].map(([x1, y1, x2, y2]) => p(`M${x1},${y1} C${x2 + 4},${y1 + 6} ${x2 + 2},${y2 - 6} ${x2},${y2} C${x2 - 1},${y2 - 6} ${x2 - 2},${y1 + 10} ${x1},${y1}Z`, DARK)).join(''),
cornigrum: k => glow(32, 32, 20, 18, 'rgba(240,90,30,.16)') + heart(32, 31, 21, '#241a1e') +
  `<path d="M30,14 L34,22 L28,28 L35,36 L31,44" fill="none" stroke="${M.ember}" stroke-width="2.4" stroke-linejoin="round"/>` + hl('M17,18 C19,14 23,12 27,13', .25, 2.2),
sulphur: k =>
  el(16, 52, 9, 3, '#4a3a30') + el(32, 38, 9, 3, '#4a3a30') + el(48, 24, 9, 3, '#4a3a30') +
  flame(16, 46, 7, M.ember, '#e8d058') + flame(32, 30, 10, M.ember, '#e8d058') + flame(48, 14, 12, M.ember, '#e8d058'),
larva: k =>
  p('M14,14 C14,10 50,10 50,14 C52,34 44,52 32,55 C20,52 12,34 14,14Z', M.bone) +
  p('M32,11 C42,11 50,12 50,14 C52,34 44,52 32,55Z', M.wine, 'stroke-width="0"') +
  p('M14,14 C14,10 50,10 50,14 C52,34 44,52 32,55 C20,52 12,34 14,14Z', 'none') +
  p('M19,26 C22,22 27,22 29,27 C26,29 22,29 19,26Z', '#0b0809', 'stroke-width="1.4"') + p('M45,26 C42,22 37,22 35,27 C38,29 42,29 45,26Z', '#0b0809', 'stroke-width="1.4"') +
  `<path d="M24,42 C28,45 30,44 32,42 C34,40 37,39 41,41" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`,
oculusmalus: k =>
  [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2 + .2; return `<path d="M${(32 + Math.cos(a) * 22).toFixed(1)},${(32 + Math.sin(a) * 16).toFixed(1)} L${(32 + Math.cos(a) * 28).toFixed(1)},${(32 + Math.sin(a) * 22).toFixed(1)}" stroke="${M.bloodL}" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>`; }).join('') +
  p('M6,32 C14,18 50,18 58,32 C50,46 14,46 6,32Z', M.bone) + c(32, 32, 10, M.bloodL) + p('M32,23 C34.5,28 34.5,36 32,41 C29.5,36 29.5,28 32,23Z', '#0b0809', 'stroke-width="1"'),
ossa: k => {
  const bone = r => g(`rotate(${r} 32 32)`, c(14, 29, 4.2, M.bone) + c(14, 35, 4.2, M.bone) + c(50, 29, 4.2, M.bone) + c(50, 35, 4.2, M.bone) + `<rect x="14" y="28.5" width="36" height="7" fill="${M.bone}"/>` + `<path d="M14,28.5 L50,28.5 M14,35.5 L50,35.5" stroke="${O}" stroke-width="2.4"/>`);
  return bone(35) + bone(-35) + `<circle cx="32" cy="32" r="2.4" fill="${M.bloodL}"/>`;
},
phoenix: k =>
  flame(32, 52, 9) +
  p('M30,32 C22,22 14,16 4,14 C8,22 12,28 18,32 C14,33 12,35 10,38 C18,38 24,36 30,37Z', DARK) +
  mirror(p('M30,32 C22,22 14,16 4,14 C8,22 12,28 18,32 C14,33 12,35 10,38 C18,38 24,36 30,37Z', DARK)) +
  `<path d="M6,16 C14,18 22,24 28,31 M58,16 C50,18 42,24 36,31" fill="none" stroke="${M.ember}" stroke-width="1.8" stroke-linecap="round"/>` +
  el(32, 36, 5, 9.5, '#1e1719') + c(32, 25, 4.2, '#1e1719') + p('M34,25 L39,26 L34,27.5Z', M.bronze, 'stroke-width="1.2"') + `<circle cx="32.8" cy="24.3" r="1" fill="${M.emberL}"/>`,
sanguis: k => {
  const dag = r => g(`rotate(${r} 32 32)`, p('M32,6 L35.5,12 L35.5,36 L28.5,36 L28.5,12Z', M.steel) + p('M23,36 L41,36 L41,40 L23,40Z', M.ironD) + p('M30,40 L34,40 L34,52 L30,52Z', M.leather) + c(32, 55, 2.8, M.ironD));
  return dag(40) + dag(-40) + drop(32, 20, 7);
},

/* ===== Waffen: Aequilibrium ===== */
luxmachina: k =>
  glow(32, 24, 18, 18, 'rgba(255,226,160,.14)') +
  [...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; return `<path d="M${(32 + Math.cos(a) * 10).toFixed(1)},${(24 + Math.sin(a) * 10).toFixed(1)} L${(32 + Math.cos(a) * 17).toFixed(1)},${(24 + Math.sin(a) * 17).toFixed(1)}" stroke="${M.goldL}" stroke-width="2.6" stroke-linecap="round"/>`; }).join('') +
  c(32, 24, 10, M.bronze) + c(32, 24, 5.5, '#fff2c4') +
  p('M29.5,34 L34.5,34 L34.5,48 L29.5,48Z', M.bronze) + el(32, 41, 5, 2.6, M.bronzeL) + p('M21,55 C23,48 41,48 43,55Z', M.bronze),
tormentum: k => g('rotate(-18 32 32)',
  p('M18,47 L10,58 L4,55 L13,43Z', M.wood) +
  p('M12,25 L46,23 L46,39 L12,37Z', M.bronze) + p('M46,20 L53,20 L53,42 L46,42Z', M.bronzeL) +
  el(53, 31, 2, 6.5, '#0b0908') + c(26, 42, 7.5, M.iron) + `<circle cx="26" cy="42" r="2.4" fill="${M.ironD}"/>` + sh('M12,32 L46,32 L46,39 L12,37Z', .2)),
hamus: k => g('rotate(45 32 32)',
  p('M30.5,18 L33.5,18 L33.5,52 L30.5,52Z', M.iron) +
  p('M32,3 L38,16 L35,15 L35,19 L29,19 L29,15 L26,16Z', M.steel) +
  p('M29,24 L23,18 L23,26Z', M.steel, 'stroke-width="1.6"') + p('M35,24 L41,18 L41,26Z', M.steel, 'stroke-width="1.6"') +
  c(32, 55.5, 3.4, 'none')) +
  tube('M14,52 C10,56 6,52 9,48 C12,44 8,40 4,42', M.leather, 1.6),
rosarium: k => {
  let s = '';
  for (let i = 0; i < 13; i++) { const a = -Math.PI / 2 + (i + .5) / 13 * Math.PI * 2; s += c((32 + Math.cos(a) * 17).toFixed(1), (26 + Math.sin(a) * 17).toFixed(1), i % 4 === 0 ? 3.6 : 2.6, i % 4 === 0 ? M.bronze : M.bone); }
  return s + tube('M32,43 L32,48', M.iron, 1.6) + p('M30,47 L34,47 L34,51 L38,51 L38,55 L34,55 L34,61 L30,61 L30,55 L26,55 L26,51 L30,51Z', M.bronze);
},
organum: k => {
  let s = p('M8,48 L56,48 L54,57 L10,57Z', M.wood);
  [[-22, 26], [-13, 34], [-4.5, 40], [4.5, 40], [13, 34], [22, 26]].forEach(([dx, h]) => {
    const x = 32 + dx; s += p(`M${x - 4},48 L${x - 4},${48 - h} L${x + 4},${48 - h} L${x + 4},48Z`, Math.abs(dx) > 10 ? M.bronzeD : M.bronze) + p(`M${x - 2},${44 - h * .35} L${x + 2},${44 - h * .35} L${x},${41 - h * .35}Z`, '#0b0908', 'stroke-width="1"') + el(x, 48 - h, 4, 1.4, M.bronzeL, 'stroke-width="1.4"');
  });
  return s;
},
malleus: k => g('rotate(-35 32 32)',
  p('M30,22 L34,22 L34,59 L30,59Z', M.wood) +
  p('M16,7 L48,7 L48,24 L16,24Z', M.iron) + p('M24,6 L28,6 L28,25 L24,25Z', M.bronze) + p('M36,6 L40,6 L40,25 L36,25Z', M.bronze) + sh('M16,17 L48,17 L48,24 L16,24Z', .22)) +
  `<path d="M6,26 C4,20 5,14 9,10 M11,30 C9,24 10,18 13,14" fill="none" stroke="${M.sageL}" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>`,
flagellum: k => {
  let s = g('rotate(40 14 50)', p('M11,40 L17,40 L17,58 L11,58Z', M.leather) + p('M9,38 L19,38 L19,42 L9,42Z', M.bronze));
  for (let i = 0; i < 6; i++) { const t = i / 5, x = 19 + t * 32, y = 38 - t * 26 + Math.sin(t * Math.PI * 2) * 5; s += link(x.toFixed(1), y.toFixed(1), i % 2 ? -50 : 40, M.iron, i % 2 === 1); }
  return s + star(53, 10, 6, 2.5, 6, M.steel);
},
fulgur: k =>
  p('M12,26 L32,10 L52,26Z', M.gold) +
  p('M15,26 L49,26 L49,54 L15,54Z', M.bronze) + p('M21,30 L43,30 L43,50 L21,50Z', '#14161c') +
  glow(32, 40, 10, 9, 'rgba(180,215,255,.25)') +
  p('M35,31 L27,41 L32,41 L28,50 L38,38 L33,38 L37,31Z', '#cfe6ff', 'stroke-width="1.6"'),
vortex: k =>
  `<path d="M14,52 C14,58 50,58 50,50 C50,44 22,44 22,50 C22,53 42,53 42,50" fill="none" stroke="${M.sageL}" stroke-opacity=".6" stroke-width="2.2" stroke-linecap="round"/>` +
  bell(32, 30, 18, M.bronze) + c(32, 11, 3, 'none') + c(32, 46, 3.2, M.ironD) + hl('M21,34 C21,26 23,20 28,17', .4, 2.2),
discus: k =>
  `<path d="M7,22 C10,12 18,6 28,5 M57,42 C54,52 46,58 36,59" fill="none" stroke="${M.sageL}" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>` +
  gear(32, 32, 22, 19, 18, M.steel) + c(32, 32, 10, M.bronze) +
  `<path d="M32,32 L32,25 M32,32 L37,34" stroke="${O}" stroke-width="2" stroke-linecap="round"/>` + sh('M48,16 A22,22 0 0 1 16,48 A19,19 0 0 0 48,16Z', .18),
custosw: k =>
  p('M16,36 L48,36 L48,56 L16,56Z', STONE) + p('M26,56 L26,46 C26,41 38,41 38,46 L38,56Z', '#26231f') +
  p('M40,24 L58,22 L58,28 L40,30Z', M.iron) +
  p('M18,36 C18,22 24,14 32,14 C40,14 46,22 46,36Z', M.bronze) +
  c(32, 26, 4.6, '#26231f') + `<circle cx="32" cy="26" r="2.4" fill="${M.emberL}"/>` +
  `<ellipse cx="32" cy="9" rx="7" ry="2.2" fill="none" stroke="${M.gold}" stroke-width="2"/>`,
arcus: k => g('rotate(40 32 32)',
  tube('M22,6 C40,18 40,46 22,58', M.wood, 4) +
  `<path d="M22,6 L22,58" stroke="${M.cream}" stroke-width="1.4"/>` +
  tube('M14,32 L52,32', M.ironL, 1.4) + p('M52,28.5 L59,32 L52,35.5Z', M.steel) + p('M14,32 L9,28 L18,29Z M14,32 L9,36 L18,35Z', M.cream, 'stroke-width="1.2"') +
  gear(36.5, 32, 5.5, 4.2, 7, M.bronze)),
sclopetum: k => g('rotate(-30 32 32)',
  p('M20,28 L61,27 L61,31 L20,32Z', M.iron) +
  p('M3,31 L24,27 L28,35 L8,43 L3,41Z', M.wood) +
  p('M27,32 C28,38 26,42 22,44', 'none', `stroke-width="5"`) + tube('M27,32 C28,38 26,42 22,44', M.bronze, 2.4)) +
  flame(28, 18, 5) + `<circle cx="28" cy="20" r="1.2" fill="#fff2c4"/>`,
mola: k =>
  `<path d="M4,22 L14,22 M2,32 L12,32 M5,42 L14,42" stroke="${M.sageL}" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>` +
  c(37, 33, 20, STONE) + c(37, 33, 14, 'none', 'stroke-width="1.4"') +
  [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2 + .3; return `<path d="M${(37 + Math.cos(a) * 6).toFixed(1)},${(33 + Math.sin(a) * 6).toFixed(1)} L${(37 + Math.cos(a) * 13).toFixed(1)},${(33 + Math.sin(a) * 13).toFixed(1)}" stroke="${O}" stroke-width="1.6"/>`; }).join('') +
  c(37, 33, 4.5, '#1a1614') + sh('M51,19 A20,20 0 0 1 23,47 A17,17 0 0 0 51,19Z', .2),
hasta: k => g('rotate(45 32 32)',
  p('M30.5,18 L33.5,18 L33.5,61 L30.5,61Z', M.wood) +
  p('M32,1 L37.5,18 L26.5,18Z', M.steel) + sh('M32,1 L37.5,18 L32,18Z', .2) +
  p('M26.5,23 L37.5,23 L37.5,37 L26.5,37Z', M.bronze) + `<path d="M26.5,28 L37.5,28 M26.5,32 L37.5,32" stroke="${O}" stroke-width="1.4"/>`) +
  `<circle cx="16" cy="38" r="4" fill="rgba(220,215,205,.4)"/><circle cx="10" cy="44" r="3" fill="rgba(220,215,205,.3)"/><circle cx="20" cy="45" r="2.6" fill="rgba(220,215,205,.3)"/>`,
ampullaignis: k => g('rotate(-20 32 36)',
  p('M28,16 L36,16 L36,24 C43,26 47,32 47,39 C47,48 40,54 32,54 C24,54 17,48 17,39 C17,32 21,26 28,24Z', '#7a3418') +
  p('M18,42 C22,39 42,39 46,42 C45,49 40,53 32,53 C24,53 19,49 18,42Z', M.ember, 'stroke-width="1.4"') +
  p('M27,12 L37,12 L37,17 L27,17Z', M.cloth) + hl('M21,34 C21,40 23,45 27,48', .4, 2)) +
  flame(26, 6, 7),
columba: k =>
  p('M4,30 L14,26 L14,38Z', M.bronzeD) +
  p('M12,32 C14,24 24,22 34,25 C38,18 46,17 51,21 L58,23 L52,26 C53,36 44,44 32,44 C22,44 14,40 12,32Z', M.bronze) +
  p('M22,30 C24,18 32,10 44,8 C42,16 38,24 32,30Z', M.bronzeL) +
  gear(31, 35, 5.5, 4, 8, M.ironL) + `<circle cx="46" cy="22" r="1.5" fill="#0b0908"/>` +
  `<path d="M30,44 L28,52 M36,43 L37,52" stroke="${M.iron}" stroke-width="2.2" stroke-linecap="round"/>`,
catapulta: k =>
  tube('M22,44 L46,12', M.wood, 3.4) + p('M40,9 C40,4 50,4 50,9 L48,13 L42,13Z', M.wood) + c(45, 6, 4.5, STONE) +
  p('M16,46 L30,22 L34,22 L22,46Z', M.wood) +
  p('M6,44 L58,44 L58,50 L6,50Z', M.wood) + c(14, 52, 5, M.ironD) + c(50, 52, 5, M.ironD),

/* ===== Waffen: Sanctum ===== */
campana: k =>
  `<path d="M8,26 C5,32 5,38 8,44 M56,26 C59,32 59,38 56,44" fill="none" stroke="${M.goldL}" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/>` +
  tube('M26,10 C26,5 38,5 38,10', M.iron, 2.6) + bell(32, 31, 20, M.gold) + c(32, 51, 4, M.goldD) +
  `<path d="M14,44 L50,44" stroke="${M.goldD}" stroke-width="2"/>` + hl('M20,36 C20,26 22,19 28,15', .5, 2.4),
ballista: k =>
  p('M32,30 C24,22 14,20 4,22 C8,26 10,30 14,31 C10,33 9,35 8,38 C16,36 24,35 32,36Z', M.cream) +
  mirror(p('M32,30 C24,22 14,20 4,22 C8,26 10,30 14,31 C10,33 9,35 8,38 C16,36 24,35 32,36Z', M.cream)) +
  `<path d="M6,24 L32,38 L58,24" fill="none" stroke="${M.goldL}" stroke-width="1.2"/>` +
  p('M29,24 L35,24 L35,58 L29,58Z', M.wood) +
  p('M32,5 L35.5,13 L33.2,13 L33.2,38 L30.8,38 L30.8,13 L28.5,13Z', M.gold, 'stroke-width="1.8"'),
tuba: k => g('rotate(-28 32 32)',
  p('M4,29 L40,29 L40,34 L4,34Z', M.gold) + p('M40,29 L58,17 L58,46 L40,34Z', M.gold) + el(58, 31.5, 3, 14.5, M.goldD) +
  p('M2,27 L6,27 L6,36 L2,36Z', M.goldD) + p('M14,34 L30,34 L30,46 L22,42 L14,46Z', M.cream) +
  `<path d="M22,36 L22,42 M19.5,38.5 L24.5,38.5" stroke="${M.gold}" stroke-width="1.8"/>`),
alae: k => {
  const w = [0, 1, 2, 3].map(i => g(`rotate(${62 - i * 22} 28 40)`, p('M28,38 L8,36.5 L4,40 L8,43.5 L28,42Z', i % 2 ? M.steel : '#c8c3b8'))).join('');
  return w + mirror(w) + c(32, 40, 5, M.gold);
},
rotasancta: k =>
  `<path d="M4,46 L14,46 M2,38 L10,38" stroke="${M.goldL}" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>` +
  glow(36, 32, 22, 22, 'rgba(255,226,160,.18)') +
  `<circle cx="36" cy="32" r="18" fill="none" stroke="${O}" stroke-width="7"/><circle cx="36" cy="32" r="18" fill="none" stroke="${M.gold}" stroke-width="4"/>` +
  [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2; return tube(`M${(36 + Math.cos(a) * 5).toFixed(1)},${(32 + Math.sin(a) * 5).toFixed(1)} L${(36 + Math.cos(a) * 15.5).toFixed(1)},${(32 + Math.sin(a) * 15.5).toFixed(1)}`, M.goldL, 2.2); }).join('') +
  c(36, 32, 5, '#fff2c4'),

/* ===== Waffen: Inferno ===== */
bombarda: k =>
  star(52, 12, 6, 2.4, 5, M.emberL) + p('M44,4 L40,12 L44,12 L41,19', 'none', `stroke="#cfe6ff" stroke-width="2"`).replace(`stroke="${O}" `, '') + c(58, 24, 2.4, M.bloodL) + c(46, 22, 1.8, M.bone) +
  g('rotate(-28 32 34)', p('M8,28 L46,26 L46,42 L8,40Z', '#3a2a2c') + p('M46,23 L53,23 L53,45 L46,45Z', M.wine) + p('M18,26 L22,26 L22,41 L18,41Z', M.wine) + el(53, 34, 2, 7, '#0b0908')) +
  p('M12,50 L40,44 L44,52 L14,56Z', M.wood) + c(22, 52, 6, M.ironD) + `<circle cx="22" cy="52" r="2" fill="${M.ironL}"/>`,
catenadamn: k => {
  let s = '';
  for (let i = 0; i < 5; i++) { const t = i / 4, x = 12 + t * 30, y = 52 - t * 30 - Math.sin(t * Math.PI) * 8; s += link(x.toFixed(1), y.toFixed(1), i % 2 ? 50 : -40, i % 2 ? '#4a3a36' : M.iron, i % 2 === 1); }
  return s + p('M42,22 C40,8 58,4 60,16 C61,24 54,28 49,25 L52,20 C55,20 56,14 52,12 C47,11 46,16 47,21Z', M.steel) + p('M47,21 L40,27 L42,19Z', M.steel, 'stroke-width="1.6"');
},
tridens: k => g('rotate(40 32 32)',
  p('M30,26 L34,26 L34,61 L30,61Z', '#6a4436') +
  tube('M20,8 L20,24 L44,24 L44,8', M.steel, 4) + tube('M32,4 L32,28', M.steel, 4.4) +
  p('M17,10 L20,2 L23,10Z', M.steel, 'stroke-width="1.8"') + p('M41,10 L44,2 L47,10Z', M.steel, 'stroke-width="1.8"') + p('M28.5,6 L32,-2 L35.5,6Z', M.steel, 'stroke-width="1.8"') +
  c(32, 28, 3, M.ember)),
os: k =>
  glow(32, 34, 18, 12, 'rgba(240,90,30,.25)') +
  p('M6,32 C8,16 56,16 58,32 L52,30 L48,38 L44,30 L38,40 L32,31 L26,40 L20,30 L16,38 L12,30Z', M.iron) +
  p('M8,36 C10,52 54,52 56,36 L51,40 L47,32 L43,41 L38,32 L32,42 L26,32 L21,41 L17,32 L13,40Z', M.ironD) +
  c(32, 20, 2.4, M.ember) + hl('M14,24 C20,18 30,17 36,17', .3, 2),
lanterna: k =>
  glow(32, 34, 20, 20, 'rgba(200,230,200,.12)') + c(32, 7, 2.8, 'none') +
  p('M21,18 L43,18 L46,10 L38,13 L32,8 L26,13 L18,10Z', M.ironD) +
  p('M21,18 L43,18 L41,46 L23,46Z', 'rgba(180,210,190,.35)') +
  p('M32,22 C38,26 38,34 34,38 C36,34 34,30 31,30 C28,32 29,36 32,40 C26,38 24,30 28,26 C30,24 32,24 32,22Z', '#d9eadb', 'stroke-width="1.4"') +
  `<path d="M27.5,18 L28.5,46 M36.5,18 L35.5,46" stroke="${O}" stroke-width="2"/>` +
  p('M18,46 L46,46 L48,52 L16,52Z', M.ironD),

/* ===== Waffen: besondere Mitte ===== */
ensis: k => g('rotate(45 32 32)',
  p('M32,3 L36.5,10 L36.5,38 L32,38Z', '#6a2a3a') + p('M32,3 L27.5,10 L27.5,38 L32,38Z', M.goldL) +
  p('M32,3 L36.5,10 L36.5,38 L27.5,38 L27.5,10Z', 'none') +
  p('M18,38 L46,38 L46,42.5 L18,42.5Z', M.iron) + c(18, 40, 3, M.gold) + c(46, 40, 3, M.wine) +
  p('M30,43 L34,43 L34,53 L30,53Z', M.wood) + c(32, 56, 3.4, M.iron)),
libra: k =>
  p('M30,12 L34,12 L34,48 L30,48Z', M.iron) + p('M20,48 L44,48 L47,55 L17,55Z', M.ironD) +
  tube('M10,16 L54,16', M.iron, 3) + c(32, 12, 3, M.bronze) +
  `<path d="M10,16 L5,34 M10,16 L15,34 M54,16 L49,34 M54,16 L59,34" stroke="${M.ironL}" stroke-width="1.4"/>` +
  p('M3,34 L17,34 C17,39 3,39 3,34Z', M.gold) + p('M47,34 L61,34 C61,39 47,39 47,34Z', M.wine)
};
Object.assign(DRAW, DRAW2);

function gear(cx, cy, ro, ri, n, fill) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = i / n * Math.PI * 2, w = Math.PI / n;
    const pts = [[ri, a0 - w * .55], [ro, a0 - w * .32], [ro, a0 + w * .32], [ri, a0 + w * .55]];
    pts.forEach(([r, a], j) => { d += (i === 0 && j === 0 ? 'M' : 'L') + (cx + Math.cos(a) * r).toFixed(2) + ',' + (cy + Math.sin(a) * r).toFixed(2) + ' '; });
  }
  return p(d + 'Z', fill);
}

/* ---------- Katalog (Muster) ---------- */
const LIST = [
  // Orden
  ['monachus','Monachus','Mönchsschleim','klasse','aequi'],
  ['eques','Eques Ferreus','Ritterschleim','klasse','aequi'],
  ['fabricator','Fabricator','Schmiedeschleim','klasse','aequi'],
  ['alchemista','Alchemista','Alchimistenschleim','klasse','aequi'],
  ['sagittarius','Sagittarius','Schützenschleim','klasse','aequi'],
  ['peregrinus','Peregrinus','Pilgerschleim','klasse','aequi'],
  ['mercator','Mercator','Händlerschleim','klasse','aequi'],
  ['legio','Legio','Schwarmschleim','klasse','aequi'],
  ['custos','Custos Animarum','Schutzengelschleim','klasse','sanctum'],
  ['sanguinarius','Sanguinarius','Blutschleim','klasse','inferno'],
  // Sanctum
  ['lorica','Lorica Sacra','Geweihter Harnisch','gegenstand','sanctum'],
  ['fons','Fons Vitae','Lebensquell','gegenstand','sanctum'],
  ['oculus','Oculus Vigil','Wachauge','gegenstand','sanctum'],
  ['hortus','Hortus Clausus','Klostergarten','gegenstand','sanctum'],
  ['aries','Aries Pacis','Friedensramme','gegenstand','sanctum'],
  ['glacies','Glacies Iudicii','Eis des Gerichts','gegenstand','sanctum'],
  ['vinculum','Vinculum Fidei','Glaubenskette','gegenstand','sanctum'],
  ['horologium','Horologium','Gebetsuhr','gegenstand','sanctum'],
  ['aureola','Aureola','Heiligenschein','gegenstand','sanctum'],
  ['scutum','Scutum Fidei','Glaubensschild','gegenstand','sanctum'],
  ['votum','Votum','Gelübde','gegenstand','sanctum'],
  ['cilicium','Cilicium','Bußgürtel','gegenstand','sanctum'],
  ['psalterium','Psalterium','Psalmenwalze','gegenstand','sanctum'],
  ['lucerna','Lucerna Vigiliae','Wachlaterne','gegenstand','sanctum'],
  ['sigillum','Sigillum Iudicis','Richtersiegel','gegenstand','sanctum'],
  ['pennae','Pennae','Federkleid','gegenstand','sanctum'],
  ['ampulla','Ampulla Chrismatis','Salbölampulle','gegenstand','sanctum'],
  ['clavis','Clavis Caeli','Himmelsschlüssel','gegenstand','sanctum'],
  // Aequilibrium
  ['gelum','Gelum Durum','Gehärteter Schleim','gegenstand','aequi'],
  ['pulsus','Pulsus Machinae','Uhrwerkpuls','gegenstand','aequi'],
  ['cor','Cor Ferreum','Eisenherz','gegenstand','aequi'],
  ['calcaria','Calcaria','Dampfsporen','gegenstand','aequi'],
  ['magnes','Magnes Reliquiae','Reliquienmagnet','gegenstand','aequi'],
  ['pulvis','Pulvis Celer','Schnelles Pulver','gegenstand','aequi'],
  ['manus','Manus Mendici','Bettlerhand','gegenstand','aequi'],
  ['amuletum','Amuletum Ferri','Eisenamulett','gegenstand','aequi'],
  ['ocularium','Ocularium','Messingmonokel','gegenstand','aequi'],
  ['rota','Rota Dentata','Zahnrad','gegenstand','aequi'],
  ['pondus','Pondus','Bleigewicht','gegenstand','aequi'],
  ['follis','Follis','Blasebalg','gegenstand','aequi'],
  ['saccus','Saccus Pecuniae','Zinsbeutel','gegenstand','aequi'],
  ['mappa','Mappa Mundi','Weltkarte','gegenstand','aequi'],
  ['opus','Opus Fabri','Meisterstück','gegenstand','aequi'],
  // Inferno
  ['alea','Alea Diaboli','Teufelswürfel','gegenstand','inferno'],
  ['trifolium','Trifolium Nigrum','Schwarzer Klee','gegenstand','inferno'],
  ['velum','Velum Umbrae','Schattenschleier','gegenstand','inferno'],
  ['calix','Calix Sanguinis','Blutkelch','gegenstand','inferno'],
  ['pila','Pila Furiosa','Rasende Kugel','gegenstand','inferno'],
  ['semen','Semen Discordiae','Zwietrachtkern','gegenstand','inferno'],
  ['catena','Catena Ignis','Feuerkette','gegenstand','inferno'],
  ['furor','Furor','Raserei','gegenstand','inferno'],
  ['pactum','Pactum Sanguinis','Blutpakt','gegenstand','inferno'],
  ['rotafort','Rota Fortunae','Glücksrad','gegenstand','inferno'],
  ['avaritia','Avaritia','Gier','gegenstand','inferno'],
  ['cornua','Cornua','Hörner','gegenstand','inferno'],
  ['cornigrum','Cor Nigrum','Schwarzes Herz','gegenstand','inferno'],
  ['sulphur','Sulphur','Schwefelspur','gegenstand','inferno'],
  ['larva','Larva Proditoris','Verrätermaske','gegenstand','inferno'],
  ['oculusmalus','Oculus Malus','Böser Blick','gegenstand','inferno'],
  ['ossa','Ossa Ludentia','Knochenwürfel','gegenstand','inferno'],
  ['phoenix','Phoenix Niger','Schwarzer Phönix','gegenstand','inferno'],
  ['sanguis','Sanguis pro Sanguine','Blut um Blut','gegenstand','inferno'],
  // Grundwaffen
  ['luxmachina','Lux Machina','Strahlmonstranz','waffe','aequi'],
  ['tormentum','Tormentum','Handbombarde','waffe','aequi'],
  ['hamus','Hamus','Seelenhaken','waffe','aequi'],
  ['rosarium','Rosarium','Perlenrepetierer','waffe','aequi'],
  ['organum','Organum','Orgelbüchse','waffe','aequi'],
  ['gladius','Gladius','Ordensschwert','waffe','aequi'],
  ['malleus','Malleus','Schmiedehammer','waffe','aequi'],
  ['flagellum','Flagellum','Geißel','waffe','aequi'],
  ['turibulum','Turibulum','Weihrauchkessel','waffe','aequi'],
  ['fulgur','Fulgur','Blitzreliquie','waffe','aequi'],
  ['vortex','Vortex','Strudelglocke','waffe','aequi'],
  ['discus','Discus Rotans','Kreiselscheibe','waffe','aequi'],
  ['custosw','Custos','Wächterschrein','waffe','aequi'],
  ['arcus','Arcus Mechanicus','Uhrwerkbogen','waffe','aequi'],
  ['sclopetum','Sclopetum','Luntenflinte','waffe','aequi'],
  ['mola','Mola','Mühlstein','waffe','aequi'],
  ['hasta','Hasta Vaporis','Dampflanze','waffe','aequi'],
  ['ampullaignis','Ampulla Ignis','Brandflasche','waffe','aequi'],
  ['columba','Columba Machinae','Uhrwerktaube','waffe','aequi'],
  ['catapulta','Catapulta','Klosterschleuder','waffe','aequi'],
  // Spezialwaffen
  ['lancea','Lancea Solis','Sonnenlanze','waffe','sanctum'],
  ['campana','Campana Iudicii','Gerichtsglocke','waffe','sanctum'],
  ['ballista','Ballista Seraphica','Seraphenarmbrust','waffe','sanctum'],
  ['tuba','Tuba Ultima','Posaune des Gerichts','waffe','sanctum'],
  ['alae','Alae Ferreae','Eisenflügel','waffe','sanctum'],
  ['rotasancta','Rota Sancta','Heiliges Rad','waffe','sanctum'],
  ['falx','Falx Sanguinea','Blutsense','waffe','inferno'],
  ['bombarda','Bombarda Chaotica','Chaoskanone','waffe','inferno'],
  ['catenadamn','Catena Damnatorum','Kette der Verdammten','waffe','inferno'],
  ['tridens','Tridens Abyssi','Höllendreizack','waffe','inferno'],
  ['os','Os Infernale','Höllenschlund','waffe','inferno'],
  ['lanterna','Lanterna Mortis','Seelenlaterne','waffe','inferno'],
  ['ensis','Ensis Crepusculi','Zwielichtklinge','waffe','aequi'],
  ['libra','Libra Ferrea','Eiserne Waage','waffe','aequi']
].map(([id, name, sub, cat, path]) => ({ id, name, sub, cat, path }));
const BY = Object.fromEntries(LIST.map(o => [o.id, o]));

let uid = 0;
function svg(id, { frame = 'A', size } = {}) {
  const o = BY[id]; if (!o) throw new Error('Unbekanntes Icon: ' + id);
  const k = { id: 'bi' + (uid++).toString(36) + '_', defs: '' };
  const F = (frame === 'B' ? frameB : frameA)(o.path, k.id);
  const inner = DRAW[id](k);
  const sz = size ? ` width="${size}" height="${size}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"${sz}>` +
    `<defs>${F.defs}${k.defs}<clipPath id="${k.id}clip">${F.clip}</clipPath></defs>` +
    F.back + `<g clip-path="url(#${k.id}clip)">${inner}</g></svg>`;
}
/* Für das Spiel: einmal rastern, danach nur noch drawImage */
const imgCache = new Map();
function image(id, px = 48, opts = {}) {
  const key = id + '@' + px + (opts.frame || 'A');
  if (imgCache.has(key)) return imgCache.get(key);
  const pr = new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => { const cv = document.createElement('canvas'); cv.width = cv.height = px; cv.getContext('2d').drawImage(im, 0, 0, px, px); res(cv); };
    im.onerror = rej;
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(id, opts));
  });
  imgCache.set(key, pr); return pr;
}

root.BlobIcons = { list: LIST, paths: PATHS, svg, image };
})(typeof window !== 'undefined' ? window : globalThis);
