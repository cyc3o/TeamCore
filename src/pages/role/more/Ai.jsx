import { Package, Sparkle, Truck, UserCheck, WarningCircle } from '@phosphor-icons/react'
import { Go, Mark } from '../../careers/actKit.jsx'
import { Lines, Tick, at } from '../workKit.jsx'
import './ai.css'

// Everything drawn for this role.
// stage: [component, class prefix] for the top of its page; work: three [title, drawing] for its "doing" list;
// emblem: five [piece, [from x, from y]] on 160 x 160; act: its turn on the careers page's payment screen (64 x 44 em).

// Every roll holds the words a model could say next, with how likely each one is. The first word is the one that stays.
const rolls = [
  [['Your Order', 9], ['The Refund', 3], ['This Invoice', 2], ['The Shop', 2], ['A Courier', 3], ['The Parcel', 6]],
  [['Arrives Friday', 9], ['Arrives Today', 5], ['Is Delayed', 3], ['Was Returned', 1.5], ['Comes Soon', 4], ['Has Left', 6]],
  [['Time Not Set', 8], ['Around Noon', 6], ['By Nine', 3], ['At Midnight', 1.5], ['After Lunch', 4], ['Before Six', 5]],
]
const tags = [[Package, 'Order'], [Truck, 'Tracking']]

// An answer is rolled together word by word. Two parts have a source; the third is only a guess, so a person turns it to what is really known.
const Stage = () => (
  <div className="ro-airoom">
    <i className="ro-aiback" />
    <div className="ro-aiask"><Sparkle weight="fill" /><em>Where Is My Order?</em></div>
    {rolls.map((words, r) => (
      <div key={r} className="ro-airow" style={{ '--r': r }}>
        <div className="ro-airoll" style={{ animationName: `ro-airoll${r}` }}>
          {words.map(([word, likely], k) => <div key={word} className="ro-aiface" style={{ '--k': k }}><em>{word}</em><i style={{ width: `${likely * 0.75}em` }} /></div>)}
          <i className="ro-aicap" />
        </div>
        <i className="ro-aishade up" /><i className="ro-aishade" />
        {r === 2 && <i className="ro-aiguess" />}
        <i className="ro-aipin" />
        {r < 2
          ? <div className="ro-aitag" style={{ animationName: `ro-aitag${r}` }}>{(() => { const [Icon, name] = tags[r]; return <><Icon weight="fill" /><em>{name}</em></> })()}</div>
          : <><div className="ro-aitag ro-aibad"><WarningCircle weight="fill" /><em>No Source</em></div><div className="ro-aitag ro-aiman"><UserCheck weight="fill" /><em>Corrected</em></div></>}
      </div>
    ))}
  </div>
)
export const stage = [Stage, 'ro-ai']

const Doc = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} opacity=".7"><rect className="card" width="38" height="46" rx="9" /><Lines x={8} y={11} w={[22, 14, 18]} gap={10} h={4} /></g>
const Slip = ({ x, y, w, name }) => <><rect className="card edge" x={x} y={y} width={w} height="30" rx="10" /><text x={x + 12} y={y + 19.500}>{name}</text></>

