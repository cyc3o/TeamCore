import { useRef } from 'react'
import { Code, Info, Lock } from '../../icons.js'
import { a } from '../../data.js'
import { Eyebrow } from '../../components/ui.jsx'
import { still, useSeen } from '../../components/useSeen.js'

// What the note is about: privacy by default, else its licence or its state.
const marks = { qmetiooma: Code, studioultra: Info, texelvane: Code }

// The product introduces itself in its own colour. The layers behind the icon part with the pointer.
export default function About({ slug, page }) {
  const Mark = marks[slug] ?? Lock
  const box = useRef(null)
  const seen = useSeen(box, 0.25, true)
  const lean = (e) => {
    if (e.pointerType !== 'mouse' || still()) return
    const r = box.current.getBoundingClientRect()
    box.current.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    box.current.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const rest = () => { box.current.style.setProperty('--px', 0); box.current.style.setProperty('--py', 0) }
  return (
    <div ref={box} className={seen ? 'pd-about in' : 'pd-about'} onPointerMove={lean} onPointerLeave={rest}>
      <div className="pd-about-text">
        <Eyebrow>THE PRODUCT</Eyebrow>
        <h2>{page.title}</h2>
        <p className="pd-lead">{page.lead.replace(/-(?=\w)/g, '\u2060-\u2060')}</p>
        <p>{page.body}</p>
      </div>
      <div className="pd-icon" aria-hidden="true"><i /><i /><i /><img src={a(`app-${slug}.webp`)} width="192" height="192" alt="" /></div>
      <p className="pd-note"><Mark size={20} />{page.note}</p>
    </div>
  )
}
