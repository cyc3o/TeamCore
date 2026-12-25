import { useState } from 'react'
import { work } from '../data.js'

const Words = ({ text }) => text.split(' ').map((w, i) => <span key={i}><i style={{ '--n': i }}>{w}</i> </span>)

// The line beside the products heading. Each product brings its own thought:
// the old one drifts off the way the cards went and the new one follows, word by word.
export default function ProductThought({ pos, text }) {
  const [show, setShow] = useState({ pos, text })
  if (show.pos !== pos) setShow({ pos, text, old: show, dir: pos > show.pos ? 1 : -1 })
  return (
    <p className="lead thought" aria-live="polite" style={{ '--dir': show.dir }}>
      {/* Every line takes its place unseen, so the products never jump when a longer one comes. */}
      {work.map((w) => <span key={w.slug} className="thought-room" aria-hidden="true">{w.thought}</span>)}
      {show.old && <span key={show.old.pos} className="thought-old" aria-hidden="true"><Words text={show.old.text} /></span>}
      <span key={show.pos} className={show.old ? 'thought-new' : undefined}><Words text={show.text} /></span>
    </p>
  )
}
