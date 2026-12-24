import { useRef } from 'react'
import { a } from '../../data.js'
import { useSeen } from '../../components/useSeen.js'

const logos = ['agency', 'company', 'startup', 'venture', 'enterprise']

// Each name slides out from behind its own mark.
export default function Partners() {
  const row = useRef(null)
  const seen = useSeen(row, 0.4, true)
  return (
    <ul className={`ab-logos ${seen ? 'in' : ''}`} ref={row}>
      {logos.map((n, i) => (
        <li key={n} style={{ '--i': i }}><img src={a(`${n}-icon.svg`)} alt="" /><span><img src={a(`${n}-word.svg`)} alt={n} /></span></li>
      ))}
    </ul>
  )
}
