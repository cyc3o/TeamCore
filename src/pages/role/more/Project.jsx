import { Amount, Fee, Go, Mark, To } from '../../careers/actKit.jsx'
import { Cursor, Lines, Tick, at } from '../workKit.jsx'
import './project.css'

// Everything drawn for this role.
// stage: [component, class prefix] for the top of its page; work: three [title, drawing] for its "doing" list;
// emblem: five [piece, [from x, from y]] on 160 x 160; act: its turn on the careers page's payment screen (64 x 44 em).

// A plan as a board of solid blocks. Building takes longer than planned and pushes the end past the release line;
// testing is lifted out and set down beside it, and the release holds. It rests on the plan that worked.
const Block = ({ name, x, lane, w, className = '', children }) => (
  <div className={`ro-prblock ${className}`} style={{ left: `${x}em`, top: `${1.6 + lane * 8}em`, width: `${w}em` }}>
    {children}<i className="ro-prside" /><i className="ro-prfront" /><div className="ro-prtop"><em>{name}</em></div>
  </div>
)
const Plan = () => (
  <div className="ro-prboard">
    <i className="ro-prshade" /><i className="ro-prslab" />
    {[0, 1, 2, 3].map((k) => <i key={k} className="ro-prlane" style={{ top: `${1 + k * 8}em` }} />)}
    <i className="ro-prline" />
    <Block name="Design" x={2} lane={0} w={12} />
    <Block name="Build" x={14} lane={1} w={14} className="ro-prbuild"><div className="ro-prmore"><i className="ro-prfront" /><div className="ro-prtop" /></div></Block>
    <Block name="Test" x={28} lane={2} w={9} className="ro-prtest" />
    <Block name="Launch" x={37} lane={3} w={8.4} className="ro-prlast" />
    <div className="ro-prsign"><em>On Track</em><div><em>At Risk</em></div></div>
  </div>
)
export const stage = [Plan, 'ro-pr']

const Flag = ({ x, y, d }) => <g transform={`translate(${x} ${y})`}><path className="ln ink" d="M0 0v-36" /><g className="ro-pop" style={at(d)}><path className="c" d="M1.200-36h24l-6 8.500 6 8.500h-24z" /></g></g>

