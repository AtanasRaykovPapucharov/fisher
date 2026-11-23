/*
 * Scene illustration engine – composes a 400×225 SVG from a time of day and a list of parts.
 * Flat, layered "storybook" style. All colours are local to keep scenes consistent.
 */

let counter = 0

const SKIES = {
  dawn: { sky: ['#f6b98a', '#f8dcb4', '#b7dbd9'], water: ['#9cc9c3', '#3b7f84'], hill: '#8aa69a', hill2: '#6e8f83', bank: '#5f7d45', bank2: '#4a6636' },
  day: { sky: ['#7cc6ec', '#bfe6f5', '#e8f6f8'], water: ['#5fb0b3', '#1f6670'], hill: '#78a77a', hill2: '#5a8c62', bank: '#6a9a45', bank2: '#4e7a34' },
  dusk: { sky: ['#2e2f63', '#b8506b', '#f3a35c'], water: ['#8a5a6e', '#262a52'], hill: '#4a3d5e', hill2: '#3a2f4d', bank: '#3c4a32', bank2: '#2c3826' },
  night: { sky: ['#050f22', '#0e2244', '#1b3560'], water: ['#123050', '#050d1a'], hill: '#0f2238', hill2: '#0a1a2c', bank: '#14281c', bank2: '#0d1d14' },
  storm: { sky: ['#252f38', '#46545e', '#6b7a82'], water: ['#455a62', '#1a272d'], hill: '#34433f', hill2: '#283430', bank: '#33452c', bank2: '#253520' },
  indoor: { sky: ['#f4e3c6', '#eed6ae', '#e6c896'], water: ['#000', '#000'], hill: '#000', hill2: '#000', bank: '#b5875a', bank2: '#9a7048' }
}

const LAND_PARTS = ['yard', 'shopFront', 'shop', 'room']

