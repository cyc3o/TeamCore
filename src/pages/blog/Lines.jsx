import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play } from '../../icons.js'
import { art } from '../../components/picture.js'
import { still, useSeen } from '../../components/useSeen.js'
import { topic } from './topics.js'

// Long enough to read the line as its words light up, and a moment more.
const secondsFor = (text) => text.split(' ').length * 0.26 + 1.8

// The central idea of every article, followed line by line like the lyrics of a song.
export default function Lines({ items }) {
  const [n, setN] = useState(0)
  const [play, setPlay] = useState(() => !still())
  const box = useRef(null)
  const list = useRef(null)
  const seen = useSeen(box, 0.3)
  const go = (k) => setN((k + items.length) % items.length)
  const now = items[n]

  useEffect(() => {
    const el = list.current
    // The room above the current line is for the one before it; the first line has none, so it moves up.
    const place = () => {
      const top = el.children[0].offsetTop
      el.style.transform = `translateY(${n ? top - el.children[n].offsetTop : -top}px)`
    }
    place()
    const size = new ResizeObserver(place)
    size.observe(el)
    return () => size.disconnect()
  }, [n])

  return (
    <div className={`bl-player ${play && seen ? 'bl-run' : ''}`} style={{ '--c': topic(now.category)[1] }} ref={box}>
      <div className="bl-now">
        <div className="bl-art" aria-hidden="true">
          {items.map((p, i) => <img key={p.slug} className={i === n ? 'on' : ''} {...art(p.photo, '(max-width: 700px) 160px, 560px')} alt="" loading="lazy" />)}
        </div>
        <div className="bl-about">
          <p><span>{now.category}</span><span>{now.read}</span></p>
          <h3>{now.title}</h3>
          <a className="read-on" href={`/blog/${now.slug}`}>Read Article</a>
        </div>
        <div className="bl-controls">
          <div className="bl-bar"><i key={n} style={{ animationDuration: `${secondsFor(now.quote)}s` }} onAnimationEnd={() => go(n + 1)} /></div>
          <button aria-label="Previous Line" onClick={() => go(n - 1)}><ArrowLeft size={20} /></button>
          <button className="bl-play" aria-label={play ? 'Pause' : 'Play'} onClick={() => setPlay(!play)}>{play ? <Pause size={22} weight="fill" /> : <Play size={22} weight="fill" />}</button>
          <button aria-label="Next Line" onClick={() => go(n + 1)}><ArrowRight size={20} /></button>
        </div>
      </div>
      <div className={`bl-lines ${n ? '' : 'first'}`}>
        <ul ref={list}>
          {/* The first lines follow the last one again, so it never stands over an empty space. */}
          {[...items, ...items.slice(0, 3)].map((p, i) => (
            <li key={i} className={i === n ? 'on' : ''} aria-hidden={i >= items.length || undefined}>
              <button aria-current={i === n} tabIndex={i < items.length ? undefined : -1} onClick={() => go(i)} onFocus={(e) => e.target.matches(':focus-visible') && go(i)}>
                {p.quote.split(' ').map((w, k) => <span key={k} style={{ '--k': k }}>{w}{' '}</span>)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
