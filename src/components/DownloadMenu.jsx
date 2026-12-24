import { useState } from 'react'
import { Check, ChevronRight, Copy, DotsThreeCircle, Download } from '../icons.js'
import downloads from '../downloads.json'
import { PlatformMark, systems } from './Platforms.jsx'

const size = (bytes) => `${Math.round(bytes / 1048576)} MB`

// One product's files for one system, as a menu: the usual choices first, the rest one tap away.
export default function DownloadMenu({ slug, system, yours, head }) {
  const [more, setMore] = useState(false)
  const [copied, setCopied] = useState(false)
  const files = downloads[slug].files.filter((f) => f.os === system)
  const shown = more ? files : files.slice(0, 2)
  const copy = () => navigator.clipboard?.writeText(files.map((f) => `${f.sha256}  ${f.name}`).join('\n'))
    .then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600) }, () => {})
  return (
    <article className={`menu-card dl ${yours ? 'yours' : ''}`}>
      {head || <header><PlatformMark id={system} size={34} /><h3>{systems.find(([id]) => id === system)[1]}</h3>{yours && <small>Your System</small>}</header>}
      {shown.map((f) => (
        <a key={f.name} href={`/downloads/${slug}/${f.name}`} download>
          <Download /><span><b>{f.os === 'macos' ? f.chip : f.kind}</b><small>{f.os === 'macos' ? f.kind : f.chip} · .{f.ext}</small></span><em>{size(f.size)}</em>
        </a>
      ))}
      {files.length > 2 && <button aria-expanded={more} onClick={() => setMore(!more)}><DotsThreeCircle />{more ? 'Fewer Options' : 'More Options'}<ChevronRight className="turn" size={18} /></button>}
      <button onClick={copy}>{copied ? <Check /> : <Copy />}{copied ? 'Copied' : 'Copy Checksums'}</button>
    </article>
  )
}
