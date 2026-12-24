import { useRef } from 'react'
import { ArrowLeft, ArrowRight, MoveHorizontal } from 'lucide-react'
import { a } from '../data.js'
import { articles as posts } from '../pagedata.js'
import useLoopSlider from './useLoopSlider.js'

const N = posts.length
const at = (k) => ((k % N) + N) % N

export default function PostSlider() {
  const hint = useRef(null)
  const heads = useRef(null)
  const { pos, go, rail, dragging, hold, drag } = useLoopSlider({ onTime: (p) => heads.current.style.setProperty('--p', p) })
  // The round "Drag" hint follows the mouse over the photos.
  const move = (e) => {
    drag.onPointerMove(e)
    if (e.pointerType !== 'mouse') return
    const box = rail.current.getBoundingClientRect()
    hint.current.style.transform = `translate(${e.clientX - box.left}px,${e.clientY - box.top}px)`
    hint.current.classList.toggle('show', !!e.target.closest('.post-img') || dragging())
  }

  return (
    <div className="posts" {...hold}>
      <div className="post-rail" ref={rail} {...drag} onPointerMove={move} onPointerLeave={() => hint.current.classList.remove('show')}>
        {[-3, -2, -1, 0, 1, 2, 3].map((d) => {
          const k = pos + d
          const { cover: img, title, slug } = posts[at(k)]
          return (
            <article key={k} data-k={k} className={d ? '' : 'on'} aria-hidden={d ? true : undefined}
              onClick={(e) => { if (d) { e.preventDefault(); go(d) } }}>
              <div className="post-img"><img src={a(img)} alt="" draggable="false" /></div>
              <div className="post-text">
                <small>PRODUCT · 8 MIN READ</small>
                <h3>{title}</h3>
                <a href={`/blog/${slug}`} draggable="false" tabIndex={d ? -1 : undefined}>Read article <ArrowRight size={16} /></a>
              </div>
            </article>
          )
        })}
        <b className="post-hint" ref={hint} aria-hidden="true"><i><MoveHorizontal size={22} />Drag</i></b>
      </div>
      <div className="post-nav" ref={heads}>
        <button className="arrow" aria-label="Previous article" onClick={() => go(-1)}><ArrowLeft size={18} /></button>
        {posts.map(({ cover: img, title }, n) => {
          const now = n === at(pos)
          // Take the shorter way round the loop.
          const step = at(n - at(pos) + 1) - 1
          return (
            <button key={title} className={now ? 'head-pic now' : 'head-pic'} aria-label={title} aria-current={now} onClick={() => step && go(step)}>
              <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38" /><circle key={now ? pos : 'off'} className="fill" cx="40" cy="40" r="38" pathLength="1" /></svg>
              <img src={a(img)} alt="" draggable="false" />
            </button>
          )
        })}
        <button className="arrow" aria-label="Next article" onClick={() => go(1)}><ArrowRight size={18} /></button>
      </div>
    </div>
  )
}
