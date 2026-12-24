import { useRef } from 'react'
import { Rocket, Sparkles, TrendingUp } from '../../icons.js'
import { about } from '../../pagedata.js'
import { useSeen } from '../../components/useSeen.js'

// Mission: opportunities unlocked, one door after another.
const Doors = () => (
  <div className="ab-doors" aria-hidden="true">
    {[Sparkles, TrendingUp, Rocket].map((Icon, i) => <span key={i} style={{ '--i': i }}><Icon size={44} /><i /></span>)}
  </div>
)

// Vision: people and technology watching the same sun come up.
const Dawn = () => (
  <svg className="ab-dawn" viewBox="0 0 600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <circle className="ab-sun" cx="392" cy="126" r="62" />
    <path fill="#7a4fd0" d="M0 178C90 128 170 150 250 172S430 120 600 164V260H0Z" />
    <path fill="#4b2fa3" d="M0 214C130 168 250 206 360 204S520 176 600 196V260H0Z" />
    <path fill="#241760" d="M0 208C120 190 230 200 330 226S520 250 600 236V262H0Z" />
    <g className="ab-pair" transform="translate(40 6)">
      <circle cx="150" cy="140" r="11" /><path d="M136 198v-28a14 14 0 0 1 28 0v28Z" />
      <path className="ab-arm" d="M160 170l32-15" />
      <rect x="212" y="138" width="34" height="26" rx="8" /><path d="M229 138v-9" /><circle cx="229" cy="127" r="3.5" />
      <rect x="215" y="168" width="28" height="24" rx="7" /><path d="M221 190v14M237 190v14" />
      <g className="ab-eyes"><circle cx="223" cy="151" r="3.2" /><circle cx="236" cy="151" r="3.2" /></g>
    </g>
  </svg>
)

const tiles = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const signs = {
  // A spirit level: it wavers, then settles true.
  Integrity: (
    <g className="ab-level">
      <rect x="22" y="38" width="196" height="46" rx="12" fill="var(--c)" /><rect x="76" y="48" width="88" height="26" rx="13" fill="#fff" />
      <rect className="ab-bubble" x="107" y="52" width="26" height="18" rx="9" fill="var(--c)" /><path d="M103 48v26M137 48v26" stroke="var(--c)" strokeWidth="2.5" />
      <circle cx="49" cy="61" r="9" fill="#fff" /><circle cx="191" cy="61" r="9" fill="#fff" />
    </g>
  ),
  // Flip the switch and see what happens.
  Innovation: (
    <>
      <g className="ab-rays" stroke="var(--c)" strokeWidth="5" strokeLinecap="round"><path d="M78 8V2M42 23l-5-5M114 23l5-5M29 56h-7M127 56h7" /></g>
      <path className="ab-glass" d="M78 20a34 34 0 0 0-20 61c4 3 5 6 5 10h30c0-4 1-7 5-10a34 34 0 0 0-20-61Z" />
      <path className="ab-lit" d="M78 20a34 34 0 0 0-20 61c4 3 5 6 5 10h30c0-4 1-7 5-10a34 34 0 0 0-20-61Z" />
      <path d="M66 101h24M70 111h16" stroke="var(--c)" strokeWidth="5" strokeLinecap="round" />
      <rect x="154" y="43" width="66" height="38" rx="19" fill="var(--c)" /><circle className="ab-knob" cx="201" cy="62" r="15" fill="#fff" />
    </>
  ),
  // Three parts that only make a cube together.
  Collaboration: (
    <>
      <path className="ab-part" style={{ '--x': '0px', '--y': '-14px' }} fill="var(--c)" fillOpacity=".55" d="M120 6l46 26-46 26-46-26Z" />
      <path className="ab-part" style={{ '--x': '-26px', '--y': '8px' }} fill="var(--c)" d="M72 36l46 26v52l-46-26Z" />
      <path className="ab-part" style={{ '--x': '26px', '--y': '8px' }} fill="var(--c)" fillOpacity=".78" d="M168 36l-46 26v52l46-26Z" />
    </>
  ),
  // Nine are right. The tenth gets the same care.
  Excellence: tiles.map((k) => <rect key={k} className={k === 7 ? 'ab-askew' : ''} x={26 + (k % 5) * 39} y={k < 5 ? 22 : 61} width="32" height="32" rx="8" fill="var(--c)" fillOpacity={k === 7 ? 1 : 0.38} />),
  // Our name goes on it.
  Ownership: (
    <>
      <path d="M40 92h160" stroke="var(--c)" strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" />
      <path className="ab-sign" pathLength="1" d="M52 80c10-28 22-56 34-54s-6 46-16 52 18-24 30-28-4 26 6 26 14-26 24-26-6 24 4 26 14-14 24-16 10 12 32 2" fill="none" stroke="var(--c)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
}

export default function Purpose() {
  const box = useRef(null)
  const seen = useSeen(box, 0.05)
  const [mission, vision] = about.purpose
  return (
    <div className={`ab-bento ${seen ? 'seen' : ''}`} ref={box}>
      <article className="ab-mission"><Doors /><h3>{mission[0]}</h3><p>{mission[1]}</p></article>
      <article className="ab-vision"><Dawn /><h3>{vision[0]}</h3><p>{vision[1]}</p></article>
      <article className="ab-values">
        <img src="/assets/pages/about-values.webp" alt="" loading="lazy" />
        <h3>Our Values</h3><p>The principles that guide how we think, collaborate and build.</p>
      </article>
      {about.values.map(([name, text], i) => (
        <article key={name} className={`ab-value ab-v${i}`}>
          <svg viewBox="0 0 240 120" aria-hidden="true">{signs[name]}</svg>
          <div><h4>{name}</h4><p>{text}</p></div>
        </article>
      ))}
    </div>
  )
}
