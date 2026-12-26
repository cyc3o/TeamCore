// How things move in the chat: everything is a real place on the screen travelling to another one.
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
let curve
export function spring(el, frames, duration = 520) {
  curve ||= getComputedStyle(document.documentElement).getPropertyValue('--spring').trim()
  try { return el.animate(frames, { duration, easing: curve }) } catch { return el.animate(frames, { duration, easing: 'cubic-bezier(.2,.9,.3,1)' }) }
}
// Where a line of text sits right now, so the bubble can start from there.
export const placeOf = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return { x: r.left + parseFloat(s.paddingLeft), y: r.top + r.height / 2 } }

// Day and night spread out as a circle from the button. The new light is a copy of the panel, opened over the old one.
export function reveal(panel, spot, flip) {
  if (still()) return flip()
  if (panel.parentNode.querySelector('.ghost')) return
  const g = panel.cloneNode(true), box = panel.getBoundingClientRect(), s = spot.getBoundingClientRect(), x = s.left + s.width / 2 - box.left, y = s.top + s.height / 2 - box.top
  g.classList.add('ghost'); g.classList.toggle('night-on'); g.inert = true; g.setAttribute('aria-hidden', 'true')
  panel.parentNode.append(g); g.querySelector('.ch-log').scrollTop = panel.querySelector('.ch-log').scrollTop
  const far = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y))
  g.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${far}px at ${x}px ${y}px)` }], { duration: 640, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' }).onfinish = () => { flip(); setTimeout(() => g.remove(), 420) }
}
