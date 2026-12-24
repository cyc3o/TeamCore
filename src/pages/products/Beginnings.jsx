import { useRef } from 'react'
import { ArrowRight } from '../../icons.js'
import { useSeen } from '../../components/useSeen.js'
import { a, work } from '../../data.js'

// Every drawing tells the same story in its own way: the trouble first, then the tool that settles it.
// Without motion each one rests on its last picture.

// The same box ticked again and again, then one press that ticks them all.
const Repeat = () => (
  <svg viewBox="0 0 320 200" aria-hidden="true">
    {[0, 1, 2].map((n) => (
      <g key={n} transform={`translate(30 ${32 + n * 48})`}>
        <rect width="178" height="40" rx="12" fill="#fff" />
        <rect x="14" y="16" width={[84, 66, 96][n]} height="8" rx="4" fill="#c5d1ff" />
        <rect x="144" y="9" width="22" height="22" rx="7" fill="#e3e9ff" />
        <g className={`pr-tick pr-tick-${n}`}><rect x="144" y="9" width="22" height="22" rx="7" fill="#4971ff" /><path d="m150 20.5 3.6 3.6 6.6-7.4" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></g>
      </g>
    ))}
    <g className="pr-all"><rect x="230" y="70" width="60" height="60" rx="18" fill="#2f54e0" /><path d="m244 101 6 6 11-13M257 105l3 2 11-13" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></g>
    <path className="pr-hand" d="m0 0 6.5 20 4.4-8.2L19 7.6Z" fill="#09143c" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
  </svg>
)

const Person = ({ x, className }) => (
  <g className={className}><circle cx={x} cy="82" r="13" fill="#09143c" /><path d={`M${x - 21} 140v-14a21 21 0 0 1 42 0v14Z`} fill="#09143c" /></g>
)
const Page = ({ className }) => (
  <g className={className}><rect x="-16" y="-42" width="32" height="42" rx="7" fill="#fff" stroke="#f08a3c" strokeWidth="2.5" /><path d="M-8-30H8M-8-22H8M-8-14H2" stroke="#f08a3c" strokeWidth="3" strokeLinecap="round" /></g>
)
// A page falls between two people; then the gap is closed and the next one gets across.
const Handoff = () => (
  <svg viewBox="0 0 320 200" aria-hidden="true">
    <Page className="pr-lost" />
    <path d="M0 140h104a12 12 0 0 1 12 12v48H0ZM320 140H216a12 12 0 0 0-12 12v48h116Z" fill="#ffc89a" />
    <rect className="pr-bridge" x="98" y="140" width="124" height="16" rx="8" fill="#e8742a" />
    <Person x={42} /><Person x={278} className="pr-gets" />
    <Page className="pr-sent" />
  </svg>
)

const bits = [
  [62, 50, -9, <><rect x="-22" y="-13" width="44" height="26" rx="13" fill="#8fdcbd" /><circle cx="9" r="9" fill="#fff" /></>],
  [128, 42, 6, <><rect x="-26" y="-14" width="52" height="28" rx="8" fill="#e6f5ee" /><rect x="-16" y="-3.5" width="32" height="7" rx="3.5" fill="#a9d9c6" /></>],
  [198, 54, -5, <><rect x="-34" y="-4" width="68" height="8" rx="4" fill="#a9d9c6" /><circle cx="-8" r="10" fill="#12815c" /></>],
  [262, 46, 11, <rect x="-16" y="-16" width="32" height="32" rx="9" fill="#12815c" />],
  [58, 104, 8, <><rect x="-26" y="-16" width="52" height="32" rx="9" fill="#12815c" /><rect x="-14" y="-3.5" width="28" height="7" rx="3.5" fill="#fff" /></>],
  [264, 106, -8, <><rect x="-24" y="-13" width="48" height="26" rx="13" fill="#09143c" /><circle cx="-11" r="9" fill="#fff" /></>],
  [70, 156, -6, <><rect x="-34" y="-4" width="68" height="8" rx="4" fill="#a9d9c6" /><circle cx="14" r="10" fill="#09143c" /></>],
  [136, 160, 9, <rect x="-16" y="-16" width="32" height="32" rx="9" fill="#8fdcbd" />],
  [196, 152, -10, <><rect x="-26" y="-14" width="52" height="28" rx="8" fill="#e6f5ee" /><rect x="-16" y="-3.5" width="32" height="7" rx="3.5" fill="#a9d9c6" /></>],
  [256, 160, 5, <><rect x="-26" y="-15" width="52" height="30" rx="9" fill="#8fdcbd" /><rect x="-14" y="-3.5" width="28" height="7" rx="3.5" fill="#fff" /></>],
]
// A crowd of controls gathers into the one that matters.
const Simpler = () => (
  <svg viewBox="0 0 320 200" aria-hidden="true">
    <rect x="22" y="14" width="276" height="172" rx="20" fill="#fff" />
    {bits.map(([x, y, r, shape], i) => (
      <g key={i} transform={`translate(${x} ${y})`}><g className="pr-bit" style={{ '--x': `${160 - x}px`, '--y': `${112 - y}px`, '--r': `${r}deg` }}>{shape}</g></g>
    ))}
    <g className="pr-one"><rect x="104" y="50" width="112" height="9" rx="4.5" fill="#a9d9c6" /><rect x="94" y="80" width="132" height="64" rx="32" fill="#12815c" /><path d="M136 112h46m-17-16 17 16-17 16" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
  </svg>
)

const starts = [
  ['A Repeated Task', 'The Same Step, Over And Over, Becomes A Single Press.', Repeat],
  ['A Missing Handoff', 'Work That Got Lost Between Two People Finds Its Way Across.', Handoff],
  ['An Experience That Should Feel Simpler', 'A Crowd Of Controls Comes Down To One Clear Choice.', Simpler],
]

function Start({ title, text, Art }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.4)
  return (
    <li ref={box} className={seen ? 'pr-on' : ''}>
      <div className="pr-art"><Art /></div>
      <h3>{title}</h3><p>{text}</p>
    </li>
  )
}

export default function Beginnings() {
  const dock = useRef(null)
  const seen = useSeen(dock, 0.4, true)
  return (
    <>
      <ul className="pr-starts">{starts.map(([title, text, Art]) => <Start key={title} title={title} text={text} Art={Art} />)}</ul>
      <div className={`pr-builds ${seen ? 'pr-in' : ''}`} ref={dock}>
        <div className="pr-icons" aria-hidden="true">{work.map((w, i) => <img key={w.slug} src={a(`app-${w.slug}.webp`)} width="60" height="60" alt="" style={{ '--i': i }} />)}</div>
        <div>
          <h3>These Are Real Builds, Not Mockups.</h3>
          <p>Each One Is Ready To Download For Windows, macOS And Linux.</p>
        </div>
        <a href="/downloads">See All Downloads<ArrowRight size={18} /></a>
      </div>
    </>
  )
}
