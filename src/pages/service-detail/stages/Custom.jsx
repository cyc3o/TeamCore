import { useEffect, useRef } from 'react'
import { still, useSeen } from '../../../components/useSeen.js'
import './custom.css'

// Leans a stage toward the mouse: --px and --py go from -1 to 1 across the page's top, at most once a frame.
export function useLean(ref) {
  useEffect(() => {
    const el = ref.current, area = el.closest('.ph') || el
    if (still()) return
    let frame = 0, x = 0, y = 0
    const set = () => { frame = 0; el.style.setProperty('--px', x.toFixed(3)); el.style.setProperty('--py', y.toFixed(3)) }
    const ask = () => { frame ||= requestAnimationFrame(set) }
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const b = area.getBoundingClientRect()
      x = ((e.clientX - b.left) / b.width) * 2 - 1; y = ((e.clientY - b.top) / b.height) * 2 - 1; ask()
    }
    const leave = () => { x = y = 0; ask() }
    area.addEventListener('pointermove', move); area.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(frame); area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave) }
  }, [])
}

const u = (n) => `calc(var(--u) * ${+n.toFixed(2)})`
// The thickness of a tilted plate, drawn as a run of hard shadows in the direction the eye sees its edge.
export const edge = (steps, kx, ky, color) => Array.from({ length: steps }, (_, i) => `${u((i + 1) * kx)} ${u((i + 1) * ky)} 0 ${color}`).join(',')

/* Five pieces of a working day, none the same size, in a frame of 500 by 380. The pieces never change; when they
   change places, the frame's bars slide until every opening is exactly right again. [x, y, w, h] */
const W = 500
const pieces = {
  form: [0, 0, 290, 150], week: [304, 0, 196, 232], ledger: [194, 246, 306, 134], chat: [0, 164, 180, 216], done: [194, 164, 96, 68],
}
// [x, y, w, h, how far the bar stands from its place in an even grid when the page opens]
const bars = [[290, 0, 14, 246, -47], [0, 150, 304, 14, 0, 33], [180, 150, 14, 230, 63], [180, 232, 320, 14, 0, -49]]

const draw = {
  form: (
    <>
      <text x="18" y="33" className="vc-b">New Delivery</text>
      <rect x="18" y="48" width="254" height="40" rx="11" fill="#eef2ff" /><text x="31" y="75">Leave at the Gate</text>
      <text x="18" y="124">Needs a Ramp</text><rect x="220" y="102" width="52" height="30" rx="15" fill="#2f55e8" /><rect x="245" y="105" width="24" height="24" rx="12" fill="#fff" />
    </>
  ),
  week: (
    <>
      <path d="M0 16A16 16 0 0 1 16 0h164a16 16 0 0 1 16 16v32H0z" fill="#ffb020" /><text x="18" y="32" className="vc-b">This Week</text>
      {['M', 'T', 'W', 'T', 'F'].map((d, i) => <text key={i} x={30 + i * 34} y="76" textAnchor="middle" opacity=".62">{d}</text>)}
      {[[0, 0, 2, '#4971ff'], [3, 0, 1, '#ffd58a'], [1, 1, 3, '#12a594'], [0, 2, 1, '#ffd58a'], [2, 2, 3, '#7a55ff'], [0, 3, 2, '#12a594'], [3, 3, 2, '#4971ff']].map(([x, y, n, c], i) => <rect key={i} x={15 + x * 34} y={90 + y * 33} width={n * 34 - 4} height="26" rx="8" fill={c} />)}
    </>
  ),
  ledger: [['Materials', 'Paid'], ['Transport', 'Paid'], ['Fitting', 'Due']].map(([a, b], i) => (
    <g key={a} transform={`translate(0 ${i * 42})`}>
      {i > 0 && <path d="M18 4h270" stroke="#09143c1f" strokeWidth="1.5" />}
      <text x="18" y="32">{a}</text><rect x="222" y="11" width="66" height="28" rx="9" fill={b === 'Paid' ? '#d5f3ee' : '#ffe7bd'} /><text x="255" y="32" textAnchor="middle" fill={b === 'Paid' ? '#0a6a5e' : '#7a4a00'}>{b}</text>
    </g>
  )),
  chat: (
    <>
      <path d="M32 16h102a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16H21a5 5 0 0 1-5-5V32a16 16 0 0 1 16-16z" fill="#fff" /><text x="30" y="47" fill="#2a1a6b">The Truck</text><text x="30" y="75" fill="#2a1a6b">Is Here</text>
      <path d="M64 102h84a16 16 0 0 1 16 16v23a5 5 0 0 1-5 5H64a16 16 0 0 1-16-16v-12a16 16 0 0 1 16-16z" fill="#4a2bd0" /><text x="64" y="132" fill="#fff">On It</text><path d="M126 124l7 7 14-15" className="vc-stroke" stroke="#fff" strokeWidth="4" />
      <rect x="16" y="160" width="148" height="38" rx="19" fill="#fff" fillOpacity=".22" /><text x="32" y="186" fill="#fff">Reply</text><path d="M146 187v-15M139 178l7-7 7 7" className="vc-stroke" stroke="#fff" strokeWidth="3" />
    </>
  ),
  done: <path d="M32 35l12 12 22-25" pathLength="1" className="vc-stroke vc-tick" stroke="#fff" strokeWidth="8" />,
}

const at = ([x, y, w, h], i) => ({ width: u(w), height: u(h), '--ax': u(x), '--bx': u(W - x - w), '--y': u(y), '--i': i })
const Bars = ({ top }) => bars.map((b, i) => <i key={i} className={top ? 'vc-bar vc-top' : 'vc-bar'} style={{ ...at(b, i), '--ex': u(b[4]), '--ey': u(b[5] || 0), boxShadow: top ? undefined : edge(9, 0.85, 0.6, '#1c3bb4') }} />)

export default function Custom() {
  const el = useRef(null), seen = useSeen(el, 0.2)
  useLean(el)
  return (
    <div ref={el} className={seen ? 'vc on' : 'vc'}>
      <div className="vc-world">
        <div className="vc-plate" />
        <div className="vc-ring" style={{ boxShadow: `${edge(9, 0.85, 0.6, '#1c3bb4')}, 0 ${u(50)} ${u(70)} ${u(-24)} #1c3bb480` }}>
          <svg viewBox="0 0 536 52"><g fill="#fff"><rect x="22" y="14" width="15" height="8" rx="2.500" /><rect x="40" y="14" width="8" height="14" rx="2.500" /><rect x="22" y="25" width="8" height="15" rx="2.500" /><rect x="33" y="31" width="15" height="9" rx="2.500" /></g><text x="66" y="34">Your Workday</text><g fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round"><circle cx="503" cy="25" r="7.500" /><path d="M509 31l6 6" /></g></svg>
          <div className="vc-hole" style={{ boxShadow: `${Array.from({ length: 9 }, (_, i) => `inset ${u(3 + (i + 1) * 0.85)} ${u(3 + (i + 1) * 0.6)} 0 #1c3bb4`).join(',')}, inset ${u(16)} ${u(14)} ${u(16)} #1c3bb440` }}><div><Bars /><Bars top /></div></div>
        </div>
        <div className="vc-inside">
          {Object.entries(pieces).map(([name, box], i) => (
            <div key={name} className={`vc-piece vc-${name}`} style={at(box, i)}><div className="vc-card"><svg viewBox={`0 0 ${box[2]} ${box[3]}`}>{draw[name]}</svg></div></div>
          ))}
        </div>
      </div>
    </div>
  )
}
