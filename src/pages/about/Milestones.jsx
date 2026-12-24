import { useEffect, useRef, useState } from 'react'
import { about } from '../../pagedata.js'
import { still, useSeen } from '../../components/useSeen.js'

// Every piece of the product: its size, where it lies while things grow [x, y, turn], and its place in the finished app.
const pieces = [
  ['bar', 372, 30, [6, -186, -3], [0, -121], <><b /><b /><b /><em /></>],
  ['photo', 228, 130, [-118, -88, -7], [-72, -33], <img src="/assets/pages/about-evolution.webp" alt="" loading="lazy" />],
  ['chart', 134, 130, [158, -74, 6], [119, -33], <><u /><u /><u /><u /></>],
  ['team', 116, 94, [-170, 78, 6], [-128, 89], <><s /><s /><s /><b /></>],
  ['list', 116, 94, [-22, 146, -5], [0, 89], <><b /><b /><b /></>],
  ['switch', 116, 94, [150, 112, -6], [128, 89], <><b /><i /></>],
]

// The three stages told with one set of pieces: a sketch, the parts that grow out of it, the product they become.
export default function Milestones() {
  const box = useRef(null)
  const near = useSeen(box, 0.35)
  const [at, setAt] = useState(() => (still() ? 2 : 0))
  const [auto, setAuto] = useState(() => !still())
  useEffect(() => {
    if (!auto || !near || at === 2) return
    const next = setTimeout(() => setAt(at + 1), at ? 2600 : 1700)
    return () => clearTimeout(next)
  }, [auto, near, at])
  const pick = (i) => { setAuto(false); setAt(i) }
  return (
    <div className={`ab-path at-${at} ${near ? 'near' : ''}`} style={{ '--at': at }} ref={box}>
      <div className="ab-stage" aria-hidden="true">
        <div className="ab-sheet">
          <svg viewBox="0 0 400 300">
            {pieces.map(([name, w, h, , [x, y]], i) => <rect key={name} style={{ '--i': i }} pathLength="1" x={200 + x - w / 2 + 3} y={150 + y - h / 2 + 3} width={w - 6} height={h - 6} rx="9" />)}
            <path style={{ '--i': 6 }} pathLength="1" d="M24 176l66-58 44 38 32-26 58 46" />
            <path style={{ '--i': 6 }} pathLength="1" d="M274 170v-34M302 170v-60M330 170v-46M358 170v-80" />
            <path style={{ '--i': 7 }} pathLength="1" d="M34 222h70M34 244h44M162 222h76M162 244h76M162 266h48M302 240h52" />
          </svg>
        </div>
        {pieces.map(([name, w, h, [gx, gy, gr], [x, y], inside], i) => (
          <div key={name} className={`ab-piece ab-${name}`} style={{ '--i': i, '--w': w, '--h': h, '--gx': gx, '--gy': gy, '--gr': `${gr}deg`, '--fx': x, '--fy': y }}>{inside}</div>
        ))}
      </div>
      <ol className="ab-stops">
        {about.milestones.map(([mark, title, text], i) => (
          <li key={mark} className={i === at ? 'on' : ''} aria-current={i === at ? 'step' : undefined}>
            <b>{mark}</b><h3><button onClick={() => pick(i)}>{title}</button></h3><p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
