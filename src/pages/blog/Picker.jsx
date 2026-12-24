import { useEffect, useRef, useState } from 'react'
import { CaretDown, Check } from '../../icons.js'
import { topic } from './topics.js'

const Tile = ({ name }) => {
  const [Icon, color] = topic(name)
  return <i className="bl-tile" style={{ '--c': color }} aria-hidden="true"><Icon size={18} /></i>
}

// One control that opens into a menu, so seven categories never crowd a phone.
export default function Picker({ items, value, onPick, label }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const button = useRef(null)

  useEffect(() => {
    if (!open) return
    box.current.querySelector('[aria-checked=true]').focus({ preventScroll: true })
    const away = (e) => { if (!box.current?.contains(e.target)) setOpen(false) }
    addEventListener('pointerdown', away)
    return () => removeEventListener('pointerdown', away)
  }, [open])

  const close = () => { setOpen(false); button.current.focus({ preventScroll: true }) }
  const keys = (e) => {
    if (!open) return
    if (e.key === 'Escape') return close()
    if (e.key === 'Tab') return setOpen(false)
    const all = [...box.current.querySelectorAll('[role=menuitemradio]')]
    const at = all.indexOf(document.activeElement)
    const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: all.length - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    all[(to + all.length) % all.length].focus()
  }

  return (
    <div className={`bl-picker ${open ? 'open' : ''}`} ref={box} onKeyDown={keys}>
      <button className="bl-picked" ref={button} aria-haspopup="menu" aria-expanded={open} aria-label={`${label}: ${value}`} onClick={() => setOpen(!open)}>
        <Tile name={value} />
        <span><small>Show Me</small><b key={value}>{value}</b></span>
        <CaretDown size={20} aria-hidden="true" />
      </button>
      {open && (
        <div className="bl-menu" role="menu" aria-label={label}>
          {items.map((c) => (
            <button key={c} role="menuitemradio" aria-checked={c === value} tabIndex={-1} onClick={() => { onPick(c); close() }}>
              <Tile name={c} />{c}{c === value && <Check size={18} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
