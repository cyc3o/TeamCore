import './backend.css'
import { CalendarCheck, Package } from '@phosphor-icons/react'
import { Check, X } from '../../../icons.js'
import { Amount, Bars, Go, To } from '../../careers/actKit.jsx'
import { Cursor, Lines, Tick, at } from '../workKit.jsx'

// Everything drawn for this role.
// stage: [component, class prefix] for the top of its page; work: three [title, drawing] for its "doing" list;
// emblem: five [piece, [from x, from y]] on 160 x 160; act: its turn on the careers page's payment screen (64 x 44 em).

// Records on one track of the open disc. All measured in degrees.
const Track = ({ r, dash }) => <circle cx="170" cy="170" r={r} pathLength="360" strokeDasharray={dash} />
const Found = ({ turn, color }) => <circle cx="170" cy="170" r="138" pathLength="360" strokeDasharray="22 338" stroke={color} transform={`rotate(${turn - 11} 170 170)`} />
const Disc = ({ name, face }) => (
  <div className={`ro-ba-disc ro-ba-${name}`}>
    <svg className="ro-ba-side" viewBox="0 0 340 200"><path d="M0 65v67a170 65 0 0 0 340 0V65z" fill="url(#ro-ba-wall)" /><path d="M0 65a170 65 0 0 0 340 0" fill="none" stroke="#ffffff8c" strokeWidth="3" /><path className="ro-ba-lamps" d="M150 171h40M206 168l22-3" /></svg>
    <div className="ro-ba-face">{face}</div>
  </div>
)
// The question has the shape of the gap in the screen; the database gives it back filled in.
const Trip = ({ n, icon, children }) => (
  <div className={`ro-ba-trip ro-ba-trip${n}`}><span className="ro-ba-ask">?</span><span className="ro-ba-answer">{icon}<em>{children}</em></span></div>
)
const Stage = () => (
  <div className="ro-ba-room">
    <svg width="0" height="0"><defs><linearGradient id="ro-ba-wall"><stop stopColor="#0a6977" /><stop offset=".3" stopColor="#25a9ba" /><stop offset=".55" stopColor="#0c7c8c" /><stop offset="1" stopColor="#064a55" /></linearGradient></defs></svg>
    <div className="ro-ba-shade" />
    <Disc name="low" face={<svg viewBox="0 0 340 340"><circle cx="170" cy="170" r="170" fill="#0a6977" /></svg>} />
    <Disc name="mid" face={<svg className="ro-ba-ring" viewBox="0 0 340 340"><circle cx="170" cy="170" r="168" fill="#f3fcfd" />
      <g fill="none" strokeWidth="32" stroke="#a5dde5"><Track r={138} dash="22 4 34 4 14 4 40 4 22 4 28 4 46 4 18 4 30 4 40 4 22 4" /><Track r={98} dash="30 6 48 6 24 6 60 6 36 6 20 6 50 6 40 6" /><Track r={58} dash="60 10 90 10 40 10 130 10" />
        <g stroke="#f3fcfd" strokeWidth="34"><Found turn={20} /><Found turn={-60} /></g><Found turn={20} color="#0c7c8c" /><Found turn={-60} color="#f0a01c" /></g>
      <circle cx="170" cy="170" r="22" fill="#0c7c8c" /></svg>} />
    <Disc name="top" face={<svg viewBox="0 0 340 340"><defs><linearGradient id="ro-ba-lid" x2="1" y2="1"><stop stopColor="#e6fafc" /><stop offset="1" stopColor="#7ccbd6" /></linearGradient></defs><circle cx="170" cy="170" r="169" fill="url(#ro-ba-lid)" /><circle cx="170" cy="170" r="132" fill="none" stroke="#fff" strokeWidth="5" /><circle cx="170" cy="170" r="22" fill="#0c7c8c" /></svg>} />
    <div className="ro-ba-screen ro-ba-one"><em>Has It Shipped?</em><i className="ro-ba-gap" /><i className="ro-ba-line" /></div>
    <div className="ro-ba-screen ro-ba-two"><em>Is Friday Free?</em><i className="ro-ba-gap" /><i className="ro-ba-line" /></div>
    <Trip n={1} icon={<Package weight="fill" />}>On Its Way</Trip>
    <Trip n={2} icon={<CalendarCheck weight="fill" />}>It Is Free</Trip>
  </div>
)
export const stage = [Stage, 'ro-ba']

