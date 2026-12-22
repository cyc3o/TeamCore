import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { a, faqs } from '../data.js'
import { Eyebrow } from './ui.jsx'

// Choosing a question sends it into the chat on the photo, and the answer comes back under it.
export default function FaqChat() {
  const [log, setLog] = useState([{ id: 0, q: 0 }])
  const now = log[log.length - 1].q
  const ask = (q) => q !== now && setLog([...log.slice(-1), { id: log[log.length - 1].id + 1, q }])
  return (
    <div className="wrap faq">
      <div className="faq-head"><Eyebrow>FAQ</Eyebrow><h2>Frequently Asked <em>Questions</em></h2></div>
      <div className="faq-list">
        {faqs.map(([q], i) => <button key={q} aria-pressed={i === now} onClick={() => ask(i)}><span>{q}</span><i><ArrowUpRight size={18} /></i></button>)}
      </div>
      <div className="chat">
        <img src={a('faq.webp')} alt="" loading="lazy" />
        <div className="thread" aria-live="polite">
          {log.map(({ id, q }) => (
            <div key={id} aria-hidden={id !== log[log.length - 1].id || undefined} className={id ? 'pair new' : 'pair'}><div><p className="me">{faqs[q][0]}</p><p className="us">{faqs[q][1]}</p></div></div>
          ))}
        </div>
      </div>
    </div>
  )
}
