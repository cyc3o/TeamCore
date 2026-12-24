// One drawing per role that acts out its craft. Each rests on its finished picture and loops while on screen.

// The designer's line: a tangle that calms down into one straight answer.
const tangle = `M${Array.from({ length: 121 }, (_, k) => {
  const t = k / 120, loose = (1 - t) ** 1.25, turn = t * 27
  return `${(38 + t * 112 + 30 * loose * Math.cos(turn * .83)).toFixed(1)} ${(100 + 66 * loose * Math.sin(turn)).toFixed(1)}`
}).join('L')}`

// The frontend tiles: three across on a wide screen, two across on a narrow one.
const tiles = [0, 1, 2, 3, 4, 5].map((k) => {
  const x = 28 + (k % 3) * 64, y = 62 + Math.floor(k / 3) * 44
  return { x, y, '--dx': `${60 + (k % 2) * 64 - x}px`, '--dy': `${54 + Math.floor(k / 2) * 44 - y}px` }
})

// Each drawing is cropped to what it fills.
const views = { 'blockchain-engineer': '40 0 180 194', 'frontend-engineer': '8 4 224 192', 'product-designer': '4 16 230 168', 'quality-engineer': '24 6 192 182' }

const crafts = {
  // Every line of the contract is read, then it is signed, then it locks.
  'blockchain-engineer': <>
    <rect className="ca-white" x="62" y="8" width="112" height="168" rx="14" />
    <rect className="ca-read" x="72" y="21" width="92" height="20" rx="7" />
    {[[72, 0], [56, 1], [66, 2]].map(([w, k]) => <rect key={k} className="ca-soft" x="80" y={27 + k * 24} width={w} height="8" rx="4" />)}
    <path className="ca-line ca-faint" d="M80 148h62" />
    <path className="ca-line ca-sign" pathLength="1" d="M82 138c8-24 17-26 14-9s7 9 12-3 9-3 9 4 9 4 21-4" />
    <g className="ca-lock"><circle className="ca-deep" cx="172" cy="158" r="28" />
      <path className="ca-shackle" d="M164 156v-6a8 8 0 0 1 16 0v6" /><rect className="ca-white" x="159" y="155" width="26" height="19" rx="5" /></g>
  </>,
  // One interface, wide and narrow: the frame closes in and the tiles find new places.
  'frontend-engineer': <>
    <g className="ca-left"><rect className="ca-white" x="16" y="12" width="126" height="176" rx="16" /></g>
    <g className="ca-right"><rect className="ca-white" x="98" y="12" width="126" height="176" rx="16" /></g>
    <g className="ca-left"><rect className="ca-deep" x="28" y="30" width="58" height="9" rx="4.5" /></g>
    <g className="ca-right"><rect className="ca-soft" x="190" y="30" width="22" height="9" rx="4.5" /></g>
    <rect className="ca-soft ca-foot" x="28" y="150" width="184" height="24" rx="8" />
    {tiles.map(({ x, y, ...move }, k) => <rect key={k} className={`ca-tile ${k % 4 === 0 ? 'ca-main' : 'ca-soft'}`} x={x} y={y} width="56" height="36" rx="9" style={{ ...move, '--k': k }} />)}
  </>,
  // A messy problem is drawn out until it becomes a clear screen.
  'product-designer': <>
    <path className="ca-line ca-tangle" pathLength="1" d={tangle} />
    <g className="ca-screen"><rect className="ca-white" x="156" y="42" width="72" height="116" rx="14" />
      <rect className="ca-main" x="166" y="52" width="52" height="38" rx="7" /><rect className="ca-soft" x="166" y="99" width="52" height="7" rx="3.5" /><rect className="ca-soft" x="166" y="112" width="34" height="7" rx="3.5" /><rect className="ca-deep" x="166" y="131" width="52" height="17" rx="7" /></g>
    <path className="ca-pen" d="M0 0l5-15 13-13 10 10-13 13z" style={{ offsetPath: `path("${tangle}")` }} />
  </>,
  // Checks pass one by one; the one that fails is looked into and then holds.
  'quality-engineer': <>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => {
      const x = 36 + (k % 3) * 58, y = 16 + Math.floor(k / 3) * 58
      return (
        <g key={k} style={{ '--k': k }}>
          <rect className="ca-white ca-check" x={x} y={y} width="52" height="52" rx="14" />
          <path className={`ca-line ca-tick ${k === 4 ? 'ca-late' : ''}`} pathLength="1" d={`M${x + 16} ${y + 27}l7.5 7.5 13.5-16`} />
          {k === 4 && <g className="ca-bug"><rect x={x} y={y} width="52" height="52" rx="14" /><path d={`M${x + 18} ${y + 18}l16 16m0-16l-16 16`} /></g>}
        </g>
      )
    })}
  </>,
}

export default function CareersCraft({ slug }) {
  return <svg viewBox={views[slug]} aria-hidden="true">{crafts[slug]}</svg>
}
