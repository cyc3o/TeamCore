import { useRef, useState } from 'react'
import { Activity, ArrowUp, Building2, CalendarClock, Check, ClipboardList, Cloud, Flag, HeartPulse, Landmark, LifeBuoy, MessagesSquare, Milestone, ReceiptText, Rocket, ShoppingBag, Sparkles, UserPlus, Users, Wallet, Workflow, Wrench } from 'lucide-react'
import { a, faqs } from '../data.js'
import { Eyebrow } from './ui.jsx'
import { useSeen } from './useSeen.js'

// Same order as faqs: the icon of the question, then the icons of its three or four facts.
const icons = [
  [Building2, Landmark, HeartPulse, Cloud, ShoppingBag],
  [Wallet, MessagesSquare, ClipboardList, ReceiptText],
  [CalendarClock, Milestone, Flag, Rocket],
  [Users, Workflow, UserPlus],
  [LifeBuoy, Wrench, Activity, Sparkles],
]

// Each answer lays its facts out in its own shape, so no two replies look alike.
function Message({ q, old }) {
  const [question, answer, facts, shape] = faqs[q]
  return (
    <div className="pair" aria-hidden={old || undefined}>
      <div>
        <p className="me">{question}</p>
        <div className="reply">
          <span className="typing" aria-hidden="true"><i /><i /><i /></span>
          <div className={`us ${shape}`}>
            <p>{answer}</p>
            <ul>{facts.map((fact, i) => { const Icon = icons[q][i + 1]; return <li key={fact} style={{ '--i': i }}><i><Icon size={18} /></i><b>{fact}</b></li> })}</ul>
          </div>
        </div>
      </div>
    </div>
  )
}

// Choosing a question sends it into the chat on the photo, and the answer is typed back.
export default function FaqChat() {
  const [log, setLog] = useState([{ id: 0, q: 0 }])
  const root = useRef(null)
  const chat = useRef(null)
  const seen = useSeen(root, 0.35, true)
  const last = log[log.length - 1]
  function ask(q) {
    if (q !== last.q) setLog([last, { id: last.id + 1, q }])
    // On a phone the chat sits above the questions, so bring it back into view.
    if (matchMedia('(max-width:820px)').matches) chat.current.scrollIntoView({ block: 'nearest' })
  }
  return (
    <div className={seen ? 'wrap faq seen' : 'wrap faq'} ref={root}>
      <div className="faq-head"><Eyebrow>FAQ</Eyebrow><h2>Frequently Asked <em>Questions</em></h2></div>
      <div className="faq-list" style={{ '--now': last.q, '--count': faqs.length }}>
        {faqs.map(([question], i) => {
          const Icon = icons[i][0]
          const on = i === last.q
          return <button key={question} aria-pressed={on} onClick={() => ask(i)}><i><Icon size={20} /></i><span>{question}</span>{on ? <Check size={20} /> : <ArrowUp size={20} />}</button>
        })}
      </div>
      <div className="chat" ref={chat}>
        <img src={a('faq.webp')} alt="" loading="lazy" />
        <div className="thread" aria-live="polite">{log.map(({ id, q }) => <Message key={id} q={q} old={id !== last.id} />)}</div>
      </div>
    </div>
  )
}
