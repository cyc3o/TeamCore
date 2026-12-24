import { ArrowRight, Check, PencilSimple } from '@phosphor-icons/react'

// Every moving part rests in its finished place, steps back and returns to it when its tile takes a turn.
// from: moves in from x,y - tall / broad: grows - pop: appears - blink: fades. d is the delay in seconds.
export const go = (how, d = 0, x = 0, y = 0) => ({ className: `id-m id-${how}`, style: { '--d': `${d}s`, '--x': `${x}px`, '--y': `${y}px` } })
export const Box = ({ c = 'w', r = 12, ...at }) => <rect className={`id-f-${c}`} rx={r} {...at} />
export const Line = ({ c = 'l', h = 8, w, ...at }) => <rect className={`id-f-${c}`} rx={h / 2} width={w} height={h} {...at} />
// An icon on its own small square.
export const Chip = ({ of: Icon, x, y, s = 44, c = 'c', ink = '#fff' }) => (
  <><Box c={c} x={x} y={y} width={s} height={s} r={s * 0.3} /><Icon x={x + s * 0.22} y={y + s * 0.22} size={s * 0.56} color={ink} /></>
)
export const Tick = ({ x, y, r = 13, c = 'c' }) => <><circle className={`id-f-${c}`} cx={x} cy={y} r={r} /><Check x={x - r * 0.62} y={y - r * 0.62} size={r * 1.24} weight="bold" color="#fff" /></>

const card = (x, y, Icon, key) => (
  <g key={key}><Box x={x} y={y} width="148" height="58" r={14} /><Chip of={Icon} x={x + 9} y={y + 9} s={40} c="t" ink="var(--deep)" /><Line x={x + 60} y={y + 19} w={70} c="g" /><Line x={x + 60} y={y + 34} w={44} /></g>
)

