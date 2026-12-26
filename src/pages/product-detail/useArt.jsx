import { at, Bar, IsoCube, Label, points, Pop } from './pieces.jsx'

// One drawing for each use of each product, 560 by 400. It plays once when its sheet comes to the front.
const A = 'var(--pd-a)', B = 'var(--pd-b)', L = 'var(--pd-l)', W = 'var(--pd-w)', T = 'var(--pd-t)', D = 'var(--pd-deep)'
const Slab = ({ x, y, w, h, r = 18, fill = W, children, ...rest }) => (
  <g {...rest}><rect x={x + 8} y={y + 16} width={w - 16} height={h} rx={r} fill={D} opacity=".18" /><rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />{children}</g>
)
const Tick = ({ x, y, k = 1, stroke = '#fff' }) => <path d={`M${x - 7 * k} ${y}l${5 * k} ${5 * k} ${9 * k}${-10 * k}`} fill="none" stroke={stroke} strokeWidth={3 * k} strokeLinecap="round" strokeLinejoin="round" />
const Terminal = ({ x, y, w, h, children }) => (
  <Slab x={x} y={y} w={w} h={h} fill="#211b36"><path d={`M${x} ${y + 40}h${w}`} stroke="#ffffff1f" strokeWidth="2" /><path d={`M${x + 20} ${y + 14}l7 6-7 6M${x + 33} ${y + 27}h11`} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />{children}</Slab>
)
const Prompt = ({ x, y }) => <path d={`M${x} ${y - 6}l6 6-6 6`} fill="none" stroke={B} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

/* ---------- Docqora ---------- */

const thesis = (
  <>
    <rect x="48" y="76" width="464" height="276" rx="18" fill={D} />
    {[14, 7].map((d) => <rect key={d} x="58" y={56 + d} width="444" height="276" rx="12" fill={L} stroke="#fff" />)}
    <rect x="58" y="56" width="222" height="276" rx="12" fill="#fff" /><rect x="280" y="56" width="222" height="276" rx="12" fill="#fff" />
    <path d="M280 56v276" stroke={L} strokeWidth="3" />
    <Label x={84} y={100} size={24}>Contents</Label>
    {[[0, 92], [18, 74], [18, 96], [0, 84], [18, 66], [18, 88], [0, 70]].map(([d, w], i) => (
      <g key={i}><Bar x={84 + d} y={126 + i * 26} w={w} fill={d ? L : T} t={0.3 + i * 0.12} /><path d={`M${96 + d + w} ${131 + i * 26}H${226}`} stroke={L} strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round" /><Bar x={236} y={126 + i * 26} w={16} fill={A} t={0.6 + i * 0.12} /></g>
    ))}
    <Bar x={306} y={84} w={104} h={13} fill={T} t={0.7} />{[164, 148, 158].map((w, i) => <Bar key={w} x={306} y={114 + i * 17} w={w} t={0.9 + i * 0.12} />)}
    <Pop t={1.4}><rect x="306" y="172" width="170" height="56" rx="12" fill="var(--pd-tint)" /><Label x={391} y={208} size={24} anchor="middle" weight={500}>a² + b² = c²</Label></Pop>
    <Bar x={306} y={244} w={152} t={1.7} /><Bar x={306} y={261} w={96} t={1.8} /><circle cx="414" cy="260" r="5" fill={B} />
    <Bar x={306} y={286} w={60} h={2.5} fill={T} t={2} /><circle cx="311" cy="304" r="5" fill={B} /><Bar x={324} y={301} w={128} h={7} t={2.1} />
    <g className="pd-from" style={at(0.9, { '--y': '-90px' })}><path d="M452 44h26v84l-13-13-13 13z" fill={B} /></g>
  </>
)

