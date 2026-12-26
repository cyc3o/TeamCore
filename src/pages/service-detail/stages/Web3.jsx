import { useRef } from 'react'
import { useSeen } from '../../../components/useSeen.js'
import { useLean } from '../../../components/useLean.js'
import { edge } from './Custom.jsx'
import './web3.css'

/* A block of the chain is a real solid, cut like a gem: a box with every edge and corner bevelled, turned to the eye
   and shaded by the light that falls on each facet. x runs along the chain, y toward the eye, z up. */
const [sa, ca, sb, cb] = [Math.sin(0.38), Math.cos(0.38), Math.sin(0.42), Math.cos(0.42)]
const flat = ([x, y, z]) => [x * ca - y * sa, (x * sa + y * ca) * sb - z * cb]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const eye = [sa * cb, ca * cb, sb], light = [-0.42, 0.34, 0.84]
const signs = [-1, 1], turns = [[0, 1, 2], [1, 2, 0], [2, 0, 1]]
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ')})`
const deep = [9, 84, 150], mid = [74, 184, 238], pale = [236, 250, 255]
const tone = (t) => (t < 0.5 ? mix(deep, mid, t * 2) : mix(mid, pale, t * 2 - 1))
function gem(half, c, [ox, oy, oz] = [0, 0, 0]) {
  const corner = (s, k) => half.map((h, i) => s[i] * (i === k ? h : h - c) + [ox, oy, oz][i])
  const out = [], add = (normal, points) => {
    const len = Math.hypot(...normal), n = normal.map((v) => v / len)
    out.push({ front: dot(n, eye) > 0.001, lit: Math.max(0, Math.min(1, 0.36 + dot(n, light) * 0.62)), d: `M${points.map((p) => flat(p).map((v) => v.toFixed(1)).join(' ')).join('L')}z` })
  }
  for (const [k, a, b] of turns) for (const s of signs) {
    const v = (p, q, on) => { const g = []; g[k] = s; g[a] = p; g[b] = q; return corner(g, on) }
    const n = [0, 0, 0]; n[k] = s
    add(n, [v(-1, -1, k), v(1, -1, k), v(1, 1, k), v(-1, 1, k)])
    for (const p of signs) { const e = [0, 0, 0]; e[k] = s; e[a] = p; add(e, [v(p, -1, k), v(p, 1, k), v(p, 1, a), v(p, -1, a)]) }
  }
  for (const x of signs) for (const y of signs) for (const z of signs) add([x, y, z], [0, 1, 2].map((k) => corner([x, y, z], k)))
  return out
}
// The table of a face, and the four slim facets that step up to it: the emerald cut.
const BEVEL = 11, STEP = 9
const X = 59, Y = 35, Z = 45, PITCH = 148
const cut = gem([X, Y, Z], BEVEL), link = gem([24, 9, 14], 3, [X + 12, 0, 0])
const half = [X, Y, Z]
const steps = turns.flatMap(([k, a, b]) => [[a, b], [b, a]].flatMap(([p, q]) => signs.map((s) => {
  const at = (out, along) => { const v = []; v[k] = half[k]; v[p] = s * (half[p] - BEVEL - (out ? 0 : STEP)); v[q] = along * (half[q] - BEVEL - (out ? 0 : STEP)); return flat(v).map((n) => n.toFixed(1)).join(' ') }
  const n = []; n[k] = 0.86; n[p] = s * 0.5; n[q] = 0
  return { d: `M${at(1, -1)}L${at(1, 1)}L${at(0, 1)}L${at(0, -1)}z`, lit: Math.max(0, Math.min(1, 0.36 + dot(n, light) * 0.66)) }
})))
const facets = [...cut.filter((f) => !f.front), ...cut.filter((f) => f.front)]
const face = `matrix(${ca} ${sa * sb} 0 ${cb} ${flat([0, Y, 0]).join(' ')})`
const PEN = 'M4 47C16 40 30 12 26 5S12 22 16 40s18-2 24-13-2 17 6 14 9-17 14-17-6 18 3 17 12-22 18-20-8 20 2 18 14-26 24-35-10 24-6 34 16-6 22-13 3 12 14 9 16-10 34-12'

