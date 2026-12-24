import { useEffect, useRef, useState } from 'react'
import { Lightbulb } from '@phosphor-icons/react'
import { Check, Code, Spline } from '../../icons.js'
import { Eyebrow } from '../../components/ui.jsx'
import { still, useSeen } from '../../components/useSeen.js'

// The road the page opening describes: from the first idea, through strategy, design and engineering, to a finished product.
const steps = [
  ['The First Idea'],
  ['Strategy', 'pages/product-use.webp'],
  ['Design', 'pages/ind-change.webp'],
  ['Engineering', 'pages/services-expertise.webp'],
  ['The Finished Product'],
]
const LAST = steps.length - 1

// What the product looks like on each step.
const page = (fill) => (
  <svg viewBox="0 0 32 32" className={fill ? 'sv-full' : 'sv-wire'}>
    <rect x="4" y="4" width="24" height="10" rx="3" /><rect x="4" y="18" width="10" height="10" rx="3" /><rect x="18" y="18" width="10" height="10" rx="3" />
  </svg>
)
const faces = [<Lightbulb size={30} />, <Spline size={30} />, page(false), <Code size={30} />, page(true)]

const phone = (
  <span className="sv-phone">
    <i className="sv-p-top" /><i className="sv-p-pic" /><i /><i /><i className="sv-p-wide" /><i className="sv-p-btn"><Check size={16} weight="bold" /></i>
  </span>
)

// Five rising steps. One small product climbs them and is further along on each.
export default function GrowthSteps({ eyebrow, title, children }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.3)
  const [met, setMet] = useState(false)
  const [{ at, trip }, setAt] = useState(() => ({ at: still() ? LAST : 0, trip: 0 }))
  const [held, setHeld] = useState(false)
  // Going up is a hop; anything else puts the product down afresh.
  const go = (to) => setAt((s) => (to === s.at ? s : { at: to, trip: to === s.at + 1 ? s.trip : s.trip + 1 }))

  useEffect(() => { if (seen) setMet(true) }, [seen])
  useEffect(() => {
    if (!seen || held || still()) return
    const t = setTimeout(() => go((at + 1) % steps.length), at === LAST ? 3600 : 1700)
    return () => clearTimeout(t)
  }, [seen, held, at])

  return (
    <div className={`sv-grow ${met ? 'sv-in' : ''}`} ref={box}>
      <div className="sv-say"><Eyebrow>{eyebrow}</Eyebrow><h2>{title.split(/(?<=\.) /).map((s, i) => <span key={s}>{i > 0 && ' '}{s}</span>)}</h2>{children}</div>
      <div className="sv-stairs" style={{ '--at': at }} onPointerLeave={() => setHeld(false)}>
        <ol>
          {steps.map(([name, photo], i) => (
            <li key={name} className={`sv-step sv-n${i} ${i === at ? 'sv-on' : ''}`} style={{ '--i': i }}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') { setHeld(true); go(i) } }} onClick={() => go(i)}>
              <div>{photo && <img src={`/assets/${photo}`} alt="" />}{i === LAST && phone}<b>{name}</b></div>
            </li>
          ))}
        </ol>
        <span className="sv-x" key={trip} aria-hidden="true"><span className={`sv-y sv-at${at}`}><span className="sv-tile">
          {faces.map((face, i) => <i key={i} className={i === at ? 'sv-on' : ''}>{face}</i>)}
        </span></span></span>
      </div>
    </div>
  )
}
