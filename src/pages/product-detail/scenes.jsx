import { a } from '../../data.js'
import { at, Bar, IsoCube, Label, Panel, points, Pop, Roll } from './pieces.jsx'

const A = 'var(--pd-a)', B = 'var(--pd-b)', L = 'var(--pd-l)', W = 'var(--pd-w)', T = 'var(--pd-t)'
const Tick = ({ x, y, k = 1, stroke = '#fff' }) => <path d={`M${x - 6 * k} ${y}l${4 * k} ${4.5 * k} ${8 * k}${-9 * k}`} fill="none" stroke={stroke} strokeWidth={2.6 * k} strokeLinecap="round" strokeLinejoin="round" />

/* ---------- Docqora ---------- */

// A page fills itself: heading, text, a chart, a table and a footnote.
const write = (
  <>
    <Panel x={80} y={26} w={320} h={300} />
    <Bar x={108} y={50} w={156} h={15} t={0.3} fill={T} />
    <rect className="pd-caret" x="270" y="46" width="3" height="23" rx="1.5" fill={A} style={at(0.3, { '--x': '-160px' })} />
    {[118, 126, 108, 122, 84].map((w, i) => <Bar key={w} x={108} y={86 + i * 16} w={w} t={1.1 + i * 0.16} />)}
    <Pop t={1.8}><rect x="250" y="82" width="126" height="84" rx="10" fill="var(--pd-tint)" /></Pop>
    {[30, 46, 38, 62].map((h, i) => <rect key={h} className="pd-raise" style={at(2 + i * 0.12)} x={264 + i * 27} y={156 - h} width="17" height={h} rx="4" fill={i % 2 ? B : A} />)}
    <Pop t={2.8}>
      <rect x="108" y="184" width="268" height="60" rx="9" fill="var(--pd-tint)" /><path d="M108 204v-11a9 9 0 0 1 9-9h250a9 9 0 0 1 9 9v11z" fill={A} />
      <path d="M108 224h268M197 204v40M287 204v40" stroke="#fff" strokeWidth="2" />
    </Pop>
    <Bar x={108} y={256} w={46} h={2} t={3.5} fill={T} /><Bar x={108} y={266} w={150} h={6} t={3.7} />
  </>
)

// A sentence is typed; the equation appears on the page; then one number is changed.
const equation = (
  <>
    <clipPath id="pd-field"><rect x="84" y="30" width="312" height="52" rx="16" /></clipPath>
    <g clipPath="url(#pd-field)">
      <rect x="84" y="30" width="312" height="52" fill={W} />
      <Label x={106} y={63} size={20} weight={500}>x squared over 2</Label>
      <g className="pd-type" style={at(0.4, { '--x': '-160px' })}><rect x="264" y="30" width="330" height="52" fill={W} /><rect x="266" y="44" width="3" height="24" rx="1.5" fill={A} /></g>
    </g>
    <Pop t={2.1}>
      <rect x="84" y="98" width="312" height="220" rx="16" fill={W} />
      <g fontFamily="Cambria,Georgia,serif" fill={T} textAnchor="middle">
        <text x="234" y="166" fontSize="56" fontStyle="italic">x</text><text x="259" y="144" fontSize="30">2</text>
        <text className="pd-gone" style={at(4)} x="240" y="240" fontSize="52">2</text>
      </g>
      <rect x="200" y="182" width="80" height="4" rx="2" fill={T} />
    </Pop>
    <Pop t={3.4}><rect x="212" y="196" width="56" height="54" rx="8" fill={A} fillOpacity=".14" stroke={A} strokeWidth="2.5" /></Pop>
    <Pop t={4.1}><text x="240" y="240" fontSize="52" fontFamily="Cambria,Georgia,serif" fill={A} textAnchor="middle">3</text></Pop>
  </>
)

