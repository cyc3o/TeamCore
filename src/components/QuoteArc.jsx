import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { a, quotes } from '../data.js'
import useLoopSlider from './useLoopSlider.js'

const N = quotes.length
const at = (k) => ((k % N) + N) % N

// Quotes ride the rim of one big wheel: dragging turns it, and the card at the top turns blue.
export default function QuoteArc() {
  const dots = useRef(null)
  const { pos, go, rail, hold, drag } = useLoopSlider({ reach: 3.5, stay: 7000, onTime: (p) => dots.current.style.setProperty('--p', p) })
  return (
    <div className="arc-box" {...hold}>
      <div className="arc" ref={rail} {...drag}>
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((d) => {
          const k = pos + d
          const [text, name, role] = quotes[at(k)]
          return (
            <article key={k} data-k={k} aria-hidden={d ? true : undefined} onClick={() => d && go(d)}>
              <blockquote>{text}</blockquote>
              <footer><img src={a(`quote-${at(k) + 1}.webp`)} alt="" draggable="false" /><div><b>{name}</b><span>{role}</span></div></footer>
            </article>
          )
        })}
      </div>
      <div className="arc-nav" ref={dots}>
        <button className="arrow" aria-label="Previous quote" onClick={() => go(-1)}><ArrowLeft size={18} /></button>
        {quotes.map(([, name], n) => {
          // Take the shorter way round the loop.
          const step = at(n - at(pos) + 1) - 1
          return <button key={name} className={step ? 'dot' : 'dot now'} aria-label={`Quote ${n + 1}`} aria-current={!step} onClick={() => step && go(step)}><i /></button>
        })}
        <button className="arrow" aria-label="Next quote" onClick={() => go(1)}><ArrowRight size={18} /></button>
      </div>
    </div>
  )
}
