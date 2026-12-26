import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Boxes, Building2, Cpu, X } from '../../icons.js'
import { still } from '../useSeen.js'

const pages = [['Services', '/services', Boxes], ['Technologies', '/technologies', Cpu], ['Industries', '/industries', Building2]]
const LEAST = 214

// A working page in a window that can be pulled to any width. The page really lays itself out again; nothing here is a picture.
export default function Stretch() {
  const stage = useRef(null), win = useRef(null), grip = useRef(null), read = useRef(null), at = useRef(null), from = useRef(null)
  const [menu, setMenu] = useState(false)
  const most = () => stage.current.clientWidth - 44
  const kind = (w) => (w < 360 ? 'Phone' : w < 500 ? 'Tablet' : 'Desktop')

  function set(next) {
    const w = Math.round(Math.min(most(), Math.max(LEAST, next))), was = at.current, parts = [...win.current.querySelectorAll('[data-f]')]
    // Where the layout changes shape, each part glides from its old place to its new one.
    const turn = was && kind(was) !== kind(w) && !still(), old = turn && parts.map((p) => p.getBoundingClientRect())
    at.current = w
    win.current.style.width = `${w}px`
    read.current.textContent = `${kind(w)} · ${w} px`
    grip.current.setAttribute('aria-valuenow', w); grip.current.setAttribute('aria-valuemax', Math.round(most()))
    if (turn) parts.forEach((p, i) => {
      const a = old[i], b = p.getBoundingClientRect()
      if (a.width && b.width) p.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.9,.25,1)' })
    })
  }
  useEffect(() => {
    let share = 0.8, room = 0
    const size = new ResizeObserver(() => { if (!stage.current) return; if (at.current && room) share = at.current / room; room = most(); at.current = null; set(room * Math.min(1, share)) })
    size.observe(stage.current)
    return () => size.disconnect()
  }, [])
  const key = (e) => { const d = { ArrowLeft: -24, ArrowRight: 24, Home: -9999, End: 9999 }[e.key]; if (d) { e.preventDefault(); set(at.current + d) } }
  return (
    <div className="lab-stretch" ref={stage}>
      <div className="lab-win" ref={win}>
        <div className="lab-site">
          <header>
            <b data-f>Ryvont</b>
            <nav>{pages.map(([n, href]) => <a key={n} href={href}>{n}</a>)}</nav>
            <button aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={16} /> : <i />}</button>
          </header>
          {menu && <nav className="lab-drop">{pages.map(([n, href]) => <a key={n} href={href}>{n}<ArrowRight size={14} /></a>)}</nav>}
          <div className="lab-hero" data-f><strong>Built For Every Screen.</strong><span>Pull The Edge. This Page Is Live.</span><a href="/contact">Start A Project</a></div>
          <ul>{pages.map(([n, href, Icon]) => <li key={n} data-f><a href={href}><Icon size={20} /><b>{n}</b></a></li>)}</ul>
        </div>
        <span className="lab-grip" ref={grip} role="slider" tabIndex={0} aria-label="Width of the page" aria-valuemin={LEAST} onKeyDown={key}
          onPointerDown={(e) => { e.preventDefault(); e.currentTarget.focus({ preventScroll: true }); e.currentTarget.setPointerCapture(e.pointerId); from.current = { x: e.clientX, w: at.current } }}
          onPointerMove={(e) => from.current && set(from.current.w + e.clientX - from.current.x)} onPointerUp={() => { from.current = null }} onPointerCancel={() => { from.current = null }} />
      </div>
      <p className="lab-note" ref={read} />
    </div>
  )
}
