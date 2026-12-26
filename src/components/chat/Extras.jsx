import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { a, services, work } from '../../data.js'
import { ArrowCounterClockwise, ArrowRight, Article, BellSimple, Blocks, Briefcase, Building2, Check, ChevronRight, Clock, Code, Copy, Cpu, CurrencyCircleDollar, DotsThree, Download, Fire, FileText, Globe, HandsClapping, Heart, LayoutGrid, Mail, Moon, Rocket, Smartphone, Sparkles, SpeakerHigh, Stop, Sun, TextAa, ThumbsUp, Users } from '../../icons.js'
import { spring, still } from './motion.js'

// The light behind the conversation: four soft colours that change places every time a message is sent.
const spots = [[-28, -18], [52, 2], [30, 62], [-40, 48]]
export const Wall = ({ step }) => <div className="ch-wall" aria-hidden="true">{spots.map((_, i) => { const [x, y] = spots[(i + step) % 4]; return <i key={i} style={{ transform: `translate(${x}%,${y}%)` }} /> })}</div>

export const LightSwitch = ({ night, onFlip }) => (
  <button className="ch-round ch-light" role="switch" aria-checked={night} aria-label="Night mode" title={night ? 'Day Mode' : 'Night Mode'} onClick={(e) => onFlip(e.currentTarget)}><Sun size={20} weight="fill" /><Moon size={19} weight="fill" /></button>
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

// Everything Ryvo can be asked with one tap. The words on the button are the words that are sent.
export const topics = [
  ['What Do You Do?', Briefcase, '#3f6bff'], ['See Your Products', LayoutGrid, '#7a55ff'], ['What Does It Cost?', CurrencyCircleDollar, '#12a594'], ['How Long Does It Take?', Clock, '#f08a00'], ['Start A Project', Rocket, '#ee5a36'],
  ['What Can I Download?', Download, '#1d8fe0'], ['Any Jobs At Ryvont?', Users, '#e0489a'], ['How Do I Contact You?', Mail, '#0f9d6b'],
]
const Rows = ({ of, onAsk }) => <div className="ch-rows">{of.map(([ask, Icon, tint], i) => <button key={ask} style={{ '--t': tint, '--i': i }} onClick={(e) => onAsk(ask, e.currentTarget.children[1])}><i><Icon size={18} weight="fill" /></i><span>{ask}</span><ChevronRight size={15} /></button>)}</div>

// Its picture and name are not here: they belong to the panel, and travel up into the header when the conversation starts.
export function Welcome({ gone, onAsk }) {
  const hour = new Date().getHours()
  return (
    <div className="ch-welcome" data-gone={gone || undefined} inert={gone}>
      <p>{hour < 5 ? 'Still Up?' : hour < 12 ? 'Good Morning.' : hour < 17 ? 'Good Afternoon.' : 'Good Evening.'} Ask In English Or Hinglish.</p>
      <Rows of={topics.slice(0, 6)} onAsk={onAsk} />
    </div>
  )
}
export const Tray = ({ open, onAsk }) => <div className="ch-tray" inert={!open} data-open={open || undefined}><div><Rows of={topics} onAsk={onAsk} /></div></div>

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
  if (of === 'services') return <div className="ch-list">{services.map(([k, title]) => { const Icon = kinds[k] || Briefcase; return <button key={title} onClick={(e) => onAsk(title, e.currentTarget)}><i><Icon size={18} weight="fill" /></i>{title}<ChevronRight size={15} /></button> })}</div>
  return (
    <div className="ch-shelf" role="group" aria-label="Ryvont’s products" tabIndex="0">
      {work.map((w) => (
        <div key={w.slug}><header><img src={a(`app-${w.slug}.webp`)} width="48" height="48" alt="" /><span><b>{w.title}</b><small>{w.status}</small></span></header><p>{w.line}</p>
          <footer><button onClick={(e) => onAsk(w.title, e.currentTarget)}>Ask Ryvo</button><a href={`/products/${w.slug}`} onClick={onGo}>Open</a></footer></div>
      ))}
    </div>
  )
}

export const Ticks = ({ read }) => <svg className="ch-ticks" data-read={read || undefined} viewBox="0 0 18 11" width="18" height="11" role="img" aria-label={read ? 'Read' : 'Sent'}><path d="M1.500 6l3.300 3.300L11 2" pathLength="1" /><path d="M8.300 8.900l.4.400L15 2" pathLength="1" /></svg>

const signs = { heart: [Heart, '#ff3b5c', 'Heart'], up: [ThumbsUp, '#2f6bff', 'Thumbs Up'], fire: [Fire, '#ff7a1a', 'Fire'], clap: [HandsClapping, '#f0a000', 'Clap'] }
export function Sign({ of, onDrop }) {
  const [Icon, tint, name] = signs[of], Tag = onDrop ? 'button' : 'span'
  return <Tag className="ch-sign" style={{ '--t': tint }} aria-label={onDrop ? `Remove ${name}` : `Ryvo reacted: ${name}`} onClick={onDrop}><Icon size={15} weight="fill" />{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ '--i': i }} />)}</Tag>
}

// An answer held up in front of the rest: react to it, copy it, hear it.
export function Hold({ held, react, onReact, onClose, onHear, hearing }) {
  const box = useRef(null), [copied, setCopied] = useState(false), [place, setPlace] = useState(null)
  useLayoutEffect(() => {
    const el = box.current, room = el.parentNode.clientHeight, line = el.querySelector('p'), tall = line.offsetHeight, top = Math.max(66, Math.min(held.top, room - tall - (onHear ? 126 : 78) - 14))
    setPlace({ top }); if (!still()) spring(line, [{ transform: `translateY(${held.top - top}px)` }, { transform: 'none' }], 460)
    el.querySelector('button').focus({ preventScroll: true })
  }, [held, onHear])
  const copy = () => navigator.clipboard?.writeText(held.text).then(() => { setCopied(true); setTimeout(onClose, 650) }, onClose)
  return (
    <div className="ch-hold" ref={box} role="dialog" aria-label="Message options" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{ top: place?.top ?? held.top, left: held.left }}>
        <span className="ch-signs">{Object.entries(signs).map(([key, [Icon, tint, name]], i) => <button key={key} style={{ '--t': tint, '--i': i }} aria-label={name} aria-pressed={react === key} onClick={() => onReact(key)}><Icon size={24} weight="fill" /></button>)}</span>
        <p className="bot" style={{ width: held.width }}>{held.text}</p>
        <span className="ch-does"><button onClick={copy}>{copied ? 'Copied' : 'Copy'}{copied ? <Check size={18} weight="bold" /> : <Copy size={18} />}</button>
          {onHear && <button onClick={() => { onHear(); onClose() }}>{hearing ? 'Stop Reading' : 'Read Aloud'}{hearing ? <Stop size={18} weight="fill" /> : <SpeakerHigh size={18} />}</button>}</span>
      </div>
    </div>
  )
}
