import { useRef, useState } from 'react'
import { CircleMinus, CirclePlus } from 'lucide-react'
import { Eyebrow } from '../components/ui.jsx'
import { useSeen } from '../components/useSeen.js'

// Cards that rise into place the first time they come into view.
export function Cards({ items, className = '', render, as: Tag = 'div' }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.08, true)
  return (
    <Tag className={`rise ${className} ${seen ? 'in' : ''}`} ref={box}>
      {items.map((item, i) => render(item, i))}
    </Tag>
  )
}

// Keeps each sentence of a heading together, so lines break between them.
const lines = (title) => typeof title === 'string'
  ? title.split(/(?<=[.?]) /).map((s, i) => <span key={i}>{i > 0 && ' '}<span className="line">{s}</span></span>) : title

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

// The same opening with a photo on the right instead of the reading.
export const PhotoIntro = ({ eyebrow, title, photo, big, children }) => (
  <div className={`photo-intro ${big ? 'big' : ''}`}>
    <div><Eyebrow>{eyebrow}</Eyebrow><h2>{lines(title)}</h2><div className="intro-text">{children}</div></div>
    <img src={`/assets/pages/${photo}.webp`} alt="" loading="lazy" />
  </div>
)

// A ruled grid. Each item is [title, text]; icons line up with the items, numbered counts them instead.
export const Cells = ({ items, cols = 4, icons = [], numbered, photos, tall, className = '' }) => (
  <Cards className={`cells c${cols} ${tall ? 'tall' : ''} ${className}`} items={items} render={([title, text], i) => {
    const Icon = icons[i]
    return (
      <article key={title} style={{ '--i': i }}>
        {photos && <img src={`/assets/pages/${photos[i]}.webp`} alt="" loading="lazy" />}
        {Icon && <Icon className="cell-icon" strokeWidth={1.4} aria-hidden="true" />}
        {numbered && <b className="cell-no">{String(i + 1).padStart(2, '0')}</b>}
        <div><h3>{title}</h3><p>{text}</p></div>
      </article>
    )
  }} />
)

// A photo beside a ruled list.
export const PhotoList = ({ photo, children, className = '' }) => (
  <div className={`photo-list ${className}`}>
    <img src={photo} alt="" loading="lazy" />
    {children}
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
              {on ? <CircleMinus size={20} strokeWidth={1.6} /> : <CirclePlus size={20} strokeWidth={1.6} />}{q}
            </button></h3>
            {on && <p>{answer}</p>}
          </article>
        )
      })}
    </div>
  )
}

// A row of choices that filters what is below it.
export const Segments = ({ items, value, onPick, label }) => (
  <div className="seg" role="group" aria-label={label}>
    {items.map((c) => <button key={c} aria-pressed={c === value} onClick={() => onPick(c)}>{c}</button>)}
  </div>
)
