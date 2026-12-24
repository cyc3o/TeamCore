import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CaretUp } from '@phosphor-icons/react'

// One printed line for about every hundred letters, so a long section looks long.
const lines = (size) => Math.min(6, Math.max(2, Math.round(size / 100)))

const Print = ({ size }) => {
  const m = lines(size)
  return <span className="bp-print" style={{ '--m': m }} aria-hidden="true">{Array.from({ length: m }, (_, j) => <i key={j} style={{ '--j': j }}><b /></i>)}</span>
}

const Parts = ({ parts, now, onPick }) => parts.map((s, i) => (
  <a key={s.id} href={`#${s.id}`} data-part={i} aria-current={i === now ? 'location' : undefined} onClick={onPick}>{s.label}<Print size={s.size} /></a>
))

// The article as a small printed page beside the text. Its lines take ink as they are read and a bookmark keeps the place.
export function PageMap({ parts, now }) {
  const page = useRef(null)
  const mark = useRef(null)
  useLayoutEffect(() => {
    const move = () => { const at = page.current.querySelectorAll('a')[Math.max(0, now)]; mark.current.style.transform = `translateY(${at.offsetTop + 7}px)` }
    move()
    const size = new ResizeObserver(move)
    size.observe(page.current)
    return () => size.disconnect()
  }, [now])
  return (
    <nav className="bp-page" ref={page} aria-label="In this article">
      <svg className="bp-mark" ref={mark} viewBox="0 0 30 18" aria-hidden="true"><path d="M0 0h30l-6 9 6 9H0z" /></svg>
      <Parts parts={parts} now={now} />
    </nav>
  )
}

// The same map for a phone: a bar at the foot of the screen that opens into the page.
export function PocketMap({ parts, now, over }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const shown = now >= 0 && !over
  useEffect(() => { if (!shown) setOpen(false) }, [shown])
  useEffect(() => {
    if (!open) return
    const away = (e) => { if (!box.current.contains(e.target)) setOpen(false) }
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); box.current.querySelector('button').focus() } }
    addEventListener('pointerdown', away)
    addEventListener('keydown', key)
    return () => { removeEventListener('pointerdown', away); removeEventListener('keydown', key) }
  }, [open])
  return (
    <nav className={`bp-pocket${shown ? ' bp-shown' : ''}${open ? ' bp-up' : ''}`} ref={box} aria-label="In this article, short">
      <div className="bp-sheet" id="bp-sheet"><Parts parts={parts} now={now} onPick={() => setOpen(false)} /></div>
      <button aria-expanded={open} aria-controls="bp-sheet" onClick={() => setOpen(!open)}>
        <span><b key={now}>{parts[Math.max(0, now)].label}</b><CaretUp size={18} /></span>
        <span className="bp-lengths" aria-hidden="true">{parts.map((s, i) => <i key={s.id} data-part={i} style={{ flexGrow: s.size }}><b /></i>)}</span>
      </button>
    </nav>
  )
}
