import { useState } from 'react'
import { ArrowDown } from '../icons.js'
import { art } from './picture.js'

const items = [
  ['base-security', 'Security by Design', 'We consider access, data handling and risk from the beginning instead of treating security as a final review.'],
  ['base-scale', 'Ready to Scale', 'Capacity and structure are planned early, so growth means adding to the product rather than replacing it.'],
  ['base-maintain', 'Built to Maintain', 'Clear boundaries, tests and documentation keep the next change as safe as the first one.'],
  ['base-connect', 'Made to Connect', 'Well-defined interfaces let the product work with the systems you already depend on.'],
]

// Four principles in a row; the chosen one opens wide and shows its text.
export default function Foundations() {
  const [open, setOpen] = useState(0)
  return (
    <div className="found">
      {items.map(([photo, title, text], i) => (
        <article key={title} className={i === open ? 'on' : ''}>
          <button aria-expanded={i === open} onClick={() => setOpen(i)}>
            <i><ArrowDown size={18} /></i>
            <img {...art(photo, '(max-width: 700px) 100vw, 560px')} alt="" loading="lazy" />
            <h3>{title}</h3>
          </button>
          {i === open && <p>{text}</p>}
        </article>
      ))}
    </div>
  )
}
