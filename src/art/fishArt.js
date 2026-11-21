// Parametric fish illustration – returns a full <svg> string (viewBox 0 0 260 140)
let n = 0

export function fishSvg (p = {}, { silhouette = false } = {}) {
  const id = `f${++n}`
  const len = p.len || 1
  const cx = 116
  const cy = 72
  const a = Math.min(62 * len, 96)
  const b = a * (p.depth || 0.45) * 1.05
  const tailL = 30 * Math.sqrt(len)
  const fin = silhouette ? '#1b2a33' : (p.fin || '#7a5428')

  const body = p.pike
    ? `M${cx - a - 8} ${cy + 2} Q${cx - a + 6} ${cy - b * 0.9} ${cx - a * 0.1} ${cy - b * 0.95} Q${cx + a * 0.6} ${cy - b * 0.9} ${cx + a} ${cy - b * 0.25} L${cx + a} ${cy + b * 0.25} Q${cx + a * 0.6} ${cy + b * 0.95} ${cx - a * 0.1} ${cy + b * 0.95} Q${cx - a + 6} ${cy + b * 0.9} ${cx - a - 8} ${cy + 2}Z`
    : `M${cx - a} ${cy} C${cx - a} ${cy - b * 1.0} ${cx - a * 0.2} ${cy - b * 1.18} ${cx + a * 0.45} ${cy - b * 0.75} Q${cx + a * 0.85} ${cy - b * 0.4} ${cx + a} ${cy - b * 0.17} L${cx + a} ${cy + b * 0.17} Q${cx + a * 0.85} ${cy + b * 0.4} ${cx + a * 0.45} ${cy + b * 0.72} C${cx - a * 0.2} ${cy + b * 1.08} ${cx - a} ${cy + b * 0.92} ${cx - a} ${cy}Z`

  const tail = p.catfish
    ? `M${cx + a - 6} ${cy - b * 0.2} Q${cx + a + tailL * 1.2} ${cy - b * 0.5} ${cx + a + tailL} ${cy} Q${cx + a + tailL * 1.2} ${cy + b * 0.6} ${cx + a - 6} ${cy + b * 0.2}Z`
    : `M${cx + a - 5} ${cy - b * 0.17} L${cx + a + tailL} ${cy - b * 0.95} Q${cx + a + tailL * 0.55} ${cy} ${cx + a + tailL} ${cy + b * 0.95} L${cx + a - 5} ${cy + b * 0.17}Z`

  let s = `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg" role="img">`
  s += `<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${silhouette ? '#22343f' : p.top}"/><stop offset=".55" stop-color="${silhouette ? '#1b2a33' : p.mid}"/><stop offset="1" stop-color="${silhouette ? '#16232b' : p.belly}"/></linearGradient><clipPath id="${id}c"><path d="${body}"/></clipPath></defs>`

  // fins behind body
  if (p.catfish) {
    s += `<path d="M${cx - a * 0.1} ${cy + b * 0.8} Q${cx + a * 0.5} ${cy + b * 1.3} ${cx + a} ${cy + b * 0.3} L${cx + a * 0.9} ${cy + b * 0.2}Z" fill="${fin}"/>`
    s += `<path d="M${cx - a * 0.35} ${cy - b * 0.9} l10 -10 l6 8Z" fill="${fin}"/>`
  } else if (p.spiky) {
    for (let i = 0; i < 6; i++) {
      const x = cx - a * 0.35 + i * a * 0.08
      s += `<path d="M${x} ${cy - b * 0.95} L${x + 3} ${cy - b * 1.55 + i * 2} L${x + a * 0.08} ${cy - b * 0.9}Z" fill="${fin}"/>`
    }
    s += `<path d="M${cx + a * 0.18} ${cy - b * 0.85} Q${cx + a * 0.35} ${cy - b * 1.45} ${cx + a * 0.5} ${cy - b * 0.72}Z" fill="${fin}"/>`
  } else if (p.pike) {
    s += `<path d="M${cx + a * 0.45} ${cy - b * 0.8} Q${cx + a * 0.65} ${cy - b * 1.6} ${cx + a * 0.85} ${cy - b * 0.45}Z" fill="${fin}"/>`
    s += `<path d="M${cx + a * 0.45} ${cy + b * 0.8} Q${cx + a * 0.65} ${cy + b * 1.5} ${cx + a * 0.85} ${cy + b * 0.45}Z" fill="${fin}"/>`
  } else {
    // long carp-like dorsal or short dorsal
    const long = p.barbels
    const x1 = long ? cx - a * 0.25 : cx - a * 0.05
    const x2 = long ? cx + a * 0.55 : cx + a * 0.35
    s += `<path d="M${x1} ${cy - b * 1.02} L${x1 + 6} ${cy - b * 1.65} Q${(x1 + x2) / 2} ${cy - b * 1.35} ${x2} ${cy - b * 0.72}Z" fill="${fin}"/>`
  }
  if (!p.catfish) s += `<path d="M${cx + a * 0.35} ${cy + b * 0.78} L${cx + a * 0.45} ${cy + b * 1.35} L${cx + a * 0.62} ${cy + b * 0.62}Z" fill="${fin}"/>`
  s += `<path d="M${cx - a * 0.05} ${cy + b * 0.95} L${cx + a * 0.04} ${cy + b * 1.45} L${cx + a * 0.16} ${cy + b * 0.92}Z" fill="${fin}"/>`

  s += `<path d="${tail}" fill="${fin}"/>`
  s += `<path d="${body}" fill="url(#${id}g)"/>`

  if (!silhouette) {
    s += `<g clip-path="url(#${id}c)">`
    if (p.pattern === 'scales') {
      for (let row = -3; row <= 3; row++) {
        for (let col = 0; col < 14; col++) {
          const x = cx - a * 0.55 + col * (a * 0.12) + (row % 2 ? a * 0.06 : 0)
          const y = cy + row * b * 0.26
          s += `<path d="M${x - 5} ${y} Q${x} ${y + 7} ${x + 5} ${y}" stroke="#000" stroke-opacity=".13" fill="none" stroke-width="1.2"/>`
        }
      }
    }
    if (p.pattern === 'mirror') {
      const sc = [[-0.3, -0.55, 9], [-0.05, -0.68, 11], [0.22, -0.6, 8], [0.45, -0.4, 7], [-0.15, 0.05, 8], [0.12, 0.0, 10], [0.38, 0.05, 7], [-0.42, 0.0, 6]]
      sc.forEach(([dx, dy, r]) => { s += `<ellipse cx="${cx + dx * a}" cy="${cy + dy * b}" rx="${r * len * 0.9}" ry="${r * len * 0.7}" fill="#f6d77a" fill-opacity=".55" stroke="#5b3d18" stroke-opacity=".5"/>` })
    }
    if (p.pattern === 'stripes') {
      for (let i = 0; i < 6; i++) s += `<path d="M${cx - a * 0.4 + i * a * 0.22} ${cy - b * 1.1} q${-4} ${b} ${2} ${b * 1.5}" stroke="#1f2a18" stroke-opacity=".45" stroke-width="${a * 0.07}" fill="none" stroke-linecap="round"/>`
    }
    if (p.pattern === 'spots') {
      for (let i = 0; i < 22; i++) s += `<ellipse cx="${cx - a * 0.6 + (i * 37) % (a * 1.5)}" cy="${cy - b * 0.6 + (i * 13) % (b * 1.2)}" rx="4" ry="2.4" fill="#f1edc0" opacity=".55"/>`
    }
    if (p.pattern === 'mottled') {
      for (let i = 0; i < 16; i++) s += `<ellipse cx="${cx - a * 0.7 + (i * 29) % (a * 1.6)}" cy="${cy - b * 0.7 + (i * 17) % (b * 1.0)}" rx="7" ry="4" fill="#111" opacity=".25"/>`
    }
    s += `<path d="M${cx - a * 0.68} ${cy - b * 0.15} Q${cx} ${cy - b * 0.05} ${cx + a} ${cy}" stroke="#000" stroke-opacity=".2" fill="none" stroke-width="1.2"/>`
    s += `<ellipse cx="${cx - a * 0.1}" cy="${cy - b * 0.55}" rx="${a * 0.6}" ry="${b * 0.18}" fill="#fff" opacity=".12"/>`
    s += '</g>'
    // gill line
    s += `<path d="M${cx - a * 0.58} ${cy - b * 0.7} Q${cx - a * 0.48} ${cy} ${cx - a * 0.58} ${cy + b * 0.7}" stroke="#000" stroke-opacity=".25" fill="none" stroke-width="1.6"/>`
    // pectoral fin
    s += `<path d="M${cx - a * 0.5} ${cy + b * 0.25} L${cx - a * 0.25} ${cy + b * 0.55} L${cx - a * 0.42} ${cy + b * 0.12}Z" fill="${fin}" opacity=".9"/>`
  }
  // eye & mouth
  const ex = cx - a * (p.pike ? 0.78 : 0.74)
  const ey = cy - b * (p.catfish ? 0.2 : 0.28)
  const er = p.catfish ? 3 : Math.max(4, 5.2 * Math.min(len, 1.2))
  s += `<circle cx="${ex}" cy="${ey}" r="${er}" fill="${silhouette ? '#0d161c' : (p.eye || '#e0b040')}"/><circle cx="${ex - 0.8}" cy="${ey}" r="${er * 0.55}" fill="#111"/>`
  if (!silhouette) s += `<circle cx="${ex - 1.8}" cy="${ey - 1.6}" r="${er * 0.25}" fill="#fff"/>`
  s += `<path d="M${cx - a + 1} ${cy + 3} q5 3 9 1" stroke="#000" stroke-opacity=".4" fill="none" stroke-width="1.4"/>`
  if (p.barbels) s += `<path d="M${cx - a + 3} ${cy + 5} q-6 8 -10 7 M${cx - a + 6} ${cy + 6} q-2 9 -7 11" stroke="${fin}" stroke-width="2" fill="none" stroke-linecap="round"/>`
  if (p.catfish) s += `<path d="M${cx - a + 2} ${cy - 2} q-30 -6 -30 22 M${cx - a + 2} ${cy + 2} q-24 4 -18 30 M${cx - a + 6} ${cy + 6} q-8 10 -4 16" stroke="${silhouette ? '#1b2a33' : '#2b2d28'}" stroke-width="2" fill="none" stroke-linecap="round"/>`
  if (p.crown && !silhouette) {
    const kx = cx - a * 0.12
    const ky = cy - b * 1.0
    s += `<path d="M${kx - 14} ${ky + 4} l4 -14 l6 8 l4 -12 l4 12 l6 -8 l4 14Z" fill="#ffd34d" stroke="#a8781e" stroke-width="1.5"/>`
    s += `<circle cx="${kx}" cy="${ky - 4}" r="26" fill="#ffd34d" opacity=".12"/>`
  }
  if (silhouette) s += `<text x="${cx}" y="${cy + 8}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="26" fill="#6fb7b0" opacity=".9">?</text>`
  s += '</svg>'
  return s
}
