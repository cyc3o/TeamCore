import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CaretDown } from '../../icons.js'
import { Eyebrow } from '../../components/ui.jsx'
import { useSeen } from '../../components/useSeen.js'
import { roles } from '../../pagedata.js'
import RoleEmblem from '../role/RoleEmblem.jsx'
import scenes from './CareersScenes.jsx'

// Title Case that leaves names such as iOS alone, which text-transform would not.
const titled = (text) => text.replace(/(^| )([a-z])(?=[a-z])/g, (_, gap, letter) => gap + letter.toUpperCase())
const teams = [...new Set(roles.map((r) => r.team))].map((name) => [name, roles.filter((r) => r.team === name)])

// Beside the list there is room for one large picture; on small screens every position carries its own.
const roomy = '(min-width:1001px)'
function useWide() {
  const [wide, setWide] = useState(() => matchMedia(roomy).matches)
  useEffect(() => {
    const query = matchMedia(roomy), change = () => setWide(query.matches)
    query.addEventListener('change', change)
    return () => query.removeEventListener('change', change)
  }, [])
  return wide
}

// What the position does, acted out. A role without a scene shows its emblem instead.
function Act({ role }) {
  const box = useRef(null)
  const seen = useSeen(box, 0.1)
  return (
    <>
      <p>{role.text}</p>
      <div className={seen ? 'cr-act live' : 'cr-act'} ref={box} aria-hidden="true">{scenes[role.slug] ? <div className="cr-em">{scenes[role.slug]}</div> : <RoleEmblem slug={role.slug} />}</div>
    </>
  )
}

export default function CareersRoles({ picked, setPicked }) {
  const wide = useWide()
  const [open, setOpen] = useState([]) // positions unfolded on a small screen
  const now = roles.find((r) => r.slug === picked)
  const press = (slug) => { setPicked(slug); setOpen((all) => (all.includes(slug) ? all.filter((s) => s !== slug) : [...all, slug])) }
  // Where the marker stands: rows above it, and gaps between teams above it.
  const team = teams.findIndex(([name]) => name === now.team)
  const row = teams.slice(0, team).reduce((sum, [, list]) => sum + list.length, 0) + teams[team][1].indexOf(now)
  return (
    <section className="paper block" id="roles">
      <div className="wrap">
        <div className="cr-intro">
          <div><Eyebrow>OPEN POSITIONS</Eyebrow><h2>Find Work<br />That Fits.</h2></div>
          <p>Everyone here works on the same screens and looks after a different part. Choose a position to see its part.</p>
        </div>
        <div className="cr-jobs" data-role={picked}>
          <div className="cr-list" style={{ '--row': row, '--team': team }}>
            <i className="cr-marker" aria-hidden="true" />
            {teams.map(([name, list]) => (
              <ul key={name} aria-label={name}>
                {list.map((r) => {
                  const on = wide ? r.slug === picked : open.includes(r.slug)
                  return (
                    <li key={r.slug} id={`position-${r.slug}`} className={on ? 'on' : ''} data-role={r.slug}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setPicked(r.slug)} onFocus={() => wide && setPicked(r.slug)}>
                      <span className="cr-tile"><RoleEmblem slug={r.slug} /></span>
                      <h3><button {...(wide ? { 'aria-pressed': on } : { 'aria-expanded': on })} onClick={() => press(r.slug)}><b>{r.title}</b><small>{r.team} · {titled(r.focus)}</small><CaretDown size={20} aria-hidden="true" /></button></h3>
                      {!wide && on && <div className="cr-more"><Act role={r} /></div>}
                      <div className="cr-ways">
                        <a className="cr-see" href={`/careers/${r.slug}`} aria-label={`See the Role: ${r.title}`}>See the Role</a>
                        <a className="cr-go" href={`/careers/${r.slug}#apply`} aria-label={`Apply Now: ${r.title}`}>Apply Now <ArrowRight size={16} /></a>
                      </div>
                    </li>
                  )
                })}
              </ul>
            ))}
          </div>
          {wide && <div className="cr-panel" aria-live="polite"><div key={picked}><Act role={now} /></div></div>}
        </div>
      </div>
    </section>
  )
}
