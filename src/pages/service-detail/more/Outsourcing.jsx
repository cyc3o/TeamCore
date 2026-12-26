import { CursorClick, FolderUser, HandArrowDown, IdentificationCard, Wrench } from '@phosphor-icons/react'
import { Box, Go, Icon, Person, Rows, Tick } from '../sceneKit.jsx'
import { R } from '../figureKit.jsx'

const Pointer = ({ x, y }) => <path className="sd-a" stroke="#fff" strokeWidth="2.500" strokeLinejoin="round" d={`M${x} ${y}l0 25 6.500-5.500 5 10.500 6.500-3-5-10.500 8.500-1z`} />
// One storey of the build, a square seen from above its corner. Its thickness is c, its top t; what lies on it is drawn flat, 100 by 100.
const Storey = ({ y, c, t, children }) => (
  <>
    <path className={`sd-${c}`} d={`M76 ${y}L160 ${y + 42}L244 ${y}V${y + 14}L160 ${y + 56}L76 ${y + 14}Z`} /><path className="sd-shade" d={`M160 ${y + 42}L244 ${y}V${y + 14}L160 ${y + 56}Z`} /><path className={`sd-${t}`} d={`M160 ${y - 42}L244 ${y}L160 ${y + 42}L76 ${y}Z`} />
    <g transform={`matrix(.84 .42 -.84 .42 160 ${y - 42})`}>{children}</g>
  </>
)

