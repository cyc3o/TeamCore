import { memo, useEffect, useRef, useState } from 'react'
import { ArrowRight, Download, Pause, Play } from '../icons.js'
import { a } from '../data.js'
import { PlatformMark, systems } from './Platforms.jsx'

const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// One product. slider.js moves it and opens it; here is only what is on it. The open card plays a real screen recording of the app,
// and only once the row stands still: decoding a film and sliding at the same time drops frames.
export default memo(function ProductCard({ n, item, on, away, moving, seen, onOpen, onDemo, onProgress }) {
  const { slug, status, title, line, text, ratio } = item
  const [paused, setPaused] = useState(still), [ready, setReady] = useState(false), [film, setFilm] = useState(false)
  const video = useRef(null)

  useEffect(() => { if (on) onProgress(0); else { setReady(false); setPaused(still) } }, [on])
  // The film stays on the card it is leaving until the row has settled, so nothing blinks out on the way.
  useEffect(() => { if (!moving) setFilm(on) }, [on, moving])
  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    if (!on || moving || !seen || paused) { v.pause(); return }
    v.play().catch((e) => e.name === 'NotAllowedError' && setPaused(true))
  }, [film, on, moving, seen, paused])

  return (
    <article className={on ? 'on' : ''} inert={away} onClick={() => !on && onOpen(n)}>
      <i className="plate" /><i className="plate" /><i className="plate" /><i className="plate" />
      <div className="skin">
        <div className="media" onClick={() => on && onDemo(item)}><div className="pane">
          <div className="reel">
            <img src={a(`soft-${slug}-1700.webp`)} srcSet={`${a(`soft-${slug}-1000.webp`)} 1000w, ${a(`soft-${slug}-1700.webp`)} 1700w, ${a(`soft-${slug}.webp`)} 3200w`} sizes="(min-width: 1181px) min(42vw, 800px), 640px" alt="" decoding="async" draggable={false} />
            {film && (
              <div className={`app-shot shot-${slug} ${ready ? 'ready' : ''}`}><div className="app-window" style={{ aspectRatio: ratio }}>
                <video ref={video} src={a(`demo-${slug}.mp4`)} muted loop playsInline preload="metadata" aria-hidden="true"
                  onPlaying={() => setReady(true)} onTimeUpdate={(e) => on && !moving && onProgress(e.target.currentTime / e.target.duration || 0)} />
              </div></div>
            )}
          </div>
          <div className="controls" inert={!on}>
            <button onClick={(e) => { e.stopPropagation(); setPaused(!paused) }} aria-label={paused ? `Play ${title} preview` : `Pause ${title} preview`}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
          </div>
        </div></div>
        <div className="info">
          <div className="app-name"><img src={a(`app-${slug}.webp`)} width="56" height="56" alt="" draggable={false} /><div><h3>{title}</h3><small className={status === 'Released' ? 'live' : ''}>{status}</small></div></div>
          <div className="more-info" inert={!on}>
            <strong className="app-line">{line}</strong>
            <p>{text}</p>
            <div className="links-row">
              <a className="solid" draggable={false} href={`/products/${slug}#downloads`}><Download size={17} />Download</a>
              <a draggable={false} href={`/products/${slug}`}>Learn More<ArrowRight size={16} /></a>
              <span className="app-os">{systems.map(([id, name]) => <PlatformMark key={id} id={id} label={name} size={20} />)}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
})