const rows = [0, 1, 2, 3, 4, 5]
export const work = [
  // Another engineer reads the page, copies the call and it works the first time.
  ['Make the API Explain Itself', <g className="ro-ba-w">
    <rect className="card" x="14" y="20" width="156" height="200" rx="18" /><text className="big" x="30" y="50">Get an Order</text>
    {[['You Send', 'order id', 66], ['You Get', 'status', 112]].map(([label, value, y]) => <g key={y}><rect className="p" x="24" y={y} width="136" height="40" rx="11" /><text x="34" y={y + 17}>{label}</text><text className="mono" x="34" y={y + 33}>{value}</text></g>)}
    <g className="ro-press" style={at(1.1)}><rect className="c" x="24" y="172" width="136" height="36" rx="11" /><text className="mono on" x="92" y="194.500" textAnchor="middle">getOrder(id)</text></g>
    <rect className="card" x="184" y="20" width="122" height="200" rx="18" /><text x="198" y="48">Their Code</text>
    <Lines x={198} y={64} w={[70, 88]} gap={15} h={7} /><rect className="hole" x="192" y="94" width="106" height="34" rx="10" />
    <g className="ro-move ro-fade" style={at(1.4, -153, 79)}><rect className="c plug" x="192" y="94" width="106" height="34" rx="10" /><text className="mono on" x="245" y="115.500" textAnchor="middle">getOrder(id)</text></g>
    <Lines x={198} y={142} w={[80, 52]} gap={15} h={7} />
    <Tick x={208} y={194} d={2.4} /><g className="ro-show" style={at(2.4)}><text x="225" y="199">It Works</text></g>
    <Cursor x={140} y={192} d={0.2} from={[40, 40]} />
  </g>],
  // Two people reach for one seat at the same moment. One gets it, and the other is told the truth.
  ['Two Changes, One Truth', <g className="ro-ba-w">
    <path className="ln s-ln" d="M83 142v-20h60v-14M237 142v-20h-60v-14" />
    <rect className="card" x="84" y="16" width="152" height="94" rx="18" /><text className="big" x="100" y="44">Seat 12</text>
    <path className="ln c-ln ro-lift" style={at(1.100)} d="M206 37v-5a6 6 0 0 1 12 0v5" /><rect className="c" x="202" y="36" width="20" height="15" rx="4.500" />
    <rect className="hole" x="98" y="60" width="124" height="36" rx="11" />
    {[[16, 'Reserved', 0], [170, 'Seat Taken', 1]].map(([x, text, late]) => (
      <g key={x}>
        <rect className="card" x={x} y="142" width="134" height="80" rx="18" />
        <g className="ro-gone" style={at(late ? 2.3 : 1.3)}><text x={x + 67} y="205" textAnchor="middle">Reserve Seat</text></g>
        <g className="ro-show" style={at(late ? 2.4 : 1.4)}><text x={x + 67} y={late ? 171 : 205} textAnchor="middle">{text}</text></g>
        {!late && <Tick x={x + 67} y={171} d={1.4} r={13} />}
        {late === 1 && <g className="ro-pop" style={at(2.7)}><rect className="p" x={x + 10} y="184" width="114" height="28" rx="9" /><text className="ro-ba-deep" x={x + 67} y="202.500" textAnchor="middle">See Free Seats</text></g>}
      </g>
    ))}
    <g className="ro-move" style={at(0.4, -77, 90, { '--t': '.7s' })}><rect className="c plug" x="98" y="60" width="124" height="36" rx="11" /><text className="on" x="160" y="83" textAnchor="middle">First Request</text></g>
    <g className="ro-ba-turned"><rect className="s" x="177" y="150" width="120" height="36" rx="11" /><text x="237" y="173" textAnchor="middle">Second Request</text></g>
  </g>],
  // Without an index every row is read. With one, the right row is opened straight away.
  ['Make the Slow One Fast', <g className="ro-ba-w">
    {rows.map((i) => <g key={i} className="ro-move" style={at(2.1 + i * 0.05, -22, 0, { '--t': '.4s' })}><rect className={i === 4 ? 'c' : 's'} x="158" y={52 + i * 27} width="24" height="21" rx="6" /></g>)}
    <rect className="card" x="14" y="18" width="156" height="204" rx="18" />
    {rows.map((i) => <g key={i}><rect className="p" x="24" y={50 + i * 27} width="136" height="23" rx="7" /><Lines x={34} y={58.5 + i * 27} w={[[66, 48, 74, 54, 62, 44][i]]} h={7} /></g>)}
    <text x="30" y="39">Orders</text>
    <g className="ro-ba-scan"><rect className="focus" x="22" y="156" width="140" height="27" rx="9" /></g>
    <rect className="c ro-show" style={at(2.75)} x="34" y="166.500" width="62" height="7" rx="3.500" />
    {[['Before', 40, 'bad', 88, 0.4, '1.6s'], ['Indexed', 132, 'c', 15, 2.55, '.2s']].map(([label, y, cls, width, d, t]) => (
      <g key={label}><rect className="card" x="194" y={y} width="112" height="76" rx="16" /><text x="206" y={y + 29}>{label}</text><rect className="p" x="206" y={y + 46} width="88" height="12" rx="6" /><rect className={`${cls} ro-ba-time`} style={at(d, 0, 0, { '--t': t })} x="206" y={y + 46} width={width} height="12" rx="6" /></g>
    ))}
  </g>],
]

