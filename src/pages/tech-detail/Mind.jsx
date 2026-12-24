import { useRef } from 'react'
import { useSeen } from '../../components/useSeen.js'
import { Code, Database, Rocket, User, Users, Wallet } from './icons.js'
import { Act, Box, Go, Lines, Only, Tile, Wire } from './kit.jsx'

// How our engineers think, each with a drawing that shows it. [title, wide, look, viewBox, drawing]
const tiles = [
  // Every step leads to the goal.
  ['Business‑Focused Development Approach', '', '', '0 0 240 130', <><Wire c="ink" d="M36 96h130" />{[0, 1, 2].map((k) => <Act key={k} k="pop" i={k}><Box x={36 + k * 48} y={96 - k * 17} w={38} h={38 + k * 34} r={11} c={['s', 'm', 'v'][k]} /></Act>)}<Act k="pop" i={3}><Tile x={196} y={72} s={76} icon={Rocket} c="a" ic="w" /></Act></>],
  // The interface arranges itself around the person.
  ['User‑Centered Implementation', '', '', '0 0 240 130', <><Act k="put" x={-44} i={1}><Box x={46} y={36} w={70} h={48} r={14} c="s" /><Lines x={26} y={36} ws={[40]} c="m" /></Act><Act k="put" x={-44} i={2}><Box x={46} y={94} w={70} h={48} r={14} c="k" /></Act><Act k="put" x={44} i={1.5}><Box x={194} y={36} w={70} h={48} r={14} c="v" /></Act><Act k="put" x={44} i={2.5}><Box x={194} y={94} w={70} h={48} r={14} c="s" /><Lines x={174} y={94} ws={[40]} c="m" /></Act><Tile x={120} y={65} s={64} icon={User} c="a" ic="w" /></>],
  // Loose parts fall into rows.
  ['Clean and Maintainable Architecture', 'td-wide', 'td-ink', '0 0 500 130', <>{[[60, 76, 'a'], [160, 108, 'l2'], [290, 136, 'w'], [420, 108, 'l2']].map(([x, w, c], k) => <Act key={x} k="put" i={k * 0.6} x={[20, -46, 30, -24][k]} y={[34, 26, 40, 22][k]} r={[-16, 12, -9, 18][k]}><Box x={x} y={36} w={w} h={46} r={14} c={c} /></Act>)}{[[88, 132, 'l2'], [214, 104, 'v'], [328, 108, 'l2'], [432, 84, 'k']].map(([x, w, c], k) => <Act key={x} k="put" i={k * 0.6 + 1} x={[40, -20, 34, -40][k]} y={[-30, -38, -24, -34][k]} r={[10, -14, 16, -10][k]}><Box x={x} y={94} w={w} h={46} r={14} c={c} /></Act>)}</>],
  // What is already running, and one more part plugged into it.
  ['Integration With the Systems You Already Run', 'td-wide', 'td-tone', '0 0 500 130', <><Box x={140} y={65} w={260} h={104} r={28} c="g" />{[Users, Database, Wallet].map((I, k) => <Tile key={k} x={64 + k * 76} y={65} s={62} icon={I} c="w" />)}<Go x={376} y={65} dx={-86} i={2} /><Act k="put" x={56} i={2}><path className="td-c-w" d="M272 44h40a8 8 0 0 1 0 14h-40zM272 72h40a8 8 0 0 1 0 14h-40z" /><Box x={390} y={65} w={156} h={92} r={26} /><Tile x={350} y={65} s={56} icon={Code} c="a" ic="w" /><Lines x={392} y={55} ws={[56, 38]} gap={20} c={['d', 'm']} /></Act></>],
  // One block, then two, then as many as it takes.
  ['Scalable Solutions for Evolving Products', 'td-wide', '', '0 0 500 130', <>{[1, 2, 3, 6, 12].flatMap((n, c) => { const left = [30, 94, 158, 222, 326][c]; return [...Array(n).keys()].map((j) => <Act key={`${c}-${j}`} k="pop" i={c + j * 0.12}><Box x={left + Math.floor(j / 3) * 40} y={108 - (j % 3) * 40} w={34} h={34} r={10} c={c === 4 ? 'a' : j % 4 === 3 ? 'v' : c % 2 ? 'm' : 's'} /></Act>) })}</>],
]

export default function Mind() {
  const box = useRef(null)
  const seen = useSeen(box, 0.25)
  return (
    <div className={seen ? 'td-mind td-run' : 'td-mind'} ref={box}>
      <img src="/assets/pages/tech-expertise.webp" alt="" loading="lazy" />
      {tiles.map(([title, wide, look, viewBox, art]) => (
        <article key={title} className={`${wide} ${look}`}>
          <svg viewBox={viewBox} aria-hidden="true"><Only show>{art}</Only></svg>
          <h3>{title}</h3>
        </article>
      ))}
    </div>
  )
}
