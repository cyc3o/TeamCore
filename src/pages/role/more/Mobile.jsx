import { Camera, CaretLeft, ChatCircle, Check, Cloud, Coffee, Compass, EnvelopeSimple, GearSix, Heart, MusicNote, Phone, Sun, Wallet } from '@phosphor-icons/react'
import { Amount, Fee, Mark, To } from '../../careers/actKit.jsx'
import { Lines, Tick, at } from '../workKit.jsx'
import './mobile.css'

// Everything drawn for this role.
// stage: [component, class prefix] for the top of its page; work: three [title, drawing] for its "doing" list;
// emblem: five [piece, [from x, from y]] on 160 x 160; act: its turn on the careers page's payment screen (64 x 44 em).

const icons = [
  [Compass, '#5aa2ff', '#2558d8'], [Heart, '#ff8fb0', '#d63764'], [Cloud, '#8fd0ff', '#2c86d6'],
  [Camera, '#8b93a7', '#454d63'], [Coffee, '#ff9a5c', '#cf4f16'], [Wallet, '#5fd0a4', '#0b8462'],
  [MusicNote, '#b59bff', '#6d4aff'], [GearSix, '#a9b2c4', '#667089'], [Sun, '#ffd071', '#d98a08'],
]
const Icon = ({ of: [Glyph, a, b], className = '' }) => <span className={`ro-moicon ${className}`} style={{ background: `linear-gradient(160deg,${a},${b})` }}><Glyph weight="fill" /></span>

const Cup = () => (
  <svg viewBox="0 0 200 270">
    <defs>
      <linearGradient id="ro-mo-paper"><stop stopColor="#fff" /><stop offset=".45" stopColor="#fffaf5" /><stop offset="1" stopColor="#ecd3c2" /></linearGradient>
      <linearGradient id="ro-mo-band"><stop stopColor="#f0783c" /><stop offset=".4" stopColor="#dd5f22" /><stop offset="1" stopColor="#9c380b" /></linearGradient>
      <linearGradient id="ro-mo-lid"><stop stopColor="#6d3a22" /><stop offset=".35" stopColor="#5a2c17" /><stop offset="1" stopColor="#33150a" /></linearGradient>
    </defs>
    <path d="M22 62h156l-21 190a14 14 0 0 1-14 12H57a14 14 0 0 1-14-12z" fill="url(#ro-mo-paper)" />
    <path d="M28.700 122h142.600l-9.300 84H38z" fill="url(#ro-mo-band)" />
    <path d="M100 186c-20-10-22-32-4-46 18 12 22 32 4 46zM99 180V152" fill="#ffe3d1" stroke="#c44c14" strokeWidth="3" strokeLinecap="round" />
    <path d="M36 14a10 10 0 0 1 10-9h108a10 10 0 0 1 10 9l5 26H31z" fill="url(#ro-mo-lid)" /><rect x="12" y="38" width="176" height="28" rx="12" fill="url(#ro-mo-lid)" /><path d="M24 46h70" stroke="#fff" strokeOpacity=".28" strokeWidth="4" strokeLinecap="round" /><path d="M54 14h40" stroke="#fff" strokeOpacity=".22" strokeWidth="4" strokeLinecap="round" />
  </svg>
)

// One icon on the home screen is touched and opens into its app; a finger picks a size, the cup answers, the order is placed, and the app goes back into its icon.
const Stage = () => (
  <div className="ro-moroom">
    <div className="ro-mophone">
      {[0, 1, 2, 3].map((k) => <i key={k} className="ro-mocase" style={{ '--k': k }} />)}
      <div className="ro-mohome">
        <i className="ro-moisle" />
        <div className="ro-mogrid">{icons.map((icon, k) => <Icon key={k} of={icon} className={k === 4 ? 'ro-mopick' : ''} />)}</div>
        <div className="ro-modock">{[[Phone, '#6fdc94', '#158a45'], [ChatCircle, '#7fb0ff', '#2f66f6'], [EnvelopeSimple, '#ffb98f', '#e0622a']].map((icon, k) => <Icon key={k} of={icon} />)}</div>
      </div>
    </div>
    <div className="ro-moapp">
      <i className="ro-moedge" /><i className="ro-moface" />
      <div className="ro-mohead"><CaretLeft weight="bold" /><em>Flat White</em></div>
      <i className="ro-moplate" />
      <div className="ro-mocup"><Cup /></div>
      <div className="ro-mosize"><i className="ro-mothumb" /><em>S<u>S</u></em><em>M</em><em>L<u>L</u></em></div>
      <div className="ro-moorder"><em className="ro-moask">Order</em><em className="ro-modone"><Check weight="bold" />Ordered</em></div>
      <i className="ro-motouch" />
    </div>
  </div>
)
export const stage = [Stage, 'ro-mo']

