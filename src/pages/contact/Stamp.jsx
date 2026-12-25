import { Blocks, Code, RectangleHorizontal, Smartphone, Sparkles, UserPlus } from '../../icons.js'

// One postage stamp per service, in the order of services in data.js: [icon, colour]
const kinds = [[Sparkles, '#7a5cff'], [Code, '#3557e8'], [Blocks, '#0b8a7c'], [RectangleHorizontal, '#d2602a'], [UserPlus, '#c4438a'], [Smartphone, '#1286cf']]

// Without a service picked it is Ryvont's own stamp.
export default function Stamp({ n }) {
  const [Icon, color] = kinds[n] ?? []
  return (
    <span className="co-stamp" style={{ '--c': color }} aria-hidden="true">
      <i>{Icon ? <Icon size={24} /> : <img src="/assets/pages/mark.svg" alt="" />}</i>
    </span>
  )
}
