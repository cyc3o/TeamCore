import { useRef, useState } from 'react'
import { useSeen } from '../../components/useSeen.js'
import { articles } from '../../pagedata.js'
import Scene from './Scene.jsx'

function Card({ p, i }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.3)
  const [run, setRun] = useState(0)
  const again = () => setRun((n) => n + 1)
  return (
    <a href={`/blog/${p.slug}`} ref={box} style={{ '--i': i }} onPointerEnter={(e) => e.pointerType === 'mouse' && again()}>
      <Scene key={run} slug={p.slug} on={seen} wait={run ? 0 : i * 0.25} />
      <div>
        <p className="bp-kind">{p.category} · {p.read}</p>
        <h3>{p.title}</h3>
        <p className="bp-lead">{p.lead}</p>
        <span className="read-on">Read Article</span>
      </div>
    </a>
  )
}

// The three articles that follow this one, each already acting out its own idea.
export default function Related({ slug }) {
  const at = articles.findIndex((x) => x.slug === slug)
  const next = [1, 2, 3].map((k) => articles[(at + k) % articles.length])
  return <div className="bp-next">{next.map((p, i) => <Card key={p.slug} p={p} i={i} />)}</div>
}
