import { useEffect, useRef, useState } from 'react'
import { a, services, work } from '../../data.js'
import { ArrowCounterClockwise, ArrowRight, Article, BellSimple, Blocks, Briefcase, Building2, Check, ChevronRight, Clock, Code, Copy, Cpu, CurrencyCircleDollar, DotsThree, Download, FileText, Globe, Heart, LayoutGrid, Mail, Moon, Rocket, Smartphone, Sparkles, SpeakerHigh, Stop, Sun, TextAa, Users } from '../../icons.js'
import { Face } from '../robot/Robot.jsx'

// The sky behind the conversation. Sun and moon sit on opposite ends of one wheel, so changing the light turns one down and the other up.
const stars = [[24, 96, 1.6], [58, 152, 1.1], [92, 88, 1.3], [128, 124, 1], [40, 214, 1.4], [168, 96, 1.6], [204, 148, 1.1], [236, 92, 1.2], [262, 188, 1.5], [366, 176, 1.2], [384, 112, 1.5], [352, 238, 1], [18, 286, 1.1], [300, 266, 1.3], [380, 306, 1.4], [150, 252, 1]]
const Cloud = ({ at }) => <svg className={`ch-cloud ${at}`} viewBox="0 0 120 46" width="120" height="46"><path d="M22 44a16 16 0 0 1-1-32 25 25 0 0 1 46-4 19 19 0 0 1 27 14 11 11 0 0 1 3 22z" fill="#fff" /></svg>
export const Sky = () => (
  <div className="ch-sky" aria-hidden="true">
    <div className="ch-dusk"><svg width="400" height="330" viewBox="0 0 400 330" fill="#fff">{stars.map(([x, y, r], i) => <circle key={i} className={i % 3 ? '' : 'tw'} style={{ '--i': i }} cx={x} cy={y} r={r} />)}</svg></div>
    <div className="ch-wheel"><i className="ch-sun" /><svg className="ch-moon" width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#f3efdd" /><g fill="#dcd5ba"><circle cx="22" cy="24" r="7" /><circle cx="41" cy="38" r="9" /><circle cx="40" cy="17" r="4" /><circle cx="22" cy="44" r="4.5" /></g></svg></div>
    <Cloud at="one" /><Cloud at="two" />
  </div>
)

export const LightSwitch = ({ night, onFlip }) => (
  <button className="ch-light" role="switch" aria-checked={night} aria-label="Night mode" title={night ? 'Day Mode' : 'Night Mode'} onClick={onFlip}><i><Sun size={16} weight="fill" /><Moon size={15} weight="fill" /></i></button>
)

export function More({ open, setOpen, items }) {
  const box = useRef(null)
  useEffect(() => {
    if (!open) return
    const off = (e) => { if (!box.current.contains(e.target)) setOpen(false) }
    addEventListener('pointerdown', off)
    return () => removeEventListener('pointerdown', off)
  }, [open, setOpen])
  return (
    <span className="ch-more" ref={box}>
      <button className="ch-round" aria-label="Chat options" aria-expanded={open} onClick={() => setOpen(!open)}><DotsThree size={24} weight="bold" /></button>
      <span className="ch-menu" inert={!open} data-open={open || undefined}>
        {items.map(([label, Icon, run, on]) => <button key={label} {...(on === undefined ? {} : { role: 'switch', 'aria-checked': on })} onClick={() => { run(); if (on === undefined) setOpen(false) }}><Icon size={19} />{label}{on !== undefined && <i className="ch-tog" />}</button>)}
      </span>
    </span>
  )
}
export const menuIcons = { voice: SpeakerHigh, sound: BellSimple, text: TextAa, save: Download, fresh: ArrowCounterClockwise }

// Everything Ryvo can be asked with one tap: what the button says, what is asked, its picture and colour.
export const topics = [
  ['Services', 'What Do You Do?', Briefcase, '#4971ff'], ['Products', 'See Your Products', LayoutGrid, '#7a55ff'], ['Cost', 'What Does It Cost?', CurrencyCircleDollar, '#12a594'], ['Timeline', 'How Long Does It Take?', Clock, '#f08a00'],
  ['Downloads', 'What Can I Download?', Download, '#1d8fe0'], ['Careers', 'Any Jobs At Ryvont?', Users, '#e0489a'], ['Contact', 'How Do I Contact You?', Mail, '#0f9d6b'], ['New Project', 'Start A Project', Rocket, '#ee5a36'],
]
const Tile = ({ topic: [label, ask, Icon, tint], onAsk }) => <button style={{ '--t': tint }} onClick={() => onAsk(ask)}><i><Icon size={21} weight="fill" /></i>{label}</button>

