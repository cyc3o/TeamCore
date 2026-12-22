import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { still } from './useSeen.js'

// Looping slider engine: cards (article[data-k]) stay under the finger while dragged, then spring to the nearest one.
// Each card gets --d, its distance from the middle in cards, and --far, the same as 0..1; CSS decides where that puts it.
export default function useLoopSlider({ gap = 24, reach = 2.4, stay = 6000, onTime }) {
  const [pos, setPos] = useState(0)
  const [seen, setSeen] = useState(false)
  const [held, setHeld] = useState(false)
  const rail = useRef(null)
  const sim = useRef({ x: 0, v: 0, to: 0, raf: 0, last: 0, drag: null, wheel: 0 })

  // x is the position in cards; every card is placed from its distance to it.
  const draw = () => {
    const { x } = sim.current
    for (const el of rail.current.querySelectorAll('article')) {
      const d = el.dataset.k - x
      const far = Math.min(1, Math.abs(d))
      el.style.setProperty('--d', d.toFixed(4))
      el.style.setProperty('--far', far.toFixed(4))
      el.style.visibility = Math.abs(d) > reach ? 'hidden' : ''
    }
  }
  const frame = (now) => {
    const s = sim.current
    let left = Math.min(0.05, (now - s.last) / 1000 || 0.016)
    s.last = now
    while (left > 0) {
      const dt = Math.min(0.008, left)
      left -= dt
      s.v += ((s.to - s.x) * 150 - s.v * 21) * dt
      s.x += s.v * dt
    }
    const done = Math.abs(s.to - s.x) < 0.0005 && Math.abs(s.v) < 0.005
    if (done) { s.x = s.to; s.v = 0 }
    draw()
    s.raf = done ? 0 : requestAnimationFrame(frame)
  }
  const settle = (to) => {
    const s = sim.current
    s.to = to
    setPos(to)
    if (still()) { s.x = to; s.v = 0; draw(); return }
    if (!s.raf) { s.last = performance.now(); s.raf = requestAnimationFrame(frame) }
  }
  const go = (step) => settle(sim.current.to + step)
  const stop = () => { cancelAnimationFrame(sim.current.raf); sim.current.raf = 0 }
  const cardStep = () => rail.current.querySelector('article').offsetWidth + gap

  useLayoutEffect(draw, [pos])
  useEffect(() => {
    const el = rail.current
    const view = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 })
    view.observe(el)
    // Sideways swipes on a trackpad.
    const wheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      const s = sim.current
      stop()
      s.v = 0
      s.x += Math.max(-0.2, Math.min(0.2, e.deltaX / cardStep()))
      s.to = Math.round(s.x)
      setPos(s.to)
      draw()
      clearTimeout(s.wheel)
      s.wheel = setTimeout(() => settle(Math.round(s.x)), 110)
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => { view.disconnect(); el.removeEventListener('wheel', wheel); clearTimeout(sim.current.wheel); stop() }
  }, [])

  // onTime gets 0..1 while a card is open, then the next one comes.
  useEffect(() => {
    if (!seen || held || still()) return
    let p = 0
    onTime(0)
    const t = setInterval(() => {
      p += 100 / stay
      onTime(Math.min(1, p))
      if (p >= 1) go(1)
    }, 100)
    return () => clearInterval(t)
  }, [pos, seen, held])

  const down = (e) => {
    if (e.button) return
    const s = sim.current
    s.drag = { x0: e.clientX, from: s.x, home: s.to, lastX: e.clientX, lastT: e.timeStamp, v: 0, moved: false, step: cardStep() }
  }
  const slide = (e) => {
    const s = sim.current, g = s.drag
    if (!g) return
    if (!g.moved) {
      if (Math.abs(e.clientX - g.x0) < 6) return
      g.moved = true
      g.from = s.x + (e.clientX - g.x0) / g.step
      stop()
      rail.current.setPointerCapture(e.pointerId)
      rail.current.classList.add('drag')
      setHeld(true)
    }
    const dt = Math.max(1, e.timeStamp - g.lastT)
    g.v = g.v * 0.6 - (((e.clientX - g.lastX) / g.step) * 1000 / dt) * 0.4
    g.lastX = e.clientX
    g.lastT = e.timeStamp
    s.x = g.from - (e.clientX - g.x0) / g.step
    const near = Math.round(s.x)
    if (near !== s.to) { s.to = near; setPos(near) }
    draw()
  }
  const up = (e) => {
    const s = sim.current, g = s.drag
    s.drag = null
    if (!g?.moved) return
    rail.current.classList.remove('drag')
    if (e.pointerType !== 'mouse') setHeld(false)
    if (e.timeStamp - g.lastT > 90) g.v = 0
    s.v = g.v
    s.moved = e.timeStamp
    // A quick flick moves on by one even when the drag was short.
    const flick = Math.abs(g.v) > 0.6 ? Math.sign(g.v) : 0
    const to = flick ? (flick > 0 ? Math.ceil(s.x) : Math.floor(s.x)) : Math.round(s.x)
    settle(to)
  }
  // The click that ends a drag must not open a link.
  const guard = (e) => { if (e.timeStamp - (sim.current.moved || -1e4) < 60) { e.preventDefault(); e.stopPropagation() } }

  return {
    pos, go, rail, dragging: () => !!sim.current.drag?.moved,
    hold: {
      onPointerEnter: (e) => e.pointerType === 'mouse' && setHeld(true), onPointerLeave: () => setHeld(false),
      onFocus: (e) => e.target.matches(':focus-visible') && setHeld(true), onBlur: () => setHeld(false),
    },
    drag: { onPointerDown: down, onPointerMove: slide, onPointerUp: up, onPointerCancel: up, onClickCapture: guard },
  }
}