// The drawings that only this service uses. scenes: one per capability; figures: beside words of the opening line; icons: one per advantage.
export const scenes = {
  // The lines of the brief leave the page and lie down in order; under them, the time it all takes.
  'o-scope': <>
    {[150, 186, 222, 258].map((x) => <Box key={x} at={[x, 24, 2, 104, 1]} c="c" />)}
    <Go k="slide" x={-16}><Box at={[34, 22, 84, 132, 12]} c="w" /><Box at={[46, 36, 34, 7, 3.5]} />{[58, 86, 114].map((y, i) => <g key={y}><Box at={[46, y, 60, 6, 3]} c="c" /><Box at={[46, y + 11, [44, 52, 36][i], 6, 3]} c="c" /></g>)}</Go>
    {[[150, 30, 58, 58], [186, 62, 72, 86], [240, 94, 46, 114]].map(([x, y, w, from], i) => <Go key={x} k="trip" d={0.4 + i * 0.3} x={46 - x} y={from - y - 5}><Box at={[x, y, w, 24, 8]} c={i === 1 ? 'a' : 'b'} /><Box at={[x + 10, y + 9, w - 28, 6, 3]} c={i === 1 ? 'k' : 'w'} /></Go>)}
    <Go k="growx" d={1.5}><Box at={[150, 144, 136, 6, 3]} /></Go><Go k="pop" d={1.9}><Box at={[148, 137, 5, 20, 2.5]} /><Box at={[284, 137, 5, 20, 2.5]} /></Go>
  </>,
  // Still only a drawing, but a press on its button already leads to the next screen.
  'o-prototype': <>
    <Box at={[40, 26, 108, 124, 14]} c="w" /><rect className="sd-dash" x="52" y="38" width="84" height="46" rx="8" /><path className="sd-dash" d="M52 98h84M52 110h52" /><Go k="press" d={0.75}><Box at={[52, 120, 58, 20, 8]} /></Go>
    <Go k="fade" d={0.95}><path className="sd-line sd-draw" pathLength="1" strokeDasharray="1 2" style={{ '--d': '.95s' }} d="M112 130h36q14 0 14-14V102q0-14 14-14" /></Go>
    <Go k="slide" d={1.3} x={-30}><Box at={[178, 26, 108, 124, 14]} c="w" /><rect className="sd-dash" x="190" y="38" width="38" height="38" rx="8" /><path className="sd-dash" d="M238 48h36M238 62h24M190 92h84M190 106h84" /><Box at={[190, 120, 84, 20, 8]} c="b" /></Go>
    <Go k="trip" d={0.1} x={44} y={-58}><Pointer x={88} y={128} /></Go>
  </>,
  // Data, server and screens settle on one another: one building, one place.
  'o-build': <>
    <ellipse className="sd-shade" cx="160" cy="140" rx="112" ry="30" />
    <Go k="slide" y={-26}><Storey y={118} c="b" t="c">{[14, 40, 66].map((x) => <Box key={x} at={[x, 14, 20, 72, 7]} c="b" />)}</Storey></Go>
    <Go k="slide" d={0.35} y={-36}><Storey y={90} c="a" t="b">{[16, 58].map((y) => <Box key={y} at={[14, y, 72, 26, 7]} />)}</Storey></Go>
    <Go k="slide" d={0.7} y={-46}><Storey y={60} c="c" t="w"><rect x="10" y="10" width="80" height="18" rx="6" className="sd-a" /><rect x="10" y="36" width="36" height="54" rx="6" className="sd-c" /><rect x="54" y="36" width="36" height="23" rx="6" className="sd-b" /><rect x="54" y="67" width="36" height="23" rx="6" className="sd-b" /></Storey></Go>
  </>,
  // Four parts, each checked alone. Then they close up, and the whole is checked once more.
  'o-test': <>
    {[[92, 24, 74, 58, -30, -8], [170, 24, 58, 40, 30, -8], [92, 86, 74, 64, -30, 8], [170, 68, 58, 82, 30, 8]].map(([x, y, w, h, dx, dy], i) => (
      <Go key={i} k="trip" d={1.4} x={dx} y={dy}><Box at={[x, y, w, h, 11]} c={i === 2 ? 'b' : 'w'} /><Rows x={x + 11} y={y + 13} w={[[34, 24], [22], [34, 24], [28, 20]][i]} gap={12} c={i === 2 ? 'w' : 'c'} /><Tick x={x + w - 14} y={y + h - 14} d={0.15 + i * 0.28} r={8} c={i === 2 ? 'a' : 'b'} /></Go>
    ))}
    <Go k="fade" d={2.05}><path className="sd-ring sd-draw" pathLength="1" strokeDasharray="1 2" style={{ '--d': '2.1s' }} d="M100 15h120a17 17 0 0 1 17 17v110a17 17 0 0 1-17 17H100a17 17 0 0 1-17-17V32a17 17 0 0 1 17-17z" /></Go><Tick x={237} y={22} d={2.8} r={15} />
  </>,
  // The data moves over, the switch is thrown, and the screen lights up.
  'o-launch': <>
    <Box at={[78, 60, 160, 6, 3]} c="c" />{[0, 1, 2].map((i) => <Go key={i} k="pass" d={0.1 + i * 0.25} x={72}><Box at={[82, 55, 16, 16, 5]} /></Go>)}
    {[72, 53, 34].map((y, i) => <g key={y}><ellipse className="sd-b" cx="60" cy={y + 8} rx="29" ry="11" /><ellipse className="sd-w" cx="60" cy={y + 4} rx="29" ry="11" /></g>)}
    <Box at={[132, 22, 56, 84, 13]} />{[34, 58, 82].map((y, i) => <g key={y}><Box at={[142, y, 24, 6, 3]} c="k" /><Go k="pop" d={0.5 + i * 0.25}><Box at={[172, y - 1, 8, 8, 4]} c="k" /></Go></g>)}
    <Box at={[222, 28, 72, 68, 11]} c="c" /><Go k="fade" d={1.75}><Box at={[222, 28, 72, 68, 11]} c="w" /><Box at={[231, 37, 54, 16, 5]} /><Box at={[231, 59, 24, 28, 5]} c="b" /><Box at={[261, 59, 24, 28, 5]} c="b" /></Go>
    <Box at={[122, 120, 76, 40, 20]} c="c" /><Go k="fade" d={1.45}><Box at={[122, 120, 76, 40, 20]} /></Go><Go k="trip" d={1.1} x={-36}><circle cx="178" cy="140" r="16" className="sd-k" /></Go>
  </>,
  // One tile is taken out and a better one put in, and nobody below has to stop.
  'o-support': <>
    <Box at={[54, 18, 212, 92, 15]} c="w" /><Box at={[66, 29, 52, 7, 3.5]} c="b" />
    {[66, 198].map((x) => <g key={x}><Box at={[x, 46, 56, 52, 10]} c="c" /><Box at={[x + 10, 58, 30, 6, 3]} c="w" /><Box at={[x + 10, 70, 20, 6, 3]} c="w" /></g>)}
    <rect className="sd-dash" x="132" y="46" width="56" height="52" rx="10" /><Go k="gone" d={0.6}><Box at={[132, 46, 56, 52, 10]} c="c" /><path className="sd-line" d="M150 62l20 20m0-20l-20 20" /></Go>
    <Go k="slide" d={1.1} y={-34}><Box at={[132, 46, 56, 52, 10]} /><Rows x={142} y={58} w={[34, 22]} gap={12} d={1.7} c="k" /></Go>
    <Go k="swing" d={0.1}><circle cx="188" cy="46" r="19" className="sd-w" /><Icon of={Wrench} x={176} y={34} /></Go>
    {[88, 136, 184, 232].map((x, i) => <Go key={x} k="slide" d={i * 0.1} y={12}><Person x={x} y={144} c={i === 1 ? 'a' : 'b'} s={1.05} /></Go>)}
  </>,
}

// The brief drops into the slot; the finished screen comes back out of it.
export const figures = {
  handover: {
    'Brief\u00a0In.': <><g className="sd-m sd-m-vo-in"><R at={[32, -4, 48, 46, 7]} /><R at={[40, 6, 26, 5, 2.5]} f={3} /><R at={[40, 16, 32, 5, 2.5]} f={3} /><R at={[40, 26, 20, 5, 2.5]} f={3} /></g><R at={[14, 36, 84, 40, 11]} f={1} /></>,
    'Out.': <><g className="sd-m sd-m-vo-out"><R at={[26, 4, 60, 53, 8]} /><R at={[33, 23, 46, 9, 3.5]} f={1} /><R at={[33, 37, 20, 13, 3.5]} f={3} /><R at={[59, 37, 20, 13, 3.5]} f={3} /></g><R at={[14, -12, 84, 28, 9]} f={1} /></>,
  },
}
export const icons = { 'o-contact': IdentificationCard, 'o-open': CursorClick, 'o-own': FolderUser, 'o-back': HandArrowDown }
