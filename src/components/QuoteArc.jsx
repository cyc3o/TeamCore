import { useRef } from 'react'
import { ArrowLeft, ArrowRight, Users, Milestone, ReceiptText, Target, LifeBuoy } from 'lucide-react'
import { promises } from '../data.js'
import useLoopSlider from './useLoopSlider.js'

const N = promises.length
const icons = [Users, Milestone, ReceiptText, Target, LifeBuoy] // same order as promises
const at = (k) => ((k % N) + N) % N

// Promises ride the rim of one big wheel: dragging turns it, and the card at the top turns blue.
export default function QuoteArc() {
  const dots = useRef(null)
  const { pos, go, rail, hold, drag } = useLoopSlider({ reach: 3.5, stay: 7000, onTime: (p) => dots.current.style.setProperty('--p', p) })
  return (
    <div className="arc-box" {...hold}>
      <div className="arc" ref={rail} {...drag}>
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((d) => {
          const k = pos + d
          const [text, name, topic] = promises[at(k)]
          const Icon = icons[at(k)]
          return (
            <article key={k} data-k={k} data-n={`0${at(k) + 1}`} aria-hidden={d ? true : undefined} onClick={() => d && go(d)}>
              <p className="promise">{text}</p>
              <footer><i><Icon size={24} strokeWidth={1.8} /></i><div><b>{name}</b><span>{topic}</span></div></footer>
            </article>
          )
        })}
      </div>
      <div className="arc-nav" ref={dots}>
        <button className="arrow" aria-label="Previous promise" onClick={() => go(-1)}><ArrowLeft size={18} /></button>
        {promises.map(([, name], n) => {
          // Take the shorter way round the loop.
          const step = at(n - at(pos) + 1) - 1
          return <button key={name} className={step ? 'dot' : 'dot now'} aria-label={name} aria-current={!step} onClick={() => step && go(step)}><i /></button>
        })}
        <button className="arrow" aria-label="Next promise" onClick={() => go(1)}><ArrowRight size={18} /></button>
      </div>
    </div>
  )
}
