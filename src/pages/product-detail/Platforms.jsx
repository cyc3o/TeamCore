import { useEffect, useRef, useState } from 'react'
import { Check, ChevronRight, Copy } from '../../icons.js'
import downloads from '../../downloads.json'
import { PlatformMark, systems } from '../../components/Platforms.jsx'
import { useSeen } from '../../components/useSeen.js'

const size = (bytes) => `${Math.round(bytes / 1048576)} MB`

// The arrow falls into its tray when a download is picked.
const Tray = () => <svg className="pd-tray" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 17v4a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-4" /><path className="pd-arrow" d="M14 4v13M8.5 12l5.5 5.5 5.5-5.5" /></svg>

// One system across the full width. Its files share the row, so one file or eight always fill it.
function Row({ slug, id, name, yours, i }) {
  const [more, setMore] = useState(false)
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const files = downloads[slug].files.filter((f) => f.os === id)
  const copy = () => navigator.clipboard?.writeText(files.map((f) => `${f.sha256}  ${f.name}`).join('\n'))
    .then(() => { setCopied(true); clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 1600) }, () => {})
  return (
    <article className={yours ? 'pd-os yours' : 'pd-os'} style={{ '--i': i }}>
      <header><PlatformMark id={id} size={44} /><div><h3>{name}</h3>{yours && <small>Your System</small>}</div></header>
      <div className="pd-files">
        {(more ? files : files.slice(0, 3)).map((f) => {
          const mac = id === 'macos'
          return (
            <a key={f.name} href={`/downloads/${slug}/${f.name}`} download>
              <Tray /><span><b>{mac ? f.chip : f.kind}</b><small>{mac ? f.kind : f.chip} · .{f.ext} · {size(f.size)}</small></span>
            </a>
          )
        })}
      </div>
      <footer>
        <button onClick={copy}>{copied ? <Check size={19} /> : <Copy size={19} />}{copied ? 'Copied' : 'Copy Checksums'}</button>
        {files.length > 3 && <button aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Fewer Options' : 'More Options'}<ChevronRight className="turn" size={17} /></button>}
      </footer>
    </article>
  )
}

export default function Platforms({ slug, yours }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.05, true)
  // The visitor's own system comes first.
  const list = [...systems].sort(([x], [y]) => (y === yours) - (x === yours))
  return <div ref={box} className={seen ? 'pd-systems in' : 'pd-systems'}>{list.map(([id, name], i) => <Row key={id} slug={slug} id={id} name={name} yours={id === yours} i={i} />)}</div>
}
