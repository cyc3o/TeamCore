import { useEffect, useState } from 'react'
import { Box, Code, Link2, Shield } from 'lucide-react'
import { web3 } from '../data.js'

const icons = [Box, Code, Link2, Shield]
// Browsers only offer this on https and localhost; without it the tiles show their titles alone.
const crypt = globalThis.crypto?.subtle
const sha = async (text) => [...new Uint8Array(await crypt.digest('SHA-256', new TextEncoder().encode(text)))].map((b) => b.toString(16).padStart(2, '0')).join('')

// A small real chain: each block's SHA-256 covers its title and the hash before it, so typing changes all four.
export default function HashChain() {
  const [text, setText] = useState('Ryvont')
  const [hashes, setHashes] = useState([])
  useEffect(() => {
    if (!crypt) return
    let live = true
    ;(async () => {
      const out = []
      let last = text
      for (const title of web3) out.push(last = await sha(last + title))
      if (live) setHashes(out)
    })()
    return () => { live = false }
  }, [text])
  return (
    <div className="chain">
      {crypt && (
        <label>
          <span>Type anything. Every block below gets a new fingerprint.</span>
          <input value={text} maxLength={60} spellCheck="false" autoComplete="off" onChange={(e) => setText(e.target.value)} />
        </label>
      )}
      <ol>
        {web3.map((title, i) => {
          const Icon = icons[i]
          return (
            <li key={title} style={{ '--i': i }}>
              {(i > 0 || crypt) && <s key={`s${hashes[i]}`} aria-hidden="true" />}
              <i><Icon size={22} /></i>
              <b>{title}</b>
              {hashes[i] && <code key={hashes[i]} title={`SHA-256: ${hashes[i]}`}>{hashes[i].slice(0, 12).match(/..../g).join(' ')}</code>}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
