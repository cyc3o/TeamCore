import { useState } from 'react'
import { a, nav } from '../data.js'
import { Button, Logo } from './ui.jsx'
import { menus } from './Menus.jsx'

// The same bar sits on every page: over the home globe, and on the navy band of the rest.
export default function Nav() {
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const Panel = menus[menu]
  const close = () => { setOpen(false); setMenu(null) }
  return (
    <nav className="nav wrap" onMouseLeave={() => setMenu(null)} onKeyDown={(e) => e.key === 'Escape' && close()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}>
      <Logo />
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <div className={`links ${open ? 'open' : ''}`}>
        {nav.map(([label, drop, href]) => drop ? (
          <button key={label} className="drop" aria-expanded={menu === label}
            onMouseEnter={() => setMenu(label)} onClick={() => setMenu(label)}>
            {label}<img src={a('chevron.svg')} width="14" height="14" alt="" />
          </button>
        ) : (
          <a key={label} href={href} onClick={close} onMouseEnter={() => setMenu(null)}>{label}</a>
        ))}
        <Button href="/contact">Contact us</Button>
      </div>
      {Panel && (
        <div className={`mega mega-${menu.toLowerCase()}`} onClick={(e) => e.target.closest('a') && close()}>
          <button className="back" onClick={(e) => { e.stopPropagation(); setMenu(null) }}>← Back</button><Panel />
        </div>
      )}
    </nav>
  )
}
