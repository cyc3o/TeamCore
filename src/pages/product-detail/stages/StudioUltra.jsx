import { useRef } from 'react'
import { useSeen } from '../../../components/useSeen.js'
import { useLean } from '../../../components/useLean.js'
import './studioultra.css'

// The same numbers on every visit, so the drawings below never change.
const dice = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
const f = (n) => n.toFixed(1)
// A mountain line through the given peaks, broken up into smaller and smaller edges.
const ridge = (seed, peaks, rough) => {
  const roll = dice(seed)
  let line = peaks
  for (let k = 0; k < 4; k++, rough *= 0.52) line = line.flatMap(([x, y], i) => { const to = line[i + 1]; return to ? [[x, y], [(x + to[0]) / 2 + (roll() - 0.5) * rough * 0.5, (y + to[1]) / 2 + (roll() - 0.5) * rough]] : [[x, y]] })
  return line
}
const fill = (line, floor) => `M${line.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}V${floor}H${f(line[0][0])}z`
// The side of each summit turned away from the sun.
const shade = (line, tops, floor) => tops.map(([x, y, w]) => { const right = line.filter((p) => p[0] >= x && p[0] <= x + w); return `M${f(x)} ${y}L${right.map(([a, b]) => `${f(a)} ${f(b)}`).join('L')}L${f(x + w * 0.62)} ${floor}L${f(x + w * 0.22)} ${f(y + (floor - y) * 0.62)}L${f(x + w * 0.3)} ${f(y + (floor - y) * 0.34)}z` }).join('')
const pines = (seed, spots) => { const roll = dice(seed); return spots.map(([x, y, h]) => {
  let left = '', right = ''
  for (let i = 1; i <= 9; i++) { const t = i / 9, w = h * 0.21 * t * (0.8 + roll() * 0.35), v = h * 0.21 * t * (0.8 + roll() * 0.35), at = y - h + h * t * 0.94; left = `L${f(x - w * 0.42)} ${f(at - 1)}L${f(x - w)} ${f(at + h * 0.02)}${left}`; right += `L${f(x + v)} ${f(at + h * 0.02)}L${f(x + v * 0.42)} ${f(at - 1)}` }
  return `M${f(x)} ${f(y - h)}${right}L${f(x + 1.5)} ${y + 20}H${f(x - 1.5)}${left}z` }).join('') }

const far = ridge(11, [[-40, 176], [60, 128], [130, 158], [236, 84], [330, 150], [430, 108], [520, 156], [690, 122]], 26)
const mid = ridge(29, [[-40, 150], [40, 104], [150, 182], [250, 204], [360, 196], [470, 134], [560, 88], [690, 170]], 34)
const low = ridge(47, [[-40, 192], [90, 206], [200, 216], [330, 219], [450, 214], [570, 196], [690, 180]], 9)
const trees = pines(5, [[-14, 352, 190], [22, 362, 236], [62, 366, 176], [92, 372, 128], [124, 374, 92], [158, 376, 66], [470, 378, 60], [500, 376, 92], [534, 372, 142], [572, 366, 204], [612, 360, 168], [650, 356, 226]])
const bank = ridge(61, [[-40, 322], [120, 340], [260, 356], [380, 357], [520, 340], [690, 318]], 8)
const cape = ridge(83, [[330, 226], [392, 196], [450, 142], [520, 116], [600, 96], [690, 84]], 22)
const rock = ridge(97, [[214, 232], [228, 188], [246, 158], [262, 164], [280, 200], [296, 232]], 12), pebble = ridge(101, [[146, 232], [156, 212], [168, 202], [180, 214], [190, 232]], 7)
const shore = ridge(71, [[-40, 250], [40, 262], [120, 296], [220, 326], [340, 344], [460, 350], [690, 356]], 12)
const glints = (seed, x, top, n) => { const roll = dice(seed); return Array.from({ length: n }, (_, i) => { const y = top + (i / n) ** 1.3 * 112, w = 10 + (i / n) * 46 + roll() * 26, c = x + (roll() - 0.5) * (14 + i * 2.6); return `M${f(c - w / 2)} ${f(y)}h${f(w)}` }).join('') }

// Every picture is drawn twice from the same shapes: as the camera left it, and with its colours finished.
const lake = { flat: ['#9aa2a7', '#b4b4b0', '#c0bcb3', '#cbc7bd', '#9b9ea2', '#8c9094', '#7f8589', '#72787b', '#9da3a5', '#5e6564', '#d2cec4'], done: ['#2f6fa8', '#8fb4c9', '#ffc58a', '#fff0c4', '#8a86ad', '#6a618c', '#4b4a72', '#26425c', '#e79a72', '#0f2230', '#ffe2a6'] }
const coast = { flat: ['#a3abad', '#b6bab8', '#c2c1ba', '#cecbc2', '#9aa0a1', '#8b9190', '#7c8382', '#a0a9aa', '#8b9698', '#666d6a', '#d0cec6'], done: ['#1f7f9c', '#74c0c4', '#f6dcb6', '#fff6dc', '#d79a72', '#8c5548', '#5f8f4c', '#4fb3b8', '#0f5f78', '#1f3b34', '#fff3d2'] }