// ---------- figures ----------
function person ({ x, y = 212, s = 1, skin = '#f1c7a0', top = '#e98a3c', pants = '#2f4b63', hat = null, hatColor = '#555', beard = null, coat = null, hair = '#4a2f1c', flip = false, rod = null, wide = 1 }) {
  const f = flip ? -1 : 1
  const bodyW = 14 * wide
  let g = `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">`
  // shadow
  g += `<ellipse cx="0" cy="1" rx="${18 * wide}" ry="3.5" fill="#000" opacity=".18"/>`
  // legs
  g += `<rect x="${-9 * wide}" y="-40" width="${7.5 * wide}" height="40" rx="3" fill="${pants}"/><rect x="${1.5 * wide}" y="-40" width="${7.5 * wide}" height="40" rx="3" fill="${pants}"/>`
  g += `<ellipse cx="${-5.5 * wide}" cy="-1" rx="6" ry="3" fill="#2a2a2a"/><ellipse cx="${5.5 * wide}" cy="-1" rx="6" ry="3" fill="#2a2a2a"/>`
  // coat or torso
  if (coat) {
    g += `<path d="M${-bodyW - 2} -14 L${-bodyW + 1} -70 Q0 -82 ${bodyW - 1} -70 L${bodyW + 2} -14 Z" fill="${coat}"/>`
    g += `<path d="M0 -76 L0 -16" stroke="#000" stroke-opacity=".18" stroke-width="1.5"/>`
  } else {
    g += `<path d="M${-bodyW} -38 L${-bodyW + 1} -70 Q0 -81 ${bodyW - 1} -70 L${bodyW} -38 Z" fill="${top}"/>`
  }
  // arms
  const armC = coat || top
  g += `<rect x="${-bodyW - 6}" y="-72" width="7" height="32" rx="3.5" fill="${armC}" transform="rotate(8 ${-bodyW - 2} -72)"/>`
  if (rod) {
    g += `<rect x="${bodyW - 2}" y="-72" width="7" height="24" rx="3.5" fill="${armC}" transform="rotate(-50 ${bodyW + 2} -72)"/>`
  } else {
    g += `<rect x="${bodyW - 1}" y="-72" width="7" height="32" rx="3.5" fill="${armC}" transform="rotate(-8 ${bodyW + 2} -72)"/>`
  }
  // head
  g += `<rect x="-4" y="-82" width="8" height="8" fill="${skin}"/>`
  g += `<circle cx="0" cy="-90" r="10.5" fill="${skin}"/>`
  g += `<path d="M-10.5 -92 Q-9 -103 0 -102 Q10 -103 10.5 -92 Q6 -97 0 -96 Q-6 -97 -10.5 -92Z" fill="${hair}"/>`
  // eyes
  g += `<circle cx="3.5" cy="-91" r="1.3" fill="#2a2a2a"/><circle cx="-3" cy="-91" r="1.3" fill="#2a2a2a"/>`
  if (beard) g += `<path d="M-9 -88 Q-8 -74 0 -72 Q8 -74 9 -88 Q5 -82 0 -83 Q-5 -82 -9 -88Z" fill="${beard}"/>`
  else g += `<path d="M-3 -85 Q0 -83 3 -85" stroke="#7a4a35" stroke-width="1.2" fill="none" stroke-linecap="round"/>`
  if (hat === 'cap') g += `<path d="M-11 -94 Q-10 -104 0 -104 Q10 -104 11 -94 Z" fill="${hatColor}"/><path d="M6 -95 L18 -94 Q14 -91 6 -92Z" fill="${hatColor}"/>`
  if (hat === 'flat') g += `<path d="M-12 -93 Q-9 -105 2 -104 Q13 -103 14 -94 L16 -92 Q2 -90 -12 -93Z" fill="${hatColor}"/>`
  if (hat === 'beanie') g += `<path d="M-11 -93 Q-11 -106 0 -106 Q11 -106 11 -93 Z" fill="${hatColor}"/><rect x="-11.5" y="-95" width="23" height="4" rx="2" fill="#000" opacity=".15"/>`
  if (rod) {
    const [tx, ty] = rod
    g += `<path d="M${bodyW + 12} -52 Q${(tx) * 0.5} ${ty - 30} ${tx} ${ty}" stroke="#3b2a1a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
  }
  g += '</g>'
  return g
}

const HERO = (x, extra = {}) => person({ x, top: '#ef7f3b', pants: '#2f4b63', hat: 'cap', hatColor: '#1f6f78', hair: '#5a3620', ...extra })
const VITO = (x, extra = {}) => person({ x, top: '#7a5a3a', pants: '#4a4a3a', hat: 'flat', hatColor: '#6b6b6b', hair: '#ddd', beard: null, skin: '#e8b48f', wide: 1.08, ...extra }) +
  `<path d="M${x - 5} ${(extra.y || 212) - 86} q5 3 10 0" stroke="#eee" stroke-width="3" stroke-linecap="round" fill="none"/>`
const BOBBY = (x, extra = {}) => person({ x, coat: '#3f6b3a', pants: '#3a3a3a', hat: null, hair: '#f2f2f2', beard: '#f4f4f4', skin: '#efc7a8', ...extra })
const GOLIATH = (x, extra = {}) => person({ x, top: '#1e1e1e', pants: '#2b2b2b', hat: 'cap', hatColor: '#d62828', hair: '#222', beard: '#2a1a10', wide: 1.35, s: 1.08, ...extra })
const INSPECTOR = (x, extra = {}) => person({ x, top: '#7d7a4a', pants: '#4a5a3a', hat: null, hair: '#6b3b20', skin: '#efc7a8', ...extra }) +
  `<path d="M${x - 10} ${(extra.y || 212) - 95} q-10 8 -6 22" stroke="#6b3b20" stroke-width="5" fill="none" stroke-linecap="round"/>`

const NIKI = (x, extra = {}) => person({ x, top: '#2a9d8f', pants: '#264653', hat: 'cap', hatColor: '#d62828', hair: '#3b2314', skin: '#f0c4a0', flip: true, ...extra }) +
  `<path d="M${x + 9} ${(extra.y || 212) - 96} q12 4 9 22 q-2 6 -5 2" stroke="#3b2314" stroke-width="5" fill="none" stroke-linecap="round"/>`
const KEEPER = (x, extra = {}) => person({ x, top: '#5b6b4a', pants: '#3a3a30', hat: 'beanie', hatColor: '#8a3a2a', hair: '#ccc', beard: '#e8e8e8', skin: '#e3b08c', ...extra }) +
  `<path d="M${x + 20} ${(extra.y || 212) - 50} L${x + 26} ${(extra.y || 212)}" stroke="#5a3d24" stroke-width="3" stroke-linecap="round"/>` +
  `<g transform="translate(${x + 44} ${(extra.y || 212) - 4})"><ellipse cx="0" cy="-10" rx="13" ry="9" fill="#f4f1ea"/><circle cx="12" cy="-18" r="7" fill="#f4f1ea"/><path d="M-10 -4 v6 M8 -4 v6" stroke="#f4f1ea" stroke-width="3"/><circle cx="14" cy="-19" r="1.2" fill="#222"/></g>`

// ---------- parts ----------
const P = {
  sun: (c) => `<circle cx="${c.sunX}" cy="${c.sunY}" r="${c.sunR}" fill="${c.sunC}" opacity=".95"/><circle class="anim-glow" cx="${c.sunX}" cy="${c.sunY}" r="${c.sunR + 14}" fill="${c.sunC}" opacity=".18"/>`,
  moon: () => '<circle cx="320" cy="48" r="17" fill="#f6f1d5"/><circle cx="328" cy="43" r="15" fill="#0e2244" opacity=".9"/><circle cx="320" cy="48" r="34" fill="#f6f1d5" opacity=".06"/>',
  stars: () => {
    let s = ''
    const pts = [[30, 20], [70, 45], [110, 18], [150, 60], [190, 25], [230, 50], [260, 15], [290, 70], [360, 30], [385, 75], [50, 85], [210, 88], [130, 95], [340, 95]]
    pts.forEach(([x, y], i) => { s += `<circle class="anim-twinkle" style="animation-delay:${(i * 0.37) % 3}s" cx="${x}" cy="${y}" r="${i % 3 === 0 ? 1.6 : 1}" fill="#fff" opacity="${0.5 + (i % 4) * 0.12}"/>` })
    return s
  },
  mist: () => '<g class="anim-drift" opacity=".55"><rect x="-10" y="122" width="420" height="10" rx="5" fill="#fff"/><rect x="40" y="138" width="300" height="7" rx="4" fill="#fff" opacity=".7"/><rect x="-20" y="150" width="200" height="6" rx="3" fill="#fff" opacity=".5"/><rect x="230" y="157" width="200" height="6" rx="3" fill="#fff" opacity=".5"/></g>',
  reeds: () => {
    let s = '<g class="anim-reeds">'
    const reed = (x, h, lean, c) => `<path d="M${x} 225 Q${x + lean * 0.4} ${225 - h * 0.6} ${x + lean} ${225 - h}" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    const cat = (x, h, lean) => `<rect x="${x + lean - 3}" y="${225 - h - 2}" width="6" height="16" rx="3" fill="#6b3f22"/>`
    ;[[8, 90, -6], [16, 110, 4], [24, 80, 10], [32, 100, -2], [40, 70, 8]].forEach(([x, h, l], i) => { s += reed(x, h, l, i % 2 ? '#4e7a34' : '#5f8f3c'); if (i % 2 === 0) s += cat(x, h, l) })
    ;[[360, 95, 6], [370, 120, -4], [380, 85, -10], [390, 105, 2], [352, 75, -8]].forEach(([x, h, l], i) => { s += reed(x, h, l, i % 2 ? '#4e7a34' : '#5f8f3c'); if (i % 2 === 1) s += cat(x, h, l) })
    return s + '</g>'
  },
  willow: () => {
    let s = '<g><path d="M330 225 Q322 160 336 110 Q340 96 352 92 L360 96 Q346 120 350 160 Q352 200 360 225Z" fill="#4a3420"/>'
    s += '<ellipse cx="340" cy="88" rx="70" ry="42" fill="#5b8a45"/><ellipse cx="310" cy="96" rx="40" ry="28" fill="#6b9a4f"/><ellipse cx="370" cy="80" rx="40" ry="30" fill="#4f7d3c"/>'
    s += '<g class="anim-sway">'
    for (let i = 0; i < 16; i++) {
      const x = 270 + i * 9
      const len = 50 + ((i * 37) % 40)
      s += `<path d="M${x} ${95 + (i % 3) * 4} q-3 ${len / 2} 2 ${len}" stroke="${i % 2 ? '#4f7d3c' : '#6b9a4f'}" stroke-width="4" fill="none" stroke-linecap="round"/>`
    }
    return s + '</g></g>'
  },
  farBank: () => '<g><rect x="0" y="118" width="400" height="8" fill="#5c7d4a"/><g fill="#3f6234"><circle cx="40" cy="112" r="10"/><circle cx="58" cy="108" r="13"/><circle cx="240" cy="110" r="12"/><circle cx="258" cy="106" r="15"/><circle cx="280" cy="112" r="9"/></g></g>',
  float: () => '<g class="anim-bob"><ellipse cx="200" cy="168" rx="16" ry="3" fill="none" stroke="#fff" stroke-opacity=".6"/><ellipse cx="200" cy="168" rx="26" ry="5" fill="none" stroke="#fff" stroke-opacity=".3"/><path d="M200 168 l0 -16" stroke="#222" stroke-width="2"/><path d="M196 166 Q200 172 204 166 L202 156 L198 156Z" fill="#f2f2f2"/><path d="M198 156 L202 156 L201 146 L199 146Z" fill="#ff6a2b"/></g>',
  floatDip: () => '<g class="anim-ripple"><ellipse cx="210" cy="170" rx="14" ry="3" fill="none" stroke="#fff" stroke-opacity=".8"/><ellipse cx="210" cy="170" rx="28" ry="6" fill="none" stroke="#fff" stroke-opacity=".5"/><ellipse cx="210" cy="170" rx="44" ry="9" fill="none" stroke="#fff" stroke-opacity=".25"/><path d="M208 170 L212 170 L211 163 L209 163Z" fill="#ff6a2b"/><g fill="#fff" opacity=".85"><circle cx="196" cy="160" r="2"/><circle cx="224" cy="158" r="1.6"/><circle cx="216" cy="152" r="1.3"/></g></g>',
  fishJump: () => '<g class="anim-jump"><path d="M232 162 Q260 110 296 150" stroke="#fff" stroke-dasharray="3 5" stroke-opacity=".6" fill="none"/>' +
    '<g transform="translate(262 122) rotate(28)"><ellipse cx="0" cy="0" rx="22" ry="9" fill="#c08a3c"/><path d="M18 0 L32 -9 L30 9Z" fill="#8a5a25"/><path d="M-6 -8 L4 -15 L8 -7Z" fill="#8a5a25"/><circle cx="-14" cy="-2" r="1.8" fill="#222"/><ellipse cx="0" cy="3" rx="16" ry="4" fill="#f1d98c" opacity=".7"/></g>' +
    '<g fill="#fff" opacity=".8"><circle cx="232" cy="160" r="2.5"/><circle cx="240" cy="152" r="2"/><circle cx="296" cy="150" r="2.2"/><circle cx="302" cy="142" r="1.5"/></g></g>',
  splash: () => '<g fill="#fff" opacity=".85"><ellipse cx="220" cy="168" rx="30" ry="6" fill="none" stroke="#fff" stroke-opacity=".6"/><circle cx="210" cy="152" r="3"/><circle cx="222" cy="146" r="2.4"/><circle cx="232" cy="155" r="2.8"/><circle cx="216" cy="140" r="1.6"/></g>',
  smallFish: () => '<g transform="translate(196 150) rotate(-12)"><ellipse cx="0" cy="0" rx="14" ry="6" fill="#9db35a"/><path d="M-6 -6 v12 M-1 -6 v12 M4 -6 v12" stroke="#3f5f2f" stroke-width="2"/><path d="M12 0 L22 -7 L22 7Z" fill="#e2582d"/><circle cx="-9" cy="-1" r="1.4" fill="#222"/></g><g fill="#ffe27a"><path d="M216 128 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/><path d="M178 134 l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -2z"/></g>',
  bigFish: () => '<g><rect x="150" y="196" width="120" height="18" rx="9" fill="#2b5f6a"/><g transform="translate(210 192)"><ellipse cx="0" cy="0" rx="46" ry="17" fill="#b4873a"/><ellipse cx="0" cy="6" rx="36" ry="8" fill="#f1d98c" opacity=".8"/><path d="M40 0 L62 -16 L58 0 L62 16Z" fill="#7a5428"/><path d="M-10 -15 Q6 -30 22 -14Z" fill="#7a5428"/><circle cx="-34" cy="-3" r="2.5" fill="#222"/><path d="M-44 4 q-6 4 -10 2" stroke="#7a5428" stroke-width="1.5" fill="none"/><g fill="#8a6428" opacity=".5"><circle cx="-12" cy="-4" r="3"/><circle cx="-2" cy="-6" r="3"/><circle cx="8" cy="-4" r="3"/><circle cx="18" cy="-3" r="3"/><circle cx="-7" cy="3" r="3"/><circle cx="3" cy="2" r="3"/><circle cx="13" cy="3" r="3"/></g></g></g>',
  brokenLine: () => '<path d="M200 120 q15 10 5 20 q-10 10 4 18 q12 8 0 14" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/>',
  tangle: () => {
    let s = '<g stroke="#fff" stroke-width="1" fill="none" opacity=".9">'
    for (let i = 0; i < 9; i++) s += `<ellipse cx="${200 + (i % 3) * 5}" cy="${168 - (i % 4) * 3}" rx="${14 - i}" ry="${8 + (i % 3)}" transform="rotate(${i * 23} 200 165)"/>`
    return s + '</g>'
  },
  yard: () => '<g><rect x="0" y="150" width="400" height="75" fill="#78a14a"/><rect x="0" y="150" width="400" height="6" fill="#5e8a3a"/>' +
    '<g transform="translate(16 54)"><rect x="0" y="40" width="110" height="60" fill="#f3e2c0"/><path d="M-8 44 L55 0 L118 44Z" fill="#b5483a"/><rect x="18" y="56" width="22" height="22" fill="#8fc6d8" stroke="#7a5a3a" stroke-width="3"/><rect x="66" y="60" width="24" height="40" fill="#7a5a3a"/><circle cx="85" cy="80" r="1.6" fill="#f2c94c"/></g>' +
    '<g fill="#d9c4a0">' + Array.from({ length: 14 }, (_, i) => `<rect x="${140 + i * 19}" y="128" width="10" height="34" rx="2"/>`).join('') + '<rect x="136" y="136" width="270" height="5"/><rect x="136" y="150" width="270" height="5"/></g></g>',
  boat: () => '<g transform="translate(238 182)"><rect x="-4" y="0" width="6" height="22" fill="#5a3d24"/><rect x="104" y="0" width="6" height="22" fill="#5a3d24"/><path d="M-20 0 Q50 -34 128 0 Z" fill="#3e7c8c"/><path d="M-20 0 Q50 -34 128 0" stroke="#e9b44c" stroke-width="3" fill="none"/><path d="M0 -6 Q50 -28 108 -6" stroke="#2c5f6c" stroke-width="2" fill="none"/></g>',
  boatWater: () => '<g transform="translate(150 170)"><ellipse cx="50" cy="12" rx="70" ry="6" fill="#000" opacity=".25"/><path d="M0 0 L100 0 Q92 18 50 18 Q10 18 0 0Z" fill="#7a5a3a"/><path d="M0 0 L100 0" stroke="#e9b44c" stroke-width="3"/><path d="M20 4 L-14 18" stroke="#5a3d24" stroke-width="3"/><path d="M80 4 L114 18" stroke="#5a3d24" stroke-width="3"/></g>',
  gift: () => '<g><rect x="40" y="168" width="320" height="10" fill="#8a6440"/><rect x="60" y="178" width="10" height="47" fill="#7a5638"/><rect x="330" y="178" width="10" height="47" fill="#7a5638"/>' +
    '<g transform="translate(90 132)"><rect x="0" y="0" width="190" height="34" rx="3" fill="#2f7fbf"/><path d="M0 0 L190 34 M190 0 L0 34" stroke="#fff" stroke-opacity=".12"/><rect x="88" y="0" width="14" height="34" fill="#e9b44c"/><path d="M95 0 q-18 -16 -26 -4 q8 8 26 4 q18 -16 26 -4 q-8 8 -26 4" fill="#f2c94c" stroke="#c9952a"/>' +
    '<path d="M10 -6 L180 -22" stroke="#2a2a2a" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="-8" r="9" fill="#c9ccd1" stroke="#555" stroke-width="2"/></g>' +
    '<g transform="translate(250 100)"><path d="M0 0 h36 v6 q-18 -2 -18 -2 q-18 2 -18 2z" fill="#fff"/><circle cx="18" cy="-12" r="10" fill="#ffefa8"/><rect x="16" y="-30" width="4" height="10" fill="#ffb3b3"/><path d="M18 -32 q-3 -4 0 -7 q3 3 0 7" fill="#ffb02e"/></g></g>',
  envelope: () => '<g transform="translate(294 150) rotate(-8)"><rect x="0" y="0" width="56" height="36" rx="2" fill="#f1dc9c" stroke="#c9a85a"/><path d="M0 0 L28 20 L56 0" fill="none" stroke="#c9a85a"/><path d="M40 4 q10 -4 10 8 q0 12 -10 10" stroke="#d6a24a" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M40 4 v-12" stroke="#d6a24a" stroke-width="2.5"/></g>',
  room: () => '<g><rect x="0" y="0" width="400" height="225" fill="url(#indoorWall)"/><rect x="0" y="178" width="400" height="47" fill="#b5875a"/><g transform="translate(230 20)"><rect x="0" y="0" width="130" height="90" rx="4" fill="#fdf2dc" stroke="#8a6440" stroke-width="5"/><rect x="5" y="5" width="120" height="80" fill="#a9d6e4"/><rect x="5" y="55" width="120" height="30" fill="#5fa3a8"/><circle cx="96" cy="32" r="10" fill="#ffd27a"/><path d="M5 58 Q40 46 70 58 Q100 48 125 56 L125 62 L5 62Z" fill="#6a9a5a"/><path d="M65 5 V85 M5 45 H125" stroke="#8a6440" stroke-width="3"/></g>' +
    '<g transform="translate(30 34)"><rect x="0" y="40" width="90" height="6" fill="#8a6440"/><rect x="8" y="16" width="14" height="24" fill="#d1495b"/><rect x="24" y="10" width="12" height="30" fill="#2f7fbf"/><rect x="38" y="20" width="16" height="20" fill="#e9b44c"/><circle cx="72" cy="30" r="10" fill="#4f7a3a"/><rect x="66" y="34" width="12" height="6" fill="#b5483a"/></g></g>',
  manual: () => '<g transform="translate(120 128)"><rect x="0" y="40" width="200" height="10" fill="#8a6440"/><path d="M20 38 L100 30 L100 0 L20 6Z" fill="#fff" stroke="#bbb"/><path d="M100 30 L180 38 L180 6 L100 0Z" fill="#f8f8f8" stroke="#bbb"/><circle cx="60" cy="18" r="9" fill="none" stroke="#1f6f78" stroke-width="2"/><path d="M60 9 v-6 M69 18 h8" stroke="#1f6f78" stroke-width="2"/><g stroke="#999" stroke-width="1.5"><path d="M115 10 h50 M115 16 h45 M115 22 h52 M115 28 h40"/></g></g>',
  vito: () => VITO(90),
  hero: () => HERO(150),
  heroRod: () => HERO(130, { rod: [100, -35] }),
  bobby: () => BOBBY(250),
  bobbyLeft: () => BOBBY(120, { y: 215 }),
  niki: () => NIKI(250),
  keeper: () => KEEPER(240),
  hut: () => '<g><rect x="0" y="150" width="400" height="75" fill="#78a14a"/><rect x="0" y="150" width="400" height="5" fill="#5e8a3a"/></g>' +
    '<g transform="translate(30 70)"><rect x="0" y="40" width="130" height="80" fill="#8a6a48"/><g stroke="#6b4f34" stroke-width="2">' + Array.from({ length: 8 }, (_, i) => `<path d="M0 ${48 + i * 10} H130"/>`).join('') + '</g>' +
    '<path d="M-12 46 L65 2 L142 46Z" fill="#9aa3ab"/><path d="M-12 46 L65 2 L142 46" stroke="#6d757c" stroke-width="3" fill="none"/>' +
    '<rect x="20" y="62" width="30" height="26" fill="#ffd27a" stroke="#5a3d24" stroke-width="3"/><path d="M35 62 V88 M20 75 H50" stroke="#5a3d24" stroke-width="2"/>' +
    '<rect x="82" y="66" width="30" height="54" fill="#5a3d24"/><circle cx="106" cy="94" r="2" fill="#e9b44c"/>' +
    '<rect x="100" y="-6" width="12" height="26" fill="#6d757c"/><g class="anim-smoke" fill="#ddd" opacity=".6"><circle cx="106" cy="-14" r="6"/><circle cx="112" cy="-26" r="8"/><circle cx="104" cy="-40" r="9"/></g></g>' +
    '<g transform="translate(250 118)"><rect x="0" y="0" width="160" height="14" fill="#b9c2c9"/><path d="M0 0 H160" stroke="#8a96a3" stroke-width="3"/><g fill="#8a96a3">' + Array.from({ length: 8 }, (_, i) => `<rect x="${6 + i * 20}" y="-8" width="3" height="8"/>`).join('') + '</g><path d="M0 -8 H160" stroke="#8a96a3" stroke-width="1.5"/></g>',
  island: () => '<g><ellipse cx="300" cy="150" rx="90" ry="14" fill="#3c5a3a"/><g fill="#2e4a2c"><circle cx="270" cy="138" r="16"/><circle cx="295" cy="130" r="20"/><circle cx="322" cy="138" r="15"/></g><g class="anim-wave" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"><path d="M20 170 q15 -8 30 0 t30 0 t30 0"/><path d="M200 190 q15 -8 30 0 t30 0 t30 0"/><path d="M90 205 q15 -8 30 0 t30 0"/></g></g>',
  capsized: () => '<g class="anim-bob"><g transform="translate(190 170) rotate(-8)"><path d="M0 0 Q40 -22 80 0 Q40 10 0 0Z" fill="#c9875a"/><path d="M0 0 Q40 -22 80 0" stroke="#7a5428" stroke-width="3" fill="none"/></g>' +
    '<circle cx="214" cy="160" r="8" fill="#f0c4a0"/><path d="M206 157 Q214 146 222 157Z" fill="#d62828"/><path d="M204 166 q-10 -8 -6 -16 M224 166 q10 -8 6 -16" stroke="#2a9d8f" stroke-width="4" fill="none" stroke-linecap="round"/></g>' +
    '<g fill="#fff" opacity=".7"><circle cx="180" cy="170" r="2"/><circle cx="262" cy="166" r="2.5"/><circle cx="250" cy="176" r="1.5"/></g>',
  goliath: () => GOLIATH(300, { y: 200 }),
  inspector: () => INSPECTOR(250),
  stranger: () => person({ x: 300, y: 122, s: 0.34, coat: '#3f6b3a', pants: '#333', hair: '#ddd', beard: '#eee' }) + '<rect x="295" y="88" width="9" height="4" rx="1" fill="#222"/>',
  bench: () => '<g transform="translate(150 170)"><rect x="0" y="0" width="110" height="8" rx="2" fill="#8a6440"/><rect x="0" y="-22" width="110" height="7" rx="2" fill="#8a6440"/><rect x="8" y="8" width="6" height="32" fill="#5a3d24"/><rect x="96" y="8" width="6" height="32" fill="#5a3d24"/><rect x="60" y="-8" width="10" height="8" rx="2" fill="#c9ccd1"/></g>',
  badgeGlint: () => '<g transform="translate(212 212)"><circle r="9" fill="#e9b44c" stroke="#a8781e" stroke-width="2"/><path d="M-4 0 q4 -6 8 0 q-4 6 -8 0" fill="#1f6f78"/><path d="M14 -16 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z" fill="#fff6c4"/></g>',
  lights: () => '<g class="anim-flicker"><path d="M250 130 L210 175 L240 175Z" fill="#fff6c4" opacity=".25"/><path d="M290 128 L280 175 L310 175Z" fill="#fff6c4" opacity=".2"/><circle cx="250" cy="130" r="4" fill="#fff6c4"/><circle cx="290" cy="128" r="4" fill="#fff6c4"/></g>',
  net: () => {
    let s = '<g><rect x="96" y="120" width="5" height="70" fill="#5a3d24"/><rect x="300" y="124" width="5" height="66" fill="#5a3d24"/><g stroke="#d8d8c8" stroke-width=".8" opacity=".8">'
    for (let i = 0; i < 18; i++) s += `<path d="M${100 + i * 11.5} 128 L${100 + i * 11.5} 182"/>`
    for (let j = 0; j < 6; j++) s += `<path d="M100 ${128 + j * 11} Q200 ${140 + j * 11} 302 ${130 + j * 11}"/>`
    s += '</g>'
    ;[[140, 150], [190, 160], [240, 148], [270, 166]].forEach(([x, y], i) => { s += `<g transform="translate(${x} ${y}) rotate(${i % 2 ? 15 : -10})"><ellipse rx="14" ry="6" fill="#b4873a"/><path d="M12 0 L20 -6 L20 6Z" fill="#7a5428"/></g>` })
    return s + '</g>'
  },
  bottle: () => '<g transform="translate(200 190) rotate(-20)"><ellipse cx="0" cy="12" rx="30" ry="6" fill="#6b6b6b"/><rect x="-20" y="-10" width="44" height="20" rx="8" fill="#2e8b57" opacity=".85"/><rect x="22" y="-5" width="16" height="10" rx="2" fill="#2e8b57" opacity=".85"/><rect x="36" y="-5" width="6" height="10" rx="1" fill="#b5483a"/><rect x="-12" y="-6" width="28" height="12" rx="2" fill="#f1dc9c"/><path d="M-8 -2 h20 M-8 2 h14" stroke="#8a6440" stroke-width="1"/></g>',
  shopFront: () => '<g><rect x="0" y="160" width="400" height="65" fill="#c9b8a0"/><rect x="40" y="40" width="320" height="130" fill="#e9dcc4"/><rect x="40" y="30" width="320" height="26" fill="#1f6f78"/><g transform="translate(185 34)"><ellipse cx="15" cy="9" rx="13" ry="6" fill="#e9b44c"/><path d="M27 9 l8 -6 v12z" fill="#e9b44c"/></g><rect x="60" y="70" width="140" height="90" fill="#a9d6e4" stroke="#7a5a3a" stroke-width="4"/><rect x="230" y="70" width="50" height="90" fill="#7a5a3a"/><path d="M60 92 h140 M60 120 h140" stroke="#fff" stroke-opacity=".3"/></g>',
  poster: () => '<g transform="translate(78 78)"><rect x="0" y="0" width="70" height="72" fill="#fffaf0" stroke="#d1495b" stroke-width="2"/><rect x="0" y="0" width="70" height="20" fill="#d1495b"/><text x="35" y="15" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="13" fill="#fff">100h</text><g transform="translate(35 44)"><ellipse rx="20" ry="9" fill="#b4873a"/><path d="M18 0 l12 -8 v16z" fill="#7a5428"/><circle cx="-12" cy="-2" r="1.5" fill="#222"/></g><rect x="10" y="60" width="50" height="4" rx="2" fill="#1f6f78"/></g>',
  bucket: () => '<g transform="translate(300 180)"><path d="M0 0 L36 0 L31 34 L5 34Z" fill="#9aa3ab"/><ellipse cx="18" cy="0" rx="18" ry="5" fill="#6d757c"/><circle cx="18" cy="-12" r="2" fill="#ff6a2b"/><path d="M18 -12 Q-60 -90 -140 -50" stroke="#fff" stroke-dasharray="3 4" fill="none" opacity=".8"/></g>',
  campfire: () => '<g transform="translate(220 205)"><path d="M-22 6 L22 -2 M-22 -2 L22 6" stroke="#5a3d24" stroke-width="7" stroke-linecap="round"/><path class="anim-flame" d="M0 -36 Q16 -14 8 2 Q0 8 -8 2 Q-16 -14 0 -36Z" fill="#f29e4c"/><path d="M0 -22 Q8 -8 4 2 Q0 4 -4 2 Q-8 -8 0 -22Z" fill="#ffd27a"/><circle r="60" cy="-10" fill="#ffb02e" opacity=".08"/></g>',
  tent: () => '<g transform="translate(40 200)"><ellipse cx="60" cy="4" rx="70" ry="6" fill="#000" opacity=".2"/><path d="M0 0 Q20 -70 70 -72 Q118 -66 126 0Z" fill="#3c5a3a"/><path d="M40 0 Q50 -40 70 -44 Q90 -40 98 0Z" fill="#263c25"/><path d="M0 0 Q20 -70 70 -72 Q118 -66 126 0" stroke="#22331f" stroke-width="3" fill="none"/></g>',
  alarmRods: () => {
    let s = '<g transform="translate(250 205)"><path d="M-30 0 L30 0" stroke="#555" stroke-width="4"/><path d="M-26 0 L-30 -24 M26 0 L30 -24" stroke="#555" stroke-width="3"/>'
    ;[-18, 0, 18].forEach((dx, i) => {
      s += `<path d="M${dx - 20} 6 L${dx + 90} -80" stroke="#2a2a2a" stroke-width="3" stroke-linecap="round"/>`
      s += `<rect x="${dx + 2}" y="-26" width="12" height="8" rx="2" fill="#333"/><circle cx="${dx + 8}" cy="-22" r="2.2" fill="${['#ff3b3b', '#3bff7a', '#3bb4ff'][i]}"/>`
      s += `<circle cx="${dx - 8}" cy="-4" r="7" fill="#c9ccd1" stroke="#555"/>`
    })
    return s + '</g>'
  },
  flags: () => {
    let s = '<g class="anim-flags"><path d="M0 18 Q100 40 200 22 Q300 40 400 18" stroke="#555" fill="none"/>'
    const cols = ['#d1495b', '#e9b44c', '#1f6f78', '#f29e4c', '#2e8b57']
    for (let i = 0; i < 20; i++) {
      const x = 10 + i * 20
      const y = 22 + Math.sin((i / 19) * Math.PI * 2) * 7 + 6
      s += `<path d="M${x - 6} ${y - 4} L${x + 6} ${y - 4} L${x} ${y + 9}Z" fill="${cols[i % 5]}"/>`
    }
    return s + '</g>'
  },
  pegCards: () => {
    let s = '<g>'
    ;[[120, -8], [200, 0], [280, 8]].forEach(([x, r]) => {
      s += `<g transform="translate(${x} 160) rotate(${r})"><rect x="-30" y="-44" width="60" height="88" rx="7" fill="#1f6f78" stroke="#e9b44c" stroke-width="3"/><circle r="14" fill="none" stroke="#e9b44c" stroke-width="2"/><text y="6" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="18" fill="#e9b44c">?</text></g>`
    })
    return s + '</g>'
  },
  king: () => '<g><g class="anim-lurk" opacity=".55"><ellipse cx="300" cy="182" rx="80" ry="22" fill="#06121f"/><path d="M370 182 L404 160 L398 182 L404 204Z" fill="#06121f"/><path d="M270 162 Q300 140 330 160Z" fill="#06121f"/></g><g fill="none" stroke="#fff" stroke-opacity=".5"><ellipse cx="300" cy="160" rx="40" ry="6"/><ellipse cx="300" cy="160" rx="64" ry="10" stroke-opacity=".25"/></g><g class="anim-bubbles" fill="#fff" opacity=".7"><circle cx="286" cy="150" r="3"/><circle cx="300" cy="146" r="4"/><circle cx="314" cy="152" r="2.5"/><circle cx="296" cy="138" r="2"/></g></g>',
  kingMat: () => '<g><rect x="110" y="196" width="200" height="20" rx="10" fill="#2b5f6a"/><g transform="translate(210 190)"><ellipse cx="0" cy="0" rx="78" ry="28" fill="#9a7630"/><ellipse cx="0" cy="10" rx="62" ry="12" fill="#f3dc8e" opacity=".8"/><path d="M70 0 L104 -26 L96 0 L104 26Z" fill="#5b3d18"/><path d="M-20 -26 Q10 -50 36 -24Z" fill="#5b3d18"/><circle cx="-58" cy="-5" r="3.5" fill="#222"/><g fill="#e9c060" opacity=".85" stroke="#7a5a20"><ellipse cx="-20" cy="-6" rx="9" ry="7"/><ellipse cx="6" cy="-10" rx="11" ry="8"/><ellipse cx="32" cy="-4" rx="8" ry="6"/><ellipse cx="-4" cy="6" rx="7" ry="5"/></g><path d="M-8 -24 l5 -9 l5 7 l5 -9 l5 7 l5 -9 l3 13Z" fill="#ffd34d" stroke="#a8781e"/></g></g>',
  rain: () => {
    let s = '<g class="anim-rain" stroke="#cfe3ee" stroke-opacity=".55" stroke-width="1.4">'
    for (let i = 0; i < 60; i++) { const x = (i * 37) % 420; const y = (i * 53) % 220; s += `<path d="M${x} ${y} l-6 14"/>` }
    return s + '</g>'
  },
  lightning: () => '<g class="anim-lightning"><path d="M250 10 L232 60 L248 60 L226 118 L270 50 L252 50 L268 10Z" fill="#fff6a8" opacity=".9"/><rect width="400" height="225" fill="#fff" opacity=".07"/></g>',
  shop: () => '<g><rect x="0" y="0" width="400" height="225" fill="url(#indoorWall)"/><rect x="0" y="180" width="400" height="45" fill="#9a7048"/>' +
    [0, 1, 2].map(r => `<rect x="20" y="${40 + r * 44}" width="200" height="6" fill="#7a5638"/>` +
      Array.from({ length: 8 }, (_, i) => `<rect x="${26 + i * 24}" y="${40 + r * 44 - 22}" width="18" height="22" rx="3" fill="${['#d1495b', '#1f6f78', '#e9b44c', '#2e8b57', '#f29e4c', '#5a7bd1', '#8e5ad1', '#c9ccd1'][(i + r * 3) % 8]}"/>`).join('')).join('') +
    '<g stroke="#3b2a1a" stroke-width="3" stroke-linecap="round"><path d="M250 175 L262 20"/><path d="M266 175 L276 24"/><path d="M282 175 L290 18"/></g>' +
    person({ x: 330, y: 186, s: 0.85, top: '#5a7bd1', pants: '#333', hair: '#9a9a9a', skin: '#efc7a8' }) +
    '<rect x="230" y="140" width="170" height="50" fill="#8a6440"/><rect x="230" y="136" width="170" height="8" fill="#6b4a2e"/><rect x="300" y="122" width="22" height="14" rx="2" fill="#2f2f2f"/></g>',
  podium: () => '<g transform="translate(200 225)"><rect x="-40" y="-60" width="80" height="60" fill="#e9b44c"/><rect x="-120" y="-40" width="80" height="40" fill="#c9ccd1"/><rect x="40" y="-28" width="80" height="28" fill="#c9875a"/><g font-family="Nunito, sans-serif" font-weight="800" font-size="22" text-anchor="middle" fill="#fff"><text y="-26">1</text><text x="-80" y="-12">2</text><text x="80" y="-6">3</text></g></g>',
  trophy: () => '<g transform="translate(200 120)"><path d="M-22 -40 h44 v20 q0 24 -22 28 q-22 -4 -22 -28z" fill="#dfe4ea" stroke="#8a96a3" stroke-width="2"/><path d="M-22 -34 q-16 0 -14 12 q2 10 14 10 M22 -34 q16 0 14 12 q-2 10 -14 10" stroke="#8a96a3" stroke-width="3" fill="none"/><rect x="-5" y="8" width="10" height="16" fill="#c9ccd1"/><rect x="-18" y="24" width="36" height="8" rx="2" fill="#8a6440"/><g transform="translate(0 -24)"><ellipse rx="12" ry="5" fill="#f2f4f7"/><path d="M10 0 l7 -5 v10z" fill="#f2f4f7"/></g><g fill="#fff6c4"><path d="M-40 -50 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/><path d="M38 -30 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z"/></g></g>',
  scaleStand: () => '<g transform="translate(110 206)"><path d="M-30 0 L0 -100 L30 0 M0 -100 L0 0" stroke="#5a3d24" stroke-width="4" fill="none"/><rect x="-8" y="-92" width="16" height="22" rx="3" fill="#e9b44c"/><path d="M0 -70 L0 -58" stroke="#333" stroke-width="2"/><path d="M-22 -58 Q0 -30 22 -58Z" fill="#2b5f6a"/></g>'
}

