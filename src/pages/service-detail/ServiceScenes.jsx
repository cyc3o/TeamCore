import { useId } from 'react'
import { Bell, Camera, Code, Cpu, FingerprintSimple, MapPin, Sparkle } from '@phosphor-icons/react'

// The kit every drawing is made of. A shape is [x, y, width, height, radius] in one of the theme's colours (see .sd-scene).
// The larger sheets and blocks throw a soft shade on what lies behind them.
const Box = ({ at: [x, y, width, height, rx = 4], c = 'a' }) => (
  <>
    {(c === 'w' || c === 'a') && width > 40 && height > 24 && [3, 7].map((far) => <rect key={far} x={x + far / 2} y={y + far} width={width - far} height={height} rx={rx} className="sd-shade" />)}
    <rect {...{ x, y, width, height, rx }} className={`sd-${c}`} />
  </>
)
const Tick = ({ x, y, d = 0, r = 9, c = 'a' }) => (
  <Go k="pop" d={d}><circle cx={x} cy={y} r={r} className={`sd-${c}`} /><path className="sd-tick" pathLength="1" style={{ '--d': `${d + 0.15}s` }} d={`M${x - r * 0.42} ${y}l${r * 0.3} ${r * 0.33} ${r * 0.52}-${r * 0.62}`} /></Go>
)
const Person = ({ x, y, c = 'b', s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} className={`sd-${c}`}><circle cy="-9" r="8" /><path d="M-14 15a14 13 0 0 1 28 0z" strokeLinejoin="round" /></g>
// One movement: k names it, d is when it starts, x and y are where it comes from (or, for 'pass', how far it travels).
const Go = ({ k, d = 0, x = 0, y = 0, children }) => <g className={`sd-go sd-${k}`} style={{ '--d': `${d}s`, '--x': `${x}px`, '--y': `${y}px` }}>{children}</g>
const Rows = ({ x, y, w, gap = 14, h = 6, d = 0, c = 'b' }) => w.map((width, i) => <Go key={i} k="growx" d={d + i * 0.14}><Box at={[x, y + i * gap, width, h, h / 2]} c={c} /></Go>)
const Icon = ({ of: Of, x, y, size = 24, c = 'a' }) => <Of x={x} y={y} width={size} height={size} className={`sd-${c}`} />
const Phone = ({ x, y, w = 60, h = 124, children }) => <><Box at={[x, y, w, h, 13]} c="b" /><Box at={[x + 4, y + 4, w - 8, h - 8, 9.5]} c="w" />{children}</>

// One small scene per kind of work, on a 320 x 176 stage. Each acts out its capability once and rests on the finished picture.
// pagedata.js names the scene beside every capability, so a drawing always belongs to its text.
const scenes = {
  // Four departments join one system.
  systems: <>
    {[[52, 30, -26], [52, 102, -26], [224, 30, 26], [224, 102, 26]].map(([x, y, from], i) => (
      <g key={i}>
        <Go k="growx" d={0.5 + i * 0.12}><Box at={[from < 0 ? 94 : 184, y + 19, 42, 6, 3]} c="b" /></Go>
        <Go k="slide" d={i * 0.12} x={from}><Box at={[x, y, 44, 44, 12]} c="w" /><Box at={[x + 11, y + 13, 22, 7, 3.5]} /><Box at={[x + 11, y + 25, 14, 7, 3.5]} c="b" /></Go>
      </g>
    ))}
    <Go k="pop" d={0.95}><Box at={[132, 26, 56, 124, 16]} /><Box at={[144, 42, 32, 32, 9]} c="k" /></Go>
    <Rows x={144} y={92} w={[32, 24, 32]} gap={15} d={1.3} c="k" />
  </>,
  // Someone moves up to the plan that fits.
  plans: <>
    {[56, 128, 200].map((x, i) => (
      <Go key={x} k="slide" d={i * 0.1} y={18}><Box at={[x, 32, 64, 112, 14]} c="w" /><Box at={[x + 12, 46, 26, 6, 3]} c="b" /><Box at={[x + 12, 62, 40, 14, 5]} c={i === 1 ? 'a' : 'b'} /><Box at={[x + 12, 92, 40, 5, 2.5]} c="c" /><Box at={[x + 12, 104, 32, 5, 2.5]} c="c" /><Box at={[x + 12, 120, 40, 12, 6]} c="c" /></Go>
    ))}
    <Go k="trip" d={0.8} x={-72}><rect className="sd-ring" x="128" y="32" width="64" height="112" rx="14" /></Go>
    <Tick x={192} y={34} d={1.7} r={11} />
  </>,
  // Only the core is built first, and feedback arrives for it.
  slice: <>
    {[[52, 30, 88, 56], [148, 30, 52, 56], [52, 94, 52, 52], [112, 94, 88, 52]].map(([x, y, w, h]) => <rect key={`${x}${y}`} className="sd-dash" x={x} y={y} width={w} height={h} rx="10" />)}
    <Go k="pop" d={0.3}><Box at={[52, 30, 88, 56, 10]} /></Go><Rows x={64} y={46} w={[44, 64]} gap={14} d={0.7} c="k" />
    <Go k="pop" d={1.3}><path className="sd-b" d="M220 30h48a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10h-42l-12 9V40a10 10 0 0 1 6-10z" /><Box at={[226, 42, 38, 5, 2.5]} c="w" /><Box at={[226, 53, 24, 5, 2.5]} c="w" /></Go>
    <Go k="pop" d={1.7}><path className="sd-b" d="M220 98h48a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10h-42l-12 9v-39a10 10 0 0 1 6-10z" /><Box at={[226, 110, 38, 5, 2.5]} c="w" /><Box at={[226, 121, 30, 5, 2.5]} c="w" /></Go>
  </>,
  // Messages cross from one app to the other.
  connect: <>
    <Go k="growx" d={0.2}><Box at={[104, 78, 112, 20, 10]} c="c" /></Go>
    {[190, 160, 130].map((x, i) => <Go key={x} k="slide" d={0.6 + i * 0.3} x={92 - x}><Box at={[x - 10, 82, 20, 12, 6]} /></Go>)}
    <Go k="slide" x={-24}><Box at={[40, 52, 72, 72, 20]} c="w" /><Box at={[56, 68, 18, 18, 6]} /><Box at={[78, 68, 18, 18, 6]} c="b" /><Box at={[56, 90, 40, 18, 6]} c="b" /></Go>
    <Go k="slide" x={24}><Box at={[208, 52, 72, 72, 20]} c="w" /></Go><Rows x={224} y={70} w={[40, 28, 34]} d={1.4} />
    <Tick x={278} y={54} d={1.9} r={11} />
  </>,
  // A pass over the old screen leaves the new one behind.
  renew: <>
    <Box at={[64, 20, 192, 136, 14]} c="w" />
    <Go k="gone" d={0.6}>{[[76, 32, 168, 22, 2], [76, 62, 50, 82, 2], [134, 62, 50, 82, 2], [192, 62, 52, 82, 2]].map((at, i) => <Box key={i} at={at} c="c" />)}</Go>
    {[[76, 32, 168, 22, 8], [76, 62, 50, 82, 10], [134, 62, 110, 37, 10], [134, 107, 110, 37, 10]].map((at, i) => <Go key={i} k="growx" d={0.3 + [0, 0.1, 0.45, 0.6][i]}><Box at={at} c={i === 1 ? 'a' : 'b'} /></Go>)}
    <Go k="pass" d={0.2} x={192}><Box at={[62, 12, 4, 152, 2]} /></Go>
  </>,
  // A working screen comes together.
  dashboard: <>
    <Box at={[52, 18, 216, 140, 14]} c="w" /><Go k="slide" x={-14}><Box at={[60, 26, 34, 124, 9]} c="c" /></Go>
    {[36, 52, 68].map((y, i) => <Go key={y} k="pop" d={0.2 + i * 0.1}><Box at={[69, y, 16, 8, 4]} c={i ? 'b' : 'a'} /></Go>)}
    <Go k="pop" d={0.4}><Box at={[104, 28, 72, 34, 9]} /><Box at={[114, 38, 32, 5, 2.5]} c="k" /><Box at={[114, 48, 20, 5, 2.5]} c="k" /></Go>
    <Go k="pop" d={0.55}><Box at={[184, 28, 74, 34, 9]} c="b" /><Box at={[194, 38, 32, 5, 2.5]} c="w" /><Box at={[194, 48, 44, 5, 2.5]} c="w" /></Go>
    {[30, 48, 38, 62, 54, 74].map((h, i) => <Go key={i} k="growy" d={0.8 + i * 0.08}><Box at={[106 + i * 26, 148 - h, 18, h, 5]} c={i === 5 ? 'a' : 'b'} /></Go>)}
  </>,
  // Routine rows are ticked off by themselves; the odd one goes to a person.
  automate: <>
    {[26, 72].map((y, i) => <g key={y}><Go k="slide" d={i * 0.15} x={-20}><Box at={[44, y, 172, 34, 12]} c="w" /><Box at={[58, y + 14, [84, 62][i], 6, 3]} c="b" /></Go><Tick x={197} y={y + 17} d={0.7 + i * 0.3} /></g>)}
    <Go k="trip" d={1.4} x={-36}><Box at={[80, 118, 136, 34, 12]} /><Box at={[94, 132, 70, 6, 3]} c="k" /></Go>
    <Go k="pop" d={1.9}><circle cx="252" cy="133" r="25" className="sd-c" /></Go><Person x={252} y={133} c="a" />
  </>,
  // A scan passes over the page and its fields land in a table.
  extract: <>
    <Box at={[46, 20, 98, 136, 12]} c="w" />{[36, 52, 68, 84, 100, 116, 132].map((y, i) => <Box key={y} at={[60, y, [44, 70, 62, 70, 38, 70, 52][i], 6, 3]} c={i % 2 ? 'b' : 'c'} />)}
    <Go k="pass" d={0.2} y={124}><Box at={[38, 24, 114, 5, 2.5]} /></Go>
    <Go k="slide" x={16}><Box at={[176, 34, 98, 108, 12]} c="w" /></Go>
    {[44, 68, 92, 116].map((y, i) => <Go key={y} k="slide" d={0.6 + i * 0.28} x={-60}><Box at={[184, y, 30, 16, 5]} /><Box at={[218, y, 48, 16, 5]} c="b" /></Go>)}
  </>,
  // A question, an answer, and the page it came from.
  assistant: <>
    <Go k="pop"><Box at={[156, 18, 124, 34, 14]} /></Go><Rows x={172} y={32} w={[92]} d={0.2} c="k" />
    <Go k="pop" d={0.6}><Box at={[74, 62, 176, 58, 14]} c="w" /></Go><Rows x={90} y={74} w={[140, 122, 84]} d={0.9} />
    <Go k="pop" d={0.6}><circle cx="52" cy="78" r="15" className="sd-a" /><Icon of={Sparkle} x={43} y={69} size={18} c="k" /></Go>
    <Go k="slide" d={1.6} y={-12}><Box at={[74, 130, 96, 26, 10]} c="b" /><Box at={[83, 136, 11, 14, 3]} c="w" /><Box at={[101, 140, 56, 6, 3]} c="w" /></Go>
  </>,
  // A mixed list sorts itself by what matters most.
  rank: <>
    {[[204, 64], [160, -32], [116, 32], [74, -64]].map(([w, from], i) => (
      <Go key={w} k="trip" d={0.7} y={from}><Box at={[46, 26 + i * 32, 24, 24, 8]} c={i ? 'c' : 'a'} /><Go k="growx" d={0.1 + i * 0.08}><Box at={[78, 26 + i * 32, w - 8, 24, 8]} c={i ? 'b' : 'a'} /></Go></Go>
    ))}
  </>,
  // A model clicks into the product.
  model: <>
    <Box at={[44, 24, 152, 128, 16]} c="w" /><Rows x={60} y={40} w={[64, 44]} /><Box at={[60, 74, 44, 62, 10]} c="c" />
    <rect className="sd-dash" x="118" y="74" width="62" height="62" rx="14" />
    <Go k="trip" d={0.4} x={92}><Box at={[118, 74, 62, 62, 14]} /><Icon of={Cpu} x={132} y={88} size={34} c="k" /></Go>
    <Box at={[214, 78, 54, 54, 13]} c="c" /><Icon of={Cpu} x={226} y={90} size={30} c="b" /><Tick x={194} y={26} d={1.3} r={11} />
  </>,
  // Quality stays between the rails, before release and after it.
  guardrails: <>
    <Go k="growx"><Box at={[40, 34, 240, 6, 3]} c="b" /></Go><Go k="growx" d={0.1}><Box at={[40, 136, 240, 6, 3]} c="b" /></Go>
    <path className="sd-dash" d="M160 50v76" /><path className="sd-line sd-draw" pathLength="1" style={{ '--d': '.4s' }} d="M52 112l36-26 36 14 36-32 36 16 36-20 36 8" />
    {[[52, 112], [88, 86], [124, 100], [160, 68], [196, 84], [232, 64], [268, 72]].map(([x, y], i) => <Go key={x} k="pop" d={0.4 + i * 0.14}><circle cx={x} cy={y} r="7" className="sd-a" /></Go>)}
  </>,
  // From one start the test runs down every path, and each one comes out right.
  contract: <>
    {[40, 88, 136].map((y, i) => <g key={y}><path className="sd-way" d={`M84 88h26q14 0 14 ${i === 1 ? '0h' : i ? '14v20q0 14 14 14h' : '-14v-20q0-14 14-14h'}${i === 1 ? 82 : 68}`} /><path className="sd-line sd-draw" pathLength="1" style={{ '--d': `${0.3 + i * 0.5}s` }} d={`M84 88h26q14 0 14 ${i === 1 ? '0h' : i ? '14v20q0 14 14 14h' : '-14v-20q0-14 14-14h'}${i === 1 ? 82 : 68}`} />
      <Box at={[204, y - 18, 76, 36, 12]} c="w" /><Box at={[216, y - 3, 26, 6, 3]} c="b" /><Tick x={262} y={y} d={0.9 + i * 0.5} r={10} /></g>)}
    <Go k="pop"><Box at={[40, 62, 52, 52, 16]} /></Go><Rows x={52} y={78} w={[28, 18]} gap={13} d={0.2} c="k" />
  </>,
  // The app says plainly how far the action has come, step after step.
  onchain: <>
    <Box at={[44, 18, 232, 140, 18]} c="w" /><Rows x={64} y={38} w={[92, 58]} gap={16} h={7} /><Box at={[212, 34, 44, 26, 9]} c="c" />
    <Box at={[78, 91, 164, 6, 3]} c="c" /><Go k="growx" d={0.4}><Box at={[78, 91, 82, 6, 3]} /></Go><Go k="growx" d={1.3}><Box at={[160, 91, 82, 6, 3]} /></Go>
    {[78, 160, 242].map((x, i) => <g key={x}><circle cx={x} cy="94" r="15" className="sd-c" /><Tick x={x} y={94} d={0.2 + i * 0.85} r={15} /><Go k="fade" d={0.35 + i * 0.85}><Box at={[x - 18, 124, 36, 7, 3.5]} c={i === 2 ? 'a' : 'b'} /></Go></g>)}
  </>,
  // The card goes into the wallet and the wallet confirms.
  wallet: <>
    <Go k="trip" d={0.2} y={-22}><Box at={[104, 26, 112, 70, 12]} c="b" /><Box at={[116, 38, 26, 18, 5]} c="w" /></Go>
    <Box at={[82, 62, 156, 92, 18]} /><Rows x={100} y={82} w={[60, 40]} c="k" d={0.5} /><Box at={[188, 92, 60, 34, 12]} c="w" /><circle cx="207" cy="109" r="6" className="sd-a" />
    <Tick x={240} y={62} d={1} r={13} c="b" />
  </>,
  // The payment crosses; the fee drops into its own tray.
  payments: <>
    <Box at={[92, 58, 136, 8, 4]} c="c" /><Box at={[156, 62, 8, 60, 4]} c="c" />
    <Box at={[40, 32, 60, 60, 18]} c="w" /><Person x={70} y={64} /><Box at={[220, 32, 60, 60, 18]} c="w" /><Person x={250} y={64} />
    <Box at={[124, 118, 72, 36, 13]} c="w" />
    <Go k="trip" d={0.2} x={-104}><circle cx="208" cy="62" r="13" className="sd-a" /><path className="sd-tick" d="M208 56v12" /></Go>
    <Go k="slide" d={0.8} y={-72}><circle cx="160" cy="136" r="8" className="sd-a" /></Go>
  </>,
  // Requests go in on the left and leave answered on the right.
  servers: <>
    {[20, 68, 116].map((y, i) => <g key={y}><Box at={[92, y, 136, 40, 13]} c="w" /><Go k="pop" d={0.4 + i * 0.25}><Box at={[106, y + 13, 14, 14, 5]} /></Go><Rows x={130} y={y + 13} w={[80, 52]} gap={9} h={5} d={0.5 + i * 0.25} />
      <Go k="slide" d={i * 0.25} x={-24}><Box at={[46, y + 14, 34, 12, 6]} c="b" /></Go><Go k="slide" d={0.9 + i * 0.25} x={-24}><Box at={[240, y + 14, 34, 12, 6]} /></Go></g>)}
  </>,
  // A shield, and a written trail of what was checked.
  shield: <>
    <Go k="pop"><path className="sd-a" d="M100 26l46 16v38c0 32-20 53-46 66-26-13-46-34-46-66V42z" /></Go>
    <path className="sd-tick sd-thick" pathLength="1" style={{ '--d': '.4s' }} d="M80 86l14 15 27-31" />
    {[34, 74, 114].map((y, i) => <g key={y}><Go k="slide" d={0.6 + i * 0.22} x={-18}><Box at={[172, y, 108, 30, 11]} c="w" /><Box at={[204, y + 12, [62, 44, 54][i], 6, 3]} c="b" /></Go><Tick x={188} y={y + 15} d={0.85 + i * 0.22} r={8} /></g>)}
  </>,
  // One button changes and every screen follows.
  kit: <>
    <Go k="press" d={0.2}><Box at={[36, 66, 96, 44, 16]} /><Box at={[60, 85, 48, 6, 3]} c="k" /></Go>
    {[[160, 18], [228, 18], [160, 92], [228, 92]].map(([x, y], i) => <g key={i}><Box at={[x, y, 58, 66, 11]} c="w" /><Box at={[x + 9, y + 11, 28, 6, 3]} c="b" /><Box at={[x + 9, y + 23, 40, 6, 3]} c="c" /><Box at={[x + 9, y + 41, 40, 15, 6]} c="c" /><Go k="pop" d={0.65 + i * 0.14}><Box at={[x + 9, y + 41, 40, 15, 6]} /></Go></g>)}
  </>,
  // The needle swings to fast.
  speed: <>
    <path className="sd-arc" d="M82 126a78 78 0 0 1 156 0" /><path className="sd-arc sd-on sd-draw" pathLength="1" style={{ '--d': '.2s' }} d="M82 126a78 78 0 0 1 130.700-57.600" />
    <Go k="swing" d={0.2}><path className="sd-needle" d="M160 126L201 81" /><circle cx="160" cy="126" r="62" fill="none" /></Go><circle cx="160" cy="126" r="11" className="sd-a" />
  </>,
  // The Tab key walks the focus ring to the button.
  focus: <>
    {[26, 70].map((y) => <g key={y}><Box at={[46, y, 156, 34, 11]} c="w" /><Box at={[60, y + 14, y > 40 ? 58 : 84, 6, 3]} c="b" /></g>)}<Box at={[46, 114, 156, 34, 11]} /><Box at={[96, 128, 56, 6, 3]} c="k" />
    <Go k="hop" y={-88}><rect className="sd-ring" x="40" y="108" width="168" height="46" rx="16" /></Go>
    <Go k="keys"><Box at={[228, 102, 54, 46, 12]} c="b" /><Box at={[228, 98, 54, 44, 12]} c="w" /><path className="sd-line" d="M243 120h20m-6-6l6 6-6 6m13-13v14" /></Go>
  </>,
  // Each check passes, then the release goes up.
  pipeline: <>
    <Box at={[56, 85, 190, 6, 3]} c="c" /><Go k="growx" d={0.2}><Box at={[56, 85, 190, 6, 3]} /></Go>
    {[56, 116, 176].map((x, i) => <g key={x}><circle cx={x} cy="88" r="19" className="sd-w" /><Tick x={x} y={88} d={0.3 + i * 0.3} r={13} /></g>)}
    <Go k="pop" d={1.2}><Box at={[218, 56, 64, 64, 19]} /></Go><Go k="slide" d={1.45} y={26}><path className="sd-tick sd-thick sd-set" d="M250 102V75m-12 12l12-12 12 12" /></Go>
  </>,
  // A lead and a standing team, moving along one roadmap.
  team: <>
    {[128, 188, 248].map((x, i) => <Go key={x} k="pop" d={0.35 + i * 0.12}><circle cx={x} cy="66" r="25" className="sd-w" /><Person x={x} y={67} /></Go>)}
    <Go k="pop"><circle cx="64" cy="62" r="33" className="sd-a" /><Person x={64} y={63} c="k" s={1.25} /></Go>
    <Box at={[32, 126, 256, 14, 7]} c="c" /><Go k="growx" d={0.8}><Box at={[32, 126, 176, 14, 7]} /></Go>{[96, 152].map((x) => <Box key={x} at={[x, 130, 6, 6, 3]} c="k" />)}
  </>,
  // The gap in the team is filled.
  extend: <>
    <Box at={[34, 48, 252, 80, 40]} c="w" />{[76, 132, 188].map((x) => <g key={x}><circle cx={x} cy="88" r="25" className="sd-c" /><Person x={x} y={89} /></g>)}
    <circle className="sd-dash" cx="244" cy="88" r="25" /><Go k="slide" d={0.4} x={54}><circle cx="244" cy="88" r="26" className="sd-a" /><Person x={244} y={89} c="k" /></Go>
  </>,
  // A senior eye stops at one line and explains it.
  review: <>
    <Box at={[40, 20, 156, 136, 14]} c="w" />{[36, 56, 76, 96, 116, 136].map((y, i) => <Rows key={y} x={54 + (i % 3) * 8} y={y} w={[[70, 96, 84, 62, 104, 48][i]]} c={i === 2 ? 'a' : 'c'} />)}
    <Go k="pop" d={0.6}><path className="sd-a" d="M184 50h84a12 12 0 0 1 12 12v32a12 12 0 0 1-12 12h-76a12 12 0 0 1-12-12V87l-13-8 13-6V62a12 12 0 0 1 4-12z" /></Go><Rows x={196} y={65} w={[68, 60, 38]} gap={12} d={0.9} c="k" />
    <Go k="slide" d={0.45} y={16}><circle cx="254" cy="134" r="21" className="sd-w" /><Person x={254} y={134} s={0.8} /></Go>
  </>,
  // A tangle becomes a plan in order.
  shape: <>
    <path className="sd-line sd-draw" pathLength="1" d="M42 96c8-54 72-62 72-18s-62 56-58 18 62-46 66-8-46 54-58 28 24-62 56-52" />
    <Go k="slide" d={0.7} x={-14}><path className="sd-line" d="M140 88h22m-8-8l8 8-8 8" /></Go>
    {[28, 72, 116].map((y, i) => <Go key={y} k="slide" d={0.9 + i * 0.2} x={-30}><Box at={[182, y, 100, 34, 11]} c="w" /><Box at={[191, y + 9, 16, 16, 5]} /><Box at={[215, y + 14, [54, 40, 48][i], 6, 3]} c="b" /></Go>)}
  </>,
  // What was learned is written down and stays.
  handover: <>
    <Go k="slide" x={-14}><Box at={[104, 22, 130, 136, 14]} c="b" /></Go><Box at={[88, 18, 130, 136, 14]} c="w" /><Box at={[88, 18, 18, 136, 9]} />
    <Rows x={120} y={38} w={[52, 82, 74, 82, 58]} gap={21} h={7} d={0.2} />
    <Go k="trip" d={0.2} x={-46} y={-84}><path className="sd-a" d="M184 122l40-40 14 14-40 40-18 4z" /><path className="sd-k" d="M184 122l14 14-18 4z" /></Go>
  </>,
  // The team grows and shrinks with the work.
  flex: <>
    {[1, 2, 3, 2, 1].map((n, i) => <g key={i}><Go k="growy" d={i * 0.12}><Box at={[42 + i * 49, 158 - n * 46, 40, n * 46, 13]} c={n === 3 ? 'a' : 'w'} /></Go>
      {Array.from({ length: n }, (_, k) => <Go key={k} k="pop" d={0.35 + i * 0.12 + k * 0.1}><Person x={62 + i * 49} y={136 - k * 46} s={0.85} c={n === 3 ? 'k' : 'b'} /></Go>)}</g>)}
  </>,
  // Two platforms, each in its own manners.
  native: <>
    <Go k="slide" x={-18}><Phone x={84} y={18} w={68} h={140}><Box at={[106, 27, 24, 7, 3.5]} c="b" /></Phone></Go><Go k="slide" x={18}><Phone x={168} y={18} w={68} h={140}><circle cx="202" cy="31" r="3.500" className="sd-b" /></Phone></Go>
    <Go k="pop" d={0.3}><Box at={[94, 44, 48, 40, 12]} /></Go><Rows x={94} y={94} w={[48, 32]} gap={12} d={0.5} />{[96, 113, 130].map((x, i) => <Go key={x} k="pop" d={0.7 + i * 0.08}><Box at={[x, 138, 10, 10, 5]} c={i ? 'b' : 'a'} /></Go>)}
    <Go k="growx" d={0.3}><Box at={[178, 44, 48, 22, 4]} /></Go>{[74, 96].map((y, i) => <Go key={y} k="slide" d={0.45 + i * 0.12} y={10}><Box at={[178, y, 48, 16, 4]} c="b" /></Go>)}<Go k="pop" d={0.9}><Box at={[206, 128, 20, 20, 7]} /></Go>
  </>,
  // One codebase lights both screens.
  onecode: <>
    <Go k="growx" d={0.35}><Box at={[92, 85, 136, 6, 3]} c="b" /></Go>
    <Phone x={40} y={26} /><Phone x={220} y={26} />
    {[40, 220].map((x) => <g key={x}><Go k="pop" d={0.8}><Box at={[x + 11, 42, 38, 36, 10]} /></Go><Rows x={x + 11} y={90} w={[38, 28, 34]} gap={13} d={1} /></g>)}
    <Go k="pop"><Box at={[122, 50, 76, 76, 22]} /><Icon of={Code} x={140} y={68} size={40} c="k" /></Go>
  </>,
  // Edits made apart, one on each device, end up in both lists.
  offline: <>
    <Phone x={52} y={16} w={80} h={144} /><Box at={[164, 34, 118, 92, 13]} c="b" /><Box at={[168, 38, 110, 84, 9.5]} c="w" /><Box at={[154, 128, 138, 8, 4]} c="b" />
    {[32, 60, 88, 116].map((y) => <Box key={y} at={[62, y, 60, 20, 7]} c="c" />)}{[46, 64, 82, 100].map((y) => <Box key={y} at={[178, y, 90, 13, 5]} c="c" />)}
    <Go k="growx" d={0.3}><Box at={[62, 60, 60, 20, 7]} /></Go><Go k="growx" d={0.7}><Box at={[178, 82, 90, 13, 5]} c="b" /></Go>
    <Go k="growx" d={1.5}><Box at={[178, 64, 90, 13, 5]} /></Go><Go k="growx" d={1.7}><Box at={[62, 88, 60, 20, 7]} c="b" /></Go>
    <Tick x={130} y={20} d={2.2} r={12} /><Tick x={278} y={36} d={2.3} r={12} />
  </>,
  // What the phone can sense, around the phone.
  sensors: <>
    <Phone x={126} y={16} w={68} h={144}><Box at={[148, 25, 24, 7, 3.5]} c="b" /></Phone><Go k="pop" d={0.7}><Box at={[140, 62, 40, 40, 13]} /></Go><Rows x={140} y={114} w={[40, 26]} gap={12} d={0.9} />
    {[[Camera, 56, 26, 40], [MapPin, 56, 100, 40], [Bell, 214, 26, -40], [FingerprintSimple, 214, 100, -40]].map(([Of, x, y, from], i) => <Go key={i} k="slide" d={0.15 + i * 0.14} x={from}><Box at={[x, y, 50, 50, 15]} c={i ? 'w' : 'a'} /><Icon of={Of} x={x + 11} y={y + 11} size={28} c={i ? 'a' : 'k'} /></Go>)}
  </>,
  // The release reaches more phones stage by stage.
  rollout: <>
    <Go k="pop"><Box at={[36, 54, 68, 68, 20]} /></Go><path className="sd-tick sd-thick sd-set" d="M70 102V75m-12 12l12-12 12 12" />
    {Array.from({ length: 15 }, (_, i) => { const x = 134 + Math.floor(i / 3) * 31, y = 22 + (i % 3) * 46; return <g key={i}><Box at={[x, y, 24, 40, 7]} c="w" /><Go k="pop" d={[0.4, 0.9, 0.9, 1.5, 1.5][Math.floor(i / 3)] + (i % 3) * 0.07}><Box at={[x, y, 24, 40, 7]} c={i < 3 ? 'a' : 'b'} /></Go></g> })}
  </>,
  // The app's pulse: a spike is spotted and dealt with.
  pulse: <>
    <Box at={[40, 22, 240, 132, 16]} c="w" /><path className="sd-line sd-draw" pathLength="1" d="M56 104h44l10-14 12 26 10-12h26l14-50 18 76 14-26h60" />
    <Go k="pop" d={0.6}><circle cx="172" cy="54" r="15" className="sd-b" /></Go><Tick x={172} y={54} d={1.1} r={12} />
  </>,
}

export default function ServiceScene({ of }) {
  const id = useId() // each drawing keeps its own light, since neighbours show other services' colours
  return (
    <svg viewBox="0 0 320 176" className="sd-scene" style={{ '--lit-a': `url(#${id}a)`, '--lit-w': `url(#${id}w)` }} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`} x2=".5" y2="1"><stop style={{ stopColor: 'var(--hi)' }} /><stop offset="1" style={{ stopColor: 'var(--sv)' }} /></linearGradient>
        <linearGradient id={`${id}w`} x2=".3" y2="1"><stop stopColor="#fff" /><stop offset="1" style={{ stopColor: 'color-mix(in srgb,var(--c1) 55%,#fff)' }} /></linearGradient>
      </defs>
      {scenes[of] ?? scenes.dashboard}
    </svg>
  )
}
