import { useEffect, useState } from 'react'
import { still } from '../../components/useSeen.js'
import { roles } from '../../pagedata.js'
import RoleEmblem from '../role/RoleEmblem.jsx'
import { useStage } from './useStage.js'

// The studio's table with a chair for every open position. x runs along the table, y across it, z up; all in the units of the drawing.
const L = 430, W = 212, TOP = 62, GAP = 100
const n = (v) => Math.round(v * 100) / 100
const at = (x, y, z = 0) => [n((x - y) * 0.866), n((x + y) / 2 - z)]
const put = (x, y, z) => `translate(${at(x, y, z)})`
const flat = (x, y, z) => `matrix(.866 .5 -.866 .5 ${at(x, y, z)})` // lies on a level surface
const along = (x, y, z) => `matrix(.866 .5 0 1 ${at(x, y, z)})` // stands parallel to the long side
const across = (x, y, z) => `matrix(-.866 .5 0 1 ${at(x, y, z)})` // stands parallel to the short side
// Thickness: the same shape again and again, one step apart.
const steps = (count, draw) => Array.from({ length: count }, (_, i) => draw(i, i === count - 1))

// The last position sits at the head, the others share the two long sides.
const half = Math.ceil((roles.length - 1) / 2)
const seats = roles.map((role, i) => {
  if (i === roles.length - 1) return { role, side: 'head', x: L, y: W / 2 }
  const back = i < half, k = back ? i : i - half
  return { role, side: back ? 'back' : 'front', x: 58 + k * GAP, y: back ? 0 : W }
})
const pull = { back: at(0, -36), front: at(0, 36), head: at(36, 0) }

const Seat = ({ x, y }) => (
  <>
    <ellipse className="cr-shade" cx={at(x, y)[0]} cy={at(x, y)[1]} rx="40" ry="21" />
    <ellipse className="cr-foot" cx={at(x, y)[0]} cy={at(x, y)[1] - 3} rx="21" ry="11" />
    <path className="cr-post" d={`M${at(x, y, 4)}V${at(x, y, 34)[1]}`} />
    {steps(9, (i, top) => <rect key={i} className={top ? 'cr-c1' : 'cr-c3'} transform={flat(x - 25, y - 25, 32 + i)} width="50" height="50" rx="13" />)}
  </>
)
const Back = ({ side, x, y }) => {
  const stand = side === 'head' ? across : along
  return steps(8, (i, top) => (
    <rect key={i} className={top ? 'cr-c2' : 'cr-c3'} width="50" height="50" rx="14"
      transform={side === 'head' ? stand(x + 19 + i, y - 25, 92) : stand(x - 25, side === 'back' ? y - 27 + i : y + 19 + i, 92)} />
  ))
}
const Chair = ({ seat: { role, side, x, y }, i, on, pick, choose }) => {
  const [cx, cy] = side === 'back' ? [x, y - 12] : side === 'front' ? [x, y + 12] : [x + 12, y]
  const [px, py] = pull[side]
  return (
    <g className={on ? 'cr-chair on' : 'cr-chair'} data-role={role.slug} style={{ '--px': `${px}px`, '--py': `${py}px`, '--i': i }} onPointerEnter={(e) => e.pointerType === 'mouse' && pick()} onClick={choose}>
      <g className="cr-come">{side === 'back' ? <><Back {...{ side }} x={cx} y={cy} /><Seat x={cx} y={cy} /></> : <><Seat x={cx} y={cy} /><Back {...{ side }} x={cx} y={cy} /></>}</g>
    </g>
  )
}
// What the person in that chair works with, laid out in front of it.
const Mat = ({ seat: { role, side, x, y }, on }) => {
  const [mx, my, w, h] = side === 'back' ? [x - 38, 9, 76, 52] : side === 'front' ? [x - 38, W - 61, 76, 52] : [L - 61, y - 38, 52, 76]
  return (
    <g className={on ? 'cr-mat on' : 'cr-mat'} data-role={role.slug} transform={flat(mx, my, TOP)}>
      <rect width={w} height={h} rx="11" /><g transform={`translate(${w / 2 - 22} ${h / 2 - 22})`}><svg width="44" height="44" overflow="visible"><RoleEmblem slug={role.slug} /></svg></g>
    </g>
  )
}
const Leg = ({ x, y }) => (
  <><path className="cr-leg1" d={`M${at(x, y + 10, TOP)}L${at(x, y + 10)}L${at(x + 10, y + 10)}L${at(x + 10, y + 10, TOP)}z`} /><path className="cr-leg2" d={`M${at(x + 10, y, TOP)}L${at(x + 10, y)}L${at(x + 10, y + 10)}L${at(x + 10, y + 10, TOP)}z`} /></>
)

export default function CareersTable({ onChoose }) {
  const [ref, seen] = useStage()
  const [now, setNow] = useState(seats.length - 1)
  const [held, setHeld] = useState(false)
  useEffect(() => {
    if (!seen || held || still()) return
    const next = setTimeout(() => setNow((now + 1) % seats.length), 2600)
    return () => clearTimeout(next)
  }, [now, seen, held])
  const chairs = (side) => seats.map((s, i) => s.side === side && <Chair key={i} seat={s} i={i} on={i === now} pick={() => { setHeld(true); setNow(i) }} choose={() => onChoose(s.role.slug)} />)
  return (
    <div className={seen ? 'cr-stage live' : 'cr-stage'} ref={ref} onPointerLeave={() => setHeld(false)}>
      <svg viewBox="-246 -128 630 549">
        <path className="cr-floor" d={`M${at(-20, 20)}L${at(L + 10, 20)}L${at(L + 10, W + 40)}L${at(-20, W + 40)}z`} />
        {chairs('back')}
        <Leg x={16} y={12} /><Leg x={L - 28} y={12} /><Leg x={16} y={W - 24} />
        <g className="cr-table">
          <Leg x={L - 28} y={W - 24} />
          {steps(13, (i, top) => <rect key={i} className={top ? 'cr-face' : 'cr-edge'} transform={flat(0, 0, TOP - 12 + i)} width={L} height={W} rx="34" />)}
          {seats.map((s, i) => <Mat key={i} seat={s} on={i === now} />)}
          <g transform={flat(184, W / 2 + 10, TOP)}>{seats.map((s, i) => <text key={i} className={i === now ? 'cr-name on' : 'cr-name'} data-role={s.role.slug} textAnchor="middle">{s.role.title}</text>)}</g>
        </g>
        {chairs('front')}
        {chairs('head')}
      </svg>
    </div>
  )
}
