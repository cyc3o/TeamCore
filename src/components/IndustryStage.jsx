import { useEffect, useRef, useState } from 'react'
import { Building2, GraduationCap, Heart, ShoppingBag } from '../icons.js'
import { a, industries } from '../data.js'
import { still, useSeen } from './useSeen.js'

const icons = [Heart, GraduationCap, ShoppingBag, Building2]
const photos = ['health', 'edu', 'retail', 'estate']
const N = industries.length

// Names on the left, their photo beside them; the next photo opens as a circle from the side of the name that was chosen.
export default function IndustryStage() {
  const [[now, before], setPair] = useState([0, -1])
  const [held, setHeld] = useState(false)
  const box = useRef(null)
  const swipe = useRef(null)
  const seen = useSeen(box, 0.4)
  const go = (to) => {
    const i = (to + N) % N
    if (i === now) return
    const photo = box.current.querySelector('img').getBoundingClientRect()
    const inside = (v, most) => `${Math.max(0, Math.min(most, v))}px`
    const icon = box.current.querySelectorAll('.stage-list button > i')[i].getBoundingClientRect()
    box.current.style.setProperty('--x', inside(icon.left + icon.width / 2 - photo.left, photo.width))
    box.current.style.setProperty('--y', inside(icon.top + icon.height / 2 - photo.top, photo.height))
    setPair([i, now])
  }
  const auto = seen && !held && !still()

  useEffect(() => {
    if (!auto) return
    const t = setTimeout(() => go(now + 1), 6000)
    return () => clearTimeout(t)
  }, [now, auto])

  const up = (e) => {
    const d = e.clientX - (swipe.current ?? e.clientX)
    swipe.current = null
    if (Math.abs(d) > 45) go(now - Math.sign(d))
  }
  return (
    <div className="stage" ref={box}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)} onBlur={() => setHeld(false)}
      onPointerDown={(e) => { swipe.current = e.clientX }} onPointerUp={up} onPointerCancel={() => { swipe.current = null }}>
      {photos.map((p, i) => <img key={p} className={i === now ? 'on' : i === before ? 'before' : ''} src={a(`ind-${p}.webp`)} alt="" draggable="false" />)}
      <ul className="stage-list">
        {industries.map(([name, text], i) => {
          const Icon = icons[i]
          return (
            <li key={name} className={i === now ? 'on' : ''}>
              <button aria-expanded={i === now} onClick={() => go(i)}><i><Icon size={22} /></i><span>{name}</span></button>
              <div aria-hidden={i !== now}><p>{text}</p></div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