// A change is made, a comment lands beside it, and the change is accepted.
const review = (
  <>
    <Panel x={40} y={30} w={250} h={290} />
    <Bar x={66} y={56} w={120} h={13} fill={T} /><Bar x={66} y={86} w={196} /><Bar x={66} y={102} w={172} />
    <Label x={66} y={146} size={19} weight={500}>Pay In</Label><Label x={132} y={146} size={19} weight={500} opacity=".45">30 Days</Label>
    <rect className="pd-write" style={at(0.6)} x="130" y="138" width="76" height="3" rx="1.5" fill="#e2503f" />
    <Pop t={1.1}><rect x="128" y="158" width="86" height="30" rx="8" fill={A} fillOpacity=".16" /><Label x={171} y={180} size={19} fill={A} anchor="middle">45 Days</Label></Pop>
    <Bar x={66} y={206} w={188} /><Bar x={66} y={222} w={150} /><Bar x={66} y={238} w={176} />
    <g className="pd-from" style={at(1.9, { '--x': '50px' })}>
      <path d="M214 173h98" stroke={B} strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
      <rect x="312" y="108" width="136" height="128" rx="16" fill={W} />
      <rect x="326" y="122" width="30" height="30" rx="10" fill={B} /><path d="M341 131a4 4 0 1 0 .01 0M333 147a8 7 0 0 1 16 0" fill="#fff" />
      <Bar x={366} y={126} w={58} fill={T} /><Bar x={366} y={141} w={38} h={6} /><Bar x={326} y={166} w={102} h={7} /><Bar x={326} y={180} w={78} h={7} />
    </g>
    <Pop t={2.5}>
      <rect x="326" y="198" width="50" height="26" rx="9" fill="var(--pd-tint)" /><path d="M347 207l8 8m0-8l-8 8" stroke={T} strokeWidth="2.4" strokeLinecap="round" />
      <g className="pd-press" style={at(3.6)}><rect x="384" y="198" width="50" height="26" rx="9" fill={A} /><Tick x={408} y={211} /></g>
    </Pop>
  </>
)

// The same page slides through the light and comes out as a PDF, all inside one computer.
const sheet = (pdf) => (
  <g className="pd-through" style={at(0.5)}>
    <rect x="186" y="52" width="108" height="138" rx="10" fill={pdf ? '#fff' : 'var(--pd-tint)'} />
    <Bar x={200} y={68} w={56} h={10} fill={pdf ? T : A} />
    {[80, 70, 78].map((w, i) => <Bar key={w} x={200} y={88 + i * 12} w={w} h={6} />)}
    <rect x="200" y="128" width="80" height="24" rx="5" fill={pdf ? 'var(--pd-tint)' : W} />
    <rect x="200" y="160" width={pdf ? 44 : 52} height="20" rx="6" fill={pdf ? '#e2503f' : A} /><Label x={pdf ? 222 : 226} y={174.5} size={13} fill="#fff" anchor="middle" weight={700}>{pdf ? 'PDF' : 'DOCX'}</Label>
  </g>
)
const pdf = (
  <>
    <clipPath id="pd-before"><rect x="58" y="32" width="182" height="180" /></clipPath><clipPath id="pd-after"><rect x="240" y="32" width="182" height="180" /></clipPath>
    <rect x="46" y="20" width="388" height="204" rx="18" fill={T} /><rect x="58" y="32" width="364" height="180" rx="8" fill="var(--pd-screen)" />
    <path d="M210 224h60l8 30h-76z" fill={T} opacity=".8" /><rect x="176" y="250" width="128" height="9" rx="4.5" fill={T} />
    <g clipPath="url(#pd-before)">{sheet(false)}</g><g clipPath="url(#pd-after)">{sheet(true)}</g>
    <rect x="237" y="38" width="6" height="168" rx="3" fill={B} />
  </>
)

/* ---------- MirrorForge ---------- */

// A lens passes over a finished window and shows how it is put together.
const lensUi = (bones) => {
  const p = bones ? { fill: '#0d1138', stroke: B, strokeWidth: 2, strokeDasharray: '5 4' } : null
  return (
    <>
      <rect x="70" y="30" width="340" height="224" rx="16" fill={bones ? '#0a0d2e' : '#f6f6ff'} />
      <rect x="88" y="46" width="24" height="20" rx="6" {...(p || { fill: A })} />
      {[262, 306, 350].map((x) => <rect key={x} x={x} y="50" width="34" height="12" rx="6" {...(p || { fill: '#cfcef0' })} />)}
      <rect x="88" y="80" width="304" height="84" rx="10" {...(p || { fill: '#a9b5ff' })} />
      {bones ? <g fill="none" stroke={B} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M112 104l-12 12 12 12M136 104l12 12-12 12" /><path d="M166 104h66M178 116h92M178 128h52M166 140h30M296 104h66M308 116h40M296 128h76" /></g>
        : <><circle cx="342" cy="106" r="13" fill="#ffd9a0" /><path d="M88 154l70-46 58 36 48-26 128 40v-4a10 10 0 0 1-10 10H98a10 10 0 0 1-10-10z" fill="#4d49d6" /></>}
      {[88, 192, 296].map((x, i) => <rect key={x} x={x} y="178" width="96" height="58" rx="10" {...(p || { fill: [A, '#ffb469', '#1c1a58'][i] })} />)}
    </>
  )
}
const lens = (
  <>
    <clipPath id="pd-lens"><circle cx="240" cy="140" r="58" /></clipPath>
    {lensUi(false)}
    <g className="pd-lens"><g clipPath="url(#pd-lens)"><g className="pd-lens-back">{lensUi(true)}</g></g>
      <path d="M284 184l34 34" stroke="var(--pd-deep)" strokeWidth="13" strokeLinecap="round" /><circle cx="240" cy="140" r="58" fill="none" stroke="var(--pd-deep)" strokeWidth="6" />
    </g>
  </>
)

