import { useEffect, useRef, useState } from 'react'
import { Eyebrow } from '../../components/ui.jsx'
import { still, useSeen } from '../../components/useSeen.js'

// The four points are what the product stands on: laid first, from the bottom up, with the product set down last.
export default function CareLayers({ care: { eyebrow, title, text, points }, icons, photo }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.3)
  const once = useSeen(box, 0.3, true)
  const [at, setAt] = useState(-1)
  const [held, setHeld] = useState(false)
  useEffect(() => {
    if (!seen || held || still()) return
    const t = setTimeout(() => setAt((at + 1) % points.length), at < 0 ? 1700 : 2600)
    return () => clearTimeout(t)
  }, [seen, held, at])
  return (
    <div className={`id-care ${once ? 'id-in' : ''}`} ref={box}>
      <div className="id-stack" aria-hidden="true">
        {[...points, null].map((p, i) => {
          // Drawn from the bottom layer up.
          const n = points.length - i - 1, Icon = icons[n]
          return (
            <span key={i} className={`id-layer ${p === null ? 'id-top' : ''} ${n >= 0 && n === at ? 'id-on' : ''}`} style={{ '--n': n, '--i': i }}>
              <span><i>{p === null ? <img src={photo} alt="" loading="lazy" /> : <Icon />}</i></span>
            </span>
          )
        })}
      </div>
      <div className="id-care-text">
        <Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2><p>{text}</p>
      </div>
      <ul onPointerLeave={() => setHeld(false)}>
        {points.map((p, i) => {
          const Icon = icons[i]
          return <li key={p} className={i === at ? 'id-on' : ''} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHeld(true); setAt(i) }}><i><Icon size={24} /></i><span>{p}</span></li>
        })}
      </ul>
    </div>
  )
}
