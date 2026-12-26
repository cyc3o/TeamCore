import { useRef } from 'react'
import { BookOpenText, Coins, Compass, Eyeglasses, Fingerprint, Gauge, GitBranch, HandTap, Key, Layout, Lightning, Medal, PlugsConnected, Pulse, PuzzlePiece, Ruler, SealCheck, ShieldCheck, SlidersHorizontal, Stack, TrendUp, UserCheck, UsersThree, WifiSlash } from '@phosphor-icons/react'
import { Eyebrow } from '../../components/ui.jsx'
import { useSeen } from '../../components/useSeen.js'
import { icons as outsourcing } from './more/Outsourcing.jsx'
import { icons as modernization } from './more/Modernization.jsx'

// The names pagedata.js uses beside each advantage.
const icons = {
  ...outsourcing, ...modernization,
  piece: PuzzlePiece, rise: TrendUp, plug: PlugsConnected, sliders: SlidersHorizontal,
  sources: BookOpenText, person: UserCheck, ruler: Ruler, coins: Coins,
  shield: ShieldCheck, glasses: Eyeglasses, tap: HandTap, compass: Compass,
  gauge: Gauge, stack: Stack, pulse: Pulse, layout: Layout,
  medal: Medal, branch: GitBranch, key: Key, shrink: UsersThree,
  finger: Fingerprint, bolt: Lightning, nowifi: WifiSlash, seal: SealCheck,
}

// A hyphenated word such as On-Chain stays on one line.
const whole = (title) => title.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="sd-word">{part}</span> : part))

// Four pieces that click into one, around the corner their heading stands in. The shape of the joints belongs to the service (--side, --down).
export default function ServiceAdvantages({ head: [label, title], items }) {
  const box = useRef(null)
  const joined = useSeen(box, 0.3, true)
  return (
    <div className={`sd-gains ${joined ? 'sd-joined' : ''}`} ref={box}>
      <div className="sd-gains-head"><Eyebrow>{label}</Eyebrow><h2>{title}</h2></div>
      <ul>
        {items.map(([name, text, icon], i) => {
          const Icon = icons[icon] ?? PuzzlePiece
          return (
            <li key={name} style={{ '--i': i }}>
              <i className="sd-gain-icon"><Icon size={i ? 32 : 148} weight={i ? 'regular' : 'thin'} aria-hidden="true" /></i>
              <h3>{whole(name)}</h3>
              <p>{text}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
