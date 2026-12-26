// The kit every drawing is made of. A shape is [x, y, width, height, radius] in one of the theme's colours (see .sd-scene).
// The larger sheets and blocks throw a soft shade on what lies behind them.
export const Box = ({ at: [x, y, width, height, rx = 4], c = 'a' }) => (
  <>
    {(c === 'w' || c === 'a') && width > 40 && height > 24 && [3, 7].map((far) => <rect key={far} x={x + far / 2} y={y + far} width={width - far} height={height} rx={rx} className="sd-shade" />)}
    <rect {...{ x, y, width, height, rx }} className={`sd-${c}`} />
  </>
)
export const Tick = ({ x, y, d = 0, r = 9, c = 'a' }) => (
  <Go k="pop" d={d}><circle cx={x} cy={y} r={r} className={`sd-${c}`} /><path className="sd-tick" pathLength="1" style={{ '--d': `${d + 0.15}s` }} d={`M${x - r * 0.42} ${y}l${r * 0.3} ${r * 0.33} ${r * 0.52}-${r * 0.62}`} /></Go>
)
export const Person = ({ x, y, c = 'b', s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} className={`sd-${c}`}><circle cy="-9" r="8" /><path d="M-14 15a14 13 0 0 1 28 0z" strokeLinejoin="round" /></g>
// One movement: k names it, d is when it starts, x and y are where it comes from (or, for 'pass', how far it travels).
export const Go = ({ k, d = 0, x = 0, y = 0, children }) => <g className={`sd-go sd-${k}`} style={{ '--d': `${d}s`, '--x': `${x}px`, '--y': `${y}px` }}>{children}</g>
export const Rows = ({ x, y, w, gap = 14, h = 6, d = 0, c = 'b' }) => w.map((width, i) => <Go key={i} k="growx" d={d + i * 0.14}><Box at={[x, y + i * gap, width, h, h / 2]} c={c} /></Go>)
export const Icon = ({ of: Of, x, y, size = 24, c = 'a' }) => <Of x={x} y={y} width={size} height={size} className={`sd-${c}`} />
export const Phone = ({ x, y, w = 60, h = 124, children }) => <><Box at={[x, y, w, h, 13]} c="b" /><Box at={[x + 4, y + 4, w - 8, h - 8, 9.5]} c="w" />{children}</>
