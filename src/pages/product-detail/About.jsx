import { useRef } from 'react'
import { Code, Info, Lock } from '../../icons.js'
import { Eyebrow } from '../../components/ui.jsx'
import { still, useSeen } from '../../components/useSeen.js'

const Bars = ({ list }) => <div className="pd-bars">{list.map(([from, to, c], i) => <b key={i} style={{ marginLeft: `${from}%`, width: `${to}%`, background: c }} />)}</div>
const deep = 'var(--pd-deep)', a = 'var(--pd-a)', b = 'var(--pd-b)', soft = 'color-mix(in srgb,var(--pd-deep),#fff 72%)'
const source = [[0, 46, deep], [9, 58, soft], [9, 34, a], [18, 52, soft], [18, 40, b], [9, 22, a], [0, 14, deep], [0, 62, soft], [9, 38, a]]

// Each product's promise as one solid object. It opens, or makes its copy, when it comes into view.
const Door = ({ lock, children }) => (
  <div className="pd-solid pd-door">
    <i /><i /><i /><div className="pd-inside">{children}</div>
    <div className="pd-cover">{lock ? <svg viewBox="0 0 100 100"><path d="M50 26a14 14 0 0 1 7 26l5 22H38l5-22a14 14 0 0 1 7-26z" fill={deep} /><g className="pd-turn"><circle cx="50" cy="40" r="11" fill="#fff" /><rect x="47" y="31" width="6" height="18" rx="3" fill={deep} /></g></svg> : <svg className="pd-code" viewBox="0 0 100 100"><path d="M30 28 8 50l22 22M70 28l22 22-22 22M58 18 42 82" /></svg>}</div>
  </div>
)
const clip = (
  <><div className="pd-shot"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z" fill="#fff" /></svg></div>
    <Bars list={[[0, 62, a], [22, 70, soft], [8, 44, deep]]} /></>
)
const computer = (
  <div className="pd-solid pd-laptop">
    <div className="pd-deck"><u /><s /></div><div className="pd-edge" />
    <div className="pd-lid"><div className="pd-paper"><Bars list={[[0, 58, deep], [0, 100, soft], [0, 94, soft], [0, 100, soft], [0, 66, soft], [0, 40, a], [0, 100, soft], [0, 82, soft]]} /></div></div>
  </div>
)
const open = <Door><Bars list={source} /></Door>
const things = {
  docqora: [computer, Lock],
  mirrorforge: [<Door lock><div className="pd-bones"><b /><b /><b /><b /><b /></div></Door>, Lock],
  qmetiooma: [open, Code],
  studioultra: [<div className="pd-solid pd-copies"><div>{clip}</div><div>{clip}</div></div>, Info],
  texelvane: [open, Code],
}

// The product in its own words, set large, standing over a shelf with the promise that comes with it.
export default function About({ slug, page }) {
  const [thing, Mark] = things[slug]
  const box = useRef(null)
  const frame = useRef(0)
  const seen = useSeen(box, 0.3, true)
  const turn = (x, y) => {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => { box.current?.style.setProperty('--px', x); box.current?.style.setProperty('--py', y) })
  }
  const lean = (e) => {
    if (e.pointerType !== 'mouse' || still()) return
    const r = box.current.getBoundingClientRect()
    turn(((e.clientX - r.left) / r.width - 0.5).toFixed(3), ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  return (
    <div ref={box} className={seen ? 'pd-about in' : 'pd-about'} onPointerMove={lean} onPointerLeave={() => turn(0, 0)}>
      <div className="pd-about-text">
        <Eyebrow>THE PRODUCT</Eyebrow>
        <h2>{page.title.split(/(?<=\.) /).map((s, i) => [i > 0 && ' ', <span key={i}>{s}</span>])}</h2>
        <p className="pd-lead">{page.lead.replace(/-(?=\w)/g, '\u2060-\u2060').split(' ').map((w, i) => [i > 0 && ' ', <span key={i} style={{ '--i': i }}>{w}</span>])}</p>
      </div>
      <div className="pd-thing" aria-hidden="true">{thing}</div>
      <div className="pd-shelf">
        <p>{page.body}</p>
        <p className="pd-note"><Mark size={24} />{page.note}</p>
      </div>
    </div>
  )
}
