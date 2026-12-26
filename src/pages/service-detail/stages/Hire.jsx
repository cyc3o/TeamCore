import { useRef } from 'react'
import { Bug, Check, Code, Database, FileText, GitPullRequest, Key, Lightning, PlugsConnected, TestTube } from '@phosphor-icons/react'
import { useSeen } from '../../../components/useSeen.js'
import { useLean } from '../../../components/useLean.js'
import './hire.css'

// The floor is drawn from above in its own units (x along the work, y across the strands) and laid down by this one matrix; hire.css moves the tiles by it too.
const floor = 'matrix(.88 -.44 .8 .42 10 400)'
const strands = [['M0 26H500', '#1c2a5e', '#2f4186'], ['M0 78H500', '#2c50d8', '#4f77ff'], ['M0 130H500', '#0c7f70', '#1cab97'], ['M190 450V226Q190 182 234 182H500', '#c06a00', '#ffa31f']]
// The team's pieces of work: strand, turn in the row, icon.
const team = [[0, 0, Database], [0, 3, Bug], [0, 5, FileText], [1, 1, Key], [1, 4, TestTube], [1, 6, Lightning], [2, 0, FileText], [2, 2, PlugsConnected], [2, 5, Bug]]
// Two changes by the new engineer: what is replaced by what, what the team asks, and the reason that comes back.
const changes = [
  ['Retry a Payment', 'charge(order)', 'await status(order)', 'Why not just charge again?', 'The first one may have gone through.'],
  ['Check Access Live', 'cache(access)', 'await check(access)', 'Will that not be slower?', 'Slower, but access ends at once.'],
]

const Strand = ({ n, d, dark, light }) => (
  <svg className={`vh-strand vh-strand${n}`} viewBox="0 0 620 540">
    {Array.from({ length: 24 }, (_, i) => <g key={i} transform={`translate(0 ${18 - i * 0.75})`}><path d={d} transform={floor} stroke={dark} strokeWidth="46" /></g>)}
    <path d={d} transform={floor} stroke={light} strokeWidth="46" /><path d={d} transform={floor} stroke="#fff" strokeOpacity=".16" strokeWidth="26" />
  </svg>
)

// A team's strands of work run side by side. A new strand comes in from the side: its change is reviewed on the card above,
// the reason is given, it is approved, and the strand carries on in step with the others.
export default function Hire() {
  const el = useRef(null), seen = useSeen(el, 0.1)
  useLean(el)
  return (
    <div ref={el} className={seen ? 'vh on' : 'vh'}>
      <div className="vh-floor">
        <svg className="vh-shade" viewBox="0 0 620 540"><g transform="translate(6 46)">{[78, 72, 66, 60, 54, 48, 42, 36].map((w) => <g key={w} transform={floor}><path d="M0 78H500" strokeWidth={w + 104} /><path d={strands[3][0]} strokeWidth={w} /></g>)}</g></svg>
        {strands.map(([d, dark, light], i) => <Strand key={d} n={i} {...{ d, dark, light }} />)}
        {team.map(([lane, turn, Icon], i) => <div key={i} className={`vh-ride vh-lane${lane}`} style={{ '--turn': turn }}><div className="vh-tile"><Icon weight="fill" /></div></div>)}
        {[1, 2].map((n) => <div key={n} className={`vh-new vh-new${n}`}><div className="vh-tile"><Code weight="bold" /></div></div>)}
        <i className="vh-post" />
      </div>
      <div className="vh-air">
        {changes.map(([title, before, after, ask, why], i) => (
          <div key={title} className={`vh-card vh-card${i + 1}`}>
            <h3><GitPullRequest weight="bold" />{title}<b>In Review<b><Check weight="bold" />Approved</b></b></h3>
            <pre><del>{`- ${before}`}</del><ins>{`+ ${after}`}</ins></pre>
            <p className="vh-ask">{ask}</p><p className="vh-why">{why}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
