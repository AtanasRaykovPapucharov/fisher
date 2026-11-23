// Lightweight visual effects (no dependencies)

const COLORS = ['#e9b44c', '#f29e4c', '#2e8b57', '#2f7fbf', '#e85d75', '#ffffff', '#6fb7b0']

/** Burst of confetti from the top of the screen. Skipped when motion is reduced. */
export function confetti (count = 90) {
  if (typeof document === 'undefined') return
  if (document.body.classList.contains('motion-off')) return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

  const layer = document.createElement('div')
  layer.className = 'fx-confetti'
  layer.setAttribute('aria-hidden', 'true')
  const frag = document.createDocumentFragment()
  for (let i = 0; i < count; i++) {
    const p = document.createElement('i')
    const size = 6 + Math.random() * 7
    p.style.cssText = [
      `left:${Math.random() * 100}%`,
      `width:${size}px`,
      `height:${size * (Math.random() > 0.5 ? 0.45 : 1)}px`,
      `background:${COLORS[i % COLORS.length]}`,
      `border-radius:${Math.random() > 0.6 ? '50%' : '2px'}`,
      `--dx:${(Math.random() - 0.5) * 240}px`,
      `--rot:${(Math.random() - 0.5) * 1080}deg`,
      `animation-duration:${1.6 + Math.random() * 1.4}s`,
      `animation-delay:${Math.random() * 0.35}s`
    ].join(';')
    frag.appendChild(p)
  }
  layer.appendChild(frag)
  document.body.appendChild(layer)
  setTimeout(() => layer.remove(), 3600)
}

/** Expanding ring at a screen position (used for taps on choices). */
export function ripple (x, y) {
  if (document.body.classList.contains('motion-off')) return
  const r = document.createElement('span')
  r.className = 'fx-ripple'
  r.style.left = `${x}px`
  r.style.top = `${y}px`
  document.body.appendChild(r)
  setTimeout(() => r.remove(), 700)
}
