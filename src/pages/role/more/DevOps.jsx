import './devops.css'
import { Check } from '../../../icons.js'
import { Amount, Bars, Go, To } from '../../careers/actKit.jsx'
import { Lines, Tick, at } from '../workKit.jsx'

// Everything drawn for this role.
// stage: [component, class prefix] for the top of its page; work: three [title, drawing] for its "doing" list;
// emblem: five [piece, [from x, from y]] on 160 x 160; act: its turn on the careers page's payment screen (64 x 44 em).

const units = [0, 1, 2, 3, 4]
const Rack = ({ name, children }) => (
  <div className={`ro-de-rack ro-de-${name}`}>
    <i className="ro-de-roof" /><i className="ro-de-flank" /><i className="ro-de-flank ro-de-other" />
    <div className="ro-de-front"><em>{children}</em>{units.map((i) => <div key={i} className="ro-de-unit" style={{ '--serve': `ro-de-${name}${i}` }}><i className="ro-de-on" />{name === 'new' && i === 4 && <i className="ro-de-fault" />}</div>)}</div>
  </div>
)
// Releasing as one calm movement: a slider hands the traffic from the running version to the new one, and can always hand it back.
const Stage = () => (
  <div className="ro-de-room">
    <i className="ro-de-floor" />
    <Rack name="now">Version 1</Rack><Rack name="new">Version 2</Rack>
    <div className="ro-de-desk">
      <i className="ro-de-lip" /><i className="ro-de-end" /><i className="ro-de-end ro-de-other" />
      <div className="ro-de-keys">{['Build', 'Test', 'Live'].map((t, i) => <div key={t} className="ro-de-key"><i style={{ '--lit': `ro-de-key${i}` }} /><em>{t}</em></div>)}</div>
      <div className="ro-de-slot"><i /></div><div className="ro-de-marks">{Array.from({ length: 11 }, (_, i) => <i key={i} />)}</div>
      <div className="ro-de-knob"><i className="ro-de-kback" /><i className="ro-de-kleft" /><i className="ro-de-kside" /><i className="ro-de-kfront" /><i className="ro-de-ktop" /></div>
    </div>
  </div>
)
export const stage = [Stage, 'ro-de']