const Lake = ({ id, c: [sky, haze, warm, sun, back, dark, peak, wood, water, tree, light] }) => (
  <>
    <svg className="ss-back" viewBox="-20 0 680 360" preserveAspectRatio="none">
      <linearGradient id={`${id}s`} x2="0" y2="1"><stop stopColor={sky} /><stop offset=".34" stopColor={haze} /><stop offset=".62" stopColor={warm} /></linearGradient>
      <radialGradient id={`${id}g`}><stop stopColor={sun} /><stop offset=".22" stopColor={sun} stopOpacity=".5" /><stop offset=".55" stopColor={sun} stopOpacity=".14" /><stop offset="1" stopColor={sun} stopOpacity="0" /></radialGradient>
      <linearGradient id={`${id}b`} x2="0" y2="1"><stop stopColor={back} /><stop offset="1" stopColor={warm} /></linearGradient>
      <rect x="-40" width="720" height="360" fill={`url(#${id}s)`} /><circle cx="346" cy="134" r="210" fill={`url(#${id}g)`} /><circle cx="346" cy="134" r="17" fill={sun} />
      <path d={fill(far, 240)} fill={`url(#${id}b)`} /><path d={shade(far, [[236, 84, 90], [430, 108, 84], [60, 128, 66]], 200)} fill={dark} opacity=".34" />
    </svg>
    <svg className="ss-mid" viewBox="-20 0 680 360" preserveAspectRatio="none">
      <linearGradient id={`${id}m`} x2="0" y2="1"><stop stopColor={peak} /><stop offset="1" stopColor={back} /></linearGradient>
      <linearGradient id={`${id}w`} x2="0" y2="1"><stop stopColor={water} /><stop offset=".5" stopColor={back} /><stop offset="1" stopColor={peak} /></linearGradient>
      <path d={fill(mid, 222)} fill={`url(#${id}m)`} /><path d={shade(mid, [[560, 88, 116], [40, 104, 96]], 214)} fill={wood} opacity=".5" /><path d={fill(low, 224)} fill={wood} />
      <rect x="-40" y="222" width="740" height="140" fill={`url(#${id}w)`} />
      <g transform="matrix(1 0 0 -.62 0 359.600)" opacity=".5"><path d={fill(mid, 222)} fill={peak} /><path d={fill(low, 224)} fill={wood} /></g>
      <path d={glints(13, 346, 228, 26)} stroke={light} strokeWidth="1.8" strokeLinecap="round" opacity=".8" />
    </svg>
    <svg className="ss-front" viewBox="-20 0 680 360" preserveAspectRatio="none"><path d={fill(bank, 380) + trees} fill={tree} /></svg>
  </>
)
const Coast = ({ id, c: [sky, haze, warm, sun, cliff, dark, grass, sea, deep, near, light] }) => (
  <>
    <svg className="ss-back" viewBox="-20 0 680 360" preserveAspectRatio="none">
      <linearGradient id={`${id}s`} x2="0" y2="1"><stop stopColor={sky} /><stop offset=".36" stopColor={haze} /><stop offset=".63" stopColor={warm} /></linearGradient>
      <radialGradient id={`${id}g`}><stop stopColor={sun} /><stop offset=".22" stopColor={sun} stopOpacity=".5" /><stop offset=".55" stopColor={sun} stopOpacity=".14" /><stop offset="1" stopColor={sun} stopOpacity="0" /></radialGradient>
      <linearGradient id={`${id}w`} x2="0" y2="1"><stop stopColor={sea} /><stop offset="1" stopColor={deep} /></linearGradient>
      <rect x="-40" width="720" height="360" fill={`url(#${id}s)`} /><circle cx="104" cy="168" r="210" fill={`url(#${id}g)`} /><circle cx="104" cy="168" r="15" fill={sun} />
      <rect x="-40" y="224" width="740" height="140" fill={`url(#${id}w)`} /><path d={glints(31, 104, 229, 26)} stroke={light} strokeWidth="1.8" strokeLinecap="round" opacity=".85" />
    </svg>
    <svg className="ss-mid" viewBox="-20 0 680 360" preserveAspectRatio="none">
      <linearGradient id={`${id}c`} x2="0" y2="1"><stop stopColor={cliff} /><stop offset="1" stopColor={dark} /></linearGradient>
      <path d={fill(rock, 234) + fill(pebble, 234)} fill={`url(#${id}c)`} /><path d={shade(rock, [[246, 158, 50]], 234)} fill={dark} opacity=".6" />
      <path d={fill(cape, 240)} fill={`url(#${id}c)`} /><path d={shade(cape, [[450, 142, 60], [520, 116, 74], [600, 96, 80]], 238)} fill={dark} opacity=".55" />
      <path d={`M${cape.filter(([x]) => x > 440).map(([x, y]) => `${f(x)} ${f(y - 1)}`).join('L')}V100L640 112 566 128 500 144z`} fill={grass} />
      <path d="M541 111l3-46h14l3 46z" fill={light} /><path d="M543 88h16l.6 9h-17.200z" fill={dark} /><path d="M543 65v-10h16v10zM541 55l10-9 10 9z" fill={dark} /><path d="M547 57h8v6h-8z" fill={sun} />
      <path d="M326 236q60-4 110 1t244-2M206 235q46-4 96 0M140 235q30-3 56 0" fill="none" stroke={light} strokeWidth="2.6" strokeLinecap="round" opacity=".85" />
    </svg>
    <svg className="ss-front" viewBox="-20 0 680 360" preserveAspectRatio="none"><path d={fill(shore, 380)} fill={near} /><path d={shore.filter((_, i) => i % 2).map(([x, y], i) => `M${f(x)} ${f(y + 3)}q${i % 3 - 1} -9 ${(i % 5) * 2 - 3} -${12 + (i * 7) % 11}M${f(x + 4)} ${f(y + 4)}q2 -7 6 -${8 + (i * 5) % 9}`).join('')} fill="none" stroke={near} strokeWidth="1.8" strokeLinecap="round" /></svg>
  </>
)

