import TechIcon, { brandColor } from '../../components/TechIcon.jsx'

// Brand colours on white: the ones that come back white for dark tiles are inked instead.
export const tint = (name) => { const c = brandColor(name); return name === 'Flutter' ? '#02569b' : !c || c === '#fff' ? '#09143c' : c }

// The parts the drawings are made of. Every x and y is the middle of the part, on a 600 by 540 sheet.
export const Box = ({ x = 0, y = 0, w, h, r = 10, c = 'w', ...rest }) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={r} className={`td-c-${c}`} {...rest} />
export const Ico = ({ as: Icon, x = 0, y = 0, s = 36, c = 'a' }) => <Icon x={x - s / 2} y={y - s / 2} size={s} className={`td-i-${c}`} />
export const Logo = ({ name, x = 0, y = 0, s = 42 }) => <g transform={`translate(${x - s / 2} ${y - s / 2})`} style={{ color: tint(name) }}><TechIcon name={name} size={s} /></g>
export const Tile = ({ x = 0, y = 0, s = 84, icon, logo, c = 'w', ic = 'a' }) => (
  <g><Box x={x} y={y} w={s} h={s} r={s * 0.27} c={c} />{icon && <Ico as={icon} x={x} y={y} s={s * 0.5} c={ic} />}{logo && <Logo name={logo} x={x} y={y} s={s * 0.52} />}</g>
)
export const Wire = ({ d, c = '' }) => <path className={`td-wire ${c}`} d={d} />
export const Tick = ({ x = 0, y = 0, s = 1, c = 'ok' }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle className={`td-c-${c}`} r="14" /><path className="td-mark" d="M-6 .5l4 4.200 8-9" /></g>
// Lines of writing, left edge at x. ws are their lengths.
export const Lines = ({ x, y, ws, gap = 22, h = 9, c = 's' }) => ws.map((w, k) => <Box key={k} x={x + w / 2} y={y + k * gap} w={w} h={h} r={h / 2} c={Array.isArray(c) ? c[k] : c} />)
export const Win = ({ x = 0, y = 0, w, h }) => (
  <g><Box x={x} y={y} w={w} h={h} r={24} /><Box x={x} y={y - h / 2 + 24} w={w * 0.5} h={16} r={8} c="s" /><Box x={x - w / 2 + 34} y={y - h / 2 + 24} w={28} h={8} r={4} c="m" /></g>
)

// Stays in the drawing and springs to a new place when the topic changes: [x, y, scale, opacity, turn].
export const At = ({ to: [x, y, s = 1, o = 1, r = 0], children }) => <g className="td-at" style={{ transform: `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`, opacity: o }}>{children}</g>
// Belongs to one topic only.
export const Only = ({ show, children }) => <g className={show ? 'td-only on' : 'td-only'}>{children}</g>
// Something that happens once a topic opens: pop, put (arrives from x, y), grow, rise; or keeps going: go, press.
export const Act = ({ k, i = 0, x = 0, y = 0, r = 0, f = 0, children }) => <g className={`td-act td-${k}`} style={{ '--i': i, '--x': `${x}px`, '--y': `${y}px`, '--r': `${r}deg`, '--f': f }}>{children}</g>
// A parcel on its way from x, y.
export const Go = ({ x, y, dx = 0, dy = 0, i = 0, c = 'w' }) => <Act k="go" i={i} x={dx} y={dy}><Box x={x} y={y} w={22} h={14} r={5} c={c} /></Act>