const clause = (y, w, keep, t) => (
  <g key={y}>
    <rect x="124" y={y} width="5" height="42" rx="2.5" fill={keep ? A : '#e2503f'} />
    <Bar x={144} y={y + 3} w={w} h={9} /><rect className="pd-write" style={at(t)} x="140" y={y + 6} width={w + 8} height="3" rx="1.5" fill="#e2503f" />
    <Bar x={144} y={y + 26} w={w + 34} h={11} fill={A} t={t + 0.2} />
    <Pop t={t + 0.5}><rect x="386" y={y} width="42" height="42" rx="13" fill={keep ? A : '#e2503f'} />{keep ? <Tick x={407} y={y + 21} /> : <path d={`M400 ${y + 14}l14 14m0-14l-14 14`} stroke="#fff" strokeWidth="3" strokeLinecap="round" />}</Pop>
  </g>
)
const contract = (
  <>
    <rect x="122" y="42" width="340" height="334" rx="18" fill="#fff" opacity=".55" transform="rotate(4 292 209)" />
    <Slab x={102} y={30} w={350} h={338}>
      <Label x={124} y={72} size={25}>Agreement</Label>
      {clause(94, 176, true, 0.4)}{clause(154, 142, false, 1.1)}{clause(214, 164, true, 1.8)}
      <path d="M124 340h190" stroke={T} strokeWidth="2.5" opacity=".5" />
      <path className="pd-sign" style={at(2.8)} pathLength="1" d="M134 326c10-34 26-48 28-32s-16 40-6 36 18-28 24-28-6 26 2 26 14-22 20-22-2 20 6 20 14-30 22-30-4 30 6 28 18-14 34-14" fill="none" stroke={D} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </Slab>
    <g className="pd-from" style={at(2.7, { '--x': '-130px', '--y': '6px' })}><g transform="rotate(27 272 306)"><path d="M272 306l16-34 118-84a12 12 0 0 1 17 3l8 12a12 12 0 0 1-3 17l-120 82z" fill={B} /><path d="M272 306l16-34 20 30z" fill={T} /></g></g>
  </>
)

const scripts = [['अ', 'Hindi', 50, 34, A, '#fff'], ['ก', 'Thai', 288, 52, '#fff', T], ['あ', 'Japanese', 50, 202, '#fff', T], ['ع', 'Arabic', 288, 220, B, T]]
const languages = scripts.map(([glyph, name, x, y, fill, ink], i) => (
  <g key={name} className="pd-from" style={at(0.15 + i * 0.16, { '--y': '46px' })}>
    <Slab x={x} y={y} w={222} h={150} r={24} fill={fill}><text x={x + 60} y={y + 104} fontSize="84" textAnchor="middle" fill={ink}>{glyph}</text><Label x={x + 206} y={y + 126} size={20} fill={ink} anchor="end">{name}</Label></Slab>
  </g>
))

/* ---------- MirrorForge ---------- */

const plane = (y, fill, edge, from, children) => (
  <g className="pd-shift" style={at(0.5, { '--y': `${from}px` })}>
    <g transform={`matrix(.9 .32 -.9 .32 236 ${y + 12})`}><rect width="190" height="190" rx="18" fill={edge} /></g>
    <g transform={`matrix(.9 .32 -.9 .32 236 ${y})`}><rect width="190" height="190" rx="18" fill={fill} />{children}</g>
  </g>
)
const exploded = (
  <>
    {plane(244, '#fff', '#b9b2ef', -104, [0, 1, 2].map((i) => [0, 1, 2].map((j) => <rect key={`${i}${j}`} x={18 + i * 54} y={18 + j * 54} width="46" height="46" rx="9" fill={(i + j) % 3 ? '#dcd8fb' : A} />)))}
    {plane(136, '#1c1a58', '#0f0e38', 0, <path d="M44 62l-22 24 22 24M146 62l22 24-22 24M70 62h50M70 86h36M70 110h54M70 134h26" fill="none" stroke={B} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />)}
    {plane(28, '#fff', '#b9b2ef', 104, <><rect x="16" y="16" width="158" height="22" rx="8" fill="#dcd8fb" /><rect x="16" y="48" width="96" height="78" rx="10" fill={A} /><rect x="122" y="48" width="52" height="78" rx="10" fill="#ffb469" /><rect x="16" y="136" width="158" height="38" rx="10" fill={B} /></>)}
    {[['Screen', 89], ['Logic', 197], ['Data', 305]].map(([name, y], i) => <g key={name} className="pd-from" style={at(1.1 + i * 0.15, { '--x': '-24px' })}><path d={`M414 ${y}h24`} stroke={D} strokeWidth="3" strokeLinecap="round" /><Label x={450} y={y + 7} size={21}>{name}</Label></g>)}
  </>
)

