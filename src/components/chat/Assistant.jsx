import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { arrived } from '../Pulse.jsx'
import { ArrowDown, ArrowUp, DotsThree, Plus, X } from '../../icons.js'
import Avatar from './Avatar.jsx'
import { Hold, LightSwitch, LinkCard, menuIcons, More, Shelf, Sign, Ticks, Tray, Wall, Welcome } from './Extras.jsx'
import { placeOf, reveal, spring, still } from './motion.js'
import { canSpeak, chime, hush, onVoices, speakUp } from './sound.js'
import './chat.css'

const nap = (ms) => new Promise((r) => setTimeout(r, ms))
// A moment to read, then about as long as it takes to type the line.
const reading = (text) => 420 + Math.min(900, text.length * 14), typing = (text) => 520 + Math.min(2100, text.length * 19)

const clock = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
// The visitor's own choices, kept on their machine.
const kept = () => { try { return JSON.parse(localStorage.ryvo) || {} } catch { return {} } }

// A reaction shares its line with the time; without one, the time tucks in after the last word.
const Foot = ({ sign, children }) => (sign ? <span className="ch-foot">{sign}{children}</span> : children)

function Brief({ brief, state, onSend, onDrop }) {
  return (
    <div className="ch-brief">
      <dl><div><dt>Idea</dt><dd>{brief.details}</dd></div><div><dt>Name</dt><dd>{brief.name}</dd></div><div><dt>Email</dt><dd>{brief.email}</dd></div></dl>
      {state ? <p>{state}</p> : <div><button onClick={onDrop}>Discard</button><button className="go" onClick={onSend}>Send It</button></div>}
    </div>
  )
}

