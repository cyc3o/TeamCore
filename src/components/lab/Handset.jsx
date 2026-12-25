import { useEffect, useRef, useState } from 'react'
import { Activity, Clock, PenLine } from '../../icons.js'
import { still, useSeen } from '../useSeen.js'

const two = (n) => String(n).padStart(2, '0')
const inks = ['#4971ff', '#ff8a3d', '#22c55e', '#e44bd0']

// The visitor's own time. Each hand is one long turn that starts at the right angle, so it costs nothing to keep going.
function Now({ dark, setDark }) {
  const [now, setNow] = useState(() => new Date())
  const [born] = useState(() => { const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() * 60 + s; return { s, m, h: (d.getHours() % 12) * 3600 + m } })
  useEffect(() => {
    let timer
    const next = () => { setNow(new Date()); timer = setTimeout(next, 1000 - (Date.now() % 1000) + 5) }
    timer = setTimeout(next, 1000 - (Date.now() % 1000) + 5)
    return () => clearTimeout(timer)
  }, [])
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone?.split('/').pop().replace(/_/g, ' ').replace('Calcutta', 'Kolkata')
  const clock = still() ? { s: now.getSeconds(), m: now.getMinutes() * 60 + now.getSeconds(), h: (now.getHours() % 12) * 3600 + now.getMinutes() * 60 } : born
  return (
    <section>
      <div className="lab-face" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ rotate: `${i * 30}deg` }} />)}
        {[['h', 43200], ['m', 3600], ['s', 60]].map(([k, turn]) => <b key={k} className={`lab-${k}`} style={still() ? { rotate: `${clock[k] / turn * 360}deg` } : { animationDuration: `${turn}s`, animationDelay: `${-clock[k]}s` }} />)}
      </div>
      <strong>{two(now.getHours())}:{two(now.getMinutes())}<small>{two(now.getSeconds())}</small></strong>
      <p>{now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}{zone ? ` · ${zone}` : ''}</p>
      <button className="lab-switch" role="switch" aria-checked={dark} onClick={() => setDark(!dark)}><span>Dark Mode</span><i /></button>
    </section>
  )
}

function Stopwatch() {
  const out = useRef(null), ring = useRef(null), watch = useRef({ kept: 0, from: 0 })
  const [on, setOn] = useState(false), [laps, setLaps] = useState([])
  const total = () => watch.current.kept + (watch.current.from ? performance.now() - watch.current.from : 0)
  const text = (ms) => `${two(Math.floor(ms / 60000))}:${two(Math.floor(ms / 1000) % 60)}.${two(Math.floor(ms / 10) % 100)}`
  const show = () => { const ms = total(); out.current.textContent = text(ms); ring.current.style.rotate = `${ms * 0.006}deg` }
  useEffect(() => {
    if (!on) return
    let frame
    const tick = () => { show(); frame = requestAnimationFrame(tick) }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [on])
  const flip = () => { const w = watch.current; if (on) { w.kept = total(); w.from = 0 } else w.from = performance.now(); setOn(!on); show() }
  const side = () => { if (on) setLaps((l) => [text(total()), ...l].slice(0, 3)); else { watch.current = { kept: 0, from: 0 }; setLaps([]); show() } }
  return (
    <section>
      <div className="lab-dial"><i ref={ring} /><strong ref={out}>00:00.00</strong></div>
      <div className="lab-two"><button onClick={side}>{on ? 'Lap' : 'Reset'}</button><button className={on ? 'stop' : 'go'} onClick={flip}>{on ? 'Stop' : 'Start'}</button></div>
      <ol>{laps.map((l, i) => <li key={laps.length - i}><span>Lap {laps.length - i}</span>{l}</li>)}</ol>
    </section>
  )
}

function Sketch() {
  const paper = useRef(null), pen = useRef(null)
  const [ink, setInk] = useState(0), [used, setUsed] = useState(false)
  useEffect(() => { const c = paper.current; c.width = c.clientWidth * 2; c.height = c.clientHeight * 2 }, [])
  const spot = (e) => { const r = paper.current.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * paper.current.width, (e.clientY - r.top) / r.height * paper.current.height] }
  const line = (e) => {
    if (!pen.current) return
    const ctx = paper.current.getContext('2d'); ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = 11; ctx.strokeStyle = inks[ink]
    for (const p of e.nativeEvent.getCoalescedEvents?.().length ? e.nativeEvent.getCoalescedEvents() : [e]) {
      const [x, y] = spot(p), { last, mid } = pen.current, next = [(last[0] + x) / 2, (last[1] + y) / 2]
      ctx.beginPath(); ctx.moveTo(...mid); ctx.quadraticCurveTo(...last, ...next); ctx.stroke(); pen.current = { last: [x, y], mid: next }
    }
  }
  return (
    <section className="lab-sketch">
      <canvas ref={paper} aria-label="Drawing paper" onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); const s = spot(e); pen.current = { last: s, mid: s }; setUsed(true); line(e) }} onPointerMove={line} onPointerUp={() => { pen.current = null }} onPointerCancel={() => { pen.current = null }} />
      {!used && <em>Draw Something</em>}
      <div>{inks.map((c, i) => <button key={c} aria-label={`Ink ${i + 1}`} aria-pressed={i === ink} style={{ '--c': c }} onClick={() => setInk(i)} />)}<button className="lab-clear" onClick={() => { const c = paper.current; c.getContext('2d').clearRect(0, 0, c.width, c.height); setUsed(false) }}>Clear</button></div>
    </section>
  )
}