// A database cut into its lid and four quarters.
const quarter = (y, side) => (side ? `M82.500 ${y + 20}V${y + 52}A54 20 0 0 0 134 ${y + 32}V${y}A54 20 0 0 1 82.500 ${y + 20}z` : `M77.500 ${y + 20}V${y + 52}A54 20 0 0 1 26 ${y + 32}V${y}A54 20 0 0 0 77.500 ${y + 20}z`)
export const emblem = [
  [<ellipse className="e1" cx="80" cy="36" rx="54" ry="21" />, [0, -14]],
  [<path className="e2" d={quarter(50, 0)} />, [-14, 0]], [<path className="e3" d={quarter(50, 1)} />, [14, 0]],
  [<path className="e2" d={quarter(90, 0)} />, [-14, 10]], [<path className="e3" d={quarter(90, 1)} />, [14, 10]],
]

// The connection drops halfway through a payment: the coin goes back, and the second try changes both accounts at once.
const Book = ({ className, name, w }) => <div className={`ro-ba-book ${className}`}><b>{name}</b><Bars w={w} /><span className="ro-ba-kept"><Check weight="bold" /></span></div>
export const act = (
  <div className="ro-ba-pay">
    <div className="ro-ba-phone"><To /><Amount /><Bars w={[11, 8]} /><Go>Send</Go></div>
    <i className="ro-ba-wire" /><i className="ro-ba-wire ro-ba-wire2" />
    <Book className="ro-ba-from" name="Sender" w={[12, 8]} /><Book className="ro-ba-to" name="Receiver" w={[9, 13]} />
    <i className="ro-ba-money"><i className="cr-coin" /></i><span className="ro-ba-cut"><X weight="bold" /></span>
    <span className="ro-ba-word ro-ba-back"><em>Nothing Lost</em></span><span className="ro-ba-word ro-ba-both"><em>Both Saved</em></span>
  </div>
)
