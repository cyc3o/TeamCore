import { useEffect, useRef, useState } from 'react'
import { still, useSeen } from '../useSeen.js'
import { hasher, hex } from './sha.js'

const none = '0'.repeat(64)

// Real mining, only easier than Bitcoin's: the browser tries one number after another until the block's SHA-256 starts with four zeros.
export default function Miner() {
  const box = useRef(null), print = useRef(null), tries = useRef(null)
  const [text, setText] = useState('Hello, Ryvont')
  const [block, setBlock] = useState({ n: 1, prev: none })
  const [found, setFound] = useState(null)
  const seen = useSeen(box, 0.3)
  const job = `${block.n}|${block.prev}|${text}|`
  const done = found?.job === job

  useEffect(() => {
    if (!seen || done) return
    const hash = hasher(job), began = performance.now()
    let nonce = 0, frame = 0
    const tick = () => {
      const until = performance.now() + 3.5, all = still()
      let out
      do { out = hash(nonce++) } while (out[0] >>> 16 && (all || nonce % 64 || performance.now() < until))
      const value = hex(out)
      print.current.textContent = value.slice(4); print.current.previousSibling.textContent = value.slice(0, 4)
      tries.current.textContent = `${nonce.toLocaleString('en-US')} Tries`
      if (out[0] >>> 16) frame = requestAnimationFrame(tick)
      else setFound({ job, hash: value, nonce: nonce - 1, time: performance.now() - began })
    }
    // A short wait, so typing does not start a new hunt for every letter.
    const wait = setTimeout(tick, 260)
    return () => { clearTimeout(wait); cancelAnimationFrame(frame) }
  }, [job, seen, done])

  return (
    <div className={done ? 'lab-mine done' : 'lab-mine'} ref={box}>
      <label>Block {block.n}<input value={text} maxLength={28} spellCheck="false" autoComplete="off" aria-label="Words inside the block" onChange={(e) => setText(e.target.value)} /></label>
      <code aria-hidden="true"><b>····</b><span ref={print}>{'·'.repeat(60)}</span></code>
      <p><span ref={tries}>0 Tries</span><span>{done ? `Found In ${(found.time / 1000).toFixed(2)} s` : 'Hunting For 0000'}</span></p>
      <button disabled={!done} onClick={() => setBlock({ n: block.n + 1, prev: found.hash })}>Mine Next Block</button>
    </div>
  )
}
