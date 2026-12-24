import { useRef } from 'react'
import { Eyebrow } from '../components/ui.jsx'
import { useSeen } from '../components/useSeen.js'

// A heading that introduces a block, centred or left as the block needs.
export const Lead = ({ eyebrow, title, children, center }) => (
  <div className={center ? 'lead-head center' : 'lead-head'}>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2>{title}</h2>
    {children && <div className="lead-body">{children}</div>}
  </div>
)

// Cards that rise into place the first time they come into view.
export function Cards({ items, className = '', render }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.12)
  return (
    <div className={`rise ${className} ${seen ? 'in' : ''}`} ref={box}>
      {items.map((item, i) => render(item, i))}
    </div>
  )
}

export const NumberCards = ({ items }) => (
  <Cards className="num-cards" items={items} render={([title, text], i) => (
    <article key={title} style={{ '--i': i }}>
      <b>{String(i + 1).padStart(2, '0')}</b>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )} />
)

export const PlainCards = ({ items, className = 'plain-cards' }) => (
  <Cards className={className} items={items} render={([title, text], i) => (
    <article key={title} style={{ '--i': i }}>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )} />
)
