import { useRef } from 'react'
import { useSeen } from '../../components/useSeen.js'
import { SplitHead } from '../parts.jsx'
import { next } from './next.js'

const Tick = ({ y }) => <path className="co-tick" pathLength="1" d={`M100 ${y}l5 5 9-10`} />

// One small scene per step, in the order of next.
const scenes = [
  // a marker follows the lines of the letter as they are read
  <>
    <rect className="co-paper" x="82" y="28" width="156" height="210" rx="14" />
    <rect className="co-dark" x="102" y="50" width="62" height="9" rx="4.5" />
    {[82, 106, 130, 154].map((y, i) => <g key={y} style={{ '--i': i }}><rect className="co-glow" x="96" y={y - 7} width="128" height="21" rx="7" /><rect className="co-line" x="102" y={y} width={[116, 104, 116, 70][i]} height="7" rx="3.5" /></g>)}
  </>,
  // the sun crosses one day, and the answer is there before it is over
  <>
    <path className="co-day" d="M60 160A100 100 0 0 1 260 160" />
    <g className="co-sun"><circle cx="60" cy="160" r="15" /></g>
    <rect className="co-ground" x="0" y="160" width="320" height="60" />
    <path className="co-day" d="M36 160H284" />
    <g className="co-answer"><path className="co-paper" d="M116 94h88a16 16 0 0 1 16 16v34a16 16 0 0 1-16 16h-72l-20 16v-18a16 16 0 0 1-12-15v-33a16 16 0 0 1 16-16Z" /><rect className="co-dark" x="120" y="112" width="56" height="8" rx="4" /><rect className="co-line" x="120" y="131" width="80" height="7" rx="3.5" /></g>
  </>,
  // the assumptions are ticked off one by one, then the estimate stands
  <>
    <rect className="co-paper" x="74" y="28" width="172" height="210" rx="14" />
    {[54, 86, 118].map((y, i) => <g key={y} style={{ '--i': i }}><circle className="co-ring" cx="107" cy={y + 4} r="12" /><Tick y={y + 4} /><rect className="co-line" x="132" y={y} width={[92, 74, 84][i]} height="8" rx="4" /></g>)}
    <g className="co-total"><rect x="92" y="152" width="136" height="44" rx="12" /><text x="160" y="179">Estimate</text></g>
  </>,
]

export default function Next() {
  const box = useRef(null)
  const seen = useSeen(box, 0.15)
  return (
    <section className="lilac block">
      <div className="wrap">
        <SplitHead eyebrow="After You Press Send" title={<span className="co-title">What Happens Next.</span>}>
          <p>Three steps lead from your first words to a clear estimate.</p>
        </SplitHead>
        <ol className={`co-next ${seen ? 'seen' : ''}`} ref={box}>
          {next.map(([title, text], i) => (
            <li key={title}>
              <svg viewBox="0 0 320 220" aria-hidden="true">{scenes[i]}</svg>
              <h3>{title}</h3><p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
