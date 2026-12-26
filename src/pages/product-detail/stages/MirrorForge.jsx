import { useRef, useState } from 'react'
import { useSeen } from '../../../components/useSeen.js'
import { useLean } from '../../../components/useLean.js'
import './mirrorforge.css'

/* One window and its twin, hinged on a mirror line like the two halves of a book. The original comes apart into
   surface, layout and code; the code swings out from behind it, the layout turns over the line and so lands
   mirrored, and the parts follow one by one in new colours. Measures are in a 296 by 376 window. */
const W = 296, H = 376
const box = { sheet: [0, 0, W, H], rail: [14, 56, 50, 306], cover: [76, 56, 206, 176], track: [76, 240, 206, 50], keys: [76, 298, 206, 64] }
const parts = ['sheet', 'rail', 'cover', 'track', 'keys']

// Two-tone peaks under a diamond: an outline for the original, solid for the twin, as in the app's own mark.
const Cover = ({ twin }) => {
  const id = twin ? 'sm-sky2' : 'sm-sky1'
  return (
    <>
      <linearGradient id={id} x2=".5" y2="1"><stop stopColor="var(--k1)" /><stop offset="1" stopColor="var(--k2)" /></linearGradient>
      <rect width="206" height="176" rx="16" fill={`url(#${id})`} />
      <g transform={twin ? 'matrix(-1 0 0 1 206 0)' : undefined}>
        <rect x="116" y="20" width="48" height="48" rx="7" transform="rotate(45 140 44)" fill={twin ? '#fff' : 'none'} stroke="#fff" strokeWidth={twin ? 0 : 8} />
        <g transform="translate(0 24)"><path d="M0 120l52-54 34 36v50H16a16 16 0 0 1-16-16z" fill="var(--k4)" opacity=".55" /><path d="M52 66l34 36v50H60z" fill="var(--k4)" opacity=".4" />
        <path d="M44 152l74-72 74 72z" fill="var(--k4)" /><path d="M118 80l74 72h-62z" fill="#fff" opacity=".16" />
        <path d="M150 152l42-40 14 13v11a16 16 0 0 1-16 16z" fill="var(--k4)" opacity=".8" /></g>
      </g>
    </>
  )
}
const glyphs = [<path d="M-8 0L0-8 8 0M-6-1v8H6v-8" />, <path d="M-8 7V-7M-2 7V-7M4-6l5 13" />, <path d="M0 7C-12-1-7-8-3-7-1-6.6 0-4 0-4s1-2.6 3-3c4-1 9 6-3 14z" />, <path d="M-8-5H8M-8 1H8M-8 7H2" />]
const draw = {
  sheet: (twin) => (
    <>
      <g transform={twin ? 'translate(258 28)' : 'translate(32 28)'}><rect x="-8" y="-8" width="16" height="16" rx="3" transform="rotate(45)" fill="var(--k1)" /></g>
      <rect x={twin ? 14 : 76} y="14" width="206" height="28" rx="14" fill="var(--k3)" />
      <g transform={twin ? 'translate(200 28)' : 'translate(94 28)'} fill="none" stroke="var(--k4)" strokeWidth="2.4" strokeLinecap="round"><circle cx="-1" cy="-1" r="5" /><path d="M3 3l4 4" /></g>
    </>
  ),
  rail: () => glyphs.map((g, i) => (
    <g key={i} transform={`translate(25 ${31 + i * 60})`}>
      {i === 0 && <rect x="-17" y="-17" width="34" height="34" rx="11" fill="var(--k1)" />}
      <g fill="none" stroke={i ? 'var(--k4)' : '#fff'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{g}</g>
    </g>
  )),
  cover: (twin) => <Cover twin={twin} />,
  track: (twin) => (
    <>
      <text x={twin ? 206 : 0} y="23" textAnchor={twin ? 'end' : 'start'} fontSize="21" fontWeight="650" letterSpacing="-.5" fill="var(--k5)">{twin ? 'First Light' : 'Blue Hour'}</text>
      <rect y="36" width="206" height="6" rx="3" fill="var(--k3)" /><rect x={twin ? 82 : 0} y="36" width="124" height="6" rx="3" fill="var(--k1)" /><rect x={twin ? 74 : 116} y="31" width="16" height="16" rx="8" fill="#fff" stroke="var(--k1)" strokeWidth="4" />
    </>
  ),
  keys: () => (
    <g transform="translate(103 32)">
      <rect x="-32" y="-25" width="64" height="50" rx="18" fill="var(--k1)" /><path d="M-6-9.5v19L10 0z" fill="#fff" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      {[-1, 1].map((s) => <path key={s} transform={`translate(${s * 66} 0) scale(${s} 1)`} d="M-9-8L3 0-9 8zM8-8V8" fill="var(--k4)" stroke="var(--k4)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />)}
    </g>
  ),
}

// A leaf turns on the mirror line, so its turning point lies outside it, at the hinge.
const place = ([x, y, w, h], twin) => {
  const left = twin ? W - x - w : x
  return { left: `${(left / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%`, transformOrigin: `calc(var(--u) * ${twin ? -left - 12 : W + 12 - left}) 50%` }
}
const Part = ({ name, twin, i }) => (
  <div className={`sm-part sm-${name}`} style={{ ...place(box[name], twin), '--i': i }}>
    <svg viewBox={`0 0 ${box[name][2]} ${box[name][3]}`}>{draw[name](twin)}</svg>
  </div>
)
const Layout = ({ twin }) => (
  <div className="sm-part sm-layout" style={place(box.sheet, twin)}>
    <svg viewBox={`0 0 ${W} ${H}`}>
      <g transform={twin ? `matrix(-1 0 0 1 ${W} 0)` : undefined} fill="none" strokeWidth="2.5">
        <rect x="76" y="14" width="206" height="28" rx="14" /><rect x="24" y="20" width="16" height="16" rx="3" transform="rotate(45 32 28)" />
        <rect x="14" y="56" width="50" height="306" rx="16" />{[0, 1, 2, 3].map((n) => <rect key={n} x="24" y={72 + n * 60} width="30" height="30" rx="9" />)}
        <rect x="76" y="56" width="206" height="176" rx="16" /><path d="M81 61l196 166M277 61L81 227" strokeWidth="1.5" />
        <rect x="76" y="244" width="112" height="20" rx="6" /><path d="M76 279h206" /><rect x="147" y="305" width="64" height="50" rx="18" /><rect x="98" y="317" width="26" height="26" rx="8" /><rect x="234" y="317" width="26" height="26" rx="8" />
      </g>
    </svg>
  </div>
)
const Tag = ({ y, x = 40, name, close, prop }) => <text x={x} y={y}><tspan fill="#8fa0ff">{close ? '</' : '<'}</tspan><tspan fill="#7fe3ff">{name}</tspan>{prop && <><tspan fill="#ffd08a"> art</tspan><tspan fill="#8fa0ff">=</tspan><tspan fill="#ffa6c9">{'{sky}'}</tspan></>}<tspan fill="#8fa0ff">{close === undefined ? ' />' : '>'}</tspan></text>
const Code = () => (
  <div className="sm-part sm-code">
    <svg viewBox={`0 0 ${W} ${H}`}>
      <Tag x={20} y={74} name="Player" close={false} /><Tag y={117} name="Search" /><Tag y={160} name="Rail" /><Tag y={203} name="Cover" prop /><Tag y={246} name="Track" /><Tag y={289} name="Keys" /><Tag x={20} y={332} name="Player" close />
    </svg>
  </div>
)

export default function MirrorForge() {
  const el = useRef(null), seen = useSeen(el, 0.2)
  const [skin, setSkin] = useState(0)
  useLean(el)
  // The loop begins while the twin is folded away behind the original; that is when it changes colours.
  const next = (e) => { if (e.animationName === 'sm-fold') setSkin((n) => (n + 1) % 3) }
  return (
    <div ref={el} className={seen ? 'sm on' : 'sm'}>
      <div className="sm-world">
        <div className="sm-floor"><i className="sm-dia sm-dia1" /><i className="sm-dia sm-dia2" /></div>
        <div className="sm-half sm-left"><div className="sm-win">
          <Code /><Layout />{parts.map((p, i) => <Part key={p} name={p} i={i} />)}
        </div></div>
        <div className="sm-half sm-right"><div className={`sm-win sm-twin sm-skin${skin}`} onAnimationIteration={next}>
          <Code /><Layout twin />{parts.map((p, i) => <Part key={p} name={p} twin i={i} />)}
        </div></div>
      </div>
    </div>
  )
}
