import { useId, useRef } from 'react'
import { a } from '../../data.js'
import { useSeen } from '../../components/useSeen.js'

const pointer = 'M0 0l5 19 5-7 8-2z'
const wave = (y) => `M-80 ${y}${'q20 -11 40 0t40 0'.repeat(6)}V260H-80Z`

const scenes = {
  // Looking for an answer: a lens goes down the questions.
  search: <>
    {[0, 1, 2, 3].map((k) => <g key={k} className="fq-line" style={{ '--k': k }}><rect className="fq-glass" x="66" y={34 + k * 46} width="188" height="36" rx="11" /><path d={`M84 ${52 + k * 46}h${[92, 118, 74, 104][k]}`} /></g>)}
    <g className="fq-lens"><circle className="fq-pane-lens" cx="214" cy="104" r="33" /><path className="fq-thick" d="M238 128l24 24" /></g>
  </>,
  // General: getting to know us, so our name badge.
  general: <g className="fq-badge">
    <path className="fq-strap" d="M52-230l108 300 108-300" />
    <rect className="fq-solid" x="148" y="58" width="24" height="22" rx="6" />
    <rect className="fq-solid" x="102" y="74" width="116" height="142" rx="18" /><path className="fq-ink" d="M148 88h24" />
    <image href={a('logo-mark-blue.svg')} x="129" y="106" width="62" height="54"/>
    <path className="fq-ink" d="M132 180h56" /><path className="fq-ink fq-faint" d="M144 196h32" />
  </g>,
  // Services: the parts of a product click together inside one window.
  services: <>
    <rect className="fq-glass" x="48" y="28" width="224" height="184" rx="18" /><path className="fq-faint" d="M48 60h224" /><path d="M66 44h.1M80 44h.1M94 44h.1" className="fq-thick" />
    <rect className="fq-solid fq-part" style={{ '--k': 0, '--x': '-90px', '--y': '20px' }} x="62" y="74" width="50" height="124" rx="10" />
    <g className="fq-part" style={{ '--k': 1, '--x': '60px', '--y': '-90px' }}><rect className="fq-solid" x="124" y="74" width="134" height="70" rx="10" /><path className="fq-tint" d="M138 128l26-24 20 14 34-28" /></g>
    <rect className="fq-solid fq-part" style={{ '--k': 2, '--x': '-20px', '--y': '80px' }} x="124" y="156" width="61" height="42" rx="10" />
    <rect className="fq-solid fq-part" style={{ '--k': 3, '--x': '90px', '--y': '30px' }} x="197" y="156" width="61" height="42" rx="10" />
  </>,
  // Project: one card handed across the board, by you and then by us.
  project: <>
    {[0, 1, 2].map((k) => <g key={k}><rect className="fq-glass" x={26 + k * 92} y="28" width="84" height="184" rx="15" /><path className="fq-faint" d={`M40 ${46}h${[30, 40, 24][k]}`} transform={`translate(${k * 92})`} /></g>)}
    {[[34, 122], [126, 122], [126, 168], [218, 122]].map(([x, y]) => <rect key={`${x}-${y}`} className="fq-half" x={x} y={y} width="68" height="36" rx="9" />)}
    <g className="fq-task"><rect className="fq-solid" x="34" y="62" width="68" height="50" rx="11" /><path className="fq-tint" d="M46 78h36M46 94h20" /></g>
    <path className="fq-hand fq-one" d={pointer} /><path className="fq-hand fq-two" d={pointer} />
  </>,
  // Support: what you launched stays afloat.
  support: (pool) => <>
    <clipPath id={pool}><path d="M34 130H286V186a38 38 0 0 1-38 38H72a38 38 0 0 1-38-38Z" /></clipPath>
    <g clipPath={`url(#${pool})`}><path className="fq-sea fq-far" d={wave(166)} /></g>
    <g className="fq-float">
      <path className="fq-ring" d="M66 160a94 25 0 0 1 188 0" /><path className="fq-band" d="M66 160a94 25 0 0 1 188 0" pathLength="100" />
      <rect className="fq-solid fq-edge" x="94" y="52" width="132" height="112" rx="16" /><path className="fq-tint fq-faint" d="M94 78h132" /><path className="fq-tint fq-thick" d="M110 65h.1M123 65h.1M136 65h.1" />
      <path className="fq-tint" d="M112 112h26l9-18 15 36 10-18h36" />
      <path className="fq-ring fq-edge" d="M66 160a94 25 0 0 0 188 0" /><path className="fq-ring" d="M66 160a94 25 0 0 0 188 0" /><path className="fq-band" d="M66 160a94 25 0 0 0 188 0" pathLength="100" />
    </g>
    <g clipPath={`url(#${pool})`}><path className="fq-sea" d={wave(192)} /></g>
  </>,
}

// Moves only while it can be seen.
export default function Scene({ name }) {
  const box = useRef(null)
  const pool = useId()
  const drawing = scenes[name]
  const seen = useSeen(box, 0.2)
  return <span className={`fq-scene ${seen ? 'fq-live' : ''}`} ref={box} aria-hidden="true"><svg viewBox="0 0 320 240">{typeof drawing === 'function' ? drawing(pool) : drawing}</svg></span>
}
