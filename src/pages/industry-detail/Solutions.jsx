import { useEffect, useRef, useState } from 'react'
import { still, useSeen } from '../../components/useSeen.js'
import SolutionArt from './SolutionArt.jsx'

const TURN = 2500

function Tile({ item: [title, text], art: [kind, props], at, turn }) {
  const [acting, setActing] = useState(false)
  const wide = at === 0 || at === 5
  useEffect(() => { if (turn) setActing(true) }, [turn])
  // A started turn is always played to its end, so nothing jumps.
  useEffect(() => {
    if (!acting) return
    const t = setTimeout(() => setActing(false), TURN - 100)
    return () => clearTimeout(t)
  }, [acting])
  return (
    <article className={`id-tile id-t${at} ${wide ? 'id-wide' : ''} ${acting ? 'id-act' : ''}`} onPointerEnter={() => setActing(true)}>
      <SolutionArt kind={kind} {...props} wide={wide} />
      <h3>{title}</h3><p>{text}</p>
    </article>
  )
}

// Six tiles, each a small working picture of what we build. They take turns to work.
export default function Solutions({ items, art }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.12)
  const [at, setAt] = useState(-1)
  useEffect(() => {
    if (!seen || still()) return setAt(-1)
    const t = setTimeout(() => setAt((at + 1) % items.length), at < 0 ? 250 : TURN)
    return () => clearTimeout(t)
  }, [seen, at])
  return <div className="id-bento" ref={box}>{items.map((item, i) => <Tile key={item[0]} item={item} art={art[i]} at={i} turn={i === at} />)}</div>
}
