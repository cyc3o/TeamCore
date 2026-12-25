import { useEffect, useRef, useState } from 'react'
import { Building2, FileText, GraduationCap, Heart, LayoutGrid, Play, ReceiptText, ShoppingBag, TrendingUp, Users, Boxes, Landmark } from '../../icons.js'
import { industries } from '../../data.js'
import { still, useSeen } from '../../components/useSeen.js'

// What the same four blocks hold in each industry: two wide drawings, then two small tiles.
const apps = [
  { icon: Heart, tint: '#087a82',
    wide: [['Patient Care', <path className="in-line" d="M4 28h40l8-16 12 32 10-24 6 8h96" />],
      ['Scheduling', <>{[0, 1, 2, 3, 4].map((n) => <rect key={n} className={n === 2 ? 'in-full' : 'in-pale'} x={4 + n * 35} y="8" width="29" height="36" rx="8" />)}</>]],
    small: [[Users, 'Patients'], [FileText, 'Records']] },
  { icon: GraduationCap, tint: '#6a48f2',
    wide: [['Courses', <><rect className="in-pale" x="4" y="32" width="170" height="8" rx="4" /><rect className="in-full" x="4" y="32" width="104" height="8" rx="4" /><rect className="in-pale" x="4" y="12" width="78" height="8" rx="4" /></>],
      ['Assessment', <>{[14, 36].map((y, n) => <g key={y}><path className="in-line" d={`M6 ${y}l5 5 9-10`} /><rect className="in-pale" x="32" y={y - 4} width={n ? 96 : 134} height="8" rx="4" /></g>)}</>]],
    small: [[Play, 'Lessons'], [TrendingUp, 'Progress']] },
  { icon: ShoppingBag, tint: '#c8401a',
    wide: [['Peak Demand', <>{[12, 18, 15, 26, 42, 30, 20].map((h, n) => <rect key={n} className={n === 4 ? 'in-full' : 'in-pale'} x={4 + n * 25} y={48 - h} width="19" height={h} rx="5" />)}</>],
      ['Catalogue', <>{[0, 1, 2].map((n) => <g key={n}><rect className="in-pale" x={4 + n * 59} y="4" width="52" height="30" rx="8" /><rect className="in-full" x={4 + n * 59} y="40" width="28" height="6" rx="3" /></g>)}</>]],
    small: [[ReceiptText, 'Orders'], [Boxes, 'Stock']] },
  { icon: Building2, tint: '#26834f',
    wide: [['Listings', <>{[0, 1, 2].map((n) => <path key={n} className={n === 1 ? 'in-full' : 'in-pale'} d={`M${8 + n * 58} 48V24l22-18 22 18v24z`} />)}</>],
      ['Deal Workflow', <><path className="in-line in-thin" d="M18 26h142" />{[18, 65, 112, 160].map((x, n) => <rect key={x} className={n < 3 ? 'in-full' : 'in-next'} x={x - 11} y="15" width="22" height="22" rx="8" />)}</>]],
    small: [[Landmark, 'Property'], [LayoutGrid, 'Operations']] },
]
// Where [wide, wide, small, small] sit for each industry, as [column, row].
const places = [
  [[0, 0], [0, 2], [0, 1], [1, 1]],
  [[0, 1], [0, 2], [1, 0], [0, 0]],
  [[0, 0], [0, 1], [0, 2], [1, 2]],
  [[0, 2], [0, 0], [1, 1], [0, 1]],
]

// One phone app built from the same blocks; the industry decides where they go and what they do.
export default function IndustriesPhone() {
  const [now, setNow] = useState(0)
  const box = useRef(null)
  const seen = useSeen(box, 0.4)
  useEffect(() => {
    if (!seen || still()) return
    const t = setTimeout(() => setNow((now + 1) % apps.length), 3400)
    return () => clearTimeout(t)
  }, [now, seen])

  const faces = (draw) => apps.map((app, i) => <div key={i} className={i === now ? 'in-face on' : 'in-face'} style={{ '--tint': app.tint }}>{draw({ ...app, name: industries[i][0] })}</div>)
  return (
    <div className="in-desk" ref={box}>
      <img src="/assets/pages/ind-expertise.webp" alt="" loading="lazy" />
      <div className="in-phone" aria-hidden="true">
        <div className="in-app">{faces(({ icon: Icon, name }) => <><i><Icon size={19} weight="fill" /></i><b>{name}</b></>)}</div>
        <div className="in-blocks">
          {places[now].map(([col, row], n) => (
            <div key={n} className={n < 2 ? `in-block in-wide in-wide-${n}` : 'in-block'} style={{ '--col': col, '--row': row, '--n': n }}>
              {faces(({ wide, small }) => {
                if (n < 2) return <><b>{wide[n][0]}</b><svg viewBox="0 0 178 52">{wide[n][1]}</svg></>
                const [Icon, label] = small[n - 2]
                return <><Icon size={26} /><b>{label}</b></>
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
