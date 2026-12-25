import { useEffect, useRef, useState } from 'react'
import TechIcon, { brandOnWhite } from './TechIcon.jsx'
import { toolkit, toolkitGroups } from '../data.js'

const N = toolkit.length
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Lanes of 3 and 4 make a perfect honeycomb of 21: columns on wide screens, rows on phones.
const cells = []
for (let lane = 0; cells.length < N; lane++) {
  const count = lane % 2 ? 4 : 3
  for (let k = 0; k < count && cells.length < N; k++) cells.push([(lane - 2.5) * 0.866, k - (count - 1) / 2])
}
// Filters look like app folders: each shows four of the tools inside it.
const folders = [
  [null, 'All', ['React', 'Python', 'Docker', 'Ethereum']],
  ...toolkitGroups.map((g) => [g, g, toolkit.filter((t) => t[1] === g).slice(0, 4).map(([t]) => t)]),
]
const ease = (v) => v * v * (3 - 2 * v)

export default function Honeycomb() {
  const [group, setGroup] = useState(null)
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState(false)
  const [held, setHeld] = useState(false)
  const field = useRef(null)
  const sim = useRef(null)
  const has = (i) => !group || toolkit[i][1] === group
  const move = (from, dir) => {
    let i = from
    do i = (i + dir + N) % N; while (!has(i))
    return i
  }

  useEffect(() => {
    const el = field.current
    const tiles = [...el.children]
    const s = sim.current = { u: 100, x: 0, y: 0, tx: 0, ty: 0, dim: Array(N).fill(1), want: Array(N).fill(1), raf: 0, last: 0 }
    s.at = (i) => (s.tall ? [cells[i][1], cells[i][0]] : cells[i])
    const draw = () => {
      for (let i = 0; i < N; i++) {
        const [cx, cy] = s.at(i)
        const dx = cx - s.x, dy = cy - s.y
        const d = Math.hypot(dx, dy)
        const near = ease(Math.max(0, 1 - d / 2.2))
        const push = d > 0.001 ? (0.22 * near * Math.min(1, d)) / d : 0
        const scale = (0.85 + 0.4 * near) * (0.72 + 0.28 * s.dim[i])
        tiles[i].style.transform = `translate(-50%,-50%) translate(${(cx + dx * push) * s.u}px,${(cy + dy * push) * s.u}px) scale(${scale})`
        tiles[i].style.opacity = (0.16 + 0.84 * s.dim[i]) * (0.72 + 0.28 * near)
      }
    }
    const frame = (now) => {
      const dt = Math.min(0.05, (now - s.last) / 1000 || 0.016)
      s.last = now
      const k = 1 - Math.exp(-dt * 9)
      s.x += (s.tx - s.x) * k
      s.y += (s.ty - s.y) * k
      let rest = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y)
      for (let i = 0; i < N; i++) { s.dim[i] += (s.want[i] - s.dim[i]) * k; rest += Math.abs(s.want[i] - s.dim[i]) }
      draw()
      s.raf = rest > 0.002 ? requestAnimationFrame(frame) : 0
    }
    s.wake = () => {
      if (still()) { s.x = s.tx; s.y = s.ty; s.dim = [...s.want]; draw(); return }
      if (!s.raf) { s.last = performance.now(); s.raf = requestAnimationFrame(frame) }
    }
    const size = new ResizeObserver(() => {
      const w = el.clientWidth
      const tall = w < 520
      if (tall !== s.tall) { s.tall = tall; [s.tx, s.ty] = [s.ty, s.tx]; [s.x, s.y] = [s.y, s.x] }
      s.u = Math.min(124, w / (tall ? 4.2 : 5.7))
      el.style.height = `${s.u * (tall ? 5.7 : 4.35)}px`
      el.style.setProperty('--u', `${s.u}px`)
      draw()
    })
    size.observe(el)
    const view = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 })
    view.observe(el)
    return () => { size.disconnect(); view.disconnect(); cancelAnimationFrame(s.raf) }
  }, [])

  // With no pointer on it, the lens rests on the open technology.
  useEffect(() => {
    if (held) return
    const s = sim.current
    ;[s.tx, s.ty] = s.at(active)
    s.wake()
  }, [active, held])

  useEffect(() => {
    sim.current.want = toolkit.map((_, i) => (has(i) ? 1 : 0))
    sim.current.wake()
  }, [group])

  useEffect(() => {
    if (!seen || held || still()) return
    const t = setTimeout(() => setActive(move(active, 1)), 2600)
    return () => clearTimeout(t)
  }, [seen, held, active, group])

  const lens = (e) => {
    const s = sim.current
    const box = field.current.getBoundingClientRect()
    s.tx = (e.clientX - box.left - box.width / 2) / s.u
    s.ty = (e.clientY - box.top - box.height / 2) / s.u
    s.wake()
    let best = active, far = Infinity
    for (let i = 0; i < N; i++) {
      const [x, y] = s.at(i)
      const d = Math.hypot(x - s.tx, y - s.ty)
      if (has(i) && d < far) { far = d; best = i }
    }
    setHeld(true)
    setActive(best)
  }
  const pick = (g) => { setGroup(g); setActive(toolkit.findIndex((t) => !g || t[1] === g)) }
  const keys = (e) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!dir) return
    e.preventDefault()
    const n = move(active, dir)
    setActive(n)
    field.current.children[n].focus({ preventScroll: true })
  }

  const [name, kind, text] = toolkit[active]
  return (
    <div className="stack">
      <div className="stack-info" style={{ '--c': brandOnWhite(name) }}>
        <div className="stack-now" key={name}>
          <div className="stack-icon"><TechIcon name={name} size={56} brand /></div>
          <div><small>{kind}</small><h3>{name}</h3><p>{text}</p></div>
        </div>
        <div className="folders" role="group" aria-label="Filter technologies">
          {folders.map(([g, label, inside]) => (
            <button key={label} aria-pressed={group === g} onClick={() => pick(g)}>
              <i aria-hidden="true">{inside.map((t) => <TechIcon key={t} name={t} size={22} brand />)}</i>{label}
            </button>
          ))}
        </div>
      </div>
      <div className="comb" ref={field} onKeyDown={keys} onPointerMove={lens} onPointerDown={lens}
        onPointerLeave={() => setHeld(false)} onPointerCancel={() => setHeld(false)}
        onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        {toolkit.map(([t], i) => (
          <button key={t} className={i === active ? 'now' : ''} style={{ '--c': brandOnWhite(t) }} disabled={!has(i)}
            tabIndex={i === active ? 0 : -1} aria-pressed={i === active}>
            <TechIcon name={t} size={30} brand /><span>{t}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
