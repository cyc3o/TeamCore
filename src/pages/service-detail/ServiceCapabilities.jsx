import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from '@phosphor-icons/react'
import { Eyebrow } from '../../components/ui.jsx'
import { still, useSeen } from '../../components/useSeen.js'
import { useTurns } from '../tech-detail/useTurns.js'
import ServiceScene from './ServiceScenes.jsx'

const TURN = 5000

// One large stage and a list beside it. The list moves on by itself and the stage acts out whatever has its turn, until someone picks.
export default function ServiceCapabilities({ head: [label, title], items }) {
  const stage = useRef(null)
  const tabs = useRef(null)
  const seen = useSeen(stage, 0.4)
  const [held, setHeld] = useState(false)
  const [picked, setPicked] = useState(false)
  const going = seen && !held && !picked
  const [on, setOn] = useTurns(items.length, TURN, going)
  const [was, setWas] = useState(0)
  const pick = (i) => { setOn(i); setPicked(true) }

  // The scene before stays long enough to leave.
  useEffect(() => {
    const t = setTimeout(() => setWas(on), 420)
    return () => clearTimeout(t)
  }, [on])

  const keys = (e) => {
    const n = items.length
    const to = { ArrowDown: on + 1, ArrowRight: on + 1, ArrowUp: on - 1, ArrowLeft: on - 1, Home: 0, End: n - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    const next = (to + n) % n
    pick(next)
    tabs.current.querySelectorAll('button')[next].focus()
  }
  const hold = { onPointerEnter: (e) => e.pointerType === 'mouse' && setHeld(true), onPointerLeave: () => setHeld(false) }

  return (
    <div className="sd-show">
      <div className="sd-show-head"><Eyebrow>{label}</Eyebrow><h2>{title}</h2></div>
      <div className="sd-list" role="tablist" aria-orientation="vertical" aria-label={title} ref={tabs} style={{ '--on': on }} onKeyDown={keys}
        onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)} onBlur={() => setHeld(false)} {...hold}>
        <i className="sd-glide" aria-hidden="true">{going && !still() && <b key={on} style={{ animationDuration: `${TURN}ms` }} />}</i>
        {items.map(([name], i) => (
          <button key={name} role="tab" id={`sd-tab-${i}`} aria-selected={i === on} aria-controls="sd-stage" tabIndex={i === on ? 0 : -1} onClick={() => pick(i)}>{name}</button>
        ))}
      </div>
      <div className="sd-stage" id="sd-stage" role="tabpanel" aria-labelledby={`sd-tab-${on}`} ref={stage} {...hold}>
        <div className="sd-screen">
          {[...new Set([was, on])].map((i) => <div key={i} className={i === on ? `sd-now ${seen ? 'sd-play' : ''}` : 'sd-out'}><ServiceScene of={items[i][2]} /></div>)}
        </div>
        {/* Every text lies in the same place, so the stage keeps its height whichever one shows. */}
        <div className="sd-says">
          {items.map(([name, text], i) => <div key={name} className={i === on ? 'sd-now' : ''} aria-hidden={i !== on}><h3>{name}</h3><p>{text}</p></div>)}
        </div>
        <button className="sd-hold" onClick={() => { setPicked(!picked); setHeld(false) }} aria-label={picked ? 'Play the capabilities one after another' : 'Pause on this capability'}>
          {picked ? <Play size={18} weight="fill" aria-hidden="true" /> : <Pause size={18} weight="fill" aria-hidden="true" />}
        </button>
      </div>
    </div>
  )
}