export function Welcome({ mood, onAsk }) {
  const box = useRef(null), hour = new Date().getHours()
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const look = (e) => { const el = box.current, r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - 50, far = Math.hypot(x, y) || 1, k = Math.min(1, far / 160) / far; el.style.setProperty('--gx', `${x * k * 8}px`); el.style.setProperty('--gy', `${y * k * 6}px`) }
    addEventListener('pointermove', look, { passive: true })
    return () => removeEventListener('pointermove', look)
  }, [])
  return (
    <div className="ch-welcome" ref={box}>
      <span className="ch-big"><Face mood={mood} size={104} /></span>
      <h2>{hour < 5 ? 'Still Up?' : hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening'}</h2>
      <p>I’m Ryvo. What Can I Help You With?</p>
      <div>{[0, 1, 2, 7].map((i) => <Tile key={i} topic={topics[i]} onAsk={onAsk} />)}</div>
    </div>
  )
}
export const Tray = ({ open, onAsk }) => <div className="ch-tray" inert={!open} data-open={open || undefined}><div>{topics.map((t) => <Tile key={t[0]} topic={t} onAsk={onAsk} />)}</div></div>

const places = { products: LayoutGrid, services: Briefcase, technologies: Cpu, industries: Building2, downloads: Download, blog: Article, careers: Users }
export function LinkCard({ card: [label, href], info, onGo }) {
  const [, area, one] = href.split('/'), app = area === 'products' && one, Icon = href.startsWith('mailto:') ? Mail : places[area] || FileText
  return (
    <a className="ch-card" href={href} onClick={onGo}>
      {app ? <img src={a(`app-${one}.webp`)} width="44" height="44" alt="" /> : <i><Icon size={21} weight="fill" /></i>}
      <span><b>{label}</b><small>{info}</small></span><ArrowRight size={17} />
    </a>
  )
}

const kinds = { orbit: Sparkles, panels: Blocks, hex: Blocks, window: Globe, diamond: Code, phone: Smartphone }
export function Shelf({ of, onAsk, onGo }) {
  if (of === 'services') return <div className="ch-list">{services.map(([k, title]) => { const Icon = kinds[k] || Briefcase; return <button key={title} onClick={() => onAsk(title)}><i><Icon size={18} weight="fill" /></i>{title}<ChevronRight size={15} /></button> })}</div>
  return (
    <div className="ch-shelf" role="group" aria-label="Ryvont’s products" tabIndex="0">
      {work.map((w) => (
        <div key={w.slug}><header><img src={a(`app-${w.slug}.webp`)} width="48" height="48" alt="" /><span><b>{w.title}</b><small>{w.status}</small></span></header><p>{w.line}</p>
          <footer><button onClick={() => onAsk(w.title)}>Ask Ryvo</button><a href={`/products/${w.slug}`} onClick={onGo}>Open</a></footer></div>
      ))}
    </div>
  )
}

// What can be done with an answer: keep it, like it, hear it.
export function Actions({ text, liked, onLike, onHear, hearing }) {
  const [done, setDone] = useState(false)
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1600); return () => clearTimeout(t) }, [done])
  return (
    <span className="ch-acts">
      <button aria-label={done ? 'Copied' : 'Copy answer'} title="Copy" onClick={() => navigator.clipboard?.writeText(text).then(() => setDone(true), () => {})}>{done ? <Check size={16} weight="bold" /> : <Copy size={16} />}</button>
      <button className={liked ? 'on' : ''} aria-label="Like this answer" aria-pressed={!!liked} title="Like" onClick={onLike}><Heart size={16} weight={liked ? 'fill' : 'regular'} /></button>
      {onHear && <button aria-label={hearing ? 'Stop reading' : 'Read answer aloud'} title={hearing ? 'Stop' : 'Listen'} onClick={onHear}>{hearing ? <Stop size={16} weight="fill" /> : <SpeakerHigh size={16} />}</button>}
    </span>
  )
}