const parts = [[18, 18, 184, 34, '#1c1a58'], [18, 62, 114, 92, A], [142, 62, 60, 92, '#ffb469'], [18, 164, 60, 72, B], [88, 164, 114, 72, '#b7aeff']]
const prototype = (
  <>
    <Slab x={36} y={44} w={220} h={254} fill="#f1efff">{parts.map(([x, y, w, h], i) => <rect key={i} x={36 + x} y={44 + y} width={w} height={h} rx="11" fill="none" stroke={D} strokeWidth="2.5" strokeDasharray="7 6" />)}</Slab>
    <Slab x={304} y={100} w={220} h={254} fill="#fff" />
    {parts.map(([x, y, w, h, fill], i) => <g key={i} className="pd-from" style={at(0.5 + i * 0.32, { '--x': '-268px', '--y': '-56px' })}><rect x={304 + x} y={100 + y} width={w} height={h} rx="11" fill={fill} /></g>)}
  </>
)

// The first bytes of a PNG file: its signature, its header chunk, and a picture 256 by 256.
const bytes = ['89 50 4E 47', '0D 0A 1A 0A', '00 00 00 0D', '49 48 44 52', '00 00 01 00', '00 00 01 00']
const formats = (
  <>
    <Slab x={36} y={36} w={286} h={326} fill="#fff" />
    {[['Signature', A, '#e4e0ff'], ['Header', '#0e86b4', '#d5f2fd'], ['Image Size', '#b85c00', '#ffeccf']].map(([name, ink, pale], i) => {
      const y = 52 + i * 100, t = 0.4 + i * 0.7
      return (
        <g key={name}>
          <rect className="pd-write" style={at(t)} x="52" y={y} width="254" height="92" rx="14" fill={pale} />
          {[0, 1].map((r) => bytes[i * 2 + r].split(' ').map((b, c) => <text key={`${r}${c}`} x={82 + c * 65} y={y + 38 + r * 34} fontSize="24" fontWeight="600" textAnchor="middle" fontFamily="ui-monospace,Consolas,monospace" fill={ink}>{b}</text>))}
          <rect className="pd-write" style={at(t + 0.35)} x="306" y={y + 44} width="48" height="4" fill={ink} />
          <Pop t={t + 0.6}><Slab x={352} y={y + 18} w={172} h={56} r={16} fill={ink}><Label x={438} y={y + 53} size={21} fill="#fff" anchor="middle">{name}</Label></Slab></Pop>
        </g>
      )
    })}
  </>
)

/* ---------- Q-metiooma ---------- */

const Ad = ({ x, y, w, h }) => <><rect x={x} y={y} width={w} height={h} rx="12" fill="#ff5a4f" /><Label x={x + w / 2} y={y + h / 2 + 9} size={26} fill="#fff" anchor="middle" weight={700}>Ad</Label></>
const everyday = (
  <>
    <Slab x={48} y={34} w={464} h={420} r={22}>
      <rect x="66" y="50" width="120" height="30" rx="10" fill="var(--pd-tint)" /><Bar x={82} y={61} w={70} fill={A} /><rect x="200" y="50" width="294" height="30" rx="10" fill="#f3f6e8" /><Bar x={218} y={61} w={128} />
      <Bar x={84} y={106} w={250} h={18} fill={T} />
      <g className="pd-gone" style={at(1.2)}><Ad x={84} y={142} w={392} h={74} /></g>
      <g className="pd-shift" style={at(1.55, { '--y': '88px' })}>
        <rect x="84" y="142" width="240" height="150" rx="14" fill="#cfe98a" /><path d="M84 262l64-62 48 40 40-30 88 66v2a14 14 0 0 1-14 14H98a14 14 0 0 1-14-14z" fill="#7da516" /><circle cx="272" cy="180" r="15" fill="#fff6b8" />
        {[136, 120, 130, 104, 126, 84].map((w, i) => <Bar key={i} x={342} y={146 + i * 25} w={w} h={9} t={2 + i * 0.09} />)}
        <g className="pd-gone" style={at(1.7)}><Ad x={342} y={142} w={134} h={150} /></g>
        <Bar x={84} y={314} w={380} h={9} /><Bar x={84} y={336} w={330} h={9} /><Bar x={84} y={358} w={362} h={9} />
      </g>
    </Slab>
  </>
)

