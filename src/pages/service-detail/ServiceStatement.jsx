import { useRef } from 'react'
import { Eyebrow } from '../../components/ui.jsx'
import { useSeen } from '../../components/useSeen.js'

// Fills: 1 the service's colour, 2 white, 3 the shade between.
const R = ({ at: [x, y, width, height, rx = 4], f = 2, m, d }) => <rect {...{ x, y, width, height, rx }} className={`sd-f${f} ${m ? `sd-m sd-m-${m}` : ''}`} style={d === undefined ? undefined : { '--d': `${d}s` }} />

// Small pictures that stand between the words of the opening line. Each is named after the word it follows, and acts that word out on a 112 x 64 stage.
const figures = {
  // One tile among equals has a mark of its own; the software made for it carries the same mark.
  fit: {
    'Unique.': <>{[8, 78].map((x) => <R key={x} at={[x, 19, 26, 26, 8]} />)}<R at={[43, 19, 26, 26, 8]} f={1} m="turn" /></>,
    'Too.': <><R at={[14, 9, 84, 70, 11]} />{[17, 27, 37, 47].map((y, i) => <R key={y} at={[62, y, [26, 18, 24, 14][i], 5, 2.5]} f={3} />)}<R at={[25, 23, 24, 24, 7]} f={1} m="turn" d={0.9} /></>,
  },
  // Of two answers one is chosen; the chip steps back.
  decision: {
    'Decision,': <><R at={[14, 13, 38, 38, 11]} /><R at={[24, 29, 18, 6, 3]} f={3} /><R at={[60, 13, 38, 38, 11]} /><R at={[70, 29, 18, 6, 3]} f={3} /><g className="sd-m sd-m-pick"><R at={[60, 13, 38, 38, 11]} f={1} /><path className="sd-fl sd-fl-w" d="M70 33l7 7 12-15" /></g></>,
    'Model.': <g className="sd-m sd-m-recede">{[22, 32, 42].map((y) => <R key={y} at={[29, y - 3, 54, 5, 2.5]} f={3} />)}{[46, 56, 66].map((x) => <R key={x} at={[x - 2.5, 5, 5, 54, 2.5]} f={3} />)}<R at={[36, 12, 40, 40, 10]} /><R at={[48, 24, 16, 16, 5]} f={3} /></g>,
  },
  // The front card makes way for the next one; the lock closes over what is inside.
  sign: {
    Next: <><R at={[42, 20, 46, 30, 8]} f={3} /><R at={[34, 15, 46, 34, 9]} f={1} /><R at={[42, 24, 22, 5, 2.5]} /><g className="sd-m sd-m-away"><R at={[26, 10, 46, 38, 10]} /><R at={[34, 20, 26, 5, 2.5]} f={3} /><R at={[34, 30, 16, 5, 2.5]} f={3} /></g></>,
    'Products.': <><path className="sd-fl sd-m sd-m-shut" d="M45 34V22a11 11 0 0 1 22 0v12" /><R at={[37, 30, 38, 27, 8]} /><R at={[53, 38, 6, 11, 3]} f={1} /></>,
  },
  // The page is there at once; every day after, it still is.
  uptime: {
    'Feature.': <><R at={[14, 10, 84, 70, 11]} /><R at={[22, 18, 68, 18, 5]} f={1} m="paint" d={0} />{[22, 46, 70].map((x, i) => <R key={x} at={[x, 42, 20, 30, 5]} f={3} m="paint" d={0.1 + i * 0.09} />)}</>,
    'Up.': [0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}><R at={[10 + i * 13.5, 12, 10, 40, 5]} /><R at={[10 + i * 13.5, 12, 10, 40, 5]} f={1} m="day" d={i * 0.32} /></g>),
  },
  // Someone explains; a bare ticket just falls through.
  context: {
    'Context,': <><circle className="sd-f1" cx="27" cy="27" r="10" /><path className="sd-f1" d="M9 64a18 20 0 0 1 36 0z" /><g className="sd-m sd-m-speak"><path className="sd-f2" d="M60 11h32a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10H60l-12 6 2-14V21a10 10 0 0 1 10-10z" /><R at={[60, 21, 32, 5, 2.5]} f={1} m="line" d={0} /><R at={[60, 31, 22, 5, 2.5]} f={3} m="line" d={0.3} /></g></>,
    'Tickets.': <g className="sd-m sd-m-ticket"><path className="sd-f2" d="M22 14h68a6 6 0 0 1 6 6v6a6 6 0 0 0 0 12v6a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6v-6a6 6 0 0 0 0-12v-6a6 6 0 0 1 6-6z" /><R at={[28, 23, 34, 6, 3]} f={3} /><R at={[28, 35, 22, 6, 3]} f={3} /><path className="sd-fl sd-fl-3" strokeDasharray="1 7" d="M75 20v26" /></g>,
  },
  // An app opens at a touch; a thumb moves the list.
  interrupted: {
    Phone: <><R at={[34, 6, 44, 76, 12]} f={1} /><R at={[37, 9, 38, 70, 9.5]} />{[[42, 15], [58, 15], [42, 31], [58, 31], [42, 47], [58, 47]].map(([x, y]) => <R key={`${x}${y}`} at={[x, y, 12, 12, 4]} f={3} />)}<g className="sd-m sd-m-open"><R at={[37, 9, 38, 70, 9.5]} f={1} /><R at={[43, 18, 26, 14, 4]} /><R at={[43, 38, 26, 5, 2.5]} f={3} /><R at={[43, 48, 18, 5, 2.5]} f={3} /></g></>,
    'Hand.': <><R at={[22, -14, 68, 92, 14]} f={1} /><R at={[26, -10, 60, 84, 10]} /><g className="sd-m sd-m-list">{[6, 23, 40, 57].map((y, i) => <R key={y} at={[32, y, 48, 12, 5]} f={i === 2 ? 1 : 3} />)}</g><g className="sd-m sd-m-thumb"><path className="sd-thumb" d="M112 80 82 55a11.5 11.5 0 0 1 14.5-18l32 26z" /></g></>,
  },
}

// The opening thought of a service, set large, with its pictures among the words.
export default function ServiceStatement({ intro }) {
  const box = useRef(null)
  const risen = useSeen(box, 0.3, true)
  const seen = useSeen(box, 0.15)
  return (
    <div className={`sd-say ${risen ? 'sd-risen' : ''} ${seen ? 'sd-live' : ''}`} ref={box}>
      <Eyebrow>{intro.eyebrow}</Eyebrow>
      <h2>
        {intro.title.split(' ').map((word, i) => {
          const figure = figures[intro.scene]?.[word]
          return <span key={i}>{i > 0 && ' '}<span className="sd-bit" style={{ '--i': i }}><span className="sd-mask"><span>{word}</span></span>{figure && <svg className="sd-fig" viewBox="0 0 112 64" aria-hidden="true">{figure}</svg>}</span></span>
        })}
      </h2>
      <div className="sd-say-text">
        <p className="sd-point">{intro.point}</p>
        <div>{intro.body.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
    </div>
  )
}
