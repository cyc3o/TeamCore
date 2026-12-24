import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Download, Maximize2, Pause, Play } from '../icons.js'
import { a } from '../data.js'
import { PlatformMark, systems } from './Platforms.jsx'

const media = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches
const still = media('(prefers-reduced-motion: reduce)')
const canHover = media('(hover: hover)')

// The open card plays a real screen recording of the app; closed cards show the cover.
export default function ProductCard({ item, offset, on, seen, dragged, onOpen, onDemo, onProgress }) {
  const { slug, status, title, line, text, ratio } = item
  const [paused, setPaused] = useState(still)
  const [ready, setReady] = useState(false)
  const video = useRef(null)
  const card = useRef(null)

  useEffect(() => { if (on) onProgress(0) }, [on])
  useEffect(() => { if (!on) { setReady(false); setPaused(still) } }, [on])
  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    if (!seen || paused) { v.pause(); return }
    // A card that just opened finishes growing first; decoding the recording at the same time drops frames.
    const t = setTimeout(() => v.play().catch((e) => e.name === 'NotAllowedError' && setPaused(true)), ready ? 0 : 550)
    return () => clearTimeout(t)
  }, [on, seen, paused])

  const tilt = (e) => {
    if (!on || still || !canHover || e.buttons) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    const s = card.current.style
    s.setProperty('--rx', `${(0.5 - y) * 5}deg`); s.setProperty('--ry', `${(x - 0.5) * 7}deg`)
    s.setProperty('--gx', `${x * 100}%`); s.setProperty('--gy', `${y * 100}%`)
  }
  const flat = () => ['--rx', '--ry'].forEach((p) => card.current.style.setProperty(p, '0deg'))
  const stop = (fn) => (e) => { e.stopPropagation(); fn() }

  return (
    <article ref={card} className={on ? 'on' : ''} inert={Math.abs(offset) > 2} style={{ '--d': offset, '--s': Math.sign(offset) }} onClick={() => !dragged() && !on && onOpen()} onPointerMove={tilt} onPointerLeave={flat}>
      <div className="media" onClick={() => on && !dragged() && onDemo()}>
        <img src={a(`soft-${slug}-1700.webp`)} srcSet={`${a(`soft-${slug}-1000.webp`)} 1000w, ${a(`soft-${slug}-1700.webp`)} 1700w, ${a(`soft-${slug}.webp`)} 3200w`} sizes="(min-width: 1181px) min(42vw, 800px), 640px" alt="" decoding="async" draggable={false} />
        {on && (
          <div className={`app-shot shot-${slug} ${ready ? 'ready' : ''}`}><div className="app-window" style={{ aspectRatio: ratio }}>
          <video ref={video} src={a(`demo-${slug}.mp4`)} muted loop playsInline preload="metadata" aria-hidden="true"
            onPlaying={() => setReady(true)}
            onTimeUpdate={(e) => onProgress(e.target.currentTime / e.target.duration || 0)} />
          </div></div>
        )}
        {on && (
          <div className="controls">
            <button onClick={stop(() => setPaused(!paused))} aria-label={paused ? `Play ${title} preview` : `Pause ${title} preview`}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
            <button onClick={stop(onDemo)}><Maximize2 size={15} />Watch Demo</button>
          </div>
        )}
      </div>
      <div className="info">
        <div className="app-name"><img src={a(`app-${slug}.webp`)} width="56" height="56" alt="" draggable={false} /><div><h3>{title}</h3><small className={status === 'Released' ? 'live' : ''}>{status}</small></div></div>
        <div className="more-info" inert={!on}><div>
          <strong className="app-line">{line}</strong>
          <p>{text}</p>
          <div className="links-row">
            <a className="solid" draggable={false} href={`/products/${slug}#downloads`}><Download size={17} />Download</a>
            <a draggable={false} href={`/products/${slug}`}>Learn More<ArrowRight size={16} /></a>
            <span className="app-os">{systems.map(([id, name]) => <PlatformMark key={id} id={id} label={name} size={20} />)}</span>
          </div>
        </div></div>
      </div>
    </article>
  )
}