const hours = Array.from({ length: 12 }, (_, k) => [Math.sin((k * Math.PI) / 6), -Math.cos((k * Math.PI) / 6), k || 12])
// Three rings of phones: how many columns belong to each stage of the release.
const wave = (col) => (col < 2 ? 0 : col < 5 ? 1 : 2)
const Handheld = ({ x, y, cls }) => <g transform={`translate(${x} ${y})`}><rect className={cls} width="18" height="32" rx="5" /></g>

export const work = [
  // The same time is picked twice: on a wheel, as an iPhone does it, and on a dial, as Android does.
  ['Same Job, Each Phone\'s Way', <>
    <rect className="card" x="18" y="18" width="136" height="204" rx="22" /><text x="86" y="44" textAnchor="middle">iPhone</text>
    <rect className="card" x="166" y="18" width="136" height="204" rx="22" /><text x="234" y="44" textAnchor="middle">Android</text>
    <clipPath id="ro-mo-wheel"><rect x="28" y="56" width="116" height="112" rx="14" /></clipPath>
    <rect className="p" x="30" y="97" width="112" height="30" rx="10" />
    <g clipPath="url(#ro-mo-wheel)"><g className="ro-move" style={at(0.5, 0, 90, { '--t': '1.3s' })}>
      {[8, 9, 10].map((n, i) => <text key={n} className="big" x="74" y={87.500 + i * 30} textAnchor="end" opacity={n === 9 ? 1 : 0.45}>{n}</text>)}
    </g><text className="big" x="86" y="117.500" textAnchor="middle">:</text>{[58, '00', 15].map((n, i) => <text key={n} className="big" x="98" y={87.500 + i * 30} opacity={i === 1 ? 1 : 0.45}>{i ? n : 45}</text>)}</g>
    <circle className="p" cx="234" cy="112" r="55" />
    {hours.map(([x, y, n]) => n !== 9 && <text key={n} x={234 + x * 43} y={116.500 + y * 43} textAnchor="middle">{n}</text>)}
    <g className="ro-mohand" style={at(0.5)}><path className="ln c-ln" d="M234 112H204" /><circle className="c" cx="191" cy="112" r="13" /><circle className="c" cx="234" cy="112" r="4" /></g>
    <text className="on" x="191" y="116.500" textAnchor="middle">9</text>
    {[30, 178].map((x) => <g key={x} className="ro-press" style={at(2.3)}><rect className="c" x={x} y="180" width="112" height="30" rx={x > 100 ? 15 : 10} /><text className="on" x={x + 56} y="199.500" textAnchor="middle">9:00 Set</text></g>)}
  </>],
  // A note is opened before the tunnel, written inside it and sent on the other side.
  ['Keep Working in the Tunnel', <>
    {['Opened', 'Written', 'Sent'].map((name, i) => (
      <g key={name} transform={`translate(${18 + i * 98} 20)`}>
        <rect className="card" width="88" height="86" rx="16" /><rect className="p" x="12" y="12" width="64" height="42" rx="9" />
        <g className={i ? undefined : 'ro-grow'} style={at(0.5)}><Lines x={20} y={20} w={[34]} /></g>
        {i > 0 && [46, 26].map((w, k) => <g key={w} className={i === 1 ? 'ro-grow' : 'ro-show'} style={at(i === 1 ? 1.5 + k * 0.35 : 3)}><Lines x={20} y={31 + k * 11} w={[w]} cls="c" /></g>)}
        <text x="10" y="74.500">{name}</text><Tick x={75} y={70} r={8} d={[0.8, 2.2, 3.3][i]} />
      </g>
    ))}
    <path className="ln s-ln thick" d="M-4 212h328" />
    <g className="ro-move" style={at(0.2, -290, 0, { '--t': '3.2s', '--e': 'cubic-bezier(.35,.2,.5,.95)' })}>
      <path className="c" d="M222 172h66c14 0 24 14 26 28a7 7 0 0 1-7 8h-85a7 7 0 0 1-7-7v-22a7 7 0 0 1 7-7z" /><path className="white" d="M221 181h16v13h-16zM243 181h16v13h-16zM265 181h16v13h-16zM287 181h2c7 2 12 7 15 13h-17z" />
    </g>
    <path className="s" d="M44 215c10-34 28-46 46-66 20-22 30-31 48-31 22 0 34 20 50 44 14 20 22 32 26 53z" /><path className="white" opacity=".42" d="M44 215c10-34 28-46 46-66 20-22 30-31 48-31-22 22-38 58-42 97z" />
    <path className="ro-momouth" d="M62 215v-24a17 17 0 0 1 17-17h5v41zM197 215v-24a17 17 0 0 0-17-17h-3v41z" />
  </>],
  // The new version reaches a few phones, then more, then all of them; each step waits for the one before.
  ['A Few First, Then Everyone', <>
    {Array.from({ length: 30 }, (_, k) => { const col = k % 10, row = Math.floor(k / 10), x = 26 + col * 27.800, y = 22 + row * 42; return (
      <g key={k}><Handheld x={x} y={y} cls="card edge" /><g className="ro-pop" style={at([0.4, 1.7, 3][wave(col)] + (col + row) * 0.035)}><Handheld x={x} y={y} cls="c" /><path className="ln w" d={`M${x + 5} ${y + 16}l3 3 5.500-6`} /></g></g>
    ) })}
    <rect className="card" x="18" y="160" width="284" height="60" rx="20" />
    <rect className="p" x="34" y="200" width="252" height="8" rx="4" />
    {['A Few', 'More', 'Everyone'].map((name, i) => <g key={name}><text x={[34, 100, 226][i]} y="184">{name}</text><g className="ro-grow" style={at([0.5, 1.8, 3.1][i], 0, 0, { '--t': '.8s' })}><rect className="c" x={[34, 86, 162][i]} y="200" width={[48, 72, 124][i]} height="8" rx="4" /></g></g>)}
  </>],
]