// Roll to a language or engine and the window is put together again.
const starts = (
  <>
    <clipPath id="pd-wheel"><rect x="44" y="30" width="170" height="220" rx="20" /></clipPath>
    <linearGradient id="pd-fade" x2="0" y2="1"><stop stopColor="#fff" /><stop offset=".34" stopColor="#fff" stopOpacity="0" /><stop offset=".66" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient>
    <rect x="44" y="30" width="170" height="220" rx="20" fill="#fff" /><rect x="54" y="117" width="150" height="46" rx="13" fill="#d9d4ff" />
    <g clipPath="url(#pd-wheel)"><Roll className="pd-roll6" words={['Rust', 'Python', 'React', 'Next.js', 'Godot', 'Unity']} x={129} y={147} step={46} size={22} fill={T} /></g>
    <rect x="44" y="30" width="170" height="220" rx="20" fill="url(#pd-fade)" pointerEvents="none" />
    <rect x="236" y="30" width="200" height="220" rx="20" fill="#f6f6ff" />
    {[[250, 44, 172, 26, '#cfcef0'], [250, 80, 108, 74, A], [368, 80, 54, 74, '#ffb469'], [250, 164, 54, 72, '#1c1a58'], [314, 164, 108, 72, B]].map(([x, y, w, h, fill], i) => <rect key={i} className="pd-forge" style={at(i * 0.05)} x={x} y={y} width={w} height={h} rx="10" fill={fill} />)}
  </>
)

