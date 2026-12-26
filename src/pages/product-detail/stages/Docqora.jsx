import { useEffect, useRef } from 'react'
import { useSeen } from '../../../components/useSeen.js'
import { useLean } from '../../../components/useLean.js'
import './docqora.css'

/* A page sets itself line by line, then turns over onto the pile; its other side is the finished PDF. Two leaves
   take turns: while one writes, the other lies on the pile. Every line is broken by hand so it can be justified. */
const pages = [
  {
    title: 'The Pendulum',
    lines: ['A pendulum keeps good time: a', 'wide swing and a narrow one take', 'almost equally long. The period', 'depends on the length alone.'],
    left: ['T', '=', '2π'], top: 'L', under: 'g', root: true,
    table: [['Length', 'Period'], ['0.25 m', '1.00 s'], ['1.00 m', '2.01 s'], ['2.00 m', '2.84 s']],
  },
  {
    title: 'Free Fall',
    lines: ['A falling stone gains the same', 'speed in every second. How far it', 'has dropped therefore grows with', 'the square of the time.'],
    left: ['d', '='], top: <>g t<sup>2</sup></>, under: '2',
    table: [['Time', 'Distance'], ['1 s', '4.9 m'], ['2 s', '19.6 m'], ['3 s', '44.1 m']],
  },
]

// Text appears as if typed: a window slides open while the words inside it stand still. The caret rides on its edge.
const Typed = ({ as: Tag = 'p', t, children }) => <Tag className="dq-typed" style={{ '--at': t }}><span><span>{children}</span></span><i /></Tag>
const Set = ({ t, y, children, className = '' }) => <span className={`dq-set ${className}`} style={{ '--at': t, '--y': y }}>{children}</span>

const Page = ({ page }) => (
  <>
    <Typed as="h2" t={0}>{page.title}</Typed>
    <div className="dq-text">{page.lines.map((line, i) => <Typed key={line} t={0.8 + i * 0.6}>{line}</Typed>)}</div>
    <div className="dq-eq">
      {page.left.map((s, i) => <Set key={s} t={3.3 + i * 0.14} y={-1}>{s}</Set>)}
      {page.root && <svg className="dq-root" viewBox="0 0 74 92"><path pathLength="1" d="M2 52l7-5 13 39L34 3h40" /></svg>}
      <span className="dq-frac"><Set t={3.85} y={-1}>{page.top}</Set><i /><Set t={4} y={1}>{page.under}</Set></span>
    </div>
    <div className="dq-table">
      {page.table.map((row, i) => <div key={row[0]} style={{ '--at': 4.5 + i * 0.22 }}>{row.map((c) => <span key={c}>{c}</span>)}</div>)}
    </div>
  </>
)
const Leaf = ({ page, n }) => (
  <div className={`dq-leaf dq-leaf${n}`}>
    <div className="dq-side dq-word"><b>DOCX</b><Page page={page} /></div>
    <div className="dq-side dq-pdf"><b>PDF</b><Page page={page} /></div>
  </div>
)

export default function Docqora() {
  const el = useRef(null), seen = useSeen(el, 0.2)
  useLean(el)
  // The lines are broken for one width of letter; where the device's serif runs wider, the text is set a little smaller.
  useEffect(() => { el.current.style.setProperty('--k', Math.min(1, ...[...el.current.querySelectorAll('.dq-pdf .dq-text .dq-typed > span')].map((s) => s.clientWidth / s.scrollWidth))) }, [])
  return (
    <div ref={el} className={seen ? 'dq on' : 'dq'}>
      <div className="dq-world">
        {[3, 2, 1].map((n) => <i key={n} className="dq-sheet dq-pile" style={{ '--n': n }} />)}
        {[3, 2, 1].map((n) => <i key={n} className="dq-sheet dq-stock" style={{ '--n': n }}>{n === 1 && <b>DOCX</b>}</i>)}
        {pages.map((page, i) => <Leaf key={page.title} page={page} n={i + 1} />)}
      </div>
    </div>
  )
}
