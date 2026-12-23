import { useEffect, useRef, useState } from 'react'
import { Box, Code, Link2, Shield } from 'lucide-react'
import { web3 } from '../data.js'
import { useSeen } from './useSeen.js'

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

// The four capabilities as a linked chain: each block's SHA-256 fingerprint covers the one before it.
export default function HashChain() {
  const box = useRef(null)
  const seen = useSeen(box, 0.3, true)
  const [hashes, setHashes] = useState([])
  useEffect(() => {
    if (!crypt) return
    let live = true
    ;(async () => {
      const out = []
      let last = 'ryvont'
      for (const title of web3) out.push(last = await sha(last + title))
      if (live) setHashes(out)
    })()
    return () => { live = false }
  }, [])
  return (
    <div className={seen ? 'chain seen' : 'chain'} ref={box}>
      <p className="chain-note"><Link2 size={15} /> Each block carries the fingerprint of the one before it.</p>
      <ol>
        {web3.map((title, i) => {
          const [Icon, text] = meta[i]
          return (
            <li key={title} style={{ '--i': i }}>
              <i><Icon size={22} /></i>
              <div>
                <b>{title}</b>
                <p>{text}</p>
                {hashes[i] && <code key={hashes[i]} title={`SHA-256: ${hashes[i]}`}>{hashes[i].slice(0, 12).match(/..../g).join(' ')}</code>}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
