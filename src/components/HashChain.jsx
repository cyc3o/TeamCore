import { useEffect, useRef, useState } from 'react'
import { Box, Code, Link2, Shield } from '../icons.js'
import { web3 } from '../data.js'
import { still, useSeen } from './useSeen.js'

// Icon and one honest line for each Web3 capability, in the same order as web3.
const meta = [
  [Box, 'dApps and on-chain products designed end to end, from first idea to mainnet.'],
  [Code, 'Audited, gas-aware smart contracts, written and tested to hold real value safely.'],
  [Link2, 'Wallets, protocols and chains wired together so your product just works.'],
  [Shield, 'Threat modelling and reviews built into every step, not bolted on at the end.'],
]
// Browsers only offer SubtleCrypto on https and localhost; without it we simply skip the fingerprints.
const crypt = globalThis.crypto?.subtle
const sha = async (text) => [...new Uint8Array(await crypt.digest('SHA-256', new TextEncoder().encode(text)))].map((b) => b.toString(16).padStart(2, '0')).join('')
// Every block's fingerprint covers the one before it, so changing one block changes all that follow.
async function prints(changed = -1) {
  const out = []
  let last = 'ryvont'
  for (const [i, title] of web3.entries()) out.push(last = await sha(last + title + (i === changed ? ' (changed)' : '')))
  return out
}
const short = (h) => h.slice(0, 12).match(/..../g).join(' ')

// A fingerprint that spins through characters before it lands on its new value.
function Print({ value, wait }) {
  const out = useRef(null), was = useRef(value)
  useEffect(() => {
    if (was.current === value) return
    was.current = value
    const next = short(value)
    if (still()) { out.current.textContent = next; return }
    let n = -Math.round(wait / 40)
    const spin = setInterval(() => {
      if (!out.current) return clearInterval(spin) // the page was left mid-spin
      if (++n < 0) return
      out.current.textContent = [...next].map((c, i) => (c === ' ' || i < n - 5 ? c : (Math.random() * 16 | 0).toString(16))).join('')
      if (n - 5 >= next.length) clearInterval(spin)
    }, 40)
    return () => { clearInterval(spin); if (out.current) out.current.textContent = next }
  }, [value, wait])
  const [first] = useState(() => short(value))
  return <code ref={out} title={`SHA-256: ${value}`}>{first}</code>
}

// The four capabilities as a real chain of blocks. Touch one and it is altered: the chain snaps there, then mends.
export default function HashChain() {
  const box = useRef(null), stage = useRef(null), scene = useRef(null), touched = useRef(false)
  const seen = useSeen(box, 0.3, true)
  const [hashes, setHashes] = useState([])
  const [cut, setCut] = useState(-1)

  useEffect(() => {
    if (!crypt) return
    let live = true
    prints(cut).then((h) => live && setHashes(h))
    return () => { live = false }
  }, [cut])

  // The 3D part is fetched just before the section scrolls in.
  useEffect(() => {
    let live = true
    const near = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return
      near.disconnect()
      const host = stage.current, blocks = [...box.current.querySelectorAll('.chain-block')]
      // If the graphics card is taken away, the chain comes straight back drawn by the processor (graphics.js).
      const start = (soft) => import('./chainScene.js').then(({ default: make }) => live && make(host, blocks, { quiet: still(), soft, lost: () => { scene.current?.stop(); scene.current = null; if (live) start(true) } })).then((made) => {
        if (!made) return
        if (live) scene.current = made
        else made.stop()
      }).catch(() => { /* the icons stay */ })
      start()
    }, { rootMargin: '900px' })
    near.observe(box.current)
    return () => { live = false; near.disconnect(); scene.current?.stop(); scene.current = null }
  }, [])

  useEffect(() => {
    scene.current?.cut(cut)
    if (cut < 0) return
    const mend = setTimeout(() => setCut(-1), 4200)
    return () => clearTimeout(mend)
  }, [cut])

  // Shown once by itself, so nobody has to guess that the blocks can be touched.
  useEffect(() => {
    if (!seen || still()) return
    const show = setTimeout(() => { if (!touched.current) setCut(1) }, 3200)
    return () => clearTimeout(show)
  }, [seen])

  const say = cut < 0 ? 'Each block carries the fingerprint of the one before it. Tap a block to tamper with it.'
    : cut === web3.length - 1 ? `Block ${cut + 1} was changed, so its fingerprint no longer matches.`
      : `Block ${cut + 1} was changed, so every fingerprint after it changed too. Mending the chain…`
  return (
    <div className={`chain${seen ? ' seen' : ''}${cut < 0 ? '' : ' cut'}`} ref={box}>
      <div className="chain-stage" ref={stage} aria-hidden="true" />
      <ol>
        {web3.map((title, i) => {
          const [Icon, text] = meta[i]
          return (
            <li key={title} className={cut >= 0 && i >= cut ? 'bad' : ''} style={{ '--i': i, '--late': cut >= 0 ? i - cut : 0 }} onPointerEnter={(e) => e.pointerType === 'mouse' && scene.current?.point(i)} onPointerLeave={() => scene.current?.point(-1)}>
              <button className="chain-block" aria-label={`Tamper with block ${i + 1}, ${title}`} onClick={() => { touched.current = true; setCut(cut === i ? -1 : i) }} onFocus={() => scene.current?.point(i)} onBlur={() => scene.current?.point(-1)}><i><Icon size={34} /></i></button>
              <div>
                <b>{title}</b>
                <p>{text}</p>
                {hashes[i] && <Print value={hashes[i]} wait={cut >= 0 ? Math.max(0, i - cut) * 160 : 0} />}
              </div>
            </li>
          )
        })}
      </ol>
      <p className="chain-note" aria-live="polite"><Link2 size={15} /> <span key={say}>{say}</span></p>
    </div>
  )
}
