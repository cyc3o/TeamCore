import { useEffect, useRef, useState } from 'react'
import { a } from '../../data.js'
import { Check, ChevronRight, Copy } from '../../icons.js'
import downloads from '../../downloads.json'
import { PlatformMark, systems } from '../../components/Platforms.jsx'
import { useSeen } from '../../components/useSeen.js'

const size = (bytes) => `${Math.round(bytes / 1048576)} MB`

// The arrow falls into its tray when a download is picked.
const Tray = () => <svg className="pd-tray" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 17v4a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-4" /><path className="pd-arrow" d="M14 4v13M8.5 12l5.5 5.5 5.5-5.5" /></svg>

// One system. The visitor's own is large, with its first file as the main button and two more beside it.
// The others show two files in one row, so their cards stay the same height whatever a product offers.
function System({ slug, id, name, yours, i }) {
  const [more, setMore] = useState(false)
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const files = downloads[slug].files.filter((f) => f.os === id)
  const few = yours ? 3 : 2, shown = more ? files : files.slice(0, few)
  const copy = () => navigator.clipboard?.writeText(files.map((f) => `${f.sha256}  ${f.name}`).join('\n'))
    .then(() => { setCopied(true); clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 1600) }, () => {})
  const link = (f) => ({ href: `/downloads/${slug}/${f.name}`, download: true })
  const [first] = files, rest = yours ? shown.slice(1) : shown
  const mac = id === 'macos'
  return (
    <article className={yours ? 'pd-os yours' : 'pd-os'} style={{ '--i': i }}>
      <header>
        {yours ? <span className="pd-pair" aria-hidden="true"><img src={a(`app-${slug}.webp`)} width="192" height="192" alt="" /><i><PlatformMark id={id} size={58} /></i></span> : <PlatformMark id={id} size={40} />}
        <div>{yours && <small>Your System</small>}<h3>{name}</h3></div>
      </header>
      <div className="pd-get">
        {yours && (
          <a className="pd-main" {...link(first)}>
            <Tray /><span><b>Download</b><small>{first.kind} · {first.chip} · .{first.ext}</small></span><em>{size(first.size)}</em>
          </a>
        )}
        {rest.length > 0 && (
          <div className="pd-files">
            {rest.map((f) => (
              <a key={f.name} {...link(f)}>
                <Tray /><span><b>{mac ? f.chip : f.kind}</b><small>{mac ? f.kind : f.chip} · .{f.ext} · {size(f.size)}</small></span>
              </a>
            ))}
          </div>
        )}
        <footer>
          <button onClick={copy}>{copied ? <Check size={19} /> : <Copy size={19} />}{copied ? 'Copied' : 'Copy Checksums'}</button>
          {files.length > few && <button aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Fewer Options' : 'More Options'}<ChevronRight className="turn" size={17} /></button>}
        </footer>
      </div>
    </article>
  )
}

export default function Platforms({ slug, yours }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.05, true)
  // The visitor's own system comes first. On a phone there is none, and all three are alike.
  const list = [...systems].sort(([x], [y]) => (y === yours) - (x === yours))
  return <div ref={box} className={`pd-systems${yours ? '' : ' alike'}${seen ? ' in' : ''}`}>{list.map(([id, name], i) => <System key={id} slug={slug} id={id} name={name} yours={id === yours} i={i} />)}</div>
}
