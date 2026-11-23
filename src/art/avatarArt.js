// Profile avatars – small SVG portraits
export const AVATARS = {
  a1: { bg: '#1f6f78', top: '#ef7f3b', skin: '#f1c7a0', hair: '#5a3620', cap: '#1f6f78', capBg: '#e9b44c' },
  a2: { bg: '#d1495b', top: '#2a9d8f', skin: '#f0c4a0', hair: '#3b2314', cap: '#d62828', ponytail: true },
  a3: { bg: '#2f7fbf', top: '#f2c94c', skin: '#c98d68', hair: '#1d140c', cap: null, curls: true },
  a4: { bg: '#7a5a3a', top: '#7a5a3a', skin: '#e8b48f', hair: '#ddd', flat: '#6b6b6b', moustache: true },
  a5: { bg: '#3f6b3a', top: '#3f6b3a', skin: '#efc7a8', hair: '#f2f2f2', beard: '#f4f4f4' },
  a6: { bg: '#8e5ad1', top: '#e85d75', skin: '#8d5a3b', hair: '#140c06', beanie: '#e9b44c' },
  a7: { bg: '#e9b44c', top: '#264653', skin: '#f5d0b0', hair: '#c98f2a', cap: '#264653', ponytail: true },
  a8: { bg: '#0b2a3a', top: '#5b6b4a', skin: '#e3b08c', hair: '#ccc', beanie: '#8a3a2a', beard: '#e8e8e8' }
}
export const AVATAR_IDS = Object.keys(AVATARS)

export function avatarSvg (id = 'a1') {
  const a = AVATARS[id] || AVATARS.a1
  let s = '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">'
  s += `<circle cx="32" cy="32" r="32" fill="${a.bg}"/>`
  s += `<path d="M10 64 Q12 44 32 44 Q52 44 54 64Z" fill="${a.top}"/>`
  s += `<rect x="28" y="38" width="8" height="8" fill="${a.skin}"/>`
  if (a.ponytail) s += `<path d="M44 22 q10 4 8 20 q-2 6 -6 2" stroke="${a.hair}" stroke-width="6" fill="none" stroke-linecap="round"/>`
  s += `<circle cx="32" cy="28" r="13" fill="${a.skin}"/>`
  s += a.curls
    ? `<g fill="${a.hair}"><circle cx="22" cy="20" r="6"/><circle cx="30" cy="16" r="7"/><circle cx="39" cy="17" r="6"/><circle cx="44" cy="23" r="5"/><circle cx="20" cy="26" r="4"/></g>`
    : `<path d="M19 26 Q20 13 32 13 Q44 13 45 26 Q40 20 32 20 Q24 20 19 26Z" fill="${a.hair}"/>`
  s += '<circle cx="27" cy="28" r="1.6" fill="#222"/><circle cx="37" cy="28" r="1.6" fill="#222"/>'
  if (a.beard) s += `<path d="M20 30 Q21 44 32 45 Q43 44 44 30 Q38 37 32 36 Q26 37 20 30Z" fill="${a.beard}"/>`
  else if (a.moustache) s += '<path d="M26 34 q6 3 12 0" stroke="#eee" stroke-width="3.4" stroke-linecap="round" fill="none"/>'
  else s += '<path d="M28 34 q4 3 8 0" stroke="#7a4a35" stroke-width="1.6" stroke-linecap="round" fill="none"/>'
  if (a.cap) s += `<path d="M18 24 Q19 11 32 11 Q45 11 46 24Z" fill="${a.cap}"/><path d="M40 22 L54 23 Q50 27 40 25Z" fill="${a.cap}"/>` + (a.capBg ? `<circle cx="32" cy="17" r="3" fill="${a.capBg}"/>` : '')
  if (a.flat) s += `<path d="M17 24 Q19 10 33 11 Q47 12 48 23 L51 25 Q33 27 17 24Z" fill="${a.flat}"/>`
  if (a.beanie) s += `<path d="M18 25 Q18 9 32 9 Q46 9 46 25Z" fill="${a.beanie}"/><rect x="17" y="22" width="30" height="5" rx="2.5" fill="#000" opacity=".15"/>`
  s += '</svg>'
  return s
}
