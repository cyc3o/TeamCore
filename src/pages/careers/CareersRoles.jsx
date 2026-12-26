import { useRef, useState } from 'react'
import { ArrowRight, Info } from '../../icons.js'
import { Eyebrow } from '../../components/ui.jsx'
import { useSeen } from '../../components/useSeen.js'
import { roles } from '../../pagedata.js'
import scenes from './CareersScenes.jsx'

// The roles lie in a stack like cards in a wallet. Choosing one slides the cards in front of it down until it lies open.
export default function CareersRoles() {
  const [open, setOpen] = useState(0)
  const deck = useRef(null)
  const dealt = useSeen(deck, 0.15, true)
  const seen = useSeen(deck, 0.1)
  return (
    <section className="paper block" id="roles">
      <div className="wrap">
        <div className="cr-intro">
          <div><Eyebrow>EXPLORE THE ROLES</Eyebrow><h2>Find Work<br />That Fits.</h2></div>
          <div>
            <p className="cr-line">One payment screen, four pairs of hands. Open a role to see what it takes care of.</p>
            <p className="cr-note"><Info size={22} aria-hidden="true" /><span>These sample role profiles describe the work we do. They aren't confirmed openings; <a href="/contact">contact us</a> to ask about availability.</span></p>
          </div>
        </div>
        <div className={dealt ? 'cr-deck cr-dealt' : 'cr-deck'} ref={deck} style={{ '--n': roles.length }}>
          {roles.map((r, i) => (
            <article key={r.slug} className={i === open ? 'cr-card on' : 'cr-card'} data-role={r.slug} style={{ '--i': i, '--down': i > open ? 1 : 0 }}>
              <h3><button aria-expanded={i === open} aria-controls={`role-${r.slug}`} onClick={() => setOpen(i)}><span>{r.title}</span><small>{r.focus}</small></button></h3>
              <div className="cr-body" id={`role-${r.slug}`} inert={i !== open}>
                <div className="cr-text"><b>{r.team}</b><p>{r.text}</p><a href={`/careers/${r.slug}`} aria-label={`See the role: ${r.title}`}>See the Role <ArrowRight size={18} /></a></div>
                <div className={i === open && seen ? 'cr-act live' : 'cr-act'} aria-hidden="true"><div className="cr-em">{scenes[r.slug]}</div></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
