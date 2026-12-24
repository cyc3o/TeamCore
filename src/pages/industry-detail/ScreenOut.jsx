import { useRef } from 'react'
import { CreditCard, Database, FileText, Heartbeat, Lifebuoy, Package, User, Users } from '@phosphor-icons/react'
import { useSeen } from '../../components/useSeen.js'
import { Box, Chip, Line, Tick } from './SolutionArt.jsx'

const Say = (props) => <text className="id-say" {...props} />

// What the screen shows: the thought of the section it stands in.
const scenes = {
  // Three untidy things fall into one order.
  tidy: () => [[Users, 'People', -38, 26, -9], [Database, 'Sensitive Data', 34, -14, 7], [Heartbeat, 'High-Stakes Decisions', -22, -34, -6]].map(([Icon, name, x, y, r], i) => (
    <g key={name} className="id-l-tidy" style={{ '--x': `${x}px`, '--y': `${y}px`, '--r': `${r}deg`, '--i': i }}>
      <Box c={i === 1 ? 't' : 'l'} x={24} y={26 + i * 92} width="352" height="80" r={22} /><Chip of={Icon} x={38} y={40 + i * 92} s={52} /><Say x={108} y={73 + i * 92}>{name}</Say>
    </g>
  )),
  // The tools slide off and the lesson has the whole page.
  clear: () => <>
    <Box c="t" x={20} y={20} width="360" height="280" r={24} />
    <Box c="c" x={44} y={44} width="312" height="126" r={18} /><path className="id-f-w" d="M184 84v46l40-23z" />
    <Line c="d" x={44} y={194} w={210} h={14} /><Line c="s" x={44} y={222} w={312} h={10} /><Line c="s" x={44} y={244} w={280} h={10} /><Line c="s" x={44} y={266} w={180} h={10} />
    {[[20, 20, 360, 52, 0, -90], [20, 78, 74, 222, -110, 0], [306, 78, 74, 222, 110, 0]].map(([x, y, w, h, dx, dy], i) => (
      <g key={i} className="id-l-clear" style={{ '--x': `${dx}px`, '--y': `${dy}px`, '--i': i }}>
        <Box c="d" x={x} y={y} width={w} height={h} r={18} />
        {[0, 1, 2, 3].map((k) => <Box key={k} c="h" x={i ? x + 17 : x + 14 + k * 50} y={i ? y + 16 + k * 50 : y + 10} width="40" height={i ? 40 : 32} r={11} />)}
      </g>
    ))}
  </>,
  // The busiest hour stands far above the rest, and all three hold.
  peak: () => <>
    {[44, 62, 54, 82, 168, 96, 70, 48].map((h, i) => <g key={i} className={i === 4 ? 'id-l-peak' : ''}><Box c={i === 4 ? 'c' : 's'} x={24 + i * 45} y={196 - h} width="37" height={h} r={10} /></g>)}
    {[[Package, 'Stock'], [CreditCard, 'Checkout'], [Lifebuoy, 'Support']].map(([Icon, name], i) => (
      <g key={name}><Box c="l" x={24 + i * 120} y={214} width="112" height="86" r={18} /><Icon x={38 + i * 120} y={226} size={28} color="var(--deep)" /><Say x={38 + i * 120} y={284} className="id-say id-small">{name}</Say>
        <g className="id-l-hold" style={{ '--i': i }}><Tick x={116 + i * 120} y={240} r={12} /></g></g>
    ))}
  </>,
  // The papers go from hand to hand without a gap.
  hand: () => <>
    {['Agent', 'Buyer', 'Lender', 'Manager'].map((name, i) => (
      <g key={name}><Box c="l" x={24} y={18 + i * 73} width="352" height="65" r={20} /><Chip of={User} x={34} y={28 + i * 73} s={45} c={i === 3 ? 'd' : 't'} ink={i === 3 ? '#fff' : 'var(--deep)'} /><Say x={96} y={57 + i * 73}>{name}</Say>
        {i < 3 && <g className={`id-l-done id-k${i}`}><Tick x={343} y={51 + i * 73} r={13} c="s" /></g>}</g>
    ))}
    <g className="id-l-hand"><Chip of={FileText} x={320} y={247} s={45} /></g>
  </>,
}

// The wide photo, whose screen comes forward out of it.
export default function ScreenOut({ photo, scene }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.3)
  const once = useSeen(box, 0.3, true)
  const Scene = scenes[scene]
  return (
    <div className={`id-out id-o-${scene} ${once ? 'id-in' : ''} ${seen ? 'id-live' : ''}`} ref={box}>
      <img src={photo} alt="" loading="lazy" />
      <div className="id-screen"><svg viewBox="0 0 400 320" role="img" aria-label={label[scene]}><Scene /></svg></div>
    </div>
  )
}
const label = {
  tidy: 'People, sensitive data and high-stakes decisions in one clear list.',
  clear: 'A lesson that has the whole page to itself.',
  peak: 'Stock, checkout and support holding through the busiest hour.',
  hand: 'One document passing from agent to buyer, lender and manager.',
}
