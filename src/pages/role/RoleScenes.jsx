// What each role does all day, acted out: a short title and a drawing for every line in the role's "doing" list.
// Every drawing rests finished; its pieces only start somewhere else and arrive after their own delay.
const at = (d, x = 0, y = 0, more) => ({ '--d': `${d}s`, '--x': `${x}px`, '--y': `${y}px`, ...more })

const Tick = ({ x, y, d = 0, r = 10 }) => (
  <g transform={`translate(${x} ${y})`}><g className="ro-pop" style={at(d)}><circle className="c" r={r} /><path className="ln w" d="M-4 .3l2.800 2.900 5.400-6" /></g></g>
)
const Cursor = ({ x, y, d, from, press = d + 0.9 }) => (
  <g transform={`translate(${x} ${y})`}><g className="ro-move" style={at(d, ...from)}><path className="ro-press cursor" style={at(press)} d="M0 0l6 18 4-7.500 7.500-4z" /></g></g>
)
const Lines = ({ x, y, w, gap = 12, h = 6, cls = 's' }) => w.map((width, i) => <rect key={i} className={cls} x={x} y={y + i * gap} width={width} height={h} rx={h / 2} />)

const Bug = () => (
  <g>
    <path className="ln red" d="M-13-8l5 4M-15 1h6M-13 10l5-4M13-8l-5 4M15 1H9M13 10l-5-4M-4-11l-3-5M4-11l3-5" />
    <ellipse className="bad" rx="9" ry="12" /><path className="ln w" d="M0-5V8" />
  </g>
)

