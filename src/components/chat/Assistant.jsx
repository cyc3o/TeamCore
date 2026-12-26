import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Heart, Plus, X } from '../../icons.js'
import { Face } from '../robot/Robot.jsx'
import { Actions, LightSwitch, LinkCard, menuIcons, More, Shelf, Sky, Tray, Welcome } from './Extras.jsx'
import { canSpeak, chime, hush, onVoices, speakUp } from './sound.js'
import './chat.css'

const nap = (ms) => new Promise((r) => setTimeout(r, ms))
// A moment to read, then about as long as it takes to type the line.
const reading = (text) => 420 + Math.min(900, text.length * 14), typing = (text) => 520 + Math.min(2100, text.length * 19)

const clock = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
// The visitor's own choices, kept on their machine.
const kept = () => { try { return JSON.parse(localStorage.ryvo) || {} } catch { return {} } }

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
  const [set, setSet] = useState(kept), [menu, setMenu] = useState(false), [tray, setTray] = useState(false), [voice, setVoice] = useState(canSpeak), [hearing, setHearing] = useState(null), round = useRef(0), choice = useRef(set)
  shown.current = open; choice.current = set
  const flip = (key, to) => setSet((s) => { const n = { ...s, [key]: to ?? !s[key] }; try { localStorage.ryvo = JSON.stringify(n) } catch { /* storage can be switched off */ } return n })
  const quietly = () => { hush(); setHearing(null) }
  const hear = (id, words) => { hush(); setHearing(id); speakUp(words, () => setHearing((h) => (h === id ? null : h))) }

  const add = (m) => { const id = ++key.current; setLog((l) => [...l, { id, ...m }]); if (m.by === 'bot' && !shown.current) setUnread((n) => n + 1); return id }
  // One thing at a time, the way a person answers: read it, type, send, type the next line.
  const speak = (out, heard = '') => {
    const at = round.current, gone = () => !alive.current || round.current !== at
    line.current = line.current.then(async () => {
      if (gone()) return
      setChips([]); await nap(reading(heard))
      if (gone()) return
      setLog((l) => l.map((m) => (m.by === 'me' && !m.read ? { ...m, read: true } : m)))
      if (out.look) flip('night', out.look === 'night')
      let last
      if (out.heart) setLog((l) => { const i = l.findLastIndex((m) => m.by === 'me'); return l.map((m, k) => (k === i ? { ...m, heart: true } : m)) })
      for (const [i, say] of out.say.entries()) {
        setBusy(true); setMood(i ? out.mood : 'think'); await nap(typing(say)); setBusy(false)
        if (gone()) return
        setMood(out.mood); last = add({ by: 'bot', text: say, at: clock() }); if (choice.current.sound) chime('get'); await nap(260)
        if (gone()) return
      }
      if (choice.current.voice && shown.current && last) hear(last, out.say.join(' '))
      if (out.shelf) add({ by: 'shelf', of: out.shelf })
      if (out.brief) add({ by: 'brief', brief: out.brief })
      if (out.card) { const m = await load(); add({ by: 'card', card: out.card, info: m.about(out.card[1]) }) }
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
  async function say(t, quiet) {
    const words = t.trim()
    if (!words) return
    setText(''); setTray(false); quietly(); if (set.sound) chime('send'); add({ by: 'me', text: words, at: clock() }); setLog((l) => l.map((m) => (m.by === 'brief' && !m.state ? { ...m, state: 'Updated Below' } : m)))
    const out = (await load()).reply(words, quiet)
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
  const ask = (t) => { say(t, true); if (matchMedia('(hover: hover)').matches) field.current.focus({ preventScroll: true }) }
  const like = (id) => { const on = !log.find((m) => m.id === id)?.liked; setLog((l) => l.map((m) => (m.id === id ? { ...m, liked: on } : m))); if (on) { if (set.sound) chime('like'); setMood('love'); setTimeout(() => setMood((m) => (m === 'love' ? 'calm' : m)), 2200) } }
  const close = () => { setOpen(false); setMenu(false); setTray(false); quietly(); knob.current.focus() }
  async function fresh() { round.current++; quietly(); line.current = Promise.resolve(); setLog([]); setChips([]); setBusy(false); setMood('happy'); mind.current = null; speak((await load()).hello()) }
  function save() {
    const lines = log.map((m) => (m.by === 'me' ? `You (${m.at}): ${m.text}` : m.by === 'bot' ? `Ryvo (${m.at}): ${m.text}` : m.by === 'card' ? `  ${m.card[0]}: ${new URL(m.card[1], location.href)}` : m.by === 'brief' ? `  Idea: ${m.brief.details}\n  Name: ${m.brief.name}\n  Email: ${m.brief.email}${m.state ? `\n  ${m.state}` : ''}` : '')).filter(Boolean)
    const el = document.createElement('a'), url = URL.createObjectURL(new Blob([`Chat With Ryvo, ${new Date().toLocaleDateString()}\n\n${lines.join('\n')}\n`], { type: 'text/plain' }))
    el.href = url; el.download = 'chat-with-ryvo.txt'; el.click(); setTimeout(() => URL.revokeObjectURL(url), 5000)
  }
  const options = [
    ...(voice ? [['Read Aloud', menuIcons.voice, () => { if (set.voice) quietly(); flip('voice') }, !!set.voice]] : []), ['Sounds', menuIcons.sound, () => { if (!set.sound) chime('get'); flip('sound') }, !!set.sound], ['Bigger Text', menuIcons.text, () => flip('big'), !!set.big],
    ['Save This Chat', menuIcons.save, save], ['Start Over', menuIcons.fresh, fresh],
  ]
  const drop = async () => { mark('Discarded'); speak((await load()).reply('cancel')) }

  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
  useEffect(() => { const off = onVoices(() => setVoice(canSpeak())); return () => { off(); hush() } }, [])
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
  useEffect(() => { const el = end.current; if (el && log.some((m) => m.by === 'me')) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }) }, [log, busy, chips, open])
  useEffect(() => {
    if (!open) return
    const esc = (e) => { if (e.key !== 'Escape') return; if (menu || tray) { setMenu(false); setTray(false) } else close() }
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  })
  useEffect(() => { if (open && matchMedia('(hover: hover)').matches) field.current.focus({ preventScroll: true }) }, [open])

  const face = busy ? 'think' : hearing ? 'talk' : mood, lastMe = log.findLast((m) => m.by === 'me'), going = (e) => { if (innerWidth < 620 && e.currentTarget.pathname) setOpen(false) }
  return (
    <aside className={`ch${open ? ' open' : ''}${aside ? ' aside' : ''}`} aria-label="Chat with Ryvo">
      <div className={`ch-panel${set.night ? ' night-on' : ''}${set.big ? ' big' : ''}${lastMe ? ' busy' : ''}`} role="dialog" aria-label="Ryvo, Ryvont’s robot assistant" inert={!open}>
        <Sky />
        <header>
          <span className="ch-face"><Face mood={face} size={42} /></span><div><b>Ryvo</b><small>{busy ? 'Typing…' : hearing ? 'Reading Aloud' : 'Robot Assistant'}</small></div>
          <LightSwitch night={!!set.night} onFlip={() => flip('night')} /><More open={menu} setOpen={setMenu} items={options} />
          <button className="ch-round" aria-label="Close chat" onClick={close}><X size={19} /></button>
        </header>
        <div className="ch-log" ref={end} role="log" aria-live="polite">
          {met && <Welcome mood={face} onAsk={ask} />}
          {log.map((m, i) => {
            if (m.by === 'card') return <LinkCard key={m.id} card={m.card} info={m.info} onGo={going} />
            if (m.by === 'shelf') return <Shelf key={m.id} of={m.of} onAsk={ask} onGo={going} />
            if (m.by === 'brief') return <Brief key={m.id} brief={m.brief} state={m.state} onSend={send} onDrop={drop} />
            const tail = log[i + 1]?.by !== m.by
            if (m.by === 'me') return <div key={m.id} className="ch-mine"><p className={`me${tail ? ' tail' : ''}`}>{m.text}{m.heart && <span className="ch-heart" aria-label="Ryvo loved this"><Heart size={13} weight="fill" /></span>}</p>{m === lastMe && <small>{m.read ? 'Read' : 'Sent'} {m.at}</small>}</div>
            let from = i; while (log[from - 1]?.by === 'bot') from--
            const words = log.slice(from, i + 1).map((x) => x.text).join(' ')
            return <div key={m.id} className="ch-his"><p className={`bot${tail ? ' tail' : ''}`}>{m.text}</p>{tail && !(busy && i === log.length - 1) && log.some((x) => x.by === 'me') && <Actions text={words} liked={m.liked} onLike={() => like(m.id)} hearing={hearing === m.id} onHear={voice ? () => (hearing === m.id ? quietly() : hear(m.id, words)) : null} />}</div>
          })}
          {busy && <span className="ch-dots" aria-hidden="true"><i /><i /><i /></span>}
          {!busy && chips.length > 0 && <div className="ch-chips">{chips.map((c) => <button key={c} onClick={() => ask(c)}>{c}</button>)}</div>}
        </div>
        <Tray open={tray} onAsk={ask} />
        <form onSubmit={(e) => { e.preventDefault(); say(text) }}>
          <button type="button" className="ch-plus" aria-label="Things to ask" aria-expanded={tray} onClick={() => setTray(!tray)}><Plus size={20} weight="bold" /></button>
          <input ref={field} value={text} onChange={(e) => setText(e.target.value)} onFocus={() => { if (innerWidth < 620) setTray(false) }} placeholder="Message Ryvo" aria-label="Message Ryvo" maxLength={600} autoComplete="off" enterKeyHint="send" />
          <button className="ch-send" aria-label="Send" disabled={!text.trim()}><ArrowUp size={19} weight="bold" /></button>
        </form>
      </div>
      {nudge && !open && <button className="ch-nudge" onClick={show}>Hi! Need A Hand?</button>}
      <button className="ch-knob" ref={knob} aria-label={open ? 'Close chat' : unread ? `Open chat, ${unread} new` : 'Chat with Ryvo'} aria-expanded={open} onClick={() => (open ? close() : show())} onPointerEnter={() => { load(); if (!open) setMood('happy') }} onPointerLeave={() => { if (!open) setMood('calm') }}>
        <Face mood={mood} size={50} />{unread > 0 && !open && <b>{unread}</b>}
      </button>
    </aside>
  )
}