// Ryvo, in the corner. It opens on every page and keeps its conversation while the visitor moves around the site.
export default function Assistant() {
  const [open, setOpen] = useState(false), [nudge, setNudge] = useState(false)
  const [log, setLog] = useState([]), [busy, setBusy] = useState(false), [mood, setMood] = useState('calm'), [chips, setChips] = useState([])
  const [text, setText] = useState(''), [unread, setUnread] = useState(0), [aside, setAside] = useState(false)
  const mind = useRef(null), line = useRef(Promise.resolve()), end = useRef(null), field = useRef(null), key = useRef(0), shown = useRef(false), alive = useRef(true), knob = useRef(null)
  const [set, setSet] = useState(kept), [menu, setMenu] = useState(false), [tray, setTray] = useState(false), [voice, setVoice] = useState(canSpeak), [hearing, setHearing] = useState(null), round = useRef(0), choice = useRef(set)
  const [held, setHeld] = useState(null), [far, setFar] = useState(false), panel = useRef(null), flow = useRef(null), from = useRef(null), was = useRef({ near: true })
  shown.current = open; choice.current = set
  const flip = (key, to) => setSet((s) => { const n = { ...s, [key]: to ?? !s[key] }; try { localStorage.ryvo = JSON.stringify(n) } catch { /* storage can be switched off */ } return n })
  // The light spreads from the button that was pressed, or from Ryvo when it was asked for in words.
  const light = (night, spot) => { if (night === !!choice.current.night) return; if (shown.current) reveal(panel.current, spot || panel.current.querySelector('.ch-ava'), () => flip('night', night)); else flip('night', night) }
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
      if (out.look) light(out.look === 'night')
      let last
      if (out.heart) setLog((l) => { const i = l.findLastIndex((m) => m.by === 'me'); return l.map((m, k) => (k === i ? { ...m, react: 'heart' } : m)) })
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
  function show() {
    setOpen(true); setUnread(0); setNudge(false); setMood('happy'); setTimeout(() => setMood((m) => (m === 'happy' ? 'calm' : m)), 1800); load()
  }
  async function say(t, quiet, spot) {
    const words = t.trim()
    if (!words) return
    from.current = placeOf(spot || field.current); setText(''); setTray(false); quietly(); if (set.sound) chime('send'); add({ by: 'me', text: words, at: clock() }); setLog((l) => l.map((m) => (m.by === 'brief' && !m.state ? { ...m, state: 'Updated Below' } : m)))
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
      mark('Sent'); arrived('chat'); speak(m.sent())
    } catch { mark('Not Sent'); speak(m.failed()) }
  }
  const ask = (t, spot) => { say(t, true, spot); if (matchMedia('(hover: hover)').matches) field.current.focus({ preventScroll: true }) }
  const react = (id, sign) => { const on = log.find((m) => m.id === id)?.react !== sign; setLog((l) => l.map((m) => (m.id === id ? { ...m, react: on ? sign : null } : m))); setHeld(null); if (on) { if (set.sound) chime('like'); setMood('love'); setTimeout(() => setMood((m) => (m === 'love' ? 'calm' : m)), 1600) } }
  const hold = (m, el) => { const p = el.closest('.ch-his').querySelector('p'), r = p.getBoundingClientRect(), box = panel.current.getBoundingClientRect(); setHeld({ id: m.id, text: m.text, top: r.top - box.top, left: r.left - box.left, width: r.width }) }
  const close = () => { setOpen(false); setMenu(false); setTray(false); setHeld(null); quietly(); setTimeout(() => knob.current?.focus({ preventScroll: true }), 80) }
  async function fresh() {
    round.current++; quietly(); line.current = Promise.resolve(); setChips([]); setBusy(false); mind.current = null; load()
    if (!still()) await flow.current.animate([{}, { opacity: 0, transform: 'scale(.94)' }], { duration: 200, easing: 'ease-in' }).finished
    setLog([]); setMood('happy'); setTimeout(() => setMood((m) => (m === 'happy' ? 'calm' : m)), 1800)
  }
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
  // New lines push the old ones up on a spring, and what the visitor sends flies from where it was typed or tapped into its place.
  useLayoutEffect(() => {
    const box = end.current, el = flow.current, w = was.current, mine = log.at(-1)?.by === 'me' && log.at(-1).id !== w.id, quiet = still()
    if (w.near || mine) box.scrollTop = box.scrollHeight
    const at = (n) => el.offsetTop + n.offsetTop - box.scrollTop, y = quiet ? 0 : new DOMMatrix(getComputedStyle(el).transform).m42
    if (mine && from.current && !quiet) {
      // A copy makes the trip, because the list ends above the field the words come from.
      const p = el.querySelector(`[data-id="${log.at(-1).id}"] p`), r = p.getBoundingClientRect(), hull = panel.current.getBoundingClientRect(), top = r.top - y, go = p.cloneNode(true)
      go.classList.add('fly'); go.setAttribute('aria-hidden', 'true'); Object.assign(go.style, { left: `${r.left - hull.left}px`, top: `${top - hull.top}px`, width: `${r.width}px` }); panel.current.append(go)
      p.animate([{ opacity: 0 }, { opacity: 0 }], 420)
      go.animate([{ backgroundColor: 'transparent', color: getComputedStyle(panel.current).color }, {}], { duration: 200, easing: 'ease-out' })
      spring(go, [{ transform: `translate(${from.current.x - r.left - 13}px,${from.current.y - top - r.height / 2}px)` }, { transform: 'none' }], 420).onfinish = () => go.remove()
    }
    if (mine) from.current = null
    if (w.node?.isConnected && !quiet) { const by = y + w.at - at(w.node); if (Math.abs(by) > 1) spring(el, [{ transform: `translateY(${Math.max(-600, Math.min(600, by))}px)` }, { transform: 'none' }], 520) }
    const node = [...el.querySelectorAll('[data-id]')].at(-1)
    was.current = { node, at: node && at(node), near: box.scrollHeight - box.scrollTop - box.clientHeight < 60, id: log.at(-1)?.id }
  }, [log, busy, chips])
  const onScroll = () => { const b = end.current, w = was.current, left = b.scrollHeight - b.scrollTop - b.clientHeight; w.near = left < 60; if (w.node) w.at = flow.current.offsetTop + w.node.offsetTop - b.scrollTop; setFar(left > 140) }
  // On a phone the panel is a sheet: pull it down by its top to put it away.
  const pull = (e) => {
    if (innerWidth > 619 || e.target.closest('button')) return
    const el = panel.current, y = e.clientY, t = e.timeStamp; let d = 0
    const move = (ev) => { d = Math.max(0, ev.clientY - y); el.style.translate = `0 ${d}px` }
    const up = (ev) => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); el.style.translate = ''; if (d > 130 || (d > 30 && d / (ev.timeStamp - t) > 0.6)) { spring(el, [{ translate: `0 ${d}px` }, { translate: '0 0' }], 300); close() } else if (d && !still()) spring(el, [{ translate: `0 ${d}px` }, { translate: '0 0' }]) }
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up)
  }
  useEffect(() => {
    if (!open) return
    const esc = (e) => { if (e.key !== 'Escape') return; if (held) setHeld(null); else if (menu || tray) { setMenu(false); setTray(false) } else close() }
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  })
  useEffect(() => { if (open && matchMedia('(hover: hover)').matches) field.current.focus({ preventScroll: true }) }, [open])

  const talking = log.length > 0, face = busy ? 'think' : hearing ? 'talk' : text.trim() && mood === 'calm' ? 'read' : mood, lastMe = log.findLast((m) => m.by === 'me'), going = (e) => { if (innerWidth < 620 && e.currentTarget.pathname) setOpen(false) }
  return (
    <aside className={`ch${open ? ' open' : ''}${aside ? ' aside' : ''}`} aria-label="Chat with Ryvo">
      <div className={`ch-panel${set.night ? ' night-on' : ''}${set.big ? ' big' : ''}${talking ? ' talking' : ''}`} ref={panel} role="dialog" aria-label="Ryvo, Ryvont’s robot assistant" inert={!open}>
        <Wall step={log.filter((m) => m.by === 'me').length} />
        <div className="ch-mid">
          <Welcome gone={talking} onAsk={ask} />
          <div className="ch-log" ref={end} role="log" aria-live="polite" onScroll={onScroll}><div className="ch-flow" ref={flow}>
            {log.map((m, i) => {
              if (m.by === 'card') return <div key={m.id} data-id={m.id}><LinkCard card={m.card} info={m.info} onGo={going} /></div>
              if (m.by === 'shelf') return <div key={m.id} data-id={m.id}><Shelf of={m.of} onAsk={ask} onGo={going} /></div>
              if (m.by === 'brief') return <div key={m.id} data-id={m.id}><Brief brief={m.brief} state={m.state} onSend={send} onDrop={drop} /></div>
              const tail = log[i + 1]?.by !== m.by && !(busy && m.by === 'bot' && i === log.length - 1), after = log[i - 1]?.by === m.by, shape = `${tail ? ' tail' : ''}${after ? ' after' : ''}`
              if (m.by === 'me') return <div key={m.id} data-id={m.id} className="ch-mine"><p className={`me${shape}`}>{m.text}<Foot sign={m.react && <Sign of={m.react} />}><small>{m.at}<Ticks read={m.read} /></small></Foot></p></div>
              return (
                <div key={m.id} data-id={m.id} className="ch-his" onContextMenu={(e) => { e.preventDefault(); hold(m, e.currentTarget) }} onClick={(e) => { if (e.nativeEvent.pointerType === 'touch' && !e.target.closest('button')) hold(m, e.currentTarget) }}>
                  <p className={`bot${shape}`}>{m.text}<Foot sign={m.react && <Sign of={m.react} onDrop={() => react(m.id, m.react)} />}>{tail && <small>{m.at}</small>}</Foot></p>
                  <button className="ch-dot3" aria-label="Message options" onClick={(e) => hold(m, e.currentTarget)}><DotsThree size={20} weight="bold" /></button>
                </div>
              )
            })}
            {busy && <span className="ch-dots" aria-hidden="true"><i /><i /><i /></span>}
            {!busy && chips.length > 0 && <div className="ch-chips">{chips.map((c) => <button key={c} onClick={(e) => ask(c, e.currentTarget)}>{c}</button>)}</div>}
          </div></div>
          <button className="ch-round ch-down" data-on={(far && talking) || undefined} inert={!(far && talking)} aria-label="Go to the latest message" onClick={() => end.current.scrollTo({ top: end.current.scrollHeight, behavior: still() ? 'auto' : 'smooth' })}><ArrowDown size={18} weight="bold" /></button>
        </div>
        <header onPointerDown={pull}>
          <LightSwitch night={!!set.night} onFlip={(el) => light(!set.night, el)} /><More open={menu} setOpen={setMenu} items={talking ? options : options.slice(0, -2)} />
          <button className="ch-round" aria-label="Close chat" onClick={close}><X size={18} weight="bold" /></button>
        </header>
        <span className="ch-ava"><Avatar mood={face} live={open} /></span>
        <b className="ch-name">Ryvo</b><small className="ch-role">{hearing ? 'Reading Aloud' : 'Robot Assistant'}</small>
        <Tray open={tray} onAsk={ask} />
        <form onSubmit={(e) => { e.preventDefault(); say(text) }}>
          <button type="button" className="ch-plus" aria-label="Things to ask" aria-expanded={tray} inert={!talking} onClick={() => setTray(!tray)}><Plus size={21} weight="bold" /></button>
          <span><input ref={field} value={text} onChange={(e) => setText(e.target.value)} onFocus={() => { if (innerWidth < 620) setTray(false) }} placeholder="Message" aria-label="Message Ryvo" maxLength={600} autoComplete="off" enterKeyHint="send" />
            <button className="ch-send" aria-label="Send" disabled={!text.trim()}><ArrowUp size={18} weight="bold" /></button></span>
        </form>
        {held && <Hold held={held} react={log.find((m) => m.id === held.id)?.react} onReact={(sign) => react(held.id, sign)} onClose={() => setHeld(null)} hearing={hearing === held.id} onHear={voice ? () => (hearing === held.id ? quietly() : hear(held.id, held.text)) : null} />}
      </div>
      {nudge && !open && <button className="ch-nudge" onClick={show}>Need A Hand?</button>}
      <button className="ch-knob" ref={knob} aria-label={unread ? `Open chat, ${unread} new` : 'Chat with Ryvo'} aria-expanded={open} onClick={show} onPointerEnter={() => { load(); setMood('happy') }} onPointerLeave={() => { if (!open) setMood('calm') }}>
        <Avatar mood={mood} live={!open} />{unread > 0 && !open && <b>{unread}</b>}
      </button>
    </aside>
  )
}
