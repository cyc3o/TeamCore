import { useEffect, useRef, useState } from 'react'
import { CornersIn, CornersOut } from '@phosphor-icons/react'
import { Pause, Play } from '../../icons.js'
import { a } from '../../data.js'
import { still, useSeen } from '../../components/useSeen.js'

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

// The recording as a player: it plays while it is on screen. The controls lie over the picture and step back while it runs.
export default function Walkthrough({ item }) {
  const { slug, title, ratio } = item
  const [w, h] = ratio.split('/')
  const box = useRef(null)
  const player = useRef(null)
  const video = useRef(null)
  const line = useRef(null)
  const now = useRef(null)
  const all = useRef(null)
  const away = useRef(0)
  const goal = useRef(null)
  const near = useSeen(box, 0.05, true)
  const seen = useSeen(box, 0.4)
  const [wanted, setWanted] = useState(() => !still())
  const [playing, setPlaying] = useState(false)
  const [awake, setAwake] = useState(false)
  const [held, setHeld] = useState(false)
  const [full, setFull] = useState(false)

  useEffect(() => {
    const v = video.current
    v.muted = true
    if (!seen || !wanted || held) { v.pause(); return }
    // The player lands first; decoding at the same time drops frames.
    const t = setTimeout(() => v.play().catch((e) => e.name === 'NotAllowedError' && setWanted(false)), v.currentTime ? 0 : 700)
    return () => clearTimeout(t)
  }, [seen, wanted, held])

  const show = (at = goal.current ?? video.current.currentTime) => {
    const d = video.current.duration || 0
    line.current.max = d || 1
    line.current.value = at
    line.current.parentNode.style.setProperty('--p', d ? Math.min(1, at / d) : 0)
    line.current.setAttribute('aria-valuetext', `${clock(at)} of ${clock(d)}`)
    now.current.textContent = clock(at)
    all.current.textContent = `-${clock(Math.max(0, d - Math.floor(at)))}`
  }
  const shown = !playing || awake || held

  // The bar moves with every frame, but only while somebody can see it.
  useEffect(() => {
    if (!playing || !shown) return
    let f
    const step = () => { show(); f = requestAnimationFrame(step) }
    f = requestAnimationFrame(step)
    return () => cancelAnimationFrame(f)
  }, [playing, shown])

  const wake = (ms = 2400) => { setAwake(true); clearTimeout(away.current); away.current = setTimeout(() => setAwake(false), ms) }
  useEffect(() => {
    const change = () => setFull(document.fullscreenElement === player.current)
    document.addEventListener('fullscreenchange', change)
    return () => { document.removeEventListener('fullscreenchange', change); clearTimeout(away.current) }
  }, [])

  // One seek at a time: the next one waits until the picture of the last has arrived.
  const seek = (to) => {
    const v = video.current, d = v.duration
    if (!d) return
    const at = Math.min(d - 0.05, Math.max(0, to))
    goal.current = at
    if (!v.seeking) v.currentTime = at
    show(at)
  }
  const arrived = () => {
    const v = video.current
    if (goal.current !== null && Math.abs(goal.current - v.currentTime) > 0.06) v.currentTime = goal.current
    else goal.current = null
  }
  const drag = (e) => { const r = e.currentTarget.getBoundingClientRect(); seek(((e.clientX - r.left) / r.width) * video.current.duration); wake() }
  const grab = (e) => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); setHeld(true); drag(e) }
  const release = () => setHeld(false)
  const toggle = () => { setWanted(!playing); wake() }
  // A finger first brings the controls, and sends them away again; a mouse click plays and pauses.
  const tap = (e) => {
    if (e.nativeEvent.pointerType === 'mouse') toggle()
    else if (shown && playing) { clearTimeout(away.current); setAwake(false) } else wake()
  }
  const keys = (e) => {
    const step = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2 }[e.key]
    wake()
    if (step && e.target === line.current) { e.preventDefault(); seek((goal.current ?? video.current.currentTime) + step) }
    if (e.key === ' ' && e.target === line.current) { e.preventDefault(); toggle() }
  }
  const enlarge = () => {
    const p = player.current
    if (document.fullscreenElement) document.exitFullscreen()
    else if (p.requestFullscreen) p.requestFullscreen().catch(() => {})
    else video.current.webkitEnterFullscreen?.()
  }
  const Size = full ? CornersIn : CornersOut

  return (
    <div ref={box} className={near ? 'pd-walk in' : 'pd-walk'} style={{ '--ratio': `${w} / ${h}`, '--wide': w / h, '--own': `${w * 1.2}px` }}>
      <div ref={player} className={`pd-window${shown ? ' shown' : ''}${held ? ' held' : ''}`} onPointerMove={(e) => e.pointerType === 'mouse' && wake()} onPointerLeave={(e) => e.pointerType === 'mouse' && !held && setAwake(false)} onKeyDown={keys} onFocus={(e) => e.target.matches(':focus-visible') && wake(4000)}>
        <video ref={video} src={a(`demo-${slug}.mp4`)} poster={a(`soft-${slug}-1700.webp`)} muted loop playsInline preload={near ? 'metadata' : 'none'} aria-label={`Recording of ${title}`}
          onPlay={() => { setPlaying(true); wake(1600) }} onPause={() => setPlaying(false)} onTimeUpdate={() => show()} onLoadedMetadata={() => show()} onSeeked={arrived} onClick={tap} />
        <div className="pd-controls">
          <button className={playing ? 'pd-big on' : 'pd-big'} onClick={toggle} aria-label={playing ? 'Pause the recording' : 'Play the recording'}><Pause size={34} weight="fill" /><Play size={34} weight="fill" /></button>
          <button className="pd-size" onClick={enlarge} aria-label={full ? 'Leave full screen' : 'Show the recording full screen'}><Size size={21} weight="bold" /></button>
          <div className="pd-foot">
            <span ref={now}>0:00</span>
            <div className="pd-line" onPointerDown={grab} onPointerMove={(e) => held && drag(e)} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
              <i><b /></i>
              <input ref={line} type="range" min="0" max="1" step="0.1" defaultValue="0" onChange={(e) => seek(+e.target.value)} aria-label="Place in the recording" />
            </div>
            <span ref={all}>0:00</span>
          </div>
        </div>
      </div>
    </div>
  )
}
