import { useRef } from 'react'
import { Check, Hammer, Ladder, PaintRoller, PersonSimpleSwim, Toolbox } from '@phosphor-icons/react'
import { useSeen } from '../../../components/useSeen.js'
import { useLean } from '../../../components/useLean.js'
import './outsource.css'

const u = (n) => `calc(var(--u) * ${+n.toFixed(2)})`
const at = (x, y, w, h) => ({ left: u(x), top: u(y), width: u(w), height: u(h) })

/* Two pieces of software, each drawn three times on the same 340 x 200 sheet: as it was asked for, as it was planned, and as it runs.
   Whatever a line of the brief asks for stands in the same place on all three. */
const jobs = [
  {
    brief: ['Our Tool Library', 'See What Is In', 'Borrow in One Tap'],
    plan: (
      <>
        <rect x="16" y="14" width="308" height="36" rx="10" /><path d="M30 32h96M286 32h24" />
        {[16, 122, 228].map((x) => <g key={x}><rect x={x} y="60" width="96" height="84" rx="12" /><path d={`M${x + 28} 72h40v34h-40zl40 34m0-34l-40 34M${x + 24} 126h48`} /></g>)}
        <path d="M18 171h92" /><rect x="190" y="154" width="134" height="34" rx="11" /><path d="M226 171h62" />
      </>
    ),
    made: (
      <>
        <path d="M0 18A18 18 0 0 1 18 0h304a18 18 0 0 1 18 18v32H0z" fill="#ffb020" /><Toolbox x="15" y="11" width="28" height="28" weight="fill" color="#4a2c00" /><text x="51" y="33" className="vo-b" fill="#3d2400">Tool Library</text>
        {[[Hammer, 'Hammer', '#7a55ff', '#ece6ff', '#4a2bd0'], [Ladder, 'Ladder', '#12a594', '#d5f3ee', '#0a5e54'], [PaintRoller, 'Roller', '#ff6f4d', '#ffe5dd', '#9c2f12']].map(([Of, name, c, pale, ink], i) => (
          <g key={name} transform={`translate(${16 + i * 106} 60)`}><rect width="96" height="84" rx="14" fill={pale} /><Of x="26" y="7" width="44" height="44" weight="fill" color={c} /><text x="48" y="73" textAnchor="middle" fill={ink}>{name}</text></g>
        ))}
        <text x="18" y="178">Ladder Is In</text>
      </>
    ),
    live: (
      <>
        <i className="vo-pick" style={at(119, 57, 102, 90)} />
        <i className="vo-swap" style={at(12, 156, 160, 32)}>Yours Today</i>
        <b className="vo-key" style={at(190, 153, 134, 36)}>Borrow<b><Check weight="bold" />Borrowed</b></b>
      </>
    ),
  },
  {
    brief: ['Our Swim School', 'Show the Free Lanes', 'Book a Lesson'],
    plan: (
      <>
        <rect x="16" y="14" width="308" height="36" rx="10" /><path d="M30 32h110M286 32h24" />
        <rect x="16" y="60" width="200" height="128" rx="12" /><path d="M16 103h200M16 146h200" strokeDasharray="7 6" /><path d="M30 81h26M30 124h26M30 167h26" />
        <rect x="228" y="60" width="96" height="36" rx="10" /><rect x="228" y="104" width="96" height="36" rx="10" /><path d="M252 78h48M252 122h48" /><rect x="228" y="152" width="96" height="36" rx="11" /><path d="M254 170h44" />
      </>
    ),
    made: (
      <>
        <path d="M0 18A18 18 0 0 1 18 0h304a18 18 0 0 1 18 18v32H0z" fill="#2f55e8" /><path d="M16 21q6-6 12 0t12 0M16 31q6-6 12 0t12 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><text x="51" y="33" className="vo-b" fill="#fff">Swim School</text>
        <rect x="16" y="60" width="200" height="128" rx="14" fill="#38b6ee" /><path d="M16 74a14 14 0 0 1 14-14h172a14 14 0 0 1 14 14v29H16z" fill="#5cc8f5" /><path d="M16 146h200v28a14 14 0 0 1-14 14H30a14 14 0 0 1-14-14z" fill="#1c9fdc" />
        <path d="M16 103h200M16 146h200" stroke="#fff" strokeWidth="5" strokeDasharray="13 5" /><path d="M16 103h200M16 146h200" stroke="#ff6f4d" strokeWidth="5" strokeDasharray="13 23" />
        {[74, 160].map((y, i) => <PersonSimpleSwim key={y} x={i ? 60 : 142} y={y - 7} width="32" height="32" weight="bold" color="#fff" />)}
        {[['9:00', 60], ['10:00', 104]].map(([t, y], i) => <g key={t}><rect x="228" y={y} width="96" height="36" rx="11" fill={i ? '#d9e4ff' : '#eef2fb'} /><text x="276" y={y + 25} textAnchor="middle" fill={i ? '#1c3bb4' : '#4a5678'} className={i ? 'vo-b' : ''}>{t}</text></g>)}
      </>
    ),
    live: (
      <>
        <i className="vo-lane" style={at(22, 107, 34, 34)}><PersonSimpleSwim weight="bold" /></i>
        <b className="vo-key" style={at(228, 152, 96, 37)}>Book<b><Check weight="bold" />Yours</b></b>
      </>
    ),
  },
]

