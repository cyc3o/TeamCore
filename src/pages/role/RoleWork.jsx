import { useEffect, useRef, useState } from 'react'
import { still } from '../../components/useSeen.js'
import scenes from './RoleScenes.jsx'

// The responsibilities. A drawing plays when its card arrives; after that the cards on screen take turns.
export default function RoleWork({ role }) {
  const list = useRef(null)
  const shown = useRef(new Set())
  const [met, setMet] = useState([]) // cards that have been on screen
  const [runs, setRuns] = useState(role.doing.map(() => 0))
  const drawn = scenes[role.slug] || []
  const replay = (i) => { if (!still()) setRuns((r) => r.map((n, k) => (k === i ? n + 1 : n))) }

  useEffect(() => {
    const cards = [...list.current.children]
    let turn = -1
    const view = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const i = cards.indexOf(e.target)
        if (e.isIntersecting) { shown.current.add(i); setMet((m) => (m.includes(i) ? m : [...m, i])) } else shown.current.delete(i)
      })
    }, { threshold: 0.45 })
    cards.forEach((c) => view.observe(c))
    const timer = setInterval(() => {
      if (!shown.current.size) return
      do turn = (turn + 1) % cards.length; while (!shown.current.has(turn))
      replay(turn)
    }, 5500)
    return () => { view.disconnect(); clearInterval(timer) }
  }, [])

  return (
    <ul className="ro-work" ref={list}>
      {role.doing.map((text, i) => {
        const [title, art] = drawn[i] || []
        return (
          <li key={text} className={met.includes(i) ? 'met' : ''}>
            {art && <div className="ro-scene" aria-hidden="true" onClick={() => replay(i)}><svg key={runs[i]} viewBox="0 0 320 240">{art}</svg></div>}
            <div>{title && <h3>{title}</h3>}<p>{text}</p></div>
          </li>
        )
      })}
    </ul>
  )
}