const onion = (x, y, k) => <g transform={`translate(${x} ${y}) scale(${k})`} fill="none" stroke={B} strokeWidth="2.6" strokeLinecap="round"><path d="M0 -14c2 6 13 7 13 17a13 11 0 0 1-26 0c0-10 11-11 13-17zM0 -4c1 3 6 4 6 8a6 6 0 0 1-12 0c0-4 5-5 6-8z" /></g>
const sensitive = (
  <>
    <Slab x={36} y={30} w={400} h={258} fill="#fff"><rect x="54" y="46" width="110" height="28" rx="9" fill="var(--pd-tint)" /><Bar x={68} y={56} w={62} /><Bar x={58} y={98} w={200} h={13} /><Bar x={58} y={126} w={300} /></Slab>
    <g className="pd-from" style={at(0.3, { '--y': '150px' })}>
      <Slab x={100} y={92} w={424} h={278} r={22} fill={T}>
        <rect x="118" y="108" width="196" height="42" rx="13" fill="#ffffff1f" />{onion(142, 130, 1)}<Label x={166} y={137} size={21} fill="#fff">Tor Window</Label>
        <rect x="118" y="164" width="388" height="52" rx="16" fill="#fff" /><circle cx="146" cy="188" r="9" fill="none" stroke={A} strokeWidth="3.5" /><path d="M153 195l7 7" stroke={A} strokeWidth="3.5" strokeLinecap="round" /><Bar x={174} y={185} w={170} h={10} fill={T} t={1.1} />
        {[0, 1, 2].map((i) => <g key={i} className="pd-from" style={at(2 + i * 0.18, { '--y': '24px' })}><rect x="118" y={232 + i * 43} width="32" height="32" rx="10" fill={i ? '#ffffff24' : B} /><Bar x={164} y={237 + i * 43} w={[190, 150, 214][i]} h={9} fill="#ffffffd9" /><Bar x={164} y={253 + i * 43} w={[270, 300, 240][i]} h={7} fill="#ffffff59" /></g>)}
      </Slab>
    </g>
  </>
)

const Person = ({ x, y, fill, ink }) => <><rect x={x} y={y} width="76" height="76" rx="22" fill={fill} /><circle cx={x + 38} cy={y + 29} r="12" fill={ink} /><path d={`M${x + 16} ${y + 62}a22 19 0 0 1 44 0z`} fill={ink} /></>
const shared = (
  <>
    <ellipse cx="280" cy="352" rx="240" ry="14" fill={D} opacity=".2" />
    <rect x="76" y="34" width="408" height="282" rx="22" fill={T} /><rect x="90" y="48" width="380" height="254" rx="11" fill="#fff" />
    <path d="M30 316h500l-14 24a14 14 0 0 1-12 7H56a14 14 0 0 1-12-7z" fill="#f2f6e2" /><path d="M30 316h500v7H30z" fill="#a9b592" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x="112" y={70 + i * 55} width="216" height="44" rx="13" fill="none" stroke={L} strokeWidth="2.5" strokeDasharray="6 6" />
        <g className="pd-flee" style={at(1.1 + i * 0.28, { '--x': '90px', '--y': '0px' })}><rect x="112" y={70 + i * 55} width="216" height="44" rx="13" fill="var(--pd-tint)" /><rect x="122" y={80 + i * 55} width="24" height="24" rx="8" fill={A} /><Bar x={158} y={87 + i * 55} w={[120, 92, 140, 104][i]} h={9} fill="#8c9b62" /></g>
      </g>
    ))}
    <Person x={364} y={78} fill="#eef2e0" ink="#a9b592" /><Pop t={2.6}><Person x={364} y={184} fill={B} ink={T} /><g><circle cx="438" cy="188" r="15" fill={A} /><Tick x={437} y={188} k={0.9} /></g></Pop>
  </>
)

/* ---------- Studio Ultra ---------- */

