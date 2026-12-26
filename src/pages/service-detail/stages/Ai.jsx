import { useEffect, useRef } from 'react'
import { ChatText, Check, Handshake, Package, Receipt, Scroll, Truck } from '@phosphor-icons/react'
import { still, useSeen } from '../../../components/useSeen.js'
import './ai.css'

// Leans a stage towards the mouse: --tx and --ty go from -1 to 1, one write per frame, and rest when the mouse does.
export function useLean(ref) {
  useEffect(() => {
    const el = ref.current, area = el.closest('header') || el
    if (still() || !matchMedia('(hover:hover) and (pointer:fine)').matches) return
    const now = [0, 0], goal = [0, 0]
    let frame = 0
    const step = () => {
      let moving = false
      for (const i of [0, 1]) { now[i] += (goal[i] - now[i]) * 0.1; if (Math.abs(goal[i] - now[i]) > 0.002) moving = true }
      el.style.setProperty('--tx', now[0].toFixed(3)); el.style.setProperty('--ty', now[1].toFixed(3))
      frame = moving ? requestAnimationFrame(step) : 0
    }
    const go = (x, y) => { goal[0] = x; goal[1] = y; frame ||= requestAnimationFrame(step) }
    const move = (e) => { if (e.pointerType === 'mouse') { const b = area.getBoundingClientRect(); go(((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1) } }
    const leave = () => go(0, 0)
    area.addEventListener('pointermove', move); area.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(frame); area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave) }
  }, [])
}

// Two decisions: the question, the answer, and the three papers it rests on: name, icon, how the paper is ruled, and the line that matters.
const cases = [
  { ask: 'Refund or Replace?', answer: 'Send a Replacement', papers: [['Message', ChatText, 'prose', 'The base arrived', 'cracked'], ['Order', Package, 'table', 'Delivered', '4 days ago'], ['Policy', Scroll, 'rules', 'Replace within', '30 days']] },
  { ask: 'Pay in Full?', answer: 'Pay for 38 Chairs', papers: [['Invoice', Receipt, 'table', '40 chairs', 'billed'], ['Delivery', Truck, 'rules', '38 chairs', 'received'], ['Contract', Handshake, 'prose', 'Pay for what', 'arrives']] },
]

const Lines = ({ n }) => Array.from({ length: n }, (_, i) => <i key={i} />)

// Papers come in and are read, the line that matters is marked, and the marked lines become the reasons on one card.
// The papers stay behind the card, in the colours of the reasons. A person approves; then the case is filed and the next one arrives.
export default function Ai() {
  const el = useRef(null), seen = useSeen(el, 0.1)
  useLean(el)
  return (
    <div ref={el} className={seen ? 'va on' : 'va'}>
      <div className="va-world">
        <i className="va-floor" />
        <div className="va-back"><svg viewBox="0 0 564 410" preserveAspectRatio="none"><path d="M0 34A34 34 0 0 1 34 0H168a30 30 0 0 1 22 10l20 22a30 30 0 0 0 22 10H530a34 34 0 0 1 34 34V376a34 34 0 0 1-34 34H34a34 34 0 0 1-34-34z" /></svg></div>
        {cases.map(({ ask, answer, papers }, c) => (
          <div key={answer} className={`va-case va-case${c + 1}`}>
            {papers.map(([name, Icon, kind, one, two], i) => (
              <div key={name} className={`va-paper va-p${i + 1} va-${kind}`}>
                <b><Icon weight="fill" />{name}</b>
                <div className="va-rule"><Lines n={2} /></div>
                <p><span>{one}</span><span>{two}</span></p>
                <div className="va-rule"><Lines n={6} /></div>
              </div>
            ))}
            <div className="va-card">
              <h3><span className="va-ask">{ask}</span><span className="va-say">{answer}</span></h3>
              {papers.map(([name, Icon, , one, two], i) => <div key={name} className={`va-why va-p${i + 1}`}><Icon weight="fill" /><span>{one} {two}</span><em>{name}</em></div>)}
              <div className="va-foot"><div className="va-yes">Approve<div><Check weight="bold" />Approved</div></div><div className="va-no">Change It</div></div>
              <svg className="va-hand" viewBox="0 0 24 24"><path d="M5 2.500l14.500 9.300-6.500 1.300-3.500 6.200z" /></svg>
            </div>
          </div>
        ))}
        <div className="va-pocket" />
      </div>
    </div>
  )
}
