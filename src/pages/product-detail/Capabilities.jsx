import { useRef, useState } from 'react'
import { still, useSeen } from '../../components/useSeen.js'
import { scenes } from './scenes.jsx'

// One capability with a small working scene of it. The scene plays while it is on screen, then starts over.
function Capability({ title, text, scene }) {
  const card = useRef(null)
  const seen = useSeen(card, 0.3)
  const [run, setRun] = useState(0)
  const again = (e) => { if (e.target === e.currentTarget && !still()) setRun(run + 1) }
  return (
    <article ref={card} className={seen ? 'pd-cap on' : 'pd-cap'}>
      <div className="pd-scene" aria-hidden="true">
        <svg key={run} className={run ? 'again' : undefined} viewBox="0 0 480 280" onAnimationEnd={again}>{scene}</svg>
      </div>
      <div className="pd-cap-text"><h3>{title}</h3><p>{text}</p></div>
    </article>
  )
}

// Wide and narrow cards change sides from one row to the next: wide, narrow, narrow, wide.
export default function Capabilities({ slug, caps }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.05, true)
  return (
    <div ref={box} className={seen ? 'pd-caps in' : 'pd-caps'}>
      {caps.map(([title, text], i) => <Capability key={title} title={title} text={text} scene={scenes[slug][i]} />)}
    </div>
  )
}