// Two ways to plug in: an agent you already have, or a key.
const plug = (y, text, glyph, n) => (
  <g className={`pd-plug${n}`}>
    <rect x="196" y={y + 22} width="34" height="7" rx="2" fill="#8d88d8" /><rect x="196" y={y + 39} width="34" height="7" rx="2" fill="#8d88d8" />
    <rect x="44" y={y} width="156" height="68" rx="18" fill="#f6f6ff" /><rect x="56" y={y + 13} width="42" height="42" rx="12" fill={n === 1 ? A : '#1c1a58'} />
    <g transform={`translate(77 ${y + 34})`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{glyph}</g>
    <Label x={110} y={y + 40} size={18} fill="#1c1a58">{text}</Label>
  </g>
)
const plugs = (
  <>
    <rect x="262" y="30" width="174" height="220" rx="24" fill="#fff" />
    {[54, 158].map((y, i) => <g key={y}><rect x="262" y={y + 12} width="10" height="44" rx="4" fill="#cfcef0" /><rect className={`pd-lit${i + 1}`} x="282" y={y + 12} width="8" height="44" rx="4" fill={B} /></g>)}
    <image href={a('app-mirrorforge.webp')} x="312" y="95" width="90" height="90" />
    {plug(54, 'Agent', <path d="M-9 -7l7 7-7 7M2 8h8" />, 1)}
    {plug(158, 'API Key', <path d="M-1 1a6 6 0 1 0-6 6 6 6 0 0 0 6-6zM-2 -3L9 -13M5 -9l5 5" />, 2)}
  </>
)

// One board, seventeen languages; the choice hops from key to key.
const board = (
  <>
    {Array.from({ length: 18 }, (_, i) => i).filter((i) => i !== 1).map((i) => {
      const x = 41 + (i % 6) * 68, y = 43 + Math.floor(i / 6) * 68, big = i === 0
      return (
        <Pop key={i} t={0.1 + ((i % 6) + Math.floor(i / 6)) * 0.07}>
          <rect x={x} y={y} width={big ? 126 : 58} height="58" rx="15" fill={big ? 'var(--pd-deep)' : '#fff'} />
          {big ? <Label x={x + 63} y={y + 37} size={21} fill="#fff" anchor="middle">English</Label>
            : <><Bar x={x + 14} y={y + 20} w={[30, 22, 26, 18][(i * 7) % 4]} h={6} fill="#a7a4f5" /><Bar x={x + 14} y={y + 32} w={[16, 28, 20, 24][(i * 5) % 4]} h={6} fill="#d0cdf7" /></>}
        </Pop>
      )
    })}
    <g className="pd-key"><rect x="177" y="111" width="58" height="58" rx="15" fill={B} /><path d="M194 129h24a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-11l-8 7v-7h-5a5 5 0 0 1-5-5v-11a5 5 0 0 1 5-5z" fill="#fff" /></g>
  </>
)

/* ---------- Q-metiooma ---------- */

const Window = ({ x, y, w, h, children }) => <Panel x={x} y={y} w={w} h={h} r={16}>{children}</Panel>
const Padlock = ({ x, y, fill = A }) => <g transform={`translate(${x} ${y})`}><path d="M-7 -2v-5a7 7 0 0 1 14 0v5" fill="none" stroke={fill} strokeWidth="4" /><rect x="-12" y="-3" width="24" height="19" rx="5" fill={fill} /></g>

// A sealed packet loses one wrapper at every relay. Then a relay drops, and the kill switch holds the line.
const tor = (
  <>
    <path className="pd-lost" d="M132 112h290" stroke="#9db75a" strokeWidth="4" strokeLinecap="round" />
    <Window x={26} y={64} w={106} h={96}><Bar x={40} y={78} w={52} h={7} /><Padlock x={79} y={117} /></Window>
    {[184, 250, 316].map((x, i) => <g key={x} className={i === 1 ? 'pd-lost' : undefined}><rect x={x - 21} y="91" width="42" height="42" rx="13" fill={W} stroke="#9db75a" strokeWidth="3" /><rect x={x - 9} y="103" width="18" height="6" rx="3" fill={L} /><rect x={x - 9} y="114" width="18" height="6" rx="3" fill={L} /></g>)}
    <g transform="translate(418 112)"><circle r="33" fill={W} /><path d="M-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0M-19 -6h38M-19 6h38M0 -20c-12 12-12 28 0 40M0 -20c12 12 12 28 0 40" fill="none" stroke={T} strokeWidth="2.4" /></g>
    <g className="pd-hop"><rect className="pd-skin1" x="102" y="96" width="32" height="32" rx="10" fill="#5d7d0a" /><rect className="pd-skin2" x="107" y="101" width="22" height="22" rx="7" fill="#8fbe0f" /><rect x="112" y="106" width="12" height="12" rx="4" fill="#fff" /></g>
    <rect x="120" y="196" width="240" height="54" rx="18" fill={W} /><Label x={142} y={229} size={19}>Kill Switch</Label>
    <rect x="288" y="208" width="54" height="30" rx="15" fill={L} /><rect className="pd-on" x="288" y="208" width="54" height="30" rx="15" fill={A} /><circle className="pd-knob" cx="327" cy="223" r="12" fill="#fff" />
  </>
)

// The page's own parts go through the shield. Trackers hit it and fall away.
const block = (
  <>
    <Window x={290} y={30} w={156} h={222}><Bar x={306} y={46} w={70} h={8} fill={T} /></Window>
    {[[306, 66, 124, 54], [306, 130, 124, 42], [306, 182, 124, 54]].map(([x, y, w, h], i) => <g key={y} className="pd-pass" style={at(0.4 + i * 1.1)}><rect x={x} y={y} width={w} height={h} rx="10" fill={L} /><Bar x={x + 12} y={y + 14} w={74} h={7} fill="#8c9380" /><Bar x={x + 12} y={y + 27} w={48} h={6} fill="#a9b592" /></g>)}
    {[[84, 0.8], [150, 1.7], [212, 2.7], [118, 3.6]].map(([y, t], i) => (
      <g key={t} className="pd-bounce" style={at(t)}><rect x="176" y={y - 22} width="62" height="44" rx="12" fill="#ff5a4f" />
        {i % 2 ? <Label x={207} y={y + 7} size={19} fill="#fff" anchor="middle" weight={700}>Ad</Label> : <><path d={`M190 ${y}q17-18 34 0q-17 18-34 0z`} fill="#fff" /><circle cx="207" cy={y} r="5" fill="#ff5a4f" /></>}
      </g>
    ))}
    <rect x="248" y="24" width="12" height="232" rx="6" fill={A} />
    <path d="M254 108l26 9v20c0 18-12 28-26 34-14-6-26-16-26-34v-20z" fill={A} stroke="#fff" strokeWidth="6" /><Tick x={253} y={139} k={1.5} />
  </>
)

const ghostShape = 'M-26 26v-30a26 26 0 0 1 52 0v30l-8.7-8-8.6 8-8.7-8-8.6 8-8.7-8z'
// A tab opens, shows its page, then drifts off and leaves nothing behind.
const ghost = (
  <>
    <Window x={56} y={30} w={368} h={222} />
    <path d="M56 78h368" stroke="#e6eed2" strokeWidth="3" />
    {[72, 176].map((x) => <g key={x}><rect x={x} y="42" width="96" height="28" rx="9" fill={L} /><Bar x={x + 14} y={53} w={52} h={6} fill="#8c9380" /></g>)}
    <Bar x={84} y={106} w={150} h={13} /><Bar x={84} y={134} w={312} /><Bar x={84} y={152} w={270} /><Bar x={84} y={170} w={296} /><Bar x={84} y={188} w={180} />
    <g className="pd-visit" style={at(0.5)}>
      <rect x="280" y="42" width="110" height="28" rx="9" fill="#f4fbd9" stroke={A} strokeWidth="2.5" strokeDasharray="5 5" /><g transform="translate(300 57) scale(.32)"><path d={ghostShape} fill={A} /></g><Bar x={318} y={53} w={50} h={6} fill={A} />
      <rect x="66" y="86" width="348" height="156" rx="12" fill="#edf8c4" />
      <g className="pd-float"><g transform="translate(240 160) scale(1.5)"><path d={ghostShape} fill={A} /><path d="M-9 -6v6M9 -6v6" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g></g>
    </g>
  </>
)

// One press, and everything on screen is gone.
const panic = (
  <>
    <Window x={66} y={24} w={348} h={176} />
    <g className="pd-clean pd-from" style={at(2.55, { '--y': '14px' })}><rect x="130" y="98" width="220" height="38" rx="19" fill={L} /><circle cx="152" cy="116" r="6" fill="none" stroke={T} strokeWidth="2.5" /><path d="M156.5 120.500l5 5" stroke={T} strokeWidth="2.5" strokeLinecap="round" /></g>
    {[[80, 38, 92, 26, -120, -60, L], [180, 38, 92, 26, 0, -80, L], [280, 38, 92, 26, 120, -60, L], [80, 76, 196, 110, -190, 30, '#c3dd7a'], [286, 76, 114, 50, 180, -10, '#8db51f'], [286, 136, 114, 50, 180, 50, L]].map(([x, y, w, h, dx, dy, fill], i) => (
      <g key={i} className="pd-flee" style={at(2.2 + i * 0.03, { '--x': `${dx}px`, '--y': `${dy}px` })}><rect x={x} y={y} width={w} height={h} rx="9" fill={fill} /><Bar x={x + 12} y={y + 10} w={w * 0.5} h={6} fill="#ffffffb3" /></g>
    ))}
    <rect x="178" y="216" width="124" height="48" rx="16" fill="#7f9f22" />
    <g className="pd-stamp" style={at(1.7)}><rect x="178" y="210" width="124" height="48" rx="16" fill={B} /><Label x={240} y={241} size={20} fill="#12150d" anchor="middle" weight={700}>Panic</Label></g>
  </>
)

/* ---------- Studio Ultra ---------- */

const Clip = ({ x, y = 122, w, fill = '#3f7fb8', children }) => <g><rect x={x + 1} y={y} width={w - 2} height="46" rx="8" fill={fill} /><Bar x={x + 11} y={y + 10} w={Math.min(w - 24, 44)} h={6} fill="#ffffff8c" />{children}</g>
const wave = [10, 22, 15, 28, 18, 8, 24, 30, 14, 20, 26, 12, 18, 30, 22, 10, 16, 26, 20, 12, 28, 16, 24, 14, 20, 30, 12, 22, 16, 26]
// The middle of a shot is cut out and the next one closes the gap.
const timeline = (
  <>
    <Panel x={28} y={24} w={424} h={232} r={18} />
    {Array.from({ length: 21 }, (_, i) => <rect key={i} x={48 + i * 19} y={i % 5 ? 46 : 40} width="2" height={i % 5 ? 8 : 14} rx="1" fill="#6d717e" />)}
    <Clip x={130} y={68} w={112} fill="#c87a34" /><Clip x={48} w={110} /><Clip x={158} w={88} fill="#4f92cd" />
    <g className="pd-cut" style={at(2.6, { '--y': '70px' })}><Clip x={246} w={70} fill="#4f92cd" /></g>
    <g className="pd-shift" style={at(3.2, { '--x': '70px' })}><Clip x={246} w={112} fill="#7a6bd8" /></g>
    <rect x="49" y="176" width="382" height="60" rx="8" fill="#275c3e" />{wave.map((h, i) => <rect key={i} x={58 + i * 12.4} y={206 - h * 0.8} width="6" height={h * 1.6} rx="3" fill="#6fd39a" />)}
    <path className="pd-flash" style={at(1.9)} d="M246 112v66" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <g className="pd-play"><path d="M239 34h14v12l-7 8-7-8z" fill={A} /><path d="M246 50v190" stroke={A} strokeWidth="3" /></g>
  </>
)

// Three wheels, three parts of the picture: shadows, midtones, highlights.
const wheel = Array.from({ length: 20 }, (_, i) => { const p = (k) => { const r = (k / 20) * Math.PI * 2; return `${(30 * Math.cos(r)).toFixed(2)} ${(30 * Math.sin(r)).toFixed(2)}` }; return <path key={i} d={`M${p(i)}A30 30 0 0 1 ${p(i + 1.08)}`} stroke={`hsl(${i * 18} 85% 58%)`} strokeWidth="7" fill="none" /> })
const hills = ['M70 124q80-46 170-8t170-22v66H70z', 'M70 146q110-40 200-8t140-14v36H70z']
const grading = (
  <>
    <linearGradient id="pd-sky" x2="0" y2="1"><stop stopColor="#6aa9e4" /><stop offset=".7" stopColor="#f9c78d" /></linearGradient><clipPath id="pd-frame"><rect x="70" y="20" width="340" height="140" rx="14" /></clipPath>
    <g clipPath="url(#pd-frame)">
      <rect x="70" y="20" width="340" height="140" fill="#8b8d92" /><circle cx="320" cy="62" r="17" fill="#a9abaf" />
      <g className="pd-from" style={at(3)}><rect x="70" y="20" width="340" height="140" fill="url(#pd-sky)" /><circle cx="320" cy="62" r="17" fill="#fff3cf" /></g>
      <path d={hills[0]} fill="#77797e" /><path className="pd-from" style={at(1.9)} d={hills[0]} fill="#e07b34" />
      <path d={hills[1]} fill="#5e6065" /><path className="pd-from" style={at(0.8)} d={hills[1]} fill="#7a2f2a" />
    </g>
    {[[130, 0.5, -11, 8], [240, 1.6, 12, 9], [350, 2.7, -9, -13]].map(([x, t, dx, dy]) => (
      <g key={x} transform={`translate(${x} 218)`}><circle r="42" fill="#fff" />{wheel}<circle className="pd-shift" style={at(t, { '--x': `${-dx}px`, '--y': `${-dy}px` })} cx={dx} cy={dy} r="7" fill="#24262d" /></g>
    ))}
  </>
)

// Faders move, meters answer.
const mixing = (
  <>
    <linearGradient id="pd-level" x2="0" y2="1"><stop stopColor="#ff5748" /><stop offset=".25" stopColor="#ffc64a" /><stop offset=".5" stopColor="#4fd587" /></linearGradient>
    {[0, 1, 2, 3].map((i) => {
      const x = 36 + i * 74
      return (
        <g key={i}>
          <rect x={x} y="24" width="64" height="232" rx="16" fill="#fff" /><rect x={x + 21} y="44" width="5" height="190" rx="2.5" fill="#efdcd8" />
          <rect x={x + 42} y="44" width="9" height="190" rx="4" fill="#efdcd8" /><rect className="pd-meter" style={{ '--d': `${1.3 + i * 0.27}s`, '--k': 0.5 + (i % 3) * 0.12 }} x={x + 42} y="44" width="9" height="190" rx="4" fill="url(#pd-level)" />
          <g className="pd-fader" style={{ '--d': `${4 + i * 0.7}s`, '--y': `${[44, -36, 30, -50][i]}px` }}><rect x={x + 9} y={[104, 150, 118, 170][i]} width="29" height="20" rx="6" fill={i === 1 ? A : '#3d404b'} /><rect x={x + 14} y={[113, 159, 127, 179][i]} width="19" height="2.5" rx="1" fill="#ffffffa6" /></g>
        </g>
      )
    })}
    <rect x="334" y="24" width="110" height="232" rx="16" fill="#fff" />
    {[356, 394].map((x, i) => <g key={x}><rect x={x} y="44" width="28" height="190" rx="7" fill="#efdcd8" /><rect className="pd-meter" style={{ '--d': `${1.7 + i * 0.2}s`, '--k': 0.62 }} x={x} y="44" width="28" height="190" rx="7" fill="url(#pd-level)" /></g>)}
    <path d={Array.from({ length: 11 }, (_, i) => `M354 ${60 + i * 16}h70`).join('')} stroke="#fff" strokeWidth="3" />
  </>
)

// Wide frames go in, the codec works, small ones come out.
const codecs = (
  <>
    <clipPath id="pd-in"><rect x="0" y="60" width="200" height="160" /></clipPath><clipPath id="pd-out"><rect x="290" y="60" width="152" height="160" /></clipPath><clipPath id="pd-name"><rect x="172" y="114" width="136" height="52" /></clipPath>
    <g clipPath="url(#pd-in)"><g className="pd-belt" style={{ '--x': '92px' }}>{[-60, 32, 124].map((x) => <g key={x}><rect x={x} y="92" width="82" height="96" rx="12" fill="#f1f1f3" /><path d={`M${x + 10} 170v-14l22-24 18 18 10-9 12 13v16z`} fill="#8d92a0" /><circle cx={x + 58} cy="116" r="8" fill={A} /></g>)}</g></g>
    <g clipPath="url(#pd-out)"><g className="pd-belt" style={{ '--x': '38px' }}>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={258 + i * 38} y="118" width="30" height="44" rx="8" fill={A} /><rect x={266 + i * 38} y="132" width="14" height="4" rx="2" fill="#fff" /><rect x={266 + i * 38} y="142" width="9" height="4" rx="2" fill="#ffffffa6" /></g>)}</g></g>
    <rect x="434" y="96" width="16" height="88" rx="8" fill="var(--pd-deep)" />
    <rect x="162" y="60" width="156" height="160" rx="30" fill="#fff" /><rect x="172" y="114" width="136" height="52" rx="16" fill="var(--pd-deep)" />
    <path d="M200 60v-16M227 60v-16M253 60v-16M280 60v-16M200 236v-16M227 236v-16M253 236v-16M280 236v-16" stroke="#a8756d" strokeWidth="7" strokeLinecap="round" />
    <g clipPath="url(#pd-name)"><Roll className="pd-roll4" words={['H.264', 'HEVC', 'ProRes', 'AAC']} x={240} y={149} step={60} size={26} fill="#fff" /></g>
  </>
)

