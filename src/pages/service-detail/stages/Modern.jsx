import { useRef } from 'react'
import { Package, Receipt, ShoppingBag, UsersThree } from '@phosphor-icons/react'
import { useSeen } from '../../../components/useSeen.js'
import { useLean } from '../../../components/useLean.js'
import './modern.css'

const u = (n) => `calc(var(--u) * ${n})`
// What the business stands on: one block under each corner.
const parts = [['Orders', ShoppingBag], ['Stock', Package], ['Invoices', Receipt], ['Customers', UsersThree]]
const B = 146, H = 84, SLAB = 14, HOUSE = 264, TALL = 192, TOWER = 78, NECK = 58

/* A standing face of a box: w by h, its foot at height y, turned to look towards side f (a quarter turn each) and pushed out by z.
   --f also tells modern.css when the sun leaves that side. */
const Side = ({ w, h, y = 0, z, f = 0, k = 0, on = 0, className = '', children }) => (
  <div className={`vn-side ${className}`} style={{ width: u(w), height: u(h), left: u(-w / 2), top: u(-y - h), '--f': k + f + on, transform: `rotateY(${f * 90}deg) translateZ(${u(z)})` }}>{children}</div>
)
const Flat = ({ w, y, className, children }) => <div className={`vn-flat ${className}`} style={{ width: u(w), height: u(w), left: u(-w / 2), top: u(-w / 2), transform: `translateY(${u(-y)}) rotateX(90deg)` }}>{children}</div>

const stones = [[0, 0, 52], [54, 0, 58], [114, 0, 32], [0, 29, 30], [32, 29, 62], [96, 29, 50], [0, 58, 58], [60, 58, 44], [106, 58, 40]]
const tones = ['#c5bcd0', '#b4a9c2', '#bdb3c9', '#aca0bb', '#c0b6cc', '#b1a5bf', '#b8adc5', '#a99db8', '#beb4ca']
const OldFace = ({ name, Icon }) => (
  <svg viewBox="0 0 146 84">
    <path fill="#8d80a0" d="M0 0h146v84H0z" />
    {stones.map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height="27" rx="3" fill={tones[i]} /><path d={`M${x + 3} ${y + 1}h${w - 6}`} stroke="#fff" strokeOpacity=".45" strokeWidth="1.5" /></g>)}
    <path d="M126 0l-7 13 6 9-11 14 4 11M22 84l5-12-6-9" fill="none" stroke="#5f5175" strokeWidth="1.8" strokeLinejoin="round" /><path d="M146 66l-9 6 3 12h6zM0 0h11L4 9 0 8z" fill="#7a6c8f" />
    <Icon x="11" y="11" width="28" height="28" weight="bold" color="#4a3c60" /><text x="12" y="70" fill="#33264a" className={name.length > 8 ? 'vn-long' : undefined}>{name}</text>
  </svg>
)
const NewFace = ({ name, Icon }) => (
  <>
    <svg viewBox="0 0 146 84">
      <path fill="url(#vn-new)" d="M0 0h146v84H0z" /><path d="M0 0h146v84z" fill="#fff" fillOpacity=".07" /><path d="M0 1.500h146M1 0v84M145 0v84" stroke="#fff" strokeOpacity=".5" strokeWidth="1.6" />
      <Icon x="11" y="11" width="28" height="28" weight="fill" color="#fff" /><text x="12" y="70" fill="#fff" className={name.length > 8 ? 'vn-long' : undefined}>{name}</text>
      <rect x="92" y="20" width="42" height="8" rx="4" fill="#5f0c70" fillOpacity=".5" />
    </svg>
    <i className="vn-lamp" />
  </>
)