const art = {
  // A piece of work is passed along its three stations.
  flow: ({ icons: [A, B, C] }) => <>
    {[0, 1, 2].map((i) => <g key={i}><Box c="v" x={i * 184} y={0} width="172" height="220" r={20} /><Line c="h" x={i * 184 + 14} y={16} w={56} /></g>)}
    {card(12, 38, A)}{card(196, 38, C)}{card(380, 38, B)}{card(380, 106, A)}
    <g {...go('from', 0.1, -184)}><Box c="c" x={196} y={106} width="148" height="58" r={14} /><Chip of={C} x={205} y={115} s={40} c="w" ink="var(--c)" /><Line x={256} y={125} w={70} c="w" /><Line x={256} y={140} w={44} c="s" /></g>
  </>,
  // Courses with their progress, and the check at the end of them.
  course: ({ icons }) => <>
    <Box x={0} y={0} width="330" height="220" r={22} />
    {icons.map((Icon, i) => <g key={i}><Chip of={Icon} x={18} y={18 + i * 64} s={52} c={i === 0 ? 'c' : 't'} ink={i === 0 ? '#fff' : 'var(--deep)'} /><Line c="g" x={88} y={30 + i * 64} w={[118, 92, 134][i]} /><Line x={88} y={50 + i * 64} w={220} h={10} /><g {...go('broad', i * 0.18)}><Line c="c" x={88} y={50 + i * 64} w={[220, 142, 74][i]} h={10} /></g></g>)}
    <Box x={346} y={0} width="190" height="220" r={22} />
    <Line c="g" x={368} y={28} w={104} /><Line x={368} y={46} w={70} />
    {[0, 1, 2].map((i) => <g key={i}><Box c={i === 1 ? 't' : 'l'} x={364} y={72 + i * 44} width="154" height="36" r={11} /><Line c={i === 1 ? 'd' : 'g'} x={378} y={86 + i * 44} w={[60, 78, 48][i]} /></g>)}
    <g {...go('pop', 0.7)}><Tick x={499} y={134} r={12} /></g>
  </>,
  // One item is chosen and goes up to the corner.
  shop: ({ icons, top: Top }) => <>
    <Box x={0} y={0} width="536" height="220" r={22} />
    <Box c="l" x={16} y={14} width="250" height="32" r={16} /><Line c="g" x={34} y={26} w={86} />
    <g {...go('nod', 0.95)}><Chip of={Top} x={484} y={12} s={36} /></g>
    {icons.map((Icon, i) => { const x = 16 + i * 170; return (
      <g key={i}><Box c="t" x={x} y={60} width="164" height="92" r={16} /><Icon x={x + 52} y={76} size={60} color="var(--deep)" weight="light" /><Line c="g" x={x + 4} y={166} w={78} /><Line x={x + 4} y={184} w={50} /><Box c={i === 1 ? 'c' : 'l'} x={x + 116} y={164} width="48" height="32" r={10} /></g>
    ) })}
    <Check x={318} y={170} size={20} weight="bold" color="#fff" />
    {(() => { const Icon = icons[1]; return <g className="id-m id-fly" style={{ '--x': '234px', '--y': '-76px' }}><Icon x={238} y={76} size={60} color="var(--c)" weight="fill" /></g> })()}
  </>,
  // A question at the right moment, and a simple answer.
  ask: ({ icon }) => <>
    <Box c="d" x={62} y={0} width="156" height="260" r={30} /><Box x={69} y={7} width="142" height="246" r={24} /><Box c="d" x={117} y={14} width="46" height="11" r={6} />
    <g {...go('pop')}><Chip of={icon} x={80} y={40} s={34} /><Box c="l" x={120} y={40} width="80" height="46" r={13} /><Line c="g" x={131} y={53} w={56} h={7} /><Line c="g" x={131} y={67} w={38} h={7} /></g>
    <Box c="l" x={80} y={102} width="120" height="36" r={12} /><Line c="g" x={94} y={117} w={52} h={7} />
    <g {...go('press', 0.75)}><Box c="c" x={80} y={146} width="120" height="36" r={12} /><Line c="w" x={94} y={161} w={64} h={7} /><Check x={174} y={155} size={18} weight="bold" color="#fff" /></g>
    <Line x={80} y={198} w={120} h={7} />
  </>,
  // Readings come in and the one that matters is marked.
  trend: () => <>
    <Box c="n" x={6} y={0} width="268" height="220" r={22} />
    <Line c="g" x={26} y={26} w={84} /><Line x={26} y={44} w={52} />
    {[84, 122, 160].map((y) => <Line key={y} x={26} y={y} w={228} h={2} />)}
    <path className="id-m id-draw id-trace" pathLength="1" d="M28 168l36-22 34 12 38-46 34 20 36-52 44 26" />
    <g {...go('pop', 0.75)}><Box c="s" x={204} y={80} width="4" height="106" r={2} /><circle className="id-f-c" cx="206" cy="80" r="10" /><circle className="id-f-w" cx="206" cy="80" r="4" /></g>
    <g {...go('from', 0.85, 0, -24)}><Box c="d" x={170} y={24} width="72" height="34" r={11} /><Line c="w" x={184} y={37} w={44} /></g>
  </>,
  // Separate systems close up into one.
  join: ({ icons: [A, B, C] }) => <>
    <g {...go('from', 0, -36, -12)}><Chip of={A} x={42} y={12} s={96} c="t" ink="var(--deep)" /></g>
    <g {...go('from', 0.1, 36, -12)}><Chip of={B} x={142} y={12} s={96} c="s" ink="var(--deep)" /></g>
    <g {...go('from', 0.2, -36, 12)}><Chip of={C} x={42} y={112} s={96} c="d" /></g>
    <g {...go('from', 0.3, 36, 12)}><Chip of={Check} x={142} y={112} s={96} /></g>
  </>,
  // The lock closes, and who went in is written down.
  lock: ({ icon }) => <>
    <g {...go('from', 0.05, 0, -16)}><path className="id-shackle" d="M44 92V60a28 28 0 0 1 56 0v32" /></g>
    <Box c="w" x={18} y={84} width="108" height="100" r={24} /><g {...go('press', 0.6)}><Chip of={icon} x={44} y={106} s={56} /></g>
    {[0, 1, 2].map((i) => <g key={i} {...go('from', 0.7 + i * 0.14, 60)}><Box c="v" x={144} y={34 + i * 54} width="120" height="44" r={14} /><Tick x={166} y={56 + i * 54} r={10} /><Line c="w" x={186} y={46 + i * 54} w={60} h={7} /><Line c="h" x={186} y={60 + i * 54} w={38} h={7} /></g>)}
  </>,
  // A booking moves to the slot that is free.
  plan: ({ wide }) => {
    const n = wide ? 7 : 4, w = wide ? 66 : 56, W = wide ? 536 : 268, step = w + 8, x0 = (wide ? 0 : 6) + (W - n * step + 8) / 2
    const busy = [[0, 0], [1, 1], [2, 0], [3, 2], [0, 2], [5, 0], [4, 1], [6, 2], [5, 2]].filter(([c]) => c < n)
    return <>
      <Box c={wide ? 'w' : 'n'} x={wide ? 0 : 6} y={0} width={W} height="220" r={22} />
      {[...Array(n)].map((_, c) => <g key={c}><Line c="g" x={x0 + c * step + w / 2 - 12} y={22} w={24} />{[0, 1, 2].map((r) => <Box key={r} c="l" x={x0 + c * step} y={46 + r * 53} width={w} height="45" r={12} />)}</g>)}
      {busy.map(([c, r]) => <g key={`${c}${r}`}><Box c={(c + r) % 2 ? 's' : 't'} x={x0 + c * step} y={46 + r * 53} width={w} height="45" r={12} /><Line c="d" x={x0 + c * step + 12} y={65 + r * 53} w={w - 32} h={7} /></g>)}
      <g {...go('from', 0.1, -step, 0)}><Box c="c" x={x0 + 2 * step} y={99} width={w} height="45" r={12} /><g {...go('pop', 0.75)}><Check x={x0 + 2 * step + w / 2 - 12} y={109} size={24} weight="bold" color="#fff" /></g></g>
    </>
  },
  // The same page on every device, at the same moment.
  devices: ({ icon }) => <>
    {[[12, 18, 176, 122, 14, 1], [166, 58, 84, 120, 14, 0], [226, 104, 48, 92, 12, 0]].map(([x, y, w, h, r, lap], i) => (
      <g key={i}>
        {lap ? <Box c="g" x={0} y={138} width="200" height="12" r={6} /> : null}
        <Box c="d" x={x - 4} y={y - 4} width={w + 8} height={h + 8} r={r + 4} /><Box x={x} y={y} width={w} height={h} r={r} />
        <Chip of={icon} x={x + 9} y={y + 10} s={[46, 36, 28][i]} />
        <Line c="g" x={x + 9} y={y + [72, 62, 50][i]} w={(w - 18) * 0.7} h={6} />
        <Line x={x + 9} y={y + [92, 82, 66][i]} w={w - 18} h={8} /><g {...go('broad', 0.1)}><Line c="c" x={x + 9} y={y + [92, 82, 66][i]} w={(w - 18) * 0.62} h={8} /></g>
      </g>
    ))}
  </>,
  // A page is written, then goes out.
  publish: ({ icon }) => <>
    <rect className="id-dashed" x="8" y="22" width="112" height="152" rx="18" />
    <PencilSimple x={46} y={78} size={36} color="var(--c)" />
    <Box c="t" x={150} y={10} width="124" height="176" r={22} />
    <g {...go('carry', 0, -148, 0)}>
      <Box x={156} y={22} width="112" height="152" r={18} /><Chip of={icon} x={170} y={36} s={40} />
      {[60, 84, 72].map((w, i) => <g key={i} {...go('broad', i * 0.12)}><Line c={i ? 'l' : 'g'} x={170} y={92 + i * 18} w={w} /></g>)}
    </g>
    <g {...go('pop', 1.05)}><Tick x={262} y={28} r={16} /></g>
  </>,
  // One shelf, and the gap in it is filled.
  shelf: ({ icon }) => <>
    {[0, 1].map((r) => <g key={r}>
      {[0, 1, 2, 3].map((i) => (r === 1 && i === 2 ? null : <Chip key={i} of={icon} x={18 + i * 63} y={22 + r * 92} s={56} c={(i + r) % 3 ? 't' : 's'} ink="var(--deep)" />))}
      <Box c="d" x={4} y={82 + r * 92} width="272" height="10" r={5} />
    </g>)}
    <g {...go('from', 0.1, 0, -126)}><Chip of={icon} x={144} y={114} s={56} /></g>
  </>,
  // Shop and online: the same item sells once, on both.
  pair: ({ icon, ends }) => <>
    {ends.map((End, i) => { const x = 6 + i * 140; return <g key={i}>
      <Box c="n" x={x} y={6} width="128" height="184" r={20} /><Chip of={End} x={x + 12} y={18} s={30} c="d" /><Line c="g" x={x + 52} y={29} w={56} />
      <Box c="t" x={x + 12} y={60} width="104" height="72" r={14} /><g {...go('nod', 0.2)}><Chip of={icon} x={x + 36} y={68} s={56} c="t" ink="var(--deep)" /></g>
      {[0, 1, 2, 3].map((k) => <Box key={k} c="l" x={x + 12 + k * 27} y={146} width="23" height="28" r={7} />)}
      {[0, 1, 2].map((k) => <g key={k} {...go('pop', k === 2 ? 0.5 : 0.35)}><Box c={k === 2 ? 'c' : 's'} x={x + 12 + k * 27} y={146} width="23" height="28" r={7} /></g>)}
    </g> })}
  </>,
  // A rule is switched on and the price tag answers.
  rules: ({ icon: Icon }) => <>
    {[0, 1, 2].map((i) => <g key={i}><Box c="v" x={6} y={20 + i * 56} width="158" height="46" r={15} /><Line c="w" x={22} y={39 + i * 56} w={[58, 44, 66][i]} />
      <Box c={i === 1 ? 'h' : 'c'} x={110} y={30 + i * 56} width="44" height="26" r={13} /><g {...(i === 2 ? go('from', 0.1, -18) : {})}><circle className="id-f-w" cx={i === 1 ? 123 : 141} cy={43 + i * 56} r="10" /></g></g>)}
    <g {...go('swing', 0.5)}><Icon x={164} y={44} size={112} weight="fill" color="#fff" /><Line c="c" x={204} y={98} w={34} h={9} /><Line c="s" x={212} y={114} w={22} h={8} /></g>
  </>,
  // One bar per item; the one to act on is pointed out.
  bars: ({ heights, pick, icon, homes }) => <>
    <Box x={0} y={0} width="536" height="220" r={22} />
    {heights.map((h, i) => { const x = 25 + i * 71, y = 196 - h; return (
      <g key={i} {...go('tall', i * 0.07)}><Box c={i === pick ? 'c' : i % 2 ? 's' : 't'} x={x} y={y} width="60" height={h} r={homes ? 8 : 14} />
        {homes && [...Array(Math.floor((h - 26) / 24))].map((_, r) => [12, 36].map((dx) => <Box key={`${r}${dx}`} c={i === pick ? 'w' : 'n'} x={x + dx} y={y + 14 + r * 24} width="12" height="13" r={3} />))}</g>
    ) })}
    <g {...go('pop', 0.6)}><Chip of={icon} x={33 + pick * 71} y={146 - heights[pick]} s={44} c="d" /></g>
  </>,
  // Each step of the deal has its paper attached.
  deal: ({ icon }) => <>
    <Box c="n" x={6} y={0} width="268" height="200" r={22} /><Box c="s" x={38} y={36} width="4" height="128" r={2} />
    {[0, 1, 2].map((i) => <g key={i}><g {...go('pop', 0.15 + i * 0.3)}><Tick x={40} y={38 + i * 62} r={14} c={i === 2 ? 'c' : 'd'} /></g><Line c="g" x={70} y={26 + i * 62} w={[84, 66, 96][i]} /><Line c="s" x={70} y={42 + i * 62} w={[52, 74, 44][i]} />
      <g {...go('from', i * 0.3, 40)}><Chip of={icon} x={210} y={16 + i * 62} s={44} c="w" ink="var(--deep)" /></g></g>)}
  </>,
  // Something is mended and the lights come back.
  building: ({ icon }) => <>
    <Box c="d" x={56} y={10} width="124" height="208" r={16} />
    {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => { const lit = (r * 2 + c) % 3 !== 1, me = r === 1 && c === 2; return me ? null : <Box key={`${r}${c}`} c={lit ? 's' : 'h'} x={72 + c * 34} y={28 + r * 42} width="24" height="28" r={6} /> }))}
    <Box c="h" x={140} y={70} width="24" height="28" r={6} /><g {...go('blink', 0.7)}><Box c="w" x={140} y={70} width="24" height="28" r={6} /></g>
    <g {...go('from', 0.1, 0, 84)}><Chip of={icon} x={186} y={56} s={56} /></g>
    <Box c="s" x={0} y={214} width="280" height="10" r={5} />
  </>,
  // Read, then signed.
  sign: () => <>
    <Box c="s" x={78} y={2} width="150" height="200" r={20} transform="rotate(5 150 100)" />
    <Box c="n" x={54} y={4} width="158" height="230" r={20} />
    <Line c="g" x={74} y={30} w={76} /><Line c="s" x={74} y={52} w={118} /><Line c="s" x={74} y={70} w={104} /><Line c="s" x={74} y={88} w={112} />
    <Box c="w" x={72} y={116} width="122" height="64" r={12} />
    <path className="id-m id-draw id-ink" pathLength="1" d="M86 156c10-26 20-30 20-14s-10 20-6 10 16-22 18-12-2 18 6 8 10-14 12-4 6 8 14 2h22" />
    <g {...go('pop', 0.8)}><Tick x={206} y={112} r={18} /></g>
  </>,
  // One listing goes out to every channel.
  fan: ({ icon, ends }) => <>
    <Chip of={icon} x={6} y={56} s={92} c="w" ink="var(--c)" />
    {ends.map((End, i) => <g key={i}><Box c="v" x={148} y={10 + i * 66} width="122" height="56" r={16} /><Chip of={End} x={156} y={18 + i * 66} s={40} c="h" />
      <g {...go('from', i * 0.16, -190, 66 - i * 66)}><Chip of={icon} x={218} y={18 + i * 66} s={40} /></g></g>)}
    <ArrowRight x={109} y={90} size={26} weight="bold" color="#fff" />
  </>,
}

export default function SolutionArt({ kind, wide, ...props }) {
  const Art = art[kind]
  return <svg className="id-pic" viewBox={`0 0 ${wide ? 536 : 280} 220`} aria-hidden="true"><Art wide={wide} {...props} /></svg>
}