/* ---------- Texelvane ---------- */

const plate = (y, fill, holes) => <><polygon points={points([[130, y - 48], [226, y], [130, y + 48], [34, y]])} fill={fill} stroke="#ffffff80" strokeWidth="2" />{holes?.map(([i, j]) => { const x = 130 + (i - j) * 24, t = y - 48 + (i + j) * 12; return <polygon key={`${i}${j}`} points={points([[x, t], [x + 24, t + 12], [x, t + 24], [x - 24, t + 12]])} fill="#f7e8f0" /> })}</>
const shade = { top: ['#b9a8ef', '#ff9a4d', '#ffe08a'], left: ['#7f69cb', '#e8623f', '#ffc56b'], right: ['#9a86dd', '#f2784a', '#ffd27a'] }
const paint = (n, keep) => (f, i, j) => keep(f, i, j) ? shade[f][n] : null
// Each layer that lands on the stack also lands on the model.
const layers = (
  <>
    {plate(206, '#8d78d6')}
    <g className="pd-from" style={at(0.9, { '--y': '-70px' })}>{plate(148, '#ff8a4a', [[0, 3], [1, 1], [2, 2], [3, 0]])}</g>
    <g className="pd-from" style={at(2.4, { '--y': '-70px' })}>{plate(90, '#ffd27a', [[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 3], [0, 2]])}</g>
    <IsoCube x={346} y={50} w={84} h={96} cell={paint(0, () => true)} />
    <IsoCube x={346} y={50} w={84} h={96} cell={paint(1, (f, i, j) => (i + j * 2) % 3 !== 1)} cellProps={(f, i, j) => ({ className: 'pd-pop', style: at(1.3 + (i + j) * 0.09) })} />
    <IsoCube x={346} y={50} w={84} h={96} cell={paint(2, (f, i, j) => (f === 'top' ? i === 2 && j !== 1 : f === 'left' ? i === 2 && j !== 1 : i === 0 && j !== 1))} cellProps={(f, i, j) => ({ className: 'pd-pop', style: at(2.8 + (i + j) * 0.09) })} />
  </>
)

