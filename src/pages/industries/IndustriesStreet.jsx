import { useEffect, useRef, useState } from 'react'
import { industries, slug } from '../../data.js'
import { industryDetails } from '../../pagedata.js'
import { ArrowRight } from '../../icons.js'
import { still, useSeen } from '../../components/useSeen.js'

// Four fronts on one street, 280 wide, standing on y 220. Whatever is .in-leaf opens; --to says how.
const Lit = (at) => <rect className="in-lit" {...at} rx="3" />
const Leaf = ({ x, y, w, h, side = 'l', slide }) => (
  <g className={slide ? 'in-leaf in-slide' : 'in-leaf'} style={{ '--side': side === 'l' ? '0%' : '100%', '--to': side === 'l' ? -1 : 1 }}>
    <rect x={x} y={y} width={w} height={h} /><path d={side === 'l' ? `M${x + w - 6} ${y + h / 2 - 7}v14` : `M${x + 6} ${y + h / 2 - 7}v14`} />
  </g>
)
const fronts = [
  // A clinic with sliding glass doors under a lit cross.
  <>
    <rect className="in-wall" x="22" y="74" width="236" height="146" rx="8" />
    <rect className="in-wall in-high" x="92" y="30" width="96" height="190" rx="8" />
    <path className="in-sign" d="M134 46h12v11h11v12h-11v11h-12V69h-11V57h11z" />
    {[38, 206].map((x) => [92, 132].map((y) => <Lit key={x + y} x={x} y={y} width="36" height="24" />))}
    <rect className="in-trim" x="80" y="126" width="120" height="8" rx="4" />
    <rect className="in-room" x="104" y="142" width="72" height="78" />
    <Leaf slide x={104} y={142} w={36} h={78} /><Leaf slide side="r" x={140} y={142} w={36} h={78} />
  </>,
  // A school with columns and double doors.
  <>
    <rect className="in-wall" x="22" y="106" width="236" height="114" rx="8" />
    <rect className="in-wall in-high" x="72" y="92" width="136" height="128" />
    <path className="in-trim" d="M140 36l84 50a4 4 0 0 1-2 7H58a4 4 0 0 1-2-7z" />
    <path className="in-cap" d="M140 56l24 10-24 10-24-10zM128 74v7c7 5 17 5 24 0v-7" />
    {[34, 220].map((x) => <Lit key={x} x={x} y="126" width="26" height="44" />)}
    {[82, 184].map((x) => <rect key={x} className="in-sign" x={x} y="100" width="14" height="120" rx="3" />)}
    <rect className="in-room" x="108" y="134" width="64" height="86" />
    <Leaf x={108} y={134} w={32} h={86} /><Leaf side="r" x={140} y={134} w={32} h={86} />
  </>,
  // A shop with a striped awning and its window lit.
  <>
    <rect className="in-wall" x="22" y="56" width="236" height="164" rx="8" />
    <rect className="in-trim" x="22" y="56" width="236" height="26" rx="8" />
    <rect className="in-lit" x="38" y="128" width="112" height="66" rx="3" />
    <g className="in-goods"><path d="M52 194v-30h30v30z" /><path className="in-grip" d="M60 164v-4a7 7 0 0 1 14 0v4" /><path d="M106 194v-24h28v24z" /><path className="in-grip" d="M113 170v-3a7 7 0 0 1 14 0v3" /></g>
    <rect className="in-room" x="176" y="130" width="54" height="90" />
    <Leaf side="r" x={176} y={130} w={54} h={90} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => <path key={n} className={n % 2 ? 'in-stripe' : 'in-sign'} d={`M${16 + n * 31} 82h31v26a15.5 15.500 0 0 1-31 0z`} />)}
  </>,
  // A house with its front door.
  <>
    <rect className="in-trim" x="190" y="46" width="24" height="50" rx="3" />
    <rect className="in-wall" x="48" y="104" width="184" height="116" />
    <path className="in-sign" d="M136 34a7 7 0 0 1 8 0l104 68a5 5 0 0 1-3 9H35a5 5 0 0 1-3-9z" />
    <rect className="in-lit" x="126" y="68" width="28" height="26" rx="3" />
    <rect className="in-lit" x="66" y="134" width="48" height="42" rx="3" /><path className="in-bars" d="M90 134v42M66 155h48" />
    <rect className="in-room" x="146" y="136" width="52" height="84" />
    <Leaf x={146} y={136} w={52} h={84} />
  </>,
]
const spill = ['M104 220h72l26 20H78z', 'M108 220h64l26 20H82z', 'M176 220h54l26 20h-106z', 'M146 220h52l26 20H120z']

// Each industry is a building on the street. One door at a time opens by itself, or the one being pointed at.
export default function IndustriesStreet() {
  const [open, setOpen] = useState(0)
  const [held, setHeld] = useState(false)
  const box = useRef(null)
  const seen = useSeen(box, 0.35)
  useEffect(() => {
    if (!seen || held || still()) return
    const t = setTimeout(() => setOpen((open + 1) % industries.length), 2600)
    return () => clearTimeout(t)
  }, [open, seen, held])

  return (
    <ul className={seen ? 'in-street seen' : 'in-street'} ref={box}>
      {industries.map(([name], i) => {
        const enter = () => { setOpen(i); setHeld(true) }
        const leave = () => setHeld(false)
        return (
          <li key={name} className={open === i ? 'on' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && enter()} onPointerLeave={leave} onFocus={enter} onBlur={leave}>
            <svg viewBox="0 0 280 244" aria-hidden="true"><path className="in-spill" d={spill[i]} />{fronts[i]}</svg>
            <div>
              <h3>{name}</h3>
              <p>{industryDetails[slug(name)].title}</p>
              <a href={`/industries/${slug(name)}`}>Explore {name}<ArrowRight size={17} /></a>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
