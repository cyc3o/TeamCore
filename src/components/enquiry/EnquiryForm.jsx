import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Building2, Mail, PenLine, Phone, User } from '../../icons.js'
import { useEnquiry } from '../useEnquiry.js'
import { Legs, Sitter } from '../robot/Robot.jsx'
import './enquiry.css'

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const subjects = [[/\b(ai|ml|gpt|chat ?bot|machine learning|automation)\b/i, 'AI? My Favourite Subject.'], [/\b(web3|blockchain|crypto|smart contract|nft|wallet)\b/i, 'Web3. Noted, Block By Block.'], [/\b(app|ios|android|mobile)\b/i, 'An App. Love It.'], [/\b(website|web ?site|web app|portal|dashboard)\b/i, 'Something For The Web. Got It.'], [/\b(shop|store|e-?commerce)\b/i, 'A Store. Writing That Down.']]

// What the robot says about the line being written. It only ever repeats what is really in the field.
function remark(name, value) {
  const v = value.trim()
  if (!v) return 'I’m Listening.'
  if (name === 'name') return v.length < 2 ? 'And Your Name Is…' : `Nice To Meet You, ${cap(v.split(/\s+/)[0]).slice(0, 14)}.`
  if (name === 'email') return /^\S+@\S+\.\S{2,}$/.test(v) ? 'Email Noted.' : 'Taking Down Your Email…'
  if (name === 'company') return `${cap(v).slice(0, 18)}. Noted.`
  if (name === 'phone') return v.replace(/\D/g, '').length > 7 ? 'Number Noted.' : 'Taking Down The Number…'
  const words = v.split(/\s+/).length, found = subjects.find(([is]) => is.test(v))
  if (words < 4) return 'Tell Me More…'
  if (words > 24) return 'This Is Getting Good.'
  return found ? found[1] : words < 12 ? 'Yes, Go On…' : 'Writing Every Word Down.'
}

const Spinner = () => <span className="enq-spin" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</span>