// A light passes over the model and its shadows are written onto the flat map.
const net = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]]
const baking = (
  <>
    <radialGradient id="pd-ao"><stop offset=".3" stopColor="#efeaf7" /><stop offset="1" stopColor="#7d7399" /></radialGradient>
    <clipPath id="pd-bake"><rect x="28" y="30" width="190" height="220" rx="18" /></clipPath>
    <rect x="28" y="30" width="190" height="220" rx="18" fill={W} />
    <IsoCube x={123} y={62} w={69} h={84} cell={(f) => ({ top: '#d9d2ea', left: '#8a80a8', right: '#aea4c9' })[f]} />
    <g clipPath="url(#pd-bake)"><g className="pd-scan"><rect x="82" y="30" width="38" height="220" fill={A} opacity=".22" /><rect x="118" y="30" width="4" height="220" fill={A} /></g></g>
    <rect x="236" y="30" width="216" height="220" rx="18" fill={W} />
    {net.map(([i, j], n) => { const x = 249 + i * 48, y = 70 + j * 48; return (
      <g key={n}><rect x={x} y={y} width="45" height="45" rx="5" fill="none" stroke={L} strokeWidth="2" strokeDasharray="4 4" />
        <Pop t={0.7 + n * 0.3}><rect x={x - 1.5} y={y - 1.5} width="48" height="48" rx="6" fill="url(#pd-ao)" /></Pop>
        <Pop t={3.3 + n * 0.08}><rect x={x + 2} y={y + 2} width="41" height="41" rx="4" fill="none" stroke={A} strokeWidth="3.5" /></Pop></g>
    ) })}
  </>
)

