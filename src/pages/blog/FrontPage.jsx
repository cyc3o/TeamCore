import { Fragment, useEffect, useLayoutEffect, useRef } from 'react'
import { Clock } from '../../icons.js'
import { still, useSeen } from '../../components/useSeen.js'
import Widget from './Widget.jsx'
import { topic } from './topics.js'

const EASE = 'cubic-bezier(.45,.05,.15,1.05)'
// One of the pictures also comes in a larger size.
export const photoOf = (p) => `/assets/pages/${p.photo}${p.photo === 'post-mvp' ? '-cover' : ''}.webp`

function Story({ p, role }) {
  const card = useRef(null)
  const seen = useSeen(card, 0.3)
  const [Icon, color] = topic(p.category)
  return (
    <a className={`bl-card bl-${role} ${seen ? 'bl-live' : ''}`} ref={card} href={`/blog/${p.slug}`} style={{ '--c': color }}>
      <div className="bl-cover">
        <img src={photoOf(p)} alt="" loading="lazy" />
        <Widget slug={p.slug} />
      </div>
      <div className="bl-text">
        <p className="bl-meta"><span><Icon size={16} aria-hidden="true" />{p.category}</span><span><Clock size={16} aria-hidden="true" />{p.read}</span></p>
        <h3>{p.title}</h3>
        <p className="bl-intro">{p.lead}</p>
        {role === 'wide' && (
          <ul className="bl-inside">{p.body.filter(([heading]) => heading).map(([heading]) => <li key={heading}>{heading}</li>)}</ul>
        )}
        <span className="read-on">Read Article</span>
      </div>
    </a>
  )
}

// The six articles laid out like a front page. Picking a category re-edits it:
// what matches takes the lead and the rest move down to a smaller row.
export default function FrontPage({ items, pick }) {
  const grid = useRef(null)
  const from = useRef(null)
  const shownPick = useRef(pick)
  const seen = useSeen(grid, 0.05, true)

  const all = !pick
  const match = all ? items : items.filter((p) => p.category === pick)
  const rest = all ? [] : items.filter((p) => p.category !== pick)
  const roleOf = (i) => (all ? (i === 0 ? 'lead' : i < 3 ? 'side' : 'base') : i === 0 ? 'wide' : 'base')

  const cards = () => [...grid.current.querySelectorAll('.bl-card')]
  // Where every card is right now, taken while the old layout is still on the page.
  if (shownPick.current !== pick) {
    if (grid.current) from.current = new Map(cards().map((c) => [c.getAttribute('href'), c.getBoundingClientRect()]))
    shownPick.current = pick
  }

  // Moves a card from an old box to its new one with transforms alone.
  const travel = (card, old, delay = 0) => {
    const now = card.getBoundingClientRect()
    const x = old.left + old.width / 2 - now.left - now.width / 2
    // On a phone the old place can be many screens away; a shorter trip leaves no empty gap.
    const far = innerHeight * 0.7
    const y = Math.max(-far, Math.min(far, old.top + old.height / 2 - now.top - now.height / 2))
    const s = Math.sqrt((old.width * old.height) / (now.width * now.height))
    card.animate([{ transform: `translate(${x}px,${y}px) scale(${s})` }, { transform: 'none' }], { id: 'bl', duration: 760, delay, easing: EASE, fill: 'backwards' })
  }

  useLayoutEffect(() => {
    if (!from.current) return
    const old = from.current
    from.current = null
    const list = cards()
    list.forEach((c) => c.getAnimations({ subtree: true }).forEach((x) => x.id === 'bl' && x.cancel()))
    if (still()) return
    list.forEach((c) => {
      travel(c, old.get(c.getAttribute('href')))
      c.querySelector('.bl-text').animate([{ opacity: 0 }, { opacity: 1 }], { id: 'bl', duration: 260, delay: 120, fill: 'backwards' })
    })
  }, [pick])

  // The first time it is seen, the page is dealt out from under the lead story.
  useEffect(() => {
    if (!seen || still() || innerWidth < 700) return
    const [lead, ...others] = cards()
    const box = lead.getBoundingClientRect()
    const w = box.width * 0.6, h = box.height * 0.6
    others.forEach((c, i) => travel(c, { left: box.left + (box.width - w) / 2, top: box.top + (box.height - h) / 2, width: w, height: h }, i * 50))
  }, [seen])

  return (
    <div className={`bl-grid ${all ? 'bl-all' : 'bl-some'} ${seen ? 'seen' : ''}`} ref={grid}>
      {[...match, ...rest].map((p, i) => (
        <Fragment key={p.slug}>
          {rest.length > 0 && i === match.length && <h3 className="bl-more">More Articles</h3>}
          <Story p={p} role={i < match.length ? roleOf(i) : 'mini'} />
        </Fragment>
      ))}
    </div>
  )
}
