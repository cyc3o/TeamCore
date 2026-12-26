// The parts the responsibility drawings are made of.
export const at = (d, x = 0, y = 0, more) => ({ '--d': `${d}s`, '--x': `${x}px`, '--y': `${y}px`, ...more })

export const Tick = ({ x, y, d = 0, r = 10 }) => (
  <g transform={`translate(${x} ${y})`}><g className="ro-pop" style={at(d)}><circle className="c" r={r} /><path className="ln w" d="M-4 .3l2.800 2.900 5.400-6" /></g></g>
)
export const Cursor = ({ x, y, d, from, press = d + 0.9 }) => (
  <g transform={`translate(${x} ${y})`}><g className="ro-move" style={at(d, ...from)}><path className="ro-press cursor" style={at(press)} d="M0 0l6 18 4-7.500 7.500-4z" /></g></g>
)
export const Lines = ({ x, y, w, gap = 12, h = 6, cls = 's' }) => w.map((width, i) => <rect key={i} className={cls} x={x} y={y + i * gap} width={width} height={h} rx={h / 2} />)