// Specks of noise in eight sets, each a single shape; the sets clear one after another.
const grain = Array.from({ length: 8 }, (_, set) => {
  let n = set * 7919 + 17
  const next = (max) => { n = (n * 1103515245 + 12345) % 2147483648; return Math.floor((n / 2147483648) * max) }
  return Array.from({ length: 95 }, () => `M${32 + next(52) * 8} ${24 + next(29) * 8}h8v8h-8z`).join('')
})
// Light leaves the lamp, bounces, and the grain settles into a clean picture.
const tracing = (
  <>
    <radialGradient id="pd-ball" cx=".32" cy=".28" r=".85"><stop stopColor="#fff0c9" /><stop offset=".22" stopColor="#ffa75a" /><stop offset=".62" stopColor="#d8433f" /><stop offset="1" stopColor="#4a1a4c" /></radialGradient>
    <linearGradient id="pd-room" x2="0" y2="1"><stop stopColor="#c8b6f7" /><stop offset="1" stopColor="#f0e7ff" /></linearGradient>
    <clipPath id="pd-view"><rect x="32" y="24" width="416" height="232" rx="18" /></clipPath>
    <g clipPath="url(#pd-view)">
      <rect x="32" y="24" width="416" height="232" fill="url(#pd-room)" /><rect x="32" y="196" width="416" height="60" fill="#ab95e6" /><ellipse cx="292" cy="214" rx="84" ry="13" fill="#4b358f" opacity=".45" />
      <circle cx="270" cy="146" r="68" fill="url(#pd-ball)" />
      {grain.map((d, i) => <path key={i} className="pd-grain" style={at(1 + i * 0.4)} d={d} fill={['#fff', '#6a55b8', '#ffb469', '#4b358f', '#8d7bd0', '#ffdca6', '#6a55b8', '#f6f1ff'][i]} />)}
      <rect x="62" y="42" width="66" height="14" rx="7" fill="#ffb020" />
      {['M96 58L222 98L330 24', 'M104 58L212 136L128 220L60 150', 'M110 58L232 90L420 60'].map((d, i) => <path key={d} className="pd-ray" style={at(0.3 + i * 0.35)} d={d} pathLength="1" fill="none" stroke="#ff8a1f" strokeWidth="3" strokeLinejoin="round" />)}
    </g>
  </>
)

