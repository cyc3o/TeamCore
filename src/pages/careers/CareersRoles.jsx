import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Info } from '../../icons.js'
import { Eyebrow } from '../../components/ui.jsx'
import { still, useSeen } from '../../components/useSeen.js'
import { roles } from '../../pagedata.js'
import CareersCraft from './CareersCraft.jsx'

const ALL = 'All Teams'
const teams = [ALL, ...new Set(roles.map((r) => r.team))]

// Where a role's card is on the board right now, a move that is still running included.
const place = (li, board) => {
  const card = li.firstElementChild.getBoundingClientRect(), from = board.getBoundingClientRect()
  return { x: card.left - from.left, y: card.top - from.top, w: card.width, h: card.height, off: li.classList.contains('ca-off') }
}

const Drawer = ({ title, items }) => (
  <div className="ca-drawer"><section><h4>{title}</h4><ul>{items.map((t) => <li key={t}>{t}</li>)}</ul></section></div>
)

// Role cards keep one size. Picking a team slides its cards together, and the room that frees up
// is filled by drawers that pull out of each card with more about the role.
export default function CareersRoles() {
  const [pick, setPick] = useState(ALL)
  const board = useRef(null)
  const was = useRef(null)
  const dealt = useSeen(board, 0.12, true)
  const seen = useSeen(board, 0.05)
  const shown = roles.filter((r) => pick === ALL || r.team === pick)

  const choose = (team) => {
    if (team === pick) return
    was.current = [...board.current.children].map((li) => [li, place(li, board.current)])
    setPick(team)
  }

  useLayoutEffect(() => {
    const before = was.current
    if (!before) return
    was.current = null
    for (const [li, old] of before) {
      for (const el of [li, li.firstElementChild]) el.getAnimations().forEach((move) => move.cancel())
      const off = li.classList.contains('ca-off')
      // A card that leaves fades out where it stood, out of the way of the others.
      if (off && !old.off) Object.assign(li.style, { left: `${old.x}px`, top: `${old.y}px`, width: `${old.w}px`, height: `${old.h}px` })
      if (!off) Object.assign(li.style, { left: '', top: '', width: '', height: '' })
    }
    if (still()) return
    const spring = getComputedStyle(document.documentElement).getPropertyValue('--spring').trim()
    const easing = CSS.supports('transition-timing-function', spring) ? spring : 'ease-out'
    const after = before.map(([li, old]) => [li, old, place(li, board.current)])
    for (const [li, old, now] of after) {
      if (now.off && !old.off) li.animate([{ opacity: 1, visibility: 'visible' }, { opacity: 0, scale: .92, visibility: 'visible' }], { duration: 220, easing: 'ease-out' })
      else if (!now.off && old.off) li.firstElementChild.animate([{ opacity: 0, scale: .9 }, { opacity: 1, scale: 1 }], { duration: 700, delay: 60, easing, fill: 'backwards' })
      else if (!now.off) {
        // Moving up, a spring would overshoot onto the team switch, so those moves settle without one.
        const level = Math.abs(old.y - now.y) < 2
        li.firstElementChild.animate([{ translate: `${old.x - now.x}px ${old.y - now.y}px` }, { translate: '0 0' }], { duration: level ? 900 : 600, easing: level ? easing : 'cubic-bezier(.2,.8,.2,1)' })
      }
    }
  }, [pick])

  return (
    <section className="paper block">
      <div className="wrap">
        <div className="ca-head">
          <div><Eyebrow>EXPLORE BY TEAM</Eyebrow><h2>Find Work<br />That Fits.</h2></div>
          <div>
            <p className="ca-note"><Info size={24} aria-hidden="true" /><span>These sample role profiles describe the work we do. They aren't confirmed openings; <a href="/contact">contact us</a> to ask about availability.</span></p>
            <div className="ca-pick" role="group" aria-label="Teams" style={{ '--at': teams.indexOf(pick) }}>
              <i aria-hidden="true" />
              {teams.map((t) => <button key={t} aria-pressed={t === pick} onClick={() => choose(t)}>{t}</button>)}
            </div>
          </div>
        </div>
        <p className="sr" role="status">{`${pick}: ${shown.map((r) => r.title).join(', ')}`}</p>
        <ul className={`ca-board ca-show-${shown.length} ${dealt ? 'ca-dealt' : ''} ${seen ? 'ca-seen' : ''}`} ref={board}>
          {roles.map((r, i) => {
            const on = shown.includes(r)
            return (
              <li key={r.slug} className={`ca-role ca-${r.slug} ${on ? '' : 'ca-off'}`} inert={!on} style={{ '--i': i }}>
                <a className="ca-card" href={`/careers/${r.slug}`}>
                  <div className="ca-art"><b>{r.team}</b><CareersCraft slug={r.slug} /></div>
                  <div className="ca-text"><small>{r.focus}</small><h3>{r.title}</h3><p>{r.text}</p></div>
                  <ArrowUpRight className="ca-go" size={20} aria-hidden="true" />
                </a>
                {on && pick !== ALL && (
                  <div className="ca-drawers"><Drawer title="What You'll Do" items={r.doing} /><Drawer title="What You'll Bring" items={r.bring} /></div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
