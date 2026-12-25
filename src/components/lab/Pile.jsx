import { useEffect, useRef, useState } from 'react'
import { toolkit } from '../../data.js'
import TechIcon from '../TechIcon.jsx'
import { still, useSeen } from '../useSeen.js'

const names = toolkit.map(([n]) => n).slice(0, 14)

// The team's tools as a heap with weight: they fall, roll, knock into each other, and can be picked up and thrown.
export default function Pile() {
  const box = useRef(null), world = useRef(null)
  const [held, setHeld] = useState(null)
  const seen = useSeen(box, 0.2)

  useEffect(() => {
    const room = box.current, els = [...room.querySelectorAll('button')]
    let w = 0, h = 0, r = 0, frame = 0, then = 0, calm = 0, started = false, ball = null
    const all = els.map((el) => ({ el, x: 0, y: 0, vx: 0, vy: 0, a: 0, s: 0 }))
    const place = () => all.forEach((b) => { b.el.style.transform = `translate3d(${b.x - r}px,${b.y - r}px,0) rotate(${b.a}rad)` })
    function step(dt) {
      for (const b of all) {
        if (b === ball) { b.vx = (b.tx - b.x) * 22; b.vy = (b.ty - b.y) * 22 } else b.vy += 2300 * dt
        const fast = Math.hypot(b.vx, b.vy); if (fast > 2600) { b.vx *= 2600 / fast; b.vy *= 2600 / fast }
        b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.s * dt; b.s *= 0.995
      }
      for (let pass = 0; pass < 4; pass++) {
        for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
          const p = all[i], q = all[j]; let dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy)
          if (d >= r * 2 || d === 0) continue
          dx /= d; dy /= d
          const push = (r * 2 - d) * 0.5, hit = (q.vx - p.vx) * dx + (q.vy - p.vy) * dy, mp = p === ball ? 0 : q === ball ? 2 : 1, mq = 2 - mp
          p.x -= dx * push * mp; p.y -= dy * push * mp; q.x += dx * push * mq; q.y += dy * push * mq
          if (hit < 0) { const f = -hit * (hit < -90 ? 1.35 : 1) * 0.5; p.vx -= dx * f * mp; p.vy -= dy * f * mp; q.vx += dx * f * mq; q.vy += dy * f * mq }
        }
        for (const b of all) {
          if (b.x < r) { b.x = r; if (b.vx < 0) b.vx *= -0.45 } else if (b.x > w - r) { b.x = w - r; if (b.vx > 0) b.vx *= -0.45 }
          if (b.y > h - r) { b.y = h - r; if (b.vy > 0) b.vy *= b.vy > 120 ? -0.4 : 0; b.vx *= 0.994; b.s = b.vx / r }
          if (b.y < r && b.vy < 0 && b === ball) b.y = r
        }
      }
    }
    function tick(now) {
      const dt = Math.min(0.032, (now - then) / 1000 || 0.016); then = now
      for (let i = 0; i < 3; i++) step(dt / 3)
      place()
      calm = !ball && all.every((b) => Math.abs(b.vx) + Math.abs(b.vy) < 26) ? calm + 1 : 0
      frame = calm > 40 ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => { calm = 0; if (!frame && api.on) { then = performance.now(); frame = requestAnimationFrame(tick) } }
    const api = world.current = {
      on: false,
      start() {
        api.on = true
        if (!started && w) {
          started = true; room.classList.add('in')
          all.forEach((b, i) => { b.x = r + ((i * 0.381966) % 1) * (w - r * 2); b.y = -r - i * r * 1.3; b.vx = (i % 2 ? 1 : -1) * 60 })
          if (still()) { for (let i = 0; i < 1600; i++) step(1 / 180); place(); return }
        }
        if (started && !still()) wake()
      },
      stop() { api.on = false; cancelAnimationFrame(frame); frame = 0 },
      grab(i, e) { const c = room.getBoundingClientRect(); ball = all[i]; ball.ox = e.clientX - c.left - ball.x; ball.oy = e.clientY - c.top - ball.y; api.pull(e); wake() },
      pull(e) { if (!ball) return; const c = room.getBoundingClientRect(); ball.tx = Math.min(w - r, Math.max(r, e.clientX - c.left - ball.ox)); ball.ty = Math.min(h - r, Math.max(r, e.clientY - c.top - ball.oy)) },
      drop() { ball = null; wake() },
      hop(i) { all[i].vy = -900; all[i].vx = (w / 2 - all[i].x) * 1.2; wake() },
    }
    const size = new ResizeObserver(() => { w = room.clientWidth; h = room.clientHeight; r = els[0].offsetWidth / 2; if (started) { all.forEach((b) => { b.x = Math.min(b.x, w - r); b.y = Math.min(b.y, h - r) }); place(); wake() } else if (api.on) api.start() })
    size.observe(room)
    return () => { api.stop(); size.disconnect() }
  }, [])
  useEffect(() => { if (seen) world.current.start(); else world.current.stop() }, [seen])

  return (
    <div className="lab-pile" ref={box} onPointerMove={(e) => world.current.pull(e)}>
      <p className="lab-note" aria-live="polite">{held || 'Pick One Up. Throw It.'}</p>
      {names.map((n, i) => (
        <button key={n} aria-label={n} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setHeld(n); world.current.hop(i) } }}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setHeld(n); world.current.grab(i, e) }} onPointerUp={() => world.current.drop()} onPointerCancel={() => world.current.drop()}><TechIcon name={n} size={28} brand /></button>
      ))}
    </div>
  )
}
