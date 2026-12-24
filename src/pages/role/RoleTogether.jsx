import { useEffect, useRef, useState } from 'react'
import { still, useSeen } from '../../components/useSeen.js'

const at = (d, x = 0, y = 0) => ({ '--d': `${d}s`, '--x': `${x}px`, '--y': `${y}px` })
const Hand = ({ x, y, d, from, name, cls, width }) => (
  <g transform={`translate(${x} ${y})`}><g className="ro-move" style={at(d, ...from)}><path className={`cursor ${cls}`} d="M0 0l6 18 4-7.500 7.500-4z" /><rect className={cls} x="13" y="15" width={width} height="24" rx="9" /><text className="on" x={13 + width / 2} y="31" textAnchor="middle">{name}</text></g></g>
)

// How we work, in one drawing: both crafts build the same page, a real task runs through it, and it is reviewed once it is live.
export default function RoleTogether() {
  const box = useRef(null)
  const seen = useSeen(box)
  const [run, setRun] = useState(0)
  useEffect(() => {
    if (!seen || still()) return
    const timer = setInterval(() => setRun((n) => n + 1), 7500)
    return () => clearInterval(timer)
  }, [seen])
  return (
    <div className={seen ? 'ro-together met' : 'ro-together'} ref={box}>
      <div><h2>How We Work</h2><p>We bring design and engineering together early, test ideas against real workflows and make time to review what worked after launch.</p></div>
      <svg key={run} viewBox="0 0 360 250" aria-hidden="true">
        <rect className="card" x="50" y="20" width="260" height="176" rx="22" />
        <g className="ro-move ro-fade" style={at(0.7, -30, -20)}><rect className="d-soft" x="66" y="36" width="104" height="96" rx="14" /><circle className="d" cx="118" cy="84" r="22" /></g>
        <g className="ro-move ro-fade" style={at(1, 34, 20)}><rect className="n-soft" x="182" y="36" width="112" height="26" rx="9" /><rect className="n-soft" x="182" y="71" width="112" height="26" rx="9" /><rect className="n" x="182" y="106" width="112" height="26" rx="9" /></g>
        <path className="ln s-ln" d="M82 164h196" /><path className="ln n-ln ro-draw" pathLength="1" style={at(2.4, 0, 0)} d="M82 164h196" />
        {[82, 180, 278].map((x, i) => <g key={x}><circle className="n-soft" cx={x} cy="164" r="11" /><g transform={`translate(${x} 164)`}><g className="ro-pop" style={at(2.4 + i * 0.35)}><circle className="n" r="11" /><path className="ln w" d="M-4 .3l2.800 2.900 5.400-6" /></g></g></g>)}
        <Hand x={136} y={96} d={0.2} from={[-90, 60]} name="Design" cls="d" width={62} />
        <Hand x={264} y={62} d={0.4} from={[-8, 118]} name="Engineering" cls="n" width={92} />
        <rect className="slot" x="103" y="207" width="154" height="32" rx="11" />
        <g className="ro-move ro-fade" style={at(3.8, 0, 14)}><rect className="live" x="102" y="206" width="156" height="34" rx="12" /><text className="on" x="180" y="227.500" textAnchor="middle">Reviewed After Launch</text></g>
      </svg>
    </div>
  )
}
