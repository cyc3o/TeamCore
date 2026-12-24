import { useEffect, useRef, useState } from 'react'
import { CornersOut } from '@phosphor-icons/react'
import { Pause, Play } from '../../icons.js'
import { a } from '../../data.js'
import { still, useSeen } from '../../components/useSeen.js'

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

// The recording in a window of its own size. It plays while it is on screen and can be paused, moved through or enlarged.
export default function Walkthrough({ item }) {
  const { slug, title, status, ratio } = item
  const box = useRef(null)
  const video = useRef(null)
  const line = useRef(null)
  const time = useRef(null)
  const near = useSeen(box, 0.05, true)
  const seen = useSeen(box, 0.4)
  const [wanted, setWanted] = useState(() => !still())
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = video.current
    v.muted = true
    if (!seen || !wanted) { v.pause(); return }
    // The window lands first; decoding at the same time drops frames.
    const t = setTimeout(() => v.play().catch((e) => e.name === 'NotAllowedError' && setWanted(false)), v.currentTime ? 0 : 700)
    return () => clearTimeout(t)
  }, [seen, wanted])

  const show = () => {
    const v = video.current, d = v.duration || 0
    line.current.max = d || 1
    line.current.value = v.currentTime
    line.current.style.setProperty('--p', d ? v.currentTime / d : 0)
    line.current.setAttribute('aria-valuetext', `${clock(v.currentTime)} of ${clock(d)}`)
    time.current.textContent = `${clock(v.currentTime)} / ${clock(d)}`
  }
  const seek = (e) => { video.current.currentTime = +e.target.value; show() }
  const enlarge = () => { const v = video.current; if (v.requestFullscreen) v.requestFullscreen().catch(() => {}); else v.webkitEnterFullscreen?.() }

  return (
    <div ref={box} className={near ? 'pd-walk in' : 'pd-walk'} style={{ '--ratio': ratio.replace('/', ' / '), '--wide': ratio.split('/')[0] / ratio.split('/')[1] }}>
      <div className="pd-window">
        <header><img src={a(`app-${slug}.webp`)} width="28" height="28" alt="" /><b>{title}</b>{status !== 'Released' && <small>{status}</small>}</header>
        <video ref={video} src={a(`demo-${slug}.mp4`)} poster={a(`soft-${slug}-1700.webp`)} muted loop playsInline preload={near ? 'metadata' : 'none'} aria-label={`Recording of ${title}`}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={show} onLoadedMetadata={show} onClick={() => setWanted(!playing)} />
        <div className="pd-controls">
          <button onClick={() => setWanted(!playing)} aria-label={playing ? 'Pause the recording' : 'Play the recording'}>{playing ? <Pause size={20} weight="fill" /> : <Play size={20} weight="fill" />}</button>
          <input ref={line} type="range" min="0" max="1" step="0.1" defaultValue="0" onChange={seek} aria-label="Place in the recording" />
          <span ref={time}>0:00</span>
          <button onClick={enlarge} aria-label="Show the recording full screen"><CornersOut size={20} /></button>
        </div>
      </div>
    </div>
  )
}
