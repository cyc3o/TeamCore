import { flushSync } from 'react-dom'
import { still } from '../../components/useSeen.js'

const ease = { duration: 460, easing: 'cubic-bezier(.22,.8,.2,1)' }
const TUCK = 20 // how far an answer reaches up behind its question
const moving = new WeakMap()

// Makes a change in one go, then lets everything on screen glide from where it was to where it now is.
export function glide(change) {
  if (still()) { change(); return }
  const all = [...document.querySelectorAll('.fq-side,.fq-head,.fq-row,.fq-none,.fq-page ~ *,.cta-band,footer')]
  const was = all.map((el) => el.getBoundingClientRect())
  change()
  all.forEach((el) => moving.get(el)?.cancel())
  const now = all.map((el) => el.getBoundingClientRect())
  all.forEach((el, i) => {
    const [from, to, H] = [was[i], now[i], innerHeight]
    if (!to.height || to.top > H && from.top > H || to.bottom < 0 && from.bottom < 0) return
    if (!from.height) { moving.set(el, el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], ease)); return }
    const d = Math.max(-H, Math.min(H, from.top - to.top))
    if (Math.abs(d) > 0.5) moving.set(el, el.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], ease))
  })
}

// Opens or shuts one answer: it slides out from behind its question while the rows below make room.
export function slide(row, opening, set) {
  if (still()) { set(); return }
  const drawer = row.querySelector('.fq-drawer')
  const pane = drawer.firstChild
  const shown = () => Math.max(0, pane.getBoundingClientRect().bottom - row.firstChild.getBoundingClientRect().bottom)
  const before = drawer.hasAttribute('hidden') ? 0 : shown()
  glide(() => {
    flushSync(set)
    drawer.removeAttribute('hidden')
    const h = drawer.offsetHeight - TUCK
    // A shutting answer takes no room any more, but stays visible until it is back behind its question.
    if (!opening) drawer.style.marginBottom = `${-h}px`
    const m = pane.animate([{ transform: `translateY(${before - h}px)` }, { transform: opening ? 'none' : `translateY(${-h}px)` }], { ...ease, fill: opening ? 'none' : 'forwards' })
    if (!opening) m.onfinish = () => { drawer.setAttribute('hidden', 'until-found'); drawer.style.marginBottom = ''; m.cancel() }
  })
}
