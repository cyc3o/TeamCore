import { useRef } from 'react'
import { BookOpenText, Coins, Compass, Eyeglasses, Fingerprint, Gauge, GitBranch, HandTap, Key, Layout, Lightning, Medal, PlugsConnected, Pulse, PuzzlePiece, Ruler, SealCheck, ShieldCheck, SlidersHorizontal, Stack, TrendUp, UserCheck, UsersThree, WifiSlash } from '@phosphor-icons/react'
import { useSeen } from '../../components/useSeen.js'

// The names pagedata.js uses beside each advantage.
const icons = {
  piece: PuzzlePiece, rise: TrendUp, plug: PlugsConnected, sliders: SlidersHorizontal,
  sources: BookOpenText, person: UserCheck, ruler: Ruler, coins: Coins,
  shield: ShieldCheck, glasses: Eyeglasses, tap: HandTap, compass: Compass,
  gauge: Gauge, stack: Stack, pulse: Pulse, layout: Layout,
  medal: Medal, branch: GitBranch, key: Key, shrink: UsersThree,
  finger: Fingerprint, bolt: Lightning, nowifi: WifiSlash, seal: SealCheck,
}

// A hyphenated word such as On-Chain stays on one line.
const whole = (title) => title.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="sd-word">{part}</span> : part))

// Four pieces that click into one. Once joined, a light runs through them from the first to the last.
export default function ServiceAdvantages({ items }) {
  const box = useRef(null)
  const joined = useSeen(box, 0.3, true)
  const seen = useSeen(box, 0.2)
  return (
    <ul className={`sd-pieces ${joined ? 'sd-joined' : ''} ${seen ? 'sd-lit' : ''}`} ref={box}>
      {items.map(([title, text, icon], i) => {
        const Icon = icons[icon] ?? PuzzlePiece
        return (
          <li key={title} style={{ '--i': i }}>
            <i className="sd-piece-icon"><Icon size={34} aria-hidden="true" /></i>
            <h3>{whole(title)}</h3>
            <p>{text}</p>
          </li>
        )
      })}
    </ul>
  )
}
