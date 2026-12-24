import { useEffect, useRef, useState } from 'react'
import { Eyebrow } from '../../components/ui.jsx'
import { still, useSeen } from '../../components/useSeen.js'

// How we work, as one sentence. Each part of it plays its own scene on the shared screen.
const parts = [
  'We bring design and engineering together early,',
  'test ideas against real workflows',
  'and make time to review what worked after launch.',
]

const Badge = ({ x, k, d, changed }) => <g className={`ca-badge ${changed ? 'ca-changed' : ''}`} style={{ '--k': k }}><circle cx={x} cy="106" r="19" /><path d={d} transform={`translate(${x} 106)`} /></g>

const Cursor = ({ who, tip, label, width, arrow }) => (
  <g className={`ca-cursor ca-${who.toLowerCase()}`}>
    <path d={arrow} transform={`translate(${tip})`} />
    <rect x={label} y={+tip.split(' ')[1] + 24} width={width} height="34" rx="12" />
    <text x={label + width / 2} y={+tip.split(' ')[1] + 47} textAnchor="middle">{who}</text>
  </g>
)

export default function CareersTogether() {
  const [part, setPart] = useState(0)
  const [auto, setAuto] = useState(true) // plays through on its own until the visitor picks a part
  const [held, setHeld] = useState(false)
  const box = useRef(null)
  const seen = useSeen(box, 0.4)
  useEffect(() => {
    if (!seen || !auto || held || still()) return
    const next = setTimeout(() => setPart((part + 1) % parts.length), 5400)
    return () => clearTimeout(next)
  }, [part, seen, auto, held])
  return (
    <section className="lilac block">
      <div className="wrap ca-together">
        <div>
          <Eyebrow>WORKING AT RYVONT</Eyebrow><h2>How We Work<br />Together.</h2>
          <div className="ca-say" role="group" aria-label="How we work"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)}>
            {parts.map((text, i) => <button key={text} aria-pressed={i === part} onClick={() => { setAuto(false); setPart(i) }}>{text}</button>)}
          </div>
        </div>
        <div className={`ca-scene ca-p${part} ${seen ? 'ca-seen' : ''}`} ref={box}>
          <svg viewBox="10 52 540 354" aria-hidden="true">
            <g className="ca-flow">
              <path className="ca-link ca-l" d="M178 205h28" /><path className="ca-link ca-r" d="M354 205h28" />
              <g className="ca-side ca-l"><rect className="ca-frame" x="38" y="103" width="132" height="204" rx="20" />
                {[0, 1, 2].map((k) => <g key={k}><rect className="ca-soft" x="50" y={117 + k * 42} width="30" height="30" rx="9" /><rect className="ca-soft" x="90" y={128 + k * 42} width={[62, 48, 56][k]} height="8" rx="4" /></g>)}
                <rect className="ca-main" x="50" y="267" width="108" height="28" rx="10" /></g>
              <g className="ca-side ca-r"><rect className="ca-frame" x="390" y="103" width="132" height="204" rx="20" />
                <circle className="ca-soft" cx="456" cy="176" r="34" /><path className="ca-done" pathLength="1" d="M441 177l10.5 10.5 19-22" />
                <rect className="ca-soft" x="418" y="226" width="76" height="8" rx="4" /><rect className="ca-main" x="402" y="267" width="108" height="28" rx="10" /></g>
              <g className="ca-mid"><rect className="ca-frame" x="214" y="103" width="132" height="204" rx="20" />
                <rect className="ca-main ca-photo" x="226" y="115" width="108" height="72" rx="11" />
                <g className="ca-words"><rect className="ca-soft" x="226" y="199" width="92" height="8" rx="4" /><rect className="ca-soft" x="226" y="213" width="66" height="8" rx="4" /></g>
                <g className="ca-shift"><rect className="ca-deep ca-button" x="226" y="267" width="108" height="28" rx="10" /></g></g>
              <g className="ca-finger"><circle r="19" /><circle r="10" /></g>
            </g>
            <Badge x={166} k={0} d="M-7 1l5 5 9-11" /><Badge changed x={342} k={1} d="M-7 7l1.5-6 8.5-8.5 4.5 4.5-8.5 8.500z" /><Badge x={518} k={2} d="M-7 1l5 5 9-11" />
            <Cursor who="Design" tip="188 190" label={84} width={92} arrow="M0 0l-6 23-7-9-11-2z" />
            <Cursor who="Engineering" tip="372 290" label={386} width={132} arrow="M0 0l6 23 7-9 11-2z" />
          </svg>
        </div>
      </div>
    </section>
  )
}
