import { more } from './more/index.js'

// The tool of each role, cut into five pieces: one for every line of "bring" and "nice to have".
const w = 24.2, h = 14
const cube = (x, y) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="e1" d={`M0-28L${w}-${h}L0 0L-${w}-${h}z`} /><path className="e2" d={`M-${w}-${h}L0 0V28L-${w} ${h}z`} /><path className="e3" d={`M${w}-${h}L0 0V28L${w} ${h}z`} />
  </g>
)
const box = (x, y, width, height, cls, rx = 8) => <rect className={cls} {...{ x, y, width, height, rx }} />

const pieces = {
  ...more('emblem'),
  // blocks, stacked
  'blockchain-engineer': [cube(80 - w, 104), cube(80 + w, 104), cube(80, 118), cube(80, 62), cube(80, 34)].map((c, i) => [c, [[-14, 8], [14, 8], [0, 14], [0, -12], [0, -16]][i]]),
  // a page, part by part
  'frontend-engineer': [
    [<>{box(14, 22, 132, 26, 'e2', 10)}<path className="ew" d="M27 35h.1M37 35h.1M47 35h.1" /></>, [0, -14]], [box(14, 54, 36, 84, 'e3', 10), [-14, 0]], [<>{box(56, 54, 90, 44, 'e2', 10)}<path className="ew" d="M68 70h38M68 82h22" /></>, [14, 0]],
    [box(56, 104, 42, 34, 'e1', 10), [0, 14]], [box(104, 104, 42, 34, 'e1', 10), [12, 12]],
  ],
  // a pencil
  'product-designer': [
    [<path className="e2" d="M60 50h40v50H60z" />, [0, 0]], [<path className="e1" d="M61 105h38l-11 25H72z" />, [0, 8]], [<path className="e3" d="M74 135h12l-6 14z" />, [0, 14]],
    [<path className="e1" d="M60 32h40v13H60z" />, [0, -8]], [<path className="e3" d="M60 27V21a11 11 0 0 1 11-11h18a11 11 0 0 1 11 11v6z" />, [0, -14]],
  ],
  // a shield and its tick
  'quality-engineer': [
    [<path className="e2" d="M77.500 12v62.500H26V38a8 8 0 0 1 5.500-7.600z" />, [-10, -10]], [<path className="e1" d="M82.500 12l46 18.400A8 8 0 0 1 134 38v36.500H82.500z" />, [10, -10]],
    [<path className="e1" d="M26 79.500h51.500V148C48 137 28 114 26 79.500z" />, [-10, 10]], [<path className="e2" d="M134 79.500H82.500V148C112 137 132 114 134 79.500z" />, [10, 10]],
    [<><circle className="ec" cx="80" cy="77" r="23" /><path className="et" d="M70 77.500l7 7 13.500-15" /></>, [0, 0]],
  ],
}

// Empty pieces show as outlines; "on" says which ones are in place. Without it the emblem is whole.
// The back blocks have to be painted first, so painting order can differ from the order the pieces are earned in.
const order = { 'blockchain-engineer': [3, 4, 0, 1, 2] }

export default function RoleEmblem({ slug, on }) {
  const all = pieces[slug]
  if (!all) return null
  const rows = order[slug] || all.map((_, i) => i)
  return (
    <svg className="ro-emblem" viewBox="0 0 160 160" aria-hidden="true">
      <g transform={slug === 'product-designer' ? 'rotate(40 80 80)' : undefined}>
        {on && <g className="ghost">{rows.map((i) => <g key={i}>{all[i][0]}</g>)}</g>}
        {rows.map((i) => <g key={i} className={!on || on[i] ? 'piece in' : 'piece'} style={{ '--x': `${all[i][1][0]}px`, '--y': `${all[i][1][1]}px`, '--i': i }}>{all[i][0]}</g>)}
      </g>
    </svg>
  )
}
