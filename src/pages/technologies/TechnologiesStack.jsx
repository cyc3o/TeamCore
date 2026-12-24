import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import TechIcon, { brandColor } from '../../components/TechIcon.jsx'
import { still, useSeen } from '../../components/useSeen.js'
import { techGroups } from '../../pagedata.js'

// The layers as they sit in a real product: what people touch on top, what carries it all at the bottom.
const order = ['frontend', 'mobile', 'ai', 'backend', 'web3', 'data', 'cloud']
const layers = [...techGroups].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))
const N = layers.length
// Brand colours that are too dark for the site's dark tiles come back as white; here the tiles are white.
const onWhite = (name) => {
  if (name === 'Flutter') return '#02569b'
  const c = brandColor(name)
  return !c || c === '#fff' ? '#09143c' : c
}

// Sizes for a stack that is w wide. A slab is a by b seen from a corner: a runs along its left face, b along its right.
function measure(w) {
  const small = w < 480
  const a = Math.round(w * (small ? 0.6 : 0.61)), b = w - a, k = 0.32
  const thick = small ? 39 : 45, step = thick + 3, gap = Math.round(b * (small ? 0.6 : 0.52))
  return { w, a, b, k, thick, step, gap, r: b * 0.12, face: (a + b) * k, tall: (a + b) * k + step * N + gap + 14 }
}

// A rounded rectangle lying flat, as a path on the screen.
function flat({ a, b, k, r }, down = 0) {
  const at = (x, y) => `${(x - y + b).toFixed(1)} ${(k * (x + y) + down).toFixed(1)}`
  const c = r * 0.448
  return `M${at(r, 0)}L${at(a - r, 0)}C${at(a - c, 0)} ${at(a, c)} ${at(a, r)}L${at(a, b - r)}C${at(a, b - c)} ${at(a - c, b)} ${at(a - r, b)}L${at(r, b)}C${at(c, b)} ${at(0, b - c)} ${at(0, b - r)}L${at(0, r)}C${at(0, c)} ${at(c, 0)} ${at(r, 0)}Z`
}

function Slab({ layer, size, i }) {
  const { w, a, b, k, thick, r, face } = size
  const id = `tc-side-${i}`
  const inset = r * 0.586
  const side = `M${inset} ${b * k}L${w - inset} ${a * k}V${a * k + thick}L${inset} ${b * k + thick}Z`
  const n = layer.items.length
  const cols = n === 4 ? 2 : 3
  const tile = b * 0.29, dx = a * (cols === 2 ? 0.36 : 0.285), dy = b * 0.38
  const icon = Math.min(20, (b * 0.8) / 6 * 0.6)
  return (
    <svg width={w} height={face + thick + 2} aria-hidden="true">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={a - r * 0.7} x2={a + r * 0.7}>
          <stop className="tc-left" /><stop className="tc-right" offset="1" />
        </linearGradient>
      </defs>
      <g className="tc-body">
        <path d={flat(size, thick)} fill={`url(#${id})`} /><path d={side} fill={`url(#${id})`} />
        <path className="tc-top" d={flat(size)} />
        <g className="tc-lit"><path d={flat(size, thick)} /><path d={side} /></g>
      </g>
      <text className="tc-name" transform={`matrix(1 ${k} 0 1 0 ${b * k})`} x={r + 4} y={thick / 2} dy=".35em">{layer.name}</text>
      <rect className="tc-focus" transform={`matrix(1 ${k} 0 1 0 ${b * k})`} x={r * 0.62} y="5" width={a - r * 1.3} height={thick - 10} rx="9" />
      <g className="tc-mini" transform={`matrix(1 ${-k} 0 1 ${a} ${face})`}>
        {layer.items.map((name, j) => (
          <g key={name} transform={`translate(${b - r - icon - (n - 1 - j) * icon * 1.6} ${(thick - icon) / 2})`}><TechIcon name={name} size={icon} /></g>
        ))}
      </g>
      {layer.items.map((name, j) => {
        const row = Math.floor(j / cols), inRow = Math.min(cols, n - row * cols)
        const x = a / 2 + ((j % cols) - (inRow - 1) / 2) * dx - tile / 2, y = b * 0.54 + (row - 0.5) * dy - tile / 2
        const lie = `matrix(1 ${k} -1 ${k} ${b} 0) translate(${x} ${y})`
        const plate = { width: tile, height: tile, rx: tile * 0.24, transform: lie }
        return (
          <g key={name}>
            <rect className="tc-shade" {...plate} />
            <g className="tc-tile" style={{ '--j': j }}>
              <g transform="translate(0 5)"><rect className="tc-rim" {...plate} /></g>
              <rect fill="#fff" {...plate} />
              <g transform={`${lie} translate(${tile * 0.2} ${tile * 0.2})`} style={{ color: onWhite(name) }}><TechIcon name={name} size={tile * 0.6} /></g>
            </g>
          </g>
        )
      })}
    </svg>
  )
}

export default function TechnologiesStack() {
  const [open, setOpen] = useState(0)
  const [held, setHeld] = useState(false)
  const [picked, setPicked] = useState(false)
  const [size, setSize] = useState(() => measure(640))
  const box = useRef(null)
  const stage = useRef(null)
  const built = useSeen(box, 0.15, true)
  const seen = useSeen(stage, 0.5)

  useLayoutEffect(() => {
    const el = stage.current
    const fit = () => setSize((s) => (s.w === el.clientWidth ? s : measure(el.clientWidth)))
    fit()
    const watch = new ResizeObserver(fit)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  // It leafs through its layers until someone picks one or reaches it by keyboard.
  useEffect(() => {
    if (!seen || held || picked || still()) return
    const t = setTimeout(() => setOpen((open + 1) % N), 4600)
    return () => clearTimeout(t)
  }, [seen, held, picked, open])

  // The layers above the open one lift away. With the top layer open nothing lifts, so the stack stands in the middle.
  const shift = (i) => i * size.step + 14 + (open === 0 ? size.gap / 2 : i < open ? 0 : size.gap)

  return (
    <div className={`tc-stack ${built ? 'built' : ''}`} ref={box}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)}
      onFocus={() => setPicked(true)}>
      <div className="tc-stage" ref={stage} style={{ height: size.tall }}>
        {layers.map((layer, i) => (
          <button key={layer.slug} type="button" className={`tc-slab tc-l${i} ${i === open ? 'on' : ''}`} aria-expanded={i === open} aria-controls={`tc-${layer.slug}`}
            aria-label={layer.name} style={{ zIndex: N - i, '--i': i, transform: `translateY(${shift(i)}px)` }} onClick={() => { setOpen(i); setPicked(true) }}>
            <span><Slab layer={layer} size={size} i={i} /></span>
          </button>
        ))}
      </div>
      <div className="tc-cards">
        {layers.map((layer, i) => (
          <article key={layer.slug} id={`tc-${layer.slug}`} className={`tc-card tc-l${i} ${i === open ? 'on' : ''}`}>
            <h3>{layer.name}</h3>
            <div>
              <h4>{layer.title}</h4>
              <p>{layer.text}</p>
              <ul>{layer.items.map((name) => <li key={name}><i style={{ color: onWhite(name) }}><TechIcon name={name} size={24} /></i>{name}</li>)}</ul>
              <a href={`/technologies/${layer.slug}`}>Explore {layer.name}</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