export const work = [
  // The branch joins, and the change goes down the road by itself.
  ['From Merge to Live, Untouched', <g className="ro-de-w">
    <path className="ln s-ln thick" d="M34 24v186" /><path className="ln c-ln thick ro-draw" pathLength="1" style={at(0.2, 0, 0, { '--t': '.7s' })} d="M84 30v24c0 28-50 18-50 50" />
    <circle className="white ro-de-dot" cx="84" cy="30" r="8" /><text x="100" y="35">Your Change</text>
    <g className="ro-pop" style={at(0.8)}><circle className="c" cx="34" cy="104" r="9" /></g><text x="16" y="230" className="ro-de-deep">Main</text>
    <path className="ln s-ln thick" d="M44 104h50M194 118v84" />
    {['Build', 'Test', 'Live'].map((t, i) => <g key={t} transform={`translate(0 ${i * 57})`}><rect className="card" x="94" y="60" width="200" height="48" rx="15" /><text className="big" x="150" y="89.500">{t}</text><Tick x={270} y={84} d={1.6 + i * 0.8} /></g>)}
    <g className="ro-de-parcel"><rect className="c" x="106" y="184" width="28" height="28" rx="8" /><path className="ln w" d="M106 194h28M120 184v10" /></g>
  </g>],
  // Everything on the right is gone, and the file alone brings it back.
  ['Rebuild It From a File', <g className="ro-de-w">
    <rect className="card" x="14" y="24" width="122" height="192" rx="18" /><text x="28" y="50">Setup File</text>
    {[['network', 72], ['server a', 114], ['server b', 142], ['database', 184]].map(([t, y], i) => <g key={t}><rect className="p" x="22" y={y - 13} width="106" height="25" rx="8" /><rect className="s ro-flash" style={at(1 + i * 0.5, 0, 0, { '--t': '.6s' })} x="22" y={y - 13} width="106" height="25" rx="8" /><text className="mono" x="32" y={y + 4}>{t}</text></g>)}
    <rect className="hole" x="152" y="24" width="154" height="192" rx="18" />
    <g className="ro-pop" style={at(1.2)}><rect className="card" x="152" y="24" width="154" height="192" rx="18" /><text x="168" y="49">Network</text></g>
    <path className="ln s-ln thick ro-show" style={at(2.8)} d="M194 112v22h70v-22M229 134v24" />
    {[0, 1].map((i) => <g key={i} className="ro-move ro-fade" style={at(1.7 + i * 0.5, -70, 0, { '--t': '.5s' })}><rect className="c" x={164 + i * 70} y="64" width="60" height="50" rx="11" /><path className="ln w" d={`M${176 + i * 70} 81h18M${176 + i * 70} 97h18M${210 + i * 70} 81h.1M${210 + i * 70} 97h.1`} /></g>)}
    <g className="ro-move ro-fade" style={at(2.7, -100, 0, { '--t': '.5s' })}><path className="c" d="M199 160v34c0 14 60 14 60 0v-34z" /><ellipse className="s" cx="229" cy="160" rx="30" ry="9" /><path className="ln w" d="M199 177c0 14 60 14 60 0" /></g>
    <g className="ro-gone" style={at(0.7)}><rect className="card" x="152" y="24" width="154" height="192" rx="18" /><text x="168" y="49">Network</text><path className="ln s-ln thick" d="M194 112v22h70v-22M229 134v24" /><rect className="t" x="164" y="64" width="60" height="50" rx="11" /><rect className="t" x="234" y="64" width="60" height="50" rx="11" /><path className="t" d="M199 160v34c0 14 60 14 60 0v-34c0-12-60-12-60 0z" /></g>
  </g>],
  // The line climbs, the alarm answers long before anybody would feel it, and the line comes back down.
  ['Catch It Before Users Do', <g className="ro-de-w">
    <rect className="card" x="14" y="20" width="292" height="200" rx="20" />
    <rect className="bad-soft" x="26" y="32" width="268" height="40" rx="11" /><text className="ro-de-red" x="40" y="57">Users Would Notice</text><path className="ln red" strokeDasharray="5 6" d="M26 78h268" />
    <path className="ln s-ln" d="M26 200h268" />
    <path className="ln c-ln ro-draw" strokeWidth="4" style={at(0.3, 0, 0, { '--t': '3s', '--e': 'linear' })} pathLength="1" d="M30 182l16-4 14 5 16-6 14 4 16-4c22-8 30-34 46-62 6-10 14-10 20 0 16 28 26 56 44 62l16 4 14-5 16 4 14-3 14 3" />
    <g className="ro-pop" style={at(1.7)}><rect className="c" x="50" y="100" width="70" height="30" rx="10" /><text className="on" x="85" y="120" textAnchor="middle">Alert</text></g>
    <g className="ro-pop" style={at(2.5)}><rect className="card edge" x="194" y="96" width="102" height="34" rx="11" /><Tick x={210} y={113} d={2.6} r={8} /><text x="224" y="118">Restored</text></g>
  </g>],
]

// A cloud in four parts, and the way up to it.
export const emblem = [
  [<path className="e1" d="M13.500 91A28 28 0 0 0 40 128H65V103H43V98L49.500 91z" />, [-14, 8]],
  [<path className="e2" d="M15.800 86A28 28 0 0 1 32.300 73.100A38 38 0 0 1 77.500 30.700V61L54 86z" />, [-10, -12]],
  [<path className="e3" d="M70 146V98H50L80 66L110 98H90V146z" />, [0, 16]],
  [<path className="e1" d="M82.500 32.100A38 38 0 0 1 107.500 61.700A34 34 0 0 1 151 86H106L82.500 61z" />, [10, -12]],
  [<path className="e2" d="M151.900 91A34 34 0 0 1 118 128H95V103H117V98L110.500 91z" />, [14, 8]],
]

// One server goes down in the middle of a payment. The next one takes over, and the screen above never stops.
export const act = (
  <div className="ro-de-calm">
    <div className="ro-de-pay"><div><To /><Go>Send</Go></div><div><Amount /><span className="ro-de-sent"><Check weight="bold" /><em>Payment Sent</em></span></div></div>
    {[0, 1, 2].map((i) => <i key={i} className="ro-de-cable" style={{ '--i': i }} />)}
    <i className="ro-de-flow ro-de-flow1" /><i className="ro-de-flow ro-de-flow2" />
    {['Server 1', 'Server 2', 'Server 3'].map((t, i) => (
      <div key={t} className={`ro-de-box ro-de-box${i}`} style={{ '--i': i }}>{i === 0 && <i className="ro-de-ill" />}<b>{t}</b><Bars w={[9]} />
        <span className="ro-de-state">{i ? <em>Running</em> : <><em className="ro-de-ok">Running</em><em className="ro-de-down">Down</em><em className="ro-de-again">Restarting</em></>}</span></div>
    ))}
  </div>
)