const tracks = [['Titles', '#ff8a7a', [[0, 96], [250, 90]]], ['Captions', '#ffc64a', [[40, 70], [118, 84], [210, 60], [278, 72]]], ['Music', '#6fd39a', [[0, 366]]], ['Archive', '#7fb4e6', [[0, 142], [148, 98], [252, 114]]]]
const documentary = (
  <>
    <linearGradient id="pu-old" x2="0" y2="1"><stop stopColor="#d9cbb2" /><stop offset="1" stopColor="#f3e8d3" /></linearGradient><clipPath id="pu-view"><rect x="122" y="32" width="316" height="168" rx="16" /></clipPath>
    <rect x="130" y="38" width="300" height="178" rx="16" fill={D} opacity=".22" />
    <g clipPath="url(#pu-view)"><rect x="122" y="22" width="316" height="178" fill="url(#pu-old)" /><circle cx="366" cy="70" r="20" fill="#fff8e8" /><path d="M122 136l74-58 58 44 50-32 134 72v60H122z" fill="#a08d6e" /><path d="M122 168q90-40 180-12t136-10v60H122z" fill="#6d5d45" /></g>
    <g className="pd-from" style={at(1.2, { '--x': '-40px' })}><Label x={146} y={74} size={27} fill="#3d3222">Part One</Label></g>
    <Pop t={1.8}><rect x="184" y="160" width="192" height="26" rx="9" fill="#24262d" /><Bar x={200} y={169} w={160} fill="#fff" /></Pop>
    <Slab x={28} y={214} w={504} h={168} r={20} />
    {tracks.map(([name, fill, clips], n) => (
      <g key={name}><Label x={46} y={245 + n * 38} size={18} fill="#fff" weight={500}>{name}</Label>
        {clips.map(([x, w], i) => <g key={x} className="pd-from" style={at(0.3 + n * 0.16 + i * 0.07, { '--x': '70px' })}><rect x={148 + x} y={225 + n * 38} width={w} height="28" rx="8" fill={fill} />
          {name === 'Music' && Array.from({ length: 28 }, (_, k) => <rect key={k} x={158 + k * 12.6} y={239 + n * 38 - [4, 8, 6, 10, 7][(k * 3) % 5]} width="5" height={[8, 16, 12, 20, 14][(k * 3) % 5]} rx="2.5" fill="#1f6b41" />)}</g>)}
      </g>
    ))}
  </>
)

const stripes = (y, lean) => [0, 1, 2, 3, 4, 5].map((i) => <polygon key={i} points={points([[78 + i * 76, y], [116 + i * 76, y], [116 + i * 76 - lean, y + 42], [78 + i * 76 - lean, y + 42]])} fill="#fff" />)
const film = (
  <>
    <clipPath id="pu-arm"><rect x="66" y="44" width="428" height="42" rx="10" /></clipPath><clipPath id="pu-arm2"><path d="M66 90h428v42H66z" /></clipPath>
    <rect x="76" y="112" width="408" height="270" rx="22" fill={D} opacity=".22" />
    <path d="M66 90h428v254a22 22 0 0 1-22 22H88a22 22 0 0 1-22-22z" fill={W} /><g clipPath="url(#pu-arm2)">{stripes(90, -26)}</g>
    <g className="pd-clap" style={at(0.5)}><rect x="66" y="44" width="428" height="42" rx="10" fill={W} /><g clipPath="url(#pu-arm)">{stripes(44, 26)}</g></g>
    {['Cut', 'Grade', 'Mix'].map((name, i) => (
      <g key={name} className="pd-from" style={at(1.3 + i * 0.3, { '--y': '26px' })}>
        <rect x={86 + i * 132} y="152" width="124" height="194" rx="16" fill="#3a3d47" /><Label x={148 + i * 132} y={330} size={23} fill="#fff" anchor="middle">{name}</Label>
      </g>
    ))}
    <g className="pd-shift" style={at(2.2, { '--x': '-9px' })}><rect x="100" y="180" width="44" height="100" rx="10" fill="#7fb4e6" /></g><g className="pd-shift" style={at(2.2, { '--x': '9px' })}><rect x="152" y="180" width="44" height="100" rx="10" fill="#4f92cd" /></g>
    {['#7a2f2a', '#e07b34', '#ffd79a'].map((c, i) => <Pop key={c} t={2.4 + i * 0.14}><rect x="232" y={246 - i * 33} width="96" height="28" rx="9" fill={c} /></Pop>)}
    {[62, 96, 74, 46].map((h, i) => <rect key={h} className="pd-raise" style={at(2.7 + i * 0.1)} x={366 + i * 24} y={280 - h} width="16" height={h} rx="6" fill={i === 1 ? A : '#6fd39a'} />)}
  </>
)