const TIME_SUN = {
  dawn: { sunX: 300, sunY: 120, sunR: 18, sunC: '#ffb36b' },
  day: { sunX: 330, sunY: 40, sunR: 16, sunC: '#fff2b0' },
  dusk: { sunX: 90, sunY: 124, sunR: 22, sunC: '#ff7a4a' },
  storm: null,
  night: null,
  indoor: null
}

export function buildScene (art = {}) {
  const id = `sc${++counter}`
  const time = SKIES[art.time] ? art.time : 'day'
  const c = SKIES[time]
  const parts = art.parts || []
  const land = parts.some(p => LAND_PARTS.includes(p))
  const boatScene = parts.includes('boatWater') && !parts.includes('hero')

  let s = `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" role="img">`
  s += '<defs>'
  s += `<linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[0]}"/><stop offset=".6" stop-color="${c.sky[1]}"/><stop offset="1" stop-color="${c.sky[2]}"/></linearGradient>`
  s += `<linearGradient id="${id}water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.water[0]}"/><stop offset="1" stop-color="${c.water[1]}"/></linearGradient>`
  s += '<linearGradient id="indoorWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e7cc"/><stop offset="1" stop-color="#e8cc9c"/></linearGradient>'
  s += '</defs>'
  s += `<rect width="400" height="225" fill="url(#${id}sky)"/>`

  if (time !== 'indoor') {
    const sun = TIME_SUN[time]
    if (sun && !parts.includes('moon')) s += P.sun(sun)
    if (time === 'storm') s += '<g fill="#3a4650" opacity=".8"><ellipse cx="90" cy="40" rx="90" ry="26"/><ellipse cx="280" cy="30" rx="120" ry="30"/><ellipse cx="200" cy="60" rx="150" ry="22" fill="#2c363e"/></g>'
    if (time === 'day') s += '<g class="anim-cloud" fill="#fff" opacity=".85"><ellipse cx="80" cy="40" rx="30" ry="9"/><ellipse cx="100" cy="34" rx="20" ry="9"/><ellipse cx="220" cy="60" rx="26" ry="7"/></g>'
    if (!land) {
      // far hills
      s += `<path d="M0 120 Q60 84 120 108 Q170 80 230 104 Q300 76 400 106 L400 130 L0 130Z" fill="${c.hill}"/>`
      s += `<path d="M0 126 Q80 104 160 120 Q250 98 400 118 L400 132 L0 132Z" fill="${c.hill2}"/>`
      // water
      s += `<rect x="0" y="128" width="400" height="97" fill="url(#${id}water)"/>`
      // reflections
      s += '<g class="anim-shimmer" stroke="#fff" stroke-opacity=".18" stroke-linecap="round">'
      for (let i = 0; i < 9; i++) s += `<path d="M${20 + i * 44} ${140 + (i % 4) * 14} h${18 + (i % 3) * 10}"/>`
      s += '</g>'
      if (TIME_SUN[time] && time !== 'day') s += `<rect x="${TIME_SUN[time].sunX - 14}" y="130" width="28" height="60" fill="${TIME_SUN[time].sunC}" opacity=".18"/>`
      if (parts.includes('moon')) s += '<rect x="308" y="132" width="24" height="70" fill="#f6f1d5" opacity=".08"/>'
    }
  }

  // stars & moon behind
  ;['stars', 'moon', 'farBank', 'mist'].forEach(k => { if (parts.includes(k)) s += P[k](c) })

  // foreground bank for outdoor scenes with characters
  const hasFigures = parts.some(p => ['hero', 'heroRod', 'vito', 'bobby', 'inspector', 'goliath', 'tent', 'alarmRods', 'bench', 'bigFish', 'kingMat', 'campfire', 'scaleStand', 'bottle', 'podium'].includes(p))
  if (time !== 'indoor' && !land && hasFigures && !boatScene) {
    s += `<path d="M0 190 Q120 176 240 186 Q330 192 400 182 L400 225 L0 225Z" fill="${c.bank}"/>`
    s += `<path d="M0 205 Q140 194 280 204 Q350 208 400 200 L400 225 L0 225Z" fill="${c.bank2}"/>`
  }

  parts.forEach(k => {
    if (['stars', 'moon', 'farBank', 'mist'].includes(k)) return
    if (P[k]) s += P[k](c)
  })

  if (time === 'night') s += '<rect width="400" height="225" fill="#061024" opacity=".18"/>'
  if (time === 'dusk') s += '<rect width="400" height="225" fill="#ff6a3d" opacity=".06"/>'
  s += '</svg>'
  return s
}
