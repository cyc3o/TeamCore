import { useEffect, useRef, useState } from 'react'
import { still } from '../../components/useSeen.js'
import ServiceScene from './ServiceScenes.jsx'

// Six cards, each with a small screen. One screen at a time wakes and acts out its capability; pointing at a card wakes that one.
export default function ServiceCapabilities({ items }) {
  const list = useRef(null)
  const [on, setOn] = useState(-1)
  const [held, setHeld] = useState(false)
  const [inView, setInView] = useState([])

  useEffect(() => {
    const cards = [...list.current.children]
    const showing = new Set()
    const view = new IntersectionObserver((entries) => {
      for (const e of entries) showing[e.isIntersecting ? 'add' : 'delete'](cards.indexOf(e.target))
      setInView([...showing].sort())
    }, { threshold: 0.75 })
    cards.forEach((c) => view.observe(c))
    return () => view.disconnect()
  }, [])

  // The turn passes along the cards that can be seen, and rests while one is held.
  useEffect(() => {
    if (still() || held) return
    if (!inView.includes(on)) { setOn(inView[0] ?? -1); return }
    const t = setTimeout(() => setOn(inView[(inView.indexOf(on) + 1) % inView.length]), 3600)
    return () => clearTimeout(t)
  }, [inView, on, held])

  const hold = (i) => { setOn(i); setHeld(true) }
  return (
    <ul className="sd-caps" ref={list} onPointerLeave={() => setHeld(false)}>
      {items.map(([title, text, scene], i) => (
        <li key={title} className={i === on ? 'sd-on' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && hold(i)}>
          <div className={i === on ? 'sd-screen sd-awake sd-play' : 'sd-screen'}><ServiceScene of={scene} /></div>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  )
}