const automation = (
  <>
    <Terminal x={32} y={30} w={356} h={258}>
      {[0, 1, 2].map((i) => <g key={i}><Prompt x={54} y={104 + i * 66} /><Bar x={74} y={98 + i * 66} w={[176, 204, 152][i]} h={11} fill="#ffffffd9" t={0.3 + i * 1.1} /><Bar x={74} y={122 + i * 66} w={250} h={9} fill="#ffffff24" /><Bar x={74} y={122 + i * 66} w={250} h={9} fill={A} t={0.8 + i * 1.1} /></g>)}
    </Terminal>
    {[['#7fb4e6', '#3f7fb8'], ['#ffc79a', '#c87a34'], ['#b9afff', '#6a5bd0']].map(([sky, land], i) => {
      const x = 196 + i * 82, y = 212 + i * 26
      return <g key={i} className="pd-from" style={at(1.4 + i * 1.1, { '--x': '-60px', '--y': '-70px' })}><Slab x={x} y={y} w={164} h={104} r={18} fill={sky}><path d={`M${x} ${y + 80}l44-36 34 26 28-18 58 34a18 18 0 0 1-18 18H${x + 18}a18 18 0 0 1-18-18z`} fill={land} /><rect x={x + 116} y={y + 12} width="34" height="34" rx="11" fill="#fff" /><Tick x={x + 132} y={y + 29} stroke={D} /></Slab></g>
    })}
  </>
)

/* ---------- Texelvane ---------- */

const blocks = {
  grass: { top: ['#8fd6a0', '#7cc98f', '#a5e2b1'], left: ['#a9744f', '#96643f', '#b98360'], right: ['#c48c65', '#b27a54', '#d29d77'] },
  water: { top: ['#7fd0f4', '#9bdcf8', '#68c3ec'], left: ['#4a9fcb', '#3f92bf', '#58abd6'], right: ['#5db1da', '#50a5cf', '#6cbce3'] },
  crate: { top: ['#ffd27a', '#f8bf5c', '#ffdc97'], left: ['#d9823a', '#e8934a', '#c9742e'], right: ['#f0a052', '#f8ae62', '#e29145'] },
}
const block = (kind, i, j, up, t) => <Pop key={`${i}${j}${up}`} t={t}><IsoCube x={280 + (i - j) * 72} y={112 + (i + j) * 36 - up * 58} w={72} h={58} cell={(f, c, r) => blocks[kind][f][kind !== 'grass' || f === 'top' || r ? (c * 2 + r * 5 + i) % 3 : 0]} /></Pop>
const game = (
  <>
    <g transform="translate(39 38) scale(.86)">
    <polygon points="280,150 508,264 280,378 52,264" fill={D} opacity=".16" />
    {[0, 1, 2].map((i) => [0, 1, 2].map((j) => block((i === 1 && j === 2) || (i === 2 && j === 1) || (i === 2 && j === 2) ? 'water' : 'grass', i, j, 0, 0.1 + (i + j) * 0.14)))}
    {block('crate', 0, 0, 1, 1.2)}{block('crate', 1, 0, 1, 1.4)}{block('crate', 0, 1, 1, 1.6)}{block('crate', 0, 0, 2, 1.9)}
    </g>
  </>
)