// One turn of the timeline is 96 units long. The picture above changes at these four cuts (see studioultra.css).
const turn = 96, shots = [[0, 20, 'Flat', Lake, lake.flat], [20, 28, 'Graded', Lake, lake.done], [48, 20, 'Flat', Coast, coast.flat], [68, 28, 'Graded', Coast, coast.done]]
const near = (x, w) => [-turn, 0, turn].map((d) => x + d).filter((at) => at < 142 && at + w > -46)
// Sound as bars; the sum of whole waves makes the end of a turn meet its beginning.
const sound = (from, to, kind) => { let d = ''; for (let x = from + 0.8; x < to - 0.6; x += 0.8) { const r = (x / turn) * Math.PI * 2, h = kind ? 0.5 + 0.26 * Math.sin(r * 12) + 0.22 * Math.sin(r * 31 + 1) : Math.abs(Math.sin(r * 9 + 1) * Math.sin(r * 23) + 0.3 * Math.sin(r * 41)); const y = 0.5 + Math.min(1, h) * 3; d += `M${f(x - from)} ${(4.5 - y).toFixed(2)}v${(y * 2).toFixed(2)}` } return d }
const Wave = ({ x, w, kind }) => near(x, w).map((at) => <div key={at} className={`ss-clip ${kind ? 'ss-music' : 'ss-voice'}`} style={{ '--x': at, '--w': w }}><svg viewBox={`0 0 ${w} 9`} preserveAspectRatio="none"><path d={sound(x, x + w, kind)} strokeWidth=".42" strokeLinecap="round" /></svg></div>)

export default function StudioUltra() {
  const box = useRef(null), seen = useSeen(box, 0.1)
  useLean(box)
  return (
    <div ref={box} className={seen ? 'ss on' : 'ss'}>
      <div className="ss-scene">
        <div className="ss-shadow" />
        <div className="ss-bed"><div className="ss-slab">
          <div className="ss-strip">
            <svg className="ss-ruler" viewBox="0 0 188 4" preserveAspectRatio="none"><path d={Array.from({ length: 94 }, (_, i) => `M${i * 2 + 1} ${i % 6 ? 2.4 : 0.8}V4`).join('')} stroke="#b98f88" strokeWidth=".22" /></svg>
            {shots.flatMap(([x, w, label, Land, c], i) => near(x, w).map((at) => <div key={`${i}${at}`} className={`ss-clip ss-shot ${i % 2 ? 'ss-done' : ''}`} style={{ '--x': at, '--w': w }}><div className="ss-thumb"><Land id={`ss-t${i}${at}`} c={c} /></div><b>{label}</b></div>))}
            <Wave x={2} w={40} /><Wave x={50} w={42} /><Wave x={0} w={96} kind />
          </div>
        </div></div>
        <div className="ss-head"><i /></div>
        <div className="ss-lid"><div className="ss-screen">
          <div className="ss-take"><Lake id="ss-a" c={lake.flat} /></div>
          <div className="ss-wipe ss-wipe1"><div className="ss-hold"><div className="ss-take"><Lake id="ss-b" c={lake.done} /></div></div><i /></div>
          <div className="ss-second">
            <div className="ss-take"><Coast id="ss-c" c={coast.flat} /></div>
            <div className="ss-wipe ss-wipe2"><div className="ss-hold"><div className="ss-take"><Coast id="ss-d" c={coast.done} /></div></div><i /></div>
          </div>
        </div></div>
      </div>
    </div>
  )
}