const scenes = {
  'blockchain-engineer': [
    // The paths that carry a coin are tested before the one that only reads.
    ['Cover the Value Paths First', <>
      <rect className="card" x="20" y="28" width="96" height="184" rx="16" />
      <text x="36" y="56">Contract</text>
      <Lines x={36} y={72} w={[56, 40, 62, 34, 52, 44, 60, 30, 48]} gap={14} />
      {['Withdraw', 'Transfer', 'Read Only'].map((name, i) => (
        <g key={name} transform={`translate(0 ${i * 63})`}>
          <path className={i < 2 ? 'ln c-ln' : 'ln s-ln'} d="M116 57h64" />
          <rect className="card" x="180" y="33" width="120" height="48" rx="14" /><text x="194" y="61.500">{name}</text>
          {i < 2 && <g className="ro-move" style={at(0.3 + i * 0.9, -52)}><circle className="coin" cx="168" cy="57" r="9" /><path className="ln w" d="M168 53v8" /></g>}
          <Tick x={280} y={57} d={[1, 1.9, 2.9][i]} />
        </g>
      ))}
    </>],
    // The unreadable request turns into plain rows, and only then is it signed.
    ['Show What Is Being Signed', <>
      <rect className="card" x="56" y="18" width="208" height="204" rx="22" />
      <text className="big" x="76" y="49">You Are Signing</text>
      <g className="ro-gone mono" style={at(0.9)}>{['0x8f3ac41e77b0d2', '9be05a6c1f43ee08', '27d1f0a95c3b6e4d', 'a01c7e52d8f96b30'].map((t, i) => <text key={t} x="76" y={80 + i * 22}>{t}</text>)}</g>
      {['You Send', 'You Receive', 'Network Fee'].map((t, i) => (
        <g key={t} className="ro-move ro-fade" style={at(1.2 + i * 0.25, 0, 10)}>
          <rect className="p" x="72" y={64 + i * 34} width="176" height="28" rx="9" /><text x="84" y={82.5 + i * 34}>{t}</text>
          <rect className={i ? 's' : 'c'} x={[190, 198, 212][i]} y={74 + i * 34} width={[46, 38, 24][i]} height="8" rx="4" />
        </g>
      ))}
      <g className="ro-press" style={at(3)}><rect className="c" x="72" y="172" width="176" height="36" rx="12" /><text className="on" x="160" y="194.500" textAnchor="middle">Sign</text></g>
      <Cursor x={206} y={192} d={2.1} from={[60, 36]} />
    </>],
    // The review stops at the weak line, the line is replaced, and the release opens.
    ['Fix It Before Release', <>
      <rect className="card" x="20" y="22" width="176" height="196" rx="18" />
      <Lines x={38} y={42} w={[96, 124, 70, 0, 112, 84, 128, 58]} gap={21} h={8} />
      <rect className="p" x="30" y="97" width="156" height="24" rx="8" />
      <rect className="bad-soft ro-gone" style={at(2)} x="30" y="97" width="156" height="24" rx="8" /><rect className="bad ro-gone" style={at(2)} x="38" y="105" width="106" height="8" rx="4" />
      <rect className="c ro-grow" style={at(2.1)} x="38" y="105" width="118" height="8" rx="4" />
      <g className="ro-look" style={at(0.3)}><circle className="glass" cx="164" cy="176" r="24" /><path className="ln ink" d="M181 193l15 15" /></g>
      <g transform="translate(258 120)">
        <rect className="card" x="-46" y="-52" width="92" height="104" rx="20" />
        <path className="ln c-ln thick ro-lift" style={at(2.900)} d="M-11-14v-9a11 11 0 0 1 22 0v3" /><rect className="c" x="-17" y="-16" width="34" height="27" rx="8" />
        <text x="0" y="35" textAnchor="middle">Release</text>
      </g>
    </>],
  ],
  'frontend-engineer': [
    // One component, placed in three different screens.
    ['One Component, Every Screen', <>
      <rect className="card" x="86" y="18" width="148" height="56" rx="18" /><text className="mono" x="160" y="50.500" textAnchor="middle">&lt;Button /&gt;</text>
      {[[20, 122, 31, 60], [154, 60, 163, 42], [226, 74, 236, 54]].map(([x, w, bx, bw], i) => (
        <g key={x}>
          <rect className="card" x={x} y="96" width={w} height="124" rx="14" />
          <rect className="p" x={x + 9} y="106" width={w - 18} height="32" rx="7" />
          <Lines x={x + 11} y={147} w={[w * 0.66, w * 0.45]} gap={11} h={5} />
          <rect className="hole" x={bx} y={184} width={bw} height="24" rx="8" />
          <g className="ro-move ro-fade" style={at(0.4 + i * 0.6, 160 - bx - bw / 2, -150)}><rect className="c plug" x={bx} y={184} width={bw} height="24" rx="8" /><path className="ln w" d={`M${bx + bw / 2 - 9} 196h18`} /></g>
        </g>
      ))}
    </>],
    // The same screen in each state somebody might meet it in.
    ['Handle Every State', <>
      {[['Loading', 20, 18], ['Empty', 166, 18], ['Error', 20, 126], ['Ready', 166, 126]].map(([name, x, y], i) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <g className="ro-move" style={at(0.3 + i * 0.35, 73 - x, 72 - y)}>
            <rect className="card" width="134" height="96" rx="16" /><text x="14" y="83">{name}</text>
            {i === 0 && <g className="ro-breathe"><rect className="s" x="14" y="14" width="30" height="30" rx="9" /><Lines x={52} y={17} w={[66, 44]} gap={15} h={8} /><rect className="p" x="14" y="52" width="106" height="10" rx="5" /></g>}
            {i === 1 && <><rect className="hole" x="14" y="14" width="106" height="48" rx="11" /><path className="ln c-ln" d="M67 31v14M60 38h14" /></>}
            {i === 2 && <><rect className="bad-soft" x="14" y="14" width="106" height="48" rx="11" /><path className="ln red" d="M44 28v11M44 46v.1" /><g transform="translate(86 38)"><path className="ln red ro-turn" style={at(1.9)} d="M8-6A10 10 0 1 0 10 2M9-12v7H2" /></g></>}
            {i === 3 && <><rect className="c" x="14" y="14" width="44" height="48" rx="11" /><path className="ln w" d="M22 52l10-13 7 8 4-5 7 10" /><Lines x={67} y={18} w={[52, 40, 48]} gap={16} h={8} /></>}
          </g>
        </g>
      ))}
    </>],
    // The Tab key walks the focus through the page while the three qualities are checked.
    ['Make It Work for Everyone', <>
      <rect className="card" x="18" y="22" width="150" height="142" rx="18" />
      {[38, 78, 118].map((y, i) => <rect key={y} className={i === 2 ? 'c' : 'p'} x="36" y={y} width={i === 2 ? 70 : 114} height="28" rx="9" />)}
      <Lines x={46} y={49} w={[52]} /><Lines x={46} y={89} w={[70]} /><path className="ln w" d="M60 132h22" />
      <g className="ro-gone" style={at(1)}><rect className="focus" x="31" y="33" width="124" height="38" rx="13" /></g>
      <g className="ro-flash" style={at(1)}><rect className="focus" x="31" y="73" width="124" height="38" rx="13" /></g>
      <rect className="focus ro-show" style={at(1.9)} x="31" y="113" width="80" height="38" rx="13" />
      <g className="ro-press" style={at(0.85)}><g className="ro-press" style={at(1.75)}><rect className="key" x="18" y="180" width="76" height="40" rx="12" /><text x="34" y="204.500">Tab</text><path className="ln ink" d="M66 200h12m-4-4l4 4-4 4M82 195v10" /></g></g>
      {['Accessible', 'Fast', 'Reliable'].map((t, i) => <g key={t} transform={`translate(0 ${i * 68})`}><rect className="card" x="184" y="22" width="118" height="54" rx="16" /><Tick x={204} y={49} d={1 + i * 0.9} /><text x="221" y="53.500">{t}</text></g>)}
    </>],
  ],
  'product-designer': [
    // A pile of ideas straightens into a flow.
    ['Turn a Mess Into a Flow', <>
      <path className="ln s-ln ro-gone" style={at(0.5)} d="M96 40c60-34 120 20 60 46s-110 60-30 76 140-30 70-62-120 10-60 50" />
      <path className="ln c-ln ro-draw" pathLength="1" style={at(1.7)} d="M96 120h28" /><path className="ln c-ln ro-draw" pathLength="1" style={at(2.1)} d="M196 120h28" />
      {[[24, 78, 14, -24], [124, 4, -22, 17], [224, -84, 18, 31]].map(([x, dx, dy, r], i) => (
        <g key={x} className="ro-untidy" style={at(0.6 + i * 0.12, dx, dy, { '--r': `${r}deg` })}>
          <rect className="card edge" x={x} y="44" width="72" height="152" rx="16" />
          {i === 0 && <><circle className="s" cx="60" cy="82" r="16" /><Lines x={38} y={112} w={[44, 32]} /><rect className="c" x="36" y="160" width="48" height="20" rx="8" /></>}
          {i === 1 && <><Lines x={136} y={60} w={[30]} cls="c" />{[78, 106, 134].map((y) => <rect key={y} className="p" x="134" y={y} width="52" height="22" rx="7" />)}<rect className="c" x="134" y="162" width="52" height="20" rx="8" /></>}
          {i === 2 && <><rect className="p" x="234" y="56" width="52" height="58" rx="10" /><path className="ln c-ln" d="M250 86l7 7 14-16" /><Lines x={238} y={128} w={[44, 30, 38]} /></>}
        </g>
      ))}
    </>],
    // The studio liked one version; the people using it did better with the other, so that one is kept.
    ['Follow What Research Says', <>
      {[[24, 'Our Favourite'], [168, 'What Worked']].map(([x, label], i) => (
        <g key={x}>
          <rect className="card" x={x} y="26" width="128" height="142" rx="18" />
          {i ? <><Lines x={x + 16} y={44} w={[64]} h={9} />{[64, 90, 116].map((y) => <rect key={y} className="p" x={x + 14} y={y} width="100" height="19" rx="7" />)}</>
            : <><circle className="s" cx={x + 64} cy="72" r="26" /><path className="p" d={`M${x + 14} 134l30-32 20 18 22-26 28 40z`} /></>}
          <text x={x + 64} y="155" textAnchor="middle">{label}</text>
        </g>
      ))}
      <rect className="pick ro-move" style={at(2.1, -144)} x="164" y="22" width="136" height="150" rx="22" />
      <Tick x={296} y={28} d={2.7} r={12} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k} className="ro-move" style={at(0.5 + k * 0.3, -160 + (k % 2) * 12, 0)}><g transform={`translate(${196 + k * 24} 202)`}><circle className={k % 2 ? 's rim' : 'c rim'} r="15" /><circle className="white" cy="-4" r="4.500" /><path className="white" d="M-8 9a8 7.500 0 0 1 16 0z" /></g></g>
      ))}
    </>],
    // The last slot in the kit is filled by the piece that was missing.
    ['Help the Design System Grow', <>
      <rect className="card" x="20" y="18" width="280" height="204" rx="24" />
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} className={k === 5 ? 'hole' : 'p'} x={34 + (k % 3) * 86} y={32 + (k > 2 ? 91 : 0)} width="80" height="85" rx="15" />)}
      <rect className="c" x="48" y="62" width="52" height="25" rx="9" /><path className="ln w" d="M64 74.500h20" />
      <rect className="c" x="136" y="61" width="48" height="27" rx="13.500" /><g className="ro-move" style={at(0.4, -21)}><circle className="white" cx="170.500" cy="74.500" r="10.500" /></g>
      <circle className="s" cx="246" cy="74.500" r="18" /><circle className="white" cx="246" cy="69" r="5.500" /><path className="white" d="M236 85a10 9 0 0 1 20 0z" />
      <path className="ln s-ln thick" d="M50 165.500h48" /><path className="ln c-ln thick" d="M50 165.500h26" /><circle className="c rim" cx="76" cy="165.500" r="9" />
      <rect className="card" x="132" y="152" width="56" height="27" rx="9" /><path className="ln ink" d="M142 160v11" /><Lines x={149} y={162.5} w={[28]} />
      <g className="ro-move ro-fade" style={at(1, 44, 62)}><rect className="c plug" x="206" y="123" width="80" height="85" rx="15" /><path className="white" d="M246 143l6.500 14 15.500 2-11.400 10.600 2.900 15.400-13.500-7.500-13.500 7.500 2.900-15.400L224 159l15.500-2z" /></g>
      <Cursor x={270} y={192} d={1} from={[44, 62]} press={1.9} />
    </>],
  ],
  'quality-engineer': [
    // Each change that arrives runs through every test.
    ['Test Every Change', <>
      {[0, 1, 2].map((row) => (
        <g key={row} transform={`translate(0 ${row * 68})`}>
          <g className="ro-move ro-fade" style={at(row * 0.9, -24)}>
            <rect className="card" x="18" y="22" width="284" height="56" rx="17" />
            <path className="ln c-ln" d="M32 50h5M51 50h5" /><circle className="ln c-ln" cx="44" cy="50" r="6.500" /><text x="64" y="54.500">Change</text>
          </g>
          {[0, 1, 2, 3, 4, 5].map((k) => <g key={k}><rect className="p" x={124 + k * 23} y="41" width="18" height="18" rx="6" /><rect className="t ro-pop" style={at(0.4 + row * 0.9 + k * 0.09)} x={124 + k * 23} y="41" width="18" height="18" rx="6" /></g>)}
          <Tick x={280} y={50} d={1.1 + row * 0.9} />
        </g>
      ))}
    </>],
    // The definition is written down, met line by line, and the switch goes on where everyone can see it.
    ['Make "Ready" Visible', <>
      <rect className="card" x="42" y="18" width="236" height="204" rx="24" />
      {['What Was Tested', 'What Was Not Tested', 'Known Risks'].map((t, i) => <g key={t}><circle className="p" cx="70" cy={46 + i * 34} r="11" /><Tick x={70} y={46 + i * 34} d={0.4 + i * 0.6} r={11} /><text x="92" y={50.5 + i * 34}>{t}</text></g>)}
      <rect className="p" x="54" y="146" width="212" height="64" rx="17" /><text className="big" x="70" y="183">Ready to Release</text>
      <rect className="s" x="206" y="163" width="50" height="30" rx="15" /><rect className="c ro-show" style={at(2.4)} x="206" y="163" width="50" height="30" rx="15" />
      <g className="ro-move" style={at(2.3, -20)}><circle className="white" cx="241" cy="178" r="12" /></g>
    </>],
    // One failure slips through the gap; it is studied, becomes a test, and the next one is stopped.
    ['Turn Failures Into Tests', <>
      {[0, 1, 2, 3, 4].map((k) => k !== 2 && <rect key={k} className="card" x="140" y={18 + k * 42} width="52" height="36" rx="11" />)}
      {[0, 1, 3, 4].map((k) => <path key={k} className="ln c-ln" d={`M160 ${36 + k * 42}l4 4 8-8`} />)}
      <rect className="hole" x="140" y="102" width="52" height="36" rx="11" />
      <g transform="translate(252 120)"><g className="ro-move" style={at(0.2, -200, 0, { '--t': '1.1s' })}><Bug /></g><g className="ro-pop" style={at(1.4)}><circle className="glass" r="29" /><path className="ln ink" d="M21 21l14 14" /></g></g>
      <g className="ro-move ro-fade" style={at(2, 84)}><rect className="c plug" x="140" y="102" width="52" height="36" rx="11" /><text className="on" x="166" y="124.500" textAnchor="middle">Test</text></g>
      <g transform="translate(72 120)"><g className="ro-bounce" style={at(2.8)}><Bug /></g></g>
    </>],
  ],
}

export default scenes
