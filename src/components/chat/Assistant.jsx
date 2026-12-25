import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUp, Heart, X } from '../../icons.js'
import { Face } from '../robot/Robot.jsx'
import './chat.css'

const nap = (ms) => new Promise((r) => setTimeout(r, ms))
// A moment to read, then about as long as it takes to type the line.
const reading = (text) => 420 + Math.min(900, text.length * 14), typing = (text) => 520 + Math.min(2100, text.length * 19)

function Brief({ brief, state, onSend, onDrop }) {
  return (
    <div className="ch-brief">
      <dl><div><dt>Idea</dt><dd>{brief.details}</dd></div><div><dt>Name</dt><dd>{brief.name}</dd></div><div><dt>Email</dt><dd>{brief.email}</dd></div></dl>
      {state ? <p>{state}</p> : <div><button onClick={onDrop}>Discard</button><button className="go" onClick={onSend}>Send It</button></div>}
    </div>
  )
}

// The robot in the corner. It opens on every page and keeps its conversation while the visitor moves around the site.
export default function Assistant() {
  const [open, setOpen] = useState(false), [met, setMet] = useState(false), [nudge, setNudge] = useState(false)
  const [log, setLog] = useState([]), [busy, setBusy] = useState(false), [mood, setMood] = useState('calm'), [chips, setChips] = useState([])
  const [text, setText] = useState(''), [unread, setUnread] = useState(0), [aside, setAside] = useState(false)
  const mind = useRef(null), line = useRef(Promise.resolve()), end = useRef(null), field = useRef(null), key = useRef(0), shown = useRef(false), alive = useRef(true), knob = useRef(null)
  shown.current = open

  const add = (m) => { const id = ++key.current; setLog((l) => [...l, { id, ...m }]); if (m.by === 'bot' && !shown.current) setUnread((n) => n + 1); return id }
  // One thing at a time, the way a person answers: read it, type, send, type the next line.
  const speak = (out, heard = '') => {
    line.current = line.current.then(async () => {
      if (!alive.current) return
      setChips([]); await nap(reading(heard))
      if (out.heart) setLog((l) => { const i = l.findLastIndex((m) => m.by === 'me'); return l.map((m, k) => (k === i ? { ...m, heart: true } : m)) })
      for (const [i, say] of out.say.entries()) {
        setBusy(true); setMood(i ? out.mood : 'think'); await nap(typing(say)); setBusy(false)
        if (!alive.current) return
        setMood(out.mood); add({ by: 'bot', text: say }); await nap(260)
      }
      if (out.brief) add({ by: 'brief', brief: out.brief })
      if (out.card) add({ by: 'card', card: out.card })
      setChips(out.chips || [])
      setTimeout(() => setMood((m) => (m === out.mood && m !== 'happy' ? 'calm' : m)), 5000)
    })
  }
  const load = async () => { if (!mind.current) mind.current = import('./mind.js').then((m) => m.createMind()); return mind.current }
  async function show() {
    setOpen(true); setUnread(0); setNudge(false)
    const m = await load()
    if (!met) { setMet(true); speak(m.hello()) }
  }
  async function say(t) {
    const words = t.trim()
    if (!words) return
    setText(''); add({ by: 'me', text: words }); setLog((l) => l.map((m) => (m.by === 'brief' && !m.state ? { ...m, state: 'Updated Below' } : m)))
    const out = (await load()).reply(words)
    if (out.send) send(); else speak(out, words)
  }
  const mark = (state) => setLog((l) => { const i = l.findLastIndex((m) => m.by === 'brief'); return l.map((m, k) => (k === i ? { ...m, state } : m)) })
  const brief = () => [...logNow.current].reverse().find((m) => m.by === 'brief')?.brief
  const logNow = useRef(log); logNow.current = log
  async function send() {
    const b = brief(), m = await load(); mark('Sending…')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...b, interest: 'Chat' }) })
      if (!res.ok) throw 0
      mark('Sent'); speak(m.sent())
    } catch { mark('Not Sent'); speak(m.failed()) }
  }
  const drop = async () => { mark('Discarded'); speak((await load()).reply('cancel')) }

  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
  // One quiet hello per visit, and never again once it has been closed or answered.
  useEffect(() => {
    let had = true
    try { had = sessionStorage.ryvo } catch { /* storage can be switched off */ }
    if (had) return
    const t = setTimeout(() => { if (!shown.current) { setNudge(true); setMood('happy'); try { sessionStorage.ryvo = 1 } catch { /* as above */ } } }, 7000), u = setTimeout(() => setNudge(false), 13000)
    return () => { clearTimeout(t); clearTimeout(u) }
  }, [])
  useEffect(() => { if (!nudge) return; const y = scrollY, off = () => { if (Math.abs(scrollY - y) > 60) setNudge(false) }; addEventListener('scroll', off, { passive: true }); return () => removeEventListener('scroll', off) }, [nudge])
  useEffect(() => {
    let t
    const look = () => { const x = innerWidth - 50, y = innerHeight - 50; setAside([[0, 0], [-34, 0], [0, -34]].some(([a, b]) => document.elementsFromPoint(x + a, y + b).some((el) => !el.closest('.ch') && el.closest('form, main .btn, footer a')))) }
    const soon = () => { clearTimeout(t); t = setTimeout(look, 90) }
    addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon)
    return () => { clearTimeout(t); removeEventListener('scroll', soon); removeEventListener('resize', soon) }
  }, [])
  useEffect(() => { const el = end.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }) }, [log, busy, chips, open])
  useEffect(() => {
    if (!open) return
    if (matchMedia('(hover: hover)').matches) field.current.focus({ preventScroll: true })
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); knob.current.focus() } }
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])

  return (
    <aside className={`ch${open ? ' open' : ''}${aside ? ' aside' : ''}`} aria-label="Chat with Ryvo">
      <div className="ch-panel" role="dialog" aria-label="Ryvo, Ryvont’s robot assistant" inert={!open}>
        <header><span className="ch-face"><Face mood={busy ? 'think' : mood} size={46} /></span><div><b>Ryvo</b><small>{busy ? 'Typing…' : 'Ryvont’s Robot Assistant'}</small></div><button aria-label="Close chat" onClick={() => { setOpen(false); knob.current.focus() }}><X size={20} /></button></header>
        <div className="ch-log" ref={end} role="log" aria-live="polite">
          {log.map((m, i) => (m.by === 'card' ? <a key={m.id} className="ch-card" href={m.card[1]} onClick={() => { if (innerWidth < 620 && m.card[1].startsWith('/')) setOpen(false) }}>{m.card[0]}<ArrowRight size={17} /></a>
            : m.by === 'brief' ? <Brief key={m.id} brief={m.brief} state={m.state} onSend={send} onDrop={drop} />
            : <p key={m.id} className={`${m.by}${log[i + 1]?.by === m.by ? '' : ' tail'}`}>{m.text}{m.heart && <span className="ch-heart" aria-label="Ryvo loved this"><Heart size={13} weight="fill" /></span>}</p>))}
          {busy && <span className="ch-dots" aria-hidden="true"><i /><i /><i /></span>}
          {!busy && chips.length > 0 && <div className="ch-chips">{chips.map((c) => <button key={c} onClick={() => say(c)}>{c}</button>)}</div>}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); say(text) }}>
          <input ref={field} value={text} onChange={(e) => setText(e.target.value)} placeholder="Message Ryvo" aria-label="Message Ryvo" maxLength={600} autoComplete="off" enterKeyHint="send" />
          <button aria-label="Send" disabled={!text.trim()}><ArrowUp size={19} weight="bold" /></button>
        </form>
      </div>
      {nudge && !open && <button className="ch-nudge" onClick={show}>Hi! Need A Hand?</button>}
      <button className="ch-knob" ref={knob} aria-label={open ? 'Close chat' : unread ? `Open chat, ${unread} new` : 'Chat with Ryvo'} aria-expanded={open} onClick={() => (open ? setOpen(false) : show())} onPointerEnter={() => { load(); if (!open) setMood('happy') }} onPointerLeave={() => { if (!open) setMood('calm') }}>
        <Face mood={mood} size={50} />{unread > 0 && !open && <b>{unread}</b>}
      </button>
    </aside>
  )
}
