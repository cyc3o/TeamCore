import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Download, Maximize2, Pause, Play } from 'lucide-react'
import { a } from '../data.js'

const media = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches
const still = media('(prefers-reduced-motion: reduce)')
const canHover = media('(hover: hover)')

// The open card plays a real screen recording of the app; closed cards show the cover.
export default function ProductCard({ item, offset, on, seen, dragged, onOpen, onDemo, onProgress }) {
  const { slug, status, title, text, repo, fit } = item
  const [paused, setPaused] = useState(still)
  const [ready, setReady] = useState(false)
  const video = useRef(null)
  const card = useRef(null)
  const github = `https://github.com/TeamRyvont/${repo}`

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
          <video ref={video} className={ready ? 'ready' : ''} src={a(`demo-${slug}.mp4`)} style={{ objectPosition: fit }} muted loop playsInline preload="metadata" aria-hidden="true"
            onPlaying={() => setReady(true)}
            onTimeUpdate={(e) => onProgress(e.target.currentTime / e.target.duration || 0)} />
        )}
        {on && (
          <div className="controls">
            <button onClick={stop(() => setPaused(!paused))} aria-label={paused ? `Play ${title} preview` : `Pause ${title} preview`}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
            <button onClick={stop(onDemo)}><Maximize2 size={15} />Watch demo</button>
          </div>
        )}
      </div>
      <div className="info">
        <small className={status === 'Released' ? 'live' : ''}>{status}</small><h3>{title}</h3>
        <div className="more-info" inert={!on}><div>
          <p>{text}</p>
          <div className="links-row">
            {status === 'Released' && <a className="solid" draggable={false} href={`${github}/releases/latest`} target="_blank" rel="noreferrer"><Download size={15} />Download</a>}
            <a draggable={false} href={github} target="_blank" rel="noreferrer">View on GitHub<ArrowUpRight size={15} /></a>
          </div>
        </div></div>
      </div>
    </article>
  )
}
