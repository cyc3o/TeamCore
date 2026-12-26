import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { serviceDetails } from '../../pagedata.js'
import ServiceScene from './ServiceScenes.jsx'

const all = Object.keys(serviceDetails)

// The services on either side of this one, each in its own colour.
export default function ServiceNeighbours({ slug }) {
  const at = all.indexOf(slug)
  const sides = [['Previous Service', all.at(at - 1), ArrowLeft], ['Next Service', all[(at + 1) % all.length], ArrowRight]]
  return (
    <nav className="wrap sd-near" aria-label="Neighbouring services">
      {sides.map(([label, key, Arrow]) => (
        <a key={label} href={`/services/${key}`} className={`sv-${key}`}>
          <i aria-hidden="true"><ServiceScene of={serviceDetails[key].capabilities[0][2]} /></i>
          <span><small>{label}</small><b>{serviceDetails[key].name}</b></span>
          <Arrow size={22} aria-hidden="true" />
        </a>
      ))}
    </nav>
  )
}
