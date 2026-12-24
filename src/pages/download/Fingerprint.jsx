import { useEffect, useRef, useState } from 'react'
import { FileText } from '../../icons.js'
import { Eyebrow } from '../../components/ui.jsx'
import { useSeen } from '../../components/useSeen.js'
import CopyButton from './CopyButton.jsx'
import { every, mb } from './files.js'

const commands = {
  windows: (n) => `certutil -hashfile "${n}" SHA256`,
  macos: (n) => `shasum -a 256 "${n}"`,
  linux: (n) => `sha256sum "${n}"`,
}
const biggest = Math.max(...every.map((f) => f.size))
// Browsers rename a second copy to "name (1).zip".
const plain = (n) => n.replace(/ ?\(\d+\)(?=\.)/, '').toLowerCase()

async function check(file) {
  const named = every.find((f) => f.name.toLowerCase() === plain(file.name))
  // Far too big to be one of ours: do not read it into memory.
  if (file.size > biggest * 2) return { state: 'unknown' }
  const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer())
  const sum = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
  const match = every.find((f) => f.sha256 === sum)
  return match ? { state: 'match', file: match, sum } : named ? { state: 'differs', file: named, sum } : { state: 'unknown' }
}

const verdicts = {
  idle: ['Published Checksum', 'This is what the file should give.'],
  reading: ['Reading Your File', 'Large files take a moment.'],
  match: ['It Matches', 'Your copy is the file we published.'],
  differs: ['It Does Not Match', 'Do not open it. Download it again.'],
  unknown: ['Not A File From This Page', 'Its checksum is not on our list.'],
  error: ['Could Not Read It Here', 'Use the command for your system instead.'],
}

// The 64 characters of a real checksum as an 8 by 8 plate. A dropped file is hashed in the browser and compared.
export default function Fingerprint({ file }) {
  const plate = useRef(null), run = useRef(0)
  const seen = useSeen(plate, 0.3, true)
  const [over, setOver] = useState(false)
  const [result, setResult] = useState({ state: 'idle' })
  useEffect(() => { run.current++; setResult({ state: 'idle' }) }, [file])
  useEffect(() => () => { run.current++ }, [])

  const take = async (dropped) => {
    if (!dropped) return
    const mine = ++run.current
    setResult({ state: 'reading' })
    const next = await check(dropped).catch(() => ({ state: 'error' }))
    if (mine === run.current) setResult(next)
  }
  const shown = result.file || file, sum = result.sum || shown.sha256
  const [title, text] = verdicts[result.state]
  const command = commands[shown.os](shown.name)
  return (
    <div className="dw-check">
      <div className="dw-words">
        <Eyebrow>CHECKSUMS</Eyebrow>
        <h2>Make Sure It Is The Real File.</h2>
        <p>Every file on this page has its own <span>SHA-256</span> checksum. Drop your download here and your browser works out its checksum and compares the two. The file never leaves your computer.</p>
        <label className={`dw-drop ${over ? 'over' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]) }}>
          <input type="file" onChange={(e) => { take(e.target.files[0]); e.target.value = '' }} />
          <span className="dw-paper"><FileText size={26} /></span>
          <span><b>Drop Your File Here</b><small>Or Choose It From Your Computer</small></span>
        </label>
      </div>
      <div className={`dw-plate is-${result.state} ${seen ? 'in' : ''}`} ref={plate}>
        <div className="dw-verdict" role="status"><b>{title}</b><span>{text}</span></div>
        <div className="dw-cells" role="img" aria-label={`SHA-256 checksum ${sum}`} key={sum + result.state}>
          {[...sum].map((c, i) => <i key={i} className={c === shown.sha256[i] ? '' : 'off'} style={{ '--i': (i >> 3) + (i % 8) }}>{c}</i>)}
        </div>
        <p className="dw-which"><b>{shown.name}</b><span>{mb(shown.size)}</span></p>
        <CopyButton text={shown.sha256}>Copy Checksum</CopyButton>
        <CopyButton text={command}>Copy {{ windows: 'Windows', macos: 'macOS', linux: 'Linux' }[shown.os]} Command</CopyButton>
        <code>{command}</code>
      </div>
    </div>
  )
}