// a phone with an app on it
export const emblem = [
  [<><rect className="e3" x="38" y="8" width="84" height="146" rx="19" /><rect className="ec" x="44" y="14" width="72" height="134" rx="13" /></>, [0, 12]],
  [<rect className="e2" x="50" y="26" width="60" height="50" rx="9" />, [0, -14]],
  [<rect className="e1" x="50" y="82" width="27" height="30" rx="8" />, [-14, 0]],
  [<rect className="e1" x="83" y="82" width="27" height="30" rx="8" />, [14, 0]],
  [<><rect className="e3" x="50" y="118" width="60" height="20" rx="9" /><path className="ew" d="M71 128h18" /></>, [0, 14]],
]

// The payment is made with a slide of the thumb, and the other person's phone wakes up with it.
export const act = (
  <div className="ro-moact">
    <div className="ro-mopay"><i className="ro-moisle" /><To /><Amount /><Fee /><div className="ro-moslide"><em>Slide</em><span className="ro-moknob"><i className="ro-moarrow" /><Mark /></span></div></div>
    <i className="ro-mocoin" />
    <div className="ro-moget"><i className="ro-mohole" /><b>9:41</b><div className="ro-monote"><i className="ro-mospot" /><em>Paid to You</em></div><i className="ro-modark" /></div>
  </div>
)
