import { useRef, useState } from 'react'
import { ArrowRight } from '../../icons.js'
import { useSeen } from '../../components/useSeen.js'
import { serviceDetails } from '../../pagedata.js'
import ServiceScene from '../service-detail/ServiceScenes.jsx'
import '../service-detail/service-hero.css'
import '../service-detail/service-detail.css'

const all = Object.entries(serviceDetails)

// Every service stands on one shelf like a book. Choosing one slides the books after it aside until it lies open.
// On a phone the shelf is turned: the books lie on top of each other and open downward.
export default function ServiceShelf() {
  const [on, setOn] = useState(0)
  const box = useRef(null)
  const seen = useSeen(box, 0.25)
  return (
    <div className="bk-shelf" ref={box} style={{ '--n': all.length }}>
      {all.map(([slug, s], i) => (
        <article key={slug} className={`bk sv-${slug}${i === on ? ' bk-on' : ''}`} style={{ '--i': i, '--past': i > on ? 1 : 0 }}>
          <h3><button aria-expanded={i === on} aria-controls={`bk-${slug}`} onClick={() => setOn(i)}><span>{s.name}</span></button></h3>
          <div className="bk-page" id={`bk-${slug}`} inert={i !== on}>
            <div className={`bk-art${i === on && seen ? ' sd-play' : ''}`} key={i === on && seen ? 'play' : 'rest'}><ServiceScene of={s.capabilities[0][2]} /></div>
            <div className="bk-text"><p>{s.lead}</p><a href={`/services/${slug}`} aria-label={`Open ${s.name}`}>Open the Service <ArrowRight size={18} /></a></div>
          </div>
        </article>
      ))}
    </div>
  )
}