export default function EnquiryForm() {
  const { status, submit, busy } = useEnquiry(1300)
  const root = useRef(null), idle = useRef([]), marks = useRef(0)
  const [note, setNote] = useState(null) // the robot is out while there is a note
  const [mood, setMood] = useState('calm')
  const [who, setWho] = useState('')
  const [done, setDone] = useState(0) // 1: the button ticks, 2: the card turns to its thanks

  const later = (ms, fn) => idle.current.push(setTimeout(fn, ms))
  const still = () => { idle.current.forEach(clearTimeout); idle.current = [] }
  useEffect(() => still, [])

  // Every keystroke is one stroke of the pen; four full lines and the page turns.
  function onInput(e) {
    const el = e.target, css = root.current.style, lines = root.current.querySelectorAll('.rb-line')
    if (!el.name || busy) return
    marks.current += 1
    const at = marks.current % 72, row = Math.floor(at / 18), far = (at % 18) / 18
    lines.forEach((l, i) => { l.style.strokeDashoffset = i < row ? 0 : i > row ? 1.02 : 1.02 - far })
    css.setProperty('--px', `${55 + row * 1.3 + far * 30}px`); css.setProperty('--py', `${126 + row * 6.6 - far * 5 + (marks.current % 2) * 2}px`)
    setNote(remark(el.name, el.value)); setMood(el.name === 'details' && el.value.trim().split(/\s+/).length > 24 ? 'wow' : 'calm')
    look(el); still()
    later(1100, () => { setNote(el.value.trim() ? 'All Noted.' : 'Take Your Time.'); setMood('happy') })
    later(2900, () => setNote(null))
  }
  // The eyes go to the field being filled in. On a phone the card is taller than the screen, so there the robot sits on that field.
  function look(el) {
    const f = root.current.getBoundingClientRect(), r = el.closest('.field').getBoundingClientRect()
    root.current.style.setProperty('--seat', `${r.top - f.top}px`)
    const x = (r.left + Math.min(r.width, 200) - f.left) / f.width
    root.current.style.setProperty('--gx', `${(x - 0.84) * 9}px`); root.current.style.setProperty('--gy', '4px')
  }
  const onSubmit = (e) => { setWho(cap(String(new FormData(e.currentTarget).get('name')).trim().split(/\s+/)[0]).slice(0, 18)); still(); setNote('Sending It Over…'); setMood('think'); submit(e) }
  useEffect(() => {
    if (status.kind === 'ok') { setDone(1); setNote('Sent!'); setMood('love'); later(1000, () => setDone(2)); later(4200, () => setNote(null)) }
    if (status.kind === 'err') { setNote('That Did Not Go Through.'); setMood('sorry'); later(4200, () => setNote(null)) }
  }, [status])
  const again = () => { still(); setDone(0); setNote(null); setMood('calm'); setTimeout(() => root.current?.querySelector('input').focus({ preventScroll: true }), 60) }
  const shown = useRef('')
  if (note) shown.current = note

  return (
    <div className={`enq${note ? ' out' : ''}${done ? ' sent' : ''}${done > 1 ? ' thanks' : ''}`} ref={root}>
      <div className="enq-bot" aria-hidden="true"><p key={shown.current}>{shown.current}</p><Sitter mood={mood} /></div>
      <div className="enq-legs" aria-hidden="true"><Legs /></div>
      <form onSubmit={onSubmit} onInput={onInput} inert={done > 1}>
        <h3>Have A Big Idea? Let’s Make It Real.</h3>
        <p>Tell Us What You’re Working On. A Senior Engineer Reads Every Message And Replies Within One Business Day.</p>
        <div className="row">
          <label>Full Name<span className="field"><User size={18} /><input name="name" required autoComplete="name" placeholder="Your Name" /></span></label>
          <label>Email<span className="field"><Mail size={18} /><input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></span></label>
        </div>
        <div className="row">
          <label>Company<span className="field"><Building2 size={18} /><input name="company" autoComplete="organization" placeholder="Company Name" /></span></label>
          <label>Phone Number<span className="field"><Phone size={18} /><input name="phone" type="tel" autoComplete="tel" placeholder="Phone Number" /></span></label>
        </div>
        <label>Tell Us About Your Project<span className="field area"><PenLine size={18} /><textarea name="details" required rows="4" placeholder="What Are You Building, And Where Are You Now?" /></span></label>
        <div className="form-end">
          <output className={status.kind} aria-live="polite">{status.kind === 'err' ? status.text : ''}{status.kind === 'busy' && <span className="enq-hide">Sending</span>}</output>
          <button className={`btn blue send${busy ? ' busy' : ''}${done ? ' ok' : ''}`} disabled={busy || done > 0}>
            <span>Send Inquiry <ArrowRight size={18} /></span>{busy && <Spinner />}{done > 0 && <svg className="enq-tick" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M5.500 12.500l4.300 4.300 8.700-9.300" /></svg>}
          </button>
        </div>
      </form>
      {done > 0 && <svg className="enq-plane" viewBox="0 0 48 48" aria-hidden="true"><path d="M3 22L45 4 32 43 21 28z" fill="#fff" /><path d="M45 4L21 28l2 13 5-7" fill="#b9c8ff" /><path d="M3 22L45 4 21 28z" fill="#e4eaff" /></svg>}
      {done > 1 && (
        <div className="enq-done" role="status">
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle className="enq-wave" cx="60" cy="60" r="50" /><circle className="enq-wave" cx="60" cy="60" r="50" /><circle className="enq-disc" cx="60" cy="60" r="50" /><path pathLength="1" d="M38 62l15 15 30-32" /></svg>
          <h3>Done{who && `, ${who}`}.</h3>
          <p>Your Message Is With Us. A Reply Comes Within One Business Day.</p>
          <button type="button" onClick={again}>Send Another</button>
        </div>
      )}
    </div>
  )
}
