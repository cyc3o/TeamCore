import { useEffect, useRef, useState } from 'react'
import { still, useSeen } from './useSeen.js'
import './pulse.css'

const names = { chat: 'Chat Message', contact: 'Project Enquiry', apply: 'Job Application' }
const TURN = 5200, MINUTE = 60_000

// The forms and the chat call this once the server has confirmed, so whoever wrote sees it land here.
export const arrived = (kind) => window.dispatchEvent(new CustomEvent('ryvont:arrived', { detail: kind }))

const count = (n, unit) => `${n} ${unit}${n === 1 ? '' : 's'} Ago`
function ago(at) {
  const m = Math.floor((Date.now() - Date.parse(at)) / MINUTE)
  return m < 1 ? 'Just Now' : m < 60 ? count(m, 'Minute') : m < 1440 ? count(Math.floor(m / 60), 'Hour') : m < 2880 ? 'Yesterday' : count(Math.floor(m / 1440), 'Day')
}

// What each kind of message looks like when it drops into the envelope.
const sheets = {
  chat: <><path d="M12 5h24a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5H21l-6 5v-5h-3a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z" /><circle className="pu-ink" cx="17" cy="14.5" r="2.2" /><circle className="pu-ink" cx="24" cy="14.5" r="2.2" /><circle className="pu-ink" cx="31" cy="14.5" r="2.2" /></>,
  contact: <><rect x="8" y="3" width="32" height="28" rx="3.5" /><path className="pu-line" d="M13.5 10h13M13.5 15.5h21M13.5 21h17" /></>,
  apply: <><rect x="8" y="3" width="32" height="28" rx="3.5" /><circle className="pu-ink" cx="16.5" cy="11" r="3.6" /><path className="pu-ink" d="M10.8 20.5a5.7 5.7 0 0 1 11.4 0z" /><path className="pu-line" d="M26 10h9M26 15.5h7" /></>,
}
const Envelope = ({ kind }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path className="pu-back" d="M4 18 24 5l20 13v22a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
    <g className="pu-sheet">{sheets[kind]}</g>
    <path className="pu-front" d="M4 18.5 24 32l20-13.5V40a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
    <path className="pu-fold" d="M5.2 42.8 20.5 29.6M42.8 42.8 27.5 29.6" />
  </svg>
)

// The latest messages that really came in through this site, one after another, and how long ago. Only the kind and the time are known here.
export default function Pulse() {
  const [recent, setRecent] = useState(null) // null until the server has answered
  const [at, setAt] = useState(0)
  const [, tick] = useState(0)
  const box = useRef(null)
  const seen = useSeen(box, 0.4)

  useEffect(() => {
    let gone = false
    const read = () => fetch('/api/pulse').then((r) => (r.ok ? r.json() : { recent: [] })).then(({ recent: list }) => {
      if (gone) return
      // A copy of the answer can be half a minute old: what is already shown and newer stays.
      setRecent((old) => {
        const next = [...(old || []), ...list.filter((x) => names[x.kind] && !old?.some((o) => o.at === x.at || (o.here && o.kind === x.kind && Math.abs(Date.parse(o.at) - Date.parse(x.at)) < 2 * MINUTE)))].sort((a, b) => Date.parse(b.at) - Date.parse(a.at)).slice(0, 3)
        if (old && next[0]?.at === old[0]?.at) return old
        setAt(0)
        return next
      })
    }).catch(() => { if (!gone) setRecent((old) => old || []) })
    const land = (e) => { setRecent((old) => [{ kind: e.detail, at: new Date().toISOString(), here: true }, ...(old || [])].slice(0, 3)); setAt(0) }
    read()
    const again = setInterval(() => { if (!document.hidden) { read(); tick((n) => n + 1) } }, MINUTE)
    window.addEventListener('ryvont:arrived', land)
    return () => { gone = true; clearInterval(again); window.removeEventListener('ryvont:arrived', land) }
  }, [])

  const many = recent?.length || 0
  useEffect(() => {
    if (!seen || many < 2 || still()) return
    const next = setTimeout(() => { if (!document.hidden) setAt((n) => (n + 1) % many) }, TURN)
    return () => clearTimeout(next)
  }, [seen, many, at])

  const now = recent?.[at]
  return (
    <a className={`pulse${recent ? ' pu-ready' : ''}${seen ? ' pu-play' : ''}`} href="/contact" ref={box}>
      <span className="pu-tile" key={`t${now?.at}`}><Envelope kind={now?.kind || 'contact'} />{now && at === 0 && <i />}</span>
      <span className="pu-says" key={`s${now?.at}`}>
        {now ? <><b>{names[now.kind]}</b><small>{at === 0 ? 'Last Received' : 'Received'} {ago(now.at)}</small></> : <><b>Send Us A Message</b><small>We Reply Within One Business Day</small></>}
      </span>
    </a>
  )
}
