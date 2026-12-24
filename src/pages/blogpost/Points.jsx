import { useEffect, useRef, useState } from 'react'
import { still } from '../../components/useSeen.js'

// Two strokes of a pencil that never lands in quite the same place.
const ticks = [
  ['M7 18l7 8L30 3', 'M8 17l6 8L29 5'], ['M6 16l8 9L31 5', 'M7 17l8 7L30 3'],
  ['M8 17l6 9L29 2', 'M7 16l7 8L31 4'], ['M6 18l9 7L30 4', 'M8 17l6 8L31 2'],
]

// The points to remember, ticked off by hand as the reader comes to them.
export default function Points({ id, title, points }) {
  const box = useRef(null)
  const pencil = useRef(null)
  const [done, setDone] = useState(() => (still() ? points.length : 0))
  const [reached, setReached] = useState(0)
  useEffect(() => {
    const rows = [...box.current.querySelectorAll('li')]
    const view = new IntersectionObserver((entries) => {
      const far = Math.max(...entries.filter((e) => e.isIntersecting || e.boundingClientRect.top < 0).map((e) => rows.indexOf(e.target) + 1), 0)
      setReached((r) => Math.max(r, far))
    }, { rootMargin: '0px 0px -22% 0px', threshold: 0.6 })
    rows.forEach((r) => view.observe(r))
    return () => view.disconnect()
  }, [])
  // One tick at a time, however fast the page was scrolled.
  useEffect(() => {
    if (done >= reached) return
    const t = setTimeout(() => setDone(done + 1), done ? 430 : 120)
    return () => clearTimeout(t)
  }, [done, reached])
  useEffect(() => {
    const row = box.current.querySelectorAll('li')[Math.max(0, done - 1)]
    pencil.current.style.transform = `translateY(${row.offsetTop + row.offsetHeight / 2}px)`
  }, [done])
  return (
    <section className={`bp-points${done === points.length ? ' bp-all' : done ? ' bp-busy' : ''}`} id={id} ref={box}>
      <h2>{title}</h2>
      <ul>
        {points.map((pt, i) => (
          <li key={pt} className={i < done ? 'bp-ticked' : undefined}>
            <span>{pt}</span>
            <svg viewBox="0 0 36 32" aria-hidden="true"><path className="bp-box" d="M4.5 7.5C12 6.4 20 6.9 27.4 6.6c.6 7 .1 14.2 .5 21.3-7.8 .3-15.4-.2-23 .4C5.2 21.5 4.2 14.4 4.5 7.5z" />{ticks[i % 4].map((d) => <path key={d} className="bp-tick" d={d} pathLength="1" />)}</svg>
          </li>
        ))}
      </ul>
      <div className="bp-pencil" ref={pencil} aria-hidden="true">
        <svg key={done} viewBox="0 0 74 74"><path className="bpp-wood" d="M2 2l17 5L7 19z" /><path className="bpp-lead" d="M2 2l6 1.8L3.8 8z" /><path className="bpp-body" d="M19 7l41 41-12 12L7 19z" /><path className="bpp-side" d="M15 11l41 41-4 4-41-41z" /><path className="bpp-rub" d="M60 48l6 6a8.5 8.5 0 0 1-12 12l-6-6z" /></svg>
      </div>
    </section>
  )
}