export const work = [
  // Records lie where their meaning puts them. The question lands among them, and only its neighbours are read.
  ['Find the Right Record First', <>
    <Doc x={-12} y={96} /><Doc x={112} y={12} r={4} /><Doc x={288} y={18} r={-4} /><Doc x={292} y={128} r={3} /><Doc x={24} y={186} r={-3} /><Doc x={150} y={196} r={2} />
    {[['Returns', 26, 40, 'M100 72l34 32'], ['Refunds', 204, 52, 'M220 88l-24 18'], ['Warranty', 208, 152, 'M222 156l-28-18']].map(([name, x, y, line], i) => (
      <g key={name}>
        <path className="ln c-ln ro-draw" pathLength="1" style={at(1.4 + i * 0.25)} d={line} />
        <rect className="card" x={x} y={y} width="86" height="40" rx="13" />
        <g className="ro-pop" style={at(1.7 + i * 0.25)}><rect className="c" x={x} y={y} width="86" height="40" rx="13" /></g>
        <text x={x + 43} y={y + 24.500} textAnchor="middle">{name}</text><text className="on ro-show" style={at(1.8 + i * 0.25)} x={x + 43} y={y + 24.500} textAnchor="middle">{name}</text>
      </g>
    ))}
    <g className="ro-move ro-fade" style={at(0.4, -110, 70, { '--t': '1s' })}><rect className="ro-aiink" x="84" y="102" width="132" height="38" rx="19" /><text className="on" x="150" y="125.500" textAnchor="middle">Can I Return It?</text></g>
  </>],
  // The score has to clear the line before release. The measuring goes on, so the one dip afterwards is seen and put right.
  ['Measure Before and After', <>
    <rect className="card" x="18" y="18" width="284" height="204" rx="22" />
    <path className="p" d="M172 18h108a22 22 0 0 1 22 22v160a22 22 0 0 1-22 22H172z" />
    <path className="ln s-ln" strokeDasharray="1 7" d="M32 112h256" /><text x="34" y="102">Good Enough</text>
    <text x="34" y="206">Before</text><text x="188" y="206">After Release</text>
    <path className="ln c-ln ro-draw" pathLength="1" style={at(0.4, 0, 0, { '--t': '1.100s' })} d="M44 180L78 162L112 134L146 80" />
    <path className="ln c-ln ro-draw" pathLength="1" style={at(1.9, 0, 0, { '--t': '1.300s' })} d="M146 80L186 66L216 72L246 136L280 60" />
    {[[44, 180, 0.4], [78, 162, 0.7], [112, 134, 1], [146, 80, 1.4], [186, 66, 2.1], [216, 72, 2.3], [280, 60, 3.2]].map(([x, y, d]) => <g key={x} className="ro-pop" style={at(d)}><circle className="c rim" cx={x} cy={y} r="8" /></g>)}
    <g className="ro-pop" style={at(2.6)}><circle className="bad rim" cx="246" cy="136" r="10" /><path className="ln w" d="M246 131.500v5M246 140.500v.1" /></g>
    <g className="ro-pop" style={at(1.6)}><rect className="ro-aiink" x="136" y="24" width="72" height="26" rx="9" /><text className="on" x="172" y="41.500" textAnchor="middle">Release</text></g><path className="ln ink" opacity=".5" strokeDasharray="1 7" d="M172 58v154" />
  </>],
  // Small things go out by themselves. The one that costs something waits for a person.
  ['Know When to Ask a Person', <>
    <path className="ln s-ln thick" d="M82 120h16c14 0 8-55 26-55h8M82 120h16c14 0 8 55 26 55h8" />
    <rect className="card" x="124" y="16" width="178" height="98" rx="20" /><text x="140" y="40">Sent Right Away</text>
    <rect className="card" x="124" y="126" width="178" height="98" rx="20" /><text x="140" y="150">A Person Decides</text>
    {[['Reminder', 134, 54, 84, 0.4, 56], ['Receipt', 224, 54, 68, 1.1, 56], ['Refund', 134, 170, 70, 1.8, -54]].map(([name, x, y, w, d, dy]) => <g key={name} className="ro-move ro-fade" style={at(d, 50 - x - w / 2, 105 - y, { '--t': '1s' })}><Slip x={x} y={y} w={w} name={name} /></g>)}
    <Tick x={174} y={98} r={8} d={1.4} /><Tick x={258} y={98} r={8} d={2.1} />
    <g transform="translate(222 185)"><circle className="s" r="13" /><circle className="ro-aiink" cy="-4" r="4.500" /><path className="ro-aiink" d="M-8 9a8 7.500 0 0 1 16 0z" /></g>
    <g className="ro-press" style={at(3.1)}><rect className="c" x="242" y="170" width="50" height="30" rx="10" /><text className="on" x="267" y="189.500" textAnchor="middle">Yes</text></g>
    <rect className="c" x="16" y="84" width="70" height="72" rx="20" /><path className="white" d="M51 98c3 14 8 19 22 22-14 3-19 8-22 22-3-14-8-19-22-22 14-3 19-8 22-22z" />
  </>],
]

// a spark cut like a stone: four rays, and the small one that is still to come
const ray = (turn) => <g transform={`rotate(${turn} 72 88)`}><path className="e2" d="M72 84L58.500 70.500C66 60 70 42 72 20z" /><path className="e3" d="M72 84L85.500 70.500C78 60 74 42 72 20z" /></g>
export const emblem = [
  [ray(0), [0, -14]], [ray(90), [14, 0]], [ray(180), [0, 14]], [ray(270), [-14, 0]],
  [<path className="e1" d="M126 12c3 15 8 20 23 23-15 3-20 8-23 23-3-15-8-20-23-23 15-3 20-8 23-23z" />, [12, -12]],
]

// A spoken sentence fills in the payment. Where it could mean two things it asks, and nothing is paid until somebody says so.
const said = ['Pay the Rent', 'From Savings', 'On Friday']
export const act = (
  <div className="ro-aiact">
    <div className="ro-aisay">{said.map((t) => <em key={t}>{t}</em>)}</div>
    <div className="ro-aiform">
      {said.map((t, i) => <div key={t} className="ro-aislot" style={{ '--i': i }}><span className="ro-aiword" style={{ animationName: `ro-aiword${i}` }}><em>{t}</em></span>{i === 2 && <span className="ro-aiwhich"><em>This Friday?</em></span>}<span className="ro-aimark" style={{ animationName: `ro-aimark${i}` }}><Mark /></span></div>)}
      <div className="ro-aigo"><Go>Confirm</Go></div>
    </div>
  </div>
)
