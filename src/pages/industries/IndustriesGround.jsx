import { useRef } from 'react'
import { industryApproach } from '../../pagedata.js'
import { useSeen } from '../../components/useSeen.js'

// The three things we learn, as the pieces that travel through the whole drawing.
const glyphs = [
  <path d="M-6 -4h5v8h7M3 1l3 3-3 3" />,
  <path d="M0 -7l6 2.500v4c0 4-3 6.500-6 7.500-3-1-6-3.500-6-7.500v-4z" />,
  <><circle cy="-3" r="3" /><path d="M-6 6a6 6 0 0 1 12 0" /></>,
]
const Piece = ({ n, x, y, className = '' }) => (
  <g transform={`translate(${x} ${y})`}><g className={`in-piece in-p${n} ${className}`} style={{ '--n': n }}><rect x="-13" y="-13" width="26" height="26" rx="8" />{glyphs[n]}</g></g>
)
const layers = [190, 267, 344]
const Earth = ({ x = 0, w = 400 }) => layers.map((y, n) => <rect key={y} className={`in-earth in-earth-${n}`} x={x} y={y} width={w} height={n === 2 ? 150 : 78} />)
const Pane = ({ x, y, w, h }) => (
  <><rect className="in-pane" x={x} y={y} width={w} height={h} rx="16" />{[0, 1, 2].map((n) => <rect key={n} className="in-tool" x={x + 16 + n * 13} y={y + 14} width="8" height="4" rx="2" />)}</>
)

const scenes = [
  // Understand: a lift goes down through the layers and brings one piece up from each.
  <>
    <Earth />
    {['Workflows', 'Regulations', 'People'].map((name, n) => <text key={name} x="30" y={layers[n] + 44}>{name}</text>)}
    <rect className="in-shaft" x="248" y="190" width="104" height="240" />
    {[0, 1, 2].map((n) => <rect key={n} className="in-pocket" x="206" y={layers[n] + 25} width="26" height="26" rx="8" />)}
    {[0, 1, 2].map((n) => <Piece key={n} n={n} x={219} y={layers[n] + 38} className="in-found" />)}
    <path className="in-frame" d="M258 190l34-82h16l34 82M273 154h54" />
    <g clipPath="url(#in-below)"><path className="in-cable in-lift" d="M300 -110V364" /></g>
    <clipPath id="in-below"><path d="M240 104h120v330H240z" /></clipPath>
    <g className="in-lift"><rect className="in-cabin" x="252" y="364" width="96" height="36" rx="10" />
      <g className="in-train">{[0, 1, 2].map((n) => <Piece key={n} n={n} x={329 - n * 29} y={382} className="in-aboard" />)}</g>
    </g>
    <rect className="in-wheel" x="288" y="98" width="24" height="14" rx="7" />
  </>,
  // Design: the pieces arrive and become the day's tasks, done one after another.
  <>
    <Earth />
    <Pane x={80} y={22} w={240} h={168} />
    {[0, 1, 2].map((n) => (
      <g key={n} style={{ '--n': n }}>
        <g className={`in-task in-t${n}`}><rect className="in-word" x="142" y={62 + n * 42} width={[96, 78, 88][n]} height="7" rx="3.500" /><rect className="in-word in-less" x="142" y={74 + n * 42} width={[58, 66, 46][n]} height="6" rx="3" /></g>
        <g transform={`translate(292 ${71 + n * 42})`}><circle className="in-ring" r="10" /><g className={`in-done in-d${n}`}><circle r="11" /><path d="M-4.500 .5l3 3 6-6.500" /></g></g>
      </g>
    ))}
    {[0, 1, 2].map((n) => <Piece key={n} n={n} x={114} y={71 + n * 42} className="in-arrive" />)}
    <path className="in-hand" d="M294 158l7 21 4.200-8.300 8.300-4.200z" />
  </>,
  // Engineer: the ground shifts, each leg takes it up and the app stays level.
  <>
    {[0, 1, 2].map((n) => (
      <g key={n} className={`in-shift in-s${n}`}>
        <Earth x={n * 134 - 0.5} w={135} />
        <rect className="in-rod" x={62 + n * 134} y="96" width="10" height="90" /><rect className="in-foot" x={50 + n * 134} y="183" width="34" height="8" rx="4" />
      </g>
    ))}
    {[0, 1, 2].map((n) => <rect key={n} className={`in-sleeve in-p${n}`} x={57 + n * 134} y="100" width="20" height="46" rx="6" />)}
    <Pane x={36} y={14} w={328} h={104} />
    {[0, 1, 2].map((n) => (
      <g key={n} className={`in-tile in-m${n}`}><rect className="in-card" x={52 + n * 101} y="42" width="93" height="62" rx="12" /><Piece n={n} x={73 + n * 101} y={63} /><rect className="in-word" x={60 + n * 101} y="86" width={[62, 48, 56][n]} height="6" rx="3" /></g>
    ))}
  </>,
]

function Step({ n }) {
  const [title, text] = industryApproach[n]
  const box = useRef(null)
  const seen = useSeen(box, 0.3)
  return (
    <li className={seen ? 'seen' : ''} ref={box}>
      <div><h3>{title}</h3><p>{text}</p></div>
      <svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMin slice" aria-hidden="true">{scenes[n]}</svg>
    </li>
  )
}

// One cut through the ground across all three steps; on wide screens the pieces cross from one step into the next.
export default function IndustriesGround() {
  return <ol className="in-ground">{industryApproach.map(([title], n) => <Step key={title} n={n} />)}</ol>
}
