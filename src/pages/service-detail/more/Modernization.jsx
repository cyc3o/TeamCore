import { ArrowUUpLeft, Feather, HandPalm, Lightbulb, Lightning, Question, Scroll } from '@phosphor-icons/react'
import { Box, Go, Icon, Rows, Tick } from '../sceneKit.jsx'
import { R } from '../figureKit.jsx'
import './modernization.css'

// Something old goes away: it starts in place and moves off by x and y.
const Leave = ({ d = 0, x = 0, y = 0, children }) => <g className="sd-go vn-leave" style={{ '--d': `${d}s`, '--x': `${x}px`, '--y': `${y}px` }}>{children}</g>
// A sheet of any outline, with the same soft shade under it as a Box.
const Lifted = ({ d }) => <>{[8, 4].map((y) => <path key={y} className="sd-shade" transform={`translate(0 ${y})`} d={d} />)}<path className="sd-w" d={d} /></>
const Disc = ({ x, y, c }) => <><path className={`sd-${c}`} d={`M${x - 38} ${y}v24a38 11 0 0 0 76 0V${y}z`} /><ellipse cx={x} cy={y} rx="38" ry="11" className={`sd-${c}`} /><ellipse cx={x} cy={y} rx="38" ry="11" fill="#fff" fillOpacity=".34" /></>
const Server = ({ x, y, c = 'a' }) => <><Box at={[x, y, 30, 16, 5]} c={c} /><Box at={[x + 6, y + 6, 11, 4, 2]} c={c === 'a' ? 'k' : 'w'} /></>
const gear = Array.from({ length: 8 }, (_, i) => [[-15, 14.5], [-9, 21], [9, 21], [15, 14.5]].map(([turn, r]) => { const a = ((i * 45 + turn) * Math.PI) / 180; return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}` }).join('L')).join('L')
const Gear = ({ x, f, turn }) => <g transform={`translate(${x} 32)`}><g className={`sd-m vn-m-gear ${turn ? 'vn-m-back' : ''}`}><path className={`sd-f${f} vn-gear`} transform={turn ? 'rotate(22.5)' : undefined} d={`M${gear}Z`} /><circle r="6" className={f === 1 ? 'sd-f2' : 'sd-f1'} /></g></g>

// The drawings that only this service uses. scenes: one per capability; figures: beside words of the opening line; icons: one per advantage.
export const scenes = {
  // A lens passes over the system and stops at the part nobody dares to touch; now it is known.
  'm-map': <>
    {['M102 46h20q14 0 14 14v10', 'M102 130h20q14 0 14-14v-10', 'M218 46h-20q-14 0-14 14v10', 'M218 130h-20q-14 0-14-14v-10'].map((d, i) => <g key={d}><path className="sd-way" d={d} /><path className="sd-line sd-draw" pathLength="1" strokeDasharray="1" style={{ '--d': `${0.3 + i * 0.15}s` }} d={d} /></g>)}
    {[[40, 26], [40, 110], [218, 26], [218, 110]].map(([x, y], i) => <Go key={i} k="pop" d={i * 0.1}><Box at={[x, y, 62, 40, 12]} c="w" /><Box at={[x + 12, y + 12, 38, 6, 3]} c="b" /><Box at={[x + 12, y + 23, [24, 30, 30, 20][i], 6, 3]} c="c" /></Go>)}
    <Box at={[130, 58, 60, 60, 17]} c="c" /><rect className="sd-dash" x="130" y="58" width="60" height="60" rx="17" /><Icon of={Question} x={146} y={74} size={28} c="k" />
    <Go k="pop" d={1.7}><Box at={[130, 58, 60, 60, 17]} /><Icon of={HandPalm} x={143} y={71} size={34} c="k" /></Go>
    <g className="sd-go vn-look"><path className="vn-handle" d="M193 121l20 20" /><circle cx="160" cy="88" r="46" className="vn-lens" /></g>
  </>,
  // The signal takes the way round while one part is taken out and its successor moves in.
  'm-swap': <>
    <Box at={[24, 101, 272, 6, 3]} c="c" />
    <path className="sd-way" d="M110 84V54q0-14 14-14h72q14 0 14 14v30" /><Leave d={2.1}><path className="sd-line sd-draw" pathLength="1" strokeDasharray="1" d="M110 84V54q0-14 14-14h72q14 0 14 14v30" /></Leave>
    {[0.7, 1.15, 1.6].map((d) => <Go key={d} k="pass" d={d} x={64}><Box at={[118, 33, 20, 14, 7]} /></Go>)}
    {[36, 86, 186, 236].map((x, i) => <g key={x}><Box at={[x, 80, 48, 48, 14]} c="w" /><Go k="pop" d={0.1 + i * 0.12}><Box at={[x + 12, 92, 24, 8, 4]} c="b" /></Go><Box at={[x + 12, 107, 24, 8, 4]} c="c" /></g>)}
    <Leave d={0.7} y={56}><Box at={[136, 80, 48, 48, 14]} c="c" /><path className="sd-line vn-crack" d="M166 80l-7 14 6 9-10 12 4 13" /></Leave>
    <Go k="slide" d={1.45} y={54}><Box at={[136, 80, 48, 48, 14]} /><Box at={[148, 92, 24, 8, 4]} c="k" /><Box at={[148, 107, 24, 8, 4]} c="k" /></Go>
  </>,
  // Layer by layer the data is copied across; when both sides agree, unequal becomes equal.
  'm-data': <>
    {[106, 74, 42].map((y) => <Disc key={y} x={82} y={y} c="b" />)}
    <path className="sd-dash" d="M203 44v84a35 9 0 0 0 70 0V44a35 9 0 0 0-70 0z" />
    {[106, 74, 42].map((y, i) => <Go key={y} k="slide" d={0.2 + i * 0.5} x={-156}><Disc x={238} y={y} c="a" /></Go>)}
    <circle cx="160" cy="88" r="24" className="sd-w" /><Box at={[149, 80, 22, 5, 2.5]} c="b" /><Box at={[149, 91, 22, 5, 2.5]} c="b" /><path className="sd-line vn-crack" d="M168 74l-16 28" />
    <Go k="pop" d={1.9}><circle cx="160" cy="88" r="25" className="sd-a" /><Box at={[149, 80, 22, 5, 2.5]} c="k" /><Box at={[149, 91, 22, 5, 2.5]} c="k" /></Go>
  </>,
  // The machine leaves its back room for the cloud, and there it is joined by as many as are needed.
  'm-cloud': <>
    <Lifted d="M30 84q0-4 3-6l37-29q4-3 8 0l37 29q3 2 3 6v60q0 8-8 8H38q-8 0-8-8z" /><rect className="sd-dash" x="59" y="118" width="30" height="16" rx="5" /><Box at={[50, 138, 48, 5, 2.5]} c="c" /><Box at={[62, 82, 24, 16, 5]} c="c" />
    <Go k="pop" d={0.1}><Lifted d="M160 142a32 32 0 0 1-5-63.600A50 50 0 0 1 246 52a40 40 0 0 1 14 90z" /></Go>
    <Go k="trip" d={0.6} x={-108} y={0}><Server x={167} y={118} /></Go>
    {[[203, 118], [203, 97], [239, 118], [239, 97], [239, 76]].map(([x, y], i) => <Go key={i} k="pop" d={1.45 + i * 0.16}><Server x={x} y={y} c={i > 1 ? 'a' : 'b'} /></Go>)}
  </>,
  // The old screen is lifted off, a new one is set down; the machine underneath stays the same.
  'm-face': <>
    <Box at={[84, 124, 152, 34, 9]} c="b" /><Box at={[98, 137, 46, 8, 4]} c="w" />{[172, 182, 192].map((x) => <Box key={x} at={[x, 134, 4, 14, 2]} c="w" />)}<Box at={[210, 136, 10, 10, 5]} />
    <Leave d={0.3} y={-70}><Box at={[106, 30, 108, 86, 13]} c="c" /><Box at={[118, 41, 84, 58, 11]} c="b" />{[52, 64, 76].map((y, i) => <Box key={y} at={[128, y, [48, 30, 40][i], 5, 1]} c="w" />)}<Box at={[140, 114, 40, 10, 3]} c="c" /></Leave>
    <Go k="slide" d={0.95} y={-60}><Box at={[148, 104, 24, 20, 2]} c="c" /><Box at={[72, 14, 176, 96, 12]} c="w" /></Go>
    <Go k="pop" d={1.4}><Box at={[82, 24, 40, 76, 8]} c="c" /><Box at={[91, 33, 22, 22, 8]} /><Box at={[91, 66, 22, 5, 2.5]} c="b" /><Box at={[91, 78, 16, 5, 2.5]} c="b" /></Go>
    <Rows x={134} y={30} w={[72, 48, 62]} gap={14} d={1.6} /><Go k="pop" d={1.95}><Box at={[134, 76, 56, 20, 8]} /><Box at={[148, 84, 28, 4, 2]} c="k" /></Go><Tick x={226} y={86} d={2.1} r={10} />
  </>,
  // On the shelf of libraries the worn one makes way and the gap closes; the page beside it now loads at once.
  'm-safe': <>
    <Box at={[30, 140, 154, 9, 4.500]} c="b" />
    {[[40, 78, 'w'], [58, 92, 'b'], [130, 86, 'w'], [148, 72, 'b'], [165, 90, 'w']].map(([x, h, c]) => <g key={x}><Box at={[x, 140 - h, 15, h, 4]} c={c} /><Box at={[x + 4, 152 - h, 7, 5, 2]} c={c === 'w' ? 'b' : 'w'} /></g>)}
    <Leave d={0.4} y={-60}><g transform="rotate(16 100 140)"><Box at={[84, 66, 18, 74, 4]} c="c" /><Box at={[88, 78, 10, 5, 2]} c="b" /></g></Leave>
    {[[76, 82], [94, 94], [112, 82]].map(([x, h], i) => <Go key={x} k="slide" d={1 + i * 0.16} y={-56}><Box at={[x, 140 - h, 16, h, 4]} /><Box at={[x + 4, 152 - h, 8, 5, 2]} c="k" /></Go>)}
    <Box at={[204, 34, 86, 114, 14]} c="w" /><Box at={[216, 46, 62, 48, 10]} c="c" /><Go k="pop" d={1.75}><Box at={[216, 46, 62, 48, 10]} /><Icon of={Lightning} x={231} y={54} size={32} c="k" /></Go>
    <Box at={[216, 106, 62, 8, 4]} c="c" /><Go k="growx" d={1.45}><Box at={[216, 106, 62, 8, 4]} /></Go><Box at={[216, 124, 40, 8, 4]} c="c" />
  </>,
}
export const figures = {
  // Two wheels that keep turning; a tile pulls until what held it back lets go.
  renew: {
    'Works.': <><Gear x={37} f={1} /><Gear x={73.5} f={2} turn /></>,
    'Back.': <><path className="sd-fl sd-m vn-m-rope" d="M36 34h22" /><g className="sd-m vn-m-weight"><path className="sd-fl sd-fl-3" d="M19 24v-3a5 5 0 0 1 10 0v3" /><path className="sd-f3" d="M15 24h18l5 25a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" /></g><g className="sd-m vn-m-pull"><R at={[56, 17, 34, 34, 10]} f={1} /><path className="sd-fl sd-fl-w" d="M66 34h13m-6-6 6 6-6 6" /></g></>,
  },
}
export const icons = { 'm-on': Lightbulb, 'm-undo': ArrowUUpLeft, 'm-rules': Scroll, 'm-next': Feather }
