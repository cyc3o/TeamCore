import { useEffect, useRef, useState } from 'react'
import { Handshake } from '@phosphor-icons/react'
import { Check, CheckCircle, Flag, Layers, Target } from '../../icons.js'
import { still, useSeen } from '../../components/useSeen.js'

const icons = [Target, Handshake, Layers, CheckCircle]

const Hand = ({ name, className }) => (
  <span className={`sv-hand ${className}`}>
    <svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 3l6 17 3-7 7-3z" /></svg><b>{name}</b>
  </span>
)

// One product on the board. The four points act on it in turn, and it always ends up whole:
// 0 a piece is made to fit the goal, 1 two people carry it in together, 2 the product grows into room left for it, 3 every part is checked.
const Board = ({ scene, live }) => (
  <div className={`sv-board sv-s${scene} ${live ? 'sv-live' : ''}`} aria-hidden="true">
    <div className="sv-scene">
      {[0, 1, 2].map((i) => <span key={i} className={`sv-room sv-r${i}`}><i><u /><u /><u /></i></span>)}
      <div className="sv-app">
        <span className="sv-bar"><i /><i /><i /></span>
        <span className="sv-b sv-pic"><svg viewBox="0 0 236 150" preserveAspectRatio="none"><path d="M0 118l62-52 46 38 52-60 76 66v40H0z" /></svg><u /></span>
        <span className="sv-b sv-chart"><i /><i /><i /></span>
        <span className="sv-b sv-list"><i /><i /><i /></span>
        <span className="sv-gap"><Flag size={18} />Your Goal</span>
        <span className="sv-b sv-key"><em><Flag size={18} weight="fill" />Your Goal</em><Hand name="You" className="sv-you" /><Hand name="Ryvont" className="sv-us" /></span>
        {[0, 1, 2, 3].map((i) => <span key={i} className={`sv-tick sv-t${i}`}><Check size={14} weight="bold" /></span>)}
      </div>
      <span className="sv-lens"><svg viewBox="0 0 120 120"><path d="M80 80l28 28" /><circle cx="52" cy="52" r="40" /></svg></span>
    </div>
  </div>
)

// The board stands in the middle; the chosen point joins onto it and the product acts it out.
export default function BuildBoard({ items }) {
  const [at, setAt] = useState(0)
  const [held, setHeld] = useState(false)
  // Once somebody has chosen for themselves, the board stops moving on by itself.
  const [chosen, setChosen] = useState(false)
  const box = useRef(null)
  const seen = useSeen(box, 0.35)
  useEffect(() => {
    if (!seen || held || chosen || still()) return
    const t = setTimeout(() => setAt((at + 1) % items.length), 5600)
    return () => clearTimeout(t)
  }, [seen, held, chosen, at])

  return (
    <div className="sv-diff" ref={box} onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)} onBlur={() => setHeld(false)}>
      <Board key={at} scene={at} live={seen} />
      {items.map(([title, text], i) => {
        const Icon = icons[i]
        return (
          <article key={title} className={`sv-point sv-p${i} ${i === at ? 'sv-on' : ''}`} onClick={() => { setAt(i); setChosen(true) }}>
            <i className="sv-mark"><Icon size={24} /></i>
            <h3><button aria-pressed={i === at}>{title}</button></h3>
            <p>{text}</p>
          </article>
        )
      })}
    </div>
  )
}