// The rooms behind the windows, lit all the time, with people at work in them.
const Person = ({ row, n }) => <i className={`vn-person vn-walk${n}`} style={{ top: u(row) }}><svg viewBox="0 0 16 30"><circle cx="8" cy="5.500" r="4.600" /><path d="M1.500 30V18a6.500 6.500 0 0 1 13 0v12z" /></svg></i>
const Rooms = ({ kind }) => (
  <>
    <svg viewBox="0 0 236 192">
      <path fill="url(#vn-lit)" d="M0 0h236v72H0z" /><path fill="url(#vn-lit)" d="M0 72h236v54H0z" /><path fill="url(#vn-lit)" d="M0 126h236v66H0z" />
      {[20, 78].map((y, r) => <g key={y} fill="#d98a2b">{(r + kind) % 2 ? [8, 132].map((x) => <g key={x}><path d={`M${x} ${y + 26}h76v4h-6v16h-4V${y + 30}h-56v16h-4V${y + 30}h-6z`} /><path d={`M${x + 24} ${y + 10}h26v14h-26z`} fill="#fffaf0" /></g>) : <><path d={`M14 ${y + 4}h70v4H14zM14 ${y + 19}h70v4H14zM14 ${y + 34}h70v4H14z`} />{[18, 27, 34, 50, 58, 70].map((x, i) => <path key={x} d={`M${x} ${y + 8 + (i % 2) * 15}h6v11h-6z`} fill={i % 3 ? '#b8562b' : '#0f8f80'} />)}<path d={`M150 ${y + 26}h66v5h-66z`} /></>}</g>)}
      {[44, 118, 192].map((x, i) => <g key={x}><path d={`M${x} 126v10`} stroke="#8a4a14" strokeWidth="1.5" /><path d={`M${x - 9} 143a9 8 0 0 1 18 0z`} fill={i === 1 ? '#9d27b0' : '#0f8f80'} /></g>)}
      <path d="M10 170h84v22H10zM150 166h76v26h-76z" fill="#d98a2b" />{[16, 34, 52, 72].map((x, i) => <path key={x} d={`M${x} ${158 + (i % 2) * 3}h13v${12 - (i % 2) * 3}h-13z`} fill={i % 2 ? '#0f8f80' : '#fffaf0'} />)}
    </svg>
    <Person row={34} n={1} /><Person row={91} n={2} /><Person row={153} n={3} />
  </>
)
// The wall is one sheet with the windows cut out of it, so the rooms behind show their depth when the house turns.
const hole = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`
const walls = [
  { holes: [20, 78, 136, 194].flatMap((x) => [[x, 22, 50, 40], [x, 80, 50, 40]]).concat([[20, 140, 134, 44], [178, 140, 62, 52]]), bars: 'M45 22v40M103 22v40M161 22v40M219 22v40M45 80v40M103 80v40M161 80v40M219 80v40M87 140v44M209 140v52' },
  { holes: [[20, 22, 104, 40], [140, 22, 104, 40], [20, 80, 104, 40], [140, 80, 104, 40], [20, 140, 224, 44]], bars: 'M55 22v40M89 22v40M175 22v40M209 22v40M55 80v40M89 80v40M175 80v40M209 80v40M76 140v44M132 140v44M188 140v44' },
]
const Wall = ({ kind }) => {
  const { holes, bars } = walls[kind], sheet = `M0 0h264v192H0z${holes.map((h) => hole(...h)).join('')}`
  return (<>
    <svg viewBox="0 0 264 192">
      <path fill="url(#vn-wall)" fillRule="evenodd" d={sheet} />
      <path d={bars} stroke="#fff" strokeWidth="3" />{holes.map(([x, y, w, h]) => <g key={`${x}${y}`}><path d={`M${x} ${y + h}V${y}h${w}`} fill="none" stroke="#7b4a92" strokeOpacity=".38" strokeWidth="2.5" />{y + h < 190 && <path d={`M${x - 4} ${y + h + 1.5}h${w + 8}`} stroke="#fff" strokeWidth="4" />}</g>)}
      <path d="M0 0h264v9H0z" fill="#fff" /><path d="M0 10h264M0 129h264" stroke="#c79fd8" strokeOpacity=".7" strokeWidth="1.5" />
      {kind === 0 && <path d="M203 166v9M215 166v9" stroke="#7b2a8c" strokeWidth="3" strokeLinecap="round" />}
    </svg>
    <svg className="vn-shade" viewBox="0 0 264 192"><path fillRule="evenodd" d={sheet} /></svg>
  </>)
}
const Clock = () => (
  <>
    <svg viewBox="0 0 78 58"><path fill="url(#vn-wall)" d="M0 0h78v58H0z" /><circle cx="39" cy="30" r="23" fill="#7b1d8c" /><circle cx="39" cy="30" r="19.500" fill="url(#vn-lit)" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M39 13.500v3.500" transform={`rotate(${i * 30} 39 30)`} stroke="#7b1d8c" strokeWidth="1.6" />)}</svg>
    <i className="vn-hand vn-hour" /><i className="vn-hand vn-minute" />
  </>
)

/* A business stands on four old blocks. One corner at a time comes to the front, its block is pulled out and a new one takes its place,
   while the lights stay on, people keep working and the clock keeps going. The corner at the back cannot be seen, so there the round starts again. */
export default function Modern() {
  const el = useRef(null), seen = useSeen(el, 0.1)
  useLean(el)
  return (
    <div ref={el} className={seen ? 'vn on' : 'vn'}>
      <svg className="vn-defs"><defs>
        <linearGradient id="vn-new" x2=".4" y2="1"><stop stopColor="#d650ee" /><stop offset="1" stopColor="#9a22ae" /></linearGradient>
        <linearGradient id="vn-lit" x2="0" y2="1"><stop stopColor="#fff6d6" /><stop offset="1" stopColor="#ffc861" /></linearGradient>
        <linearGradient id="vn-wall" x2="0" y2="1"><stop stopColor="#fffdff" /><stop offset="1" stopColor="#f1e2f9" /></linearGradient>
      </defs></svg>
      <div className="vn-tilt"><div className="vn-come">
        <div className="vn-ground" />
        <div className="vn-turn">
          {parts.map(([name, Icon], k) => (
            <div key={name} className="vn-quarter" style={{ '--k': k, transform: `rotateY(${k * 90}deg)` }}>
              <div className="vn-corner">
                <div className="vn-block vn-old">
                  <div className="vn-under" />
                  <Side k={k} w={B} h={H} z={B / 2}><OldFace {...{ name, Icon }} /></Side><Side k={k} f={-1} w={B} h={H} z={B / 2}><OldFace {...{ name, Icon }} /></Side><Side k={k} f={2} w={B} h={H} z={B / 2} className="vn-rough" />
                  <Flat w={B} y={H} className="vn-rough" />
                </div>
                <div className="vn-block vn-fresh">
                  <div className="vn-under" />
                  <Side k={k} w={B} h={H} z={B / 2}><NewFace {...{ name, Icon }} /></Side><Side k={k} f={-1} w={B} h={H} z={B / 2}><NewFace {...{ name, Icon }} /></Side><Side k={k} f={1} w={B} h={H} z={B / 2} className="vn-sheer" />
                  <Flat w={B} y={H} className="vn-sheer" />
                </div>
              </div>
              <Side k={k} w={B * 2 + 8} h={SLAB} y={H} z={B + 4} className="vn-slab" />
              <Side k={k} w={HOUSE - 28} h={TALL} y={H + SLAB} z={HOUSE / 2 - 14} className="vn-rooms"><Rooms kind={k % 2} /></Side>
              <Side k={k} w={HOUSE} h={TALL} y={H + SLAB} z={HOUSE / 2} className="vn-wall"><Wall kind={k % 2} /></Side>
              {k % 2 === 1 && <div className="vn-awning" style={{ width: u(236), height: u(26), left: u(-118), top: u(-H - SLAB - 60), transform: `translateZ(${u(HOUSE / 2 + 0.5)}) rotateX(58deg)` }} />}
              <Side k={k} w={TOWER} h={NECK} y={H + SLAB + TALL} z={TOWER / 2} className="vn-tower"><Clock /></Side>
              <Side k={k} w={TOWER + 14} h={9} y={H + SLAB + TALL + NECK} z={TOWER / 2 + 7} className="vn-cap" />
            </div>
          ))}
          <Flat w={B * 2 + 8} y={H + SLAB} className="vn-step" />
          <Flat w={HOUSE} y={H + SLAB + TALL} className="vn-roof"><svg viewBox="0 0 264 264"><path fill="#fff" d="M0 0h264v264H0z" /><path fill="#d9b8e6" d="M9 9h246v246H9z" /><path fill="#e6cdf0" d="M14 14h241v241H14z" />{[[26, 26], [182, 26], [26, 182], [182, 182]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x - 3} y={y - 3} width="62" height="62" rx="5" fill="#fff" /><rect x={x} y={y} width="56" height="56" rx="3" fill="url(#vn-lit)" /><path d={`M${x + 28} ${y}v56M${x} ${y + 28}h56`} stroke="#fff" strokeWidth="3" /></g>)}</svg></Flat>
          <Flat w={TOWER + 14} y={H + SLAB + TALL + NECK + 9} className="vn-lid" />
        </div>
      </div></div>
    </div>
  )
}
