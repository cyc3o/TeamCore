import { useRef, useState } from 'react'
import { techWhy } from '../../pagedata.js'
import { useSeen } from '../../components/useSeen.js'
import { useTurns } from './useTurns.js'

// Top to bottom, so that the codebase is what everything else stands on.
const order = [2, 0, 1, 3].map((i) => techWhy[i])

// Draws its children lying flat on a layer, with 0, 0 in the middle.
const Flat = ({ children }) => <g transform="matrix(.866 .36 -.866 .36 0 0)">{children}</g>
const sheet = <rect x="-120" y="-120" width="240" height="240" rx="30" />
const Plate = ({ x, y, w, h, r = 12, c = 'w' }) => <rect className={`td-c-${c}`} x={x} y={y} width={w} height={h} rx={r} />

const tops = [
  // A button that gives when it is pressed, beside a switch.
  <>
    <Flat><Plate x={-90} y={-90} w={180} h={64} r={18} c="s" /><Plate x={-76} y={-68} w={88} h={20} r={10} c="m" /><Plate x={-90} y={34} w={64} h={56} r={16} c="s" /></Flat>
    <g transform="translate(0 8)"><Flat><Plate x={-8} y={0} w={98} h={90} r={24} c="d" /></Flat></g>
    <g className="td-down"><Flat><Plate x={-8} y={0} w={98} h={90} r={24} c="a" /><Plate x={18} y={36} w={46} h={18} r={9} /></Flat></g>
  </>,
  // The same part, used again and again.
  <Flat>{[...Array(9).keys()].map((k) => <g key={k} className="td-copy" style={{ '--i': k }}><Plate x={-92 + (k % 3) * 64} y={-92 + Math.floor(k / 3) * 64} w={56} h={56} r={16} /><Plate x={-80 + (k % 3) * 64} y={-68 + Math.floor(k / 3) * 64} w={32} h={9} r={4} c="m" /></g>)}</Flat>,
  // Two parts that trade room without leaving the layer.
  <Flat>
    <Plate x={-94} y={-94} w={188} h={56} r={18} c="l" />
    <g className="td-give"><Plate x={-94} y={-26} w={88} h={120} r={20} /></g><g className="td-take"><Plate x={6} y={-26} w={88} h={54} r={18} c="l" /><Plate x={6} y={40} w={88} h={54} r={18} c="k" /></g>
  </Flat>,
  // Tidy lines.
  <Flat>{[[110, 'v'], [170, 'l'], [140, 'w'], [90, 'k'], [170, 'l'], [130, 'w']].map(([w, c], k) => <g key={k} className="td-type" style={{ '--i': k }}><Plate x={-90} y={-92 + k * 32} w={w} h={16} r={8} c={c} /></g>)}</Flat>,
]

// Four layers, each resting on the one below. Choosing one lifts whatever stands on it.
export default function Strata() {
  const box = useRef(null)
  const seen = useSeen(box, 0.3)
  const [held, setHeld] = useState(false)
  const [on, setOn] = useTurns(4, 3400, seen && !held)
  return (
    <div className={seen ? 'td-strata td-run' : 'td-strata'} ref={box} onPointerLeave={() => setHeld(false)}>
      <svg viewBox="0 0 520 480" aria-hidden="true">
        {[3, 2, 1, 0].map((k) => (
          <g key={k} transform={`translate(204 ${60 + k * 120})`}>
            <path className={k === on ? 'td-lead on' : 'td-lead'} d="M206 0h110" />
            <g className={`td-layer l${k}`} style={{ '--k': 3 - k, transform: `translateY(${k < on ? -20 : 0}px)` }}>
              <g className="td-fall">
                <g className="td-side"><g transform="translate(0 24)"><Flat>{sheet}</Flat></g><rect x="-192.6" width="385.2" height="24" /></g>
                <g className="td-top"><Flat>{sheet}</Flat></g>
                {tops[k]}
              </g>
            </g>
          </g>
        ))}
      </svg>
      <ol>
        {order.map(([title, text], k) => (
          <li key={title} className={k === on ? 'on' : ''} onClick={() => { setOn(k); setHeld(true) }} onPointerEnter={(e) => { if (e.pointerType === 'mouse') { setOn(k); setHeld(true) } }}>
            <h3>{title}</h3><p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