const Block = ({ i, name = '' }) => {
  const [x, y] = flat([PITCH * i, 0, 0])
  return (
    <svg className={`vw-block ${name}`} viewBox="-90 -90 200 180" style={{ left: `calc(var(--u) * ${(x + 82 - 90).toFixed(1)})`, top: `calc(var(--u) * ${(y + 397 - 90).toFixed(1)})` }}>
      <path d={`M${[[-X, -Y], [X, -Y], [X, Y], [-X, Y]].map(([a, b]) => flat([a * 0.98, b * 0.98, -Z]).map((v, k) => v + (k ? 9 : 5)).join(' ')).join('L')}z`} fill="#0b5f9c" opacity=".22" />
      {link.filter((f) => f.front).map((f, k) => <path key={k} d={f.d} fill={mix([12, 45, 92], [150, 186, 220], f.lit)} />)}
      {facets.map((f, k) => <path key={k} d={f.d} fill={tone(f.lit)} fillOpacity={f.front ? 0.84 : 1} stroke="#fff" strokeOpacity={f.front ? 0.75 : 0.3} strokeWidth=".9" strokeLinejoin="round" />)}
      {steps.map((f, k) => <path key={k} d={f.d} fill={tone(f.lit)} stroke="#fff" strokeOpacity=".6" strokeWidth=".7" strokeLinejoin="round" />)}
      <g transform={face}>
        <path d="M-39-25H39V25H-39z" fill="url(#vw-table)" /><path d="M-39-25H2L-24 25H-39z" fill="#fff" opacity=".2" /><path d="M12-25H20L-6 25H-14z" fill="#fff" opacity=".22" />
        <path d={PEN} transform="translate(-33 -13) scale(.445 .55)" fill="none" stroke="#fff" strokeWidth="6.500" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

// Each rule of the contract, and the same rule for the person who signs. They share a colour.
const rules = [['only(buyer);', 'You Release It', '#2f7bff', '#d9e7ff'], ['require(arrived);', 'Goods Arrive First', '#e08a00', '#ffebc7'], ['payOnce(seller);', 'Paid Only Once', '#0f9384', '#cff2ec']]

export default function Web3() {
  const el = useRef(null), seen = useSeen(el, 0.2)
  useLean(el)
  return (
    <div ref={el} className={seen ? 'vw on' : 'vw'}>
      <div className="vw-world">
        <div className="vw-sheet" style={{ boxShadow: `${edge(5, 1, 0.35, '#b5d3e6')}, 0 calc(var(--u) * 30) calc(var(--u) * 50) calc(var(--u) * -20) #0b5f9c80` }}>
          <svg viewBox="0 0 340 352">
            <text x="24" y="44" className="vw-code"><tspan fill="#0f78b8">contract</tspan> Escrow {'{'}</text>
            <text x="24" y="86" className="vw-code"><tspan fill="#0f78b8">  function</tspan> release()</text>
            {rules.map(([code, , ink, tint], i) => (
              <g key={code} transform={`translate(0 ${106 + i * 52})`}>
                <rect x="40" width="264" height="42" rx="11" fill={tint} className={`vw-mark vw-r${i}`} /><rect x="40" y="0" width="6" height="42" rx="3" fill={ink} /><text x="60" y="28" className="vw-code">{code}</text>
              </g>
            ))}
            <text x="24" y="294" className="vw-code">{'}'}</text>
          </svg>
        </div>
        <div className="vw-card" style={{ boxShadow: `${edge(7, 1, 0.35, '#0f6aa3')}, calc(var(--u) * -10) calc(var(--u) * 36) calc(var(--u) * 50) calc(var(--u) * -18) #0a4c80a6` }}>
          <svg viewBox="0 0 268 316">
            <text x="24" y="44" className="vw-head">Before You Sign</text>
            {rules.map(([, words, ink], i) => (
              <g key={words} transform={`translate(24 ${66 + i * 42})`}>
                <rect width="28" height="28" rx="9" fill={ink} /><path d="M8 14.500l4.500 4.500L20.500 10" pathLength="1" className={`vw-line vw-tick vw-r${i}`} stroke="#fff" strokeWidth="3.500" /><text x="40" y="21">{words}</text>
              </g>
            ))}
            <rect x="16" y="202" width="236" height="98" rx="18" fill="#e6f5fe" /><path d="M36 276h196" stroke="#0f78b8" strokeOpacity=".4" strokeWidth="2" />
            <path d={PEN} transform="translate(38 216) scale(1.080 1.150)" pathLength="1" className="vw-line vw-pen" stroke="#0a3f78" strokeWidth="4" />
          </svg>
        </div>
        <div className="vw-seal"><svg viewBox="-40 -40 80 80">{Array.from({ length: 8 }, (_, i) => {
          const p = (r, n) => { const a = ((n + 0.5) * Math.PI) / 4; return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}` }
          return <path key={i} d={`M${p(36, i)}L${p(36, i + 1)}L${p(25, i + 1)}L${p(25, i)}z`} fill={tone([0.3, 0.2, 0.34, 0.62, 0.95, 0.85, 0.6, 0.42][i])} stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
        })}<path d="M23.100 9.600L9.600 23.100H-9.600L-23.100 9.600V-9.600L-9.600-23.100H9.600L23.100-9.600z" fill="#0f78b8" /><path d="M-10 1l7 7L11-8" className="vw-line" stroke="#fff" strokeWidth="5" /></svg></div>
      </div>
      <div className="vw-chain"><svg className="vw-defs"><linearGradient id="vw-table" x2="1" y2="1"><stop stopColor="#4db9f0" /><stop offset=".55" stopColor="#1583c6" /><stop offset="1" stopColor="#0b5a9c" /></linearGradient></svg>{[0, 1, 2, 3].map((i) => <Block key={i} i={i} name={i ? 'vw-old' : 'vw-old vw-first'} />)}<Block i={3} name="vw-new" /></div>
    </div>
  )
}
