import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Download, Pause, Play } from '../../icons.js'
import { PlatformMark, systems } from '../../components/Platforms.jsx'
import { still, useSeen } from '../../components/useSeen.js'
import { a, work } from '../../data.js'
import docqora from './shot-docqora.webp'
import mirrorforge from './shot-mirrorforge.webp'
import qmetiooma from './shot-qmetiooma.webp'
import studioultra from './shot-studioultra.webp'
import texelvane from './shot-texelvane.webp'

// One frame of each recording, and the second it was taken at, so the recording carries on from the picture.
const shots = { docqora: [docqora, 14.3], mirrorforge: [mirrorforge, 4], qmetiooma: [qmetiooma, 1], studioultra: [studioultra, 13], texelvane: [texelvane, 0.5] }

// An app in its own colour. The first time it comes into view its window opens out of its icon, the way a phone opens an app.
function AppCard({ app, on, onPick, onToggle, onBlocked }) {
  const { slug, status, title, line, text, ratio } = app
  const [shot, from] = shots[slug]
  const card = useRef(null), icon = useRef(null), media = useRef(null), video = useRef(null), opened = useRef(0)
  const near = useSeen(card, 0)
  const open = useSeen(card, 0.3, true)
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!open) return
    opened.current = performance.now()
  }, [open])
  // The window grows from the middle of the icon, wherever the text above has pushed it.
  useEffect(() => {
    const place = () => {
      if (!media.current) return // the page may have just been left
      const i = icon.current.getBoundingClientRect(), m = media.current.getBoundingClientRect()
      media.current.style.setProperty('--from', `${i.left + i.width / 2 - m.left}px ${i.top + i.height / 2 - m.top}px`)
    }
    const size = new ResizeObserver(place)
    size.observe(card.current)
    return () => size.disconnect()
  }, [])
  // The recording is only fetched once the card is chosen, and let go when the card has left the screen.
  useEffect(() => {
    if (!near) { setLoaded(false); setReady(false) } else if (on) setLoaded(true)
  }, [near, on])
  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    if (!on) { v.pause(); return }
    // Let the window finish opening first, and skip cards the pointer only passes over.
    const t = setTimeout(() => v.play().catch((e) => e.name === 'NotAllowedError' && onBlocked()), Math.max(250, 1000 - (performance.now() - opened.current)))
    return () => clearTimeout(t)
  }, [on, loaded])

  return (
    <article ref={card} className={`pr-app pr-${slug} ${open ? 'pr-open' : ''}`} data-slug={slug} onPointerEnter={(e) => e.pointerType === 'mouse' && onPick()}>
      <div className="pr-text">
        <header>
          <img ref={icon} src={a(`app-${slug}.webp`)} width="64" height="64" alt="" />
          <div>
            <h3><a href={`/products/${slug}`}>{title}</a></h3>
            <p className="pr-meta"><span>{status}</span>{systems.map(([id, name]) => <PlatformMark key={id} id={id} label={name} size={18} />)}</p>
          </div>
        </header>
        <strong>{line}</strong>
        <p>{text}</p>
        <div className="pr-links">
          <a className="pr-get" href={`/products/${slug}#downloads`} aria-label={`Download ${title}`}><Download size={18} />Download</a>
          <a href={`/products/${slug}`} aria-label={`Learn More About ${title}`}>Learn More<ArrowRight size={17} /></a>
        </div>
      </div>
      <div className="pr-media" ref={media}>
        <div className="pr-window" style={{ aspectRatio: ratio }}>
          <img src={shot} alt="" decoding="async" />
          {loaded && <video ref={video} className={ready ? 'pr-ready' : ''} src={`${a(`demo-${slug}.mp4`)}#t=${from}`} muted loop playsInline preload="auto" aria-hidden="true" onPlaying={() => setReady(true)} />}
        </div>
      </div>
      <button className="pr-play" onClick={onToggle} aria-label={`${on ? 'Pause' : 'Play'} ${title} Preview`}>{on ? <Pause size={18} /> : <Play size={18} />}</button>
    </article>
  )
}

// Only one recording ever plays: the app under the pointer, or else the one nearest the middle of the screen.
export default function AppShelf() {
  const box = useRef(null)
  const [auto, setAuto] = useState(null)
  const [pick, setPick] = useState(null)
  const [paused, setPaused] = useState(still)
  const live = paused ? null : pick || auto

  useEffect(() => {
    const shown = new Set()
    let timer
    const choose = () => {
      const middle = innerHeight / 2
      const away = (el) => { const r = el.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - middle) }
      const best = [...shown].sort((x, y) => away(x) - away(y))[0]
      setAuto(best ? best.parentElement.dataset.slug : null)
      setPick((p) => ([...shown].some((el) => el.parentElement.dataset.slug === p) ? p : null))
    }
    const view = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.intersectionRatio >= 0.5 ? shown.add(e.target) : shown.delete(e.target)))
      clearTimeout(timer)
      timer = setTimeout(choose, 300)
    }, { threshold: [0, 0.5, 0.95] })
    box.current.querySelectorAll('.pr-media').forEach((el) => view.observe(el))
    return () => { view.disconnect(); clearTimeout(timer) }
  }, [])

  return (
    <div className="pr-shelf" ref={box}>
      {work.map((app) => (
        <AppCard key={app.slug} app={app} on={live === app.slug} onPick={() => setPick(app.slug)} onBlocked={() => setPaused(true)}
          onToggle={() => { if (live === app.slug) setPaused(true); else { setPick(app.slug); setPaused(false) } }} />
      ))}
    </div>
  )
}
