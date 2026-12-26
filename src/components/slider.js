// The motion of the product slider. x is where the row stands, in cards, and every card is placed from it.
// Cards are laid out once, at their open size, and never again. The white of a card is four plates of the closed size, one in each
// corner, that slide apart as it opens; its picture is seen through two frames that move against each other. So a frame is nothing but
// a few pieces moving, with no layout and no redrawing. The row follows the hand 1:1.
const STIFF = 150, DAMP = 22, GAP = 16, NONE = 'hidden'
const wrap = (d, n) => ((((d + n / 2) % n) + n) % n) - n / 2

export default function slider(rail, { quiet, onMove, onRest, onPick }) {
  const track = rail.querySelector('.track'), gauge = track.querySelector('.gauge'), shade = track.querySelector('.shade')
  const cards = [...track.querySelectorAll('article')].map((el) => ({ el, plates: [...el.querySelectorAll('.plate')], skin: el.querySelector('.skin'), frame: el.querySelector('.media'), pane: el.querySelector('.pane'), reel: el.querySelector('.reel'), more: el.querySelector('.more-info'), info: el.querySelector('.info') }))
  const n = cards.length, section = rail.closest('section')
  let on = 0, card = 0, room = 0, near = 1, far = 1, x = 0, v = 0, goal = 0, raf = 0, last = 0, hand = null, moving = false, flying = false, clear = 0

  const measure = () => {
    on = cards[0].el.offsetWidth; card = gauge.offsetWidth; room = rail.clientWidth / 2 + 40
    near = (on + card) / 2 + GAP; far = card + GAP
    for (const c of cards) { c.tall = c.skin.offsetHeight; c.low = c.more.offsetTop + parseFloat(getComputedStyle(c.info).paddingBottom); for (const p of c.plates) p.style.height = `${c.low}px` }
  }
  const at = (el, px, py = 0) => { el.style.transform = `translate3d(${px}px,${py}px,0)` }
  // The row is in full flight: the words beside it wait for this to end, then come in.
  const fly = (on) => { if (on !== flying) { flying = on; section.classList.toggle('flying', on) } }
  const place = () => {
    const tidy = moving ? (p) => p : Math.round
    cards.forEach((c, i) => {
      const d = wrap(i - x, n), a = Math.abs(d), open = Math.max(0, 1 - a)
      const mid = Math.sign(d) * (Math.min(a, 1) * near + Math.max(a - 1, 0) * far), w = card + (on - card) * open
      const out = Math.abs(mid) - w / 2 > room
      if (out !== c.out) { c.out = out; c.el.style.visibility = out ? NONE : '' }
      if (out) return
      const right = on - w, below = (c.tall - c.low) * (1 - open), left = mid - w / 2
      at(c.el, tidy(left), tidy(below))
      if (open > 0.5 || (a === 0.5 && d > 0)) { shade.style.opacity = open * 2 - 1; shade.style.transform = `translate3d(${left}px,0,0) scale(${w / on},${(c.tall - below) / 600})` }
      if (open === c.open && c.fit === on) return
      c.open = open; c.fit = on
      const px = w - card, py = c.tall - below - c.low
      at(c.plates[1], px); at(c.plates[2], 0, py); at(c.plates[3], px, py)
      at(c.frame, -right); at(c.pane, right); at(c.reel, -right / 2)
      c.more.style.opacity = Math.max(0, (open - 0.84) / 0.16)
    })
  }
  const start = () => { if (!moving) { moving = true; section.classList.add('sliding'); onMove() } if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }
  const settle = () => { x = goal; v = 0; moving = false; raf = 0; fly(false); section.classList.remove('sliding'); place(); onRest() }
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0, now - last) / 1000); last = now
    if (hand?.on) { x = hand.from + hand.by; place(); raf = requestAnimationFrame(frame); return }
    // Small fixed steps, so the spring is the same spring at any frame rate.
    for (let t = dt; t > 0; t -= 1 / 240) { const h = Math.min(t, 1 / 240); v += ((goal - x) * STIFF - v * DAMP) * h; x += v * h }
    if (Math.abs(goal - x) < 0.0008 && Math.abs(v) < 0.02) return settle()
    fly(Math.abs(goal - x) > 0.12)
    place(); raf = requestAnimationFrame(frame)
  }
  const to = (p) => { if (p === goal && !moving) return; goal = p; if (!quiet) fly(true); if (quiet) { if (!moving) { moving = true; onMove() } cancelAnimationFrame(raf); settle() } else start() }
  // The hand lets go: the row flies on a little and the nearest card takes the middle.
  const release = () => {
    const h = hand; hand = null
    if (!h?.on) return
    rail.classList.remove('held')
    const old = h.marks.find((m) => performance.now() - m[0] < 90), end = h.marks.at(-1), dt = old && end[0] - old[0]
    v = dt > 8 && performance.now() - end[0] < 60 ? Math.max(-9, Math.min(9, ((end[1] - old[1]) / dt) * 1000)) : 0
    let p = Math.round(x + v * 0.16)
    if (p === h.base && Math.abs(h.by) * near > 50) p += Math.sign(h.by)
    p = Math.max(h.base - 2, Math.min(h.base + 2, p))
    goal = p; if (quiet) { cancelAnimationFrame(raf); settle() } else start()
    onPick(p)
  }
  const follow = (by) => { hand.by = by; hand.marks.push([performance.now(), hand.from + by]); if (hand.marks.length > 12) hand.marks.shift() }

  const down = (e) => { rail.dragged = false; if (e.button || hand) return; hand = { id: e.pointerId, at: e.clientX, by: 0, from: x, base: goal, marks: [] } }
  const move = (e) => {
    if (!hand || e.pointerId !== hand.id) return
    const px = hand.at - e.clientX
    if (!hand.on) {
      if (Math.abs(px) < 6) return
      hand.on = true; hand.at = e.clientX; hand.from = x; rail.dragged = true
      rail.setPointerCapture(e.pointerId); rail.classList.add('held'); follow(0); start(); return
    }
    follow(px / near)
  }
  const up = (e) => { if (hand && e.pointerId === hand.id) release() }
  // A sideways swipe on a trackpad moves the row like a hand does, and lets go when the fingers stop.
  let idle = 0, spent = 0
  const wheel = (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
    e.preventDefault()
    const now = e.timeStamp, tail = now - spent < 160
    if (!hand && (tail || Math.abs(e.deltaX) < 3)) { if (tail) spent = now; return }
    if (!hand) { hand = { id: 'wheel', on: true, by: 0, from: x, base: goal, marks: [] }; start() }
    if (hand.id !== 'wheel') return
    follow(Math.max(-1.1, Math.min(1.1, hand.by + (e.deltaMode ? e.deltaX * 30 : e.deltaX) / near)))
    clearTimeout(idle)
    const done = () => { clearTimeout(idle); spent = performance.now(); release() }
    if (Math.abs(hand.by) >= 0.9) done(); else idle = setTimeout(done, 90)
  }
  rail.addEventListener('pointerdown', down); rail.addEventListener('pointermove', move); rail.addEventListener('pointerup', up); rail.addEventListener('pointercancel', up); rail.addEventListener('wheel', wheel, { passive: false })
  const size = new ResizeObserver(() => { cancelAnimationFrame(clear); clear = requestAnimationFrame(() => { measure(); for (const c of cards) c.fit = 0; place() }) })
  size.observe(rail); for (const c of cards) size.observe(c.skin)
  measure(); place()
  return { to, stop() { cancelAnimationFrame(raf); cancelAnimationFrame(clear); clearTimeout(idle); size.disconnect(); for (const [k, f] of [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['wheel', wheel]]) rail.removeEventListener(k, f) } }
}
