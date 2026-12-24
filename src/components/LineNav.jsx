import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight } from '../icons.js'

const DOT = 12
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// The slider's line, always straight. On a change the dot stretches into a streak of light: its front
// runs ahead, its back catches up, and it closes into a dot again. Between changes the line follows the
// recording that is playing. `progress` receives a setter for 0..1.
export default function LineNav({ pos, active, count, progress, go }) {
  const line = useRef(null)
  const fill = useRef(null)
  const dot = useRef(null)
  const trail = useRef(null)
  const ring = useRef(null)
  const sim = useRef(null)

  useEffect(() => {
    const s = sim.current = { w: line.current.clientWidth, front: 0, back: 0, active: 0, p: 0, raf: 0, last: 0, landing: false }
    const goal = () => ((s.active + s.p) / count) * s.w
    const draw = () => {
      // Only transforms and opacity change here, so nothing is laid out or painted again while it runs.
      const long = s.front - s.back
      fill.current.style.transform = `scaleX(${s.w ? s.front / s.w : 0})`
      dot.current.style.transform = `translateX(${s.front - DOT / 2}px)`
      trail.current.style.transform = `translateX(${s.back}px) scaleX(${long / 100})`
      trail.current.style.opacity = Math.min(1, Math.abs(long) / 60)
    }
    const frame = (now) => {
      const dt = Math.min(0.05, (now - s.last) / 1000 || 0.016)
      s.last = now
      s.front += (goal() - s.front) * (1 - Math.exp(-dt * 13))
      s.back += (s.front - s.back) * (1 - Math.exp(-dt * 7))
      draw()
      if (s.landing && Math.abs(s.front - s.back) < 5) {
        s.landing = false
        ring.current.style.left = `${s.front}px`
        ring.current.animate([{ transform: 'scale(.5)', opacity: 0.9 }, { transform: 'scale(3.4)', opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' })
      }
      s.raf = Math.abs(goal() - s.front) + Math.abs(s.front - s.back) > 0.1 ? requestAnimationFrame(frame) : 0
    }
    s.wake = () => {
      if (still()) { s.front = s.back = goal(); s.landing = false; draw(); return }
      if (!s.raf) { s.last = performance.now(); s.raf = requestAnimationFrame(frame) }
    }
    // While a recording plays the line creeps on; a CSS transition carries it between updates.
    const glide = (on) => { for (const el of [fill.current, dot.current]) el.style.transition = on ? 'transform .3s linear' : 'none' }
    s.glide = glide
    progress.current = (p) => {
      s.p = p
      if (s.raf || s.landing || Math.abs(goal() - s.front) > 30) { glide(false); s.wake(); return }
      glide(true)
      s.front = s.back = goal()
      draw()
    }

    const size = new ResizeObserver(() => { if (!line.current) return; s.w = line.current.clientWidth; s.front = s.back = goal(); draw() })
    size.observe(line.current)
    return () => { size.disconnect(); cancelAnimationFrame(s.raf); progress.current = null }
  }, [])

  const first = useRef(true)
  useEffect(() => {
    const s = sim.current
    s.active = active
    s.p = 0
    s.landing = !first.current
    first.current = false
    s.glide(false)
    s.wake()
  }, [pos])

  // Click a part of the line, or slide along it, to open that product.
  const jump = (e) => {
    const box = line.current.getBoundingClientRect()
    const n = Math.max(0, Math.min(count - 1, Math.floor(((e.clientX - box.left) / box.width) * count)))
    if (n !== active) go(n - active)
  }

  // The arrow shoots out of its button and comes back in from the other side.
  const step = (dir) => (e) => {
    go(dir)
    if (still()) return
    e.currentTarget.firstChild.animate([
      { transform: 'none' }, { transform: `translateX(${dir * 34}px)`, offset: 0.45, easing: 'steps(1,end)' },
      { transform: `translateX(${dir * -34}px)`, offset: 0.46, easing: 'cubic-bezier(.2,.9,.3,1)' }, { transform: 'none' },
    ], { duration: 460 })
  }

  return (
    <div className="line-nav">
      <button aria-label="Previous product" onClick={step(-1)}><ArrowLeft size={18} /></button>
      <div className="line-hit" aria-hidden="true"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); jump(e) }}
        onPointerMove={(e) => { if (e.buttons) jump(e) }}>
        <div className="line" ref={line}>
          <div className="line-bar"><i ref={fill} /></div>
          <b className="line-ring" ref={ring} />
          <b className="line-trail" ref={trail} />
          <b className="line-dot" ref={dot} />
        </div>
      </div>
      <button aria-label="Next product" onClick={step(1)}><ArrowRight size={18} /></button>
    </div>
  )
}