const tabs = [['Clock', Clock], ['Stopwatch', Activity], ['Sketch', PenLine]]
// A phone with three small apps that do their job: swipe between them, or use the tabs.
export default function Handset() {
  const box = useRef(null), pages = useRef(null)
  const [dark, setDark] = useState(false), [tab, setTab] = useState(0)
  const seen = useSeen(box, 0.05, true)
  // A mouse swipes too: hold the screen and pull it aside.
  const pull = useRef(null)
  const down = (e) => { if (e.pointerType === 'mouse' && !e.target.closest('button,canvas')) pull.current = { x: e.clientX, from: pages.current.scrollLeft, id: e.pointerId } }
  const along = (e) => {
    const p = pull.current
    if (!p || (!p.on && Math.abs(e.clientX - p.x) < 5)) return
    if (!p.on) { p.on = true; pages.current.setPointerCapture(p.id); pages.current.classList.add('held') }
    pages.current.scrollLeft = p.from + p.x - e.clientX
  }
  const up = (e) => {
    const p = pull.current, el = pages.current; pull.current = null
    if (!p?.on) return
    const w = el.clientWidth, far = p.x - e.clientX, to = Math.min(2, Math.max(0, Math.round(p.from / w) + (Math.abs(far) > w * 0.16 ? Math.sign(far) : 0)))
    el.scrollTo({ left: to * w, behavior: still() ? 'auto' : 'smooth' }); setTimeout(() => el.classList.remove('held'), 420)
  }
  const go = (i) => { pages.current.scrollTo({ left: i * pages.current.clientWidth, behavior: still() ? 'auto' : 'smooth' }) }
  return (
    <div className="lab-hand" ref={box}>
      <div className={dark ? 'lab-set dark-on' : 'lab-set'}>
        <span className="lab-isle" aria-hidden="true" />
        <div className="lab-pages" ref={pages} onPointerDown={down} onPointerMove={along} onPointerUp={up} onPointerCancel={up} onScroll={(e) => setTab(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
          {seen && <><Now dark={dark} setDark={setDark} /><Stopwatch /><Sketch /></>}
        </div>
        <div className="lab-tabs" style={{ '--t': tab }}>{tabs.map(([n, Icon], i) => <button key={n} aria-label={n} aria-current={i === tab || undefined} onClick={() => go(i)}><Icon size={21} /></button>)}</div>
      </div>
    </div>
  )
}
