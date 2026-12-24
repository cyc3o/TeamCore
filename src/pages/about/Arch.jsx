import { useEffect, useRef, useState } from 'react'
import { Binoculars, Handshake, Key, Plant } from '@phosphor-icons/react'
import { about } from '../../pagedata.js'
import { useSeen } from '../../components/useSeen.js'

// The four reasons are the four stones of an arch standing on trust. Take one out and the rest come down.
const CX = 310, GROUND = 322, OUT = 264, IN = 142
const icons = [Binoculars, Key, Handshake, Plant]
const quarter = [2, 3, 1, 0] // which eighth of the circle each stone fills, counted from the right
const at = (r, deg) => [CX + r * Math.cos(deg * Math.PI / 180), GROUND - r * Math.sin(deg * Math.PI / 180)]

const stones = about.trust.map(([title], i) => {
  const from = quarter[i] * 45, mid = from + 22.5
  // The gap between stones is the same width at the inner and the outer edge.
  const o = 1.7, n = 3.1, lo = from ? 0 : 1, hi = from === 135 ? 1 : 0
  const [a, b, c, d] = [at(OUT, from + o + lo * .4), at(OUT, from + 45 - o - hi * .4), at(IN, from + 45 - n), at(IN, from + n)]
  const edge = []
  for (let k = 0; k <= 8; k++) edge.push(at(OUT, from + o + (45 - 2 * o) * k / 8), at(IN, from + n + (45 - 2 * n) * k / 8))
  const xs = edge.map((p) => p[0]), ys = edge.map((p) => p[1])
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2
  const away = (far) => ({ x: far * Math.cos(mid * Math.PI / 180), y: -far * Math.sin(mid * Math.PI / 180), r: 0 })
  // Turned by r, how far down until the lowest corner rests on the ground.
  const lie = (x, r) => {
    const s = Math.sin(r * Math.PI / 180), k = Math.cos(r * Math.PI / 180)
    return { x, y: GROUND - 5 - cy - Math.max(...edge.map(([px, py]) => (px - cx) * s + (py - cy) * k)), r }
  }
  return { title, away, lie, side: mid < 90 ? 1 : -1, low: from === 0 || from === 135, icon: at((OUT + IN) / 2, mid),
    path: `M${a}A${OUT} ${OUT} 0 0 0 ${b}L${c}A${IN} ${IN} 0 0 1 ${d}Z` }
})

// Where a stone is while another is out: the one taken is held clear, the others lie beside each other.
function pose(stone, i, out) {
  if (out === null) return { x: 0, y: 0, r: 0 }
  const gone = stones[out]
  if (i === out) return gone.low ? { x: gone.side * 14, y: -174, r: 0 } : gone.away(66)
  if (stone.low) return stone.lie(stone.side * 28, stone.side * 38)
  return gone.low ? stone.lie(gone.side * (stone.side === gone.side ? 88 : 76), stone.side * 22.5) : stone.lie(stone.side * -62, stone.side * 22.5)
}

export default function Arch() {
  const box = useRef(null)
  const seen = useSeen(box, 0.3, true)
  const [out, setOut] = useState(null)
  const [near, setNear] = useState(null)
  useEffect(() => {
    if (out === null) return
    const back = setTimeout(() => setOut(null), 2300)
    return () => clearTimeout(back)
  }, [out])
  const pull = (i) => { if (out === null) setOut(i) }
  return (
    <div className={`ab-trust ${seen ? 'in' : ''} ${out === null ? '' : 'down'}`}>
      <div className="ab-arch" ref={box}>
        <svg viewBox="0 0 620 388" aria-hidden="true">
          <defs><clipPath id="ab-door"><path d={`M${CX - IN + 12} ${GROUND}a${IN - 12} ${IN - 12} 0 0 1 ${2 * (IN - 12)} 0Z`} /></clipPath></defs>
          <image href="/assets/pages/about-trust.webp" x={CX - IN} y={GROUND - 134} width={IN * 2} height="136" preserveAspectRatio="xMidYMid slice" clipPath="url(#ab-door)" />
          <rect className="ab-base" x="10" y={GROUND} width="600" height="64" rx="18" />
          <text className="ab-word" x={CX} y={GROUND + 42} textAnchor="middle">Trust</text>
          {stones.map((s, i) => {
            const Icon = icons[i], p = pose(s, i, out), start = s.away(90)
            return (
              <g key={s.title} className={`ab-stone ab-c${i} ${out === i ? 'out' : ''} ${near === i ? 'near' : ''}`}
                style={{ '--i': i, '--x': `${p.x}px`, '--y': `${p.y}px`, '--r': `${p.r}deg`, '--sx': `${start.x}px`, '--sy': `${start.y}px`, '--nx': `${start.x / 11}px`, '--ny': `${start.y / 11}px` }}
                onClick={() => pull(i)} onPointerEnter={() => setNear(i)} onPointerLeave={() => setNear(null)}>
                <path d={s.path} />
                <Icon x={s.icon[0] - 23} y={s.icon[1] - 23} width={46} height={46} />
              </g>
            )
          })}
        </svg>
        <p className="ab-hint" aria-hidden="true"><span>Tap A Stone To Take It Out</span><span>It Only Stands With All Four</span></p>
      </div>
      {about.trust.map(([title, text], i) => {
        const Icon = icons[i]
        return (
          <article key={title} className={`ab-reason ab-c${i} ${out === i ? 'out' : ''}`} onPointerEnter={() => setNear(i)} onPointerLeave={() => setNear(null)}>
            <button aria-label={`Take out the stone: ${title}`} onClick={() => { pull(i); box.current.scrollIntoView({ block: 'nearest' }) }}><Icon size={22} aria-hidden="true" /></button><h3>{title}</h3><p>{text}</p>
          </article>
        )
      })}
    </div>
  )
}
