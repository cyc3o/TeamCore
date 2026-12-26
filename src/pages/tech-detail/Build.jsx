import { toolHref } from '../../techs.js'
import { useEffect, useRef, useState } from 'react'
import TechIcon from '../../components/TechIcon.jsx'
import { useSeen } from '../../components/useSeen.js'
import scenes from './scenes.jsx'
import { tint } from './kit.jsx'
import { useTurns } from './useTurns.js'

// The technologies as app icons in their own colours.
export function Tools({ items, group, on }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.2, true)
  return (
    <ul className={seen ? 'td-tools in' : 'td-tools'} ref={box} style={{ '--n': items.length > 5 ? 3 : items.length }}>
      {items.map((name, i) => <li key={name} style={{ '--i': i }}><a href={toolHref(group, name)} aria-current={name === on ? 'page' : undefined}><i style={{ color: tint(name) }}><TechIcon name={name} size={36} /></i>{name}</a></li>)}
    </ul>
  )
}

// What we build in this area. The drawing beside the list acts out the line that is chosen.
// `topics` are the lines to show, by their place in the full list, which is also their place in the drawing.
export default function Build({ slug, items, topics = items.map((_, i) => i) }) {
  const Scene = scenes[slug]
  const stage = useRef(null)
  const list = useRef(null)
  const seen = useSeen(stage, 0.3)
  const [held, setHeld] = useState(false)
  const narrow = () => matchMedia('(max-width:900px)').matches
  const [on, setOn, setPicked] = useTurns(topics.length, 5200, seen && !held && !narrow())

  // On a phone the drawing stays in view and the lines pass under it, so the line being read is the one shown.
  useEffect(() => {
    const rows = [...list.current.children]
    const view = new IntersectionObserver((entries) => {
      const now = entries.filter((e) => e.isIntersecting).at(-1)
      if (now && narrow()) setOn(rows.indexOf(now.target))
    }, { rootMargin: '-60% 0px -39% 0px' })
    rows.forEach((row) => view.observe(row))
    return () => view.disconnect()
  }, [])

  return (
    <div className={topics.length < items.length ? 'td-make td-few' : 'td-make'}>
      <div className={seen ? 'td-stage td-in td-run' : 'td-stage'} ref={stage} aria-hidden="true">
        <svg className="td-art" viewBox="0 0 600 540"><Scene on={topics[on]} /></svg>
      </div>
      <ul className="td-list" ref={list} style={{ '--on': on, '--rows': topics.length }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)}
        onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)} onBlur={() => setHeld(false)}>
        {topics.map((topic, i) => {
          const [title, text] = items[topic]
          const pick = () => { setOn(i); setPicked(true) }
          return (
            <li key={title} className={i === on ? 'on' : ''} onClick={pick} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}>
              <h3><button aria-pressed={i === on} onFocus={(e) => e.target.matches(':focus-visible') && setOn(i)}>{title}</button></h3>
              <p>{text}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
