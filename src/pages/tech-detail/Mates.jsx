import { useRef } from 'react'
import TechIcon from '../../components/TechIcon.jsx'
import { useSeen } from '../../components/useSeen.js'
import { ArrowRight } from '../../icons.js'
import scenes from './scenes.jsx'
import { tint } from './kit.jsx'

const Logos = ({ items }) => <span className="td-logos">{items.map((name) => <span key={name} title={name} style={{ color: tint(name) }}><TechIcon name={name} size={24} /></span>)}</span>

// This area in the middle, with every other area plugged into it.
export default function Mates({ g, others }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.12, true)
  const Scene = scenes[g.slug]
  return (
    <div className={seen ? 'td-mates in' : 'td-mates'} ref={box}>
      <div className="td-hub"><svg viewBox="0 0 600 540" aria-hidden="true"><Scene on={0} /></svg><b>{g.name}</b><Logos items={g.items} /></div>
      {others.map((o, i) => (
        <a key={o.slug} href={`/technologies/${o.slug}`} className={i % 2 ? 'td-right' : 'td-left'} style={{ '--i': i }}>
          <i className="td-plug" />
          <Logos items={o.items} />
          <h3>{o.name}</h3><p>{o.text}</p><ArrowRight size={18} />
        </a>
      ))}
    </div>
  )
}
