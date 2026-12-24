import { useEffect, useRef, useState } from 'react'
import { still, useSeen } from './useSeen.js'

// Steady "random" numbers, so the drawing is the same on every visit.
const rand = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v) }
const near = (n, by) => (rand(n) - 0.5) * 2 * by

// A cloud drawn by hand: one arc per puff, each gone over several times with a pen that never lands in the same place.
function sketch(cx, cy, rx, ry, puffs, passes, seed) {
  const at = (k) => {
    const turn = ((k + near(seed + (k % puffs) * 7, 0.16)) / puffs) * Math.PI * 2 - 2.5
    return [cx + Math.cos(turn) * rx, cy + Math.sin(turn) * ry]
  }
  const size = Math.min(rx, ry) / 150
  return Array.from({ length: puffs }, (_, k) => {
    const [x1, y1] = at(k), [x2, y2] = at(k + 1), chord = Math.hypot(x2 - x1, y2 - y1)
    return passes.map((width, p) => {
      const s = seed + k * 31 + p * 11, j = (n) => near(s + n, (p ? 7 : 2) * size)
      const r = chord * (0.57 + rand(s) * (p ? 0.07 : 0.02))
      return { d: `M${(x1 + j(1)).toFixed(1)} ${(y1 + j(2)).toFixed(1)}A${r.toFixed(1)} ${(r * 0.96).toFixed(1)} 0 0 1 ${(x2 + j(3)).toFixed(1)} ${(y2 + j(4)).toFixed(1)}`, width, at: k / puffs + p * 0.12 }
    })
  }).flat()
}

const cloud = sketch(280, 182, 226, 128, 11, [7, 4.5, 2.6, 1.3, 1], 3)
const trail = [[118, 372, 30, 24, 7], [70, 418, 20, 16, 6], [36, 452, 13, 11, 6], [12, 478, 7, 6, 5]].map(([x, y, rx, ry, n], i) => sketch(x, y, rx, ry, n, [4.4, 1.6], 50 + i * 40))
const hatch = ['M140 92l26-17', 'M144 99l27-18', 'M149 106l25-17', 'M143 79l17 25', 'M152 73l17 25', 'M161 69l15 23']

const Strokes = ({ lines, from = 0 }) => lines.map((l, i) => <path key={i} d={l.d} pathLength="1" strokeWidth={l.width} style={{ '--at': `${from + l.at}s` }} />)

const Words = ({ text }) => text.split(' ').map((w, i) => <span key={i}><i style={{ '--n': i }}>{w}</i> </span>)

// What we are thinking of, in a thought bubble that leads down to the products. Each product brings its own thought:
// the old one drifts off the way the cards went and the new one follows, word by word.
export default function ThoughtCloud({ pos, text }) {
  const box = useRef(null)
  const drawing = useRef(null)
  const [show, setShow] = useState({ pos, text })
  if (show.pos !== pos) setShow({ pos, text, old: show, dir: pos > show.pos ? 1 : -1 })
  useEffect(() => {
    if (!show.old || still()) return
    drawing.current.animate([{ transform: 'none' }, { transform: 'scale(1.035,.965)' }, { transform: 'scale(.985,1.015)' }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' })
  }, [show.pos])
  const seen = useSeen(box, 0.35)
  return (
    <div className={seen ? 'thought awake' : 'thought'} ref={box}>
      {/* Every piece floats as its own picture, so the browser only moves it and never draws it again. */}
      <div ref={drawing} aria-hidden="true">
        {trail.map((lines, i) => <svg key={i} viewBox="0 0 560 490" className="thought-puff" style={{ '--k': 3 - i }}><Strokes lines={lines} from={(3 - i) * 0.16} /></svg>)}
        <svg viewBox="0 0 560 490" className="thought-cloud"><Strokes lines={cloud} from={0.6} /><g className="thought-hatch"><Strokes lines={hatch.map((d, i) => ({ d, width: 2, at: i * 0.07 }))} from={1.7} /></g></svg>
      </div>
      <p aria-live="polite" style={{ '--dir': show.dir }}>
        {show.old && <span key={show.old.pos} className="thought-old" aria-hidden="true"><Words text={show.old.text} /></span>}
        <span key={show.pos} className={show.old ? 'thought-new' : undefined}><Words text={show.text} /></span>
      </p>
    </div>
  )
}