export const work = [
  // One goal opens into the steps that lead to it, and the people doing them agree to each.
  ['Turn a Goal Into a Plan', <>
    <path className="ln s-ln ro-draw" pathLength="1" style={at(0.5)} d="M160 78v22" /><path className="ln s-ln ro-draw" pathLength="1" style={at(0.8)} d="M160 100H64a8 8 0 0 0-8 8v18" /><path className="ln s-ln ro-draw" pathLength="1" style={at(0.8)} d="M160 100v26" /><path className="ln s-ln ro-draw" pathLength="1" style={at(0.8)} d="M160 100h96a8 8 0 0 1 8 8v18" />
    <g className="ro-press" style={at(0.2)}><rect className="c" x="76" y="26" width="168" height="54" rx="17" /><text className="on big" x="112" y="58.500">The Client's Goal</text><path className="ln w" d="M94 65V43M94 43h9l-2.500 4 2.500 4h-9" /></g>
    {['First', 'Next', 'Then'].map((name, i) => (
      <g key={name} className="ro-move ro-fade" style={at(1.2 + i * 0.35, 0, -26)}>
        <rect className="card" x={12 + i * 104} y="126" width="88" height="88" rx="16" /><text x={26 + i * 104} y="153">{name}</text>
        <Lines x={26 + i * 104} y={166} w={[[48, 34], [40, 52], [54, 30]][i]} /><Tick x={82 + i * 104} y={198} d={2.6 + i * 0.35} />
      </g>
    ))}
  </>],
  // The report steps back; the thing itself comes forward and answers to a click.
  ['Show the Real Thing', <>
    <g transform="rotate(-6 80 130)"><rect className="card" x="26" y="42" width="116" height="156" rx="14" /><text x="42" y="70">Report</text><Lines x={42} y={84} w={[80, 66, 84, 58, 76, 48, 70]} gap={14} /></g>
    <g className="ro-move ro-fade" style={at(0.5, 90, 20)}>
      <rect className="ink-box" x="104" y="24" width="196" height="192" rx="24" /><rect className="card" x="111" y="31" width="182" height="178" rx="18" />
      <text className="big" x="128" y="60">Working Demo</text><rect className="p" x="125" y="74" width="154" height="76" rx="13" />
      {[26, 40, 32, 54, 46].map((h, i) => <g key={i} transform={`translate(${139 + i * 27} 142)`}><g className="ro-pop" style={at(2.4 + i * 0.09)}><rect className={i === 3 ? 'c' : 's'} y={-h} width="18" height={h} rx="5" /></g></g>)}
      <g className="ro-press" style={at(2.1)}><rect className="c" x="125" y="160" width="154" height="36" rx="12" /><text className="on" x="202" y="182.500" textAnchor="middle">Try It</text></g>
    </g>
    <Cursor x={236} y={182} d={1.2} from={[50, 40]} />
  </>],
  // The trouble is seen from far off, while there is still room to go around it.
  ['See Trouble Coming', <>
    <rect className="card" x="16" y="20" width="288" height="200" rx="20" />
    <path className="ln s-ln thick" d="M48 164h214" /><circle className="c" cx="48" cy="164" r="10" />
    <Flag x={264} y={164} d={3} />
    <g transform="translate(178 164)"><g className="ro-pop" style={at(0.5)}><rect className="bad" x="-17" y="-17" width="34" height="34" rx="10" /><path className="ln w" d="M-5.500-5.500l11 11M5.500-5.500l-11 11" /></g></g>
    <g transform="translate(178 202)"><text className="ro-show" style={at(0.6)} textAnchor="middle">Risk</text></g>
    <path className="ln c-ln thick ro-draw" pathLength="1" style={at(1.5, 0, 0, { '--t': '1.3s' })} d="M48 164h44a12 12 0 0 0 12-12v-44a12 12 0 0 1 12-12h104a12 12 0 0 1 12 12v44a12 12 0 0 0 12 12h20" />
    <g className="ro-move ro-fade" style={at(1.2, 0, 14)}><rect className="p" x="110" y="42" width="116" height="34" rx="11" /><text x="168" y="63.500" textAnchor="middle">Way Through</text></g>
  </>],
]

// A compass: everyone reading the same direction.
export const emblem = [
  [<path className="e1" fillRule="evenodd" d="M80 32a58 58 0 1 1 0 116 58 58 0 0 1 0-116zm0 16a42 42 0 1 0 0 84 42 42 0 0 0 0-84z" />, [0, 12]],
  [<path className="e3" d="M103 58L89.500 98 70.500 82z" />, [12, -12]],
  [<path className="e2" d="M57 122l13.500-40 19 16z" />, [-12, 12]],
  [<circle className="ec" cx="80" cy="90" r="6.500" />, [0, 0]],
  [<path className="e2" fillRule="evenodd" d="M80 6a13 13 0 0 1 8 23.200h-16A13 13 0 0 1 80 6zm0 7.500a5.500 5.500 0 1 0 0 11 5.500 5.500 0 0 0 0-11z" />, [0, -14]],
]

// The parts of the screen move from planned to working, one after another, and the client sees them come together.
export const act = (
  <div className="ro-prflow">
    <div className="ro-prcol"><b>Planned</b><i /></div><div className="ro-prcol"><b>In Progress</b><i /></div><div className="ro-prcol ro-prdone"><b>Working</b><i /></div>
    {[<To />, <Amount />, <Fee />, <Go>Send</Go>].map((part, k) => <div key={k} className={`ro-prcard ro-prk${k}`}>{part}<Mark /></div>)}
  </div>
)
