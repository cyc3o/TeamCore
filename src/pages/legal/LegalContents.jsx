import { useEffect, useRef, useState } from 'react'
import { CaretDown } from '../../icons.js'
import { slug } from '../../data.js'

// The contents list. Its marker follows the clause in the middle of the screen.
// On phones it folds into one bar that names the clause being read and opens on a tap.
export default function LegalContents({ label, titles, list, active, setActive }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const held = useRef(false) // after a jump the chosen clause stays marked until the visitor scrolls on

  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      if (held.current || !list.current) return
      const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const tops = [...list.current.children].map((el) => el.getBoundingClientRect().top)
      setActive(atEnd ? tops.length - 1 : Math.max(0, tops.findLastIndex((top) => top <= innerHeight / 2)))
    }
    const ask = () => { raf ||= requestAnimationFrame(read) }
    const free = () => { held.current = false }
    const how = { passive: true }
    addEventListener('scroll', ask, how)
    addEventListener('resize', ask)
    for (const e of ['wheel', 'touchmove', 'pointerdown', 'keydown']) addEventListener(e, free, how)
    ask()
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', ask)
      removeEventListener('resize', ask)
      for (const e of ['wheel', 'touchmove', 'pointerdown', 'keydown']) removeEventListener(e, free)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const away = (e) => { if (e.key ? e.key === 'Escape' : !box.current.contains(e.target)) setOpen(false) }
    addEventListener('pointerdown', away)
    addEventListener('keydown', away)
    return () => { removeEventListener('pointerdown', away); removeEventListener('keydown', away) }
  }, [open])

  const jump = (i) => { held.current = true; setActive(i); setOpen(false) }
  return (
    <nav className={`lg-contents ${open ? 'lg-open' : ''}`} aria-label="Contents" ref={box}>
      <p className="lg-label">{label}</p>
      <button className="lg-now" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="lg-no">{active + 1}</span><b>{titles[active]}</b><CaretDown size={18} />
      </button>
      <ol style={{ '--at': active }}>
        {titles.map((t, i) => (
          <li key={t}>
            <a href={`#${slug(t)}`} aria-current={i === active ? 'location' : undefined} onClick={() => jump(i)}><span className="lg-no">{i + 1}</span>{t}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