const vase = 'M-34 0h68c5 0 7 7 3 11-9 9-9 25 3 40 16 20 38 40 38 86 0 58-22 95-36 104a12 12 0 0 1-7 2h-70a12 12 0 0 1-7-2c-14-9-36-46-36-104 0-46 22-66 38-86 12-15 12-31 3-40-4-4-2-11 3-11z'
const product = (
  <>
    <linearGradient id="pu-metal"><stop stopColor="#8a5a1c" /><stop offset=".2" stopColor="#ffe6a6" /><stop offset=".38" stopColor="#d8a03e" /><stop offset=".68" stopColor="#a56c1e" /><stop offset=".86" stopColor="#f6cf7c" /><stop offset="1" stopColor="#7d4f16" /></linearGradient>
    <linearGradient id="pu-wood"><stop stopColor="#6e3a1f" /><stop offset=".35" stopColor="#c07a4a" /><stop offset="1" stopColor="#59290f" /></linearGradient>
    <linearGradient id="pu-glaze"><stop stopColor="#5b48b8" /><stop offset=".3" stopColor="#b8aaff" /><stop offset="1" stopColor="#43319a" /></linearGradient>
    <linearGradient id="pu-clay"><stop stopColor="#c4bcd3" /><stop offset=".3" stopColor="#f6f3fb" /><stop offset="1" stopColor="#a79dbb" /></linearGradient>
    <clipPath id="pu-vase"><path d={vase} /></clipPath>
    <path d="M0 296h560v104H0z" fill="#ffffff80" />
    {[['metal', 116, 92, 0.94, 0.7], ['wood', 444, 92, 0.94, 2.1], ['glaze', 280, 64, 1.18, 1.4]].map(([name, x, y, k, t]) => (
      <g key={name}><ellipse cx={x + 10} cy={y + 241 * k} rx={84 * k} ry={13 * k} fill={D} opacity=".24" />
        <g transform={`translate(${x} ${y}) scale(${k})`}>
          <path d={vase} fill={`url(#pu-${name})`} />
          <g clipPath="url(#pu-vase)" fill="none">
            {name === 'wood' && <path d="M-60 60q30 60 4 190M-38 40q28 90 8 210M-14 20q26 110 2 230M10 20q22 100 4 230M34 50q24 80 4 200M58 80q18 70-4 160" stroke="#4d2410" strokeOpacity=".5" strokeWidth="3" />}
            {name === 'glaze' && <><path d="M-90 -10h180v138q-22 26-45 4t-45 8-45-6-45 4z" fill="#fff" fillOpacity=".9" /><path d="M-36 110q-24 14-26 50" stroke="#fff" strokeOpacity=".8" strokeWidth="8" strokeLinecap="round" /></>}
            {name === 'metal' && <path d="M-90 58h180M-90 206h180" stroke="#6e4310" strokeOpacity=".55" strokeWidth="4" />}
          </g>
          <g className="pd-gone" style={at(t)}><path d={vase} fill="url(#pu-clay)" /></g>
        </g></g>
    ))}
  </>
)

const orbs = [['#ffe3b0', '#e0701f'], ['#e4dcff', '#6a45c4'], ['#c9f3e6', '#128a78'], ['#ffd3e4', '#cc3f7d'], ['#f3f3f7', '#74748a'], ['#d3ecff', '#2c7fc4']]
const technical = (
  <>
    <defs>{orbs.map(([light, dark], i) => <radialGradient key={dark} id={`pu-orb${i}`} cx=".34" cy=".28" r=".85"><stop stopColor={light} /><stop offset="1" stopColor={dark} /></radialGradient>)}</defs>
    <Terminal x={32} y={28} w={372} h={196}>{[0, 1].map((i) => <g key={i}><Prompt x={54} y={96 + i * 32} /><Bar x={74} y={91 + i * 32} w={[214, 168][i]} h={10} fill="#ffffffd9" t={0.3 + i * 1.3} /></g>)}</Terminal>
    {orbs.map((_, i) => {
      const x = 192 + (i % 3) * 114, y = 152 + Math.floor(i / 3) * 114
      return <g key={i}><Slab x={x} y={y} w={104} h={104} r={22} fill="#fff" /><circle cx={x + 52} cy={y + 52} r="35" fill="none" stroke={L} strokeWidth="2.5" strokeDasharray="6 6" /><Pop t={0.9 + i * 0.3}><circle cx={x + 52} cy={y + 52} r="37" fill={`url(#pu-orb${i})`} /></Pop></g>
    })}
  </>
)

export const useArt = {
  docqora: [thesis, contract, languages],
  mirrorforge: [exploded, prototype, formats],
  qmetiooma: [everyday, sensitive, shared],
  studioultra: [documentary, film, automation],
  texelvane: [game, product, technical],
}