const Sheet = ({ n, kind, children }) => <div className={`vo-sheet vo-${kind} vo-job${n}`}><svg viewBox="0 0 340 200" fill="currentColor">{children}</svg>{kind === 'made' && jobs[n].live}</div>
const Brief = ({ lines }) => lines.map((line, i) => <g key={line}><path d={`M22 ${[51, 97, 187][i]}h296`} /><text x="24" y={[38, 84, 174][i]}>{line}</text></g>)
const Roller = ({ n }) => <div className={`vo-roller vo-roller${n}`}><i /></div>
// The side of the press, seen from the side: x runs from the back to the front. Several of them stand close together and make its thickness.
const side = 'M-34 0A40 40 0 0 1 6-40H18A30 30 0 0 1 48-10V152Q48 164 58 171L206 279Q216 287 216 299V318A16 16 0 0 1 200 334H-18A16 16 0 0 1-34 318ZM-4 222V290A14 14 0 0 0 10 304H124A9 9 0 0 0 130 288L20 208Q-4 194-4 222Z'
const Side = ({ x, face, i }) => (
  <svg className="vo-side" viewBox="-40 -44 262 384" style={{ transform: `translateX(${u(x)}) rotateY(-90deg)` }}>
    <path d={side} fillRule="evenodd" fill={face ? 'url(#vo-face)' : i ? '#a9d06b' : '#9cc55c'} />
    {face && <path d={side} fill="none" stroke="#fff" strokeWidth="2.500" />}
  </svg>
)

// A press. A brief goes in at the top, the first roller lays down the plan, the second one the working software;
// whatever is between them can be seen the whole time. What comes out is used once, and then handed over.
export default function Outsource() {
  const el = useRef(null), seen = useSeen(el, 0.1)
  useLean(el)
  return (
    <div ref={el} className={seen ? 'vo on' : 'vo'}>
      <svg width="0" height="0"><linearGradient id="vo-face" x1="1" x2="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#e6f3d0" /></linearGradient></svg>
      <div className="vo-lean"><div className="vo-press">
        <i className="vo-ground" />
        {[-207, -204, -201, -198, -195, -192, -189, -186].map((x, i) => <Side key={x} x={x} i={i} face={i === 7} />)}
        <i className="vo-back" />
        <div className="vo-plane vo-in"><div>{jobs.map((j, n) => <Sheet key={n} n={n} kind="brief"><Brief lines={j.brief} /></Sheet>)}</div></div>
        <div className="vo-plane vo-mid"><div>{jobs.map((j, n) => <Sheet key={n} n={n} kind="plan">{j.plan}</Sheet>)}</div></div>
        <i className="vo-tray" />
        <div className="vo-plane vo-out"><div>{jobs.map((j, n) => <Sheet key={n} n={n} kind="made">{j.made}</Sheet>)}</div></div>
        <Roller n={1} /><Roller n={2} />
        {[186, 189, 192, 195, 198, 201, 204, 207].map((x, i) => <Side key={x} x={x} i={i} face={i === 7} />)}
        {[1, 2].map((n) => <i key={n} className={`vo-cap vo-cap${n}`}><b /></i>)}
      </div></div>
    </div>
  )
}
