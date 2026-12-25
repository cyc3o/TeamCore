import { useState } from 'react'
import { nav } from '../data.js'
import { Article, Briefcase, Building2, CaretDown, Cpu, Download, Info, LayoutGrid } from '../icons.js'
import { Button, Logo } from './ui.jsx'
import { menus } from './Menus.jsx'

// Shown beside each link in the phone menu only.
const icons = { 'About Us': Info, Products: LayoutGrid, Services: Briefcase, Technologies: Cpu, Industries: Building2, Downloads: Download, Blog: Article }
const Mark = ({ label }) => { const Icon = icons[label]; return <Icon className="nav-icon" /> }

// The same bar sits on every page: over the home globe, and on the pale top of the rest.
export default function Nav() {
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const Panel = menus[menu]
  const close = () => { setOpen(false); setMenu(null) }
  return (
    <nav className="nav wrap" onMouseLeave={() => setMenu(null)} onKeyDown={(e) => e.key === 'Escape' && close()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}>
      <Logo />
      <button className="menu" aria-expanded={open} onClick={() => (open ? close() : setOpen(true))}>{open ? 'Close' : 'Menu'}</button>
      <div className={`links ${open ? 'open' : ''}`}>
        {nav.map(([label, drop, href]) => drop ? (
          <button key={label} className="drop" aria-expanded={menu === label}
            onMouseEnter={() => setMenu(label)} onClick={() => setMenu(label)}>
            <Mark label={label} />{label}<CaretDown className="caret" size={14} weight="bold" />
          </button>
        ) : (
          <a key={label} href={href} onClick={close} onMouseEnter={() => setMenu(null)}><Mark label={label} />{label}</a>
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
