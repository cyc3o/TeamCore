import { useState } from 'react'
import { CircleMinus, CirclePlus } from '../icons.js'
import { Eyebrow } from '../components/ui.jsx'

// Keeps each sentence of a heading together, so lines break between them.
const lines = (title) => typeof title === 'string'
  ? title.split(/(?<=[.?]) /).map((s, i) => <span key={i}>{i > 0 && ' '}<span className="sentence">{s}</span></span>) : title

// A section heading on the left with its short text held to the right.
export const SplitHead = ({ eyebrow, title, small, children }) => (
  <div className={`split-head ${small ? 'small' : ''}`}>
    <div><Eyebrow>{eyebrow}</Eyebrow><h2>{lines(title)}</h2></div>
    {children && <div className="split-text">{children}</div>}
  </div>
)

// The opening section of a page: heading on the left, reading on the right.
export const Intro = ({ eyebrow, title, lead, big, children }) => (
  <div className={`intro ${big ? 'big' : ''}`}>
    <div><Eyebrow>{eyebrow}</Eyebrow><h2>{lines(title)}</h2></div>
    <div className="intro-text">{lead && <p className="intro-lead">{lead}</p>}{children}</div>
  </div>
)

// Questions that open one at a time. items: [question, answer].
export function Questions({ items, open: first = 0 }) {
  const [open, setOpen] = useState(first)
  return (
    <div className="qa">
      {items.map(([q, answer], i) => {
        const on = open === i
        return (
          <article key={q}>
            <h3><button aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
              {on ? <CircleMinus size={20} /> : <CirclePlus size={20} />}{q}
            </button></h3>
            {on && <p>{answer}</p>}
          </article>
        )
      })}
    </div>
  )
}
