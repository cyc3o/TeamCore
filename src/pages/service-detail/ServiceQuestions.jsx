import { useLayoutEffect, useRef, useState } from 'react'
import { Buildings, CalendarCheck, Coins, Lifebuoy, Plus, Wrench } from '@phosphor-icons/react'
import { still } from '../../components/useSeen.js'

const icons = [Buildings, Coins, CalendarCheck, Wrench, Lifebuoy]

// Opening one question makes the others glide to their new places instead of jumping.
export default function ServiceQuestions({ items }) {
  const [open, setOpen] = useState(0)
  const list = useRef(null)
  const before = useRef(null)
  const pick = (i) => {
    before.current = [...list.current.children].map((c) => c.offsetTop)
    setOpen(open === i ? -1 : i)
  }
  useLayoutEffect(() => {
    if (!before.current || still()) return
    ;[...list.current.children].forEach((card, i) => {
      const from = before.current[i] - card.offsetTop
      if (from) card.animate([{ transform: `translateY(${from}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,.9,.3,1)' })
    })
  }, [open])
  return (
    <div className="sd-qa" ref={list}>
      {items.map(([question, answer], i) => {
        const Icon = icons[i]
        const on = open === i
        return (
          <article key={question} className={on ? 'sd-on' : ''}>
            <h3><button aria-expanded={on} aria-controls={`sd-answer-${i}`} onClick={() => pick(i)}><i><Icon size={22} aria-hidden="true" /></i><span>{question}</span><Plus size={20} aria-hidden="true" /></button></h3>
            <p id={`sd-answer-${i}`} hidden={!on}>{answer}</p>
          </article>
        )
      })}
    </div>
  )
}