// The material comes apart into the maps an engine reads.
const tiles = (x, y, p) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => <rect key={`${i}${j}`} x={x + 6 + i * 29} y={y + 6 + j * 29} width="26" height="26" rx="4" {...p(i, j)} />))
const maps = [
  [248, 40, '#ffd27a', (i, j) => ({ fill: (i + j) % 2 ? '#c65fc9' : '#a04bbd' })],
  [350, 40, '#6f74e8', (i, j) => ({ fill: '#8b8ff5', stroke: (i + j) % 2 ? '#ff9ad5' : '#7fe0f0', strokeWidth: 2.5 })],
  [248, 146, '#3b3b42', (i, j) => ({ fill: ['#9b9ba3', '#c9c9cf', '#7b7b84'][(i * 2 + j) % 3] })],
  [350, 146, '#f4f2f8', () => ({ fill: '#17141f' })],
]
const exporting = (
  <>
    <radialGradient id="pd-orb" cx=".3" cy=".26" r=".9"><stop stopColor="#fbe3ff" /><stop offset=".3" stopColor="#d873d6" /><stop offset=".75" stopColor="#7a3aa8" /><stop offset="1" stopColor="#32135c" /></radialGradient>
    {maps.map(([x, y, fill, p], n) => <g key={n} className="pd-from pd-out-of" style={at(0.5 + n * 0.45, { '--x': `${130 - x - 47}px`, '--y': `${140 - y - 47}px` })}><rect x={x} y={y} width="96" height="96" rx="12" fill={fill} />{tiles(x + 0.5, y + 0.5, p)}</g>)}
    <circle cx="126" cy="140" r="84" fill="url(#pd-orb)" />
    <g fill="none" stroke="#ffd27a" strokeWidth="3.5" opacity=".8"><path d="M44 120q82 34 164 0M58 90q68 26 136 0M46 166q80 32 160 0M126 56v168M84 67q-34 73 0 146M168 67q34 73 0 146" /></g>
  </>
)

export const scenes = {
  docqora: [write, equation, review, pdf],
  mirrorforge: [lens, starts, plugs, board],
  qmetiooma: [tor, block, ghost, panic],
  studioultra: [timeline, grading, mixing, codecs],
  texelvane: [layers, baking, tracing, exporting],
}
