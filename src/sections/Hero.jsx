import { useState } from 'react'
import { a, nav } from '../data.js'
import { Button, Logo } from '../components/ui.jsx'
import { menus } from '../components/Menus.jsx'
import Globe from '../components/Globe.jsx'
import Mark3D from '../components/Mark3D.jsx'

export default function Hero() {
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const Panel = menus[menu]
  const close = () => { setOpen(false); setMenu(null) }
  return (
    <header className="hero" id="top">
      <Globe />
      <nav className="nav wrap" onMouseLeave={() => setMenu(null)} onKeyDown={(e) => e.key === 'Escape' && close()}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}>
        <Logo />
        <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        <div className={`links ${open ? 'open' : ''}`}>
          {nav.map(([label, drop]) => drop ? (
            <button key={label} className="drop" aria-expanded={menu === label}
              onMouseEnter={() => setMenu(label)} onClick={() => setMenu(label)}>
              {label}<img src={a('chevron.svg')} width="14" height="14" alt="" />
            </button>
          ) : (
            <a key={label} href={label === 'Blog' ? '#journal' : '#services'} onClick={close} onMouseEnter={() => setMenu(null)}>{label}</a>
          ))}
          <Button>Contact us</Button>
        </div>
        {Panel && (
          <div className={`mega mega-${menu.toLowerCase()}`} onClick={(e) => e.target.closest('a') && close()}><button className="back" onClick={(e) => { e.stopPropagation(); setMenu(null) }}>← Back</button><Panel /></div>
        )}
      </nav>
      <div className="wrap hero-body">
        <div className="hero-copy">
          <h1>We Build Software<br />That Earns Its Place.</h1>
          <p>Ryvont turns ambitious ideas into useful digital products—combining product strategy, AI and serious engineering.</p>
          <div className="actions">
            <Button>Get Started</Button>
            <Button href="#why" variant="text" icon="arrow-light.svg">Who we are</Button>
          </div>
          <div className="rating">
            <div className="faces">{[1, 2, 3].map((n) => <img key={n} src={a(`avatar-${n}.webp`)} alt="" />)}</div>
            <p><b>4.9 / 5</b><span>from 30+ partners</span></p>
          </div>
        </div>
        <Mark3D />
      </div>
    </header>
  )
}
