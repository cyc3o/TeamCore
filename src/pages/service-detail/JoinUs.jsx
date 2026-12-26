import { useRef } from 'react'
import { ArrowRight } from '../../icons.js'
import { useSeen } from '../../components/useSeen.js'
import { roles } from '../../pagedata.js'
import RoleEmblem from '../role/RoleEmblem.jsx'
import '../role/role.css'

const middle = (roles.length - 1) / 2

// This page is for companies that need engineers. For the engineers themselves: one badge for every open role, held like a hand of cards.
export default function JoinUs() {
  const hand = useRef(null)
  const dealt = useSeen(hand, 0.3, true)
  return (
    <div className="jn">
      <h2>Want to Join Us Instead?<br />We Are Hiring.</h2>
      <p>Pick the badge that is yours and apply.</p>
      <ul className={dealt ? 'jn-hand jn-dealt' : 'jn-hand'} ref={hand}>
        {roles.map((r, i) => (
          <li key={r.slug} data-role={r.slug} style={{ '--at': i - middle, '--far': Math.abs(i - middle) }}>
            <a href={`/careers/${r.slug}`}><i aria-hidden="true" /><RoleEmblem slug={r.slug} /><b>{r.title}</b><small>{r.team}</small></a>
          </li>
        ))}
      </ul>
      <a className="btn blue" href="/careers">See All Open Roles <ArrowRight size={18} /></a>
    </div>
  )
}
